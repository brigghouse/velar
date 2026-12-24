// Creación de nodos sin HTML a partir de texto.
// Todo el contenido entra por textContent o por atributos, nunca como marcado.
export function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value === null || value === undefined || value === false) continue;
    if (key === 'class') node.className = value;
    else if (key === 'text') node.textContent = value;
    else if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else if (key === 'dataset') Object.assign(node.dataset, value);
    else node.setAttribute(key, value === true ? '' : String(value));
  }
  for (const child of children.flat(Infinity)) {
    if (child === null || child === undefined || child === false) continue;
    node.append(child);
  }
  return node;
}

// Únicos enlaces externos de Velar. Solo se abren si el usuario los pulsa.
export const LINKS = Object.freeze({
  eff: 'https://coveryourtracks.eff.org/',
  code: 'https://github.com/brigghouse/velar',
  guides: 'https://www.privacyguides.org/',
  tor: 'https://www.torproject.org/',
  mullvad: 'https://mullvad.net/browser',
  pwned: 'https://haveibeenpwned.com/',
  google: 'https://myactivity.google.com/activitycontrols',
});

export function externalLink(key, label) {
  const href = LINKS[key];
  if (!href) return null;
  return el('a', { href, target: '_blank', rel: 'noopener noreferrer', text: label });
}
