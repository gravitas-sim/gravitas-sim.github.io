// =============================================================================
// What an exoplanet observation actually measures
// -----------------------------------------------------------------------------
// The physics behind the radial-velocity and astrometry instruments, kept out of
// the drawing code so that a live panel, a lesson widget, a characterization
// summary and a test all compute the same number.
//
// Every constant here is imported from js/constants.js. There is one G in this
// project; a second copy that disagreed in the fourth digit would be a lesson
// quietly teaching the wrong answer.
// =============================================================================

import {
  G_SI,
  SOLAR_MASS_KG,
  JUPITER_MASS_KG,
  JUPITER_RADIUS_M,
  EARTH_MASS_KG,
  EARTH_RADIUS_M,
  SECONDS_PER_DAY,
  ARCSEC_PER_RADIAN,
} from './constants.js';

// The one definition of the radial-velocity semi-amplitude K: exactly half the
// peak-to-peak of v = gamma + K [cos(nu + omega) + e cos(omega)], at every e
// and omega, in two equivalent forms. A sampled (max - min) / 2 only
// approximates it (a lower bound, biased up by noise): halfRangeOfSeries.

/** K = 2 pi a1 sin i / (P sqrt(1 - e^2)), a1 the star's own semi-major axis. */
export function rvSemiAmplitudeFromAxis(aStar, period, sinI, e) {
  return (2 * Math.PI * aStar * sinI) / (period * Math.sqrt(1 - e * e));
}

/** The same K from the masses (in the units of G) and the period. */
export function rvSemiAmplitudeFromMasses(G, period, mStar, mPlanet, sinI, e) {
  const scale = Math.cbrt((2 * Math.PI * G) / period);
  const total = Math.pow(mStar + mPlanet, 2 / 3);
  return (scale * (mPlanet * sinI)) / total / Math.sqrt(1 - e * e);
}

/**
 * Radial-velocity semi-amplitude of a star pulled by one companion.
 *
 * K is the *semi*-amplitude: half the peak-to-peak swing, not the whole range.
 * Conflating the two is the commonest way to be a factor of two wrong.
 *
 *   K = (2 pi G / P)^(1/3) * (M_p sin i) / (M_star + M_p)^(2/3) / sqrt(1 - e^2)
 *
 * @param {object} params - System parameters
 * @param {number} params.starMassSolar - Stellar mass in solar masses
 * @param {number} params.planetMassJupiter - Planet mass in Jupiter masses
 * @param {number} params.periodDays - Orbital period in days
 * @param {number} [params.inclinationDeg] - Inclination, 90 = edge-on
 * @param {number} [params.eccentricity] - Orbital eccentricity
 * @returns {number} Semi-amplitude in m/s, or NaN if the inputs are unphysical
 */
export function radialVelocitySemiAmplitude({
  starMassSolar,
  planetMassJupiter,
  periodDays,
  inclinationDeg = 90,
  eccentricity = 0,
}) {
  const P = Number(periodDays) * SECONDS_PER_DAY;
  const mStar = Number(starMassSolar) * SOLAR_MASS_KG;
  const mPlanet = Number(planetMassJupiter) * JUPITER_MASS_KG;
  const e = Number(eccentricity) || 0;
  if (!(P > 0) || !(mStar > 0) || !(mPlanet >= 0) || e < 0 || e >= 1)
    return NaN;

  const sinI = Math.sin((Number(inclinationDeg) * Math.PI) / 180);
  return rvSemiAmplitudeFromMasses(G_SI, P, mStar, mPlanet, sinI, e);
}

/**
 * How far the star itself orbits the barycenter.
 *
 * The same center-of-mass rule the Weighing the Stars lesson teaches for two
 * stars, applied to a star and a planet: each body's distance from the
 * barycenter is the separation times the *other* body's share of the mass.
 *
 * @param {object} params - System parameters
 * @param {number} params.semiMajorAU - Relative semi-major axis in AU
 * @param {number} params.starMassSolar - Stellar mass in solar masses
 * @param {number} params.planetMassJupiter - Planet mass in Jupiter masses
 * @returns {number} The star's own semi-major axis, in AU
 */
export function stellarReflexSemimajorAxis({
  semiMajorAU,
  starMassSolar,
  planetMassJupiter,
}) {
  const mStar = Number(starMassSolar) * SOLAR_MASS_KG;
  const mPlanet = Number(planetMassJupiter) * JUPITER_MASS_KG;
  const total = mStar + mPlanet;
  if (!(total > 0)) return NaN;
  return (Number(semiMajorAU) * mPlanet) / total;
}

/**
 * The planet's own semi-major axis about the barycenter, for completeness.
 *
 * @param {object} params - Same shape as stellarReflexSemimajorAxis
 * @returns {number} The planet's semi-major axis about the barycenter, in AU
 */
export function planetSemimajorAxisAboutBarycenter({
  semiMajorAU,
  starMassSolar,
  planetMassJupiter,
}) {
  const mStar = Number(starMassSolar) * SOLAR_MASS_KG;
  const mPlanet = Number(planetMassJupiter) * JUPITER_MASS_KG;
  const total = mStar + mPlanet;
  if (!(total > 0)) return NaN;
  return (Number(semiMajorAU) * mStar) / total;
}

/**
 * Angular size of the star's reflex orbit, as seen from a given distance.
 *
 * One AU seen from one parsec subtends one arcsecond, by the definition of the
 * parsec, so this is a division rather than a trigonometric identity.
 *
 * Distance changes the *angle*, never the physical orbit. Keeping those two
 * apart is the whole point of the astrometry panel.
 *
 * @param {object} params - Reflex orbit and distance
 * @param {number} params.starReflexAU - The star's semi-major axis in AU
 * @param {number} params.distancePc - System distance in parsecs
 * @returns {{arcsec: number, mas: number, microarcsec: number}} The signature
 */
export function astrometricSignature({ starReflexAU, distancePc }) {
  const d = Number(distancePc);
  if (!(d > 0)) return { arcsec: NaN, mas: NaN, microarcsec: NaN };
  const arcsec = Number(starReflexAU) / d;
  return { arcsec, mas: arcsec * 1e3, microarcsec: arcsec * 1e6 };
}

/**
 * Format an angular signature at whichever unit keeps the number legible.
 *
 * 0.63 microarcseconds is a quantity a student can hold; 0.00000063 arcseconds
 * is the same quantity written so it cannot be read.
 *
 * @param {number} arcsec - Angle in arcseconds
 * @returns {{value: number, unit: string}} Value and unit symbol
 */
export function chooseAngularUnit(arcsec) {
  const a = Math.abs(Number(arcsec));
  if (!Number.isFinite(a) || a === 0) return { value: 0, unit: 'arcsec' };
  if (a >= 1) return { value: arcsec, unit: 'arcsec' };
  if (a >= 1e-3) return { value: arcsec * 1e3, unit: 'mas' };
  return { value: arcsec * 1e6, unit: 'µas' };
}

/**
 * Bulk density of a planet from its mass and radius.
 *
 * Bulk density is a clue, not an interior. Several mixtures of rock, iron, water
 * and gas can land on the same number, which is why every student-facing string
 * built from this says "consistent with" and never "is made of".
 *
 * @param {object} params - Mass and radius, in either Earth or Jupiter units
 * @param {number} [params.massEarth] - Mass in Earth masses
 * @param {number} [params.radiusEarth] - Radius in Earth radii
 * @param {number} [params.massJupiter] - Mass in Jupiter masses
 * @param {number} [params.radiusJupiter] - Radius in Jupiter radii
 * @returns {{gramsPerCm3: number, relativeToEarth: number}} Density
 */
export function planetBulkDensity({
  massEarth,
  radiusEarth,
  massJupiter,
  radiusJupiter,
}) {
  let massKg;
  let radiusM;
  if (massJupiter !== undefined && radiusJupiter !== undefined) {
    massKg = Number(massJupiter) * JUPITER_MASS_KG;
    radiusM = Number(radiusJupiter) * JUPITER_RADIUS_M;
  } else {
    massKg = Number(massEarth) * EARTH_MASS_KG;
    radiusM = Number(radiusEarth) * EARTH_RADIUS_M;
  }
  if (!(massKg > 0) || !(radiusM > 0)) {
    return { gramsPerCm3: NaN, relativeToEarth: NaN };
  }
  const volumeM3 = (4 / 3) * Math.PI * radiusM ** 3;
  const kgPerM3 = massKg / volumeM3;
  const earthVolume = (4 / 3) * Math.PI * EARTH_RADIUS_M ** 3;
  const earthDensity = EARTH_MASS_KG / earthVolume;
  return {
    gramsPerCm3: kgPerM3 / 1000,
    relativeToEarth: kgPerM3 / earthDensity,
  };
}

/**
 * Mass ratio of companion to primary, both in solar masses.
 *
 * @param {number} companionSolar - Companion mass in solar masses
 * @param {number} primarySolar - Primary mass in solar masses
 * @returns {number} The ratio
 */
export const massRatio = (companionSolar, primarySolar) =>
  Number(companionSolar) / Number(primarySolar);

/**
 * Minimum mass implied by a measured K, the quantity RV alone can deliver.
 *
 * Solves the single-companion Keplerian semi-amplitude relation exactly for the
 * edge-on companion mass, whatever its size: the answer is the mass that
 * reproduces K at sin i = 1, and the actual mass is at least this large. It is
 * only approximately M sin i away from the small-companion limit, because that
 * identification assumes the companion adds a negligible part of the total
 * mass. A transit is what turns the floor into a value, by pinning sin i near 1.
 *
 * With q = M_p / M_star the relation reads q / (1 + q)^(2/3) = c, where c is
 * built from K, P, e and M_star alone. The left side is increasing and concave,
 * so a Newton iteration started at the lower bound max(c, c^3) climbs to the
 * root monotonically; it stops on a relative residual of 1e-14 and is capped at
 * 100 steps, so the cost is bounded and the result deterministic. q from 1e-5
 * to well past 1e3 converges in a handful of steps.
 *
 * Invalid input returns NaN: K that is negative or not finite, a period or
 * stellar mass that is not a positive finite number, an eccentricity that is
 * not finite or is outside [0, 1) (a missing eccentricity means 0), and a
 * result too large to represent. K = 0 returns 0.
 *
 * @param {object} params - Measurement and known quantities
 * @param {number} params.semiAmplitudeMs - Measured K in m/s
 * @param {number} params.starMassSolar - Stellar mass in solar masses
 * @param {number} params.periodDays - Orbital period in days
 * @param {number} [params.eccentricity] - Orbital eccentricity
 * @returns {number} Edge-on (minimum) companion mass in Jupiter masses
 */
export function minimumPlanetMass({
  semiAmplitudeMs,
  starMassSolar,
  periodDays,
  eccentricity = 0,
}) {
  const K = Number(semiAmplitudeMs);
  const P = Number(periodDays) * SECONDS_PER_DAY;
  const mStar = Number(starMassSolar) * SOLAR_MASS_KG;
  const e = eccentricity === null ? 0 : Number(eccentricity);
  if (
    !(K >= 0 && Number.isFinite(K)) ||
    !(P > 0 && Number.isFinite(P)) ||
    !(mStar > 0 && Number.isFinite(mStar)) ||
    !(e >= 0 && e < 1)
  ) {
    return NaN;
  }
  if (K === 0) return 0;

  // q / (1 + q)^(2/3) = c
  const scale = Math.cbrt((2 * Math.PI * G_SI) / P);
  const c = (K * Math.sqrt(1 - e * e)) / (scale * Math.cbrt(mStar));
  if (!Number.isFinite(c) || !(c > 0)) return NaN;

  const g = q => q / Math.pow(1 + q, 2 / 3);
  // g(q) <= q, and g(q) <= q^(1/3) for q >= 1, so max(c, c^3) lies at or below
  // the root; g is concave, so Newton from there never overshoots.
  let q = Math.max(c, c * c * c);
  for (let i = 0; i < 100; i++) {
    const residual = c - g(q);
    if (residual <= 1e-14 * c) break;
    q += (residual * Math.pow(1 + q, 5 / 3)) / (1 + q / 3);
  }
  if (!(Math.abs(c - g(q)) <= 1e-9 * c)) return NaN;
  const mass = (q * mStar) / JUPITER_MASS_KG;
  return Number.isFinite(mass) ? mass : NaN;
}

/**
 * Convert a radial velocity into the Doppler shift it produces.
 *
 * Non-relativistic, which at stellar reflex speeds of tens of m/s is exact to
 * far more digits than any spectrograph delivers: dLambda / lambda = v / c.
 *
 * @param {number} velocityMs - Radial velocity in m/s, positive receding
 * @param {number} restWavelengthNm - Rest wavelength in nanometers
 * @returns {number} Wavelength shift in nanometers, positive to the red
 */
export function dopplerShiftNm(velocityMs, restWavelengthNm) {
  const C = 299792458;
  return (Number(restWavelengthNm) * Number(velocityMs)) / C;
}

/** Arcseconds per radian, exported for callers that need the raw conversion. */
export { ARCSEC_PER_RADIAN };

// --- What a live run has actually measured ------------------------------------
//
// The two functions above compute observables from known orbital elements. The
// two below do the opposite job: they describe a recorded series without
// assuming what produced it. Keeping them here, pure and beside the formulas
// they must not be confused with, is the point - the panels used to blur
// exactly that line.

/**
 * Half the range of a recorded radial-velocity series, and whether both
 * extremes appear to have been turned through.
 *
 * The returned `halfRange` is (max - min) / 2 over the samples given.
 *
 * What that equals, and what it does not
 * -----------------------------------------------------------------------------
 * For a *single* Keplerian component the line-of-sight velocity is
 *
 *   v = gamma + K [ cos(nu + omega) + e cos(omega) ]
 *
 * where nu is the true anomaly. Over a whole orbit nu + omega sweeps a full
 * 2*pi, so cos(nu + omega) attains both +1 and -1, and the e*cos(omega) term is
 * a *constant* that shifts the entire curve up or down. The full range is
 * therefore 2K and the half-range is K, exactly, for every eccentricity and
 * every argument of periastron.
 *
 * Eccentricity changes the curve's *shape* (not a sinusoid, extremes not half
 * a period apart) but not how far it travels between them.
 *
 * The real reasons a measured half-range may not be K:
 *
 *   Incomplete phase sampling. The dominant one, and the only one this function
 *   can say anything about. If the true extremes were never sampled the
 *   half-range is a lower bound on K. Eccentricity makes this much worse rather
 *   than changing the arithmetic: at e = 0.9 the star is near its velocity
 *   maximum for a few per cent of the period, so a schedule that would comfortably
 *   catch a circular orbit's peak can miss an eccentric one's entirely.
 *
 *   Noise. (max - min) over noisy samples is biased *upward*: it is an extreme
 *   order statistic, so it grows with the number of samples even when the
 *   underlying signal is flat. A half-range close to the noise level is
 *   measuring the noise.
 *
 *   More than one component. Two planets, or a planet and a bound companion,
 *   give a superposition whose range is neither component's 2K and depends on
 *   the relative phases at the times observed.
 *
 *   Departures from a single fixed Keplerian. Stellar activity and spots move
 *   the line centroid, a long-period companion adds a drift across the run, and
 *   planet-planet perturbations make the elements themselves time-dependent.
 *
 * What `bracketedBothExtremes` claims, and what it does not
 * -----------------------------------------------------------------------------
 * It is evidence that the curve *turned around* at each end of the observed
 * range: that on both sides of the sampled maximum there are samples
 * meaningfully below it, and on both sides of the sampled minimum samples
 * meaningfully above it. A monotonic arc fails, because its extremes are its
 * endpoints with nothing beyond them.
 *
 * It is deliberately *not* called `complete`, and it must not be read as "a full
 * cycle has been observed". Bracketing an interior maximum shows only that a
 * local maximum of the *samples* was passed; with sparse sampling, with more
 * than one component, or with noise, a local turning point need not be the
 * global extreme of the underlying curve. The honest reading is: below this
 * flag the half-range is certainly a lower bound on the observed curve's range,
 * and above it the run has at least seen the curve reverse at both ends.
 * Establishing that a whole cycle was covered needs a period, which this
 * function does not have and does not try to infer.
 *
 * "Meaningfully" is a small fraction of the observed range, so that a single
 * noisy sample just inside the end of a rising run does not read as a turning
 * point.
 *
 * Midline crossings are not required (a full period from the midline crosses it
 * once inside) and "both signs" is not coverage; the count is diagnostic only.
 *
 * @param {Array<{y: number}>} series - Samples, in order
 * @param {object} [options]
 * @param {number} [options.minSamples] - Fewest samples worth quoting
 * @returns {{halfRange: number, bracketedBothExtremes: boolean, min: number,
 *   max: number, midlineCrossings: number}|null} The estimate, or null when too short
 */
/**
 * How far the curve must retreat from an extreme, as a fraction of the observed
 * range, before that extreme counts as a turning point rather than the end of a
 * rising run with a noisy last sample.
 */
const TURNAROUND_FRACTION = 0.05;

export function halfRangeOfSeries(series, { minSamples = 12 } = {}) {
  if (!Array.isArray(series) || series.length < minSamples) return null;

  let lo = Infinity;
  let hi = -Infinity;
  let loAt = 0;
  let hiAt = 0;
  series.forEach((point, i) => {
    const y = Number(point?.y);
    if (!Number.isFinite(y)) return;
    if (y < lo) {
      lo = y;
      loAt = i;
    }
    if (y > hi) {
      hi = y;
      hiAt = i;
    }
  });
  if (!Number.isFinite(lo) || !Number.isFinite(hi)) return null;

  const range = hi - lo;
  const margin = range * TURNAROUND_FRACTION;

  /** Whether the curve retreats from an extreme on both sides of it. */
  const turnedAround = (at, isMax) => {
    let before = false;
    let after = false;
    for (let i = 0; i < series.length; i++) {
      const y = Number(series[i]?.y);
      if (!Number.isFinite(y)) continue;
      const retreated = isMax ? y <= hi - margin : y >= lo + margin;
      if (!retreated) continue;
      if (i < at) before = true;
      else if (i > at) after = true;
      if (before && after) return true;
    }
    return false;
  };

  // Reported for diagnostics rather than used as a gate; see the note above.
  const mid = (hi + lo) / 2;
  let midlineCrossings = 0;
  for (let i = 1; i < series.length; i++) {
    const before = Number(series[i - 1]?.y) - mid;
    const after = Number(series[i]?.y) - mid;
    if (!Number.isFinite(before) || !Number.isFinite(after)) continue;
    if (before === 0) continue;
    if ((before < 0 && after > 0) || (before > 0 && after < 0)) {
      midlineCrossings++;
    }
  }

  const bracketedBothExtremes =
    range > 0 && turnedAround(hiAt, true) && turnedAround(loAt, false);

  return {
    halfRange: (hi - lo) / 2,
    bracketedBothExtremes,
    min: lo,
    max: hi,
    midlineCrossings,
  };
}

/**
 * The largest offset from the origin in a recorded sky path.
 *
 * This is a maximum projected separation, not a semi-major axis. The barycenter
 * is at a *focus* of the star's orbit, so on an eccentric orbit the largest
 * offset is the apoapsis distance a(1 + e): for a = 1 AU and e = 0.5 it is
 * 1.5 AU, and calling that a measured semi-major axis is wrong by half the
 * eccentricity. The two coincide only for a circular orbit.
 *
 * Recovering a_star - and with it the astrometric signature a_star / d - means
 * fitting an ellipse to the path and locating its focus. That is a different
 * operation and is not what this does.
 *
 * @param {Array<{x: number, y: number}>} path - Points, in any order
 * @param {object} [options]
 * @param {number} [options.minPoints] - Fewest points worth quoting
 * @returns {number|null} The largest offset, in the path's own units
 */
export function maxOffsetOfPath(path, { minPoints = 8 } = {}) {
  if (!Array.isArray(path) || path.length < minPoints) return null;
  let max = 0;
  let seen = false;
  for (const point of path) {
    const r = Math.hypot(Number(point?.x), Number(point?.y));
    if (!Number.isFinite(r)) continue;
    seen = true;
    if (r > max) max = r;
  }
  return seen ? max : null;
}
