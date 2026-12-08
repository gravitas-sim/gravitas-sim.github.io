// =============================================================================
// Why Venus Is Hot: the deeper steps
// -----------------------------------------------------------------------------
// The quantitative and advanced steps of the lesson in ../why-venus-is-hot.js,
// in a file of their own so that the shared depth/atmosphere-sequence.js, which
// also holds the instructor content of the whole family, stays under its line
// ceiling. The same instruments; every expected value is recomputed
// (tests/atmosphereLessons.test.js). The rows that print the answer to a search
// (`need`) are withheld.
// =============================================================================

const near = (x, target, tolerance) =>
  Number.isFinite(x) && Math.abs(x - target) <= tolerance;

const SCL = (values = {}, hide = []) => ({
  id: 'atmosphere-scale',
  values,
  hide,
});

const BAL = (values = {}, more = {}) => ({
  id: 'atmosphere-balance',
  values,
  withhold: ['need'],
  ...more,
});

const WHY_VENUS_IS_HOT_DEEPER = {
  id: 'why-venus-is-hot',
  steps: [
    {
      sid: 'earth-without-clouds-predict',
      after: 'what-the-gap-says',
      depth: 'quantitative',
      decides:
        'What temperature to expect for a planet that reflects nothing, before reading it: how far a fourth root moves it.',
      type: 'predict',
      kind: 'estimate',
      unit: 'K',
      reveal: 'earth-without-clouds-compared',
      title: 'Earth with no albedo: your estimate',
      body: `Earth reflects 30.6 percent of the sunlight that reaches it, and with that
             albedo its equilibrium temperature is 254 K. Suppose it reflected none at
             all: a planet that absorbs everything. The temperature goes as the fourth root
             of the absorbed sunlight.
             \n\nCommit to a number. It stays unmarked until you have read the
             instrument.`,
      prompt:
        'Earth’s equilibrium temperature with an albedo of 0 will be about',
      tool: BAL({ body: 1 }),
    },
    {
      sid: 'earth-without-clouds',
      after: 'earth-without-clouds-predict',
      depth: 'quantitative',
      decides:
        'Which albedo setting turns the planet into one that absorbs everything, and so which equilibrium temperature to read from it.',
      type: 'measure',
      title: 'Earth with no albedo',
      body: `The Bond albedo sets how much sunlight a planet absorbs. Set the planet to
             <strong>Earth</strong>, switch the albedo to <strong>my own</strong> and set it to
             <strong>0</strong>: a planet that absorbs everything. Read the new equilibrium
             temperature and how much warmer it is than with Earth&rsquo;s own albedo, 254 K.`,
      fields: [
        {
          id: 'teq',
          label: 'Earth’s equilibrium temperature with albedo 0',
          unit: 'K',
          want: '278.3',
        },
        {
          id: 'rise',
          label: 'How much warmer than with its own albedo',
          unit: 'K',
          want: '24.3',
        },
      ],
      validate: v => {
        if (![v.teq, v.rise].every(Number.isFinite)) return null;
        if (near(v.teq, 278.3, 0.7) && near(v.rise, 24.3, 1)) {
          return {
            level: 'ok',
            message:
              '278.3 K, 24.3 K warmer. The temperature goes as the fourth root of the absorbed sunlight, so removing the 30.6 percent that Earth reflects warms it by less than 10 percent. Even a perfectly absorbing Earth would sit 10 K below its measured 288 K: the albedo cannot replace the greenhouse.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose Earth (1), set “Albedo” to “my own”, set “My Bond albedo” to 0 and read “Equilibrium temperature”.',
        };
      },
      tool: BAL({ body: 1, own: 0, albedo: 0 }, { start: { body: 1, own: 1 } }),
    },
    {
      sid: 'earth-without-clouds-compared',
      after: 'earth-without-clouds',
      depth: 'quantitative',
      decides:
        'Whether the estimate was close, and what the size of the change says about how much the albedo can and cannot explain.',
      type: 'read',
      title: 'Your estimate and the instrument',
      body: `Your estimate, and the equilibrium temperature you read with an albedo of 0, are
             below.`,
      evidence: [{ step: 'earth-without-clouds', field: 'teq' }],
      compare:
        'Set your estimate beside the reading: losing the whole albedo warms Earth by less than a tenth, because the temperature follows the fourth root of the sunlight absorbed.',
      tool: BAL({ body: 1 }),
    },
    {
      sid: 'what-the-depth-depends-on',
      after: 'find-the-depth-for-venus',
      depth: 'advanced',
      decides:
        'Which assumption of the gray model the fitted depth depends on: the wavelength-independent opacity, the clouds, the 1 bar level, or none of them.',
      type: 'question',
      kind: 'choice',
      title: 'What the fitted depth depends on',
      body: `You found the optical depth at which the gray model gives Venus its measured
             surface temperature. A fitted number depends on the assumptions of the model
             it was fitted in.`,
      prompt:
        'Which assumption of the gray model does the depth you found depend on most directly?',
      options: [
        'That the opacity is the same at every wavelength: with real opacity, which depends on wavelength, a different depth would be needed',
        'That Venus’s clouds are made of sulfuric acid',
        'That the atmosphere ends at the 1 bar level',
        'Nothing: an optical depth is a measured property of the atmosphere, not a fitted number',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'composition',
          option: 1,
          say: 'The model knows nothing about what the clouds or the gas are made of. It has one free number, the optical depth, and the equilibrium temperature it starts from.',
        },
        {
          id: 'one-bar',
          option: 2,
          say: 'Nothing in the model is set at 1 bar. The gray column has a top, at optical depth zero, where it meets space, and no other fixed level.',
        },
        {
          id: 'measured',
          option: 3,
          say: 'Here the depth is fitted to one temperature, not measured. The same planet gave two different numbers in two models, and a model with other assumptions would give a third.',
        },
      ],
      hints: [
        'Which word in the name of the model is an assumption about wavelength?',
      ],
      because:
        'The depth is fitted under the assumption that the opacity is gray, the same at every wavelength, with no convection, no clouds and no sunlight absorbed inside the atmosphere. Real opacity depends on wavelength, and sunlight and the planet’s infrared are absorbed very differently, so the depth that matches a surface temperature depends on the assumption.',
      tool: {
        id: 'atmosphere-greenhouse',
        values: { body: 0, tau: 141.6, emissivity: 1 },
      },
    },
    {
      sid: 'how-thick-is-venus',
      after: 'what-the-depth-depends-on',
      depth: 'advanced',
      decides:
        'Which two planets to read, to compare how quickly their air thins out.',
      type: 'measure',
      title: 'How quickly does the air thin out?',
      body: `In an isothermal atmosphere the pressure falls by the same factor, 1/e or about
             37 percent, over every <strong>scale height</strong>
             <em>H</em> = <em>kT</em>/(<em>μm</em><sub>u</sub><em>g</em>). It is not the thickness
             of the atmosphere: there is no top. Read the scale height of
             <strong>Venus</strong> at its surface temperature, and of <strong>Earth</strong>.`,
      fields: [
        {
          id: 'venus',
          label: 'Venus’s scale height',
          unit: 'km',
          want: '15.9',
        },
        {
          id: 'earth',
          label: 'Earth’s scale height',
          unit: 'km',
          want: '8.4',
        },
      ],
      validate: v => {
        if (![v.venus, v.earth].every(Number.isFinite)) return null;
        if (near(v.venus, 15.9, 0.2) && near(v.earth, 8.43, 0.15)) {
          return {
            level: 'ok',
            message:
              '15.9 km for Venus and 8.4 km for Earth. Venus’s air is hotter, which raises H, and heavier (carbon dioxide against nitrogen and oxygen), which lowers it; the net is a scale height almost twice Earth’s. The model assumes one temperature all the way up, which neither atmosphere has.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose Venus (0) with the planet’s own temperature, read “Scale height”, then Earth (1).',
        };
      },
      tool: SCL({ body: 0, own: 1 }),
    },
  ],
};

export default WHY_VENUS_IS_HOT_DEEPER;
