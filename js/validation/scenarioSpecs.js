// =============================================================================
// What each lesson scene is read by
// -----------------------------------------------------------------------------
// Hand-written, and committed before any run: which body a lesson's central
// reading is taken from, what it is measured about, and which scenes the
// sensitivity-to-the-step claim is made for. The measurement tool and the
// validation group both read this table; neither writes it.
//
// `about` names the centre the reading is taken about: one body, or several
// whose mass-weighted centre is used (a binary, a three-body triangle).
// `central` is the body whose mean angular rate is the central reading: the
// period a lesson asks for is 2 pi over it, taken over the whole run, which
// needs no orbit to close and cannot alias (it is summed every step).
// `bodies` names the tracked set when the scene is a swarm; absent, every
// planet and gas giant is tracked. `swarm` names the reading a population
// scene is read by instead: the median distance, the median speed or the
// velocity dispersion of the bodies about the centre at the end of the run.
// `run` gives the length of a run where a lesson itself declares one that is
// shorter than a scene left running for two minutes: `simSeconds` in simulated
// seconds, or `seconds` of wall clock at 60 frames a second. The budget is set
// on it. Absent, the run is 7200 frames (120 s of wall clock).
// `chaotic` marks the scenes whose result depends on the step most (the
// three-body, resonance and Lagrange scenes, and the two binary-planet labs
// that sit on a stability edge): they carry a divergence time as well.
// =============================================================================

const SPEC_TABLE = {
  'keplers-2nd-law': { about: ['Kepler Star'], central: 'Eccentric Orbiter' },
  'solar-system': { about: ['Sol'], central: 'Earth' },
  'trappist-1-system': { about: ['TRAPPIST-1'], central: 'TRAPPIST-1b' },
  'retrograde-mars': { about: ['Sun'], central: 'Mars' },
  'transit-lab': { about: ['HD 209458'], central: 'HD 209458 b' },
  'blended-binary': { about: ['HD 209458'], central: 'HD 209458 b' },
  'interstellar-visitor': { about: ['Sun'], central: 'Earth' },
  'exoplanet-characterization-lab': {
    about: ['HD 209458'],
    central: 'HD 209458 b',
  },
  'habitable-zone-lab': { about: ['Sun'], central: 'Earth' },
  'spiral-galaxy': {
    about: ['Galactic bulge'],
    central: 'Disc star 1',
    bodies: ['Disc star 1', 'Disc star 45', 'Disc star 90'],
    swarm: 'medianV',
    // The longest thing a step waits for is the halo-off disc coming apart,
    // in 7.5 s of play (docs/gravity-roles.md); 30 s is four times that. The
    // dwell run is the record's `atSeconds` rows, not the budget.
    run: { seconds: 30 },
  },
  'milky-way-rotation': {
    about: ['Galactic bulge'],
    central: 'Disc star 1',
    bodies: ['Disc star 1', 'Disc star 45', 'Disc star 90'],
    swarm: 'medianV',
    // The longest thing a step waits for is the halo-off disc coming apart,
    // in 7.5 s of play (docs/gravity-roles.md); 30 s is four times that. The
    // dwell run is the record's `atSeconds` rows, not the budget.
    run: { seconds: 30 },
  },
  // The cluster's members are named from a catalogue in an order the seed
  // sets, so the central reading is the first galaxy tracked, not a name.
  'coma-cluster': {
    about: ['NGC 4873'],
    central: null,
    kinds: ['Galaxy'],
    swarm: 'sigmaV',
  },
  'earth-moon-system': { about: ['Earth'], central: 'Luna' },
  'tidal-disruption-event': {
    about: ['Photon Trap'],
    central: 'Doomed star',
    bodies: ['Doomed star'],
  },
  'three-body-sensitivity-lab': {
    about: ['Alpha', 'Beta', 'Gamma'],
    central: 'Alpha',
    bodies: ['Alpha', 'Beta', 'Gamma'],
    chaotic: true,
    // The investigation's own run: 200 simulated seconds (the three-body
    // validation group's RUN), of which the guided pair records forty. Left
    // running for two minutes the triangle has long since come apart (see the
    // record's `dwell` row), which no lesson step asks a student to run.
    run: { simSeconds: 200 },
  },
  'binary-pair': {
    about: ['Star A'],
    central: 'Star B',
    bodies: ['Star B'],
  },
  'galilean-resonance': { about: ['Jupiter'], central: 'Io', chaotic: true },
  'broken-laplace-resonance': {
    about: ['Jupiter'],
    central: 'Io',
    chaotic: true,
  },
  'pluto-and-neptune': { about: ['Sun'], central: 'Pluto', chaotic: true },
  'jupiter-trojans': { about: ['Sun'], central: 'L4 probe', chaotic: true },
  // Twenty binary periods is what the lesson's instrument integrates before it
  // reports (binary-star-planets: "survives twenty binary periods"); the
  // stars' relative orbit has a = 600 at G = 1 and 1.5 solar masses, so one
  // period is 2 pi sqrt(600^3 / 1500) = 2384 simulated seconds.
  'binary-planet-lab': {
    about: ['Star A'],
    central: 'Planet',
    chaotic: true,
    run: { simSeconds: 20 * 2384.3 },
  },
  'circumbinary-planet-lab': {
    about: ['Star A', 'Star B'],
    central: 'Planet',
    chaotic: true,
    run: { simSeconds: 20 * 2384.3 },
  },
  // A pass from 4000 units out at 0.35 takes about 6 s of play at the declared
  // speed; the run is five times that.
  'gravity-assist-lab': {
    about: ['Planet'],
    central: 'Spacecraft',
    run: { seconds: 30 },
  },
  'gravity-assist-heliocentric': { about: ['Star'], central: 'Spacecraft' },
  'orbital-transfer-lab': { about: ['Sol'], central: 'Spacecraft' },
  'lagrange-point-lab': {
    about: ['Primary', 'Secondary'],
    central: 'Tracer',
    chaotic: true,
  },
  'roche-pass': {
    about: ['Planet'],
    central: 'Rubble 1',
    bodies: ['Rubble 1', 'Rubble 20', 'Rubble 40', 'Rubble 60'],
    swarm: 'medianR',
  },
  'ring-gap': {
    about: ['Ringed planet'],
    central: 'Resonant moon',
    bodies: [
      'Resonant moon',
      'Shepherd moon',
      'Ring particle 1',
      'Ring particle 100',
      'Ring particle 200',
    ],
    swarm: 'medianR',
  },
};
export const SPECS = SPEC_TABLE;

// The stages of the two engine-stage lessons (Weighing the Stars and Black
// Holes) and the Kepler lesson's one, read the same way. The equal-mass pair is
// read from the orbiter of the black hole only.
Object.assign(SPECS, {
  'stage:starPair-2-2': {
    about: ['Star A', 'Star B'],
    central: 'Star B',
    bodies: ['Star B'],
  },
  'stage:starPair-3-1': {
    about: ['Star A', 'Star B'],
    central: 'Star B',
    bodies: ['Star B'],
  },
  'stage:hole': {
    about: ['Black Hole'],
    central: 'Orbiter 1',
    bodies: ['Orbiter 1', 'Orbiter 2', 'Orbiter 3', 'Orbiter 4'],
  },
  'stage:system': { about: ['Test star'], central: 'Test planet' },
  'stage:equalMass': {
    about: ['Black hole, 8 M\u2609'],
    central: 'Orbiting the black hole',
    bodies: ['Orbiting the black hole'],
  },
});

/** The engine-stage lessons' scenes: every stage a step of either lesson stands. */
export const STAGE_VARIANTS = Object.freeze([
  {
    id: 'stage:starPair-2-2',
    lesson: 'weighing-stars',
    stage: { starPair: { m1: 2, m2: 2, separation: 400, fit: true } },
  },
  {
    id: 'stage:starPair-3-1',
    lesson: 'weighing-stars',
    stage: { starPair: { m1: 3, m2: 1, separation: 400, fit: true } },
  },
  {
    id: 'stage:hole',
    lesson: 'black-holes',
    stage: { hole: { massSun: 10, fit: true } },
  },
  {
    id: 'stage:system',
    lesson: 'keplers-laws',
    stage: {
      system: {
        starName: 'Test star',
        planets: [{ name: 'Test planet', role: 'planet', aAU: 1, ecc: 0 }],
        fit: true,
      },
    },
  },
  {
    id: 'stage:equalMass',
    lesson: 'black-holes',
    stage: { equalMass: { massSun: 8, fit: true } },
  },
]);
