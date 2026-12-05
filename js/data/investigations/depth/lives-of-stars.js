// =============================================================================
// Lives of Stars, deeper
// -----------------------------------------------------------------------------
// The same evolution playback and the same tracks. Quantitative: how fast the
// main-sequence lifetime falls with mass between two tracks, which is the
// exponent, and why it is not one number. Advanced: the mass at the turnoff of
// a cluster of a given age. Both steps came from A Star's Life in Numbers,
// which was folded into this lesson; their ids and answers are unchanged.
// =============================================================================

const EVOL = (extra = {}) => ({
  id: 'stellar-evolution',
  bind: 'star',
  autoplay: false,
  capture: false,
  ...extra,
});

export default {
  id: 'lives-of-stars',
  steps: [
    {
      sid: 'the-slope-changes',
      after: 'massive-versus-sun',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      decides:
        'Whether to give a main-sequence lifetime as one power of the mass, or to say between which masses the power holds.',
      title: 'The slope is not constant',
      body: `Between 1 and 2 solar masses the main sequence falls from 9.88 Gyr to 1.05 Gyr. If the
             lifetime goes as the mass to the power &minus;<em>k</em>, then <em>k</em> is the logarithm of the
             ratio of the lifetimes over the logarithm of 2.`,
      prompt: 'The power k between 1 and 2 solar masses',
      unit: '',
      answer: 3.23,
      tolerance: 0.1,
      hints: [
        'If the lifetime goes as the mass to the power −k, doubling the mass divides the lifetime by 2 to the power k.',
      ],
      worked:
        'log₂(9.878/1.054) = 3.23. Between 10 and 20 solar masses the same calculation gives 1.44, because among the heaviest stars the luminosity grows more slowly with mass, and larger convective cores bring more hydrogen to the burning. The lifetime is not one power of the mass, so a rule of thumb has to say where it holds.',
      feedback: {
        close:
          'Close. Take the logarithm of the ratio of the two lifetimes and divide it by the logarithm of 2.',
        'wrong-order-of-magnitude':
          'A power of ten out: k is a few, not a few tenths or tens.',
        off: 'The logarithm of the ratio of the lifetimes, divided by the logarithm of 2.',
      },
      tool: EVOL({ track: 'm200', phase: 'main-sequence' }),
    },
    {
      sid: 'the-turnoff-as-a-clock',
      after: 'the-slope-changes',
      depth: 'advanced',
      type: 'question',
      kind: 'numeric',
      decides:
        'Which mass to call the turnoff of a cluster of a given age, from the lifetime of the stars that are leaving the main sequence.',
      title: 'The turnoff as a clock',
      body: `The stars leaving the main sequence in a cluster are the ones whose lifetime equals its age.
             A cluster with a fitted age of 2.02 Gyr (cluster A of the cluster lessons) has its turnoff where
             the lifetime is 2.02 Gyr. Between 1 and 2 solar masses the lifetime goes as the mass to the power
             &minus;3.23 from 9.88 Gyr at 1 solar mass.`,
      prompt:
        'The mass of the stars at the turnoff of that cluster, in solar masses',
      unit: 'M☉',
      answer: 1.63,
      tolerance: 0.06,
      hints: [
        'The turnoff stars are the ones whose lifetime is the cluster’s age: invert the power law for the mass.',
      ],
      worked:
        '(9.878/2.022)^(1/3.23) = 1.63 M☉. A cluster of 3.16 Gyr gives 1.42. It is an interpolation between two tracks and the turnoff star is not exactly where the tracks end the main sequence, so a fit with a finer grid of isochrones will differ a little; the point is that a cluster’s age is the lifetime of its turnoff stars.',
      feedback: {
        close:
          'Close. The mass is the one whose lifetime is the age, so it comes from the power law you just used.',
        'wrong-order-of-magnitude':
          'A power of ten out: the turnoff mass is a little over one solar mass.',
        off: 'Solve 2.02 = 9.88 × M^(−3.23) for M.',
      },
      tool: EVOL({ track: 'm200', phase: 'main-sequence' }),
    },
  ],
};
