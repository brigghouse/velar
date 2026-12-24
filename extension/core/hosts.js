// Validación estricta de los sitios que el usuario pone en pausa.
// Todo lo que entra aquí acaba en una regla del navegador, así que se rechaza
// cualquier cosa que no sea un nombre de dominio normal.

const LABEL = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
const IPV4 = /^(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)$/;
export const MAX_EXCEPTIONS = 200;

export function normalizeHost(input) {
  if (typeof input !== 'string') return null;
  let text = input.trim().toLowerCase();
  if (text.length === 0 || text.length > 2048) return null;
  if (!/^[a-z][a-z0-9+.-]*:\/\//.test(text)) text = `https://${text}`;
  let url;
  try {
    url = new URL(text);
  } catch {
    return null;
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
  if (url.username || url.password) return null;
  let host = url.hostname;
  if (host.endsWith('.')) host = host.slice(0, -1);
  if (host.startsWith('www.')) host = host.slice(4);
  if (host.length < 4 || host.length > 253) return null;
  if (IPV4.test(host)) return host;
  const labels = host.split('.');
  if (labels.length < 2) return null;
  if (!labels.every((label) => LABEL.test(label))) return null;
  if (/^\d+$/.test(labels[labels.length - 1])) return null;
  return host;
}

export function sanitizeExceptions(list) {
  if (!Array.isArray(list)) return [];
  const clean = new Set();
  for (const item of list) {
    const host = normalizeHost(item);
    if (host) clean.add(host);
    if (clean.size >= MAX_EXCEPTIONS) break;
  }
  return [...clean].sort();
}

// Dos reglas por sitio: una para la página y sus marcos, otra para lo que carga.
export const EXCEPTION_RULE_BASE = 1000;
export const EXCEPTION_PRIORITY = 100;

export function exceptionRules(hosts) {
  const rules = [];
  sanitizeExceptions(hosts).forEach((host, index) => {
    rules.push({
      id: EXCEPTION_RULE_BASE + index * 2,
      priority: EXCEPTION_PRIORITY,
      action: { type: 'allowAllRequests' },
      condition: { requestDomains: [host], resourceTypes: ['main_frame'] },
    });
    rules.push({
      id: EXCEPTION_RULE_BASE + index * 2 + 1,
      priority: EXCEPTION_PRIORITY,
      action: { type: 'allow' },
      condition: { initiatorDomains: [host] },
    });
  });
  return rules;
}
