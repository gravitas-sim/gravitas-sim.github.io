// =============================================================================
// The Exoplanet Observatory: from photons to a planet
// -----------------------------------------------------------------------------
// Five guided investigations, done in the Observatory with real TESS light
// curves and the workspace's own tools (EXOPLANET_OBSERVATORY.md):
//
//   exo-star      what the light is, and whose: quality flags, the aperture,
//                 and a companion star's light
//   exo-find      finding the transit: a box search, a period and an epoch
//   exo-fit       fitting it: the radius ratio, what the data cannot separate,
//                 and the planet's radius from the star's
//   exo-dilution  Kepler-13, where a second star's light hides half the
//                 transit, and the light curve alone cannot say whose it is
//   exo-planet    is it a planet? odd and even transits, a secondary eclipse,
//                 the simulation's version, and what a transit cannot weigh
//
// Every number a step checks is one the reader measured with the workspace's
// tools, or one js/observatory/guides/science.js computes from the light
// curve on screen, by the algorithm it states. The few from the literature
// are ADOPTED below, each with its source, and a step that uses one says so.
// No radial velocities of a transiting star ship with Gravitas, so the suite
// stops at the planet's radius: its mass and density are what the last
// investigation says a transit cannot give.
//
// A step is `path: 'both'` (the introductory path and the advanced one) or
// `'advanced'`: one set of steps, one set of answers, and the advanced path
// only adds to it. A step's words are `gd.<guide>.<step>` in
// js/i18n/{en,es}.guides.js, a choice's options `...opt.<option>`, and a
// check's feedback `...ok` and `...no`. The runner is
// js/observatory/guidePanel.js; tests/exoplanetGuides.test.js checks every
// step against these rules and every answer against the data.
// =============================================================================

import {
  bestEpoch,
  boxDepth,
  lightFraction,
  oddEven,
  secondary,
} from './science.js';

/** What the guides open, and where each comes from. */
export const TARGETS = {
  hd209458: {
    observation: 'pack:tess-hd209458-s56-lc@1.0.0',
    fixture: 'tess-light-curve',
  },
  'hd209458-aperture': {
    observation: 'pack:tess-hd209458-s56-aperture@1.0.0',
    fixture: 'tess-aperture',
  },
  // Installed from the catalog (catalog/catalog.json) the first time a guide
  // opens one, and kept in the browser for offline use.
  'kepler13-sap': {
    observation: 'installed:kepler-13-tess-s14-sap@1.0.0',
    install: 'community.kepler-13-tess-s14-sap',
  },
  'kepler13-pdcsap': {
    observation: 'installed:kepler-13-tess-s14-pdcsap@1.0.0',
    install: 'community.kepler-13-tess-s14-pdcsap',
  },
};

/**
 * The literature's values a guide adopts or sets beside a measurement, never
 * its data. tests/exoplanetGuides.test.js ties the header value to the pinned
 * raw file's header and the simulation's to js/data/exoplanetSystems.js.
 */
export const ADOPTED = {
  hd209458: {
    // The same raw file's header: the pack does not carry it.
    crowdsap: {
      value: 0.99778908,
      ref: 'SPOC, the header of the pinned sector 56 light curve (CROWDSAP)',
    },
    period: {
      value: 3.52474859,
      sigma: 3.8e-7,
      unit: 'd',
      ref: 'Stassun et al. 2017, AJ 153, 136',
    },
    stellarRadius: {
      value: 1.19,
      sigma: 0.02,
      unit: 'Rsun',
      ref: 'Stassun et al. 2017, AJ 153, 136',
    },
    planetRadius: {
      value: 1.39,
      sigma: 0.02,
      unit: 'RJup',
      ref: 'Stassun et al. 2017, AJ 153, 136',
    },
    radiusRatio: { value: 0.12086, ref: 'Torres et al. 2008, ApJ 677, 1324' },
    stellarRadiusTorres: {
      value: 1.155,
      // Table 3 gives +0.014 and -0.016: taken as 0.015.
      sigma: 0.015,
      unit: 'Rsun',
      ref: 'Torres et al. 2008, ApJ 677, 1324',
    },
    planetMass: {
      value: 0.73,
      sigma: 0.04,
      unit: 'MJup',
      ref: 'Stassun et al. 2017, AJ 153, 136, from radial velocities',
    },
  },
  kepler13: {
    tessMagA: {
      value: 10.2306,
      ref: 'TESS Input Catalog v8 (Stassun et al. 2019, AJ 158, 138), TIC 158324245',
    },
    tessMagB: {
      value: 10.4852,
      ref: 'TESS Input Catalog v8 (Stassun et al. 2019, AJ 158, 138), TIC 1717079066',
    },
    period: {
      value: 1.763588,
      unit: 'd',
      ref: 'Esteves et al. 2015, ApJ 804, 150',
    },
    stellarRadius: {
      value: 1.74,
      sigma: 0.04,
      unit: 'Rsun',
      ref: 'Esteves et al. 2015, ApJ 804, 150',
    },
    // What the literature has made of one planet (NASA Exoplanet Archive,
    // Planetary Systems table, retrieved 2026-09-26): the ratio depends on
    // whose light was taken out, and the radius on the star's radius too.
    published: [
      {
        ref: 'Shporer et al. 2014, ApJ 788, 92',
        radiusRatio: 0.0845,
        stellarRadius: 1.71,
        planetRadius: 1.406,
      },
      {
        ref: 'Esteves et al. 2015, ApJ 804, 150',
        radiusRatio: 0.087373,
        stellarRadius: 1.74,
        planetRadius: 1.512,
      },
      {
        ref: 'Kepler Q1-Q17 DR25 KOI table (Thompson et al. 2018, ApJS 235, 38)',
        radiusRatio: 0.064717,
        stellarRadius: 3.031,
        planetRadius: 1.911,
      },
      {
        ref: 'Kepler Q1-Q17 DR24 KOI table (Coughlin et al. 2016, ApJS 224, 12)',
        radiusRatio: 0.077938,
        stellarRadius: 3.031,
        planetRadius: 2.302,
      },
    ],
  },
  // The simulation's own HD 209458 (js/data/exoplanetSystems.js), which the
  // Transit Lab and the transit lesson are built on.
  simulation: {
    stellarRadius: 1.155,
    planetRadius: 1.38,
    period: 3.5247,
    lesson: 'transit-photometry',
  },
};

// R_sun / R_Jup (IAU 2015 nominal), as js/inference/models.js has it.
export const RSUN_PER_RJUP = 695700 / 71492;
// Longer than either transit (HD 209458 b's lasts 3.1 hours, Kepler-13Ab's
// 3.3), for science.js's boxes.
export const DURATION = 0.14;
// A difference smaller than this many of its standard errors is not one.
export const SIGNIFICANT = 3;

/**
 * Prompt 225, "The grazing transit". Two planets that both graze their star,
 * the second 40 percent larger and on a different orbit (found by a grid
 * search for the closest light curve to the first, tests/exoplanetGuides.test.js
 * holds them): HD 209458's period and quadratic limb darkening, a 20-minute
 * exposure, and the per-point scatter of the shipped light curve.
 */
export const VSHAPE = {
  a: { k: 0.1, b: 1.0, aRs: 8.76 },
  b: { k: 0.14, b: 1.052, aRs: 8.36 },
  period: 3.5247,
  q: { q1: 0.36, q2: 0.3 },
  exposure: 20 / 1440,
  // 17 exposures across a transit, centred on the middle.
  points: 17,
  sigmaPpm: 213,
  // Sector 56's transits of HD 209458.
  transits: 8,
  // A chi-square difference below this is not a difference.
  chi2Limit: 4,
};

/**
 * What separates the two grazing planets' light curves at the sampled times.
 * Computed once with the transit kernel (js/inference/transit.js: quadratic
 * law, 5 samples per exposure, 32 annuli) and kept as numbers, so that this
 * file, which the instructor build reads, does not import the kernel;
 * tests/exoplanetGuides.test.js recomputes them and fails if they drift.
 */
export const VSHAPE_RESULT = {
  depthA: 0.0034329414059728336,
  depthB: 0.0034562601958179062,
  maxDiffPpm: 23.31878984507263,
  chi2One: 0.012863962690654663,
  chi2All: 0.1029117015252373,
};

/** The eccentric orbit the density step asks about. */
export const ECCENTRIC_EXAMPLE = { e: 0.2, omega: 90 };

/**
 * The factor a circular fit's density is too high by for an eccentric orbit,
 * ((1 + e sin omega) / sqrt(1 - e^2))^3 (Kipping 2010). The same formula as
 * eccentricityFactor in js/inference/transit.js, which a test compares; it is
 * written out here so that the instructor build does not read the kernel.
 */
export const eccentricFactor = ({ e, omega }) =>
  ((1 + e * Math.sin((omega * Math.PI) / 180)) / Math.sqrt(1 - e * e)) ** 3;

/**
 * What science.js makes of a target's light curve, at a period: the epoch of
 * its deepest box, and the depths there. `c.series(target)` is the light
 * curve, or null when the target has not been opened yet.
 */
export function transitOf(c, target, period) {
  const s = c.series(target);
  if (!s) return null;
  const epoch = bestEpoch(s, { period, duration: DURATION });
  if (epoch === null) return null;
  const at = { period, epoch, duration: DURATION };
  return {
    epoch,
    period,
    depth: boxDepth(s, at),
    oddEven: oddEven(s, at),
    secondary: secondary(s, at),
  };
}

/** The period a target's transit is looked for at: the adopted one. */
export const periodOf = target =>
  target.startsWith('kepler13')
    ? ADOPTED.kepler13.period.value
    : ADOPTED.hd209458.period.value;

/**
 * The expected answer to an `answer` step, from the runner's context:
 *
 *   c.quantity(stepId, name)  a quantity of the measurement or fit that
 *                             passed that step's check (a fitted parameter
 *                             or a derived one), or null
 *   c.evidence(stepId)        that measurement node or fit document
 *   c.pack(target)            the target's pack record (masks, crowding)
 *   c.series(target)          its light curve, as science.js reads one
 *
 * Null means it cannot be worked out yet, and the step says what is missing.
 */
export const ANSWERS = {
  qualityDropped: c =>
    c.pack('hd209458')?.masks.find(m => m.column === 'QUALITY')?.dropped ??
    null,
  targetShare: () =>
    lightFraction(
      ADOPTED.kepler13.tessMagB.value - ADOPTED.kepler13.tessMagA.value
    ),
  crowdsap: c => c.pack('kepler13-sap')?.crowding?.crowdsap ?? null,
  boxPeriod: c => c.quantity('search', 'period'),
  periodMinutesOff: c => {
    const p = c.quantity('search', 'period');
    return p === null
      ? null
      : Math.abs(p - ADOPTED.hd209458.period.value) * 1440;
  },
  radiusRatio: c => c.quantity('choose-fit', 'k'),
  // The star's mean density from the fit's P and a/R*, circular orbit.
  stellarDensity: c => c.quantity('choose-fit', 'rhoStar'),
  // How much too high a circular fit's density is for an eccentric orbit.
  densityFactor: () => eccentricFactor(ECCENTRIC_EXAMPLE),
  // The correlation of k and b in the fit's covariance.
  kbCorrelation: c => {
    const fit = c.evidence('choose-fit')?.results?.fit;
    const i = fit?.free?.indexOf('k');
    const j = fit?.free?.indexOf('b');
    return fit?.correlation && i >= 0 && j >= 0 ? fit.correlation[i][j] : null;
  },
  beta: c => c.evidence('choose-fit')?.results?.fit?.redNoise?.beta ?? null,
  planetRadius: c => c.quantity('star-radius', 'Rp'),
  depthRatio: c => {
    const P = periodOf('kepler13');
    const sap = transitOf(c, 'kepler13-sap', P)?.depth;
    const pdc = transitOf(c, 'kepler13-pdcsap', P)?.depth;
    return sap && pdc ? sap.depth / pdc.depth : null;
  },
  rawRatio: c => c.quantity('fit-raw', 'k'),
  dilution: c => {
    const f = c.pack('kepler13-sap')?.crowding?.crowdsap;
    return f ? 1 - f : null;
  },
  // Were the planet B's, its transit would be diluted by all the light that
  // is not B's: at most 1 - CROWDSAP of the aperture's is (some of the rest
  // is other, fainter stars'), so this is the smallest planet B could hold.
  // Without limb darkening, as the depth is read here: a rough ratio.
  radiusRatioIfB: c => {
    const sap = transitOf(c, 'kepler13-sap', periodOf('kepler13'))?.depth;
    const f = c.pack('kepler13-sap')?.crowding?.crowdsap;
    return sap && f ? Math.sqrt(sap.depth / (1 - f)) : null;
  },
  // The deepest dip every other catalogued star in HD 209458's aperture could
  // make, were all its light to vanish: 1 - CROWDSAP, from the header.
  blendLimit: () => 1 - ADOPTED.hd209458.crowdsap.value,
  // The most a secondary eclipse could hold and still be missed: three
  // standard errors of the depth at phase one half, as the panel shows it.
  secondaryUpper: (c, step) => {
    const d = transitOf(c, step.target, periodOf(step.target))?.secondary;
    return d ? SIGNIFICANT * d.error : null;
  },
  simulationRadiusRatio: () =>
    ADOPTED.simulation.planetRadius /
    ADOPTED.simulation.stellarRadius /
    RSUN_PER_RJUP,
};

/** The option a data-dependent choice accepts, from the same context. */
export const CORRECT = {
  // What share of the sector's cadences the QUALITY flags removed: the kept
  // ones are the light curve's points, each the mean of ten 2-minute cadences
  // (its reductions say so), so a count of points alone is the usual slip.
  flaggedShare: c => {
    const dropped = ANSWERS.qualityDropped(c);
    const n = c.series('hd209458')?.t.length;
    if (dropped === null || !n) return null;
    const f = dropped / (dropped + 10 * n);
    return f < 0.02 ? 'tiny' : f < 0.1 ? 'few' : f < 0.5 ? 'third' : 'most';
  },
  // Of the pairs offered, the one the reader's own fit correlates most.
  strongestPair: (c, step) => {
    const fit = c.evidence(step.from)?.results?.fit;
    if (!fit?.correlation) return null;
    let best = null;
    for (const pair of step.options) {
      const [a, b] = pair.split('-').map(n => fit.free.indexOf(n));
      if (a < 0 || b < 0) continue;
      const r = Math.abs(fit.correlation[a][b]);
      if (!best || r > best.r) best = { pair, r };
    }
    return best?.pair ?? null;
  },
  // What limits the planet's radius: the fit's own uncertainty on k, or the
  // star's radius, which two published values give 3 percent apart. Each is
  // a relative uncertainty; one more than twice the other limits the radius.
  limitsRadius: c => {
    const k = c.quantity('choose-fit', 'k');
    const sigma = c.quantity('choose-fit', 'kSigma');
    if (!(k > 0) || sigma === null) return null;
    const { stellarRadius: a, stellarRadiusTorres: b } = ADOPTED.hd209458;
    const star = (2 * Math.abs(a.value - b.value)) / (a.value + b.value);
    const fit = sigma / k;
    return star > 2 * fit ? 'star' : fit > 2 * star ? 'fit' : 'equal';
  },
  // Could the transits of the sector tell the two grazing planets apart?
  vshape: () => (VSHAPE_RESULT.chi2All < VSHAPE.chi2Limit ? 'cannot' : 'can'),
  oddEven: (c, step) => {
    const oe = transitOf(c, step.target, periodOf(step.target))?.oddEven;
    if (!oe || oe.sigmas === null) return null;
    return oe.sigmas < SIGNIFICANT ? 'equal' : 'different';
  },
  secondary: (c, step) => {
    const d = transitOf(c, step.target, periodOf(step.target))?.secondary;
    if (!d) return null;
    return d.depth < SIGNIFICANT * d.error ? 'none' : 'dip';
  },
  // The two light-curve tests of the vetting panel (VETTING.md), as this
  // guide's own box depths read them: `pass` needs both to pass, a `fail` is
  // either failing, and a test the noise cannot decide (it could not see an
  // odd-even difference of half the depth) is `inconclusive`, never a pass.
  // The kernel of js/kernels/vetting does the full job on the vetting panel;
  // this is its rule on science.js's numbers, so the guide stays small.
  vetLightCurve: (c, step) => {
    const r = transitOf(c, step.target, periodOf(step.target));
    if (!r?.oddEven || !r.secondary || !r.depth) return null;
    const oe = r.oddEven;
    const mean = (oe.odd.depth + oe.even.depth) / 2;
    let odd = 'pass';
    if (oe.sigmas === null || !(mean >= SIGNIFICANT * (oe.error / 2)))
      odd = 'inconclusive';
    else if (oe.sigmas >= SIGNIFICANT) odd = 'fail';
    else if (SIGNIFICANT * oe.error > 0.5 * mean) odd = 'inconclusive';
    const sec = r.secondary;
    let second = 'pass';
    if (r.depth.depth < SIGNIFICANT * r.depth.error) second = 'inconclusive';
    else if (
      sec.depth >= SIGNIFICANT * sec.error &&
      sec.depth / r.depth.depth > 0.1
    )
      second = 'fail';
    if (odd === 'fail' || second === 'fail') return 'fail';
    return odd === 'pass' && second === 'pass' ? 'pass' : 'inconclusive';
  },
};

/**
 * The five guides. A `do` step's `check` says what the workspace must hold;
 * an `answer` step's `expect` names an ANSWERS function and how close a typed
 * answer must be; a `choose` step's `correct` is an option, a CORRECT
 * function (`{answer}`), or null for a prediction, which is recorded and
 * answered by a later step. `show` is a panel of data the runner draws.
 */
export const GUIDES = [
  {
    id: 'exo-star',
    minutes: { intro: 17, advanced: 22 },
    level: 'intro',
    tags: ['exoplanets', 'observing'],
    steps: [
      { id: 'intro', kind: 'read', path: 'both' },
      {
        id: 'open',
        kind: 'do',
        path: 'both',
        go: { open: 'hd209458' },
        check: { kind: 'opened', target: 'hd209458' },
      },
      {
        id: 'quality',
        kind: 'answer',
        path: 'both',
        expect: { answer: 'qualityDropped', tolerance: 0 },
      },
      {
        id: 'quality-share',
        kind: 'choose',
        path: 'both',
        target: 'hd209458',
        options: ['tiny', 'few', 'third', 'most'],
        correct: { answer: 'flaggedShare' },
      },
      {
        id: 'quality-fake',
        kind: 'choose',
        path: 'both',
        options: ['gap', 'lower', 'brightest'],
        correct: 'gap',
      },
      {
        id: 'aperture',
        kind: 'do',
        path: 'both',
        no: true,
        go: { open: 'hd209458-aperture', panel: 'measure' },
        check: {
          kind: 'measured',
          target: 'hd209458-aperture',
          tool: 'aperture',
          params: { mode: 'bits', bit: 2 },
          quantity: 'count',
          within: [23, 23],
        },
      },
      {
        id: 'predict-share',
        kind: 'choose',
        path: 'both',
        options: ['all', 'most', 'half', 'quarter'],
        correct: null,
      },
      {
        id: 'share',
        kind: 'answer',
        path: 'both',
        after: 'predict-share',
        expect: { answer: 'targetShare', tolerance: 0.01 },
      },
      {
        id: 'open-k13',
        kind: 'do',
        path: 'both',
        go: { open: 'kepler13-sap' },
        check: { kind: 'opened', target: 'kepler13-sap' },
      },
      {
        id: 'crowdsap',
        kind: 'answer',
        path: 'both',
        expect: { answer: 'crowdsap', tolerance: 0.005 },
      },
      {
        id: 'why-not-equal',
        kind: 'choose',
        path: 'advanced',
        options: ['aperture', 'noise', 'wrong'],
        correct: 'aperture',
      },
      {
        id: 'wrap',
        kind: 'read',
        path: 'both',
        after: 'predict-share',
        show: 'crowding',
      },
    ],
  },
  {
    id: 'exo-find',
    minutes: { intro: 18, advanced: 29 },
    level: 'intro',
    tags: ['exoplanets', 'observing'],
    // Steps revised under the task-change contract (CONTRIBUTING_CONTENT.md):
    // the old id keeps its saved answer, shown as an earlier version. The
    // successor keeps the old options, so the saved choice still reads.
    retired: {
      'predict-count': {
        to: 'predict-by-eye',
        release: '3.1',
        was: {
          en: 'Predict how many of HD 209458 b’s transits sector 56’s 28 days could hold, knowing its orbit is about three and a half days.',
          es: 'Predecir cuántos tránsitos de HD 209458 b caben en los 28 días del sector 56, sabiendo que su órbita dura unos tres días y medio.',
        },
      },
    },
    steps: [
      { id: 'intro', kind: 'read', path: 'both' },
      {
        id: 'predict-by-eye',
        kind: 'choose',
        path: 'both',
        go: { open: 'hd209458' },
        options: ['one', 'three', 'seven', 'twenty'],
        correct: null,
      },
      {
        id: 'search',
        kind: 'do',
        path: 'both',
        no: true,
        go: { open: 'hd209458', panel: 'measure' },
        check: {
          kind: 'measured',
          target: 'hd209458',
          tool: 'box',
          quantity: 'period',
          within: [3.51, 3.54],
        },
      },
      {
        id: 'period',
        kind: 'answer',
        path: 'both',
        expect: { answer: 'boxPeriod', tolerance: 0.0005 },
      },
      {
        id: 'minutes-off',
        kind: 'answer',
        path: 'advanced',
        expect: { answer: 'periodMinutesOff', tolerance: 0.1 },
      },
      {
        id: 'fold',
        kind: 'do',
        path: 'both',
        check: { kind: 'folded', target: 'hd209458', period: [3.51, 3.54] },
      },
      {
        id: 'fold-half',
        kind: 'do',
        path: 'both',
        check: { kind: 'folded', target: 'hd209458', period: [1.75, 1.78] },
      },
      {
        id: 'why-half',
        kind: 'choose',
        path: 'both',
        options: ['fault', 'two', 'half'],
        correct: 'half',
      },
      {
        id: 'fold-twice',
        kind: 'do',
        path: 'advanced',
        check: { kind: 'folded', target: 'hd209458', period: [7.03, 7.08] },
      },
      {
        id: 'no-error',
        kind: 'choose',
        path: 'advanced',
        options: ['grid', 'fit', 'none'],
        correct: 'fit',
      },
      {
        id: 'wrap',
        kind: 'read',
        path: 'both',
        after: 'predict-by-eye',
        show: 'count',
      },
    ],
  },
  {
    id: 'exo-fit',
    minutes: { intro: 25, advanced: 55 },
    level: 'intro',
    tags: ['exoplanets', 'observing'],
    // Steps revised under the task-change contract (CONTRIBUTING_CONTENT.md):
    // the old id keeps its saved answer, shown as an earlier version.
    retired: {
      fit: {
        to: 'choose-fit',
        release: '3.1',
        was: {
          en: 'Fit the transit with the other stars’ share of the light at zero, and check that k lies in range.',
          es: 'Ajustar el tránsito con la parte de luz de otras estrellas en cero, y comprobar que k está en el intervalo.',
        },
      },
      radius: {
        to: 'star-radius',
        release: '3.1',
        was: {
          en: 'Enter the stellar radius the step gave, 1.19 ± 0.02 solar radii, and fit again.',
          es: 'Introducir el radio estelar que daba el paso, 1,19 ± 0,02 radios solares, y ajustar de nuevo.',
        },
      },
      torres: {
        to: 'whose-star',
        release: '3.1',
        was: {
          en: 'Work out the planet’s radius with the star’s radius from Torres, Winn and Holman (2008), from your k.',
          es: 'Calcular el radio del planeta con el radio de la estrella de Torres, Winn y Holman (2008), a partir de tu k.',
        },
      },
    },
    steps: [
      { id: 'intro', kind: 'read', path: 'both' },
      {
        id: 'choose-fit',
        kind: 'do',
        path: 'both',
        go: { open: 'hd209458', panel: 'fit' },
        check: {
          kind: 'fitted',
          target: 'hd209458',
          parameter: 'k',
          within: [0.11, 0.13],
          settings: { dilution: [0, 0] },
          // At least four parameters free, the epoch and k among them (all
          // seven fit and converge on every window the check allows), and a
          // window of at least two periods of data.
          free: { has: ['t0', 'k'], min: 4 },
          data: { span: [7, 1e9] },
        },
      },
      {
        id: 'ratio',
        kind: 'answer',
        path: 'both',
        expect: { answer: 'radiusRatio', tolerance: 0.001 },
      },
      {
        id: 'pair',
        kind: 'choose',
        path: 'advanced',
        from: 'choose-fit',
        options: ['b-aRs', 'k-t0', 'P-t0', 'q1-P'],
        correct: { answer: 'strongestPair' },
      },
      {
        id: 'residuals',
        kind: 'answer',
        path: 'advanced',
        expect: { answer: 'beta', tolerance: 0.05 },
      },
      {
        id: 'star-radius',
        kind: 'do',
        path: 'both',
        go: { panel: 'fit' },
        show: 'stellarRadius',
        check: {
          kind: 'fitted',
          target: 'hd209458',
          parameter: 'Rp',
          within: [1.2, 1.6],
          // Either published radius, with its own uncertainty.
          settings: [
            {
              'stellarRadius.value': [1.19, 1.19],
              'stellarRadius.sigma': [0.02, 0.02],
            },
            {
              'stellarRadius.value': [1.155, 1.155],
              'stellarRadius.sigma': [0.015, 0.015],
            },
          ],
          free: { has: ['t0', 'k'], min: 4 },
          data: { span: [7, 1e9] },
        },
      },
      {
        id: 'planet-radius',
        kind: 'answer',
        path: 'both',
        expect: { answer: 'planetRadius', tolerance: 0.01 },
      },
      {
        id: 'whose-star',
        kind: 'choose',
        path: 'both',
        show: 'myFit',
        options: ['fit', 'star', 'equal'],
        correct: { answer: 'limitsRadius' },
      },
      // Prompt 225: the upper depth. Steps are only added; every step above
      // is as it was (tests/exoplanetGuides.test.js).
      {
        id: 'density',
        kind: 'answer',
        path: 'advanced',
        expect: { answer: 'stellarDensity', tolerance: 0.005 },
      },
      {
        id: 'eccentric',
        kind: 'answer',
        path: 'advanced',
        expect: { answer: 'densityFactor', tolerance: 0.01 },
      },
      {
        id: 'ellipse',
        kind: 'answer',
        path: 'advanced',
        expect: { answer: 'kbCorrelation', tolerance: 0.02 },
      },
      { id: 'laws', kind: 'read', path: 'advanced' },
      {
        id: 'vshape',
        kind: 'choose',
        path: 'advanced',
        show: 'vshape',
        options: ['can', 'cannot'],
        correct: { answer: 'vshape' },
      },
      { id: 'wrap', kind: 'read', path: 'both' },
    ],
  },
  {
    id: 'exo-dilution',
    minutes: { intro: 20, advanced: 45 },
    level: 'intro',
    tags: ['exoplanets', 'observing'],
    steps: [
      { id: 'intro', kind: 'read', path: 'both' },
      {
        id: 'open-sap',
        kind: 'do',
        path: 'both',
        go: { open: 'kepler13-sap' },
        check: { kind: 'opened', target: 'kepler13-sap' },
      },
      {
        id: 'open-pdcsap',
        kind: 'do',
        path: 'both',
        go: { open: 'kepler13-pdcsap' },
        check: { kind: 'opened', target: 'kepler13-pdcsap' },
      },
      {
        id: 'predict-ratio',
        kind: 'choose',
        path: 'both',
        options: ['same', 'crowdsap', 'double'],
        correct: null,
      },
      {
        id: 'ratio',
        kind: 'answer',
        path: 'both',
        show: 'depths',
        after: 'predict-ratio',
        expect: { answer: 'depthRatio', tolerance: 0.01 },
      },
      {
        id: 'fit-raw',
        kind: 'do',
        path: 'both',
        go: { open: 'kepler13-sap', panel: 'fit' },
        check: {
          kind: 'fitted',
          target: 'kepler13-sap',
          parameter: 'k',
          within: [0.05, 0.08],
          settings: { dilution: [0, 0] },
        },
      },
      {
        id: 'raw-ratio',
        kind: 'answer',
        path: 'both',
        expect: { answer: 'rawRatio', tolerance: 0.001 },
      },
      {
        id: 'dilute',
        kind: 'answer',
        path: 'both',
        expect: { answer: 'dilution', tolerance: 0.005 },
      },
      {
        id: 'fit-diluted',
        kind: 'do',
        path: 'both',
        go: { panel: 'fit' },
        check: {
          kind: 'fitted',
          target: 'kepler13-sap',
          parameter: 'k',
          within: [0.075, 0.1],
          settings: { dilution: [0.445, 0.455] },
        },
      },
      {
        id: 'if-b',
        kind: 'answer',
        path: 'advanced',
        show: 'depths',
        expect: { answer: 'radiusRatioIfB', tolerance: 0.002 },
      },
      {
        id: 'which-star',
        kind: 'choose',
        path: 'both',
        show: 'published',
        options: ['a', 'b', 'cannot'],
        correct: 'cannot',
      },
      {
        id: 'vet-tests',
        kind: 'choose',
        path: 'advanced',
        show: 'secondary',
        target: 'kepler13-sap',
        options: ['pass', 'fail', 'inconclusive'],
        correct: { answer: 'vetLightCurve' },
      },
      {
        id: 'vet-upper',
        kind: 'answer',
        path: 'advanced',
        show: 'secondary',
        target: 'kepler13-sap',
        expect: { answer: 'secondaryUpper', tolerance: 0.00002 },
      },
      {
        id: 'vet-blind',
        kind: 'choose',
        path: 'advanced',
        options: ['planet', 'blend', 'open'],
        correct: 'open',
      },
      { id: 'wrap', kind: 'read', path: 'both' },
    ],
  },
  {
    id: 'exo-planet',
    minutes: { intro: 20, advanced: 25 },
    level: 'intro',
    tags: ['exoplanets', 'observing'],
    steps: [
      { id: 'intro', kind: 'read', path: 'both' },
      {
        id: 'predict-binary',
        kind: 'choose',
        path: 'both',
        options: ['secondary', 'alternate', 'vshape', 'all'],
        correct: null,
      },
      {
        id: 'open',
        kind: 'do',
        path: 'both',
        go: { open: 'hd209458' },
        check: { kind: 'opened', target: 'hd209458' },
      },
      {
        id: 'odd-even',
        kind: 'choose',
        path: 'both',
        show: 'oddEven',
        target: 'hd209458',
        options: ['equal', 'different'],
        correct: { answer: 'oddEven' },
      },
      {
        id: 'secondary',
        kind: 'choose',
        path: 'both',
        show: 'secondary',
        target: 'hd209458',
        options: ['none', 'dip'],
        correct: { answer: 'secondary' },
      },
      {
        id: 'blend',
        kind: 'answer',
        path: 'advanced',
        expect: { answer: 'blendLimit', tolerance: 0.0002 },
      },
      {
        id: 'simulation',
        kind: 'answer',
        path: 'both',
        show: 'simulation',
        expect: { answer: 'simulationRadiusRatio', tolerance: 0.001 },
      },
      {
        id: 'mass',
        kind: 'choose',
        path: 'both',
        options: ['transit', 'rv', 'depth'],
        correct: 'rv',
      },
      {
        id: 'wrap',
        kind: 'read',
        path: 'both',
        after: 'predict-binary',
        show: 'vetted',
      },
    ],
  },
];

export { PATHS, stepsOn } from './core.js';

/** The targets each answer reads, beyond the step's own. */
export const NEEDS = {
  qualityDropped: ['hd209458'],
  crowdsap: ['kepler13-sap'],
  dilution: ['kepler13-sap'],
  radiusRatioIfB: ['kepler13-sap'],
  depthRatio: ['kepler13-sap', 'kepler13-pdcsap'],
};

/**
 * The panels of numbers a step shows (`show`), each computed from the data or
 * adopted and named: `needs` are the targets it reads (or a function of the
 * step), `rows` its label and value pairs, `links` any links under it. `h` is
 * the runner's: its translator `t`, number formats `fmt` and `ppm`, and
 * `target`, a target's name.
 */
export const SHOWS = {
  crowding: {
    needs: ['kepler13-sap'],
    rows: (c, step, h) => [
      [h.t('gd.show.crowdHd'), h.fmt(ADOPTED.hd209458.crowdsap.value)],
      [
        h.t('gd.show.crowdK13'),
        h.fmt(c.pack('kepler13-sap')?.crowding?.crowdsap),
      ],
      [h.t('gd.show.yourShare'), h.chose(step.after) ?? '—'],
      [h.t('gd.show.shareA'), h.fmt(ANSWERS.targetShare(c))],
    ],
  },
  stellarRadius: {
    rows: (c, step, h) =>
      [
        ADOPTED.hd209458.stellarRadius,
        ADOPTED.hd209458.stellarRadiusTorres,
      ].map((r, i) => [
        h.t(i ? 'gd.show.radiusB' : 'gd.show.radiusA'),
        `${h.fmt(r.value)} ± ${h.fmt(r.sigma)} R☉ (${r.ref})`,
      ]),
  },
  // The reader's own fit, read from the ledger, against the star's two radii.
  myFit: {
    rows: (c, step, h) => {
      const k = c.quantity('choose-fit', 'k');
      const sigma = c.quantity('choose-fit', 'kSigma');
      const { stellarRadius: a, stellarRadiusTorres: b } = ADOPTED.hd209458;
      if (k === null || sigma === null)
        return [[h.t('gd.show.myK'), h.t('gd.show.notFitted')]];
      const rp = r => `${h.fmt(k * r.value * RSUN_PER_RJUP)} RJ`;
      return [
        [
          h.t('gd.show.myK'),
          `${h.fmt(k)} ± ${h.fmt(sigma)} (${h.fmt((100 * sigma) / k)} %)`,
        ],
        [h.t('gd.show.myRp'), `${h.fmt(c.quantity('star-radius', 'Rp'))} RJ`],
        [h.t('gd.show.rpEach'), `${rp(a)}; ${rp(b)}`],
        [
          h.t('gd.show.starsApart'),
          `${h.fmt((200 * Math.abs(a.value - b.value)) / (a.value + b.value))} %`,
        ],
      ];
    },
  },
  vshape: {
    rows: (c, step, h) => {
      const v = VSHAPE_RESULT;
      const planet = p =>
        h.t('gd.show.vPlanet', {
          k: h.fmt(p.k),
          b: h.fmt(p.b),
          aRs: h.fmt(p.aRs),
        });
      return [
        [h.t('gd.show.vA'), planet(VSHAPE.a)],
        [h.t('gd.show.vB'), planet(VSHAPE.b)],
        [
          h.t('gd.show.vDepth'),
          h.t('gd.show.vDepthIs', {
            a: h.ppm(v.depthA),
            b: h.ppm(v.depthB),
          }),
        ],
        [
          h.t('gd.show.vMax'),
          h.t('gd.show.vMaxPpm', { value: h.ppm(v.maxDiffPpm * 1e-6) }),
        ],
        [h.t('gd.show.vChi'), h.fmt(v.chi2All)],
      ];
    },
  },
  depths: {
    needs: ['kepler13-sap', 'kepler13-pdcsap'],
    rows: (c, step, h) => {
      const P = periodOf('kepler13');
      return [
        ...['kepler13-sap', 'kepler13-pdcsap'].map(target => {
          const d = transitOf(c, target, P)?.depth;
          return [
            h.t('gd.show.depthOf', { target: h.target(target) }),
            d
              ? h.t('gd.show.ppm', {
                  value: h.ppm(d.depth),
                  error: h.ppm(d.error),
                })
              : h.t('gd.show.notOpened'),
          ];
        }),
        [
          h.t('gd.show.period'),
          `${h.fmt(P)} d (${ADOPTED.kepler13.period.ref})`,
        ],
      ];
    },
  },
  // The published analyses, with the reader's own diluted fit on top of them.
  published: {
    rows: (c, step, h) => [
      [h.t('gd.show.yourFit'), h.fmt(c.quantity('fit-diluted', 'k'))],
      ...ADOPTED.kepler13.published.map(p => [
        p.ref,
        h.t('gd.show.published', {
          k: h.fmt(p.radiusRatio),
          rs: h.fmt(p.stellarRadius),
          rp: h.fmt(p.planetRadius),
        }),
      ]),
    ],
  },
  oddEven: {
    needs: step => [step.target],
    rows: (c, step, h) => {
      const r = transitOf(c, step.target, periodOf(step.target));
      if (!r?.oddEven)
        return [
          [
            h.t('gd.show.depthOf', { target: h.target(step.target) }),
            h.t('gd.show.notOpened'),
          ],
        ];
      const oe = r.oddEven;
      const ppm = d =>
        h.t('gd.show.ppm', { value: h.ppm(d.depth), error: h.ppm(d.error) });
      return [
        [h.t('gd.show.odd'), ppm(oe.odd)],
        [h.t('gd.show.even'), ppm(oe.even)],
        [h.t('gd.show.apart'), h.fmt(oe.sigmas)],
        [h.t('gd.show.epoch'), `${h.fmt(r.epoch)} (BTJD)`],
      ];
    },
  },
  secondary: {
    needs: step => [step.target],
    rows: (c, step, h) => {
      const r = transitOf(c, step.target, periodOf(step.target));
      if (!r?.secondary)
        return [
          [
            h.t('gd.show.depthOf', { target: h.target(step.target) }),
            h.t('gd.show.notOpened'),
          ],
        ];
      const ppm = d =>
        h.t('gd.show.ppm', { value: h.ppm(d.depth), error: h.ppm(d.error) });
      return [
        [h.t('gd.show.primary'), ppm(r.depth)],
        [h.t('gd.show.secondary'), ppm(r.secondary)],
        [
          h.t('gd.show.significance'),
          h.fmt(r.secondary.depth / r.secondary.error),
        ],
        [h.t('gd.show.epoch'), `${h.fmt(r.epoch)} (BTJD)`],
      ];
    },
  },
  // The transits in the reader's own fold (the adopted period if the fold
  // step was not passed), beside what the reader estimated by eye.
  count: {
    needs: ['hd209458'],
    rows: (c, step, h) => {
      const r = transitOf(
        c,
        'hd209458',
        c.quantity('fold', 'period') ?? periodOf('hd209458')
      );
      return [
        [h.t('gd.show.yourCount'), h.chose(step.after) ?? '—'],
        [
          h.t('gd.show.count'),
          r ? String(r.depth.cycles) : h.t('gd.show.notOpened'),
        ],
      ];
    },
  },
  // What the two tests found on HD 209458, beside what the reader predicted
  // would give a binary away. Neither says what counts: the reader has.
  vetted: {
    needs: ['hd209458'],
    rows: (c, step, h) => {
      const r = transitOf(c, 'hd209458', periodOf('hd209458'));
      const sigmas = x => (x ? h.fmt(x) : h.t('gd.show.notOpened'));
      return [
        [h.t('gd.show.yourSign'), h.chose(step.after) ?? '—'],
        [h.t('gd.show.vettedOdd'), sigmas(r?.oddEven?.sigmas)],
        [
          h.t('gd.show.vettedSecondary'),
          sigmas(r?.secondary && r.secondary.depth / r.secondary.error),
        ],
      ];
    },
  },
  simulation: {
    rows: (c, step, h) => [
      [h.t('gd.show.simStar'), `${h.fmt(ADOPTED.simulation.stellarRadius)} R☉`],
      [
        h.t('gd.show.simPlanet'),
        `${h.fmt(ADOPTED.simulation.planetRadius)} RJ`,
      ],
      [h.t('gd.show.rsunRjup'), h.fmt(RSUN_PER_RJUP)],
    ],
    links: (step, h) => [
      {
        href: `../#investigation=${encodeURIComponent(ADOPTED.simulation.lesson)}`,
        text: h.t('gd.show.simLink'),
      },
    ],
  },
};

/** The suite, as js/observatory/guides/suites.js loads it. */
export const SUITE = {
  id: 'exoplanet',
  GUIDES,
  TARGETS,
  ANSWERS,
  CORRECT,
  NEEDS,
  SHOWS,
  messages: async () => {
    const [en, es] = await Promise.all([
      import('../../i18n/en.exoplanet.js'),
      import('../../i18n/es.exoplanet.js'),
    ]);
    return { en: en.EN_EXOPLANET, es: es.ES_EXOPLANET };
  },
};
