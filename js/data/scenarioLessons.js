// Which investigations start from which Explore scenario.
//
// The lessons' own step setups name a scenario (a preset name, read through
// scenarioId()), and this is that relation written out for the gallery, which
// must not import a hundred lessons to draw a card. It is not the authority:
// tests/scenarioCatalog.test.js rebuilds it from the lessons and fails when
// the two disagree, so a lesson that gains or loses a scenario shows up there.
// Order is the order a card shows its links in (at most two); the test pins
// the set, not the order.

/** Explore scenario id -> ids of the investigations whose steps load it. */
export const SCENARIO_LESSONS = Object.freeze({
  'keplers-2nd-law': ['keplers-laws', 'orbital-energy'],
  'solar-system': [
    'the-scale-of-the-solar-system',
    'keplers-laws',
    'comets-and-the-sun',
    'missing-mass',
    'power-law-gravity',
    'goldilocks-question',
  ],
  'trappist-1-system': ['keplers-laws', 'goldilocks-question'],
  'retrograde-mars': ['retrograde-motion'],
  'transit-lab': ['transit-photometry'],
  'blended-binary': ['transit-photometry'],
  'interstellar-visitor': ['orbital-energy'],
  'exoplanet-characterization-lab': [
    'radial-velocity',
    'detect-this-planet',
    'design-the-schedule',
    'twelve-nights',
  ],
  'habitable-zone-lab': ['goldilocks-question'],
  'spiral-galaxy': ['missing-mass'],
  'milky-way-rotation': ['missing-mass'],
  'coma-cluster': ['missing-mass'],
  'earth-moon-system': ['tides'],
  'tidal-disruption-event': ['tides'],
  'three-body-sensitivity-lab': ['butterfly-effect'],
  'binary-pair': ['butterfly-effect'],
  'galilean-resonance': ['when-orbits-lock', 'ios-fire'],
  'broken-laplace-resonance': ['when-orbits-lock'],
  'pluto-and-neptune': ['when-orbits-lock'],
  'jupiter-trojans': ['when-orbits-lock'],
  'binary-planet-lab': ['binary-star-planets'],
  'circumbinary-planet-lab': ['binary-star-planets'],
  'gravity-assist-lab': ['gravity-assist'],
  'gravity-assist-heliocentric': ['gravity-assist'],
  'orbital-transfer-lab': ['hohmann-transfer'],
  'lagrange-point-lab': ['lagrange-points'],
  'roche-pass': ['why-rings'],
  'ring-gap': ['why-rings'],
});
