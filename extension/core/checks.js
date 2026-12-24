// Catálogo de comprobaciones. Cada una declara qué mira y cómo se arregla.
// kind 'setting': un ajuste del navegador (API privacy). Se deshace con clear().
// kind 'ruleset': un conjunto de reglas declarativas incluido en la extensión.
// level 'recommended': cuenta para la puntuación y entra en "arreglar todo".
// level 'extra': opcional, porque pide más permisos o puede romper webs.

export const CHECKS = Object.freeze([
  // Bloqueo declarativo: no necesita ver tus páginas.
  { id: 'trackers', kind: 'ruleset', ruleset: 'trackers', group: 'blocking', weight: 20, level: 'recommended' },
  { id: 'ads', kind: 'ruleset', ruleset: 'ads', group: 'blocking', weight: 10, level: 'recommended' },
  { id: 'cloaked', kind: 'ruleset', ruleset: 'cloaked', group: 'blocking', weight: 10, level: 'recommended' },
  { id: 'danger', kind: 'ruleset', ruleset: 'danger', group: 'blocking', weight: 10, level: 'recommended' },

  // Ajustes del navegador.
  {
    id: 'thirdPartyCookies', kind: 'setting', area: 'websites', key: 'thirdPartyCookiesAllowed',
    group: 'browser', want: false, weight: 15, level: 'recommended', mayBreak: true,
  },
  {
    id: 'ffCookies', kind: 'setting', area: 'websites', key: 'cookieConfig', group: 'browser',
    want: { behavior: 'reject_trackers_and_partition_foreign' }, prop: 'behavior',
    accept: ['reject_trackers_and_partition_foreign', 'reject_third_party', 'reject_all'],
    weight: 15, level: 'recommended',
  },
  {
    id: 'ffTracking', kind: 'setting', area: 'websites', key: 'trackingProtectionMode',
    group: 'browser', want: 'always', weight: 12, level: 'recommended',
  },
  {
    id: 'webrtc', kind: 'setting', area: 'network', key: 'webRTCIPHandlingPolicy', group: 'browser',
    want: 'default_public_interface_only',
    accept: ['default_public_interface_only', 'disable_non_proxied_udp', 'proxy_only'],
    weight: 10, level: 'recommended',
  },
  {
    id: 'safeBrowsing', kind: 'setting', area: 'services', key: 'safeBrowsingEnabled',
    group: 'browser', want: true, weight: 8, level: 'recommended',
  },
  {
    id: 'hyperlinkAuditing', kind: 'setting', area: 'websites', key: 'hyperlinkAuditingEnabled',
    group: 'browser', want: false, weight: 5, level: 'recommended',
  },
  {
    id: 'prediction', kind: 'setting', area: 'network', key: 'networkPredictionEnabled',
    group: 'browser', want: false, weight: 5, level: 'recommended',
  },

  // Publicidad integrada en el navegador.
  {
    id: 'topics', kind: 'setting', area: 'websites', key: 'topicsEnabled',
    group: 'adtech', want: false, weight: 8, level: 'recommended',
  },
  {
    id: 'fledge', kind: 'setting', area: 'websites', key: 'fledgeEnabled',
    group: 'adtech', want: false, weight: 5, level: 'recommended',
  },
  {
    id: 'adMeasurement', kind: 'setting', area: 'websites', key: 'adMeasurementEnabled',
    group: 'adtech', want: false, weight: 5, level: 'recommended',
  },
  {
    id: 'relatedSets', kind: 'setting', area: 'websites', key: 'relatedWebsiteSetsEnabled',
    group: 'adtech', want: false, weight: 4, level: 'recommended',
  },

  // Lo que el navegador envía a su fabricante.
  {
    id: 'searchSuggest', kind: 'setting', area: 'services', key: 'searchSuggestEnabled',
    group: 'vendor', want: false, weight: 4, level: 'recommended',
  },
  {
    id: 'spelling', kind: 'setting', area: 'services', key: 'spellingServiceEnabled',
    group: 'vendor', want: false, weight: 4, level: 'recommended',
  },
  {
    id: 'errorPages', kind: 'setting', area: 'services', key: 'alternateErrorPagesEnabled',
    group: 'vendor', want: false, weight: 2, level: 'recommended',
  },
  {
    id: 'safeBrowsingReporting', kind: 'setting', area: 'services',
    key: 'safeBrowsingExtendedReportingEnabled', group: 'vendor', want: false, weight: 3, level: 'recommended',
  },

  // Extra: opcional, porque puede afectar a algunas webs o pide más permisos.
  { id: 'annoyances', kind: 'ruleset', ruleset: 'annoyances', group: 'extra', weight: 0, level: 'extra', mayBreak: true },
  { id: 'social', kind: 'ruleset', ruleset: 'social', group: 'extra', weight: 0, level: 'extra', mayBreak: true },
  { id: 'https', kind: 'ruleset', ruleset: 'https', group: 'extra', weight: 0, level: 'extra', mayBreak: true },
  { id: 'gpc', kind: 'ruleset', ruleset: 'gpc', group: 'extra', needsHost: true, weight: 0, level: 'extra' },
  { id: 'params', kind: 'ruleset', ruleset: 'params', group: 'extra', needsHost: true, weight: 0, level: 'extra' },
  {
    id: 'referrers', kind: 'setting', area: 'websites', key: 'referrersEnabled',
    group: 'extra', want: false, weight: 0, level: 'extra', mayBreak: true,
  },
  {
    id: 'autofillAddress', kind: 'setting', area: 'services', key: 'autofillAddressEnabled',
    group: 'extra', want: false, weight: 0, level: 'extra',
  },
  {
    id: 'autofillCard', kind: 'setting', area: 'services', key: 'autofillCreditCardEnabled',
    group: 'extra', want: false, weight: 0, level: 'extra',
  },
  {
    id: 'translation', kind: 'setting', area: 'services', key: 'translationServiceEnabled',
    group: 'extra', want: false, weight: 0, level: 'extra',
  },
  {
    id: 'protectedContent', kind: 'setting', area: 'websites', key: 'protectedContentEnabled',
    group: 'extra', want: false, weight: 0, level: 'extra', mayBreak: true,
  },
  {
    id: 'ffFingerprint', kind: 'setting', area: 'websites', key: 'resistFingerprinting',
    group: 'extra', want: true, weight: 0, level: 'extra', mayBreak: true,
  },
  {
    id: 'ffIsolate', kind: 'setting', area: 'websites', key: 'firstPartyIsolate',
    group: 'extra', want: true, weight: 0, level: 'extra', mayBreak: true,
  },
]);

export const GROUPS = Object.freeze(['blocking', 'browser', 'adtech', 'vendor', 'extra']);


export const ALL_URLS = Object.freeze({ origins: ['<all_urls>'] });

export function checkById(id) {
  return CHECKS.find((check) => check.id === id) ?? null;
}

// ¿El valor actual del ajuste ya es el que protege?
export function valueMatches(check, value) {
  const current = check.prop ? value?.[check.prop] : value;
  if (Array.isArray(check.accept)) return check.accept.includes(current);
  const wanted = check.prop ? check.want[check.prop] : check.want;
  return current === wanted;
}

// Descripción mínima que el servicio de fondo necesita para vigilar un ajuste.
export function watchDescriptor(check) {
  return {
    area: check.area,
    key: check.key,
    prop: check.prop ?? null,
    accept: check.accept ?? [check.prop ? check.want[check.prop] : check.want],
  };
}
