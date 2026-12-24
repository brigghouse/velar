// Servicio de fondo de Velar. Hace dos cosas y nada más:
//  1. Abre la página de bienvenida la primera vez.
//  2. Avisa con un "!" si un ajuste que arreglaste ha vuelto a cambiar
//     (por ejemplo, tras una actualización del navegador).
// No guarda estado en memoria, no hace peticiones de red y no ve tus pestañas.
'use strict';

const ext = globalThis.browser ?? globalThis.chrome;

// Ajustes que Velar sabe vigilar. Debe coincidir con core/checks.js
// (lo comprueba una prueba automática).
const WATCHABLE = [
  ['websites', 'thirdPartyCookiesAllowed'],
  ['websites', 'cookieConfig'],
  ['websites', 'trackingProtectionMode'],
  ['websites', 'resistFingerprinting'],
  ['websites', 'firstPartyIsolate'],
  ['websites', 'topicsEnabled'],
  ['websites', 'fledgeEnabled'],
  ['websites', 'adMeasurementEnabled'],
  ['websites', 'relatedWebsiteSetsEnabled'],
  ['websites', 'hyperlinkAuditingEnabled'],
  ['websites', 'referrersEnabled'],
  ['websites', 'protectedContentEnabled'],
  ['network', 'webRTCIPHandlingPolicy'],
  ['network', 'networkPredictionEnabled'],
  ['services', 'safeBrowsingEnabled'],
  ['services', 'searchSuggestEnabled'],
  ['services', 'spellingServiceEnabled'],
  ['services', 'alternateErrorPagesEnabled'],
  ['services', 'safeBrowsingExtendedReportingEnabled'],
  ['services', 'autofillAddressEnabled'],
  ['services', 'autofillCreditCardEnabled'],
  ['services', 'translationServiceEnabled'],
];

function settingAt(area, key) {
  return ext.privacy && ext.privacy[area] ? ext.privacy[area][key] : undefined;
}

function isWatchable(area, key) {
  return WATCHABLE.some((pair) => pair[0] === area && pair[1] === key);
}

async function checkDrift() {
  try {
    const stored = await ext.storage.local.get(['watch']);
    const watch = stored.watch && typeof stored.watch === 'object' ? stored.watch : {};
    const drift = [];
    for (const id of Object.keys(watch)) {
      const item = watch[id];
      if (!item || !isWatchable(item.area, item.key) || !Array.isArray(item.accept)) continue;
      const setting = settingAt(item.area, item.key);
      if (!setting) continue;
      const details = await setting.get({});
      const value = item.prop && details.value ? details.value[item.prop] : details.value;
      if (!item.accept.includes(value)) drift.push(id);
    }
    await ext.storage.local.set({ drift });
    await ext.action.setBadgeBackgroundColor({ color: '#b4541a' });
    await ext.action.setBadgeText({ text: drift.length > 0 ? '!' : '' });
  } catch (error) {
    console.warn('Velar: no se pudo comprobar los ajustes', error);
  }
}

ext.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    ext.runtime.openOptionsPage().catch(() => {});
  }
  checkDrift();
});

if (ext.runtime.onStartup) {
  ext.runtime.onStartup.addListener(() => {
    checkDrift();
  });
}

for (const pair of WATCHABLE) {
  const setting = settingAt(pair[0], pair[1]);
  if (setting && setting.onChange) {
    setting.onChange.addListener(() => {
      checkDrift();
    });
  }
}
