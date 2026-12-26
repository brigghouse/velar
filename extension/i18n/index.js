// Cada idioma se carga solo cuando hace falta, para que la ventana abra igual de rápido
// con cinco idiomas que con veinte. Las rutas van escritas una a una: nada se construye
// a partir de texto.
const LOADERS = Object.freeze({
  es: () => import('./es.js'),
  en: () => import('./en.js'),
  fr: () => import('./fr.js'),
  it: () => import('./it.js'),
  pt: () => import('./pt.js'),
  ca: () => import('./ca.js'),
  eu: () => import('./eu.js'),
  gl: () => import('./gl.js'),
  de: () => import('./de.js'),
  nl: () => import('./nl.js'),
  sv: () => import('./sv.js'),
  pl: () => import('./pl.js'),
  cs: () => import('./cs.js'),
  ro: () => import('./ro.js'),
  tr: () => import('./tr.js'),
  uk: () => import('./uk.js'),
  ru: () => import('./ru.js'),
  ar: () => import('./ar.js'),
  hi: () => import('./hi.js'),
  id: () => import('./id.js'),
  zh: () => import('./zh.js'),
  ja: () => import('./ja.js'),
  ko: () => import('./ko.js'),
});

export async function loadDictionary(code) {
  const load = LOADERS[code] ?? LOADERS.en;
  return (await load()).default;
}
