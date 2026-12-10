// =============================================================================
// What a CCD Records, deeper (Prompt 86)
// -----------------------------------------------------------------------------
// The same instrument. Quantitative: counts to electrons, and the exposure at
// which the dark current's noise matches the read noise, and the size of the
// flat's correction. Advanced: how much of a saturated star is lost, and how
// many error bars that is. Every expected value is recomputed in
// tests/calibrationLessons.test.js.
// =============================================================================

const FRAMES = (values = {}) => ({
  id: 'ccd-frames',
  values: { draw: 1, exposure: 60, ...values },
});

export default {
  id: 'what-a-ccd-records',
  steps: [
    {
      sid: 'the-bias-in-electrons',
      after: 'the-flat',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'The offset in electrons',
      body: `The converter reports counts, and each count stands for a number of electrons, the <strong>gain</strong> you read from the flat. Multiplying a count by the gain gives electrons. Use the master bias level you read in the bias step.`,
      prompt: 'The bias level, in electrons',
      unit: '',
      answer: 759,
      tolerance: 10,
      hints: [
        'The bias level in counts times the gain in electrons per count.',
      ],
      worked:
        '500.4 × 1.516 = 759 electrons. The offset is large against the read noise of 8 electrons, which is the point of it: a count of 500 leaves room for the noise to go either way without reaching zero.',
      feedback: {
        close: 'Close. Multiply the counts by the gain.',
        'wrong-order-of-magnitude':
          'A power of ten out: a gain near 1.5 turns hundreds of counts into hundreds of electrons.',
        off: 'counts × gain.',
      },
      tool: FRAMES({ view: 2 }),
    },
    {
      sid: 'dark-matches-read',
      after: 'the-dark',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'When the dark current matters',
      body: `A pixel’s dark current adds noise too: the electrons it collects in a time t have a variance equal to their number, 0.1 × t. The read noise adds a variance of its own square, once per read. Use a read noise of 8.05 electrons and a dark current of 0.100 electron a second.`,
      prompt:
        'The exposure at which the dark current’s variance equals the read noise’s, in seconds',
      unit: 's',
      answer: 648,
      tolerance: 12,
      hints: [
        'The dark current’s variance is its rate times t. Set it equal to the read noise’s variance, and solve for t.',
      ],
      worked:
        '8.05² = 64.8 and 64.8 ÷ 0.100 = 648 seconds. Below about eleven minutes the read noise outweighs the dark current’s noise in an ordinary pixel, so for a short exposure the dark matters as an offset to subtract, not as noise.',
      feedback: {
        close:
          'Close. Divide the square of the read noise by the dark current.',
        'wrong-order-of-magnitude':
          'A power of ten out: the square of the read noise is about 65 electrons squared, and the dark current makes a tenth of an electron a second.',
        off: 'read noise squared ÷ dark current.',
      },
      tool: FRAMES({ view: 1 }),
    },
    {
      sid: 'the-flats-correction',
      after: 'star-b-by-calibration',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'How big the correction is',
      body: `Use the two readings of star B you took in the step on calibrating it: the raw light and the light after the flat.`,
      prompt: 'The factor the flat multiplied star B’s light by',
      unit: '',
      answer: 1.14,
      tolerance: 0.02,
      hints: ['The calibrated light divided by the raw light.'],
      worked:
        '54,083 ÷ 47,296 = 1.14: the flat raised star B’s light by 14 percent, undoing the 12 percent it read low. Its pixels were at about 87 percent of average, and 1 ÷ 0.875 = 1.14.',
      feedback: {
        close: 'Close. Divide the calibrated light by the raw light.',
        'wrong-order-of-magnitude':
          'A factor near one: the flat changes a star by tens of percent here, not by orders of magnitude.',
        off: 'calibrated ÷ raw.',
      },
      tool: FRAMES({ view: 6 }),
    },
    {
      sid: 'what-an-error-bar-cannot-see',
      after: 'cosmic-rays',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'What an error bar cannot see',
      body: `The table gives star D’s light with an error bar of about a thousand electrons, and prints the truth beside it. The error bar counts photon noise and read noise.`,
      prompt:
        'What is the one thing about star D that its error bar cannot see?',
      options: [
        'Charge that was never recorded because its pixels were full: a loss that is the same every time, which noise statistics do not count',
        'Random noise: it is too small to appear in a bar',
        'Nothing: a long enough error bar includes every error',
        'The corner’s dimming: the error bar already includes the flat',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'noise-only',
          option: 1,
          say: 'The bar is the noise, and it is small because star D is bright. The trouble is not scatter but light that is missing every time.',
        },
        {
          id: 'covers-all',
          option: 2,
          say: 'A bar can be made longer only by something that scatters. A loss that is the same on every frame does not scatter, so repeating the measurement shrinks the bar and leaves the loss.',
        },
        {
          id: 'flat',
          option: 3,
          say: 'The flat is divided out before the bar is computed, and star D is wrong after it. The missing light is in the pixels, not in the sensitivity.',
        },
      ],
      hints: [
        'Take the same frame ten times: which of the two, the scatter or the missing light, would change?',
      ],
      because:
        'An error bar describes scatter: what repeating the measurement would average away. A pixel at the full well loses the same light every time, so the bar stays small and the star stays low, and no amount of statistics flags it. Only the pixel values at the full well do.',
      tool: FRAMES({ view: 6 }),
    },
  ],
};
