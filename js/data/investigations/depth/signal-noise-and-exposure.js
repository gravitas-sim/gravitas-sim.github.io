// =============================================================================
// Signal, Noise and Exposure, deeper (Prompt 86)
// -----------------------------------------------------------------------------
// The same calculation. Quantitative: the photon-limited signal-to-noise, and
// the shares of the noise that belong to the read noise. Advanced: the cost of
// a bright moon in time, and what a square-root law would have promised in
// magnitudes. Every expected value is recomputed in
// tests/calibrationLessons.test.js.
// =============================================================================

const SNR = (values = {}) => ({
  id: 'ccd-snr',
  values: { mag: 15, exposure: 60, radius: 5, sky: 0, target: 100, ...values },
});
// Before `four-times-longer` the curve is withheld, and before `what-limits-the-bright-star` the
// "What limits it" row (see the core lesson): they give the answers to those steps.
const SNR_HELD = (values = {}, rows = []) => ({
  ...SNR(values),
  withhold: ['curve', ...rows],
});

export default {
  id: 'signal-noise-and-exposure',
  steps: [
    {
      sid: 'only-the-stars-photons',
      after: 'one-star-one-minute',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'The ideal measurement',
      body: `If the star’s own photons were the only noise, the noise would be the square root of the star’s electrons. The star gave 33,631 electrons in the aperture.`,
      prompt: 'The signal-to-noise with only the star’s own noise',
      unit: '',
      answer: 183,
      tolerance: 2,
      hints: ['The signal over its own square root is its square root.'],
      worked:
        'The square root of 33,631 is 183. The measurement reached 152.5, so the sky, the dark current and the read noise cost about a sixth of the quality.',
      feedback: {
        close: 'Close. Take the square root of the star’s electrons.',
        'wrong-order-of-magnitude':
          'A power of ten out: the square root of tens of thousands is a couple of hundred.',
        off: 'The square root of the star’s electrons.',
      },
      tool: SNR_HELD({}, ['dominant']),
    },
    {
      sid: 'the-read-noise-role-bright',
      after: 'four-times-longer',
      depth: 'quantitative',
      type: 'question',
      kind: 'choice',
      title: 'The read noise, a bright star',
      body: `At V = 15 and 60 seconds, put the read noise’s term beside the other three in the table. The read noise is paid once in every pixel of the aperture, however long the exposure.`,
      prompt: 'What part does the read noise play in this measurement?',
      options: [
        'It is the largest term: reading the pixels limits the measurement',
        'It is a small part of the noise squared: the star’s own photons are most of it',
        'It is the whole of the noise: the star’s photons add none',
        'It is nothing: a CCD reads without noise',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'read-first',
          option: 0,
          say: 'Compare its square with the star’s own term in the table: the star’s is the larger. The read noise limits a measurement only when the star and the sky give few electrons.',
        },
        {
          id: 'no-read-noise',
          option: 3,
          say: 'The table has a term for it: 8 electrons in every pixel of the aperture, each time it is read.',
        },
      ],
      hints: [
        'Compare the read noise squared with the star’s electrons, the first term of the noise squared.',
      ],
      because:
        'The read noise is a small share of the noise squared here, so the signal-to-noise came out a little below the star’s own photon limit, and four times the exposure gave slightly more than twice the quality, not exactly twice: the read noise, paid once, matters a little less in a longer frame.',
      tool: SNR(),
    },
    {
      sid: 'what-the-moon-costs',
      after: 'exposure-for-the-target',
      depth: 'advanced',
      type: 'question',
      kind: 'numeric',
      title: 'What the moon costs',
      body: `Read the exposure that reaches a signal-to-noise of 100 for this star at a dark site (the first sky choice) and under a bright moon, 89.4 seconds.`,
      prompt:
        'How many times longer is the exposure under the moon than at the dark site',
      unit: '',
      answer: 3.05,
      tolerance: 0.1,
      hints: [
        'Choose “a dark site”, read the exposure for the target, and divide 89.4 by it.',
      ],
      worked:
        '89.4 ÷ 29.3 = 3.05: the moon triples the exposure. The same star gives the same signal; the sky’s extra photons add noise, and the only way to buy the lost quality back is time.',
      feedback: {
        close: 'Close. Divide the moon’s exposure by the dark site’s.',
        'wrong-order-of-magnitude':
          'A small factor, a few at most: both exposures are tens of seconds.',
        off: 'moon exposure ÷ dark-site exposure.',
      },
      tool: SNR({ sky: 0 }),
    },
    {
      sid: 'which-pairs-are-read-limited',
      after: 'faintest-star',
      depth: 'advanced',
      type: 'predict',
      reveal: 'what-sets-the-regime',
      title: 'Which of these is read-limited',
      body: `Take a 3 pixel aperture at a dark site and four pairs of a star’s magnitude and an exposure: V = 15 for 60 s, V = 17 for 10 s, V = 19 for 10 s and V = 19 for 300 s. A measurement is read-limited when the read noise squared is the largest of the four terms. Do not set any of these in the instrument yet.`,
      prompt: 'Which of the four pairs are read-limited?',
      options: [
        'The two faintest stars: V = 19 for 10 s and V = 19 for 300 s',
        'The two 10 s exposures: V = 17 and V = 19',
        'Only V = 19 for 10 s, the faintest star in the shortest exposure',
        'The two brightest stars: V = 15 for 60 s and V = 17 for 10 s',
      ],
      answer: 1,
      hints: [
        'Ask of each pair whether the star and the sky give many electrons in that exposure, or few.',
      ],
      because:
        'The two 10 s exposures. In ten seconds a star and the dark sky give so few electrons that the fixed read noise of every pixel is the largest term, however faint the star. In 300 s the faintest star has collected enough sky that the sky is the largest term, and the brightest in a minute is limited by its own photons. Faint alone is not read-limited, and short alone is not: it takes few electrons, and so both.',
      tool: SNR({ mag: 13, exposure: 30, radius: 3 }),
    },
    {
      sid: 'test-the-pairs',
      after: 'which-pairs-are-read-limited',
      depth: 'advanced',
      type: 'measure',
      title: 'Test three pairs',
      body: `Choose <strong>three</strong> of the pairs, or any other magnitude and exposure you want to test, keeping a 3 pixel aperture at a dark site. For each, set it in the instrument and take the <strong>read noise’s share of the noise squared</strong>. Choose pairs that can show where the answer changes.`,
      fields: [
        {
          id: 'first',
          label: 'Read noise’s share, first pair',
          unit: '%',
          want: '77',
          source: { tool: 'read-share' },
        },
        {
          id: 'second',
          label: 'Read noise’s share, second pair',
          unit: '%',
          want: '10',
          source: { tool: 'read-share' },
        },
        {
          id: 'third',
          label: 'Read noise’s share, third pair',
          unit: '%',
          want: '45',
          source: { tool: 'read-share' },
        },
      ],
      validate: v => {
        const shares = [v.first, v.second, v.third];
        if (!shares.every(Number.isFinite)) return null;
        if (shares.some(x => x <= 0 || x >= 100))
          return {
            level: 'error',
            message:
              'A share of the noise squared is above 0 and below 100 percent: the read noise, the star and the sky each add some. Read each pair’s share again. You can try again.',
          };
        if (new Set(shares).size < 3) {
          return {
            level: 'error',
            message:
              'Two of your readings are the same, so two of your pairs gave the same share. Set three different pairs and take the share for each. You can try again.',
          };
        }
        const read = shares.filter(x => x > 50).length;
        const other = shares.filter(x => x <= 30).length;
        if (read && other) {
          return {
            level: 'ok',
            message:
              'Your pairs reach both sides: where the read noise is more than half of the noise squared the pair is read-limited, and where it is a small share another term is larger. The change is between your pairs.',
          };
        }
        if (!read) {
          return {
            level: 'error',
            message:
              'None of your three pairs has the read noise as more than half of the noise squared, so none of them shows a read-limited measurement. Take one with few electrons: a fainter star or a shorter exposure. You can try again.',
          };
        }
        return {
          level: 'error',
          message:
            'None of your three pairs has the read noise as a small share (30 percent or less), so none shows where it stops being the largest term. Take one with more electrons: a brighter star or a longer exposure. You can try again.',
        };
      },
      tool: SNR({ mag: 13, exposure: 30, radius: 3 }),
    },
    {
      sid: 'what-sets-the-regime',
      after: 'test-the-pairs',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'What decided it',
      evidence: [
        { step: 'test-the-pairs', field: 'first' },
        { step: 'test-the-pairs', field: 'second' },
        { step: 'test-the-pairs', field: 'third' },
      ],
      compare:
        'Set your prediction beside your three shares. The read noise is the largest term where the star and the sky give few electrons, a faint star in a short exposure, and a small share where either gives many.',
      body: `You have measured the read noise’s share at three pairs.`,
      prompt: 'What decided whether a pair was read-limited?',
      options: [
        'The star’s magnitude alone: faint stars are always read-limited',
        'The exposure alone: short exposures are always read-limited',
        'Whether the star and the sky give few enough electrons in the aperture that the read noise, paid in every pixel, is the largest term',
        'Nothing: the read noise is the same share of every measurement',
      ],
      answer: 2,
      misconceptions: [
        {
          id: 'faint-alone',
          option: 0,
          say: 'A V = 19 star is faint in both exposures, yet a long one is sky-limited. Compare your pairs: the star’s magnitude is only one of the two things that set the electrons.',
        },
        {
          id: 'short-alone',
          option: 1,
          say: 'A bright star gives many electrons even in a short exposure. Compare your pairs: the exposure is only one of the two things that set the electrons.',
        },
      ],
      hints: [
        'Look at which of your pairs had a large share and which had a small one, and what the two groups differ in.',
      ],
      because:
        'The read noise squared is a fixed price for every pixel of every frame; the star’s and the sky’s noise squared grow with their electrons. Where those are few, the read noise is largest: the camera limits the measurement, and more time buys more than the square-root law. Where the sky or the star gives many, that term is the largest: the measurement is sky-limited or photon-limited, the regime of the square-root law, where a longer exposure buys only the square root of the time.',
      tool: SNR({ mag: 13, exposure: 30, radius: 3 }),
    },
    {
      sid: 'the-read-noise-role-faint',
      // Anchored at the core step it follows at the quantitative depth; it is
      // written after `what-sets-the-regime`, so it is laid after the advanced
      // prediction of which pairs are read-limited and its reading, which it
      // would otherwise give away (V = 19 for 10 s is one of the four pairs).
      after: 'faintest-star',
      depth: 'quantitative',
      type: 'question',
      kind: 'choice',
      title: 'The read noise, a faint star',
      body: `At V = 19 and 10 seconds, put the read noise’s term beside the other three in the table.`,
      prompt: 'What does the read noise do to this measurement?',
      options: [
        'It is a small part of the noise: the star’s photons dominate, as for the bright star',
        'It is the largest term: the camera, not the sky or the star, sets the signal-to-noise',
        'It is the same share as for the bright star, because the camera is the same',
        'It cancels in the ratio of signal to noise',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'same-as-bright',
          option: 2,
          say: 'The camera is the same, but the read noise is a share of a total, and the total is much smaller for a faint star in a short exposure. Compare the terms in the table.',
        },
      ],
      hints: [
        'The star gives only a few electrons a second here. Which term is largest in the table?',
      ],
      because:
        'The read noise is paid per pixel and per frame, whatever the star gives, so for a faint star in a short exposure it is the largest term. A faint star in a short exposure is limited by the camera, not by the sky or the star.',
      tool: SNR({ mag: 19, exposure: 10, radius: 3 }),
    },
    {
      sid: 'gain-against-the-law',
      after: 'what-sets-the-regime',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'The instrument against the square-root law',
      body: `In the faintest-star step, four times the exposure reached about 0.96 magnitude fainter. A pure square-root law, with the star’s own photons as the only noise, promises 0.75 magnitude, 2.5 times the base-ten logarithm of 2.`,
      prompt: 'Why did the instrument gain more than the law promises?',
      options: [
        'The instrument’s star got brighter with the exposure',
        'At the faint limit the read noise is a large share, and it is paid once: a longer frame gains faster than the square-root law, which holds where a term that grows with time is the largest',
        'The square-root law is wrong for every star',
        'The instrument rounds the magnitude up',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'brighter',
          option: 0,
          say: 'The star’s rate is the same in both exposures; only the time changes.',
        },
      ],
      hints: [
        'Which of the four terms does not grow with the exposure, and does it matter at the faint limit?',
      ],
      because:
        'The faintest star at a signal-to-noise of 5 is partly read-limited, so its noise grows more slowly than the square root of the time and the gain exceeds 0.75. The square-root law is the law of the sky-limited and photon-limited regime; a read-limited exposure gains more.',
      tool: SNR(),
    },
    {
      sid: 'read-noise-crossover',
      after: 'gain-against-the-law',
      depth: 'advanced',
      type: 'question',
      kind: 'numeric',
      title: 'Where the sky takes over from the camera',
      body: `Your pairs showed that the read noise stops being the largest term as the exposure grows. The read noise squared is paid once per exposure, the sky’s and the dark current’s noise squared grow with the exposure. For a dark site the sky gives 1.41 electrons a second in each pixel and the dark current 0.10; the read noise is 8 electrons. This is a check on the crossover your pairs bracketed, for a star faint enough that its own electrons are few.`,
      prompt:
        'The exposure at which the sky’s and the dark’s noise squared in a pixel equal the read noise squared, in seconds',
      unit: 's',
      answer: 42.4,
      tolerance: 1.5,
      hints: ['Set (1.41 + 0.10) × t equal to 8², then solve for t.'],
      worked:
        '64 ÷ (1.408 + 0.100) = 42.4 seconds. Below it the camera’s read noise is the larger term and a longer exposure buys more than the square root; above it the sky is, and the square-root law takes over. A 10 second exposure of the faint star was well inside the read-limited regime; a 300 second one is well outside it.',
      feedback: {
        close:
          'Close. Divide the read noise squared by the electrons a second the sky and the dark give a pixel together.',
        'wrong-order-of-magnitude': 'Tens of seconds: 64 divided by about 1.5.',
        off: '8² ÷ (1.41 + 0.10).',
      },
      tool: SNR({ mag: 19, exposure: 10, radius: 3, sky: 0 }),
    },
  ],
};
