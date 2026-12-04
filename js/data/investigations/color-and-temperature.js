// =============================================================================
// Color and Temperature
// -----------------------------------------------------------------------------
// Content only, no imports: every step that needs a live number is handed a
// `ctx` by the engine, so a lesson stays a description of what is being taught
// rather than a piece of the simulation. The card paragraph is not here; it is
// written once in summaries.js (and summaries.es.js).
//
// Every step carries a `sid`: an opaque, stable id that student progress is
// keyed by. Reword a step, move it, translate it - but never change its sid, or
// every answer already saved against it is orphaned. See
// js/investigations/progressSchema.js.
//
// Every expected value is computed from the radiation kernel (RADIATION.md) and
// held to it by tests/lightInvestigations.test.js, which also grades each step
// headlessly with the lesson's own checker.
// =============================================================================

/**
 * Three hypothetical stars drawn in their colors, a portrait from `three-colors`
 * on and nothing before it (a colored, labeled star ahead of the student's own
 * measurements would state the direction). Neutral names: no label and no
 * description carries a temperature.
 */
const STARS = {
  spacing: 95,
  fit: true,
  stars: [
    { role: 'first', name: 'Star A', teffK: 3000, lumSun: 0.073 },
    { role: 'second', name: 'Star B', teffK: 5772, lumSun: 1 },
    { role: 'third', name: 'Star C', teffK: 10000, lumSun: 9 },
  ],
};
const BB = (extra = {}) => ({ id: 'blackbody', ...extra });

const COLOR_AND_TEMPERATURE = {
  id: 'color-and-temperature',
  thumbnail: 'images/investigations/color-and-temperature.webp',
  title: 'Color and Temperature',
  subtitle: 'Predict, then measure, what a hot glowing thing looks like',
  duration: '15-25 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 5, section: '5.2' },
  courseLevel: 'survey',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'algebra',
  prerequisites: [],
  tags: ['stars', 'observing'],
  lock: { placement: true, inspector: true },
  // The instrument is the subject: nothing is staged until the colors are
  // measured, then the three stars are held as a picture.
  canvas: 'quiet',
  retired: {
    'three-peaks': {
      to: 'choose-three-peaks',
      release: '3.1',
      was: {
        en: 'Set the temperature to 3,000 K, 6,000 K and 12,000 K, read the peak wavelength at each and compute the peak times the temperature at 6,000 K.',
        es: 'Poner la temperatura en 3.000 K, 6.000 K y 12.000 K, leer la longitud de onda del máximo en cada una y calcular el máximo por la temperatura a 6.000 K.',
      },
    },
  },
  objectives: [
    'Predict, then measure, how a glowing object’s peak wavelength changes with temperature',
    'Use Wien’s law to find a temperature from a peak wavelength',
    'Explain why the peak wavelength is not the color we see',
    'Recover a temperature from a color index',
    'Say where a star departs from a blackbody and which temperature reading to trust',
  ],
  steps: [
    {
      sid: 'everything-glows',
      type: 'read',
      title: 'Everything glows',
      body: `A hot stove ring goes dull red, then orange, then yellow-white. The
             light it gives off depends on its temperature and on almost
             nothing else. An object that absorbs everything and gives off
             light by temperature alone is a <strong>blackbody</strong>, and a
             star is close enough to one to be worth studying as one.
             \n\nThe instrument draws a blackbody's light against wavelength.
             It is a computed curve (Planck's law), not a measurement of a
             star.`,
      tool: BB({ values: { T: 8000 } }),
    },
    {
      sid: 'predict-the-peak',
      type: 'predict',
      reveal: 'choose-three-peaks',
      title: 'Predict the peak',
      body: `Every blackbody curve has a peak: the wavelength at which it gives
             off the most light per unit of wavelength. Do not move the slider
             yet.`,
      prompt:
        'If a blackbody is heated from 3,000 K to 6,000 K, its peak wavelength&hellip;',
      options: [
        'doubles',
        'is cut in half',
        'stays where it is, and only the curve grows',
        'drops to about 70 percent of what it was',
      ],
      answer: 1,
      hints: [
        'Hotter things give off light of shorter wavelength: think of a metal going from red to white.',
      ],
      because:
        'Cut in half. The peak wavelength is inversely proportional to temperature (Wien’s law): twice as hot, half the wavelength. The next step measures it.',
      tool: BB({ values: { T: 3000 } }),
    },
    {
      sid: 'choose-three-peaks',
      type: 'measure',
      title: 'Choose three temperatures and read their peaks',
      body: `Choose three temperatures that together cover as much of the range
             as you can, set each on the temperature control, and take the
             peak wavelength from the list under the plot. Enter the
             temperature you set beside each peak.`,
      fields: [
        { id: 't1', label: 'First temperature you set', unit: 'K' },
        {
          id: 'p1',
          label: 'Peak wavelength at that temperature',
          unit: 'nm',
          source: { tool: 'peak' },
        },
        { id: 't2', label: 'Second temperature you set', unit: 'K' },
        {
          id: 'p2',
          label: 'Peak wavelength at that temperature',
          unit: 'nm',
          source: { tool: 'peak' },
        },
        { id: 't3', label: 'Third temperature you set', unit: 'K' },
        {
          id: 'p3',
          label: 'Peak wavelength at that temperature',
          unit: 'nm',
          source: { tool: 'peak' },
        },
        {
          id: 'prod',
          label: 'Peak × temperature, the mean of your three (nm·K)',
          unit: '',
          decimals: 0,
          compute: v =>
            [1, 2, 3].every(i => Number.isFinite(v[`t${i}`] * v[`p${i}`]))
              ? [1, 2, 3].reduce((n, i) => n + v[`t${i}`] * v[`p${i}`], 0) / 3
              : NaN,
        },
      ],
      validate: v => {
        const t = [v.t1, v.t2, v.t3];
        const p = [v.p1, v.p2, v.p3];
        if (![...t, ...p].every(Number.isFinite)) return null;
        // Wien's constant, nm·K: what every peak times its temperature gives.
        const wien = 2897772;
        if (p.some((x, i) => Math.abs(x * t[i] - wien) > 0.015 * wien)) {
          return {
            level: 'error',
            message:
              'A peak and its temperature do not go together. Set the temperature you enter, then take the “Peak wavelength” row at that setting, in nm. Doubling the temperature should halve it.',
          };
        }
        if (Math.max(...t) < 3 * Math.min(...t)) {
          return {
            level: 'warn',
            message:
              'Your readings agree, but your temperatures are close together, so they cannot show how the peak changes as the temperature changes. Choose three that are further apart, the hottest at least three times the coolest, and read them again.',
          };
        }
        return {
          level: 'ok',
          message:
            'Whatever three temperatures you chose, peak × temperature comes out the same: about 2.9 million nm·K. Twice the temperature gives half the wavelength. That constant is Wien’s law.',
        };
      },
      tool: BB({ values: { T: 8000 } }),
    },
    {
      sid: 'peak-of-4000',
      type: 'question',
      kind: 'numeric',
      title: 'Use the rule',
      body: `Peak × temperature is a constant, about 2.898 million nm·K. Use it
             before you check it with the instrument.`,
      prompt: 'Peak wavelength of a 4,000 K blackbody',
      unit: 'nm',
      answer: 724.4,
      tolerance: 15,
      hints: [
        'Divide the constant by the temperature.',
        'The units come out in nm because the constant is in nm·K.',
      ],
      worked: '2,897,772 nm·K ÷ 4,000 K = 724 nm.',
      feedback: {
        close:
          'Close. Divide the constant by the temperature, with no other factor.',
        'wrong-order-of-magnitude':
          'A power of ten out. The peak of a star-like blackbody is in or near the visible, hundreds of nanometers.',
        off: 'Wien’s law gives wavelength = constant ÷ temperature.',
      },
      tool: BB({ values: { T: 8000 } }),
    },
    {
      sid: 'temperature-from-peak',
      type: 'question',
      kind: 'numeric',
      title: 'Run it backwards',
      body: `A star’s spectrum peaks at 380&nbsp;nm, at the violet edge of the
             visible. Wien’s law works either way round.`,
      prompt: 'Temperature of a blackbody whose spectrum peaks at 380 nm',
      unit: 'K',
      answer: 7626,
      tolerance: 150,
      hints: [
        'Temperature = constant ÷ peak wavelength.',
        'Keep the wavelength in nm so the units match the constant.',
      ],
      worked: '2,897,772 nm·K ÷ 380 nm = 7,626 K.',
      feedback: {
        close:
          'Close. Divide the constant by the wavelength, not the other way round.',
        'wrong-order-of-magnitude':
          'A power of ten out. Star surfaces run from a few thousand to a few tens of thousands of kelvin.',
        off: 'Temperature = constant ÷ wavelength, with the wavelength in nm.',
      },
      tool: BB({ values: { T: 12000 } }),
    },
    {
      sid: 'why-not-green',
      type: 'question',
      kind: 'choice',
      title: 'The Sun’s peak and the Sun’s color',
      body: `The Sun’s surface temperature is 5,772&nbsp;K. Set the explorer to
             it (the Sun preset does) and read the peak wavelength from the
             list. Then look at where it falls against the shaded band, which is
             the visible range.`,
      prompt:
        'The peak you read is one wavelength, inside the visible band. Why does the Sun not look like that one color?',
      options: [
        'The peak is a single wavelength; the eye adds up all the visible light, and the curve is broad',
        'The Sun is not a blackbody, so Wien’s law does not apply',
        'Earth’s atmosphere turns the light white',
        'The peak is really in the infrared',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'peak-is-color',
          option: 3,
          say: 'The peak is in the visible; check the position of the dashed line against the shaded band.',
        },
      ],
      hints: ['Look at how wide the curve is next to the shaded visible band.'],
      because:
        'The curve is broad: the Sun gives off plenty of light across the whole visible range, and the eye mixes it into a near-white. The Sun’s peak, about 502 nm, is in the green, and the Sun does not look green. The peak wavelength says where the most light is, not what color a thing looks.',
      tool: BB({ values: { T: 8000 } }),
    },
    {
      sid: 'three-colors',
      stage: STARS,
      canvas: 'portrait',
      picture:
        'three stars of different colors: a red one, a yellow-white one and a blue-white one',
      type: 'measure',
      title: 'Measure a color index',
      body: `Astronomers measure color as a difference of magnitudes through two
             filters. With the bands set to <strong>B &minus; V</strong>, read
             the color index at each temperature. A larger number is redder.
             The swatch shows roughly how the blackbody looks.`,
      fields: [
        { id: 'c3', label: 'B − V at 3,000 K', unit: '', want: '1.69' },
        { id: 'c6', label: 'B − V at 6,000 K', unit: '', want: '0.6' },
        { id: 'c10', label: 'B − V at 10,000 K', unit: '', want: '0.15' },
      ],
      validate: v => {
        if (![v.c3, v.c6, v.c10].every(Number.isFinite)) return null;
        const ok = (x, want) => Math.abs(x - want) <= 0.05;
        if (ok(v.c3, 1.69) && ok(v.c6, 0.6) && ok(v.c10, 0.15)) {
          return {
            level: 'ok',
            message:
              'The cooler the blackbody, the larger the color index. A color is a thermometer, and unlike a peak wavelength it needs only two ordinary measurements of brightness.',
          };
        }
        return {
          level: 'error',
          message:
            'Set the bands to B − V and read the color index row. Cooler should be redder, which is larger.',
        };
      },
      tool: BB({ values: { T: 3000, pair: 0 } }),
    },
    {
      sid: 'temperature-from-color',
      stage: STARS,
      type: 'question',
      kind: 'numeric',
      title: 'Find the temperature from the color',
      body: `A star has B &minus; V = 0.82. Move the temperature until the
             explorer gives that color index.`,
      prompt: 'Temperature of the blackbody with B − V = 0.82',
      unit: 'K',
      answer: 5000,
      tolerance: 250,
      hints: [
        'The index falls as the temperature rises, so move the slider until the row reads 0.82.',
      ],
      worked:
        'At the temperature where the B − V row reads 0.82, the blackbody is a little cooler than the Sun.',
      feedback: {
        close: 'Close. Nudge the slider and watch the color index row.',
        'wrong-order-of-magnitude':
          'A power of ten out. Set the slider first, then read the temperature from its label.',
        off: 'Cooler is redder is larger. If your index is too large, raise the temperature.',
      },
      tool: BB({ values: { T: 6000, pair: 0 } }),
    },
    {
      sid: 'which-thermometer',
      stage: STARS,
      type: 'measure',
      title: 'Two thermometers, one star',
      body: `A <em>synthetic</em> star was computed for this investigation; it is not an
             observed one. Its light peaks at 414.0&nbsp;nm and its color index
             is B &minus; V = 0.676. Turn each into a temperature: use Wien’s
             law for the peak, and move the temperature control until the
             B &minus; V row reads that color index. Enter both.`,
      fields: [
        {
          id: 'tpeak',
          label: 'Temperature from the peak wavelength',
          unit: 'K',
        },
        { id: 'tcolor', label: 'Temperature from the color index', unit: 'K' },
      ],
      validate: v => {
        if (![v.tpeak, v.tcolor].every(Number.isFinite)) return null;
        const ok =
          Math.abs(v.tpeak - 7000) <= 150 && Math.abs(v.tcolor - 5600) <= 250;
        if (ok) {
          return {
            level: 'ok',
            message:
              'Both temperatures kept. A blackbody has one temperature: set yours beside each other before you answer the next step.',
          };
        }
        return {
          level: 'error',
          message:
            'Temperature = 2,897,772 nm·K ÷ the peak wavelength in nm, for the first. For the second, set the bands to B − V and move the temperature until that row reads 0.676.',
        };
      },
      tool: BB({ values: { T: 8000, pair: 0 } }),
    },
    {
      sid: 'which-to-trust',
      stage: STARS,
      type: 'question',
      kind: 'choice',
      title: 'Which reading to trust',
      body: `You have two temperatures for the same synthetic star, one from its
             peak and one from its color.`,
      prompt:
        'Does the star behave as a blackbody, and which reading would you use for a second, faint star of the same kind?',
      options: [
        'No: a blackbody has one temperature and these two differ. A faint star gives a color but not a spectrum across its peak, so use the color and call it a color temperature',
        'Yes: it is a blackbody, and averaging the two temperatures gives its real temperature',
        'No, and use the peak: the peak describes the whole curve, so it is always the better thermometer',
        'Yes: the two agree to within the error of reading the control, so either will do',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'they-agree',
          option: 3,
          say: 'Compare your two temperatures with each other. They differ by much more than your reading of the control could.',
        },
        {
          id: 'average-them',
          option: 1,
          say: 'An average of two numbers that disagree is not the temperature of anything. What does a blackbody have exactly one of?',
        },
      ],
      hints: [
        'Set the two temperatures you found beside each other.',
        'A short exposure of a faint star gives its brightness through two filters. Does it give a spectrum across the peak?',
      ],
      because:
        'The star is not a blackbody: its peak says about 7,000 K and its color says about 5,600 K, and a blackbody would give the same temperature both ways. A color needs only two brightness measurements, so a faint star can give one and not the other; quote it as a color temperature and expect it to differ from the peak’s by about as much as it does here. Neither number is the star’s surface temperature.',
      tool: BB({ values: { T: 8000, pair: 0 } }),
    },
    {
      sid: 'real-stars-differ',
      stage: STARS,
      type: 'question',
      kind: 'choice',
      title: 'Where the model stops',
      body: `A real star is not a perfect blackbody. Its atmosphere absorbs at
             many wavelengths (the lines of the next investigation) and its
             color is measured through real filters.`,
      prompt: 'A color temperature found this way is best described as&hellip;',
      options: [
        'the temperature of the blackbody that would have this color',
        'exactly the star’s surface temperature',
        'the temperature of the star’s core',
        'meaningless, because stars are not blackbodies',
      ],
      answer: 0,
      hints: ['It is the answer to “which blackbody matches?”'],
      because:
        'It is the blackbody temperature that matches the color. It is close to the surface (effective) temperature for many stars and differs from it by the effects of the lines and edges in the real spectrum.',
      tool: BB({ values: { T: 5000, pair: 0 } }),
    },
    {
      sid: 'one-sentence',
      stage: STARS,
      type: 'question',
      kind: 'short',
      rubric:
        'Full credit for naming a requirement of each method: a peak wavelength needs a measured spectrum across the peak, which a faint star cannot give in a short exposure; a color index needs only two brightness measurements through two filters, so it works on a faint star, but depends on the filters and the blackbody assumption. Credit an answer that picks either method and gives a reason tied to the data each needs. Do not credit an answer that only says one is better.',
      title: 'In your own words',
      body: `Two ways to take a temperature from light have appeared: a peak
             wavelength and a color index.`,
      prompt:
        'Which would you rather use on a faint star, and why? Say what each needs from the observation.',
      tool: BB({ values: { T: 5772 } }),
    },
    {
      sid: 'what-you-worked-out',
      stage: STARS,
      type: 'read',
      title: 'What you worked out',
      body: `A blackbody’s peak wavelength is the constant 2.898 million nm·K
             divided by its temperature. Its color index also falls steadily
             with temperature, and it is easier to measure on a faint star. When
             the two disagree for one star, it is not a blackbody and neither
             number is its surface temperature. Even a color is not the whole
             story: a real spectrum has lines in it, and the next
             investigation reads them.`,
    },
  ],
};

export default COLOR_AND_TEMPERATURE;
