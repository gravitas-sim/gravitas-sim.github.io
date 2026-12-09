// =============================================================================
// Two drawing styles for one world
// -----------------------------------------------------------------------------
// A schematic drawing for reading orbits and measuring, a richer one with
// surface detail and glow. Nothing here touches a body: the style decides only
// how much detail the drawers spend (drawingTier in js/bodyDrawSky.js asks for
// it); numbers, positions and events are the same either way.
//
// Who decides, in order:
//   1. a lesson step that sets `drawing_style` in its setup (a pin);
//   2. the person's own choice, kept on this device;
//   3. "auto", which is rich unless the device's quality tier is low.
// The quality tier is a ceiling: no style raises it.
//
// SETTINGS.drawing_style holds what is in force; the person's choice is kept
// apart (`personal`, and the storage key), so a lesson's pin can sit in
// SETTINGS and the next world build lifts it by putting the choice back
// (keptStyle, used wherever quality_tier is kept). Only chooseDrawingStyle,
// which only the control calls, writes the key. A saved world holds none
// (withoutStyle); a load ignores one.
// =============================================================================

import { SETTINGS } from './appState.js';
import { t, registerMessages, registerMessagesLater } from './i18n/index.js';
import { EN_DRAWING } from './i18n/en.drawing.js';
import { KEY_DRAWING_STYLE } from './names.js';
import { currentTier } from './quality.js';

// The Settings row's words and the canvas summary's line, kept out of the
// start-up catalogs (which are at their line ceilings) and registered here.
registerMessages('en', EN_DRAWING);
registerMessagesLater('es', () =>
  import('./i18n/es.drawing.js').then(m => m.ES_DRAWING)
);

/** The three styles a person or a lesson can name. */
export const DRAWING_STYLES = Object.freeze(['auto', 'schematic', 'rich']);

const known = v => DRAWING_STYLES.includes(v);

const readStored = () => {
  try {
    const v = localStorage.getItem(KEY_DRAWING_STYLE);
    return known(v) ? v : 'auto';
  } catch {
    return 'auto';
  }
};

/** The person's own choice: read once, changed only by the control. */
let personal = readStored();
SETTINGS.drawing_style = personal;

/** @returns {string} The person's own choice, whatever a lesson has pinned */
export const personalStyle = () => personal;

/**
 * What a world build keeps of the style, laid over the defaults beside
 * quality_tier: the person's choice, not a lesson's pin in SETTINGS.
 * @returns {{drawing_style: string}} The key and its value
 */
export const keptStyle = () => ({ drawing_style: personal });

/** Settings for a saved world: a copy without the drawing style. */
export const withoutStyle = settings => {
  const out = { ...settings };
  delete out.drawing_style;
  return out;
};

/** @returns {boolean} Whether a lesson has fixed a style other than the person's */
export const isPinned = () =>
  known(SETTINGS.drawing_style) && SETTINGS.drawing_style !== personal;

/**
 * The style in force and why, for a tier.
 *
 * @param {string} tier - The quality tier (currentTier())
 * @param {string} style - A name from DRAWING_STYLES (an unknown one is auto)
 * @param {boolean} pinned - Whether `style` came from a lesson
 * @returns {{style: 'schematic'|'rich', tier: 'low'|'full', why: string}}
 *   `tier` is what the drawers take; `why` is one of pin, choice, auto, device
 */
export function resolveDrawing(tier, style, pinned = false) {
  const named = known(style) ? style : 'auto';
  // The device's ceiling comes first.
  if (tier === 'low') return { style: 'schematic', tier: 'low', why: 'device' };
  if (named === 'schematic')
    return { style: 'schematic', tier: 'low', why: pinned ? 'pin' : 'choice' };
  if (named === 'rich')
    return { style: 'rich', tier: 'full', why: pinned ? 'pin' : 'choice' };
  return { style: 'rich', tier: 'full', why: 'auto' };
}

/** @returns {{style: string, tier: string, why: string}} What is in force now */
export const drawingNow = () =>
  resolveDrawing(currentTier(), SETTINGS.drawing_style, isPinned());

/** @returns {string} "Drawing: schematic" or "Drawing: rich", for the canvas summary */
export const drawingNote = () => t(`canvas.drawing.${drawingNow().style}`);

/**
 * The person chooses a style with the control (the rail's list or the Settings
 * row). The choice is kept on this device; a lesson's pin stays in force until
 * the lesson ends, and the choice is what comes back.
 * @param {string} style - One of DRAWING_STYLES
 * @returns {boolean} Whether the choice is in force now (false under a pin)
 */
export function chooseDrawingStyle(style) {
  if (!known(style)) return false;
  const pinned = isPinned();
  personal = style;
  try {
    localStorage.setItem(KEY_DRAWING_STYLE, style);
  } catch {
    /* storage blocked: the choice lasts until the page closes */
  }
  if (!pinned) SETTINGS.drawing_style = style;
  return !pinned;
}

/**
 * Settings Apply: the staged settings were copied from the person's choice, so
 * a different value in them is a choice. It is kept, and the staged copy then
 * carries what is in force: applying never lifts or writes a pin.
 * @param {object} next - The staged settings, changed in place
 * @returns {object} The same object
 */
export function takeStyleFrom(next) {
  if (next.drawing_style !== personal) chooseDrawingStyle(next.drawing_style);
  next.drawing_style = SETTINGS.drawing_style;
  return next;
}
