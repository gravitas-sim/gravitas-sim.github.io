// =============================================================================
// Phases and Eclipses, deeper (Prompt 89)
// -----------------------------------------------------------------------------
// Quantitative: the gap between two eclipse seasons read from the instrument's
// table, against half the eclipse year. Advanced: the saros as a coincidence
// of two kinds of month (arithmetic on supplied numbers, and said to be).
// =============================================================================

export default {
  id: 'phases-and-eclipses',
  retired: {
    'eclipse-year': {
      to: 'two-eclipse-seasons',
      release: '3.1',
      was: {
        en: 'The eclipse year E satisfies 1/E = 1/365.2422 + 1/6798.4 per day. What is half of it, the time between eclipse seasons, in days?',
        es: 'El año de los eclipses E cumple 1/E = 1/365,2422 + 1/6798,4 por día. ¿Cuánto es la mitad, el tiempo entre temporadas de eclipses, en días?',
      },
    },
  },
  steps: [
    {
      sid: 'two-eclipse-seasons',
      decides:
        'which two seasons to take the dates from, and where in each season to read the date',
      after: 'why-not-every-month',
      depth: 'quantitative',
      type: 'measure',
      title: 'The gap between two eclipse seasons',
      body: `The line of nodes turns westward, once round in 18.6 years, so the
             Sun meets a node a little sooner than once a year: the eclipse
             year is E = 346.62 days, and half of it is 173.31 days. Use the
             March and the September seasons of 2025 in the table. For the
             March season take the day of the month midway between its two
             possible eclipses, and the same for September. Then count the
             days between the two midpoints (21 March to 21 September is 184
             days), and how many days wide the March season is, from its
             first possible eclipse to its second.`,
      fields: [
        {
          id: 'a',
          label: 'Middle of the March season (day of March)',
          decimals: 0,
        },
        {
          id: 'b',
          label: 'Middle of the September season (day of September)',
          decimals: 0,
        },
        {
          id: 'w',
          label: 'Width of the March season (days)',
          decimals: 0,
        },
        {
          id: 'gap',
          label: 'Days between the two midpoints',
          decimals: 0,
          compute: v => v.b + 184 - v.a,
        },
        {
          id: 'off',
          label: 'That gap minus half the eclipse year (days)',
          decimals: 1,
          compute: v => v.b + 184 - v.a - 173.31,
        },
      ],
      validate: v => {
        if (![v.a, v.b, v.w].every(Number.isFinite)) return null;
        if (v.a < 20 || v.a > 24 || v.b < 13 || v.b > 17) {
          return {
            level: 'error',
            message:
              'Take the middle of each season from the table: the day midway between its two possible eclipses, one new Moon and one full Moon about two weeks apart.',
          };
        }
        if (v.w < 14 || v.w > 16) {
          return {
            level: 'error',
            message:
              'Count the days from the first possible eclipse of the March season to its second.',
          };
        }
        return {
          level: 'ok',
          message:
            'About 177 days between the middles, and a season 15 days wide. Half the eclipse year is 173.3 days and half the calendar year is 182.6, so a single gap, good to about the width of a season, cannot tell them apart. The next gap, from September to the season of February 2026 (the January 2026 preset), is about 163 days: the gaps swing either side of 173.',
        };
      },
      tool: { id: 'sky-eclipses', values: { month: 0 } },
    },
    {
      sid: 'saros',
      decides: 'which count of months goes with which kind of month',
      after: 'two-eclipse-seasons',
      depth: 'advanced',
      type: 'question',
      kind: 'numeric',
      title: 'A coincidence of months',
      body: `A synodic month, new Moon to new Moon, is 29.530589&nbsp;days. A
             draconic month, node to node, is 27.212221&nbsp;days. After 223
             synodic months the Moon has also completed almost exactly 242
             draconic months: the saros, after which an eclipse repeats.
             This step is arithmetic on the numbers given: it shows why the
             saros is 223 and 242 months, and does not read the instrument.`,
      prompt: 'By how many days do 223 synodic and 242 draconic months differ?',
      unit: 'd',
      answer: 0.04,
      tolerance: 0.02,
      hints: [
        'Multiply each month by its count and subtract.',
        'Both come to about 6,585 days.',
      ],
      worked:
        '223 × 29.530589 = 6,585.321 d; 242 × 27.212221 = 6,585.357 d: a difference of 0.036 d, under an hour.',
      feedback: {
        close: 'Close. Compute both totals and subtract.',
        'wrong-order-of-magnitude': 'The two totals agree to within an hour.',
        off: 'Difference = 242 × 27.212221 − 223 × 29.530589.',
      },
      tool: { id: 'sky-eclipses', values: { month: 0 } },
    },
  ],
};
