// =============================================================================
// The three measurement and claim investigations (English)
// -----------------------------------------------------------------------------
// What Is a Measurement?, What Does ± Claim? and When the Method Must Refuse,
// moved out of measurement-sequence.js, which re-exports them, so that file stays
// under its line ceiling (D-R10-67 holds the lessons; D-R4-403-01 to -04 the
// revisions). Content only: every number a step states is a row of the claim
// family's readout (js/claimWidgets.js), and tests/claimInvestigations.test.js
// recomputes each of them. The data are synthetic and the truth is known. Every
// step carries a `sid`, an opaque stable id that student progress is keyed by:
// reword a step, move it, translate it, never change its sid.
// =============================================================================

/** The marking instrument; `start` is where it opens when that differs from the state the step checks (D-R4-320-01). */
const FM = (values = {}, hide = ['offset', 'truth'], start = null) => ({
  id: 'frame-marks',
  values,
  hide,
  ...(start ? { start } : {}),
});
/** `withhold`: the readings a prediction step keeps off the panel, rows by id and the marks that draw them ('hits', 'curve'). */
const CR = (
  values = {},
  hide = ['case', 'form', 'rate', 'repeats'],
  withhold = null
) => ({
  id: 'coverage-repeats',
  values,
  hide,
  ...(withhold ? { withhold } : {}),
});
const PR = (values = {}, hide = ['terms'], withhold = null) => ({
  id: 'profile-refusal',
  values,
  hide,
  ...(withhold ? { withhold } : {}),
});
const COUNT = ['hits', 'coverage', 'se'];
/** The count, and the truth the bars are held against (its row, the line, the first five repeats), until the step that counts. */
const SEEN = [...COUNT, 'truth', 'first'];
const LIMITS = ['curve', 'low1', 'low2', 'high'];
/** A field read from the instrument row `tool` by Take reading (a reading with its provenance, not a typed number). */
const TAKE = (id, label, tool, extra = {}) => ({
  id,
  label,
  source: { tool },
  ...extra,
});
/** Standard error of x for 2 to 30 marks at a width of 4 pixels (marksView, recomputed in tests/claimInvestigations.test.js). */
const SE4 = [
  null,
  null,
  0.243,
  0.178,
  0.31,
  0.357,
  0.36,
  0.306,
  0.266,
  0.238,
  0.26,
  0.246,
  0.227,
  0.244,
  0.226,
  0.211,
  0.197,
  0.2,
  0.188,
  0.178,
  0.174,
  0.168,
  0.173,
  0.165,
  0.158,
  0.152,
  0.146,
  0.141,
  0.149,
  0.146,
  0.141,
];
/** The first number of marks from 20 up whose standard error reaches `target`, or 0 when none of the 30 does. */
const firstMarks = target => {
  const n = SE4.findIndex((x, i) => i >= 20 && x <= target);
  return n < 0 ? 0 : n;
};
const near = (x, target, tolerance) =>
  Number.isFinite(x) && Math.abs(x - target) <= tolerance;

// -----------------------------------------------------------------------------
// 1. What is a measurement?
// -----------------------------------------------------------------------------
export const WHAT_IS_A_MEASUREMENT = {
  id: 'what-is-a-measurement',
  thumbnail: 'images/investigations/what-is-a-measurement.webp',
  title: 'What Is a Measurement?',
  subtitle: 'Marking one star again and again, and what the marks can tell you',
  duration: '20-30 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 6, section: null },
  courseLevel: 'survey',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'arithmetic',
  prerequisites: [],
  tags: ['observing'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'twenty-marks': {
      to: 'marks-to-a-target',
      release: '3.1',
      was: {
        en: 'Read the standard error of x at 20 marks (0.17 pixel) and how many times smaller it is than at five (0.36): a factor of 2.06.',
        es: 'Leer el error estándar de x con 20 marcas (0,17 píxeles) y cuántas veces menor es que con cinco (0,36): un factor de 2,06.',
      },
    },
    'how-many-marks-by-hand': {
      to: 'marks-for-a-target',
      release: '3.1',
      was: {
        en: 'Work out, from a spread of 0.8 pixel given in the step, how many marks a standard error of 0.1 pixel needs (64).',
        es: 'Calcular, a partir de una dispersión de 0,8 píxeles dada en el paso, cuántas marcas necesita un error estándar de 0,1 píxeles (64).',
      },
    },
    'a-pointer-offset': {
      to: 'the-offset-pointer',
      release: '3.1',
      was: {
        en: 'Set an offset of 1.0 pixel, take 30 marks and read the standard error of x and the error of the mean in standard errors.',
        es: 'Poner un desplazamiento de 1,0 píxel, tomar 30 marcas y leer el error estándar de x y el error de la media en errores estándar.',
      },
    },
  },
  objectives: [
    'Say why five marks of one star are five different numbers, and that the spread belongs to the marking and is not a mistake',
    'Read the mean of the marks and its standard error from the spread and the number of marks',
    'Predict, before the truth is shown, how near the mean of the marks will be to it',
    'Say what the standard error includes and what it leaves out',
  ],
  steps: [
    {
      sid: 'a-star-on-a-frame',
      type: 'read',
      title: 'One star, marked again and again',
      body: `A measurement of where a star is begins with a mark on a picture.
             The frame in the instrument is <strong>synthetic</strong>: a star was put at a
             position we chose, blurred the way a telescope blurs it, and given
             a little sky noise. The marks are <strong>made for you</strong>, by a
             program that places each one the way a careful person would put the
             center of the blurred spot. What you decide is how many marks to
             take, how blurred the star is, and when to stop.
             \n\nBecause we made the frame, we know where the star really is.
             A real frame never tells you that. The truth is hidden for now.
             One mark is shown, its position in pixels (x, y) in the
             list under the picture, and the ring is the mean of the marks.`,
      tool: FM({ n: 1, blur: 4 }),
    },
    {
      sid: 'predict-the-marks',
      type: 'predict',
      reveal: 'read-the-spread',
      title: 'Will the marks agree?',
      body: `The same star is marked five times, each time as carefully as
             possible. Do not change the instrument yet.`,
      prompt: 'The five positions will be&hellip;',
      options: [
        'all the same, if the marking is done carefully enough',
        'scattered a little around a center, even when each mark is careful',
        'scattered only because some of the marks are mistakes',
        'scattered only if the frame is poor',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'careful-means-identical',
          option: 0,
          say: 'Care narrows where a mark lands. It does not remove the blur: a spot several pixels wide has no single pixel that is its center, so two careful marks seldom land in the same place.',
        },
        {
          id: 'scatter-means-mistakes',
          option: 2,
          say: 'A mistake would be a cross placed on something other than the star. When the five marks are shown in the next step, look at whether any cross sits away from the spot: they all sit on it, and they still differ.',
        },
        {
          id: 'only-a-poor-frame',
          option: 3,
          say: 'A poorer frame changes how large the scatter is. It does not decide whether there is any: even a sharp frame leaves careful marks a little apart.',
        },
      ],
      hints: [
        'Look at where the one cross sits on the blurred spot: where would a second careful mark go?',
      ],
      because:
        'Scattered a little. The star is a blur several pixels wide, so even a careful mark lands a little to one side or the other, and no single mark is the truth. The spread is a property of the marking. The next step measures it.',
      tool: FM({ n: 1, blur: 4 }),
    },
    {
      sid: 'read-the-spread',
      type: 'measure',
      title: 'The mean and the spread',
      body: `Set <strong>How many marks</strong> to 5. Then read the <strong>mean</strong> x
             position and the <strong>spread</strong> of the x marks, their
             standard deviation. The mean is the best single position the marks
             give; the spread says how far one mark typically lies from it.`,
      fields: [
        TAKE('mean', 'Mean x', 'meanX', { unit: 'px', want: '31.1' }),
        TAKE('sd', 'Spread of x (standard deviation)', 'sdX', {
          unit: 'px',
          want: '0.80',
        }),
      ],
      validate: v => {
        if (![v.mean, v.sd].every(Number.isFinite)) return null;
        if (near(v.mean, 31.1, 0.05) && near(v.sd, 0.8, 0.03)) {
          return {
            level: 'ok',
            message:
              'The five marks sit within about a pixel of 31.1, and a single mark is typically 0.8 pixel from that mean. That spread is what the five marks show of the marking itself.',
          };
        }
        return {
          level: 'error',
          message:
            'Set “How many marks” to 5 and read “Mean x position” and “Spread of the x marks”.',
        };
      },
      tool: FM({ n: 5, blur: 4 }, undefined, { n: 3 }),
    },
    {
      sid: 'the-standard-error',
      type: 'measure',
      title: 'How well is the mean known?',
      body: `The mean of five marks is better known than any one of them. The
             <strong>standard error</strong> says by how much: it is the spread
             of the marks scaled down by an amount that depends on how many
             marks there are. With <strong>How many marks</strong> at 5, read it for the
             x marks and for the y marks.`,
      fields: [
        TAKE('sex', 'Standard error of x', 'seX', { unit: 'px', want: '0.36' }),
        TAKE('sey', 'Standard error of y', 'seY', { unit: 'px', want: '0.34' }),
      ],
      validate: v => {
        if (![v.sex, v.sey].every(Number.isFinite)) return null;
        if (near(v.sex, 0.36, 0.02) && near(v.sey, 0.34, 0.02)) {
          return {
            level: 'ok',
            message:
              'About a third of a pixel on each axis. That is smaller than the spread of one mark, because the average of five marks wanders less than one mark does.',
          };
        }
        return {
          level: 'error',
          message:
            'Read the rows “Standard error of x” and “Standard error of y” with 5 marks.',
        };
      },
      tool: FM({ n: 5, blur: 4 }, undefined, { n: 3 }),
    },
    {
      sid: 'predict-more-marks',
      type: 'predict',
      reveal: 'marks-to-a-target',
      title: 'What do more marks buy?',
      body: `You will mark the star twenty times instead of five, which is four
             times as many marks.`,
      prompt: 'The standard error of the mean will&hellip;',
      options: [
        'stay about the same, because each mark is as careful as before',
        'fall to about half',
        'fall to about a quarter',
        'fall to zero, given enough marks',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'care-fixes-the-mean',
          option: 0,
          say: 'Each mark is as careful as before, but the standard error describes the mean of the marks, not one mark. A mean of more marks wanders less than a mean of few.',
        },
        {
          id: 'gain-is-in-proportion',
          option: 2,
          say: 'Four times the marks do help, but not four times as much: each added mark buys a little less than the one before. Compare the fall you read at twenty marks with this prediction.',
        },
        {
          id: 'enough-marks-reach-zero',
          option: 3,
          say: 'More marks narrow the wander of the mean without limit in number but never to nothing: every mark still carries its own spread. See how far twenty marks go.',
        },
      ],
      hints: [
        'Compare the standard error you read for 5 marks with what you expect from a mean that has four times as many marks behind it.',
      ],
      because:
        'About half. The standard error is the spread divided by the square root of the number of marks, and four times the marks is a factor of two in that square root. The next step measures it.',
      tool: FM({ n: 5, blur: 4 }),
    },
    {
      sid: 'marks-to-a-target',
      type: 'measure',
      title: 'Twenty marks, then a target',
      body: `Set <strong>How many marks</strong> to 20 and read the standard error of x.
             Then choose a <strong>target</strong> for the standard error of x, a little below
             what 20 marks gave, anywhere from 0.145 to 0.17&nbsp;px, and add marks until the standard error is at or below it. Record the target
             you chose and the number of marks at which you stopped. The frame allows at most 30 marks.`,
      fields: [
        TAKE('sex', 'Standard error of x, 20 marks', 'seX', {
          unit: 'px',
          want: '0.17',
        }),
        {
          id: 'target',
          label: 'Your target for the standard error of x',
          unit: 'px',
          want: '0.16',
        },
        {
          id: 'n',
          label: 'Number of marks at which you stopped',
          unit: '',
          want: '24',
        },
      ],
      validate: v => {
        if (![v.sex, v.target, v.n].every(Number.isFinite)) return null;
        if (!near(v.sex, 0.17, 0.02)) {
          return {
            level: 'error',
            message:
              'Set “How many marks” to 20 and read “Standard error of x” first.',
          };
        }
        if (v.target < 0.145 || v.target > 0.17) {
          return {
            level: 'warn',
            message:
              'Choose a target between 0.145 and 0.17 pixel: a little below what 20 marks gave, and no count of the 30 the frame allows goes much below 0.14.',
          };
        }
        const first = firstMarks(v.target);
        if (
          !Number.isInteger(v.n) ||
          v.n < 20 ||
          v.n > 30 ||
          SE4[v.n] > v.target
        ) {
          return {
            level: 'error',
            message:
              'That many marks do not reach your target. Set “How many marks” to your count, read “Standard error of x”, and add marks until it is at or below the target.',
          };
        }
        if (v.n > first) {
          return {
            level: 'warn',
            message:
              'Your target was already met with fewer marks. Stopping when the target is met saves marks, and marks cost effort.',
          };
        }
        return {
          level: 'ok',
          message:
            'You stopped at the first count that meets your target. Twenty marks brought the standard error to about half of its value with five: four times the marks is a factor of two. Each further step down costs more marks than the last.',
        };
      },
      // It opens at five marks, so the twenty marks and their standard error are the student's to set and read.
      tool: FM({ n: 20, blur: 4 }, undefined, { n: 5, blur: 4 }),
    },
    {
      sid: 'predict-the-truth',
      type: 'predict',
      reveal: 'reveal-the-truth',
      title: 'Where is the star really?',
      body: `Back to <strong>5</strong> marks. The star's true position is hidden.
             The mean of the marks is an estimate of it, and nothing in the panel says yet how good.`,
      prompt: 'When the truth is shown, it will lie&hellip;',
      options: [
        'exactly at the mean of the marks',
        'close to the mean, but not exactly on it',
        'at the first mark, which was made before the others could influence it',
        'anywhere in the frame, because five marks say nothing about it',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'mean-is-the-truth',
          option: 0,
          say: 'A mean of marks that scatter is an estimate with a standard error of its own, which you read. An error of exactly zero would need that standard error to be zero.',
        },
        {
          id: 'the-first-mark',
          option: 2,
          say: 'The first mark is one draw from the same scatter as the rest. Being first gives it no extra authority, and one mark is less well known than the mean of five.',
        },
        {
          id: 'marks-say-nothing',
          option: 3,
          say: 'Five marks do say something: every one sits on the star’s spot, and their mean has a standard error you have read. The truth is not free to be anywhere.',
        },
      ],
      hints: [
        'What did the standard error say about how far the mean wanders?',
      ],
      because:
        'Close, but not exactly on it. For marks that scatter at random about the truth, with no offset, the standard error is how far the mean typically lies from it. How close this mean is, in standard errors, is the next measurement.',
      tool: FM({ n: 5, blur: 4 }),
    },
    {
      sid: 'reveal-the-truth',
      type: 'measure',
      title: 'The true position',
      body: `Switch <strong>The true position</strong> to shown: a dashed ring marks the
             star's <strong>true</strong> position. Read
             the error of your mean in x (the mean minus the truth), and that
             error in units of the standard error.`,
      fields: [
        TAKE('err', 'Error of the mean in x (mean minus truth)', 'errX', {
          unit: 'px',
          want: '-0.30',
        }),
        TAKE('inse', 'That error in standard errors', 'errSe', {
          unit: '',
          want: '-0.84',
        }),
      ],
      validate: v => {
        if (![v.err, v.inse].every(Number.isFinite)) return null;
        if (near(v.err, -0.3, 0.04) && near(v.inse, -0.84, 0.1)) {
          return {
            level: 'ok',
            message:
              'The mean is 0.3 pixel left of the truth, which is less than one standard error. The sign matters: the mean is below the truth. The truth was inside the range the standard error describes.',
          };
        }
        return {
          level: 'error',
          message:
            'Show the truth, then read “Error of the mean in x” and “That error in standard errors”, with 5 marks and the sign shown.',
        };
      },
      tool: FM({ n: 5, blur: 4, truth: 1 }, ['offset'], { truth: 0 }),
    },
    {
      sid: 'predict-the-blurrier-star',
      type: 'predict',
      reveal: 'a-blurrier-star',
      title: 'A blurrier night',
      body: `A different night, the same star, but the seeing is worse and the
             spot is <strong>twice as wide</strong>: 8 pixels instead of 4. Five marks
             are made again, as carefully as before. Do not change the instrument yet.`,
      prompt:
        'Compared with the 4 pixel night, the standard error of x will be&hellip;',
      options: [
        'about the same, because the number of marks is the same',
        'about twice as large',
        'about four times as large',
        'smaller, because a wider spot gives more light to aim at',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'only-the-count-matters',
          option: 0,
          say: 'The number of marks is one thing the standard error depends on. The spread of the marks is the other, and a different night can change it.',
        },
        {
          id: 'square-of-the-width',
          option: 2,
          say: 'A wider spot is harder to place, but whether the scatter grows with the width, or faster than the width, is what the next step reads: compare it with your prediction.',
        },
        {
          id: 'more-light-is-sharper',
          option: 3,
          say: 'A wider spot spreads the same light over more pixels, so there is no sharper peak to aim at. The marks land further apart, not closer.',
        },
      ],
      hints: ['What does a wider spot do to each mark?'],
      because:
        'About twice as large. The scatter of a mark follows the width of the spot, so twice the width gives about twice the spread, and the same number of marks gives a mean known about half as well. The next step measures it.',
      tool: FM({ n: 5, blur: 4 }),
    },
    {
      sid: 'a-blurrier-star',
      type: 'measure',
      title: 'A star twice as blurred',
      body: `Set <strong>Width of the star</strong> to 8 pixels, with 5 marks, and
             read the spread and the standard error of x.`,
      fields: [
        TAKE('sd', 'Spread of x', 'sdX', { unit: 'px', want: '1.60' }),
        TAKE('sex', 'Standard error of x', 'seX', { unit: 'px', want: '0.71' }),
      ],
      validate: v => {
        if (![v.sd, v.sex].every(Number.isFinite)) return null;
        if (near(v.sd, 1.6, 0.06) && near(v.sex, 0.71, 0.03)) {
          return {
            level: 'ok',
            message:
              'Both doubled: a blurrier spot is harder to place, and the same five marks give a mean known half as well. The same method gives a worse answer, and it says so.',
          };
        }
        return {
          level: 'error',
          message:
            'Set “Width of the star” to 8 pixels and “How many marks” to 5, then read the spread and the standard error of x.',
        };
      },
      tool: FM({ n: 5, blur: 8 }, undefined, { blur: 4 }),
    },
    {
      sid: 'why-it-doubled',
      type: 'question',
      kind: 'choice',
      title: 'Why did both numbers double?',
      body: `With the star twice as wide, the spread and the standard error of x
             both came out about twice as large.`,
      prompt: 'What does that say?',
      options: [
        'How well a position is measured depends on the picture, and a blurrier picture gives a larger spread and a worse mean',
        'The standard error depends only on how many marks were made',
        'The marks were less careful on the second night',
        'The truth moved when the star blurred',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'only-n-matters',
          option: 1,
          say: 'The standard error is the spread over the square root of the number of marks. Both numbers change it, and this step changed the spread.',
        },
      ],
      hints: ['The number of marks did not change between the two steps.'],
      because:
        'The spread comes from how precisely a mark can be placed on the picture. A wider star is harder to place, so the spread is larger and the mean of the same number of marks is less well known. An uncertainty belongs to the measurement and to the picture it was made from.',
      tool: FM({ n: 5, blur: 8 }),
    },
    {
      sid: 'what-you-would-report',
      type: 'question',
      kind: 'short',
      rubric:
        'Full credit for reporting the mean of the marks (about 31.1 pixels) with its standard error (about 0.36 pixel, the spread divided by the square root of the number of marks), and for saying that one mark is one draw from the scatter, so the next mark differs. Credit also saying that the standard error leaves out a constant offset. Do not credit reporting only the first mark, or saying the marks are mistakes to be thrown away.',
      title: 'What would you report?',
      body: `You marked a star five times and found the marks differ.`,
      prompt:
        'In a sentence or two, say what you would report for the star’s x position, and why you would not report only the first mark.',
      tool: FM({ n: 5, blur: 4 }),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `Careful marks of one star differ, because the spot is blurred, and the
             spread of the marks says how precisely a mark can be made. The
             mean of the marks is the best estimate they give, and its standard
             error, the spread over the square root of the number of marks,
             says how near the truth the mean typically lies, for unbiased marks. More marks lower
             it slowly: four times the marks halve it. A blurrier picture raises
             it. Here the truth was known, so we could see how far the mean landed from it, in standard errors. The next
             investigation asks what a stated "plus or minus" claims, and how
             to check a claim like that.`,
      tool: FM({ n: 5, blur: 4 }),
    },
  ],
};

// -----------------------------------------------------------------------------
// 2. What does ± claim?
// -----------------------------------------------------------------------------
export const WHAT_DOES_PLUS_MINUS_CLAIM = {
  id: 'what-does-plus-minus-claim',
  thumbnail: 'images/investigations/what-does-plus-minus-claim.webp',
  title: 'What Does ± Claim?',
  subtitle: 'Checking a stated uncertainty by repeating the measurement',
  duration: '25-40 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 6, section: null },
  courseLevel: 'majors',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'algebra',
  prerequisites: ['what-is-a-measurement'],
  tags: ['observing'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  objectives: [
    'Say what coverage means: of many repeats of a measurement, the share whose stated interval holds the true value',
    'Check a stated one-sigma and two-sigma claim against a seeded ensemble of repeats',
    'Say why a small plus-or-minus from a biased instrument is a confident wrong claim',
    'Read an asymmetric interval and an upper limit as claims with a coverage of their own',
  ],
  steps: [
    {
      sid: 'a-claim-to-check',
      type: 'read',
      title: 'A claim you can check',
      body: `A measurement is reported as a value with an interval: “10.0
             ± 1.0”. If the interval is a <strong>one-sigma</strong>
             claim, it is a claim about <em>repeats</em>: over many repeats of the
             measurement, a certain share of them would put the true value inside
             their own interval, and the claim says which share.
             \n\nThat claim can be checked, because here the data are
             <strong>synthetic</strong> and the true value is known (10.0). The
             picture shows the first forty of a seeded ensemble of repeats:
             each bar is the interval one repeat stated. A line at the truth is drawn from the
             step that counts. The steps after your prediction mark the bars that miss it and count
             them.`,
      tool: CR({ case: 0, k: 1, repeats: 2000 }, undefined, SEEN),
    },
    {
      sid: 'predict-one-sigma',
      type: 'predict',
      reveal: 'coverage-at-one-sigma',
      title: 'How many repeats hold the truth?',
      body: `The instrument really scatters by 1.0, and each repeat states
             “± 1.0”: an honest claim. Among 2000 repeats, think of those whose interval
             holds the true value.`,
      prompt: 'The share that hold the truth will be about&hellip;',
      options: [
        'two thirds (68 percent)',
        'nineteen in twenty (95 percent)',
        'all of them, because the claim is honest',
        'half (50 percent)',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'one-sigma-is-two-sigma',
          option: 1,
          say: 'Nineteen in twenty needs a wider interval than one sigma either side of each repeat’s value. Count with the interval as stated first, and widen it afterwards.',
        },
        {
          id: 'honest-means-never-wrong',
          option: 2,
          say: 'An honest claim is not one that never fails. The stated sigma matches the real scatter, and a repeat whose value happens to land far from the truth has an interval that misses it: some repeats must miss.',
        },
        {
          id: 'half-hold-the-truth',
          option: 3,
          say: 'Half is too few. Each interval reaches one full scatter either side of its repeat’s value, and a repeat’s value lies within one scatter of the truth more often than it lies outside.',
        },
      ],
      hints: [
        'Think of the normal curve: how much of it lies within one sigma of the center?',
      ],
      because:
        'About two thirds. An interval of one sigma either side holds the truth for 68 percent of repeats when the stated sigma is the real scatter. The next step counts them.',
      tool: CR({ case: 0, k: 1, repeats: 2000 }, undefined, SEEN),
    },
    {
      sid: 'coverage-at-one-sigma',
      type: 'measure',
      title: 'Count the repeats that hold the truth',
      body: `With the interval at <strong>±1 σ</strong> and 2000 repeats, read how
             many intervals hold the true value and what share of the repeats
             that is.`,
      fields: [
        {
          id: 'hits',
          label: 'Intervals that hold the truth',
          unit: '',
          want: '1361',
        },
        { id: 'share', label: 'Share of the repeats', unit: '%', want: '68.0' },
      ],
      validate: v => {
        if (![v.hits, v.share].every(Number.isFinite)) return null;
        if (near(v.hits, 1361, 25) && near(v.share, 68, 1.5)) {
          return {
            level: 'ok',
            message:
              'Just over two in three. The claim “one sigma” held up: the stated interval holds the truth about as often as it says it should.',
          };
        }
        return {
          level: 'error',
          message:
            'Set the interval to ±1 σ with 2000 repeats, then read “Intervals that hold the truth” and “Coverage”.',
        };
      },
      tool: CR({ case: 0, k: 1, repeats: 2000 }),
    },
    {
      sid: 'coverage-at-two-sigma',
      type: 'measure',
      title: 'Widen the interval',
      body: `Widen the interval to <strong>±2 σ</strong>. Read the count and the
             share again.`,
      fields: [
        {
          id: 'hits',
          label: 'Intervals that hold the truth',
          unit: '',
          want: '1901',
        },
        { id: 'share', label: 'Share of the repeats', unit: '%', want: '95.0' },
      ],
      validate: v => {
        if (![v.hits, v.share].every(Number.isFinite)) return null;
        if (near(v.hits, 1901, 15) && near(v.share, 95, 1)) {
          return {
            level: 'ok',
            message:
              'Nineteen in twenty. A wider interval is a safer claim and a less sharp one: a two-sigma interval is wrong about one repeat in twenty.',
          };
        }
        return {
          level: 'error',
          message: 'Set the interval to ±2 σ and read the same two rows.',
        };
      },
      tool: CR({ case: 0, k: 2, repeats: 2000 }, [
        'case',
        'form',
        'rate',
        'repeats',
      ]),
    },
    {
      sid: 'predict-the-biased-instrument',
      type: 'predict',
      reveal: 'biased-coverage',
      title: 'A small plus-or-minus from a biased instrument',
      body: `A second instrument is far more precise: it scatters by only 0.3 and
             states “± 0.3”. But it reads <strong>0.4 too high</strong> every time,
             and nothing in its error bar says so.`,
      prompt:
        'The share of its one-sigma intervals that hold the truth will be&hellip;',
      options: [
        'about two thirds, because its stated sigma matches its scatter',
        'about nineteen in twenty',
        'much lower than two thirds',
        'higher than two thirds, because its interval is smaller',
      ],
      answer: 2,
      misconceptions: [
        {
          id: 'matching-sigma-means-honest',
          option: 0,
          say: 'The stated sigma matches the scatter, so the claim is honest about scatter. The offset is not scatter: every repeat is shifted the same way, and the interval moves with the repeat.',
        },
        {
          id: 'two-sigma-share',
          option: 1,
          say: 'Nineteen in twenty is what a two-sigma interval holds for an instrument with no offset. This interval is one sigma wide, and this instrument has an offset.',
        },
        {
          id: 'small-is-safe',
          option: 3,
          say: 'A small interval is not a safer one: it is a narrower target. The truth has to fall inside it, and a narrow interval shifted off the truth leaves the truth outside.',
        },
      ],
      hints: [
        'Compare the offset, 0.4, with the half-width of the interval, 0.3.',
      ],
      because:
        'Much lower. Every repeat is shifted by more than the interval is wide, so most intervals miss the truth: the error bar describes the scatter and says nothing about the offset. The next step counts.',
      tool: CR(
        { case: 1, k: 1, repeats: 2000 },
        ['case', 'form', 'rate', 'repeats'],
        SEEN
      ),
    },
    {
      sid: 'biased-coverage',
      type: 'measure',
      title: 'Count them',
      body: `Read the share of the repeats that hold the truth at <strong>±1
             σ</strong> and then at <strong>±2 σ</strong>.`,
      fields: [
        { id: 'one', label: 'Share at ±1 σ', unit: '%', want: '36.3' },
        { id: 'two', label: 'Share at ±2 σ', unit: '%', want: '74.4' },
      ],
      validate: v => {
        if (![v.one, v.two].every(Number.isFinite)) return null;
        if (near(v.one, 36.3, 1.5) && near(v.two, 74.4, 1.5)) {
          return {
            level: 'ok',
            message:
              'Barely over a third at one sigma, and three in four at two sigma, for a claim that said two in three and nineteen in twenty. The scatter is small and the answer is still off.',
          };
        }
        return {
          level: 'error',
          message:
            'Use the biased instrument, then read “Coverage” at ±1 σ and at ±2 σ.',
        };
      },
      tool: CR({ case: 1, k: 1, repeats: 2000 }, [
        'case',
        'form',
        'rate',
        'repeats',
      ]),
    },
    {
      sid: 'what-a-small-error-bar-says',
      type: 'question',
      kind: 'choice',
      title: 'What does a small error bar say?',
      body: `The biased instrument's error bar is a third as long as the honest
             instrument's, and its intervals hold the truth far less often.`,
      prompt: 'What does a small stated uncertainty tell you?',
      options: [
        'That the repeats agree with each other: the measurement is precise, and it can still be inaccurate',
        'That the measurement is close to the true value',
        'That the instrument is better than one with a larger error bar',
        'That the interval will hold the truth more often',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'small-error-means-accurate',
          option: 1,
          say: 'A small error bar says the repeats cluster. It says nothing about whether the cluster sits on the truth: that is a different property, accuracy, and only a check against the truth, or against another method, can show it.',
        },
      ],
      hints: [
        'Which of the two properties did the biased instrument have, and which did it lack?',
      ],
      because:
        'Agreement between repeats, which is precision. Accuracy, closeness to the truth, needs a check that does not use the instrument itself. A stated plus-or-minus is a claim, and it is a claim about scatter unless someone has also checked for an offset.',
      tool: CR({ case: 1, k: 1, repeats: 2000 }, [
        'case',
        'form',
        'rate',
        'repeats',
      ]),
    },
    {
      sid: 'an-asymmetric-interval',
      type: 'measure',
      title: 'An interval that is not symmetric',
      body: `A star's parallax is 3.0&nbsp;mas, measured to ±0.9&nbsp;mas, and its
             distance in parsecs is 1000 divided by the parallax. The interval on
             the parallax, carried through that division, is
             <strong>not symmetric</strong> about the distance: it runs further
             above than below. A parallax interval that reaches zero has no
             finite distance at its edge, because 1000 divided by zero is not a
             number, so that repeat’s distance interval has no upper end. Choose the
             <strong>asymmetric</strong> form at ±1 σ and read the
             coverage, and how many repeats had no upper end at all.`,
      fields: [
        {
          id: 'share',
          label: 'Share that hold the true distance',
          unit: '%',
          want: '68.0',
        },
        {
          id: 'open',
          label: 'Repeats with no upper end',
          unit: '',
          want: '17',
        },
      ],
      validate: v => {
        if (![v.share, v.open].every(Number.isFinite)) return null;
        if (near(v.share, 68, 1.5) && near(v.open, 17, 4)) {
          return {
            level: 'ok',
            message:
              'The asymmetric interval holds the truth two times in three, as a one-sigma interval should, because it is the parallax interval carried through the division. A few repeats cannot say how far the star is at all.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose the third case with the asymmetric form at ±1 σ and read “Coverage” and “No upper end”.',
        };
      },
      tool: CR({ case: 2, k: 1, repeats: 2000, form: 0 }, [
        'case',
        'rate',
        'repeats',
      ]),
    },
    {
      sid: 'the-symmetric-shortcut',
      type: 'measure',
      title: 'The symmetric shortcut',
      body: `A shortcut states the distance with a symmetric error bar instead, the
             distance plus or minus the parallax error carried through to first
             order. Choose the <strong>symmetric</strong> form at ±1 σ and read the coverage.`,
      fields: [
        {
          id: 'share',
          label: 'Share that hold the true distance',
          unit: '%',
          want: '78.3',
        },
      ],
      validate: v => {
        if (!Number.isFinite(v.share)) return null;
        if (near(v.share, 78.3, 1.5)) {
          return {
            level: 'ok',
            message:
              'Not two in three. The symmetric shortcut says one sigma and holds the truth nearly four times in five, so it claims more than its coverage and the claim is not the one it appears to make.',
          };
        }
        return {
          level: 'error',
          message: 'Choose the symmetric form at ±1 σ and read “Coverage”.',
        };
      },
      tool: CR({ case: 2, k: 1, repeats: 2000, form: 1 }, [
        'case',
        'rate',
        'repeats',
      ]),
    },
    {
      sid: 'predict-the-upper-limit',
      type: 'predict',
      reveal: 'upper-limit-coverage',
      title: 'When nothing is seen well enough to measure',
      body: `An experiment counts events from a source whose true mean is 3.0
             events, and reports a <strong>95 percent upper limit</strong> on the
             rate from each count: a number the true rate is claimed to be
             below. Do not change the instrument.`,
      prompt:
        'Among 2000 repeats, the share whose upper limit lies above the true rate will be&hellip;',
      options: [
        'at least 95 percent, near 95 percent here',
        'about two thirds',
        'exactly 95.000 percent in every sample',
        'about half, because the limit is a one-sided bound',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'one-sigma-share',
          option: 1,
          say: 'Two thirds belongs to a one-sigma interval on a measured value. An upper limit is a different claim: a bound built to lie above the true rate in at least its stated share of repeats.',
        },
        {
          id: 'exactly-the-level',
          option: 2,
          say: 'Counts are whole numbers, so the limit takes only certain values and the share cannot be tuned to a round figure; and 2000 repeats add a wobble of their own.',
        },
        {
          id: 'one-sided-means-half',
          option: 3,
          say: 'A one-sided bound that claims 95 percent is not a coin toss: it is built to lie above the true rate in far more than half of the repeats.',
        },
      ],
      hints: [
        'The limit is built so that it holds the truth at least 95 times in 100.',
      ],
      because:
        'Near 95 percent, never below it by construction. Counts come in whole numbers, so the coverage cannot be tuned to exactly 95, and the 2000 repeats add a wobble of their own. The next step counts.',
      tool: CR(
        { case: 3, repeats: 2000, rate: 3 },
        ['case', 'k', 'form', 'repeats'],
        SEEN
      ),
    },
    {
      sid: 'upper-limit-coverage',
      type: 'measure',
      title: 'Check the limit',
      body: `Read the coverage of the upper limits at a true rate of
             <strong>3.0</strong>, then raise the rate to <strong>4.0</strong> and read it again.`,
      fields: [
        {
          id: 'at3',
          label: 'Share that hold the rate at 3.0',
          unit: '%',
          want: '95.5',
        },
        {
          id: 'at4',
          label: 'Share that hold the rate at 4.0',
          unit: '%',
          want: '98.7',
        },
      ],
      validate: v => {
        if (![v.at3, v.at4].every(Number.isFinite)) return null;
        if (near(v.at3, 95.5, 1) && near(v.at4, 98.7, 1)) {
          return {
            level: 'ok',
            message:
              'Near 95 percent at one rate and well above it at the other: an upper limit is a promise of at least that coverage, so it holds more often than it says at most rates. It is conservative, and it never promises less.',
          };
        }
        return {
          level: 'error',
          message: 'Read “Coverage” at the rate 3.0 and again at 4.0.',
        };
      },
      tool: CR({ case: 3, repeats: 2000, rate: 3 }, [
        'case',
        'k',
        'form',
        'repeats',
      ]),
    },
    {
      sid: 'what-would-prove-it-wrong',
      type: 'question',
      kind: 'short',
      rubric:
        'Full credit for saying that the claim 4.2 ± 0.3 (1σ) is about repeats: an interval built this way holds the true value in about two of every three repeats (68 percent); that the check is to repeat the measurement many times, or simulate it with a known truth, and count how often the interval holds the truth; and that the claim is wrong if that share is far from 68 percent beyond its own counting uncertainty (for example about 36 percent for a biased instrument). Do not credit saying that the true value lies in this one interval with 68 percent probability, or that a small ± means the value is right.',
      title: 'What would prove it wrong?',
      body: `A paper reports a value as “4.2 ± 0.3 (1σ)”.`,
      prompt:
        'In two or three sentences: what does that claim say about repeats, how would you check it, and what would you have to see for the claim to be wrong?',
      tool: CR({ case: 0, k: 1, repeats: 2000 }),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `A stated one-sigma interval is a claim about repeats: it should hold the
             truth for about two in three of them, and a two-sigma interval for
             about nineteen in twenty. Here the truth was known, so the claim
             could be counted, and it held for the honest instrument and failed
             for the biased one, whose small plus-or-minus said nothing about its
             offset. An interval carried through a division is asymmetric, and the
             symmetric shortcut does not keep its coverage. An upper limit is a
             claim of at least its coverage. With real data the truth is unknown,
             so a claim can only be checked against repeats or against another
             method. The last investigation of three asks what to say when a
             method cannot give an interval at all.`,
      tool: CR({ case: 0, k: 1, repeats: 2000 }),
    },
  ],
};

// -----------------------------------------------------------------------------
// 3. When the method must refuse
// -----------------------------------------------------------------------------
export const WHEN_THE_METHOD_MUST_REFUSE = {
  id: 'when-the-method-must-refuse',
  thumbnail: 'images/investigations/when-the-method-must-refuse.webp',
  title: 'When the Method Must Refuse',
  subtitle:
    'A fit that fixes one combination, and a model that does not describe the data',
  duration: '25-40 min',
  level: 'Majors and upper-level astronomy',
  audience: 'intro',
  textbook: { chapter: 6, section: null },
  courseLevel: 'upper',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'algebra',
  prerequisites: ['what-does-plus-minus-claim'],
  tags: ['observing'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'the-95-percent-bound-by-hand': {
      to: 'the-99-percent-bound-by-hand',
      release: '3.1',
      was: {
        en: 'Work out the smallest mass inside a 95 percent two-sided range by hand, 0.85 − 1.96 × 0.06 = 0.732, the value the profile’s own rise of 3.84 had already given.',
        es: 'Calcular a mano la masa más pequeña dentro de un intervalo bilateral del 95 por ciento, 0,85 − 1,96 × 0,06 = 0,732, el valor que ya había dado la subida de 3,84 del perfil.',
      },
    },
  },
  objectives: [
    'Say what a profile is: the best fit left when one parameter is held at each trial value',
    'Find that data which fix only a product of two parameters give a lower bound on one of them and no upper bound',
    'Say "not constrained" as the result, and why quoting a number would be inventing one',
    'Refuse a fit whose reduced chi-square and p-value say the model does not describe the data',
  ],
  steps: [
    {
      sid: 'a-product-not-two-numbers',
      type: 'read',
      title: 'Two parameters, one measurement',
      body: `The wobble of a star measures the pull of an unseen planet along
             our line of sight. That fixes the product of the planet's mass
             <em>m</em> and the sine of its orbit's tilt, <em>s</em> (1 for an orbit
             seen edge on, nearly 0 face on). Suppose the data give
             <strong>m s = 0.85 ± 0.06</strong> Jupiter masses. They fix that product and,
             as far as they go, nothing else.
             \n\nThe <strong>profile</strong> asks: for each trial mass, what is the best fit
             when the tilt is free to take whatever value fits best? Where the
             fit costs nothing more than its best, the mass is allowed. The
             data are <strong>synthetic</strong>, and the true mass and tilt are not stated.
             The profile is drawn once you have said what the data allow.`,
      tool: PR({ case: 0, mass: 1 }, undefined, LIMITS),
    },
    {
      sid: 'predict-the-mass',
      type: 'predict',
      reveal: 'try-a-mass',
      title: 'What do the data say about the mass?',
      body: `The data say m s = 0.85 ± 0.06 Jupiter masses, and the tilt is not
             measured. Do not change the instrument yet.`,
      prompt: 'The mass m is&hellip;',
      options: [
        '0.85 Jupiter masses, give or take 0.06',
        'at least a little under 0.85 Jupiter masses, and it could be much larger',
        'between about 0.79 and 0.91 Jupiter masses',
        'anything at all: the data say nothing about it',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'product-is-the-mass',
          option: 0,
          say: 'That is the product of the mass and the sine of the tilt, and the tilt has not been measured, so the product is not the mass.',
        },
        {
          id: 'product-error-bar-is-the-range',
          option: 2,
          say: 'That range is the product’s error bar moved onto the mass, which treats the tilt as known to be edge on. Nothing in the data says so.',
        },
        {
          id: 'nothing-is-known',
          option: 3,
          say: 'The data say something: a sine never exceeds 1, so some masses are ruled out. The next steps find which.',
        },
      ],
      hints: [
        'If s can be anything up to 1, what does that do to m = 0.85 ÷ s?',
      ],
      because:
        'The mass is at least about the product and could be much larger, since a smaller s needs a larger m to give the same product. The next steps measure the limit.',
      tool: PR({ case: 0, mass: 1 }, undefined, LIMITS),
    },
    {
      sid: 'try-a-mass',
      type: 'measure',
      title: 'Try a mass of 2 Jupiter masses',
      body: `Set the trial mass to <strong>2.0</strong> and read the tilt that fits
             best at that mass and what the fit then costs (the chi-square).`,
      fields: [
        { id: 's', label: 'Best tilt, the sine s', unit: '', want: '0.425' },
        { id: 'chi', label: 'Chi-square of that fit', unit: '', want: '0.00' },
      ],
      validate: v => {
        if (![v.s, v.chi].every(Number.isFinite)) return null;
        if (near(v.s, 0.425, 0.005) && near(v.chi, 0, 0.1)) {
          return {
            level: 'ok',
            message:
              'A mass of 2 fits the data perfectly, with a tilt of about 25 degrees from face on. The data cannot tell it from 0.85 Jupiter masses seen edge on.',
          };
        }
        return {
          level: 'error',
          message:
            'Set “Trial mass” to 2.0 and read the best tilt and the chi-square.',
        };
      },
      tool: PR({ case: 0, mass: 2 }),
    },
    {
      sid: 'try-a-small-mass',
      type: 'measure',
      title: 'Try a mass of 0.5',
      body: `Now set the trial mass to <strong>0.5</strong>, below the product.
             Read the best tilt and the chi-square, and look at the profile at that mass.`,
      fields: [
        { id: 's', label: 'Best tilt, the sine s', unit: '', want: '1.000' },
        { id: 'chi', label: 'Chi-square of that fit', unit: '', want: '34.0' },
      ],
      validate: v => {
        if (![v.s, v.chi].every(Number.isFinite)) return null;
        if (near(v.s, 1, 0.005) && near(v.chi, 34, 0.7)) {
          return {
            level: 'ok',
            message:
              'The tilt is pinned at its limit and the fit costs 34 in chi-square: far outside any plausible range. Masses below the product are ruled out, and masses above it are not.',
          };
        }
        return {
          level: 'error',
          message: 'Set “Trial mass” to 0.5 and read the same two rows.',
        };
      },
      tool: PR({ case: 0, mass: 0.5 }),
    },
    {
      sid: 'the-lower-limit',
      type: 'measure',
      title: 'The smallest mass the data allow',
      body: `The profile shows the chi-square of the best fit at each trial mass,
             with lines where it has risen by 1 (a one-sigma range) and by 3.84
             (a 95 percent range). Read the smallest mass inside each rise.`,
      fields: [
        {
          id: 'one',
          label: 'Smallest mass, rise of 1',
          unit: 'M_J',
          want: '0.79',
        },
        {
          id: 'two',
          label: 'Smallest mass, rise of 3.84',
          unit: 'M_J',
          want: '0.73',
        },
      ],
      validate: v => {
        if (![v.one, v.two].every(Number.isFinite)) return null;
        if (near(v.one, 0.79, 0.01) && near(v.two, 0.73, 0.01)) {
          return {
            level: 'ok',
            message:
              'The data rule out masses below about 0.79 Jupiter masses at one sigma and below 0.73 at 95 percent. They say nothing about how large the mass can be: the curve is flat from there on.',
          };
        }
        return {
          level: 'error',
          message:
            'Read the rows “Smallest mass inside a rise of 1” and “… of 3.84”.',
        };
      },
      tool: PR({ case: 0, mass: 2 }),
    },
    {
      sid: 'is-there-a-largest-mass',
      type: 'question',
      kind: 'choice',
      title: 'Is there a largest mass?',
      body: `Look at the right-hand side of the profile, for masses above the
             product.`,
      prompt: 'Do these data set a largest mass for the planet?',
      options: [
        'No: any larger mass fits equally well, with a smaller tilt',
        'Yes: about 0.91 Jupiter masses, one sigma above the product',
        'Yes: the largest mass is the one at the middle of the plotted range',
        'Yes, but it needs more data to be known',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'plus-sigma-is-upper-bound',
          option: 1,
          say: 'The product is 0.85 ± 0.06, but the mass is the product divided by the sine, so adding the product’s error bar does not bound it: a small enough tilt gives any mass.',
        },
      ],
      hints: [
        'What happens to the chi-square as the mass goes up and the tilt goes down together?',
      ],
      because:
        'No. For any larger mass the tilt that fits is smaller, and the chi-square stays at its best. With only the product measured, the mass has a lower bound and no upper one.',
      tool: PR({ case: 0, mass: 2 }),
    },
    {
      sid: 'what-to-report',
      type: 'question',
      kind: 'choice',
      title: 'What goes in the paper?',
      body: `The analysis has to state something about the planet's mass.`,
      prompt: 'Which statement is honest?',
      options: [
        'm = 0.85 ± 0.06 Jupiter masses',
        'm is at least 0.79 Jupiter masses (a one-sigma bound, 84 percent), and the data set no upper bound',
        'm = 2.0 Jupiter masses, the middle of the allowed range',
        'Nothing can be said about m',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'report-a-number',
          option: 0,
          say: 'That is the product m s, and quoting it as the mass invents a measurement of the tilt that was never made.',
        },
        {
          id: 'refuse-everything',
          option: 3,
          say: 'The data do rule out small masses. Saying nothing throws away a real result: the lower bound.',
        },
      ],
      hints: [
        'An honest report keeps the part the data fix and refuses the part they do not.',
      ],
      because:
        'A lower bound with the confidence stated, and "not constrained" above it. Giving a single mass would be inventing a number the data do not contain; saying nothing would drop the bound they do contain.',
      tool: PR({ case: 0, mass: 2 }),
    },
    {
      sid: 'predict-the-line',
      type: 'predict',
      reveal: 'fit-the-line',
      title: 'A straight line through six points',
      body: `A second analysis fits a straight line to six points, each with an
             error bar of 0.1. If a straight line is the right model, the chi-square
             of the fit divided by its degrees of freedom, the
             <strong>reduced chi-square</strong>, should come out about the same size
             in every repeat of the experiment. Do not fit yet.`,
      prompt:
        'If the line is the right model, the reduced chi-square will be near&hellip;',
      options: [
        '0, because the best fit has no error',
        '1',
        '6, the number of points',
        '100, because the points scatter',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'best-fit-is-zero',
          option: 0,
          say: 'A best fit has the smallest chi-square it can have, not zero: the points still scatter by their error bars about the true line.',
        },
        {
          id: 'grows-with-points',
          option: 2,
          say: 'Six is the number of points. The reduced chi-square divides by the degrees of freedom, so it does not grow with the number of points.',
        },
        {
          id: 'scatter-is-large',
          option: 3,
          say: 'The error bars already count the scatter: each point is compared with its own error bar. A model that describes the data leaves misses of about one error bar, not many.',
        },
      ],
      hints: [
        'Each point should miss the model by about its own error bar, and the chi-square sums the squares of those misses.',
      ],
      because:
        'Near 1. Each of the points should lie about one error bar from the model, and the degrees of freedom count the points not already used to fix the line. A reduced chi-square far above 1 says the model fails.',
      // "Do not fit yet": the slope, the chi-square, the reduced chi-square and the p-value of the fit stay off the panel until `fit-the-line`.
      tool: PR(
        { case: 1, terms: 2 },
        ['case', 'mass'],
        ['slope', 'chi2', 'reduced', 'pvalue']
      ),
    },
    {
      sid: 'fit-the-line',
      type: 'measure',
      title: 'Fit the line',
      body: `The line is fitted by weighted least squares, and the fit states a slope
             with its formal uncertainty. Read the slope, its formal
             uncertainty and the reduced chi-square.`,
      fields: [
        { id: 'slope', label: 'Slope', unit: '', want: '1.078' },
        {
          id: 'sigma',
          label: 'Formal uncertainty of the slope',
          unit: '',
          want: '0.024',
        },
        { id: 'reduced', label: 'Reduced chi-square', unit: '', want: '7.64' },
      ],
      validate: v => {
        if (![v.slope, v.sigma, v.reduced].every(Number.isFinite)) return null;
        if (
          near(v.slope, 1.078, 0.01) &&
          near(v.sigma, 0.024, 0.003) &&
          near(v.reduced, 7.64, 0.15)
        ) {
          return {
            level: 'ok',
            message:
              'A slope of 1.078 ± 0.024 comes with a reduced chi-square of 7.6: the points miss the line by about three error bars each, where a line that described them would miss by one. The slope’s tidy uncertainty describes a model that is not the data.',
          };
        }
        return {
          level: 'error',
          message:
            'Use a straight line (two terms) and read “Slope”, its uncertainty and “Reduced chi-square”.',
        };
      },
      tool: PR({ case: 1, terms: 2 }, ['case', 'mass', 'terms']),
    },
    {
      sid: 'refuse-or-report',
      type: 'question',
      kind: 'choice',
      title: 'What should the analysis say?',
      body: `The line has a reduced chi-square of 7.6 on four degrees of freedom,
             and a p-value below 0.001: a chance below one in a thousand that a
             true line would miss the points this badly.`,
      prompt: 'What does the analysis report?',
      options: [
        'The slope is 1.078 ± 0.024',
        'The line does not describe these data, so its slope and uncertainty are not a result: no slope is claimed from this fit',
        'The slope is 1.078 with the uncertainty multiplied by the square root of 7.6, to make the reduced chi-square 1',
        'The slope is 1.078 ± 0.024, with a note that the fit is poor',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'scale-the-errors',
          option: 2,
          say: 'Rescaling the errors makes the numbers look consistent and keeps a model the data have already rejected. The fix is a different model, not a larger error bar on the wrong one.',
        },
        {
          id: 'note-and-report',
          option: 3,
          say: 'A note does not undo the number: the slope and its ± are quoted as a result, and the uncertainty is formal only for a model that fits.',
        },
      ],
      hints: ['Ask first whether the model describes the data at all.'],
      because:
        'The model is refused. A formal uncertainty only means something when the model describes the data, and here a reduced chi-square of 7.6 with a p-value below 0.001 says it does not. The honest answer is the refusal and a better model, not a number.',
      tool: PR({ case: 1, terms: 2 }, ['case', 'mass', 'terms']),
    },
    {
      sid: 'predict-the-parabola',
      type: 'predict',
      reveal: 'a-model-that-fits',
      title: 'One more term',
      body: `The line was refused. Fit the same six points with a
             <strong>parabola</strong>, a curve with a squared term as well as a
             line. Do not change the fit yet.`,
      prompt:
        'Compared with the line, the reduced chi-square of the parabola will be&hellip;',
      options: [
        'still near 7.6, because the points are the same six points',
        'far smaller, near 1 or below',
        'larger, because a parabola has one more thing to go wrong',
        '0, because a parabola can pass through every point',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'same-points-same-misfit',
          option: 0,
          say: 'The points are the same, but the model is not: the misses are measured from the curve, and a curve that follows the points leaves smaller misses than a line that does not.',
        },
        {
          id: 'more-terms-fit-worse',
          option: 2,
          say: 'More freedom cannot make the best fit worse: a line is a parabola whose squared term is zero, so the best parabola fits at least as well.',
        },
        {
          id: 'three-terms-hit-every-point',
          option: 3,
          say: 'A parabola has three adjustable numbers and there are six points, so it cannot pass through all of them. Some misses remain, and the reduced chi-square divides by the three degrees of freedom left.',
        },
      ],
      hints: ['Look at how the points curve away from the line.'],
      because:
        'Far smaller. The points curve, and a curve can follow them, so the misses fall to about the size of the error bars or below. The next step fits it.',
      tool: PR({ case: 1, terms: 2 }, ['case', 'mass', 'terms']),
    },
    {
      sid: 'a-model-that-fits',
      type: 'measure',
      title: 'A model with one more term',
      body: `Change the fit to a <strong>parabola</strong> (three terms). Read the reduced
             chi-square and the coefficient of the squared term.`,
      fields: [
        { id: 'reduced', label: 'Reduced chi-square', unit: '', want: '0.37' },
        {
          id: 'curve',
          label: 'Coefficient of the squared term',
          unit: '',
          want: '0.089',
        },
      ],
      validate: v => {
        if (![v.reduced, v.curve].every(Number.isFinite)) return null;
        if (near(v.reduced, 0.37, 0.04) && near(v.curve, 0.089, 0.005)) {
          return {
            level: 'ok',
            message:
              'The parabola describes the points: the reduced chi-square is below 1 and the squared term is about five of its own uncertainties from zero. That is a model that fits, not a proof that the true curve is a parabola.',
          };
        }
        return {
          level: 'error',
          message:
            'Use the parabola (three terms), then read “Reduced chi-square” and the squared term.',
        };
      },
      tool: PR({ case: 1, terms: 3 }, ['case', 'mass']),
    },
    {
      sid: 'what-would-you-refuse',
      type: 'question',
      kind: 'short',
      rubric:
        'Full credit for saying that for a parameter the data do not fix (only a product of two is constrained) the analysis reports a bound or not constrained, with the combination that is fixed, instead of one value; that for a model the data reject (a reduced chi-square far above 1 and a tiny p-value) it says the model does not fit and quotes no slope; and for naming the check: the profile of chi-square against the parameter, and the reduced chi-square and p-value of the fit. Do not credit quoting the best fit with its formal error.',
      title: 'What would you refuse?',
      body: `You have seen two ways a method can have nothing honest to quote: a
             parameter the data do not fix, and a model the data reject.`,
      prompt:
        'In two or three sentences: for each, what would the analysis say instead of a number, and what would you check before a number is quoted?',
      tool: PR({ case: 0, mass: 2 }),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `Data that fix only a product give a lower bound on one factor and none
             above it: the profile is flat, and the honest result is a lower
             limit with "not constrained" beyond it. A number such as the product
             itself, or the middle of the range, would invent a measurement.
             A fit whose reduced chi-square is far above 1 has a model the data
             reject, and its formal uncertainty is not a result; a model with one
             more term can fit and still is not proven. Both data sets here were
             synthetic, with the truth built in. The method on real data will have
             the same refusals, and they are findings.`,
      tool: PR({ case: 0, mass: 2 }),
    },
  ],
};
