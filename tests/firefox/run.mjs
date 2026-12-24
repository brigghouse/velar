// Prueba de Velar en un Firefox real, sin dependencias: habla con Firefox por Marionette,
// el mismo protocolo que usa geckodriver.
//   FIREFOX_BIN=/ruta/a/firefox node tests/firefox/run.mjs
// Sin FIREFOX_BIN usa el Firefox que instala Playwright.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import http from 'node:http';
import net from 'node:net';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const dist = join(root, 'dist', 'firefox');
const UUID = '6f1a2b3c-4d5e-4f60-8a7b-9c0d1e2f3a4b';
const ADDON_ID = 'velar@brigghouse.github.io';
const steps = [];
const step = (name) => { steps.push(name); console.log(`  ok  ${name}`); };
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

async function firefoxBinary() {
  if (process.env.FIREFOX_BIN) return process.env.FIREFOX_BIN;
  const { firefox } = await import('playwright');
  return firefox.executablePath();
}

function freePort() {
  return new Promise((done) => {
    const server = net.createServer();
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      server.close(() => done(port));
    });
  });
}

async function connect(port) {
  for (let attempt = 0; attempt < 120; attempt += 1) {
    try {
      const socket = await new Promise((done, fail) => {
        const candidate = net.connect(port, '127.0.0.1');
        candidate.once('connect', () => done(candidate));
        candidate.once('error', fail);
      });
      return socket;
    } catch {
      await sleep(500);
    }
  }
  throw new Error('Firefox no abrió el puerto de Marionette');
}

function marionette(socket) {
  let buffer = Buffer.alloc(0);
  let nextId = 0;
  const pending = new Map();
  let hello;
  const greeted = new Promise((done) => { hello = done; });
  socket.on('data', (chunk) => {
    buffer = Buffer.concat([buffer, chunk]);
    for (;;) {
      const colon = buffer.indexOf(':');
      if (colon < 0) return;
      const size = Number(buffer.subarray(0, colon).toString());
      if (buffer.length < colon + 1 + size) return;
      const message = JSON.parse(buffer.subarray(colon + 1, colon + 1 + size).toString());
      buffer = buffer.subarray(colon + 1 + size);
      if (!Array.isArray(message)) { hello(message); continue; }
      const [, id, error, result] = message;
      const waiter = pending.get(id);
      pending.delete(id);
      if (!waiter) continue;
      if (error) waiter.fail(new Error(`${error.error}: ${error.message}`));
      else waiter.done(result);
    }
  });
  const send = (name, params = {}) => new Promise((done, fail) => {
    nextId += 1;
    pending.set(nextId, { done, fail });
    const text = JSON.stringify([0, nextId, name, params]);
    socket.write(`${Buffer.byteLength(text)}:${text}`);
  });
  return { greeted, send };
}

// Página de prueba: pide un rastreador conocido y un recurso normal de otro origen.
const control = http.createServer((req, res) => {
  res.writeHead(200, { 'content-type': 'text/plain', 'access-control-allow-origin': '*' });
  res.end('ok');
});
await new Promise((done) => control.listen(0, '127.0.0.1', done));
const site = http.createServer((req, res) => {
  res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
  res.end(`<!doctype html><meta charset="utf-8"><p id="resultado">esperando</p><script>
    const probe = (url) => fetch(url, { mode: 'no-cors', cache: 'no-store' }).then(() => 'ok', () => 'blocked');
    Promise.all([probe('https://www.google-analytics.com/analytics.js'), probe('http://127.0.0.1:${control.address().port}/')])
      .then(([tracker, other]) => { document.getElementById('resultado').textContent = 'tracker:' + tracker + ' control:' + other; });
  </script>`);
});
await new Promise((done) => site.listen(0, '127.0.0.1', done));
const siteUrl = `http://127.0.0.1:${site.address().port}/`;

const port = await freePort();
const profile = mkdtempSync(join(tmpdir(), 'velar-firefox-'));
writeFileSync(join(profile, 'user.js'), [
  ['marionette.port', port],
  ['extensions.webextensions.uuids', JSON.stringify({ [ADDON_ID]: UUID })],
  ['browser.shell.checkDefaultBrowser', false],
  ['datareporting.policy.dataSubmissionEnabled', false],
  ['toolkit.telemetry.reportingpolicy.firstRun', false],
  ['browser.aboutwelcome.enabled', false],
  ['app.update.enabled', false],
].map(([name, value]) => `user_pref(${JSON.stringify(name)}, ${JSON.stringify(value)});`).join('\n'));

const binary = await firefoxBinary();
const browser = spawn(binary, ['-marionette', '-remote-allow-system-access', '-headless', '-no-remote', '-profile', profile], { stdio: 'ignore' });
let failed = null;
try {
  const client = marionette(await connect(port));
  await client.greeted;
  const session = await client.send('WebDriver:NewSession', { capabilities: { alwaysMatch: { acceptInsecureCerts: false } } });
  const version = session.capabilities.browserVersion;
  await client.send('Addon:Install', { path: dist, temporary: true });

  const js = (script, args = []) => client.send('WebDriver:ExecuteScript', { script, args }).then((reply) => reply.value);
  const waitFor = async (script, what, timeout = 40000) => {
    const end = Date.now() + timeout;
    for (;;) {
      const value = await js(script).catch(() => null);
      if (value) return value;
      if (Date.now() > end) throw new Error(`no se cumplió: ${what}`);
      await sleep(300);
    }
  };
  // Firefox no deja navegar por Marionette a una página de extensión, así que se usa
  // la pestaña que Velar abre al instalarse y otra pestaña aparte para la página de prueba.
  const switchTo = (handle) => client.send('WebDriver:SwitchToWindow', { handle });
  const findExtensionTab = async () => {
    const end = Date.now() + 30000;
    for (;;) {
      for (const handle of await client.send('WebDriver:GetWindowHandles')) {
        await switchTo(handle);
        const { value: url } = await client.send('WebDriver:GetCurrentURL');
        if (url.startsWith(`moz-extension://${UUID}/`)) return handle;
      }
      if (Date.now() > end) throw new Error('Velar no abrió su página al instalarse');
      await sleep(500);
    }
  };
  const extensionTab = await findExtensionTab();
  const { handle: siteTab } = await client.send('WebDriver:NewWindow', { type: 'tab' });
  const openReview = async () => {
    await switchTo(extensionTab);
    await js('location.hash = "#review"; location.reload()').catch(() => {});
    await sleep(500);
    await waitFor('return document.querySelector("#app")?.dataset.ready === "true" && document.querySelector("#app").dataset.tab === "review"', 'la página de Velar carga');
  };
  const statuses = () => js(`return Object.fromEntries([...document.querySelectorAll('article.item[data-id]')]
    .map((node) => [node.dataset.id, node.dataset.status]))`);
  const score = () => js('return Number(document.querySelector(".score").dataset.score)');
  const probe = async () => {
    await switchTo(siteTab);
    await client.send('WebDriver:Navigate', { url: `${siteUrl}?t=${Date.now()}` });
    return waitFor('const t = document.getElementById("resultado").textContent; return t.startsWith("tracker:") ? t : null', 'la página de prueba responde');
  };

  step(`Firefox ${version} acepta la extensión y Velar abre su página de bienvenida`);

  const baseline = await probe();
  assert.match(baseline, /control:ok/, `la página de prueba no funciona: ${baseline}`);
  const online = baseline.startsWith('tracker:ok');

  await openReview();
  const before = await statuses();
  const initial = await score();
  for (const id of ['trackers', 'ads', 'cloaked', 'danger', 'ffCookies', 'ffTracking', 'webrtc']) {
    assert.ok(id in before, `falta la comprobación ${id} en Firefox`);
  }
  for (const id of ['topics', 'fledge', 'adMeasurement', 'thirdPartyCookies']) {
    assert.ok(!(id in before), `${id} es de Chrome y no debería salir en Firefox`);
  }
  assert.equal(before.trackers, 'pending');
  step(`la revisión muestra ${Object.keys(before).length} comprobaciones propias de Firefox, puntuación inicial ${initial}`);

  await js('document.querySelector("[data-action=\\"fix-all\\"]").click()');
  await waitFor('return document.querySelector(".score")?.dataset.score === "100" && !document.querySelector("button.btn:disabled")', '«arreglar todo» llega a 100', 90000);
  const fixed = await statuses();
  for (const id of ['trackers', 'ads', 'cloaked', 'danger']) assert.equal(fixed[id], 'ok', `${id} tras arreglar`);
  for (const id of ['ffCookies', 'ffTracking', 'webrtc']) assert.ok(['ok', 'already'].includes(fixed[id]), `${id} tras arreglar: ${fixed[id]}`);
  step('«arreglar todo» deja la puntuación en 100 con las listas y los ajustes de Firefox activos');

  const after = await probe();
  assert.match(after, /^tracker:blocked control:ok$/, `Firefox no cortó el rastreador: ${after}`);
  step(online
    ? 'en una página real Firefox corta la petición al rastreador y deja pasar la normal'
    : 'en una página real la petición al rastreador no sale y la normal pasa (sin internet no se pudo comparar con el antes)');

  await openReview();
  await js('document.querySelector("[data-action=\\"strict\\"]").click()');
  await waitFor('return !document.querySelector("[data-block=\\"strict\\"]") && !document.querySelector("button.btn:disabled")', 'el modo estricto termina', 90000);
  const strict = await statuses();
  for (const id of ['https', 'annoyances', 'social', 'referrers', 'ffFingerprint']) assert.equal(strict[id], 'ok', `${id} en modo estricto`);
  assert.notEqual(strict.gpc, 'ok');
  assert.equal(await js('return document.querySelector(".banner.warn")?.textContent ?? null'), null, 'el modo estricto dio un error');
  step('el modo estricto activa los extras sin permisos y deja fuera los que los piden');

  await js('document.querySelector("[data-action=\\"undo-all\\"]").click()');
  await waitFor('return !document.querySelector("[data-action=\\"undo-all\\"]") && !document.querySelector("button.btn:disabled")', '«deshacer todo» termina', 90000);
  const undone = await statuses();
  assert.equal(await score(), initial);
  for (const id of ['trackers', 'ads', 'cloaked', 'danger']) assert.equal(undone[id], 'pending');
  if (online) assert.match(await probe(), /^tracker:ok control:ok$/);
  step('«deshacer todo» devuelve Firefox a como estaba');

  await client.send('WebDriver:DeleteSession').catch(() => {});
} catch (error) {
  failed = error;
} finally {
  browser.kill();
  control.close();
  site.close();
}
if (failed) {
  console.error(`\nFALLO tras ${steps.length} pasos correctos:\n`, failed);
  process.exit(1);
}
console.log(`\n${steps.length} pasos correctos en Firefox.`);
