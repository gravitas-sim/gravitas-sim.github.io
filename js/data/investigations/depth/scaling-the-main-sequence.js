// =============================================================================
// Scaling the Main Sequence, deeper (Prompt 95)
// -----------------------------------------------------------------------------
// The same instrument. Quantitative: the ratio of two model luminosities against
// the scaling's. Advanced: three masses of the student's choice, and the change
// of the effective exponent between them (the largest change is at the low end).
// Every expected value is recomputed in tests/interiorsInvestigations.test.js.
// =============================================================================

const MS = (values = {}) => ({ id: 'ms-scaling', values });
/** A number to two places, for a sentence. */
const two = x => String(Math.round(x * 100) / 100);
const MASSES = [0.2, 0.5, 1, 2, 5, 10, 20, 40];

export default {
  id: 'scaling-the-main-sequence',
  steps: [
    {
      sid: 'the-ratio-by-hand',
      after: 'the-prediction',
      depth: 'quantitative',
      decides:
        'Whether the scaling or the models describe the top octave of mass better, judged from your own two readings.',
      type: 'question',
      kind: 'numeric',
      title: 'Doubling the mass, by the models',
      body: `The scaling says L ∝ M³, so doubling the mass multiplies the
             luminosity by 2³ = 8. Select the 20 solar-mass model and read its
             luminosity, then the 40 solar-mass model, and divide the second by
             the first.
             \n\nA star cannot shine without limit. The
             <strong>Eddington limit</strong> is the luminosity at which the
             outward push of the light on the free electrons balances gravity;
             it grows only in proportion to the mass, and the most massive
             stars come close to it.`,
      prompt: 'Luminosity of the 40 M☉ model ÷ luminosity of the 20 M☉ model',
      unit: '',
      answer: 5.29,
      tolerance: 0.08,
      hints: [
        'Which row of the instrument lists a model’s luminosity? Select a model and find it.',
        'Read it for the 20 solar-mass model, then for the 40 solar-mass model, and divide the larger by the smaller.',
      ],
      worked:
        '226,595 ÷ 42,855 = 5.29, not 8: between 20 and 40 solar masses the luminosity grows more slowly than M³. Radiation pressure is large in these stars, and a star near its Eddington limit has a luminosity that rises only as M.',
      feedback: {
        close: 'Close. Divide the larger luminosity by the smaller.',
        'wrong-order-of-magnitude':
          'A power of ten out: a factor of two in mass gives a factor of a few in luminosity here.',
        off: 'Read the luminosity of each of the 20 and 40 solar-mass models and divide the second by the first.',
      },
      tool: MS({ quantity: 0, opacity: 1, energy: 1, idx: 7 }),
    },
    {
      sid: 'where-the-exponent-bends',
      after: 'the-lightest-star-compared',
      depth: 'advanced',
      decides:
        'Which three of the eight model masses to read, so that the two exponents between them show the biggest change.',
      type: 'measure',
      title: 'Where the exponent bends',
      body: `A power law through two points has the exponent log(L₂ ÷ L₁) ÷
             log(M₂ ÷ M₁). Between neighbouring model masses that
             <strong>effective exponent</strong> is not the same everywhere.
             \n\nChoose <strong>three masses</strong> from the eight models, in
             increasing order, and read each model’s luminosity. Work out the
             effective exponent between the first and the second and between
             the second and the third, and enter the change from the first to
             the second. Choose your three masses so that this change is as
             large as you can make it.`,
      fields: [
        {
          id: 'm1',
          label: 'First mass',
          unit: 'M☉',
          options: MASSES,
          want: '0.2',
        },
        {
          id: 'm2',
          label: 'Second mass',
          unit: 'M☉',
          options: MASSES,
          want: '0.5',
        },
        {
          id: 'm3',
          label: 'Third mass',
          unit: 'M☉',
          options: MASSES,
          want: '1',
        },
        {
          id: 'l1',
          label: 'Luminosity at the first mass',
          unit: 'L☉',
          want: '0.00474',
          source: { tool: 'lum' },
        },
        {
          id: 'l2',
          label: 'Luminosity at the second mass',
          unit: 'L☉',
          want: '0.0394',
          source: { tool: 'lum' },
        },
        {
          id: 'l3',
          label: 'Luminosity at the third mass',
          unit: 'L☉',
          want: '0.746',
          source: { tool: 'lum' },
        },
        {
          id: 'change',
          label: 'Change of the exponent, second interval minus first',
          unit: '',
          want: '1.93',
        },
      ],
      validate: (v, _ctx, got = {}) => {
        const ms = [v.m1, v.m2, v.m3];
        const ls = [v.l1, v.l2, v.l3];
        if (![...ms, ...ls, v.change].every(Number.isFinite)) return null;
        const MODEL = {
          0.2: 0.004737,
          0.5: 0.0394,
          1: 0.746,
          2: 18.27,
          5: 547.6,
          10: 5640,
          20: 42850,
          40: 226600,
        };
        if (!(ms[0] < ms[1] && ms[1] < ms[2])) {
          return {
            level: 'warn',
            message:
              'Choose three different masses in increasing order, so that there is an interval below the second mass and one above it.',
          };
        }
        const wrong = ms.findIndex((m, i) => {
          const at = got[`l${i + 1}`]?.s;
          const real = MODEL[m];
          return (
            (at && MASSES[Math.round(at.idx)] !== m) ||
            (real && Math.abs(ls[i] / real - 1) > 0.04)
          );
        });
        if (wrong >= 0) {
          return {
            level: 'error',
            message: `The luminosity in row ${wrong + 1} is not the model’s at the mass beside it. Select that model and read “Its luminosity”.`,
          };
        }
        const e1 = Math.log10(ls[1] / ls[0]) / Math.log10(ms[1] / ms[0]);
        const e2 = Math.log10(ls[2] / ls[1]) / Math.log10(ms[2] / ms[1]);
        if (Math.abs(v.change - (e2 - e1)) > 0.08) {
          return {
            level: 'warn',
            message:
              'The change does not follow from your readings. Take log(L₂ ÷ L₁) ÷ log(M₂ ÷ M₁) for each interval from your own numbers, then subtract the first from the second.',
          };
        }
        if (e2 - e1 < 1.8) {
          return {
            level: 'warn',
            message: `Your three masses give a change of ${two(e2 - e1)}, between exponents of ${two(e1)} and ${two(e2)}. The exponent changes by much more somewhere among the eight models: choose another three and read them.`,
          };
        }
        return {
          level: 'ok',
          message: `A change of ${two(e2 - e1)}, from ${two(e1)} to ${two(e2)}: the exponent bends most near half a solar mass, where a star stops being convective throughout, and then it falls steadily to about 2.4 at the top as radiation pressure and the Eddington limit take over.`,
        };
      },
      tool: MS({ quantity: 0, opacity: 1, energy: 1, idx: 7 }),
    },
  ],
};
