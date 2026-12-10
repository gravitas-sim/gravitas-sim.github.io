// =============================================================================
// What a CCD Records
// -----------------------------------------------------------------------------
// Content only, no imports: every step that needs a live number is handed a
// `ctx` by the engine. The card paragraph is written once in summaries.js (and
// summaries.es.js). Every step carries a `sid`, an opaque stable id that student
// progress is keyed by (js/investigations/progressSchema.js): reword a step,
// move it, translate it, never change its sid.
//
// The instrument is the detector family's "ccd-frames" tool
// (js/detectorWidgets.js over js/kernels/detector, CALIBRATION_LAB.md): a
// SYNTHETIC CCD, a stated forward model with a seed, so every frame has a known
// truth. Draw 1 and a 60 s exposure are the numbers below. No authentic frames
// ship: the rights of a public teaching set could not be confirmed (D-CALIB-01).
// The numbers a student reads are checked by tests/calibrationLessons.test.js.
// =============================================================================

const FRAMES = (values = {}) => ({
  id: 'ccd-frames',
  values: { draw: 1, exposure: 60, ...values },
});

const WHAT_A_CCD_RECORDS = {
  id: 'what-a-ccd-records',
  thumbnail: 'images/investigations/what-a-ccd-records.webp',
  // Steps whose task changed (the task-change contract): the old id keeps its
  // saved answers, shown as answered in an earlier version.
  retired: {
    'predict-the-flat': {
      to: 'which-calibration-leaves-b-low',
      release: '3.1',
      was: {
        en: 'Predict whether star B’s light grows or shrinks when the picture is divided by the flat.',
        es: 'Predecir si la luz de la estrella B crece o disminuye al dividir la imagen por el campo plano.',
      },
    },
    'what-the-flat-does': {
      to: 'star-b-by-calibration',
      release: '3.1',
      was: {
        en: 'Type star B’s net light from the raw picture and again after dividing by the flat.',
        es: 'Escribir la luz neta de la estrella B en la imagen en bruto y otra vez tras dividir por el campo plano.',
      },
    },
    'the-saturated-star': {
      to: 'will-star-d-read-faint',
      release: '3.1',
      was: {
        en: 'Say why star D’s measured light is 39 percent too low with a tiny error bar.',
        es: 'Decir por qué la luz medida de la estrella D sale un 39 por ciento baja con una barra de error diminuta.',
      },
    },
    'the-lost-share': {
      to: null,
      release: '3.1',
      was: {
        en: 'Work out the share of star D’s light that was never recorded from two printed numbers.',
        es: 'Calcular la parte de la luz de la estrella D que no se registró a partir de dos números impresos.',
      },
    },
    'the-bars-that-do-not-see': {
      to: 'what-an-error-bar-cannot-see',
      release: '3.1',
      was: {
        en: 'Divide star D’s shortfall by its error bar from printed numbers.',
        es: 'Dividir el déficit de la estrella D entre su barra de error con números impresos.',
      },
    },
  },
  title: 'What a CCD Records',
  subtitle:
    'Bias, dark and flat frames, and why a star’s light needs all three taken out before it is a measurement',
  duration: '10-18 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 6, section: null },
  courseLevel: 'majors',
  depths: ['core', 'quantitative', 'advanced'],
  // The instrument is the scene; the stage of one Sun is removed.
  canvas: 'quiet',
  mathematics: 'algebra',
  prerequisites: [],
  tags: ['observing'],
  lock: { placement: true, inspector: true },
  objectives: [
    'Say what a bias, a dark and a flat frame measure, and read their numbers off a calibration set',
    'Show that dividing by a flat changes a star’s measured light, and by how much',
    'Tell a cosmic ray from a star, and predict then check what a star that fills its pixels reads',
    'Say what a synthetic detector can and cannot teach about a real one',
  ],
  steps: [
    {
      sid: 'three-calibration-frames',
      type: 'read',
      title: 'What a camera adds to the light',
      body: `A CCD turns light into numbers, and leaves its own marks on them. Three
             kinds of frame, taken with the same camera, say what the marks are.
             \n\nA <strong>bias</strong> frame is an exposure of zero seconds: it
             holds what the electronics add to every read, an offset and the
             <strong>read noise</strong>. A <strong>dark</strong> frame is taken
             with the shutter closed for a long time: it holds the electrons
             that warmth makes, the <strong>dark current</strong>. A
             <strong>flat</strong> is a picture of an even light: it shows how
             much more sensitive some pixels are than others, and where dust and
             the edge of the optics dim the light.
             \n\nThe instrument holds ten bias frames, seven darks of 120
             seconds and ten flats, and a 60 second picture of four stars taken
             with the same camera. All of it is <strong>synthetic</strong>: made
             by a stated model of a CCD, so the true numbers are known and the
             table says what each frame should give back. Brighter is whiter;
             the picture is stretched by the square root so faint structure
             shows.`,
      tool: FRAMES({ view: 0 }),
    },
    {
      sid: 'the-bias',
      type: 'measure',
      title: 'The bias',
      body: `Choose “A bias frame”. Read the <strong>master bias level</strong>,
             the average of the ten frames, in counts, and the
             <strong>read noise</strong>, which the instrument finds from the
             difference of two bias frames (the offset cancels in the
             difference; the noise does not).`,
      fields: [
        {
          id: 'level',
          label: 'Master bias level (counts)',
          unit: 'count',
          want: '500.4',
        },
        { id: 'read', label: 'Read noise (electrons)', unit: '', want: '8.05' },
      ],
      validate: v => {
        if (![v.level, v.read].every(Number.isFinite)) return null;
        if (Math.abs(v.level - 500.4) <= 1 && Math.abs(v.read - 8.05) <= 0.7) {
          return {
            level: 'ok',
            message:
              'A level of 500 counts and a read noise of 8 electrons. The camera adds the same 500 counts to every frame, whatever the light; the noise of 8 electrons is what each read adds at random, and no exposure can be shorter than it.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose “A bias frame” and read “Master bias level” in counts and “Read noise” in electrons.',
        };
      },
      tool: FRAMES({ view: 0 }),
    },
    {
      sid: 'why-the-bias-is-not-zero',
      type: 'question',
      kind: 'choice',
      title: 'An exposure of nothing, and 500 counts',
      body: `The bias frame is an exposure of zero seconds, and its pixels read
             about 500, not 0.`,
      prompt: 'Why does the camera add an offset of 500 counts?',
      options: [
        'Light leaks into the camera during the read',
        'It keeps the noise from pushing a pixel below zero, where a counter cannot go, so no value is lost',
        'The detector makes electrons when it is warm',
        'The offset is the average brightness of the sky',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'light-leak',
          option: 0,
          say: 'The shutter is closed for a bias and the exposure is zero seconds. Whatever is there is added by the electronics, not by light.',
        },
        {
          id: 'dark-is-bias',
          option: 2,
          say: 'That is dark current, and it grows with the exposure. The bias does not: it is the same for zero seconds as for ten minutes.',
        },
      ],
      hints: [
        'A read noise of 8 electrons would push about half the pixels of a bias at a true zero below it. What does a counter do with a negative number?',
      ],
      because:
        'The converter counts whole numbers from zero. With the noise on top of a true zero, half the pixels would want to be negative and be clipped to zero, and the average would be too high. The offset puts the zero well inside the range, so every value is kept and the offset can be subtracted exactly.',
      tool: FRAMES({ view: 0 }),
    },
    {
      sid: 'the-dark',
      type: 'measure',
      title: 'The dark',
      body: `Choose “A dark frame” (120 seconds, shutter closed). Read the
             <strong>dark current</strong>, the electrons a pixel makes each
             second as the median over the frame, and from it work out the
             electrons a typical pixel collected in the 120 seconds.`,
      fields: [
        {
          id: 'rate',
          label: 'Dark current',
          unit: 'electron/s',
          want: '0.100',
        },
        {
          id: 'total',
          label: 'Electrons in 120 seconds (one pixel)',
          unit: 'count',
          want: '12',
        },
      ],
      validate: v => {
        if (![v.rate, v.total].every(Number.isFinite)) return null;
        if (Math.abs(v.rate - 0.1) <= 0.01 && Math.abs(v.total - 12) <= 1.5) {
          return {
            level: 'ok',
            message:
              '0.1 electron a second, so 12 electrons in two minutes. It is small: a pixel that holds 50,000 electrons gains almost nothing in a minute. A few hot pixels make 20 to 50 times as many, which is why a dark frame is subtracted pixel by pixel, not as one number.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose “A dark frame”, read “Dark current (median pixel)” and multiply it by the 120 seconds of the dark frames.',
        };
      },
      tool: FRAMES({ view: 1 }),
    },
    {
      sid: 'the-flat',
      type: 'measure',
      title: 'The flat',
      body: `Choose “A flat field”. It is a picture of an even light, so any
             structure in it is the camera’s. Read how bright the
             <strong>corner is as a share of the center</strong>, and the
             <strong>gain</strong>: the electrons each count stands for, which
             the instrument finds from two bias and two flat frames.`,
      fields: [
        {
          id: 'corner',
          label: 'Corner, share of the center',
          unit: '%',
          want: '76.2',
        },
        { id: 'gain', label: 'Gain', unit: '', want: '1.52' },
      ],
      validate: v => {
        if (![v.corner, v.gain].every(Number.isFinite)) return null;
        if (Math.abs(v.corner - 76.2) <= 2 && Math.abs(v.gain - 1.52) <= 0.08) {
          return {
            level: 'ok',
            message:
              'The corner receives about three quarters of the light the center does, the optics and the dust dimming the edge. And each count stands for about 1.5 electrons. The flat is the camera’s own map of how much light each pixel turns into counts.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose “A flat field” and read “Flat field: corner as a share of the center” in percent and the gain in electrons per count.',
        };
      },
      tool: FRAMES({ view: 2 }),
    },
    {
      sid: 'which-calibration-leaves-b-low',
      type: 'predict',
      reveal: 'divide-not-subtract',
      title: 'Which calibration is enough?',
      body: `A picture can be calibrated in three steps, each one on top of the
             last: subtract the bias, subtract the dark as well, and divide by
             the flat as well. Star B sits near a corner of the frame. The
             instrument shows the flat for now; the stars come later.`,
      prompt:
        'At which of these calibrations does the light measured for star B first come within a percent or two of the truth?',
      options: [
        'After the bias is subtracted',
        'After the dark is subtracted as well',
        'Only after the picture is divided by the flat as well',
        'At none of them: star B is not near its true light at any level',
      ],
      answer: 2,
      hints: [
        'Which of the three frames records how much light each pixel turns into counts, and which calibration uses it?',
      ],
      because:
        'Only the division by the flat. Subtracting the bias and the dark takes away counts the camera added; it does not undo the corner’s lower sensitivity, which scales star B’s light. The next steps read star B at each level.',
      tool: FRAMES({ view: 2 }),
    },
    {
      sid: 'star-b-by-calibration',
      type: 'measure',
      title: 'Star B, raw and calibrated',
      body: `Set <strong>Frame shown</strong> to “The raw picture of the stars” and
             take the <strong>net light in the aperture of star B</strong>, in
             electrons. Then choose the level of calibration you judge a
             measurement needs and take star B again. The choices are
             “After subtracting the bias”, “After subtracting the dark”, “After
             dividing by the flat” and “Cosmic rays masked”. Each row prints the
             <strong>truth</strong>, the light the model gave the star, so you can
             see what each choice costs.`,
      fields: [
        {
          id: 'raw',
          label: 'Star B, raw (electrons)',
          unit: 'count',
          want: '47300',
          source: { tool: 'star-B' },
        },
        {
          id: 'cal',
          label: 'Star B, in the calibration you chose (electrons)',
          unit: 'count',
          want: '54080',
          source: { tool: 'star-B' },
        },
      ],
      validate: v => {
        if (![v.raw, v.cal].every(Number.isFinite)) return null;
        if (Math.abs(v.raw - 47300) > 1000) {
          return {
            level: 'error',
            message:
              'Take the first reading with Frame shown set to “The raw picture of the stars”, before any calibration.',
          };
        }
        if (Math.abs(v.cal - 54080) <= 900) {
          return {
            level: 'ok',
            message:
              'About 47,300 electrons raw and 54,100 calibrated, against a truth of 54,000. Subtracting the bias and the dark moved star B by only a percent or two; dividing by the flat raised it by about 14 percent. Raw, star B read about 12 percent low. Star A, in the middle, goes the other way: its raw light is about 12 percent high.',
          };
        }
        if (v.cal > 45000 && v.cal < 48500) {
          return {
            level: 'error',
            message:
              'That calibration leaves star B about 12 percent low. Bias and dark are counts the camera added, and taking them off hardly moves a star near the corner; the dimming of the corner is a sensitivity, which a later level of calibration corrects. Choose another level and take star B again.',
          };
        }
        return {
          level: 'error',
          message:
            'Take “Star B: net light in the aperture” in the raw picture and again at the calibration you chose, in electrons.',
        };
      },
      // K2: it opens after the bias is subtracted, which is neither the raw reading nor the calibrated one asked for.
      tool: { ...FRAMES({ view: 6 }), start: { view: 4 } },
    },
    {
      sid: 'divide-not-subtract',
      type: 'question',
      kind: 'choice',
      title: 'Divide, not subtract',
      evidence: [
        { step: 'star-b-by-calibration', field: 'raw' },
        { step: 'star-b-by-calibration', field: 'cal' },
      ],
      compare:
        'Set your choice beside your two readings: with the bias and the dark off, star B still reads about 12 percent below its truth; the flat raises it by about 14 percent.',
      body: `The bias and the dark are subtracted. The flat is divided.`,
      prompt: 'Why is the flat divided into the picture instead of subtracted?',
      options: [
        'Division is faster for the computer',
        'The flat is a sensitivity: a pixel at 76 percent turns every star’s light into 76 percent as many counts, so it multiplies the light and division undoes it',
        'The flat holds electrons that must be taken out',
        'It does not matter; either gives the same picture',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'additive',
          option: 2,
          say: 'The bias and the dark add counts, so they are subtracted. The flat adds nothing: a pixel with no light stays at zero in it. It scales what light there is.',
        },
        {
          id: 'either',
          option: 3,
          say: 'Subtracting a number near 0.76 would change a bright star by almost nothing and a faint one by nothing at all. Dividing changes each pixel in proportion to its light, which is what the dimming did.',
        },
      ],
      hints: ['What does a pixel at 76 percent do to a star twice as bright?'],
      because:
        'Sensitivity multiplies: counts = sensitivity × light. Undoing a product is a division, pixel by pixel. The bias and dark are added to the counts, so they are subtracted first, and the flat is divided last, after they are gone; a flat divided into a picture that still holds a bias would scale the bias too.',
      tool: FRAMES({ view: 6 }),
    },
    {
      sid: 'will-star-d-read-faint',
      type: 'predict',
      reveal: 'what-you-worked-out',
      title: 'The brightest star',
      body: `Star D is the brightest of the four, bright enough to fill the
             pixels at its center. The picture is not shown yet; the table will
             give each star’s light with an error bar, next to the truth.`,
      prompt: 'In the calibrated table, the light of star D will be&hellip;',
      options: [
        'low, with a large error bar that warns of it',
        'low, with a small error bar that does not know it is low',
        'refused: a table never reports a star whose pixels are full',
        'right: calibration repairs a pixel that is full',
      ],
      answer: 1,
      hints: [
        'What does an error bar count: the charge that was never recorded, or only the noise on the charge that was?',
      ],
      because:
        'A full pixel stores no more than the full well, so the light beyond it is lost, and the error bar counts only photon and read noise. This table does not refuse the star; The Saturated Star shows a photometry tool that does, and what exposure keeps a bright star safe.',
      tool: FRAMES({ view: 2 }),
    },
    {
      sid: 'cosmic-rays',
      type: 'measure',
      title: 'Cosmic rays and full pixels',
      body: `Choose “Cosmic rays masked”. The instrument flags pixels that stand far
             above their neighbors, which a star, smooth over several pixels, does
             not. Read the number of <strong>cosmic-ray pixels flagged</strong>
             and the number of <strong>saturated pixels</strong> in the raw
             picture, the pixels of star D that reached the full well.`,
      fields: [
        {
          id: 'flagged',
          label: 'Cosmic-ray pixels flagged',
          unit: 'count',
          want: '4',
        },
        {
          id: 'saturated',
          label: 'Saturated pixels',
          unit: 'count',
          want: '13',
        },
      ],
      validate: v => {
        if (![v.flagged, v.saturated].every(Number.isFinite)) return null;
        if (v.flagged === 4 && v.saturated === 13) {
          return {
            level: 'ok',
            message:
              'Four pixels flagged, every cosmic-ray pixel the model added, and 13 saturated. A cosmic ray is a single pixel of thousands of electrons that no star made, and it is replaced by the median of its neighbors. The saturated pixels cannot be repaired.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose “Cosmic rays masked” and read “Cosmic-ray pixels flagged” and “Saturated pixels in the raw picture”, with the 60 second exposure.',
        };
      },
      tool: FRAMES({ view: 7 }),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      evidence: [{ step: 'cosmic-rays', field: 'saturated' }],
      compare:
        'Set your prediction beside the table: star D reads about 1.1 million electrons, with an error bar of about a thousand, against a truth of 1.8 million, and nothing here refuses it. The Saturated Star takes up how a photometry tool refuses such a star and which exposure keeps it safe.',
      body: `A bias frame gives the offset (500 counts) and the read noise (8
             electrons); a dark gives the dark current (0.1 electron a second a
             pixel); a flat gives the sensitivity of every pixel, the corner
             receiving about 76 percent of the center’s light. The bias and the
             dark are subtracted, and the flat is divided last. Star B, near a
             corner, read about 12 percent low until the flat raised it by about 14 percent; a cosmic ray
             is flagged because it is sharp, and a star that fills its pixels cannot
             be repaired by any calibration (The Saturated Star takes that up).
             \n\nThe camera is <strong>synthetic</strong>: every number is from a
             stated model, with no blooming, no nonlinearity, one flat for every
             color and a perfectly round star. A real camera adds all of these,
             and each of its calibration frames has to be taken, checked and
             combined by someone. This shows what each frame is for; it does not
             replace taking them.`,
      tool: FRAMES({ view: 6 }),
    },
  ],
};

export default WHAT_A_CCD_RECORDS;
