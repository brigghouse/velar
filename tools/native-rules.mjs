// Convierte las listas de Velar al formato de bloqueador de contenido de Safari.
// Safari compila estas reglas una vez, al activar el bloqueador, y no dependen de que la
// extensión arranque. Apple admite como máximo 150.000 reglas por bloqueador.
export const NATIVE_RULESETS = Object.freeze(['trackers', 'ads', 'danger']);
export const NATIVE_LIMIT = 150000;

const TYPES = Object.freeze({
  font: ['font'], image: ['image', 'svg-document'], media: ['media'], object: ['other'], other: ['other'],
  ping: ['ping'], script: ['script'], stylesheet: ['style-sheet'], sub_frame: ['document'],
  websocket: ['websocket'], xmlhttprequest: ['fetch'],
});
const SUBRESOURCES = Object.keys(TYPES);

// Solo el dominio y sus subdominios: «malo.com» no debe cortar «nomalo.com» ni «malo.com.es».
export const urlFilter = (domain) => `^[^:]+://+([^:/]+\\.)?${domain.replaceAll('.', '\\.')}[:/]`;

export function nativeRules(rules) {
  return rules.flatMap((rule) => {
    const { requestDomains, resourceTypes, domainType, ...rest } = rule.condition;
    if (rule.action.type !== 'block' || !requestDomains?.length || Object.keys(rest).length > 0) {
      throw new Error(`Regla que no se puede convertir: ${rule.id}`);
    }
    const wholePage = resourceTypes.includes('main_frame');
    const trigger = {};
    // Una página abierta a propósito cuenta como propia, así que «third-party» no la corta.
    if (!wholePage) trigger['load-type'] = ['third-party'];
    if (!wholePage && !SUBRESOURCES.every((type) => resourceTypes.includes(type))) {
      trigger['resource-type'] = [...new Set(resourceTypes.flatMap((type) => TYPES[type]))];
    }
    return requestDomains.map((domain) => {
      if (!/^[a-z0-9.-]+$/.test(domain)) throw new Error(`Dominio no válido: ${domain}`);
      return { trigger: { 'url-filter': urlFilter(domain), ...trigger }, action: { type: 'block' } };
    });
  });
}
