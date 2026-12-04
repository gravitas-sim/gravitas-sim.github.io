// =============================================================================
// The Limit, deeper (Prompt 95)
// -----------------------------------------------------------------------------
// The same instrument. Quantitative: the mean density of the typical dwarf by
// hand. Advanced: how little mass more density buys near
// the limit (the student hunts the smallest density within 99 percent of it).
// Every expected value is recomputed in
// tests/interiorsInvestigations.test.js.
// =============================================================================

const WD = (values = {}, more = {}) => ({
  id: 'wd-mass-radius',
  values,
  ...more,
});

export default {
  id: 'the-limit',
  steps: [
    {
      sid: 'the-mean-density-by-hand',
      after: 'a-typical-dwarf',
      depth: 'quantitative',
      decides:
        'Nothing is chosen here: the mean density is arithmetic on the two readings, and the step says so.',
      type: 'question',
      kind: 'numeric',
      title: 'The mean density by hand',
      body: `The typical dwarf has a mass of 0.597 solar masses (1 solar mass =
             1.989 × 10<sup>30</sup> kg) and a radius of 8,864 km. The mean density
             is mass ÷ (4/3 π R³); this step is arithmetic on two readings you already
             have. Give it in units of 10<sup>5</sup> g/cm³
             (1 g/cm³ is 1,000 kg/m³); the instrument lists the same number.`,
      prompt:
        'The mean density of the typical white dwarf, in units of 10⁵ g/cm³',
      unit: '',
      answer: 4.07,
      tolerance: 0.06,
      hints: [
        'Mass: 1.188 × 10³⁰ kg. Volume: 4.19 × (8.864 × 10⁶ m)³ = 2.92 × 10²¹ m³.',
      ],
      worked:
        '1.188 × 10³⁰ ÷ 2.918 × 10²¹ = 4.07 × 10⁸ kg/m³, which is 4.07 × 10⁵ g/cm³: some 290,000 times the Sun’s mean density, 1.41 g/cm³. A teaspoon of it would weigh about two tonnes.',
      feedback: {
        close: 'Close. Check the cube of the radius and the unit conversion.',
        'wrong-order-of-magnitude':
          'A power of ten out: convert the radius to meters before cubing, and kg/m³ to g/cm³ at the end.',
        off: 'ρ = M ÷ (4/3 π R³) with R in meters, then divide by 1,000 and by 10⁵.',
      },
      tool: WD({ logRho: 6.5, muE: 2 }),
    },
    {
      sid: 'the-ninety-nine-percent-density',
      after: 'the-ceiling',
      depth: 'advanced',
      decides:
        'How finely to search the central density, and where to stop: the smallest setting whose mass reaches 99 percent of the limit.',
      type: 'measure',
      title: 'The smallest density that gets within one percent',
      body: `The mass climbs toward the limit but never reaches it, so
             “reaching it” needs a threshold. Find the <strong>smallest</strong>
             central density, on the slider’s steps of a tenth of a power of ten,
             at which the model’s mass is at least 99 percent of the limiting
             mass for two nucleons per electron. Use the row <em>Mass divided by
             the limit</em>. Enter the power of ten of the density you settled
             on and the fraction you read there.`,
      fields: [
        {
          id: 'logrho',
          label: 'Central density, log₁₀ of g/cm³',
          unit: '',
          want: '10.4',
        },
        {
          id: 'frac',
          label: 'Mass divided by the limit',
          unit: '',
          want: '0.991',
          source: { tool: 'fraction' },
        },
      ],
      validate: v => {
        if (![v.logrho, v.frac].every(Number.isFinite)) return null;
        if (v.logrho > 10.45) {
          return {
            level: 'warn',
            message:
              'That setting reaches 99 percent, but a smaller one does too. Move the slider down one step at a time and stop at the smallest that still does.',
          };
        }
        if (v.logrho < 10.35) {
          return {
            level: 'warn',
            message:
              'That setting falls just short of 99 percent. Check the row: it should read 0.990 or more.',
          };
        }
        if (Math.abs(v.frac - 0.991) > 0.002) {
          return {
            level: 'warn',
            message:
              'The fraction does not belong to that density. Set the density you entered and read “Mass divided by the limit” there.',
          };
        }
        return {
          level: 'ok',
          message:
            'Found: the mass reaches 99 percent of the limit at a central density some hundred million times the typical dwarf’s, and each further tenth of a power of ten adds a fraction of a percent. The mass saturates because the pressure is ρ^(4/3) there, and the ceiling is where that exponent stops giving a stable star.',
        };
      },
      tool: WD({ logRho: 10.4, muE: 2 }, { start: { logRho: 8, muE: 2 } }),
    },
  ],
};
