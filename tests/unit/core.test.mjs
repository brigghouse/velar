import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

import { normalizeHost, sanitizeExceptions, exceptionRules, MAX_EXCEPTIONS } from '../../extension/core/hosts.js';
import { computeScore, gradeFor } from '../../extension/core/score.js';
import { CHECKS, GROUPS, valueMatches, watchDescriptor } from '../../extension/core/checks.js';
import { PLAN, PLAN_AREAS, planProgress, sanitizePlanDone } from '../../extension/core/plan.js';
import { NATIVE_LIMIT, NATIVE_RULESETS, nativeRules, urlFilter } from '../../tools/native-rules.mjs';
import { loadDictionary } from '../../extension/i18n/index.js';
import { LANGS, LANG_NAMES, direction, matchLanguage } from '../../extension/core/langs.js';

import {
  parseLine, buildRuleset, buildParamsRuleset, buildGpcRuleset, buildAll, buildDomainRuleset, buildHttpsRuleset,
  parseDomainList, statsModule, TRACKING_PARAMS,
} from '../../tools/build-rules.mjs';

const DICTS = {};
for (const code of LANGS) DICTS[code] = await loadDictionary(code);
const { es, en } = DICTS;
// Chrome no admite fichas en euskera ni gallego; la interfaz sí los tiene.
const NO_STORE_LISTING = ['eu', 'gl'];
const LOCALE_DIRS = { zh: 'zh_CN' };

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

test('normalizeHost acepta dominios normales y los simplifica', () => {
  assert.equal(normalizeHost('Ejemplo.com'), 'ejemplo.com');
  assert.equal(normalizeHost('https://www.ejemplo.com/ruta?x=1#y'), 'ejemplo.com');
  assert.equal(normalizeHost('  sub.ejemplo.co.uk  '), 'sub.ejemplo.co.uk');
  assert.equal(normalizeHost('http://127.0.0.1:8080/'), '127.0.0.1');
  assert.equal(normalizeHost('mañana.es'), 'xn--maana-pta.es');
  assert.equal(normalizeHost('ejemplo.com.'), 'ejemplo.com');
});

test('normalizeHost rechaza todo lo que no es un dominio', () => {
  const bad = [
    '', '   ', null, undefined, 42, {}, 'localhost', 'javascript:alert(1)', 'data:text/html,x',
    'file:///etc/passwd', 'chrome://settings', 'https://usuario:clave@ejemplo.com', 'ejemplo', 'a.b',
    '*.ejemplo.com', 'ejemplo.com,otro.com', 'ejem plo.com', '-ejemplo.com', 'ejemplo-.com',
    'http://[::1]/', '999.999.999.999', 'ejemplo.123', '<script>.com', 'a'.repeat(300) + '.com',
    'x'.repeat(3000),
  ];
  for (const value of bad) {
    assert.equal(normalizeHost(value), null, `debería rechazar: ${String(value).slice(0, 40)}`);
  }
});

test('sanitizeExceptions limpia, ordena, quita duplicados y limita', () => {
  assert.deepEqual(sanitizeExceptions(['b.com', 'a.com', 'www.a.com', 'nope', 7]), ['a.com', 'b.com']);
  assert.deepEqual(sanitizeExceptions('a.com'), []);
  const many = Array.from({ length: MAX_EXCEPTIONS + 50 }, (_, i) => `sitio${i}.com`);
  assert.equal(sanitizeExceptions(many).length, MAX_EXCEPTIONS);
});

test('exceptionRules crea dos reglas por sitio con prioridad sobre los bloqueos', () => {
  const rules = exceptionRules(['b.com', 'a.com']);
  assert.equal(rules.length, 4);
  assert.equal(new Set(rules.map((rule) => rule.id)).size, 4);
  assert.ok(rules.every((rule) => rule.id >= 1000 && rule.priority > 1));
  assert.deepEqual(rules[0].condition.requestDomains, ['a.com']);
  assert.equal(rules[0].action.type, 'allowAllRequests');
  assert.deepEqual(rules[1].condition.initiatorDomains, ['a.com']);
});

test('computeScore solo cuenta lo recomendado y disponible', () => {
  const results = [
    { available: true, level: 'recommended', weight: 20, ok: true },
    { available: true, level: 'recommended', weight: 10, ok: false },
    { available: false, level: 'recommended', weight: 50, ok: false },
    { available: true, level: 'extra', weight: 0, ok: true },
  ];
  assert.deepEqual(computeScore(results), { score: 67, done: 1, pending: 1, count: 2, grade: 'medium' });
  assert.equal(computeScore([]).score, 0);
  assert.equal(gradeFor(100), 'high');
  assert.equal(gradeFor(59), 'low');
});

test('el catálogo de comprobaciones es coherente', () => {
  const ids = CHECKS.map((check) => check.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const check of CHECKS) {
    assert.ok(['setting', 'ruleset'].includes(check.kind));
    assert.ok(['recommended', 'extra'].includes(check.level));
    if (check.level === 'extra') assert.equal(check.weight, 0);
    if (check.level === 'recommended') assert.ok(check.weight > 0);
    if (check.needsHost) assert.equal(check.level, 'extra', 'pedir acceso a todas las webs nunca es parte de lo recomendado');
    if (check.kind === 'setting') assert.ok(valueMatches(check, check.want), `${check.id}: el valor deseado debe darse por bueno`);
  }
});

test('valueMatches y watchDescriptor', () => {
  const webrtc = CHECKS.find((check) => check.id === 'webrtc');
  assert.ok(valueMatches(webrtc, 'disable_non_proxied_udp'));
  assert.ok(!valueMatches(webrtc, 'default'));
  const cookies = CHECKS.find((check) => check.id === 'ffCookies');
  assert.ok(valueMatches(cookies, { behavior: 'reject_all' }));
  assert.ok(!valueMatches(cookies, { behavior: 'allow_all' }));
  assert.ok(!valueMatches(cookies, undefined));
  assert.deepEqual(watchDescriptor(CHECKS.find((check) => check.id === 'topics')), {
    area: 'websites', key: 'topicsEnabled', prop: null, accept: [false],
  });
});

test('el servicio de fondo vigila exactamente los ajustes del catálogo', () => {
  const background = readFileSync(join(root, 'extension', 'background.js'), 'utf8');
  const pairs = [...background.matchAll(/\['(websites|network|services)', '(\w+)'\]/g)].map((m) => `${m[1]}.${m[2]}`).sort();
  const expected = CHECKS.filter((check) => check.kind === 'setting').map((check) => `${check.area}.${check.key}`).sort();
  assert.deepEqual(pairs, expected);
});

// Forma de un diccionario: todas las rutas de claves, con el número de elementos de las listas.
function shape(value, path = '') {
  if (Array.isArray(value)) return [`${path}[${value.length}]`];
  if (value !== null && typeof value === 'object') {
    return Object.keys(value).sort().flatMap((key) => shape(value[key], `${path}.${key}`));
  }
  return [path];
}

function leaves(value, path = '') {
  if (typeof value === 'string') return [[path, value]];
  return Object.entries(value).flatMap(([key, child]) => leaves(child, `${path}.${key}`));
}

test('todos los idiomas tienen exactamente las mismas claves, marcadores y comprobaciones', () => {
  assert.deepEqual(Object.keys(DICTS).sort(), [...LANGS].sort());
  assert.deepEqual(Object.keys(LANG_NAMES).sort(), [...LANGS].sort());
  const reference = shape(es);
  const placeholders = (text) => (text.match(/\{\w+\}/g) ?? []).sort();
  const spanish = new Map(leaves(es));
  for (const [code, dict] of Object.entries(DICTS)) {
    assert.deepEqual(shape(dict), reference, `claves de ${code}`);
    assert.deepEqual(Object.keys(dict.checks).sort(), CHECKS.map((check) => check.id).sort());
    for (const [path, text] of leaves(dict)) {
      assert.ok(text.trim().length > 0, `${code}${path} vacío`);
      assert.deepEqual(placeholders(text), placeholders(spanish.get(path)), `marcadores de ${code}${path}`);
      assert.ok(!/ [—–] /.test(text), `${code}${path} usa una raya como pausa`);
    }
    // En chino, japonés y coreano dos caracteres ya pueden ser un título completo.
    const shortest = ['zh', 'ja', 'ko'].includes(code) ? 2 : 6;
    for (const [id, texts] of Object.entries(dict.checks)) {
      for (const key of ['title', 'what', 'who', 'fix']) {
        assert.ok(typeof texts[key] === 'string' && texts[key].length >= shortest, `${code} ${id}.${key}`);
      }
    }
  }
});

test('el idioma se elige por el del navegador y cae en inglés', () => {
  assert.equal(matchLanguage('es-ES'), 'es');
  assert.equal(matchLanguage('fr_CA'), 'fr');
  assert.equal(matchLanguage('pt-BR'), 'pt');
  assert.equal(matchLanguage('IT'), 'it');
  assert.equal(matchLanguage('zh-Hans-CN'), 'zh');
  assert.equal(matchLanguage('ar-EG'), 'ar');
  assert.equal(direction('ar'), 'rtl');
  assert.equal(direction('es'), 'ltr');
  for (const other of ['fi-FI', 'xx', '', null, undefined, 'esperanto']) assert.equal(matchLanguage(other), 'en');
});

test('las fichas de las tiendas existen en todos los idiomas admitidos y caben en el límite', () => {
  for (const code of LANGS.filter((item) => !NO_STORE_LISTING.includes(item))) {
    const messages = JSON.parse(readFileSync(join(root, 'extension', '_locales', LOCALE_DIRS[code] ?? code, 'messages.json'), 'utf8'));
    assert.ok(messages.extName.message.startsWith('Velar'));
    assert.ok(messages.extName.message.length <= 45, `nombre de ${code}`);
    assert.ok(messages.extDescription.message.length <= 132, `descripción de ${code}`);
  }
});

test('parseLine solo acepta reglas de dominio puro', () => {
  assert.deepEqual(parseLine('||rastreador.com^'), {
    domain: 'rastreador.com', thirdParty: false,
    types: ['font', 'image', 'media', 'object', 'other', 'ping', 'script', 'stylesheet', 'sub_frame', 'websocket', 'xmlhttprequest'],
  });
  assert.deepEqual(parseLine('||a.com^$script,third-party,xmlhttprequest'), {
    domain: 'a.com', thirdParty: true, types: ['script', 'xmlhttprequest'],
  });
  assert.equal(parseLine('||a.com^$third-party,~image').types.includes('image'), false);
  for (const line of [
    '! comentario', '||a.com/ruta^', '||a.com^$document', '||a.com^$popup', '||a.com^$third-party,domain=~b.com',
    '@@||a.com^', '/anuncio.js', '||*.a.com^', '||a^', '||a.com^$redirect=noop.js', '||A.COM^$csp=x',
  ]) {
    assert.equal(parseLine(line), null, line);
  }
});

test('buildRuleset agrupa, no repite y nunca bloquea la página principal', () => {
  const { rules, accepted, skipped } = buildRuleset(['||b.com^\n||a.com^\n||a.com^\n||c.com^$third-party\n||d.com^$document\n']);
  assert.equal(accepted, 4);
  assert.equal(skipped, 1);
  assert.equal(rules.length, 2);
  for (const rule of rules) {
    assert.equal(rule.action.type, 'block');
    assert.ok(!rule.condition.resourceTypes.includes('main_frame'));
    assert.deepEqual([...rule.condition.requestDomains].sort(), rule.condition.requestDomains);
    assert.equal(new Set(rule.condition.requestDomains).size, rule.condition.requestDomains.length);
  }
});

test('las reglas incluidas en la extensión están al día con las listas', () => {
  const { rulesets, stats } = buildAll();
  for (const [name, rules] of Object.entries(rulesets)) {
    const saved = readFileSync(join(root, 'extension', 'rules', `${name}.json`), 'utf8');
    assert.equal(saved, `${JSON.stringify(rules)}\n`, `rules/${name}.json no coincide con las listas`);
  }
  assert.equal(readFileSync(join(root, 'extension', 'core', 'stats.js'), 'utf8'), statsModule(stats));
  const domains = new Set(rulesets.trackers.flatMap((rule) => rule.condition.requestDomains));
  for (const known of ['google-analytics.com', 'hotjar.com', 'scorecardresearch.com', 'clarity.ms']) {
    assert.ok(domains.has(known), `falta ${known}`);
  }
  assert.ok(stats.cloaked > 100000 && stats.danger > 10000 && stats.ads > 30000);
});

test('listas de dominios sueltos y regla de HTTPS', () => {
  assert.deepEqual(parseDomainList('# nota\n! otra\nB.com\n\na.com\nno valido\n-x.com\na.com\n'), ['a.com', 'b.com']);
  const [cloaked] = buildDomainRuleset(['a.com\n'], { mainFrame: false });
  assert.ok(!cloaked.condition.resourceTypes.includes('main_frame'));
  const [danger] = buildDomainRuleset(['a.com\n'], { mainFrame: true });
  assert.ok(danger.condition.resourceTypes.includes('main_frame'));
  const https = buildHttpsRuleset();
  assert.equal(https[0].action.type, 'upgradeScheme');
  assert.equal(https[0].condition.urlFilter, '|http://');
  assert.ok(https.slice(1).every((rule) => rule.action.type === 'allow' && rule.priority > https[0].priority));
  assert.equal(new Set(https.map((rule) => rule.id)).size, https.length);
});

test('plan de privacidad: datos coherentes y traducidos', () => {
  const ids = PLAN.map((item) => item.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const item of PLAN) assert.ok(PLAN_AREAS.includes(item.area));
  for (const dict of Object.values(DICTS)) {
    assert.deepEqual(Object.keys(dict.plan.items).sort(), [...ids].sort());
    assert.deepEqual(Object.keys(dict.plan.areas).sort(), [...PLAN_AREAS].sort());
    for (const copy of Object.values(dict.plan.items)) {
      for (const key of ['title', 'why', 'how']) assert.ok(copy[key].length > 5);
    }
  }
  assert.deepEqual(Object.keys(es.exposure.signals).sort(), Object.keys(en.exposure.signals).sort());
  assert.deepEqual(sanitizePlanDone(['vpn', 'vpn', 'inventado', 7, 'tor']), ['tor', 'vpn']);
  assert.deepEqual(sanitizePlanDone('vpn'), []);
  assert.deepEqual(planProgress(['vpn']), { done: 1, total: PLAN.length });
});

test('cada comprobación pertenece a un grupo conocido', () => {
  for (const check of CHECKS) assert.ok(GROUPS.includes(check.group), check.id);
  for (const check of CHECKS.filter((item) => item.group === 'extra')) assert.equal(check.level, 'extra');
});

test('las reglas de enlaces y GPC tienen la forma esperada', () => {
  const params = buildParamsRuleset();
  assert.equal(params.length, TRACKING_PARAMS.length);
  assert.equal(new Set(TRACKING_PARAMS).size, TRACKING_PARAMS.length);
  for (const rule of params) {
    assert.equal(rule.action.type, 'redirect');
    assert.match(rule.condition.urlFilter, /^\^[\w-]+=$/);
    assert.ok(!('regexFilter' in rule.condition));
    assert.ok(!('url' in rule.action.redirect), 'nunca se redirige a otra dirección, solo se limpia la misma');
  }
  const [gpc] = buildGpcRuleset();
  assert.deepEqual(gpc.action.requestHeaders, [{ header: 'Sec-GPC', operation: 'set', value: '1' }]);
});

test('el modo estricto nunca incluye lo que pide permisos, lo bloqueado ni lo que ya está bien', async () => {
  const { isStrictCandidate } = await import('../../extension/core/engine.js');
  const base = { available: true, ok: false, canFix: true, needsHost: false };
  assert.equal(isStrictCandidate(base), true);
  assert.equal(isStrictCandidate({ ...base, needsHost: true }), false);
  assert.equal(isStrictCandidate({ ...base, ok: true }), false);
  assert.equal(isStrictCandidate({ ...base, canFix: false }), false);
  assert.equal(isStrictCandidate({ ...base, available: false }), false);
});

test('la app de iPhone tiene los mismos textos en todos sus idiomas y cita bien el botón de la extensión', async () => {
  const { TEXTS, GUIDES, GUIDE_GROUPS } = await import('../../ios/textos.mjs');
  for (const code of Object.keys(TEXTS)) assert.ok(LANGS.includes(code));
  assert.ok(TEXTS.en, 'el inglés es el idioma de reserva');
  const swift = readFileSync(join(root, 'ios', 'Velar', 'Texts.swift'), 'utf8');
  const listed = [...swift.match(/supported = \[([^\]]+)\]/)[1].matchAll(/"([a-z]{2})"/g)].map((match) => match[1]);
  assert.deepEqual(listed.sort(), Object.keys(TEXTS).sort(), 'Texts.swift y textos.mjs deben tener los mismos idiomas');
  const reference = shape(TEXTS.es);
  for (const [code, texts] of Object.entries(TEXTS)) {
    assert.deepEqual(shape(texts), reference, `claves de ${code}`);
    assert.deepEqual(Object.keys(texts.guides).sort(), GUIDES.map((guide) => guide.id).sort());
    assert.deepEqual(Object.keys(texts.groups).sort(), [...GUIDE_GROUPS].sort());
    for (const [path, text] of leaves(texts)) {
      assert.ok(text.trim().length > 0, `${code}${path} vacío`);
      assert.ok(!/ [—–] /.test(text), `${code}${path} usa una raya como pausa`);
    }
    assert.ok(texts.ui.progress.includes('{done}') && texts.ui.progress.includes('{total}'));
    // El paso que manda pulsar el botón debe usar el nombre exacto que muestra la extensión.
    assert.ok(texts.enableSteps.some((step) => step.includes(DICTS[code].app.fixAll)), `botón en ${code}`);
    // Hay que encender dos elementos y el segundo se cita con el nombre que enseña iOS.
    const locale = JSON.parse(readFileSync(join(root, 'extension', '_locales', code === 'zh' ? 'zh_CN' : code, 'messages.json'), 'utf8'));
    assert.ok(texts.enableSteps[1].includes(locale.extName.message), `nombre de la extensión en ${code}`);
    assert.equal(texts.enableSteps.length, 5, `pasos en ${code}`);
  }
  for (const guide of GUIDES) assert.ok(GUIDE_GROUPS.includes(guide.group));
});

test('arreglar listas va en una sola petición y avisa si el navegador no las activa de verdad', async () => {
  const { api } = await import('../../extension/core/platform.js').catch(() => ({}));
  assert.equal(api, undefined, 'fuera del navegador no hay API');
  const { execFileSync } = await import('node:child_process');
  // En otro proceso, para simular un navegador sin afectar a las demás pruebas.
  const script = `
    const mode = process.argv[1];
    const enabled = new Set(); const calls = []; const store = {};
    const ids = ['trackers', 'ads', 'danger'];
    globalThis.chrome = {
      runtime: { getManifest: () => ({ declarative_net_request: { rule_resources: ids.map((id) => ({ id })) } }) },
      permissions: { contains: async () => false, remove: async () => true },
      storage: { local: { get: async () => store, set: async (next) => Object.assign(store, next) } },
      declarativeNetRequest: {
        getEnabledRulesets: async () => [...enabled],
        updateEnabledRulesets: async ({ enableRulesetIds = [] }) => {
          calls.push(enableRulesetIds);
          if (mode === 'silencio') return;
          if (mode === 'no-cabe' && enableRulesetIds.length > 1) throw new Error('quota');
          enableRulesetIds.forEach((id) => enabled.add(id));
        },
      },
    };
    const { fixAllRecommended } = await import(process.argv[2]);
    const failed = await fixAllRecommended();
    console.log(JSON.stringify({ failed: failed.sort(), calls: calls.length, enabled: [...enabled].sort() }));
  `;
  const engine = new URL('../../extension/core/engine.js', import.meta.url).href;
  const simulate = (mode) => JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', script, mode, engine], { encoding: 'utf8' }));
  assert.deepEqual(simulate('normal'), { failed: [], calls: 1, enabled: ['ads', 'danger', 'trackers'] });
  assert.deepEqual(simulate('no-cabe'), { failed: [], calls: 4, enabled: ['ads', 'danger', 'trackers'] });
  assert.deepEqual(simulate('silencio').failed, ['ads', 'danger', 'trackers']);
});

test('el bloqueador nativo de iPhone corta solo lo que debe y cabe en el límite de Apple', () => {
  const load = (id) => JSON.parse(readFileSync(join(root, 'extension', 'rules', `${id}.json`), 'utf8'));
  const all = NATIVE_RULESETS.flatMap((id) => nativeRules(load(id)));
  assert.ok(all.length <= NATIVE_LIMIT, `${all.length} reglas`);
  const domains = NATIVE_RULESETS.flatMap((id) => load(id).flatMap((rule) => rule.condition.requestDomains));
  assert.equal(all.length, domains.length, 'una regla por dominio');

  const filter = new RegExp(urlFilter('malo.com'));
  for (const url of ['https://malo.com/', 'https://a.b.malo.com/x.js', 'http://malo.com:8080/', 'wss://malo.com/s']) {
    assert.ok(filter.test(url), `debe cortar ${url}`);
  }
  for (const url of ['https://nomalo.com/', 'https://malo.com.es/', 'https://web.es/?u=https://malo.com/', 'https://maloxcom/']) {
    assert.ok(!filter.test(url), `no debe cortar ${url}`);
  }

  // Los rastreadores y anuncios solo se cortan dentro de otras webs; las webs peligrosas, siempre.
  for (const id of ['trackers', 'ads']) {
    assert.ok(nativeRules(load(id)).every((rule) => rule.trigger['load-type']?.[0] === 'third-party'), id);
  }
  assert.ok(nativeRules(load('danger')).every((rule) => Object.keys(rule.trigger).length === 1), 'danger');
  assert.throws(() => nativeRules([{ id: 1, action: { type: 'allow' }, condition: { requestDomains: ['a.com'], resourceTypes: ['script'] } }]));
});
