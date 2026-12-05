// =============================================================================
// Investigations: the guided lessons, all ten at once
// -----------------------------------------------------------------------------
// The lessons themselves live one per file in ./investigations/, and the
// application loads them one at a time through ./investigations/registry.js.
// This module is the other door: it imports all ten statically and hands back
// the whole catalog, synchronously.
//
// That path exists for the callers that genuinely need every lesson in hand and
// cannot await anything:
//
//   js/answerKey.js                    reads every question, answer, tolerance
//                                      and explanation out of the steps
//   tools/build-instructor-materials.js  renders ten PDFs at build time
//   tests/                             assert across the whole catalog
//
// Nothing on the start-up path imports this file, and nothing in the running
// application should: importing it is asking for 225KB of lesson text. The
// browser draws its cards from the manifest and the panel loads the one lesson
// a student actually opened.
//
// A step is one screen in the panel. The shapes:
//
//   read      explanation, optionally with a scenario to set up
//   predict   commit to an outcome *before* running it: the point is the
//             commitment, so these are always recorded even when wrong
//   explore   free play, with a checklist of things to try
//   measure   record numbers read off the live probe
//   question  short answer, multiple choice, or numeric with a tolerance
//
// `setup` is a declarative state the engine applies through the same code path
// as a shared link, which means every step of every lesson is also a link that
// can be handed out on its own.
//
// On predict steps: interactive simulations only produce a measurable learning
// gain when the student commits to an answer first. Without that, they watch,
// see whatever happens, and remember having known it all along. Predict steps
// are therefore never optional and never graded on correctness.
//
// Two fields exist for the lesson browser rather than for the lesson:
//
//   thumbnail  the capture of the scenario the lesson opens in, borrowed from
//              images/scenarios/. Not a separate render: a card that shows the
//              system a student is about to be dropped into is telling the
//              truth, and it stays true when `npm run thumbnails` reruns.
//   series     lessons that build on each other. The position within a series
//              is derived from the order of INVESTIGATIONS, not written down,
//              so inserting a lesson renumbers the sequence by itself.
// =============================================================================

import KEPLER from './investigations/keplers-laws.js';
import RETROGRADE from './investigations/retrograde-motion.js';
import TRANSITS from './investigations/transit-photometry.js';
import ENERGY from './investigations/orbital-energy.js';
import WEIGHING from './investigations/weighing-stars.js';
import BLACK_HOLES from './investigations/black-holes.js';
import RADIAL_VELOCITY from './investigations/radial-velocity.js';
import GOLDILOCKS from './investigations/goldilocks-question.js';
import DARK_MATTER from './investigations/missing-mass.js';
import TIDES from './investigations/tides.js';
import BUTTERFLY from './investigations/butterfly-effect.js';
import RESONANCE from './investigations/when-orbits-lock.js';
import POWER_LAW from './investigations/power-law-gravity.js';
import DETECT_THIS_PLANET from './investigations/detect-this-planet.js';
import DESIGN_THE_SCHEDULE from './investigations/design-the-schedule.js';
import BINARY_PLANETS from './investigations/binary-star-planets.js';
import GRAVITY_ASSIST from './investigations/gravity-assist.js';
import HOHMANN_TRANSFER from './investigations/hohmann-transfer.js';
import LAGRANGE_POINTS from './investigations/lagrange-points.js';
import WHAT_IS_A_GRAVITATIONAL_WAVE from './investigations/what-is-a-gravitational-wave.js';
import LISTENING_TO_SPACETIME from './investigations/listening-to-spacetime.js';
import A_UNIVERSE_OF_STARS from './investigations/a-universe-of-stars.js';
import LIVES_OF_STARS from './investigations/lives-of-stars.js';
import TWELVE_NIGHTS from './investigations/twelve-nights.js';
import COLOR_AND_TEMPERATURE from './investigations/color-and-temperature.js';
import THE_TURNING_SKY from './investigations/the-turning-sky.js';
import THE_SUN_THROUGH_THE_YEAR from './investigations/the-sun-through-the-year.js';
import PHASES_AND_ECLIPSES from './investigations/phases-and-eclipses.js';
import WANDERERS_ON_THE_SKY from './investigations/wanderers-on-the-sky.js';
import PLAN_A_NIGHT from './investigations/plan-a-night.js';
import LINES_AND_MOTION from './investigations/lines-and-motion.js';
import WHAT_A_SPECTRUM_IS_MADE_OF from './investigations/what-a-spectrum-is-made-of.js';
import THE_SUNS_MOTION from './investigations/the-suns-motion.js';
import THE_ROTATING_DISK from './investigations/the-rotating-disk.js';
import CLUSTER_MEMBERSHIP from './investigations/cluster-membership.js';
import INTEGRATORS_IN_PRACTICE from './investigations/integrators-in-practice.js';
import EXTENDING_AN_EXPERIMENT from './investigations/extending-an-experiment.js';
import REFITTING_A_TRANSIT from './investigations/refitting-a-transit.js';
import TWO_PERIODOGRAMS from './investigations/two-periodograms.js';
import SAMPLING_A_POSTERIOR from './investigations/sampling-a-posterior.js';
import MEASUREMENT_LESSONS from './investigations/measurement-sequence.js';
import SATELLITE_LESSONS from './investigations/satellite-sequence.js';
import WHY_RINGS from './investigations/why-rings.js';
import ATMOSPHERE_LESSONS from './investigations/atmosphere-sequence.js';
import PLANETS_LESSONS from './investigations/planets-sequence.js';
import EXPOSURE_LESSONS from './investigations/exposure-sequence.js';
import STRATEGY_LESSONS from './investigations/strategy-sequence.js';
import BINARIES_LESSONS from './investigations/binaries-sequence.js';
import CLUSTER_LESSONS from './investigations/cluster-sequence.js';
import MASSES_LESSONS from './investigations/binary-masses-sequence.js';
import ACTIVITY_LESSONS from './investigations/stellar-activity-sequence.js';
import REMNANTS_LESSONS from './investigations/remnants-sequence.js';
import VETTING_LESSONS from './investigations/vetting-sequence.js';
import IMAGING_LESSONS from './investigations/imaging-sequence.js';
import JOINT_LESSONS from './investigations/joint-sequence.js';
import OCCURRENCE_LESSONS from './investigations/occurrence-sequence.js';
import GAIA_LESSONS from './investigations/gaia-sequence.js';
import VARIABLES_II_LESSONS from './investigations/variables-ii-sequence.js';
import STELLAR_LESSONS from './investigations/stellar-sequence.js';
import EXOPLANET_LESSONS from './investigations/exoplanet-sequence.js';
import TTV_LESSONS from './investigations/ttv-sequence.js';
import SURVEY_LESSONS from './investigations/survey-sequence.js';
import OBSERVING_LESSONS from './investigations/observing-sequence.js';
import TELESCOPE_LESSONS from './investigations/telescope-sequence.js';
import SPECTROGRAPH_LESSONS from './investigations/spectrograph-sequence.js';
import SATURATED_STAR_LESSONS from './investigations/saturated-star-sequence.js';
import PHOTCAL_LESSONS from './investigations/photometric-calibration-sequence.js';
import { gradedSteps, positionIn } from './investigations/catalog.js';
import { SUMMARIES } from './investigations/summaries.js';
import INSIDE_A_STAR from './investigations/inside-a-star.js';
import SCALING_THE_MAIN_SEQUENCE from './investigations/scaling-the-main-sequence.js';
import THE_LIMIT from './investigations/the-limit.js';
import THE_EXPANDING_UNIVERSE from './investigations/the-expanding-universe.js';
import STANDARD_CANDLES from './investigations/standard-candles.js';
import THE_SHAPE_OF_EXPANSION from './investigations/the-shape-of-expansion.js';
import WHERE_GALAXIES_LIVE from './investigations/where-galaxies-live.js';
import WHAT_A_CCD_RECORDS from './investigations/what-a-ccd-records.js';
import SIGNAL_NOISE_AND_EXPOSURE from './investigations/signal-noise-and-exposure.js';
import A_VARIABLE_STAR_FROM_FRAMES from './investigations/a-variable-star-from-frames.js';
import THE_BEAT_OF_A_STAR from './investigations/the-beat-of-a-star.js';
import LEAVITTS_LAW from './investigations/leavitts-law.js';
import THE_FIRST_RUNG from './investigations/the-first-rung.js';
import WHICH_KIND_OF_VARIABLE from './investigations/which-kind-of-variable.js';
import BENDING_LIGHT from './investigations/bending-light.js';
import EINSTEIN_RINGS_AND_ARCS from './investigations/einstein-rings-and-arcs.js';
import A_LENS_PASSING_BY from './investigations/a-lens-passing-by.js';
import WHO_GETS_COUNTED from './investigations/who-gets-counted.js';
import WHY_THE_BRIGHT_ONES_WIN from './investigations/why-the-bright-ones-win.js';
import THE_COMPLETENESS_CURVE from './investigations/the-completeness-curve.js';

// Order matters: the browser lists them in this order, and the three exoplanet
// lessons form a sequence. Shadows measures a radius, Tug measures a mass and
// turns the pair into a density, and Goldilocks asks what that buys. Each still
// stands alone, but a student working straight down the list meets them in the
// order the inference chain is actually built.
//
// The Missing Mass sits after all of them. It belongs to no sequence, it is
// half the length of the others, and it uses an instrument none of them touch,
// so it reads as what it is: a short, self-contained argument at the end.
//
// This array and MANIFEST in ./investigations/manifest.js are the same order,
// and a test holds them to it: the browser reads one and the build reads the
// other, and a catalog that disagreed with itself would renumber a series in
// one place and not the other.
export const INVESTIGATIONS = [
  KEPLER,
  RETROGRADE,
  TRANSITS,
  ENERGY,
  WEIGHING,
  BLACK_HOLES,
  RADIAL_VELOCITY,
  GOLDILOCKS,
  DARK_MATTER,
  TIDES,
  BUTTERFLY,
  RESONANCE,
  DETECT_THIS_PLANET,
  DESIGN_THE_SCHEDULE,
  BINARY_PLANETS,
  GRAVITY_ASSIST,
  HOHMANN_TRANSFER,
  LAGRANGE_POINTS,
  // The beginner half of the gravitational-wave pair, and it comes first:
  // Listening to Spacetime assumes the question this one answers.
  WHAT_IS_A_GRAVITATIONAL_WAVE,
  LISTENING_TO_SPACETIME,
  A_UNIVERSE_OF_STARS,
  LIVES_OF_STARS,
  TWELVE_NIGHTS,
  // The force law itself, after the lessons that assume it. Kepler's laws are
  // the thing this one takes apart, so it cannot come before them.
  POWER_LAW,
  COLOR_AND_TEMPERATURE,
  THE_TURNING_SKY,
  THE_SUN_THROUGH_THE_YEAR,
  PHASES_AND_ECLIPSES,
  WANDERERS_ON_THE_SKY,
  PLAN_A_NIGHT,
  LINES_AND_MOTION,
  WHAT_A_SPECTRUM_IS_MADE_OF,
  THE_SUNS_MOTION,
  THE_ROTATING_DISK,
  CLUSTER_MEMBERSHIP,
  INSIDE_A_STAR,
  SCALING_THE_MAIN_SEQUENCE,
  THE_LIMIT,
  THE_EXPANDING_UNIVERSE,
  STANDARD_CANDLES,
  THE_SHAPE_OF_EXPANSION,
  WHERE_GALAXIES_LIVE,
  WHAT_A_CCD_RECORDS,
  SIGNAL_NOISE_AND_EXPOSURE,
  A_VARIABLE_STAR_FROM_FRAMES,
  THE_BEAT_OF_A_STAR,
  LEAVITTS_LAW,
  THE_FIRST_RUNG,
  WHICH_KIND_OF_VARIABLE,
  BENDING_LIGHT,
  EINSTEIN_RINGS_AND_ARCS,
  A_LENS_PASSING_BY,
  WHO_GETS_COUNTED,
  WHY_THE_BRIGHT_ONES_WIN,
  THE_COMPLETENESS_CURVE,
  INTEGRATORS_IN_PRACTICE,
  EXTENDING_AN_EXPERIMENT,
  REFITTING_A_TRANSIT,
  TWO_PERIODOGRAMS,
  SAMPLING_A_POSTERIOR,
  ...MEASUREMENT_LESSONS,
  // Why Rings? has a file of its own (the shared satellite file is at its line ceiling) and keeps its place, second.
  ...SATELLITE_LESSONS.slice(0, 1),
  WHY_RINGS,
  ...SATELLITE_LESSONS.slice(1),
  ...ATMOSPHERE_LESSONS,
  ...PLANETS_LESSONS,
  ...TELESCOPE_LESSONS,
  ...SPECTROGRAPH_LESSONS,
  ...SATURATED_STAR_LESSONS,
  ...PHOTCAL_LESSONS,
  ...EXPOSURE_LESSONS,
  ...STRATEGY_LESSONS,
  ...BINARIES_LESSONS,
  ...CLUSTER_LESSONS,
  ...MASSES_LESSONS,
  ...ACTIVITY_LESSONS,
  ...REMNANTS_LESSONS,
  ...VETTING_LESSONS,
  ...IMAGING_LESSONS,
  ...JOINT_LESSONS,
  ...OCCURRENCE_LESSONS,
  ...GAIA_LESSONS,
  ...VARIABLES_II_LESSONS,
  ...TTV_LESSONS,
  ...SURVEY_LESSONS,
  ...OBSERVING_LESSONS,
  ...STELLAR_LESSONS,
  ...EXOPLANET_LESSONS,
];

// The lessons carry no card summary; it is written once in summaries.js and
// attached here for the build tools and tests that read lessons statically.
for (const inv of INVESTIGATIONS) inv.summary = SUMMARIES[inv.id];

/**
 * Find an investigation by id.
 * @param {string} id - Investigation id
 * @returns {Object|undefined} The investigation
 */
export const getInvestigation = id => INVESTIGATIONS.find(i => i.id === id);

/**
 * Where a lesson sits in its series, if it belongs to one.
 *
 * Bound to the full catalog here, and to the manifest in the registry. Both
 * are the same list in the same order, and a test holds them to that.
 *
 * @param {Object} inv - Investigation
 * @returns {{label: string, index: number, of: number}|null} Position, or null
 */
export const seriesPosition = inv => positionIn(INVESTIGATIONS, inv);

// A pure function of one lesson's steps; shared with the registry so the panel
// and the answer key count the same steps as graded.
export { gradedSteps };
