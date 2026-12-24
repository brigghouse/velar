// Estado local de Velar. Vive solo en este navegador (storage.local).
// No hay sincronización, cuentas ni copia en ningún servidor.
import { api } from './platform.js';
import { sanitizeExceptions } from './hosts.js';
import { sanitizePlanDone } from './plan.js';
import { LANGS } from './langs.js';

const DEFAULTS = Object.freeze({
  lang: null,
  onboarded: false,
  exceptions: [],
  watch: {},
  drift: [],
  plan: [],
});

export async function loadState() {
  const stored = await api.storage.local.get(Object.keys(DEFAULTS));
  const state = { ...DEFAULTS, ...stored };
  state.lang = LANGS.includes(state.lang) ? state.lang : null;
  state.onboarded = state.onboarded === true;
  state.exceptions = sanitizeExceptions(state.exceptions);
  state.watch = isPlainObject(state.watch) ? state.watch : {};
  state.drift = Array.isArray(state.drift) ? state.drift.filter((id) => typeof id === 'string') : [];
  state.plan = sanitizePlanDone(state.plan);
  return state;
}

export async function saveState(patch) {
  const clean = {};
  for (const key of Object.keys(patch)) {
    if (key in DEFAULTS) clean[key] = patch[key];
  }
  await api.storage.local.set(clean);
}

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}
