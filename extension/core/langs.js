// Idiomas de la interfaz. El primero que coincide con el idioma del navegador gana;
// si ninguno coincide se usa el inglés.
export const LANGS = Object.freeze(['es', 'en', 'fr', 'it', 'pt']);

export const LANG_NAMES = Object.freeze({
  es: 'Español', en: 'English', fr: 'Français', it: 'Italiano', pt: 'Português',
});

export function matchLanguage(tag) {
  const base = String(tag ?? '').toLowerCase().split(/[-_]/)[0];
  return LANGS.includes(base) ? base : 'en';
}
