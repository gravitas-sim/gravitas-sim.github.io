// =============================================================================
// Bending Light, deeper
// -----------------------------------------------------------------------------
// The same instrument. Quantitative: read the slope of the bending against the
// closest approach off the instrument and say what it means, then choose a body
// the lesson has not used, predict its bending by the formula and check it.
// Advanced: where rays bent by the Sun cross, and what a line of foci means for a
// telescope. Every expected value is recomputed in
// tests/lensingInvestigations.test.js.
// =============================================================================

const LB = (values = {}, more = {}) => ({
  id: 'light-bending',
  values,
  ...more,
});

export default {
  id: 'bending-light',
  steps: [
    {
      sid: 'read-the-slope',
      decides:
        'Which two closest approaches to read, far enough apart to give a slope the rounding does not spoil, with the mass held fixed.',
      after: 'the-far-ray',
      depth: 'quantitative',
      type: 'measure',
      title: 'The slope of the bending',
      body: `On the instrument’s logarithmic plot a power law is a straight line,
             and its slope says the power. Hold the mass at 1 solar mass. Choose
             two closest approaches, take the bending at each, and the page works
             out the slope of log(bending) against log(closest approach) between
             them. Pick them at least a factor of ten apart.`,
      fields: [
        {
          id: 'b1',
          label: 'First closest approach',
          unit: 'R☉',
          source: { tool: 'impact' },
        },
        {
          id: 'a1',
          label: 'Bending there',
          unit: 'arcsec',
          source: { tool: 'alpha' },
        },
        {
          id: 'b2',
          label: 'Second closest approach',
          unit: 'R☉',
          source: { tool: 'impact' },
        },
        {
          id: 'a2',
          label: 'Bending there',
          unit: 'arcsec',
          source: { tool: 'alpha' },
        },
        {
          id: 'slope',
          label: 'Slope of log(bending) against log(closest approach)',
          unit: '',
          decimals: 2,
          want: '-1',
          compute: v => Math.log10(v.a2 / v.a1) / Math.log10(v.b2 / v.b1),
        },
      ],
      tool: LB(
        { logM: 0, logB: 1 },
        { presets: false, withhold: ['newton', 'valid'] }
      ),
      validate: (v, _ctx, how) => {
        if (![v.b1, v.a1, v.b2, v.a2].every(Number.isFinite)) return null;
        const s1 = how?.a1?.s;
        const s2 = how?.a2?.s;
        if (s1 && s2 && s1.logM !== s2.logM) {
          return {
            level: 'error',
            message:
              'The two bendings were taken at different masses, so the slope mixes two things. Hold the mass fixed and change only the closest approach.',
          };
        }
        if (Math.max(v.b1, v.b2) / Math.min(v.b1, v.b2) < 10) {
          return {
            level: 'warn',
            message:
              'Those two closest approaches are less than a factor of ten apart, so a printed rounding shows in the slope. Take one reading much farther out.',
          };
        }
        return {
          level: 'ok',
          message:
            'The slope comes from your two readings. Try a different pair: does it change with where you take them?',
        };
      },
    },
    {
      sid: 'what-the-slope-means',
      decides:
        'What a slope of the log-log line says about how the bending depends on the closest approach, ruling out the inverse-square and the opposite sign.',
      after: 'read-the-slope',
      depth: 'quantitative',
      type: 'question',
      kind: 'choice',
      title: 'What the slope says',
      body: `The slope you worked out is the power in a power law: a slope of
             1 would mean the bending grows in proportion to the closest
             approach, and a slope of 0 would mean it does not depend on it at
             all. Use the slope the page gave you.`,
      prompt:
        'What does the slope say about the bending as a ray passes farther from the mass?',
      options: [
        'Ten times the distance gives a tenth of the bending: it is inversely proportional to the closest approach',
        'Ten times the distance gives a hundredth of the bending: it falls as the square of the distance',
        'Ten times the distance gives ten times the bending',
        'The bending does not depend on the closest approach',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'inverse-square',
          option: 1,
          say: 'Gravity’s pull on a body falls as the square of the distance, but this bending is a different quantity. A slope of −2 would drop the line two decades for every decade of distance: compare that with the slope your two readings gave.',
        },
        {
          id: 'sign',
          option: 2,
          say: 'Check the sign of your slope: a line that falls to the right has a negative slope, and the bending gets smaller as the ray passes farther out.',
        },
      ],
      hints: [
        'A slope of −1 on a log-log plot: by what factor does the bending change when the closest approach changes by a factor of ten?',
      ],
      because:
        'Equal steps in the closest approach, multiplied by ten, change the bending by one tenth each time: the bending is inversely proportional to the closest approach, which is what 4GM ÷ (c²b) says. The slope is the same wherever you read it, so the line is straight.',
      tool: LB({ logM: 0, logB: 1 }, { withhold: ['newton', 'valid'] }),
    },
    {
      sid: 'predict-a-new-body',
      decides:
        'Which body to choose and where to place the ray, far enough out for the formula to hold, and what the formula predicts before the instrument says.',
      after: 'trust-the-formula',
      depth: 'quantitative',
      type: 'measure',
      title: 'A body of your choice',
      body: `Choose a body this investigation has not used: a mass of at least 30 solar
             masses (a star cluster, a galaxy’s center) and a closest approach
             where you think the formula holds. Set them on the instrument but
             do not read the bending yet. Predict it with the rule, starting from
             the Sun’s value at one solar mass and one solar radius, and write
             your prediction in the first box. Then take the instrument’s
             bending and compare.`,
      fields: [
        {
          id: 'pred',
          label: 'Your predicted bending',
          unit: 'arcsec',
          hint: 'worked out before you take the reading',
        },
        {
          id: 'alpha',
          label: 'The instrument’s bending',
          unit: 'arcsec',
          source: { tool: 'alpha' },
        },
      ],
      tool: LB(
        { logM: 0, logB: 0 },
        { presets: false, rows: ['mass', 'impact', 'rs', 'ratio', 'alpha'] }
      ),
      validate: (v, _ctx, how) => {
        if (![v.pred, v.alpha].every(Number.isFinite)) return null;
        const s = how?.alpha?.s;
        if (s) {
          if (10 ** s.logM < 30) {
            return {
              level: 'error',
              message:
                'That reading is of a body already used in this investigation. Choose a mass of at least 30 solar masses.',
            };
          }
          const rsSun = 2.953; // km, 2GM/c² of one solar mass
          const ratio = (10 ** s.logB * 695700) / (rsSun * 10 ** s.logM);
          if (ratio < 10) {
            return {
              level: 'error',
              message:
                'The ray passes within ten Schwarzschild radii of this body, which the instrument marks as the limit of the formula. Choose a closest approach farther out, predict again, then take the reading.',
            };
          }
        }
        const off = v.pred / v.alpha;
        if (Math.abs(off - 1) <= 0.05) {
          return {
            level: 'ok',
            message:
              'Your prediction and the instrument agree to within 5 percent: the Sun’s value scaled by the mass and divided by the closest approach.',
          };
        }
        return {
          level: 'error',
          message:
            'Your prediction is not within 5 percent of the reading. Start from 1.75 arcseconds at a mass of 1 and a closest approach of 1, multiply by the mass in solar masses and divide by the closest approach in solar radii.',
        };
      },
    },
    {
      sid: 'where-the-rays-cross',
      decides:
        'Which angle and which distance to use, and in which units, to find where the limb rays meet.',
      after: 'what-1919-showed',
      depth: 'advanced',
      type: 'question',
      kind: 'numeric',
      title: 'Where the rays cross',
      body: `Rays that graze the Sun are all turned toward it by the angle the
             instrument gives at its limb, so they cross the line through its
             center at a distance <em>d</em> = R ÷ α from the Sun, where R is the
             radius and α is in radians. A telescope placed there would see the
             whole ring of the Sun's limb light focused. The astronomical unit
             is 1.496 × 10<sup>8</sup> km.`,
      prompt: 'The distance at which rays from the limb cross',
      unit: 'au',
      answer: 548,
      tolerance: 6,
      hints: [
        'd = 695,700 km ÷ 8.49 × 10⁻⁶, then divide by the astronomical unit.',
      ],
      worked:
        'd = 695,700 km ÷ 8.49 × 10⁻⁶ = 8.19 × 10¹⁰ km, which is 548 astronomical units: some thirteen times as far as Neptune. It is the nearest point of the Sun’s gravitational lens. A ray that passes farther out is bent less, so it crosses farther away: at two solar radii the bending is half and the crossing is four times as far, so the Sun’s lens is a line of foci and not a point.',
      feedback: {
        close: 'Close. Check that α is in radians when you divide R by it.',
        'wrong-order-of-magnitude':
          'A power of ten out: 8 × 10¹⁰ km divided by 1.5 × 10⁸ km per astronomical unit is hundreds.',
        off: 'd = R ÷ α with α = 8.49 × 10⁻⁶ rad, in astronomical units.',
      },
      tool: LB({ logM: 0, logB: 0 }),
    },
    {
      sid: 'a-line-of-foci',
      decides:
        'What a crossing distance that grows with the closest approach implies for a telescope, ruling out a single point focus.',
      after: 'where-the-rays-cross',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'A line of foci, and a telescope',
      body: `A ray that passes the Sun at two solar radii is bent half as far as
             one that grazes it, because the bending is inversely proportional
             to the closest approach. Work out where it crosses the line through
             the Sun’s center, then think about what that does to a telescope
             placed on that line.`,
      prompt: 'What does the Sun’s lens do for a telescope on that line?',
      options: [
        'Rays from farther out cross at greater distances, so a telescope at one distance catches light from rays that passed at one closest approach, and moving along the line picks out different rays',
        'All the rays cross at the one distance of the limb rays, so a telescope there collects them all',
        'Rays from farther out cross closer to the Sun, so the nearest point is the best place for a telescope',
        'No telescope can use the bent light, because the rays only diverge from the Sun',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'one-focus',
          option: 1,
          say: 'That would be a point focus, as a good lens makes. Here the bending depends on the closest approach: a ray at two solar radii is bent half as far, so it needs a longer run to reach the line, and it starts twice as far from it, so it crosses four times farther out.',
        },
        {
          id: 'closer',
          option: 2,
          say: 'A ray passing farther out is bent less, and it also starts farther from the line, so both changes push its crossing outward. Check which way the crossing distance moves.',
        },
      ],
      hints: [
        'The crossing distance is the ray’s closest approach divided by its bending. Both change as the closest approach changes: which wins?',
      ],
      because:
        'The crossing distance is b ÷ α, and α is 4GM ÷ (c²b), so it grows as b²: a ray at two solar radii crosses four times farther out than one at the limb. A telescope at one distance catches a bright ring from one closest approach and misses the rest; moving outward along the line brings other rays into focus. The Sun’s lens is a line of foci, and a mission has to choose where along it to go. This model leaves out the Sun’s own light, which a real telescope would have to block.',
      tool: LB({ logM: 0, logB: 0 }),
    },
  ],
};
