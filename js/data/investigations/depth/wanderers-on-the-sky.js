// =============================================================================
// Wanderers on the Sky, deeper (Prompt 89)
// -----------------------------------------------------------------------------
// Quantitative: the synodic period read as the days between two Jupiter loops,
// then Mars's from the orbital periods. Advanced: the westward rate at
// opposition from circular orbits, against the instrument (a model limit).
// =============================================================================

export default {
  id: 'wanderers-on-the-sky',
  retired: {
    'synodic-period': {
      to: 'jupiter-loop-gap',
      release: '3.1',
      was: {
        en: 'Earth gains on Mars once per synodic period S, with 1/S = 1/P(Earth) − 1/P(Mars). The orbital periods are 365.256 and 686.98 days. What is the synodic period of Mars?',
        es: 'La Tierra gana una vuelta a Marte una vez por periodo sinódico S, con 1/S = 1/P(Tierra) − 1/P(Marte). Los periodos orbitales son 365,256 y 686,98 días. ¿Cuál es el periodo sinódico de Marte?',
      },
    },
  },
  steps: [
    {
      sid: 'jupiter-loop-gap',
      decides:
        'which point of a loop to call its center, and which two loops to compare',
      after: 'when-retrograde',
      depth: 'quantitative',
      type: 'measure',
      title: 'How often the loop comes round',
      body: `Earth gains a lap on a slower planet once per <em>synodic period</em>
             S, and a loop comes round once per S, with
             1/S = 1/P<sub>Earth</sub> − 1/P<sub>planet</sub>. With Jupiter
             selected, find the day at the center of its first loop and the day
             at the center of the next one (the date slider runs to day 800),
             and take the days between them. Mars’s second loop falls beyond
             the slider, so for Mars use the rule: its orbital period is
             686.98 days and Earth’s is 365.256.`,
      fields: [
        {
          id: 'c1',
          label: 'Day at the center of Jupiter’s first loop',
          decimals: 0,
        },
        {
          id: 'c2',
          label: 'Day at the center of Jupiter’s next loop',
          decimals: 0,
        },
        {
          id: 'gap',
          label: 'Days between the two loop centers',
          decimals: 0,
          compute: v => v.c2 - v.c1,
        },
        {
          id: 'mars',
          label: 'The synodic period of Mars from the two periods (days)',
          decimals: 0,
        },
      ],
      validate: v => {
        if (![v.c1, v.c2, v.mars].every(Number.isFinite)) return null;
        const gap = v.c2 - v.c1;
        if (v.c1 < 58 || v.c1 > 77 || v.c2 < 457 || v.c2 > 476) {
          return {
            level: 'error',
            message:
              'Find the middle of each Jupiter loop: halfway between the day it turns retrograde and the day it goes direct again, or the day its elongation comes closest to 180°.',
          };
        }
        if (gap < 391 || gap > 407) {
          return {
            level: 'warn',
            message:
              'The two centers are not the same point of two loops. Choose one rule for the center and use it for both loops.',
          };
        }
        if (Math.abs(v.mars - 780) > 5) {
          return {
            level: 'error',
            message:
              'For Mars take the difference of the two rates, 1/365.256 − 1/686.98 per day, then invert.',
          };
        }
        return {
          level: 'ok',
          message:
            'Jupiter’s loops are about 398 days apart, a little more than a year, because Jupiter has moved on only a little when Earth comes round again. Mars, moving faster, is caught once per 780 days: 1/S = 1/365.256 − 1/686.98, so a Mars loop about every 26 months.',
        };
      },
      tool: { id: 'sky-wanderers', values: { planet: 3, day: 0 } },
    },
    {
      sid: 'westward-rate',
      decides: 'which speeds and which distance go into the rate',
      after: 'find-fastest-westward',
      depth: 'advanced',
      type: 'question',
      kind: 'numeric',
      title: 'The speed of the loop',
      body: `At opposition Earth (29.78&nbsp;km/s) passes Mars (24.07&nbsp;km/s)
             on a line through the Sun, 0.524&nbsp;au (7.84×10⁷&nbsp;km)
             away in circular orbits. The line of sight turns at the relative
             speed divided by the distance.`,
      prompt:
        'The westward rate of Mars at opposition in circular orbits, as a magnitude in degrees per day',
      unit: '',
      answer: 0.36,
      tolerance: 0.01,
      hints: [
        'Relative speed ÷ distance gives radians per second; convert to degrees per day.',
      ],
      worked:
        '(29.78 − 24.07) km/s ÷ 7.84×10⁷ km = 7.3×10⁻⁸ rad/s = 0.36° per day. The instrument gives 0.40° per day at this opposition, because the orbits are not circles.',
      feedback: {
        close:
          'Close. Relative speed ÷ distance, then radians to degrees and seconds to days.',
        'wrong-order-of-magnitude':
          'A planet moves less than a degree a day against the stars.',
        off: 'Rate = (v Earth − v Mars) ÷ distance, in rad per second; ×86,400 s and ×57.30 for degrees per day.',
      },
      tool: { id: 'sky-wanderers', values: { planet: 2, day: 106 } },
    },
  ],
};
