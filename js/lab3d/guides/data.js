// =============================================================================
// The 3-D curriculum: the data of l3-planes, l3-elements, l3-frames, l3-eclipse,
// l3-mutual and l3-seen
// -----------------------------------------------------------------------------
// Moved out of curriculum.js (which loads it in GUIDES, in the same order) so
// that the file that holds the checks and the answer functions stays under its
// module-size ceiling, and kept in one file so that the guide page asks for one
// module more, not six. Their words are gd.<guide>.* in js/i18n/{en,es}.lab3dGuides.js; the runner is
// js/lab3d/view/guidePanel.js.
//
// A step whose task changed took a new id, and its old id is in the guide's
// `retired` map with what it asked and its successor (the task-change contract:
// the old id keeps its saved answer, shown as an earlier version).
//
// l3-elements: the reader changes the elements to values of their own. A
// `choose-*` step's `check.any` accepts any value inside the editor's range that
// is off the starting value by a margin, and every answer after it reads the
// reader's own orbit through the lab's state. Each step's `go.edit` is what "Do
// it for me" applies, and is never shown. Only the flattening (`edit-flat`)
// names its value, because setting i to zero is the step.
// =============================================================================

/** The answer kinds a step's `unit` names (the runner's `g3.unit.*` words), not units of the registry. */
export const ANSWER_UNIT = Object.freeze({
  none: 'none',
  starRadii: 'starRadii',
  fraction: 'fraction',
});

export const PLANES = {
  id: 'l3-planes',
  mode: 'nbody',
  minutes: { intro: 23, advanced: 33 },
  // The depths it can be read at (DEPTH.md): the introductory path is the
  // core, the advanced path is the advanced depth.
  depths: ['core', 'advanced'],
  level: 'intro',
  tags: ['orbits'],
  // The step that took a new id when its task changed (the task-change
  // contract): an estimate is made first, and the reading is set beside it.
  retired: {
    inclination: {
      to: 'tilt-reading',
      release: '1.2.0',
      was: {
        en: 'Read the secondary’s inclination, with no estimate made first.',
        es: 'Leer la inclinación del secundario, sin una estimación previa.',
      },
    },
  },
  steps: [
    { id: 'intro', kind: 'read', path: 'both' },
    {
      id: 'predict-shape',
      kind: 'choose',
      path: 'both',
      options: ['same', 'narrower', 'circle'],
      correct: null,
    },
    {
      id: 'open',
      kind: 'do',
      path: 'both',
      go: { open: 'R1', set: { preset: 'top', tool: 'none' } },
      check: { kind: 'look', target: 'R1', preset: 'top' },
    },
    {
      id: 'play',
      kind: 'do',
      path: 'both',
      go: { play: true },
      check: { kind: 'played', target: 'R1', body: 'secondary', orbits: 1 },
    },
    {
      id: 'shape',
      kind: 'choose',
      path: 'both',
      options: ['same', 'narrower', 'circle'],
      correct: 'narrower',
      answers: 'predict-shape',
    },
    {
      id: 'estimate-tilt',
      kind: 'choose',
      path: 'both',
      holds: true,
      options: ['low', 'mid', 'high'],
      correct: null,
    },
    {
      id: 'orbit-tool',
      kind: 'do',
      path: 'both',
      go: { set: { tool: 'elements', a: 'secondary' } },
      check: { kind: 'tool', target: 'R1', tool: 'elements', a: 'secondary' },
    },
    {
      id: 'tilt-reading',
      kind: 'answer',
      path: 'both',
      answers: 'estimate-tilt',
      expect: { answer: 'inclination', tolerance: 0.1, unit: 'deg' },
    },
    {
      id: 'node',
      kind: 'answer',
      path: 'both',
      expect: { answer: 'node', tolerance: 0.1, unit: 'deg' },
    },
    {
      id: 'edge-on',
      kind: 'do',
      path: 'both',
      go: { set: { preset: 'edgeOn', follow: 'secondary' } },
      check: { kind: 'look', target: 'R1', preset: 'edgeOn' },
    },
    {
      id: 'edge-shape',
      kind: 'choose',
      path: 'both',
      options: ['line', 'ellipse', 'circle'],
      correct: 'line',
    },
    {
      id: 'periapsis',
      kind: 'answer',
      path: 'advanced',
      expect: { answer: 'periapsis', tolerance: 0.1, unit: 'deg' },
    },
    {
      id: 'frame',
      kind: 'do',
      path: 'advanced',
      go: { set: { frame: 'body:primary' } },
      check: { kind: 'frame', target: 'R1', frame: 'body:primary' },
    },
    {
      id: 'frame-elements',
      kind: 'choose',
      path: 'advanced',
      options: ['unchanged', 'changed'],
      correct: 'unchanged',
    },
    { id: 'flat', kind: 'read', path: 'both' },
    { id: 'limits', kind: 'read', path: 'both' },
    { id: 'reflect', kind: 'explain', path: 'both', minWords: 25 },
  ],
};

const planet = { target: 'el-start', body: 'planet' };
/** A value of the reader's own for one element: where it starts, how far off, and the range. */
const own = (quantity, from, margin, min, max) => ({
  kind: 'elements',
  ...planet,
  quantity,
  any: { from, margin, min, max },
});
const POWERS = ['same', 'p1', 'p15', 'p2'];

export const ELEMENTS = {
  id: 'l3-elements',
  mode: 'kepler',
  minutes: { intro: 35, advanced: 45 },
  depths: ['core', 'advanced'],
  level: 'intro',
  tags: ['orbits'],
  // Steps whose task changed (the reader's own value, an answer that follows
  // it) took a new id; the old id keeps its saved answer, shown as an earlier
  // version (the task-change contract).
  retired: {
    'predict-a': {
      to: 'predict-period',
      release: '1.2.0',
      was: {
        en: 'Predict the period after the semi-major axis is doubled.',
        es: 'Predecir el periodo tras duplicar el semieje mayor.',
      },
    },
    'edit-a': {
      to: 'choose-a',
      release: '1.2.0',
      was: {
        en: 'Set a to 2.',
        es: 'Poner a en 2.',
      },
    },
    period: {
      to: 'period-of-a',
      release: '1.2.0',
      was: {
        en: 'Read the period at a = 2.',
        es: 'Leer el periodo con a = 2.',
      },
    },
    ratio: {
      to: 'period-power',
      release: '1.2.0',
      was: {
        en: 'Say by what factor the period grew when a doubled.',
        es: 'Decir por qué factor creció el periodo al duplicar a.',
      },
    },
    'edit-e': {
      to: 'choose-e',
      release: '1.2.0',
      was: { en: 'Set e to 0.7.', es: 'Poner e en 0,7.' },
    },
    periapsis: {
      to: 'periapsis-dist',
      release: '1.2.0',
      was: {
        en: 'Find the closest approach at a = 2 and e = 0.7.',
        es: 'Hallar la mínima distancia con a = 2 y e = 0,7.',
      },
    },
    'edit-i': {
      to: 'choose-i',
      release: '1.2.0',
      was: { en: 'Set i to 60°.', es: 'Poner i en 60°.' },
    },
    height: {
      to: 'height-read',
      release: '1.2.0',
      was: {
        en: 'Read how high the orbit climbs at i = 60°.',
        es: 'Leer cuánto sube la órbita con i = 60°.',
      },
    },
    'edit-node': {
      to: 'choose-node',
      release: '1.2.0',
      was: { en: 'Set Ω to 100°.', es: 'Poner Ω en 100°.' },
    },
    'node-tilt': {
      to: 'plane-turn',
      release: '1.2.0',
      was: {
        en: 'Find how far the plane turned when Ω went from 40° to 100°.',
        es: 'Hallar cuánto giró el plano al pasar Ω de 40° a 100°.',
      },
    },
    'edit-m': {
      to: 'choose-m',
      release: '1.2.0',
      was: { en: 'Set M to 90°.', es: 'Poner M en 90°.' },
    },
    distance: {
      to: 'distance-read',
      release: '1.2.0',
      was: {
        en: 'Find the planet’s distance from the star at M = 90°.',
        es: 'Hallar la distancia del planeta a la estrella con M = 90°.',
      },
    },
  },
  steps: [
    { id: 'intro', kind: 'read', path: 'both' },
    {
      id: 'open',
      kind: 'do',
      path: 'both',
      go: { open: 'el-start', set: { tool: 'elements', a: 'planet' } },
      check: {
        kind: 'tool',
        target: 'el-start',
        tool: 'elements',
        a: 'planet',
      },
    },
    {
      id: 'panel',
      kind: 'do',
      path: 'both',
      go: { panel: true },
      check: { kind: 'panel' },
    },
    {
      id: 'predict-period',
      kind: 'choose',
      path: 'both',
      options: POWERS,
      correct: null,
    },
    {
      id: 'choose-a',
      kind: 'do',
      path: 'both',
      go: { edit: { planet: { a: 2 } } },
      check: own('a', 1, 0.25, 0.4, 4),
    },
    {
      id: 'period-of-a',
      kind: 'answer',
      path: 'both',
      expect: { answer: 'period', tolerance: 0.1, unit: ANSWER_UNIT.none },
    },
    {
      id: 'period-power',
      kind: 'choose',
      path: 'both',
      options: POWERS,
      correct: { answer: 'periodPower' },
      answers: 'predict-period',
    },
    {
      id: 'choose-e',
      kind: 'do',
      path: 'both',
      go: { edit: { planet: { e: 0.7 } } },
      check: own('e', 0.3, 0.15, 0.1, 0.9),
    },
    {
      id: 'periapsis-dist',
      kind: 'answer',
      path: 'both',
      expect: {
        answer: 'periapsisDistance',
        tolerance: 0.01,
        unit: ANSWER_UNIT.none,
      },
    },
    {
      id: 'choose-i',
      kind: 'do',
      path: 'both',
      go: { edit: { planet: { i: 60 } } },
      check: own('i', 20, 15, 1, 89),
    },
    {
      id: 'observe',
      kind: 'do',
      path: 'both',
      go: { observer: { az: -90, el: 0 } },
      check: { kind: 'observer', az: -90, el: 0 },
    },
    {
      id: 'height-read',
      kind: 'answer',
      path: 'both',
      expect: { answer: 'maxHeight', tolerance: 0.01, unit: ANSWER_UNIT.none },
    },
    {
      id: 'before-node',
      kind: 'do',
      path: 'advanced',
      record: true,
      go: { pause: true },
      check: { kind: 'recorded', target: 'el-start' },
    },
    {
      id: 'choose-node',
      kind: 'do',
      path: 'advanced',
      go: { edit: { planet: { Omega: 100 } }, pause: true },
      check: own('Omega', 40, 30, 0, 360),
    },
    {
      id: 'after-node',
      kind: 'do',
      path: 'advanced',
      record: true,
      check: { kind: 'recorded', target: 'el-start' },
    },
    {
      id: 'plane-turn',
      kind: 'answer',
      path: 'advanced',
      expect: { answer: 'nodeTilt', tolerance: 0.3, unit: 'deg' },
    },
    {
      id: 'predict-flat',
      kind: 'choose',
      path: 'both',
      options: ['kept', 'zero'],
      correct: null,
    },
    {
      id: 'edit-flat',
      kind: 'do',
      path: 'both',
      go: { edit: { planet: { i: 0 } } },
      check: {
        kind: 'elements',
        ...planet,
        quantity: 'i',
        value: 0,
        tolerance: 0.05,
      },
    },
    {
      id: 'flat-omega',
      kind: 'answer',
      path: 'both',
      expect: { answer: 'flatOmega', tolerance: 0.5, unit: 'deg' },
    },
    {
      id: 'flat-node',
      kind: 'choose',
      path: 'both',
      options: ['kept', 'zero'],
      correct: { answer: 'flatNode' },
      answers: 'predict-flat',
    },
    {
      id: 'choose-m',
      kind: 'do',
      path: 'both',
      go: { edit: { planet: { M: 200 } }, pause: true },
      check: own('M', 90, 30, 0, 360),
    },
    {
      id: 'kept-m',
      kind: 'do',
      path: 'both',
      record: true,
      check: { kind: 'recorded', target: 'el-start' },
    },
    {
      id: 'distance-read',
      kind: 'answer',
      path: 'both',
      expect: {
        answer: 'distanceKept',
        tolerance: 0.02,
        unit: ANSWER_UNIT.none,
      },
    },
    { id: 'flat', kind: 'read', path: 'both' },
    { id: 'limits', kind: 'read', path: 'both' },
    { id: 'reflect', kind: 'explain', path: 'both', minWords: 25 },
  ],
};

export const FRAMES = {
  id: 'l3-frames',
  mode: 'kepler',
  minutes: { intro: 29, advanced: 39 },
  depths: ['core', 'advanced'],
  level: 'intro',
  tags: ['orbits'],
  steps: [
    { id: 'intro', kind: 'read', path: 'both' },
    {
      id: 'open',
      kind: 'do',
      path: 'both',
      go: {
        open: 'frames-solar',
        set: { tool: 'elements', a: 'b', plane: 'system' },
      },
      check: {
        kind: 'tool',
        target: 'frames-solar',
        tool: 'elements',
        a: 'b',
      },
    },
    {
      id: 'i-system',
      kind: 'answer',
      path: 'both',
      expect: { answer: 'incBsys', tolerance: 0.1, unit: 'deg' },
    },
    {
      id: 'predict-eq',
      kind: 'choose',
      path: 'both',
      options: ['smaller', 'same', 'larger'],
      correct: null,
    },
    {
      id: 'plane-eq',
      kind: 'do',
      path: 'both',
      go: { set: { plane: 'equatorial' } },
      check: { kind: 'plane', target: 'frames-solar', plane: 'equatorial' },
    },
    {
      id: 'i-eq',
      kind: 'answer',
      path: 'both',
      expect: { answer: 'incBeq', tolerance: 0.1, unit: 'deg' },
    },
    {
      id: 'larger',
      kind: 'choose',
      path: 'both',
      options: ['smaller', 'same', 'larger'],
      correct: { answer: 'equatorialLarger' },
      answers: 'predict-eq',
    },
    {
      id: 'changed',
      kind: 'choose',
      path: 'both',
      options: ['all', 'three', 'one'],
      correct: { answer: 'changedSet' },
    },
    {
      id: 'predict-inv',
      kind: 'choose',
      path: 'both',
      options: ['b', 'c'],
      correct: null,
    },
    {
      id: 'plane-inv',
      kind: 'do',
      path: 'both',
      go: { set: { plane: 'invariable' } },
      check: { kind: 'plane', target: 'frames-solar', plane: 'invariable' },
    },
    {
      id: 'i-b-inv',
      kind: 'answer',
      path: 'both',
      expect: { answer: 'incBinv', tolerance: 0.1, unit: 'deg' },
    },
    {
      id: 'i-c-inv',
      kind: 'answer',
      path: 'both',
      expect: { answer: 'incCinv', tolerance: 0.05, unit: 'deg' },
    },
    {
      id: 'closer',
      kind: 'choose',
      path: 'both',
      options: ['b', 'c'],
      correct: { answer: 'closerToInvariable' },
      answers: 'predict-inv',
    },
    {
      id: 'plane-sky',
      kind: 'do',
      path: 'advanced',
      go: { observer: { az: -90, el: 0 }, set: { plane: 'sky' } },
      check: { kind: 'plane', target: 'frames-solar', plane: 'sky' },
    },
    {
      id: 'i-sky',
      kind: 'answer',
      path: 'advanced',
      expect: { answer: 'incBsky', tolerance: 0.1, unit: 'deg' },
    },
    { id: 'flat', kind: 'read', path: 'both' },
    { id: 'limits', kind: 'read', path: 'both' },
    { id: 'reflect', kind: 'explain', path: 'both', minWords: 25 },
  ],
};

export const ECLIPSE = {
  id: 'l3-eclipse',
  mode: 'nbody',
  minutes: { intro: 25, advanced: 35 },
  // The depths it can be read at (DEPTH.md): the introductory path is the
  // core, the advanced path is the advanced depth.
  depths: ['core', 'advanced'],
  level: 'intro',
  tags: ['exoplanets', 'observing', 'orbits'],
  steps: [
    { id: 'intro', kind: 'read', path: 'both' },
    {
      id: 'open-flat',
      kind: 'do',
      path: 'both',
      go: {
        open: 'tilt-0',
        set: { preset: 'side', tool: 'sky', a: 'star', b: 'planet' },
      },
      check: {
        kind: 'tool',
        target: 'tilt-0',
        tool: 'sky',
        a: 'star',
        b: 'planet',
      },
    },
    {
      id: 'predict',
      kind: 'choose',
      path: 'both',
      options: ['yes', 'no'],
      correct: null,
    },
    {
      id: 'open-tilted',
      kind: 'do',
      path: 'both',
      go: {
        open: 'tilt-05',
        set: { preset: 'side', tool: 'elements', a: 'planet' },
      },
      check: {
        kind: 'tool',
        target: 'tilt-05',
        tool: 'elements',
        a: 'planet',
      },
    },
    {
      id: 'impact',
      kind: 'answer',
      path: 'both',
      expect: {
        answer: 'impact05',
        tolerance: 0.02,
        unit: ANSWER_UNIT.starRadii,
      },
    },
    {
      id: 'eclipses',
      kind: 'choose',
      path: 'both',
      options: ['yes', 'no'],
      correct: { answer: 'eclipse05' },
      answers: 'predict',
    },
    {
      id: 'enlarged',
      kind: 'do',
      path: 'both',
      go: {
        set: {
          size: 'radius10',
          tool: 'sky',
          a: 'star',
          b: 'planet',
          speed: '0.25',
        },
        play: true,
      },
      check: { kind: 'played', target: 'tilt-05', body: 'planet', orbits: 1 },
    },
    {
      id: 'appears',
      kind: 'choose',
      path: 'both',
      options: ['yes', 'no'],
      correct: { answer: 'appearsToCross' },
    },
    {
      id: 'open-slight',
      kind: 'do',
      path: 'both',
      go: {
        open: 'tilt-02',
        set: { preset: 'side', tool: 'elements', a: 'planet' },
      },
      check: {
        kind: 'tool',
        target: 'tilt-02',
        tool: 'elements',
        a: 'planet',
      },
    },
    {
      id: 'impact-slight',
      kind: 'answer',
      path: 'both',
      expect: {
        answer: 'impact02',
        tolerance: 0.02,
        unit: ANSWER_UNIT.starRadii,
      },
    },
    {
      id: 'eclipses-slight',
      kind: 'choose',
      path: 'both',
      options: ['yes', 'no'],
      correct: { answer: 'eclipse02' },
    },
    {
      id: 'critical',
      kind: 'answer',
      path: 'advanced',
      expect: { answer: 'critical', tolerance: 0.005, unit: 'deg' },
    },
    { id: 'flat', kind: 'read', path: 'both' },
    { id: 'limits', kind: 'read', path: 'both' },
    { id: 'reflect', kind: 'explain', path: 'both', minWords: 25 },
  ],
};

export const MUTUAL = {
  id: 'l3-mutual',
  mode: 'nbody',
  minutes: { intro: 20, advanced: 30 },
  // The depths it can be read at (DEPTH.md): the introductory path is the
  // core, the advanced path is the advanced depth.
  depths: ['core', 'advanced'],
  level: 'intro',
  tags: ['exoplanets', 'orbits'],
  // The step that asked for a value the check already graded was dropped, and
  // the one that asked a yes or no took a new id when its task changed (the
  // task-change contract).
  retired: {
    formula: {
      release: '1.3.0',
      was: {
        en: 'Work out the mutual inclination from the elements, with the formula.',
        es: 'Calcular la inclinación mutua a partir de los elementos, con la fórmula.',
      },
    },
    'flat-enough': {
      to: 'flat-job',
      release: '1.3.0',
      was: {
        en: 'Say, yes or no, whether a flat model is a good approximation.',
        es: 'Decir, con un sí o un no, si un modelo plano es una buena aproximación.',
      },
    },
  },
  steps: [
    { id: 'intro', kind: 'read', path: 'both' },
    {
      id: 'open',
      kind: 'do',
      path: 'both',
      go: {
        open: 'same-tilt',
        set: { preset: 'oblique', tool: 'elements', a: 'b' },
      },
      check: { kind: 'tool', target: 'same-tilt', tool: 'elements', a: 'b' },
    },
    {
      id: 'inclination-b',
      kind: 'answer',
      path: 'both',
      expect: { answer: 'inclinationB', tolerance: 0.1, unit: 'deg' },
    },
    {
      id: 'inclination-c',
      kind: 'answer',
      path: 'both',
      expect: { answer: 'inclinationC', tolerance: 0.1, unit: 'deg' },
    },
    {
      id: 'predict',
      kind: 'choose',
      path: 'both',
      options: ['same', 'different'],
      correct: null,
    },
    {
      id: 'between',
      kind: 'do',
      path: 'both',
      go: { set: { tool: 'between', a: 'b', b: 'c' } },
      check: {
        kind: 'tool',
        target: 'same-tilt',
        tool: 'between',
        a: 'b',
        b: 'c',
      },
    },
    {
      id: 'mutual',
      kind: 'answer',
      path: 'both',
      answers: 'predict',
      expect: { answer: 'mutualSameTilt', tolerance: 0.1, unit: 'deg' },
    },
    {
      id: 'planes',
      kind: 'choose',
      path: 'both',
      options: ['same', 'different'],
      correct: 'different',
      answers: 'predict',
    },
    {
      id: 'open-r3',
      kind: 'do',
      path: 'both',
      go: { open: 'R3', set: { tool: 'between', a: 'inner', b: 'outer' } },
      check: {
        kind: 'tool',
        target: 'R3',
        tool: 'between',
        a: 'inner',
        b: 'outer',
      },
    },
    {
      id: 'mutual-r3',
      kind: 'answer',
      path: 'both',
      expect: { answer: 'mutualR3', tolerance: 0.02, unit: 'deg' },
    },
    {
      id: 'flat-error',
      kind: 'answer',
      path: 'advanced',
      expect: {
        answer: 'flatError',
        tolerance: 0.00002,
        unit: ANSWER_UNIT.fraction,
      },
    },
    {
      id: 'flat-job',
      kind: 'choose',
      path: 'both',
      options: ['sketch', 'transit', 'both', 'neither'],
      correct: { answer: 'flatJob' },
    },
    { id: 'flat', kind: 'read', path: 'both' },
    { id: 'limits', kind: 'read', path: 'both' },
    { id: 'reflect', kind: 'explain', path: 'both', minWords: 25 },
  ],
};

export const SEEN = {
  id: 'l3-seen',
  mode: 'kepler',
  minutes: { intro: 30, advanced: 40 },
  depths: ['core', 'advanced'],
  level: 'intro',
  tags: ['exoplanets', 'observing', 'orbits'],
  steps: [
    { id: 'intro', kind: 'read', path: 'both' },
    {
      id: 'open-binary',
      kind: 'do',
      path: 'both',
      go: {
        open: 'seen-binary',
        set: { tool: 'elements', a: 'companion', plane: 'system' },
        panel: true,
      },
      check: {
        kind: 'tool',
        target: 'seen-binary',
        tool: 'elements',
        a: 'companion',
      },
    },
    {
      id: 'observe',
      kind: 'do',
      path: 'both',
      go: { observer: { az: -90, el: 0 }, set: { plane: 'sky' } },
      check: { kind: 'plane', target: 'seen-binary', plane: 'sky' },
    },
    {
      id: 'i-sky',
      kind: 'answer',
      path: 'both',
      expect: { answer: 'skyIncl', tolerance: 0.1, unit: 'deg' },
    },
    {
      id: 'predict-centre',
      kind: 'choose',
      path: 'both',
      options: ['yes', 'no'],
      correct: null,
    },
    {
      id: 'major',
      kind: 'answer',
      path: 'both',
      expect: {
        answer: 'apparentMajor',
        tolerance: 0.01,
        unit: ANSWER_UNIT.none,
      },
    },
    {
      id: 'minor',
      kind: 'answer',
      path: 'both',
      expect: {
        answer: 'apparentMinor',
        tolerance: 0.01,
        unit: ANSWER_UNIT.none,
      },
    },
    {
      id: 'offset',
      kind: 'answer',
      path: 'both',
      expect: {
        answer: 'centerOffset',
        tolerance: 0.01,
        unit: ANSWER_UNIT.none,
      },
    },
    {
      id: 'centre',
      kind: 'choose',
      path: 'both',
      options: ['yes', 'no'],
      correct: { answer: 'primaryCentred' },
      answers: 'predict-centre',
    },
    {
      id: 'open-eclipse',
      kind: 'do',
      path: 'both',
      go: {
        open: 'seen-eclipse',
        set: { tool: 'elements', a: 'planet', plane: 'system' },
        observer: { az: -90, el: 0 },
      },
      check: {
        kind: 'tool',
        target: 'seen-eclipse',
        tool: 'elements',
        a: 'planet',
      },
    },
    {
      id: 'impact',
      kind: 'answer',
      path: 'both',
      expect: {
        answer: 'impactStar',
        tolerance: 0.02,
        unit: ANSWER_UNIT.starRadii,
      },
    },
    {
      id: 'transits',
      kind: 'choose',
      path: 'both',
      options: ['yes', 'no'],
      correct: { answer: 'transits' },
    },
    {
      id: 'predict-omega',
      kind: 'choose',
      path: 'both',
      options: ['kept', 'lost'],
      correct: null,
    },
    {
      id: 'edit-omega',
      kind: 'do',
      path: 'both',
      go: { edit: { planet: { omega: 90 } } },
      check: {
        kind: 'elements',
        target: 'seen-eclipse',
        body: 'planet',
        quantity: 'omega',
        value: 90,
        tolerance: 0.5,
      },
    },
    {
      id: 'impact-after',
      kind: 'answer',
      path: 'both',
      expect: {
        answer: 'impactStar',
        tolerance: 0.02,
        unit: ANSWER_UNIT.starRadii,
      },
    },
    {
      id: 'outcome',
      kind: 'choose',
      path: 'both',
      options: ['kept', 'lost'],
      correct: { answer: 'transitLost' },
      answers: 'predict-omega',
    },
    {
      id: 'restore',
      kind: 'do',
      path: 'advanced',
      go: { edit: { planet: { omega: 270 } } },
      check: {
        kind: 'elements',
        target: 'seen-eclipse',
        body: 'planet',
        quantity: 'omega',
        value: 270,
        tolerance: 0.5,
      },
    },
    {
      id: 'chord',
      kind: 'answer',
      path: 'advanced',
      expect: {
        answer: 'chordStar',
        tolerance: 0.02,
        unit: ANSWER_UNIT.starRadii,
      },
    },
    { id: 'flat', kind: 'read', path: 'both' },
    { id: 'limits', kind: 'read', path: 'both' },
    { id: 'reflect', kind: 'explain', path: 'both', minWords: 25 },
  ],
};
