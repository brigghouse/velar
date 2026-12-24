// Plan de privacidad: pasos que Velar no puede dar por ti porque están fuera
// del navegador o porque ninguna extensión tiene permiso para tocarlos.
// Velar solo guarda cuáles has marcado como hechos, en este navegador.

export const PLAN_AREAS = Object.freeze(['browser', 'accounts', 'network', 'phone', 'data']);

export const PLAN = Object.freeze([
  { id: 'secureDns', area: 'browser' },
  { id: 'searchEngine', area: 'browser' },
  { id: 'clearOnExit', area: 'browser' },
  { id: 'extensions', area: 'browser' },
  { id: 'updates', area: 'browser' },
  { id: 'betterBrowser', area: 'browser', link: 'mullvad' },

  { id: 'passwordManager', area: 'accounts' },
  { id: 'twoFactor', area: 'accounts' },
  { id: 'breaches', area: 'accounts', link: 'pwned' },
  { id: 'googleActivity', area: 'accounts', link: 'google' },
  { id: 'emailAliases', area: 'accounts' },
  { id: 'socialSettings', area: 'accounts' },

  { id: 'publicWifi', area: 'network' },
  { id: 'vpn', area: 'network', link: 'guides' },
  { id: 'tor', area: 'network', link: 'tor' },
  { id: 'router', area: 'network' },

  { id: 'adId', area: 'phone' },
  { id: 'appPermissions', area: 'phone' },
  { id: 'location', area: 'phone' },
  { id: 'lockScreen', area: 'phone' },

  { id: 'dataBrokers', area: 'data' },
  { id: 'oldAccounts', area: 'data' },
  { id: 'oversharing', area: 'data' },
]);

const IDS = new Set(PLAN.map((item) => item.id));

export function sanitizePlanDone(list) {
  if (!Array.isArray(list)) return [];
  return [...new Set(list.filter((id) => typeof id === 'string' && IDS.has(id)))].sort();
}

export function planProgress(done) {
  const clean = sanitizePlanDone(done);
  return { done: clean.length, total: PLAN.length };
}
