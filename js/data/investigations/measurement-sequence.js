// =============================================================================
// The measurement and claim investigations (Prompt 190)
// -----------------------------------------------------------------------------
// Three short investigations on synthetic truth, in one module (Prompt 195 adds three
// crater investigations at the end, D-R10-85): "What Is a
// Measurement?" (survey), "What Does ± Claim?" (majors) and "When the Method
// Must Refuse" (upper). One file holds the three because the instructor bundle's
// closure is capped by file count (D-R10-67); the per-lesson paths every loader
// and tool builds from an id are one-line re-exports of the named exports here.
//
// Content only; the one import is the Moon lesson, which has its own file: every number a step states is a row of the claim
// family's readout (js/claimWidgets.js), and tests/claimInvestigations.test.js
// recomputes each of them. The data are synthetic, the truth is known, and each
// lesson says so; no authentic data are used here on purpose (the truth is the
// point). Every step carries a `sid`, an opaque stable id that student progress
// is keyed by: reword a step, move it, translate it, never change its sid.
// The instructor guides, flows and expectations at the end of this file are
// merged into the instructor registries (js/data/instructor*.js).
// =============================================================================

import { MEASURING_THE_MOON } from './measuring-the-moon.js';

export { MEASURING_THE_MOON };

/** The marking instrument; `start` is where it opens when that differs from the state the step checks (D-R4-320-01). */
const FM = (values = {}, hide = ['offset', 'truth'], start = null) => ({
  id: 'frame-marks',
  values,
  hide,
  ...(start ? { start } : {}),
});
const CR = (values = {}, hide = ['case', 'form', 'rate', 'repeats']) => ({
  id: 'coverage-repeats',
  values,
  hide,
});
const PR = (values = {}, hide = ['terms']) => ({
  id: 'profile-refusal',
  values,
  hide,
});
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
             Five marks are shown, each as its position in pixels (x, y) in the
             list under the picture, and the ring is their mean.`,
      tool: FM({ n: 5, blur: 4 }),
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
          say: 'A mistake would be a cross placed on something other than the star. Look at whether any cross sits away from the spot: they all sit on it, and they still differ.',
        },
        {
          id: 'only-a-poor-frame',
          option: 3,
          say: 'A poorer frame changes how large the scatter is. It does not decide whether there is any: even a sharp frame leaves careful marks a little apart.',
        },
      ],
      hints: ['Look at where the crosses sit on the blurred spot.'],
      because:
        'Scattered a little. The star is a blur several pixels wide, so even a careful mark lands a little to one side or the other, and no single mark is the truth. The spread is a property of the marking. The next step measures it.',
      tool: FM({ n: 5, blur: 4 }),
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
      tool: FM({ n: 20, blur: 4 }),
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
      hints: ['What does a wider spot do to where a careful mark lands?'],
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
             each bar is the interval one repeat stated, the line is the truth.
             Bars that miss it are drawn dashed. The readout counts all of them.`,
      tool: CR({ case: 0, k: 1, repeats: 2000 }),
    },
    {
      sid: 'predict-one-sigma',
      type: 'predict',
      reveal: 'coverage-at-one-sigma',
      title: 'How many repeats hold the truth?',
      body: `The instrument really scatters by 1.0, and each repeat states
             “± 1.0”: an honest claim. Among 2000 repeats, count those whose interval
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
      tool: CR({ case: 0, k: 1, repeats: 2000 }),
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
      tool: CR({ case: 1, k: 1, repeats: 2000 }, [
        'case',
        'form',
        'rate',
        'repeats',
      ]),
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
      tool: CR({ case: 3, repeats: 2000, rate: 3 }, [
        'case',
        'k',
        'form',
        'repeats',
      ]),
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
          want: '95.6',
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
        if (near(v.at3, 95.6, 1) && near(v.at4, 98.7, 1)) {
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
             data are <strong>synthetic</strong>, and the true mass and tilt are not stated.`,
      tool: PR({ case: 0, mass: 2 }),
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
      tool: PR({ case: 0, mass: 2 }),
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
      tool: PR({ case: 1, terms: 2 }, ['case', 'mass']),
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
      hints: ['Look at the shape of the points around the line in the plot.'],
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

// -----------------------------------------------------------------------------
// The image investigations (Prompt 191): three more lessons in this file, on the
// image-measurement instruments (js/imagingWidgets.js). Same rules as above.
// -----------------------------------------------------------------------------
const SP = (values = {}, hide = ['zero'], start = null) => ({
  id: 'star-parallax',
  values,
  hide,
  ...(start ? { start } : {}),
});
const BO = (values = {}, hide = ['plx'], start = null) => ({
  id: 'binary-orbit',
  values,
  hide,
  ...(start ? { start } : {}),
});

// -----------------------------------------------------------------------------
// 5. How far is that star?
// -----------------------------------------------------------------------------
export const HOW_FAR_IS_THAT_STAR = {
  id: 'how-far-is-that-star',
  thumbnail: 'images/investigations/how-far-is-that-star.webp',
  title: 'How Far Is That Star?',
  subtitle:
    'A shift, a motion and a parallax from fourteen positions of one star',
  duration: '20-30 min',
  level: 'Majors and upper-level astronomy',
  audience: 'intro',
  textbook: { chapter: 19, section: '19.1' },
  courseLevel: 'majors',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'algebra',
  prerequisites: ['what-does-plus-minus-claim'],
  tags: ['observing'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'six-epochs': {
      to: 'fewest-epochs',
      release: '3.1',
      was: {
        en: 'Choose 6 epochs with parallax and motion and say what the tool reports: it gives no parallax below eight epochs.',
        es: 'Elegir 6 épocas con paralaje y movimiento y decir qué informa la herramienta: no da paralaje con menos de ocho épocas.',
      },
    },
    'how-many-sigma': {
      to: 'the-parallax-error-share',
      release: '3.1',
      was: {
        en: 'Divide the parallax by its uncertainty, both from the panel with 14 epochs.',
        es: 'Dividir el paralaje entre su incertidumbre, ambos del panel con 14 épocas.',
      },
    },
  },
  objectives: [
    'Say why a shift between two positions is not a distance, and what a two-epoch shift assumes',
    'Say why a straight proper motion cannot describe a star that has a parallax, and read the chi-square that says so',
    'Read a parallax and a distance with an interval from a well-sampled series, and say what the interval claims',
    'Say what a relative parallax leaves out, and why too few epochs are refused',
  ],
  steps: [
    {
      sid: 'fourteen-positions',
      type: 'read',
      title: 'One star, fourteen dates',
      body: `A star&rsquo;s position on the sky has been measured at fourteen dates over
             almost two years. The data are <strong>synthetic</strong>: a star was put at a
             distance and given a motion that we chose, seen from the Earth&rsquo;s real
             orbit, and each position was given a random error of 4 milliarcseconds
             (mas). The truth is withheld until the end.
             \n\nTwo things move a star on the sky. Its own motion through space,
             its <strong>proper motion</strong>, is steady. The Earth&rsquo;s motion around the
             Sun makes a nearby star trace a small loop once a year, its
             <strong>parallax</strong>, and the nearer the star, the bigger the loop. A parallax
             of p seconds of arc is a distance of 1/p parsecs.`,
      tool: SP({ fit: 2, n: 14 }),
    },
    {
      sid: 'predict-the-shift',
      type: 'predict',
      reveal: 'the-shift',
      title: 'Does a shift give a distance?',
      body: `Take the first and the last of the fourteen positions. They differ: the
             star has moved.`,
      prompt: 'That shift between two positions&hellip;',
      options: [
        'gives the distance: the bigger the shift, the nearer the star',
        'cannot tell the star’s own motion from a parallax, so it gives no distance',
        'gives the distance if the two positions are a year apart',
        'is zero, because stars do not move',
      ],
      answer: 1,
      hints: ['What else, besides distance, moves a star between two dates?'],
      because:
        'It cannot tell the two apart. Between two dates the star has moved by its own motion and by a different part of its yearly loop, and one pair of positions has no way to say how much is which. The tool labels such a result a shift under a fixed-motion assumption, and gives no parallax or distance for it.',
      tool: SP({ fit: 0, n: 14 }),
    },
    {
      sid: 'the-shift',
      type: 'measure',
      title: 'The shift, first to last',
      body: `Set <strong>What to fit</strong> to the two-epoch shift and use all 14 epochs, so
             the shift is from the first position to the last. Read the size of the shift
             and the rate it would be if it were all motion.`,
      fields: [
        TAKE('sep', 'Size of the shift', 'sep', { unit: 'mas', want: '549' }),
        TAKE(
          'rate',
          'Rate if it were all motion, in arcseconds a year',
          'rate',
          {
            unit: '',
            want: '0.287',
          }
        ),
      ],
      validate: v => {
        if (![v.sep, v.rate].every(Number.isFinite)) return null;
        if (near(v.sep, 549, 5) && near(v.rate, 0.287, 0.004)) {
          return {
            level: 'ok',
            message:
              'The star shifted 549 mas in 1.92 years: 0.287 arcsec a year if it were all motion. The result carries its label: a shift under a fixed-motion assumption, not a parallax, so there is no distance in it.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose the two-epoch shift with 14 epochs, then read “Size of the shift” and “Rate if it were all motion”.',
        };
      },
      tool: SP({ fit: 0, n: 14 }, undefined, { fit: 0, n: 6 }),
    },
    {
      sid: 'predict-a-straight-line',
      type: 'predict',
      reveal: 'a-straight-line-fails',
      title: 'Does a straight line describe the path?',
      body: `Now fit all fourteen positions with a proper motion alone: a straight line
             at a steady speed, with no parallax.`,
      prompt: 'A straight line&hellip;',
      options: [
        'will describe the path, because stars move in straight lines',
        'will not describe it, because the yearly loop lies off any straight line',
        'will describe it if the errors are made large enough',
        'will describe it, because the loop is smaller than the errors',
      ],
      answer: 1,
      hints: [
        'Next you fit it yourself. In the panel, the rows that start “Chi-square” and “Residuals” say how well a model describes the positions.',
      ],
      because:
        'It will not. The loop is about fifteen times the 4 mas error of one position, so every position that is off the line is off it by a lot. A model that cannot make a loop cannot describe a star that makes one.',
      tool: SP({ fit: 1, n: 14 }),
    },
    {
      sid: 'a-straight-line-fails',
      type: 'measure',
      title: 'The straight line, judged',
      body: `Set <strong>What to fit</strong> to the proper motion, with 14 epochs. Read the
             chi-square of the fit and its degrees of freedom: 28 numbers (14 positions in
             two coordinates) less the four the line has.`,
      fields: [
        TAKE('chi2', 'Chi-square of the fit', 'chi2', {
          unit: '',
          want: '1576',
        }),
        TAKE('dof', 'Degrees of freedom', 'dof', { unit: '', want: '24' }),
      ],
      validate: v => {
        if (![v.chi2, v.dof].every(Number.isFinite)) return null;
        if (near(v.chi2, 1576, 12) && near(v.dof, 24, 0.5)) {
          return {
            level: 'ok',
            message:
              'A chi-square of 1576 for 24 degrees of freedom: each position misses the line by about eight of its own error bars, where a line that described the star would miss by about one. The tool says the residuals are not consistent with the errors, and the straight line is refused as a description.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose the proper motion with 14 epochs, then read “Chi-square of the fit” and “Degrees of freedom”.',
        };
      },
      tool: SP({ fit: 1, n: 14 }, undefined, { fit: 1, n: 6 }),
    },
    {
      sid: 'the-parallax',
      type: 'measure',
      title: 'Parallax and motion together',
      body: `Set <strong>What to fit</strong> to parallax and motion, with 14 epochs. Read the
             parallax, its uncertainty and the distance.`,
      fields: [
        TAKE('p', 'Parallax, relative', 'parallax', {
          unit: 'mas',
          want: '60.3',
        }),
        {
          id: 'sigma',
          label: 'Uncertainty of the parallax',
          unit: 'mas',
          want: '1.5',
        },
        TAKE('d', 'Distance, 1 over the parallax', 'distance', {
          unit: 'pc',
          want: '16.6',
        }),
      ],
      validate: v => {
        if (![v.p, v.sigma, v.d].every(Number.isFinite)) return null;
        if (
          near(v.p, 60.3, 0.5) &&
          near(v.sigma, 1.53, 0.1) &&
          near(v.d, 16.6, 0.15)
        ) {
          return {
            level: 'ok',
            message:
              'A parallax of 60.3 ± 1.5 mas is a distance of about 16.6 parsecs, and the residuals are now consistent with the errors (chi-square 13.2 for 23 degrees of freedom). A model with the loop describes the star; one without it did not.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose parallax and motion with 14 epochs, then read “Parallax, relative”, its uncertainty and “Distance, 1 over the parallax”.',
        };
      },
      tool: SP({ fit: 2, n: 14 }, undefined, { fit: 2, n: 8 }),
    },
    {
      sid: 'what-the-interval-says',
      type: 'question',
      kind: 'choice',
      title: 'What the interval says',
      body: `Read the distance in the panel, with its 68 percent interval and its 95
             percent interval, and the parallax with its uncertainty.`,
      prompt: 'Which sentence does the result support?',
      options: [
        'The star is at the distance the panel gives, exactly',
        'If the reference stars have no parallax of their own, the distance is about the middle of the 68 percent interval, and repeating the measurement would give an interval that holds the true distance about two times in three',
        'The star is certainly inside the 68 percent interval',
        'The star is at the distance the panel gives, plus or minus the uncertainty of the parallax in parsecs',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'exact',
          option: 0,
          say: 'One over the parallax is the middle of an interval and not an exact distance: with an error on the parallax, the distance has one too, and it is not even symmetric. Compare how far the interval reaches on each side of the distance.',
        },
        {
          id: 'certain',
          option: 2,
          say: 'A 68 percent interval is a statement about repeats: about one in three would miss it. “Certainly” is a claim no interval makes.',
        },
        {
          id: 'mixed-units',
          option: 3,
          say: 'The uncertainty of the parallax is in milliarcseconds. The distance’s own interval comes from 1 over the ends of the parallax’s, and is not the same number in parsecs.',
        },
      ],
      hints: [
        'Look in the panel at the line that says what the parallax is relative to, and at what an interval promises about repeats.',
      ],
      because:
        'The interval is a statement about repeats of the measurement, as in What Does ± Claim?, and about the frame: the parallax is relative to the reference stars, so the distance is never smaller than the true one if they have a parallax of their own.',
      tool: SP({ fit: 2, n: 14 }),
    },
    {
      sid: 'fewest-epochs',
      type: 'measure',
      title: 'The fewest epochs that give a parallax',
      body: `Keep <strong>What to fit</strong> at parallax and motion. The instrument opens with
             only a few epochs. Raise <strong>Epochs used</strong> one at a time and watch the
             panel&rsquo;s status after each. Find the fewest epochs for which the panel
             gives a parallax, and read that parallax there.`,
      fields: [
        TAKE('n', 'Fewest epochs that give a parallax', 'n', {
          unit: '',
          want: '8',
        }),
        TAKE('p', 'Parallax, relative, at that count', 'parallax', {
          unit: 'mas',
          want: '61.4',
        }),
      ],
      validate: v => {
        if (![v.n, v.p].every(Number.isFinite)) return null;
        if (v.n === 8 && near(v.p, 61.4, 0.1)) {
          return {
            level: 'ok',
            message:
              'Eight epochs give 61.4 ± 2.3 mas, against 60.3 ± 1.5 with all fourteen: nearly the same parallax with a wider bar. Seven epochs cover 0.88 of a year and are refused; eight cover 1.03 years. A refusal is a result, not a failure.',
          };
        }
        if (v.n > 8) {
          return {
            level: 'warn',
            message:
              'The panel gave a parallax at a lower count too. Lower “Epochs used” one at a time, and record the lowest count at which it still gives a number.',
          };
        }
        if (v.n < 8) {
          return {
            level: 'error',
            message:
              'The panel gives no parallax at that count. Raise “Epochs used” until the status changes, and record the first count that gives a number.',
          };
        }
        return {
          level: 'error',
          message:
            'Read “Parallax, relative” at the count you recorded, with parallax and motion fitted.',
        };
      },
      hints: [
        'Where does the panel say whether a parallax is constrained? Look at the first lines under “Time covered”.',
      ],
      tool: SP({ fit: 2, n: 8 }, undefined, { fit: 2, n: 5 }),
    },
    {
      sid: 'say-what-relative-means',
      type: 'question',
      kind: 'short',
      rubric:
        'Full credit for saying that a parallax needs about a year of coverage because it is the part of the motion that repeats yearly and must be told apart from the steady proper motion, and that a relative parallax is measured against reference stars that themselves have a parallax, so it is smaller than the absolute one by their mean parallax and the distance from it reads too large. Do not credit saying the distance is exact, or that relative means approximate.',
      title: 'Why a year, and what relative means',
      body: `Two things limited this distance beyond its interval: how many epochs there
             were, and the frame the parallax is measured in.`,
      prompt:
        'In two or three sentences: why does a parallax need epochs covering about a year, and what does “relative” say about the parallax you read?',
      tool: SP({ fit: 2, n: 14 }),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `A shift between two positions mixes a star&rsquo;s own motion with a parallax
             and gives no distance. A straight proper motion fitted to a star that has a
             parallax is rejected by its own chi-square, here 1576 for 24 degrees of freedom.
             With the loop in the model, fourteen epochs gave 60.3 &plusmn; 1.5 mas, about 16.6
             parsecs, with an interval. You found that the tool gives no parallax below eight
             epochs, which is the right answer, and that eight give a wider bar. The parallax is relative to the reference stars, so the
             distance is never smaller than the true one. The data were synthetic; the star
             was made at 16.67 parsecs, a parallax of 60 mas, and the interval holds that.`,
      tool: SP({ fit: 2, n: 14 }),
    },
  ],
};

// -----------------------------------------------------------------------------
// 6. A binary star's orbit
// -----------------------------------------------------------------------------
export const A_BINARY_STARS_ORBIT = {
  id: 'a-binary-stars-orbit',
  thumbnail: 'images/investigations/a-binary-stars-orbit.webp',
  title: 'A Binary Star’s Orbit',
  subtitle:
    'Positions over sixteen years, the orbit they fix, and the mass of the pair',
  duration: '20-30 min',
  level: 'Majors and upper-level astronomy',
  audience: 'intro',
  textbook: { chapter: 18, section: '18.2' },
  courseLevel: 'upper',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'algebra',
  prerequisites: ['how-far-is-that-star'],
  tags: ['observing'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'predict-the-shape': {
      to: 'predict-the-circle',
      release: '3.1',
      was: {
        en: 'Predict what shape the path on the sky of a tilted circular orbit would be.',
        es: 'Predecir qué forma tendría en el cielo la trayectoria de una órbita circular inclinada.',
      },
    },
    'a-circle-first': {
      to: 'what-the-refusal-says',
      release: '3.1',
      was: {
        en: 'Fit a circular orbit to all twelve epochs and choose what the tool reports.',
        es: 'Ajustar una órbita circular a las doce épocas y elegir qué informa la herramienta.',
      },
    },
    'the-elliptical-fit': {
      to: 'the-orbit-at-three-counts',
      release: '3.1',
      was: {
        en: 'Fit the elliptical orbit with twelve epochs and read the period, the semi-major axis and the eccentricity.',
        es: 'Ajustar la órbita elíptica con doce épocas y leer el período, el semieje mayor y la excentricidad.',
      },
    },
    'the-mass-sum': {
      to: 'the-mass-of-the-pair',
      release: '3.1',
      was: {
        en: 'Read the mass sum and the ends of its 68 percent interval with the parallax at 100 mas.',
        es: 'Leer la suma de masas y los extremos de su intervalo del 68 por ciento con el paralaje en 100 mas.',
      },
    },
    'six-epochs': {
      to: 'the-orbit-at-three-counts',
      release: '3.1',
      was: {
        en: 'Choose 6 epochs with the elliptical model and say what the tool reports: it gives no orbit below eight epochs.',
        es: 'Elegir 6 épocas con el modelo elíptico y decir qué informa la herramienta: no da órbita con menos de ocho épocas.',
      },
    },
  },
  objectives: [
    'Say why the path of a companion on the sky is an ellipse even for a circular orbit, and why a circular model is refused for an eccentric one',
    'Read an orbit from positions over time, with its period, size and eccentricity and their uncertainties',
    'Turn the size of the orbit and a parallax into astronomical units, and the period and size into a mass sum by Kepler&rsquo;s third law',
    'Say what the positions of a binary fix and what they leave open: the mass of each star, the node, and the distance behind the sum',
  ],
  steps: [
    {
      sid: 'twelve-positions',
      type: 'read',
      title: 'A companion, twelve dates',
      body: `A binary star is two stars that go round each other. Here the position of
             the fainter one, relative to the brighter, has been measured at twelve dates
             over sixteen years, each with an error of 15 milliarcseconds. The data are
             <strong>synthetic</strong>: a binary with elements we chose, seen at an angle, with
             random errors. The truth is withheld until the end.
             \n\nThe path on the sky is the orbit as seen at an angle. Its size in
             arcseconds, a, and its period, P, are what the positions fix. Kepler&rsquo;s third
             law then gives the mass of the pair, M = a³/P² in solar masses when a is in
             astronomical units and P in years, and a in astronomical units needs the distance:
             a parallax of p arcseconds makes a (au) = a (arcsec)/p. Positions alone fix only the
             <em>sum</em> of the two masses.`,
      tool: BO({ n: 12, model: 0 }),
    },
    {
      sid: 'predict-the-circle',
      type: 'predict',
      reveal: 'what-the-refusal-says',
      title: 'Will a circular orbit fit?',
      body: `A circular orbit, seen at an angle, also draws an ellipse on the sky. You are about
             to fit the twelve positions with a circular orbit, at whatever angle suits it
             best, and the fit will report a chi-square: how many times its own error bars the
             positions miss the model by, squared and added.`,
      prompt: 'The circular orbit will&hellip;',
      options: [
        'fit: a chi-square near its degrees of freedom, because a tilted circle is an ellipse on the sky',
        'not fit: a chi-square far above its degrees of freedom, because the orbit behind this ellipse is eccentric',
        'fit badly only because twelve positions are too few for any model',
        'fit better than any other model, with a chi-square well below its degrees of freedom',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'tilt-explains-it',
          option: 0,
          say: 'A tilt turns a circle into an ellipse, but it fixes the ellipse’s shape: its two axes are in the ratio the angle gives, and its center is the star. An eccentric orbit has its star off-center. Whether this path has that is what the chi-square tests.',
        },
        {
          id: 'too-few-positions',
          option: 2,
          say: 'Twelve positions are enough to fit a circle: it has fewer parameters than the positions can fix. A bad fit says the model, not the number of positions.',
        },
        {
          id: 'too-good',
          option: 3,
          say: 'A chi-square well below its degrees of freedom would mean the errors are overstated, and no model gets there by being the wrong shape.',
        },
      ],
      hints: [
        'Your prediction is held until you have read the fit. What does a chi-square close to the degrees of freedom say about a model?',
      ],
      because:
        'It will not fit. A circle seen at an angle is an ellipse with the star at its center; the true orbit is eccentric, and the star sits off-center. The chi-square says so, and the next two steps show it.',
      tool: BO({ n: 12, model: 1 }, undefined, { model: 0, n: 6 }),
    },
    {
      sid: 'a-circle-tried',
      type: 'measure',
      title: 'A circular orbit, tried',
      body: `Set <strong>Orbit model</strong> to circular, with all twelve epochs. Read the
             chi-square the panel gives for the circular fit.`,
      fields: [
        TAKE('chi2', 'Chi-square of the circular fit', 'why', {
          unit: '',
          want: '5225',
        }),
      ],
      validate: v => {
        if (![v.chi2].every(Number.isFinite)) return null;
        if (near(v.chi2, 5225, 30)) {
          return {
            level: 'ok',
            message:
              'A chi-square of 5225 for 19 degrees of freedom: each position misses the circle by about sixteen of its own error bars. The panel refuses the fit and gives no orbit.',
          };
        }
        return {
          level: 'error',
          message:
            'Set “Orbit model” to circular with 12 epochs, then read the chi-square in the panel’s refusal.',
        };
      },
      hints: [
        'Where does the panel say what is constrained, and why? Look at the line that starts “Why”.',
      ],
      tool: BO({ n: 12, model: 1 }, undefined, { model: 1, n: 6 }),
    },
    {
      sid: 'what-the-refusal-says',
      type: 'question',
      kind: 'choice',
      title: 'What the refusal says about the orbit',
      evidence: [{ step: 'a-circle-tried', field: 'chi2' }],
      compare:
        'Set your prediction beside the chi-square you read: a model that describes the positions leaves a chi-square near its degrees of freedom, and the circle left one far above.',
      body: `The panel refused the circular fit and gave no period for it.`,
      prompt: 'What does the refusal say about this binary?',
      options: [
        'Its orbit is circular, but the angle it is seen at is not the one the fit tried',
        'Its orbit is not circular: the positions miss any circle by many times their errors, so the orbit is eccentric',
        'The positions are too noisy to fit any orbit',
        'A circle fits, and the tool only warns that the fit is poor',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'wrong-angle',
          option: 0,
          say: 'The fit tried every angle, and the angle is one of its free parameters. The chi-square is what is left after the best angle.',
        },
        {
          id: 'too-noisy',
          option: 2,
          say: 'The same noise lets an elliptical orbit fit with a chi-square near its degrees of freedom. The errors are not too large for an orbit: this model is the wrong one.',
        },
        {
          id: 'note-and-report',
          option: 3,
          say: 'A warning does not undo a number. The tool gives no orbit from a model the data reject.',
        },
      ],
      hints: [
        'Where does the panel say what is constrained? Compare the chi-square with the degrees of freedom the line gives.',
      ],
      because:
        'The circular model is refused. Its chi-square is far above its degrees of freedom, so the positions miss it by many of their own error bars. The orbit is eccentric, and the data say so.',
      tool: BO({ n: 12, model: 1 }),
    },
    {
      sid: 'the-orbit-at-three-counts',
      type: 'measure',
      title: 'The orbit at 8, 10 and 12 epochs',
      body: `The instrument opens with the circular model and a few epochs. Choose the orbit
             model the positions allow. Then set <strong>Epochs used</strong> to 8, to 10 and to
             12, and at each take the period and its uncertainty. The panel gives no orbit
             at some counts and some models: that is its answer there.`,
      fields: [
        TAKE('p8', 'Period, 8 epochs', 'period', { unit: 'yr', want: '14.15' }),
        TAKE('s8', 'Uncertainty of the period, 8 epochs', 'periodErr', {
          unit: 'yr',
          want: '0.16',
        }),
        TAKE('p10', 'Period, 10 epochs', 'period', {
          unit: 'yr',
          want: '14.18',
        }),
        TAKE('s10', 'Uncertainty of the period, 10 epochs', 'periodErr', {
          unit: 'yr',
          want: '0.09',
        }),
        TAKE('p12', 'Period, 12 epochs', 'period', {
          unit: 'yr',
          want: '14.13',
        }),
        TAKE('s12', 'Uncertainty of the period, 12 epochs', 'periodErr', {
          unit: 'yr',
          want: '0.06',
        }),
      ],
      validate: v => {
        const all = [v.p8, v.s8, v.p10, v.s10, v.p12, v.s12];
        if (!all.every(Number.isFinite)) return null;
        if (
          near(v.p8, 14.15, 0.004) &&
          near(v.s8, 0.16, 0.004) &&
          near(v.p10, 14.18, 0.004) &&
          near(v.s10, 0.09, 0.004) &&
          near(v.p12, 14.13, 0.004) &&
          near(v.s12, 0.06, 0.004)
        ) {
          return {
            level: 'ok',
            message:
              'The period holds at 14.15, 14.18 and 14.13 years while its uncertainty falls from 0.16 to 0.09 to 0.06: more of the orbit does not move the period, it narrows it. Twelve epochs cover 1.16 of a period, the first count that covers more than one; below eight epochs the panel gives no orbit.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose the elliptical orbit, set “Epochs used” to 8, 10 and 12 in turn, and take “Period” and “Uncertainty of the period” at each count.',
        };
      },
      hints: [
        'Where does the panel say what is constrained? If a line starts with a refusal, change the model or the number of epochs.',
      ],
      tool: BO({ n: 12, model: 0 }, undefined, { model: 1, n: 6 }),
    },
    {
      sid: 'which-count-to-trust',
      type: 'question',
      kind: 'short',
      rubric:
        'Full credit for choosing a count and giving a reason from the three periods and their uncertainties: the period barely moves between 8, 10 and 12 epochs (14.15, 14.18, 14.13 years) while its uncertainty falls (0.16, 0.09, 0.06), and twelve epochs cover more than one period (1.16) where eight cover 0.74. A student who picks 12 for those reasons, or says all three give the same period but 12 has the smallest bar, is credited. Do not credit a choice with no reason, or choosing 8 because it is the fewest the tool accepts, or saying the period changes a lot.',
      title: 'Which epoch count would you trust?',
      body: `You took the period at three counts of epochs.`,
      prompt:
        'In two or three sentences: which count would you trust for the period, and what in your three readings is the reason?',
      tool: BO({ n: 12, model: 0 }),
    },
    {
      sid: 'from-arcseconds-to-au',
      type: 'question',
      kind: 'numeric',
      title: 'The orbit in astronomical units',
      body: `The binary&rsquo;s parallax, relative to its reference stars, is 100 mas: 0.100
             arcsecond. Turn the semi-major axis you read from the orbit fitted with twelve
             epochs into astronomical units.`,
      prompt: 'The semi-major axis',
      unit: 'AU',
      answer: 9.08,
      tolerance: 0.1,
      hints: [
        'a in au is a in arcseconds divided by the parallax in arcseconds.',
      ],
      worked:
        '0.908 ÷ 0.100 = 9.08 au. At 10 parsecs one arcsecond is 10 au, so the orbit’s 0.908 arcsecond is 9.08 au, a little more than the distance from the Sun to Saturn.',
      feedback: {
        close: 'Close. Divide the angle by the parallax, both in arcseconds.',
        'wrong-order-of-magnitude':
          'A power of ten out: divide by 0.100 arcsecond, not by 100.',
        off: 'a (arcseconds) ÷ parallax (arcseconds).',
      },
      tool: BO({ n: 12, model: 0 }),
    },
    {
      sid: 'the-mass-of-the-pair',
      type: 'measure',
      title: 'The mass of the pair',
      body: `Use the elliptical orbit with 12 epochs and set <strong>Parallax</strong> to 100 mas, the
             binary&rsquo;s parallax relative to its reference stars. Take the semi-major axis, the
             period and the parallax the panel used, then the mass sum. Its 68 percent interval
             carries the orbit&rsquo;s uncertainty and the parallax&rsquo;s, 4 mas, together: read how
             wide it is beside the mass sum.`,
      fields: [
        TAKE('a', 'Semi-major axis', 'a', { unit: 'arcsec', want: '0.908' }),
        TAKE('P', 'Period', 'period', { unit: 'yr', want: '14.13' }),
        TAKE('plx', 'Parallax used', 'plx', { unit: 'mas', want: '100' }),
        TAKE('m', 'Mass sum', 'mass', { unit: 'M_sun', want: '3.76' }),
      ],
      validate: v => {
        if (![v.a, v.P, v.plx, v.m].every(Number.isFinite)) return null;
        if (
          near(v.a, 0.908, 0.004) &&
          near(v.P, 14.13, 0.04) &&
          near(v.plx, 100, 0.5) &&
          near(v.m, 3.76, 0.03)
        ) {
          return {
            level: 'ok',
            message:
              'The two stars together weigh about 3.8 solar masses, between 3.3 and 4.2 at 68 percent. The interval is lopsided and wide, because the mass goes as the cube of the distance and the parallax is known to 4 percent.',
          };
        }
        if (Number.isFinite(v.plx) && !near(v.plx, 100, 0.5)) {
          return {
            level: 'error',
            message:
              'Set “Parallax” to 100 mas, then take “Parallax used” and “Mass sum” again.',
          };
        }
        return {
          level: 'error',
          message:
            'Use the elliptical orbit with 12 epochs and the parallax at 100 mas, then take the axis, the period, the parallax and the mass sum.',
        };
      },
      hints: [
        'Where does the panel say what is constrained and what it assumes? Look at the lines under the mass sum.',
      ],
      tool: BO({ n: 12, model: 0, plx: 100 }, [], { plx: 60 }),
    },
    {
      sid: 'say-what-the-sum-needs',
      type: 'question',
      kind: 'short',
      rubric:
        'Full credit for saying that the positions fix only the sum of the two masses, not each (it takes the stars’ motion about their common center, or radial velocities, to split it), and that the sum depends on the distance cubed, so the parallax and its frame (relative, so the distance and the sum read high) carry into the mass. Do not credit saying that the sum is exact or that the interval is only the orbit’s.',
      title: 'What the sum needs',
      body: `The mass sum came from an orbit and a parallax, each with an uncertainty.`,
      prompt:
        'In two or three sentences: what do the positions not tell you about the masses, and which input of the sum is the most dangerous to get wrong?',
      tool: BO({ n: 12, model: 0 }),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `Twelve positions over sixteen years fixed an orbit: a period of 14.13 &plusmn;
             0.06 years, a semi-major axis of 0.908 arcseconds and an eccentricity of
             0.44. A circle was refused outright, and below eight epochs the tool gave nothing. With a
             parallax of 100 mas the orbit is 9.08 au across and the pair weighs about 3.8
             solar masses, between 3.3 and 4.2 at 68 percent. Positions fix only the sum, and
             the sum is the cube of the distance: the parallax is the weakest link. The data
             were synthetic, made with a period of 14.2 years, an eccentricity of 0.45, a
             semi-major axis of 0.9 arcseconds and a parallax of 100 mas, and the fit holds
             them.`,
      tool: BO({ n: 12, model: 0 }),
    },
  ],
};

// -----------------------------------------------------------------------------
// 7. Which surface is older? (Prompt 195, CRATER_COUNTING.md; the crater
//    instruments in js/craterWidgets.js, D-R10-85)
// -----------------------------------------------------------------------------
// Three more investigations, appended here and not in a file of their own
// because the instructor bundle's closure is capped by file count (D-R10-85).
// Every number is recomputed in tests/craterLessons.test.js from the kernel
// (js/measure/craters.js) and the committed regions (frames/craters-regions.json):
// the circles are a catalog's, made by its authors, and nobody has marked these
// pictures. No age in years is computed anywhere (Prompt 196's gate).
const CRG = (values = {}, hide = []) => ({
  id: 'crater-regions',
  values,
  hide,
});
const CSF = (values = {}, hide = []) => ({
  id: 'crater-sfd',
  values,
  hide,
});
const CBD = (values = {}, hide = []) => ({
  id: 'crater-budget',
  values,
  hide,
});

export const WHICH_SURFACE_IS_OLDER = {
  id: 'which-surface-is-older',
  thumbnail: 'images/investigations/which-surface-is-older.webp',
  title: 'Which Surface Is Older?',
  subtitle:
    'Craters per area in two regions of the Moon and of Mars, and the ratio that says which is older',
  duration: '15-25 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 9, section: '9.2' },
  courseLevel: 'survey',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'arithmetic',
  prerequisites: [],
  tags: ['solar-system', 'observing'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  objectives: [
    'Say why craters per area, and not craters, say which of two surfaces is older',
    'Count the craters above one diameter in two regions, find each density with its interval, and predict which is older before reading the ratio',
    'Read a density ratio and its interval, and say what an interval that holds 1 does and does not mean',
    'Name what can make a surface look older or younger than it is: resurfacing, saturation and secondary craters',
  ],
  steps: [
    {
      sid: 'two-surfaces',
      type: 'read',
      title: 'Two surfaces, one clock',
      body: `A surface starts with no craters and collects them as it is hit.
             \n\nThe instrument shows two regions of the Moon (a highland and a dark,
             smooth mare) and two of Mars. The circles on the pictures are the craters
             that a <strong>catalog</strong> lists, made by its authors from other data.
             Nobody has marked these pictures, and nothing here is a count you made. What
             you do is choose a diameter, read the numbers, and say what they do and do not
             show. A density ratio is <em>not</em> an age in years.`,
      tool: CRG({ pair: 0, view: 0, dmin: 30 }),
    },
    {
      sid: 'which-is-older-predict',
      type: 'predict',
      reveal: 'ratio-moon',
      title: 'Which has more?',
      body: `Think about two regions of the Moon: a bright, rough highland in the south, and the dark,
             smooth Mare Tranquillitatis. Count only craters at least 30 km across.`,
      prompt: 'Per area, the highland will have&hellip;',
      options: [
        'about the same density of craters as the mare',
        'a much higher density of craters than the mare',
        'a much lower density of craters than the mare, because the mare is the larger region',
        'a higher density only if it is the larger region: density is just the count',
      ],
      answer: 1,
      hints: [
        'Decide first whether the size of a region should matter when you compare how crowded two surfaces are.',
      ],
      because:
        'A much higher density. Lava buried the craters that were already there on the mare, so it started counting again from the flood. The next steps read the counts and the densities.',
    },
    {
      sid: 'count-the-moon',
      type: 'measure',
      title: 'Count the craters at least 30 km across',
      body: `Choose the <strong>Moon</strong> and set the diameter to <strong>30 km</strong>. Read how many
             craters at least 30 km across the highland has, and how many the mare has.`,
      fields: [
        { id: 'highland', label: 'Craters in the lunar highland', want: '40' },
        { id: 'mare', label: 'Craters in the lunar mare', want: '7' },
      ],
      validate: v => {
        if (![v.highland, v.mare].every(Number.isFinite)) return null;
        if (v.highland === 40 && v.mare === 7) {
          return {
            level: 'ok',
            message:
              'Forty and seven. The highland has about six times as many, but the regions are not the same size, so the count alone is not the comparison: it has to be per area.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose the Moon, set “Count craters at least” to 30 km and read the number of craters in each region.',
        };
      },
      tool: CRG({ pair: 0, view: 0, dmin: 30, circles: 1 }),
    },
    {
      sid: 'per-area',
      type: 'measure',
      title: 'Per million square kilometers',
      body: `The highland covers about 305 thousand km² and the mare about 341 thousand, so the
             counts are not on the same footing. Read the <strong>density</strong> of each, in
             craters per million km², from the two region rows.`,
      fields: [
        {
          id: 'highland',
          label: 'Highland density, per million km²',
          want: '131.2',
        },
        { id: 'mare', label: 'Mare density, per million km²', want: '20.5' },
      ],
      validate: v => {
        if (![v.highland, v.mare].every(Number.isFinite)) return null;
        if (near(v.highland, 131.2, 0.6) && near(v.mare, 20.5, 0.3)) {
          return {
            level: 'ok',
            message:
              '131.2 and 20.5 per million km². Each comes with a 95 percent Poisson interval, 93.7 to 178.6 for the highland and 8.3 to 42.3 for the mare: a count is itself uncertain, because chance decides how many craters landed in an area.',
          };
        }
        return {
          level: 'error',
          message:
            'Keep the Moon at 30 km and read the number “per million km²” in each of the two region rows.',
        };
      },
      tool: CRG({ pair: 0, view: 0, dmin: 30, circles: 1 }),
    },
    {
      sid: 'ratio-moon',
      type: 'measure',
      title: 'How much denser, and how sure?',
      evidence: ['highland', 'mare'].map(f => ({ step: 'per-area', field: f })),
      compare:
        'Set your prediction beside your two densities: a surface that has had longer to collect craters has more per area, so the denser highland is the older surface, relative to the mare, which lava resurfaced and which started counting later.',
      body: `Read the <strong>density ratio</strong>, highland over mare, and the <strong>lower
             end of its 95 percent interval</strong>. The interval is computed exactly from the
             two counts (a Clopper&ndash;Pearson interval on the share of craters that fall in the
             highland).`,
      fields: [
        {
          id: 'ratio',
          label: 'Density ratio, highland over mare',
          want: '6.39',
        },
        { id: 'lo', label: 'Lower end of the interval', want: '2.83' },
      ],
      validate: v => {
        if (![v.ratio, v.lo].every(Number.isFinite)) return null;
        if (near(v.ratio, 6.39, 0.1) && near(v.lo, 2.83, 0.1)) {
          return {
            level: 'ok',
            message:
              'The ratio is 6.39 and the interval runs from 2.83 to 16.9. The whole interval is above 1, so the highland is denser, and the instrument says so. How much denser is far less certain: anywhere from under three times to nearly seventeen.',
          };
        }
        return {
          level: 'error',
          message:
            'Stay on the Moon at 30 km and read “Density ratio, first over second”: the first number, then the lower end of the interval in brackets.',
        };
      },
      tool: CRG({ pair: 0, view: 0, dmin: 30, circles: 1 }),
    },
    {
      sid: 'reading-the-interval',
      type: 'question',
      kind: 'choice',
      title: 'What does the interval say?',
      body: `Look at the density ratio and its interval for the Moon at 30 km in the instrument.`,
      prompt: 'Which statement is the best reading?',
      options: [
        'The highland is denser than the mare; how much denser is uncertain by a factor of about six',
        'The highland is 6.4 times older than the mare, in years',
        'The interval is so wide that the counts tell us nothing',
        'The ratio is 6.4, and the interval is only the uncertainty of the area',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'years',
          option: 1,
          say: 'A density ratio is not a ratio of ages in years. Craters accumulate at a rate that has changed, and turning a density into years needs a chronology and corrections this investigation does not apply.',
        },
        {
          id: 'useless',
          option: 2,
          say: 'The interval excludes 1, and that is a finding: the two densities differ. A wide interval limits the size of the difference, not its direction.',
        },
        {
          id: 'area',
          option: 3,
          say: 'The interval is the chance variation in how many craters landed in each area. The areas have their own, smaller uncertainty, which is not in it.',
        },
      ],
      hints: [
        'The interval holds the ratios that the counts cannot rule out. Is 1 one of them?',
      ],
      because:
        'The ratio is 6.4, with an interval from 2.8 to 16.9. The interval does not contain 1, so the highland is denser. Its width is the honest uncertainty of a count of 40 and a count of 7.',
      tool: CRG({ pair: 0, view: 0, dmin: 30, circles: 1 }),
    },
    {
      sid: 'mars-pair',
      type: 'measure',
      title: 'The same question on Mars',
      body: `Switch to <strong>Mars</strong>: a highland (Terra Sabaea) and young lava plains
             (Elysium Planitia), 12&deg; by 12&deg; each. On Mars the count is complete from
             20 km, so set the diameter to <strong>20 km</strong>. Read the density ratio, highland over
             plains, and the lower end of its interval.`,
      fields: [
        {
          id: 'ratio',
          label: 'Density ratio, highland over plains',
          want: '6.50',
        },
        { id: 'lo', label: 'Lower end of the interval', want: '3.68' },
      ],
      validate: v => {
        if (![v.ratio, v.lo].every(Number.isFinite)) return null;
        if (near(v.ratio, 6.5, 0.1) && near(v.lo, 3.68, 0.1)) {
          return {
            level: 'ok',
            message:
              'The ratio is 6.50, from 91 and 14 craters, with an interval from 3.68 to 12.4. The same finding on another world: the highland is denser. The Martian interval is narrower than the lunar one because more craters were counted.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose Mars, set “Count craters at least” to 20 km and read “Density ratio, first over second”.',
        };
      },
      tool: CRG({ pair: 1, view: 0, dmin: 20, circles: 1 }),
    },
    {
      sid: 'fewer-craters',
      type: 'question',
      kind: 'choice',
      title: 'When the verdict is “no significant difference”',
      body: `Raise the diameter on Mars to 60 km and read the verdict the instrument gives.`,
      prompt: 'What does that verdict mean?',
      options: [
        'The two surfaces have the same age',
        'These counts, at this diameter, cannot tell the two apart: the interval holds 1',
        'The count at 60 km is wrong, because the verdict at 20 km was different',
        'The plains are older, because 4 is a smaller number than 12',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'same',
          option: 0,
          say: '“No significant difference” is not a finding of equality. The interval from 0.91 to 12.8 includes ratios near 1 and ratios near 13: the counts leave all of them open.',
        },
        {
          id: 'wrong',
          option: 2,
          say: 'Both are right. Raising the diameter keeps the largest craters only, so there are fewer of them and the interval is wider. The verdict at 20 km was drawn from 105 craters, this one from 16.',
        },
      ],
      hints: ['How many craters is the ratio drawn from now?'],
      because:
        'Only 12 highland craters and 4 plains craters are that large, and the instrument reads a ratio of 3.0 with an interval from 0.91 to 12.8, and the verdict &ldquo;no significant difference&rdquo;. The interval holds 1. With 12 and 4 craters, chance alone can give a ratio of 3 from two equally old surfaces. Counting down to smaller craters, where there are more of them, is what narrows the interval again.',
      tool: CRG({ pair: 1, view: 0, dmin: 60, circles: 1 }),
    },
    {
      sid: 'what-can-go-wrong',
      type: 'question',
      kind: 'choice',
      title: 'What could make a surface look older than it is?',
      body: `A density ratio assumes that craters landed independently, at a steady rate, and stayed.
             Real surfaces break these assumptions. One large impact throws out debris that digs thousands
             of small <strong>secondary craters</strong> nearby, all at once.`,
      prompt:
        'If those secondaries are counted as ordinary craters, the surface will look&hellip;',
      options: [
        'older than it is: it has more craters than its own impact history made',
        'younger than it is: so many craters overlap that they erase each other',
        'no different, because small craters count the same as large ones',
        'no different, because the Poisson interval already allows for it',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'saturation',
          option: 1,
          say: 'Erasing craters is saturation, which makes a very old surface look younger than it is: new craters destroy older ones, and the count stops growing. Secondaries do the opposite.',
        },
        {
          id: 'small',
          option: 2,
          say: 'Small craters do not count the same: they are the ones most affected by secondaries and by saturation, and the hardest to see completely. That is why a count is made above a diameter at which it is complete.',
        },
        {
          id: 'poisson',
          option: 3,
          say: 'The interval allows for chance in the number of independent craters. Secondaries are not independent: they arrive in clusters, and the interval is then too narrow.',
        },
      ],
      hints: [
        'A secondary crater is made by a piece of one large impact, not by an impact of its own.',
      ],
      because:
        'Older than it is. Resurfacing hides old craters and makes a surface look younger; saturation does the same; secondaries add craters that are not independent and make it look older. A relative age rests on none of them having happened, and says so.',
      tool: CRG({ pair: 0, view: 0, dmin: 30, circles: 1 }),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `Above 30 km the lunar highland has 131 craters per million km² and the mare 20.5, a ratio
             of 6.4 with a 95 percent interval from 2.8 to 17: the highland is the denser. On Mars above
             20 km the highland is 6.5 times the plains, from 3.7 to 12.4. Raise the diameter and the counts
             fall and the intervals widen, until on Mars at 60 km the verdict becomes &ldquo;no significant
             difference&rdquo;, which is not the same as &ldquo;the same age&rdquo;. The ratio is not an age
             in years: it assumes one production function, no saturation, no large share of secondaries and
             a count that is complete. The deeper steps look at how the interval depends on the diameter,
             and at what the instrument refuses.`,
      tool: CRG({ pair: 0, view: 0, dmin: 30, circles: 1 }),
    },
  ],
};

// -----------------------------------------------------------------------------
// 8. Craters by size
// -----------------------------------------------------------------------------
export const CRATERS_BY_SIZE = {
  id: 'craters-by-size',
  thumbnail: 'images/investigations/craters-by-size.webp',
  title: 'Craters by Size',
  subtitle:
    'The size-frequency plot with its error bars, the slope with its interval, and a count that stops short',
  duration: '10-20 min',
  level: 'Majors and upper-level astronomy',
  audience: 'intro',
  textbook: { chapter: 9, section: '9.2' },
  courseLevel: 'majors',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'algebra',
  prerequisites: ['which-surface-is-older'],
  tags: ['solar-system', 'observing'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  objectives: [
    'Read a cumulative size-frequency plot: the number of craters at least as large as D, per area, with a Poisson interval on each point',
    'Find the slope of a power law, with its interval, and say how the number of craters in the fit sets the width of the interval',
    'Show that a count that stops short at small diameters bends the plot, and say what the flag on the slope does and does not tell you',
    'Say why the slope of the plot and the level of the plot answer different questions',
  ],
  steps: [
    {
      sid: 'a-plot-of-counts',
      type: 'read',
      title: 'A plot of how many, at least this big',
      body: `Small craters are many and large craters are few. The <strong>cumulative</strong>
             size-frequency plot counts, for each diameter <em>D</em>, all the craters at least
             that large, per area. Both axes are logarithmic, so a power law
             <em>N</em>(≥<em>D</em>) ∝ <em>D</em><sup>&minus;<em>b</em></sup> is a straight line
             whose slope is &minus;<em>b</em>. Each point carries a 95 percent Poisson interval:
             a count is uncertain because chance decides how many craters landed.
             \n\nThe craters are a catalog&rsquo;s, not marks on the picture. A dashed line is the
             power law fitted above the diameter you choose, and the readout gives its index <em>b</em> with
             an interval. Below the diameter at which the count is <em>complete</em>, points are drawn
             in a different color and are not trusted.`,
      tool: CSF({ region: 0, dmin: 30, miss: 0 }, ['miss']),
    },
    {
      sid: 'highland-slope',
      type: 'measure',
      title: 'The slope of the lunar highland',
      body: `Choose the <strong>lunar highland</strong> and fit craters at least <strong>30 km</strong>
             across, the diameter above which its count is complete. Read the cumulative index
             <em>b</em> and the two ends of its 95 percent interval.`,
      fields: [
        { id: 'b', label: 'Index b', want: '1.71' },
        { id: 'lo', label: 'Lower end of the interval', want: '1.22' },
        { id: 'hi', label: 'Upper end of the interval', want: '2.28' },
      ],
      validate: v => {
        if (![v.b, v.lo, v.hi].every(Number.isFinite)) return null;
        if (
          near(v.b, 1.71, 0.03) &&
          near(v.lo, 1.22, 0.03) &&
          near(v.hi, 2.28, 0.03)
        ) {
          return {
            level: 'ok',
            message:
              'An index of 1.71, from 1.22 to 2.28, from 40 craters. For a power law the cumulative count falls as D to the power minus 1.7: doubling the diameter leaves about 30 percent as many craters.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose the lunar highland, set “Fit craters at least” to 30 km and leave the count as given. Read the index and the two ends of its 95 percent interval.',
        };
      },
      tool: CSF({ region: 0, dmin: 30, miss: 0 }, ['miss']),
    },
    {
      sid: 'count-both-highlands',
      type: 'measure',
      title: 'How many craters does each fit hold?',
      body: `Fit the <strong>lunar highland</strong> from <strong>30 km</strong>, then the
             <strong>Martian highland</strong> from <strong>20 km</strong>, the diameters above which
             their counts are complete. For each, take the number of craters in the fit.`,
      fields: [
        TAKE('moon', 'Craters in the lunar highland fit', 'n'),
        TAKE('mars', 'Craters in the Martian highland fit', 'n'),
      ],
      validate: v => {
        if (![v.moon, v.mars].every(Number.isFinite)) return null;
        const ok = v.moon === 40 && v.mars === 91;
        return {
          level: ok ? 'ok' : 'error',
          message: ok
            ? 'Forty craters in the lunar fit and 91 in the Martian one. Keep both numbers in mind.'
            : 'Take “Craters in the fit” for the lunar highland fitted from 30 km, then for the Martian highland fitted from 20 km.',
        };
      },
      tool: CSF({ region: 1, dmin: 30, miss: 0 }, ['miss']),
    },
    {
      sid: 'narrower-predict',
      type: 'predict',
      reveal: 'mars-slope',
      title: 'Whose slope is better known?',
      body: `You have read how many craters each fit holds. The lunar highland gave an index
             with an interval 1.06 wide.`,
      prompt: 'The interval of the Martian highland’s index will be&hellip;',
      options: [
        'wider, because Martian craters are harder to measure',
        'narrower, because there are more craters in the fit',
        'the same, because a slope is a slope whatever it is fitted to',
        'impossible to say without the slope',
      ],
      answer: 1,
      hints: ['What sets how well a maximum-likelihood fit knows its slope?'],
      because:
        'Narrower. The interval of an index from n craters shrinks roughly as one over the square root of n, so 91 craters know the slope better than 40. The next step reads it.',
    },
    {
      sid: 'mars-slope',
      type: 'measure',
      title: 'The slope of the Martian highland',
      body: `Choose the <strong>Martian highland</strong> and fit craters at least
             <strong>20 km</strong> across. Read the two ends of the interval of its index.`,
      fields: [
        { id: 'lo', label: 'Lower end of the interval', want: '1.39' },
        { id: 'hi', label: 'Upper end of the interval', want: '2.09' },
      ],
      validate: v => {
        if (![v.lo, v.hi].every(Number.isFinite)) return null;
        if (near(v.lo, 1.39, 0.03) && near(v.hi, 2.09, 0.03)) {
          return {
            level: 'ok',
            message:
              'The index is 1.72, from 1.39 to 2.09: an interval about 0.7 wide, against 1.06 on the Moon. The two highlands have the same slope to within what their counts can say.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose the Martian highland (2), set “Fit craters at least” to 20 km and read the two ends of the interval of the index.',
        };
      },
      tool: CSF({ region: 2, dmin: 20, miss: 0 }, ['miss']),
    },
    {
      sid: 'thin-mare',
      type: 'measure',
      title: 'A slope from seven craters',
      body: `Choose the <strong>lunar mare</strong>, fitted from <strong>30 km</strong>. Only seven craters are
             that large. Read its index and the upper end of its interval.`,
      fields: [
        { id: 'b', label: 'Index b', want: '3.47' },
        { id: 'hi', label: 'Upper end of the interval', want: '6.47' },
      ],
      validate: v => {
        if (![v.b, v.hi].every(Number.isFinite)) return null;
        if (near(v.b, 3.47, 0.05) && near(v.hi, 6.47, 0.08)) {
          return {
            level: 'ok',
            message:
              'An index of 3.5, but the interval runs from 1.4 to 6.5. Seven craters fix a slope very loosely: this number is almost all uncertainty.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose the lunar mare (1), set “Fit craters at least” to 30 km and read the index and the upper end of its interval.',
        };
      },
      tool: CSF({ region: 1, dmin: 30, miss: 0 }, ['miss']),
    },
    {
      sid: 'does-mare-differ',
      type: 'question',
      kind: 'choice',
      title: 'Is the mare’s slope different?',
      body: `The mare&rsquo;s index is 3.5, from 1.4 to 6.5. The lunar highland&rsquo;s is 1.7, from 1.2 to 2.3.`,
      prompt: 'What can you say?',
      options: [
        'The mare has proportionally fewer large craters: 3.5 is twice 1.7',
        'The two intervals overlap widely, so seven craters cannot separate the slopes',
        'The mare must be the older surface, because its slope is steeper',
        'The mare’s index is wrong, because it is above every published value',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'number',
          option: 0,
          say: 'An index is only as good as its interval. The interval from 1.4 to 6.5 includes 1.7, so a slope equal to the highland’s is not ruled out.',
        },
        {
          id: 'steeper',
          option: 2,
          say: 'The slope is the shape of the size distribution: how fast the counts fall with diameter. The level of the plot, how many craters there are in all, is what the age rests on. A steeper slope is not an older surface.',
        },
      ],
      hints: ['Does the highland’s 1.7 lie inside the mare’s interval?'],
      because:
        'The highland’s 1.7 lies inside the mare’s interval, which is wide because it rests on seven craters. The data neither show nor rule out a difference in slope.',
      tool: CSF({ region: 1, dmin: 30, miss: 0 }, ['miss']),
    },
    {
      sid: 'roll-off',
      type: 'measure',
      title: 'A count that stops short',
      body: `A count of a picture misses the small craters first. Choose the <strong>lunar highland</strong>,
             fit craters at least <strong>20 km</strong>, below its completeness limit of 30 km, and set
             <strong>A count that stops short</strong> to <strong>100 %</strong>: every crater under 30 km is
             left out of the list, as a count of the picture would miss it. Read the index and the
             <strong>z</strong> of the check on the slope higher up: z compares the slope of the fit with
             the slope fitted only above twice its diameter, in units of the uncertainty of their
             difference, and the instrument flags a z beyond 2.`,
      fields: [
        { id: 'b', label: 'Index b', want: '1.01' },
        {
          id: 'z',
          label: 'z of the check above twice the fit diameter',
          want: '2.77',
        },
      ],
      validate: v => {
        if (![v.b, v.z].every(Number.isFinite)) return null;
        if (near(v.b, 1.01, 0.04) && near(v.z, 2.77, 0.1)) {
          return {
            level: 'ok',
            message:
              'An index of 1.0, against 1.56 with the list complete from 20 km, and a flag: above twice the fit diameter the index is 1.96, and z of 2.8 says the two slopes differ. The list made by leaving out small craters is no longer one power law.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose the lunar highland (0), set “Fit craters at least” to 20 km and “A count that stops short” to 100 %, then read the index and the z in the slope check.',
        };
      },
      tool: CSF({ region: 0, dmin: 20, miss: 100 }),
    },
    {
      sid: 'what-the-flag-says',
      type: 'question',
      kind: 'choice',
      title: 'What does the flag say?',
      body: `The instrument reports that the slope is not constant: the index above 40 km differs from the index
             of 1.0 fitted from 20 km.`,
      prompt: 'What should you conclude?',
      options: [
        'The surface really has few small craters, so 1.0 is its true slope',
        'The list does not follow one power law down to 20 km, so one index cannot describe it; the flag cannot say whether the cause is an incomplete count, saturation or a real break',
        'Nothing: small craters count the same as large ones, so the index is fine at any diameter',
        'The fit failed, because fewer than five craters were used',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'real',
          option: 0,
          say: 'Here the bend was made by leaving craters out, so the surface itself has not changed. A real roll-off from saturation or resurfacing would bend the plot in the same way, and the plot alone cannot say which.',
        },
        {
          id: 'small',
          option: 2,
          say: 'Small craters do not count the same: they are the most numerous and the hardest to count completely, and they are first to be lost to saturation. That is why the fit starts at a diameter where the count is complete.',
        },
      ],
      hints: ['What was done to the list before the fit?'],
      because:
        'The flag says the list is not one power law. It does not correct anything and it does not name a cause: a stopped-short count, saturation, resurfacing and a real change in the impactors can all bend the plot. The remedy is to fit only above the diameter where the count is complete.',
      tool: CSF({ region: 0, dmin: 20, miss: 100 }),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `A cumulative size-frequency plot counts the craters at least as large as each diameter, per area, with a
             Poisson interval on every point. The lunar highland&rsquo;s slope is 1.71 from 1.22 to 2.28
             (40 craters) and the Martian highland&rsquo;s 1.72 from 1.39 to 2.09 (91 craters): more craters,
             a narrower interval. The mare&rsquo;s 3.5 from 7 craters is nearly all uncertainty. Leave out the
             small craters and the fit drops to 1.0 and the slope check flags it: the flag says a list is not one
             power law, not why. The roll-off is <em>not</em> corrected here. The deeper steps look at how the
             interval widens as the fit rises, and at why the fit is not a line drawn through the plotted points.`,
      tool: CSF({ region: 0, dmin: 30, miss: 0 }, ['miss']),
    },
  ],
};

// -----------------------------------------------------------------------------
// 9. What a crater diameter is worth
// -----------------------------------------------------------------------------
export const WHAT_A_CRATER_DIAMETER_IS_WORTH = {
  id: 'what-a-crater-diameter-is-worth',
  thumbnail: 'images/investigations/what-a-crater-diameter-is-worth.webp',
  title: 'What a Crater Diameter Is Worth',
  subtitle:
    'One circle on a map, the four terms of its uncertainty, and why no age in years is reported',
  duration: '10-20 min',
  level: 'Upper-level astronomy',
  audience: 'intro',
  textbook: { chapter: 9, section: null },
  courseLevel: 'upper',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'algebra',
  prerequisites: ['which-surface-is-older'],
  tags: ['solar-system', 'observing'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'the-budget': {
      to: 'the-budget-by-setting',
      release: '3.1',
      was: {
        en: 'Read the uncertainty from placing the circle and from where the rim is, each as a percentage of the diameter, with the rim term at the 5 percent it starts at.',
        es: 'Leer la incertidumbre de colocar el círculo y de dónde está el borde, cada una como porcentaje del diámetro, con el término del borde en el 5 por ciento con que empieza.',
      },
    },
  },
  objectives: [
    'Read the diameter of a circle on a map, with the scale and the view stated',
    'Name the four terms of a diameter’s uncertainty (the scale, placing the circle, where the rim is, the view) and say which is largest',
    'Say why a correction larger than its own uncertainty is still a correction, and what leaving it out costs',
    'Say why this investigation reports a diameter and a density ratio but no age in years',
  ],
  steps: [
    {
      sid: 'a-circle-and-a-scale',
      type: 'read',
      title: 'From a circle to a diameter',
      body: `A diameter on a map is a length in pixels times the scale of the map. Here the map is a
             Clementine picture of the Moon&rsquo;s southern highlands at 2.02 km per pixel, and
             your circle has a <strong>center</strong> and a <strong>rim point</strong>. The instrument turns
             the circle&rsquo;s radius into kilometers, corrects for the view if you let it, and gives
             the diameter with four terms of its uncertainty: the scale, how well a hand places a circle, where
             the rim really is, and the view.
             \n\nThe map is a view of a sphere. Near the edge of the disc a circular crater is seen
             at a slant, and is squeezed along the direction toward the center of the disc. The instrument draws the
             ground circle as the ellipse it makes. The circle on the picture starts on one crater of the catalog,
             and the catalog&rsquo;s own circles can be shown to compare.`,
      tool: CBD({}, ['dmin', 'catalog', 'correct', 'recognition']),
    },
    {
      sid: 'read-the-diameter',
      type: 'measure',
      title: 'Read the diameter',
      body: `The circle is set on a large crater, with its rim point 25 pixels from the center, in the direction
             toward the center of the disc, and the view corrected. Read the <strong>diameter</strong> and its
             uncertainty.`,
      fields: [
        { id: 'D', label: 'Diameter', unit: 'km', want: '112.0' },
        {
          id: 'sigma',
          label: 'Its uncertainty (one sigma)',
          unit: 'km',
          want: '5.9',
        },
      ],
      validate: v => {
        if (![v.D, v.sigma].every(Number.isFinite)) return null;
        if (near(v.D, 112.0, 0.6) && near(v.sigma, 5.9, 0.3)) {
          return {
            level: 'ok',
            message:
              'A diameter of 112.0 km with an uncertainty of 5.9 km, 5.3 percent. The uncertainty is as large as it is for a reason the next steps take apart.',
          };
        }
        return {
          level: 'error',
          message:
            'Leave the circle as it is (center 113, 76; rim point 25 pixels away at 95 degrees; recognition 5 percent; view corrected) and read “Diameter”.',
        };
      },
      tool: CBD({}, ['dmin', 'catalog']),
    },
    {
      sid: 'largest-term-predict',
      type: 'predict',
      reveal: 'the-budget-by-setting',
      title: 'Which term is largest?',
      body: `The uncertainty of the diameter is built from four terms: the scale of the map, how
             well the circle is placed, where the rim really is, and the view. The rim term is
             a fraction of the diameter that a person chooses; the instrument starts it at 5 percent.`,
      prompt: 'With the rim term at 5 percent, the largest term is&hellip;',
      options: [
        'the scale of the map',
        'how well the circle is placed',
        'the rim, a weathered ridge with no sharp edge',
        'the view, because the crater is near the edge of the disc',
      ],
      answer: 2,
      hints: [
        'Compare the four as shares of the diameter, and ask how large each could be.',
      ],
      because:
        'Where the rim is, at 5 percent. A crater’s rim is a ridge, weathered and overlapped, and two careful people disagree about it by a few percent of the diameter. The placement of a hand and the scale are both much smaller, and the view is known well. Whether the rim stays the largest as its setting changes is what the next step tests.',
    },
    {
      sid: 'the-budget-by-setting',
      type: 'measure',
      title: 'The largest term at three settings',
      body: `The rim term is the one a person sets. Set <strong>Where the rim is:
             uncertainty</strong> to <strong>1</strong>, then <strong>5</strong>, then
             <strong>10</strong> percent, and at each setting take the size of the
             <strong>largest term</strong>. Then say which setting you would defend.`,
      fields: [
        TAKE('big1', 'Largest term, first setting, in percent', 'big'),
        TAKE('big2', 'Largest term, second setting, in percent', 'big'),
        TAKE('big3', 'Largest term, third setting, in percent', 'big'),
        { id: 'defend', label: 'The rim setting you would defend, in percent' },
      ],
      validate: (v, _ctx, got = {}) => {
        const ks = ['big1', 'big2', 'big3'];
        if (![...ks.map(k => v[k]), v.defend].every(Number.isFinite))
          return null;
        const at = ks.map(k => got[k]?.s?.recognition);
        const known = at.filter(Number.isFinite);
        // Placing the circle is 1.6 percent; the rim is the setting; the scale and the view are 0.06.
        const bad = ks.some((k, i) =>
          Number.isFinite(at[i])
            ? Math.abs(v[k] - Math.max(1.6, at[i])) > 0.15
            : v[k] < 1.5 || v[k] > 20
        );
        const same = new Set(known).size < known.length;
        const out = v.defend < 0 || v.defend > 20;
        const ok = !(bad || same || out);
        return {
          level: ok ? 'ok' : 'error',
          message: ok
            ? 'The largest term moved with your setting: placing the circle (1.6 percent) is the largest only while the rim term is set below it, and above it the largest term is the rim itself, whatever you set. The scale and the view stay near 0.06 percent. The setting is a claim about how closely two careful people would place the same rim, and the page cannot check it for you.'
            : same
              ? 'Two readings were taken at the same setting. Change the rim setting between readings, then take the largest term again.'
              : 'A reading does not match the largest term at the setting it was taken at, or the setting you would defend is outside 0 to 20 percent. Set the rim term, then take the largest term again.',
        };
      },
      tool: CBD({}, ['dmin', 'catalog']),
    },
    {
      sid: 'the-correction',
      type: 'measure',
      title: 'Leave the view out',
      body: `Switch <strong>Correct for the view</strong> off: the view is taken as straight down, and the
             circle is drawn round. Read the diameter and by how much, as a percentage, it falls.`,
      fields: [
        {
          id: 'D',
          label: 'Diameter without the correction',
          unit: 'km',
          want: '101.1',
        },
        {
          id: 'pct',
          label: 'How much smaller than with it',
          unit: '%',
          want: '9.8',
        },
      ],
      validate: v => {
        if (![v.D, v.pct].every(Number.isFinite)) return null;
        if (near(v.D, 101.1, 0.6) && near(v.pct, 9.8, 0.5)) {
          return {
            level: 'ok',
            message:
              '101.1 km, 9.8 percent less than 112.0. The correction changes the diameter by about ten percent, and its own uncertainty is 0.06 percent: leaving it out is a systematic error of nearly two of the circle’s own sigmas.',
          };
        }
        return {
          level: 'error',
          message:
            'Set “Correct for the view” to off and read the diameter; the percentage is (112.0 minus that diameter) over 112.0.',
        };
      },
      tool: CBD({ correct: 0 }, ['dmin', 'catalog']),
    },
    {
      sid: 'big-correction-small-uncertainty',
      type: 'question',
      kind: 'choice',
      title: 'A big correction, a small uncertainty',
      body: `The view changes the diameter by ten percent and adds 0.06 percent to its uncertainty.`,
      prompt: 'What does that say?',
      options: [
        'The correction is unimportant, because its uncertainty is tiny',
        'The correction is large and well known, so leaving it out would be a systematic error, not a small uncertainty',
        'The correction should be dropped, because the picture looks round without it',
        'The correction is as uncertain as the diameter, because both come from the same circle',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'tiny',
          option: 0,
          say: 'A small uncertainty in a correction says it is known well, not that it is small. A known, large effect has to be applied: leaving it out shifts every diameter the same way.',
        },
        {
          id: 'round',
          option: 2,
          say: 'The picture does look round because the squeeze is along one direction and mild at this place. The ellipse the instrument draws is the circle on the ground as the camera sees it.',
        },
      ],
      hints: [
        'How does the size of an effect differ from how well it is known?',
      ],
      because:
        'A correction can be large and certain. The view is fixed by where the crater is on the disc, which is known to a pixel. Leaving it out is not a larger error bar: it is a wrong answer by about ten percent, every time, in the same direction.',
      tool: CBD({ correct: 1 }, ['dmin', 'catalog']),
    },
    {
      sid: 'why-no-age',
      type: 'question',
      kind: 'choice',
      title: 'Why no age in years?',
      body: `This investigation, and the two before it, give a diameter, a density and a ratio of two
             densities. None gives an age in years.`,
      prompt: 'Why not?',
      options: [
        'The diameter’s uncertainty is too large to give an age',
        'An age needs a production function, corrections for saturation and secondary craters, and a completeness correction checked on craters of known size; none of that has passed its test here',
        'Craters cannot be dated, because impacts do not happen at a steady rate',
        'The Poisson intervals are too wide to give an age',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'diameter',
          option: 0,
          say: 'A diameter good to five percent is good enough for a count. The obstacles to an age are elsewhere: what the impact rate was, and how complete and how clean the count is.',
        },
        {
          id: 'steady',
          option: 2,
          say: 'Craters can be dated, by calibrating the density against samples of known age: that is exactly the chronology function an age would need. The rate is not steady, and the calibration says how it changed.',
        },
        {
          id: 'poisson',
          option: 3,
          say: 'The intervals are one part of the uncertainty of an age, and often not the largest. The count has to be complete, free of secondaries and below saturation before the density means anything in years.',
        },
      ],
      hints: ['Which of these has not been tested here?'],
      because:
        'An age needs several things that are not here: a production function and a chronology to turn a density into years, corrections for saturation and secondary craters, and a correction for what a count misses, checked on craters whose sizes are known. Until they pass their test, a density ratio is the finding, and it says which surface is older, not by how many years.',
      tool: CBD({}, ['dmin', 'catalog']),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `A circle with a center and a rim point 25 pixels away gave a diameter of 112.0 &plusmn; 5.9 km: the scale
             of the map, the placement of the circle, where the rim is, and the view, added in quadrature, with the rim,
             a fraction you set, the largest. The view changes the diameter by about ten percent and its uncertainty
             by 0.06 percent: it is a correction to apply, not an error to quote. A diameter and a density ratio are
             what this investigation reports. An age in years is not, because it needs a production function, corrections
             for saturation and secondary craters, and a completeness correction that has not passed its test.`,
      tool: CBD({}, ['dmin', 'catalog']),
    },
  ],
};

// -----------------------------------------------------------------------------
// 10. What is in this field? (Prompt 191 part 3, IMAGE_INVESTIGATIONS.md; the
//     two field instruments in js/imagingWidgets.js, the frame in
//     js/imagingField.js)
// -----------------------------------------------------------------------------
// One more investigation, appended here for the same reason as the others (the
// closure cap, D-R10-67). Every number is recomputed in tests/fieldLesson.test.js
// from the detector and injection tools. The frame is synthetic and says so.
// A step that hides a control offers no preset: one could move it unseen.
const FSO = (values = {}, hide = [], start = null) => ({
  id: 'field-sources',
  values,
  hide,
  ...(hide.length ? { presets: false } : {}),
  ...(start ? { start } : {}),
});
const FCO = (values = {}, hide = [], start = null) => ({
  id: 'field-completeness',
  values,
  hide,
  ...(hide.length ? { presets: false } : {}),
  ...(start ? { start } : {}),
});

export const WHAT_IS_IN_THIS_FIELD = {
  id: 'what-is-in-this-field',
  thumbnail: 'images/investigations/what-is-in-this-field.webp',
  title: 'What Is in This Field?',
  subtitle:
    'The sources a detector lists, the width of the stars, and the curve that says how faint a search can see',
  duration: '20-30 min',
  level: 'Majors and upper-level astronomy',
  audience: 'intro',
  textbook: { chapter: 6, section: null },
  courseLevel: 'majors',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'algebra',
  prerequisites: ['signal-noise-and-exposure'],
  tags: ['observing'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'lower-the-threshold': {
      to: 'count-the-noise',
      release: '3.1',
      was: {
        en: 'Set the threshold to 2.5 sigma, switch the placed stars on, and read how many sources are listed and how many are not a star that was placed.',
        es: 'Poner el umbral en 2,5 sigma, mostrar las estrellas colocadas y leer cuántas fuentes hay en la lista y cuántas no son una estrella colocada.',
      },
    },
  },
  objectives: [
    'Say that a list of sources is what stands out of the noise at a threshold, not what is there, and what lowering the threshold buys and costs',
    'Read the width of the stars in a frame with its uncertainty, and say why the stars added to test a search must have that width',
    'Read a completeness curve: the share of added stars found by magnitude, and the magnitudes at 50 and at 90 percent with an interval',
    'Say what a completeness curve is the answer for, one search of one frame, and what it is not',
  ],
  steps: [
    {
      sid: 'a-field-of-stars',
      type: 'read',
      title: 'A frame, and no list yet',
      body: `Below is one frame of a star field: forty stars, bright to faint, on a sky with noise.
             A detector has not yet looked at it. Three things are asked of it here: which sources
             stand out of the noise, how wide the stars are, and, the one that says how far to trust
             the other two, how faint a star it would have found.
             \n\nThe frame is <strong>synthetic</strong>: the stars were placed from a table, and
             that truth stays hidden until a step switches it on. A real frame never offers it.
             Magnitudes here are <em>instrumental</em>: minus 2.5 times the logarithm of the
             electrons a second, so a smaller number is a brighter star, and there is no zero
             point.`,
      tool: FSO({}, ['sigma', 'truth']),
    },
    {
      sid: 'predict-the-list',
      type: 'predict',
      reveal: 'how-many-sources',
      title: 'What will the list hold?',
      body: `The detector subtracts the sky, smooths the frame and lists every place that stands
             four sigma out of the noise.`,
      prompt:
        'Compared with the stars that were placed, the list will hold&hellip;',
      options: [
        'every star, and nothing else',
        'the brighter stars, with the faintest ones missed',
        'the brighter stars, and several places that are only noise',
        'about as many sources as there are stars, whichever they are',
      ],
      answer: 1,
      hints: ['What does a faint star look like beside the noise of the sky?'],
      because:
        'The brighter stars, with the faintest ones missed: a star whose light is spread over a few pixels of sky noise may not stand out of it. The next steps show what a different threshold does.',
      tool: FSO({}, ['sigma', 'truth']),
    },
    {
      sid: 'how-many-sources',
      type: 'measure',
      title: 'How many sources?',
      body: `Set <strong>Threshold</strong> to 4 sigma. Read how many sources the detector lists,
             and how many of them carry a flag.`,
      fields: [
        TAKE('n', 'Sources listed', 'sources', { unit: '', want: '30' }),
        TAKE('flagged', 'Sources carrying a flag', 'flagged', {
          unit: '',
          want: '0',
        }),
      ],
      validate: v => {
        if (![v.n, v.flagged].every(Number.isFinite)) return null;
        if (v.n === 30 && v.flagged === 0) {
          return {
            level: 'ok',
            message:
              'Thirty sources and no flags. Whether that is every star is something the list cannot say: it holds what stood out of the noise, and says nothing of what did not. Here the truth is known and the next step looks at it; in a real frame it never is.',
          };
        }
        return {
          level: 'error',
          message:
            'Set “Threshold” to 4 σ, then read “Sources listed” and “Sources carrying a flag”.',
        };
      },
      tool: FSO({ sigma: 4 }, ['truth'], { sigma: 3 }),
    },
    {
      sid: 'predict-the-noise',
      type: 'predict',
      kind: 'estimate',
      unit: 'sources',
      reveal: 'what-a-list-cannot-say',
      title: 'How many of the new sources are noise?',
      body: `Lower the threshold from 4 to 2.5 sigma and the list grows by 14 sources. A list does
             not say which of its entries are stars. You will switch the placed stars on in the
             next step, and count. Estimate first how many of the 14 new sources are not a star
             that was placed: places where noise only crossed the threshold. The estimate stays
             unmarked until the step after next.`,
      prompt: 'New sources that are only noise',
      tool: FSO({ sigma: 4 }, ['truth']),
    },
    {
      sid: 'count-the-noise',
      type: 'measure',
      title: 'A lower threshold, and the placed stars',
      body: `Set <strong>Threshold</strong> to 2.5 sigma and switch <strong>Placed stars</strong>
             to shown. Take how many sources are listed, and how many of them are not a star
             that was placed.`,
      fields: [
        TAKE('n', 'Sources listed', 'sources', { unit: 'sources', want: '44' }),
        TAKE('noise', 'Sources that are not a star that was placed', 'false', {
          unit: 'sources',
          want: '7',
        }),
      ],
      validate: v => {
        if (![v.n, v.noise].every(Number.isFinite)) return null;
        if (v.n === 44 && v.noise === 7) {
          return {
            level: 'ok',
            message:
              'Forty-four sources, seven of them noise. The threshold bought seven more stars, 37 of the 40 now listed, and cost seven places that are only noise that crossed it. At 2 sigma the list has 73 sources and 36 are noise.',
          };
        }
        return {
          level: 'error',
          message:
            'Set “Threshold” to 2.5 σ, switch “Placed stars” to shown, then take “Sources listed” and “Sources that are not a star that was placed”.',
        };
      },
      tool: FSO({ sigma: 2.5, truth: 1 }, [], { sigma: 4, truth: 0 }),
    },
    {
      sid: 'what-a-list-cannot-say',
      type: 'question',
      kind: 'choice',
      title: 'What a list cannot say about itself',
      evidence: [{ step: 'count-the-noise', field: 'noise' }],
      compare:
        'Set your estimate beside the count of sources that are only noise: with the truth switched on you could tell them apart, and the list alone could not.',
      body: `At 2.5 sigma you counted the entries that are only noise. Switch the placed stars
             off again.`,
      prompt:
        'Looking only at the list, as with a real frame, which entries are noise?',
      options: [
        'The faintest entries, because noise is always fainter than a star',
        'The list does not say: noise that crosses the threshold looks like a faint star, and only a truth that a real frame does not offer could tell them apart',
        'The flagged entries, because a flag marks noise',
        'None of them: a detector lists only stars',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'faintest-are-noise',
          option: 0,
          say: 'Some faint entries are stars and some are noise: a faint star and a bump of noise can look the same at the threshold. Look at the faintest entries with the placed stars shown.',
        },
        {
          id: 'flags-mark-noise',
          option: 2,
          say: 'A flag says an entry is crowded, near the edge, saturated or sharp. It does not say whether the entry is a star. Compare the flagged entries with the placed stars.',
        },
        {
          id: 'only-stars',
          option: 3,
          say: 'A detector lists what stands out of the noise at its threshold, and the count you took says some of those entries are not stars.',
        },
      ],
      hints: [
        'Which instrument control makes the difference between your count and the list on its own?',
      ],
      because:
        'The list does not say. It holds what stood out of the noise at the threshold, and a bump of noise that crosses it looks like a faint star. You could count the noise only because the frame is synthetic and the truth can be switched on.',
      tool: FSO({ sigma: 2.5, truth: 0 }),
    },
    {
      sid: 'the-width',
      type: 'measure',
      title: 'The width of the stars',
      body: `Set <strong>Threshold</strong> back to 4 sigma and the truth to hidden. The detector
             takes the brightest stars that are round and have no flag, fits each with a Gaussian
             and combines them. Read how many stars it used and the width (FWHM) with its
             uncertainty.`,
      fields: [
        TAKE('n', 'Stars used for the width', 'stars', { unit: '', want: '6' }),
        TAKE('w', 'Width of the stars', 'width', { unit: 'px', want: '3.00' }),
        { id: 's', label: 'Its uncertainty', unit: 'px', want: '0.02' },
      ],
      validate: v => {
        if (![v.n, v.w, v.s].every(Number.isFinite)) return null;
        if (v.n === 6 && near(v.w, 3.0, 0.03) && near(v.s, 0.02, 0.005)) {
          return {
            level: 'ok',
            message:
              'Six stars give a width of 3.00 ± 0.02 pixels, and a Gaussian and a Moffat model agree on it. It is the width of the stars in this frame and nowhere else: a different night, a different focus would give another.',
          };
        }
        return {
          level: 'error',
          message:
            'Set “Threshold” to 4 σ with the truth hidden, then read “Stars used for the width” and “Width of the stars”.',
        };
      },
      tool: FSO({ sigma: 4, truth: 0 }, ['truth'], { sigma: 2.5 }),
    },
    {
      sid: 'why-the-width',
      type: 'question',
      kind: 'choice',
      title: 'What the width is for',
      body: `The next instrument adds stars of chosen brightness to a copy of this frame and has the
             detector look again. It asks for the width of the stars it adds.`,
      prompt: 'Why use the width just measured?',
      options: [
        'The added stars must look like the real ones, or the detector is tested on a different kind of star',
        'The width sets how bright the added stars are',
        'A wider star is always easier for a detector to find',
        'The tool refuses any width but the measured one',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'wide-is-easy',
          option: 2,
          say: 'A wider star spreads the same light over more pixels, so each pixel is dimmer against the same noise, and it is harder to find.',
        },
        {
          id: 'refuses',
          option: 3,
          say: 'The instrument accepts other widths: the Width of added stars control is on it. A width that is not the frame’s own gives a curve that describes another kind of star.',
        },
      ],
      hints: ['What is being tested: the detector, on which stars?'],
      because:
        'A completeness curve says how likely this detector is to find stars like the ones added. If they are narrower or wider than the frame’s own, the curve is about stars the frame does not have.',
      tool: FCO({}, ['sigma', 'truth']),
    },
    {
      sid: 'one-magnitude',
      type: 'measure',
      title: 'Added stars, found and missed',
      body: `Twelve trials of twenty stars each were added at random places, between magnitude
             minus 3.4 and minus 1.6, and the detector looked each time. Set <strong>Width of
             added stars</strong> to the width you measured, with the threshold at 4 sigma, and read the share found in the brightest bin (minus 3.4
             to minus 3.1) and in the bin from minus 2.5 to minus 2.2.`,
      fields: [
        TAKE('bright', 'Found, magnitude −3.4 to −3.1', 'bin-34', {
          unit: '%',
          want: '100',
        }),
        TAKE('faint', 'Found, magnitude −2.5 to −2.2', 'bin-25', {
          unit: '%',
          want: '31',
        }),
      ],
      validate: v => {
        if (![v.bright, v.faint].every(Number.isFinite)) return null;
        if (near(v.bright, 100, 0.5) && near(v.faint, 31, 1)) {
          return {
            level: 'ok',
            message:
              'All 34 of the brightest were found, and 12 of 39 in the bin from −2.5 to −2.2: 31 percent, with a 68 percent interval of 23 to 40. A share of a few dozen added stars is a measured fraction, and carries the binomial uncertainty of that few.',
          };
        }
        return {
          level: 'error',
          message:
            'Use the threshold 4 σ and the width 3 px, then read the two bins’ shares (“Magnitude −3.4 to −3.1” and “Magnitude −2.5 to −2.2”).',
        };
      },
      tool: FCO({ sigma: 4, width: 3 }, ['sigma', 'truth'], { width: 4.5 }),
    },
    {
      sid: 'the-curve',
      type: 'measure',
      title: 'The curve',
      body: `The shares, bin by bin, are the completeness curve of this search of this frame. Set
             <strong>Threshold</strong> to 4 sigma and the width to the one you measured, then read
             the magnitude at which half of the added stars are found, and the one at which nine in
             ten are.`,
      fields: [
        TAKE('m50', 'Magnitude at 50 percent found', 'm50', {
          unit: 'mag',
          want: '-2.47',
        }),
        TAKE('m90', 'Magnitude at 90 percent found', 'm90', {
          unit: 'mag',
          want: '-2.87',
        }),
      ],
      validate: v => {
        if (![v.m50, v.m90].every(Number.isFinite)) return null;
        if (near(v.m50, -2.47, 0.03) && near(v.m90, -2.87, 0.03)) {
          return {
            level: 'ok',
            message:
              'Half are found at magnitude −2.47 (the interval’s edges cross at −2.52 and −2.42) and nine in ten at −2.87. The detector goes from nearly always finding a star to missing every second one in less than half a magnitude.',
          };
        }
        return {
          level: 'error',
          message:
            'Use the threshold 4 σ and the width 3 px, then read “Magnitude at 50 percent found” and “Magnitude at 90 percent found”.',
        };
      },
      tool: FCO({ sigma: 4, width: 3 }, ['truth'], { sigma: 3, width: 4.5 }),
    },
    {
      sid: 'how-faint',
      type: 'question',
      kind: 'choice',
      title: 'How faint can it see?',
      body: `You read where the curve crosses 50 and 90 percent. Someone asks you for one number.`,
      prompt: 'How faint can this detector see?',
      options: [
        'To one limiting magnitude: nothing fainter is ever found',
        'There is no single limit: the share found falls from nearly all to almost none over a range of magnitudes, and where to put a limit depends on how sure you want to be',
        'As faint as the faintest source on its list',
        'To the magnitude where the threshold is 4 sigma, a fixed property of the telescope',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'a-wall',
          option: 0,
          say: 'Look at the bins fainter than the 50 percent magnitude: a few added stars are still found there. A limit is a choice of how sure to be, not a wall.',
        },
        {
          id: 'faintest-listed',
          option: 2,
          say: 'The faintest source listed is the faintest that happened to cross the threshold, with most of its neighbors missed. A list has no memory of what it missed; the added stars supply it.',
        },
        {
          id: 'fixed-property',
          option: 3,
          say: 'The threshold is a setting of the search, not a property of the telescope. The instrument’s Threshold control changes it, and the curve follows.',
        },
      ],
      hints: ['Look at the shares, bin by bin, and not at one number.'],
      because:
        'It depends on how sure you want to be. The curve gives the whole answer: the magnitude for nine in ten, for half and for a few percent. “How faint” without a share is not a measurement, and a faintest listed source is not an answer either.',
      tool: FCO({ sigma: 4, width: 3 }, ['truth']),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `At four sigma the detector listed 30 sources and flagged none. At 2.5 sigma it listed
             44, and you counted the entries that were only noise by switching the truth on,
             which no list can do of itself. Stars of the width you measured, added at random
             places, were found nine times in ten at one magnitude and half the time at a
             fainter one: the completeness curve is how a search answers &ldquo;how
             faint&rdquo;. It belongs to this frame, this width and this threshold. The frame was
             synthetic: forty stars of a table, a sky of 90 electrons a pixel and 8 of read
             noise, and a width of 3.0 pixels, which the measurement recovered.`,
      tool: FSO({}, ['sigma', 'truth']),
    },
  ],
};

/** The lessons, in order: what the barrel registers. */
export default [
  WHAT_IS_A_MEASUREMENT,
  WHAT_DOES_PLUS_MINUS_CLAIM,
  WHEN_THE_METHOD_MUST_REFUSE,
  MEASURING_THE_MOON,
  HOW_FAR_IS_THAT_STAR,
  A_BINARY_STARS_ORBIT,
  WHICH_SURFACE_IS_OLDER,
  CRATERS_BY_SIZE,
  WHAT_A_CRATER_DIAMETER_IS_WORTH,
  WHAT_IS_IN_THIS_FIELD,
];
