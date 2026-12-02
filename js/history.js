// =============================================================================
// Undo and Redo, applied; and their words
// -----------------------------------------------------------------------------
// js/controls.js records each entry at start-up, where the action happens; this
// chunk is fetched with the first Undo, Redo, named restore's notice or opened
// seed line, and applies an entry and says what it did. Its words are
// js/i18n/en.history.js and es.history.js; the rail's own names are in the
// start-up catalogs.
// =============================================================================

import {
  bh_list,
  planets,
  stars,
  gas_giants,
  asteroids,
  comets,
  neutron_stars,
  white_dwarfs,
  galaxies,
  clearObjectEnergyHistory,
  bumpWorldGeneration,
  resetConservationBaseline,
} from './physics.js';
import { state, command, optionalCommand } from './appState.js';
import { toast } from './notify.js';
import { EV_SELECTION_CLEARED } from './names.js';
import { showObjectInspector } from './inspectorGate.js';
import { registerMessages, t } from './i18n/index.js';
import { EN_HISTORY } from './i18n/en.history.js';
import { ES_HISTORY } from './i18n/es.history.js';

// Quietly: nothing on screen is waiting for these to be redrawn.
registerMessages('en', EN_HISTORY, true);
registerMessages('es', ES_HISTORY, true);

/**
 * Scenarios whose bodies are the same whatever the seed (their few draws choose
 * nothing a body holds), so the seed line says there is no random choice to
 * make. e2e/worldHistory.spec.js builds every scenario on two seeds and holds
 * this list to what it finds.
 */
export const FIXED = new Set([
  'retrograde-mars',
  'trappist-1-system',
  'three-body-sensitivity-lab',
  'galilean-resonance',
  'broken-laplace-resonance',
  'pluto-and-neptune',
  'jupiter-trojans',
  'binary-pair',
  'interstellar-visitor',
  'transit-lab',
  'exoplanet-characterization-lab',
  'blended-binary',
  'gravity-assist-lab',
  'gravity-assist-heliocentric',
  'lagrange-point-lab',
  'orbital-transfer-lab',
  'binary-planet-lab',
  'circumbinary-planet-lab',
  'habitable-zone-lab',
  'keplers-2nd-law',
]);

const clone = o => JSON.parse(JSON.stringify(o));
/** A body's whole state, copied so later motion does not change it. */
const stateOf = obj =>
  clone(
    obj.persistent === true
      ? { ...obj.get_state(), persistent: true }
      : obj.get_state()
  );
/** The plain values a body holds (what an edit can change), position too. */
const fieldsOf = obj => {
  const out = {};
  for (const [k, v] of Object.entries(obj))
    if (v === null || /^[nsb]/.test(typeof v)) out[k] = v;
  out.pos = { ...obj.pos };
  out.vel = { ...obj.vel };
  return out;
};
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
// The sandbox's stack (js/controls.js); null on a page without one.
const stack = optionalCommand('historyStack', () => null);
const LISTS = () => [
  bh_list,
  planets,
  stars,
  gas_giants,
  asteroids,
  comets,
  neutron_stars,
  white_dwarfs,
  galaxies,
];
const bodyById = (id, dead = false) => {
  for (const list of LISTS())
    for (const b of list)
      if (b.id === id && (dead || b.alive !== false)) return b;
  return null;
};

const removeBody = obj => {
  const list = obj && LISTS().find(l => l.includes(obj));
  if (!list) return;
  list.splice(list.indexOf(obj), 1);
  obj.alive = false;
  clearObjectEnergyHistory(obj.id);
  if (state.selectedObject?.object === obj)
    window.dispatchEvent(new CustomEvent(EV_SELECTION_CLEARED));
};
const addBody = s => {
  // A deleted body the physics has not swept yet is still in its list.
  removeBody(bodyById(s.id, true));
  return command('addBodyFromState')(clone(s));
};

/**
 * Apply an entry one way. Each kind is its own inverse given the direction.
 * @returns {boolean} False when its body has gone (merged or destroyed)
 */
function apply(e, undo, ctx) {
  if (e.k === 'world') {
    const now = ctx.captureWorld();
    ctx.keepingStack(() => command('applyShareState')(clone(e.state)));
    e.state = now;
    return true;
  }
  if (e.k === 'edit') {
    const obj = bodyById(e.id);
    if (!obj) return false;
    const to = clone(undo ? e.before : e.after);
    for (const [k, v] of Object.entries(to))
      if (k === 'pos' || k === 'vel') Object.assign(obj[k], v);
      else obj[k] = v;
    if (to.mass !== undefined) clearObjectEnergyHistory(obj.id);
    // The inspector's slider and readouts were built from the old values.
    const picked = state.selectedObject;
    if (picked?.object === obj)
      Promise.resolve()
        .then(() => showObjectInspector(picked.object, picked.type))
        .catch(() => {});
    return true;
  }
  if (e.k === 'kind') {
    const [outS, inS] = undo ? [e.after, e.before] : [e.before, e.after];
    const obj = bodyById(outS.id);
    if (!obj) return false;
    removeBody(obj);
    addBody(inS);
  } else if ((e.k === 'place') === undo) {
    // A body out: undoing a placement, redoing a deletion.
    const obj = bodyById(e.id ?? e.s.id);
    if (!obj) return false;
    e.s = stateOf(obj);
    removeBody(obj);
  } else addBody(e.s);
  bumpWorldGeneration();
  return true;
}

const describe = e =>
  e.k === 'world'
    ? t(`history.world.${e.kind}`)
    : t(`history.${e.k}`, { name: e.name || t('history.body') });

/**
 * Undo (or redo) the latest entry that still applies, and say what it was.
 *
 * @param {boolean} undo - Undo; false redoes
 * @param {Object} ctx - The stacks and their helpers, from js/controls.js
 * @returns {boolean} True if something was undone or redone
 */
export function step(undo, ctx) {
  const [from, to] = undo
    ? [ctx.undoStack, ctx.redoStack]
    : [ctx.redoStack, ctx.undoStack];
  while (from.length) {
    const e = from.pop();
    if (!apply(e, undo, ctx)) continue;
    to.push(e);
    // A hand edit of a body (or its undo) is not drift: count from here.
    if (e.k === 'edit' || e.k === 'kind' || e.k === 'delete')
      resetConservationBaseline();
    ctx.refresh();
    toast(t(undo ? 'history.undone' : 'history.redone', { what: describe(e) }));
    return true;
  }
  ctx.refresh();
  toast(t(undo ? 'toast.undo.nothing' : 'history.redo.nothing'));
  return false;
}

/**
 * Write the seed line: the seed with Copy, or that this scenario's bodies have
 * no random choice to make.
 *
 * @param {string} seed - The seed as text
 * @param {number} draws - Random draws the build made
 * @param {string} key - The scenario on screen
 */
export function paintSeed(seed, draws, key) {
  const text = document.getElementById('scenarioSeedText');
  const copy = document.getElementById('scenarioSeedCopy');
  if (!text || !copy) return;
  const random = draws > 0 && !FIXED.has(key);
  text.textContent = random ? t('seed.line', { seed }) : t('seed.none');
  copy.textContent = t('seed.copy');
  copy.setAttribute('aria-label', t('seed.copyLabel'));
  copy.hidden = !random;
  copy.dataset.seed = seed;
}

/** Remember a body before it is deleted. @param {Object} obj - The body */
export function recordDelete(obj) {
  stack()?.push({ k: 'delete', s: stateOf(obj), name: obj.name });
}

/**
 * Edit a body through fn, remembering what changed. Repeated edits of one body
 * (a slider drag) merge until endEdit(); fn returns the body afterwards, which
 * is another object when the edit changed its kind.
 *
 * @param {Object} obj - The body
 * @param {Function} fn - Makes the edit; returns the resulting body
 */
export function editBody(obj, fn) {
  const ctx = stack();
  if (!ctx) return void fn();
  const before = fieldsOf(obj);
  const whole = stateOf(obj);
  const after = fn() ?? obj;
  const { undoStack } = ctx;
  const top = undoStack[undoStack.length - 1];
  const open = top?.open && top.id === obj.id ? top : null;
  if (after !== obj) {
    // A change of kind: the old body as it was before the edit, and the new.
    if (open) undoStack.pop();
    ctx.push({
      k: 'kind',
      before: open?.whole ?? whole,
      after: stateOf(after),
      name: obj.name,
    });
    return;
  }
  const now = fieldsOf(obj);
  const changed = Object.keys(now).filter(k => !same(now[k], before[k]));
  if (!changed.length) return;
  const e = open ?? {
    k: 'edit',
    id: obj.id,
    name: obj.name,
    before: {},
    after: {},
    open: true,
    whole,
  };
  for (const k of changed) {
    if (!(k in e.before)) e.before[k] = before[k];
    e.after[k] = now[k];
  }
  if (!open) ctx.push(e);
}

/** Close an edit, so the next one is its own Undo step. */
export function endEdit() {
  const top = stack()?.undoStack.at(-1);
  if (top) top.open = false;
}
