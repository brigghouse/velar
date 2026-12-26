// Idiomas de la interfaz. El primero que coincide con el idioma del navegador gana;
// si ninguno coincide se usa el inglés.
export const LANG_NAMES = Object.freeze({
  es: 'Español', en: 'English', fr: 'Français', it: 'Italiano', pt: 'Português',
  ca: 'Català', eu: 'Euskara', gl: 'Galego', de: 'Deutsch', nl: 'Nederlands', sv: 'Svenska',
  pl: 'Polski', cs: 'Čeština', ro: 'Română', tr: 'Türkçe', uk: 'Українська', ru: 'Русский',
  ar: 'العربية', hi: 'हिन्दी', id: 'Bahasa Indonesia', zh: '简体中文', ja: '日本語', ko: '한국어',
});

export const LANGS = Object.freeze(Object.keys(LANG_NAMES));

// Se escriben de derecha a izquierda.
const RTL = ['ar'];

export function direction(code) {
  return RTL.includes(code) ? 'rtl' : 'ltr';
}

export function matchLanguage(tag) {
  const base = String(tag ?? '').toLowerCase().split(/[-_]/)[0];
  return LANGS.includes(base) ? base : 'en';
}
