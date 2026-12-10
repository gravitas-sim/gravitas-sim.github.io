// =============================================================================
// The Shape of Expansion
// -----------------------------------------------------------------------------
// Content only, no imports (see the-expanding-universe.js for the conventions).
// The instrument is the cosmology family's "hubble-diagram" tool
// (js/cosmologyWidgets.js over js/kernels/cosmology/): the DES supernovae against
// a flat Lambda-CDM curve whose matter density the student sets, the residual
// from an empty universe, the least-squares fit and its profile interval, and the
// degeneracy of the Hubble constant with the supernovae's absolute magnitude. The
// fit has statistical errors only, so its interval is narrower than the published
// one (0.352 +- 0.017, DES Collaboration 2024, ApJL 973, L14, abstract, which
// carries the survey's systematic errors).
//
// The student finds the best matter density by their own scan: five readings of
// the chi-square of the curve at five values of Omega_m, taken with Take reading
// (each keeps the Omega_m it was taken at), and an interval from where their
// readings rise by 1. The rows that print the best fit, its interval and the
// chi-square above it are withheld until the step that compares them
// (js/cosmologyWidgets.js, `withhold`). The numbers are checked by
// tests/cosmologyInvestigations.test.js.
// =============================================================================

/** The rows that would answer a step on the shape of the curve: the best fit, its interval, the best chi-square, the chi-square above it, and the readout's own explanation. */
const FIT = [
  'bestOm',
  'interval',
  'chi2',
  'delta',
  'how',
  'perTenth',
  'h0range',
];
/** The rows that state that a shift of the calibration moves nothing the fit sees. */
const SCALE = ['how', 'perTenth', 'h0range'];
const DIAGRAM = (values = {}, withhold) => ({
  id: 'hubble-diagram',
  values,
  ...(withhold ? { withhold } : {}),
});
/** A number to hundredths as the author writes it in a message (no trailing zeros). */
const hundredths = x => Math.round(x * 100) / 100;
/** The matter density of a reading, as the instrument held it when it was taken. */
const omOf = (got, id) => got?.[id]?.s?.om;
const BASE = { om: 0.3, h0: 70, calib: 0, view: 0 };
const RESIDUAL = { om: 0.3, h0: 70, calib: 0, view: 1 };
/** The step this lesson replaced, with its successor and what it asked, in both languages. */
const WAS = (to, en, es) => ({ to, release: '3.1', was: { en, es } });

const THE_SHAPE_OF_EXPANSION = {
  id: 'the-shape-of-expansion',
  thumbnail: 'images/investigations/the-shape-of-expansion.webp',
  title: 'The Shape of Expansion',
  subtitle:
    'Finding the matter density that fits 1,829 supernovae best with your own scan, and what the fit can and cannot say',
  duration: '25-40 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 29, section: null },
  courseLevel: 'majors',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'algebra',
  prerequisites: ['standard-candles'],
  tags: ['galaxies', 'observing'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'a-matter-only-universe': WAS(
      'matter-only-fit',
      'With Ωm = 1 set, read the chi-square of the curve you chose (3303) and how far it is above the best fit (1615).',
      'Con Ωm = 1 fijado, lee el chi cuadrado de la curva elegida (3303) y cuánto está por encima del mejor ajuste (1615).'
    ),
    'the-best-fit': WAS(
      'scan-for-the-best-fit',
      'Read the best-fit matter density (0.361) and the two ends of its 68% interval (0.349 and 0.372) from the readout.',
      'Lee la densidad de materia de mejor ajuste (0,361) y los dos extremos de su intervalo del 68 % (0,349 y 0,372) en la lectura.'
    ),
    'predict-the-degeneracy': WAS(
      'predict-the-best-density-with-a-shift',
      'With Ωm at the best fit, 0.36, moving the error in the absolute magnitude by 0.15 magnitudes will change the chi-square of the curve by hundreds, by about thirty, not at all (though the Hubble constant implied will change) or by 0.15.',
      'Con Ωm en el mejor ajuste, 0,36, mover el error en la magnitud absoluta 0,15 magnitudes cambiará el chi cuadrado de la curva en cientos, en unos treinta, nada (aunque cambiará la constante de Hubble implícita) o en 0,15.'
    ),
    'the-degeneracy-check': WAS(
      'scan-at-a-shift',
      'With Ωm at 0.36, set the error in the absolute magnitude to 0.15 and read the chi-square of the curve (1687.9) and the Hubble constant implied (65.33).',
      'Con Ωm en 0,36, pon el error en la magnitud absoluta en 0,15 y lee el chi cuadrado de la curva (1687,9) y la constante de Hubble implícita (65,33).'
    ),
  },
  objectives: [
    'Say what the curve of distance modulus against redshift depends on, and predict where a matter-only universe lies against the supernovae',
    'Find the matter density that fits best, and an interval for it, from chi-square readings you take at values of your own, and compare them with the instrument’s fit',
    'Say why a fit with statistical errors only gives an interval that is too narrow',
    'Say what the supernovae can determine, and what they cannot',
  ],
  steps: [
    {
      sid: 'a-curve-through-the-diagram',
      type: 'read',
      title: 'A curve through the diagram',
      body: `The warm curve is a model: a flat universe of matter, with density
             Ω<sub>m</sub> as a fraction of the critical density, and a
             <strong>cosmological constant</strong> that makes up the rest. Its shape
             is the history of the expansion. The model has no free vertical
             position: the instrument shifts it by the one offset that fits best,
             because the supernovae alone do not fix the scale.
             \n\nThe second picture subtracts an <strong>empty, coasting
             universe</strong> from every point and from the curve, so a flat line
             at zero is what no deceleration and no acceleration would give.
             A supernova above the line is fainter than that universe says, and one
             below it is brighter. The data are the Dark Energy Survey’s
             <strong>authentic</strong> supernovae, with statistical errors only.
             \n\nIn this investigation you will find which density fits best by trying
             values yourself. The instrument keeps its own answer out of sight until
             you have done that.`,
      tool: DIAGRAM(BASE, FIT),
    },
    {
      sid: 'predict-matter-only',
      type: 'predict',
      reveal: 'matter-only-fit',
      title: 'A universe of matter alone',
      body: `A universe of matter alone has Ω<sub>m</sub> = 1, and with matter
             alone gravity slows the expansion. In the residual picture, a
             supernova above the line is fainter than an empty universe says and one
             below it is brighter. The curve is at Ω<sub>m</sub> = 0.3 for now. Do
             not set it to 1 yet.`,
      prompt: 'The matter-only curve will lie&hellip;',
      options: [
        'right through the supernovae, because matter is all there is',
        'below the supernovae: the real ones are fainter than a decelerating universe predicts',
        'above the supernovae: the real ones are brighter than it predicts',
        'on the line at zero, the same as the empty universe',
      ],
      answer: 1,
      hints: [
        'Decide first whether a universe that slows down gives longer or shorter distances than an empty one, then what that does to how bright a supernova looks.',
      ],
      because:
        'The curve lies below the supernovae. Deceleration shortens distances, so a matter-only universe predicts brighter supernovae than the real ones, which are fainter. The next step puts a number on how badly it fits.',
      tool: DIAGRAM(RESIDUAL, FIT),
    },
    {
      sid: 'matter-only-fit',
      type: 'measure',
      title: 'How badly matter alone fits',
      body: `Set <strong>Matter density, Ωm (flat)</strong> to <strong>1</strong>
             and look at where the curve lies against the supernovae. Then take the
             <strong>chi-square of the curve you chose</strong>. You will have
             nothing to compare it with until you have found the best fit, two steps
             on; keep it.`,
      fields: [
        {
          id: 'chi2',
          label: 'Chi-square of the curve at Ωm = 1',
          want: '3303',
          source: { tool: 'chi2at' },
        },
      ],
      validate: (v, _ctx, got = {}) => {
        if (![v.chi2].every(Number.isFinite)) return null;
        const om = omOf(got, 'chi2');
        if (Number.isFinite(om) && Math.abs(om - 1) > 0.005) {
          return {
            level: 'error',
            message: `That reading was taken at Ωm = ${hundredths(om)}. Set Matter density, Ωm (flat) to 1 and take the chi-square of the curve you chose again.`,
          };
        }
        if (Math.abs(v.chi2 - 3303) <= 4) {
          return {
            level: 'ok',
            message:
              'A chi-square of 3,303 for 1,827 degrees of freedom. A curve that describes the points as well as their errors say it should sits near the number of degrees of freedom, so this one is far from it. Look at the residual picture: the curve runs below the points. Compare that with what you predicted, and keep the number for the step after the scan.',
          };
        }
        return {
          level: 'error',
          message:
            'Set Ωm to 1 and take “Chi-square of the curve you chose”, not the best fit’s.',
        };
      },
      tool: DIAGRAM(RESIDUAL, FIT),
    },
    {
      sid: 'scan-for-the-best-fit',
      type: 'measure',
      title: 'Find the best matter density',
      body: `Find the density at which the curve fits best, with your own
             readings. Set <strong>Matter density, Ωm (flat)</strong> to a value of
             your choice, take the <strong>chi-square of the curve you chose</strong>,
             and do that at five values, one at a time. A lower chi-square is a
             better fit. Choose where to look: you will know you have passed the best
             value when readings on both sides of your lowest are higher. Leave the
             other two controls where they are. The instrument does not print its own
             best fit in this step.
             \n\nThen give <strong>your best Ωm</strong> and the range of Ωm over
             which the chi-square stays within 1 of your lowest, as far as your
             readings let you say.`,
      fields: [
        {
          id: 'c1',
          label: 'Chi-square, first reading',
          source: { tool: 'chi2at' },
        },
        {
          id: 'c2',
          label: 'Chi-square, second reading',
          source: { tool: 'chi2at' },
        },
        {
          id: 'c3',
          label: 'Chi-square, third reading',
          source: { tool: 'chi2at' },
        },
        {
          id: 'c4',
          label: 'Chi-square, fourth reading',
          source: { tool: 'chi2at' },
        },
        {
          id: 'c5',
          label: 'Chi-square, fifth reading',
          source: { tool: 'chi2at' },
        },
        { id: 'best', label: 'Your best Ωm', want: '0.36' },
        {
          id: 'lo',
          label: 'Lowest Ωm within 1 of your lowest chi-square',
          want: '0.35',
        },
        {
          id: 'hi',
          label: 'Highest Ωm within 1 of your lowest chi-square',
          want: '0.37',
        },
      ],
      validate: (v, _ctx, got = {}) => {
        const ids = ['c1', 'c2', 'c3', 'c4', 'c5'];
        if (![...ids, 'best', 'lo', 'hi'].every(id => Number.isFinite(v[id])))
          return null;
        const reads = ids.map(id => ({
          om: omOf(got, id),
          chi: v[id],
        }));
        if (reads.every(r => Number.isFinite(r.om))) {
          if (new Set(reads.map(r => Math.round(r.om * 100))).size < 5) {
            return {
              level: 'error',
              message:
                'Two of your five readings were taken at the same Ωm. Change Matter density, Ωm (flat) before each reading.',
            };
          }
          reads.sort((a, b) => a.om - b.om);
          const span = reads[4].om - reads[0].om;
          if (span < 0.15) {
            return {
              level: 'error',
              message: `Your five readings run only from Ωm = ${hundredths(reads[0].om)} to ${hundredths(reads[4].om)}. A scan that stays in one corner cannot show where the chi-square is lowest: spread them over a wider range, and put the later ones where the earlier ones were low.`,
            };
          }
          const k = reads.reduce(
            (m, r, i) => (r.chi < reads[m].chi ? i : m),
            0
          );
          if (k === 0 || k === 4) {
            return {
              level: 'error',
              message: `Your lowest chi-square is at the edge of your scan, at Ωm = ${hundredths(reads[k].om)}, so it may keep falling beyond it. No minimum is found until a reading on each side of the lowest is higher: take readings farther on that side, and replace one you no longer need.`,
            };
          }
          const lowest = reads[k];
          if (
            v.best < reads[k - 1].om - 1e-9 ||
            v.best > reads[k + 1].om + 1e-9
          ) {
            return {
              level: 'error',
              message: `Your lowest reading is at Ωm = ${hundredths(lowest.om)}, with higher readings at ${hundredths(reads[k - 1].om)} and ${hundredths(reads[k + 1].om)}. Your best Ωm should lie between those two.`,
            };
          }
          if (!(v.lo < v.best && v.best < v.hi)) {
            return {
              level: 'error',
              message:
                'The range must run from a lower value of Ωm to a higher one, with your best between them.',
            };
          }
          const inside = reads.find(
            r => r.om > v.lo && r.om < v.hi && r.chi - lowest.chi > 1.5
          );
          if (inside) {
            return {
              level: 'warn',
              message: `Your reading at Ωm = ${hundredths(inside.om)} is ${hundredths(inside.chi - lowest.chi)} above your lowest, but it lies inside the range you gave. A range where the chi-square stays within 1 cannot contain it: narrow the range, or take readings between to see where the chi-square crosses 1 above the lowest.`,
            };
          }
          const outside = reads.find(
            r => (r.om < v.lo || r.om > v.hi) && r.chi - lowest.chi < 0.7
          );
          if (outside) {
            return {
              level: 'warn',
              message: `Your reading at Ωm = ${hundredths(outside.om)} is within 1 of your lowest but lies outside the range you gave. Widen the range to include it.`,
            };
          }
          return {
            level: 'ok',
            message: `Your lowest reading is at Ωm = ${hundredths(lowest.om)} (chi-square ${lowest.chi}), with higher readings on both sides, and you put the best between them with a range from ${hundredths(v.lo)} to ${hundredths(v.hi)}. How well your readings place it depends on how close together you took them near the lowest. The next step compares it with the fit the instrument prints.`,
          };
        }
        return null;
      },
      tool: DIAGRAM(BASE, FIT),
    },
    {
      sid: 'compare-with-the-printed-fit',
      type: 'measure',
      title: 'Your best against the instrument’s',
      body: `The instrument now prints its own fit, with a 68% interval. Take the
             <strong>best-fit matter density</strong> it prints, and type your best
             from the last step beside it.`,
      fields: [
        {
          id: 'printed',
          label: 'Best-fit Ωm, printed by the instrument',
          want: '0.361',
          source: { tool: 'bestOm' },
        },
        { id: 'mine', label: 'Your best Ωm, from your scan', want: '0.36' },
      ],
      validate: v => {
        if (![v.printed, v.mine].every(Number.isFinite)) return null;
        if (Math.abs(v.printed - 0.361) > 0.003) {
          return {
            level: 'error',
            message:
              'Take “Best-fit matter density, Ωm”, not the chi-square or a number from your scan.',
          };
        }
        const lo = 0.3494;
        const hi = 0.3724;
        if (v.mine >= lo && v.mine <= hi) {
          return {
            level: 'ok',
            message: `Your ${v.mine} lies inside the instrument’s 68% interval, 0.349 to 0.372, around its best fit of 0.361. A scan of five readings found what the fit finds, to the precision the interval gives. The rest of the universe in this model, 0.639, is the cosmological constant.`,
          };
        }
        if (Math.abs(v.mine - v.printed) <= 0.05) {
          return {
            level: 'ok',
            message: `Your ${v.mine} is near the best fit, 0.361, but outside its 68% interval, 0.349 to 0.372. That is the size of your scan’s step: with readings farther apart than the interval, five readings cannot place the minimum more closely. Taking more readings close to your lowest would.`,
          };
        }
        return {
          level: 'warn',
          message: `Your ${v.mine} is far from the best fit, 0.361. Go back to the scan and look at which readings are lowest: the best should lie between the two readings either side of the lowest one.`,
        };
      },
      tool: DIAGRAM(BASE, SCALE),
    },
    {
      sid: 'the-usual-value',
      type: 'measure',
      title: 'Against 0.30',
      body: `Many textbooks use Ω<sub>m</sub> = 0.3. Set it to
             <strong>0.30</strong> and take how far the <strong>chi-square of the
             curve</strong> is <strong>above the best fit</strong>.`,
      fields: [
        {
          id: 'delta',
          label: 'Above the best fit',
          want: '30.9',
          source: { tool: 'delta' },
        },
      ],
      validate: (v, _ctx, got = {}) => {
        if (![v.delta].every(Number.isFinite)) return null;
        const om = omOf(got, 'delta');
        if (Number.isFinite(om) && Math.abs(om - 0.3) > 0.005) {
          return {
            level: 'error',
            message: `That reading was taken at Ωm = ${hundredths(om)}. Set Ωm to 0.30 and take it again.`,
          };
        }
        if (Math.abs(v.delta - 30.9) <= 0.4) {
          return {
            level: 'ok',
            message:
              '30.9 above the best fit. For one fitted parameter, a chi-square 30.9 higher is 5.6 standard deviations away, if these errors are all there is. So by statistical errors alone, 0.30 is excluded.',
          };
        }
        return {
          level: 'error',
          message: 'Set Ωm to 0.30 and take “Chi-square above the best fit”.',
        };
      },
      tool: DIAGRAM({ ...BASE, om: 0.5 }, SCALE),
    },
    {
      sid: 'what-the-interval-leaves-out',
      type: 'question',
      kind: 'choice',
      title: 'Is 0.30 ruled out',
      body: `By the instrument’s errors, Ω<sub>m</sub> = 0.30 is 5.6 standard
             deviations from the best fit. The published analysis of this sample,
             with the survey’s full error budget, gives 0.352 ± 0.017 (DES
             Collaboration 2024).`,
      prompt:
        'What explains an interval that is narrower than the published one?',
      options: [
        'The instrument’s errors are the supernovae’s statistical errors only; errors that every supernova shares, such as the calibration, the corrections and the survey’s selection, are left out and widen the true interval',
        'The published value is simply wrong',
        'A larger sample always gives a wider interval',
        'The interval is the scatter of the points, which is large',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'published-wrong',
          option: 1,
          say: 'The published interval answers a harder question, with errors this fit leaves out. Its interval is wider because it is more honest, not because it is a different measurement.',
        },
        {
          id: 'larger-wider',
          option: 2,
          say: 'More data narrows the statistical interval. It cannot narrow the part of the error that every point shares.',
        },
      ],
      hints: [
        'Ask which errors move all the supernovae together, and whether a fit to the scatter of the points can see them.',
      ],
      because:
        'The interval comes from the points’ own errors, which average down with the number of supernovae. Errors common to all of them do not average down and are not in the table the instrument reads. The published value, 0.352 ± 0.017, is within 0.01 of this fit, and its interval is about 1.5 times as wide.',
      tool: DIAGRAM(BASE, SCALE),
    },
    {
      sid: 'predict-the-best-density-with-a-shift',
      type: 'predict',
      reveal: 'scan-at-a-shift',
      title: 'Does the calibration move the best density',
      body: `The <strong>Error in the supernovae’s absolute magnitude</strong>
             control stands for any change of the calibration: it shifts every
             supernova by the same amount. You have found the matter density that
             fits best with it at zero. Suppose you shift it by 0.15 magnitudes and
             look for the best density again. Do not change it yet.`,
      prompt: 'The Ωm at which the chi-square is lowest will be&hellip;',
      options: [
        'lower than before, because the supernovae now look fainter',
        'higher than before, because the supernovae now look fainter',
        'the same as before',
        'not defined, because the curve no longer fits',
      ],
      answer: 2,
      hints: [
        'The fit already has one free vertical offset. Ask what a shift shared by every supernova does to a curve that can slide up or down freely.',
      ],
      because:
        'The best Ωm is the same. A shift shared by every supernova is a vertical offset of all the moduli, and the fit already solves for one free vertical offset, so the second is absorbed and the shape of the curve is left to decide. The next step looks for the lowest chi-square again, with the shift on.',
      tool: DIAGRAM(BASE, SCALE),
    },
    {
      sid: 'scan-at-a-shift',
      type: 'measure',
      title: 'Look for the best density with the shift on',
      body: `Set <strong>Error in the supernovae’s absolute magnitude</strong> to a
             shift of your choice, at least 0.05 magnitudes from zero, and leave it
             there. Take the <strong>chi-square of the curve you chose</strong> at
             three values of <strong>Matter density, Ωm (flat)</strong> of your
             choice: one at the best you found, one below it and one above. Compare
             them with the readings you took in your own scan at the same values.`,
      fields: [
        {
          id: 'a1',
          label: 'Chi-square, first value of Ωm',
          source: { tool: 'chi2at' },
        },
        {
          id: 'a2',
          label: 'Chi-square, second value of Ωm',
          source: { tool: 'chi2at' },
        },
        {
          id: 'a3',
          label: 'Chi-square, third value of Ωm',
          source: { tool: 'chi2at' },
        },
      ],
      validate: (v, _ctx, got = {}) => {
        const ids = ['a1', 'a2', 'a3'];
        if (!ids.every(id => Number.isFinite(v[id]))) return null;
        const reads = ids.map(id => ({
          om: omOf(got, id),
          calib: got?.[id]?.s?.calib,
          chi: v[id],
        }));
        if (
          !reads.every(r => Number.isFinite(r.om) && Number.isFinite(r.calib))
        )
          return null;
        if (reads.some(r => Math.abs(r.calib) < 0.045)) {
          return {
            level: 'error',
            message:
              'One reading was taken with the shift at zero. Set Error in the supernovae’s absolute magnitude at least 0.05 magnitudes from zero and take all three again.',
          };
        }
        const c = reads.map(r => r.calib);
        if (Math.max(...c) - Math.min(...c) > 0.02) {
          return {
            level: 'warn',
            message:
              'The shift was changed between readings. Leave Error in the supernovae’s absolute magnitude at one value and change only Ωm.',
          };
        }
        if (new Set(reads.map(r => Math.round(r.om * 100))).size < 3) {
          return {
            level: 'error',
            message:
              'Two readings were taken at the same Ωm. Take one at the best you found, one below it and one above.',
          };
        }
        reads.sort((a, b) => a.om - b.om);
        if (reads[1].chi >= reads[0].chi || reads[1].chi >= reads[2].chi) {
          return {
            level: 'warn',
            message: `The middle one of your three, at Ωm = ${hundredths(reads[1].om)}, is not the lowest. Put the middle value at the best you found in your scan, with one value below it and one above, so that you can see whether it stays the lowest.`,
          };
        }
        return {
          level: 'ok',
          message: `With the shift at ${hundredths(reads[0].calib)} magnitudes the chi-square is still lowest at Ωm = ${hundredths(reads[1].om)}, the middle of your three, and each reading is the one you would have read at the same Ωm with no shift: the shift did not move the best density, which you can now set against what you predicted. Why not is the next question.`,
        };
      },
      tool: DIAGRAM(BASE, SCALE),
    },
    {
      sid: 'why-the-minimum-stays',
      type: 'question',
      kind: 'choice',
      title: 'Why the best density stayed',
      body: `With the shift on, the chi-square at each Ωm was the one you read with
             no shift, and the lowest was at the same place. The Hubble constant the
             instrument implies did change: it is on the readout.`,
      prompt: 'Why did the shift not move the best Ωm?',
      options: [
        'A shift shared by every supernova is a vertical offset of all the moduli, and the fit solves for one free vertical offset, so it absorbs the shift; only a change in the shape of the curve can move the best Ωm',
        'The shift was too small: a larger one would move the best Ωm',
        'Ωm and the calibration are the same quantity, so a shift in one is already a shift in the other',
        'The instrument did not apply the shift to the chi-square',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'too-small',
          option: 1,
          say: 'Any shift shared by every supernova is absorbed, small or large, within the range the control offers. Try a larger one and read the chi-square at your three values again.',
        },
        {
          id: 'same-quantity',
          option: 2,
          say: 'They are different things: Ωm changes the shape of the curve and the calibration changes only its vertical position. That is why one moves the chi-square and the other does not.',
        },
        {
          id: 'not-applied',
          option: 3,
          say: 'The shift was applied: the Hubble constant the instrument implies moved with it. What the chi-square cannot see is a shift the fit already has a free offset for.',
        },
      ],
      hints: [
        'Ask what a vertical offset, the same for every supernova, can do to the shape of the curve.',
      ],
      because:
        'The supernovae fix the shape of the curve, which is Ωm, and the shape does not change when every modulus moves together. The fit’s free offset absorbs the shift, so the chi-square and the best Ωm stay put and only the Hubble constant the shift implies moves. What a shift does move, and by how much, is the work of Standard Candles.',
      tool: DIAGRAM({ ...BASE, om: 0.36, calib: 0.15 }, SCALE),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `You predicted where matter alone would fall against the supernovae,
             and put a number on how badly it fits. You then found the density that
             fits best by your own readings, and the instrument’s fit, Ω<sub>m</sub>
             = 0.361 (0.349 to 0.372), is the one to compare yours with: the rest, in
             this model, a cosmological constant. The supernovae are fainter than a
             decelerating universe predicts, so the expansion has been speeding up.
             A shift of the calibration, which you also tried, did not move the best
             density: what the supernovae cannot give is the scale, H<sub>0</sub>,
             which any offset hides.
             \n\nAssumed here: a flat universe, a constant dark energy density (w =
             −1), no radiation and no curvature of the model apart from the empty
             universe in the residual picture, and statistical errors only. A
             different assumption, for instance a curved universe, shifts the
             density and gives a different interval; the data alone do not choose
             between them without other measurements.`,
      tool: DIAGRAM({ ...BASE, om: 0.36, view: 1 }),
    },
  ],
};

export default THE_SHAPE_OF_EXPANSION;
