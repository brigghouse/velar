// Convierte las listas de EasyList y EasyPrivacy en reglas declarativas.
// Solo acepta reglas de dominio puro ("||dominio^" con opciones simples).
// No hace peticiones de red: lee las copias guardadas en lists/upstream.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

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

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const trackers = buildRuleset([
    read('easyprivacy_trackingservers.txt'),
    read('easyprivacy_trackingservers_general.txt'),
    read('easyprivacy_trackingservers_international.txt'),
    read('easyprivacy_trackingservers_mining.txt'),
    read('easyprivacy_trackingservers_thirdparty.txt'),
  ]);
  const ads = buildRuleset([read('easylist_adservers.txt')]);
  write('trackers.json', trackers.rules);
  write('ads.json', ads.rules);
  write('params.json', buildParamsRuleset());
  write('gpc.json', buildGpcRuleset());
  const count = (set) => set.rules.reduce((n, r) => n + r.condition.requestDomains.length, 0);
  console.log(`trackers: ${count(trackers)} dominios en ${trackers.rules.length} reglas (${trackers.skipped} descartadas)`);
  console.log(`ads: ${count(ads)} dominios en ${ads.rules.length} reglas (${ads.skipped} descartadas)`);
}
