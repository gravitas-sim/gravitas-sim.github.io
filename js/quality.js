// =============================================================================
// The quality tier
// -----------------------------------------------------------------------------
// Gravitas runs on whatever the school has, and what the school has is often a
// 2019 Chromebook with an integrated GPU and two cores. The existing adaptive
// detail helps a little - it scales a trail budget between 0.6 and 1.0 - but it
// cannot do the three things that actually matter on that machine: draw fewer
// pixels, draw fewer bodies, and stop drawing the expensive effects at all.
//
// So there is an explicit tier, and it is chosen by measurement: draw fewer
// pixels, fewer bodies, and none of the expensive effects on a machine that is
// not keeping up. Nothing here reads navigator.userAgent, deviceMemory or
// hardwareConcurrency: they describe the label on the box, not the frame rate
// this machine achieves on this scenario right now.
//
// What is measured: the interval between animation frames, which is what the
// reader experiences (work time can finish in 8ms and still be presented at
// 20fps). Samples are filtered first. The first 1.5 seconds are discarded,
// timed rather than counted in frames so the slowest machines do not wait
// longest for help. Intervals over 500ms are discarded (a hidden tab, a garbage
// collection). The median is used, not the mean, so one hitch cannot outvote a
// hundred good frames.
//
// Hysteresis, because flapping is worse than either tier: below 32fps drops to
// the low tier, above 48fps for a while returns. Slow to promote costs some
// fidelity; quick to demote costs a stutter.
// =============================================================================

import { KEY_MOTION, KEY_QUALITY_VERDICT } from './names.js';

// Read back by js/qualityVerdict.js, which takes it from here so the key stays
// with this module's code in a build rather than in the shared names chunk.
export { KEY_QUALITY_VERDICT };

/**
 * Time ignored at start-up, while the first world and starfield are built.
 *
 * Measured in milliseconds rather than in frames, and that is the whole point.
 * A frame count is a different amount of time on every machine: 45 frames is
 * three quarters of a second at 60fps and four and a half seconds at 10fps, so
 * a frame-counted warm-up makes the slowest machines - the ones this tier
 * exists for - wait longest before anything is done for them.
 */
const WARMUP_MS = 1500;

/** An interval longer than this is an interruption, not a slow frame. */
const OUTLIER_MS = 500;

/** The most intervals the median is taken over. */
const WINDOW = 120;

/**
 * The least evidence a decision may be made on.
 *
 * Both, not either: 24 samples is meaningless if they arrived in a tenth of a
 * second, and two seconds is meaningless if it contains four frames. Together
 * they mean a decision is never taken on a hiccup, and - because the span is in
 * time - a machine running at 10fps is judged after about two seconds rather
 * than after the twelve a 120-frame window would have cost it.
 */
const MIN_SAMPLES = 24;
const MIN_SPAN_MS = 2000;

/** Below this measured rate the machine gets the low tier. */
const DEMOTE_FPS = 32;

/** Above this it may have the full tier back. */
const PROMOTE_FPS = 48;

/** How long a promotion has to be earned before it is granted, in milliseconds. */
const PROMOTE_DWELL_MS = 8000;

/** The tiers, in order. */
export const TIERS = ['low', 'full', 'ultra'];

const intervals = [];
let seen = 0;
let last = 0;
let first = 0;
let tier = 'full';
let auto = true;
let aboveSince = 0;
let listeners = [];
/** Whether the classifier has ever reached a verdict (see qualityReport). */
let decided = false;

/** @returns {string} The tier currently in force */
export const currentTier = () => tier;

/**
 * The median of the current window, in frames per second.
 *
 * @returns {?number} Measured frame rate, or null before there is enough data
 */
export function measuredFps() {
  if (intervals.length < MIN_SAMPLES) return null;
  const sorted = [...intervals].sort((a, b) => a - b);
  const median = sorted[Math.floor(sorted.length / 2)];
  return median > 0 ? 1000 / median : null;
}

/** @returns {object} Everything the diagnostics readout and the tests want */
export function qualityReport() {
  return {
    tier,
    auto,
    fps: measuredFps(),
    samples: intervals.length,
    framesSeen: seen,
    // False until the measurement has had enough frames to judge: a page that
    // never renders the simulation (the Observatory, a report) never decides,
    // and the tier it reports is then the default, not a finding about the
    // machine (Prompt 285, "the classifier never ran").
    decided,
  };
}

/**
 * Subscribe to tier changes.
 *
 * @param {Function} fn - Called with the new tier
 * @returns {Function} Unsubscribe
 */
export function onTierChange(fn) {
  listeners.push(fn);
  return () => {
    listeners = listeners.filter(f => f !== fn);
  };
}

function announce() {
  for (const fn of listeners) {
    try {
      fn(tier);
    } catch {
      /* a listener's problem is not the sampler's */
    }
  }
}

/**
 * Force a tier, or hand the decision back to the measurement.
 *
 * @param {string} next - 'auto', or one of TIERS
 */
export function setTier(next) {
  if (next === 'auto') {
    auto = true;
    // The window is kept: the machine has not changed, so what was measured
    // about it is still the best evidence there is.
    return;
  }
  if (!TIERS.includes(next)) return;
  auto = false;
  if (tier !== next) {
    tier = next;
    announce();
  }
  if (seen) remember();
}

/** The wall-clock time the current window spans, in milliseconds. */
const windowSpan = () => intervals.reduce((sum, dt) => sum + dt, 0);

/** Forget everything measured. Used when the world changes out from under it. */
export function resetSamples() {
  intervals.length = 0;
  seen = 0;
  last = 0;
  first = 0;
  aboveSince = 0;
  decided = false;
}

/**
 * Record one animation frame.
 *
 * Called from the render loop with the rAF timestamp. Deliberately cheap: two
 * comparisons and an array write on most frames, a sort on none of them - the
 * median is only computed when somebody asks for it.
 *
 * @param {number} timestamp - The rAF timestamp for this frame
 */
export function sampleFrame(timestamp) {
  seen++;
  const previous = last;
  last = timestamp;
  if (!first) first = timestamp;
  if (timestamp - first < WARMUP_MS || !previous) return;

  const dt = timestamp - previous;
  // An interruption rather than a slow frame. Also resets the promotion clock:
  // whatever the machine was doing, it was not rendering.
  if (!(dt > 0) || dt > OUTLIER_MS) {
    aboveSince = 0;
    return;
  }

  intervals.push(dt);
  if (intervals.length > WINDOW) intervals.shift();
  if (!auto) return;
  // Enough evidence is either two seconds of frames or a full window of them.
  //
  // Requiring both was wrong and silently disabled the whole classifier on fast
  // machines: 120 samples at 150fps span 0.8 seconds, so the two-second gate
  // could never be met, no decision was ever taken, and the tier stayed
  // wherever it happened to be. The span gate exists to stop a decision being
  // made on a handful of frames; a full window is not a handful.
  const enough =
    intervals.length >= WINDOW ||
    (intervals.length >= MIN_SAMPLES && windowSpan() >= MIN_SPAN_MS);
  if (!enough) return;

  const fps = measuredFps();
  if (fps === null) return;
  decided = true;

  if (tier !== 'low' && fps < DEMOTE_FPS) {
    tier = 'low';
    aboveSince = 0;
    remember();
    announce();
    return;
  }

  if (tier === 'low') {
    if (fps > PROMOTE_FPS) {
      // Accumulated in milliseconds, so the dwell is the same eight seconds
      // whether the machine recovered to 50fps or to 144.
      aboveSince += dt;
      if (aboveSince >= PROMOTE_DWELL_MS) {
        tier = 'full';
        aboveSince = 0;
        remember();
        announce();
      }
    } else {
      aboveSince = 0;
    }
  } else if (written !== 'full') {
    remember();
  }
}

// The application page keeps the tier it decided in one session-only key, for
// the pages that never render the simulation (js/qualityVerdict.js reads it).
let written;
function remember() {
  written = tier === 'low' ? 'low' : 'full';
  try {
    sessionStorage.setItem(
      KEY_QUALITY_VERDICT,
      JSON.stringify({ tier: written, at: Date.now() })
    );
  } catch {
    /* storage unavailable: the other pages behave as they always have */
  }
}

// --- What the tier actually does ----------------------------------------------

/**
 * The backing-store pixels a tier is willing to spend, whatever the display.
 *
 * A ceiling, not a target. Without one, a device-pixel ratio of 2 on a large
 * window asks for four times the fill of the same window at 1, and the tier
 * that is supposed to represent "this machine is comfortable" would quietly
 * mean something different on every display.
 *
 * The low tier is absent on purpose: see renderScale().
 */
const PIXEL_BUDGET = { full: 4.2e6, ultra: 9.0e6 };

/** The share of CSS resolution a tier draws at before any display scaling. */
const tierScale = t => (t === 'low' ? 0.7 : 1);

/**
 * The single governor of how many pixels the simulation canvas gets.
 *
 * Returns a multiplier on CSS pixels, so the backing store is the CSS box
 * times this. Three things are folded into the one number, which is the point
 * of it being one number - js/render.js resizeCanvas() is the only caller, and
 * js/ui.js converts pointer events by reading canvas.width against the
 * element's own rect, so hit-testing follows whatever this returns without
 * knowing why.
 *
 * The display scaling. The canvas had never applied devicePixelRatio, so on
 * every HiDPI laptop and every classroom projector the most-viewed surface in
 * the application rendered at roughly half linear resolution and was upscaled
 * by the compositor - while js/view3d.js called setPixelRatio for a 420x320
 * corner panel and js/widgetCanvas.js clamped it to 2 for thumbnails. The
 * largest and least sharp surface was the only one not asking.
 *
 * The tier. Unchanged: 0.7 at the low tier, which is 49% of the pixels.
 *
 * The budget, which is what keeps the first two from multiplying. A cap of
 * PIXEL_BUDGET device pixels means a 4K window does not quadruple its fill
 * cost merely because the panel reports a ratio of 2.
 *
 * Two properties are deliberate and worth stating, because a reader checking
 * this will want to know they were chosen rather than fallen into.
 *
 * The budget can only take back what the display scaling added; it never
 * returns less than the tier alone would have. A large window at a ratio of 1
 * therefore renders exactly as it did before any of this existed.
 *
 * And the low tier does not take the dividend at all. That tier exists because
 * the machine is fill-rate-bound - it is chosen by measuring frames below 32
 * per second - so spending a windfall of pixels there is precisely backwards.
 * A HiDPI Chromebook gets the same pixel count as a standard-density one, and
 * the sharpening is a thing that happens on machines with the budget for it.
 *
 * @param {number} [cssW] - CSS width of the canvas box
 * @param {number} [cssH] - CSS height of the canvas box
 * @returns {number} A scale factor for the canvas backing store
 */
export function renderScale(cssW, cssH) {
  const base = tierScale(tier);
  if (tier === 'low') return base;

  const w =
    cssW ?? (typeof window !== 'undefined' ? window.innerWidth || 0 : 0);
  const h =
    cssH ?? (typeof window !== 'undefined' ? window.innerHeight || 0 : 0);
  const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;

  const area = Math.max(1, w * h);
  const cap = Math.sqrt((PIXEL_BUDGET[tier] ?? PIXEL_BUDGET.full) / area);
  return Math.max(base, Math.min(base * dpr, cap));
}

/**
 * Caps applied to the generic population settings when a world is built.
 *
 * Read once as the world is built, as a read-time override, never written into
 * the reader's SETTINGS (what share links, saves and the A/B bench hash).
 *
 * Only the counts a scenario asks for generically. Scenarios that place every
 * body by hand - the resonance systems, TRAPPIST-1, the galaxy discs - are left
 * alone, because their body count is the physics rather than a decoration, and
 * a Laplace resonance with two of its three moons removed is not a cheaper
 * version of the lesson but a wrong one.
 *
 * @returns {?object} Caps by settings key, or null at the full tier
 */
export function populationCaps() {
  if (tier !== 'low') return null;
  return {
    num_asteroids: 40,
    num_comets: 8,
    num_planets: 12,
    num_gas_giants: 4,
    num_micro_stars: 60,
    num_stars: 40,
  };
}

// The world a tier built, for the readout. Set once per build by js/world/build.js.
let builtNote = null;
// Set by a build, spent by the bump that follows it.
let builtFresh = false;

/** Record a build: bodies made and, if capped, what the full tier would have made. `pop` is the builder's count function (null if uncapped). The note is the world as built; bodies a reader adds, removes or merges later do not change it. */
export function recordBuild(pop, settings, starsAlready, lists) {
  const built = lists.reduce((n, l) => n + l.length, 0);
  let cut = 0;
  if (pop) {
    const lost = key => Math.max(0, settings[key] - pop(key));
    const stars = k => Math.max(0, k - starsAlready);
    const micro = k => Math.min(600, Math.floor(k) || 0);
    cut =
      stars(settings.num_stars) -
      stars(pop('num_stars')) +
      lost('num_planets') +
      lost('num_gas_giants') +
      (settings.enable_asteroids ? lost('num_asteroids') : 0) +
      lost('num_comets') +
      micro(settings.num_micro_stars) -
      micro(pop('num_micro_stars'));
  }
  builtNote = cut > 0 ? { built, wanted: built + cut } : null;
  builtFresh = true;
}

/** @returns {?{built: number, wanted: number}} Set when this tier built fewer bodies */
export const builtPopulation = () => builtNote;

/** The world was replaced (js/engine/state.js, on every repopulation): the note described the one before. The first replacement after a build is that build's own bump (the page and the tools make one after buildWorld), which keeps its note. */
export const worldReplaced = () => {
  if (builtFresh) builtFresh = false;
  else builtNote = null;
};

/**
 * Render features switched off at the low tier.
 *
 * Each of these is a full-screen or per-body pass that an integrated GPU pays
 * for in fill rate: the lensing shader samples the frame buffer, the wave
 * overlay strokes dozens of expanding rings, and the bloom layer is a second
 * full-size canvas composited every frame.
 *
 * @returns {?object} Settings overrides, or null at the full tier
 */
export function renderOverrides() {
  return tier === 'low' ? LOW_OVERRIDES : null;
}

const LOW_OVERRIDES = Object.freeze({
  show_object_lensing: false,
  lensing_quality: 'off',
  show_gravitational_waves: false,
  show_accretion_disk: false,
  // The marks added so that comets, asteroids and debris differ at system
  // scale (five-edged rocks, speck clusters, comet comas and tails at any
  // size, the short stroke). False at the low tier: those three families are
  // drawn as they were before the marks, a plain disc each and a coma and tail
  // only from the shaded level up. Read by smallBodyMarks() below, which every
  // drawer and every sentence about the marks asks, so this is the one place
  // that decides. It is the device's tier and not the drawing style that
  // decides: the schematic style at the full tier keeps the marks.
  small_body_marks: false,
  // Trails are not here any more: the low tier thins their samples in the
  // engine (trailSampleInterval) and keeps their span, because a trail that
  // covers a stated time must not shorten on a slow machine.
  //
  // star_density is deliberately not here either. The tier reaches the sky
  // through js/bodyDrawSky.js's STARS_PER_MEGAPIXEL, which scales with the
  // window as well as the tier, and star_density is a proportion of that.
});

/**
 * Whether comets, asteroids and debris are drawn with their system-scale marks
 * (and described as such). True at the full tier, false at the low tier; the
 * answer is renderOverrides().small_body_marks, with nothing else behind it.
 * No allocation, so a drawer may ask once per body per frame.
 *
 * @returns {boolean} Whether the marks are drawn
 */
export const smallBodyMarks = () =>
  renderOverrides()?.small_body_marks !== false;

// --- What the tier does to computation (Prompt 285) -----------------------------
//
// The tier has always been about drawing. The kernels and the image tools made
// the machine's other cost a computation: a bootstrap, a Monte Carlo, a profile
// grid, a decoded frame. The low tier gives those smaller sizes, and states
// that it did.
//
// The values live in tools/perf-thresholds.json ("computation"), beside the
// frame-time thresholds, and are mirrored here because a static page cannot read
// tools/; tests/computeTier.test.js holds the two equal. A kernel never reads
// this file: a kernel takes its size as an argument and gives the same numbers
// on both tiers for the same argument. It is the caller, a panel or a record,
// that asks here for the argument, so the validators run at both tiers by
// passing both sets of values (tests/computeTier.test.js).
//
// Every key has an adopter that reads it, and a result that used a reduced
// value says so (computeNote). The reader can force the full tier: the setting
// quality_tier on the simulation page, ?quality=full on the others
// (applyTierRequest), or the button that sits beside a reduced result.

/** The sizes a tier computes at, by key. Held equal to tools/perf-thresholds.json. */
export const COMPUTE_TIERS = Object.freeze({
  full: Object.freeze({
    bootstrapDraws: 1000,
    monteCarloDraws: 20000,
    profilePoints: 11,
    workerConcurrency: 8,
    workerMemoryBytes: 1000000000,
  }),
  low: Object.freeze({
    bootstrapDraws: 300,
    monteCarloDraws: 5000,
    profilePoints: 7,
    workerConcurrency: 2,
    workerMemoryBytes: 256000000,
  }),
});

/** The computation tier: 'low' while the quality tier is low, otherwise 'full'. */
export const computeTier = () => (tier === 'low' ? 'low' : 'full');

/**
 * The size a computation should use now.
 *
 * @param {string} key - A key of COMPUTE_TIERS
 * @returns {number}
 */
export const computeValue = key => COMPUTE_TIERS[computeTier()][key];

/**
 * What a result computed at the low tier says about itself, for its provenance
 * and its report; null at the full tier, so a full-tier result is unchanged
 * byte for byte.
 *
 * @param {string[]} keys - The keys the computation read
 * @returns {?{tier: 'low', reduced: Object<string, {used: number, full: number}>}}
 */
export function computeNote(keys) {
  if (computeTier() !== 'low') return null;
  const reduced = {};
  for (const key of keys)
    reduced[key] = {
      used: COMPUTE_TIERS.low[key],
      full: COMPUTE_TIERS.full[key],
    };
  return { tier: 'low', reduced };
}

/**
 * Honour ?quality=low or ?quality=full on a page that does not render the
 * simulation, and so never measures the machine. It forces for this page only
 * and stores nothing; anything else leaves the tier alone.
 *
 * @param {string} [search] - A query string; the page's own by default
 * @returns {?string} The tier it forced, or null
 */
export function applyTierRequest(
  search = typeof location !== 'undefined' ? location.search : ''
) {
  const want = new URLSearchParams(search).get('quality');
  if (want !== 'low' && want !== 'full') return null;
  setTier(want);
  return want;
}

// -----------------------------------------------------------------------------
// The other preference a drawing has to respect
// -----------------------------------------------------------------------------

/** Set by an embed that asks for reduced motion (js/embedOptions.js). */
let motionReduced = false;

/**
 * The reader's own override of the system setting, kept on this device.
 *
 * 'system' follows the operating system; 'reduce' behaves as if it asked for
 * reduced motion; 'step' does that and also starts the world paused, so
 * nothing moves until the reader steps it or presses play. An override only
 * ever adds reduction, as an embed's does: a reader whose system asks for
 * reduced motion keeps it whatever is chosen here. It is a preference of the
 * person at the machine, so it is stored beside the theme and never travels in
 * a share link (INTERACTION.md, "Reduced motion").
 */
export const MOTION_MODES = Object.freeze(['system', 'reduce', 'step']);
const MOTION_KEY = KEY_MOTION;
let motionMode = 'system';

/**
 * Reduce motion on this page, whatever the reader's own setting.
 *
 * An embed can ask for it because its author knows the page it sits in: a
 * figure beside text a reader is studying should not pull at the eye. It only
 * ever adds reduction; a reader who asked for reduced motion keeps it.
 */
export function reduceMotion() {
  motionReduced = true;
}

/** @returns {string} 'system', 'reduce' or 'step' */
export const motionPreference = () => motionMode;

/**
 * Choose the override, apply it to the page and keep it.
 *
 * `data-motion` on the root is what css/tokens.css and the two blanket rules
 * answer to, so every transition and animation follows the choice as it does
 * the media query.
 *
 * @param {string} mode - One of MOTION_MODES; anything else is 'system'
 * @param {{remember?: boolean}} [options] - Pass remember false to apply only
 */
export function setMotionPreference(mode, { remember = true } = {}) {
  motionMode = MOTION_MODES.includes(mode) ? mode : 'system';
  if (typeof document !== 'undefined') {
    if (motionMode === 'system') delete document.documentElement.dataset.motion;
    else document.documentElement.dataset.motion = motionMode;
  }
  if (!remember) return;
  try {
    if (motionMode === 'system') window.localStorage?.removeItem(MOTION_KEY);
    else window.localStorage?.setItem(MOTION_KEY, motionMode);
  } catch {
    /* storage unavailable: the choice holds for this page */
  }
}

/** Restore the stored override at start-up. */
export function initMotionPreference() {
  let saved = null;
  try {
    saved = window.localStorage?.getItem(MOTION_KEY);
  } catch {
    /* storage unavailable */
  }
  setMotionPreference(saved, { remember: false });
}

/** The media query, made once. Null where matchMedia is not available. */
let motionQuery;

/**
 * Whether the reader has asked for less motion.
 *
 * Here rather than in a drawing module because it is the same kind of fact as
 * the tier: a property of the machine and the person at it, which several
 * unrelated things have to consult. Live rather than cached, because the
 * preference can be changed while the page is open.
 *
 * @returns {boolean} True when prefers-reduced-motion is set to reduce, or the
 *   reader's override or an embed asks for it
 */
export function prefersReducedMotion() {
  if (motionReduced || motionMode !== 'system') return true;
  if (motionQuery === undefined) {
    motionQuery =
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
  }
  return Boolean(motionQuery?.matches);
}

/** @returns {boolean} Whether the world should start paused (the 'step' mode) */
export const stepMotion = () => motionMode === 'step';
