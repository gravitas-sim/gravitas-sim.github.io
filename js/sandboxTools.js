// =============================================================================
// Sandbox measurement tools
// -----------------------------------------------------------------------------
// A ruler, a protractor and a stopwatch that live over the live simulation, plus
// two pieces of instrumentation that are always on: a scale bar and an elapsed
// simulated-time readout.
//
// The lessons already had measuring instruments and the sandbox had none, which
// meant a student could measure a period inside a lesson panel and then be given
// a whole simulation with nothing to measure it with. The arithmetic those
// instruments are built out of - a round number for a scale bar, an angle
// between two rays, a stopwatch that latches - is in js/instruments.js and is
// shared with the lesson widgets rather than written twice.
//
// Two rules shape everything here:
//
//   Every handle is stored in world coordinates. A ruler pinned to two screen
//   positions would slide off the thing it was measuring the moment the view
//   was panned or zoomed, and would report a different length each time. Stored
//   in the world, it stays on what it was put on and its reading does not
//   change with the zoom - which is the only behavior that makes the number
//   trustworthy.
//
//   Everything draws onto the simulation canvas, in screen space, at the end of
//   the frame. That is what puts it into an exported screenshot: the export
//   composites the starfield and this canvas, so a screenshot documents its own
//   spatial and temporal scale without a second rendering path that could
//   disagree with the live one.
//
// This module owns no physics. It reads positions and the simulated clock and
// draws; nothing it does can change a trajectory.
// =============================================================================

import { AU_METERS } from './constants.js';
import {
  keepClear,
  labelFont,
  pixelScale,
  resetKeepClear,
} from './bodyLabels.js';
import { crowdNotes } from './bodyDrawSky.js';
import { SIM_UNITS_PER_AU, formatTime } from './units.js';
import {
  world_to_screen,
  screen_to_world,
  getSimulationTime,
  physicsSettings,
  bh_list,
  stars,
  neutron_stars,
  white_dwarfs,
  galaxies,
  planets,
  gas_giants,
  asteroids,
  comets,
} from './physics.js';
import {
  scaleBar,
  angleAtVertex,
  LatchStopwatch,
  INSTRUMENT_MONO,
} from './instruments.js';
import { formatNumber } from './format.js';
import { primaryCandidates, primaryOf } from './orbital.js';
import { t, registerMessages } from './i18n/index.js';

// The step statement's words load with the first stopwatch reading, not at
// start-up (js/i18n/en.stepStatement.js).
let stepWords = null;
const stepWordsReady = () => {
  stepWords ??= Promise.all([
    import('./i18n/en.stepStatement.js'),
    import('./i18n/es.stepStatement.js'),
  ]).then(([en, es]) => {
    registerMessages('en', en.EN_STEPSTATEMENT, true);
    registerMessages('es', es.ES_STEPSTATEMENT, true);
    stepWords = true;
  });
  return stepWords === true;
};
import { sceneWords } from './canvasSummary.js';

/** Meters in one simulation length unit. */
const METERS_PER_UNIT = AU_METERS / SIM_UNITS_PER_AU;

// The instruments are drawn in one accent family so they read as a set and as
// something laid over the scene rather than part of it. Deliberately not the
// vector overlay's colors, which mean physical quantities.
const TOOL_INK = 'rgba(226, 240, 255, 0.95)';
const TOOL_LINE = 'rgba(120, 210, 255, 0.95)';
const TOOL_LINE_SOFT = 'rgba(120, 210, 255, 0.45)';
const TOOL_SHADOW = 'rgba(4, 8, 16, 0.85)';
const HANDLE_RADIUS = 7;
const GRAB_RADIUS = 14;

const tools = {
  ruler: {
    active: false,
    /** Both ends, in world units. */
    a: { x: -120, y: 0 },
    b: { x: 120, y: 0 },
  },
  protractor: {
    active: false,
    vertex: { x: 0, y: 0 },
    arm1: { x: 140, y: 0 },
    arm2: { x: 0, y: 140 },
  },
  stopwatch: {
    active: false,
    watch: new LatchStopwatch(),
  },
  /** Which handle the pointer is currently holding, or null. */
  drag: null,
  /** The simulated time of the last integrated frame, for a reading's resolution. */
  lastDt: 0,
};

/** @returns {object} The live tool state. Exposed for tests, not for mutation. */
export const sandboxToolState = () => tools;

/**
 * Whether a tool is switched on.
 * @param {string} name - 'ruler' | 'protractor' | 'stopwatch'
 * @returns {boolean} True when it is on
 */
export const isToolActive = name => !!tools[name]?.active;

/**
 * Switch a tool on or off.
 *
 * A tool switched on is placed across the middle of the current view rather
 * than at fixed world coordinates, so it appears where the user is looking
 * whatever they have panned to and however far they have zoomed out.
 *
 * @param {string} name - Tool name
 * @param {HTMLCanvasElement} [canvas] - Used to place a newly shown tool
 * @param {boolean} [force] - Explicit state; toggles when omitted
 * @returns {boolean} The tool's new state
 */
export function toggleTool(name, canvas, force) {
  const tool = tools[name];
  if (!tool) return false;
  const next = force === undefined ? !tool.active : !!force;
  if (next && !tool.active && canvas) placeInView(name, canvas);
  tool.active = next;
  if (name === 'stopwatch' && !next) tools.stopwatch.watch.reset();
  return tool.active;
}

/** Lay a tool out across the visible part of the world. */
function placeInView(name, canvas) {
  const w = canvas?.width || 800;
  const h = canvas?.height || 600;
  const at = (fx, fy) => screen_to_world({ x: w * fx, y: h * fy });
  // Deliberately different thirds of the view: with both tools out and both
  // laid across the middle, the protractor's vertex landed on the ruler and the
  // first thing a user had to do was untangle them.
  if (name === 'ruler') {
    tools.ruler.a = at(0.24, 0.7);
    tools.ruler.b = at(0.58, 0.7);
  } else if (name === 'protractor') {
    tools.protractor.vertex = at(0.62, 0.4);
    tools.protractor.arm1 = at(0.82, 0.4);
    tools.protractor.arm2 = at(0.7, 0.18);
  }
}

// --- Pointer handling ---------------------------------------------------------

/** Every draggable handle currently on screen, nearest-first hit testing. */
function handles() {
  const out = [];
  if (tools.ruler.active) {
    out.push({ tool: 'ruler', key: 'a' }, { tool: 'ruler', key: 'b' });
  }
  if (tools.protractor.active) {
    out.push(
      { tool: 'protractor', key: 'vertex' },
      { tool: 'protractor', key: 'arm1' },
      { tool: 'protractor', key: 'arm2' }
    );
  }
  return out;
}

/**
 * Offer a pointer press to the tools.
 *
 * Called before the simulation's own hit testing, and returns true when a
 * handle took the press, so that grabbing the end of a ruler does not also
 * select the body underneath it or start dragging a new object into existence.
 *
 * @param {{x: number, y: number}} screenPt - Pointer position, canvas pixels
 * @returns {boolean} True when a tool captured the pointer
 */
export function toolsPointerDown(screenPt) {
  let best = null;
  let bestDist = GRAB_RADIUS;
  for (const h of handles()) {
    const world = tools[h.tool][h.key];
    const s = world_to_screen(world);
    const d = Math.hypot(s.x - screenPt.x, s.y - screenPt.y);
    if (d <= bestDist) {
      bestDist = d;
      best = h;
    }
  }
  if (!best) return false;
  tools.drag = best;
  return true;
}

/**
 * Move the held handle.
 * @param {{x: number, y: number}} screenPt - Pointer position, canvas pixels
 * @returns {boolean} True when a handle is being dragged
 */
export function toolsPointerMove(screenPt) {
  if (!tools.drag) return false;
  const { tool, key } = tools.drag;
  const world = screen_to_world(screenPt);
  if (!Number.isFinite(world.x) || !Number.isFinite(world.y)) return true;
  // The vertex carries its arms with it, so a protractor can be moved onto a
  // body without having to re-aim both rays afterwards.
  if (tool === 'protractor' && key === 'vertex') {
    const dx = world.x - tools.protractor.vertex.x;
    const dy = world.y - tools.protractor.vertex.y;
    for (const arm of ['arm1', 'arm2']) {
      tools.protractor[arm] = {
        x: tools.protractor[arm].x + dx,
        y: tools.protractor[arm].y + dy,
      };
    }
  }
  tools[tool][key] = world;
  return true;
}

/** Release the held handle. @returns {boolean} True if one was held */
export function toolsPointerUp() {
  const held = !!tools.drag;
  tools.drag = null;
  return held;
}

// --- The stopwatch ------------------------------------------------------------

/**
 * The bodies the stopwatch can be latched to, and the primary each one orbits.
 * @returns {Array} Massive bodies that could serve as a primary
 */
/**
 * The body a given orbiter is treated as going around: the shared rule
 * (js/orbital.js, primaryOf): a planet's moon about the planet inside its Hill
 * radius, otherwise the strongest pull.
 *
 * The same rule the inspector, the orbit overlay and the planner use, so a
 * student who latches the stopwatch to a planet times it about the body the
 * rest of the application also says it is orbiting.
 *
 * @param {object} body - The orbiter
 * @returns {?object} The primary, or null
 */
export function dominantPrimary(body) {
  if (!body) return null;
  return primaryOf(
    body,
    primaryCandidates(
      {
        bh_list,
        stars,
        neutron_stars,
        white_dwarfs,
        galaxies,
        gas_giants,
        planets,
      },
      body
    )
  );
}

/**
 * Find a live body by id across every list the stopwatch may latch to.
 * @param {?number} id - The body's id
 * @returns {?object} The body, or null
 */
export function bodyById(id) {
  if (id == null) return null;
  const lists = [
    planets,
    gas_giants,
    asteroids,
    comets,
    stars,
    neutron_stars,
    white_dwarfs,
  ];
  for (const list of lists) {
    for (const b of list) if (b.id === id && b.alive !== false) return b;
  }
  return null;
}

/**
 * Latch the stopwatch to a body's periapsis passages, or unlatch it.
 * @param {?object} body - The body, or null for manual timing
 */
export function latchStopwatchTo(body) {
  tools.stopwatch.latchTarget = body || null;
  tools.stopwatch.watch.latchTo(body ? body.id : null);
}

/** @returns {?object} The body the stopwatch is latched to */
export const stopwatchTarget = () =>
  tools.stopwatch.latchTarget && bodyById(tools.stopwatch.latchTarget.id)
    ? tools.stopwatch.latchTarget
    : null;

/**
 * The simulated time one frame advances the clock by: how finely a stopwatch
 * reading can be placed. Where the step is not capped it follows the frame
 * rate (the step statement beside the reading says so).
 * @returns {number} Simulation time units
 */
export const stopwatchStep = () => tools.lastDt;

/** @returns {LatchStopwatch} The stopwatch itself */
export const stopwatch = () => tools.stopwatch.watch;

/**
 * Advance the stopwatch by a step of simulated time, and feed the latch.
 *
 * Called once per integrated frame from the render loop, with the same dt the
 * physics was advanced by, so the stopwatch measures simulated time rather than
 * wall-clock time: pausing pauses it, and changing the simulation speed does
 * not change a measured period.
 *
 * @param {number} dtSim - Simulated time integrated this frame
 */
export function tickSandboxTools(dtSim) {
  tools.lastDt = dtSim;
  const watch = tools.stopwatch.watch;
  watch.tick(dtSim);
  const target = stopwatchTarget();
  if (!target) {
    if (watch.latchMode === 'periapsis') latchStopwatchTo(null);
    return;
  }
  const primary = dominantPrimary(target);
  if (!primary) return;
  watch.feedPosition(
    target.pos.x - primary.pos.x,
    target.pos.y - primary.pos.y
  );
}

// --- Drawing ------------------------------------------------------------------

/** Text with a dark halo, so a reading survives being drawn over a star. */
function halo(ctx, text, x, y) {
  ctx.save();
  ctx.strokeStyle = TOOL_SHADOW;
  ctx.lineWidth = 3.5;
  ctx.lineJoin = 'round';
  ctx.strokeText(text, x, y);
  ctx.restore();
  ctx.fillText(text, x, y);
}

/** A grab handle, filled when it is the one being held. */
function drawHandle(ctx, s, held) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(s.x, s.y, HANDLE_RADIUS, 0, Math.PI * 2);
  ctx.fillStyle = held ? TOOL_LINE : 'rgba(8, 14, 26, 0.75)';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = TOOL_LINE;
  ctx.stroke();
  ctx.restore();
}

/**
 * A distance in simulation units, written in both AU and km.
 *
 * Both, always, and in that order: AU is the unit the scene is laid out in and
 * km is the one a student has a feel for, and a ruler that showed only whichever
 * one happened to be convenient would be a ruler whose units changed while you
 * were using it.
 *
 * @param {number} units - Distance in simulation length units
 * @returns {string} e.g. "1.42 AU  ·  2.13e8 km"
 */
export function rulerReading(units) {
  const au = units / SIM_UNITS_PER_AU;
  const km = (units * METERS_PER_UNIT) / 1000;
  return `${formatNumber(au, { sig: 4 })} AU  ·  ${formatNumber(km, { sig: 4 })} km`;
}

/** The ruler: a line between two world-anchored handles, with tick marks. */
function drawRuler(ctx) {
  const a = world_to_screen(tools.ruler.a);
  const b = world_to_screen(tools.ruler.b);
  const dxw = tools.ruler.b.x - tools.ruler.a.x;
  const dyw = tools.ruler.b.y - tools.ruler.a.y;
  const lengthUnits = Math.hypot(dxw, dyw);
  const px = Math.hypot(b.x - a.x, b.y - a.y);

  ctx.save();
  ctx.lineCap = 'round';
  ctx.strokeStyle = TOOL_LINE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(a.x, a.y);
  ctx.lineTo(b.x, b.y);
  ctx.stroke();

  // Ticks along the ruler, one per tenth, drawn perpendicular to it. Skipped
  // when the two ends are close enough together on screen that they would be a
  // smear rather than a scale.
  if (px > 60) {
    const ux = (b.x - a.x) / px;
    const uy = (b.y - a.y) / px;
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = TOOL_LINE_SOFT;
    ctx.beginPath();
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      const cx = a.x + (b.x - a.x) * t;
      const cy = a.y + (b.y - a.y) * t;
      const len = i % 5 === 0 ? 9 : 5;
      ctx.moveTo(cx - uy * len, cy + ux * len);
      ctx.lineTo(cx + uy * len, cy - ux * len);
    }
    ctx.stroke();
  }

  drawHandle(ctx, a, tools.drag?.tool === 'ruler' && tools.drag.key === 'a');
  drawHandle(ctx, b, tools.drag?.tool === 'ruler' && tools.drag.key === 'b');

  ctx.font = labelFont(12, INSTRUMENT_MONO, '600');
  ctx.fillStyle = TOOL_INK;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'bottom';
  halo(ctx, rulerReading(lengthUnits), (a.x + b.x) / 2, (a.y + b.y) / 2 - 12);
  ctx.restore();
}

/**
 * The angle as the protractor writes it on the canvas: a point for the decimal
 * mark in every language, one decimal. A kept reading is read from this text.
 * @param {number} deg - The enclosed angle, degrees
 * @returns {string} e.g. "90.0°", or a dash
 */
export const protractorText = deg =>
  Number.isFinite(deg) ? `${deg.toFixed(1)}°` : '—';

/** The protractor: a vertex, two arms, an arc between them and the angle. */
function drawProtractor(ctx) {
  const v = world_to_screen(tools.protractor.vertex);
  const p1 = world_to_screen(tools.protractor.arm1);
  const p2 = world_to_screen(tools.protractor.arm2);
  // Measured in world coordinates, not screen ones.
  const deg = angleAtVertex(
    tools.protractor.vertex,
    tools.protractor.arm1,
    tools.protractor.arm2
  );

  ctx.save();
  ctx.lineCap = 'round';
  ctx.strokeStyle = TOOL_LINE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(v.x, v.y);
  ctx.lineTo(p1.x, p1.y);
  ctx.moveTo(v.x, v.y);
  ctx.lineTo(p2.x, p2.y);
  ctx.stroke();

  const r = Math.min(
    56,
    Math.max(
      18,
      Math.min(
        Math.hypot(p1.x - v.x, p1.y - v.y),
        Math.hypot(p2.x - v.x, p2.y - v.y)
      ) * 0.55
    )
  );
  const a1 = Math.atan2(p1.y - v.y, p1.x - v.x);
  const a2 = Math.atan2(p2.y - v.y, p2.x - v.x);
  // The short way round, so the arc drawn is the angle reported.
  let sweep = a2 - a1;
  while (sweep > Math.PI) sweep -= 2 * Math.PI;
  while (sweep < -Math.PI) sweep += 2 * Math.PI;
  ctx.strokeStyle = TOOL_LINE_SOFT;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(v.x, v.y, r, a1, a1 + sweep, sweep < 0);
  ctx.stroke();

  drawHandle(
    ctx,
    v,
    tools.drag?.tool === 'protractor' && tools.drag.key === 'vertex'
  );
  drawHandle(
    ctx,
    p1,
    tools.drag?.tool === 'protractor' && tools.drag.key === 'arm1'
  );
  drawHandle(
    ctx,
    p2,
    tools.drag?.tool === 'protractor' && tools.drag.key === 'arm2'
  );

  ctx.font = labelFont(12, INSTRUMENT_MONO, '600');
  ctx.fillStyle = TOOL_INK;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const labelAt = a1 + sweep / 2;
  halo(
    ctx,
    protractorText(deg),
    v.x + Math.cos(labelAt) * (r + 20),
    v.y + Math.sin(labelAt) * (r + 20)
  );
  ctx.restore();
}

// Whether this frame is being drawn to be saved.
let capturing = false;

// What the frame is of. The scale bar says how big, the clock says how long
// into the run, and this says which run - the three facts a figure in a slide
// or a lab report has to carry to be worth citing.
let captureCaption = '';

// A student's own words about the moment, when the frame was reached by a
// pause-at-event stop.
let captureNote = '';

/**
 * Where a scenario built on a real system takes its numbers from, as the
 * provenance line says it: short, because it is one line on a canvas. `cites`
 * names the sources (names and years read the same in every language);
 * `approximate` is 'some' or 'all' when values are unsourced. The full record,
 * object by object and field by field, is js/data/realSystemSources.js, and
 * tests/realSystemSources.test.js holds this summary to it.
 */
export const SCENARIO_SOURCES = {
  'solar-system': { cites: 'NASA fact sheets, JPL', approximate: 'some' },
  'kuiper-belt': { cites: '', approximate: 'all' },
  'habitable-zone-lab': { cites: 'JPL', approximate: '' },
  'retrograde-mars': { cites: 'JPL, NASA fact sheets', approximate: 'some' },
  'trappist-1-system': {
    cites: 'Agol et al. 2021, Gillon et al. 2017',
    approximate: 'some',
  },
  'transit-lab': {
    cites: 'Torres et al. 2008, Southworth 2010',
    approximate: '',
  },
  'exoplanet-characterization-lab': {
    cites: 'Torres et al. 2008, Southworth 2010',
    approximate: '',
  },
};

/**
 * Draw the provenance line on the next frame, for a screenshot.
 * @param {boolean} on - True while a capture is in flight
 * @param {object} [meta] - {caption, note} - the scenario title, and a
 *   student's annotation of the moment if there is one
 */
export const setCaptureMode = (on, meta = {}) => {
  capturing = Boolean(on);
  captureCaption = capturing ? String(meta.caption || '') : '';
  captureNote = capturing ? String(meta.note || '').slice(0, 280) : '';
};

/** @returns {boolean} True while a frame is being prepared for export */
export const isCapturing = () => capturing;

/** @returns {string} The caption that would be burned into a captured frame */
export const captionText = () => captureCaption;

/** @returns {string} The annotation that would accompany it, if any */
export const captureNoteText = () => captureNote;

/** A line of words broken into lines no wider than `room` in the context's font. */
function wrapWords(ctx, text, room) {
  const own = [''];
  for (const w of text.split(' ')) {
    const tail = `${own.at(-1)} ${w}`.trim();
    if (own.at(-1) && ctx.measureText(tail).width > room) own.push(w);
    else own[own.length - 1] = tail;
  }
  return own;
}

// The notes' line breaks, kept while the text and the width are the same.
let notesKey = '';
let notesWrapped = { groups: [], width: 0 };
function wrapNotes(ctx, notes, room) {
  const key = `${room}|${ctx.font}|${notes.join('\n')}`;
  if (key === notesKey) return notesWrapped;
  const groups = [];
  let width = 0;
  for (const note of notes) {
    const own = wrapWords(ctx, note, room);
    for (const line of own)
      width = Math.max(width, ctx.measureText(line).width);
    groups.push(own);
  }
  notesKey = key;
  return (notesWrapped = { groups, width });
}

/**
 * The always-on instrumentation, drawn along the bottom-left edge: a scale bar,
 * and - for a frame being saved - the simulated clock, the stopwatch and the
 * vector key.
 *
 * All of it goes on the simulation canvas rather than into HTML, so that the
 * screenshot export - which composites the starfield and this canvas and
 * nothing else - carries the scale and the time with it. A screenshot that
 * cannot say how big or how long it is is a picture of some dots.
 *
 * It is a line, not a panel. The bordered box that used to stand here also
 * held the integrator's name and two conservation-drift percentages, which say
 * something about the numerical method rather than about the scenario; those
 * have moved into the readout, where the rest of the live numbers are, and
 * appear only when Settings asks for them.
 *
 * @param {CanvasRenderingContext2D} ctx - Screen-space context
 * @param {HTMLCanvasElement} canvas - For its size
 * @param {object} settings - The live settings object
 * @param {number} zoom - Pixels per simulation length unit
 * @param {number} bottomInset - Pixels of chrome to stay clear of at the bottom
 * @param {Array} legend - Vector-overlay legend rows, {color, label, dash}
 */
export function drawInstrumentation(
  ctx,
  canvas,
  settings,
  zoom,
  bottomInset = 0,
  legend = []
) {
  // Everything below is in CSS pixels: the context is scaled to the canvas's
  // backing store for the whole function (js/bodyLabels.js).
  const k = pixelScale();
  const W = (canvas.width || 0) / k;
  const H = (canvas.height || 0) / k;
  resetKeepClear();
  if (W < 240 || H < 200) return;

  // Below this width a label and its value meet in the middle: longer rows give way.
  const narrow = W < 560;

  // What the canvas itself carries, as one line along the bottom.
  const readings = [];
  if (capturing && settings.show_elapsed_time !== false) {
    // Labeled, unlike the live readout: a bare '6.59 d' in a figure could be a
    // period, an age or an exposure.
    readings.push(`t = ${formatTime(getSimulationTime())}`);
  }
  if (capturing) {
    for (const row of stopwatchRows()) {
      readings.push(narrow ? row.value : `${row.label} ${row.value}`);
    }
  }

  const pad = 12;
  // The size note is the one line long enough to meet the right edge (in
  // Spanish at phone width): it wraps, and the scale line lifts to make room.
  ctx.save();
  ctx.font = `12px ${INSTRUMENT_MONO}`;
  const sizeLines = wrapWords(ctx, t('canvas.sizeDisclosure'), W - 2 * pad - 4);
  const sizeW = Math.max(...sizeLines.map(l => ctx.measureText(l).width));
  ctx.restore();
  const sizeExtra = (sizeLines.length - 1) * 14;
  const barY = H - pad - 10 - Math.max(0, bottomInset) - sizeExtra;
  let keptW = 0;

  ctx.save();
  ctx.scale(k, k);
  ctx.font = `11px ${INSTRUMENT_MONO}`;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';

  // The title, top left (a saved frame has no HTML readout): larger and brighter
  // than the bottom line, the caption a slide or lab report would need. A second,
  // smaller line says where a real system's numbers come from.
  const [captionTitle, captionSources = ''] = captureCaption.split('\n');
  let underTitle = pad + 24;
  if (capturing && captionTitle) {
    ctx.save();
    ctx.font = `${narrow ? 13 : 15}px ${INSTRUMENT_MONO}`;
    // A dark backing, because a title in pale ink over a white star or the
    // bright side of an accretion disk is a title nobody can read.
    const tw = ctx.measureText(captionTitle).width;
    ctx.fillStyle = 'rgba(6, 10, 20, 0.55)';
    ctx.fillRect(pad - 4, pad - 2, Math.min(tw + 16, W - 2 * pad + 8), 24);
    ctx.fillStyle = 'rgba(232, 240, 252, 0.98)';
    ctx.fillText(captionTitle, pad + 4, pad + 10);
    if (captionSources) {
      ctx.font = `${narrow ? 10 : 11}px ${INSTRUMENT_MONO}`;
      // Clipped to the canvas with an ellipsis, not run off its edge.
      let shownSources = captionSources;
      const room = W - 2 * pad - 8;
      while (
        shownSources.length > 1 &&
        ctx.measureText(shownSources).width > room
      )
        shownSources = `${shownSources.slice(0, -2).trimEnd()}\u2026`;
      const sw = ctx.measureText(shownSources).width;
      ctx.fillStyle = 'rgba(6, 10, 20, 0.55)';
      ctx.fillRect(pad - 4, pad + 22, Math.min(sw + 16, W - 2 * pad + 8), 16);
      ctx.fillStyle = 'rgba(210, 224, 245, 0.95)';
      ctx.fillText(shownSources, pad + 4, pad + 30);
      underTitle += 16;
    }
    ctx.restore();
  }

  // The student's note, under the title. Wrapped rather than clipped: a
  // sentence cut off mid-word in an exported figure is worse than two lines.
  if (capturing && captureNote) {
    ctx.save();
    ctx.font = `${narrow ? 11 : 12}px ${INSTRUMENT_MONO}`;
    const maxWidth = Math.min(W - 2 * pad - 8, narrow ? 260 : 420);
    const lines = [];
    let line = '';
    for (const word of captureNote.split(/\s+/)) {
      const candidate = line ? `${line} ${word}` : word;
      if (ctx.measureText(candidate).width > maxWidth && line) {
        lines.push(line);
        line = word;
      } else {
        line = candidate;
      }
      if (lines.length >= 3) break;
    }
    if (line && lines.length < 3) lines.push(line);

    const lineHeight = narrow ? 14 : 16;
    const top = underTitle;
    ctx.fillStyle = 'rgba(6, 10, 20, 0.55)';
    ctx.fillRect(
      pad - 4,
      top - 3,
      Math.min(maxWidth + 16, W - 2 * pad + 8),
      lines.length * lineHeight + 6
    );
    ctx.fillStyle = 'rgba(210, 224, 245, 0.95)';
    lines.forEach((text, i) => {
      ctx.fillText(text, pad + 4, top + 8 + i * lineHeight);
    });
    ctx.restore();
  }

  const frame = sceneWords()?.frameLine() || '';

  // What the tier or a crowd left out, above the scale line.
  let legendBottom = barY - 20;
  ctx.font = `11px ${INSTRUMENT_MONO}`;
  ctx.fillStyle = 'rgb(200, 214, 235)';
  const notes = frame ? [...crowdNotes(), frame] : crowdNotes();
  const wrapped = wrapNotes(ctx, notes, W - 2 * pad);
  keptW = wrapped.width;
  for (const group of wrapped.groups)
    for (let i = group.length - 1; i >= 0; i--) {
      halo(ctx, group[i], pad + 2, legendBottom);
      legendBottom -= 16;
    }
  const noteTop = legendBottom + 20;

  // The key: one row of swatches above the scale line.
  if (capturing && legend.length) {
    let x = pad + 2;
    let y = legendBottom;
    for (const l of legend) {
      const label = l.label;
      const w = (l.note ? 0 : 26) + ctx.measureText(label).width;
      // Wrap upward rather than drop: the scale and trail span must stay.
      if (x + w > W - pad && x > pad + 2) {
        x = pad + 2;
        y -= 16;
      }
      if (x + w > W - pad) continue;
      if (!l.note) {
        ctx.save();
        ctx.strokeStyle = l.color;
        ctx.lineWidth = l.dash ? 1.8 : 3;
        ctx.setLineDash(l.dash ? [5, 3] : []);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + 18, y);
        ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = 'rgba(214, 226, 244, 0.95)';
      ctx.fillText(label, x + (l.note ? 0 : 24), y);
      x += w + 14;
    }
    legendBottom = y - 16;
  }

  if (settings.show_scale_bar !== false) {
    // The zoom is pixels per simulation unit, so this is the one line that ties
    // the drawn bar to the actual view transform.
    const metersPerPx = METERS_PER_UNIT / (zoom > 0 ? zoom / k : 1);
    const barW = Math.min(160, W * 0.22);
    scaleBar(ctx, pad + 2, barY, barW, metersPerPx, {
      color: 'rgba(200, 214, 235, 0.9)',
      font: `11px ${INSTRUMENT_MONO}`,
    });
    // The clock sits on the scale bar's own baseline, past the end of the bar
    // and its label, so the two read as one line of provenance.
    if (readings.length) {
      ctx.font = `11px ${INSTRUMENT_MONO}`;
      ctx.fillStyle = TOOL_INK;
      ctx.fillText(readings.join('   '), pad + 2 + barW + 64, barY);
    }
  } else if (readings.length) {
    ctx.fillStyle = TOOL_INK;
    ctx.fillText(readings.join('   '), pad + 2, barY);
  }

  // Body sizes are not to one scale; said on the canvas, with or without the
  // bar, so it is in every screenshot.
  ctx.font = `12px ${INSTRUMENT_MONO}`;
  ctx.fillStyle = 'rgb(200, 214, 235)';
  sizeLines.forEach((line, i) => halo(ctx, line, pad + 2, barY + 14 + i * 14));
  const bar =
    settings.show_scale_bar !== false ? Math.min(160, W * 0.22) + 70 : 0;
  keptW = Math.max(keptW, bar, sizeW);
  keepClear(
    pad,
    Math.min(noteTop, barY) - 8,
    pad + keptW + 6,
    barY + 24 + sizeExtra
  );

  ctx.restore();
}

/**
 * What the stopwatch has to say, as label/value rows.
 *
 * Exported because the reading belongs in the readout panel with the other
 * measurements rather than in a second panel in the opposite corner. The
 * canvas still draws it beside the scale bar so that a screenshot carries its
 * own clock, and both callers get the same rows from here.
 *
 * @returns {Array<{label: string, value: string, emphasis?: boolean}>} Rows,
 *   empty when the stopwatch is not out
 */
export function stopwatchRows() {
  if (!tools.stopwatch.active) return [];
  const watch = tools.stopwatch.watch;
  const elapsed = watch.elapsed();
  const target = stopwatchTarget();
  const rows = [
    {
      label: target
        ? t(
            watch.latchBasis === 'angle' && stepWordsReady()
              ? 'instrument.stopwatch.latchedAngle'
              : 'instrument.stopwatch.latched',
            { body: target.name || t('instrument.stopwatch.body') }
          )
        : t('instrument.stopwatch'),
      value:
        elapsed === null
          ? target
            ? t('instrument.stopwatch.waiting')
            : t('instrument.stopwatch.idle')
          : `${formatTime(elapsed)}  (${t(`instrument.stopwatch.state.${watch.status()}`)})`,
      emphasis: true,
    },
  ];
  if (watch.laps.length > 1) {
    const mean = watch.laps.reduce((a, b) => a + b, 0) / watch.laps.length;
    rows.push({
      label: t('instrument.stopwatch.mean', { n: watch.laps.length }),
      value: formatTime(mean),
    });
  }
  // The step-policy gate's verdict C (STEP_POLICY_GATE.md): where a scene does
  // not cap its step, a timed reading depends on the frame rate, and says so.
  if (
    elapsed !== null &&
    !(physicsSettings.max_timestep > 0) &&
    stepWordsReady()
  )
    rows.push({
      label: t('instrument.stopwatch.step'),
      value: t('instrument.stopwatch.stepFollowsFrame'),
    });
  return rows;
}

/**
 * The draggable tools, drawn over the scene.
 * @param {CanvasRenderingContext2D} ctx - Screen-space context
 */
export function drawSandboxTools(ctx) {
  if (tools.ruler.active) drawRuler(ctx);
  if (tools.protractor.active) drawProtractor(ctx);
}

/** Exposed so a test can read what the protractor would report. */
export const protractorReading = () =>
  angleAtVertex(
    tools.protractor.vertex,
    tools.protractor.arm1,
    tools.protractor.arm2
  );

/** Exposed so a test can read the ruler's length without a canvas. */
export const rulerLengthUnits = () =>
  Math.hypot(
    tools.ruler.b.x - tools.ruler.a.x,
    tools.ruler.b.y - tools.ruler.a.y
  );
