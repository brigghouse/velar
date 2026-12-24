// Catálogo único de listas: de dónde vienen, en qué formato y a qué conjunto de reglas van.
// Lo usan tools/update-lists.mjs (descarga) y tools/build-rules.mjs (conversión).

const EASYLIST = 'https://raw.githubusercontent.com/easylist/easylist/master/';
const ADGUARD_CNAME = 'https://raw.githubusercontent.com/AdguardTeam/cname-trackers/master/data/';
const MALWARE_FILTER = 'https://curbengh.github.io/malware-filter/';

// Únicos servidores desde los que se aceptan listas.
export const ALLOWED_HOSTS = ['raw.githubusercontent.com', 'curbengh.github.io'];

// format 'abp': reglas tipo EasyList. format 'domains': un dominio por línea.
export const SOURCES = [
  { file: 'easyprivacy_trackingservers.txt', url: `${EASYLIST}easyprivacy/easyprivacy_trackingservers.txt`, format: 'abp', ruleset: 'trackers' },
  { file: 'easyprivacy_trackingservers_general.txt', url: `${EASYLIST}easyprivacy/easyprivacy_trackingservers_general.txt`, format: 'abp', ruleset: 'trackers' },
  { file: 'easyprivacy_trackingservers_international.txt', url: `${EASYLIST}easyprivacy/easyprivacy_trackingservers_international.txt`, format: 'abp', ruleset: 'trackers' },
  { file: 'easyprivacy_trackingservers_mining.txt', url: `${EASYLIST}easyprivacy/easyprivacy_trackingservers_mining.txt`, format: 'abp', ruleset: 'trackers' },
  { file: 'easyprivacy_trackingservers_thirdparty.txt', url: `${EASYLIST}easyprivacy/easyprivacy_trackingservers_thirdparty.txt`, format: 'abp', ruleset: 'trackers' },

  { file: 'easylist_adservers.txt', url: `${EASYLIST}easylist/easylist_adservers.txt`, format: 'abp', ruleset: 'ads' },
  { file: 'easylistspanish_adservers.txt', url: 'https://raw.githubusercontent.com/easylist/easylistspanish/master/easylistspanish/easylistspanish_adservers.txt', format: 'abp', ruleset: 'ads' },

  { file: 'adguard_cname_trackers.txt', url: `${ADGUARD_CNAME}combined_disguised_trackers_justdomains.txt`, format: 'domains', ruleset: 'cloaked' },
  { file: 'adguard_cname_ads.txt', url: `${ADGUARD_CNAME}combined_disguised_ads_justdomains.txt`, format: 'domains', ruleset: 'cloaked' },

  { file: 'urlhaus_domains.txt', url: `${MALWARE_FILTER}urlhaus-filter-domains.txt`, format: 'domains', ruleset: 'danger' },
  { file: 'phishing_domains.txt', url: `${MALWARE_FILTER}phishing-filter-domains.txt`, format: 'domains', ruleset: 'danger' },

  { file: 'easylist_cookie_thirdparty.txt', url: `${EASYLIST}easylist_cookie/easylist_cookie_thirdparty.txt`, format: 'abp', ruleset: 'annoyances' },
  { file: 'fanboy_notifications_thirdparty.txt', url: `${EASYLIST}fanboy-addon/fanboy_notifications_thirdparty.txt`, format: 'abp', ruleset: 'annoyances' },
  { file: 'fanboy_annoyance_thirdparty.txt', url: `${EASYLIST}fanboy-addon/fanboy_annoyance_thirdparty.txt`, format: 'abp', ruleset: 'annoyances' },

  { file: 'fanboy_social_thirdparty.txt', url: `${EASYLIST}fanboy-addon/fanboy_social_thirdparty.txt`, format: 'abp', ruleset: 'social' },
];

// Cómo se bloquea cada conjunto de dominios sueltos.
//  cloaked: subdominios propios de la web que en realidad apuntan a un rastreador. Nunca la página.
//  danger: dominios con malware o suplantación. Se bloquea también la página entera.
export const DOMAIN_RULESETS = {
  // Se reparte en varios archivos: las tiendas no aceptan archivos de más de unos megas.
  cloaked: { mainFrame: false, chunk: 110000 },
  danger: { mainFrame: true },
};

export const LIST_RULESETS = ['trackers', 'ads', 'cloaked', 'danger', 'annoyances', 'social'];
