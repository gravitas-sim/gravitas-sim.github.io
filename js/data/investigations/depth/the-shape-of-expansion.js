// =============================================================================
// The Shape of Expansion, deeper (Prompt 91)
// -----------------------------------------------------------------------------
// The same instrument. Quantitative: the deceleration parameter and the share of
// dark energy implied by the best fit. Advanced: the fit's distance from 0.30 in
// standard deviations, how much wider the published interval is (0.352 +- 0.017,
// DES Collaboration 2024, ApJL 973, L14), and what that ratio says about the
// errors the instrument leaves out.
// Every expected value is recomputed in tests/cosmologyInvestigations.test.js.
// =============================================================================

const DIAGRAM = (values = {}) => ({ id: 'hubble-diagram', values });

export default {
  id: 'the-shape-of-expansion',
  steps: [
    {
      sid: 'acceleration-today',
      decides:
        'whether the sign of the deceleration parameter at the matter density found says acceleration or deceleration',
      after: 'compare-with-the-printed-fit',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'Acceleration today',
      body: `For a flat universe of matter and a cosmological constant, the deceleration parameter today is q<sub>0</sub> = Ω<sub>m</sub> ÷ 2 − Ω<sub>Λ</sub>, with Ω<sub>Λ</sub> = 1 − Ω<sub>m</sub>. A negative q<sub>0</sub> is an expansion speeding up. Use Ω<sub>m</sub> = 0.361.`,
      prompt: 'The deceleration parameter q₀ (negative for acceleration)',
      unit: '',
      answer: -0.459,
      tolerance: 0.01,
      hints: ['0.361 ÷ 2 − 0.639; or 1.5 × 0.361 − 1.'],
      worked:
        '0.1805 − 0.639 = −0.459. It is negative, so the expansion is accelerating today. The cutoff is Ω_m = 2/3: with more matter than that, gravity would still win.',
      feedback: {
        close:
          'Close. Subtract the dark-energy share from half the matter share.',
        'wrong-order-of-magnitude':
          'A power of ten out: q₀ for a universe like ours is a few tenths.',
        off: 'Ωm ÷ 2 − (1 − Ωm).',
      },
      tool: DIAGRAM({ om: 0.36, h0: 70, calib: 0, view: 1 }),
    },
    {
      sid: 'the-dark-energy-share',
      decides:
        'whether the share follows from the fit alone or also from the assumption that the universe is flat',
      after: 'compare-with-the-printed-fit',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'The share of dark energy',
      body: `In a flat universe the matter density and the cosmological constant’s density add to one. Find the cosmological constant’s share when Ω<sub>m</sub> = 0.361.`,
      prompt: 'The cosmological constant’s share, in percent',
      unit: '%',
      answer: 63.9,
      tolerance: 0.3,
      hints: ['100 × (1 − 0.361).'],
      worked:
        '100 × (1 − 0.361) = 63.9 percent. Most of the energy density of the universe, in this model, is the cosmological constant: a conclusion of the model and the flatness assumption, not of the supernovae alone.',
      feedback: {
        close: 'Close. Subtract Ωm from 1, then multiply by 100.',
        'wrong-order-of-magnitude':
          'A power of ten out: it is a share of the whole, between 0 and 100.',
        off: '100 × (1 − Ωm).',
      },
      tool: DIAGRAM({ om: 0.36, h0: 70, calib: 0, view: 1 }),
    },
    {
      sid: 'how-many-sigma-is-0-3',
      decides:
        'whether a distance of 5.6 standard deviations is to be believed, or is a sign that the errors are too small',
      after: 'the-usual-value',
      depth: 'advanced',
      type: 'question',
      kind: 'numeric',
      title: 'How many sigma',
      body: `For a single fitted parameter, a chi-square that is Δχ² above the minimum is √Δχ² standard deviations from the best fit. Use the 30.9 you read for Ω<sub>m</sub> = 0.30.`,
      prompt: 'The distance of 0.30 from the best fit, in standard deviations',
      unit: '',
      answer: 5.56,
      tolerance: 0.1,
      hints: ['The square root of 30.9.'],
      worked:
        '√30.9 = 5.56 standard deviations. A probability of about one in a hundred million if the errors are right: a number that should make you ask whether the errors are right, not whether the universe has Ωm = 0.36.',
      feedback: {
        close: 'Close. Take the square root, not the square.',
        'wrong-order-of-magnitude':
          'A power of ten out: the answer is a few, not hundreds.',
        off: 'sqrt(30.9).',
      },
      tool: DIAGRAM({ om: 0.3, h0: 70, calib: 0, view: 0 }),
    },
    {
      sid: 'the-published-interval',
      decides:
        'whether the published interval is wider because the instrument leaves out errors, or because one of the two is wrong',
      after: 'what-the-interval-leaves-out',
      depth: 'advanced',
      type: 'question',
      kind: 'numeric',
      title: 'The published interval',
      body: `The instrument’s 68% interval, 0.349 to 0.372, has a half-width of (0.372 − 0.349) ÷ 2. The published analysis of the same supernovae gives ± 0.017. Find how many times wider the published one is.`,
      prompt: 'The published half-width over this fit’s, as a ratio',
      unit: '',
      answer: 1.48,
      tolerance: 0.06,
      hints: ['The half-width is 0.0115.'],
      worked:
        '0.017 ÷ 0.0115 = 1.48. Including the errors that the supernovae share widens the interval by about half, without moving the best value much: the effect of the errors you left out, measured.',
      feedback: {
        close:
          'Close. Divide the published half-width by this fit’s half-width.',
        'wrong-order-of-magnitude':
          'A power of ten out: the published interval is a little wider, not many times.',
        off: '0.017 ÷ ((0.372 − 0.349) ÷ 2).',
      },
      tool: DIAGRAM({ om: 0.3, h0: 70, calib: 0, view: 0 }),
    },
    {
      sid: 'what-the-ratio-says',
      after: 'the-published-interval',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      decides:
        'whether the extra width of the published interval is small enough to ignore, or as large as the errors the instrument already counts',
      title: 'What the ratio says about the errors',
      body: `The published half-width is 1.48 times this fit’s. Suppose the errors the instrument leaves out are independent of the ones it counts, so that the two add in quadrature: the published half-width squared is the instrument’s squared plus the left-out errors’ squared. That is an assumption, and the published analysis is a different calculation, not a sum.`,
      prompt:
        'About how large are the left-out errors, against the counted ones?',
      options: [
        'About as large: the left-out half-width is near 0.012, against 0.0115 counted',
        'Negligible, because the published interval is only about one and a half times as wide',
        'About half as large, because 1.48 is 48 percent more than 1',
        'They cannot be compared, because the two intervals are different measurements',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'negligible',
          option: 1,
          say: 'An interval about one and a half times wider is not a small change: errors add in quadrature, and 1.48 squared is more than twice the square of 1.',
        },
        {
          id: 'linear',
          option: 2,
          say: 'Independent errors add in quadrature, not in a straight sum: take the square of each half-width, subtract, then take the root.',
        },
      ],
      hints: [
        'Square the published half-width, 0.017, and this fit’s, 0.0115, subtract one from the other, and take the square root.',
      ],
      because:
        '0.017² − 0.0115² = 0.000156, and its square root is 0.0125. The left-out errors, taken as independent, are about the size of the counted ones: roughly half of the published interval’s variance comes from errors that every supernova shares and the instrument does not have. It is an estimate that rests on the assumption of independence.',
      tool: DIAGRAM({ om: 0.3, h0: 70, calib: 0, view: 0 }),
    },
  ],
};
