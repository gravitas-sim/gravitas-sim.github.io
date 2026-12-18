// =============================================================================
// Leavitt's Law
// -----------------------------------------------------------------------------
// Content only, no imports: every step that needs a live number is handed a
// `ctx` by the engine. The card paragraph is written once in summaries.js (and
// summaries.es.js). Every step carries a `sid`, an opaque stable id that student
// progress is keyed by (js/investigations/progressSchema.js): reword a step,
// move it, translate it, never change its sid.
//
// The instrument is the variable-star family's "leavitt-law" tool
// (js/variableWidgets.js over js/kernels/variables/ladder.js): 339 Cepheids
// of the Large Magellanic Cloud from the Hubble Space Telescope table of Riess
// et al. 2022 (CC BY 4.0), as Wesenheit magnitudes, fitted by least squares
// with one pass of sigma clipping. The numbers a student reads are checked
// against that fit by tests/variableInvestigations.test.js. Not corrected:
// metallicity and crowding.
// =============================================================================

// The canvas is quiet for the whole lesson: the instrument is the subject, and
// two model stars it does not drive would only look like part of it.
const LEAVITT = (values = {}) => ({ id: 'leavitt-law', values });
const LMC = { host: 0 };

const LEAVITTS_LAW = {
  id: 'leavitts-law',
  thumbnail: 'images/investigations/leavitts-law.webp',
  title: 'Leavitt’s Law',
  subtitle:
    'Fitting the period-luminosity relation of Cepheids in the Large Magellanic Cloud',
  duration: '8-15 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 19, section: null },
  courseLevel: 'majors',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'logarithms',
  prerequisites: ['the-beat-of-a-star'],
  tags: ['observing', 'stars', 'galaxies'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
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
  objectives: [
    'Say why Cepheids in one galaxy can be used to calibrate brightness against period',
    'Fit the period-luminosity relation to 339 Cepheids and read its slope, its zero point and its scatter',
    'Say why a Wesenheit magnitude is used and how much dust it still leaves',
    'Turn the slope into a brightness ratio between a long-period and a short-period Cepheid',
  ],
  steps: [
    {
      sid: 'brighter-and-slower',
      canvas: 'quiet',
      type: 'read',
      title: 'Period and brightness',
      body: `In 1912 Henrietta Leavitt, sorting photographic plates of the Small
             Magellanic Cloud, set the periods of its Cepheid variables beside
             how bright they looked, and looked for a pattern. A Cepheid is a
             star that swells and shrinks on a schedule of days to months; its
             period is the time it takes.
             \n\nThe next steps use a modern version of her question, with
             Hubble Space Telescope measurements of 339 Cepheids in the Large
             Magellanic Cloud, a neighbor of the Small one. These are
             <strong>authentic</strong> measurements.`,
    },
    {
      sid: 'predict-the-trend',
      type: 'predict',
      reveal: 'the-calibration',
      title: 'Which way does it slope',
      body: `The next plot will have period along the bottom, on a logarithmic
             scale, and magnitude up the side, with brighter stars higher. Each
             dot is one Cepheid of the Large Magellanic Cloud, all at nearly
             the same distance from us. Say what you expect before it
             appears.`,
      prompt:
        'Compared with a short-period Cepheid, a long-period one will appear&hellip;',
      options: [
        'higher on the plot, brighter, so the line rises to the right',
        'lower on the plot, fainter, so the line falls to the right',
        'at the same height: period tells you nothing about brightness',
        'higher, but only for periods over thirty days',
      ],
      answer: 0,
      hints: [
        'Magnitudes run backward: a brighter star has a smaller magnitude, and on this plot it sits higher.',
        'A Cepheid swells and shrinks on a schedule. Would a bigger star take longer or less time to do it, and would it give out more light or less?',
      ],
      because:
        'Higher, brighter: the line rises to the right on this plot. Magnitudes run backward, so a brighter star has a smaller magnitude, and the fitted slope is negative. The next step reads it.',
    },
    {
      sid: 'the-calibration',
      type: 'measure',
      prepared: true,
      title: 'The calibration',
      body: `The instrument draws each Cepheid as a dot of Wesenheit magnitude
             (brightness with the effect of dust nearly removed) against
             period; brighter is up. The line is a least-squares fit, and the
             table’s source is in the instrument’s first row. Read the
             <strong>slope</strong> of the fit in magnitudes per dex (a dex is
             a factor of ten in period) and the <strong>magnitude it gives at
             a period of 10 days</strong>, the relation’s zero point.`,
      fields: [
        {
          id: 'slope',
          label: 'Slope, magnitudes per dex',
          unit: '',
          want: '-3.29',
          source: { tool: 'slope' },
        },
        {
          id: 'zero',
          label: 'Magnitude at 10 days',
          unit: 'mag',
          want: '12.60',
          source: { tool: 'zero' },
        },
      ],
      validate: v => {
        if (![v.slope, v.zero].every(Number.isFinite)) return null;
        if (v.slope > 0 && Math.abs(v.slope) < 4.5) {
          return {
            level: 'error',
            message:
              'The slope is negative: a longer period means a smaller magnitude, which is a brighter star. Enter it with its minus sign.',
          };
        }
        if (
          Math.abs(v.slope + 3.29) <= 0.03 &&
          Math.abs(v.zero - 12.6) <= 0.03
        ) {
          return {
            level: 'ok',
            message:
              'A slope of −3.29 ± 0.02 magnitudes per factor of ten in period, and 12.60 at 10 days. Each tenfold step in period is 3.3 magnitudes. The slope comes from 339 stars and is known to better than one percent.',
          };
        }
        return {
          level: 'error',
          message:
            'Pick “The Large Magellanic Cloud (the calibration)” and read “Slope” and “Magnitude at a period of 10 days”.',
        };
      },
      tool: LEAVITT(LMC),
    },
    {
      sid: 'how-tight',
      type: 'measure',
      prepared: true,
      title: 'How tight the relation is',
      body: `Read the <strong>scatter about the relation</strong>, the spread of
             the stars above and below the line, and the <strong>dust left in
             a Wesenheit magnitude</strong> for each magnitude of visual dust
             dimming (A<sub>V</sub>).`,
      fields: [
        {
          id: 'scatter',
          label: 'Scatter about the relation',
          unit: 'mag',
          want: '0.089',
          source: { tool: 'scatter' },
        },
        {
          id: 'dust',
          label: 'Dust left per magnitude of A_V',
          unit: '',
          want: '0.040',
          source: { tool: 'dust' },
        },
      ],
      validate: v => {
        if (![v.scatter, v.dust].every(Number.isFinite)) return null;
        if (
          Math.abs(v.scatter - 0.089) <= 0.005 &&
          Math.abs(v.dust - 0.04) <= 0.004
        ) {
          return {
            level: 'ok',
            message:
              'Stars sit within 0.09 magnitudes, about 9 percent in brightness, of the line. The dust figure is the fraction of a magnitude of dimming a Wesenheit magnitude still feels for each magnitude of V dimming: 0.04. The infrared band alone would feel 0.21, about five times as much.',
          };
        }
        return {
          level: 'error',
          message:
            'Read “Scatter about the relation” and “Dust left in a Wesenheit magnitude, per magnitude of A_V” with the calibration selected.',
        };
      },
      tool: LEAVITT(LMC),
    },
    {
      sid: 'a-period-of-your-own',
      type: 'measure',
      title: 'A period of your own',
      body: `The line is <em>m</em> = <em>a</em> + <em>b</em> (log₁₀ <em>P</em> −
             1), with <em>a</em> the magnitude at 10 days, <em>b</em> the slope
             and <em>P</em> the period in days. Choose a period between 3 and
             150 days and work out the magnitude the line gives it. Then look at
             the plotted Cepheids near that period and say how far above or
             below your value they lie, by eye, in magnitudes.`,
      fields: [
        { id: 'p', label: 'The period you chose', unit: 'd' },
        { id: 'line', label: 'The line’s magnitude at that period', unit: '' },
        {
          id: 'miss',
          label: 'How far the plotted Cepheids near it lie from your value',
          unit: '',
        },
      ],
      validate: v => {
        if (![v.p, v.line, v.miss].every(Number.isFinite)) return null;
        if (v.p < 3 || v.p > 150) {
          return {
            level: 'error',
            message:
              'The plotted Cepheids run from about 3 days to about 150 days. Choose a period inside that range, so there are stars near it to compare with.',
          };
        }
        // The fitted line at the period the student chose: 12.60 at 10 days
        // and a slope of -3.29 per dex, the instrument’s rounded rows.
        const want = 12.6 - 3.29 * (Math.log10(v.p) - 1);
        if (Math.abs(v.line - want) > 0.05) {
          return {
            level: 'error',
            message:
              'The line’s magnitude is the zero point plus the slope times (log₁₀ of your period minus 1): the slope is negative, so a period longer than 10 days gives a magnitude smaller than the zero point.',
          };
        }
        if (Math.abs(v.miss) < 0.03 || Math.abs(v.miss) > 0.25) {
          return {
            level: 'warn',
            message:
              'Look again at the dots nearest your period on the plot: they scatter above and below the line by a few hundredths to a few tenths of a magnitude. Give about how far a typical one lies from your value.',
          };
        }
        return {
          level: 'ok',
          message:
            'Your line value is the magnitude a Cepheid of that period is expected to have, and the stars near it miss it by about the scatter you read in the previous step, on either side. That miss is the best one Cepheid’s period can do: it is what the relation cannot tell you about a single star.',
        };
      },
      tool: LEAVITT(LMC),
    },
    {
      sid: 'why-wesenheit',
      type: 'question',
      kind: 'choice',
      title: 'Why a Wesenheit magnitude',
      body: `A Cepheid’s measured brightness is dimmed by dust between it and
             us, by an amount that differs from star to star. The Wesenheit
             magnitude combines the infrared brightness with the difference of
             two visible colors, in the proportion that dust dims them.`,
      prompt: 'What does the combination do?',
      options: [
        'It makes the stars brighter so the relation is easier to see',
        'It cancels most of the dimming by dust, because dust changes the colors and the brightness together in a known proportion',
        'It removes the effect of the star’s own pulsation',
        'It corrects for the star’s distance',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'brighter',
          option: 0,
          say: 'Nothing is made brighter: the combination is built so that dust, which dims and reddens, leaves it almost unchanged.',
        },
        {
          id: 'distance',
          option: 3,
          say: 'Distance is not corrected: the stars here are all at nearly one distance, which is why the relation can be fitted at all.',
        },
      ],
      hints: [
        'Dust dims blue light more than red; what you measure in two colors tells you how much dimming the star has had.',
      ],
      because:
        'Dust dims the colors in a known ratio, so a particular mix of the magnitudes (the Wesenheit one) is blind to it: what is left is 0.04 magnitudes per magnitude of V dimming, with the Cardelli, Clayton and Mathis (1989) extinction law and a standard R_V of 3.3. A different dust law or R_V would change that figure, which is the stated assumption.',
      tool: LEAVITT(LMC),
    },
    {
      sid: 'the-tenfold-step',
      type: 'question',
      kind: 'choice',
      title: 'A tenfold step in period',
      body: `The fitted slope is −3.29 magnitudes per dex. Two Cepheids have
             periods of 10 and 100 days.`,
      prompt: 'How much brighter, in magnitudes, is the 100-day Cepheid?',
      options: [
        '0.33 magnitudes',
        '3.3 magnitudes',
        '33 magnitudes',
        'The same: they are the same kind of star',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'tenth',
          option: 0,
          say: 'A factor of ten in period is one dex, and the slope is 3.29 magnitudes for each dex, not for each tenth of a dex.',
        },
      ],
      hints: ['The step from 10 to 100 days is exactly one dex.'],
      because:
        'One dex is 3.29 magnitudes, and five magnitudes is a factor of 100 in brightness, so 3.29 magnitudes is a factor of 10^(0.4 × 3.29) = 21. A Cepheid ten times slower is twenty-one times as luminous.',
      tool: LEAVITT(LMC),
    },
    {
      sid: 'why-one-galaxy',
      type: 'question',
      kind: 'choice',
      title: 'Why fit in one galaxy',
      body: `The relation is fitted on stars of the Large Magellanic Cloud, not
             on a mixture of galaxies.`,
      prompt: 'Why?',
      options: [
        'Cepheids elsewhere are a different kind of star and obey no relation',
        'All its stars are at nearly the same distance, so differences in brightness are differences in luminosity',
        'It is the nearest galaxy, and nearer stars are less affected by dust',
        'The Hubble telescope could observe no other galaxy',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'different-kind',
          option: 0,
          say: 'The same relation is used in other galaxies in the next investigation. The point of one galaxy is that distance is a constant there.',
        },
      ],
      hints: [
        'If stars were at different distances, a faint one could be a luminous Cepheid far away.',
      ],
      because:
        'In one galaxy the distance is a single number, so the stars’ magnitudes differ only by luminosity, and the fit reads luminosity off period. To turn that into an absolute scale the cloud’s distance has to be known on its own, which comes from eclipsing binaries and enters the next investigation as a stated number.',
      tool: LEAVITT(LMC),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `Cepheids of the Large Magellanic Cloud lie on a line: Wesenheit
             magnitude falls by 3.29 magnitudes for every factor of ten in
             period, with a zero point of 12.60 at 10 days and a scatter of
             0.09 magnitudes, so a Cepheid ten times slower is twenty-one times
             as luminous. A Wesenheit magnitude cancels almost all the dimming by
             dust. Fitting in one galaxy works because all its stars are at
             one distance.
             \n\nThe line is a ruler with its length known only up to
             the cloud’s distance. The next investigation puts it against
             Cepheids in two other galaxies, and measures how far away they
             are, with a budget of every error. Not corrected here:
             metallicity, which changes the relation a little, and crowding in
             the host galaxies’ images.`,
      tool: LEAVITT(LMC),
    },
  ],
};

export default LEAVITTS_LAW;
