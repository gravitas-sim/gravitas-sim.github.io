// =============================================================================
// Two Greenhouse Models (majors)
// -----------------------------------------------------------------------------
// On the atmosphere instruments (js/atmosphereWidgets.js). The lesson lives in
// its own file, so that the shared atmosphere-sequence.js, which also holds the
// Sun and day-side lessons, stays at its line ceiling; that file imports it.
//
// Content only, no imports: every number a step states is recomputed in
// tests/atmosphereLessons.test.js from the kernel in js/kernels/atmospheres/ and
// its pack. These are teaching models (no convection, no clouds, no internal
// heat). Every step carries a `sid`, an opaque stable id that student progress
// is keyed by: reword a step, move it, translate it, never change its sid.
//
// The canvas is quiet. The Earth searches open both sliders at a neutral setting
// and withhold the rows that print the emissivity and the optical depth that fit
// (`need`), so the student finds each number by moving the slider. The one
// Venus pair is kept in Why Venus Is Hot; the last step here points to it.
// =============================================================================

const near = (x, target, tolerance) =>
  Number.isFinite(x) && Math.abs(x - target) <= tolerance;

const GRN = (values = {}, more = {}) => ({
  id: 'atmosphere-greenhouse',
  values,
  ...more,
});
/** A search: both sliders open at a neutral setting and the rows that print the fit are withheld. */
const FIND = (values, start) => GRN(values, { start, withhold: ['need'] });
/** The step this lesson replaced, with its successor and what it asked, in both languages. */
const WAS = (to, en, es) => ({ to, release: '3.1', was: { en, es } });

const TWO_GREENHOUSE_MODELS = {
  id: 'two-greenhouse-models',
  thumbnail: 'images/investigations/two-greenhouse-models.webp',
  title: 'Two Greenhouse Models',
  subtitle:
    'A single layer and a gray atmosphere, the same planets, and why the numbers differ',
  duration: '10-20 min',
  level: 'Majors and upper-level astronomy',
  audience: 'intro',
  textbook: { chapter: 8, section: '8.3' },
  courseLevel: 'majors',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'algebra',
  prerequisites: ['why-venus-is-hot'],
  tags: ['habitability', 'solar-system'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'earth-one-layer': WAS(
      'find-earths-emissivity',
      'With the planet set to Earth, read the emissivity of one layer that gives Earth’s measured surface temperature, 288 K.',
      'Con el planeta en Tierra, leer la emisividad de una capa que da la temperatura superficial medida de la Tierra, 288 K.'
    ),
    'earth-gray': WAS(
      'find-earths-depth',
      'Read the optical depth that gives Earth’s surface temperature in the gray model.',
      'Leer la profundidad óptica que da la temperatura superficial de la Tierra en el modelo gris.'
    ),
    'venus-both-try': WAS(
      'venus-the-two-limits',
      'With the planet set to Venus, read the highest ground temperature one layer can give it (emissivity 1) and the optical depth the gray model needs.',
      'Con el planeta en Venus, leer la temperatura del suelo más alta que puede darle una capa (emisividad 1) y la profundidad óptica que necesita el modelo gris.'
    ),
  },
  objectives: [
    'Fit Earth’s surface temperature with a one-layer emissivity and with a gray optical depth, by moving each slider, and say why the two numbers differ',
    'Say what each model’s free number means and what each leaves out',
    'See which model can reach Venus’s surface temperature and which cannot',
    'Read the temperature profile of a gray atmosphere and the error of the Eddington approximation',
  ],
  steps: [
    {
      sid: 'two-models',
      canvas: 'quiet',
      type: 'read',
      title: 'Two ways to model a greenhouse',
      body: `Both models start from the same planet: sunlight lands, the planet is in
             energy balance, and the equilibrium temperature is the temperature it radiates
             at. They differ in how the atmosphere absorbs the heat from the ground.
             \n\nThe <strong>one-layer</strong> model is a single sheet with an
             <em>emissivity</em> between 0 and 1. The <strong>gray</strong> model is a column
             with an <em>optical depth</em> from the top down and the same opacity at every
             wavelength, solved here with the Eddington approximation. Each has one free
             number and neither is the other with another name. You will fit both to Earth,
             Mars and Venus.`,
      tool: GRN({ body: 1, tau: 1, emissivity: 0.5 }),
    },
    {
      sid: 'earth-numbers-predict',
      type: 'predict',
      reveal: 'earth-numbers-compared',
      title: 'Will the two numbers agree?',
      body: `You will tune each model to Earth’s measured surface temperature, 288 K: the
             emissivity of one layer in the first, the optical depth of a gray column in the
             second. Do not touch the instrument yet.`,
      prompt: 'The two numbers that give Earth 288 K will be&hellip;',
      options: [
        'the same number, since it is one planet at one temperature',
        'different numbers, since an emissivity and an optical depth are different quantities',
        'the same, but only if the atmosphere is thin',
        'not found: neither model can give Earth 288 K',
      ],
      answer: 1,
      hints: [
        'Think about the range each number can take. Is there anything that fixes an emissivity and an optical depth to be equal?',
      ],
      because:
        'Different numbers. An emissivity is the share of the infrared one sheet absorbs, and it cannot pass 1; an optical depth sets how opaque a whole column is, and it has no upper limit. Both can reproduce 288 K, and the two numbers need not match. The next steps find them, and the step after sets them beside your choice.',
      tool: GRN({ body: 1, tau: 1, emissivity: 0.5 }),
    },
    {
      sid: 'find-earths-emissivity',
      type: 'measure',
      title: 'Earth in the one-layer model',
      body: `Set the planet to <strong>Earth</strong>. Move the <strong>emissivity</strong> until
             the one-layer ground temperature matches Earth&rsquo;s measured surface
             temperature, 288 K. Take the ground temperature, and enter the emissivity you
             stopped at.`,
      fields: [
        {
          id: 'eps',
          label: 'The emissivity I stopped at',
          want: '0.790',
        },
        {
          id: 'ground',
          label: 'Ground temperature, one layer, at that emissivity',
          unit: 'K',
          want: '288',
          source: { tool: 'layer' },
        },
      ],
      validate: (v, _ctx, got = {}) => {
        if (![v.eps, v.ground].every(Number.isFinite)) return null;
        const at = got.ground?.s?.emissivity;
        if (Number.isFinite(at) && Math.abs(at - v.eps) > 0.015) {
          return {
            level: 'warn',
            message:
              'The emissivity you entered is not the one the slider was at when you took the ground temperature. Enter the emissivity you read the temperature at.',
          };
        }
        if (near(v.ground, 288, 1)) {
          return {
            level: 'ok',
            message:
              'The one-layer model matches Earth’s 288 K, and any emissivity inside a kelvin of it does too: one layer absorbing about four-fifths of the infrared from below puts the ground there.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose Earth (1) and move “Emissivity (one layer)” until “Ground temperature, one layer” reads 288 K, then take that reading.',
        };
      },
      tool: FIND(
        { body: 1, tau: 1, emissivity: 0.79 },
        { body: 1, tau: 1, emissivity: 0.4 }
      ),
    },
    {
      sid: 'find-earths-depth',
      type: 'measure',
      title: 'Earth in the gray model',
      body: `Now the gray model. With the planet still set to <strong>Earth</strong>, move the
             <strong>optical depth</strong> until the gray ground temperature matches 288 K.
             Take the ground temperature, and enter the optical depth you stopped at.`,
      fields: [
        {
          id: 'tau',
          label: 'The optical depth I stopped at',
          want: '0.87',
        },
        {
          id: 'ground',
          label: 'Ground temperature, gray model, at that depth',
          unit: 'K',
          want: '288',
          source: { tool: 'gray' },
        },
      ],
      validate: (v, _ctx, got = {}) => {
        if (![v.tau, v.ground].every(Number.isFinite)) return null;
        const at = got.ground?.s?.tau;
        if (Number.isFinite(at) && Math.abs(at - v.tau) > 0.03) {
          return {
            level: 'warn',
            message:
              'The depth you entered is not the one the slider was at when you took the ground temperature. Enter the optical depth you read the temperature at.',
          };
        }
        if (near(v.ground, 288, 1)) {
          return {
            level: 'ok',
            message:
              'The gray model matches Earth’s 288 K, and any depth inside a kelvin of it does too: the gray column has to be a little under one optical depth thick to put the ground there.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose Earth (1) and move “Optical depth (gray model)” until “Ground temperature, gray model” reads 288 K, then take that reading.',
        };
      },
      tool: FIND(
        { body: 1, tau: 0.87, emissivity: 0.79 },
        { body: 1, tau: 3, emissivity: 0.79 }
      ),
    },
    {
      sid: 'earth-numbers-compared',
      type: 'read',
      title: 'Your choice and your two numbers',
      body: `Your choice, and the emissivity and the optical depth you stopped at, are below.`,
      evidence: [
        { step: 'find-earths-emissivity', field: 'eps' },
        { step: 'find-earths-depth', field: 'tau' },
      ],
      compare:
        'Set your choice beside your pair of numbers: two models fitted to one temperature give two different numbers for one planet.',
      tool: GRN({ body: 1, tau: 0.87, emissivity: 0.79 }),
    },
    {
      sid: 'same-planet-different-numbers',
      type: 'question',
      kind: 'choice',
      title: 'Same planet, different numbers',
      body: `Your two numbers, the emissivity in one model and the optical depth in the other,
             both give Earth its measured 288 K.`,
      prompt: 'Why are the two numbers different?',
      options: [
        'They are different quantities: an emissivity is the share one sheet absorbs, and an optical depth sets how opaque a whole column is, layer by layer',
        'One of the two models is simply wrong for Earth and its number should be ignored',
        'The emissivity must always equal the optical depth if the models are right',
        'The optical depth counts clouds and the emissivity does not',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'equal',
          option: 2,
          say: 'An emissivity cannot exceed 1, and an optical depth can be much larger than 1. They are not the same quantity, and the models agree only at a ground temperature, not in what they say about the atmosphere.',
        },
      ],
      hints: ['What is the largest value each number can take?'],
      because:
        'Both reproduce 288 K, and both are fitted to the one measurement. What they claim about the atmosphere is different, and neither has been measured: a number fitted to a surface temperature is not an observation of the atmosphere.',
      tool: GRN({ body: 1, tau: 0.87, emissivity: 0.79 }),
    },
    {
      sid: 'venus-both',
      type: 'predict',
      reveal: 'venus-the-two-limits',
      title: 'Venus in both models',
      body: `Venus’s surface is 737 K and its equilibrium temperature is 229 K.`,
      prompt: 'Which model can give Venus’s surface temperature?',
      options: [
        'both, each with a suitable emissivity or optical depth',
        'only the gray model, with a large optical depth',
        'only the one-layer model, with an emissivity near 1',
        'neither: sunlight alone cannot do it',
      ],
      answer: 1,
      hints: [
        'Which of the two numbers has a largest possible value, and which can keep growing? What does that do to the ground temperature?',
      ],
      because:
        'Only the gray model. One layer cannot go above 2^(1/4) = 1.19 times the equilibrium temperature, 272 K for Venus, while a gray atmosphere’s ground temperature keeps rising with its optical depth.',
      tool: GRN({ body: 0, tau: 1, emissivity: 0.5 }),
    },
    {
      sid: 'venus-the-two-limits',
      type: 'measure',
      title: 'Venus: each model at its limit',
      body: `Set the planet to <strong>Venus</strong>. Push each slider as far as it goes, the
             emissivity for the one-layer model and the optical depth for the gray model,
             and read the ground temperature each gives at the end of its slider. Then set
             both beside Venus&rsquo;s measured 737 K. Why Venus Is Hot searches the gray
             depth for Venus and finds the one that matches; here the question is which
             model can reach it at all.`,
      fields: [
        {
          id: 'layer',
          label: 'Ground temperature, one layer, emissivity at its largest',
          unit: 'K',
          want: '272',
          source: { tool: 'layer' },
        },
        {
          id: 'gray',
          label: 'Ground temperature, gray model, depth at its largest',
          unit: 'K',
          want: '748',
          source: { tool: 'gray' },
        },
      ],
      validate: v => {
        if (![v.layer, v.gray].every(Number.isFinite)) return null;
        if (near(v.layer, 272.4, 1.5) && near(v.gray, 747.6, 3)) {
          return {
            level: 'ok',
            message:
              'One layer tops out at 272 K, and the instrument reports no emissivity that reaches 737 K. The gray model passes 737 K before the end of its slider, so some depth in between matches: the one Why Venus Is Hot finds. A model with a ceiling can be refused by a planet; refusing is information.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose Venus (0). Push the emissivity to its largest value and read “Ground temperature, one layer”, then push the optical depth to its largest value and read “Ground temperature, gray model”.',
        };
      },
      tool: GRN(
        { body: 0, tau: 150, emissivity: 1 },
        { start: { body: 0, tau: 1, emissivity: 0.5 }, withhold: ['need'] }
      ),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `Earth needs one emissivity in the one-layer model and one optical depth in the
             gray model: two numbers for one planet, because they are two different
             quantities. Venus has no solution in the one-layer model, whose ground cannot
             exceed 1.19 times the equilibrium temperature, and needs a very deep gray
             atmosphere. Each number is fitted to a single surface temperature; neither is a
             measurement of the atmosphere. The deeper steps look at Mars, at the profile
             inside a gray atmosphere, and at where gray opacity stops being a good
             description.`,
      tool: GRN({ body: 1, tau: 0.87, emissivity: 0.79 }),
    },
  ],
};

export default TWO_GREENHOUSE_MODELS;
