// =============================================================================
// Phases and Eclipses
// -----------------------------------------------------------------------------
// Content only, no imports; every sid is permanent. Expected values are
// recomputed from the Sky Lab kernel by tools/authoring/skyModels.mjs. The
// Earth-Moon-Sun geometry is the kernel's positions (Meeus), with the model
// stated in the steps: the 3-D lab's system is not used.
// =============================================================================

const PH = (values = {}) => ({ id: 'sky-phases', values });
const EC = (values = {}) => ({ id: 'sky-eclipses', values });

const PHASES_AND_ECLIPSES = {
  id: 'phases-and-eclipses',
  thumbnail: 'images/investigations/phases-and-eclipses.webp',
  title: 'Phases and Eclipses',
  subtitle:
    'Measure how much of the Moon is lit, then find out why eclipses are rare',
  duration: '10-20 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 2, section: '2.3' },
  courseLevel: 'survey',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'algebra',
  prerequisites: ['the-sun-through-the-year'],
  tags: ['observing', 'solar-system'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'four-phases': {
      to: 'find-the-half-day',
      release: '3.1',
      was: {
        en: 'Set the days since new Moon to each value and read the fraction of the disc that is lit.',
        es: 'Pon los días desde la luna nueva en cada valor y lee la fracción del disco que está iluminada.',
      },
    },
    'eclipse-year': {
      to: 'two-eclipse-seasons',
      release: '3.1',
      was: {
        en: 'The eclipse year E satisfies 1/E = 1/365.2422 + 1/6798.4 per day. What is half of it, the time between eclipse seasons, in days?',
        es: 'El año de los eclipses E cumple 1/E = 1/365,2422 + 1/6798,4 por día. ¿Cuánto es la mitad, el tiempo entre temporadas de eclipses, en días?',
      },
    },
  },
  objectives: [
    'Measure the lit fraction of the Moon against its elongation from the Sun',
    'Predict the lit fraction at a given elongation',
    'Use the Moon’s ecliptic latitude to say whether an eclipse is possible at a new or full Moon',
    'Explain why eclipses come in seasons about half a year apart',
  ],
  steps: [
    {
      sid: 'a-moon-that-changes',
      type: 'read',
      title: 'A Moon that changes',
      body: `The Moon always has half of itself lit by the Sun. What changes is
             how much of that half we can see, and that depends on one angle:
             the <strong>elongation</strong>, the angle on the sky between the
             Moon and the Sun. At new Moon it is near 0°, at full Moon near
             180°.
             \n\nThe instrument is the kernel's Moon and Sun (a model computed
             from published series, not a picture of tonight's sky). Left: the
             three bodies seen from above, with sunlight from the left. Right:
             the Moon as seen from Earth. The slider counts days from the new
             Moon of 29 January 2025.
             \n\nWhat the drawing leaves out: the dots are not to scale (the
             Earth and the Moon are drawn far too big for the distance between
             them), and the Moon's orbit is drawn as a circle. The disc on the
             right is the northern-hemisphere sky, with the lit side on the
             right while the Moon waxes. An observer in the southern hemisphere
             sees the same phase turned half a turn, with the lit side on the
             left.`,
      tool: PH({ day: 0 }),
    },
    {
      sid: 'predict-the-quarter',
      type: 'predict',
      reveal: 'find-the-half-day',
      title: 'Predict the quarter',
      body: `At first quarter the Moon is 90° from the Sun on the sky.`,
      prompt: 'At that moment, how much of the Moon’s disc is lit?',
      options: ['none', 'a quarter', 'a half', 'three quarters'],
      answer: 2,
      hints: [
        'Draw the Sun, Earth and Moon from above, with the Moon at a right angle to the Sun as seen from Earth.',
      ],
      because:
        'A half. “Quarter” counts how far round its orbit the Moon is, not how much is lit. Seen from Earth at a right angle to the Sun, exactly half the lit hemisphere shows. 7.4 days is the mean quarter; the real Moon is about 8° ahead. The next step finds the day.',
      tool: PH({ day: 0 }),
    },
    {
      sid: 'find-the-half-day',
      type: 'measure',
      title: 'Find the half-lit day',
      body: `Move the day slider and find a day on which the row for the fraction
             of the disc lit reads 0.50. Take the day, the fraction and the
             elongation there. Then set the 7.4-day preset and take the
             fraction and the elongation there too.`,
      hints: [
        'The slider moves by a tenth of a day. Watch the “Fraction of the disc lit” row as you step.',
        'The row crosses 0.50 between one and two weeks into the month, and again on the way down.',
      ],
      fields: [
        {
          id: 'halfDay',
          label: 'Day when half the disc is lit (days since new Moon)',
          decimals: 1,
        },
        {
          id: 'halfLit',
          label: 'Fraction of the disc lit on that day',
          source: { tool: 'lit' },
        },
        {
          id: 'halfElong',
          label: 'Elongation on that day (degrees)',
          source: { tool: 'elong' },
        },
        {
          id: 'presetLit',
          label: 'Fraction lit at the 7.4-day preset',
          source: { tool: 'lit' },
        },
        {
          id: 'presetElong',
          label: 'Elongation at the 7.4-day preset (degrees)',
          source: { tool: 'elong' },
        },
      ],
      validate: (v, _ctx, got = {}) => {
        const all = [
          v.halfDay,
          v.halfLit,
          v.halfElong,
          v.presetLit,
          v.presetElong,
        ];
        if (!all.every(Number.isFinite)) return null;
        const at = id => got[id]?.s?.day;
        const day = Number.isFinite(at('halfLit')) ? at('halfLit') : v.halfDay;
        if (
          (Number.isFinite(at('halfLit')) &&
            Math.abs(at('halfLit') - v.halfDay) > 0.15) ||
          (Number.isFinite(at('halfElong')) &&
            Math.abs(at('halfElong') - day) > 0.05)
        ) {
          return {
            level: 'warn',
            message:
              'The day you typed, the fraction and the elongation were not all read on one day. Set the slider to your day, take the fraction and the elongation there, and type that day.',
          };
        }
        if ([7.4, 22.1].some(d => Math.abs(day - d) < 0.05)) {
          return {
            level: 'error',
            message: `${day === 7.4 ? '7.4' : '22.1'} days is one of the instrument’s presets, not the half-lit day: there ${day === 7.4 ? '0.57 of the disc is lit and the Moon is 98°' : '0.51 of the disc is lit and the Moon is 269°'} from the Sun. Step the slider until the fraction reads 0.50.`,
          };
        }
        if (Math.abs(v.halfLit - 0.5) > 0.0115) {
          return {
            level: 'error',
            message:
              v.halfLit > 0.5
                ? 'More than half the disc is lit on that day. Step the slider back until the fraction reads 0.50.'
                : 'Less than half the disc is lit on that day. Step the slider forward until the fraction reads 0.50.',
          };
        }
        const near = (x, c) => Math.abs(x - c) <= 1.5;
        if (!near(v.halfElong, 90) && !near(v.halfElong, 270)) {
          return {
            level: 'error',
            message:
              'Take the elongation from its own row, on the day you found.',
          };
        }
        if (
          (Number.isFinite(at('presetLit')) &&
            Math.abs(at('presetLit') - 7.4) > 0.05) ||
          (Number.isFinite(at('presetElong')) &&
            Math.abs(at('presetElong') - 7.4) > 0.05) ||
          Math.abs(v.presetLit - 0.568) > 0.02 ||
          Math.abs(v.presetElong - 97.7) > 1
        ) {
          return {
            level: 'warn',
            message:
              'Set the 7.4-day preset and take the fraction and the elongation there.',
          };
        }
        return {
          level: 'ok',
          message:
            'Half the disc is lit when the Moon is 90° from the Sun, at a right angle, as you predicted. In this model that is about day 6.8 of the month (and again near day 22.2 on the way down), not at the 7.4-day preset, where the Moon is 98° out and 0.57 of the disc is lit. The model’s Moon does not move evenly: it gains about 13° a day on the Sun over these first days, where an even pace would be 12.2° a day (360° in 29.5 days).',
        };
      },
      tool: PH({ day: 0 }),
    },
    {
      sid: 'phase-from-elongation',
      type: 'question',
      kind: 'numeric',
      title: 'From the angle to the fraction',
      body: `The lit fraction of the disc is (1 − cos&nbsp;E)/2 for an
             elongation E. Check it against one of your readings (the
             instrument lists the elongation), then use it.`,
      prompt: 'Fraction of the disc lit when the Moon is 60° from the Sun',
      unit: '',
      answer: 0.25,
      tolerance: 0.02,
      hints: ['cos 60° is 0.5.', 'Put the elongation into (1 − cos E) ÷ 2.'],
      worked: '(1 − cos 60°) ÷ 2 = (1 − 0.5) ÷ 2 = 0.25.',
      feedback: {
        close: 'Close. (1 − cos E) divided by 2, with E in degrees.',
        'wrong-order-of-magnitude':
          'A fraction of the disc is between 0 and 1.',
        off: 'Lit fraction = (1 − cos E) ÷ 2.',
      },
      tool: PH({ day: 3.7 }),
    },
    {
      sid: 'predict-the-eclipses',
      type: 'predict',
      reveal: 'eclipse-table',
      title: 'Predict the eclipses',
      body: `At every new Moon the Moon passes between the Earth and the Sun.`,
      prompt: 'So solar eclipses happen&hellip;',
      options: [
        'at every new Moon, 12 or 13 times a year',
        'a few times a year',
        'only once a decade',
        'never, because the Moon is too small',
      ],
      answer: 1,
      hints: [
        'If an eclipse happened every month it would not be remarkable. What could keep the Moon off the line to the Sun?',
      ],
      because:
        'A few times a year. The Moon’s orbit is tilted, and most new Moons pass above or below the Sun. The next step tables the new and full Moons of half a year.',
      tool: EC({ month: 0 }),
    },
    {
      sid: 'eclipse-table',
      type: 'measure',
      title: 'Count the eclipse chances',
      body: `The instrument lists every new and full Moon in half a year with
             the Moon's ecliptic latitude, north or south of the ecliptic. The
             limit row gives an angle: a new or full Moon can give an eclipse
             only if the Moon is closer to the ecliptic than that. Use the two
             2025 presets, read the latitudes and count the rows that could
             give an eclipse. Read each row's verdict last, to check your
             count.`,
      fields: [
        {
          id: 'n1',
          label: 'Possible eclipses, January to June 2025',
          unit: '',
          decimals: 0,
          want: '2',
        },
        {
          id: 'n2',
          label: 'Possible eclipses, July to December 2025',
          unit: '',
          decimals: 0,
          want: '2',
        },
      ],
      validate: v => {
        if (![v.n1, v.n2].every(Number.isFinite)) return null;
        if (v.n1 === 2 && v.n2 === 2) {
          return {
            level: 'ok',
            message:
              'Two in each half year: a total lunar eclipse and a partial solar eclipse about two weeks apart in March, and the same pair in September. Out of 24 new and full Moons. The limit is built from the sizes of the Sun’s and the Moon’s discs, each about half a degree across, and the Moon’s parallax, which is why it is larger than either disc. It is a rough limit, not a forecast.',
          };
        }
        return {
          level: 'error',
          message:
            'Count the rows whose latitude is smaller than the limit, once for each half year.',
        };
      },
      tool: EC({ month: 0 }),
    },
    {
      sid: 'months-between',
      type: 'question',
      kind: 'numeric',
      title: 'Half a year apart',
      body: `The March possible eclipses fall on the full Moon of 14&nbsp;March
             and the September ones on the full Moon of 7&nbsp;September.`,
      prompt: 'Days from the 14 March full Moon to the 7 September full Moon',
      unit: 'd',
      answer: 177,
      tolerance: 2,
      hints: [
        'Count the days from 14 March to 14 September, then adjust for the dates and the time of day in the list.',
        'The list gives the time of each full Moon in UT.',
      ],
      worked: 'From 2025-03-14 06:55 UT to 2025-09-07 18:11 UT is 177.5 days.',
      feedback: {
        close: 'Close. Count the days between the two timestamps in the list.',
        'wrong-order-of-magnitude': 'About half a year, in days.',
        off: 'Subtract the two dates: days from 14 March to 7 September.',
      },
      tool: EC({ month: 0 }),
    },
    {
      sid: 'why-not-every-month',
      type: 'question',
      kind: 'choice',
      title: 'Why not every month',
      body: `Look down the latitude column of the first half year and compare it
             with the limit row.`,
      prompt: 'Why are eclipses not monthly?',
      options: [
        'The Moon’s orbit is tilted about 5° from the ecliptic, so it usually passes above or below the Sun and the Earth’s shadow',
        'The Moon is too small to cover the Sun',
        'The Earth’s shadow is too short to reach the Moon',
        'The Moon’s orbit is the same plane as the Earth’s, but slower',
      ],
      answer: 0,
      hints: [
        'Compare the Moon’s latitude with the size of the Sun’s and the Moon’s discs, about half a degree each.',
      ],
      because:
        'The tilted orbit crosses the ecliptic at two points, the nodes. Only when new or full Moon happens within a month or so of a node, which happens about every six months, can the Sun, Earth and Moon line up. Those windows are the eclipse seasons.',
      tool: EC({ month: 0 }),
    },
    {
      sid: 'one-sentence',
      type: 'question',
      kind: 'short',
      rubric:
        'Full credit for saying that eclipses need the new or full Moon to happen close to the ecliptic, near one of the Moon’s nodes; that the Sun passes each node about every half year, so eclipses cluster in seasons about six months apart, and the new and full Moons in a season give a solar and a lunar eclipse about two weeks apart. Do not credit an answer that explains only the phases.',
      title: 'In your own words',
      body: `Look again at the pairs of eclipses in March and in September.`,
      prompt:
        'Explain, using the Moon’s ecliptic latitude, why eclipses come in seasons.',
      tool: EC({ month: 0 }),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `The lit fraction of the Moon is set by its elongation from the Sun,
             (1 − cos&nbsp;E)/2. An eclipse needs a new or full Moon on
             the ecliptic, and the Moon’s tilted orbit puts it there only near
             its nodes, which the Sun reaches about every half year. The
             instrument is a model of the geometry (a rough 1.5° limit),
             not a forecast of which eclipse is seen from where. The next
             investigation follows the planets.`,
    },
  ],
};

export default PHASES_AND_ECLIPSES;
