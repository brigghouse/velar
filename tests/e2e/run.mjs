// Prueba de extremo a extremo en un Chromium real con la extensión cargada.
//   node tools/build.mjs && node tests/e2e/run.mjs
// Comprueba el ciclo completo (revisar, arreglar, deshacer), el bloqueo real de
// peticiones, las protecciones extra y que la extensión no hace ninguna petición de red.
import assert from 'node:assert/strict';
import http from 'node:http';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { chromium } from 'playwright';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const dist = join(root, 'dist', 'chromium');
const shots = join(root, 'tests', 'e2e', 'screenshots');
const work = mkdtempSync(join(tmpdir(), 'velar-e2e-'));
const steps = [];

function step(name) {
  steps.push(name);
  console.log(`  ok  ${name}`);
}

// Servidor local: una página que carga un rastreador conocido y un eco de cabeceras.
const seen = [];
const server = http.createServer((req, res) => {
  seen.push({ url: req.url, gpc: req.headers['sec-gpc'] ?? null });
  res.setHeader('content-type', 'text/html; charset=utf-8');
  res.end('<!doctype html><title>prueba</title><h1>prueba</h1><script src="https://www.google-analytics.com/analytics.js"></script>');
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;

async function launch(extensionDir, name) {
  const context = await chromium.launchPersistentContext(join(work, name), {
    channel: 'chromium',
    headless: true,
    args: [`--disable-extensions-except=${extensionDir}`, `--load-extension=${extensionDir}`],
  });
  const worker = context.serviceWorkers()[0] ?? await context.waitForEvent('serviceworker');
  const id = new URL(worker.url()).host;
  return { context, worker, id };
}

async function openUi(context, id, file, options = {}) {
  const page = await context.newPage();
  if (options.viewport) await page.setViewportSize(options.viewport);
  if (options.scheme) await page.emulateMedia({ colorScheme: options.scheme });
  await page.goto(`chrome-extension://${id}/ui/${file}`);
  await page.waitForSelector('#app[data-ready="true"]');
  return page;
}

async function waitIdle(page) {
  await page.waitForFunction(() => !document.querySelector('button.btn:disabled'));
}

const outcome = (worker, request) => worker.evaluate(
  async (req) => (await chrome.declarativeNetRequest.testMatchOutcome(req)).matchedRules.map((rule) => rule.rulesetId),
  request,
);
const gaScript = { url: 'https://www.google-analytics.com/analytics.js', initiator: 'https://ejemplo.com', type: 'script' };

let failure = null;
const open = [];
try {
  // ---------- 1. Instalación limpia ----------
  const main = await launch(dist, 'principal');
  open.push(main.context);
  const { context, worker, id } = main;

  const extensionRequests = [];
  const pageProblems = [];
  context.on('request', (request) => {
    const frameUrl = request.frame()?.url() ?? '';
    const fromWorker = request.serviceWorker() !== null;
    if (frameUrl.startsWith('chrome-extension://') || fromWorker) extensionRequests.push(request.url());
  });
  context.on('page', (page) => {
    page.on('pageerror', (error) => pageProblems.push(`${page.url()}: ${error.message}`));
    page.on('console', (message) => {
      if (message.type() === 'error' && page.url().startsWith('chrome-extension://')) {
        pageProblems.push(`${page.url()}: ${message.text()}`);
      }
    });
  });

  await context.waitForEvent('page', { predicate: (p) => p.url().includes('/ui/options.html'), timeout: 8000 })
    .catch(() => null);
  assert.ok(context.pages().some((p) => p.url().includes('/ui/options.html')), 'la bienvenida no se abrió al instalar');
  step('al instalar se abre la página de bienvenida');

  assert.deepEqual(await worker.evaluate(() => chrome.declarativeNetRequest.getEnabledRulesets()), []);
  assert.deepEqual(await outcome(worker, gaScript), []);
  assert.equal(await worker.evaluate(() => chrome.permissions.contains({ origins: ['<all_urls>'] })), false);
  step('recién instalada no cambia nada ni tiene acceso a ninguna web');

  const page = await openUi(context, id, 'options.html', { viewport: { width: 900, height: 1100 } });
  const before = Number(await page.getAttribute('.score', 'data-score'));
  assert.ok(before < 60, `puntuación inicial inesperada: ${before}`);
  assert.ok(await page.locator('.welcome').count() === 1);
  mkdirSync(shots, { recursive: true });
  await page.screenshot({ path: join(shots, 'bienvenida.png'), fullPage: true });
  step(`revisión inicial: puntuación ${before}`);

  // ---------- 2. Arreglar todo ----------
  await page.click('[data-action="fix-all"]');
  await page.waitForSelector('[data-action="fix-all"]', { state: 'detached' });
  await waitIdle(page);
  assert.equal(Number(await page.getAttribute('.score', 'data-score')), 100);
  const enabled = await worker.evaluate(() => chrome.declarativeNetRequest.getEnabledRulesets());
  assert.deepEqual(enabled.sort(), ['ads', 'cloaked_1', 'cloaked_2', 'cloaked_3', 'danger', 'trackers']);

  const settings = await worker.evaluate(async () => {
    const wanted = {
      'websites.thirdPartyCookiesAllowed': false,
      'websites.hyperlinkAuditingEnabled': false,
      'network.networkPredictionEnabled': false,
      'network.webRTCIPHandlingPolicy': 'default_public_interface_only',
      'services.searchSuggestEnabled': false,
      'services.spellingServiceEnabled': false,
      'services.alternateErrorPagesEnabled': false,
    };
    const report = {};
    for (const [path, value] of Object.entries(wanted)) {
      const [area, key] = path.split('.');
      const setting = chrome.privacy[area][key];
      if (!setting) continue;
      const details = await setting.get({});
      report[path] = { ok: details.value === value, control: details.levelOfControl };
    }
    return report;
  });
  assert.ok(Object.keys(settings).length >= 5, 'pocos ajustes disponibles para comprobar');
  for (const [path, result] of Object.entries(settings)) {
    assert.ok(result.ok, `${path} no quedó en el valor protegido`);
  }
  // Lo que ya estaba bien no se toca: Velar solo toma el control de lo que cambia.
  const taken = Object.values(settings).filter((r) => r.control === 'controlled_by_this_extension').length;
  assert.ok(taken >= 4, `Velar solo controla ${taken} ajustes`);
  await page.screenshot({ path: join(shots, 'protegido.png'), fullPage: true });
  step(`«arreglar todo» deja la puntuación en 100 y ${Object.keys(settings).length} ajustes verificados en el navegador`);

  // ---------- 3. Bloqueo ----------
  assert.deepEqual(await outcome(worker, gaScript), ['trackers']);
  assert.deepEqual(await outcome(worker, { url: 'https://www.google-analytics.com/', type: 'main_frame' }), []);
  assert.deepEqual(await outcome(worker, { ...gaScript, initiator: 'https://www.google-analytics.com' }), []);
  assert.deepEqual(await outcome(worker, { url: 'https://ad.doubleclick.net/x.js', initiator: 'https://ejemplo.com', type: 'script' }), ['ads']);
  assert.deepEqual(await outcome(worker, { url: 'https://es.wikipedia.org/static/a.js', initiator: 'https://ejemplo.com', type: 'script' }), []);
  step('las reglas bloquean rastreadores de terceros y dejan pasar lo demás');

  const lists = (name) => JSON.parse(readFileSync(join(dist, 'rules', `${name}.json`), 'utf8'))[0].condition.requestDomains;
  const dangerous = lists('danger')[0];
  const disguised = lists('cloaked_2').find((domain) => domain.split('.').length >= 3);
  assert.deepEqual(await outcome(worker, { url: `https://${dangerous}/`, type: 'main_frame' }), ['danger']);
  assert.deepEqual(await outcome(worker, { url: `https://${disguised}/t.js`, initiator: `https://${disguised.split('.').slice(1).join('.')}`, type: 'script' }), ['cloaked_2']);
  assert.deepEqual(await outcome(worker, { url: `https://${disguised}/`, type: 'main_frame' }), []);
  step('se bloquean webs peligrosas enteras y rastreadores disfrazados de dominio propio');

  const site = await context.newPage();
  const failures = [];
  site.on('requestfailed', (request) => failures.push({ url: request.url(), error: request.failure()?.errorText }));
  await site.goto(`${origin}/`);
  await site.waitForTimeout(600);
  assert.ok(
    failures.some((f) => f.url.includes('google-analytics.com') && f.error === 'net::ERR_BLOCKED_BY_CLIENT'),
    `el rastreador no fue bloqueado: ${JSON.stringify(failures)}`,
  );
  step('en una página real el navegador corta la petición al rastreador');

  // ---------- 4. Sitios en pausa ----------
  const goTab = async (target, name) => {
    await target.click(`.tabs [data-tab="${name}"]`);
    await target.waitForSelector(`#app[data-tab="${name}"]`);
  };
  await goTab(page, 'settings');
  await page.fill('input[name="host"]', 'javascript:alert(1)');
  await page.keyboard.press('Enter');
  await page.waitForSelector('.error');
  await page.fill('input[name="host"]', 'https://usuario:clave@ejemplo.com');
  await page.keyboard.press('Enter');
  await page.waitForSelector('.error');
  assert.equal((await worker.evaluate(() => chrome.declarativeNetRequest.getDynamicRules())).length, 0);
  step('las entradas inválidas se rechazan y no crean reglas');

  await page.fill('input[name="host"]', `${origin}/ruta?x=1`);
  await page.keyboard.press('Enter');
  await page.waitForSelector('.list li');
  await waitIdle(page);
  assert.equal(await page.locator('.list li span').first().textContent(), '127.0.0.1');
  assert.equal((await worker.evaluate(() => chrome.declarativeNetRequest.getDynamicRules())).length, 2);
  failures.length = 0;
  await site.reload();
  await site.waitForTimeout(600);
  assert.ok(
    !failures.some((f) => f.error === 'net::ERR_BLOCKED_BY_CLIENT'),
    'el sitio en pausa siguió bloqueado',
  );
  await page.click('.list li button');
  await page.waitForSelector('.list li', { state: 'detached' });
  await waitIdle(page);
  assert.equal((await worker.evaluate(() => chrome.declarativeNetRequest.getDynamicRules())).length, 0);
  step('pausar un sitio desactiva el bloqueo solo ahí y se puede revertir');

  // ---------- Qué ve una web ----------
  await goTab(page, 'exposure');
  await page.waitForSelector('[data-block="exposure-summary"]', { timeout: 10000 });
  const signalIds = await page.locator('.signal').evaluateAll((nodes) => nodes.map((node) => node.dataset.signal));
  assert.ok(signalIds.length >= 9, `pocas señales: ${signalIds.join(', ')}`);
  for (const expected of ['userAgent', 'timezone', 'screen', 'canvas', 'gpc']) assert.ok(signalIds.includes(expected), `falta ${expected}`);
  await page.screenshot({ path: join(shots, 'exposicion.png'), fullPage: true });
  step(`«qué ve una web» lee ${signalIds.length} datos del equipo sin salir del navegador`);

  // ---------- Plan de privacidad ----------
  await goTab(page, 'plan');
  const stepsTotal = await page.locator('.step').count();
  assert.ok(stepsTotal >= 20);
  await page.click('[data-step="secureDns"] button.check');
  await page.waitForSelector('[data-step="secureDns"][data-done="true"]');
  await page.reload();
  await page.waitForSelector('#app[data-ready="true"][data-tab="plan"]');
  assert.equal(await page.getAttribute('[data-step="secureDns"]', 'data-done'), 'true');
  await page.screenshot({ path: join(shots, 'plan.png'), fullPage: true });
  await page.click('[data-step="secureDns"] button.check');
  await page.waitForSelector('[data-step="secureDns"][data-done="false"]');
  step(`el plan de privacidad tiene ${stepsTotal} pasos y recuerda los marcados`);

  // ---------- Informe ----------
  await goTab(page, 'review');
  await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: `chrome-extension://${id}` }).catch(() => {});
  await page.click('[data-action="copy-report"]');
  await page.waitForSelector('.banner.info');
  const copied = await page.evaluate(() => navigator.clipboard.readText()).catch(() => null);
  if (copied !== null) {
    assert.match(copied, /Velar/);
    assert.match(copied, /100 \/ 100/);
    assert.ok(!copied.includes('127.0.0.1'), 'el informe no debe contener sitios del usuario');
  }
  step('el informe se copia y no incluye sitios ni historial');

  // ---------- 5. Vigilancia de cambios ----------
  await worker.evaluate(() => chrome.privacy.websites.hyperlinkAuditingEnabled.set({ value: true }));
  await page.waitForFunction(async () => (await chrome.action.getBadgeText({})) === '!', null, { timeout: 5000 });
  await page.reload();
  await page.waitForSelector('#app[data-ready="true"]');
  await goTab(page, 'review');
  assert.equal(await page.locator('[data-block="drift"]').count(), 1);
  assert.equal(await page.getAttribute('article[data-id="hyperlinkAuditing"]', 'data-status'), 'pending');
  await page.click('[data-action="fix"][data-id="hyperlinkAuditing"]');
  await page.waitForSelector('article[data-id="hyperlinkAuditing"][data-status="ok"]');
  await waitIdle(page);
  assert.equal(await page.evaluate(() => chrome.action.getBadgeText({})), '');
  step('si un ajuste arreglado vuelve a cambiar, Velar avisa y permite repararlo');

  // ---------- 6. Ventana emergente ----------
  const popup = await openUi(context, id, 'popup.html', { viewport: { width: 384, height: 600 } });
  assert.equal(Number(await popup.getAttribute('.score', 'data-score')), 100);
  await popup.screenshot({ path: join(shots, 'popup-claro.png'), fullPage: true });
  const dark = await openUi(context, id, 'popup.html', { viewport: { width: 384, height: 600 }, scheme: 'dark' });
  await dark.screenshot({ path: join(shots, 'popup-oscuro.png'), fullPage: true });
  const { LANGS, direction } = await import('../../extension/core/langs.js');
  const { loadDictionary } = await import('../../extension/i18n/index.js');
  for (const code of LANGS.filter((item) => item !== 'es').concat('es')) {
    const texts = await loadDictionary(code);
    await dark.selectOption('.lang select', code);
    await dark.waitForFunction(
      ([lang, title]) => document.documentElement.lang === lang && document.querySelector('.score-title')?.textContent === title,
      [code, texts.app.scoreHigh],
    );
    const look = await dark.evaluate(() => ({
      dir: document.documentElement.dir,
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      raw: [...document.querySelectorAll('h2, h3, button, p')].map((node) => node.textContent.trim()).filter((text) => /^[a-z]+[A-Z]\w+$/.test(text)),
    }));
    assert.deepEqual(look, { dir: direction(code), overflow: false, raw: [] }, `aspecto en ${code}`);
    if (['ar', 'de', 'ja', 'pl'].includes(code)) await dark.screenshot({ path: join(root, 'tests', 'e2e', 'screenshots', `idioma-${code}.png`) });
  }
  await popup.close();
  await dark.close();
  step(`la ventana emergente funciona en claro y oscuro y cabe en los ${LANGS.length} idiomas, con el árabe de derecha a izquierda`);

  // ---------- Informe de web rota ----------
  const reportHref = await page.evaluate(async () => {
    const { issueLink } = await import('./dom.js');
    return issueLink('Web rota: ejemplo.com', 'Sitio: ejemplo.com\nVersión de Velar: 0\n', 'Abrir').href;
  });
  const reportUrl = new URL(reportHref);
  assert.equal(reportUrl.origin + reportUrl.pathname, 'https://github.com/brigghouse/velar/issues/new');
  assert.deepEqual([...reportUrl.searchParams.keys()], ['title', 'body']);
  assert.equal(reportUrl.searchParams.get('title'), 'Web rota: ejemplo.com');
  assert.ok(!reportUrl.searchParams.get('body').includes('127.0.0.1'), 'el informe no debe llevar otros sitios');
  step('el informe de web rota es un enlace a GitHub con solo el sitio y la versión, que el usuario decide publicar');

  // ---------- Modo estricto: todo lo extra que no pide permisos ----------
  await page.goto(`chrome-extension://${id}/ui/options.html#review`);
  await page.reload();
  await page.waitForSelector('#app[data-ready="true"][data-tab="review"]');
  await page.click('[data-action="strict"]');
  await page.waitForSelector('[data-block="strict"]', { state: 'detached' });
  await waitIdle(page);
  for (const checkId of ['https', 'annoyances', 'social']) {
    await page.waitForSelector(`article[data-id="${checkId}"][data-status="ok"]`);
  }
  const extraStates = await page.evaluate(() => [...document.querySelectorAll('[data-group="extra"] article')]
    .map((node) => [node.dataset.id, node.dataset.status]));
  const stillOff = extraStates.filter(([, status]) => status !== 'ok' && status !== 'already').map(([checkId]) => checkId);
  assert.deepEqual(stillOff.sort(), ['gpc', 'params'], 'el modo estricto solo deja fuera lo que pide permisos');
  assert.equal(await worker.evaluate(() => chrome.permissions.contains({ origins: ['<all_urls>'] })), false);
  assert.deepEqual(await outcome(worker, { url: 'http://ejemplo.com/', type: 'main_frame' }), ['https']);
  assert.deepEqual(await outcome(worker, { url: 'https://ejemplo.com/', type: 'main_frame' }), []);
  const stillLocal = await context.newPage();
  const local = await stillLocal.goto(`${origin}/local`);
  assert.equal(local.status(), 200, 'la red local debe seguir funcionando por HTTP');
  assert.ok(stillLocal.url().startsWith('http://127.0.0.1'));
  await stillLocal.close();
  step(`modo estricto: ${extraStates.length - 2} protecciones extra con un clic y sin pedir permisos; HTTPS forzado salvo en red local`);

  // ---------- 7. Deshacer ----------
  await page.goto(`chrome-extension://${id}/ui/options.html#review`);
  await page.reload();
  await page.waitForSelector('#app[data-ready="true"][data-tab="review"]');
  await page.click('[data-action="undo"][data-id="thirdPartyCookies"]');
  await page.waitForSelector('article[data-id="thirdPartyCookies"][data-status="pending"]');
  await waitIdle(page);
  const cookies = await worker.evaluate(() => chrome.privacy.websites.thirdPartyCookiesAllowed.get({}));
  assert.equal(cookies.levelOfControl, 'controllable_by_this_extension');
  step('deshacer un ajuste devuelve el control al navegador');

  await page.click('[data-action="undo-all"]');
  await page.waitForSelector('[data-action="undo-all"]', { state: 'detached' });
  await waitIdle(page);
  assert.deepEqual(await worker.evaluate(() => chrome.declarativeNetRequest.getEnabledRulesets()), []);
  const leftovers = await worker.evaluate(async () => {
    const mine = [];
    for (const area of ['websites', 'network', 'services']) {
      for (const key of Object.keys(chrome.privacy[area])) {
        const setting = chrome.privacy[area][key];
        if (!setting?.get) continue;
        const details = await setting.get({});
        if (details.levelOfControl === 'controlled_by_this_extension') mine.push(`${area}.${key}`);
      }
    }
    return mine;
  });
  assert.deepEqual(leftovers, []);
  assert.deepEqual(await outcome(worker, gaScript), []);
  assert.equal(Number(await page.getAttribute('.score', 'data-score')), before);
  const stored = await worker.evaluate(() => chrome.storage.local.get(null));
  assert.deepEqual(stored.watch, {});
  step('«deshacer todo» deja el navegador exactamente como estaba');

  // ---------- 8. Cero red ----------
  const external = extensionRequests.filter((url) => !url.startsWith('chrome-extension://'));
  assert.deepEqual(external, [], `la extensión hizo peticiones externas: ${external.join(', ')}`);
  assert.deepEqual(pageProblems, [], `errores en las páginas de la extensión: ${pageProblems.join(' | ')}`);
  step(`la extensión no hizo ninguna petición externa (${extensionRequests.length} internas) y no hubo errores`);

  // Defensa en profundidad: aunque el código intentara conectarse, el navegador lo impide.
  const probe = () => new Promise((resolve) => {
    const target = typeof document === 'undefined' ? self : document;
    target.addEventListener('securitypolicyviolation', (event) => resolve(event.violatedDirective));
    fetch('https://example.com/').catch(() => {});
    setTimeout(() => resolve('sin bloqueo'), 3000);
  });
  assert.equal(await page.evaluate(probe), 'connect-src');
  assert.equal(await worker.evaluate(probe), 'connect-src');
  step('la política de contenido bloquea cualquier conexión externa desde la interfaz y desde el servicio de fondo');

  await context.close();
  open.pop();

  // ---------- 9. Protecciones extra (variante de prueba con el permiso ya concedido) ----------
  const granted = join(work, 'con-permiso');
  cpSync(dist, granted, { recursive: true });
  const manifest = JSON.parse(readFileSync(join(granted, 'manifest.json'), 'utf8'));
  manifest.host_permissions = manifest.optional_host_permissions;
  delete manifest.optional_host_permissions;
  writeFileSync(join(granted, 'manifest.json'), JSON.stringify(manifest));
  const extra = await launch(granted, 'extra');
  open.push(extra.context);
  const full = await openUi(extra.context, extra.id, 'options.html', { viewport: { width: 900, height: 1100 } });
  for (const checkId of ['gpc', 'params']) {
    await full.click(`[data-action="fix"][data-id="${checkId}"]`);
    await full.waitForSelector(`article[data-id="${checkId}"][data-status="ok"]`);
    await waitIdle(full);
  }
  seen.length = 0;
  const visit = await extra.context.newPage();
  await visit.goto(`${origin}/articulo?id=7&utm_source=boletin&fbclid=abc123&gclid=zzz`);
  const landed = new URL(visit.url());
  assert.equal(landed.search, '?id=7', `la dirección no se limpió: ${landed.search}`);
  const hit = seen.find((entry) => entry.url.startsWith('/articulo'));
  assert.equal(hit.url, '/articulo?id=7', 'el servidor llegó a ver las etiquetas de seguimiento');
  assert.equal(hit.gpc, '1', 'no se envió la señal Sec-GPC');
  step('extra: se quitan las etiquetas de seguimiento y se envía la señal GPC (comprobado en el servidor)');

  await full.click('[data-action="undo"][data-id="gpc"]');
  await full.waitForSelector('article[data-id="gpc"][data-status="off"]');
  await waitIdle(full);
  seen.length = 0;
  await visit.goto(`${origin}/otra`);
  assert.equal(seen.find((entry) => entry.url === '/otra').gpc, null);
  step('extra: al deshacer, la señal deja de enviarse');
  await extra.context.close();
  open.pop();
} catch (error) {
  failure = error;
} finally {
  for (const context of open) await context.close().catch(() => {});
  server.close();
  rmSync(work, { recursive: true, force: true });
}

if (failure) {
  console.error(`\nFALLO tras ${steps.length} pasos correctos:\n`, failure);
  process.exit(1);
}
console.log(`\n${steps.length} pasos correctos.`);
