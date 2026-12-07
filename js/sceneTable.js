// =============================================================================
// The Scene table: the scene as a table of bodies, and an orbit in words
// -----------------------------------------------------------------------------
// The canvas is a picture, and the sentence it points at (js/canvasSummary.js)
// holds no per-body numbers. This is the numbers: one row for each body (the
// Bodies list's own rows, capped and searched the same way), with its kind, its
// mass, its distance to its primary and its speed, in the units on screen, and
// the body's orbit in words in a disclosure of the row. It is a table of a
// moment, not a display: it is built when it is opened, when "Refresh table" is
// pressed and when the world pauses, never on a timer, and it is not a live
// region. A reader who wants to read a paused world reads it here.
//
// Nothing is computed twice. A mass and a speed are the strings the inspector's
// own rows print for the body (buildInspectorView, as the compare table of
// js/pinCompare.js takes them); the orbit's elements are the inspector's orbit
// rows (js/inspectorOrbit.js, the two-body authority, marked as such); the
// apsides and foci are js/orbitGeometry.js's; the barycentre is the marker's
// (js/sceneStatement.js); the Roche and Hill radii are the overlay's own
// sentences (js/overlayRings.js). Where one of them says there is nothing to
// say (no primary, an unbound orbit, a softened force), the sentence says that.
//
// Not in a lesson: a lesson holds an answer back, and a table of every body's
// numbers would be a way round the hold. Inside one, the panel says so and
// builds nothing, and the describing functions return nothing.
//
// What this is not: it is not equivalent to watching the scene (ACCESSIBILITY.md
// says why a sentence is not), only a way to read what the scene holds.
// =============================================================================

import { state } from './appState.js';
import { announce } from './notify.js';
import { bodyWords } from './bodiesWords.js';
import {
  getLocale,
  onLocaleChange,
  registerMessages,
  t,
} from './i18n/index.js';
import { EV_WORLD_PAUSED } from './names.js';
import { rankedBodies, listRows, LIST_CAP } from './bodiesPanel.js';
import { kindWord } from './bodyNames.js';
import { selectBodyInScene } from './widgetRuntime.js';
import { formatDistance, formatTime } from './units.js';
import { getSimClock } from './timeline.js';
import { ACTIONS, inLesson, runAction } from './sandboxActions.js';
import * as orbit from './inspectorOrbit.js';
import * as geometry from './orbitGeometry.js';
import * as settings from './twoBodySettings.js';

/** The heavy modules, fetched with the first table and not before. */
let deps = null;
const loadDeps = () =>
  (deps ??= Promise.all([
    import('./inspectorView.js'),
    Promise.resolve(orbit),
    Promise.resolve(geometry),
    import('./sceneStatement.js'),
    import('./overlayRings.js'),
    import('./physics.js'),
    Promise.resolve(settings),
  ]).then(([view, orbit, geometry, scene, rings, physics, settings]) => ({
    view,
    orbit,
    geometry,
    scene,
    rings,
    physics,
    settings,
  })));

let ringWords = '';
/** The overlay's sentences for a ring are in the overlay catalog. */
async function loadRingWords() {
  const locale = getLocale() === 'es' ? 'es' : 'en';
  if (ringWords === locale) return;
  const m =
    locale === 'es'
      ? (await import('./i18n/es.overlayViews.js')).ES_OVERLAYVIEWS
      : (await import('./i18n/en.overlayViews.js')).EN_OVERLAYVIEWS;
  registerMessages(locale, m, true);
  ringWords = locale;
}

/** Text of a markup string, for a value the inspector prints with a symbol. */
const plain = html => {
  const box = document.createElement('div');
  box.innerHTML = String(html);
  return box.textContent.replace(/\s+/g, ' ').trim();
};

/**
 * The orbit of a body in sentences.
 *
 * In order: the elements about its primary (the inspector's orbit rows,
 * labelled two-body), the apsides and the foci, the barycentre of the pair and
 * of the system with the distance to each, and the Roche and Hill radii when
 * the overlay is drawing them. A sentence for a thing that does not exist for
 * this body (an unbound orbit has no apsides) is replaced by the authority's
 * own reason, never by silence.
 *
 * @param {object} body - A body of the scene
 * @param {string} type - Its kind, as the inspector dispatches on it
 * @param {(id: string, vars?: object) => string} say - The words of the table
 * @returns {Promise<string[]>} Sentences; empty inside a lesson
 */
export async function orbitSentences(body, type, say) {
  if (inLesson() || !body || body.alive === false) return [];
  const d = await loadDeps();
  await loadRingWords();
  const out = [];
  const name = body.name || kindWord(type);

  // Elements: the inspector's rows, which are the derived-quantities authority.
  const readout = d.orbit.orbitReadout(body);
  const rows = d.orbit.orbitRows(body, readout);
  out.push(
    say('orbit.elements', {
      rows: rows.map(r => `${plain(r.label)}: ${plain(r.value)}`).join('; '),
    })
  );
  const primaryName = readout.primary?.name || kindWord('Star');

  // Apsides and foci, from the orbit-geometry authority, for a bound pair.
  d.physics.barycenterBodies();
  const g = d.geometry.orbitGeometry(
    body,
    d.physics.gravitySourcesFor(body),
    d.settings.twoBodySettings()
  );
  if (g.ok) {
    out.push(
      say('orbit.apsides', {
        peri: formatDistance(g.a * (1 - g.e)),
        apo: formatDistance(g.a * (1 + g.e)),
        primary: g.primary?.name || primaryName,
      }),
      say('orbit.foci', {
        d: formatDistance(2 * g.a * g.e),
        primary: g.primary?.name || primaryName,
      })
    );
  } else out.push(say('orbit.noApsides'));

  // Barycentres, and the distance from this body to each.
  const pair = d.scene.markerPoint('pair', body);
  if (pair.center) {
    out.push(
      say('orbit.barycenter.pair', {
        body: name,
        primary: pair.members[1]?.name || kindWord('Star'),
        d: formatDistance(
          Math.hypot(pair.center.x - body.pos.x, pair.center.y - body.pos.y)
        ),
      })
    );
  } else out.push(say('orbit.barycenter.noPair'));
  const system = d.scene.markerPoint('system', body);
  if (system.center)
    out.push(
      say('orbit.barycenter.system', {
        n: system.members.length,
        body: name,
        d: formatDistance(
          Math.hypot(system.center.x - body.pos.x, system.center.y - body.pos.y)
        ),
      })
    );

  // Roche and Hill radii, when the overlay is drawing them.
  const cfg = state.overlayRings || {};
  if (cfg.roche || cfg.hill) {
    const primary = d.orbit.primaryFor(body);
    const rings = d.rings.pairRings(
      body,
      primary,
      d.settings.twoBodySettings()
    );
    if (cfg.roche)
      out.push(
        `${d.rings.ringText('rigid', rings.rigid)}.`,
        `${d.rings.ringText('fluid', rings.fluid)}.`
      );
    if (cfg.hill) out.push(`${d.rings.ringText('hill', rings.hill)}.`);
  }
  return out;
}

/**
 * One row of the table.
 *
 * @param {{body: object, type: string, name: string}} entry - From rankedBodies
 * @param {object} d - The loaded modules
 * @param {Function} say - The table's words
 * @returns {Promise<{entry: object, name: string, kind: string, mass: string,
 *   distance: string, speed: string, details: string[]}>} Cells as the inspector
 *   prints them (mass and speed are markup) and the orbit's sentences
 */
async function sceneRow(entry, d, say) {
  const { body, type } = entry;
  const info = d.view.objectInfoFor(body, type);
  const view = d.view.buildInspectorView(body, type, info);
  const cell = key => {
    const label = t(key);
    const row = view?.groups
      .flatMap(g => g.rows)
      .find(r => String(r.label) === label);
    return row ? String(row.value) : '—';
  };
  const primary = d.orbit.primaryFor(body);
  return {
    entry,
    name: entry.name,
    kind: kindWord(type),
    mass: cell('inspector.stat.mass'),
    distance: primary
      ? formatDistance(
          Math.hypot(body.pos.x - primary.pos.x, body.pos.y - primary.pos.y)
        )
      : say('table.noPrimary'),
    speed: cell('inspector.stat.velocity'),
    details: await orbitSentences(body, type, say),
  };
}

/**
 * The table's rows for a search.
 *
 * @param {Function} say - The table's words
 * @param {string} [query] - What the reader typed
 * @param {number} [cap] - The most rows to build
 * @returns {Promise<{rows: object[], matched: number, total: number}>} Empty
 *   inside a lesson
 */
export async function sceneModel(say, query = '', cap = LIST_CAP) {
  if (inLesson()) return { rows: [], matched: 0, total: 0 };
  const d = await loadDeps();
  const entries = rankedBodies();
  const chosen = state.selectedObject?.object ?? null;
  const { rows, matched, total } = listRows(entries, query, chosen, cap);
  return {
    rows: await Promise.all(rows.map(entry => sceneRow(entry, d, say))),
    matched,
    total,
  };
}

// --- The panel ----------------------------------------------------------------

let open = null;
let epoch = 0;

const el = (tag, attrs = {}, text) => {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (text !== undefined) node.textContent = text;
  return node;
};

function buildPanel(host, say) {
  const wrap = el('div', { class: 'scene-table-panel' });
  wrap.append(
    el(
      'p',
      { id: 'sceneTableHint', class: 'rail-field-note' },
      say('table.hint')
    )
  );

  const label = el('label', { for: 'sceneTableSearch' }, say('table.search'));
  const search = el('input', {
    id: 'sceneTableSearch',
    type: 'search',
    autocomplete: 'off',
    'aria-controls': 'sceneTable',
  });
  const bar = el('div', {
    class: 'bodies-step',
    role: 'group',
    'aria-label': say('table.tools'),
  });
  const refresh = el(
    'button',
    { type: 'button', id: 'sceneTableRefresh', class: 'ui-button secondary' },
    say('table.refresh')
  );
  const describe = el(
    'button',
    { type: 'button', id: 'sceneOrbitDescribe', class: 'ui-button secondary' },
    say('describe.button')
  );
  bar.append(refresh, describe);

  // Written by a press, read by moving to it: not a live region.
  const said = el('p', {
    id: 'sceneOrbitText',
    class: 'rail-field-note',
    tabindex: '-1',
  });
  const status = el('p', { id: 'sceneTableStatus', class: 'rail-field-note' });
  const scroller = el('div', {
    class: 'scene-table-scroll',
    role: 'region',
    tabindex: '0',
    'aria-label': say('table.region'),
  });
  wrap.append(label, search, bar, said, status, scroller);

  const actions = el('div', { class: 'scene-actions' });
  wrap.append(actions);
  host.replaceChildren(wrap);
  return { wrap, search, refresh, describe, said, status, scroller, actions };
}

/** The action list: each action, its key, and a button that does it. */
function buildActions(panel, say) {
  const table = el('table', {
    id: 'sceneActions',
    class: 'scene-actions-table',
  });
  table.append(el('caption', {}, say('actions.caption')));
  const head = el('thead');
  const tr = el('tr');
  for (const c of ['action', 'key', 'press'])
    tr.append(el('th', { scope: 'col' }, say(`actions.col.${c}`)));
  head.append(tr);
  const body = el('tbody');
  for (const a of ACTIONS) {
    const row = el('tr');
    row.append(el('th', { scope: 'row' }, say(`actions.name.${a.id}`)));
    const key = el('td');
    key.append(el('kbd', {}, a.keys));
    const press = el('td');
    const button = el(
      'button',
      { type: 'button', class: 'ui-button secondary', 'data-action': a.id },
      say('actions.press')
    );
    button.setAttribute(
      'aria-label',
      `${say('actions.press')}: ${say(`actions.name.${a.id}`)}`
    );
    press.append(button);
    row.append(key, press);
    body.append(row);
  }
  table.append(head, body);
  panel.actions.replaceChildren(
    el('p', { class: 'bodies-group' }, say('actions.title')),
    table
  );
  table.addEventListener('click', event => {
    const button = event.target.closest('button[data-action]');
    if (button) runAction(button.dataset.action);
  });
}

const cellOf = (tag, html) => {
  const node = el(tag);
  node.innerHTML = html;
  return node;
};

/** Build the table again from the world as it is now. */
async function render(panel, reason) {
  const { say } = panel;
  panel.built += 1;
  const mine = panel.built;
  if (inLesson()) {
    panel.scroller.replaceChildren(el('p', {}, say('table.lesson')));
    panel.status.textContent = '';
    panel.refresh.disabled = panel.describe.disabled = true;
    return;
  }
  panel.refresh.disabled = false;
  panel.describe.disabled = false;
  const { rows, matched, total } = await sceneModel(say, panel.search.value);
  if (open !== panel || mine !== panel.built) return;

  const table = el('table', { id: 'sceneTable', class: 'scene-table' });
  table.append(el('caption', {}, say('table.caption')));
  const head = el('thead');
  const tr = el('tr');
  for (const c of ['name', 'kind', 'mass', 'distance', 'speed', 'orbit'])
    tr.append(el('th', { scope: 'col' }, say(`table.col.${c}`)));
  head.append(tr);
  const body = el('tbody');
  const chosen = state.selectedObject?.object;
  for (const row of rows) {
    const r = el('tr');
    const name = el('th', { scope: 'row' });
    const pick = el('button', {
      type: 'button',
      class: 'ui-button secondary scene-pick',
      'aria-pressed': String(row.entry.body === chosen),
    });
    pick.textContent = row.name;
    pick.setAttribute('aria-label', say('table.select', { name: row.name }));
    pick.addEventListener('click', () =>
      selectBodyInScene(row.entry.body, row.entry.type)
    );
    name.append(pick);
    const details = el('td');
    const disclosure = el('details', { class: 'scene-orbit' });
    disclosure.append(el('summary', {}, say('table.orbit.summary')));
    disclosure.append(el('p', {}, row.details.join(' ')));
    details.append(disclosure);
    r.append(
      name,
      el('td', {}, row.kind),
      cellOf('td', row.mass),
      el('td', {}, row.distance),
      cellOf('td', row.speed),
      details
    );
    body.append(r);
  }
  table.append(head, body);
  panel.scroller.replaceChildren(table);

  const q = panel.search.value.trim();
  panel.status.textContent = !total
    ? say('bodies.empty')
    : !matched
      ? say('bodies.noMatch')
      : say(
          q || rows.length < matched ? 'table.count.some' : 'table.count.all',
          {
            shown: rows.length,
            matched,
            total,
          }
        ) +
        ' ' +
        say('table.builtAt', {
          time: formatTime(getSimClock()),
          reason: say(`table.reason.${reason}`),
        });
  if (reason === 'refresh')
    announce(say('table.refreshed', { shown: rows.length, total }));
}

async function mount(host, wanted) {
  if (open?.host === host) return;
  unmount();
  const say = await bodyWords();
  if (!wanted()) return;
  const parts = buildPanel(host, say);
  const panel = { host, say, ...parts, built: 0, locale: getLocale() };
  open = panel;
  buildActions(panel, say);

  panel.refresh.addEventListener('click', () => render(panel, 'refresh'));
  panel.search.addEventListener('input', () => render(panel, 'search'));
  panel.search.addEventListener('keydown', event => {
    // The field takes Escape for itself, to clear what was typed.
    if (event.key === 'Escape' && panel.search.value) {
      event.stopPropagation();
      panel.search.value = '';
      render(panel, 'search');
    }
  });
  panel.describe.addEventListener('click', async () => {
    const chosen = state.selectedObject;
    if (!chosen?.object || inLesson()) {
      panel.said.textContent = say(
        inLesson() ? 'table.lesson' : 'describe.none'
      );
      announce(panel.said.textContent);
      return;
    }
    const sentences = await orbitSentences(chosen.object, chosen.type, say);
    panel.said.textContent = sentences.join(' ');
    // Said once, because the press asked for it. Not repeated as the world runs.
    announce(panel.said.textContent);
  });
  panel.onPause = () => open === panel && render(panel, 'pause');
  window.addEventListener(EV_WORLD_PAUSED, panel.onPause);
  await render(panel, 'open');
}

function unmount() {
  if (!open) return;
  window.removeEventListener(EV_WORLD_PAUSED, open.onPause);
  open.host.replaceChildren();
  open = null;
}

/**
 * Open or shut the table with its rail section.
 *
 * @param {HTMLElement} host - The section's body
 * @param {boolean} shown - Whether the section is open
 * @returns {Promise<void>}
 */
export async function syncSceneTable(host, shown) {
  const mine = ++epoch;
  if (shown) await mount(host, () => mine === epoch);
  else unmount();
}

// A language change leaves the headers and sentences in the old words.
onLocaleChange(() => {
  if (!open || open.locale === getLocale()) return;
  const { host, search } = open;
  const query = search.value;
  const mine = ++epoch;
  unmount();
  mount(host, () => mine === epoch).then(() => {
    if (open && query) {
      open.search.value = query;
      render(open, 'search');
    }
  });
});

/** @returns {boolean} Whether the table is built, for tests */
export const sceneTableOpen = () => open !== null;
