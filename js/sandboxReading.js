// =============================================================================
// Keeping a reading from the sandbox
// -----------------------------------------------------------------------------
// The ruler, the protractor, the stopwatch and the inspector's numbers each
// print a value on the screen. Keep reading writes that same printed value into
// the evidence notebook, once, with where it came from: what was measured (the
// bodies a ruler end sits on), the simulated time from the one clock, the
// scenario, the seed, the frame and the unit mode.
//
// Three rules:
//
//   The kept text is the printed text. The spec of a reading is the string the
//   screen showed, split into number and unit by the one number reader the
//   answer fields use (js/answerParse.js), so the screen, the entry and the
//   CSV cannot print a different number of figures.
//
//   A tool reading states its handle resolution at the current zoom, because a
//   ruler end can be placed to about a pixel and a pixel is a different length
//   at every zoom: the printed digits are the tool's arithmetic, not its reach.
//
//   Nothing is taken on a timer. This module runs when a button is pressed.
//
// It owns no physics, and it is fetched by the first press, not at start-up.
// =============================================================================

import { formatNumber } from './format.js';
import {
  SOURCE,
  buildEntry,
  provenanceOf,
  quantity,
  say,
} from './notebook/entry.js';
import { captureToNotebook, ensureNotebook } from './notebookBridge.js';
import { parseNumber } from './answerParse.js';
import {
  getLocale,
  registerMessages,
  t,
  t as translate,
} from './i18n/index.js';
import { getUnitMode, formatTime, timeUnitSeconds } from './units.js';
import { getWorldSeed, formatSeed } from './rng.js';
import { toast } from './notify.js';
import { SIM_UNITS_PER_AU } from './constants.js';
import {
  planets,
  gas_giants,
  asteroids,
  comets,
  stars,
  neutron_stars,
  white_dwarfs,
  bh_list,
  galaxies,
  world_to_screen,
  screen_to_world,
} from './physics.js';
import { command } from './appState.js';
import { EN_READING } from './i18n/en.reading.js';
import { ES_READING } from './i18n/es.reading.js';

// The tools' own functions, from the rail (js/captureMeasure.js registers them):
// this file is fetched by a press, and a file of the start-up code that it
// imports would be split off from the rest of it in the build, so it asks.
const tool = () => command('sandboxTools')();

registerMessages('en', EN_READING, true);
registerMessages('es', ES_READING, true);

/** How near, in canvas pixels, a handle counts as sitting on a body. */
const ON_BODY_PX = 14;

/**
 * A printed value as number and unit: the text exactly as printed, its value,
 * and what follows it. A parenthesis (a mark of "approximate", a state) is
 * not part of the unit.
 * @param {string} printed - e.g. "1.520 AU", "2.130 × 10⁸ km", "6,59 d"
 * @param {string} [locale] - The decimal convention of the text
 * @returns {?{text: string, value: number, unit: string}} Null if no number leads it
 */
export function parsePrinted(printed, locale) {
  locale ||= getLocale();
  const raw = String(printed ?? '')
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;|&#160;/g, ' ')
    .replace(/[\u00a0\u202f]/g, ' ')
    .replace(/&times;/g, '×')
    .trim();
  const r = parseNumber(raw, locale === 'es' ? 'es' : 'en');
  if (!r.ok) return null;
  const rest = r.rest.split('(')[0].trim();
  const text = raw.slice(0, raw.length - r.rest.length).trim();
  return { text, value: r.value, unit: rest };
}

/** Every live body: the things a handle can sit on. */
const everyBody = () =>
  [
    planets,
    gas_giants,
    asteroids,
    comets,
    stars,
    neutron_stars,
    white_dwarfs,
    bh_list,
    galaxies,
  ].flatMap(list => list.filter(b => b && b.alive !== false && b.pos));

/**
 * The body a handle sits on: the nearest within a grab radius on screen.
 * @param {{x: number, y: number}} world - The handle, world units
 * @returns {?object} The body, or null for a point in space
 */
export function bodyUnder(world) {
  const s = world_to_screen(world);
  let best = null;
  let bestD = ON_BODY_PX;
  for (const b of everyBody()) {
    const p = world_to_screen(b.pos);
    const d = Math.hypot(p.x - s.x, p.y - s.y);
    if (d <= bestD) {
      bestD = d;
      best = b;
    }
  }
  return best;
}

const nameOf = b => (b ? b.name || t('keep.unnamed') : t('keep.space'));

/**
 * The world length of one canvas pixel at the current zoom: the finest step a
 * handle can be placed by.
 * @returns {number} Simulation length units
 */
export function pixelUnits() {
  const a = screen_to_world({ x: 0, y: 0 });
  const b = screen_to_world({ x: 1, y: 0 });
  const c = screen_to_world({ x: 0, y: 1 });
  return Math.max(
    Math.hypot(b.x - a.x, b.y - a.y),
    Math.hypot(c.x - a.x, c.y - a.y)
  );
}

/**
 * A ruler's handle resolution at this zoom, printed in AU to two figures.
 * @returns {{units: number, printed: string}} The resolution
 */
export function rulerResolution() {
  const units = pixelUnits();
  return {
    units,
    printed: `${formatNumber(units / SIM_UNITS_PER_AU, { sig: 2 })} AU`,
  };
}

/**
 * A protractor's resolution: one pixel across the shorter arm, in degrees.
 * @returns {{degrees: number, printed: string}} The resolution
 */
export function protractorResolution() {
  const { vertex, arm1, arm2 } = tool().sandboxToolState().protractor;
  const arm = Math.min(
    Math.hypot(arm1.x - vertex.x, arm1.y - vertex.y),
    Math.hypot(arm2.x - vertex.x, arm2.y - vertex.y)
  );
  const degrees = arm > 0 ? ((pixelUnits() / arm) * 180) / Math.PI : 180;
  return { degrees, printed: `${formatNumber(degrees, { sig: 2 })}°` };
}

/**
 * What the ruler reads, as a spec for keepReading: its two printed lengths
 * and the two bodies its ends sit on.
 * @returns {object} The spec
 */
export function rulerSpec() {
  const { a, b } = tool().sandboxToolState().ruler;
  const length = Math.hypot(b.x - a.x, b.y - a.y);
  const [au, km] = tool().rulerReading(length).split('·');
  const from = nameOf(bodyUnder(a));
  const to = nameOf(bodyUnder(b));
  return {
    tool: 'ruler',
    label: t('keep.ruler.label', { a: from, b: to }),
    what: t('keep.ruler.what', { a: from, b: to }),
    printed: [
      { name: 'AU', printed: au },
      { name: 'km', printed: km },
    ],
    resolution: rulerResolution().printed,
  };
}

/**
 * What the protractor reads: the printed angle, the body under each handle.
 * @returns {object} The spec
 */
export function protractorSpec() {
  const { vertex, arm1, arm2 } = tool().sandboxToolState().protractor;
  const v = nameOf(bodyUnder(vertex));
  const p = nameOf(bodyUnder(arm1));
  const q = nameOf(bodyUnder(arm2));
  const deg = tool().protractorReading();
  return {
    tool: 'protractor',
    label: t('keep.protractor.label'),
    what: t('keep.protractor.what', { v, a: p, b: q }),
    // The canvas writes this angle with a point in every language.
    printed: [{ printed: tool().protractorText(deg), locale: 'en' }],
    resolution: protractorResolution().printed,
  };
}

/**
 * What the stopwatch reads: the elapsed time as the readout prints it.
 * @returns {object} The spec
 */
export function stopwatchSpec() {
  const watch = tool().sandboxToolState().stopwatch.watch;
  const elapsed = watch.elapsed();
  const target = tool().stopwatchTarget();
  return {
    tool: 'stopwatch',
    label: target
      ? t('keep.stopwatch.on', { body: nameOf(target) })
      : t('keep.stopwatch.label'),
    what: target
      ? t('keep.stopwatch.latched', { body: nameOf(target) })
      : t('keep.stopwatch.manual'),
    printed: [{ printed: elapsed === null ? '' : formatTime(elapsed) }],
    resolution: `${formatTime(tool().stopwatchStep())}`,
    rows: tool().stopwatchRows().length,
  };
}

/**
 * An inspector row or any readout as a spec: the label and the text the
 * screen shows now.
 * @param {string} label - The row's label
 * @param {string} printed - The row's value as displayed
 * @param {string} [what] - What it is a reading of (the selected body)
 * @returns {object} The spec
 */
export function rowSpec(label, printed, what = '') {
  return { tool: 'readout', label, what, printed: [{ printed }] };
}

/**
 * Have the evidence notebook loaded, so the first press is kept and said at
 * once rather than after the notebook has been fetched.
 * @returns {Promise<object>} The notebook's panel and capture modules
 */
export const warmNotebook = () => ensureNotebook();

/**
 * Keep one reading: one ledger entry of the existing kind. Refuses, in words,
 * a spec whose text is not a number.
 *
 * @param {object} spec - tool, label, what, printed ([{name?, printed}]),
 *   resolution?, uncertainty?
 * @returns {Promise<boolean>} Whether an entry was kept
 */
export async function keepReading(spec) {
  const readings = [];
  for (const r of spec.printed) {
    const p = parsePrinted(r.printed, r.locale);
    if (!p) {
      toast(t('keep.notNumber', { what: spec.label }));
      return false;
    }
    readings.push({ ...p, name: r.name });
  }
  // A point of a plot carries the time it was sampled at, on the one clock,
  // not the time of the press.
  const at = Number.isFinite(spec.at)
    ? (() => {
        const seconds = spec.at * timeUnitSeconds();
        return {
          simTimeUnits: spec.at,
          simTimeSeconds: seconds,
          simTimeDays: seconds / 86400,
        };
      })()
    : null;
  // Read here, in the press's own task, with the provenance captureToNotebook reads.
  const unitMode = getUnitMode();
  const seed = formatSeed(getWorldSeed());
  const kept = await captureToNotebook(
    (_notebook, provenance) =>
      fromSandboxReading({
        label: spec.label,
        readings,
        what: spec.what,
        resolution: spec.resolution,
        uncertainty: spec.uncertainty ?? null,
        tool: spec.tool,
        unitMode,
        seed,
        provenance: at === null ? provenance : { ...provenance, ...at },
      }),
    { quiet: true }
  );
  if (kept) {
    const first = readings[0];
    toast(
      t('keep.kept', {
        what: spec.label,
        value: `${first.text}${first.unit ? ` ${first.unit}` : ''}`,
      })
    );
  }
  return kept;
}

/**
 * The translator, remembering which message made each piece of text so the
 * entry can be said again in another language (js/notebook/entry.js say()).
 * @param {string} id - Message id
 * @param {object} [vars] - Its variables
 * @returns {string} The text
 */
const said = (id, vars) => say(translate(id, vars), id, vars);

/**
 * A reading kept in the free sandbox as the existing kind of notebook entry:
 * what a tool or a readout said, as it said it. Each printed number is one
 * quantity whose value is that number and no more; the printed text, what was
 * measured and how finely the tool could be placed are in the note. The
 * simulated time, scenario, seed and the unit mode ride in the provenance, read
 * in the press's own task. Lives here, not in js/notebook/capture.js (at its
 * line ceiling), and is built only by a press.
 *
 * @param {object} spec - label (what was kept), readings ([{text, value, unit, name?}]),
 *   what (what was measured: the bodies a ruler end sits on), resolution (the
 *   handle resolution, printed, for a tool), uncertainty (an interval's printed
 *   standard error), tool, unitMode, seed, provenance
 * @returns {object} A notebook entry
 */
export function fromSandboxReading({
  label,
  readings,
  what = '',
  resolution = '',
  uncertainty = null,
  tool = 'readout',
  unitMode = null,
  seed = null,
  provenance = {},
}) {
  const note = text =>
    [
      said('nb.reading.note', { text }),
      what && said('nb.sandboxReading.what', { what }),
      resolution && said('nb.sandboxReading.resolution', { resolution }),
    ]
      .filter(Boolean)
      .join(' ');
  return buildEntry({
    source: SOURCE.SANDBOX_READING,
    title: label,
    quantities: readings.map((r, i) =>
      quantity({
        label: readings.length > 1 && r.name ? `${label}: ${r.name}` : label,
        value: r.value,
        unit: r.unit,
        uncertainty: i === 0 ? uncertainty : null,
        note: note(r.text),
      })
    ),
    provenance: provenanceOf({
      ...provenance,
      seed,
      units: unitMode ? { mode: unitMode } : null,
      flags: ['simulated', 'read-off', `tool:${tool}`],
    }),
  });
}
