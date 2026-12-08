// =============================================================================
// The rail's Overlays list: the views, and every overlay with a switch
// -----------------------------------------------------------------------------
// One `details.more` under the rail's View group (DESIGN_SYSTEM.md, More). Open
// it and every overlay the sandbox can draw is a row: a switch that says its
// state in words ("Trails: On"), and a "What is this?" button that opens the
// meaning in place, with where the overlay's own controls live. Above the rows
// are the views, five buttons over the same rows; a change made after choosing
// one shows "Custom". Native buttons, so Enter and Space work, and the meaning
// is text, readable without the picture.
//
// Built the first time the disclosure opens (js/ui.js), with its words, so the
// start-up files carry only the disclosure's name. While it is open the rows
// follow the world (a selection, the settings panel, a lesson) every 400 ms and
// touch the page only where a row's text changed.
// =============================================================================

import {
  OVERLAYS,
  VIEW_IDS,
  availability,
  isOn,
  setOverlay,
  chooseView,
  currentView,
} from './overlayRegistry.js';
import { state } from './appState.js';
import {
  t,
  registerMessages,
  getLocale,
  onLocaleChange,
} from './i18n/index.js';
import { announce } from './notify.js';
import { listeners } from './listeners.js';
import { ringsNow, ringText } from './overlayRings.js';
import {
  DRAWING_STYLES,
  chooseDrawingStyle,
  drawingNow,
  isPinned,
  personalStyle,
} from './drawingStyle.js';

const WHERE = {
  names: 'settings',
  trails: 'settings',
  scale_bar: 'settings',
  clock: 'settings',
  ruler: 'rail',
  protractor: 'rail',
  stopwatch: 'rail',
  velocity: 'settings',
  acceleration: 'settings',
  potential_well: 'settings',
  orbit_geometry: 'inspector',
  habitable_zone: 'inspector',
  swept_area: 'inspector',
  barycenter: 'readout',
  lagrange: 'lab',
  roche: 'list',
  hill: 'list',
  grid: 'list',
};

const el = (tag, attrs = {}, text) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  if (text !== undefined) n.textContent = text;
  return n;
};

/** Register this language's words. */
async function ensureMessages() {
  const locale = getLocale();
  const m =
    locale === 'es'
      ? await import('./i18n/es.overlayViews.js')
      : await import('./i18n/en.overlayViews.js');
  registerMessages(locale, m.ES_OVERLAYVIEWS || m.EN_OVERLAYVIEWS, true);
}

/** A row's state said in words. */
export function stateWords(id) {
  const can = availability(id);
  if (!can.ok) return t('overlay.state.unavailable', { why: t(can.reason) });
  return t(isOn(id) ? 'overlay.state.on' : 'overlay.state.off');
}

/** What a row says about its rings, when it is a ring and on. */
function ringLines(id) {
  if (!state.overlayRings?.[id] || (id !== 'roche' && id !== 'hill')) return '';
  const now = ringsNow();
  if (!now) return '';
  const { rings } = now;
  return id === 'hill'
    ? ringText('hill', rings.hill)
    : `${ringText('rigid', rings.rigid)} ${ringText('fluid', rings.fluid)}`;
}

let body = null;
let listen = listeners();
const outer = listeners();
let timer = null;
let rows = null;
let viewButtons = null;
let viewLine = null;
let drawButtons = null;
let drawLine = null;

/** The style in force and why, in words; under a lesson's pin, what comes back after it. */
export function drawingWords(key = 'drawing.now') {
  const now = drawingNow();
  const said = t(key, {
    name: t(`drawing.name.${now.style}`),
    why: t(`drawing.why.${now.why}`),
  });
  return isPinned() && key === 'drawing.now'
    ? `${said} ${t('drawing.after', { name: t(`drawing.name.${personalStyle()}`) })}`
    : said;
}

function build() {
  listen.off();
  listen = listeners();
  body.textContent = '';
  const views = el('div', {
    role: 'group',
    'aria-label': t('overlay.views.label'),
    class: 'overlay-views',
  });
  viewButtons = new Map();
  for (const id of VIEW_IDS) {
    const b = el('button', {
      type: 'button',
      class: 'rail-chip',
      'aria-pressed': 'false',
      'data-view': id,
    });
    b.textContent = t(`overlay.view.${id}`);
    listen(b, 'click', async () => {
      const now = await chooseView(id);
      announce(t('overlay.view.said', { name: viewName(now) }));
      refresh();
    });
    views.append(b);
    viewButtons.set(id, b);
  }
  viewLine = el('p', { class: 'rail-field-note', role: 'status' });
  // How bodies are drawn: a second switch group under the views. The choice is
  // the person's; the line under it says what is in force and why.
  const drawing = el('div', {
    role: 'group',
    'aria-label': t('drawing.label'),
    class: 'overlay-views overlay-drawing',
  });
  drawButtons = new Map();
  for (const id of DRAWING_STYLES) {
    const b = el('button', {
      type: 'button',
      class: 'rail-chip',
      'aria-pressed': 'false',
      'data-drawing': id,
    });
    b.textContent = t(`drawing.style.${id}`);
    listen(b, 'click', () => {
      chooseDrawingStyle(id);
      announce(drawingWords('drawing.said'));
      refresh();
    });
    drawing.append(b);
    drawButtons.set(id, b);
  }
  // A live region, but not role=status: the views line above is the list's one status.
  drawLine = el('p', { class: 'rail-field-note', 'aria-live': 'polite' });
  const list = el('ul', {
    class: 'overlay-list',
    'aria-label': t('overlay.list.label'),
  });
  rows = new Map();
  for (const o of OVERLAYS) {
    const name = t(`overlay.name.${o.id}`);
    const li = el('li', { class: 'overlay-row', 'data-overlay': o.id });
    const sw = el('button', {
      type: 'button',
      role: 'switch',
      class: 'toggle-button rail-toggle',
    });
    // The name is the accessible name and aria-checked carries on/off, so the
    // visible state word is hidden from assistive technology while the switch
    // can be changed; an unavailable row keeps it, since it says why.
    const word = el('span', { class: 'overlay-state' });
    // One wrapper, because the button is a flex box and two children would sit
    // side by side instead of running on as one line of text.
    sw.append(el('span', {}, name));
    sw.firstChild.append(word);
    listen(sw, 'click', async () => {
      if (!availability(o.id).ok) return;
      await setOverlay(o.id, !isOn(o.id));
      refresh();
    });
    const info = el('button', {
      type: 'button',
      class: 'rail-chip',
      'aria-expanded': 'false',
      'aria-controls': `overlayMeaning-${o.id}`,
      'aria-label': t('overlay.whatIs.label', { name }),
    });
    info.textContent = t('overlay.whatIs');
    const meaning = el('div', {
      id: `overlayMeaning-${o.id}`,
      class: 'rail-field-note',
      hidden: '',
    });
    meaning.append(
      el('p', {}, t(`overlay.meaning.${o.id}`)),
      el(
        'p',
        {},
        t('overlay.where', { place: t(`overlay.where.${WHERE[o.id]}`) })
      )
    );
    if (o.perBody) meaning.append(el('p', {}, t('overlay.perBody')));
    // Not a live region: the ring distances change every refresh, and a polite
    // region would read them out again and again while the list is open.
    const status = el('p', { class: 'rail-field-note' });
    listen(info, 'click', () => {
      const open = info.getAttribute('aria-expanded') !== 'true';
      info.setAttribute('aria-expanded', String(open));
      meaning.hidden = !open;
    });
    li.append(sw, info, meaning, status);
    list.append(li);
    rows.set(o.id, { sw, status, name, word });
  }
  body.append(views, viewLine, drawing, drawLine, list);
}

const viewName = v => t(`overlay.view.${v}`);

/** Bring every row to the world's present state, touching only what changed. */
export function refresh() {
  if (!rows) return;
  const now = currentView();
  for (const [id, b] of viewButtons) {
    const on = String(id === now);
    if (b.getAttribute('aria-pressed') !== on)
      b.setAttribute('aria-pressed', on);
  }
  const line = t('overlay.view.current', { name: viewName(now) });
  if (viewLine.textContent !== line) viewLine.textContent = line;
  const chosen = personalStyle();
  for (const [id, b] of drawButtons) {
    const on = String(id === chosen);
    if (b.getAttribute('aria-pressed') !== on)
      b.setAttribute('aria-pressed', on);
  }
  const drawn = drawingWords();
  if (drawLine.textContent !== drawn) drawLine.textContent = drawn;
  for (const [id, row] of rows) {
    const words = stateWords(id);
    const on = String(availability(id).ok && isOn(id));
    if (row.sw.getAttribute('aria-checked') !== on) {
      row.sw.setAttribute('aria-checked', on);
      row.sw.setAttribute('data-state', on === 'true' ? 'on' : 'off');
    }
    // aria-disabled needs a value: a bare attribute is the empty string, which
    // ARIA reads as false. Absent when the row can be changed.
    if (availability(id).ok) {
      row.sw.removeAttribute('aria-disabled');
      row.word.setAttribute('aria-hidden', 'true');
    } else {
      row.sw.setAttribute('aria-disabled', 'true');
      row.word.removeAttribute('aria-hidden');
    }
    const shown = `: ${words}`;
    if (row.word.textContent !== shown) row.word.textContent = shown;
    const lines = ringLines(id);
    if (row.status.textContent !== lines) row.status.textContent = lines;
  }
}

/**
 * Build the list into a disclosure, once, and keep it current while open.
 * @param {HTMLDetailsElement} details - `#overlayMore`
 * @returns {Promise<void>}
 */
export function mountOverlayList(details) {
  mounted ||= mount(details);
  return mounted;
}

let mounted = null;

async function mount(details) {
  body = details.querySelector('.more-body');
  if (!body) return;
  await ensureMessages();
  let builtFor = getLocale();
  build();
  // Any module's words arriving fires this; only a change of language rebuilds.
  onLocaleChange(async () => {
    if (getLocale() === builtFor) return;
    builtFor = getLocale();
    await ensureMessages();
    build();
    refresh();
  });
  refresh();
  const run = () => {
    clearInterval(timer);
    timer = details.open ? setInterval(refresh, 400) : null;
  };
  outer(details, 'toggle', run);
  run();
}

/** Take the list down: every listener, the refresh timer and the built rows. */
export function unmountOverlayList() {
  outer.off();
  listen.off();
  clearInterval(timer);
  timer = null;
  rows = null;
  mounted = null;
}
