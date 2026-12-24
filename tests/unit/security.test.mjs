// Garantías de seguridad y privacidad que no deben romperse nunca.
// Si una de estas pruebas falla, el cambio no entra.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative } from 'node:path';
import { manifestFor } from '../../tools/build.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const extension = join(root, 'extension');

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

const files = walk(extension);
const code = files.filter((path) => /\.(js|html|css)$/.test(path));
// La licencia de la tipografía cita sus propias direcciones: es texto, no código.

const ALLOWED_PERMISSIONS = ['activeTab', 'declarativeNetRequest', 'privacy', 'storage'];

for (const target of ['chromium', 'firefox', 'safari']) {
  test(`manifiesto de ${target}: permisos mínimos y sin acceso a páginas`, () => {
    const manifest = manifestFor(target);
    assert.equal(manifest.manifest_version, 3);
    for (const permission of manifest.permissions) {
      assert.ok(ALLOWED_PERMISSIONS.includes(permission), `permiso no permitido: ${permission}`);
    }
    assert.equal(manifest.host_permissions, undefined, 'no se pide acceso a ninguna web al instalar');
    assert.deepEqual(manifest.optional_host_permissions, ['<all_urls>']);
    assert.equal(manifest.content_scripts, undefined, 'no se inyecta código en las páginas');
    assert.equal(manifest.web_accessible_resources, undefined, 'las webs no pueden detectar la extensión por sus recursos');
    assert.equal(manifest.externally_connectable, undefined);
    assert.equal(manifest.optional_permissions, undefined);
    assert.equal(manifest.update_url, undefined);
    for (const ruleset of manifest.declarative_net_request.rule_resources) {
      assert.equal(ruleset.enabled, false, 'nada se activa sin que el usuario lo pida');
    }
  });

  test(`manifiesto de ${target}: política de contenido que impide cualquier conexión`, () => {
    const csp = manifestFor(target).content_security_policy.extension_pages;
    const directives = Object.fromEntries(csp.split(';').map((part) => {
      const [name, ...values] = part.trim().split(/\s+/);
      return [name, values.join(' ')];
    }));
    assert.equal(directives['default-src'], "'none'");
    assert.equal(directives['connect-src'], "'none'");
    assert.equal(directives['script-src'], "'self'");
    assert.equal(directives['font-src'], "'self'");
    assert.equal(directives['object-src'], "'none'");
    assert.equal(directives['base-uri'], "'none'");
    assert.equal(directives['form-action'], "'none'");
    assert.ok(!/unsafe|https?:|\*/.test(csp));
  });
}

test('Safari no lleva la lista grande y las demás variantes sí', () => {
  const ids = (target) => manifestFor(target).declarative_net_request.rule_resources.map((item) => item.id);
  const hasCloaked = (target) => ids(target).some((id) => id.startsWith('cloaked'));
  assert.ok(hasCloaked('chromium'));
  assert.ok(hasCloaked('firefox'));
  assert.ok(!hasCloaked('safari'));
  // Las tiendas rechazan archivos de más de 5 MB.
  for (const path of files) assert.ok(statSync(path).size < 4.5 * 1024 * 1024, `${relative(root, path)} es demasiado grande`);
  for (const id of ids('chromium')) {
    assert.ok(statSync(join(extension, 'rules', `${id}.json`)).size > 0, `falta rules/${id}.json`);
  }
});

test('el código no contiene formas de enviar datos ni de ejecutar texto', () => {
  const banned = [
    [/\bfetch\s*\(/, 'fetch'],
    [/XMLHttpRequest/, 'XMLHttpRequest'],
    [/\bWebSocket\b/, 'WebSocket'],
    [/\bEventSource\b/, 'EventSource'],
    [/sendBeacon/, 'sendBeacon'],
    [/\beval\s*\(/, 'eval'],
    [/new\s+Function\b/, 'new Function'],
    [/\.innerHTML\b|\.outerHTML\b|insertAdjacentHTML|document\.write/, 'HTML a partir de texto'],
    [/\bimport\s*\(/, 'import dinámico'],
    [/importScripts/, 'importScripts'],
    [/setTimeout\s*\(\s*['"`]|setInterval\s*\(\s*['"`]/, 'temporizador con texto'],
    [/storage\.sync/, 'storage.sync'],
    [/chrome\.cookies|\.history\b|webRequest|\.scripting\b|\.debugger\b|nativeMessaging/, 'API invasiva'],
  ];
  for (const path of code.filter((item) => item.endsWith('.js'))) {
    const text = readFileSync(path, 'utf8');
    for (const [pattern, name] of banned) {
      assert.ok(!pattern.test(text), `${relative(root, path)} usa ${name}`);
    }
  }
});

test('la prueba de WebRTC es local: sin servidores y solo en la pantalla de exposición', () => {
  for (const path of code.filter((item) => item.endsWith('.js'))) {
    const text = readFileSync(path, 'utf8');
    if (path.endsWith(join('ui', 'exposure.js'))) {
      const uses = [...text.matchAll(/new RTCPeerConnection\(([^)]*)\)/g)].map((match) => match[1].replace(/\s+/g, ''));
      assert.deepEqual(uses, ['{iceServers:[]}']);
      assert.ok(!/stun:|turn:/i.test(text));
    } else {
      assert.ok(!/RTCPeerConnection/.test(text), `${relative(root, path)} usa RTCPeerConnection`);
    }
  }
});

test('las únicas direcciones externas son los enlaces declarados, que solo abre el usuario', async () => {
  const { LINKS } = await import('../../extension/ui/dom.js');
  const allowed = new Set(Object.values(LINKS));
  assert.deepEqual([...allowed].sort(), [
    'https://coveryourtracks.eff.org/', 'https://github.com/brigghouse/velar', 'https://github.com/brigghouse/velar/issues/new',
    'https://haveibeenpwned.com/',
    'https://mullvad.net/browser', 'https://myactivity.google.com/activitycontrols', 'https://www.privacyguides.org/',
    'https://www.torproject.org/',
  ]);
  for (const path of code) {
    const text = readFileSync(path, 'utf8');
    for (const [url] of text.matchAll(/(?:https?|wss?):\/\/[^\s'"`)<>]+/g)) {
      if (url.startsWith('http://www.w3.org/')) continue; // espacio de nombres SVG, no es una petición
      if (url === 'https://${text}') continue; // plantilla interna para interpretar un dominio
      assert.ok(allowed.has(url), `${relative(root, path)} contiene ${url}`);
    }
  }
});

test('las páginas no llevan código en línea ni recursos remotos', () => {
  for (const path of code.filter((item) => item.endsWith('.html'))) {
    const html = readFileSync(path, 'utf8');
    assert.ok(!/<script(?![^>]*\bsrc=)[^>]*>/i.test(html), `${relative(root, path)}: script en línea`);
    assert.ok(!/\son\w+\s*=/i.test(html), `${relative(root, path)}: manejador en línea`);
    assert.ok(!/style\s*=/i.test(html), `${relative(root, path)}: estilo en línea`);
    assert.ok(!/(src|href)\s*=\s*["']?(https?:)?\/\//i.test(html), `${relative(root, path)}: recurso remoto`);
    assert.match(html, /<meta name="referrer" content="no-referrer">/);
  }
  for (const path of code.filter((item) => item.endsWith('.css'))) {
    const css = readFileSync(path, 'utf8');
    assert.ok(!/@import/i.test(css), `${relative(root, path)}: @import en CSS`);
    for (const [, target] of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) {
      assert.match(target, /^\.\.\/fonts\/[\w.-]+\.woff2$/, `${relative(root, path)}: recurso no local ${target}`);
    }
  }
});

test('la extensión solo contiene los tipos de archivo esperados', () => {
  for (const path of files) {
    assert.match(path, /\.(js|json|html|css|png|woff2)$|fonts[\\/]OFL\.txt$/, `archivo inesperado: ${relative(root, path)}`);
  }
});

test('las reglas solo bloquean, limpian la dirección o añaden la cabecera GPC', () => {
  const allowed = {
    'trackers.json': ['block'], 'ads.json': ['block'], 'cloaked.json': ['block'], 'annoyances.json': ['block'], 'social.json': ['block'],
    'danger.json': ['block'], 'https.json': ['upgradeScheme', 'allow'], 'params.json': ['redirect'], 'gpc.json': ['modifyHeaders'],
  };
  const present = readdirSync(join(extension, 'rules'));
  assert.deepEqual(present.map((name) => name.replace(/_\d+\.json$/, '.json')).filter((name, i, all) => all.indexOf(name) === i).sort(), Object.keys(allowed).sort());
  for (const name of present) {
    const actions = allowed[name.replace(/_\d+\.json$/, '.json')];
    const rules = JSON.parse(readFileSync(join(extension, 'rules', name), 'utf8'));
    assert.ok(rules.length > 0);
    for (const rule of rules) {
      assert.ok(actions.includes(rule.action.type), `${name}: acción ${rule.action.type}`);
      // Solo la lista de webs peligrosas puede bloquear una página entera.
      if (name !== 'danger.json') {
        assert.ok(!rule.condition.resourceTypes.includes('main_frame') || rule.action.type !== 'block', `${name}: bloquea páginas enteras`);
      }
      if (rule.action.type === 'redirect') {
        assert.deepEqual(Object.keys(rule.action.redirect), ['transform']);
        assert.deepEqual(Object.keys(rule.action.redirect.transform), ['queryTransform']);
        assert.deepEqual(Object.keys(rule.action.redirect.transform.queryTransform), ['removeParams']);
      }
      if (rule.action.type === 'modifyHeaders') {
        assert.equal(rule.action.responseHeaders, undefined, `${name}: no se tocan las respuestas`);
      }
    }
  }
});
