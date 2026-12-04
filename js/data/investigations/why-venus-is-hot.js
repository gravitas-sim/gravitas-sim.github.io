// =============================================================================
// Why Venus Is Hot (survey)
// -----------------------------------------------------------------------------
// On the atmosphere instruments (js/atmosphereWidgets.js). The lesson lives in
// its own file, so that the shared atmosphere-sequence.js, which also holds the
// Sun and day-side lessons, stays at its line ceiling; that file imports it.
//
// Content only, no imports: every number a step states is recomputed in
// tests/atmosphereLessons.test.js from the kernel in js/kernels/atmospheres/ and
// its pack. These are teaching models (no convection, no clouds, no internal
// heat); each step says so where it matters. Every step carries a `sid`, an
// opaque stable id that student progress is keyed by: reword a step, move it,
// translate it, never change its sid.
//
// The canvas is quiet: the instrument is the subject, and a shelf of model
// stars that the tool does not drive would only look like part of it. The two
// searches (a ceiling, a depth) open the instrument at a neutral setting, and
// the rows that print the answer to a search (`need`) are withheld there.
// =============================================================================

const near = (x, target, tolerance) =>
  Number.isFinite(x) && Math.abs(x - target) <= tolerance;

// The balance and greenhouse instruments print the emissivity and the depth that
// match the measured temperature (the `need` rows): withheld wherever a step
// asks the student to find them.
const BAL = (values = {}) => ({
  id: 'atmosphere-balance',
  values,
  withhold: ['need'],
});
const GRN = (values = {}, more = {}) => ({
  id: 'atmosphere-greenhouse',
  values,
  ...more,
});
/** The step this lesson replaced, with its successor and what it asked, in both languages. */
const WAS = (to, en, es) => ({ to, release: '3.1', was: { en, es } });

const WHY_VENUS_IS_HOT = {
  id: 'why-venus-is-hot',
  thumbnail: 'images/investigations/why-venus-is-hot.webp',
  title: 'Why Venus Is Hot',
  subtitle:
    'What sunlight alone gives a planet, the gap it leaves, and what closes it',
  duration: '15-25 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 10, section: '10.3' },
  courseLevel: 'survey',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'algebra',
  prerequisites: [],
  tags: ['habitability', 'solar-system'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'one-layer-for-venus': WAS(
      'the-one-layer-ceiling',
      'Set the planet to Venus and the emissivity to 1, the most the layer can do, and read the highest ground temperature the one-layer model gives.',
      'Poner el planeta en Venus y la emisividad en 1, lo máximo que puede hacer la capa, y leer la temperatura del suelo más alta que da el modelo de una capa.'
    ),
    'gray-depth-for-venus': WAS(
      'find-the-depth-for-venus',
      'With the planet set to Venus, read the optical depth that gives the measured surface temperature.',
      'Con el planeta en Venus, leer la profundidad óptica que da la temperatura superficial medida.'
    ),
    'how-thick-is-venus': WAS(
      'what-the-depth-depends-on',
      'Read the scale height of Venus at its surface temperature, and of Earth.',
      'Leer la altura de escala de Venus a su temperatura superficial, y la de la Tierra.'
    ),
  },
  objectives: [
    'Say what the equilibrium temperature of a planet is, and what it is not',
    'Find the gap between a planet’s equilibrium temperature and the temperature measured at its surface, and read it as a greenhouse effect only where it is one',
    'See that Venus, with the cooler equilibrium temperature, has the hotter surface',
    'Find, by moving the instrument’s sliders, the most one layer can warm Venus and the one number a gray atmosphere needs to give Venus its surface temperature',
  ],
  steps: [
    {
      sid: 'two-temperatures',
      canvas: 'quiet',
      type: 'read',
      title: 'Two temperatures for one planet',
      body: `The surface of Venus is at 737 K, about 464 &deg;C, hotter than the surface of
             Mercury, which is much nearer the Sun. This investigation asks what sunlight
             alone would give each planet, and what is left over.
             \n\nThe <strong>equilibrium temperature</strong> is the temperature of a black
             body that radiates exactly the sunlight the planet absorbs. It depends on the
             distance from the Sun and on the <strong>Bond albedo</strong>, the fraction of
             the sunlight a planet reflects. It is not the temperature of the ground: it
             is what the planet would radiate to space if sunlight were all there was.
             Use the instrument to set it beside the temperature measured at the surface.
             The models here leave out convection, clouds and any heat inside the planet,
             and the instrument says so.`,
      tool: BAL({ body: 1 }),
    },
    {
      sid: 'earth-sunlight-alone',
      type: 'measure',
      title: 'Earth: sunlight alone',
      body: `Start at home. With the planet set to <strong>Earth</strong> and its own albedo,
             read Earth&rsquo;s <strong>equilibrium temperature</strong> and the
             <strong>measured minus equilibrium</strong> difference.`,
      fields: [
        {
          id: 'teq',
          label: 'Earth’s equilibrium temperature',
          unit: 'K',
          want: '254',
        },
        {
          id: 'gap',
          label: 'Measured surface temperature minus equilibrium',
          unit: 'K',
          want: '34',
        },
      ],
      validate: v => {
        if (![v.teq, v.gap].every(Number.isFinite)) return null;
        if (near(v.teq, 254.0, 0.6) && near(v.gap, 34.0, 1)) {
          return {
            level: 'ok',
            message:
              'Sunlight alone gives Earth 254 K, about −19 °C. The surface is 288 K: 34 K warmer. That 34 K is the greenhouse warming this simple model leaves for the atmosphere to explain.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose Earth, leave the albedo as the planet’s own and the night-side heat at 1, then read “Equilibrium temperature” and “Measured minus equilibrium”.',
        };
      },
      tool: BAL({ body: 1 }),
    },
    {
      sid: 'venus-predict',
      type: 'predict',
      reveal: 'venus-prediction-compared',
      title: 'Venus: closer, so hotter?',
      body: `Venus is nearer the Sun than Earth, so more sunlight reaches the top of its
             atmosphere. Its clouds are bright, and reflect much of that sunlight back to
             space.`,
      prompt:
        'Venus’s equilibrium temperature, from sunlight alone, would be&hellip;',
      options: [
        'higher than Earth’s, because Venus is closer to the Sun',
        'about the same as Earth’s',
        'lower than Earth’s, because its clouds reflect so much sunlight',
        'as hot as the surface of Venus',
      ],
      answer: 2,
      hints: [
        'What sets the temperature is the sunlight a planet absorbs, not the sunlight that reaches it. Which planet keeps the larger share?',
      ],
      because:
        'Venus absorbs only about a quarter of the sunlight that reaches it, and that sets its equilibrium temperature below Earth’s, though it is nearer the Sun. The next two steps read it from the instrument and set it beside your choice.',
      tool: BAL({ body: 0 }),
    },
    {
      sid: 'venus-sunlight-alone',
      type: 'measure',
      title: 'Venus: sunlight alone',
      body: `Set the planet to <strong>Venus</strong> and read its equilibrium temperature,
             and the difference between the measured surface temperature and it.`,
      fields: [
        {
          id: 'teq',
          label: 'Venus’s equilibrium temperature',
          unit: 'K',
          want: '229',
        },
        {
          id: 'gap',
          label: 'Measured surface temperature minus equilibrium',
          unit: 'K',
          want: '508',
        },
      ],
      validate: v => {
        if (![v.teq, v.gap].every(Number.isFinite)) return null;
        if (near(v.teq, 229.0, 0.7) && near(v.gap, 508, 2)) {
          return {
            level: 'ok',
            message:
              'Venus’s equilibrium temperature is 229 K, cooler than Earth’s, and its surface is 737 K: 508 K above what sunlight alone gives. The planet that absorbs less sunlight is by far the hotter at the surface.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose Venus with its own albedo, then read “Equilibrium temperature” and “Measured minus equilibrium”.',
        };
      },
      tool: BAL({ body: 0 }),
    },
    {
      sid: 'venus-prediction-compared',
      type: 'read',
      title: 'Your choice and the number you read',
      body: `Your choice, and the equilibrium temperature you read for Venus, are below.`,
      evidence: [{ step: 'venus-sunlight-alone', field: 'teq' }],
      compare:
        'Set your choice beside the temperature you read, and beside Earth’s from two steps back: sunlight alone gives Venus less than it gives Earth.',
      tool: BAL({ body: 0 }),
    },
    {
      sid: 'what-the-gap-says',
      type: 'question',
      kind: 'choice',
      title: 'What does the gap say?',
      body: `Venus’s surface is 508 K hotter than sunlight alone can make it.`,
      prompt: 'What is the most reasonable reading of that gap?',
      options: [
        'The atmosphere traps heat: the surface is warmer than the temperature the planet radiates to space',
        'Venus has an internal heat source far larger than the sunlight it absorbs',
        'The albedo of Venus must be wrong, since a hotter planet would reflect less',
        'Sunlight at Venus is much stronger than the model uses',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'internal',
          option: 1,
          say: 'Venus has no internal heat source of that size. Heat from a planet’s interior is a small fraction of the sunlight it absorbs, except for the giant planets.',
        },
        {
          id: 'albedo',
          option: 2,
          say: 'Even with Earth’s albedo, Venus’s equilibrium temperature would be about 299 K, nowhere near 737 K. The gap is far too large to be an albedo error.',
        },
      ],
      hints: [
        'Compare the temperature the planet radiates to space with the temperature of its ground.',
      ],
      because:
        'The planet as a whole radiates what it absorbs, at 229 K, from high in the atmosphere. The ground is much hotter because a thick atmosphere that absorbs infrared radiation lets less of what the ground radiates escape to space, so the ground must be hotter for the planet to shed what it absorbs: a greenhouse effect.',
      tool: BAL({ body: 0 }),
    },
    {
      sid: 'six-bodies',
      type: 'measure',
      title: 'Is the gap always a greenhouse?',
      body: `Go through the other bodies. Read the difference for <strong>Mars</strong> (a thin
             carbon dioxide atmosphere) and for <strong>Jupiter</strong>. Jupiter has no
             surface: its row compares the model with the temperature at the 1 bar level,
             and Jupiter also gives off heat of its own.`,
      fields: [
        {
          id: 'mars',
          label: 'Mars: measured minus equilibrium',
          unit: 'K',
          want: '0.2',
        },
        {
          id: 'jupiter',
          label: 'Jupiter: measured (1 bar) minus equilibrium',
          unit: 'K',
          want: '55',
        },
      ],
      validate: v => {
        if (![v.mars, v.jupiter].every(Number.isFinite)) return null;
        if (near(v.mars, 0.2, 0.5) && near(v.jupiter, 55.2, 2)) {
          return {
            level: 'ok',
            message:
              'Mars is within a fraction of a kelvin of its equilibrium temperature, as a very thin atmosphere would allow. Jupiter’s 1 bar level is 55 K above its equilibrium temperature, but Jupiter has no surface and radiates internal heat the model leaves out, so that gap is not a greenhouse measurement.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose Mars (2) and then Jupiter (3), each with its own albedo, and read “Measured minus equilibrium”.',
        };
      },
      tool: BAL({ body: 2 }),
    },
    {
      sid: 'the-one-layer-ceiling',
      type: 'measure',
      title: 'The most one layer can do for Venus',
      body: `The simplest greenhouse is <strong>one layer</strong> that lets sunlight through
             and absorbs a fraction of the infrared, the <em>emissivity</em>. With the
             planet set to <strong>Venus</strong>, raise the emissivity and watch the ground
             temperature the one-layer model gives. Then read the <strong>highest ground
             temperature one layer can give Venus</strong>, and set it beside the 737 K
             measured at the surface.`,
      fields: [
        {
          id: 'ground',
          label: 'Highest ground temperature one layer can give Venus',
          unit: 'K',
          want: '272',
          source: { tool: 'layer' },
        },
      ],
      validate: v => {
        if (!Number.isFinite(v.ground)) return null;
        if (near(v.ground, 272.4, 1.5)) {
          return {
            level: 'ok',
            message:
              'At most 272 K, about 2^(1/4) × 229 K. Venus’s surface is 737 K, so no one-layer atmosphere reaches it, whatever its emissivity: the model has no solution there, and the instrument says so. That refusal is the result.',
          };
        }
        if (v.ground > 229.5 && v.ground < 271) {
          return {
            level: 'warn',
            message:
              'That is not the most one layer can give: the emissivity can still go up, and the ground temperature with it. Raise it as far as it goes and read the ground temperature again.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose Venus (0), raise the emissivity of the layer as far as it goes, then read “Ground temperature, one layer”.',
        };
      },
      tool: GRN(
        { body: 0, emissivity: 1, tau: 1 },
        { start: { body: 0, emissivity: 0.5, tau: 1 }, withhold: ['need'] }
      ),
    },
    {
      sid: 'would-more-layers-help',
      type: 'question',
      kind: 'choice',
      title: 'Would more layers help?',
      body: `One layer cannot take the ground of Venus anywhere near its measured
             temperature. Suppose Venus had a second layer of the same kind above the
             first, and a third above that.`,
      prompt:
        'Would a stack of layers of the same kind warm the ground further?',
      options: [
        'Yes: each added layer sends more infrared back down, so the ground keeps warming as layers are added',
        'No: the ceiling you found is the most that any atmosphere can do for Venus',
        'No: the upper layers are colder, so they cannot warm what is below them',
        'It depends on the planet: a stack would help Earth but never Venus',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'ceiling',
          option: 1,
          say: 'The ceiling belongs to one layer, not to atmospheres. A second layer absorbs what the first lets through and sends part of it back down, so the layers below it are warmed too.',
        },
        {
          id: 'colder',
          option: 2,
          say: 'A colder layer still radiates, and it radiates downward as well as upward. What a layer sends back down warms what is below it, whatever its own temperature.',
        },
      ],
      hints: [
        'What happens to the infrared that gets through the first layer? Where does the second layer send what it absorbs?',
      ],
      because:
        'Yes. The ceiling is a property of one layer: a single sheet cannot warm the ground beyond 2^(1/4) times the equilibrium temperature. Each added layer returns more infrared to what is below it, so the ground keeps warming. A gray atmosphere is the limit of many thin layers, and the next step finds how thick one has to be for Venus.',
      tool: GRN(
        { body: 0, emissivity: 1, tau: 1 },
        { start: { body: 0, emissivity: 0.5, tau: 1 }, withhold: ['need'] }
      ),
    },
    {
      sid: 'find-the-depth-for-venus',
      type: 'measure',
      title: 'Find the optical depth for Venus',
      body: `A <strong>gray atmosphere</strong> is a different model: the opacity is the same at
             every wavelength and the atmosphere has an <strong>optical depth</strong>, a
             measure of how opaque the whole column is. A thick enough column can warm the
             ground without limit. With the planet set to <strong>Venus</strong>, move the
             optical depth until the ground temperature of the gray model matches the
             temperature measured at the surface, 737 K. Watch how steeply the ground
             temperature rises as you go. When it matches, take the ground temperature and
             enter the optical depth you stopped at.`,
      fields: [
        {
          id: 'tau',
          label: 'The optical depth I stopped at',
          want: '141.6',
        },
        {
          id: 'ground',
          label: 'Ground temperature, gray model, at that depth',
          unit: 'K',
          want: '737',
          source: { tool: 'gray' },
        },
      ],
      validate: (v, _ctx, got = {}) => {
        if (![v.tau, v.ground].every(Number.isFinite)) return null;
        const at = got.ground?.s?.tau;
        if (Number.isFinite(at) && Math.abs(at - v.tau) > 0.1) {
          return {
            level: 'warn',
            message:
              'The depth you entered is not the one the slider was at when you took the ground temperature. Enter the optical depth you read the temperature at.',
          };
        }
        if (near(v.ground, 737, 5)) {
          return {
            level: 'ok',
            message:
              'The gray model matches Venus’s 737 K at an optical depth near 140, and any depth inside a few kelvin of it does too. The atmosphere is about 140 optical depths thick, opaque to infrared at almost every level, and the ground temperature climbs more and more slowly with depth. It is one number fitted to one measurement, and it says nothing about what the atmosphere is made of.',
          };
        }
        if (near(v.ground, 400, 50)) {
          return {
            level: 'warn',
            message:
              'A ground temperature near 400 K is still far short of 737 K. The climb slows as the depth grows, which can look like a plateau, but the ground keeps warming: go further along the slider.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose Venus (0) and move “Optical depth (gray model)” until “Ground temperature, gray model” reads the measured 737 K, then take that reading.',
        };
      },
      tool: GRN(
        { body: 0, tau: 141.6, emissivity: 1 },
        { start: { body: 0, tau: 1, emissivity: 0.5 }, withhold: ['need'] }
      ),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `Sunlight alone gives Earth 254 K and Venus 229 K, and the surfaces are at 288 K
             and 737 K: gaps of 34 K and 508 K. Venus reflects most of its sunlight, so it
             has the cooler equilibrium temperature and the hotter surface. Mars&rsquo;s gap
             is a fraction of a kelvin, and Jupiter&rsquo;s is not a greenhouse gap at all.
             A single absorbing layer cannot give Venus more than 272 K; a gray atmosphere
             with an optical depth of about 142 can. These are teaching models: they leave
             out convection, clouds and the wavelength dependence of real opacity, and
             the one number fitted for Venus is not a measurement of its atmosphere. The
             instrument now shows, in two rows, the emissivity and the optical depth that
             give the measured temperature, so you can set them beside the ones you found.`,
      tool: GRN({ body: 0, tau: 141.6, emissivity: 1 }),
    },
  ],
};

export default WHY_VENUS_IS_HOT;
