// Catálogo de comprobaciones. Cada una declara qué mira y cómo se arregla.
// kind 'setting': un ajuste del navegador (API privacy). Se deshace con clear().
// kind 'ruleset': un conjunto de reglas declarativas incluido en la extensión.
// level 'recommended': cuenta para la puntuación y entra en "arreglar todo".
// level 'extra': opcional, porque pide más permisos o puede romper webs.

export const CHECKS = Object.freeze([
  { id: 'trackers', kind: 'ruleset', ruleset: 'trackers', weight: 20, level: 'recommended' },
  { id: 'ads', kind: 'ruleset', ruleset: 'ads', weight: 10, level: 'recommended' },
  {
    id: 'thirdPartyCookies', kind: 'setting', area: 'websites', key: 'thirdPartyCookiesAllowed',
    want: false, weight: 15, level: 'recommended', mayBreak: true,
  },
  {
    id: 'ffCookies', kind: 'setting', area: 'websites', key: 'cookieConfig',
    want: { behavior: 'reject_trackers_and_partition_foreign' }, prop: 'behavior',
    accept: ['reject_trackers_and_partition_foreign', 'reject_third_party', 'reject_all'],
    weight: 15, level: 'recommended',
  },
  {
    id: 'ffTracking', kind: 'setting', area: 'websites', key: 'trackingProtectionMode',
    want: 'always', weight: 12, level: 'recommended',
  },
  {
    id: 'webrtc', kind: 'setting', area: 'network', key: 'webRTCIPHandlingPolicy',
    want: 'default_public_interface_only',
    accept: ['default_public_interface_only', 'disable_non_proxied_udp', 'proxy_only'],
    weight: 10, level: 'recommended',
  },
  {
    id: 'topics', kind: 'setting', area: 'websites', key: 'topicsEnabled',
    want: false, weight: 8, level: 'recommended',
  },
  {
    id: 'fledge', kind: 'setting', area: 'websites', key: 'fledgeEnabled',
    want: false, weight: 5, level: 'recommended',
  },
  {
    id: 'adMeasurement', kind: 'setting', area: 'websites', key: 'adMeasurementEnabled',
    want: false, weight: 5, level: 'recommended',
  },
  {
    id: 'relatedSets', kind: 'setting', area: 'websites', key: 'relatedWebsiteSetsEnabled',
    want: false, weight: 4, level: 'recommended',
  },
  {
    id: 'hyperlinkAuditing', kind: 'setting', area: 'websites', key: 'hyperlinkAuditingEnabled',
    want: false, weight: 5, level: 'recommended',
  },
  {
    id: 'prediction', kind: 'setting', area: 'network', key: 'networkPredictionEnabled',
    want: false, weight: 5, level: 'recommended',
  },
  {
    id: 'searchSuggest', kind: 'setting', area: 'services', key: 'searchSuggestEnabled',
    want: false, weight: 4, level: 'recommended',
  },
  {
    id: 'spelling', kind: 'setting', area: 'services', key: 'spellingServiceEnabled',
    want: false, weight: 4, level: 'recommended',
  },
  {
    id: 'errorPages', kind: 'setting', area: 'services', key: 'alternateErrorPagesEnabled',
    want: false, weight: 2, level: 'recommended',
  },
  {
    id: 'safeBrowsingReporting', kind: 'setting', area: 'services',
    key: 'safeBrowsingExtendedReportingEnabled', want: false, weight: 3, level: 'recommended',
  },
  {
    id: 'gpc', kind: 'ruleset', ruleset: 'gpc', needsHost: true, weight: 0, level: 'extra',
  },
  {
    id: 'params', kind: 'ruleset', ruleset: 'params', needsHost: true, weight: 0, level: 'extra',
  },
  {
    id: 'ffFingerprint', kind: 'setting', area: 'websites', key: 'resistFingerprinting',
    want: true, weight: 0, level: 'extra', mayBreak: true,
  },
]);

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
