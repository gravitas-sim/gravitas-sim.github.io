// =============================================================================
// Physical constants
// -----------------------------------------------------------------------------
// One home for the numbers that are not ours to choose. Before this file the
// gravitational constant was declared three separate times - in units.js, in
// physics.js and in blackHolePhysics.js - and the solar mass twice. They all
// happened to agree, which is the good version of that problem; the bad version
// is a lesson and the inspector disagreeing in the fourth digit and nobody
// knowing which one the student should believe.
//
// Pure: no DOM, no simulation state, no imports. That matters, because the
// modules that need constants most - blackHolePhysics.js, exoplanetObservables.js
// - are themselves pure and testable in plain node, and importing anything that
// touches `document` would take that away from them.
//
// Values are CODATA 2018 for G and c, IAU 2015 nominal for the solar and
// planetary quantities. The Jupiter radius is the IAU nominal equatorial value;
// the Earth radius here is the rounded MEAN radius (the IAU nominal equatorial
// radius is 6.3781e6 m; see EARTH_RADIUS_M).
// =============================================================================

/** Gravitational constant, m^3 kg^-1 s^-2. CODATA 2018. */
export const G_SI = 6.6743e-11;

/** Speed of light in vacuum, m/s. Exact by definition. */
export const C_SI = 299792458;

/**
 * Solar mass, kg. The model's rounded value. IAU 2015 B3 defines a nominal solar
 * GM parameter (1.3271244e20 m^3 s^-2), not a mass in kilograms; dividing it by
 * G gives about 1.98841e30 kg, 0.03 percent below this value.
 */
export const SOLAR_MASS_KG = 1.989e30;

/** Solar radius, m. IAU 2015 nominal. */
export const SOLAR_RADIUS_M = 6.957e8;

/**
 * Astronomical unit, m. The model's rounded value, about 14 ppm above the exact
 * IAU 2012 B2 value, 149597870700 m (used where the exact AU is meant, as in the
 * unit registry).
 */
export const AU_METERS = 1.496e11;

/** Parsec, m. */
export const PARSEC_M = 3.085677581e16;

/** Earth mass, kg. */
export const EARTH_MASS_KG = 5.972e24;

/**
 * Earth radius, m: the rounded MEAN radius (6.371e6 m), not the equatorial one.
 * The IAU 2015 B3 nominal equatorial radius is 6.3781e6 m, 0.111 percent larger;
 * the units registry, imaging and occurrence kernels and tides oracle use that.
 * Used here as a size and conversion scale (R-earth), where the mean is apt.
 */
export const EARTH_RADIUS_M = 6.371e6;

/** Jupiter mass, kg. */
export const JUPITER_MASS_KG = 1.898e27;

/** Jupiter equatorial radius, m. IAU 2015 B3 nominal equatorial value. */
export const JUPITER_RADIUS_M = 7.1492e7;

/** Seconds in a day. */
export const SECONDS_PER_DAY = 86400;

/** Seconds in a Julian year. */
export const SECONDS_PER_YEAR = 3.15576e7;

/** Arcseconds in one radian. */
export const ARCSEC_PER_RADIAN = 206264.806;

/**
 * Jupiter masses in one solar mass.
 *
 * Quoted directly rather than derived from SOLAR_MASS_KG / JUPITER_MASS_KG,
 * which would give 1047.95. That is not a typo in either constant: a mass in
 * kilograms is only known to about four figures because it carries G's
 * uncertainty, while the ratio of two masses comes from the GM products, which
 * are measured to ten. The ratio is the better number, and it is the one a
 * student will find quoted, so it is the one stored here.
 */
export const JUPITER_MASSES_PER_SOLAR_MASS = 1047.348644;

/**
 * Earth masses in one Jupiter mass. Used for the inspector's cross-check, where
 * a gas giant's mass is quoted in Earth masses alongside Jupiter masses.
 */
export const EARTH_MASSES_PER_JUPITER_MASS = 317.828;

/**
 * Ceres, kg. JPL SBDB, from the Dawn mission's gravity science.
 *
 * The anchor for the small rocky bodies, and quoted in kilograms rather than as
 * a ratio because that is how a minor planet's mass is measured and published:
 * there is no GM ratio against the Sun known to ten digits for a body like this
 * one. Ceres is a third of the mass of the entire asteroid belt, which makes it
 * the largest asteroid rather than the typical one - the simulation's asteroids
 * are the ones a student is meant to be able to see and click on, so the
 * largest is the right end of the distribution to anchor to, and it is the
 * comparison MASS_UNITS.md already used when it named this bug.
 */
export const CERES_MASS_KG = 9.3835e20;

/**
 * Comet 1P/Halley, kg. From its measured volume and a bulk density near
 * 0.6 g/cm^3, which is the usual quoted figure.
 *
 * The Comet class already counts its mass in Halley masses and says so; it was
 * multiplying them by a hardcoded 0.1 simulation units, which is a hundred and
 * eighty billion times too heavy.
 */
export const HALLEY_MASS_KG = 2.2e14;

/**
 * A kilometer-scale rocky fragment, kg.
 *
 * Debris is collision and tidal ejecta, and there is no cataloged object to
 * anchor it to, so it is built rather than quoted: a sphere one kilometer
 * across at 3000 kg/m^3, the bulk density of ordinary stony rock. That is
 * (4/3) * pi * (500 m)^3 * 3000 kg/m^3.
 */
export const DEBRIS_FRAGMENT_MASS_KG = 1.5708e12;

/**
 * Earth masses in one solar mass.
 *
 * Quoted for the same reason as JUPITER_MASSES_PER_SOLAR_MASS above: the ratio
 * is measured far better than either mass in kilograms, and it is the number a
 * student will find quoted.
 */
export const EARTH_MASSES_PER_SOLAR_MASS = 332946.0487;

// --- Simulation mass anchors --------------------------------------------------
// These were declared in js/physics.js, which meant js/units.js - a foundation
// module whose entire job is converting simulation numbers into physical ones -
// had to import the engine to find out what a solar mass is. They are two
// constants; they belong here.

/** Simulation mass units in one solar mass. */
export const SOLAR_MASS_UNIT = 1000;

/** Simulation mass units in one Earth mass. */
export const EARTH_MASS_UNIT = SOLAR_MASS_UNIT / EARTH_MASSES_PER_SOLAR_MASS;

/**
 * Simulation length units in one astronomical unit.
 *
 * This is the anchor the whole distance scale hangs from, and it belongs in
 * exactly one place. The habitable-zone renderer used to carry its own private
 * copy of this number, set to 160, from a time when the Solar System scenario
 * placed Earth at 160 units. The scenario was rebuilt at 100 and the renderer
 * was not, so the ring was drawn sixty percent too far out for a long time.
 */
export const SIM_UNITS_PER_AU = 100;

/**
 * Convert astronomical units to simulation distance units.
 * @param {number} au - Distance in AU
 * @returns {number} Distance in simulation units
 */
export const auToSim = au => au * SIM_UNITS_PER_AU;

/**
 * Convert simulation distance units to astronomical units.
 * @param {number} units - Distance in simulation units
 * @returns {number} Distance in AU
 */
export const simToAu = units => units / SIM_UNITS_PER_AU;
