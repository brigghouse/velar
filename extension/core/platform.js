// Punto único de acceso a las API del navegador.
// Chrome, Edge y Brave exponen `chrome`; Firefox y Safari exponen `browser`.
export const api = globalThis.browser ?? globalThis.chrome;

export function uiLanguage() {
  try {
    return api.i18n.getUILanguage();
  } catch {
    return 'en';
  }
}

export function hasPrivacyApi() {
  return Boolean(api?.privacy);
}

export function hasRulesApi() {
  return Boolean(api?.declarativeNetRequest?.updateEnabledRulesets);
}
