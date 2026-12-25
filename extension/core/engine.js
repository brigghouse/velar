// Motor de Velar: revisar, arreglar y deshacer.
// Nunca lee páginas, historial ni pestañas. Solo consulta ajustes del navegador
// y activa o desactiva conjuntos de reglas que ya vienen dentro de la extensión.
import { api, hasPrivacyApi, hasRulesApi } from './platform.js';
import { ALL_URLS, CHECKS, checkById, valueMatches, watchDescriptor } from './checks.js';
import { exceptionRules, sanitizeExceptions, EXCEPTION_RULE_BASE } from './hosts.js';
import { loadState, saveState } from './store.js';

const MINE = 'controlled_by_this_extension';
const FREE = 'controllable_by_this_extension';

function settingOf(check) {
  if (!hasPrivacyApi()) return null;
  return api.privacy?.[check.area]?.[check.key] ?? null;
}

export async function hostAccessGranted() {
  try {
    return await api.permissions.contains(ALL_URLS);
  } catch {
    return false;
  }
}

// Algunas variantes (Safari) no llevan todos los conjuntos de reglas.
function shippedRulesets() {
  try {
    return api.runtime.getManifest().declarative_net_request.rule_resources.map((item) => item.id);
  } catch {
    return [];
  }
}

// Una lista grande puede ir repartida en varios archivos: «cloaked_1», «cloaked_2»...
export function rulesetIds(check, shipped = shippedRulesets()) {
  return shipped.filter((id) => id === check.ruleset || id.startsWith(`${check.ruleset}_`));
}

async function enabledRulesets() {
  if (!hasRulesApi()) return [];
  try {
    return await api.declarativeNetRequest.getEnabledRulesets();
  } catch {
    return [];
  }
}

export async function evaluate(check, context = {}) {
  const base = {
    id: check.id, kind: check.kind, level: check.level, weight: check.weight,
    mayBreak: check.mayBreak === true, needsHost: check.needsHost === true,
    available: false, ok: false, mine: false, canFix: false, canUndo: false, locked: false,
  };
  if (check.kind === 'ruleset') {
    const ids = rulesetIds(check);
    if (!hasRulesApi() || ids.length === 0) return base;
    const active = context.rulesets ?? (await enabledRulesets());
    const enabled = ids.every((id) => active.includes(id));
    const granted = check.needsHost ? (context.hostGranted ?? (await hostAccessGranted())) : true;
    const ok = enabled && granted;
    return { ...base, available: true, ok, mine: enabled, canFix: !ok, canUndo: enabled };
  }
  const setting = settingOf(check);
  if (!setting) return base;
  let details;
  try {
    details = await setting.get({});
  } catch {
    return base;
  }
  const ok = valueMatches(check, details.value);
  const control = details.levelOfControl;
  const mine = control === MINE;
  const free = control === FREE || mine;
  return {
    ...base, available: true, ok, mine,
    canFix: !ok && free,
    canUndo: mine,
    locked: !ok && !free,
  };
}

export async function audit() {
  const context = { rulesets: await enabledRulesets(), hostGranted: await hostAccessGranted() };
  const results = [];
  for (const check of CHECKS) {
    results.push(await evaluate(check, context));
  }
  return results;
}

export async function fix(id) {
  const check = checkById(id);
  if (!check) throw new Error('unknown-check');
  if (check.kind === 'ruleset') {
    if (check.needsHost && !(await hostAccessGranted())) throw new Error('host-permission');
    await api.declarativeNetRequest.updateEnabledRulesets({ enableRulesetIds: rulesetIds(check) });
    const result = await evaluate(check);
    // No se da por hecho: si el navegador dice que sí pero no activa la lista, es un fallo.
    if (!result.ok) throw new Error('not-applied');
    return result;
  }
  const setting = settingOf(check);
  if (!setting) throw new Error('unavailable');
  await setting.set({ value: check.want });
  const state = await loadState();
  await saveState({
    watch: { ...state.watch, [check.id]: watchDescriptor(check) },
    drift: state.drift.filter((item) => item !== check.id),
  });
  return evaluate(check);
}

export async function undo(id) {
  const check = checkById(id);
  if (!check) throw new Error('unknown-check');
  if (check.kind === 'ruleset') {
    await api.declarativeNetRequest.updateEnabledRulesets({ disableRulesetIds: rulesetIds(check) });
    await releaseHostAccessIfUnused();
    return evaluate(check);
  }
  const setting = settingOf(check);
  if (!setting) throw new Error('unavailable');
  await setting.clear({});
  const state = await loadState();
  const watch = { ...state.watch };
  delete watch[check.id];
  await saveState({ watch, drift: state.drift.filter((item) => item !== check.id) });
  return evaluate(check);
}

// Si ya no queda ninguna protección que lo necesite, se devuelve el permiso.
async function releaseHostAccessIfUnused() {
  const enabled = await enabledRulesets();
  const stillNeeded = CHECKS.some((c) => c.needsHost && rulesetIds(c).some((id) => enabled.includes(id)));
  if (stillNeeded) return;
  try {
    await api.permissions.remove(ALL_URLS);
  } catch {
    // Algunos navegadores no dejan retirar permisos concedidos a mano.
  }
}

// Arregla varios puntos. Las listas van juntas en una sola petición: es más rápido y, si se
// cierra la ventana a mitad, el navegador termina de activarlas todas y no solo la primera.
async function fixMany(results) {
  const failed = [];
  const checks = results.map((result) => checkById(result.id));
  const lists = checks.filter((check) => check.kind === 'ruleset');
  if (lists.length > 1) {
    try {
      await api.declarativeNetRequest.updateEnabledRulesets({
        enableRulesetIds: lists.flatMap((check) => rulesetIds(check)),
      });
    } catch {
      // Si el conjunto no cabe, abajo se intenta cada lista por separado.
    }
  }
  for (const check of checks) {
    try {
      if (check.kind === 'ruleset' && (await evaluate(check)).ok) continue;
      await fix(check.id);
    } catch {
      failed.push(check.id);
    }
  }
  return failed;
}

export async function fixAllRecommended() {
  const results = await audit();
  return fixMany(results.filter((result) => result.level === 'recommended'
    && result.available && !result.ok && result.canFix));
}

// Modo estricto: lo recomendado más todo lo extra que no pide permisos nuevos.
export function isStrictCandidate(result) {
  return result.available && !result.ok && result.canFix && !result.needsHost;
}

export async function fixStrict() {
  return fixMany((await audit()).filter(isStrictCandidate));
}

export async function undoAll() {
  const results = await audit();
  const failed = [];
  for (const result of results) {
    if (!result.canUndo) continue;
    try {
      await undo(result.id);
    } catch {
      failed.push(result.id);
    }
  }
  return failed;
}

// Sitios en pausa: se reescriben siempre todas las reglas dinámicas de Velar.
export async function setExceptions(hosts) {
  const clean = sanitizeExceptions(hosts);
  if (hasRulesApi()) {
    const existing = await api.declarativeNetRequest.getDynamicRules();
    const removeRuleIds = existing.map((rule) => rule.id).filter((id) => id >= EXCEPTION_RULE_BASE);
    await api.declarativeNetRequest.updateDynamicRules({
      removeRuleIds,
      addRules: exceptionRules(clean),
    });
  }
  await saveState({ exceptions: clean });
  return clean;
}
