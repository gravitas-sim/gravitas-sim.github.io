// =============================================================================
// Standard Candles
// -----------------------------------------------------------------------------
// Content only, no imports (see the-expanding-universe.js for the conventions).
// The instrument is the cosmology family's "hubble-diagram" tool
// (js/cosmologyWidgets.js over js/kernels/cosmology/fit.js): the 1,829 DES
// supernovae's distance moduli against redshift, and the one control that stands
// for the rungs below them, the error in the supernovae's absolute magnitude.
// The supernova distances are on the release's scale (H0 = 70); an error in the
// absolute magnitude moves every modulus alike, which is why the supernovae alone
// cannot give a Hubble constant. The Cepheid rung is The First Rung's (the
// variable-star investigations), and is quoted here, not recomputed. Numbers are
// checked by tests/cosmologyInvestigations.test.js.
//
// The shift is the one thing the student changes, and the readings are taken from
// the readout with Take reading, so each keeps the settings it was taken at. The
// instrument's chi-square and the Hubble constant it implies are two rows: the
// shift moves the second and not the first, because the fit solves for the one
// offset in magnitude that absorbs it (js/cosmologyWidgets.js, chi2At and
// diagramView). The steps that hold an answer withhold the rows that print it.
// =============================================================================

/** The rows that would answer a step that holds a prediction or asks for a scan: the readout's own explanation, the constant it prints per tenth of a magnitude, and the chi-square range over H0. */
const HOLD = ['how', 'perTenth', 'h0range'];
const DIAGRAM = (values = {}, withhold) => ({
  id: 'hubble-diagram',
  values,
  ...(withhold ? { withhold } : {}),
});
/** A number to hundredths as the author writes it in a message (no trailing zeros). */
const hundredths = x => Math.round(x * 100) / 100;
const BASE = { om: 0.3, h0: 70, calib: 0, view: 0 };
/** The step this lesson replaced, with its successor and what it asked, in both languages. */
const WAS = (to, en, es) => ({ to, release: '3.1', was: { en, es } });

const STANDARD_CANDLES = {
  id: 'standard-candles',
  thumbnail: 'images/investigations/standard-candles.webp',
  title: 'Standard Candles',
  subtitle:
    'From Cepheids to supernovae: how an error in one rung becomes an error in the Hubble constant',
  duration: '12-20 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 26, section: '26.4' },
  courseLevel: 'majors',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'logarithms',
  prerequisites: ['the-expanding-universe'],
  tags: ['galaxies', 'observing', 'stars'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'predict-a-calibration-error': WAS(
      'predict-what-calibration-moves',
      'Suppose every supernova is in truth 0.1 magnitude fainter than the calibration says, so every distance is too small by the same fraction. The Hubble constant the supernovae imply will rise by about 4.5 percent, fall by about 4.5 percent, rise by about 45 percent, or not change.',
      'Supón que cada supernova es en verdad 0,1 magnitudes más tenue de lo que dice la calibración, de modo que toda distancia es demasiado pequeña en la misma fracción. La constante de Hubble que implican las supernovas subirá cerca de un 4,5 por ciento, bajará cerca de un 4,5 por ciento, subirá cerca de un 45 por ciento, o no cambiará.'
    ),
    'a-calibration-error': WAS(
      'a-calibration-shift',
      'Set the error in the supernovae’s absolute magnitude to 0.10 magnitudes, then read the Hubble constant implied (66.85) and the change in H0 for 0.1 mag (4.5 percent).',
      'Pon el error en la magnitud absoluta de las supernovas en 0,10 magnitudes y lee la constante de Hubble implícita (66,85) y el cambio de H0 por 0,1 mag (4,5 por ciento).'
    ),
    'and-the-hubble-constant': WAS(
      'the-distance-factor',
      'The Hubble constant is a speed over a distance, so when every distance is larger by 1.0471 it falls to 1 ÷ 1.0471 of its value: the fall as a percent of the 70 it started at (4.5).',
      'La constante de Hubble es una velocidad entre una distancia, así que cuando toda distancia es 1,0471 veces mayor baja a 1 ÷ 1,0471 de su valor: la bajada como porcentaje de los 70 de partida (4,5).'
    ),
  },
  objectives: [
    'Say what a standard candle is and why a supernova’s distance modulus gives a distance',
    'Predict what an error in the calibration of a candle moves, then change the calibration yourself and find by how much the Hubble constant changes for each tenth of a magnitude',
    'Say why the supernovae alone cannot give the Hubble constant, and what the rungs below them supply',
    'Compare the error of one rung with the size of the error it passes on',
  ],
  steps: [
    {
      sid: 'a-candle-and-its-distance',
      type: 'read',
      title: 'A candle and its distance',
      body: `A <strong>standard candle</strong> is an object whose true brightness
             you can know without knowing its distance. A Type Ia supernova, a
             white dwarf pushed over its limit, is close to one: all of them peak at
             about the same luminosity, after a small correction for how fast they
             fade. Compare how bright one looks with how bright it is, and the
             difference in magnitudes is its <strong>distance modulus</strong>.
             \n\nThe diagram plots the moduli of 1,829 supernovae of the Dark Energy
             Survey against their redshifts. These are <strong>authentic</strong>,
             with statistical errors only. The warm curve is a flat universe with the
             matter density and Hubble constant you set. A supernova on the left is
             near and a supernova on the right is far, and nothing here says how
             bright any of them truly is: that comes from the Cepheids and the other
             rungs of the ladder, below.
             \n\nOne control is not a property of the universe.
             <strong>Error in the supernovae’s absolute magnitude</strong> stands in
             for a mistake in how bright the supernovae truly are, the thing the
             rungs below would supply. The instrument cannot measure that brightness,
             so it lets you put in a shift and read what it would imply. You will use
             it three steps from now.`,
      tool: DIAGRAM(BASE, HOLD),
    },
    {
      sid: 'the-sample',
      type: 'measure',
      prepared: true,
      title: 'The sample',
      body: `These two numbers do not depend on any control, so the instrument
             shows them from the start. Take the <strong>number of
             supernovae</strong> and the <strong>chi-square</strong> of the best
             fit, the first number of the pair: the chi-square is the baseline
             you will hold the scan against two steps on.`,
      fields: [
        {
          id: 'n',
          label: 'Supernovae',
          want: '1829',
          source: { tool: 'n' },
        },
        {
          id: 'chi2',
          label: 'Chi-square of the best fit',
          want: '1688',
          source: { tool: 'chi2' },
        },
      ],
      validate: v => {
        if (![v.n, v.chi2].every(Number.isFinite)) return null;
        if (v.n === 1829 && Math.abs(v.chi2 - 1688) <= 2) {
          return {
            level: 'ok',
            message:
              '1,829 supernovae, and a chi-square of 1,688 for 1,827 degrees of freedom: the curve describes the points about as well as their errors say it should. That is a good fit; it does not say the errors are the whole story, because they are statistical only.',
          };
        }
        return {
          level: 'error',
          message:
            'Take “Supernovae” and “Chi-square of the best fit, with its degrees of freedom”, which is the first number of the pair.',
        };
      },
      tool: DIAGRAM(BASE, HOLD),
    },
    {
      sid: 'predict-what-calibration-moves',
      type: 'predict',
      reveal: 'a-calibration-shift',
      title: 'A candle that is not what you thought',
      body: `Suppose the calibration of the supernovae is off by 0.1 magnitude, the
             same for every one of them. The <strong>Error in the supernovae’s
             absolute magnitude</strong> control puts that shift in. Do not change the
             instrument yet.`,
      prompt: 'For that shift, which of these will change?',
      options: [
        'Both the Hubble constant the supernovae imply and the chi-square of the curve',
        'The Hubble constant the supernovae imply, but not the chi-square of the curve',
        'The chi-square of the curve, but not the Hubble constant the supernovae imply',
        'Neither: the supernovae’s redshifts did not change',
      ],
      answer: 1,
      hints: [
        'The fit lets the whole curve slide up or down by one free offset in magnitude. Ask what that does to a shift that is the same for every supernova.',
      ],
      because:
        'The Hubble constant the supernovae imply changes and the chi-square does not. A shift that is the same for every supernova is absorbed by the fit’s free offset, so the curve fits as well as before, and what moves is the Hubble constant that the shifted calibration implies. The next step measures how far.',
      tool: DIAGRAM(BASE, HOLD),
    },
    {
      sid: 'a-calibration-shift',
      type: 'measure',
      title: 'Shift it and read',
      body: `Set <strong>Error in the supernovae’s absolute magnitude</strong> to a
             shift of your choice. Take the <strong>Hubble constant implied</strong>
             and the <strong>chi-square of the curve you chose</strong>. Then change
             the shift to three other values, one at a time, positive or negative,
             and take the Hubble constant implied at each; after the last, take the
             chi-square again. Leave the matter density and the Hubble constant of
             the curve where they are: only the shift should change.
             \n\nFrom your readings work out how many percent the Hubble constant
             changes for each 0.1 magnitude of shift, starting from 70.`,
      fields: [
        {
          id: 'h1',
          label: 'Hubble constant implied, first shift',
          unit: 'km/s/Mpc',
          source: { tool: 'implied' },
        },
        {
          id: 'chiA',
          label: 'Chi-square of the curve, first shift',
          source: { tool: 'chi2at' },
        },
        {
          id: 'h2',
          label: 'Hubble constant implied, second shift',
          unit: 'km/s/Mpc',
          source: { tool: 'implied' },
        },
        {
          id: 'h3',
          label: 'Hubble constant implied, third shift',
          unit: 'km/s/Mpc',
          source: { tool: 'implied' },
        },
        {
          id: 'h4',
          label: 'Hubble constant implied, fourth shift',
          unit: 'km/s/Mpc',
          source: { tool: 'implied' },
        },
        {
          id: 'chiB',
          label: 'Chi-square of the curve, fourth shift',
          source: { tool: 'chi2at' },
        },
        {
          id: 'pct',
          label: 'Change in H₀ for each 0.1 mag, from your readings',
          unit: '%',
          want: '4.5',
        },
      ],
      validate: (v, _ctx, got = {}) => {
        const hs = ['h1', 'h2', 'h3', 'h4'];
        if (![...hs, 'chiA', 'chiB', 'pct'].every(id => Number.isFinite(v[id])))
          return null;
        if (hs.some(id => v[id] <= 0))
          return {
            level: 'error',
            message:
              'A Hubble constant is above zero. Take each reading from the panel again.',
          };
        const at = (id, key) => got[id]?.s?.[key];
        const shifts = hs.map(id => at(id, 'calib'));
        if (shifts.every(Number.isFinite)) {
          if (shifts.some(c => Math.abs(c) < 0.005)) {
            return {
              level: 'error',
              message:
                'One reading was taken with no shift, which is the starting point and not a shift. Set Error in the supernovae’s absolute magnitude away from zero for each of the four, and take it again.',
            };
          }
          if (new Set(shifts.map(c => Math.round(c * 100))).size < 4) {
            return {
              level: 'error',
              message:
                'Two of the four Hubble constant readings were taken at the same shift. Change Error in the supernovae’s absolute magnitude before each reading.',
            };
          }
          const lo = Math.min(...shifts);
          const hi = Math.max(...shifts);
          if (hi - lo < 0.2) {
            return {
              level: 'error',
              message: `Your four shifts run only from ${hundredths(lo)} to ${hundredths(hi)} magnitudes. A scan that stays near one value cannot show how the Hubble constant changes: use at least one positive and one negative shift, or shifts at least 0.2 apart.`,
            };
          }
        }
        const held = ['om', 'h0'].some(key => {
          const seen = ['h1', 'chiA', 'h2', 'h3', 'h4', 'chiB']
            .map(id => at(id, key))
            .filter(Number.isFinite);
          return new Set(seen).size > 1;
        });
        if (held || Math.abs(v.chiA - v.chiB) > 0.5) {
          return {
            level: 'warn',
            message:
              'The matter density or the Hubble constant of the curve was changed between readings, which moves the chi-square. Put both back where they were and take the readings again, so that only the shift changes.',
          };
        }
        const per = Math.abs(v.pct);
        if (per >= 20 && per <= 80) {
          return {
            level: 'error',
            message:
              'That is the change for a whole magnitude, about ten times what a tenth of a magnitude gives. Divide it to the change for each 0.1 magnitude.',
          };
        }
        if (per < 0.8) {
          return {
            level: 'error',
            message:
              'That reads like a fraction of the Hubble constant, not a percent. Multiply by 100 to give it as a percent.',
          };
        }
        if (per < 3.9 || per > 5) {
          return {
            level: 'error',
            message:
              'That does not follow from your readings. For each reading, take its distance from 70 as a percent of 70, then divide by the shift in tenths of a magnitude; the readings should agree to a few tenths of a percent.',
          };
        }
        return {
          level: 'ok',
          message: `The Hubble constant moved with every shift and the chi-square of the curve did not: ${v.chiA} and ${v.chiB}. About ${per} percent for each tenth of a magnitude, a little more for a negative shift and a little less for a large positive one, because the relation is a power of the shift and not a straight line. The supernovae cannot tell that anything is wrong: the fit absorbs the shift in its offset, and what moves is the Hubble constant the shifted calibration implies.`,
        };
      },
      tool: DIAGRAM(BASE, HOLD),
    },
    {
      sid: 'the-degeneracy',
      type: 'question',
      kind: 'choice',
      title: 'Why the supernovae alone cannot say',
      body: `In your scan the Hubble constant the instrument implies moved with every
             shift, and the chi-square of the curve stayed where it was. The same
             holds for the Hubble constant of the curve itself: the chi-square for
             50, 70 and 90 differs by about 10<sup>−12</sup>.`,
      prompt: 'What does that tell you?',
      options: [
        'The supernovae fix the shape of the curve, and the Hubble constant and the supernovae’s true brightness shift every modulus alike, so the supernovae cannot separate them; the scale has to come from the rungs below',
        'The supernovae measure the Hubble constant perfectly, so it does not matter what you choose',
        'The fit failed to converge',
        'The Hubble constant has no effect on the distances',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'perfect',
          option: 1,
          say: 'It is the opposite: the fit is blind to the scale. The chi-square would be the same for any value, so the data say nothing about which is right.',
        },
        {
          id: 'no-effect',
          option: 3,
          say: 'The Hubble constant changes every distance. What it cannot do is change the shape in a way the fit can see, because an offset is free and absorbs it.',
        },
      ],
      hints: [
        'The fit solves for one free offset in magnitude. Ask what else could be absorbed by an offset.',
      ],
      because:
        'The curve of distance modulus against redshift has a shape and a vertical position. The supernovae fix the shape; the vertical position is the Hubble constant and the calibration, together. To pin it down you need a distance to a few supernova hosts by another route, such as Cepheids, and that is the ladder.',
      // The readout's own explanation states the answer, so it is held on the step that asks for it.
      tool: DIAGRAM({ ...BASE, calib: 0.1 }, ['how']),
    },
    {
      sid: 'the-rung-below',
      type: 'question',
      kind: 'choice',
      title: 'An error handed up',
      body: `The investigation <em>The First Rung</em> finds a Cepheid distance
             modulus good to 0.051 magnitudes. A modulus error Δμ is a distance
             error of Δd ÷ d = 0.4605 Δμ, and a Hubble constant carries the same
             fractional error as the distance it is divided by. Your scan found
             that conversion at work: about 4.5 percent for each tenth of a
             magnitude, close to 0.46 for each whole magnitude.`,
      prompt:
        'How large an error in the Hubble constant does 0.051 magnitudes pass on?',
      options: [
        'About 0.05 percent, because 0.051 is small',
        'About 2.4 percent, from 0.4605 × 0.051',
        'About 5 percent, the same number',
        'About 24 percent, because magnitudes are logarithmic',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'same-number',
          option: 2,
          say: 'A magnitude is not a percent. The conversion is 0.4605 per magnitude, so 0.051 magnitudes is a couple of percent.',
        },
        {
          id: 'too-small',
          option: 0,
          say: 'Magnitudes are logarithmic: 0.05 of one is a few percent of a distance, not a twentieth of a percent.',
        },
      ],
      hints: ['0.4605 × 0.051 × 100.'],
      because:
        '0.4605 × 0.051 = 0.0235, about 2.4 percent from this one rung, before a single supernova is used. The rungs above add their own terms, and a result good to one or two percent needs every rung good to a few hundredths of a magnitude.',
      tool: DIAGRAM(BASE),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `A standard candle turns brightness into distance only as well as its
             true brightness is known. You predicted that a shift in the
             calibration would move the Hubble constant and not the chi-square, and
             your scan found it: about 4.5 percent for each tenth of a magnitude,
             with the chi-square of the supernovae unable to see it, because the
             supernovae fix the shape of the diagram and not its scale. The scale is
             passed up from the rungs below, and an error in one rung is an error in
             all that stand on it.
             \n\nNot done here: the redshift-dependent corrections of a real
             supernova analysis, the errors that two supernovae share, and the
             host-galaxy dependence of the peak brightness. The table’s
             distance moduli are on the survey’s own scale; the instrument’s
             “error in the absolute magnitude” stands in for whatever the true
             calibration would change.`,
      tool: DIAGRAM(BASE),
    },
  ],
};

export default STANDARD_CANDLES;
