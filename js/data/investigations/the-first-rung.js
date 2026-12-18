// =============================================================================
// The First Rung
// -----------------------------------------------------------------------------
// Content only, no imports: every step that needs a live number is handed a
// `ctx` by the engine. The card paragraph is written once in summaries.js (and
// summaries.es.js). Every step carries a `sid`, an opaque stable id that student
// progress is keyed by (js/investigations/progressSchema.js): reword a step,
// move it, translate it, never change its sid.
//
// The instrument is the variable-star family's "leavitt-law" tool, here on its
// two host galaxies (js/variableWidgets.js over js/kernels/variables/
// ladder.js): the relation fitted on the Large Magellanic Cloud is slid onto the
// Cepheids of NGC 4258 and M101, and the slide is the distance modulus, with a
// four-term error budget. NGC 4258 has an independent distance from water masers
// (Reid, Pesce and Riess 2019). The Large Magellanic Cloud's distance is a
// published value (Pietrzynski et al. 2019). Not linked: the Hubble constant;
// Prompt 91 has not landed. The numbers a student reads are checked by
// tests/variableInvestigations.test.js.
// =============================================================================

// The canvas is quiet for the whole lesson: the instrument is the subject, and
// two model stars it does not drive would only look like part of it.
const LEAVITT = (values = {}) => ({ id: 'leavitt-law', values });

const THE_FIRST_RUNG = {
  id: 'the-first-rung',
  thumbnail: 'images/investigations/the-first-rung.webp',
  title: 'The First Rung',
  subtitle:
    'The distance to two galaxies from their Cepheids, with every error accounted for',
  duration: '12-20 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 19, section: null },
  courseLevel: 'majors',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'logarithms',
  prerequisites: ['leavitts-law'],
  tags: ['observing', 'stars', 'galaxies'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'predict-the-maser-check': {
      to: 'predict-the-maser-gap',
      release: '3.1',
      was: {
        en: 'Predict whether the Cepheid and maser distance moduli of NGC 4258 agree within both errors (they do).',
        es: 'Predecir si los módulos de distancia de NGC 4258 por cefeidas y por máseres coinciden dentro de ambos errores (coinciden).',
      },
    },
    'from-modulus-to-distance': {
      to: 'the-clouds-distance',
      release: '3.1',
      was: {
        en: 'Use NGC 4258’s distance modulus of 29.403 to work out its distance in megaparsecs and check the instrument’s figure.',
        es: 'Usar el módulo de distancia de NGC 4258, 29,403, para calcular su distancia en megaparsecs y comprobar la cifra del instrumento.',
      },
    },
    'the-error-in-percent': {
      to: 'from-the-rung-to-the-hubble-constant',
      release: '3.1',
      was: {
        en: 'Take NGC 4258’s total error of 0.051 magnitudes and give the distance’s error in percent.',
        es: 'Tomar el error total de NGC 4258, 0,051 magnitudes, y dar el error de la distancia en porcentaje.',
      },
    },
    'ten-hosts': {
      to: 'the-ten-host-mean',
      release: '3.1',
      was: {
        en: 'For ten galaxies like NGC 4258 calibrated on the same Cloud, divide the host term by √10, keep the calibration and the Cloud’s distance as they are, and add the three in quadrature to find the error of the mean modulus.',
        es: 'Para diez galaxias como NGC 4258 calibradas con la misma Nube, dividir el término del anfitrión por √10, dejar la calibración y la distancia de la Nube como están y sumar los tres en cuadratura para hallar el error del módulo medio.',
      },
    },
  },
  objectives: [
    'Measure a galaxy’s distance modulus by sliding the Cepheid relation onto its Cepheids, and turn it into a distance',
    'Check a Cepheid distance against an independent one and say whether they agree within their errors',
    'Read an error budget and say which term limits the distance and which do not matter',
    'Say what is not corrected and what this first rung does not reach',
  ],
  steps: [
    {
      sid: 'sliding-the-relation',
      canvas: 'quiet',
      type: 'read',
      title: 'Sliding the relation',
      body: `A Cepheid’s period gives its luminosity, and its luminosity with its
             measured brightness gives its distance. In practice you do not do it
             star by star: you fit the relation on stars at a known distance,
             then slide the whole line up or down until it passes through another
             galaxy’s Cepheids. The slide, in magnitudes, is the
             <strong>distance modulus</strong>, μ, the difference between how
             bright the stars look and how bright they are. The distance is
             10<sup>(μ+5)/5</sup> parsecs.
             \n\nThe instrument has the relation of the Large Magellanic Cloud as
             the pale line. Choose a galaxy: its Cepheids appear as colored dots
             and the warm line is the slid relation. These are
             <strong>authentic</strong> Hubble measurements, thinned to every
             fourth star.`,
      tool: LEAVITT({ host: 1 }),
    },
    {
      sid: 'a-maser-galaxy',
      type: 'measure',
      title: 'NGC 4258',
      body: `Choose <strong>NGC 4258</strong>, a spiral galaxy in Canes Venatici.
             Read its <strong>distance modulus</strong> and its
             <strong>distance</strong> in megaparsecs.`,
      fields: [
        {
          id: 'mu',
          label: 'Distance modulus',
          unit: 'mag',
          want: '29.40',
          source: { tool: 'mu' },
        },
        {
          id: 'd',
          label: 'Distance',
          unit: 'Mpc',
          want: '7.59',
          source: { tool: 'distance' },
        },
      ],
      validate: v => {
        if (![v.mu, v.d].every(Number.isFinite)) return null;
        if (Math.abs(v.mu - 29.4) <= 0.02 && Math.abs(v.d - 7.59) <= 0.08) {
          return {
            level: 'ok',
            message:
              '29.40 ± 0.05 magnitudes, which is 7.59 ± 0.18 megaparsecs, about 25 million light-years, from 111 Cepheids. The slide is 10.9 magnitudes from the Magellanic Cloud’s 18.48: the galaxy is 153 times as far, so a Cepheid in it looks 23,000 times fainter than the same star in the cloud.',
          };
        }
        return {
          level: 'error',
          message:
            'Pick “NGC 4258” and read “Distance modulus” (magnitudes) and “Distance” (megaparsecs).',
        };
      },
      tool: LEAVITT({ host: 2 }),
    },
    {
      sid: 'predict-the-maser-gap',
      type: 'predict',
      reveal: 'the-maser-check',
      title: 'How far apart',
      body: `NGC 4258 has a second, independent distance. Water masers in its
             nucleus orbit the central black hole, and their motion gives the
             distance geometrically, with no Cepheid in it; the instrument lists
             it as a distance modulus with its own error. Do not change the
             instrument yet.`,
      prompt:
        'The Cepheid distance modulus you read will lie from the maser one by&hellip;',
      options: [
        'less than one of the maser value’s own errors',
        'between one and three of the maser value’s own errors',
        'more than three of the maser value’s own errors',
        'nothing that can be said: one is a modulus and the other a distance',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'modulus-or-distance',
          option: 3,
          say: 'A distance modulus and a distance are the same quantity in two units, so they can be compared; the instrument lists the maser value as a modulus for that reason.',
        },
      ],
      hints: [
        'Both numbers measure the same distance. If both are right, how far apart would you expect them to fall, counted in the size of the error?',
      ],
      because:
        'Less than one. The two methods share no steps except the Large Magellanic Cloud’s distance on the Cepheid side, so if both are right they scatter about the same value by about their errors. The next step reads the maser value.',
      tool: LEAVITT({ host: 0 }),
    },
    {
      sid: 'the-maser-check',
      type: 'measure',
      title: 'The maser check',
      body: `Choose <strong>NGC 4258</strong> again and read the <strong>distance
             modulus from water masers</strong> the instrument lists, and its
             error.`,
      fields: [
        {
          id: 'maser',
          label: 'Maser distance modulus',
          unit: 'mag',
          want: '29.40',
        },
        { id: 'sigma', label: 'Its error', unit: 'mag', want: '0.032' },
      ],
      validate: v => {
        if (![v.maser, v.sigma].every(Number.isFinite)) return null;
        if (
          Math.abs(v.maser - 29.4) <= 0.02 &&
          Math.abs(v.sigma - 0.032) <= 0.004
        ) {
          return {
            level: 'ok',
            message:
              '29.397 ± 0.032 from the masers against 29.403 ± 0.051 from the Cepheids: they differ by 0.006 magnitudes, 0.19 of the maser value’s own error and 0.1 of the combined error 0.060. That is agreement: the Cepheid ladder, anchored on the Magellanic Cloud, reproduces a geometric distance to under one percent of it.',
          };
        }
        return {
          level: 'error',
          message:
            'With “NGC 4258” chosen, read “Distance modulus from water masers” and the error that follows it.',
        };
      },
      tool: LEAVITT({ host: 0 }),
    },
    {
      sid: 'which-term-dominates',
      type: 'predict',
      reveal: 'the-budget',
      title: 'Which error is the largest',
      body: `The error of a galaxy’s distance modulus has four parts, added in
             quadrature, so the largest one sets most of the total. They are the
             galaxy’s own scatter (how far its Cepheids lie from the slid line,
             averaged over the stars it has), the error in the Magellanic
             Cloud’s distance, the error in the calibration’s zero point from
             the Cloud’s 339 Cepheids, and the error from carrying the slope
             across to the galaxy’s periods. Do not change the instrument yet.`,
      prompt: 'For NGC 4258 the largest of the four will be&hellip;',
      options: [
        'the galaxy’s own scatter',
        'the error in the Magellanic Cloud’s distance',
        'the error in the calibration’s zero point',
        'the error from carrying the slope across',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'anchor-largest',
          option: 1,
          say: 'The Cloud’s distance is a large term, and it will be the floor once a galaxy’s scatter is averaged down, but for a galaxy with only its own Cepheids to average it is not the largest.',
        },
      ],
      hints: [
        'Which of the four depend on how many Cepheids a galaxy has, and which on a number measured once?',
      ],
      because:
        'The galaxy’s own scatter: a galaxy has far fewer Cepheids than the Cloud, so its average is the least well known. The next step reads all four terms.',
      tool: LEAVITT({ host: 0 }),
    },
    {
      sid: 'the-budget',
      type: 'measure',
      title: 'The budget',
      body: `Choose <strong>NGC 4258</strong> and read the budget the
             instrument lists for its distance modulus. Take the two terms
             you predicted about: the <strong>error from this galaxy’s
             scatter</strong> and the <strong>error in the Magellanic Cloud’s
             distance</strong>.`,
      fields: [
        {
          id: 'host',
          label: 'From this galaxy’s scatter',
          unit: 'mag',
          want: '0.043',
        },
        {
          id: 'lmc',
          label: 'From the Cloud’s distance',
          unit: 'mag',
          want: '0.026',
        },
      ],
      validate: v => {
        if (![v.host, v.lmc].every(Number.isFinite)) return null;
        if (
          Math.abs(v.host - 0.043) <= 0.003 &&
          Math.abs(v.lmc - 0.026) <= 0.002
        ) {
          return {
            level: 'ok',
            message:
              'The galaxy’s own scatter (0.043) and the Cloud’s distance (0.026) between them make the whole 0.051. The other two terms are tiny: the calibration’s scatter, 0.005, and the slope carried across, 0.0002, because NGC 4258’s Cepheids have about the same periods as the cloud’s. Quadrature means the larger terms dominate: 0.043 and 0.026 make 0.050 together, and the last two add almost nothing.',
          };
        }
        return {
          level: 'error',
          message:
            'Read “Error from this galaxy’s scatter” and “Error in the Magellanic Cloud’s distance”, both in magnitudes, with NGC 4258 chosen.',
        };
      },
      tool: LEAVITT({ host: 0 }),
    },
    {
      sid: 'what-limits-it',
      type: 'question',
      kind: 'choice',
      title: 'What limits the distance',
      body: `The four terms are the galaxy’s scatter over its Cepheids, the
             Cloud’s distance, the calibration’s scatter over the Cloud’s 339
             Cepheids and the slope.`,
      prompt:
        'Which of these would shrink if you found ten times as many Cepheids in both galaxies?',
      options: [
        'All four, to a tenth',
        'The two scatter terms, which fall as one over the square root of the number of stars, but not the Cloud’s distance, which is a separate measurement',
        'Only the Cloud’s distance',
        'None: more stars never helps',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'all-shrink',
          option: 0,
          say: 'Scatter terms fall as one over √N, so ten times the stars helps by a factor of 3, not 10; and the Cloud’s distance does not fall at all, because it is a different measurement.',
        },
        {
          id: 'never',
          option: 3,
          say: 'More stars do help the scatter terms. They just cannot reach the part of the error that comes from outside the Cepheids.',
        },
      ],
      hints: [
        'Ask for each term whether it is an average over stars, or a number that came from somewhere else.',
      ],
      because:
        'The galaxy and calibration terms are averages over stars and shrink as 1/√N; the Cloud’s distance is a fixed input with its own error. With a hundred times the stars the scatter terms would be negligible and the Cloud’s 0.026 would set the floor, 1.2 percent in distance. That floor is why anchors matter so much to the distance ladder.',
      tool: LEAVITT({ host: 1 }),
    },
    {
      sid: 'another-galaxy',
      type: 'measure',
      title: 'M101',
      body: `Choose <strong>M101</strong>, the Pinwheel Galaxy, and read its
             <strong>distance modulus</strong> and its
             <strong>distance</strong>.`,
      fields: [
        {
          id: 'mu',
          label: 'Distance modulus',
          unit: 'mag',
          want: '29.21',
          source: { tool: 'mu' },
        },
        {
          id: 'd',
          label: 'Distance',
          unit: 'Mpc',
          want: '6.95',
          source: { tool: 'distance' },
        },
      ],
      validate: v => {
        if (![v.mu, v.d].every(Number.isFinite)) return null;
        if (Math.abs(v.mu - 29.21) <= 0.02 && Math.abs(v.d - 6.95) <= 0.08) {
          return {
            level: 'ok',
            message:
              '29.21 ± 0.05 magnitudes: 6.95 ± 0.17 megaparsecs, about 23 million light-years, from 65 Cepheids. M101 comes out 0.2 magnitudes nearer than NGC 4258, which is 8 percent nearer; the slope term here is larger (0.002) because M101’s Cepheids differ more in period from the cloud’s.',
          };
        }
        return {
          level: 'error',
          message:
            'Pick “M101” and read “Distance modulus” (magnitudes) and “Distance” (megaparsecs).',
        };
      },
      tool: LEAVITT({ host: 1 }),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `Sliding the Magellanic Cloud’s Cepheid relation onto NGC 4258’s
             Cepheids gives a distance modulus of 29.40 ± 0.05, 7.59 ± 0.18
             megaparsecs, and the geometric distance from masers agrees to a tenth
             of the combined error. M101 comes out at 6.95 ± 0.17 megaparsecs.
             The error is the galaxy’s own scatter and the cloud’s distance; the
             rest does not matter.
             \n\nThis is the first rung of the distance ladder: Cepheids reach
             galaxies tens of millions of light-years away, and supernovae,
             calibrated on them, reach much farther. Not corrected here: the
             effect of metal content on the Cepheids, crowding in the images,
             and the covariance in the table’s errors, which the scatter about
             the relation stands in for. The link from this ladder to the
             Hubble constant is made in <em>Standard Candles</em>: the error
             of a rung is the error it passes on, and the advanced step here
             counts it. The supernova hosts that would carry the ladder to the
             Hubble constant are not in this investigation.`,
      tool: LEAVITT({ host: 1 }),
    },
  ],
};

export default THE_FIRST_RUNG;
