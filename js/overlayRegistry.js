// =============================================================================
// Every overlay the sandbox can draw, in one table, and the views over it
// -----------------------------------------------------------------------------
// The sandbox reached its overlays from six places: settings, rail buttons, the
// inspector, the Lagrange panel, a select and the orbit overlay's own toggle.
// This is the one list. Each row names the setting or control it writes, the
// module that draws it, its meaning in both languages (js/i18n/en.overlayViews.js)
// and whether it is about a chosen body. The existing controls are unchanged:
// a row writes through the same path its control does, so a change made in the
// settings panel and one made here are the same change.
//
// A view is a preset over the rows, never a setting of its own. It writes the
// listed overlay keys and nothing else (body_labels, show_trails, the two
// vector flags, show_potential_well, the scale bar and the clock) and presses
// the tools' own switches; a share link carries those same keys, so an old
// link restores exactly the overlays it always did. After a view is chosen, any
// change that leaves the rows differing from it reads as "Custom".
//
// Loaded when the rail's Overlays list is opened (js/overlayList.js), not at
// start-up.
// =============================================================================

import { SETTINGS, state, commitSettings } from './appState.js';

/** Row kinds, by how the state is read and written. */
const SETTING = 'setting';
const TOOL = 'tool';
const BODY = 'body';
const SELECT = 'select';
const PANEL = 'panel';
const DRAWN = 'drawn';

/**
 * The table. `writes` is the setting key, or the control id a press goes
 * through. `where` names the place a row's detail lives, as a message key.
 * @type {ReadonlyArray<Readonly<{id:string, kind:string, writes:string,
 *   owner:string, perBody:boolean}>>}
 */
export const OVERLAYS = Object.freeze(
  [
    {
      id: 'names',
      kind: SETTING,
      writes: 'body_labels',
      owner: 'js/bodyLabels.js',
    },
    {
      id: 'trails',
      kind: SETTING,
      writes: 'show_trails',
      owner: 'js/render.js',
    },
    {
      id: 'scale_bar',
      kind: SETTING,
      writes: 'show_scale_bar',
      owner: 'js/sandboxTools.js',
    },
    {
      id: 'clock',
      kind: SETTING,
      writes: 'show_elapsed_time',
      owner: 'js/sandboxTools.js',
    },
    {
      id: 'ruler',
      kind: TOOL,
      writes: 'toggleRuler',
      owner: 'js/sandboxTools.js',
    },
    {
      id: 'protractor',
      kind: TOOL,
      writes: 'toggleProtractor',
      owner: 'js/sandboxTools.js',
    },
    {
      id: 'stopwatch',
      kind: TOOL,
      writes: 'toggleStopwatch',
      owner: 'js/sandboxTools.js',
    },
    {
      id: 'velocity',
      kind: SETTING,
      writes: 'show_velocity_vectors',
      owner: 'js/vectorOverlay.js',
      perBody: true,
    },
    {
      id: 'acceleration',
      kind: SETTING,
      writes: 'show_acceleration_vectors',
      owner: 'js/vectorOverlay.js',
      perBody: true,
    },
    {
      id: 'potential_well',
      kind: SETTING,
      writes: 'show_potential_well',
      owner: 'js/vectorOverlay.js',
    },
    {
      id: 'orbit_geometry',
      kind: BODY,
      writes: 'orbitGeometryToggleBtn',
      owner: 'js/orbitGeometryOverlay.js',
      perBody: true,
    },
    {
      id: 'habitable_zone',
      kind: BODY,
      writes: 'hzToggleBtn',
      owner: 'js/inspectorView.js',
      perBody: true,
    },
    {
      id: 'swept_area',
      kind: BODY,
      writes: 'sweepToggleBtn',
      owner: 'js/inspectorView.js',
      perBody: true,
    },
    {
      id: 'barycenter',
      kind: SELECT,
      writes: 'barycenterMarkerSelect',
      owner: 'js/sceneStatement.js',
    },
    {
      id: 'lagrange',
      kind: PANEL,
      writes: 'setCr3bpEnabled',
      owner: 'js/cr3bpPanel.js',
    },
    {
      id: 'roche',
      kind: DRAWN,
      writes: 'rings.roche',
      owner: 'js/overlayRings.js',
      perBody: true,
    },
    {
      id: 'hill',
      kind: DRAWN,
      writes: 'rings.hill',
      owner: 'js/overlayRings.js',
      perBody: true,
    },
    {
      id: 'grid',
      kind: DRAWN,
      writes: 'rings.grid',
      owner: 'js/overlayRings.js',
    },
  ].map(row => Object.freeze({ perBody: false, ...row }))
);

const BY_ID = new Map(OVERLAYS.map(o => [o.id, o]));
export const overlayById = id => BY_ID.get(id) || null;

// --- Views -------------------------------------------------------------------

/**
 * The rows a view sets, each on or off (and `names`, a label mode). A view
 * sets exactly these and no other row; the scale bar and the clock stay on in
 * every view, since a picture has to carry its own scale and clock.
 */
export const VIEW_KEYS = Object.freeze([
  'names',
  'trails',
  'scale_bar',
  'clock',
  'ruler',
  'protractor',
  'velocity',
  'acceleration',
  'potential_well',
  'orbit_geometry',
]);

const view = (names, ...on) =>
  Object.freeze(
    Object.fromEntries(
      VIEW_KEYS.map(k => [
        k,
        k === 'names'
          ? names
          : on.includes(k) || k === 'scale_bar' || k === 'clock',
      ])
    )
  );

/**
 * Quiet is what the sandbox opens with: the same values the settings default
 * to. Explore, Measure, Forces and Orbits are the named views.
 */
export const VIEWS = Object.freeze({
  quiet: view('all', 'trails'),
  explore: view('names', 'trails'),
  measure: view('all', 'trails', 'ruler', 'protractor', 'orbit_geometry'),
  forces: view('all', 'velocity', 'acceleration', 'potential_well'),
  orbits: view('names', 'trails', 'orbit_geometry'),
});
export const VIEW_IDS = Object.freeze(Object.keys(VIEWS));

// --- State -------------------------------------------------------------------

const selected = () => state.selectedObject?.object || null;
const pressed = id => globalThis.document?.getElementById(id) || null;

const ringState = () =>
  (state.overlayRings ||= { roche: false, hill: false, grid: false });

/**
 * Whether a row can be changed now, and if not, the message key saying why.
 * @param {string} id - A row id
 * @returns {{ok: boolean, reason?: string}}
 */
export function availability(id) {
  const o = BY_ID.get(id);
  if (!o) return { ok: false, reason: 'overlay.why.unknown' };
  if (o.kind === BODY || o.kind === DRAWN) {
    if (o.id === 'grid') return { ok: true };
    const body = selected();
    if (!body) return { ok: false, reason: 'overlay.why.select' };
    if (o.id === 'habitable_zone' && body.kind !== 'StarObject')
      return { ok: false, reason: 'overlay.why.star' };
    if (o.id === 'swept_area' && !pressed('sweepToggleBtn'))
      return { ok: false, reason: 'overlay.why.inspector' };
  }
  if (o.kind === PANEL && !pressed('cr3bpContainer'))
    return { ok: false, reason: 'overlay.why.lagrange' };
  return { ok: true };
}

/**
 * A row's present state.
 * @param {string} id - A row id
 * @returns {boolean} True when the overlay is drawn (or asked for)
 */
export function isOn(id) {
  const o = BY_ID.get(id);
  if (!o) return false;
  const body = selected();
  switch (o.kind) {
    case SETTING:
      return o.id === 'names'
        ? SETTINGS.body_labels !== 'none'
        : SETTINGS[o.writes] === true;
    case TOOL:
      return pressed(o.writes)?.getAttribute('aria-pressed') === 'true';
    case SELECT:
      return (pressed(o.writes)?.value || 'off') !== 'off';
    case PANEL: {
      const root = pressed('cr3bpContainer');
      return Boolean(root && !root.hidden);
    }
    case DRAWN:
      return ringState()[o.id] === true;
    default:
      break;
  }
  if (!body) return false;
  if (o.id === 'orbit_geometry')
    return Boolean(
      state.orbitGeometry?.active && state.orbitGeometry.objectId === body.id
    );
  if (o.id === 'habitable_zone') return Boolean(body.showHabitableZone);
  return Boolean(
    state.areaSweepOverlay?.active &&
    state.areaSweepOverlay.objectId === body.id
  );
}

// --- Writes ------------------------------------------------------------------

const press = id => {
  const el = pressed(id);
  if (!el) return false;
  el.click();
  return true;
};

/**
 * Set one row, through the control it belongs to.
 * @param {string} id - A row id
 * @param {boolean|string} on - The state; for `names` a label mode may be given
 * @returns {Promise<boolean>} Whether the row changed or already held it
 */
export async function setOverlay(id, on) {
  const o = BY_ID.get(id);
  if (!o || !availability(id).ok) return false;
  const want = on === true || (typeof on === 'string' && on !== 'none');
  switch (o.kind) {
    case SETTING:
      commitSettings('apply-panel', {
        [o.writes]:
          o.id === 'names'
            ? typeof on === 'string'
              ? on
              : want
                ? 'all'
                : 'none'
            : want,
      });
      return true;
    case TOOL:
      if (isOn(id) !== want) press(o.writes);
      return true;
    case SELECT: {
      const el = pressed(o.writes);
      if (!el) return false;
      el.value = want ? 'system' : 'off';
      el.dispatchEvent(new globalThis.Event('change', { bubbles: true }));
      return true;
    }
    case PANEL:
      (await import('./cr3bpPanel.js')).setCr3bpEnabled(want);
      return true;
    case DRAWN: {
      ringState()[o.id] = want;
      const rings = await import('./overlayRings.js');
      rings.syncRings();
      return true;
    }
    default:
      break;
  }
  const body = selected();
  if (isOn(id) === want) return true;
  if (o.id === 'orbit_geometry') {
    (await import('./orbitGeometryOverlay.js')).setOrbitGeometry(want, body);
  } else if (!press(o.writes) && o.id === 'habitable_zone') {
    body.showHabitableZone = want;
  }
  return true;
}

// --- Views over the rows -----------------------------------------------------

/** The view last chosen, kept to tell "Custom" from the view that was set. */
const chosen = () => (state.overlayView ||= { name: 'quiet' });

/**
 * Whether the rows hold a view's values. A row that cannot be changed now
 * (a body overlay with no body chosen) is not held against the view.
 */
function holds(name) {
  return VIEW_KEYS.every(k => {
    if (!availability(k).ok) return true;
    const want = VIEWS[name][k];
    return k === 'names' ? SETTINGS.body_labels === want : isOn(k) === want;
  });
}

/**
 * The view the rows hold: the one chosen if they still match it, else the first
 * view they match, else `custom`.
 * @returns {string} A name from VIEW_IDS, or 'custom'
 */
export function currentView() {
  const { name } = chosen();
  if (VIEWS[name] && holds(name)) return name;
  return VIEW_IDS.find(holds) || 'custom';
}

/**
 * Choose a view: write its listed rows, and only those.
 * @param {string} name - A name from VIEW_IDS
 * @returns {Promise<string>} The view now held
 */
export async function chooseView(name) {
  if (!VIEWS[name]) return currentView();
  chosen().name = name;
  const set = VIEWS[name];
  const settings = {};
  const rest = [];
  for (const k of VIEW_KEYS) {
    const o = BY_ID.get(k);
    if (o.kind === SETTING) settings[o.writes] = set[k];
    else rest.push(k);
  }
  commitSettings('apply-panel', settings);
  for (const k of rest) await setOverlay(k, set[k]);
  return currentView();
}
