// =============================================================================
// Scaling the Main Sequence
// -----------------------------------------------------------------------------
// Content only, no imports: every step that needs a live number is handed a
// `ctx` by the engine. The card paragraph is written once in summaries.js (and
// summaries.es.js). Every step carries a `sid`, an opaque stable id that student
// progress is keyed by (js/investigations/progressSchema.js): reword a step,
// move it, translate it, never change its sid.
//
// The instrument is the interiors family's "ms-scaling" tool
// (js/interiorsWidgets.js over js/kernels/stellar): the homology exponents for a
// pair of laws, set against the MIST zero-age models of eight masses. The
// numbers a student reads are checked against that model by
// tests/interiorsInvestigations.test.js. MIST stars are models, not stars, and
// the lesson says so.
// =============================================================================

// The canvas is quiet for the whole lesson: the instrument is the subject, and
// a pair of staged stars it does not drive would only look like part of it.
const MS = (values = {}, more = {}) => ({ id: 'ms-scaling', values, ...more });
const MASSIVE = { quantity: 0, opacity: 1, energy: 1, idx: 5 };
/**
 * Before the student has predicted whether the models follow the scaling: the exponents, their
 * scatter and the model dots stay off the panel until `the-prediction`, the step that reads them.
 */
const MS_HELD = () =>
  MS(MASSIVE, {
    withhold: ['predicted', 'fitLow', 'rmsLow', 'fitHigh', 'rmsHigh', 'models'],
  });

/** The step this lesson replaced, with its successor and what it asked, in both languages. */
const WAS = (to, en, es) => ({ to, release: '3.1', was: { en, es } });

const SCALING_THE_MAIN_SEQUENCE = {
  id: 'scaling-the-main-sequence',
  thumbnail: 'images/investigations/scaling-the-main-sequence.webp',
  title: 'Scaling the Main Sequence',
  subtitle: 'What a scaling argument predicts, and the MIST models say',
  duration: '30-35 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 18, section: null },
  courseLevel: 'majors',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'logarithms',
  prerequisites: ['inside-a-star'],
  tags: ['stars', 'stellar-evolution'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'the-wrong-law': WAS(
      'the-wrong-law-both-ways',
      'Go back to luminosity, keep the CNO cycle, change the opacity to Kramers, and read the predicted exponent and the scatter of the 2 to 40 solar-mass models.',
      'Volver a la luminosidad, mantener el ciclo CNO, cambiar la opacidad a Kramers y leer el exponente previsto y la dispersión de los modelos de 2 a 40 masas solares.'
    ),
    'the-effective-exponent': WAS(
      'where-the-exponent-bends',
      'Find the effective luminosity exponent between the 20 and 40 solar-mass models, from log 5.29 ÷ log 2.',
      'Hallar el exponente efectivo de la luminosidad entre los modelos de 20 y 40 masas solares, a partir de log 5,29 ÷ log 2.'
    ),
  },
  objectives: [
    'Say what homology assumes and what it can and cannot predict',
    'Read an exponent from a scaling argument and from a log-log fit to model stars, and compare them',
    'Say which opacity and which energy source set the exponent in which range of mass',
    'Use the residuals to say where a scaling law stops working, and why',
  ],
  steps: [
    {
      sid: 'stars-as-scaled-copies',
      canvas: 'quiet',
      type: 'read',
      title: 'Stars as scaled copies',
      body: `Suppose every main-sequence star is the same shape at a different
             size. Then at the same fractional radius the density scales as
             M ÷ R³, the pressure as M² ÷ R⁴ and, for an ideal gas, the
             temperature as M ÷ R. Add how radiation leaks out (an
             <strong>opacity</strong> κ ∝ ρ<sup>a</sup>T<sup>−b</sup>) and how
             energy is made (a rate ∝ ρ<sup>λ</sup>T<sup>ν</sup>) and the two
             have to agree on the luminosity: that fixes how L and R change with
             M. This is <strong>homology</strong>: the assumption that stars of
             different mass are the same shape at different sizes, so that one
             scaling argument covers them all. It predicts <em>exponents</em>,
             not constants.
             \n\nThe instrument sets the prediction (lines) against the
             zero-age stars of the MIST models (dots, eight masses from 0.2 to
             40 times the Sun). Both are models: one is a scaling argument,
             the other a full stellar-evolution calculation. The models are drawn
             once you have made the prediction that comes next.`,
      tool: MS_HELD(),
    },
    {
      sid: 'predict-the-slope',
      type: 'predict',
      reveal: 'the-prediction',
      title: 'Will the models follow the scaling?',
      body: `For stars where free electrons scatter the light
             (<strong>electron scattering</strong>: an opacity that does not
             depend on density or temperature) the scaling argument gives a
             definite exponent for luminosity against mass. The MIST models
             between 2 and 40 solar masses are an independent check. Do not
             read the instrument yet.`,
      prompt:
        'Over 2 to 40 solar masses the exponent fitted to the models will be&hellip;',
      options: [
        'within about ten percent of the exponent the scaling gives',
        'much steeper than the scaling gives',
        'much shallower than the scaling gives',
        'not a power law at all',
      ],
      answer: 0,
      hints: [
        'A scaling argument is rough, but it is not wildly wrong.',
        'Ask how far a one-line argument can be from a detailed stellar calculation, and which of the four answers is the modest one.',
      ],
      because:
        'Within ten percent of it: the scaling gives 3 and the fit over 2 to 40 solar masses gives 3.16, five percent above. The scatter of 0.14 dex about the line is the part the scaling does not capture. The next step reads both.',
      tool: MS_HELD(),
    },
    {
      sid: 'the-prediction',
      type: 'measure',
      title: 'Massive stars: electron scattering and the CNO cycle',
      body: `The instrument starts on luminosity against mass with electron
             scattering and the CNO cycle. Read the exponent the scaling
             predicts, the exponent fitted to the models from 2 to 40 solar
             masses, and the scatter of those models about the predicted
             exponent (in dex, factors of ten).`,
      fields: [
        {
          id: 'pred',
          label: 'Predicted exponent',
          unit: '',
          want: '3',
          source: { tool: 'predicted' },
        },
        {
          id: 'fit',
          label: 'Fitted exponent, 2 to 40 M☉',
          unit: '',
          want: '3.16',
          source: { tool: 'fitHigh' },
        },
        {
          id: 'rms',
          label: 'Scatter, 2 to 40 M☉',
          unit: 'dex',
          want: '0.143',
          source: { tool: 'rmsHigh' },
        },
      ],
      validate: v => {
        if (![v.pred, v.fit, v.rms].every(Number.isFinite)) return null;
        if (
          Math.abs(v.pred - 3) <= 0.01 &&
          Math.abs(v.fit - 3.16) <= 0.03 &&
          Math.abs(v.rms - 0.143) <= 0.01
        ) {
          return {
            level: 'ok',
            message:
              'Predicted 3.00, fitted 3.16, with 0.14 dex of scatter: the models are within a factor of 1.4 of the scaling line over a factor of twenty in mass. For a one-line argument that is a good prediction, and 0.14 dex is the size of what it leaves out.',
          };
        }
        return {
          level: 'error',
          message:
            'Use the first preset (“Luminosity of massive stars”), then read “Exponent the scaling predicts”, “Exponent fitted over 2 to 40 solar masses” and the scatter row for the same range.',
        };
      },
      tool: MS(MASSIVE, {
        start: { quantity: 1, opacity: 0, energy: 0, idx: 2 },
      }),
    },
    {
      sid: 'low-mass-stars',
      type: 'measure',
      title: 'Low-mass stars: Kramers opacity and the proton-proton chain',
      body: `Load “Luminosity of low-mass stars”. For stars of about 0.5 to 2
             solar masses the opacity is <strong>Kramers’ opacity</strong>: the
             light is absorbed by atoms and ions rather than scattered by free
             electrons, and the absorption falls steeply as the gas gets hotter
             (κ ∝ ρT<sup>−3.5</sup>). Hydrogen burns by the proton-proton
             chain. Read the exponent the scaling predicts and the exponent
             fitted to the models from 0.5 to 2 solar masses.`,
      fields: [
        {
          id: 'pred',
          label: 'Predicted exponent',
          unit: '',
          want: '5.46',
          source: { tool: 'predicted' },
        },
        {
          id: 'fit',
          label: 'Fitted exponent, 0.5 to 2 M☉',
          unit: '',
          want: '4.43',
          source: { tool: 'fitLow' },
        },
      ],
      validate: v => {
        if (![v.pred, v.fit].every(Number.isFinite)) return null;
        if (Math.abs(v.pred - 5.46) <= 0.03 && Math.abs(v.fit - 4.43) <= 0.03) {
          return {
            level: 'ok',
            message:
              'Predicted 5.46, fitted 4.43. The scaling is steeper than the models by about one in the exponent: from 0.5 to 2 solar masses it predicts a factor of about 1,900 in luminosity and the models give about 460. It gets the direction and the rough size, not the number. The low-mass star has a convective envelope, which the scaling does not know about.',
          };
        }
        return {
          level: 'error',
          message:
            'Use the second preset (“Luminosity of low-mass stars”), then read “Exponent the scaling predicts” and “Exponent fitted over 0.5 to 2 solar masses”.',
        };
      },
      tool: MS(
        { quantity: 0, opacity: 0, energy: 0, idx: 2 },
        { start: { quantity: 0, opacity: 1, energy: 1, idx: 5 } }
      ),
    },
    {
      sid: 'predict-the-wrong-pairing',
      type: 'predict',
      reveal: 'the-wrong-pairing-and-the-scatter',
      title: 'Which wrong law fits worse?',
      body: `There are two ways to use a law where it does not belong. One is the
             <strong>low-mass law</strong> (Kramers opacity with the
             proton-proton chain) laid over the 2 to 40 solar-mass models. The
             other is the <strong>massive-star law</strong> (electron scattering
             with the CNO cycle) laid over the 0.5 to 2 solar-mass models. The
             instrument reports how far the models scatter about a law, in dex
             (factors of ten): 1 dex means a typical model sits a factor of ten
             from the line. Do not toggle anything yet.`,
      prompt: 'The worse of the two mismatches will be&hellip;',
      options: [
        'the low-mass law on massive stars, off by more than a factor of ten in luminosity',
        'the low-mass law on massive stars, but off by less than a factor of ten',
        'the massive-star law on low-mass stars, off by more than a factor of ten',
        'neither: the two mismatches are about equally bad',
      ],
      answer: 0,
      hints: [
        'The two laws predict different exponents. Which pair of exponents is further apart: the low-mass law’s against the massive stars’ fit, or the massive-star law’s against the low-mass fit?',
      ],
      because:
        'The low-mass law on massive stars is the worse: its models scatter about it by 1.05 dex, a factor of 11, while the massive-star law on low-mass stars is off by 0.35 dex, a factor of 2.3. The low-mass law is the steeper of the two, and it is carried over a range 20 times wider in mass.',
      tool: MS(MASSIVE),
    },
    {
      sid: 'the-wrong-law-both-ways',
      type: 'measure',
      title: 'Each law on the wrong stars',
      body: `Keep the quantity on luminosity. First set the opacity to
             <strong>Kramers</strong> and the energy source to the
             <strong>proton-proton chain</strong>, the low-mass law, and read
             the scatter of the 2 to 40 solar-mass models about it. Then set
             electron scattering and the CNO cycle, the massive-star law, and
             read the scatter of the 0.5 to 2 solar-mass models.`,
      fields: [
        {
          id: 'rmsHigh',
          label: 'Scatter of 2 to 40 M☉ about the low-mass law',
          unit: 'dex',
          want: '1.05',
          source: { tool: 'rmsHigh' },
        },
        {
          id: 'rmsLow',
          label: 'Scatter of 0.5 to 2 M☉ about the massive-star law',
          unit: 'dex',
          want: '0.352',
          source: { tool: 'rmsLow' },
        },
      ],
      validate: (v, _ctx, got = {}) => {
        if (![v.rmsHigh, v.rmsLow].every(Number.isFinite)) return null;
        const hi = got.rmsHigh?.s;
        const lo = got.rmsLow?.s;
        if (hi && (hi.quantity !== 0 || hi.opacity !== 0 || hi.energy !== 0)) {
          return {
            level: 'warn',
            message:
              'The first scatter was taken with other settings than the low-mass law. Keep luminosity, set Kramers and the proton-proton chain, and take it again.',
          };
        }
        if (lo && (lo.quantity !== 0 || lo.opacity !== 1 || lo.energy !== 1)) {
          return {
            level: 'warn',
            message:
              'The second scatter was taken with other settings than the massive-star law. Keep luminosity, set electron scattering and the CNO cycle, and take it again.',
          };
        }
        if (Math.abs(v.rmsHigh - 0.917) <= 0.03) {
          return {
            level: 'warn',
            message:
              'That scatter belongs to Kramers opacity with the CNO cycle, a mixture. The low-mass law is Kramers with the proton-proton chain.',
          };
        }
        if (
          Math.abs(v.rmsHigh - 1.052) <= 0.04 &&
          Math.abs(v.rmsLow - 0.352) <= 0.02
        ) {
          return {
            level: 'ok',
            message:
              '1.05 dex and 0.35 dex: a factor of 11 in one direction and 2.3 in the other. A wrong physical law gives a large residual, so the residual is how the model is tested, and the mismatch is worse where the law was carried further from its own range.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose luminosity, Kramers opacity and the proton-proton chain and read the scatter for 2 to 40 solar masses; then electron scattering and the CNO cycle and read the scatter for 0.5 to 2 solar masses.',
        };
      },
      tool: MS(
        { quantity: 0, opacity: 0, energy: 0, idx: 5 },
        { start: { quantity: 1, opacity: 1, energy: 1, idx: 5 } }
      ),
    },
    {
      sid: 'the-wrong-pairing-and-the-scatter',
      type: 'read',
      title: 'Your prediction and the two scatters',
      body: `Your prediction, and the two scatters you read, are below.`,
      evidence: [
        { step: 'the-wrong-law-both-ways', field: 'rmsHigh' },
        { step: 'the-wrong-law-both-ways', field: 'rmsLow' },
      ],
      compare:
        'Set your prediction beside the two scatters: the low-mass law on massive stars is off by about a factor of eleven, the massive-star law on low-mass stars by about two and a third.',
      tool: MS(MASSIVE),
    },
    {
      sid: 'why-no-single-exponent',
      type: 'question',
      kind: 'choice',
      title: 'Why no single exponent',
      body: `The fitted exponent is 4.4 from 0.5 to 2 solar masses and 3.2 from 2
             to 40, and a single line through all eight models leaves residuals
             of up to 0.36 dex.`,
      prompt: 'Which statement best explains it?',
      options: [
        'Low-mass and high-mass stars are made of different materials',
        'Different processes dominate the opacity and the energy source in different mass ranges, so the exponent changes',
        'The MIST models are wrong at one end',
        'Luminosity does not depend on mass',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'different-stuff',
          option: 0,
          say: 'The models all start with the same composition. What changes with mass is the central temperature, which decides which opacity and which reactions dominate.',
        },
      ],
      hints: [
        'Compare the laws that gave small scatter in the two ranges: they are not the same.',
      ],
      because:
        'A hotter center (more mass) shifts the opacity from Kramers toward electron scattering and the energy source from the proton-proton chain toward the CNO cycle, so the exponent falls from about 4.4 toward 3 and below. The scaling holds within a range where one law dominates and fails across the change.',
      tool: MS(MASSIVE),
    },
    {
      sid: 'predict-the-lightest-star',
      type: 'predict',
      kind: 'estimate',
      unit: 'L☉',
      reveal: 'the-lightest-star-compared',
      title: 'Carry the low-mass line to a lighter star',
      body: `The low-mass line was fitted to the models from 0.5 to 2 solar
             masses. The lightest model, 0.2 solar masses, was left out of
             every fit so far. Use the exponent you fitted for low-mass stars
             to carry the line down from the 0.5 solar-mass model to 0.2, and
             estimate the luminosity there.
             \n\nCommit to a number. It stays unmarked until you have read the
             model.`,
      prompt:
        'The luminosity of the 0.2 solar-mass star from the line will be about',
      tool: MS({ quantity: 0, opacity: 0, energy: 0, idx: 2 }),
    },
    {
      sid: 'read-the-lightest-star',
      type: 'measure',
      title: 'The star the fits left out',
      body: `Keep luminosity, Kramers opacity and the proton-proton chain. Select
             the 0.5 solar-mass model and read its luminosity, then the 0.2
             solar-mass model and read its luminosity. The line through the 0.5
             solar-mass dot with your fitted exponent predicts a luminosity at
             0.2; enter the <strong>residual</strong>, the log of the model’s
             luminosity divided by the line’s, in dex. A positive residual
             means the model is brighter than the line.`,
      fields: [
        {
          id: 'fit',
          label: 'Your fitted exponent, 0.5 to 2 M☉',
          unit: '',
          compute: (v, earlier) => earlier?.('low-mass-stars', 'fit') ?? NaN,
          decimals: 2,
        },
        {
          id: 'l05',
          label: 'Luminosity of the 0.5 M☉ model',
          unit: 'L☉',
          want: '0.0394',
          source: { tool: 'lum' },
        },
        {
          id: 'l02',
          label: 'Luminosity of the 0.2 M☉ model',
          unit: 'L☉',
          want: '0.00474',
          source: { tool: 'lum' },
        },
        { id: 'res', label: 'Residual at 0.2 M☉', unit: 'dex', want: '0.85' },
      ],
      validate: (v, _ctx, got = {}) => {
        if (![v.l05, v.l02].every(Number.isFinite)) return null;
        const at = (id, idx) => {
          const s = got[id]?.s;
          return s && Math.round(s.idx) !== idx;
        };
        if (at('l05', 1) || at('l02', 0)) {
          return {
            level: 'warn',
            message:
              'One of these luminosities was taken from a different model than the mass beside it. Select the 0.5 solar-mass model, then the 0.2, and take each reading again.',
          };
        }
        if (
          Math.abs(v.l05 / 0.0394 - 1) > 0.04 ||
          Math.abs(v.l02 / 0.004737 - 1) > 0.04
        ) {
          return {
            level: 'error',
            message:
              'Select the 0.5 solar-mass model and read “Its luminosity”, then select the 0.2 solar-mass model and read it again.',
          };
        }
        if (!Number.isFinite(v.res) || !Number.isFinite(v.fit)) return null;
        const own = Math.log10(v.l02 / (v.l05 * 0.4 ** v.fit));
        if (Math.abs(v.res - own) > 0.06) {
          return {
            level: 'warn',
            message:
              'The residual does not follow from your luminosities and your fitted exponent. The line at 0.2 is the 0.5 luminosity times (0.2 ÷ 0.5) to that exponent; then take the log of the model’s luminosity divided by it.',
          };
        }
        return {
          level: 'ok',
          message:
            'The 0.2 solar-mass model is far brighter than the low-mass line says: the law steepens too much below half a solar mass. A star that small is convective all the way through, which the scaling argument does not know about, so this is where the law stops.',
        };
      },
      tool: MS(
        { quantity: 0, opacity: 0, energy: 0, idx: 0 },
        { start: { quantity: 0, opacity: 0, energy: 0, idx: 2 } }
      ),
    },
    {
      sid: 'the-lightest-star-compared',
      type: 'read',
      title: 'Your estimate and the model',
      body: `Your estimate, and the luminosity of the 0.2 solar-mass model, are
             below.`,
      evidence: [{ step: 'read-the-lightest-star', field: 'l02' }],
      compare:
        'Set your estimate beside the model, and say what the residual tells you about where the scaling law stops working.',
      tool: MS({ quantity: 0, opacity: 0, energy: 0, idx: 0 }),
    },
    {
      sid: 'radius-scaling',
      type: 'measure',
      title: 'The radius is harder',
      body: `Load “Radius of massive stars”. Read the exponent the scaling
             predicts for the radius and the exponent fitted to the 2 to 40
             solar-mass models.`,
      fields: [
        {
          id: 'pred',
          label: 'Predicted exponent',
          unit: '',
          want: '0.789',
          source: { tool: 'predicted' },
        },
        {
          id: 'fit',
          label: 'Fitted exponent, 2 to 40 M☉',
          unit: '',
          want: '0.546',
          source: { tool: 'fitHigh' },
        },
      ],
      validate: v => {
        if (![v.pred, v.fit].every(Number.isFinite)) return null;
        if (
          Math.abs(v.pred - 0.789) <= 0.01 &&
          Math.abs(v.fit - 0.546) <= 0.02
        ) {
          return {
            level: 'ok',
            message:
              'Predicted 0.79, fitted 0.55. The radius depends on the energy source’s steepness, which the scaling treats as one power law through a core where the temperature changes by orders of magnitude. The luminosity is the more robust prediction; the radius is the more sensitive one.',
          };
        }
        return {
          level: 'error',
          message:
            'Use the third preset (“Radius of massive stars”), then read the predicted exponent and the exponent fitted over 2 to 40 solar masses.',
        };
      },
      tool: MS(
        { quantity: 1, opacity: 1, energy: 1, idx: 5 },
        { start: { quantity: 0, opacity: 1, energy: 1, idx: 5 } }
      ),
    },
    {
      sid: 'lifetimes',
      type: 'measure',
      title: 'Lifetimes follow',
      body: `A star burns a fixed share of its fuel, so its life is its fuel
             divided by its luminosity: it scales as M ÷ L, one power less than
             the luminosity’s. Load “Lifetimes” and read the exponent the scaling
             predicts and the exponent fitted to the models from 2 to 40 solar
             masses.`,
      fields: [
        {
          id: 'pred',
          label: 'Predicted exponent',
          unit: '',
          want: '-2',
          source: { tool: 'predicted' },
        },
        {
          id: 'fit',
          label: 'Fitted exponent, 2 to 40 M☉',
          unit: '',
          want: '-1.82',
          source: { tool: 'fitHigh' },
        },
      ],
      validate: v => {
        if (![v.pred, v.fit].every(Number.isFinite)) return null;
        if (Math.abs(v.pred + 2) <= 0.01 && Math.abs(v.fit + 1.815) <= 0.03) {
          return {
            level: 'ok',
            message:
              'Predicted −2, fitted −1.8. Doubling the mass of a massive star shortens its life by about a factor of 3.5 (the scaling says 4). A 40-solar-mass star lives under five million years, and the Sun’s ten billion years is two thousand times longer.',
          };
        }
        return {
          level: 'error',
          message:
            'Use the fourth preset (“Lifetimes”), then read the predicted exponent and the exponent fitted over 2 to 40 solar masses (both negative).',
        };
      },
      tool: MS(
        { quantity: 2, opacity: 1, energy: 1, idx: 3 },
        { start: { quantity: 0, opacity: 1, energy: 1, idx: 3 } }
      ),
    },
    {
      sid: 'the-suns-clock',
      type: 'measure',
      title: 'The Sun’s clock, two ways',
      body: `Select the 1 solar-mass model. The instrument lists its main-sequence
             life from the MIST calculation and a simple nuclear timescale: 0.7
             percent of the mass turns into energy, a tenth of the star’s mass is
             burned, and the star shines at the model’s luminosity. Read both.`,
      fields: [
        {
          id: 'mist',
          label: 'Main-sequence life (MIST)',
          unit: 'Gyr',
          want: '9.88',
          source: { tool: 'life' },
        },
        {
          id: 'nuc',
          label: 'Nuclear timescale',
          unit: 'Gyr',
          want: '13.9',
          source: { tool: 'nuclear' },
        },
      ],
      validate: v => {
        if (![v.mist, v.nuc].every(Number.isFinite)) return null;
        if (Math.abs(v.mist - 9.88) <= 0.15 && Math.abs(v.nuc - 13.9) <= 0.25) {
          return {
            level: 'ok',
            message:
              'MIST gives 9.9 billion years and the estimate 13.9, about 40 percent apart. The estimate uses the zero-age luminosity, which is a quarter below the Sun’s luminosity today, and a fixed tenth of the mass. A rough clock that is right in kind and in order of magnitude is what a scaling argument is for.',
          };
        }
        return {
          level: 'error',
          message:
            'Select the 1 solar-mass zero-age model, then read “Its main-sequence life (MIST)” and “Nuclear timescale”.',
        };
      },
      tool: MS(
        { quantity: 2, opacity: 1, energy: 1, idx: 2 },
        { start: { quantity: 2, opacity: 1, energy: 1, idx: 5 } }
      ),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `If stars are scaled copies, the structure equations plus one
             opacity and one energy source fix exponents: L ∝ M³ for massive
             stars, steeper for low-mass ones, and a life that falls as M ÷ L.
             Against the MIST zero-age models the massive-star luminosity
             exponent is right to five percent with 0.14 dex of scatter; at low
             mass the scaling is a unit too steep, and below half a solar mass
             the models are far brighter than the low-mass line; the radius is
             harder than the luminosity. The residuals say where the assumptions break: where
             the opacity and the reactions change with mass, and where
             convection sets the structure. Scaling tells you what to expect;
             the model stars tell you how far to trust it.`,
      tool: MS(MASSIVE),
    },
  ],
};

export default SCALING_THE_MAIN_SEQUENCE;
