// Convierte las listas de EasyList y EasyPrivacy en reglas declarativas.
// Solo acepta reglas de dominio puro ("||dominio^" con opciones simples).
// No hace peticiones de red: lee las copias guardadas en lists/upstream.
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { DOMAIN_RULESETS, LIST_RULESETS, SOURCES } from './sources.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

// Tipos de recurso de las listas y su equivalente declarativo.
const TYPE_MAP = {
  script: 'script',
  image: 'image',
  stylesheet: 'stylesheet',
  xmlhttprequest: 'xmlhttprequest',
  subdocument: 'sub_frame',
  media: 'media',
  font: 'font',
  websocket: 'websocket',
  ping: 'ping',
  object: 'object',
  other: 'other',
};
// Nunca se bloquea la página principal: main_frame queda fuera a propósito.
const ALL_TYPES = [...new Set(Object.values(TYPE_MAP))].sort();

const DOMAIN_RE = /^(?=.{4,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9-]{2,63}$/;

export function parseLine(line) {
  const text = line.trim();
  if (!text.startsWith('||')) return null;
  const match = /^\|\|([^\^$/*|]+)\^(?:\$(.+))?$/.exec(text);
  if (!match) return null;
  const domain = match[1].toLowerCase();
  if (!DOMAIN_RE.test(domain)) return null;
  let thirdParty = false;
  const include = new Set();
  const exclude = new Set();
  if (match[2]) {
    for (const raw of match[2].split(',')) {
      const option = raw.trim();
      if (option === 'third-party') {
        thirdParty = true;
      } else if (option.startsWith('~') && TYPE_MAP[option.slice(1)]) {
        exclude.add(TYPE_MAP[option.slice(1)]);
      } else if (TYPE_MAP[option]) {
        include.add(TYPE_MAP[option]);
      } else {
        // document, popup, domain=, etc.: fuera de alcance, se descarta la regla.
        return null;
      }
    }
  }
  let types = include.size > 0 ? [...include] : ALL_TYPES.filter((t) => !exclude.has(t));
  types = types.filter((t) => !exclude.has(t)).sort();
  if (types.length === 0) return null;
  return { domain, thirdParty, types };
}

export function buildRuleset(texts) {
  const groups = new Map();
  let accepted = 0;
  let skipped = 0;
  for (const text of texts) {
    for (const line of text.split(/\r?\n/)) {
      if (!line.startsWith('||')) continue;
      const parsed = parseLine(line);
      if (!parsed) {
        skipped += 1;
        continue;
      }
      const key = `${parsed.thirdParty ? '3p' : 'any'}|${parsed.types.join(',')}`;
      if (!groups.has(key)) groups.set(key, { ...parsed, domains: new Set() });
      groups.get(key).domains.add(parsed.domain);
      accepted += 1;
    }
  }
  const rules = [];
  let id = 1;
  for (const key of [...groups.keys()].sort()) {
    const group = groups.get(key);
    const condition = {
      requestDomains: [...group.domains].sort(),
      resourceTypes: group.types,
    };
    if (group.thirdParty) condition.domainType = 'thirdParty';
    rules.push({ id, priority: 1, action: { type: 'block' }, condition });
    id += 1;
  }
  return { rules, accepted, skipped };
}

// Listas con un dominio por línea (comentarios con "#" o "!").
export function parseDomainList(text) {
  const domains = new Set();
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim().toLowerCase();
    if (!line || line.startsWith('#') || line.startsWith('!')) continue;
    if (DOMAIN_RE.test(line)) domains.add(line);
  }
  return [...domains].sort();
}

export function buildDomainRuleset(texts, { mainFrame }) {
  const domains = [...new Set(texts.flatMap(parseDomainList))].sort();
  const resourceTypes = mainFrame ? ['main_frame', ...ALL_TYPES] : ALL_TYPES;
  return [{ id: 1, priority: 1, action: { type: 'block' }, condition: { requestDomains: domains, resourceTypes } }];
}

// Pasa a HTTPS todo lo que vaya por HTTP, salvo el propio equipo y la red local.
export function buildHttpsRuleset() {
  const everything = ['main_frame', ...ALL_TYPES];
  const local = ['|http://localhost', '|http://127.', '|http://10.', '|http://192.168.', '|http://[', '|http://172.16.', '|http://172.17.', '|http://172.18.', '|http://172.19.', '|http://172.2', '|http://172.30.', '|http://172.31.', '|http://169.254.'];
  const rules = local.map((urlFilter, index) => ({
    id: index + 2,
    priority: 2,
    action: { type: 'allow' },
    condition: { urlFilter, resourceTypes: everything },
  }));
  rules.push({
    id: rules.length + 2,
    priority: 2,
    action: { type: 'allow' },
    condition: { requestDomains: ['local', 'lan', 'internal', 'home.arpa', 'test', 'localhost'], resourceTypes: everything },
  });
  return [
    { id: 1, priority: 1, action: { type: 'upgradeScheme' }, condition: { urlFilter: '|http://', resourceTypes: everything } },
    ...rules,
  ];
}

// Parámetros de seguimiento que se quitan de las direcciones.
export const TRACKING_PARAMS = [
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id',
  'utm_name', 'utm_cid', 'utm_reader', 'utm_referrer', 'utm_social', 'utm_social-type',
  'fbclid', 'gclid', 'gclsrc', 'dclid', 'gbraid', 'wbraid', 'msclkid', 'twclid',
  'ttclid', 'yclid', 'ysclid', 'igshid', 'igsh', 'mc_eid', 'mc_cid', '_hsenc', '_hsmi',
  '__hssc', '__hstc', '__hsfp', 'hsCtaTracking', 'mkt_tok', 'oly_enc_id', 'oly_anon_id',
  'vero_id', 'vero_conv', 's_cid', '_openstat', 'wickedid', 'li_fat_id', 'srsltid',
  'rb_clickid', 'irclickid', 'ml_subscriber', 'ml_subscriber_hash', '_ga', '_gl',
];

export function buildParamsRuleset() {
  // Una regla por parámetro. "^" equivale a un separador ("?" o "&"), así que
  // no hacen falta expresiones regulares (Chrome les pone un límite de memoria muy bajo).
  return TRACKING_PARAMS.map((param, index) => ({
    id: index + 1,
    priority: 1,
    action: {
      type: 'redirect',
      redirect: { transform: { queryTransform: { removeParams: TRACKING_PARAMS } } },
    },
    condition: {
      urlFilter: `^${param}=`,
      isUrlFilterCaseSensitive: true,
      resourceTypes: ['main_frame', 'sub_frame'],
    },
  }));
}

export function buildGpcRuleset() {
  return [
    {
      id: 1,
      priority: 1,
      action: {
        type: 'modifyHeaders',
        requestHeaders: [{ header: 'Sec-GPC', operation: 'set', value: '1' }],
      },
      condition: {
        urlFilter: '|http',
        resourceTypes: ['main_frame', 'sub_frame', ...ALL_TYPES.filter((t) => t !== 'sub_frame')],
      },
    },
  ];
}

function read(name) {
  return readFileSync(join(root, 'lists', 'upstream', name), 'utf8');
}

function write(name, rules) {
  writeFileSync(join(root, 'extension', 'rules', name), `${JSON.stringify(rules)}\n`);
}

// Construye en memoria todos los conjuntos de reglas a partir de lists/upstream.
export function buildAll(reader = read) {
  const out = {};
  const stats = {};
  for (const ruleset of LIST_RULESETS) {
    const sources = SOURCES.filter((source) => source.ruleset === ruleset);
    const texts = sources.map((source) => reader(source.file));
    const count = (rules) => rules.reduce((n, rule) => n + rule.condition.requestDomains.length, 0);
    const options = DOMAIN_RULESETS[ruleset];
    if (options?.chunk) {
      const [all] = buildDomainRuleset(texts, options);
      const domains = all.condition.requestDomains;
      for (let start = 0, part = 1; start < domains.length; start += options.chunk, part += 1) {
        out[`${ruleset}_${part}`] = [{ ...all, condition: { ...all.condition, requestDomains: domains.slice(start, start + options.chunk) } }];
      }
      stats[ruleset] = domains.length;
    } else if (options) {
      out[ruleset] = buildDomainRuleset(texts, options);
      stats[ruleset] = count(out[ruleset]);
    } else {
      out[ruleset] = buildRuleset(texts).rules;
      stats[ruleset] = count(out[ruleset]);
    }
  }
  out.params = buildParamsRuleset();
  out.gpc = buildGpcRuleset();
  out.https = buildHttpsRuleset();
  return { rulesets: out, stats };
}

// Recuento de dominios por lista, para enseñarlo en la interfaz.
export function statsModule(stats) {
  return `// Generado por tools/build-rules.mjs. No editar a mano.\nexport default Object.freeze(${JSON.stringify(stats)});\n`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { rulesets, stats } = buildAll();
  for (const old of readdirSync(join(root, 'extension', 'rules'))) rmSync(join(root, 'extension', 'rules', old));
  for (const [name, rules] of Object.entries(rulesets)) write(`${name}.json`, rules);
  writeFileSync(join(root, 'extension', 'core', 'stats.js'), statsModule(stats));
  for (const [name, count] of Object.entries(stats)) console.log(`${name}: ${count} dominios`);
}
