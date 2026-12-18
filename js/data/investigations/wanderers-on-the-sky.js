// =============================================================================
// Wanderers on the Sky
// -----------------------------------------------------------------------------
// Content only, no imports; every sid is permanent. Expected values are
// recomputed from the Sky Lab kernel (Standish elements, SKY_LAB.md) by
// tools/authoring/skyModels.mjs. Companion to "Why Mars Goes Backwards": the
// instrument draws the same event from the sky and from above the orbits.
// =============================================================================

const WAN = (values = {}) => ({ id: 'sky-wanderers', values });

const WANDERERS_ON_THE_SKY = {
  id: 'wanderers-on-the-sky',
  thumbnail: 'images/investigations/wanderers-on-the-sky.webp',
  title: 'Wanderers on the Sky',
  subtitle:
    'Follow Mars, Venus and Jupiter through their loops, from the sky and from above',
  duration: '12-22 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 3, section: '3.1' },
  courseLevel: 'survey',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'algebra',
  prerequisites: ['the-turning-sky'],
  tags: ['observing', 'solar-system'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'fastest-westward': {
      to: 'find-fastest-westward',
      release: '3.1',
      was: {
        en: 'Step through days 100 to 112 and find the day on which the change of longitude is the most negative: Mars moving westward fastest. Read its elongation, the angle from the Sun, on that day.',
        es: 'Recorre los días 100 a 112 y halla el día en que el cambio de longitud es más negativo: Marte moviéndose hacia el oeste más deprisa. Lee su elongación, el ángulo respecto del Sol, ese día.',
      },
    },
    'synodic-period': {
      to: 'jupiter-loop-gap',
      release: '3.1',
      was: {
        en: 'Earth gains on Mars once per synodic period S, with 1/S = 1/P(Earth) − 1/P(Mars). The orbital periods are 365.256 and 686.98 days. What is the synodic period of Mars?',
        es: 'La Tierra gana una vuelta a Marte una vez por periodo sinódico S, con 1/S = 1/P(Tierra) − 1/P(Marte). Los periodos orbitales son 365,256 y 686,98 días. ¿Cuál es el periodo sinódico de Marte?',
      },
    },
  },
  objectives: [
    'Measure the start, end and length of a retrograde loop on the sky',
    'Say where Earth is relative to an outer planet when it moves westward fastest',
    'Measure the greatest elongation of an inner planet, and explain its limit',
    'Say when an outer planet is retrograde',
    'Connect a loop on the sky to the orbits seen from above',
  ],
  steps: [
    {
      sid: 'five-wanderers',
      type: 'read',
      title: 'Five wanderers',
      body: `The ancient word for a planet is <em>wanderer</em>. Against the
             fixed stars it drifts eastward, most of the time, then stops,
             backs up westward for a while, stops, and drifts east again. The
             companion investigation <strong>Why Mars Goes Backwards</strong>
             shows the cause in the orbits: Earth overtaking a slower planet.
             This one measures the same thing from the sky.
             \n\nThe instrument has two views of one date, from the Sky Lab's
             planet model (Standish elements, good to about 0.2°): the
             path across the sky for 120 days each way, and the orbits seen
             from above, with the line of sight from Earth (green) to the
             planet (blue). Day&nbsp;0 is 1&nbsp;October 2024.`,
      tool: WAN({ planet: 2, day: 0 }),
    },
    {
      sid: 'predict-the-loop',
      type: 'predict',
      reveal: 'retrograde-window',
      title: 'Predict the loop',
      body: `Mars normally drifts eastward among the stars, a little under half a
             degree a day. Watch the “Change of longitude” row as you step
             through the following months. Do not move the slider yet.`,
      prompt: 'Over the next several months, Mars will&hellip;',
      options: [
        'keep drifting east at a steady rate',
        'slow, stop, move west for a couple of months, stop again and resume eastward',
        'move west for good',
        'fade and then reappear on the other side of the sky',
      ],
      answer: 1,
      hints: ['It is called retrograde motion, and it does not last.'],
      because:
        'It slows, stops, moves west for about two and a half months and then resumes. The next step finds the dates.',
      tool: WAN({ planet: 2, day: 0 }),
    },
    {
      sid: 'retrograde-window',
      type: 'measure',
      title: 'Find the loop',
      body: `With Mars selected, step the date slider near day&nbsp;60 and find
             the first day number on which the motion row says
             <strong>retrograde</strong>. Then find the first day number, a few
             months later, on which it says <strong>direct</strong> again.`,
      fields: [
        {
          id: 'start',
          label: 'First day of retrograde motion',
          unit: 'day',
          decimals: 0,
          want: '68',
        },
        {
          id: 'end',
          label: 'First day of direct motion again',
          unit: 'day',
          decimals: 0,
          want: '147',
        },
        {
          id: 'len',
          label: 'Length of the retrograde loop',
          unit: 'days',
          decimals: 0,
          compute: v => v.end - v.start,
        },
      ],
      validate: v => {
        if (![v.start, v.end].every(Number.isFinite)) return null;
        const ok = (x, want) => Math.abs(x - want) <= 2;
        if (ok(v.start, 68) && ok(v.end, 147)) {
          return {
            level: 'ok',
            message:
              'From about 6 December 2024 to 24 February 2025: about 79 days, with Mars stationary at each end.',
          };
        }
        return {
          level: 'error',
          message:
            'Read the “Motion on the sky” row at each day. The first change to retrograde is near day 70; the change back to direct is near day 150.',
        };
      },
      tool: WAN({ planet: 2, day: 60 }),
    },
    {
      sid: 'find-fastest-westward',
      type: 'measure',
      title: 'Find the fastest westward day',
      body: `With Mars selected, move the date slider through its loop and find the
             day on which Mars moves westward fastest. Take the change of
             longitude on that day and the elongation, the angle from the Sun.`,
      hints: [
        'Watch the “Change of longitude” row: westward is negative. Find where it is most negative.',
        'The row is nearly flat at its lowest, so several neighbouring days read almost the same.',
      ],
      fields: [
        {
          id: 'fwRate',
          label: 'Change of longitude on that day (degrees per day)',
          source: { tool: 'rate' },
        },
        {
          id: 'fwElong',
          label: 'Elongation on that day (degrees)',
          source: { tool: 'elong' },
        },
      ],
      validate: (v, _ctx, got = {}) => {
        if (![v.fwRate, v.fwElong].every(Number.isFinite)) return null;
        const sp = id => got[id]?.s?.planet;
        const sd = id => got[id]?.s?.day;
        if (
          (Number.isFinite(sp('fwRate')) && sp('fwRate') !== 2) ||
          (Number.isFinite(sp('fwElong')) && sp('fwElong') !== 2)
        ) {
          return {
            level: 'warn',
            message:
              'A reading was taken with another planet selected. Select Mars and take the readings again.',
          };
        }
        if (
          Number.isFinite(sd('fwRate')) &&
          Number.isFinite(sd('fwElong')) &&
          sd('fwRate') !== sd('fwElong')
        ) {
          return {
            level: 'warn',
            message:
              'The change of longitude and the elongation were taken on different days. Take both on the one day you chose.',
          };
        }
        if (v.fwRate < -0.405) {
          return {
            level: 'error',
            message:
              'Mars never moves west that fast. Take the change of longitude from its row, with Mars selected.',
          };
        }
        if (v.fwRate > -0.396) {
          return {
            level: 'error',
            message:
              'Mars moves westward faster on another day. Keep stepping the date slider: the row gets more negative, reaches a lowest value and then climbs again.',
          };
        }
        if (v.fwElong < 172 || v.fwElong > 176.5) {
          return {
            level: 'error',
            message:
              'Take the elongation on the same day as the change of longitude you chose.',
          };
        }
        return {
          level: 'ok',
          message:
            'Mars moves westward fastest, near 0.40° a day, around day 106 (12 January 2025), and any day from about 103 to 109 reads within 0.005° a day of that. Its elongation there is close to 175°: very nearly opposite the Sun, but a few degrees short of it.',
        };
      },
      tool: WAN({ planet: 2, day: 0 }),
    },
    {
      sid: 'two-views-one-event',
      type: 'question',
      kind: 'choice',
      title: 'The same event from above',
      body: `On the day Mars moves westward fastest, look at the right-hand
             panel: Earth (green), Mars (blue) and the line between them.`,
      prompt: 'What is Earth doing?',
      options: [
        'overtaking Mars on the inside track, so the line of sight swings westward',
        'standing still while Mars moves backward in its orbit',
        'on the far side of the Sun from Mars',
        'moving away from Mars at its greatest speed',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'mars-goes-back',
          option: 1,
          say: 'Mars never reverses in its orbit. Step the day slider and watch the blue dot: it keeps going the same way.',
        },
      ],
      hints: [
        'Step the slider a few days and watch which of the two dots moves faster.',
      ],
      because:
        'Earth moves faster than Mars and is on the inside track. As it overtakes, the line of sight to Mars swings backward against the stars. Mars never turns round. This is the same event Why Mars Goes Backwards shows when it changes the reference frame.',
      tool: WAN({ planet: 2, day: 106 }),
    },
    {
      sid: 'venus-elongation',
      type: 'measure',
      title: 'Venus’s farthest from the Sun',
      body: `Select Venus. Step the date slider between days 60 and 140 and find
             the day on which its elongation from the Sun is greatest. Read the
             elongation and the day number.`,
      fields: [
        {
          id: 'vmax',
          label: 'Greatest elongation of Venus',
          unit: 'deg',
          decimals: 1,
          want: '47.2',
        },
        {
          id: 'vday',
          label: 'Day number of the greatest elongation',
          unit: 'day',
          decimals: 0,
          want: '101',
        },
      ],
      validate: v => {
        if (![v.vmax, v.vday].every(Number.isFinite)) return null;
        if (Math.abs(v.vmax - 47.2) <= 1.2 && Math.abs(v.vday - 101) <= 4) {
          return {
            level: 'ok',
            message:
              'About 47° in January 2025. Venus never gets farther than that from the Sun, so it is only ever seen in the evening or the morning, never at midnight.',
          };
        }
        return {
          level: 'error',
          message:
            'Select Venus and read the elongation row as you step through days 60 to 140. The largest value is the one.',
        };
      },
      tool: WAN({ planet: 1, day: 80 }),
    },
    {
      sid: 'the-inner-limit',
      type: 'question',
      kind: 'numeric',
      title: 'Why 47 degrees',
      body: `Venus's orbit has radius 0.723&nbsp;au. The line of sight from
             Earth is tangent to Venus's orbit when Venus is as far from the Sun
             as it appears, which makes a right angle at Venus. In circular
             orbits, sin&nbsp;E = 0.723.`,
      prompt: 'Greatest elongation of Venus in circular orbits',
      unit: 'deg',
      answer: 46.3,
      tolerance: 1.5,
      hints: [
        'Take the inverse sine of 0.723.',
        'The measured value is a little different because the orbits are not circles.',
      ],
      worked:
        'arcsin(0.723) = 46.3°, close to the 47.2° measured: the orbits are slightly eccentric.',
      feedback: {
        close: 'Close. Use the inverse sine of 0.723, in degrees.',
        'wrong-order-of-magnitude': 'An elongation is between 0° and 180°.',
        off: 'E = arcsin(orbit radius in au).',
      },
      tool: WAN({ planet: 1, day: 101 }),
    },
    {
      sid: 'jupiter-loop',
      type: 'measure',
      title: 'Jupiter’s loop',
      body: `Select Jupiter and find, near the start of the slider range, the
             first day on which it moves retrograde, and the first day on
             which it goes direct again.`,
      fields: [
        {
          id: 'jstart',
          label: 'First day of retrograde motion',
          unit: 'day',
          decimals: 0,
          want: '9',
        },
        {
          id: 'jend',
          label: 'First day of direct motion again',
          unit: 'day',
          decimals: 0,
          want: '127',
        },
        {
          id: 'jlen',
          label: 'Length of Jupiter’s loop',
          unit: 'days',
          decimals: 0,
          compute: v => v.jend - v.jstart,
        },
      ],
      validate: v => {
        if (![v.jstart, v.jend].every(Number.isFinite)) return null;
        const ok = (x, want) => Math.abs(x - want) <= 2;
        if (ok(v.jstart, 9) && ok(v.jend, 127)) {
          return {
            level: 'ok',
            message:
              'About 118 days, longer than Mars’s 79 and a slower swing: Jupiter moves slowly, so the Earth overtakes it more gently.',
          };
        }
        return {
          level: 'error',
          message:
            'Select Jupiter and read the motion row near days 5 to 15 and again near 120 to 135.',
        };
      },
      tool: WAN({ planet: 3, day: 0 }),
    },
    {
      sid: 'predict-saturn-loop',
      type: 'predict',
      reveal: 'saturn-loop',
      title: 'Predict Saturn’s loop',
      body: `Saturn is farther from the Sun than Jupiter and moves more slowly.
             Do not select it yet.`,
      prompt: 'Compared with Jupiter’s loop, Saturn’s loop will be&hellip;',
      options: [
        'shorter, and come round less often',
        'shorter, and come round more often',
        'longer, and come round less often',
        'longer, and come round more often',
      ],
      answer: 3,
      hints: [
        'Earth overtakes a slower planet more gently. And the slower the planet, the less far it has moved on when Earth comes round again.',
      ],
      because:
        'Longer, and more often. A slower planet is overtaken more gently, so the loop lasts longer, and it has moved on less by the time Earth has gone once round, so Earth catches it again sooner. The next step measures both.',
      tool: WAN({ planet: 2, day: 0 }),
    },
    {
      sid: 'saturn-loop',
      type: 'measure',
      title: 'Saturn’s loop',
      body: `Select Saturn. It is already moving retrograde on day&nbsp;0, in the
             middle of a loop that ends before day&nbsp;50: leave that one. Take
             the first day of retrograde motion and the first day of direct
             motion again for the next complete loop, and the first day of
             retrograde motion of the loop after it. Jupiter’s loops began on
             day&nbsp;9 and day&nbsp;407.`,
      fields: [
        {
          id: 'sstart',
          label: 'First day of retrograde motion',
          unit: 'day',
          decimals: 0,
          want: '286',
        },
        {
          id: 'send',
          label: 'First day of direct motion again',
          unit: 'day',
          decimals: 0,
          want: '424',
        },
        {
          id: 'snext',
          label: 'First day of retrograde motion of the next loop',
          unit: 'day',
          decimals: 0,
          want: '664',
        },
        {
          id: 'slen',
          label: 'Length of Saturn’s loop',
          unit: 'days',
          decimals: 0,
          compute: v => v.send - v.sstart,
        },
        {
          id: 'sgap',
          label: 'Days from one loop’s start to the next',
          unit: 'days',
          decimals: 0,
          compute: v => v.snext - v.sstart,
        },
      ],
      validate: v => {
        if (![v.sstart, v.send, v.snext].every(Number.isFinite)) return null;
        if (v.sstart < 60 || v.send < 60) {
          return {
            level: 'warn',
            message:
              'That is the loop Saturn is already in on day 0, which began before the slider starts. Take the next complete loop.',
          };
        }
        const ok = (x, want) => Math.abs(x - want) <= 2;
        if (ok(v.sstart, 286) && ok(v.send, 424) && ok(v.snext, 664)) {
          return {
            level: 'ok',
            message:
              'Saturn’s loop lasts about 138 days, longer than Jupiter’s 118, and its loops begin about 378 days apart, against Jupiter’s 398 (day 9 to day 407): Earth catches the slower planet again sooner.',
          };
        }
        return {
          level: 'error',
          message:
            'Select Saturn and read the motion row: the first change to retrograde of the next complete loop is after day 250, and the change back to direct is after day 400.',
        };
      },
      tool: WAN({ planet: 4, day: 0 }),
    },
    {
      sid: 'when-retrograde',
      type: 'question',
      kind: 'choice',
      title: 'When is an outer planet retrograde',
      body: `Compare the loops of Mars and Jupiter, on the sky and in the orbit
             panel.`,
      prompt: 'An outer planet is retrograde&hellip;',
      options: [
        'for a while on either side of opposition, when Earth overtakes it',
        'when it is near the Sun on the sky',
        'only at full Moon',
        'at a fixed date every year',
      ],
      answer: 0,
      hints: [
        'Compare the elongation on the day of fastest westward motion with 180°.',
      ],
      because:
        'Near opposition Earth is passing the planet on the inside track, and that is when the line of sight swings backward. Near conjunction, with the planet behind the Sun, it moves eastward fastest. The loop repeats every synodic period, not every year.',
      tool: WAN({ planet: 3, day: 0 }),
    },
    {
      sid: 'one-sentence',
      type: 'question',
      kind: 'short',
      rubric:
        'Full credit for explaining that the planet’s orbital motion never reverses: Earth, on a faster and smaller orbit, overtakes an outer planet, and the line of sight to the planet swings backward against the stars for a while around opposition. Credit an answer that uses the idea of overtaking or relative motion and notes that the loop is centered on opposition. Do not credit an answer that says the planet reverses its orbit.',
      title: 'In your own words',
      body: `Look once more at both panels on the day Mars is fastest westward.`,
      prompt:
        'Explain how a planet can appear to go backwards without reversing its orbit.',
      tool: WAN({ planet: 2, day: 106 }),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `Mars was retrograde for about 79 days around its opposition in
             January 2025, Jupiter for about 118 days, Saturn for about 138,
             and the loop appears
             whenever Earth overtakes a slower planet. Venus never gets
             farther than about 47° from the Sun because its orbit is inside
             ours. These are models of the sky (planet positions good to about
             0.2°), and each can be checked against an almanac. The next
             investigation uses the positions to plan a night at a
             telescope.`,
    },
  ],
};

export default WANDERERS_ON_THE_SKY;
