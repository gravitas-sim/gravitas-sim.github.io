// =============================================================================
// The Turning Sky
// -----------------------------------------------------------------------------
// Content only, no imports: every step that needs a live number is handed a
// `ctx` by the engine, so a lesson stays a description of what is being taught.
// The card paragraph is in summaries.js (and summaries.es.js).
//
// Every step carries a `sid`: an opaque, stable id that student progress is
// keyed by. Reword a step, move it, translate it - but never change its sid.
//
// Every expected value is recomputed from the Sky Lab kernel (SKY_LAB.md) by
// tools/authoring/skyModels.mjs and held to it by tests/skyInvestigations.test.js.
// =============================================================================

const TURN = (values = {}) => ({ id: 'sky-turning', values });

const THE_TURNING_SKY = {
  id: 'the-turning-sky',
  thumbnail: 'images/investigations/the-turning-sky.webp',
  title: 'The Turning Sky',
  subtitle: 'Measure how a star’s rise time shifts from night to night',
  duration: '10-20 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 2, section: '2.1' },
  courseLevel: 'survey',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'arithmetic',
  prerequisites: [],
  tags: ['observing', 'solar-system'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'rise-shift': {
      to: 'shift-on-two-stars',
      release: '3.1',
      was: {
        en: 'With Arcturus selected at latitude 40°, read the time it rises on night 0 and on night 30, and take the shift each night.',
        es: 'Con Arcturus seleccionada a latitud 40°, leer la hora a la que sale la noche 0 y la noche 30, y hallar el adelanto de cada noche.',
      },
    },
    'a-month-on': {
      to: 'when-it-rises-earlier',
      release: '3.1',
      was: {
        en: 'A star rises at 21:30 on 1 March: with the shift you measured, how many minutes earlier does it rise on 1 April, 31 nights later?',
        es: 'Una estrella sale a las 21:30 el 1 de marzo: con el adelanto que mediste, ¿cuántos minutos antes sale el 1 de abril, 31 noches después?',
      },
    },
    'predict-tomorrow': {
      to: 'predict-tomorrow-on-two-stars',
      release: '3.1',
      was: {
        en: 'Predict how much earlier or later the same star rises tomorrow night (about four minutes earlier).',
        es: 'Predecir cuánto antes o después sale mañana por la noche la misma estrella (unos cuatro minutos antes).',
      },
    },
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
  objectives: [
    'Say what horizon coordinates and equatorial coordinates each describe, and which one a star keeps',
    'Measure how much earlier a star rises each night, and explain it',
    'Read a sidereal time and say what it counts',
    'Find the altitude of a star at the meridian from its declination and the latitude',
    'Say which stars never set from a given latitude',
  ],
  steps: [
    {
      sid: 'a-sky-that-turns',
      type: 'read',
      title: 'A sky that turns',
      body: `Stand outside for an hour and the stars wheel over you. Two ways of
             saying where a star is keep this straight. Its
             <strong>horizon coordinates</strong>, altitude above the horizon and
             azimuth around it, change all night and are different for
             everyone. Its <strong>equatorial coordinates</strong>, right
             ascension and declination, are fixed on the sky like latitude and
             longitude on Earth, and a star keeps them from night to night.
             \n\nThe instrument below is a computed model of the sky (the Sky
             Lab kernel), not an observation. It follows one star over one
             night from a site on the Greenwich meridian, so clock time is
             Universal Time. The curve is the star's altitude through the day;
             the dot is the moment it rises.`,
      tool: TURN({ lat: 40, nights: 0, star: 0 }),
    },
    {
      sid: 'predict-tomorrow-on-two-stars',
      type: 'predict',
      reveal: 'shift-on-two-stars',
      title: 'Predict tomorrow night',
      body: `A star rises at a certain time tonight. Do not move the sliders yet. Think about a second star, at a different latitude, as well.`,
      prompt: 'Tomorrow night each of them will rise&hellip;',
      options: [
        'at exactly the same time',
        'a few minutes earlier, by the same amount for every star and every latitude',
        'a few minutes earlier, by an amount that depends on the star and the latitude',
        'about an hour earlier',
      ],
      answer: 1,
      hints: [
        'Think of the Sun: it rises at nearly the same clock time every day, and the stars do not.',
      ],
      because:
        'A few minutes earlier, and the same few minutes for any star at any latitude. The stars are a little ahead of the clock each night. The next step measures how much.',
      tool: TURN({ lat: 40, nights: 0, star: 0 }),
    },
    {
      sid: 'shift-on-two-stars',
      type: 'measure',
      title: 'Measure the shift on two stars',
      body: `Choose a star and a latitude. Read the time it rises, in minutes after
             noon, on night&nbsp;0, then on night&nbsp;30. Then change the star, the
             latitude or both, and read the same two nights again. (A night
             starts at noon.) Take each reading from the &ldquo;Rises&rdquo; row.`,
      fields: [
        {
          id: 'r0',
          label: 'First choice: rises on night 0 (minutes after noon)',
          unit: 'min',
          source: { tool: 'rise' },
        },
        {
          id: 'r30',
          label: 'First choice: rises on night 30 (minutes after noon)',
          unit: 'min',
          source: { tool: 'rise' },
        },
        {
          id: 'r0b',
          label: 'Second choice: rises on night 0 (minutes after noon)',
          unit: 'min',
          source: { tool: 'rise' },
        },
        {
          id: 'r30b',
          label: 'Second choice: rises on night 30 (minutes after noon)',
          unit: 'min',
          source: { tool: 'rise' },
        },
        {
          id: 'shiftA',
          label: 'First choice: earlier each night',
          unit: 'min',
          decimals: 2,
          compute: v => ((((v.r0 - v.r30) % 1440) + 1440) % 1440) / 30,
        },
        {
          id: 'shiftB',
          label: 'Second choice: earlier each night',
          unit: 'min',
          decimals: 2,
          compute: v => ((((v.r0b - v.r30b) % 1440) + 1440) % 1440) / 30,
        },
      ],
      validate: (v, _ctx, got = {}) => {
        const all = [v.r0, v.r30, v.r0b, v.r30b];
        if (!all.every(Number.isFinite)) return null;
        // A star that rose just after noon on night 0 rises before noon on night 30: the window then shows the next rising, a day later and one rising further on.
        const per = (a, b) => (a >= b ? (a - b) / 30 : (a - b + 1440) / 31);
        const A = per(v.r0, v.r30);
        const B = per(v.r0b, v.r30b);
        const near = x => Math.abs(x - 3.93) <= 0.1;
        const at = (id, key) => got[id]?.s?.[key];
        const same = (i, j, key) =>
          Number.isFinite(at(i, key)) &&
          Number.isFinite(at(j, key)) &&
          at(i, key) === at(j, key);
        const wrapped = v.r30 > v.r0 || v.r30b > v.r0b;
        if (!near(A) || !near(B)) {
          const wrong = !near(A) ? 'first' : 'second';
          return {
            level: 'error',
            message: `The two rising times of the ${wrong} choice do not fit one star rising earlier from night to night. Read the "Rises" row, the minutes after noon, for the same star and latitude on night 0 and again on night 30, and check which number belongs to which night.`,
          };
        }
        if (
          same('r0', 'r0b', 'star') &&
          same('r0', 'r0b', 'lat') &&
          Number.isFinite(at('r0', 'star')) &&
          Number.isFinite(at('r0b', 'star'))
        ) {
          return {
            level: 'warn',
            message:
              'Both choices are the same star at the same latitude, so the second one cannot test anything the first did not. Change the star, the latitude or both for the second choice.',
          };
        }
        if (
          (got.r0 &&
            got.r30 &&
            (!same('r0', 'r30', 'star') || !same('r0', 'r30', 'lat'))) ||
          (got.r0b &&
            got.r30b &&
            (!same('r0b', 'r30b', 'star') || !same('r0b', 'r30b', 'lat')))
        ) {
          return {
            level: 'warn',
            message:
              'A pair of readings has to be for one star at one latitude: the star or the latitude was changed between the two nights.',
          };
        }
        return {
          level: 'ok',
          message: `About ${(Math.round(((A + B) / 2) * 10) / 10).toString()} minutes earlier each night, the same on both choices. It does not depend on the star or the latitude: a pattern in the sky, not in one star.${
            wrapped
              ? ' One rising time jumped to the late end of the list on night 30: that star rose just after noon on night 0, so the rising inside the night-30 window is the next one, a day later. The shift is then the two times plus a day, shared over 31 risings.'
              : ''
          }`,
        };
      },
      tool: TURN({ lat: 40, nights: 0, star: 0 }),
    },
    {
      sid: 'when-it-rises-earlier',
      type: 'question',
      kind: 'numeric',
      title: 'When it rises earlier',
      body: `A star rises at 21:00 on 1&nbsp;March. Use the shift you measured.`,
      prompt: 'After how many nights does it rise at 19:00?',
      unit: '',
      answer: 30.5,
      tolerance: 1.5,
      hints: [
        'How many minutes is it from 21:00 back to 19:00?',
        'Divide by the shift each night.',
      ],
      worked:
        '19:00 is 120 minutes before 21:00. At 3.93 minutes a night that takes 120 ÷ 3.93 = 30.5 nights: about the end of March.',
      feedback: {
        close:
          'Close. Turn the two hours into minutes, then divide by the shift each night.',
        'wrong-order-of-magnitude':
          'A power of ten out. A few minutes a night take about a month to add up to two hours.',
        off: 'Nights = minutes to shift ÷ shift each night.',
      },
      tool: TURN({ lat: 40, nights: 30, star: 0 }),
    },
    {
      sid: 'why-four-minutes',
      type: 'question',
      kind: 'choice',
      title: 'Why the stars run ahead of the clock',
      body: `The shift is the same for every star, so it is not about the stars.
             It is about the clock.`,
      prompt: 'Why do the stars rise earlier by the clock each night?',
      options: [
        'The clock follows the Sun, and the Sun moves about one degree east against the stars each day, so the Earth must turn that much farther to bring the Sun back to the meridian',
        'The stars drift slowly westward from night to night',
        'The Earth’s rotation is slowing down',
        'The air bends the starlight a little more each night',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'rotation-slows',
          option: 2,
          say: 'The rotation is steady; it would not shift every star by the same amount each night, and the shift does not change with time.',
        },
      ],
      hints: [
        'A star returns to the same place after one full turn of the Earth. Does the Sun?',
      ],
      because:
        'The Earth turns once relative to the stars in a sidereal day, 23 h 56 min. The Sun is a little behind, because the Earth has also moved about one degree along its orbit; it takes about four minutes more turning to bring the Sun back to the meridian. Clock time follows the Sun.',
      tool: TURN({ lat: 40, nights: 0, star: 0 }),
    },
    {
      sid: 'sidereal-clock',
      type: 'measure',
      title: 'A clock that follows the stars',
      body: `<strong>Sidereal time</strong> counts the Earth's turn against the
             stars: it is the right ascension that is on the meridian right now.
             Read the sidereal time at midnight on night&nbsp;0 and on
             night&nbsp;30.`,
      fields: [
        {
          id: 'lst0',
          label: 'Sidereal time at midnight, night 0',
          unit: 'h',
          want: '6.79',
        },
        {
          id: 'lst30',
          label: 'Sidereal time at midnight, night 30',
          unit: 'h',
          want: '8.76',
        },
        {
          id: 'adv',
          label: 'Advance over 30 nights',
          unit: 'h',
          decimals: 2,
          compute: v => v.lst30 - v.lst0,
        },
      ],
      validate: v => {
        if (![v.lst0, v.lst30].every(Number.isFinite)) return null;
        const ok = (x, want) => Math.abs(x - want) <= 0.04;
        if (ok(v.lst0, 6.79) && ok(v.lst30, 8.76)) {
          return {
            level: 'ok',
            message:
              'The sidereal time at midnight moves ahead by about two hours in 30 nights: four minutes a night. It is the same four minutes, counted from the other side.',
          };
        }
        return {
          level: 'error',
          message:
            'Read the “Sidereal time at midnight” row, in hours, on night 0 and on night 30.',
        };
      },
      tool: TURN({ lat: 40, nights: 0, star: 1 }),
    },
    {
      sid: 'height-at-the-meridian',
      type: 'question',
      kind: 'numeric',
      title: 'How high does it get',
      body: `Arcturus is at declination +19.2°. A star crosses the meridian
             at an altitude of 90° minus the latitude plus its declination,
             from a site in the northern hemisphere. Use it for latitude
             40°, then check the instrument's altitude at the meridian.`,
      prompt: 'Altitude of Arcturus at the meridian, latitude 40°',
      unit: 'deg',
      answer: 69.1,
      tolerance: 0.5,
      hints: [
        'Subtract the latitude from 90°, then add the declination.',
        'The result is an angle above the horizon, between 0 and 90 degrees.',
      ],
      worked:
        '90° − 40° + 19.2° = 69.2°; the instrument gives 69.1° with the star’s position on the date.',
      feedback: {
        close: 'Close. 90° minus the latitude, then plus the declination.',
        'wrong-order-of-magnitude': 'An altitude is between 0 and 90 degrees.',
        off: 'Meridian altitude = 90° − latitude + declination.',
      },
      tool: TURN({ lat: 40, nights: 0, star: 1 }),
    },
    {
      sid: 'never-sets',
      type: 'question',
      kind: 'choice',
      title: 'A star that never sets',
      body: `Select Vega, at declination +38.8°, and set the latitude to
             60°. Read what the instrument says about it.`,
      prompt: 'From latitude 60° north, Vega&hellip;',
      options: [
        'rises and sets, like most stars',
        'never sets: it is circumpolar',
        'never rises',
        'rises in the west',
      ],
      answer: 1,
      hints: [
        'Look at the “Does it rise and set here?” row for Vega at this latitude.',
        'A star is circumpolar when its declination is greater than 90° minus the latitude.',
      ],
      because:
        'At latitude 60° any star north of declination +30° never sets. Vega is at +38.8°, so it circles the pole above the horizon all night, every night.',
      tool: TURN({ lat: 60, nights: 0, star: 2 }),
    },
    {
      sid: 'one-sentence',
      type: 'question',
      kind: 'short',
      rubric:
        'Full credit for explaining that because the Earth is both turning and going round the Sun, a given star is a little earlier each night, so over months the evening sky shows different stars. Look for: the four minutes a night (about two hours a month), the idea that the Sun moves against the stars, and the conclusion that different constellations are up in the evening in different seasons. Do not credit an answer that says only that the stars move.',
      title: 'In your own words',
      body: `Winter evenings and summer evenings show different constellations.`,
      prompt:
        'Explain why, using what you measured about the rising time of a star.',
      tool: TURN({ lat: 40, nights: 0, star: 1 }),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `A star keeps its equatorial coordinates and changes its horizon
             coordinates as the Earth turns. It rises about four minutes
             earlier each night, because the Earth must turn a little more than
             once to bring the Sun back to the same place: the sidereal day is
             about four minutes shorter than the solar day. How high a star
             gets, and whether it ever sets, depends only on its declination
             and your latitude. The next investigation uses the same tool to
             follow the Sun through the year.`,
    },
  ],
};

export default THE_TURNING_SKY;
