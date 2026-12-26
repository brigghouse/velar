// Genera las tres variantes de la extensión a partir de una sola base.
// Sin dependencias: solo módulos de Node.
//   node tools/build.mjs          -> dist/chromium, dist/firefox, dist/safari
//   node tools/build.mjs --ios    -> además copia la variante de Safari al proyecto de iOS
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { NATIVE_RULESETS, NATIVE_LIMIT, nativeRules } from './native-rules.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const source = join(root, 'extension');
const base = JSON.parse(readFileSync(join(source, 'manifest.base.json'), 'utf8'));

export const SAFARI_SKIPPED_RULESETS = ['cloaked'];

export function manifestFor(target) {
  const manifest = structuredClone(base);
  if (target === 'chromium') return manifest;
  delete manifest.minimum_chrome_version;
  if (target === 'firefox') {
    manifest.background = { scripts: ['background.js'] };
    manifest.browser_specific_settings = {
      gecko: {
        id: 'velar@brigghouse.github.io',
        strict_min_version: '140.0',
        data_collection_permissions: { required: ['none'] },
      },
      gecko_android: { strict_min_version: '142.0' },
    };
    return manifest;
  }
  if (target === 'safari') {
    // Safari no tiene la API de ajustes de privacidad del navegador.
    // «activeTab» tampoco va: Safari lo presenta como acceso al historial de navegación.
    // Sin él, los sitios en pausa se escriben a mano en la propia ventana.
    manifest.permissions = manifest.permissions.filter((p) => p !== 'privacy' && p !== 'activeTab');
    manifest.background = { scripts: ['background.js'], persistent: false };
    delete manifest.incognito;
    // Safari convierte cada dominio en una regla propia y tiene un tope: la lista grande se queda fuera.
    manifest.declarative_net_request.rule_resources = manifest.declarative_net_request.rule_resources
      .filter((item) => !SAFARI_SKIPPED_RULESETS.includes(item.id.replace(/_\d+$/, '')));
    return manifest;
  }
  throw new Error(`Destino desconocido: ${target}`);
}

function build(target, outDir) {
  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });
  cpSync(source, outDir, {
    recursive: true,
    filter: (path) => !path.endsWith('manifest.base.json')
      && !(target === 'safari' && SAFARI_SKIPPED_RULESETS.some((id) => new RegExp(`[\\\\/]${id}(_\\d+)?\\.json$`).test(path))),
  });
  writeFileSync(join(outDir, 'manifest.json'), `${JSON.stringify(manifestFor(target), null, 2)}\n`);
}

// La app de iPhone usa los mismos textos del plan que la extensión.
async function writeIosPlan() {
  const { PLAN, PLAN_AREAS } = await import('../extension/core/plan.js');
  const { LINKS } = await import('../extension/ui/dom.js');
  const { TEXTS, GUIDES, GUIDE_GROUPS } = await import('../ios/textos.mjs');
  const LANGS = Object.keys(TEXTS);
  const dicts = {};
  for (const code of LANGS) dicts[code] = (await import(`../extension/i18n/${code}.js`)).default;
  // La última frase de la introducción dice dónde se guardan las marcas: en la app es el iPhone.
  const introFor = (code) => {
    const sentences = dicts[code].plan.intro.split(/(?<=[.。।])\s*/).filter(Boolean);
    if (sentences.length !== 3) throw new Error(`La introducción del plan en «${code}» debe tener tres frases`);
    const gap = ['zh', 'ja'].includes(code) ? '' : ' ';
    return [...sentences.slice(0, 2), TEXTS[code].ui.planStored].join(gap);
  };
  const language = (dict, code) => ({
    title: dict.plan.title, intro: introFor(code), how: dict.plan.how, open: dict.plan.open,
    areas: dict.plan.areas, items: dict.plan.items,
  });
  const used = Object.fromEntries(PLAN.filter((step) => step.link).map((step) => [step.link, LINKS[step.link]]));
  const out = join(root, 'ios', 'Velar', 'Resources');
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, 'plan.json'), `${JSON.stringify({
    areas: PLAN_AREAS, steps: PLAN, links: used,
    languages: Object.fromEntries(LANGS.map((code) => [code, language(dicts[code], code)])),
  }, null, 2)}\n`);
  writeFileSync(join(out, 'textos.json'), `${JSON.stringify({ groups: GUIDE_GROUPS, guides: GUIDES, languages: TEXTS }, null, 2)}\n`);
}

// Reglas del bloqueador nativo de la app de iPhone.
function writeNativeBlocker() {
  const rules = NATIVE_RULESETS.flatMap((id) => nativeRules(JSON.parse(readFileSync(join(source, 'rules', `${id}.json`), 'utf8'))));
  if (rules.length > NATIVE_LIMIT) throw new Error(`El bloqueador nativo tiene ${rules.length} reglas y el tope es ${NATIVE_LIMIT}`);
  const out = join(root, 'ios', 'VelarBlocker', 'Resources');
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, 'blockerList.json'), JSON.stringify(rules));
}

export const TARGETS = Object.freeze(['chromium', 'firefox', 'safari']);

export function buildAll(distDir = join(root, 'dist')) {
  for (const target of TARGETS) build(target, join(distDir, target));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  buildAll();
  if (process.argv.includes('--ios')) {
    build('safari', join(root, 'ios', 'VelarExtension', 'Resources'));
    await writeIosPlan();
    writeNativeBlocker();
  }
  console.log(`Velar ${base.version}: variantes generadas en dist/`);
}
