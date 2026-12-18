// =============================================================================
// The three image measurement investigations (English)
// -----------------------------------------------------------------------------
// How Far Is That Star?, A Binary Star's Orbit and What Is in This Field?, moved
// out of measurement-sequence.js, which re-exports them, so that file stays under
// its line ceiling (D-R10-67 holds the lessons; D-R4-404-01 to -09 the revisions).
// Content only: every number a step states is recomputed in
// tests/imageInvestigations.test.js and tests/fieldLesson.test.js from the
// instruments (js/imagingWidgets.js). The data are synthetic and the truth is
// known. Every step carries a `sid`, an opaque stable id that student progress is
// keyed by: reword a step, move it, translate it, never change its sid.
// =============================================================================

/** A field read from the instrument row `tool` by Take reading (a reading with its provenance, not a typed number). */
const TAKE = (id, label, tool, extra = {}) => ({
  id,
  label,
  source: { tool },
  ...extra,
});
const near = (x, target, tolerance) =>
  Number.isFinite(x) && Math.abs(x - target) <= tolerance;

// -----------------------------------------------------------------------------
// The image investigations (Prompt 191): three more lessons in this file, on the
// image-measurement instruments (js/imagingWidgets.js). Same rules as above.
// -----------------------------------------------------------------------------
const SP = (values = {}, hide = ['zero'], start = null) => ({
  id: 'star-parallax',
  values,
  hide,
  ...(start ? { start } : {}),
});
const BO = (values = {}, hide = ['plx'], start = null) => ({
  id: 'binary-orbit',
  values,
  hide,
  ...(start ? { start } : {}),
});

// -----------------------------------------------------------------------------
// 5. How far is that star?
// -----------------------------------------------------------------------------
export const HOW_FAR_IS_THAT_STAR = {
  id: 'how-far-is-that-star',
  thumbnail: 'images/investigations/how-far-is-that-star.webp',
  title: 'How Far Is That Star?',
  subtitle:
    'A shift, a motion and a parallax from fourteen positions of one star',
  duration: '20-30 min',
  level: 'Majors and upper-level astronomy',
  audience: 'intro',
  textbook: { chapter: 19, section: '19.1' },
  courseLevel: 'majors',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'algebra',
  prerequisites: ['what-does-plus-minus-claim'],
  tags: ['observing'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'six-epochs': {
      to: 'fewest-epochs',
      release: '3.1',
      was: {
        en: 'Choose 6 epochs with parallax and motion and say what the tool reports: it gives no parallax below eight epochs.',
        es: 'Elegir 6 épocas con paralaje y movimiento y decir qué informa la herramienta: no da paralaje con menos de ocho épocas.',
      },
    },
    'how-many-sigma': {
      to: 'the-parallax-error-share',
      release: '3.1',
      was: {
        en: 'Divide the parallax by its uncertainty, both from the panel with 14 epochs.',
        es: 'Dividir el paralaje entre su incertidumbre, ambos del panel con 14 épocas.',
      },
    },
  },
  objectives: [
    'Say why a shift between two positions is not a distance, and what a two-epoch shift assumes',
    'Say why a straight proper motion cannot describe a star that has a parallax, and read the chi-square that says so',
    'Read a parallax and a distance with an interval from a well-sampled series, and say what the interval claims',
    'Say what a relative parallax leaves out, and why too few epochs are refused',
  ],
  steps: [
    {
      sid: 'fourteen-positions',
      type: 'read',
      title: 'One star, fourteen dates',
      body: `A star&rsquo;s position on the sky has been measured at fourteen dates over
             almost two years. The data are <strong>synthetic</strong>: a star was put at a
             distance and given a motion that we chose, seen from the Earth&rsquo;s real
             orbit, and each position was given a random error of 4 milliarcseconds
             (mas). The truth is withheld until the end.
             \n\nTwo things move a star on the sky. Its own motion through space,
             its <strong>proper motion</strong>, is steady. The Earth&rsquo;s motion around the
             Sun makes a nearby star trace a small loop once a year, its
             <strong>parallax</strong>, and the nearer the star, the bigger the loop. A parallax
             of p seconds of arc is a distance of 1/p parsecs.`,
      tool: SP({ fit: 2, n: 14 }),
    },
    {
      sid: 'predict-the-shift',
      type: 'predict',
      reveal: 'the-shift',
      title: 'Does a shift give a distance?',
      body: `Take the first and the last of the fourteen positions. They differ: the
             star has moved.`,
      prompt: 'That shift between two positions&hellip;',
      options: [
        'gives the distance: the bigger the shift, the nearer the star',
        'cannot tell the star’s own motion from a parallax, so it gives no distance',
        'gives the distance if the two positions are a year apart',
        'is zero, because stars do not move',
      ],
      answer: 1,
      hints: ['What else, besides distance, moves a star between two dates?'],
      because:
        'It cannot tell the two apart. Between two dates the star has moved by its own motion and by a different part of its yearly loop, and one pair of positions has no way to say how much is which. The tool labels such a result a shift under a fixed-motion assumption, and gives no parallax or distance for it.',
      // The tool labels a shift a fixed-motion assumption and prints the parallax it could hide,
      // which is the answer: both rows are held until `the-shift`.
      tool: { ...SP({ fit: 0, n: 14 }), withhold: ['label', 'lever'] },
    },
    {
      sid: 'the-shift',
      type: 'measure',
      title: 'The shift, first to last',
      body: `Set <strong>What to fit</strong> to the two-epoch shift and use all 14 epochs, so
             the shift is from the first position to the last. Read the size of the shift
             and the rate it would be if it were all motion.`,
      fields: [
        TAKE('sep', 'Size of the shift', 'sep', { unit: 'mas', want: '549' }),
        TAKE(
          'rate',
          'Rate if it were all motion, in arcseconds a year',
          'rate',
          {
            unit: '',
            want: '0.287',
          }
        ),
      ],
      validate: v => {
        if (![v.sep, v.rate].every(Number.isFinite)) return null;
        if (near(v.sep, 549, 5) && near(v.rate, 0.287, 0.004)) {
          return {
            level: 'ok',
            message:
              'The star shifted 549 mas in 1.92 years: 0.287 arcsec a year if it were all motion. The result carries its label: a shift under a fixed-motion assumption, not a parallax, so there is no distance in it.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose the two-epoch shift with 14 epochs, then read “Size of the shift” and “Rate if it were all motion”.',
        };
      },
      tool: SP({ fit: 0, n: 14 }, undefined, { fit: 0, n: 6 }),
    },
    {
      sid: 'predict-a-straight-line',
      type: 'predict',
      reveal: 'a-straight-line-fails',
      title: 'Does a straight line describe the path?',
      body: `Now fit all fourteen positions with a proper motion alone: a straight line
             at a steady speed, with no parallax.`,
      prompt: 'A straight line&hellip;',
      options: [
        'will describe the path, because stars move in straight lines',
        'will not describe it, because the yearly loop lies off any straight line',
        'will describe it if the errors are made large enough',
        'will describe it, because the loop is smaller than the errors',
      ],
      answer: 1,
      hints: [
        'Next you fit it yourself. In the panel, the rows that start “Chi-square” and “Residuals” say how well a model describes the positions.',
      ],
      because:
        'It will not. The loop is about fifteen times the 4 mas error of one position, so every position that is off the line is off it by a lot. A model that cannot make a loop cannot describe a star that makes one.',
      // Opens on the two-epoch shift, and keeps the fit's chi-square, its degrees of freedom, the
      // chance and the verdict off the panel until `a-straight-line-fails` asks for them.
      tool: {
        ...SP({ fit: 1, n: 14 }, ['zero'], { fit: 0, n: 14 }),
        withhold: ['chi2', 'dof', 'pValue', 'verdict'],
      },
    },
    {
      sid: 'a-straight-line-fails',
      type: 'measure',
      title: 'The straight line, judged',
      body: `Set <strong>What to fit</strong> to the proper motion, with 14 epochs. Read the
             chi-square of the fit and its degrees of freedom: 28 numbers (14 positions in
             two coordinates) less the four the line has.`,
      fields: [
        TAKE('chi2', 'Chi-square of the fit', 'chi2', {
          unit: '',
          want: '1576',
        }),
        TAKE('dof', 'Degrees of freedom', 'dof', { unit: '', want: '24' }),
      ],
      validate: v => {
        if (![v.chi2, v.dof].every(Number.isFinite)) return null;
        if (near(v.chi2, 1576, 12) && near(v.dof, 24, 0.5)) {
          return {
            level: 'ok',
            message:
              'A chi-square of 1576 for 24 degrees of freedom: each position misses the line by about eight of its own error bars, where a line that described the star would miss by about one. The tool says the residuals are not consistent with the errors, and the straight line is refused as a description.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose the proper motion with 14 epochs, then read “Chi-square of the fit” and “Degrees of freedom”.',
        };
      },
      tool: SP({ fit: 1, n: 14 }, undefined, { fit: 1, n: 6 }),
    },
    {
      sid: 'the-parallax',
      type: 'measure',
      title: 'Parallax and motion together',
      body: `Set <strong>What to fit</strong> to parallax and motion, with 14 epochs. Read the
             parallax, its uncertainty and the distance.`,
      fields: [
        TAKE('p', 'Parallax, relative', 'parallax', {
          unit: 'mas',
          want: '60.3',
        }),
        {
          id: 'sigma',
          label: 'Uncertainty of the parallax',
          unit: 'mas',
          want: '1.5',
        },
        TAKE('d', 'Distance, 1 over the parallax', 'distance', {
          unit: 'pc',
          want: '16.6',
        }),
      ],
      validate: v => {
        if (![v.p, v.sigma, v.d].every(Number.isFinite)) return null;
        if (
          near(v.p, 60.3, 0.5) &&
          near(v.sigma, 1.53, 0.1) &&
          near(v.d, 16.6, 0.15)
        ) {
          return {
            level: 'ok',
            message:
              'A parallax of 60.3 ± 1.5 mas is a distance of about 16.6 parsecs, and the residuals are now consistent with the errors (chi-square 13.2 for 23 degrees of freedom). A model with the loop describes the star; one without it did not.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose parallax and motion with 14 epochs, then read “Parallax, relative”, its uncertainty and “Distance, 1 over the parallax”.',
        };
      },
      tool: SP({ fit: 2, n: 14 }, undefined, { fit: 2, n: 8 }),
    },
    {
      sid: 'what-the-interval-says',
      type: 'question',
      kind: 'choice',
      title: 'What the interval says',
      body: `Read the distance in the panel, with its 68 percent interval and its 95
             percent interval, and the parallax with its uncertainty.`,
      prompt: 'Which sentence does the result support?',
      options: [
        'The star is at the distance the panel gives, exactly',
        'If the reference stars have no parallax of their own, the distance is about the middle of the 68 percent interval, and repeating the measurement would give an interval that holds the true distance about two times in three',
        'The star is certainly inside the 68 percent interval',
        'The star is at the distance the panel gives, plus or minus the uncertainty of the parallax in parsecs',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'exact',
          option: 0,
          say: 'One over the parallax is the middle of an interval and not an exact distance: with an error on the parallax, the distance has one too, and it is not even symmetric. Compare how far the interval reaches on each side of the distance.',
        },
        {
          id: 'certain',
          option: 2,
          say: 'A 68 percent interval is a statement about repeats: about one in three would miss it. “Certainly” is a claim no interval makes.',
        },
        {
          id: 'mixed-units',
          option: 3,
          say: 'The uncertainty of the parallax is in milliarcseconds. The distance’s own interval comes from 1 over the ends of the parallax’s, and is not the same number in parsecs.',
        },
      ],
      hints: [
        'Look in the panel at the line that says what the parallax is relative to, and at what an interval promises about repeats.',
      ],
      because:
        'The interval is a statement about repeats of the measurement, as in What Does ± Claim?, and about the frame: the parallax is relative to the reference stars, so the distance is never smaller than the true one if they have a parallax of their own.',
      tool: SP({ fit: 2, n: 14 }),
    },
    {
      sid: 'fewest-epochs',
      type: 'measure',
      title: 'The fewest epochs that give a parallax',
      body: `Keep <strong>What to fit</strong> at parallax and motion. The instrument opens with
             only a few epochs. Raise <strong>Epochs used</strong> one at a time and watch the
             panel&rsquo;s status after each. Find the fewest epochs for which the panel
             gives a parallax, and read that parallax there.`,
      fields: [
        TAKE('n', 'Fewest epochs that give a parallax', 'n', {
          unit: '',
          want: '8',
        }),
        TAKE('p', 'Parallax, relative, at that count', 'parallax', {
          unit: 'mas',
          want: '61.4',
        }),
      ],
      validate: v => {
        if (![v.n, v.p].every(Number.isFinite)) return null;
        if (v.n === 8 && near(v.p, 61.4, 0.1)) {
          return {
            level: 'ok',
            message:
              'Eight epochs give 61.4 ± 2.3 mas, against 60.3 ± 1.5 with all fourteen: nearly the same parallax with a wider bar. Seven epochs cover 0.88 of a year and are refused; eight cover 1.03 years. A refusal is a result, not a failure.',
          };
        }
        if (v.n > 8) {
          return {
            level: 'warn',
            message:
              'The panel gave a parallax at a lower count too. Lower “Epochs used” one at a time, and record the lowest count at which it still gives a number.',
          };
        }
        if (v.n < 8) {
          return {
            level: 'error',
            message:
              'The panel gives no parallax at that count. Raise “Epochs used” until the status changes, and record the first count that gives a number.',
          };
        }
        return {
          level: 'error',
          message:
            'Read “Parallax, relative” at the count you recorded, with parallax and motion fitted.',
        };
      },
      hints: [
        'Where does the panel say whether a parallax is constrained? Look at the first lines under “Time covered”.',
      ],
      tool: SP({ fit: 2, n: 8 }, undefined, { fit: 2, n: 5 }),
    },
    {
      sid: 'say-what-relative-means',
      type: 'question',
      kind: 'short',
      rubric:
        'Full credit for saying that a parallax needs about a year of coverage because it is the part of the motion that repeats yearly and must be told apart from the steady proper motion, and that a relative parallax is measured against reference stars that themselves have a parallax, so it is smaller than the absolute one by their mean parallax and the distance from it reads too large. Do not credit saying the distance is exact, or that relative means approximate.',
      title: 'Why a year, and what relative means',
      body: `Two things limited this distance beyond its interval: how many epochs there
             were, and the frame the parallax is measured in.`,
      prompt:
        'In two or three sentences: why does a parallax need epochs covering about a year, and what does “relative” say about the parallax you read?',
      tool: SP({ fit: 2, n: 14 }),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `A shift between two positions mixes a star&rsquo;s own motion with a parallax
             and gives no distance. A straight proper motion fitted to a star that has a
             parallax is rejected by its own chi-square, here 1576 for 24 degrees of freedom.
             With the loop in the model, fourteen epochs gave 60.3 &plusmn; 1.5 mas, about 16.6
             parsecs, with an interval. You found that the tool gives no parallax below eight
             epochs, which is the right answer, and that eight give a wider bar. The parallax is relative to the reference stars, so the
             distance is never smaller than the true one. The data were synthetic; the star
             was made at 16.67 parsecs, a parallax of 60 mas, and the interval holds that.`,
      tool: SP({ fit: 2, n: 14 }),
    },
  ],
};

// -----------------------------------------------------------------------------
// 6. A binary star's orbit
// -----------------------------------------------------------------------------
export const A_BINARY_STARS_ORBIT = {
  id: 'a-binary-stars-orbit',
  thumbnail: 'images/investigations/a-binary-stars-orbit.webp',
  title: 'A Binary Star’s Orbit',
  subtitle:
    'Positions over sixteen years, the orbit they fix, and the mass of the pair',
  duration: '20-30 min',
  level: 'Majors and upper-level astronomy',
  audience: 'intro',
  textbook: { chapter: 18, section: '18.2' },
  courseLevel: 'upper',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'algebra',
  prerequisites: ['how-far-is-that-star'],
  tags: ['observing'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'predict-the-shape': {
      to: 'predict-the-circle',
      release: '3.1',
      was: {
        en: 'Predict what shape the path on the sky of a tilted circular orbit would be.',
        es: 'Predecir qué forma tendría en el cielo la trayectoria de una órbita circular inclinada.',
      },
    },
    'a-circle-first': {
      to: 'what-the-refusal-says',
      release: '3.1',
      was: {
        en: 'Fit a circular orbit to all twelve epochs and choose what the tool reports.',
        es: 'Ajustar una órbita circular a las doce épocas y elegir qué informa la herramienta.',
      },
    },
    'the-elliptical-fit': {
      to: 'the-orbit-at-three-counts',
      release: '3.1',
      was: {
        en: 'Fit the elliptical orbit with twelve epochs and read the period, the semi-major axis and the eccentricity.',
        es: 'Ajustar la órbita elíptica con doce épocas y leer el período, el semieje mayor y la excentricidad.',
      },
    },
    'the-mass-sum': {
      to: 'the-mass-of-the-pair',
      release: '3.1',
      was: {
        en: 'Read the mass sum and the ends of its 68 percent interval with the parallax at 100 mas.',
        es: 'Leer la suma de masas y los extremos de su intervalo del 68 por ciento con el paralaje en 100 mas.',
      },
    },
    'six-epochs': {
      to: 'the-orbit-at-three-counts',
      release: '3.1',
      was: {
        en: 'Choose 6 epochs with the elliptical model and say what the tool reports: it gives no orbit below eight epochs.',
        es: 'Elegir 6 épocas con el modelo elíptico y decir qué informa la herramienta: no da órbita con menos de ocho épocas.',
      },
    },
  },
  objectives: [
    'Say why the path of a companion on the sky is an ellipse even for a circular orbit, and why a circular model is refused for an eccentric one',
    'Read an orbit from positions over time, with its period, size and eccentricity and their uncertainties',
    'Turn the size of the orbit and a parallax into astronomical units, and the period and size into a mass sum by Kepler&rsquo;s third law',
    'Say what the positions of a binary fix and what they leave open: the mass of each star, the node, and the distance behind the sum',
  ],
  steps: [
    {
      sid: 'twelve-positions',
      type: 'read',
      title: 'A companion, twelve dates',
      body: `A binary star is two stars that go round each other. Here the position of
             the fainter one, relative to the brighter, has been measured at twelve dates
             over sixteen years, each with an error of 15 milliarcseconds. The data are
             <strong>synthetic</strong>: a binary with elements we chose, seen at an angle, with
             random errors. The truth is withheld until the end.
             \n\nThe path on the sky is the orbit as seen at an angle. Its size in
             arcseconds, a, and its period, P, are what the positions fix. Kepler&rsquo;s third
             law then gives the mass of the pair, M = a³/P² in solar masses when a is in
             astronomical units and P in years, and a in astronomical units needs the distance:
             a parallax of p arcseconds makes a (au) = a (arcsec)/p. Positions alone fix only the
             <em>sum</em> of the two masses.`,
      tool: BO({ n: 12, model: 0 }),
    },
    {
      sid: 'predict-the-circle',
      type: 'predict',
      reveal: 'what-the-refusal-says',
      title: 'Will a circular orbit fit?',
      body: `A circular orbit, seen at an angle, also draws an ellipse on the sky. You are about
             to fit the twelve positions with a circular orbit, at whatever angle suits it
             best, and the fit will report a chi-square: how many times its own error bars the
             positions miss the model by, squared and added.`,
      prompt: 'The circular orbit will&hellip;',
      options: [
        'fit: a chi-square near its degrees of freedom, because a tilted circle is an ellipse on the sky',
        'not fit: a chi-square far above its degrees of freedom, because the orbit behind this ellipse is eccentric',
        'fit badly only because twelve positions are too few for any model',
        'fit better than any other model, with a chi-square well below its degrees of freedom',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'tilt-explains-it',
          option: 0,
          say: 'A tilt turns a circle into an ellipse, but it fixes the ellipse’s shape: its two axes are in the ratio the angle gives, and its center is the star. An eccentric orbit has its star off-center. Whether this path has that is what the chi-square tests.',
        },
        {
          id: 'too-few-positions',
          option: 2,
          say: 'Twelve positions are enough to fit a circle: it has fewer parameters than the positions can fix. A bad fit says the model, not the number of positions.',
        },
        {
          id: 'too-good',
          option: 3,
          say: 'A chi-square well below its degrees of freedom would mean the errors are overstated, and no model gets there by being the wrong shape.',
        },
      ],
      hints: [
        'Your prediction is held until you have read the fit. What does a chi-square close to the degrees of freedom say about a model?',
      ],
      because:
        'It will not fit. A circle seen at an angle is an ellipse with the star at its center; the true orbit is eccentric, and the star sits off-center. The chi-square says so, and the next two steps show it.',
      tool: BO({ n: 12, model: 1 }, undefined, { model: 0, n: 6 }),
    },
    {
      sid: 'a-circle-tried',
      type: 'measure',
      title: 'A circular orbit, tried',
      body: `Set <strong>Orbit model</strong> to circular, with all twelve epochs. Read the
             chi-square the panel gives for the circular fit.`,
      fields: [
        TAKE('chi2', 'Chi-square of the circular fit', 'why', {
          unit: '',
          want: '5225',
        }),
      ],
      validate: v => {
        if (![v.chi2].every(Number.isFinite)) return null;
        if (near(v.chi2, 5225, 30)) {
          return {
            level: 'ok',
            message:
              'A chi-square of 5225 for 19 degrees of freedom: each position misses the circle by about sixteen of its own error bars. The panel refuses the fit and gives no orbit.',
          };
        }
        return {
          level: 'error',
          message:
            'Set “Orbit model” to circular with 12 epochs, then read the chi-square in the panel’s refusal.',
        };
      },
      hints: [
        'Where does the panel say what is constrained, and why? Look at the line that starts “Why”.',
      ],
      tool: BO({ n: 12, model: 1 }, undefined, { model: 1, n: 6 }),
    },
    {
      sid: 'what-the-refusal-says',
      type: 'question',
      kind: 'choice',
      title: 'What the refusal says about the orbit',
      evidence: [{ step: 'a-circle-tried', field: 'chi2' }],
      compare:
        'Set your prediction beside the chi-square you read: a model that describes the positions leaves a chi-square near its degrees of freedom, and the circle left one far above.',
      body: `The panel refused the circular fit and gave no period for it.`,
      prompt: 'What does the refusal say about this binary?',
      options: [
        'Its orbit is circular, but the angle it is seen at is not the one the fit tried',
        'Its orbit is not circular: the positions miss any circle by many times their errors, so the orbit is eccentric',
        'The positions are too noisy to fit any orbit',
        'A circle fits, and the tool only warns that the fit is poor',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'wrong-angle',
          option: 0,
          say: 'The fit tried every angle, and the angle is one of its free parameters. The chi-square is what is left after the best angle.',
        },
        {
          id: 'too-noisy',
          option: 2,
          say: 'The same noise lets an elliptical orbit fit with a chi-square near its degrees of freedom. The errors are not too large for an orbit: this model is the wrong one.',
        },
        {
          id: 'note-and-report',
          option: 3,
          say: 'A warning does not undo a number. The tool gives no orbit from a model the data reject.',
        },
      ],
      hints: [
        'Where does the panel say what is constrained? Compare the chi-square with the degrees of freedom the line gives.',
      ],
      because:
        'The circular model is refused. Its chi-square is far above its degrees of freedom, so the positions miss it by many of their own error bars. The orbit is eccentric, and the data say so.',
      tool: BO({ n: 12, model: 1 }),
    },
    {
      sid: 'the-orbit-at-three-counts',
      type: 'measure',
      title: 'The orbit at 8, 10 and 12 epochs',
      body: `The instrument opens with the circular model and a few epochs. Choose the orbit
             model the positions allow. Then set <strong>Epochs used</strong> to 8, to 10 and to
             12, and at each take the period and its uncertainty. The panel gives no orbit
             at some counts and some models: that is its answer there.`,
      fields: [
        TAKE('p8', 'Period, 8 epochs', 'period', { unit: 'yr', want: '14.15' }),
        TAKE('s8', 'Uncertainty of the period, 8 epochs', 'periodErr', {
          unit: 'yr',
          want: '0.16',
        }),
        TAKE('p10', 'Period, 10 epochs', 'period', {
          unit: 'yr',
          want: '14.18',
        }),
        TAKE('s10', 'Uncertainty of the period, 10 epochs', 'periodErr', {
          unit: 'yr',
          want: '0.09',
        }),
        TAKE('p12', 'Period, 12 epochs', 'period', {
          unit: 'yr',
          want: '14.13',
        }),
        TAKE('s12', 'Uncertainty of the period, 12 epochs', 'periodErr', {
          unit: 'yr',
          want: '0.06',
        }),
      ],
      validate: v => {
        const all = [v.p8, v.s8, v.p10, v.s10, v.p12, v.s12];
        if (!all.every(Number.isFinite)) return null;
        if (
          near(v.p8, 14.15, 0.004) &&
          near(v.s8, 0.16, 0.004) &&
          near(v.p10, 14.18, 0.004) &&
          near(v.s10, 0.09, 0.004) &&
          near(v.p12, 14.13, 0.004) &&
          near(v.s12, 0.06, 0.004)
        ) {
          return {
            level: 'ok',
            message:
              'The period holds at 14.15, 14.18 and 14.13 years while its uncertainty falls from 0.16 to 0.09 to 0.06: more of the orbit does not move the period, it narrows it. Twelve epochs cover 1.16 of a period, the first count that covers more than one; below eight epochs the panel gives no orbit.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose the elliptical orbit, set “Epochs used” to 8, 10 and 12 in turn, and take “Period” and “Uncertainty of the period” at each count.',
        };
      },
      hints: [
        'Where does the panel say what is constrained? If a line starts with a refusal, change the model or the number of epochs.',
      ],
      tool: BO({ n: 12, model: 0 }, undefined, { model: 1, n: 6 }),
    },
    {
      sid: 'which-count-to-trust',
      type: 'question',
      kind: 'short',
      rubric:
        'Full credit for choosing a count and giving a reason from the three periods and their uncertainties: the period barely moves between 8, 10 and 12 epochs (14.15, 14.18, 14.13 years) while its uncertainty falls (0.16, 0.09, 0.06), and twelve epochs cover more than one period (1.16) where eight cover 0.74. A student who picks 12 for those reasons, or says all three give the same period but 12 has the smallest bar, is credited. Do not credit a choice with no reason, or choosing 8 because it is the fewest the tool accepts, or saying the period changes a lot.',
      title: 'Which epoch count would you trust?',
      body: `You took the period at three counts of epochs.`,
      prompt:
        'In two or three sentences: which count would you trust for the period, and what in your three readings is the reason?',
      tool: BO({ n: 12, model: 0 }),
    },
    {
      sid: 'from-arcseconds-to-au',
      type: 'question',
      kind: 'numeric',
      title: 'The orbit in astronomical units',
      body: `The binary&rsquo;s parallax, relative to its reference stars, is 100 mas: 0.100
             arcsecond. Turn the semi-major axis you read from the orbit fitted with twelve
             epochs into astronomical units.`,
      prompt: 'The semi-major axis',
      unit: 'AU',
      answer: 9.08,
      tolerance: 0.1,
      hints: [
        'a in au is a in arcseconds divided by the parallax in arcseconds.',
      ],
      worked:
        '0.908 ÷ 0.100 = 9.08 au. At 10 parsecs one arcsecond is 10 au, so the orbit’s 0.908 arcsecond is 9.08 au, a little more than the distance from the Sun to Saturn.',
      feedback: {
        close: 'Close. Divide the angle by the parallax, both in arcseconds.',
        'wrong-order-of-magnitude':
          'A power of ten out: divide by 0.100 arcsecond, not by 100.',
        off: 'a (arcseconds) ÷ parallax (arcseconds).',
      },
      tool: BO({ n: 12, model: 0 }),
    },
    {
      sid: 'the-mass-of-the-pair',
      type: 'measure',
      title: 'The mass of the pair',
      body: `Use the elliptical orbit with 12 epochs and set <strong>Parallax</strong> to 100 mas, the
             binary&rsquo;s parallax relative to its reference stars. Take the semi-major axis, the
             period and the parallax the panel used, then the mass sum. Its 68 percent interval
             carries the orbit&rsquo;s uncertainty and the parallax&rsquo;s, 4 mas, together: read how
             wide it is beside the mass sum.`,
      fields: [
        TAKE('a', 'Semi-major axis', 'a', { unit: 'arcsec', want: '0.908' }),
        TAKE('P', 'Period', 'period', { unit: 'yr', want: '14.13' }),
        TAKE('plx', 'Parallax used', 'plx', { unit: 'mas', want: '100' }),
        TAKE('m', 'Mass sum', 'mass', { unit: 'M_sun', want: '3.76' }),
      ],
      validate: v => {
        if (![v.a, v.P, v.plx, v.m].every(Number.isFinite)) return null;
        if (
          near(v.a, 0.908, 0.004) &&
          near(v.P, 14.13, 0.04) &&
          near(v.plx, 100, 0.5) &&
          near(v.m, 3.76, 0.03)
        ) {
          return {
            level: 'ok',
            message:
              'The two stars together weigh about 3.8 solar masses, between 3.3 and 4.2 at 68 percent. The interval is lopsided and wide, because the mass goes as the cube of the distance and the parallax is known to 4 percent.',
          };
        }
        if (Number.isFinite(v.plx) && !near(v.plx, 100, 0.5)) {
          return {
            level: 'error',
            message:
              'Set “Parallax” to 100 mas, then take “Parallax used” and “Mass sum” again.',
          };
        }
        return {
          level: 'error',
          message:
            'Use the elliptical orbit with 12 epochs and the parallax at 100 mas, then take the axis, the period, the parallax and the mass sum.',
        };
      },
      hints: [
        'Where does the panel say what is constrained and what it assumes? Look at the lines under the mass sum.',
      ],
      tool: BO({ n: 12, model: 0, plx: 100 }, [], { plx: 60 }),
    },
    {
      sid: 'say-what-the-sum-needs',
      type: 'question',
      kind: 'short',
      rubric:
        'Full credit for saying that the positions fix only the sum of the two masses, not each (it takes the stars’ motion about their common center, or radial velocities, to split it), and that the sum depends on the distance cubed, so the parallax and its frame (relative, so the distance and the sum read high) carry into the mass. Do not credit saying that the sum is exact or that the interval is only the orbit’s.',
      title: 'What the sum needs',
      body: `The mass sum came from an orbit and a parallax, each with an uncertainty.`,
      prompt:
        'In two or three sentences: what do the positions not tell you about the masses, and which input of the sum is the most dangerous to get wrong?',
      tool: BO({ n: 12, model: 0 }),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `Twelve positions over sixteen years fixed an orbit: a period of 14.13 &plusmn;
             0.06 years, a semi-major axis of 0.908 arcseconds and an eccentricity of
             0.44. A circle was refused outright, and below eight epochs the tool gave nothing. With a
             parallax of 100 mas the orbit is 9.08 au across and the pair weighs about 3.8
             solar masses, between 3.3 and 4.2 at 68 percent. Positions fix only the sum, and
             the sum is the cube of the distance: the parallax is the weakest link. The data
             were synthetic, made with a period of 14.2 years, an eccentricity of 0.45, a
             semi-major axis of 0.9 arcseconds and a parallax of 100 mas, and the fit holds
             them.`,
      tool: BO({ n: 12, model: 0 }),
    },
  ],
};

// -----------------------------------------------------------------------------
// 10. What is in this field? (Prompt 191 part 3, IMAGE_INVESTIGATIONS.md; the
//     two field instruments in js/imagingWidgets.js, the frame in
//     js/imagingField.js)
// -----------------------------------------------------------------------------
// One more investigation, appended here for the same reason as the others (the
// closure cap, D-R10-67). Every number is recomputed in tests/fieldLesson.test.js
// from the detector and injection tools. The frame is synthetic and says so.
// A step that hides a control offers no preset: one could move it unseen.
const FSO = (values = {}, hide = [], start = null) => ({
  id: 'field-sources',
  values,
  hide,
  ...(hide.length ? { presets: false } : {}),
  ...(start ? { start } : {}),
});
/**
 * The frame before the student has predicted what the list will hold: the count of listed
 * sources, the flag count, the circles drawn around the listed sources and the note that the list
 * is of what stands out of the noise stay off the panel until `how-many-sources`, the step that
 * asks for them.
 */
const FSO_HELD = () => ({
  ...FSO({}, ['sigma', 'truth']),
  withhold: ['sources', 'flagged', 'marks', 'how'],
});
const FCO = (values = {}, hide = [], start = null) => ({
  id: 'field-completeness',
  values,
  hide,
  ...(hide.length ? { presets: false } : {}),
  ...(start ? { start } : {}),
});

export const WHAT_IS_IN_THIS_FIELD = {
  id: 'what-is-in-this-field',
  thumbnail: 'images/investigations/what-is-in-this-field.webp',
  title: 'What Is in This Field?',
  subtitle:
    'The sources a detector lists, the width of the stars, and the curve that says how faint a search can see',
  duration: '20-30 min',
  level: 'Majors and upper-level astronomy',
  audience: 'intro',
  textbook: { chapter: 6, section: null },
  courseLevel: 'majors',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'algebra',
  prerequisites: ['signal-noise-and-exposure'],
  tags: ['observing'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'lower-the-threshold': {
      to: 'count-the-noise',
      release: '3.1',
      was: {
        en: 'Set the threshold to 2.5 sigma, switch the placed stars on, and read how many sources are listed and how many are not a star that was placed.',
        es: 'Poner el umbral en 2,5 sigma, mostrar las estrellas colocadas y leer cuántas fuentes hay en la lista y cuántas no son una estrella colocada.',
      },
    },
  },
  objectives: [
    'Say that a list of sources is what stands out of the noise at a threshold, not what is there, and what lowering the threshold buys and costs',
    'Read the width of the stars in a frame with its uncertainty, and say why the stars added to test a search must have that width',
    'Read a completeness curve: the share of added stars found by magnitude, and the magnitudes at 50 and at 90 percent with an interval',
    'Say what a completeness curve is the answer for, one search of one frame, and what it is not',
  ],
  steps: [
    {
      sid: 'a-field-of-stars',
      type: 'read',
      title: 'A frame, and no list yet',
      body: `Below is one frame of a star field: forty stars, bright to faint, on a sky with noise.
             A detector has not yet looked at it. Three things are asked of it here: which sources
             stand out of the noise, how wide the stars are, and, the one that says how far to trust
             the other two, how faint a star it would have found.
             \n\nThe frame is <strong>synthetic</strong>: the stars were placed from a table, and
             that truth stays hidden until a step switches it on. A real frame never offers it.
             Magnitudes here are <em>instrumental</em>: minus 2.5 times the logarithm of the
             electrons a second, so a smaller number is a brighter star, and there is no zero
             point.`,
      tool: FSO_HELD(),
    },
    {
      sid: 'predict-the-list',
      type: 'predict',
      reveal: 'how-many-sources',
      title: 'What will the list hold?',
      body: `The detector subtracts the sky, smooths the frame and lists every place that stands
             four sigma out of the noise.`,
      prompt:
        'Compared with the stars that were placed, the list will hold&hellip;',
      options: [
        'every star, and nothing else',
        'the brighter stars, with the faintest ones missed',
        'the brighter stars, and several places that are only noise',
        'about as many sources as there are stars, whichever they are',
      ],
      answer: 1,
      hints: ['What does a faint star look like beside the noise of the sky?'],
      because:
        'The brighter stars, with the faintest ones missed: a star whose light is spread over a few pixels of sky noise may not stand out of it. The next steps show what a different threshold does.',
      tool: FSO_HELD(),
    },
    {
      sid: 'how-many-sources',
      type: 'measure',
      title: 'How many sources?',
      body: `Set <strong>Threshold</strong> to 4 sigma. Read how many sources the detector lists,
             and how many of them carry a flag.`,
      fields: [
        TAKE('n', 'Sources listed', 'sources', { unit: '', want: '30' }),
        TAKE('flagged', 'Sources carrying a flag', 'flagged', {
          unit: '',
          want: '0',
        }),
      ],
      validate: v => {
        if (![v.n, v.flagged].every(Number.isFinite)) return null;
        if (v.n === 30 && v.flagged === 0) {
          return {
            level: 'ok',
            message:
              'Thirty sources and no flags. Whether that is every star is something the list cannot say: it holds what stood out of the noise, and says nothing of what did not. Here the truth is known and the next step looks at it; in a real frame it never is.',
          };
        }
        return {
          level: 'error',
          message:
            'Set “Threshold” to 4 σ, then read “Sources listed” and “Sources carrying a flag”.',
        };
      },
      tool: FSO({ sigma: 4 }, ['truth'], { sigma: 3 }),
    },
    {
      sid: 'predict-the-noise',
      type: 'predict',
      kind: 'estimate',
      unit: 'count',
      reveal: 'what-a-list-cannot-say',
      title: 'How many of the new sources are noise?',
      body: `Lower the threshold from 4 to 2.5 sigma and the list grows by 14 sources. A list does
             not say which of its entries are stars. You will switch the placed stars on in the
             next step, and count. Estimate first how many of the 14 new sources are not a star
             that was placed: places where noise only crossed the threshold. The estimate stays
             unmarked until the step after next.`,
      prompt: 'New sources that are only noise',
      tool: FSO({ sigma: 4 }, ['truth']),
    },
    {
      sid: 'count-the-noise',
      type: 'measure',
      title: 'A lower threshold, and the placed stars',
      body: `Set <strong>Threshold</strong> to 2.5 sigma and switch <strong>Placed stars</strong>
             to shown. Take how many sources are listed, and how many of them are not a star
             that was placed.`,
      fields: [
        TAKE('n', 'Sources listed', 'sources', { unit: 'count', want: '44' }),
        TAKE('noise', 'Sources that are not a star that was placed', 'false', {
          unit: 'count',
          want: '7',
        }),
      ],
      validate: v => {
        if (![v.n, v.noise].every(Number.isFinite)) return null;
        if (v.n === 44 && v.noise === 7) {
          return {
            level: 'ok',
            message:
              'Forty-four sources, seven of them noise. The threshold bought seven more stars, 37 of the 40 now listed, and cost seven places that are only noise that crossed it. At 2 sigma the list has 73 sources and 36 are noise.',
          };
        }
        return {
          level: 'error',
          message:
            'Set “Threshold” to 2.5 σ, switch “Placed stars” to shown, then take “Sources listed” and “Sources that are not a star that was placed”.',
        };
      },
      tool: FSO({ sigma: 2.5, truth: 1 }, [], { sigma: 4, truth: 0 }),
    },
    {
      sid: 'what-a-list-cannot-say',
      type: 'question',
      kind: 'choice',
      title: 'What a list cannot say about itself',
      evidence: [{ step: 'count-the-noise', field: 'noise' }],
      compare:
        'Set your estimate beside the count of sources that are only noise: with the truth switched on you could tell them apart, and the list alone could not.',
      body: `At 2.5 sigma you counted the entries that are only noise. Switch the placed stars
             off again.`,
      prompt:
        'Looking only at the list, as with a real frame, which entries are noise?',
      options: [
        'The faintest entries, because noise is always fainter than a star',
        'The list does not say: noise that crosses the threshold looks like a faint star, and only a truth that a real frame does not offer could tell them apart',
        'The flagged entries, because a flag marks noise',
        'None of them: a detector lists only stars',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'faintest-are-noise',
          option: 0,
          say: 'Some faint entries are stars and some are noise: a faint star and a bump of noise can look the same at the threshold. Look at the faintest entries with the placed stars shown.',
        },
        {
          id: 'flags-mark-noise',
          option: 2,
          say: 'A flag says an entry is crowded, near the edge, saturated or sharp. It does not say whether the entry is a star. Compare the flagged entries with the placed stars.',
        },
        {
          id: 'only-stars',
          option: 3,
          say: 'A detector lists what stands out of the noise at its threshold, and the count you took says some of those entries are not stars.',
        },
      ],
      hints: [
        'Which instrument control makes the difference between your count and the list on its own?',
      ],
      because:
        'The list does not say. It holds what stood out of the noise at the threshold, and a bump of noise that crosses it looks like a faint star. You could count the noise only because the frame is synthetic and the truth can be switched on.',
      tool: FSO({ sigma: 2.5, truth: 0 }),
    },
    {
      sid: 'the-width',
      type: 'measure',
      title: 'The width of the stars',
      body: `Set <strong>Threshold</strong> back to 4 sigma and the truth to hidden. The detector
             takes the brightest stars that are round and have no flag, fits each with a Gaussian
             and combines them. Read how many stars it used and the width (FWHM) with its
             uncertainty.`,
      fields: [
        TAKE('n', 'Stars used for the width', 'stars', { unit: '', want: '6' }),
        TAKE('w', 'Width of the stars', 'width', { unit: 'px', want: '3.00' }),
        { id: 's', label: 'Its uncertainty', unit: 'px', want: '0.02' },
      ],
      validate: v => {
        if (![v.n, v.w, v.s].every(Number.isFinite)) return null;
        if (v.n === 6 && near(v.w, 3.0, 0.03) && near(v.s, 0.02, 0.005)) {
          return {
            level: 'ok',
            message:
              'Six stars give a width of 3.00 ± 0.02 pixels, and a Gaussian and a Moffat model agree on it. It is the width of the stars in this frame and nowhere else: a different night, a different focus would give another.',
          };
        }
        return {
          level: 'error',
          message:
            'Set “Threshold” to 4 σ with the truth hidden, then read “Stars used for the width” and “Width of the stars”.',
        };
      },
      tool: FSO({ sigma: 4, truth: 0 }, ['truth'], { sigma: 2.5 }),
    },
    {
      sid: 'why-the-width',
      type: 'question',
      kind: 'choice',
      title: 'What the width is for',
      body: `The next instrument adds stars of chosen brightness to a copy of this frame and has the
             detector look again. It asks for the width of the stars it adds.`,
      prompt: 'Why use the width just measured?',
      options: [
        'The added stars must look like the real ones, or the detector is tested on a different kind of star',
        'The width sets how bright the added stars are',
        'A wider star is always easier for a detector to find',
        'The tool refuses any width but the measured one',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'width-sets-brightness',
          option: 1,
          say: 'The width says how far a star’s light is spread over the pixels, not how much light it has. The brightness of the added stars is a separate setting: their magnitudes.',
        },
        {
          id: 'wide-is-easy',
          option: 2,
          say: 'A wider star spreads the same light over more pixels, so each pixel is dimmer against the same noise, and it is harder to find.',
        },
        {
          id: 'refuses',
          option: 3,
          say: 'The instrument accepts other widths: the Width of added stars control is on it. A width that is not the frame’s own gives a curve that describes another kind of star.',
        },
      ],
      hints: ['What is being tested: the detector, on which stars?'],
      because:
        'A completeness curve says how likely this detector is to find stars like the ones added. If they are narrower or wider than the frame’s own, the curve is about stars the frame does not have.',
      tool: FCO({}, ['sigma', 'truth']),
    },
    {
      sid: 'one-magnitude',
      type: 'measure',
      title: 'Added stars, found and missed',
      body: `Twelve trials of twenty stars each were added at random places, between magnitude
             minus 3.4 and minus 1.6, and the detector looked each time. Set <strong>Width of
             added stars</strong> to the width you measured, with the threshold at 4 sigma, and read the share found in the brightest bin (minus 3.4
             to minus 3.1) and in the bin from minus 2.5 to minus 2.2.`,
      fields: [
        TAKE('bright', 'Found, magnitude −3.4 to −3.1', 'bin-34', {
          unit: '%',
          want: '100',
        }),
        TAKE('faint', 'Found, magnitude −2.5 to −2.2', 'bin-25', {
          unit: '%',
          want: '31',
        }),
      ],
      validate: v => {
        if (![v.bright, v.faint].every(Number.isFinite)) return null;
        if (near(v.bright, 100, 0.5) && near(v.faint, 31, 1)) {
          return {
            level: 'ok',
            message:
              'All 34 of the brightest were found, and 12 of 39 in the bin from −2.5 to −2.2: 31 percent, with a 68 percent interval of 23 to 40. A share of a few dozen added stars is a measured fraction, and carries the binomial uncertainty of that few.',
          };
        }
        return {
          level: 'error',
          message:
            'Use the threshold 4 σ and the width 3 px, then read the two bins’ shares (“Magnitude −3.4 to −3.1” and “Magnitude −2.5 to −2.2”).',
        };
      },
      tool: FCO({ sigma: 4, width: 3 }, ['sigma', 'truth'], { width: 4.5 }),
    },
    {
      sid: 'the-curve',
      type: 'measure',
      title: 'The curve',
      body: `The shares, bin by bin, are the completeness curve of this search of this frame. Set
             <strong>Threshold</strong> to 4 sigma and the width to the one you measured, then read
             the magnitude at which half of the added stars are found, and the one at which nine in
             ten are.`,
      fields: [
        TAKE('m50', 'Magnitude at 50 percent found', 'm50', {
          unit: 'mag',
          want: '-2.47',
        }),
        TAKE('m90', 'Magnitude at 90 percent found', 'm90', {
          unit: 'mag',
          want: '-2.87',
        }),
      ],
      validate: v => {
        if (![v.m50, v.m90].every(Number.isFinite)) return null;
        if (near(v.m50, -2.47, 0.03) && near(v.m90, -2.87, 0.03)) {
          return {
            level: 'ok',
            message:
              'Half are found at magnitude −2.47 (the interval’s edges cross at −2.52 and −2.42) and nine in ten at −2.87. The detector goes from nearly always finding a star to missing every second one in less than half a magnitude.',
          };
        }
        return {
          level: 'error',
          message:
            'Use the threshold 4 σ and the width 3 px, then read “Magnitude at 50 percent found” and “Magnitude at 90 percent found”.',
        };
      },
      tool: FCO({ sigma: 4, width: 3 }, ['truth'], { sigma: 3, width: 4.5 }),
    },
    {
      sid: 'how-faint',
      type: 'question',
      kind: 'choice',
      title: 'How faint can it see?',
      body: `You read where the curve crosses 50 and 90 percent. Someone asks you for one number.`,
      prompt: 'How faint can this detector see?',
      options: [
        'To one limiting magnitude: nothing fainter is ever found',
        'There is no single limit: the share found falls from nearly all to almost none over a range of magnitudes, and where to put a limit depends on how sure you want to be',
        'As faint as the faintest source on its list',
        'To the magnitude where the threshold is 4 sigma, a fixed property of the telescope',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'a-wall',
          option: 0,
          say: 'Look at the bins fainter than the 50 percent magnitude: a few added stars are still found there. A limit is a choice of how sure to be, not a wall.',
        },
        {
          id: 'faintest-listed',
          option: 2,
          say: 'The faintest source listed is the faintest that happened to cross the threshold, with most of its neighbors missed. A list has no memory of what it missed; the added stars supply it.',
        },
        {
          id: 'fixed-property',
          option: 3,
          say: 'The threshold is a setting of the search, not a property of the telescope. The instrument’s Threshold control changes it, and the curve follows.',
        },
      ],
      hints: ['Look at the shares, bin by bin, and not at one number.'],
      because:
        'It depends on how sure you want to be. The curve gives the whole answer: the magnitude for nine in ten, for half and for a few percent. “How faint” without a share is not a measurement, and a faintest listed source is not an answer either.',
      tool: FCO({ sigma: 4, width: 3 }, ['truth']),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `At four sigma the detector listed 30 sources and flagged none. At 2.5 sigma it listed
             44, and you counted the entries that were only noise by switching the truth on,
             which no list can do of itself. Stars of the width you measured, added at random
             places, were found nine times in ten at one magnitude and half the time at a
             fainter one: the completeness curve is how a search answers &ldquo;how
             faint&rdquo;. It belongs to this frame, this width and this threshold. The frame was
             synthetic: forty stars of a table, a sky of 90 electrons a pixel and 8 of read
             noise, and a width of 3.0 pixels, which the measurement recovered.`,
      tool: FSO({}, ['sigma', 'truth']),
    },
  ],
};
