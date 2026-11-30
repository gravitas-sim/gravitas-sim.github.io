// =============================================================================
// The Bodies list: choosing, following and stepping through the bodies
// -----------------------------------------------------------------------------
// Selection outside a lesson used to be a click or a tap on the canvas. This is
// the other way in: a list of every body in the scene, grouped by kind, that a
// keyboard can walk and a search can narrow, and two keys and two buttons that
// step to the next and the previous body.
//
// There is one selection and it is not here. A choice goes through
// showObjectInspector() in js/inspectorGate.js, the function a click on the
// canvas and a lesson's object list already end in (js/widgetRuntime.js), so
// the inspector, the drawn ring, the follow button and the announcement in
// js/canvasSummary.js cannot disagree about what is selected. It is reached
// through the port in js/widgetRuntime.js, which imports nothing, rather than
// by importing the inspector's gate: a lazy module that imports a start-up one
// can make the bundler split that one into a file of its own, one more request
// on every route.
//
// This module is not js/lessonScene.js and does not import it. That module
// carries the lesson bindings and the roster, and a list opened in the sandbox
// would have fetched them for nothing; the eight lists a "body" is drawn from
// are repeated here instead, in the same order, and tests/bodiesPanel.test.js
// holds the two to the same set.
//
// Nothing is built until the list is opened, never more than LIST_CAP rows are
// built, and the list is taken down again when its section is shut.
// =============================================================================

import {
  bh_list,
  stars,
  planets,
  gas_giants,
  asteroids,
  comets,
  neutron_stars,
  white_dwarfs,
  getWorldGeneration,
} from './physics.js';
import { state } from './appState.js';
import { t } from './i18n/index.js';
import { announce } from './notify.js';
import { moveFocus, returnFocus } from './interaction.js';
import { selectBodyInScene } from './widgetRuntime.js';
import { bodyWords } from './bodiesWords.js';

/** The kinds, in the order the list shows them and the keys step through. */
export const KIND_ORDER = Object.freeze([
  'BlackHole',
  'Star',
  'NeutronStar',
  'WhiteDwarf',
  'GasGiant',
  'Planet',
  'Asteroid',
  'Comet',
]);

/** The catalog phrase whose count of one names each kind (see js/canvasSummary.js). */
const KIND_PHRASE = {
  BlackHole: 'summary.count.blackHoles',
  Star: 'summary.count.stars',
  NeutronStar: 'summary.count.neutronStars',
  WhiteDwarf: 'summary.count.whiteDwarfs',
  GasGiant: 'summary.count.gasGiants',
  Planet: 'summary.count.planets',
  Asteroid: 'summary.count.asteroids',
  Comet: 'summary.count.comets',
};

/** A kind's name in the singular, in the language in use. */
export const kindWord = type =>
  t(KIND_PHRASE[type], { n: 1 }).replace(/^1\s+/, '');

/** Rows built at most, whatever the scene holds. */
export const LIST_CAP = 50;

/**
 * The live lists the bodies are drawn from, each with the type the inspector
 * dispatches on for what is in it (the type a click on the canvas passes).
 */
const sources = () => [
  ['BlackHole', bh_list],
  ['Star', stars],
  ['Planet', planets],
  ['GasGiant', gas_giants],
  ['Asteroid', asteroids],
  ['Comet', comets],
  ['NeutronStar', neutron_stars],
  ['WhiteDwarf', white_dwarfs],
];

/** @returns {number} How many bodies the scene holds, without building anything */
const bodyCount = () => sources().reduce((n, [, list]) => n + list.length, 0);

const massOf = body => Number(body.mass) || 0;

/** Lowercase, without accents, so "Tierra" is found by "tierra" and "tierrá". */
const fold = text =>
  String(text).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

/**
 * Every live body, in list order: by kind, then heaviest first, then by id.
 *
 * This order is the rank the keys step through, and the list shows a
 * subsequence of it, so the next body on the screen is the next body for the
 * key.
 *
 * @returns {Array<{body: object, id: *, type: string, name: string,
 *   mass: number}>} One entry per body
 */
export function rankedBodies() {
  const entries = [];
  for (const [type, list] of sources()) {
    const rank = KIND_ORDER.indexOf(type);
    for (const body of list) {
      if (!body || body.alive === false) continue;
      entries.push({
        body,
        id: body.id,
        type,
        rank,
        mass: massOf(body),
        name: body.name ? String(body.name) : '',
      });
    }
  }
  entries.sort(
    (a, b) =>
      a.rank - b.rank ||
      b.mass - a.mass ||
      (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)
  );
  const unnamed = new Map();
  for (const entry of entries) {
    if (entry.name) continue;
    // A body with no name is still a body: "planet 3", by its place among
    // the unnamed ones of its kind.
    const n = (unnamed.get(entry.type) ?? 0) + 1;
    unnamed.set(entry.type, n);
    entry.name = `${kindWord(entry.type)} ${n}`;
  }
  return entries;
}

/**
 * What the list shows for a query.
 *
 * Everything that matches, or the LIST_CAP heaviest of what matches, still in
 * rank order. The selected body is kept in whenever it matches, so the mark
 * that says which one is chosen is never missing from a list that holds it.
 *
 * @param {Array} entries - From rankedBodies()
 * @param {string} [query] - What the reader typed
 * @param {?object} [selected] - The selected body
 * @param {number} [cap] - The most rows to build
 * @returns {{rows: Array, matched: number, total: number}} The rows to build,
 *   how many entries matched, and how many there are
 */
export function listRows(entries, query = '', selected = null, cap = LIST_CAP) {
  const q = fold(query).trim();
  const matches = q
    ? entries.filter(
        e => fold(e.name).includes(q) || fold(kindWord(e.type)).includes(q)
      )
    : entries;
  if (matches.length <= cap) {
    return { rows: matches, matched: matches.length, total: entries.length };
  }
  const keep = new Set(
    [...matches]
      .sort((a, b) => b.mass - a.mass || a.rank - b.rank)
      .slice(0, cap)
  );
  const chosen = matches.find(e => e.body === selected);
  if (chosen) keep.add(chosen);
  return {
    rows: matches.filter(e => keep.has(e)),
    matched: matches.length,
    total: entries.length,
  };
}

/**
 * The body a step lands on.
 *
 * Wraps at both ends. With nothing selected, forward lands on the first and
 * backward on the last. With a selected body that is not in the scene, as
 * after it merged, the same.
 *
 * @param {Array} entries - From rankedBodies()
 * @param {?object} current - The selected body
 * @param {1|-1} direction - Next or previous
 * @returns {?object} An entry, or null when there are no bodies
 */
export function stepTarget(entries, current, direction) {
  if (!entries.length) return null;
  const at = entries.findIndex(e => e.body === current);
  if (at < 0) return direction > 0 ? entries[0] : entries[entries.length - 1];
  return entries[(at + direction + entries.length) % entries.length];
}

// The body last chosen from here. Closing the inspector clears the selection,
// and a reader stepping with the keys or the buttons should go on from where
// they were, not start again at the first body.
let lastChosen = null;

/**
 * Select an entry as a click on it would: through the port a lesson's object
 * list uses (js/widgetRuntime.js), which ends in showObjectInspector.
 *
 * @param {object} entry - From rankedBodies()
 */
const choose = entry => {
  lastChosen = entry.body;
  selectBodyInScene(entry.body, entry.type);
};

const selectedBody = () => state.selectedObject?.object ?? null;

/**
 * Select the next or previous body.
 *
 * The announcement is the one js/canvasSummary.js makes for any change of
 * selection, once the change has settled. Nothing is said here unless there is
 * nothing to select.
 *
 * @param {1|-1} direction - Next or previous
 * @returns {Promise<boolean>} Whether a body was selected
 */
export async function stepBody(direction) {
  const target = stepTarget(
    rankedBodies(),
    selectedBody() ?? lastChosen,
    direction
  );
  if (!target) {
    const say = await bodyWords();
    announce(say('bodies.empty'));
    return false;
  }
  choose(target);
  return true;
}

// --- The list ---------------------------------------------------------------

const $ = id => document.getElementById(id);

let open = null; // The live panel, or null

const mass = async entry => {
  const view = await import('./inspectorView.js');
  return view.massControlModel(entry.body, entry.type)?.display ?? '—';
};

/**
 * Put focus on the inspector's heading once the inspector is there, and let
 * Escape bring focus back to the list.
 *
 * The inspector is fetched on first use, so the heading may not be showable
 * for a few frames; it is tried for about a second and then left alone.
 *
 * @param {Function} back - Puts focus back on the row that was chosen
 */
function followToInspector(back) {
  let tries = 0;
  const attempt = () => {
    const heading = $('inspectorTitle');
    if (heading && moveFocus(heading)) {
      const onKey = event => {
        if (event.key !== 'Escape') return;
        // The list's own: not the inspector's close, which Escape is
        // otherwise (js/controls.js).
        event.stopPropagation();
        event.preventDefault();
        heading.removeEventListener('keydown', onKey);
        back();
      };
      heading.addEventListener('keydown', onKey);
      heading.addEventListener(
        'blur',
        () => heading.removeEventListener('keydown', onKey),
        { once: true }
      );
      return;
    }
    if (++tries < 20) requestAnimationFrame(attempt);
  };
  attempt();
}

/** Build the list's elements once; render() fills them. */
function buildPanel(host, say) {
  const wrap = document.createElement('div');
  wrap.className = 'bodies-panel';

  const label = document.createElement('label');
  label.htmlFor = 'bodiesSearch';
  label.textContent = say('bodies.search');
  const search = document.createElement('input');
  search.id = 'bodiesSearch';
  search.type = 'search';
  search.autocomplete = 'off';
  search.setAttribute('aria-controls', 'bodiesList');
  search.setAttribute('aria-describedby', 'bodiesCount bodiesHint');

  const step = document.createElement('div');
  step.className = 'bodies-step';
  step.setAttribute('role', 'group');
  step.setAttribute(
    'aria-label',
    `${say('bodies.prev')} / ${say('bodies.next')}`
  );
  const prev = document.createElement('button');
  prev.type = 'button';
  prev.id = 'bodiesPrev';
  prev.className = 'ui-button secondary';
  prev.textContent = say('bodies.prev');
  const next = document.createElement('button');
  next.type = 'button';
  next.id = 'bodiesNext';
  next.className = 'ui-button secondary';
  next.textContent = say('bodies.next');
  step.append(prev, next);

  const count = document.createElement('p');
  count.id = 'bodiesCount';
  count.className = 'bodies-count';
  count.setAttribute('role', 'status');

  const list = document.createElement('div');
  list.id = 'bodiesList';
  list.className = 'bodies-list';
  list.setAttribute('role', 'listbox');
  list.setAttribute('aria-label', say('bodies.list'));
  list.tabIndex = 0;

  const hint = document.createElement('p');
  hint.id = 'bodiesHint';
  hint.className = 'bodies-hint';
  hint.textContent = say('bodies.hint');

  wrap.append(label, search, step, count, list, hint);
  host.replaceChildren(wrap);
  return { wrap, search, prev, next, count, list };
}

/**
 * Mount the list in a rail section, and keep it true to the scene while it
 * is open.
 *
 * @param {HTMLElement} host - The section's body
 * @returns {Promise<void>}
 */
async function mount(host) {
  if (open?.host === host) return;
  unmount();
  const say = await bodyWords();
  const parts = buildPanel(host, say);
  const panel = { host, say, ...parts, cursor: null, signature: '', timer: 0 };
  open = panel;

  const rowEls = () => [...panel.list.querySelectorAll('[role="option"]')];
  const setCursor = el => {
    for (const row of rowEls()) row.classList.toggle('is-active', row === el);
    panel.cursor = el?.dataset.bodyIndex ?? null;
    if (el) {
      panel.list.setAttribute('aria-activedescendant', el.id);
      el.scrollIntoView?.({ block: 'nearest' });
    } else panel.list.removeAttribute('aria-activedescendant');
  };

  const render = async () => {
    const entries = rankedBodies();
    const chosen = selectedBody();
    const { rows, matched, total } = listRows(
      entries,
      panel.search.value,
      chosen
    );
    panel.signature = signature();
    panel.entries = entries;
    const units = await Promise.all(rows.map(mass));
    if (open !== panel) return;

    const fragment = document.createDocumentFragment();
    let group = null;
    let box = null;
    rows.forEach((entry, i) => {
      if (entry.type !== group) {
        group = entry.type;
        box = document.createElement('div');
        box.setAttribute('role', 'group');
        const title = document.createElement('div');
        title.id = `bodiesGroup-${group}`;
        title.className = 'bodies-group';
        title.textContent = say(`bodies.group.${group}`);
        box.setAttribute('aria-labelledby', title.id);
        box.append(title);
        fragment.append(box);
      }
      const row = document.createElement('div');
      row.id = `bodiesRow-${i}`;
      row.className = 'bodies-row';
      row.setAttribute('role', 'option');
      row.dataset.bodyIndex = String(entries.indexOf(entry));
      const isChosen = entry.body === chosen;
      row.setAttribute('aria-selected', String(isChosen));
      // Not colour alone: a mark, and a word for a screen reader.
      const mark = document.createElement('span');
      mark.className = 'bodies-mark';
      mark.setAttribute('aria-hidden', 'true');
      mark.textContent = isChosen ? '●' : '';
      const name = document.createElement('span');
      name.className = 'bodies-name';
      name.textContent = entry.name;
      const kind = document.createElement('span');
      kind.className = 'bodies-kind';
      kind.textContent = kindWord(entry.type);
      const weight = document.createElement('span');
      weight.className = 'bodies-mass';
      weight.innerHTML = units[i];
      row.append(mark, name, kind, weight);
      if (isChosen) {
        const word = document.createElement('span');
        word.className = 'visually-hidden';
        word.textContent = `, ${say('bodies.selected')}`;
        row.append(word);
        row.classList.add('is-selected');
      }
      box.append(row);
    });
    panel.list.replaceChildren(fragment);

    const q = panel.search.value.trim();
    panel.count.textContent = !total
      ? say('bodies.empty')
      : !matched
        ? say('bodies.noMatch')
        : rows.length < matched
          ? say(q ? 'bodies.count.matchedCapped' : 'bodies.count.capped', {
              shown: rows.length,
              matched,
              total,
            })
          : q
            ? say('bodies.count.matched', { shown: matched, total })
            : say(total === 1 ? 'bodies.count.one' : 'bodies.count.other', {
                total,
              });

    const rowsNow = rowEls();
    const keep = rowsNow.find(r => r.dataset.bodyIndex === panel.cursor);
    setCursor(
      keep ??
        rowsNow.find(r => r.classList.contains('is-selected')) ??
        rowsNow[0] ??
        null
    );
  };
  panel.render = render;

  const select = row => {
    const entry = panel.entries?.[Number(row.dataset.bodyIndex)];
    if (!entry) return;
    choose(entry);
    const index = row.dataset.bodyIndex;
    followToInspector(() => {
      const again = rowEls().find(r => r.dataset.bodyIndex === index);
      returnFocus(again ? panel.list : null, panel.search);
      if (again) setCursor(again);
    });
  };

  panel.list.addEventListener('click', event => {
    const row = event.target.closest('[role="option"]');
    if (row) {
      setCursor(row);
      select(row);
    }
  });
  panel.list.addEventListener('keydown', event => {
    const rows = rowEls();
    if (!rows.length) return;
    const at = rows.findIndex(
      r => r.id === panel.list.getAttribute('aria-activedescendant')
    );
    const go = i => {
      event.preventDefault();
      setCursor(rows[Math.max(0, Math.min(rows.length - 1, i))]);
    };
    if (event.key === 'ArrowDown') go(at + 1);
    else if (event.key === 'ArrowUp') go(at < 0 ? 0 : at - 1);
    else if (event.key === 'Home') go(0);
    else if (event.key === 'End') go(rows.length - 1);
    else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (rows[at]) select(rows[at]);
    }
  });
  panel.search.addEventListener('input', () => render());
  panel.search.addEventListener('keydown', event => {
    // The field takes Escape for itself, to clear what was typed.
    if (event.key === 'Escape' && panel.search.value) {
      event.stopPropagation();
      panel.search.value = '';
      render();
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      panel.list.focus();
    }
  });
  panel.prev.addEventListener('click', () => stepBody(-1));
  panel.next.addEventListener('click', () => stepBody(1));

  await render();
  // The list says what the scene holds, so a scene that changes under it
  // (a collision, a loaded scenario, a selection by click) is followed. It
  // looks at three numbers, not at the bodies.
  panel.timer = setInterval(() => {
    if (open === panel && panel.signature !== signature()) panel.render();
  }, 400);
}

/** What the list was built from, cheap enough to compare four times a second. */
const signature = () =>
  `${getWorldGeneration()}|${bodyCount()}|${selectedBody()?.id ?? ''}`;

/** Take the list down; the section's body is empty again. */
function unmount() {
  if (!open) return;
  clearInterval(open.timer);
  open.host.replaceChildren();
  open = null;
}

/**
 * Open or shut the list with its rail section.
 *
 * @param {HTMLElement} host - The section's body
 * @param {boolean} shown - Whether the section is open
 * @returns {Promise<void>}
 */
export async function syncBodiesPanel(host, shown) {
  if (shown) await mount(host);
  else unmount();
}

/** @returns {boolean} Whether the list is built, for tests */
export const bodiesPanelOpen = () => open !== null;
