// =============================================================================
// Leavitt's Law, deeper
// -----------------------------------------------------------------------------
// The same instrument. Quantitative: what the student's own miss at a period of
// their choosing costs in distance. Advanced: the error the calibration's zero
// point has from the number of stars. Every expected value is recomputed in
// tests/variableInvestigations.test.js.
// =============================================================================

const LEAVITT = (values = {}) => ({ id: 'leavitt-law', values });
const LMC = { host: 0 };

export default {
  id: 'leavitts-law',
  retired: {
    'a-cepheid-at-thirty-days': {
      to: 'a-period-of-your-own',
      release: '3.1',
      was: {
        en: 'With the line m = a + b (log₁₀ P − 1), a = 12.60 and b = −3.29, work out the Wesenheit magnitude the line gives a Cepheid of 30 days.',
        es: 'Con la recta m = a + b (log₁₀ P − 1), a = 12,60 y b = −3,29, calcular la magnitud Wesenheit que da la recta a una cefeida de 30 días.',
      },
    },
    'one-star-in-distance': {
      to: 'your-miss-in-distance',
      release: '3.1',
      was: {
        en: 'A Cepheid lies one scatter, 0.089 magnitudes, off the line. Turn that into the fractional error in distance, in percent.',
        es: 'Una cefeida está a una dispersión, 0,089 magnitudes, de la recta. Convertirlo en el error fraccionario de la distancia, en porcentaje.',
      },
    },
    'the-brightness-ratio': {
      to: 'the-tenfold-step',
      release: '3.1',
      was: {
        en: 'Use the slope of 3.29 magnitudes per dex to find how many times brighter a 100-day Cepheid is than a 10-day one.',
        es: 'Usar la pendiente de 3,29 magnitudes por dex para hallar cuántas veces más brillante es una cefeida de 100 días que una de 10 días.',
      },
    },
  },
  steps: [
    {
      sid: 'your-miss-in-distance',
      decides:
        'whether the miss you found is a good measure of one Cepheid’s error, and how it carries into a distance',
      after: 'a-period-of-your-own',
      depth: 'quantitative',
      type: 'measure',
      title: 'Your miss in distance',
      body: `Suppose you measured one Cepheid in a distant galaxy and used the
             relation to find its distance modulus, and the star lies off the
             line by the miss you gave in the previous step. A change of Δμ in
             modulus changes the distance by the fraction (ln 10 ÷ 5) Δμ, or
             0.4605 Δμ. Enter your miss again and give the error in distance
             it would cost, in percent.`,
      fields: [
        { id: 'miss', label: 'Your miss, in magnitudes', unit: '' },
        {
          id: 'pct',
          label: 'The fractional error in distance it costs, in percent',
          unit: '',
        },
      ],
      validate: v => {
        if (![v.miss, v.pct].every(Number.isFinite)) return null;
        const want = 100 * 0.4605 * Math.abs(v.miss);
        if (Math.abs(v.pct - want) <= 0.03 * want + 0.05) {
          return {
            level: 'ok',
            message:
              'The distance is wrong by a few percent for one star: 0.4605 times the miss, as a share. A hundred independent Cepheids would give a tenth of that, which is why a galaxy’s whole sample is used, and why the real limit is the errors that do not average down.',
          };
        }
        return {
          level: 'error',
          message:
            'Multiply your miss, in magnitudes, by 0.4605 and by 100 to get a percent.',
        };
      },
      tool: LEAVITT(LMC),
    },
    {
      sid: 'many-stars',
      decides:
        'that the scatter is divided by the square root of the number of stars, and which error that leaves out',
      after: 'why-one-galaxy',
      depth: 'advanced',
      type: 'question',
      kind: 'numeric',
      title: 'What 339 stars buy',
      body: `The zero point of a fit is known to about the scatter divided by
             √N for N independent stars. Work this out for 339 stars
             with a scatter of 0.0894 magnitudes, and compare it with the error
             the instrument gives for the magnitude at 10 days.`,
      prompt: 'The error of the zero point, in magnitudes',
      unit: 'mag',
      answer: 0.0049,
      tolerance: 0.0004,
      hints: ['√339 = 18.4.'],
      worked:
        '0.0894 ÷ 18.4 = 0.0049 magnitudes, the figure the instrument lists. The calibration’s own scatter hardly matters after 339 stars; it is the 0.026 magnitudes in the cloud’s distance that stays, because no number of Cepheids can shrink it.',
      feedback: {
        close:
          'Close. Divide the scatter by the square root of the number of stars.',
        'wrong-order-of-magnitude':
          'A power of ten out: the answer is far smaller than the scatter but not a thousandth of it.',
        off: '0.0894 ÷ √339.',
      },
      tool: LEAVITT(LMC),
    },
  ],
};
