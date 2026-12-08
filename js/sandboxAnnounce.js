// =============================================================================
// What the sandbox says when the world changes by itself
// -----------------------------------------------------------------------------
// Run, pause and a selection are said by js/canvasSummary.js, which writes the
// canvas's description. This is the rest of the list a reader who is not
// watching needs: a single step ("stepped to <time>") and an event (a
// merger; a periapsis or any other event a watch was armed for). Each goes
// through announce(), once, after the change has settled, and is said again
// only by another change: nothing here runs on a timer of its own, and a burst
// is one sentence (forty presses of the step key are one "stepped to", a
// cluster's dozen mergers in a second are one "12 mergers").
//
// Fetched when the first thing happens (js/controls.js, js/ui.js,
// js/pauseAtEventPanel.js), not at start-up.
// =============================================================================

import { announce } from './notify.js';
import { bodyWords } from './bodiesWords.js';
import { formatTime } from './units.js';
import { getSimClock } from './timeline.js';
import { bodySources, bodyName, kindWord } from './bodyNames.js';
import { inLesson } from './sandboxActions.js';

/** A burst of presses, or of mergers, is said when it has been quiet this long. */
export const SETTLE_MS = 400;
/** Mergers are gathered for this long: a cluster can merge many in a frame. */
export const MERGE_WINDOW_MS = 1200;

let stepTimer = 0;

/**
 * A step was taken: say the clock once the pressing stops.
 *
 * @returns {void}
 */
export function saidStep() {
  clearTimeout(stepTimer);
  stepTimer = setTimeout(async () => {
    const say = await bodyWords();
    announce(say('announce.step', { time: formatTime(getSimClock()) }));
  }, SETTLE_MS);
}

const kindOfClass = cls =>
  kindWord(cls === 'StarObject' ? 'Star' : String(cls ?? 'Planet'));

const findBody = id => {
  for (const [type, list] of bodySources()) {
    const body = list.find(b => b && b.id === id);
    if (body) return { body, type };
  }
  return null;
};

let merges = [];
let mergeTimer = 0;

/**
 * A merger happened (the detail of the engine's merge event). Gathered for a
 * moment, then said once: the pair and the product for one, a count for more.
 *
 * @param {object} detail - {types, resultId}
 * @returns {void}
 */
export function saidMerge(detail) {
  if (inLesson()) return;
  merges.push(detail || {});
  if (mergeTimer) return;
  mergeTimer = setTimeout(async () => {
    const gathered = merges;
    merges = [];
    mergeTimer = 0;
    const say = await bodyWords();
    if (gathered.length > 1) {
      announce(say('announce.merge.many', { n: gathered.length }));
      return;
    }
    const [d] = gathered;
    const found = findBody(d.resultId);
    const result = found
      ? bodyName(found.body, found.type) || kindWord(found.type)
      : kindOfClass(d.types?.result);
    announce(
      say('announce.merge', {
        a: kindOfClass(d.types?.primary),
        b: kindOfClass(d.types?.secondary),
        result,
      })
    );
  }, MERGE_WINDOW_MS);
}

/**
 * A watch armed in the Pause at event tool fired.
 *
 * @param {{kind: string, bodyId?: *}} event - The event that fired
 * @returns {Promise<void>}
 */
export async function saidEvent(event) {
  if (!event?.kind || inLesson()) return;
  const say = await bodyWords();
  const found = findBody(event.bodyId);
  const body = found
    ? bodyName(found.body, found.type) || kindWord(found.type)
    : '';
  announce(say(`announce.event.${event.kind}`, { body }));
}
