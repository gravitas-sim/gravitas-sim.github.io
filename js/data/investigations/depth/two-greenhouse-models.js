// =============================================================================
// Two Greenhouse Models: the deeper steps
// -----------------------------------------------------------------------------
// The quantitative and advanced steps of the lesson in ../two-greenhouse-models.js,
// in a file of their own so that the shared depth/atmosphere-sequence.js, which
// also holds the instructor content of the whole family, stays under its line
// ceiling. The same instruments; every expected value is recomputed
// (tests/atmosphereLessons.test.js).
// =============================================================================

const near = (x, target, tolerance) =>
  Number.isFinite(x) && Math.abs(x - target) <= tolerance;

const GRN = (values = {}, more = {}) => ({
  id: 'atmosphere-greenhouse',
  values,
  ...more,
});

const TWO_GREENHOUSE_MODELS_DEEPER = {
  id: 'two-greenhouse-models',
  steps: [
    {
      sid: 'mars-predict',
      after: 'same-planet-different-numbers',
      depth: 'quantitative',
      decides:
        'Which model needs the larger number for Mars, before reading either: the emissivity, the optical depth, neither or both large.',
      type: 'predict',
      reveal: 'mars-barely-a-greenhouse',
      title: 'Mars: which number is larger?',
      body: `Mars has a thin atmosphere, and its measured surface temperature, 210 K, is
             within a fraction of a kelvin of its equilibrium temperature. Both models will
             be fitted to that temperature.`,
      prompt: 'The number that gives Mars 210 K will be larger for&hellip;',
      options: [
        'the one-layer model: its emissivity',
        'the gray model: its optical depth',
        'neither: the two numbers will be equal',
        'neither: Mars needs a large number in both models',
      ],
      answer: 0,
      hints: [
        'For a very small number, which model warms the ground more for each unit of it? The model that warms faster needs less of its number to close the same small gap.',
      ],
      because:
        'The emissivity is the larger of the two. At small values the gray column warms the ground faster per unit of its number than one layer does, so it needs less of it to close the same small gap. Both numbers are tiny, because Mars’s measured temperature is within a fraction of a kelvin of its equilibrium temperature.',
      tool: GRN({ body: 2, tau: 0, emissivity: 0 }),
    },
    {
      sid: 'mars-barely-a-greenhouse',
      after: 'mars-predict',
      depth: 'quantitative',
      decides:
        'Which planet to choose and which two rows to read, to see how little either model needs for a measured temperature that is almost the equilibrium temperature.',
      type: 'measure',
      title: 'Mars in both models',
      body: `Set the planet to <strong>Mars</strong> and read the emissivity of one layer and
             the optical depth that give its measured surface temperature, 210 K.`,
      fields: [
        {
          id: 'eps',
          label: 'Emissivity that gives 210 K',
          want: '0.006',
          source: { tool: 'needLayer' },
        },
        {
          id: 'tau',
          label: 'Optical depth that gives 210 K',
          want: '0.004',
          source: { tool: 'needGray' },
        },
      ],
      validate: v => {
        if (![v.eps, v.tau].every(Number.isFinite)) return null;
        if (near(v.eps, 0.006, 0.003) && near(v.tau, 0.004, 0.003)) {
          return {
            level: 'ok',
            message:
              'About 0.006 and 0.004: both models need almost no atmosphere, because Mars’s measured surface temperature is within a fraction of a kelvin of its equilibrium temperature. The two numbers are tiny and close, but they are still different quantities. Real Mars has a day and night swing the model leaves out.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose Mars (2) and read “Emissivity of one layer that gives the measured temperature” and “Optical depth that gives the measured temperature”.',
        };
      },
      tool: GRN(
        { body: 2, tau: 0, emissivity: 0 },
        { start: { body: 0, tau: 1, emissivity: 0.5 } }
      ),
    },
    {
      sid: 'one-unit-two-models',
      after: 'mars-barely-a-greenhouse',
      depth: 'quantitative',
      decides:
        'Which values to give the two sliders so that the models are compared on equal numbers, and whether equal numbers mean equal warming.',
      type: 'measure',
      title: 'One unit in each model',
      body: `The two models have different free numbers, so to compare them on equal terms
             give each the same number, 1: that is the comparison of equal numbers, and the
             unit is chosen only so that the two ground temperatures can be set side by side.
             Set the planet to <strong>Earth</strong>. Give the one-layer model an emissivity
             of <strong>1</strong> (a layer that absorbs all the infrared) and the gray model
             an optical depth of <strong>1</strong>. Read the ground temperature each gives.`,
      fields: [
        {
          id: 'gray',
          label: 'Ground temperature, gray model with optical depth 1',
          unit: 'K',
          want: '292.2',
          source: { tool: 'gray' },
        },
        {
          id: 'layer',
          label: 'Ground temperature, one layer with emissivity 1',
          unit: 'K',
          want: '302.1',
          source: { tool: 'layer' },
        },
      ],
      validate: v => {
        if (![v.gray, v.layer].every(Number.isFinite)) return null;
        if (near(v.gray, 292.2, 0.7) && near(v.layer, 302.1, 0.7)) {
          return {
            level: 'ok',
            message:
              '292.2 K and 302.1 K. A layer that absorbs everything and a column one optical depth thick are not the same: the gray column lets some of the infrared from the ground escape through its upper layers, and the layer does not. “1” means a different thing in each model.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose Earth (1), set the optical depth to 1 and the emissivity to 1, then read “Ground temperature, gray model” and “Ground temperature, one layer”.',
        };
      },
      tool: GRN(
        { body: 1, tau: 1, emissivity: 1 },
        { start: { body: 2, tau: 0.5, emissivity: 0.5 } }
      ),
    },
    {
      sid: 'limits-of-gray',
      after: 'venus-the-two-limits',
      depth: 'advanced',
      decides:
        'Which two curves to compare, and where, to read the error of the Eddington approximation.',
      type: 'measure',
      title: 'Where the gray model stops',
      body: `The gray profile is the Eddington solution. A numerically exact gray solution
             exists and the instrument draws it dashed. Look at the top of the atmosphere, at
             optical depth 0, and read how much warmer the Eddington curve is than the exact
             gray one, as a percentage.
             \n\nThat gap is the error of the approximation. A bigger limit is the word
             <em>gray</em>: real opacity depends on wavelength, and sunlight and the planet&rsquo;s
             infrared are absorbed very differently, which this model cannot represent.`,
      fields: [
        {
          id: 'gap',
          label: 'Eddington against exact gray, at the top',
          unit: '%',
          want: '3.7',
        },
      ],
      validate: v => {
        if (!Number.isFinite(v.gap)) return null;
        if (near(v.gap, 3.7, 0.2)) {
          return {
            level: 'ok',
            message:
              'About 3.7 percent warm at the top, and the curves close together with depth. That is the stated error of the Eddington closure and not a quantity to minimise. The larger omission is the one the model is named for: gray opacity, the same at every wavelength.',
          };
        }
        return {
          level: 'error',
          message:
            'Read “Eddington against the exact gray solution, at the top” in the instrument.',
        };
      },
      tool: GRN({ body: 1, tau: 5, emissivity: 0.79 }),
    },
  ],
};

export default TWO_GREENHOUSE_MODELS_DEEPER;
