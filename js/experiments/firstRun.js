// =============================================================================
// The first run of each laboratory on /experiments/
// -----------------------------------------------------------------------------
// Each sweepable laboratory (js/experiments/sweep.js) opens on one experiment
// that is already set up: the setting it varies, the values, the length, one
// seed and the one measurement that shows something in it. The numbers are
// inside the laboratory's own SWEEPABLE range (tests/experimentFirstRun.test.js
// holds them to it, prices each on both device profiles and runs one), so
// pressing Run on a fresh page always works.
//
// The measurement is a run-long average, as every one the page offers is, and
// each laboratory's look-for line says so where it matters: a mean speed is
// not the speed after a flyby. The outcome of a pass (survived, ejected, the
// deflection) is read by the lessons' own sweeps (js/experiments/binarySweep.js
// and assistSweep.js), not by this page.
//
// The page reads `?lab=<scenario id>` once, so a lesson or the Library can
// open a laboratory on its question.
// =============================================================================

/** What every first run shares: one seed, evenly spaced, no second setting. */
export const FIRST_RUN_COMMON = Object.freeze({
  seeds: 1,
  seedBase: 'run',
  frameRate: 60,
  spacing: 'even',
});

/**
 * One first run per sweepable laboratory, by scenario id.
 *
 * - binary-planet-lab: 0.05 to 0.4 separations of the 0.02 to 0.45 allowed;
 *   about two binary periods a trial.
 * - circumbinary-planet-lab: 2 to 5 separations of the 1.5 to 10 allowed; a
 *   planet out here takes a long time to go round, so the trial is longer.
 * - gravity-assist-lab: impact parameter from -90 to 90 (the sign is the side
 *   of the planet), the two ends of the lesson's own sweep.
 * - gravity-assist-heliocentric: 10 to 40, on one side, because the
 *   heliocentric scene places no probe once the impact parameter reaches its
 *   45-unit gate. Its trial is 300 units long: the pass is over well inside
 *   that, and at the finest integration step it offers the trial still keeps
 *   fewer samples than a low-end device allows (4000), which the guided
 *   check on that page needs.
 */
export const FIRST_RUNS = Object.freeze({
  'binary-planet-lab': {
    parameter: 'binary_lab_planet_a',
    from: 0.05,
    to: 0.4,
    count: 8,
    duration: 10000,
    metric: 'distance_to_primary',
  },
  'circumbinary-planet-lab': {
    parameter: 'binary_lab_planet_a',
    from: 2,
    to: 5,
    count: 7,
    duration: 60000,
    metric: 'distance_to_primary',
  },
  'gravity-assist-lab': {
    parameter: 'assist_impact_parameter',
    from: -90,
    to: 90,
    count: 8,
    duration: 26000,
    metric: 'speed',
  },
  'gravity-assist-heliocentric': {
    parameter: 'assist_impact_parameter',
    from: 10,
    to: 40,
    count: 7,
    duration: 300,
    metric: 'speed',
  },
});

/**
 * The laboratory an address names, `?lab=binary-planet-lab`.
 * @param {string} search - location.search
 * @returns {?string} A scenario id with a first run, or null
 */
export function labFromSearch(search) {
  const id = new URLSearchParams(search).get('lab');
  return Object.hasOwn(FIRST_RUNS, id) ? id : null;
}
