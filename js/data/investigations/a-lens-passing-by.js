// =============================================================================
// A Lens Passing By
// -----------------------------------------------------------------------------
// Content only, no imports (see bending-light.js for the conventions). The
// instrument is the lensing family's "lens-passing" tool (js/lensingWidgets.js
// over js/kernels/lensing): the Paczynski light curve of a point lens crossing
// a star, with finite-source and blending parameters, and a synthetic event
// with noise that the student matches by hand in the core and fits with the
// inference core's fitter in the advanced depth. The numbers a student reads are
// checked against that model by tests/lensingInvestigations.test.js. No
// authentic event light curve ships: its terms of use could not be confirmed
// (DECISION_REGISTER, D-LENS-01), so every curve here is a model or synthetic.
//
// The panel is the subject, so the canvas is quiet. Each step opens the
// instrument away from the state it asks for; the reference curve of the lens
// step is the synthetic event the instrument already carries (its "chi-square
// per point" row scores the student's curve against it).
// =============================================================================

const LM = (values = {}, more = {}) => ({
  id: 'lens-passing',
  values,
  ...more,
});
const TYPICAL = {
  logM: Math.log10(0.3),
  dl: 6,
  v: 200,
  u0: 0.1,
  fs: 1,
  rho: 0,
  data: 0,
};
const OWN = { presets: false };
/** The same event with a mass the slider can reach, for the steps that fold the presets away. */
const GRID = { ...TYPICAL, logM: -0.5 };
const WAS = (to, en, es) => ({ to, release: '3.1', was: { en, es } });

/** A lens reproduces the synthetic event when its chi-square per point is this or less (1 is the noise). */
const FITS = 1.3;

const A_LENS_PASSING_BY = {
  id: 'a-lens-passing-by',
  thumbnail: 'images/investigations/a-lens-passing-by.webp',
  title: 'A Lens Passing By',
  subtitle: 'Microlensing light curves, and what one curve cannot tell you',
  duration: '25-40 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 24, section: null },
  courseLevel: 'majors',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'algebra',
  prerequisites: ['einstein-rings-and-arcs'],
  tags: ['gravity', 'observing', 'stars'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'one-curve-three-lenses': WAS(
      'three-lenses-one-curve',
      'Read the mass that a lens at 2 kpc and 100 km/s, and one at 6 kpc and 300 km/s, would need to make the typical event’s curve.',
      'Leer la masa que necesitaría una lente a 2 kpc y 100 km/s, y otra a 6 kpc y 300 km/s, para hacer la curva del suceso típico.'
    ),
    'a-star-with-a-size': WAS(
      'when-the-star-has-a-size',
      'Load a very close pass with a finite source and read the peak flux over the baseline.',
      'Cargar un paso muy cercano con una fuente de tamaño finito y leer el flujo máximo sobre el nivel base.'
    ),
    'the-crossing-time-by-hand': WAS(
      'two-masses-one-crossing-time',
      'Work out the crossing time of the typical lens from its Einstein radius and speed, and enter it in days.',
      'Calcular el tiempo de cruce de la lente típica a partir de su radio de Einstein y su velocidad, y escribirlo en días.'
    ),
    'fit-the-event-blend-free': WAS(
      'read-both-fits',
      'Read the crossing time of the fit to the synthetic event in which the blend is free.',
      'Leer el tiempo de cruce del ajuste al suceso sintético en el que la mezcla es libre.'
    ),
    'the-wrong-blend': WAS(
      'which-fit-to-believe',
      'Read the chi-square per point of the fit that assumes no blending.',
      'Leer la chi cuadrado por punto del ajuste que supone que no hay mezcla.'
    ),
  },
  objectives: [
    'Say why a star brightens and fades when a lens passes in front of it, and read the peak and the duration of the event',
    'Find the crossing time from a mass, a distance and a speed',
    'Say why a light curve fixes the crossing time but not the mass, the distance and the speed separately',
    'Say what blending and a finite source do to a light curve',
    'Say what the fit to a real-looking event can and cannot recover',
  ],
  steps: [
    {
      sid: 'a-star-brightens',
      type: 'read',
      title: 'A star brightens and fades',
      body: `When a lens passes almost in front of a star, the two
             images are too close together to resolve (a milliarcsecond
             apart), but together they carry more light than the star alone.
             The star <strong>brightens</strong> and fades again as the lens
             moves on, for days or weeks.
             \n\nThe question for this investigation is what a single light
             curve can tell you about the lens that made it. The instrument draws
             the curve: flux over its quiet baseline against time. It depends on
             how close the pass is (<em>u</em><sub>0</sub>, in Einstein radii)
             and on the <strong>crossing time</strong> t<sub>E</sub> the lens
             takes to move one Einstein radius, which in turn depends on the
             lens's mass, distance and speed. You will predict a peak, read it
             off, find lenses that make the same curve, and decide how far to
             trust a fit. This is a <strong>model</strong>: one point lens moving
             in a straight line past one star.`,
      tool: LM({ ...TYPICAL, u0: 0.5 }),
    },
    {
      sid: 'predict-the-peak',
      type: 'predict',
      reveal: 'the-peak',
      title: 'How bright does it get?',
      body: `The curve you see is for a lens that passes the star at 0.5 Einstein
             radii, and the rows that print the peak are hidden. Now think of a
             pass at <strong>0.1</strong> Einstein radii, five times closer. Do
             not change the instrument yet.`,
      prompt: 'At closest approach the star will be about&hellip;',
      options: [
        'ten times brighter',
        'twice as bright',
        'a hundred times brighter',
        'just a few percent brighter',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'same-as-now',
          option: 1,
          say: 'The curve on screen already peaks at about two for a pass at 0.5. A pass five times closer must do more than that.',
        },
        {
          id: 'too-far',
          option: 2,
          say: 'A hundredfold brightening would need a pass much closer than 0.1. Compare how far each pass is from the star in Einstein radii.',
        },
      ],
      hints: [
        'Read the height of the curve on screen for the 0.5 pass, then ask whether a closer pass brightens the star more or less.',
      ],
      because:
        'About ten times. The magnification of a point lens is (u² + 2) ÷ (u √(u² + 4)), which for small u is close to 1 ÷ u: a pass at 0.1 Einstein radii gives 10.',
      tool: LM(
        { ...TYPICAL, u0: 0.5 },
        { withhold: ['peak', 'above', 'near', 'far'] }
      ),
    },
    {
      sid: 'the-peak',
      type: 'measure',
      title: 'The peak',
      body: `Set the closest approach to <strong>0.1</strong> Einstein radii, keeping
             the mass, the distance and the speed, and take the peak flux over the
             baseline.`,
      fields: [
        {
          id: 'peak',
          label: 'Peak flux over baseline',
          unit: '',
          want: '10',
          source: { tool: 'peak' },
          misconceptions: [
            {
              id: 'five-times',
              factor: 0.218,
              say: 'That is the peak of the 0.5 pass you started from. Set the closest approach to 0.1 first, then take the peak.',
            },
          ],
        },
      ],
      tool: LM({ ...GRID, u0: 0.5 }, { ...OWN, rows: ['tE', 'peak'] }),
      validate: v => {
        if (!Number.isFinite(v.peak)) return null;
        if (Math.abs(v.peak - 10.04) <= 0.1) {
          return {
            level: 'ok',
            message:
              'A tenfold brightening, 10.04, for a pass at a tenth of the Einstein radius. A pass at 0.01 Einstein radii would be a hundred times brighter, if the star were a point.',
          };
        }
        return {
          level: 'error',
          message:
            'Set “Closest approach (Einstein radii)” to 0.1 and keep the other controls where they are, then take “Peak flux over baseline”.',
        };
      },
    },
    {
      sid: 'how-long',
      type: 'measure',
      title: 'How long it lasts',
      body: `Load “A typical bulge event”: a lens of 0.3 solar masses, 6
             kiloparsecs away, moving across the line of sight at 200 km/s, in
             front of a star 8 kiloparsecs away. Take the crossing time and how
             long the star is brighter than 1.34 times its baseline.`,
      fields: [
        {
          id: 'tE',
          label: 'Crossing time tE',
          unit: 'd',
          want: '16.6',
          source: { tool: 'tE' },
        },
        {
          id: 'above',
          label: 'Brighter than 1.34',
          unit: 'd',
          want: '33',
          source: { tool: 'above' },
        },
      ],
      tool: LM(
        { logM: 0, dl: 3, v: 400, u0: 0.3, fs: 1, rho: 0, data: 0 },
        { rows: ['thetaE', 'radius', 'tE', 'peak', 'above'] }
      ),
      validate: v => {
        if (![v.tE, v.above].every(Number.isFinite)) return null;
        if (Math.abs(v.tE - 16.6) <= 0.3 && Math.abs(v.above - 33) <= 0.6) {
          return {
            level: 'ok',
            message:
              'The lens takes 16.6 days to cross its Einstein radius, and the star is brighter than 1.34 times its baseline for about twice that, 33 days. Typical bulge events last a few weeks.',
          };
        }
        return {
          level: 'error',
          message:
            'Load the typical event (0.3 solar masses, 6 kpc, 200 km/s, closest approach 0.1), then take “Crossing time tE” and “Time brighter than 1.34 times baseline”.',
        };
      },
    },
    {
      sid: 'a-faster-lens',
      type: 'measure',
      title: 'Twice the speed',
      body: `Start from the typical event and raise the lens's sideways speed to
             <strong>400 km/s</strong>, changing nothing else. Take the crossing
             time.`,
      fields: [
        {
          id: 'tE',
          label: 'Crossing time tE',
          unit: 'd',
          want: '8.3',
          source: { tool: 'tE' },
        },
      ],
      tool: LM(TYPICAL, { rows: ['thetaE', 'radius', 'tE', 'peak'] }),
      validate: v => {
        if (!Number.isFinite(v.tE)) return null;
        if (Math.abs(v.tE - 8.29) <= 0.2) {
          return {
            level: 'ok',
            message:
              'Half the time, 8.3 days: the crossing time is the Einstein radius divided by the speed. The peak is unchanged, because it depends only on how close the pass is.',
          };
        }
        return {
          level: 'error',
          message:
            'Set “Sideways speed of the lens” to 400 km/s with the other values unchanged, then take “Crossing time tE”.',
        };
      },
    },
    {
      sid: 'three-lenses-one-curve',
      type: 'measure',
      title: 'Three lenses, one curve',
      body: `The gray dots are a synthetic event: a model curve with 2 percent noise,
             made for this investigation, so a truth exists though you are not told it. Find a lens
             whose curve matches the dots. The instrument scores your curve against
             them as <em>chi-square per point</em>: about 1 means the model matches the data
             to within the noise. Count a lens as reproducing the event when
             this is <strong>1.3 or less</strong>. Take the score for that lens. Then find a
             second and a third lens, with different masses, that reproduce the
             same dots, and take their scores. The closest approach and the share of
             the light that is the source’s are yours to find too.`,
      fields: [
        {
          id: 'c1',
          label: 'First lens: chi-square per point',
          unit: '',
          source: { tool: 'chi' },
        },
        {
          id: 'c2',
          label: 'Second lens: chi-square per point',
          unit: '',
          source: { tool: 'chi' },
        },
        {
          id: 'c3',
          label: 'Third lens: chi-square per point',
          unit: '',
          source: { tool: 'chi' },
        },
      ],
      tool: LM({ ...GRID, data: 1 }, { ...OWN, rows: ['tE', 'peak', 'chi'] }),
      validate: (v, _ctx, how) => {
        const ids = ['c1', 'c2', 'c3'];
        if (!ids.every(k => Number.isFinite(v[k]))) return null;
        if (ids.some(k => v[k] > FITS)) {
          return {
            level: 'error',
            message:
              'At least one of these scores is above 1.3, so that curve does not yet match the dots. The width of the curve is set by the crossing time, which depends on mass, distance and speed together; its height by the closest approach and the share of the light.',
          };
        }
        const s = ids.map(k => how?.[k]?.s);
        if (s.some(x => !x)) {
          return {
            level: 'warn',
            message:
              'Use “Take reading” for each score, so the lens that made it is recorded. Typed scores cannot show that the three lenses differ.',
          };
        }
        if (s.some(x => x.data < 0.5)) {
          return {
            level: 'error',
            message:
              'One reading was taken with the synthetic event switched off. Switch it on: the score compares your curve with the dots.',
          };
        }
        const apart = (i, j) => Math.abs(s[i].logM - s[j].logM) >= 0.15;
        if (!(apart(0, 1) && apart(0, 2) && apart(1, 2))) {
          return {
            level: 'error',
            message:
              'Two of these lenses have nearly the same mass. Find one with a different mass: the crossing time can stay the same if you change the distance and the speed.',
          };
        }
        return {
          level: 'ok',
          message:
            'Three lenses of different mass all make a curve that matches the same dots. The data fix the crossing time, and the mass, the distance and the speed are free to change together.',
        };
      },
    },
    {
      sid: 'can-the-curve-weigh-the-lens',
      type: 'question',
      kind: 'choice',
      title: 'Can the light curve weigh the lens?',
      body: `You have just set three lenses of different mass that all make the
             same curve. Use that.`,
      prompt: 'What does the shape of one microlensing light curve fix?',
      options: [
        'Only the crossing time: one combination of mass, distance and speed, not each separately',
        'The mass of the lens, whatever its distance',
        'The distance to the lens, whatever its mass',
        'The speed of the lens, and so its mass',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'weighs',
          option: 1,
          say: 'The curve depends on the mass only through the crossing time, which also depends on the distance and the speed. Your three lenses had three different masses and made the same curve.',
        },
      ],
      hints: ['What did your three lenses have in common?'],
      because:
        'The crossing time, and (with the pass distance and the blend) nothing else. The shape depends on t_E = θ_E D_l ÷ v, one number for three unknowns, so mass, distance and speed are degenerate. Breaking it needs more: the lens’s light, a parallax from a second observer, or the source’s finite size.',
      tool: LM(
        { ...TYPICAL, data: 1, u0: 0.15, fs: 0.6, v: 130 },
        { rows: ['tE', 'peak', 'chi'] }
      ),
    },
    {
      sid: 'blended-light',
      type: 'measure',
      title: 'Light from other stars',
      body: `In a crowded field other stars fall in the same pixel. With the
             typical event (closest approach 0.1), set
             “Share of the light that is the source’s” to <strong>0.5</strong>: only half
             of the baseline light is the source's. Take the peak flux over the
             baseline.`,
      fields: [
        {
          id: 'peak',
          label: 'Peak flux over baseline',
          unit: '',
          want: '5.5',
          source: { tool: 'peak' },
        },
      ],
      tool: LM(GRID, { ...OWN, rows: ['tE', 'peak'] }),
      validate: v => {
        if (!Number.isFinite(v.peak)) return null;
        if (Math.abs(v.peak - 5.52) <= 0.1) {
          return {
            level: 'ok',
            message:
              'The same event peaks at 5.5, not 10: the unmagnified light of the other stars dilutes the rise. A fit that ignores the blend would call this a pass at about 0.18 Einstein radii.',
          };
        }
        return {
          level: 'error',
          message:
            'Set “Share of the light that is the source’s” to 0.5 with the closest approach at 0.1, then take “Peak flux over baseline”.',
        };
      },
    },
    {
      sid: 'when-the-star-has-a-size',
      type: 'measure',
      title: 'When a star is not a point',
      body: `A real star has a radius, measured here in Einstein radii. Set the
             closest approach to <strong>0.05</strong> and leave the source radius at 0: a
             point source. Now raise the source radius a step at a time and watch
             the peak. Decide at what radius you would stop calling the curve a point
             source’s, and record that radius and the peak there.`,
      fields: [
        {
          id: 'rho',
          label:
            'Source radius where it stops looking like a point (Einstein radii)',
          unit: '',
          hint: 'your decision',
        },
        {
          id: 'peak',
          label: 'Peak flux over baseline there',
          unit: '',
          source: { tool: 'peak' },
        },
      ],
      tool: LM({ ...GRID, u0: 0.05, rho: 0 }, { ...OWN, rows: ['tE', 'peak'] }),
      validate: (v, _ctx, how) => {
        if (![v.rho, v.peak].every(Number.isFinite)) return null;
        const s = how?.peak?.s;
        if (s && Math.abs(s.u0 - 0.05) > 0.001) {
          return {
            level: 'error',
            message:
              'This peak was taken at a different closest approach from 0.05. Set it to 0.05 so that the comparison is with the same pass.',
          };
        }
        if (s && Math.abs(s.rho - v.rho) > 0.005) {
          return {
            level: 'warn',
            message:
              'The peak you took was at a different source radius from the one you wrote. Take it again at the radius you chose.',
          };
        }
        const point = 20.02; // (u² + 2) ÷ (u √(u² + 4)) at u = 0.05
        const off = Math.abs(v.peak / point - 1);
        if (off < 0.03) {
          return {
            level: 'error',
            message:
              'At this radius the peak is within 3 percent of the 20.0 a point source gives, so the curve still looks like a point source’s. Try a larger radius.',
          };
        }
        if (off > 0.5) {
          return {
            level: 'error',
            message:
              'By this radius the peak is far from the point-source 20.0: the curve changed well before here. Go back to a smaller radius and find where it first changes.',
          };
        }
        return {
          level: 'ok',
          message:
            'The star’s disk spreads over regions of very different magnification and averages them, so the peak moves once its radius is a fair fraction of the closest approach, here 0.05. For a pass much closer than the star’s radius the peak measures the star’s size, about 2 ÷ ρ, rather than the pass distance: a pass at 0.01 would be a hundred times brighter for a point, and a star of radius 0.1 gives about 20.',
        };
      },
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `You asked what one light curve can tell you about the lens. A lens
             passing in front of a star brightens it by (u² + 2) ÷
             (u √(u² + 4)), 10 for a pass at a tenth of the Einstein radius, over
             a crossing time of weeks for a star-mass lens. You found that three
             lenses of different mass match the same dots, so the curve fixes
             that time but not the mass, the distance and the speed that made it.
             Blended light lowers the peak, and a star’s size changes it once
             the radius is a fair fraction of the closest approach. The dots were
             synthetic and the curves a model. In the advanced depth you fit
             them and decide which fit to believe.`,
      tool: LM(TYPICAL),
    },
  ],
};

export default A_LENS_PASSING_BY;
