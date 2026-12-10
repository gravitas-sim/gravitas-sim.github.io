// =============================================================================
// Where Galaxies Live, deeper (Prompt 91)
// -----------------------------------------------------------------------------
// The same instrument. Quantitative: the ratio of the two shell densities, the
// volume of a shell of the strip, and how the farthest distance a galaxy can be
// seen changes with its brightness (a calculation from the distance modulus with
// the survey's limit as a premise; the strip holds no magnitude, so nothing is
// checked against it). Advanced: how much brighter a galaxy at 300 megaparsecs
// must be to make the same flux cut as one at 100, in luminosity and in
// magnitudes (the Euclidean figure), what a luminosity function adds, and what
// the statistic's limits are.
// Every expected value is recomputed in tests/cosmologyInvestigations.test.js.
// =============================================================================

const WEDGE = (values = {}) => ({ id: 'redshift-wedge', values });

export default {
  id: 'where-galaxies-live',
  steps: [
    {
      sid: 'the-density-ratio',
      decides:
        'whether the fall in density between the two shells is a ratio you can quote without the counts behind it',
      after: 'densities-and-counts',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'The ratio of the densities',
      body: `Divide the density of the near shell by that of the far one, as read: 15,800 and 4,860.`,
      prompt: 'The near density over the far density',
      unit: '',
      answer: 3.26,
      tolerance: 0.05,
      hints: ['15,800 ÷ 4,860.'],
      worked:
        '15,800 ÷ 4,860 = 3.26. The far shell holds 3.3 times fewer galaxies per volume, and the volume it surveys is larger, so it holds more in all: 217 against 92.',
      feedback: {
        close: 'Close. Near over far, not far over near.',
        'wrong-order-of-magnitude':
          'A power of ten out: the two densities differ by a small factor.',
        off: 'near ÷ far.',
      },
      tool: WEDGE({ zmax: 0.12, om: 0.3, view: 1 }),
    },
    {
      sid: 'the-volume-of-a-shell',
      decides:
        'whether the volume of the shell is the figure the density needs, and what its cube law does to the count',
      after: 'densities-and-counts',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'The volume of a shell',
      body: `The strip covers a solid angle of 120° × 0.5°, which is 0.01828 steradian. The volume between two distances r<sub>1</sub> and r<sub>2</sub> is (solid angle ÷ 3)(r<sub>2</sub>³ − r<sub>1</sub>³). Find the volume of the shell from 100 to 125 megaparsecs.`,
      prompt: 'The volume of the shell, in cubic megaparsecs',
      unit: '',
      answer: 5807,
      tolerance: 40,
      hints: ['0.01828 ÷ 3 = 0.006093, and 125³ − 100³ = 953,125.'],
      worked:
        '0.006093 × 953,125 = 5,807 cubic megaparsecs. The shell holds 92 galaxies, which is 92 ÷ 5,807 = 0.01584 per cubic megaparsec, or 15,840 per million, which the instrument shows to three figures as 15,800.',
      feedback: {
        close:
          'Close. Cube both distances, subtract, and multiply by a third of the solid angle.',
        'wrong-order-of-magnitude':
          'A power of ten out: the cubes are of order a million, the solid angle’s third of order a hundredth.',
        off: '(0.01828 ÷ 3)(125³ − 100³).',
      },
      tool: WEDGE({ zmax: 0.12, om: 0.3, view: 1 }),
    },
    {
      sid: 'the-fainter-galaxy',
      after: 'how-far-can-it-be-seen',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      decides:
        'how the farthest distance changes with brightness before working it out, and whether a few magnitudes matter',
      title: 'A fainter galaxy',
      body: `Take the galaxy you chose. Now consider one 2.5 magnitudes fainter, which is ten times less luminous. The limit is the same, 17.77. Estimate first how the greatest distance at which it passes the limit compares with the first galaxy’s, then work it out from the distance modulus.`,
      prompt:
        'The greatest distance of the fainter galaxy, as a fraction of the first one’s',
      unit: '',
      answer: 0.316,
      tolerance: 0.01,
      hints: [
        'Adding 2.5 to M adds 2.5 to m − M. How many times shorter is d when 5 log₁₀(d) falls by 2.5?',
      ],
      worked:
        'Adding 2.5 magnitudes to M lowers m − M by 2.5, so log₁₀ of the distance falls by 2.5 ÷ 5 = 0.5, and the distance is 10^−0.5 = 0.316 of the first one’s: ten times less luminous is a little over three times nearer. The volume the galaxy can be seen in falls as the cube, by a factor of about 30.',
      feedback: {
        close:
          'Close. A tenth of the light is a distance of 1 ÷ √10, not 1 ÷ 10.',
        'wrong-order-of-magnitude':
          'A power of ten out: the distance falls by a factor of about three, not thirty.',
        off: '10 to the power −0.5.',
      },
      tool: WEDGE({ zmax: 0.12, om: 0.3, view: 1 }),
    },
    {
      sid: 'how-much-brighter',
      decides:
        'whether the distance ratio enters the flux limit as itself or as its square',
      after: 'what-the-fall-allows',
      depth: 'advanced',
      type: 'question',
      kind: 'numeric',
      title: 'How much brighter',
      body: `A flux limit means a galaxy can be seen only out to a distance that grows as the square root of its luminosity. A galaxy that just makes the cut at 100 megaparsecs is out of reach at 300 unless it is brighter. How many times more luminous must it be?`,
      prompt:
        'The luminosity factor needed to reach 300 megaparsecs instead of 100',
      unit: '',
      answer: 9,
      tolerance: 0.2,
      hints: [
        'The distance is three times as far, and the flux falls as the distance squared.',
      ],
      worked:
        'The distance is 3 times as far, the flux falls as 3² = 9, so the galaxy must be 9 times as luminous. At 300 megaparsecs the survey sees only galaxies 9 times brighter than the faintest it sees at 100, and there are far fewer of those: that is the whole thinning.',
      feedback: {
        close: 'Close. The flux falls as the square of the distance ratio.',
        'wrong-order-of-magnitude':
          'A power of ten out: the factor is a small whole number.',
        off: '(300 ÷ 100)².',
      },
      tool: WEDGE({ zmax: 0.12, om: 0.3, view: 1 }),
    },
    {
      sid: 'that-in-magnitudes',
      decides:
        'whether the Euclidean figure of 2.4 magnitudes is the depth a real survey loses between the two shells',
      after: 'what-the-fall-allows',
      depth: 'advanced',
      type: 'question',
      kind: 'numeric',
      title: 'That in magnitudes',
      body: `A luminosity factor L is 2.5 log<sub>10</sub>(L) magnitudes. Turn the factor of the last step into magnitudes. This is the figure for a static, Euclidean space, with every distance a plain distance.`,
      prompt: 'The same factor, in magnitudes',
      unit: 'mag',
      answer: 2.39,
      tolerance: 0.05,
      hints: ['2.5 × log₁₀(9).'],
      worked:
        '2.5 × 0.9542 = 2.39 magnitudes. A survey with a magnitude limit loses 2.4 magnitudes of depth in the luminosity function between 100 and 300 megaparsecs, even though both shells are the same universe. That figure is for a static, Euclidean space: with the distance modulus of the expanding model at Ωm = 0.3 the two shells differ by about 2.5 magnitudes, because the luminosity distance is larger than the comoving distance by a factor 1 + z.',
      feedback: {
        close: 'Close. 2.5 times log₁₀ of the factor.',
        'wrong-order-of-magnitude':
          'A power of ten out: a few magnitudes at most.',
        off: '2.5 × log₁₀(9).',
      },
      tool: WEDGE({ zmax: 0.12, om: 0.3, view: 1 }),
    },
    {
      sid: 'what-a-luminosity-function-adds',
      after: 'that-in-magnitudes',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      decides:
        'which of three things a correction for the survey’s limit would need that the strip does not hold',
      title: 'What a luminosity function adds',
      body: `A luminosity function says how many galaxies there are of each true brightness. A flux-limited survey sees, at each distance, only the galaxies bright enough to pass the limit.`,
      prompt:
        'What would a luminosity function let you do that the strip alone cannot?',
      options: [
        'Work out what fraction of all galaxies the survey sees at each distance, and so correct the thinning to a density that could be compared between shells',
        'Remove the clustering from the strip, so that every cell holds the same number',
        'Replace the redshifts with exact distances',
        'Show that the universe is the same at every distance, without any other assumption',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'removes-clustering',
          option: 1,
          say: 'A luminosity function is about brightness, not position: it cannot smooth the clustering, which is a property of where the galaxies are.',
        },
        {
          id: 'assumption-free',
          option: 3,
          say: 'A corrected density can be compared between shells, but that the universe is the same at every distance is a thing to test, not to assume.',
        },
      ],
      hints: [
        'Ask what you would need to know to say how many galaxies at each distance the survey could not see.',
      ],
      because:
        'The luminosity function gives the share of galaxies brighter than the faintest one visible at each distance. Dividing a shell’s count by that share estimates the density of all galaxies there, and shells can then be compared. The strip’s own cut would still miss what a redshift does not carry: the extra velocity of a galaxy in its cluster smears positions along the line of sight, and galaxies were different long ago, so a galaxy of one brightness now is not what it was at a distance where we see it as it was then.',
      tool: WEDGE({ zmax: 0.12, om: 0.3, view: 1 }),
    },
    {
      sid: 'what-the-statistic-cannot-say',
      after: 'what-a-luminosity-function-adds',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      decides:
        'which limits of the variance over mean to quote with it: the number of galaxies, the shells chosen and the single line of sight',
      title: 'What the ratio cannot say',
      body: `The variance over mean of the counts in cells came from one strip half a degree thick, in cells of 5 degrees, in shells of 25 megaparsecs. Some of those shells hold a few tens of galaxies, spread over 24 cells.`,
      prompt: 'Which sentence states the ratio’s limits?',
      options: [
        'It rests on few galaxies per cell and shell, it changes with the shells and cells chosen, and it comes from one narrow line of sight, so it describes this strip and not the universe',
        'It is exact, because the counts are counts and not measurements',
        'It is a property of the universe, because every strip gives the same number',
        'It can be trusted only if it is close to 1',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'exact',
          option: 1,
          say: 'A count has a scatter of its own, about the square root of the count, and a ratio of two such numbers carries more.',
        },
        {
          id: 'same-everywhere',
          option: 2,
          say: 'A different strip, or different cells, would give a different ratio: that is what the other shells of this strip already show.',
        },
      ],
      hints: [
        'Think of what changed between the ratios of different shells of the same strip.',
      ],
      because:
        'A handful of galaxies in a cell gives a ratio that moves a good deal from shell to shell, which the other shells of this strip show (about 4 to 18 here), and cells of other sizes would give other values. One narrow line of sight also samples a few structures out of many. An interval on the ratio would put a number on the first of these; it would not remove the other two.',
      tool: WEDGE({ zmax: 0.12, om: 0.3, view: 0 }),
    },
  ],
};
