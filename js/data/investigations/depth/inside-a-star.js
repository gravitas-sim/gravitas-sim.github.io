// =============================================================================
// Inside a Star, deeper (Prompt 95)
// -----------------------------------------------------------------------------
// The same instrument. Quantitative: the central temperature from a dimensional
// estimate, by hand. Advanced: the central pressure in units of GM²/R⁴. Every
// expected value is recomputed in tests/interiorsInvestigations.test.js.
// =============================================================================

const PT = (values = {}) => ({ id: 'polytrope', values });

export default {
  id: 'inside-a-star',
  steps: [
    {
      sid: 'the-estimate-by-hand',
      after: 'state-the-law',
      depth: 'quantitative',
      decides:
        'Whether the by-hand temperature has the same dependence on the mass and the radius as the law you wrote down.',
      type: 'question',
      kind: 'numeric',
      title: 'The temperature by hand',
      body: `Take a gas of mean molecular weight μ = 0.6 held up against the
             weight of a star of mass <em>M</em> and radius <em>R</em>. Setting
             the thermal energy per particle, kT, equal to the gravitational
             energy per particle, GMμm<sub>u</sub> ÷ R, gives a temperature
             scale T ≈ GMμm<sub>u</sub> ÷ (kR). For the Sun,
             GM = 1.3275 × 10<sup>20</sup> m³/s², m<sub>u</sub> = 1.6605 ×
             10<sup>−27</sup> kg, k = 1.3806 × 10<sup>−23</sup> J/K and
             R = 6.957 × 10<sup>8</sup> m.
             \n\nFirst compare this scale’s dependence on <em>M</em> and
             <em>R</em> with the law you stated in the last step: does it have
             the same exponents? Then work out its value for the Sun and set it
             beside the temperature you read from the instrument.`,
      prompt: 'The temperature scale for the Sun, in millions of kelvin',
      unit: '',
      answer: 13.77,
      tolerance: 0.25,
      hints: [
        'The scale is a ratio of an energy per particle, from gravity, to Boltzmann’s constant. Which of M and R is in the numerator, and which in the denominator?',
        'Write T = G M μ m_u ÷ (k R) with the Sun’s values, and keep the units: meters, kilograms, seconds and kelvin.',
        'Multiply the three quantities in the numerator, multiply k and R in the denominator, divide, then express the result in millions of kelvin.',
      ],
      worked:
        '1.3275 × 10²⁰ × 0.6 × 1.6605 × 10⁻²⁷ = 1.3226 × 10⁻⁷, and k R = 9.605 × 10⁻¹⁵, so T = 1.377 × 10⁷ K: 13.8 million kelvin. Its dependence on M ÷ R is the law your readings gave, which is what a check on the law needs. The polytrope gives 11.8, 15 percent lower: the gap is a shape factor, because a real star is not uniform, and the model carries it where the estimate does not.',
      feedback: {
        close: 'Close. Check the molecular weight and the unit conversion.',
        'wrong-order-of-magnitude':
          'A power of ten out: the scale is of order 10⁷ kelvin.',
        off: 'T = G M μ m_u ÷ (k R), then divide by a million.',
      },
      tool: PT({ n: 3, logM: 0, logR: 0 }),
    },
    {
      sid: 'the-central-pressure',
      after: 'what-you-predicted-and-found',
      depth: 'advanced',
      decides:
        'Nothing here is a choice: the coefficient is arithmetic on the model’s own row, and the step says so.',
      type: 'question',
      kind: 'numeric',
      title: 'The central pressure in natural units',
      body: `Dimensions say the central pressure of any star is a number times
             GM² ÷ R⁴. For the Sun, GM² ÷ R⁴ is 1.127 × 10<sup>15</sup> Pa.
             Set the instrument to the Sun and read the central pressure (it
             is given in pascals), then divide. This step is arithmetic: the
             coefficient is a number the model supplies, not a law you test.`,
      prompt: 'Central pressure ÷ (GM² ÷ R⁴) for n = 3',
      unit: '',
      answer: 11.05,
      tolerance: 0.15,
      hints: [
        'What does a central pressure scale with? Dimensions say it is a number times G, M² and 1 ÷ R⁴.',
        'The instrument lists the central pressure of the model Sun in pascals: find that row.',
        'Divide the row by the natural unit given in the step.',
      ],
      worked:
        '1.2456 × 10¹⁶ ÷ 1.127 × 10¹⁵ = 11.05. The number is 1 ÷ (4π (n + 1) θ′₁²) for the polytrope, which is 11.05 for n = 3, 0.119 for n = 0, and rises with n as the star condenses.',
      feedback: {
        close: 'Close. Check the exponents when you divide.',
        'wrong-order-of-magnitude':
          'A power of ten out: the pressure is about ten times GM² ÷ R⁴.',
        off: 'Divide the central pressure by 1.127 × 10¹⁵ Pa.',
      },
      tool: PT({ n: 3, logM: 0, logR: 0 }),
    },
  ],
};
