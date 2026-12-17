// =============================================================================
// Where Galaxies Live
// -----------------------------------------------------------------------------
// Content only, no imports (see the-expanding-universe.js for the conventions).
// The instrument is the cosmology family's "redshift-wedge" tool
// (js/cosmologyWidgets.js over js/kernels/cosmology/flrw.js): 2,911 SDSS galaxies
// of a strip 120 degrees by 0.5 degree, placed by right ascension and by the
// comoving distance their redshifts give, with the clustering of counts in cells
// and the density in two shells. The sample is flux limited (r < 17.77), so
// its thinning is selection, not structure: a preview of the selection-effects
// investigations. Numbers are checked by tests/cosmologyInvestigations.test.js.
// =============================================================================

/** The rows that state the cause of the thinning in the readout's own words. */
const HOLD = ['how'];
/** The rows that would answer the prediction of the shells' densities. */
const HOLD_SHELLS = ['how', 'near', 'far', 'nearN', 'farN'];
const WEDGE = (values = {}, withhold) => ({
  id: 'redshift-wedge',
  values,
  ...(withhold ? { withhold } : {}),
});
const NEAR = { zmax: 0.04, om: 0.3, view: 0 };
const ALL = { zmax: 0.12, om: 0.3, view: 0 };
const DENSITY = { zmax: 0.12, om: 0.3, view: 1 };
/** A number to one decimal as the author writes it in a message. */
const tenths = x => Math.round(x * 10) / 10;
/** The step this lesson replaced, with its successor and what it asked, in both languages. */
const WAS = (to, en, es) => ({ to, release: '3.1', was: { en, es } });

const WHERE_GALAXIES_LIVE = {
  id: 'where-galaxies-live',
  thumbnail: 'images/investigations/where-galaxies-live.webp',
  title: 'Where Galaxies Live',
  subtitle:
    'A wedge of the sky from the Sloan survey: its clustering, and what a thinning can and cannot mean',
  duration: '12-22 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 28, section: null },
  courseLevel: 'majors',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'algebra',
  prerequisites: ['the-expanding-universe'],
  tags: ['galaxies', 'observing'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'predict-the-clumping': WAS(
      'clumping-by-distance',
      'Divide the strip into 24 cells of 5 degrees of right ascension, in each shell of distance, and count the galaxies in each. The ratio of variance to mean for these galaxies will be about 1, well below 1, well above 1 (the answer) or exactly the number of galaxies.',
      'Divide la franja en 24 celdas de 5 grados de ascensión recta, en cada capa de distancia, y cuenta las galaxias de cada una. La razón de la varianza a la media de estas galaxias será de cerca de 1, muy inferior a 1, muy superior a 1 (la respuesta) o exactamente el número de galaxias.'
    ),
    'the-thinning': WAS(
      'densities-and-counts',
      'Read the galaxies per million cubic megaparsecs in the shell at 100 to 125 megaparsecs (15,800) and in the one at 300 to 325 (4,860).',
      'Lee las galaxias por millón de megaparsecs cúbicos en la capa de 100 a 125 megaparsecs (15.800) y en la de 300 a 325 (4.860).'
    ),
    'why-it-thins': WAS(
      'what-the-fall-allows',
      'The galaxies are three times thinner at 300 megaparsecs than at 100, and the survey took every galaxy it could brighter than 17.77: the best explanation is that the survey sees only galaxies brighter than its limit, so far away it counts only the intrinsically brightest, which is a selection effect and not structure.',
      'Las galaxias son tres veces más escasas a 300 megaparsecs que a 100, y el sondeo tomó toda galaxia que pudo más brillante que 17,77: la mejor explicación es que el sondeo solo ve galaxias más brillantes que su límite, así que lejos solo cuenta las intrínsecamente más brillantes, lo que es un efecto de selección y no estructura.'
    ),
  },
  objectives: [
    'Say how a redshift becomes a position, and read a wedge of galaxies as a map',
    'Measure how clumped the galaxies are against a random scatter, and whether that depends on the shell you look at',
    'Count the galaxies in two shells, say how uncertain each density is, and work out how far a galaxy of a brightness you choose can be seen through the survey’s limit',
    'Say what a falling density does and does not show about structure and selection',
  ],
  steps: [
    {
      sid: 'a-slice-of-the-universe',
      type: 'read',
      title: 'A slice of the universe',
      body: `A galaxy’s redshift gives its distance, through the expansion, and its
             position on the sky gives its direction. Together they place it in
             space. The instrument shows 2,911 galaxies of the Sloan Digital Sky
             Survey in a strip 120 degrees long and half a degree thick, seen from
             above: we are at the bottom, and distance runs upward. These are
             <strong>authentic</strong> redshifts.
             \n\nThe first thing to read is how far the picture reaches. Choose the
             nearest galaxies, <strong>z ≤ 0.04</strong>, and read how many there
             are and how far the farthest is.`,
      tool: WEDGE(NEAR, HOLD),
    },
    {
      sid: 'the-near-sample',
      type: 'measure',
      title: 'The near sample',
      body: `With the range at <strong>z ≤ 0.04</strong>, read the
             <strong>galaxies shown</strong> and the <strong>distance of the
             farthest</strong>.`,
      fields: [
        { id: 'n', label: 'Galaxies shown', want: '363' },
        {
          id: 'r',
          label: 'Distance of the farthest',
          unit: 'Mpc',
          want: '170',
        },
      ],
      validate: v => {
        if (![v.n, v.r].every(Number.isFinite)) return null;
        if (v.n === 363 && Math.abs(v.r - 169.8) <= 1.5) {
          return {
            level: 'ok',
            message:
              '363 galaxies, the farthest at 170 megaparsecs, about 550 million light-years. A redshift of 0.04 is a velocity of 12,000 km/s, and at these distances the distance is close to the redshift times the speed of light over the Hubble constant.',
          };
        }
        return {
          level: 'error',
          message:
            'Set the range to z ≤ 0.04 and read “Galaxies shown” and “Distance of the farthest, in the cosmology chosen”.',
        };
      },
      tool: WEDGE(NEAR, HOLD),
    },
    {
      sid: 'the-whole-strip',
      type: 'measure',
      title: 'The whole strip',
      body: `Now take all of it, <strong>z ≤ 0.12</strong>. Read the galaxies
             shown and the farthest distance.`,
      fields: [
        { id: 'n', label: 'Galaxies shown', want: '2911' },
        {
          id: 'r',
          label: 'Distance of the farthest',
          unit: 'Mpc',
          want: '500',
        },
      ],
      validate: v => {
        if (![v.n, v.r].every(Number.isFinite)) return null;
        if (v.n === 2911 && Math.abs(v.r - 499.7) <= 2) {
          return {
            level: 'ok',
            message:
              '2,911 galaxies out to 500 megaparsecs. Three times the redshift is three times the distance, to within a few percent, but 8 times the galaxies: the volume grows as the cube of the distance, and the wedge grows with it.',
          };
        }
        return {
          level: 'error',
          message:
            'Set the range to z ≤ 0.12 and read “Galaxies shown” and “Distance of the farthest”.',
        };
      },
      tool: WEDGE(ALL, HOLD),
    },
    {
      sid: 'the-clumping',
      type: 'measure',
      title: 'How clumped',
      body: `Divide the strip into 24 cells of 5 degrees of right ascension, in each
             shell of distance, and count the galaxies in each. For a random
             scatter, the variance of the counts equals their mean, so their ratio is
             1. With the whole strip showing, read the <strong>variance over
             mean</strong> of the counts in cells, which the instrument averages over
             the shells.`,
      fields: [{ id: 'vmr', label: 'Variance over mean', want: '9.8' }],
      validate: v => {
        if (![v.vmr].every(Number.isFinite)) return null;
        if (Math.abs(v.vmr - 9.79) <= 0.2) {
          return {
            level: 'ok',
            message:
              '9.79: the counts vary as if the typical cell’s spread were 3.1 times what chance allows (the square root). Galaxies live in clusters and in the walls between voids; a random scatter would give 1. This is the large-scale structure the wedge shows.',
          };
        }
        return {
          level: 'error',
          message:
            'With z ≤ 0.12, read “Variance over mean of counts in cells (1 for no clustering)”.',
        };
      },
      tool: WEDGE(ALL, HOLD),
    },
    {
      sid: 'clumping-by-distance',
      type: 'question',
      kind: 'choice',
      title: 'Does the clustering depend on the shell',
      body: `The variance over mean you just read is an average over the shells of
             the strip. The instrument also gives it for two shells separately, the
             one from 100 to 125 megaparsecs and the one from 300 to 325, each from
             the counts in the 24 cells of 5 degrees. Read both rows.`,
      prompt: 'What do the two readings say?',
      options: [
        'The far shell is much smoother than the near one, so the clustering fades with distance',
        'The far shell is much more clumped than the near one, so the clustering grows with distance',
        'Both are well above 1 and close to each other: the strip shows clustering in both shells, and a small difference between two ratios, each from 24 cells, would not mean that the clustering depends on the shell',
        'Neither shell is clustered: a ratio of a few is no more than chance',
      ],
      answer: 2,
      misconceptions: [
        {
          id: 'fades',
          option: 0,
          say: 'Read the two rows again. A smooth scatter would put the ratio near 1; the far shell’s is well above it and not far from the near shell’s.',
        },
        {
          id: 'grows',
          option: 1,
          say: 'Read the two rows again: the far shell’s ratio is close to the near shell’s, not much larger. A ratio from 24 cells moves by a good deal from shell to shell without that meaning a change in the clustering.',
        },
        {
          id: 'chance',
          option: 3,
          say: 'For a random scatter the ratio is 1, with a spread of about a quarter of that for 24 cells. A ratio several times 1 in both shells is not chance.',
        },
      ],
      hints: [
        'Compare each reading with 1, the value for a random scatter, and then with the other.',
      ],
      because:
        'Both shells are well above 1, and close to each other. Each ratio comes from 24 cells holding a few galaxies each, so it carries a scatter of its own, and two ratios this close say the clustering is present in both and not that it depends on the shell. Other shells of the strip give ratios from 4 to 18 on the same data, which is the same point: this ratio depends on which shells you choose, and no one reading of it is a property of the universe.',
      tool: WEDGE(ALL, HOLD),
    },
    {
      sid: 'predict-the-thinning',
      type: 'predict',
      reveal: 'densities-and-counts',
      title: 'Near and far',
      body: `Count the galaxies in a shell and divide by the volume of the shell: that
             is the density. The strip is on the screen. Compare the shell at 100 to
             125 megaparsecs with the one at 300 to 325. The instrument gives the
             density and the count in each; do not read them yet.`,
      prompt:
        'The galaxies per cubic megaparsec at 300 megaparsecs, against 100, will be&hellip;',
      options: [
        'about the same, if the universe looks alike at every distance',
        'higher, because the far shell is bigger and holds more galaxies',
        'lower, by more than the scatter of the counts would allow',
        'zero: the strip holds no galaxies at 300 megaparsecs',
      ],
      answer: 2,
      hints: [
        'The far shell has the larger volume. Ask whether its count grows as fast as its volume does.',
      ],
      because:
        'It is lower, by far more than the scatter of the counts allows: the next step reads both densities and the number of galaxies behind each. Whether that is the universe or the survey is the question after that.',
      tool: WEDGE(ALL, HOLD_SHELLS),
    },
    {
      sid: 'densities-and-counts',
      type: 'measure',
      title: 'Near and far density, and their scatter',
      body: `Switch to the picture of galaxies per volume against distance. Take the
             <strong>galaxies per million cubic megaparsecs</strong> and the
             <strong>galaxies counted</strong> in the shell at 100 to 125
             megaparsecs, and in the one at 300 to 325.
             \n\nA count of N galaxies carries a scatter of √N, so the density
             carries the same share of itself: 100 ÷ √N percent. Work that out for
             each shell from its count. Leave the matter density used for the
             distances where it is.`,
      fields: [
        {
          id: 'near',
          label: 'Density at 100 to 125 Mpc',
          want: '15800',
          source: { tool: 'near' },
        },
        {
          id: 'nearN',
          label: 'Galaxies counted at 100 to 125 Mpc',
          want: '92',
          source: { tool: 'nearN' },
        },
        {
          id: 'far',
          label: 'Density at 300 to 325 Mpc',
          want: '4860',
          source: { tool: 'far' },
        },
        {
          id: 'farN',
          label: 'Galaxies counted at 300 to 325 Mpc',
          want: '217',
          source: { tool: 'farN' },
        },
        {
          id: 'nearErr',
          label: 'Scatter of the near density, from its count',
          unit: '%',
          want: '10.4',
        },
        {
          id: 'farErr',
          label: 'Scatter of the far density, from its count',
          unit: '%',
          want: '6.8',
        },
      ],
      validate: (v, _ctx, got = {}) => {
        const ids = ['near', 'nearN', 'far', 'farN', 'nearErr', 'farErr'];
        if (!ids.every(id => Number.isFinite(v[id]))) return null;
        const oms = ['near', 'nearN', 'far', 'farN']
          .map(id => got[id]?.s?.om)
          .filter(Number.isFinite);
        if (new Set(oms).size > 1) {
          return {
            level: 'warn',
            message:
              'The matter density used for the distances was changed between readings, which moves the shells. Put it back and take the four readings again at one setting.',
          };
        }
        // A count is a whole number of galaxies, at least one; a density and a scatter are above zero.
        if (![v.nearN, v.farN].every(n => Number.isInteger(n) && n > 0))
          return {
            level: 'error',
            message:
              'A count of galaxies is a whole number, at least 1: it cannot be negative or a fraction. Read “Galaxies counted” for each shell again.',
          };
        if (![v.near, v.far, v.nearErr, v.farErr].every(x => x > 0))
          return {
            level: 'error',
            message:
              'A density and a scatter are both above zero. Read the densities from the panel again and work out each scatter from its count.',
          };
        // At any matter density a shell of the strip has the same volume: its count over its density.
        const sr = (120 * 0.5 * Math.PI ** 2) / 180 ** 2;
        const vol = r => (sr / 3) * ((r + 25) ** 3 - r ** 3);
        if (
          [
            [v.nearN, v.near, 100],
            [v.farN, v.far, 300],
          ].some(
            ([n, d, r]) => Math.abs((n / d) * 1e6 - vol(r)) > 0.03 * vol(r)
          )
        )
          return {
            level: 'error',
            message:
              'A density is a count over its shell’s volume: 5,810 cubic megaparsecs at 100 to 125 and 44,600 at 300 to 325. These do not fit: take each pair from its own shell.',
          };
        const want = n => 100 / Math.sqrt(n);
        const bad = [
          ['nearErr', v.nearN, 'near'],
          ['farErr', v.farN, 'far'],
        ].find(([id, n]) => Math.abs(v[id] - want(n)) > 0.06 * want(n));
        if (bad) {
          const [id, n] = bad;
          if (Math.abs(v[id] - Math.sqrt(n)) < 0.06 * Math.sqrt(n)) {
            return {
              level: 'error',
              message: `That is the scatter of the count, in galaxies. As a share of the count it is 100 ÷ √N percent: divide by N and multiply by 100.`,
            };
          }
          return {
            level: 'error',
            message: `The scatter of a count N is √N, which is ${tenths(100 / Math.sqrt(n))} percent of N = ${n} when written as 100 ÷ √N. Check the ${bad[2]} shell’s figure against its own count.`,
          };
        }
        // The contrast and the scatter the two counts give it.
        const sigma = Math.hypot(v.near * v.nearErr, v.far * v.farErr) / 100;
        const fall = (v.near - v.far) / sigma;
        const head = `Near: ${v.near} galaxies per million cubic megaparsecs from ${v.nearN} galaxies (${tenths(v.nearErr)} percent). Far: ${v.far} from ${v.farN} (${tenths(v.farErr)} percent). The near density is ${tenths(v.near / v.far)} times the far one, a difference of ${Math.round(v.near - v.far)} with a scatter of ${Math.round(sigma)} from the two counts`;
        if (fall < 3)
          return {
            level: 'error',
            message: `The near density is ${tenths(v.near / v.far)} times the far one, a fall of only ${tenths(fall)} times the scatter of the two counts: counting alone could make that. Read the two shells again.`,
          };
        return {
          level: 'ok',
          message: `${head}: the fall is ${tenths(fall)} times the scatter, too large for an accident of counting. What makes it fall is not in these numbers yet.`,
        };
      },
      tool: WEDGE(DENSITY, HOLD),
    },
    {
      sid: 'how-far-can-it-be-seen',
      type: 'measure',
      title: 'How far can a galaxy be seen',
      body: `Take the survey’s limit as a premise: a galaxy is in the sample only if
             its r-band apparent magnitude is <strong>17.77 or brighter</strong> (a
             smaller number). The distance modulus links that to a galaxy’s true
             brightness, its absolute magnitude M: m − M = 5 log<sub>10</sub>(d ÷
             10 pc). Galaxies run from about −16 for a dwarf to about −22 for a
             giant, and brighter is more negative.
             \n\nChoose an <strong>absolute magnitude M</strong> for a galaxy that
             the survey would still see in the shell at 100 to 125 megaparsecs and
             not in the one at 300 to 325. Then work out the greatest distance, in
             megaparsecs, at which a galaxy of that M has m = 17.77.
             \n\nThis ignores the stretching of light by redshift, how galaxies
             change with age and the dust in them. The distance is a luminosity
             distance, about 7 percent larger than the comoving distance of the
             strip’s shells at 300 megaparsecs.`,
      fields: [
        {
          id: 'M',
          label: 'Absolute magnitude of the galaxy you chose',
          unit: 'mag',
          want: '-19',
        },
        {
          id: 'd',
          label: 'Greatest distance it can be seen',
          unit: 'Mpc',
          want: '225',
        },
      ],
      validate: v => {
        if (![v.M, v.d].every(Number.isFinite)) return null;
        if (v.M > -10 || v.M < -26) {
          return {
            level: 'error',
            message:
              'That absolute magnitude is outside the range of galaxies. Brighter is more negative: choose a value between about −16 and −22.',
          };
        }
        const want = 10 ** ((17.77 - v.M - 25) / 5);
        const near = x => Math.abs(v.d - x) <= 0.04 * x;
        if (near(want * 1e6)) {
          return {
            level: 'error',
            message:
              'That is in parsecs. Give the distance in megaparsecs: divide by a million.',
          };
        }
        if (!near(want)) {
          if (near(10 ** ((17.77 + v.M - 25) / 5))) {
            return {
              level: 'error',
              message:
                'The sign of M is the wrong way round: a brighter galaxy has a more negative M, and is seen farther.',
            };
          }
          return {
            level: 'error',
            message:
              'That does not follow from m − M = 5 log₁₀(d ÷ 10 pc). Solve it for d: d = 10 pc × 10^((m − M) ÷ 5), then give it in megaparsecs.',
          };
        }
        if (want < 125 || want >= 300) {
          return {
            level: 'warn',
            message: `A galaxy of M = ${v.M} can be seen out to ${Math.round(want)} megaparsecs, ${want < 125 ? 'which is inside the near shell: it would not be in the sample at 100 to 125 megaparsecs' : 'which is beyond the far shell: it would be in both shells'}. Your arithmetic is right. Choose an M for which the greatest distance lies between the two shells, to see what the survey does to a galaxy like it.`,
          };
        }
        return {
          level: 'ok',
          message: `A galaxy of M = ${v.M} passes the limit out to ${Math.round(want)} megaparsecs: the survey sees it in the shell at 100 to 125 and not in the one at 300 to 325. A fainter galaxy is lost nearer, and only a brighter one reaches the far shell, so a survey with a limit counts a different set of galaxies at each distance.`,
        };
      },
      tool: WEDGE(DENSITY, HOLD),
    },
    {
      sid: 'what-the-fall-allows',
      type: 'question',
      kind: 'choice',
      title: 'What the fall allows you to say',
      body: `You have the density in two shells with the scatter of each count, and the
             greatest distance at which a galaxy of the brightness you chose still
             passes the survey’s limit. The strip holds each galaxy’s position and
             redshift, and no brightness.`,
      prompt: 'Which statement do these numbers support?',
      options: [
        'The fall is real structure: the far shell lies in a less dense region of the universe than the near one',
        'The survey’s limit must thin the sample with distance, as your calculation shows; the fall is far larger than the scatter of the counts, but this strip cannot say how much of it is the limit and how much real structure, such as a void or a wall',
        'The fall is the survey’s limit alone: no real structure is involved',
        'The fall is an accident of counting: the scatter of the counts is as large as the difference',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'structure-only',
          option: 0,
          say: 'A less dense region could thin the counts, and this strip cannot rule it out. But your calculation shows that the survey’s limit alone makes the sample thin with distance, so the fall is no evidence for it.',
        },
        {
          id: 'limit-only',
          option: 2,
          say: 'Your calculation shows that a limit must thin the sample. It does not say by how much, and the strip is clustered (the variance over mean is several times 1 in each shell), so real differences between shells exist as well. Nothing here separates the two.',
        },
        {
          id: 'accident',
          option: 3,
          say: 'Compare the scatter you worked out, about ten and seven percent, with a fall by a factor of three. The counts are far too steady for that.',
        },
      ],
      hints: [
        'Ask what your calculation shows must happen, whatever the universe is like, and what it leaves unsaid.',
      ],
      because:
        'A flux limit removes the faint galaxies from the far shells, so a survey like this one must find fewer galaxies per volume there, and the counts are steady enough that the fall is not chance. What the strip cannot give is the share: with no brightness for each galaxy, it cannot cut to the galaxies that pass the limit at every distance and compare the shells again, which is the test that would separate the limit from real structure. A correction for the limit would need the luminosity function. Selection effects are the subject of the next group of investigations.',
      tool: WEDGE(DENSITY, HOLD),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `A redshift placed 2,911 galaxies in a wedge 500 megaparsecs deep, and
             the wedge is not smooth: the counts in cells vary with a variance 9.8
             times the mean, where chance would give 1, and about 5 times in each of
             two shells you read separately. Galaxies gather in clusters and walls
             with voids between them. The density fell by a factor of 3.3 between
             the near and far shells, far more than the scatter of the counts. A
             flux limit must thin a survey with distance, and you worked out how far
             a galaxy of a brightness you chose can be seen. What this strip cannot
             say is how much of the fall is the limit and how much is real
             structure.
             \n\nNot done here: cutting the survey to the galaxies bright enough to
             be seen at every distance and measuring the shells again, which the
             strip cannot do because it holds no brightness for each galaxy; the
             stretching of a redshift by a galaxy’s own motion (which stretches
             clusters along the line of sight); the correction for the survey’s limit
             that would show the true density; and the three-dimensional picture of
             a survey on the whole sky. The distances use a flat universe with the
             matter density you set.`,
      tool: WEDGE(DENSITY),
    },
  ],
};

export default WHERE_GALAXIES_LIVE;
