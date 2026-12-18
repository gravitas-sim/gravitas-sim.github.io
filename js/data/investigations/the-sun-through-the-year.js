// =============================================================================
// The Sun Through the Year
// -----------------------------------------------------------------------------
// Content only, no imports; every sid is permanent. The card paragraph is in
// summaries.js (and summaries.es.js). Expected values are recomputed from the
// Sky Lab kernel and the radiation kernel by tools/authoring/skyModels.mjs and
// held to them by tests/skyInvestigations.test.js.
// =============================================================================

const SEA = (values = {}) => ({ id: 'sky-seasons', values });

const THE_SUN_THROUGH_THE_YEAR = {
  id: 'the-sun-through-the-year',
  thumbnail: 'images/investigations/the-sun-through-the-year.webp',
  title: 'The Sun Through the Year',
  subtitle:
    'Measure the Sun’s height, the length of the day and why June is warm',
  duration: '10-20 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 2, section: '2.2' },
  courseLevel: 'survey',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'algebra',
  prerequisites: ['the-turning-sky'],
  tags: ['observing', 'solar-system'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'three-noons': {
      to: 'highest-and-lowest-noon',
      release: '3.1',
      was: {
        en: 'Use the presets for the March equinox, the June solstice and the December solstice, at latitude 40°, and read the Sun’s altitude at noon each time.',
        es: 'Usar los ajustes del equinoccio de marzo, el solsticio de junio y el solsticio de diciembre, a latitud 40°, y leer cada vez la altura del Sol al mediodía.',
      },
    },
    'what-if-the-tilt': {
      to: 'set-the-tilt',
      release: '3.1',
      was: {
        en: 'At the June solstice the Sun’s declination equals the tilt: work out the noon altitude at 40° north if the tilt were 10°, then set the tilt slider to 10 to check.',
        es: 'En el solsticio de junio la declinación del Sol es igual a la inclinación: calcular la altura al mediodía a 40° norte si la inclinación fuera de 10°, y luego poner el control en 10 para comprobarlo.',
      },
    },
    'distance-in-percent': {
      to: 'distance-alone',
      release: '3.1',
      was: {
        en: 'Sunlight falls as 1/R². With the Sun 1.0163 au away on the June solstice and 0.9838 au on the December solstice, by what percent is the sunlight stronger in December than in June, from distance alone?',
        es: 'La luz solar cae como 1/R². Con el Sol a 1,0163 UA en el solsticio de junio y a 0,9838 UA en el de diciembre, ¿en qué porcentaje es más fuerte la luz solar en diciembre que en junio, solo por la distancia?',
      },
    },
  },
  objectives: [
    'Describe the ecliptic and the obliquity, and how they set the Sun’s declination through the year',
    'Measure the Sun’s noon altitude at the equinoxes and solstices, and explain the range',
    'Measure the length of the day at three latitudes',
    'Say why the distance to the Sun is not the cause of the seasons',
    'Predict what the seasons would be with a different tilt',
  ],
  steps: [
    {
      sid: 'a-sun-that-moves',
      type: 'read',
      title: 'A Sun that moves',
      body: `Over a year the Sun moves along a great circle on the sky, the
             <strong>ecliptic</strong>, through the constellations of the
             zodiac. The ecliptic is tilted from the celestial equator by
             23.4°: the <strong>obliquity</strong>. When the Sun is at the
             crossing points (ecliptic longitude 0° and 180°) its
             declination is zero, the equinoxes. At longitude 90° and
             270° it is as far north and south as it goes, the solstices.
             \n\nThe instrument computes the Sun for local noon on a date, at a
             latitude you choose, from the Sky Lab kernel. It is a model, not a
             measurement. The upper plot is the Sun's noon altitude through the
             year; the lower one is the length of the day.`,
      tool: SEA({ lat: 40, day: 78, tilt: 23.44 }),
    },
    {
      sid: 'predict-noon-height',
      type: 'predict',
      reveal: 'highest-and-lowest-noon',
      title: 'Predict the noon Sun',
      body: `At latitude 40° north, about the latitude of Madrid or New
             York, think about the Sun at noon in June and in December.`,
      prompt:
        'The Sun’s noon altitude in June compared with December is&hellip;',
      options: [
        'about the same: the seasons come from the distance to the Sun',
        'higher in June, by about 47 degrees',
        'higher in June, by about 10 degrees',
        'higher in December',
      ],
      answer: 1,
      hints: [
        'The Sun’s declination swings between plus and minus the obliquity.',
      ],
      because:
        'Higher in June by about 47 degrees: twice the obliquity. The next step measures it.',
      tool: SEA({ lat: 40, day: 171, tilt: 23.44 }),
    },
    {
      sid: 'highest-and-lowest-noon',
      type: 'measure',
      title: 'The highest and the lowest noon Sun',
      body: `At latitude 40°, move the date slider through the year and watch the
             Sun&rsquo;s altitude at noon. Find the date when it is highest and the
             date when it is lowest, and take the altitude at each.`,
      fields: [
        {
          id: 'hi',
          label: 'Highest noon Sun',
          unit: 'deg',
          source: { tool: 'noonAlt' },
        },
        {
          id: 'lo',
          label: 'Lowest noon Sun',
          unit: 'deg',
          source: { tool: 'noonAlt' },
        },
        {
          id: 'range',
          label: 'Highest minus lowest',
          unit: 'deg',
          decimals: 1,
          compute: v => v.hi - v.lo,
        },
      ],
      validate: (v, _ctx, got = {}) => {
        if (![v.hi, v.lo].every(Number.isFinite)) return null;
        const day = id => got[id]?.s?.day;
        const lat = id => got[id]?.s?.lat;
        if (v.hi < v.lo) {
          return {
            level: 'error',
            message:
              'The highest noon Sun is the larger altitude and the lowest the smaller one: the two readings are the wrong way round.',
          };
        }
        if (
          (Number.isFinite(lat('hi')) && lat('hi') !== 40) ||
          (Number.isFinite(lat('lo')) && lat('lo') !== 40)
        ) {
          return {
            level: 'warn',
            message:
              'A reading was taken at another latitude than 40°. Set the latitude back, then find the highest and lowest noon Sun again.',
          };
        }
        // A date counts when the noon altitude there is within half a degree of the year's extreme: about 12 days either side of a solstice.
        const nearHigh = d => d >= 159 && d <= 183;
        const nearLow = d => d >= 343 || d <= 0;
        if (v.hi > 73.9 || v.lo < 26.1) {
          return {
            level: 'error',
            message:
              'The noon Sun at this latitude never gets that far. Take the reading from the row for the Sun’s altitude at noon, not from another row or a slider.',
          };
        }
        const hiOk =
          v.hi >= 72.9 && (!Number.isFinite(day('hi')) || nearHigh(day('hi')));
        const loOk =
          v.lo <= 27.1 && (!Number.isFinite(day('lo')) || nearLow(day('lo')));
        if (hiOk && loOk) {
          return {
            level: 'ok',
            message:
              'About 73° at the highest and 27° at the lowest: a range near 47°, twice the 23.4° obliquity. The highest noon Sun is at the June solstice and the lowest at the December one; half way between, at the equinoxes, the noon Sun is 90° minus the latitude.',
          };
        }
        return {
          level: 'error',
          message: !hiOk
            ? 'The altitude is still rising a little further along: there is a date where the noon Sun stands higher than the one you took. Keep moving the date slider.'
            : 'The altitude is still falling a little further along: there is a date where the noon Sun stands lower than the one you took. Keep moving the date slider.',
        };
      },
      tool: SEA({ lat: 40, day: 78, tilt: 23.44 }),
    },
    {
      sid: 'predict-the-tilt',
      type: 'predict',
      reveal: 'set-the-tilt',
      title: 'Predict a smaller tilt',
      body: `At latitude 40° on the June solstice the noon Sun stands at the altitude
             you measured. Do not move the tilt slider yet.`,
      prompt:
        'With the tilt only 10° instead of 23.4°, the noon Sun would be&hellip;',
      options: [
        'the same: the noon altitude depends only on the latitude',
        'lower, by about 13 degrees',
        'lower, by about 40 degrees',
        'higher, by about 13 degrees',
      ],
      answer: 1,
      hints: [
        'At the June solstice the Sun’s declination is as large as the tilt allows.',
      ],
      because:
        'Lower by about 13 degrees: at the June solstice the Sun’s declination equals the tilt, and the noon altitude is the equinox value plus the declination. The next step tests it.',
      tool: SEA({ lat: 40, day: 171, tilt: 23.44 }),
    },
    {
      sid: 'set-the-tilt',
      type: 'measure',
      title: 'Set the tilt',
      body: `Choose a tilt other than the real one and set the tilt slider to it.
             Hold the latitude and the date where they are. Read the Sun&rsquo;s
             altitude at noon and the length of the day.`,
      fields: [
        { id: 'tilt', label: 'The tilt you set', unit: 'deg' },
        {
          id: 'alt',
          label: 'Noon altitude',
          unit: 'deg',
          source: { tool: 'noonAlt' },
        },
        {
          id: 'len',
          label: 'Length of the day',
          unit: 'h',
          source: { tool: 'dayLen' },
        },
      ],
      validate: (v, _ctx, got = {}) => {
        if (![v.tilt, v.alt, v.len].every(Number.isFinite)) return null;
        const s = got.alt?.s;
        const sl = got.len?.s;
        if (Math.abs(v.tilt - 23.44) < 1) {
          return {
            level: 'warn',
            message:
              'That is the real tilt, so nothing has changed. Choose another tilt and set the slider to it first.',
          };
        }
        if (
          (s && (s.lat !== 40 || s.day !== 171)) ||
          (sl && (sl.lat !== 40 || sl.day !== 171)) ||
          (s && sl && s.tilt !== sl.tilt)
        ) {
          return {
            level: 'warn',
            message:
              'A reading was taken with the latitude, the date or the tilt different from the others. Change only the tilt, take both readings at the one setting, and keep the latitude and the date where the step began.',
          };
        }
        if (s && Math.abs(s.tilt - v.tilt) > 0.05) {
          return {
            level: 'warn',
            message:
              'The tilt you typed is not the one the slider was at when you took the altitude.',
          };
        }
        if (Math.abs(v.alt - (90 - Math.abs(40 - v.tilt))) > 0.6) {
          return {
            level: 'error',
            message:
              'The noon altitude does not fit this tilt at 40° on the June solstice. Take the altitude again with the slider at the tilt you typed.',
          };
        }
        return {
          level: 'ok',
          message:
            'The noon altitude moved with the tilt, one degree for one degree, and so did the day length, while the latitude and the date stayed put: the tilt alone sets how far the Sun can climb. With the real tilt the noon altitude is 73.4°.',
        };
      },
      tool: SEA({ lat: 40, day: 171, tilt: 23.44 }),
    },
    {
      sid: 'three-day-lengths',
      type: 'measure',
      title: 'Three day lengths',
      body: `Go back to the real tilt and the June solstice. Set the latitude to
             0°, 40° and 65° in turn and read the length of the day.`,
      fields: [
        {
          id: 'h0',
          label: 'Day length at latitude 0°',
          unit: 'h',
          want: '12.1',
        },
        {
          id: 'h40',
          label: 'Day length at latitude 40°',
          unit: 'h',
          want: '15.0',
        },
        {
          id: 'h65',
          label: 'Day length at latitude 65°',
          unit: 'h',
          want: '22.0',
        },
      ],
      validate: v => {
        if (![v.h0, v.h40, v.h65].every(Number.isFinite)) return null;
        const ok = (x, want) => Math.abs(x - want) <= 0.15;
        if (ok(v.h0, 12.1) && ok(v.h40, 15.0) && ok(v.h65, 22.0)) {
          return {
            level: 'ok',
            message:
              'The day at the equator is always about 12 hours; the higher the latitude the longer the June day, until the Sun stops setting at the Arctic Circle.',
          };
        }
        return {
          level: 'error',
          message:
            'Use the June solstice preset, then read the “Length of the day” row at each latitude.',
        };
      },
      tool: SEA({ lat: 0, day: 171, tilt: 23.44 }),
    },
    {
      sid: 'distance-is-not-it',
      type: 'question',
      kind: 'choice',
      title: 'The distance trap',
      body: `Read the Sun's distance in the instrument for the June solstice and
             for the December solstice.`,
      prompt:
        'The distance changes by a few percent between the two dates. Why is June warm in the northern hemisphere?',
      options: [
        'The Sun is higher and the day longer, and that outweighs the small change in distance',
        'The distance readout is wrong',
        'The Earth is closer to the Sun in June',
        'The Sun gives off more light in June',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'closer-is-summer',
          option: 2,
          say: 'Compare the distance row on the two dates: the Earth is farther from the Sun at the June solstice, and the southern hemisphere is in winter then.',
        },
      ],
      hints: [
        'Compare how much the distance changes with how much the noon altitude changes.',
      ],
      because:
        'The distance changes by only 3 percent between the two dates, and the sunlight by about 7 percent. The noon altitude changes by 47° and the day by 6 hours at this latitude, which changes the sunlight reaching a square meter of ground far more. And the southern hemisphere has winter in June.',
      tool: SEA({ lat: 40, day: 171, tilt: 23.44 }),
    },
    {
      sid: 'equinox-longitude',
      type: 'question',
      kind: 'numeric',
      title: 'Where on the ecliptic',
      body: `Use the September equinox preset and read the Sun's ecliptic
             longitude, the angle along the ecliptic from the March equinox.`,
      prompt: 'The Sun’s ecliptic longitude at the September equinox',
      unit: 'deg',
      answer: 180,
      tolerance: 3,
      hints: ['The March equinox is 0° and the June solstice is 90°.'],
      worked: 'Half way round the ecliptic from the March equinox: 180°.',
      feedback: {
        close:
          'Close. The September equinox is half a circle past the March one.',
        'wrong-order-of-magnitude':
          'An ecliptic longitude is between 0° and 360°.',
        off: 'The equinoxes are half a circle apart; each solstice is a quarter circle from both.',
      },
      tool: SEA({ lat: 40, day: 264, tilt: 23.44 }),
    },
    {
      sid: 'one-sentence',
      type: 'question',
      kind: 'short',
      rubric:
        'Full credit for saying that with no tilt the Sun would stay on the celestial equator all year, so its noon altitude and the length of the day would not change, and there would be no seasons; and that the tilt makes the Sun’s declination swing, which changes both the height of the Sun and the length of the day. Credit an answer that names both effects. Do not credit one that attributes the seasons to the distance.',
      title: 'In your own words',
      body: `Press the No tilt preset and step through the year.`,
      prompt:
        'What would the seasons be like with no tilt, and what does the tilt do?',
      tool: SEA({ lat: 40, day: 171, tilt: 0 }),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `The Sun's declination swings between plus and minus the obliquity,
             23.4°, as it travels the ecliptic. That moves the noon Sun
             through 47° of altitude at 40° north and lengthens the
             June day to 15 hours. The distance to the Sun changes by about 3
             percent and is the wrong place to look. The next investigation
             turns to the Moon.`,
    },
  ],
};

export default THE_SUN_THROUGH_THE_YEAR;
