// Interfaz de Velar. Se construye solo con nodos y textContent:
// nunca se inserta HTML a partir de texto, ni propio ni ajeno.
import { api, uiLanguage } from '../core/platform.js';
import { ALL_URLS, GROUPS, checkById } from '../core/checks.js';
import { audit, fix, undo, fixAllRecommended, fixStrict, isStrictCandidate, undoAll, setExceptions } from '../core/engine.js';
import { computeScore } from '../core/score.js';
import { loadState, saveState } from '../core/store.js';
import { normalizeHost, MAX_EXCEPTIONS } from '../core/hosts.js';
import { PLAN, PLAN_AREAS, planProgress } from '../core/plan.js';
import STATS from '../core/stats.js';
import { LANGS, LANG_NAMES, direction, matchLanguage } from '../core/langs.js';
import { el, externalLink, issueLink } from './dom.js';
import { collectExposure, summarizeExposure } from './exposure.js';
import { loadDictionary } from '../i18n/index.js';

const TABS = ['review', 'exposure', 'plan', 'settings'];
const GROUP_KEYS = {
  blocking: 'groupBlocking', browser: 'groupBrowser', adtech: 'groupAdtech', vendor: 'groupVendor', extra: 'groupExtra',
};

const mode = document.body.dataset.mode === 'full' ? 'full' : 'popup';
const root = document.getElementById('app');
const openItems = new Set();

let state = null;
let results = [];
let dict = null;
let busy = false;
let notice = null;
let noticeKind = 'warn';
let siteHost = null;
let formError = null;
let privateAllowed = true;
let tab = 'review';
let exposure = null;
let exposureBusy = false;

function t(key, vars = {}) {
  let text = dict.app[key] ?? key;
  for (const [name, value] of Object.entries(vars)) {
    text = text.replace(`{${name}}`, String(value));
  }
  return text;
}

function fill(text, vars) {
  let out = text;
  for (const [name, value] of Object.entries(vars)) out = out.replace(`{${name}}`, String(value));
  return out;
}

function pickLanguage() {
  if (state.lang) return state.lang;
  return matchLanguage(uiLanguage());
}

function canSeeSite() {
  return (api.runtime.getManifest().permissions ?? []).includes('activeTab');
}

async function currentSiteHost() {
  if (mode !== 'popup' || !canSeeSite() || !api.tabs?.query) return null;
  try {
    const [active] = await api.tabs.query({ active: true, currentWindow: true });
    return normalizeHost(active?.url ?? '');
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
  const lang = pickLanguage();
  dict = await loadDictionary(lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = direction(lang);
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
    if (Array.isArray(failed) && failed.length > 0) {
      notice = t('errorGeneric');
      noticeKind = 'warn';
    }
  } catch {
    notice = t('errorGeneric');
    noticeKind = 'warn';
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
      noticeKind = 'warn';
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
  return el('ul', { class: 'tally', 'aria-hidden': 'true' }, states.map((value) => el('li', { dataset: { state: value } })));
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

  const parts = [statusLabel(status)];
  if (result.mayBreak && !result.ok) parts.push(t('mayBreak'));
  const listed = STATS[checkById(result.id).ruleset];
  if (listed) parts.push(t('domainsBlocked', { count: listed.toLocaleString(pickLanguage()) }));
  const stateText = parts.map((part) => part.replace(/\.$/, '')).join('. ') + '.';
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

function heading(title, count = null) {
  return el('h2', {},
    el('span', { text: title }),
    count === null ? null : el('span', { class: 'count', text: `(${count})` }),
  );
}

function section(title, items, intro = null, key = null) {
  if (items.length === 0) return null;
  return el('section', { class: 'section', dataset: key ? { group: key } : {} },
    heading(title, items.length),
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
  const picker = el('select', {
    'aria-label': t('language'),
    onchange: async (event) => {
      if (!LANGS.includes(event.target.value)) return;
      await saveState({ lang: event.target.value });
      await refresh();
    },
  }, LANGS.map((code) => el('option', { value: code, text: LANG_NAMES[code], selected: lang === code })));
  return el('header', { class: 'top' },
    el('div', { class: 'brand' },
      el('img', { src: '../icons/icon-48.png', alt: '' }),
      el('div', {},
        el('div', { class: 'brand-name', text: 'Velar' }),
        el('div', { class: 'brand-tag', text: t('tagline') }),
      ),
    ),
    el('div', { class: 'lang' }, picker),
  );
}

function tabs() {
  const labels = { review: t('tabReview'), exposure: t('tabExposure'), plan: t('tabPlan'), settings: t('tabSettings') };
  return el('nav', { class: 'tabs', role: 'tablist' }, TABS.map((name) => el('button', {
    type: 'button', role: 'tab', text: labels[name], 'aria-selected': String(tab === name), dataset: { tab: name },
    onclick: () => {
      tab = name;
      history.replaceState(null, '', `#${name}`);
      render();
      if (name === 'exposure' && !exposure) runExposure();
    },
  })));
}

function buildReport(summary) {
  const lines = [
    `${t('reportTitle')} ${api.runtime.getManifest().version}`,
    `${summary.score} / 100. ${t('scoreCaption', { done: summary.done, count: summary.count })}`,
    '',
  ];
  const shown = results.filter((result) => result.available);
  const titled = (list) => list.map((result) => `  ${dict.checks[result.id].title}`);
  const ok = shown.filter((result) => result.level === 'recommended' && result.ok);
  const pending = shown.filter((result) => result.level === 'recommended' && !result.ok);
  const extra = shown.filter((result) => result.level === 'extra' && result.ok);
  lines.push(`${t('reportProtected')} (${ok.length})`, ...titled(ok), '');
  lines.push(`${t('reportPending')} (${pending.length})`, ...titled(pending), '');
  lines.push(`${t('reportExtraOn')} (${extra.length})`, ...titled(extra));
  return lines.join('\n');
}

function scoreCard(summary, anyUndo, recommended) {
  const title = { high: t('scoreHigh'), medium: t('scoreMedium'), low: t('scoreLow') }[summary.grade];
  return el('section', { class: 'score', dataset: { grade: summary.grade, score: String(summary.score) } },
    el('h2', { class: 'score-title', text: title }),
    tally(recommended),
    el('p', { class: 'score-caption', text: t('scoreCaption', { done: summary.done, count: summary.count }) }),
    el('p', { class: 'score-note', text: t('scoreNote') }),
    el('div', { class: 'actions' },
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
      mode === 'full' ? el('button', {
        class: 'btn quiet', type: 'button', text: t('copyReport'), dataset: { action: 'copy-report' },
        onclick: async () => {
          try {
            await navigator.clipboard.writeText(buildReport(summary));
            notice = t('reportCopied');
            noticeKind = 'info';
          } catch {
            notice = t('errorGeneric');
            noticeKind = 'warn';
          }
          render();
        },
      }) : null,
    ),
  );
}

function brokenReport() {
  const active = results
    .filter((result) => result.kind === 'ruleset' && result.available && result.mine)
    .map((result) => result.id);
  const body = [
    `${t('brokenLabelSite')}: ${siteHost}`,
    `${t('brokenLabelVersion')}: ${api.runtime.getManifest().version}`,
    `${t('brokenLabelOn')}: ${active.join(', ') || '-'}`,
    '',
    t('brokenLabelWhat'),
    '',
  ].join('\n');
  return el('details', { class: 'more report', dataset: { block: 'broken' } },
    el('summary', { text: t('brokenTitle') }),
    el('p', { class: 'how', text: t('brokenText') }),
    el('pre', { class: 'preview', text: body }),
    el('p', { class: 'how', text: t('brokenNote') }),
    issueLink(t('brokenIssueTitle', { host: siteHost }), body, t('brokenOpen')),
  );
}

function siteCard() {
  if (!siteHost) return null;
  const paused = state.exceptions.includes(siteHost);
  return [
    el('section', { class: 'site' },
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
    ),
    brokenReport(),
  ];
}

function strictCard(shown) {
  const waiting = shown.filter((result) => result.level === 'extra' && isStrictCandidate(result));
  if (waiting.length === 0) return null;
  return el('section', { class: 'strict', dataset: { block: 'strict' } },
    el('div', {},
      el('h2', { class: 'strict-title', text: t('strictTitle') }),
      el('p', { class: 'section-intro', text: t('strictText', { count: waiting.length }) }),
    ),
    el('button', {
      class: 'btn', type: 'button', disabled: busy, text: t('strictBtn'), dataset: { action: 'strict' },
      onclick: () => run(async () => {
        const failed = await fixStrict();
        await saveState({ onboarded: true });
        return failed;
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
    heading(t('exceptionsTitle')),
    el('div', { class: 'prose' },
      el('p', { text: t('exceptionsIntro') }),
      canSeeSite() ? null : el('p', { class: 'section-intro', dataset: { block: 'safari-pause' }, text: t('safariPause') }),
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

function infoCards() {
  return [
    el('section', { class: 'section' },
      heading(t('limitsTitle')),
      el('div', { class: 'prose' }, el('ul', {}, dict.app.limits.map((line) => el('li', { text: line })))),
    ),
    privateAllowed ? null : el('section', { class: 'section' },
      heading(t('privateTitle')),
      el('div', { class: 'prose' }, el('p', { text: t('privateOff') })),
    ),
    el('section', { class: 'section' },
      heading(t('verifyTitle')),
      el('div', { class: 'prose' },
        el('p', { text: t('verifyText') }),
        el('ul', {},
          el('li', {}, externalLink('eff', t('verifyEff'))),
          el('li', {}, externalLink('code', t('verifyCode'))),
        ),
      ),
    ),
  ];
}

// ---------- Qué ve una web ----------
async function runExposure() {
  if (exposureBusy) return;
  exposureBusy = true;
  render();
  try {
    exposure = await collectExposure();
  } catch {
    exposure = [];
  }
  exposureBusy = false;
  render();
}

function exposureValue(signal) {
  const map = { masked: 'valueMasked', none: 'valueNone', on: 'valueOn', off: 'valueOff' };
  return map[signal.value] ? dict.exposure[map[signal.value]] : signal.value;
}

function exposureView() {
  const texts = dict.exposure;
  const levels = { high: texts.levelHigh, medium: texts.levelMedium, low: texts.levelLow, good: texts.levelGood };
  const summary = exposure ? summarizeExposure(exposure) : null;
  return el('section', { class: 'section', dataset: { block: 'exposure' } },
    el('h1', { class: 'page-title', text: texts.title }),
    el('p', { class: 'lead', text: texts.intro }),
    el('p', { class: 'section-intro', text: texts.local }),
    exposureBusy || !exposure
      ? el('p', { class: 'banner info', text: texts.running })
      : [
        el('p', { class: 'score-caption', dataset: { block: 'exposure-summary' }, text: fill(texts.summary, summary) }),
        el('div', { class: 'signals' }, exposure.map((signal) => el('article', {
          class: 'signal', dataset: { signal: signal.id, level: signal.level },
        },
        el('h3', { class: 'signal-label', text: texts.signals[signal.id]?.label ?? signal.id }),
        el('p', { class: 'signal-value', text: exposureValue(signal) }),
        el('p', { class: 'item-state', text: `${levels[signal.level]}. ${texts.signals[signal.id]?.why ?? ''}` }),
        ))),
        el('p', { class: 'prose', text: texts.advice }),
        el('div', { class: 'actions' },
          el('button', { class: 'btn', type: 'button', text: texts.run, dataset: { action: 'exposure-run' }, onclick: runExposure }),
          externalLink('eff', t('verifyEff')),
        ),
      ],
  );
}

// ---------- Plan de privacidad ----------
function planView() {
  const texts = dict.plan;
  const progress = planProgress(state.plan);
  const toggle = async (id) => {
    const next = state.plan.includes(id) ? state.plan.filter((item) => item !== id) : [...state.plan, id];
    await saveState({ plan: next });
    await refresh();
  };
  return el('section', { class: 'section', dataset: { block: 'plan' } },
    el('h1', { class: 'page-title', text: texts.title }),
    el('p', { class: 'lead', text: texts.intro }),
    el('p', { class: 'score-caption', dataset: { block: 'plan-progress' }, text: fill(texts.progress, progress) }),
    PLAN_AREAS.map((area) => el('section', { class: 'section' },
      heading(texts.areas[area]),
      PLAN.filter((item) => item.area === area).map((item) => {
        const copy = texts.items[item.id];
        const done = state.plan.includes(item.id);
        return el('article', { class: 'item step', dataset: { step: item.id, done: String(done) } },
          el('button', {
            class: 'box check', type: 'button', role: 'checkbox', 'aria-checked': String(done),
            'aria-label': copy.title, text: done ? '\u2713' : '', onclick: () => toggle(item.id),
          }),
          el('div', {},
            el('h3', { class: 'item-title', text: copy.title }),
            el('p', { class: 'item-state', text: copy.why }),
            el('details', { class: 'more' },
              el('summary', { text: texts.how }),
              el('p', { class: 'how', text: copy.how }),
              item.link ? el('p', { class: 'how' }, externalLink(item.link, texts.open)) : null,
            ),
          ),
        );
      }),
    )),
  );
}

// ---------- Revisión ----------
function reviewView(shown, summary, anyUndo) {
  const recommended = shown.filter((result) => result.level === 'recommended');
  if (mode === 'popup') {
    const pending = recommended.filter((result) => !result.ok && !result.locked);
    const locked = recommended.filter((result) => !result.ok && result.locked);
    const done = recommended.filter((result) => result.ok);
    return [
      scoreCard(summary, anyUndo, recommended),
      notice ? el('p', { class: `banner ${noticeKind}`, role: 'alert', text: notice }) : null,
      // Safari no aplica las reglas en los primeros segundos tras abrirse de cero: hay que decirlo.
      !canSeeSite() && done.length > 0 ? el('p', { class: 'section-intro', dataset: { block: 'safari-delay' }, text: t('safariDelay') }) : null,
      state.drift.length > 0 ? el('p', { class: 'banner', dataset: { block: 'drift' }, text: t('driftBanner') }) : null,
      siteCard(),
      section(t('sectionPending'), pending),
      section(t('sectionLocked'), locked),
      collapsed(t('sectionDone'), done),
      // Sin permiso para ver el sitio actual (Safari), la pausa se escribe aquí mismo.
      canSeeSite() ? null : exceptionsCard(),
    ];
  }
  const byGroup = (group) => shown
    .filter((result) => (checkById(result.id).group ?? 'browser') === group)
    .sort((left, right) => Number(left.ok) - Number(right.ok));
  return [
    !state.onboarded && summary.pending > 0
      ? el('section', { class: 'welcome' },
        el('h1', { text: t('welcomeTitle') }),
        el('p', { text: t('welcomeText') }))
      : null,
    scoreCard(summary, anyUndo, recommended),
    notice ? el('p', { class: `banner ${noticeKind}`, role: 'alert', text: notice }) : null,
    state.drift.length > 0 ? el('p', { class: 'banner', dataset: { block: 'drift' }, text: t('driftBanner') }) : null,
    strictCard(shown),
    GROUPS.map((group) => section(t(GROUP_KEYS[group]), byGroup(group), group === 'extra' ? t('extraIntro') : null, group)),
  ];
}

function settingsView(hidden) {
  return [
    exceptionsCard(),
    infoCards(),
    hidden > 0 ? el('p', { class: 'section-intro', text: t('unavailable', { count: hidden }) }) : null,
  ];
}

function render() {
  const shown = results.filter((result) => result.available);
  const hidden = results.length - shown.length;
  const summary = computeScore(results);
  const anyUndo = shown.some((result) => result.canUndo);

  let body;
  if (mode === 'popup' || tab === 'review') body = reviewView(shown, summary, anyUndo);
  else if (tab === 'exposure') body = exposureView();
  else if (tab === 'plan') body = planView();
  else body = settingsView(hidden);

  const view = [
    header(),
    mode === 'full' ? tabs() : null,
    body,
    el('footer', { class: 'foot' },
      el('p', { text: t('footerNoData') }),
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
  root.replaceChildren(...view.flat(Infinity).filter(Boolean));
  root.dataset.ready = 'true';
  root.dataset.tab = tab;
}

async function start() {
  const wanted = location.hash.slice(1);
  if (mode === 'full' && TABS.includes(wanted)) tab = wanted;
  siteHost = await currentSiteHost();
  try {
    if (api.extension?.isAllowedIncognitoAccess) privateAllowed = await api.extension.isAllowedIncognitoAccess();
  } catch {
    privateAllowed = true;
  }
  await refresh();
  if (tab === 'exposure') runExposure();
}

start();
