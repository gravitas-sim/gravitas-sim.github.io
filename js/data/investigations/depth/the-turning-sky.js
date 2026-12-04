// =============================================================================
// The Turning Sky, deeper (Prompt 89, revised in Prompt 376)
// -----------------------------------------------------------------------------
// The same instrument and the same kernel. Quantitative sets the student's own
// measured shift against the one the length of the year gives; advanced sorts
// the instrument's stars by whether they set and finds the rule.
// Expected values are recomputed in tools/authoring/skyModels.mjs.
// =============================================================================

export default {
  id: 'the-turning-sky',
  retired: {
    'sidereal-day': {
      to: 'shift-against-the-year',
      release: '3.1',
      was: {
        en: 'In a year of 365.2422 days the Earth turns 366.2422 times against the stars; with a solar day of 1,440 minutes, how many minutes shorter than a solar day is a sidereal day?',
        es: 'En un año de 365,2422 días la Tierra gira 366,2422 veces respecto de las estrellas; con un día solar de 1.440 minutos, ¿cuántos minutos más corto que un día solar es un día sidéreo?',
      },
    },
    'time-above-the-horizon': {
      to: 'sort-the-stars',
      release: '3.1',
      was: {
        en: 'With Arcturus selected at latitude 40°, find from its rising and setting times how long it is above the horizon.',
        es: 'Con Arcturus seleccionada a latitud 40°, hallar a partir de sus horas de salida y puesta cuánto tiempo está sobre el horizonte.',
      },
    },
  },
  steps: [
    {
      sid: 'shift-against-the-year',
      decides:
        'whether the gap between the shift measured and the shift the year gives is inside what the readout’s rounding allows, and so whether the two agree',
      after: 'why-four-minutes',
      depth: 'quantitative',
      type: 'measure',
      title: 'Your shift against the year',
      body: `In one year of 365.2422 days the Earth turns 366.2422 times
             against the stars: one turn more than the number of sunrises. A solar day is
             1,440 minutes, and the extra turn is spread over every day of the year.
             Work out how much shorter the sidereal day is, and set it beside the
             shift you measured. Each rising time the instrument gives is rounded to a
             tenth of a minute.`,
      fields: [
        {
          id: 'mine',
          label: 'The shift you measured (minutes per night)',
          unit: '',
          decimals: 4,
        },
        {
          id: 'year',
          label: 'What the length of the year gives (minutes per night)',
          unit: '',
          decimals: 4,
        },
        {
          id: 'gap',
          label: 'The two differ by (minutes per night)',
          unit: '',
          decimals: 4,
          compute: v => Math.abs(v.mine - v.year),
        },
      ],
      validate: v => {
        if (![v.mine, v.year].every(Number.isFinite)) return null;
        if (Math.abs(v.year - 3.9322) > 0.005) {
          return {
            level: 'error',
            message:
              'Divide a solar day in minutes by the number of turns the Earth makes in a year, and keep the answer to four decimals.',
          };
        }
        if (v.mine < 3.8 || v.mine > 4.1) {
          return {
            level: 'error',
            message:
              'Use the shift each night from your own two rising times: the earlier of the two, minus the later, over the nights between them.',
          };
        }
        const gap = Math.abs(v.mine - v.year);
        // Each time is rounded to 0.1 min, so a 30-night shift is good to about 0.1/30.
        if (gap <= 0.004) {
          return {
            level: 'ok',
            message:
              'Your shift and the year’s agree to within the readout’s rounding: 0.1 minute on each of two times, over 30 nights, is about 0.003 minute a night. The four minutes is the year’s extra turn, shared out.',
          };
        }
        return {
          level: 'warn',
          message:
            'The two differ by more than the rounding of the readout allows (about 0.003 minute a night). Work from the two rising times to every digit the readout gives, not from a shift you rounded to one or two figures.',
        };
      },
      tool: { id: 'sky-turning', values: { lat: 40, nights: 0, star: 0 } },
    },
    {
      sid: 'sort-the-stars',
      decides:
        'which star to read next, and when to change the latitude to see where the dividing line falls',
      after: 'height-at-the-meridian',
      depth: 'advanced',
      type: 'measure',
      title: 'Which stars never set',
      body: `Set the latitude to 60° and step the Star slider through all eight
             stars, reading the “Does it rise and set here?” row of each. Sort them, and then find what
             decides the sort.`,
      fields: [
        { id: 'always', label: 'Stars always above the horizon', unit: '' },
        { id: 'both', label: 'Stars that rise and set', unit: '' },
        { id: 'never', label: 'Stars that never rise', unit: '' },
        {
          id: 'edge',
          label: 'Declination above which a star never sets from latitude 60°',
          unit: 'deg',
        },
      ],
      validate: v => {
        if (![v.always, v.both, v.never].every(Number.isFinite)) return null;
        if (v.always !== 2 || v.both !== 6 || v.never !== 0) {
          return {
            level: 'error',
            message:
              'Read the “Does it rise and set here?” row for each of the eight stars at latitude 60°, and count each kind. The three counts add up to eight.',
          };
        }
        if (!Number.isFinite(v.edge)) {
          return {
            level: 'warn',
            message:
              'The counts are right. Now look at the declination each star has, in the Star row, and find where the dividing line falls. Change the latitude and watch which star changes kind.',
          };
        }
        if (Math.abs(v.edge - 30) <= 1.5) {
          return {
            level: 'ok',
            message:
              'The line is at 30°, which is 90° minus the latitude: a star is always up when it is closer to the pole than the pole is high above the horizon. At the same latitude no star of declination below −30° ever rises.',
          };
        }
        if (v.edge > 19.2 && v.edge < 38.8) {
          return {
            level: 'warn',
            message:
              'That line fits the eight stars but is not the only one that does. Change the latitude and see at what declination a star changes kind: the dividing line moves with the latitude, by the same number of degrees.',
          };
        }
        return {
          level: 'error',
          message:
            'The line has to fall between the highest declination of a star that sets and the lowest of one that does not.',
        };
      },
      tool: { id: 'sky-turning', values: { lat: 60, nights: 0, star: 0 } },
    },
  ],
};
