// =============================================================================
// What passes between the sandbox and a lesson, written down
// -----------------------------------------------------------------------------
// A lesson borrows the canvas and gives it back; from a lesson the reader can
// also branch to a copy of the scene and return to the lesson. Every one of
// those four moments (open, close, explore, back) either carries a piece of
// state or does not, and the rows below say which. The same table is printed in
// SANDBOX_INSTRUMENTS.md and tests/lessonBranch.test.js holds the two to each
// other, so the document cannot drift from the code.
//
// Pure: no imports of the engine, so a unit test can compare two worlds field
// by field in plain Node (compareWorlds) and the withheld rule can be listed
// over every lesson (withheldSteps).
// =============================================================================

import { holdsAnswer } from './held.js';

/** What a cell can say. */
export const CELL = Object.freeze({
  YES: 'yes',
  NO: 'no',
  RELEASED: 'released',
  RESET: 'reset',
  NEVER: 'never',
});

/**
 * The contract: for each piece of state, whether it is captured when a lesson
 * opens, restored when it closes, carried into the exploration copy, and
 * restored when the reader goes back to the lesson. `why` is the reason for
 * every `no`.
 */
export const CONTRACT = Object.freeze([
  row(
    'bodies',
    'yes',
    'yes',
    'yes',
    'yes',
    'Positions, velocities, masses, names, colours and ids, in the full-state payload.'
  ),
  row(
    'settings',
    'yes',
    'yes',
    'released',
    'yes',
    'The settings a reader can touch. The copy lets go of what the lesson set for itself (placement, the explanation labels); going back puts the lesson’s settings as they were.'
  ),
  row('clock', 'yes', 'yes', 'yes', 'yes', 'The simulation clock.'),
  row('camera', 'yes', 'yes', 'yes', 'yes', 'Zoom and pan.'),
  row(
    'selection',
    'yes',
    'yes',
    'yes',
    'yes',
    'By body id, and only if that body is still in the restored world.'
  ),
  row('pause', 'yes', 'yes', 'yes', 'yes', 'Paused or running.'),
  row(
    'frame',
    'yes',
    'yes',
    'yes',
    'yes',
    'The reference frame and the viewing angles, in the payload extras.'
  ),
  row(
    'surface',
    'yes',
    'yes',
    'yes',
    'yes',
    'A planet’s surface class: drawn, but not in the share-link body codec, so it is carried beside the payload.'
  ),
  row(
    'trails',
    'no',
    'no',
    'no',
    'no',
    'Trails are a drawing of recent motion, not state: a restored body starts with none, as after any rebuild.'
  ),
  row(
    'timeline',
    'no',
    'reset',
    'reset',
    'reset',
    'Recorded frames hold the bodies of the world they were taken in, so a scrub through them would put that world back. A lesson stage, a step setup and every restore start the recording anew.'
  ),
  row(
    'undo',
    'no',
    'no',
    'no',
    'no',
    'The undo stack belongs to the world it was recorded in; a rebuild that is not recorded starts it again.'
  ),
  row(
    'tools',
    'no',
    'no',
    'no',
    'no',
    'Tool handles and open panels belong to the screen that opened them; the lesson closes what it opened.'
  ),
  row(
    'watch',
    'no',
    'no',
    'no',
    'no',
    'An armed event watch goes with the lesson that armed it; going back arms the step’s own again.'
  ),
  row(
    'progress',
    'never',
    'never',
    'never',
    'never',
    'Answers and steps are the lesson’s own record. Nothing done in the copy writes them; going back opens the lesson at the step it was left on.'
  ),
]);

function row(id, open, close, explore, back, why) {
  return Object.freeze({ id, open, close, explore, back, why });
}

/** The words the contract table uses for a cell, as printed in the document. */
export const cellWords = cell =>
  ({
    yes: 'yes',
    no: 'no',
    released: 'yes, locks released',
    reset: 'started anew',
    never: 'never written',
  })[cell] ?? cell;

/**
 * Whether the exploration copy is withheld at a step: the answer to the
 * step's question is still held back, and a free scene (which can be run,
 * measured and changed) would show it. The rule is the lesson's own held
 * answer (js/lesson/held.js), not a second one.
 * @param {Array} steps - The lesson's steps
 * @param {object} step - The step on screen
 * @param {{has: (sid: string) => boolean}} visited - Sids reached so far
 * @returns {boolean}
 */
export const branchWithheld = (steps, step, visited) =>
  holdsAnswer(steps, step, visited);

/**
 * The steps of a lesson on which the copy is withheld for a reader who has
 * walked the steps in order (so every step before the one on screen is visited
 * and the ones after are not).
 * @param {Array<{sid: string}>} steps - The lesson's steps
 * @param {(step: object, index: number) => boolean} [hasScene] - Which steps show a scene
 * @returns {Array<string>} Step ids
 */
export function withheldSteps(steps, hasScene = () => true) {
  const out = [];
  steps.forEach((step, i) => {
    if (!hasScene(step, i)) return;
    const seen = new Set(steps.slice(0, i + 1).map(s => s.sid));
    if (branchWithheld(steps, step, seen)) out.push(step.sid);
  });
  return out;
}

/**
 * The line shown when a lesson opens over a world, as a message key.
 * @param {?{b?: Array}} payload - The capture taken on the way in (null if it failed)
 * @returns {'inv.world.kept'|'inv.world.empty'|'inv.world.failed'} The message
 */
export function worldNoticeKey(payload) {
  if (!payload) return 'inv.world.failed';
  return Array.isArray(payload.b) && payload.b.length
    ? 'inv.world.kept'
    : 'inv.world.empty';
}

// --- Comparing two worlds ------------------------------------------------------

/** What a comparison leaves out, and why (printed with the result). */
export const NOT_COMPARED = Object.freeze({
  trails: 'a drawing of recent motion, empty after any rebuild',
  timeline: 'recorded frames of the world that was left; started anew',
});

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/**
 * Compare two full-state captures field by field.
 * @param {object} a - The capture before
 * @param {object} b - The capture after
 * @param {{ignore?: string[]}} [opts] - Top-level keys to leave out
 * @returns {Array<string>} One line per difference; empty when they are equal
 */
export function compareWorlds(a, b, { ignore = [] } = {}) {
  const diffs = [];
  const skip = new Set(ignore);
  const walk = (x, y, path) => {
    if (same(x, y)) return;
    const objects =
      x && y && typeof x === 'object' && typeof y === 'object' && !!x === !!y;
    if (!objects) {
      diffs.push(`${path}: ${JSON.stringify(x)} != ${JSON.stringify(y)}`);
      return;
    }
    const keys = new Set([...Object.keys(x), ...Object.keys(y)]);
    for (const k of keys) walk(x[k], y[k], `${path}.${k}`);
  };
  const keys = new Set([...Object.keys(a || {}), ...Object.keys(b || {})]);
  for (const k of keys) if (!skip.has(k)) walk(a?.[k], b?.[k], k);
  return diffs;
}
