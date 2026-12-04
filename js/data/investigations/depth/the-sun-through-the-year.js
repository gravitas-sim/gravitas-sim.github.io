// =============================================================================
// The Sun Through the Year, deeper (Prompt 89, revised in Prompt 376)
// -----------------------------------------------------------------------------
// Quantitative computes the sunlight from the radiation kernel's solar
// constant, then isolates the distance by taking the tilt away; advanced
// compares a high latitude with the equator.
// =============================================================================

export default {
  id: 'the-sun-through-the-year',
  retired: {
    'distance-in-percent': {
      to: 'distance-alone',
      release: '3.1',
      was: {
        en: 'Sunlight falls as 1/R². With the Sun 1.0163 au away on the June solstice and 0.9838 au on the December solstice, by what percent is the sunlight stronger in December than in June, from distance alone?',
        es: 'La luz solar cae como 1/R². Con el Sol a 1,0163 UA en el solsticio de junio y a 0,9838 UA en el de diciembre, ¿en qué porcentaje es más fuerte la luz solar en diciembre que en junio, solo por la distancia?',
      },
    },
  },
  steps: [
    {
      sid: 'daily-sunlight',
      decides:
        'which two dates to read, and whether the ratio of the two readings is more than the noon heights alone would give',
      after: 'three-day-lengths',
      depth: 'quantitative',
      type: 'measure',
      title: 'Sunlight on a square meter',
      body: `The daily mean sunlight at the top of the atmosphere on a
             horizontal square meter is S₀/π × (1/R²)
             × (H sinφ sinδ + cosφ cosδ sin&nbsp;H),
             where S₀ is the solar constant from the radiation kernel's
             Sun, 1,361&nbsp;W/m², R the distance in au and H the
             half-day arc. The instrument evaluates it. At latitude 40°,
             read it at the two solstices.`,
      fields: [
        { id: 'jun', label: 'June solstice', unit: '', want: '483' },
        { id: 'dec', label: 'December solstice', unit: '', want: '156' },
        {
          id: 'ratio',
          label: 'June divided by December',
          unit: '',
          decimals: 1,
          compute: v => v.jun / v.dec,
        },
      ],
      validate: v => {
        if (![v.jun, v.dec].every(Number.isFinite)) return null;
        const ok = (x, want) => Math.abs(x - want) <= 6;
        if (ok(v.jun, 483) && ok(v.dec, 156)) {
          return {
            level: 'ok',
            message:
              'Three times as much sunlight in June as in December at this latitude, from the height of the Sun and the length of the day together.',
          };
        }
        return {
          level: 'error',
          message:
            'Set the latitude to 40° and read the daily mean sunlight row at each solstice.',
        };
      },
      tool: { id: 'sky-seasons', values: { lat: 40, day: 171, tilt: 23.44 } },
    },
    {
      sid: 'distance-alone',
      decides:
        'which January and July dates to read with the tilt taken away, so that the distance is the only thing that changes',
      after: 'daily-sunlight',
      depth: 'quantitative',
      type: 'measure',
      title: 'What the distance does on its own',
      body: `Set the tilt to 0, so that the Sun stays on the celestial equator and
             the height of the Sun and the length of the day no longer change through
             the year. Choose a date in January and a date in July, and take the
             daily mean sunlight on each. Whatever difference is left is the distance.`,
      fields: [
        {
          id: 'jan',
          label: 'Daily mean sunlight, a January date (W/m²)',
          unit: '',
          source: { tool: 'insol' },
        },
        {
          id: 'jul',
          label: 'Daily mean sunlight, a July date (W/m²)',
          unit: '',
          source: { tool: 'insol' },
        },
        {
          id: 'pct',
          label: 'January stronger than July by',
          unit: '%',
          decimals: 1,
          compute: v => (v.jan / v.jul - 1) * 100,
        },
      ],
      validate: (v, _ctx, got = {}) => {
        if (![v.jan, v.jul].every(Number.isFinite)) return null;
        const a = got.jan?.s;
        const b = got.jul?.s;
        if ((a && a.tilt !== 0) || (b && b.tilt !== 0)) {
          return {
            level: 'warn',
            message:
              'A reading was taken with a tilt, so the height of the Sun and the length of the day are changing as well as the distance. Set the tilt to 0 and take the readings again.',
          };
        }
        if (a && b && a.lat !== b.lat) {
          return {
            level: 'warn',
            message:
              'The two readings are at different latitudes. Hold the latitude where it is and change only the date.',
          };
        }
        if (
          (a && (a.day < 0 || a.day > 30)) ||
          (b && (b.day < 181 || b.day > 211))
        ) {
          return {
            level: 'warn',
            message:
              'One of the dates is not in the month asked for: take one in January and one in July.',
          };
        }
        const ratio = v.jan / v.jul;
        if (ratio >= 1.04 && ratio <= 1.08) {
          return {
            level: 'ok',
            message: `With no tilt the whole difference is distance: about ${Math.round((ratio - 1) * 1000) / 10} percent, January stronger. The Earth is nearest the Sun in early January. At 40° north the tilt changes the same sunlight about threefold between the solstices, so the distance is a small part of the seasons.`,
          };
        }
        return {
          level: 'error',
          message:
            ratio < 1.04
              ? 'The two readings are too close for a January and a July with no tilt. Check that one is a January date and the other a July date, with the tilt at 0.'
              : 'The two readings differ by more than the distance can account for. Check that the tilt is 0, the latitude is the same and the dates are in January and July.',
        };
      },
      tool: { id: 'sky-seasons', values: { lat: 40, day: 171, tilt: 23.44 } },
    },
    {
      sid: 'polar-summer',
      decides:
        'which of the two latitudes to back before reading the instrument, and whether the height of the Sun or the length of the day decides',
      after: 'distance-is-not-it',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'High latitude beats the equator at midsummer',
      body: `At the June solstice, which latitude receives more sunlight over the
             day, 0° or 65°? Choose before you read the daily mean sunlight at each
             latitude in the instrument.`,
      prompt: 'Which receives more sunlight over the day?',
      options: [
        'latitude 65°, where the Sun is low but up for 22 hours',
        'the equator, where the Sun is high at noon',
        'they are equal',
        'neither: there is no sunlight at the top of the atmosphere',
      ],
      answer: 0,
      hints: ['Compare the two numbers in the readout, and the day lengths.'],
      because:
        'Latitude 65° gets about 478 W/m² against the equator’s 385: the Sun is up for 22 hours, and that beats the lower altitude. Over the whole year the equator still receives more, because the polar winter has none.',
      tool: { id: 'sky-seasons', values: { lat: 0, day: 171, tilt: 23.44 } },
    },
  ],
};
