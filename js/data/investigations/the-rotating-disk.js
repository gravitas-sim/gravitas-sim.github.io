// =============================================================================
// The Rotating Disk
// -----------------------------------------------------------------------------
// Content only, no imports. Every step has a stable `sid` (progressSchema.js).
// The instrument is the galactic family's rotating-disk tool
// (js/galacticWidgets.js, js/galactic/model.js): the Oort constants fitted to
// Gaia proper motions, and the Milky Way's published rotation curve against the
// bulge + disk + halo model of the galactic kernel. Expected values are checked
// by tests/galacticInvestigations.test.js (tools/authoring/galacticModels.mjs).
//
// The instrument's own picture is the picture: the canvas behind it is quiet,
// and the first two steps show no instrument at all, so the shape of the
// proper motions is not on the screen when the student predicts it.
// =============================================================================

const RD = (values = {}) => ({ id: 'rotating-disk', values });

const THE_ROTATING_DISK = {
  id: 'the-rotating-disk',
  thumbnail: 'images/investigations/the-rotating-disk.webp',
  title: 'The Rotating Disk',
  subtitle:
    'The Oort constants and the Milky Way’s rotation curve, from data, then a mass model',
  duration: '25-40 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 25, section: '25.3' },
  courseLevel: 'majors',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'algebra',
  prerequisites: ['the-suns-motion'],
  tags: ['galaxies', 'observing'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'predict-the-shape': {
      to: 'predict-the-wave',
      release: '3.1',
      was: {
        en: 'Predict the shape the binned proper motions make along the Galactic plane, with the instrument on screen.',
        es: 'Predecir la forma que hacen los movimientos propios agrupados a lo largo del plano galáctico, con el instrumento a la vista.',
      },
    },
    'speed-at-the-sun': {
      to: 'what-v0-needs',
      release: '3.1',
      was: {
        en: 'Read the Sun’s circular speed, (A − B) × 8.3 kpc, from the list.',
        es: 'Leer la rapidez circular del Sol, (A − B) × 8,3 kpc, de la lista.',
      },
    },
    'fit-with-a-halo': {
      to: 'read-the-halo-fit',
      release: '3.1',
      was: {
        en: 'Choose the best fit with a halo and read the reduced χ² and the halo’s far speed.',
        es: 'Elegir el mejor ajuste con halo y leer el χ² reducido y la rapidez lejana del halo.',
      },
    },
    'v0-by-hand': {
      to: 'what-v0-needs',
      release: '3.1',
      was: {
        en: 'Multiply A − B, 29.71 km/s/kpc, by 8.3 kpc to get the circular speed at the Sun.',
        es: 'Multiplicar A − B, 29,71 km/s/kpc, por 8,3 kpc para obtener la rapidez circular en el Sol.',
      },
    },
    'enclosed-mass': {
      to: 'mass-at-two-radii',
      release: '3.1',
      was: {
        en: 'Work out the mass inside 8.3 kpc from v = 244 km/s, as v² r ÷ G.',
        es: 'Calcular la masa dentro de 8,3 kpc a partir de v = 244 km/s, como v² r ÷ G.',
      },
    },
    'halo-share': {
      to: 'halo-share-two-disks',
      release: '3.1',
      was: {
        en: 'Work out the halo’s share of v² at 8.3 kpc from the halo’s speed, 178.3, and the total, 270.3 km/s.',
        es: 'Calcular la parte del halo en v² a 8,3 kpc a partir de la rapidez del halo, 178,3, y el total, 270,3 km/s.',
      },
    },
  },
  objectives: [
    'Measure the Oort constants A and B from the proper motions of nearby stars, with uncertainties',
    'Say what A − B means and turn it into the Sun’s circular speed',
    'Compare the Milky Way’s measured rotation curve with the curve its stars and gas alone would make',
    'Add a halo, read how much better the fit becomes, and say what that fit does and does not show',
    'State the assumptions in the model: the bounds on the disk and the distance and speed of the Sun',
  ],
  steps: [
    {
      sid: 'a-wave-in-the-proper-motions',
      type: 'read',
      title: 'The Galaxy’s rotation, in nearby stars',
      body: `How does the Galaxy rotate, and can nearby stars tell us? The Sun and
             the stars near it circle the Galactic center, but not at one common
             speed: stars nearer the center go around faster. Seen from the Sun,
             that makes nearby stars drift across the sky in a pattern that
             depends on <strong>Galactic longitude</strong>, the direction you
             look along the Galaxy’s plane. Two numbers, the <strong>Oort
             constants A and B</strong>, describe it.
             \n\nThe instrument holds the proper motions of 1,570 Gaia stars,
             along the plane, binned in 12 intervals of longitude, in km/s per
             kiloparsec, with the Sun’s own motion taken out. Stars off the plane
             are corrected by cos&nbsp;b, the distance within the plane over the
             distance. Before you see it, you will predict what shape the bins
             make as you go once around.`,
    },
    {
      sid: 'predict-the-wave',
      type: 'predict',
      reveal: 'measure-a-and-b',
      title: 'What shape?',
      body: `Going once around the Galaxy’s plane, from longitude 0° to 360°,
             think about the binned proper motions along the plane. The
             instrument arrives in the next step, with the answer.`,
      prompt: 'The binned proper motions along the plane will make&hellip;',
      options: [
        'a double wave: two highs and two lows in one turn',
        'a single wave: one high and one low',
        'a flat line, because every star moves alike',
        'random scatter with no pattern',
      ],
      answer: 0,
      hints: [
        'Think of two stars on opposite sides of the Sun, at longitudes l and l + 180°: what does the Galaxy’s rotation do to each?',
      ],
      because:
        'A double wave. Differential rotation produces a pattern in which longitudes 180° apart match (the stars at l and l + 180° move the same way along the plane), so the curve repeats twice in a turn: A cos 2l plus a constant B.',
    },
    {
      sid: 'measure-a-and-b',
      type: 'measure',
      title: 'Measure A and B',
      body: `The fit is the curve in the picture: <strong>A</strong> sets the
             height of the double wave and <strong>B</strong> where it is
             centered. The instrument opens with every star counted alike. Switch
             <strong>Oort fit weights the stars</strong> between its two
             settings and compare the curve with the binned points in each. Take
             <strong>Oort A</strong> and <strong>Oort B</strong> from the setting
             whose curve you trust.`,
      fields: [
        {
          id: 'A',
          label: 'Oort A',
          unit: 'km/s/kpc',
          want: '14.5',
          tolerance: 1,
          source: { tool: 'A' },
          misconceptions: [
            {
              id: 'countedAlike',
              when: { setting: { weight: 1 } },
              say: 'That is the fit with every star counted alike. Compare the curve with the points in both settings: which one follows them, with the smaller error bars? Take A and B from that one.',
            },
          ],
        },
        {
          id: 'B',
          label: 'Oort B',
          unit: 'km/s/kpc',
          want: '-15.2',
          tolerance: 1,
          source: { tool: 'B' },
          misconceptions: [
            {
              id: 'countedAlike',
              when: { setting: { weight: 1 } },
              say: 'That is the fit with every star counted alike. Compare the curve with the points in both settings, and take B from the one that follows them.',
            },
          ],
        },
      ],
      validate: v => {
        if (![v.A, v.B].every(Number.isFinite)) return null;
        if (Math.abs(v.A - 14.5) <= 1 && Math.abs(v.B - -15.2) <= 1) {
          return {
            level: 'ok',
            message:
              'A is positive and B negative, each with an uncertainty of a couple of km/s/kpc. The published values (Bovy 2017) are 15.3 and −11.9: A is 0.3 of its uncertainty from that and B 1.8. The older stars lag the circular motion, which a synthetic test showed can shift A by about 2 km/s/kpc, so these are the constants of this sample’s own motion, not guaranteed to equal the circular-orbit ones inside the interval.',
          };
        }
        return {
          level: 'error',
          message:
            'Switch “Oort fit weights the stars” between its two settings, compare the curve with the binned points in each, then take the rows “Oort A” and “Oort B” from the setting whose curve follows them.',
        };
      },
      tool: {
        ...RD({ view: 0, weight: 0 }),
        start: { view: 0, weight: 1 },
      },
    },
    {
      sid: 'why-weight-by-distance',
      type: 'question',
      kind: 'choice',
      title: 'Why weight the stars?',
      body: `Counting all stars alike gave different A and B from weighting them by
             distance, and much larger uncertainties.`,
      prompt: 'Why does an unweighted fit fail?',
      options: [
        'A star’s speed scatter becomes a scatter in these units proportional to its parallax, so the nearest stars are the noisiest and dominate',
        'The nearest stars are the most distant ones',
        'Gaia’s nearby stars have no radial velocities',
        'Stars of all distances move alike, so weighting changes nothing',
      ],
      answer: 0,
      hints: [
        'The quantity is a speed divided by a distance: what does a fixed speed scatter do at small distance?',
      ],
      because:
        'The units are km/s per kpc, speed ÷ distance. A given random speed (a few km/s) becomes a bigger number the closer the star is, so near stars scatter most in this quantity. Weighting by 1 ÷ parallax² gives each star the weight its scatter deserves.',
      tool: RD({ view: 0, weight: 1 }),
    },
    {
      sid: 'what-v0-needs',
      type: 'question',
      kind: 'choice',
      title: 'From A and B to a speed',
      body: `A − B is the angular speed of a circular orbit at the Sun, in km/s per
             kpc: the list gives it, from your A and B. To turn it into the
             Sun’s circular speed, you need one more thing.`,
      prompt: 'What else does the Sun’s circular speed need?',
      options: [
        'The Sun’s distance from the Galactic center, which is assumed here and not measured',
        'The Sun’s mass',
        'The radial velocities of the stars',
        'Nothing: A − B is already a speed',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'already-a-speed',
          option: 3,
          say: 'Check the unit: A − B is in km/s per kpc, an angular speed. A speed is in km/s.',
        },
      ],
      hints: ['Compare the unit of A − B with the unit of a speed.'],
      because:
        'The distance. An angular speed times a distance is a speed: (A − B) × 8.3 kpc is about 247 km/s, with an uncertainty of about 26 km/s. It agrees with the rotation curve’s 244 km/s inside that, from completely different data (proper motions, not Doppler shifts). The 8.3 kpc is an assumption, so the speed is only as good as it.',
      tool: RD({ view: 0, weight: 0 }),
    },
    {
      sid: 'the-rotation-curve',
      type: 'read',
      title: 'The whole curve',
      body: `The Oort constants say how the Galaxy rotates here. How does it
             rotate everywhere? The points are the Milky Way’s
             <strong>circular speed</strong> from the center out to about 19 kpc
             (the fit uses the 15 points between 2.6 and 18.6 kpc), from
             Bhattacharjee, Chaudhury and Kundu (2014), who combined many
             tracers. It assumes the Sun is at 8.3 kpc moving at 244 km/s
             (their paper tabulates two other sets). The curves are a model: a
             bulge and disk (green dashes), a halo (orange dots) and their
             total (blue). Four sliders set it: the disk’s mass and scale
             length, and the halo’s speed and core radius. They start at a
             guess, which fits poorly.`,
      tool: RD({ view: 1, fit: 0, mdisk: 10.7, rd: 2.6, vh: 150, rc: 8 }),
    },
    {
      sid: 'predict-stars-alone',
      type: 'predict',
      reveal: 'fit-stars-only',
      title: 'Stars and gas alone',
      body: `You will try a fit with only a bulge and a disk, no halo, by hand and
             then let the instrument find the best one, with the disk’s mass
             bounded by what the Galaxy’s stars can plausibly be (8 × 10<sup>10</sup>
             solar masses at most). Do not choose the instrument’s best fit yet.`,
      prompt: 'Past about 10 kpc, the best stars-only curve will&hellip;',
      options: [
        'fall away, short of the measured points',
        'stay flat, matching the measured points',
        'keep rising, above the measured points',
        'be impossible to draw',
      ],
      answer: 0,
      hints: [
        'In a Solar System, where the mass is at the center, speeds fall with distance. A disk is similar far outside it.',
      ],
      because:
        'It falls away. Beyond where most of the stars and gas are, the speed that their mass supports drops with distance, as in the Solar System. The measured points stay flat, which is what the next steps quantify.',
      tool: RD({ view: 1, fit: 0 }),
    },
    {
      sid: 'fit-by-hand',
      type: 'measure',
      title: 'A stars-only fit by hand',
      body: `Set <strong>Model parameters</strong> to <strong>from my sliders</strong>
             and <strong>Halo speed, far out</strong> to 0: a stars-only model has
             no halo. Then move <strong>Disk mass</strong> and <strong>Disk scale
             length</strong> to bring the blue curve as close to the points as
             you can. The disk may not be heavier than the stars can supply, 8
             × 10<sup>10</sup> solar masses, which is about 10<sup>10.9</sup> on
             the mass slider. When you stop, take the <strong>reduced χ²</strong>
             (χ² per degree of freedom: about 1 is a fit as good as the errors)
             and the <strong>disk mass</strong>.`,
      fields: [
        {
          id: 'hand',
          label: 'Reduced χ² of your fit',
          unit: '',
          want: '60',
          source: { tool: 'reduced' },
          misconceptions: [
            {
              id: 'haloLeftOn',
              when: { setting: { vh: { min: 1 } } },
              say: 'A halo speed above 0 puts a halo in the model. For a stars-only fit, set Halo speed, far out to 0 and fit again.',
            },
          ],
        },
        {
          id: 'handDisc',
          label: 'Disk mass, in 10¹⁰ solar masses',
          unit: '',
          want: '8',
          source: { tool: 'disc' },
          misconceptions: [
            {
              id: 'diskTooHeavy',
              when: { setting: { mdisk: { min: 10.92 } } },
              say: 'That disk is heavier than the stars can supply. Lower the disk mass to 10^10.9 or less and fit again.',
            },
          ],
        },
      ],
      validate: (v, ctx, rd) => {
        if (![v.hand, v.handDisc].every(Number.isFinite)) return null;
        if (v.handDisc <= 0 || v.hand <= 0)
          return {
            level: 'error',
            message:
              'A disk has a mass above zero, and a reduced χ² is never below zero. Take both readings from the panel again.',
          };
        if (rd?.hand?.s && rd.hand.s.vh > 0)
          return {
            level: 'error',
            message:
              'A halo speed above 0 puts a halo in the model. For a stars-only fit, set Halo speed, far out to 0 and fit again.',
          };
        if (v.handDisc > 8.05)
          return {
            level: 'error',
            message:
              'That disk is heavier than the stars can supply, 8 in these units. Lower the disk mass and fit again.',
          };
        if (v.hand < 48)
          return {
            level: 'error',
            message:
              'A stars-only fit this good would need either a halo or a disk heavier than the bound. Check the halo speed and the disk mass you set.',
          };
        if (v.hand > 140)
          return {
            level: 'error',
            message:
              'That is no better than the starting guess. With the halo speed at 0, move the disk mass and the disk scale length to bring the curve toward the points.',
          };
        return {
          level: 'ok',
          message:
            'You brought the fit down by hand, and the reduced χ² is still far above 1: with no halo and a bounded disk these two sliders cannot make the curve follow the points. The next steps let the instrument search for the best one.',
        };
      },
      tool: {
        ...RD({ view: 1, fit: 0, vh: 0 }),
        start: { view: 1, fit: 0, mdisk: 10.7, rd: 2.6, vh: 150, rc: 8 },
      },
    },
    {
      sid: 'fit-stars-only',
      type: 'measure',
      evidence: [{ step: 'fit-by-hand', field: 'hand' }],
      compare:
        'Your own best stars-only fit is the number to hold against the instrument’s: if the instrument’s best is not much lower than yours, the limit is the model and not your sliders.',
      title: 'Best fit, stars only',
      body: `Set <strong>Model parameters</strong> to
             <strong>best fit, stars only (no halo)</strong>. Take the reduced
             χ² (χ² per degree of freedom: about 1 is a fit as good as the
             errors) and the disk mass.`,
      fields: [
        {
          id: 'reduced',
          label: 'Reduced χ²',
          unit: '',
          want: '50',
          source: { tool: 'reduced' },
        },
        {
          id: 'disc',
          label: 'Disk mass, in 10¹⁰ solar masses',
          unit: '',
          want: '8',
          source: { tool: 'disc' },
        },
      ],
      validate: (v, ctx, rd) => {
        if (![v.reduced, v.disc].every(Number.isFinite)) return null;
        if (rd?.reduced?.s && rd.reduced.s.fit !== 2)
          return {
            level: 'error',
            message:
              'That reading was not taken from the stars-only best fit. Choose “best fit, stars only (no halo)” under Model parameters and take the reading again.',
          };
        if (Math.abs(v.reduced - 50) <= 5 && Math.abs(v.disc - 8) <= 0.3) {
          return {
            level: 'ok',
            message:
              'A reduced χ² of 50 is a fit that is wrong by far more than the errors, and the disk is pressed against the 8 × 10¹⁰ solar-mass bound: the fit would take more if allowed. Stars and gas alone do not make this curve.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose “best fit, stars only (no halo)”, then take “Reduced χ²” and “Disk mass” (in units of 10¹⁰).',
        };
      },
      tool: {
        ...RD({ view: 1, fit: 2 }),
        start: { view: 1, fit: 0 },
      },
    },
    {
      sid: 'read-the-halo-fit',
      type: 'measure',
      title: 'Add a halo',
      body: `Now choose <strong>best fit, with a halo</strong>. Take the reduced
             χ², the halo’s speed far out, and the total speed at 8.3 kpc, the
             Sun’s distance, from the row “At 8.3 kpc”.`,
      fields: [
        {
          id: 'reduced',
          label: 'Reduced χ²',
          unit: '',
          want: '4.8',
          source: { tool: 'reduced' },
        },
        {
          id: 'halo',
          label: 'Halo speed, far out',
          unit: 'km/s',
          want: '250',
          source: { tool: 'halo' },
        },
        {
          id: 'atSun',
          label: 'Total speed the model gives at 8.3 kpc',
          unit: 'km/s',
          want: '270',
          source: { tool: 'atSun' },
        },
        {
          id: 'excess',
          label:
            'That speed minus the 244 km/s adopted for the Sun, worked out by the page',
          unit: 'km/s',
          compute: v => v.atSun - 244,
          decimals: 1,
        },
      ],
      validate: (v, ctx, rd) => {
        if (![v.reduced, v.halo, v.atSun].every(Number.isFinite)) return null;
        if (rd?.reduced?.s && rd.reduced.s.fit !== 1)
          return {
            level: 'error',
            message:
              'That reading was not taken from the best fit with a halo. Choose “best fit, with a halo” under Model parameters and take the readings again.',
          };
        if (
          Math.abs(v.reduced - 4.79) <= 0.5 &&
          Math.abs(v.halo - 254) <= 10 &&
          Math.abs(v.atSun - 270) <= 5
        ) {
          return {
            level: 'ok',
            message:
              'The reduced χ² is far below the stars-only value, with a halo that carries about 250 km/s far out. It is still well above 1: the model is simple (a point bulge, one disk, one halo shape) and the points are combined from different tracers. A good fit shows a halo is enough, not that it is the only possibility.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose “best fit, with a halo”, then take “Reduced χ²”, “Halo speed, far out” and the total in the row “At 8.3 kpc”.',
        };
      },
      tool: {
        ...RD({ view: 1, fit: 1 }),
        start: { view: 1, fit: 0 },
      },
    },
    {
      sid: 'is-the-halo-fit-good',
      type: 'question',
      kind: 'choice',
      title: 'Is the halo fit good enough?',
      body: `A reduced χ² of about 1 is a fit as good as the errors. You have the
             stars-only value and the halo value in your readings.`,
      prompt: 'What does the halo fit’s reduced χ² say?',
      options: [
        'The fit is much better than stars only but not as good as the errors: the model still leaves something out',
        'The fit is good: a halo explains the curve completely',
        'The fit is no better than stars only, because the value is still above 1',
        'The fit is as good as the errors, so the halo has exactly this form',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'good-fit',
          option: 1,
          say: 'A fit that explains the points completely would have a reduced χ² near 1. Compare your halo value with 1.',
        },
        {
          id: 'above-one-is-no-better',
          option: 2,
          say: 'Compare your two readings with each other, not only with 1: the halo value is far below the stars-only one.',
        },
      ],
      hints: [
        'Compare your two reduced χ² values with each other, then with 1.',
      ],
      because:
        'Much better, not as good as the errors. The halo does most of the work of fitting the curve, and the remaining gap says the simple model (a point bulge, one disk, one halo shape) or the assumed distance and speed of the Sun leave something out. Your page-worked difference at 8.3 kpc is part of that: the model’s speed at the Sun runs above the 244 km/s adopted for it.',
      tool: RD({ view: 1, fit: 1 }),
    },
    {
      sid: 'where-the-halo-matters',
      type: 'question',
      kind: 'choice',
      title: 'Where the halo matters',
      body: `With the halo fit, read the row for the speed at 8.3 kpc (the
             Sun): it splits the speed into stars and gas, and halo. Compare
             with the plot far out, at 20 kpc.`,
      prompt: 'Which statement fits the model?',
      options: [
        'At the Sun the stars and gas contribute more than the halo; far out the halo does',
        'The halo contributes more everywhere',
        'The halo contributes nothing at the Sun',
        'The stars and gas contribute more everywhere',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'halo-everywhere',
          option: 1,
          say: 'Look at the row for 8.3 kpc: the stars-and-gas number is the larger one there. The halo takes over past the disk.',
        },
      ],
      hints: [
        'Compare the two numbers in the 8.3 kpc row, then compare the green and orange curves at 20 kpc.',
      ],
      because:
        'At 8.3 kpc stars and gas give about 203 km/s against the halo’s 178, the larger part but not all, a total of 270, above the 244 assumed for the Sun. At 20 kpc the disk has fallen and the halo is the bigger one. The halo is a large part of the force here and most of it far out.',
      tool: RD({ view: 1, fit: 1 }),
    },
    {
      sid: 'say-what-it-assumes',
      type: 'question',
      kind: 'short',
      rubric:
        'Full credit for naming at least two assumptions and saying what each does: the disk’s mass is bounded (without a bound a disk alone could fit the curve and the fit would not show a halo is needed); the Sun’s distance (8.3 kpc) and speed (244 km/s) are assumed and a different pair changes the curve; the model shapes (a point bulge, an exponential disk, one halo form) are simple. Credit saying the fit shows a halo is enough, not that it exists in that form. Credit saying which assumption the student would change first, with a reason, and noticing that the fitted speed at the Sun (the row for 8.3 kpc, about 270 km/s) is above the 244 km/s adopted for it, so the model and the adopted pair disagree. Do not credit an answer that says only that the fit proves dark matter.',
      title: 'What the fit assumes',
      body: `The reduced χ² fell from the stars-only value to the halo value you
             took. That is a comparison of models, not a measurement of a halo.
             The model’s speed at the Sun is also not quite the 244 km/s adopted
             for it.`,
      prompt:
        'Name two assumptions in the stars-only versus halo comparison and say what depends on each. Then say which you would change first, and what the model’s speed at the Sun, against the 244 km/s adopted for it, suggests about it.',
      tool: RD({ view: 1, fit: 1 }),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `You asked how the Galaxy rotates and whether stars can tell us.
             Nearby stars’ proper motions make a double wave in longitude, whose
             height and center are the Oort constants: A about 14.5 and B about
             −15.2&nbsp;km/s/kpc, so the Sun’s circular speed is about
             247&nbsp;km/s. The measured rotation curve stays roughly flat out
             to about 19&nbsp;kpc, the last of its points; a bulge and disk,
             bounded in mass, fit it badly (reduced χ² of 50) however you set
             them, and adding a halo cuts it ten times, to 4.8, still well above
             1. That shows a halo is enough within a simple model with stated
             assumptions: the disk’s bound, and the Sun’s distance and speed, which
             the fitted speed at the Sun overshoots. The Missing Mass uses the same
             curve.`,
      tool: RD({ view: 1, fit: 1 }),
    },
  ],
};

export default THE_ROTATING_DISK;
