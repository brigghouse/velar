// Interfaz de Velar. Se construye solo con nodos y textContent:
// nunca se inserta HTML a partir de texto, ni propio ni ajeno.
import { api, uiLanguage } from '../core/platform.js';
import { ALL_URLS, checkById } from '../core/checks.js';
import { audit, fix, undo, fixAllRecommended, undoAll, setExceptions } from '../core/engine.js';
import { computeScore } from '../core/score.js';
import { loadState, saveState } from '../core/store.js';
import { normalizeHost, MAX_EXCEPTIONS } from '../core/hosts.js';
import es from '../i18n/es.js';
import en from '../i18n/en.js';

const DICTS = { es, en };
const LINKS = Object.freeze({
  eff: 'https://coveryourtracks.eff.org/',
  code: 'https://github.com/brigghouse/velar',
});

const mode = document.body.dataset.mode === 'full' ? 'full' : 'popup';
const root = document.getElementById('app');
const openItems = new Set();

let state = null;
let results = [];
let dict = es;
let busy = false;
let notice = null;
let siteHost = null;
let formError = null;
let privateAllowed = true;

function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value === null || value === undefined || value === false) continue;
    if (key === 'class') node.className = value;
    else if (key === 'text') node.textContent = value;
    else if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else if (key === 'dataset') Object.assign(node.dataset, value);
    else node.setAttribute(key, value === true ? '' : String(value));
  }
  for (const child of children.flat()) {
    if (child === null || child === undefined || child === false) continue;
    node.append(child);
  }
  return node;
}

function t(key, vars = {}) {
  let text = dict.app[key] ?? key;
  for (const [name, value] of Object.entries(vars)) {
    text = text.replace(`{${name}}`, String(value));
  }
  return text;
}

function pickLanguage() {
  if (state.lang) return state.lang;
  return uiLanguage().toLowerCase().startsWith('es') ? 'es' : 'en';
}

async function currentSiteHost() {
  if (mode !== 'popup' || !api.tabs?.query) return null;
  try {
    const [tab] = await api.tabs.query({ active: true, currentWindow: true });
    return normalizeHost(tab?.url ?? '');
  } catch {
    return null;
  }
}

async function syncDrift() {
  const drift = Object.keys(state.watch).filter((id) => {
    const result = results.find((item) => item.id === id);
    return result && result.available && !result.ok;
  });
  state.drift = drift;
  try {
    await saveState({ drift });
    await api.action.setBadgeText({ text: drift.length > 0 ? '!' : '' });
  } catch {
    // El distintivo es un extra: si falla, la revisión sigue siendo válida.
  }
}

async function refresh() {
  state = await loadState();
  dict = DICTS[pickLanguage()];
  document.documentElement.lang = pickLanguage();
  results = await audit();
  await syncDrift();
  render();
}

async function run(task) {
  if (busy) return;
  busy = true;
  notice = null;
  render();
  try {
    const failed = await task();
    if (Array.isArray(failed) && failed.length > 0) notice = t('errorGeneric');
  } catch {
    notice = t('errorGeneric');
  }
  busy = false;
  await refresh();
}

async function onFix(id) {
  const check = checkById(id);
  if (!check) return;
  if (check.needsHost) {
    if (mode === 'popup') {
      // El aviso de permisos cierra la ventana emergente: se hace en la página completa.
      await api.runtime.openOptionsPage();
      return;
    }
    let granted = false;
    try {
      // Debe ser lo primero dentro del clic para conservar el gesto del usuario.
      granted = await api.permissions.request(ALL_URLS);
    } catch {
      granted = false;
    }
    if (!granted) {
      notice = t('hostDenied');
      render();
      return;
    }
  }
  await run(() => fix(id));
}

// Tira de casillas: una por cada protección recomendada.
function tally(recommended) {
  const order = { ok: 0, pending: 1, locked: 2 };
  const states = recommended
    .map((result) => (result.ok ? 'ok' : result.locked ? 'locked' : 'pending'))
    .sort((left, right) => order[left] - order[right]);
  return el('ul', { class: 'tally', 'aria-hidden': 'true' }, states.map((state) => el('li', { dataset: { state } })));
}

function statusOf(result) {
  if (result.ok) return result.mine ? 'ok' : 'already';
  if (result.locked) return 'locked';
  return result.level === 'extra' ? 'off' : 'pending';
}

function statusLabel(status) {
  return {
    ok: t('statusOk'), already: t('statusAlready'), pending: t('statusPending'),
    off: t('statusOff'), locked: t('statusLocked'),
  }[status];
}

function itemView(result) {
  const texts = dict.checks[result.id];
  const status = statusOf(result);
  let button = null;
  if (result.canFix) {
    const label = result.needsHost ? t('btnAllow') : t('btnFix');
    button = el('button', {
      class: 'btn primary', type: 'button', disabled: busy, text: label,
      dataset: { action: 'fix', id: result.id }, onclick: () => onFix(result.id),
    });
  } else if (result.canUndo) {
    button = el('button', {
      class: 'btn quiet', type: 'button', disabled: busy, text: t('btnUndo'),
      dataset: { action: 'undo', id: result.id }, onclick: () => run(() => undo(result.id)),
    });
  }
  const details = el('details', {
    class: 'more',
    open: openItems.has(result.id),
    ontoggle: (event) => {
      if (event.target.open) openItems.add(result.id);
      else openItems.delete(result.id);
    },
  },
  el('summary', { text: t('more') }),
  el('dl', {},
    el('dt', { text: t('labelWhat') }), el('dd', { text: texts.what }),
    el('dt', { text: t('labelWho') }), el('dd', { text: texts.who }),
    el('dt', { text: t('labelFix') }), el('dd', { text: texts.fix }),
    texts.breaks ? [el('dt', { text: t('labelBreaks') }), el('dd', { text: texts.breaks })] : null,
  ),
  result.needsHost ? el('p', { class: 'item-help', text: t('hostNote') }) : null);

  const stateText = result.mayBreak && !result.ok
    ? `${statusLabel(status)}. ${t('mayBreak')}.`
    : statusLabel(status);
  return el('article', { class: 'item', dataset: { id: result.id, status } },
    el('span', { class: 'box', 'aria-hidden': 'true', text: result.ok ? '\u2713' : '' }),
    el('div', {},
      el('h3', { class: 'item-title', text: texts.title }),
      el('p', { class: 'item-state', text: stateText }),
    ),
    button,
    status === 'locked' ? el('p', { class: 'item-help', text: t('lockedHelp') }) : null,
    details,
  );
}

function section(title, items, intro = null) {
  if (items.length === 0) return null;
  return el('section', { class: 'section' },
    el('h2', {}, el('span', { text: title }), el('span', { class: 'count', text: `(${items.length})` })),
    intro ? el('p', { class: 'section-intro', text: intro }) : null,
    items.map(itemView),
  );
}

// En la ventana emergente lo ya protegido se pliega para dejar a la vista lo pendiente.
function collapsed(title, items) {
  if (items.length === 0) return null;
  return el('details', { class: 'section fold' },
    el('summary', {}, el('span', { text: title }), el('span', { class: 'count', text: `(${items.length})` })),
    items.map(itemView),
  );
}

function header() {
  const lang = pickLanguage();
  const langButton = (code) => el('button', {
    type: 'button', text: code.toUpperCase(), 'aria-pressed': String(lang === code),
    onclick: async () => {
      await saveState({ lang: code });
      await refresh();
    },
  });
  return el('header', { class: 'top' },
    el('div', { class: 'brand' },
      el('img', { src: '../icons/icon-48.png', alt: '' }),
      el('div', {},
        el('div', { class: 'brand-name', text: 'Velar' }),
        el('div', { class: 'brand-tag', text: t('tagline') }),
      ),
    ),
    el('div', { class: 'lang', role: 'group', 'aria-label': t('language') }, langButton('es'), langButton('en')),
  );
}

function scoreCard(summary, anyUndo, recommended) {
  const title = { high: t('scoreHigh'), medium: t('scoreMedium'), low: t('scoreLow') }[summary.grade];
  return el('section', { class: 'score', dataset: { grade: summary.grade, score: String(summary.score) } },
    el('h2', { class: 'score-title', text: title }),
    tally(recommended),
    el('p', { class: 'score-caption', text: t('scoreCaption', { done: summary.done, count: summary.count }) }),
    el('p', { class: 'score-note', text: t('scoreNote') }),
    summary.pending > 0 || anyUndo ? el('div', { class: 'actions' },
      summary.pending > 0 ? el('button', {
        class: 'btn primary wide', type: 'button', disabled: busy,
        text: busy ? t('working') : t('fixAll'), dataset: { action: 'fix-all' },
        onclick: () => run(async () => {
          const failed = await fixAllRecommended();
          await saveState({ onboarded: true });
          return failed;
        }),
      }) : null,
      anyUndo ? el('button', {
        class: 'btn quiet', type: 'button', disabled: busy, text: t('undoAll'),
        dataset: { action: 'undo-all' }, onclick: () => run(() => undoAll()),
      }) : null,
    ) : null,
  );
}

function siteCard() {
  if (!siteHost) return null;
  const paused = state.exceptions.includes(siteHost);
  return el('section', { class: 'site' },
    el('div', {},
      el('div', { class: 'site-host', text: siteHost }),
      el('div', { class: 'site-note', text: paused ? t('sitePausedNote') : t('siteHelp') }),
    ),
    el('button', {
      class: 'btn', type: 'button', disabled: busy, dataset: { action: 'site-toggle' },
      text: paused ? t('siteResume') : t('sitePause'),
      onclick: () => run(async () => {
        const next = paused
          ? state.exceptions.filter((host) => host !== siteHost)
          : [...state.exceptions, siteHost];
        await setExceptions(next);
      }),
    }),
  );
}

function exceptionsCard() {
  const input = el('input', {
    type: 'text', name: 'host', autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false',
    inputmode: 'url', maxlength: '260', placeholder: t('exceptionsPlaceholder'), 'aria-label': t('exceptionsTitle'),
  });
  const add = async () => {
    const host = normalizeHost(input.value);
    if (!host) {
      formError = t('exceptionsInvalid');
      render();
      return;
    }
    if (state.exceptions.length >= MAX_EXCEPTIONS) {
      formError = t('exceptionsFull');
      render();
      return;
    }
    formError = null;
    await run(() => setExceptions([...state.exceptions, host]));
  };
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') add();
  });
  return el('section', { class: 'section', dataset: { block: 'exceptions' } },
    el('h2', {}, el('span', { text: t('exceptionsTitle') })),
    el('div', { class: 'prose' },
      el('p', { text: t('exceptionsIntro') }),
      state.exceptions.length === 0
        ? el('p', { class: 'section-intro', text: t('exceptionsEmpty') })
        : el('ul', { class: 'list' }, state.exceptions.map((host) => el('li', {},
          el('span', { text: host }),
          el('button', {
            class: 'btn quiet', type: 'button', disabled: busy, text: t('remove'),
            onclick: () => run(() => setExceptions(state.exceptions.filter((item) => item !== host))),
          }),
        ))),
      el('div', { class: 'add' }, input,
        el('button', { class: 'btn', type: 'button', disabled: busy, text: t('exceptionsAdd'), onclick: add })),
      formError ? el('p', { class: 'error', role: 'alert', text: formError }) : null,
    ),
  );
}

function externalLink(href, label) {
  return el('a', { href, target: '_blank', rel: 'noopener noreferrer', text: label });
}

function infoCards() {
  return [
    el('section', { class: 'section' },
      el('h2', {}, el('span', { text: t('limitsTitle') })),
      el('div', { class: 'prose' }, el('ul', {}, dict.app.limits.map((line) => el('li', { text: line })))),
    ),
    privateAllowed ? null : el('section', { class: 'section' },
      el('h2', {}, el('span', { text: t('privateTitle') })),
      el('div', { class: 'prose' }, el('p', { text: t('privateOff') })),
    ),
    el('section', { class: 'section' },
      el('h2', {}, el('span', { text: t('verifyTitle') })),
      el('div', { class: 'prose' },
        el('p', { text: t('verifyText') }),
        el('ul', {},
          el('li', {}, externalLink(LINKS.eff, t('verifyEff'))),
          el('li', {}, externalLink(LINKS.code, t('verifyCode'))),
        ),
      ),
    ),
  ];
}

function render() {
  const shown = results.filter((result) => result.available);
  const hidden = results.length - shown.length;
  const recommended = shown.filter((result) => result.level === 'recommended');
  const pending = recommended.filter((result) => !result.ok && !result.locked);
  const locked = recommended.filter((result) => !result.ok && result.locked);
  const done = recommended.filter((result) => result.ok);
  const extra = shown.filter((result) => result.level === 'extra');
  const summary = computeScore(results);
  const anyUndo = shown.some((result) => result.canUndo);

  const view = [
    header(),
    mode === 'full' && !state.onboarded && summary.pending > 0
      ? el('section', { class: 'welcome' },
        el('h1', { text: t('welcomeTitle') }),
        el('p', { text: t('welcomeText') }))
      : null,
    scoreCard(summary, anyUndo, recommended),
    notice ? el('p', { class: 'banner', role: 'alert', text: notice }) : null,
    state.drift.length > 0 ? el('p', { class: 'banner', dataset: { block: 'drift' }, text: t('driftBanner') }) : null,
    siteCard(),
    section(t('sectionPending'), pending),
    section(t('sectionLocked'), locked),
    mode === 'popup' ? collapsed(t('sectionDone'), done) : section(t('sectionDone'), done),
    mode === 'popup' ? null : section(t('sectionExtra'), extra, t('extraIntro')),
    mode === 'full' ? exceptionsCard() : null,
    mode === 'full' ? infoCards() : null,
    el('footer', { class: 'foot' },
      el('p', { text: t('footerNoData') }),
      hidden > 0 && mode === 'full' ? el('p', { text: t('unavailable', { count: hidden }) }) : null,
      el('div', { class: 'row' },
        el('span', { text: `${t('version')} ${api.runtime.getManifest().version}` }),
        mode === 'popup'
          ? el('button', {
            class: 'btn', type: 'button', text: t('openFull'), dataset: { action: 'open-full' },
            onclick: () => api.runtime.openOptionsPage(),
          })
          : null,
      ),
    ),
  ];
  root.replaceChildren(...view.flat().filter(Boolean));
  root.dataset.ready = 'true';
}

async function start() {
  siteHost = await currentSiteHost();
  try {
    if (api.extension?.isAllowedIncognitoAccess) privateAllowed = await api.extension.isAllowedIncognitoAccess();
  } catch {
    privateAllowed = true;
  }
  await refresh();
}

start();
