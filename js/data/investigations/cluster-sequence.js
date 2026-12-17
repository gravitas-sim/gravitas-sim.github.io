// =============================================================================
// Two Clusters, Two Ages (Prompt 219)
// -----------------------------------------------------------------------------
// One investigation at three depths, in one module that also carries its Spanish
// words, its deeper steps and its instructor content: this is the one closure file
// the prompt adds (D-R10-219-01), because the shared sequence files sit at their
// line ceilings. The per-lesson path every loader builds from an id is a one-line
// re-export of a named export here, and the instructor modules read INSTRUCTOR. No
// imports: every number a step states is recomputed in tests/clusterLessons.test.js
// from the instrument (js/clusterFitWidgets.js over js/clusterFitField.js, the kernel
// js/kernels/clusters/). Every step carries a `sid`, an opaque stable id that
// student progress is keyed by.
//
// Both clusters are synthetic and say so, with their truth one switch away. Only
// what the validation of CLUSTER_FITTING.md passed is presented as a result: the
// ensemble coverage (0.67 and 0.60 against a stated band), recovery on synthetic
// clusters and the metallicity assumption's effect. The legs that failed (NGC 2420
// at the stated metallicity; the edge of the grid) are shown only as limits.
// =============================================================================

const near = (x, target, tolerance) =>
  Number.isFinite(x) && Math.abs(x - target) <= tolerance;

/** The evolution panel, parked at the start of a star's life, where a step wants a track. */
const EVOL = (extra = {}) => ({
  id: 'stellar-evolution',
  autoplay: false,
  capture: false,
  ...extra,
});
/** The panel on a cluster, at a metallicity, with or without binaries and the truth. */
const CL = (values = {}) => ({
  id: 'cluster-fit',
  values: { cluster: 0, feh: -0.25, binaries: 0, truth: 0, ...values },
});

/** Steps this lesson or a lesson folded into it no longer has, and what took each one's place. */
const gone = (to, en, es) => ({ to, release: '3.1', was: { en, es } });
const RETIRED = {
  'change-the-metallicity': gone(
    'ages-at-two-assumptions',
    'Choose cluster A and set the assumed metallicity to −0.50 and read the age, then to 0 and read it again.',
    'Elige el cúmulo A, pon la metalicidad supuesta en −0,50 y lee la edad, y luego en 0 y léela otra vez.'
  ),
  'the-difference-holds': gone(
    'the-difference-at-zero',
    'Read the age of cluster B at [Fe/H] 0 and subtract cluster A’s age at 0.',
    'Lee la edad del cúmulo B con [Fe/H] 0 y réstale la edad del cúmulo A con 0.'
  ),
  // The steps of Populations I and II, retired into this lesson (js/data/retiredInvestigations.js).
  'two-kinds-of-star': gone(
    'what-fe-h-means',
    'Two kinds of star: the two populations, and what [Fe/H] measures.',
    'Dos clases de estrella: las dos poblaciones, y qué mide [Fe/H].'
  ),
  'what-minus-half-means': gone(
    'what-fe-h-means',
    'A star with [Fe/H] = −0.5 has about a third, half or a tenth of the Sun’s iron relative to its hydrogen, or half of its mass.',
    'Una estrella con [Fe/H] = −0,5 tiene más o menos un tercio, la mitad o una décima del hierro del Sol respecto a su hidrógeno, o la mitad de su masa.'
  ),
  'the-same-stars-three-ways': gone(
    'ages-at-two-assumptions',
    'Fit cluster A with the metallicity set to −0.5 and read the age, then set it to 0 and read it again.',
    'Ajusta el cúmulo A con la metalicidad en −0,5 y lee la edad, y luego ponla en 0 y léela otra vez.'
  ),
  'why-older-when-poor': gone(
    'predict-the-metallicity',
    'Why does assuming the cluster is metal-poor give it a larger age?',
    '¿Por qué suponer que el cúmulo es pobre en metales le da una edad mayor?'
  ),
  'who-is-left': gone(
    'predict-who-is-left',
    'Which stars of a population about 12 billion years old are still on the main sequence?',
    '¿Qué estrellas de una población de unos 12 mil millones de años siguen en la secuencia principal?'
  ),
  'what-this-does-not-show': gone(
    'what-an-age-is',
    'What the investigation of the two populations did not show: motion, and tracks for the Sun’s composition.',
    'Lo que la investigación de las dos poblaciones no mostraba: el movimiento, y trayectorias para la composición del Sol.'
  ),
  'the-age-ratio': gone(
    'ages-at-two-assumptions',
    'The age assuming [Fe/H] −0.5 over the age assuming 0.',
    'La edad suponiendo [Fe/H] −0,5 dividida entre la edad suponiendo 0.'
  ),
  'the-turnoff-of-an-old-population': gone(
    'the-turnoff-mass',
    'The mass at the turnoff of a population 12 billion years old, in solar masses.',
    'La masa en el punto de giro de una población de 12 mil millones de años, en masas solares.'
  ),
  'the-distance-moves-too': gone(
    'ages-at-two-assumptions',
    'By what percentage is the fitted distance larger at [Fe/H] 0 than at −0.5?',
    '¿En qué porcentaje es mayor la distancia ajustada con [Fe/H] 0 que con −0,5?'
  ),
  // The steps of Reading the HR Diagram, retired into this lesson. Its regions of the
  // diagram and its hot, faint star are taught by A Universe of Stars, where they have no
  // successor here (`to` null).
  'two-numbers-one-picture': gone(
    null,
    'The diagram plots every star by its temperature and its luminosity, with its regions marked.',
    'El diagrama coloca cada estrella por su temperatura y su luminosidad, con sus regiones marcadas.'
  ),
  'which-region': gone(
    null,
    'What kind of star is one at 25,000 K that gives out a hundredth of the Sun’s light, and what its position says about its size.',
    'Qué clase de estrella es una de 25.000 K que da una centésima de la luz del Sol, y qué dice su posición sobre su tamaño.'
  ),
  'distance-puts-it-there': gone(
    'which-way-the-stars-move',
    'Read the distance modulus of cluster A, at the metallicity the panel opens on.',
    'Leer el módulo de distancia del cúmulo A, con la metalicidad con que se abre el panel.'
  ),
  'a-band-not-a-line': gone(
    'add-binaries',
    'Which of several causes widens the main sequence of a real cluster.',
    'Cuál de varias causas ensancha la secuencia principal de un cúmulo real.'
  ),
  'what-the-diagram-gives': gone(
    'what-a-fit-gives',
    'What a star’s place on the diagram says about it, and what the diagram leaves out.',
    'Qué dice sobre una estrella su lugar en el diagrama, y qué deja fuera el diagrama.'
  ),
  'the-size-of-a-white-dwarf': gone(
    null,
    'The radius of a star of a hundredth of the Sun’s light at 25,000 K, in solar radii.',
    'El radio de una estrella de una centésima de la luz del Sol a 25.000 K, en radios solares.'
  ),
  'the-distance-in-parsecs': gone(
    'fit-a',
    'The distance of cluster A in parsecs, from the distance modulus read in the panel.',
    'La distancia del cúmulo A en parsecs, a partir del módulo de distancia leído en el panel.'
  ),
  'what-binaries-do-to-the-fit': gone(
    'add-binaries',
    'By what percentage the fitted distance falls when unresolved pairs are in the sample.',
    'En qué porcentaje cae la distancia ajustada cuando hay parejas sin resolver en la muestra.'
  ),
};

export const TWO_CLUSTERS_TWO_AGES = {
  id: 'two-clusters-two-ages',
  thumbnail: 'images/investigations/two-clusters-two-ages.webp',
  title: 'Two Clusters, Two Ages',
  subtitle:
    'Fit an age and a distance to two star clusters, see how far each moves when you change the metallicity you assume, and learn why the difference of two ages is steadier than either',
  duration: '15-35 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 21, section: null },
  courseLevel: 'majors',
  mathematics: 'algebra',
  prerequisites: ['lives-of-stars'],
  tags: ['stars', 'stellar-evolution'],
  lock: { placement: true, inspector: true },
  // The panel is the subject: nothing is staged behind it.
  canvas: 'quiet',
  retired: RETIRED,
  depths: ['core', 'quantitative', 'advanced'],
  objectives: [
    'Say which of two clusters is older from where its stars leave the main sequence',
    'Say that a star twice as far looks four times fainter, and that the distance modulus is the same shift for every star of a cluster',
    'Read the age and distance a fit of isochrones gives, with the interval it states',
    'Say that the interval is conditional on the metallicity and the reddening that were assumed, and that changing the metallicity moves the age by many interval widths',
    'Say what a metallicity of −0.5 means, and that the same stars give a different age and distance when it is assumed to be different',
    'Say why the difference between two clusters’ ages, fitted the same way, is steadier than either age',
    'Say which stars are still on the main sequence in a very old population, and what this investigation leaves out',
  ],
  steps: [
    {
      sid: 'two-clusters',
      canvas: 'quiet',
      type: 'read',
      title: 'Two clusters',
      body: `A star cluster is a few hundred to a million stars born together, so they
             have one age and are all at one distance. The panel shows two clusters,
             <strong>A</strong> and <strong>B</strong>, as their stars&rsquo;
             <strong>color&ndash;magnitude diagrams</strong>: each dot is a star, redder
             to the right, brighter up. The stars lie on a curve, the
             <strong>main sequence</strong>, that ends where stars of one mass have
             used up the hydrogen in their cores: the
             <strong>turnoff</strong>.
             \n\nThe clusters are <strong>synthetic</strong>: a model of stars of a known
             age made them, so the answer can be checked. The panel fits an
             <strong>isochrone</strong> (the curve of stars of one age) to the stars and
             reports the age and the distance. It never fits the metallicity: you
             state it, and the panel says so.`,
      tool: CL(),
    },
    {
      sid: 'which-is-older',
      type: 'predict',
      reveal: 'fit-b',
      title: 'Which cluster is older?',
      body: `Look at the turnoff of cluster A in the panel (where the stars bend off
             the straight main sequence toward the red giants), then choose cluster B
             in the panel and compare.`,
      prompt: 'The older cluster is the one whose turnoff is&hellip;',
      options: [
        'Fainter and redder, because only its lower-mass stars are still on the main sequence',
        'Brighter and bluer, because older stars are hotter',
        'The same: the turnoff does not depend on age',
        'Not measurable from a diagram, only from a spectrum',
      ],
      answer: 0,
      hints: [
        'Massive stars are bright and blue, and they use up their hydrogen fastest. Which stars are left on the main sequence in an old cluster?',
      ],
      because:
        'A star leaves the main sequence when its core hydrogen is gone, and a massive star does that sooner. In an old cluster the massive, bright, blue stars have all left; the turnoff sits at a lower mass, so it is fainter and redder. That is why a color–magnitude diagram reads an age.',
      tool: CL({ cluster: 1 }),
    },
    {
      sid: 'which-way-the-stars-move',
      type: 'question',
      kind: 'choice',
      title: 'Which way the distance moves the stars',
      body: `A star twice as far away looks four times fainter. The stars of a cluster
             are all at one distance, so they all look fainter than they are by the same
             number of magnitudes. The model curve the panel fits is drawn in
             <em>absolute</em> magnitude, how bright a star would look from 10 parsecs.
             The <strong>distance modulus</strong> is the shift that lines the curve up
             with the stars.
             \n\nThis cluster is a long way beyond 10 parsecs. Take the shift off the
             other way: use it to put the cluster&rsquo;s stars on the model&rsquo;s
             scale.`,
      prompt:
        'When the distance modulus is applied to bring the stars to 10 parsecs, each star moves&hellip;',
      options: [
        'down the diagram, fainter, every star by the same number of magnitudes',
        'up the diagram, brighter, every star by the same number of magnitudes',
        'up the diagram, the faint stars by more than the bright ones',
        'sideways, to a different color, because distance reddens a star',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'fainter',
          option: 0,
          say: 'Moving a star closer makes it look brighter, not fainter. The cluster is much farther than 10 parsecs, so the shift brings every star up.',
        },
        {
          id: 'by-brightness',
          option: 2,
          say: 'A distance dims every star by the same factor, so it is the same number of magnitudes for a faint star as for a bright one.',
        },
      ],
      hints: [
        'Which would look brighter: the same star at 10 parsecs, or at the cluster’s distance?',
      ],
      because:
        'Up, every star by the same amount. At the cluster’s distance every star is dimmed by the same factor, which is the same shift in magnitudes whatever its brightness, so bringing the cluster to 10 parsecs lifts all its stars together and the curve of the model lines up with them. The next step reads that shift from the fit. Distance does not change a star’s color; dust between us and the cluster does, and the fit states what it assumes for it.',
      tool: CL(),
    },
    {
      sid: 'fit-a',
      type: 'measure',
      title: 'Fit cluster A',
      body: `With cluster A chosen and the assumed metallicity at &minus;0.25 (the
             settings the panel opens with), read the fitted <strong>age</strong> in
             gigayears and the <strong>distance modulus</strong> in magnitudes. The
             orange curve is the best isochrone; the interval is one sigma.`,
      fields: [
        { id: 'a', label: 'Age of cluster A', unit: 'Gyr', want: '2.02' },
        { id: 'd', label: 'Distance modulus', unit: 'mag', want: '12.10' },
      ],
      validate: v => {
        if (![v.a, v.d].every(Number.isFinite)) return null;
        if (near(v.a, 2.02, 0.06) && near(v.d, 12.1, 0.03)) {
          return {
            level: 'ok',
            message:
              'About 2.02 Gyr and a distance modulus of 12.10 (2.6 kiloparsecs), with intervals of a few percent of the age and a hundredth of a magnitude. Switch on “Show the truth” to see the age the cluster was drawn with.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose cluster A, [Fe/H] −0.25, no binaries, and read the age and the distance modulus from the readout: about 2.02 Gyr and 12.10.',
        };
      },
      tool: CL(),
    },
    {
      sid: 'fit-b',
      type: 'measure',
      title: 'Fit cluster B',
      body: `Choose cluster B in the panel, at the same metallicity, and read its age
             and distance modulus.`,
      fields: [
        { id: 'a', label: 'Age of cluster B', unit: 'Gyr', want: '3.16' },
        { id: 'd', label: 'Distance modulus', unit: 'mag', want: '12.09' },
      ],
      validate: v => {
        if (![v.a, v.d].every(Number.isFinite)) return null;
        if (near(v.a, 3.16, 0.08) && near(v.d, 12.09, 0.03)) {
          return {
            level: 'ok',
            message:
              'About 3.16 Gyr and 12.09: cluster B is older, with a fainter, redder turnoff, and at the same distance as A to within a hundredth of a magnitude. That is what your prediction said.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose cluster B, [Fe/H] −0.25, no binaries: about 3.16 Gyr and a distance modulus of 12.09.',
        };
      },
      tool: CL({ cluster: 1 }),
    },
    {
      sid: 'how-much-older',
      type: 'measure',
      title: 'How much older?',
      body: `The two ages came from the same fit with the same assumptions. Subtract
             them.`,
      fields: [
        {
          id: 'd',
          label: 'Age of B minus age of A',
          unit: 'Gyr',
          want: '1.14',
        },
      ],
      validate: v => {
        if (!Number.isFinite(v.d)) return null;
        if (near(v.d, 1.14, 0.1)) {
          return {
            level: 'ok',
            message:
              'About 1.1 Gyr, 3.16 minus 2.02. Each age has an interval of a few hundredths of a gigayear, so on these assumptions B is older than A by a great many of them.',
          };
        }
        return {
          level: 'error',
          message:
            'Subtract the two ages you read: 3.16 − 2.02 is about 1.14 Gyr.',
        };
      },
      tool: CL(),
    },
    {
      sid: 'what-the-interval-says',
      type: 'question',
      kind: 'choice',
      title: 'What the interval says',
      body: `The panel gives each age with a one-sigma interval, about &plusmn;0.03 Gyr
             for A. Switch on <em>Show the truth</em> for A: the age it was drawn
             with is 2.00 Gyr, and the interval runs from 2.00 to 2.05.`,
      prompt: 'What does that interval claim?',
      options: [
        'How much the fitted age would scatter if the same kind of cluster were drawn again and fitted the same way, with every assumption true; about two such intervals in three hold the true age',
        'That the cluster’s age is certain to lie inside it',
        'That the metallicity is known to that precision',
        'That the isochrone models are exact',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'certain',
          option: 1,
          say: 'A one-sigma interval holds the truth about two times in three (0.67 and 0.60 for age and distance over a hundred drawn clusters), and here it just misses: 2.00 against 2.00 to 2.05. That is what one sigma means.',
        },
        {
          id: 'metal',
          option: 2,
          say: 'The metallicity is not in the interval at all: it was set, not fitted. The next steps change it.',
        },
      ],
      hints: [
        'The panel can draw the same cluster again and fit it: it did that a hundred times to check this interval.',
      ],
      because:
        'The interval comes from how the fit statistic rises as the age moves away from its best value, with everything else held fixed and true. On a hundred synthetic clusters with every assumption true it held the true age 67 percent of the time and the true distance 60 percent, inside the band set before the check (56 to 80 percent). It says nothing about assumptions that are wrong.',
      tool: CL({ truth: 1 }),
    },
    {
      sid: 'what-fe-h-means',
      type: 'question',
      kind: 'choice',
      title: 'What minus a half means',
      body: `The panel never fits the metallicity: you tell it, and it offers three
             values, &minus;0.50, &minus;0.25 and 0. The measure is
             <strong>[Fe/H]</strong>: the logarithm of a star&rsquo;s ratio of iron to
             hydrogen, minus the same for the Sun. The Sun is 0, and a star with a tenth
             of the Sun&rsquo;s iron is &minus;1.`,
      prompt: 'A cluster assumed to have [Fe/H] = −0.5 has…',
      options: [
        'about a third of the Sun’s iron relative to its hydrogen',
        'half of the Sun’s iron relative to its hydrogen',
        'about a tenth of the Sun’s iron relative to its hydrogen',
        'half of the Sun’s mass',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'half',
          option: 1,
          say: 'The scale is logarithmic: −0.5 dex is a factor of 10^0.5, about 3.2, not 2.',
        },
        {
          id: 'mass',
          option: 3,
          say: '[Fe/H] is a composition and says nothing about the mass of a star or a cluster.',
        },
      ],
      hints: ['10 raised to −0.5 is 1 over the square root of 10.'],
      because:
        '10^(−0.5) = 0.316: about a third of the Sun’s iron-to-hydrogen ratio. A negative half is not half; it is a factor of 3.2 below. The scale is logarithmic because stars range over several factors of ten.',
      tool: CL(),
    },
    {
      sid: 'predict-the-metallicity',
      type: 'predict',
      reveal: 'ages-at-two-assumptions',
      title: 'A different assumption',
      body: `The stars in the panel will not change. Only the metallicity you tell the
             fit to assume will: from the &minus;0.25 it opens with to &minus;0.50, a
             cluster poorer in metals, and then to 0, the Sun&rsquo;s. Commit before
             you try it.`,
      prompt:
        'Assuming the stars are more metal-poor, the fit will give cluster A…',
      options: [
        'a younger age, and B will still be the older cluster',
        'an older age, and B will still be the older cluster',
        'an older age, and A will become the older cluster',
        'the same age: the stars did not change',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'same',
          option: 3,
          say: 'The stars did not change, but the fit matches them to the model for the metallicity you state, and that model does.',
        },
        {
          id: 'swap',
          option: 2,
          say: 'An assumption both fits share moves both ages the same way, so which cluster is older does not turn over so easily.',
        },
      ],
      hints: [
        'A metal-poor star of a given mass is hotter and brighter than a metal-rich one. Which stars must the turnoff be made of, to sit where it does?',
      ],
      because:
        'An older age, and B stays the older. A metal-poor model of any mass is hotter and brighter, so to match the turnoff where the stars have it they must be lower in mass, and a lower-mass star takes longer to leave the main sequence: the cluster must be older. The stars are not changed by the assumption; what changes is the model they are matched to. Both clusters move the same way, so their order holds. The distance moves too, and you read it next.',
      tool: CL(),
    },
    {
      sid: 'ages-at-two-assumptions',
      type: 'measure',
      title: 'The same stars, two assumptions',
      body: `Choose cluster <strong>A</strong> and set the assumed metallicity to
             <strong>&minus;0.50</strong>. Take its age and its distance from the
             panel, then do the same at <strong>0</strong>. Then take the age of
             cluster <strong>B</strong> at each of the two settings. The stars do not
             change; only the assumption does.`,
      fields: [
        {
          id: 'pa',
          label: 'Cluster A at [Fe/H] −0.50: age (Gyr)',
          source: { tool: 'age' },
        },
        {
          id: 'pd',
          label: 'Cluster A at [Fe/H] −0.50: distance (pc)',
          source: { tool: 'distance' },
        },
        {
          id: 'sa',
          label: 'Cluster A at [Fe/H] 0: age (Gyr)',
          source: { tool: 'age' },
        },
        {
          id: 'sd',
          label: 'Cluster A at [Fe/H] 0: distance (pc)',
          source: { tool: 'distance' },
        },
        {
          id: 'pb',
          label: 'Cluster B at [Fe/H] −0.50: age (Gyr)',
          source: { tool: 'age' },
        },
        {
          id: 'sb',
          label: 'Cluster B at [Fe/H] 0: age (Gyr)',
          source: { tool: 'age' },
        },
      ],
      validate: (v, _ctx, got = {}) => {
        const all = [v.pa, v.pd, v.sa, v.sd, v.pb, v.sb];
        if (!all.every(Number.isFinite)) return null;
        // Each reading was taken at the cluster and metallicity its label names, where the panel recorded where.
        const at = (id, cluster, feh) =>
          got[id]?.s === undefined ||
          (got[id].s.cluster === cluster && got[id].s.feh === feh);
        if (
          !at('pa', 0, -0.5) ||
          !at('pd', 0, -0.5) ||
          !at('sa', 0, 0) ||
          !at('sd', 0, 0) ||
          !at('pb', 1, -0.5) ||
          !at('sb', 1, 0)
        ) {
          return {
            level: 'warn',
            message:
              'A reading was taken at a different cluster or metallicity from the one its label names. Choose the cluster and the metallicity first, then take the reading.',
          };
        }
        if (
          near(v.pa, 3.35, 0.1) &&
          near(v.pd, 2358, 30) &&
          near(v.sa, 1.47, 0.06) &&
          near(v.sd, 3055, 35) &&
          near(v.pb, 3.98, 0.15) &&
          near(v.sb, 2.24, 0.07)
        ) {
          return {
            level: 'ok',
            message:
              'The same stars give cluster A 3.35 Gyr at −0.50, 2.02 at −0.25 and 1.47 at 0: an age more than twice as large when the cluster is assumed metal-poor, and nearer (about 2,360 pc against 3,060). Cluster B stays the older at both settings, 3.98 Gyr or more against 3.35 and 2.24 against 1.47: the assumption moved both clusters the same way.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose each cluster and metallicity, then take the age or the distance from the panel: cluster A at −0.50 and at 0, then cluster B at −0.50 and at 0. The age falls as the assumed metallicity rises.',
        };
      },
      tool: CL(),
    },
    {
      sid: 'what-a-fit-gives',
      type: 'read',
      title: 'What a fit gives',
      body: `A cluster&rsquo;s age and distance, in this panel, are the best values of
             two numbers given everything else you assumed: the
             <strong>metallicity</strong>, the dust reddening, that the stars are single
             and that the model of their brightness errors is right. The interval says
             how well the stars fix the two numbers <em>on those assumptions</em>. An
             age is worth quoting with them.`,
      tool: CL(),
    },
  ],
};

export const TWO_CLUSTERS_TWO_AGES_DEEPER = {
  id: 'two-clusters-two-ages',
  steps: [
    {
      sid: 'shift-or-interval',
      after: 'ages-at-two-assumptions',
      depth: 'quantitative',
      type: 'question',
      kind: 'choice',
      title: 'Shift or interval',
      decides:
        'Which of two numbers to quote an age with: the width of the fit’s interval, or what a plausible change of the assumed metallicity does.',
      body: `You moved the assumed metallicity by 0.25 dex each way from the setting the
             panel opens with, and the age of A moved with it. Set the size of each shift
             against the width of the interval the panel gives for A at
             &minus;0.25.`,
      prompt: 'What should the age of a cluster be quoted with?',
      options: [
        'The interval alone: it is the fit’s uncertainty',
        'The metallicity that was assumed, and the shift a plausible change of it makes, which here is many times the interval',
        'Nothing: the age is the age',
        'A larger interval, made by multiplying the fitted one by ten',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'interval-alone',
          option: 0,
          say: 'The interval holds the metallicity fixed. A change of 0.25 dex moves the age by ten to twenty-four interval widths, so the interval alone understates how well the age is known.',
        },
        {
          id: 'inflate',
          option: 3,
          say: 'A factor is not a measurement. The honest statement is the assumption and what it does, which the panel lets you see.',
        },
      ],
      hints: [
        'Subtract the age at −0.25 from each of your two ages, and set the result beside the width of the interval.',
      ],
      because:
        'The fit’s interval is conditional on the metallicity, so it cannot include it. Moving the assumption by 0.25 dex moved the age of A by 1.3 Gyr one way and 0.55 Gyr the other, against an interval about 0.05 Gyr wide. The age that comes out is the age at that metallicity, and quoting it with its assumption (and the shift a plausible range of metallicity makes) is what lets a reader weigh it. The panel’s record says what was assumed for this reason.',
      tool: CL(),
    },
    {
      sid: 'the-difference-at-zero',
      after: 'shift-or-interval',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'The difference at the Sun’s metallicity',
      decides:
        'Whether to set this difference beside the one you found at −0.25, and what a change of it would mean for which cluster is older.',
      body: `You took the ages of both clusters at [Fe/H] 0. At &minus;0.25 the
             subtraction in &ldquo;How much older?&rdquo; gave 1.14 Gyr.`,
      prompt: 'The age of B minus the age of A at 0, in gigayears',
      unit: '',
      answer: 0.78,
      tolerance: 0.1,
      hints: ['Subtract the two ages you took at 0.'],
      worked:
        '2.242 − 1.466 = 0.78 Gyr. The order never changed, B older, but the size of the difference did: 1.14 at −0.25 and 0.78 at 0. The difference is steadier than the ages, not exact.',
      feedback: {
        close: 'Close. Subtract the age of A from the age of B, both at 0.',
        'wrong-order-of-magnitude':
          'A power of ten out: the two ages differ by less than a gigayear.',
        off: 'The age of B at 0 minus the age of A at 0.',
      },
      tool: CL({ cluster: 1, feh: 0 }),
    },
    {
      sid: 'which-is-steadier',
      after: 'the-difference-at-zero',
      depth: 'quantitative',
      type: 'question',
      kind: 'choice',
      title: 'Which is steadier?',
      decides:
        'Whether to read the two clusters’ ages, or the order and size of their difference, as the thing the assumption barely moves.',
      body: `Set the ages you took for A and for B at the metallicities you tried side by
             side, with the difference between them at each.`,
      prompt: 'What does that say?',
      options: [
        'That which cluster is older is steadier against the assumed metallicity than how old either is, when both are fitted the same way',
        'That the clusters have no ages',
        'That the metallicity can be read from the difference',
        'That the fit fails whenever the metallicity is changed',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'noages',
          option: 1,
          say: 'Each cluster has an age. What changes is what a fit can say about it when a number it was not given is wrong.',
        },
        {
          id: 'fits-metal',
          option: 2,
          say: 'The metallicity is never fitted here; fitting it as well was tested separately and its intervals did not cover the truth, so it is not offered.',
        },
      ],
      hints: ['Look at which cluster is older at each setting you tried.'],
      because:
        'An error shared by two fits, such as a wrong metallicity for both, shifts both ages the same way, so their order survives it and part of their difference does too. A statement about which is older, or by how much roughly, is steadier than either age. It is steadier, not safe: a metallicity that differs between the clusters would not cancel.',
      tool: CL({ cluster: 1, feh: 0 }),
    },
    {
      sid: 'predict-the-binaries',
      after: 'which-is-steadier',
      depth: 'advanced',
      type: 'predict',
      reveal: 'add-binaries',
      decides:
        'Whether a fit that is told nothing about binary stars can show, by its own interval, that the stars are not what it assumes.',
      title: 'Will the interval warn you?',
      body: `Real clusters hold binary stars, whose two stars add their light and sit
             above the main sequence. The fit&rsquo;s model has <em>no</em> binaries. You
             will give cluster A 30 percent of them and switch on the truth, which shows
             the distance the cluster was drawn with. Commit first.`,
      prompt:
        'With the binaries added, the interval of the fitted distance will…',
      options: [
        'widen enough to hold the true distance, because the fit sees that something is wrong',
        'stay narrow and miss the true distance, because the model cannot see what it leaves out',
        'not move, because binaries do not change the fit',
        'shrink, because there are more stars to fit',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'warns',
          option: 0,
          say: 'An interval measures how the statistic rises about its best value under the model. A model without binaries has nothing in it that can rise when binaries are present.',
        },
        {
          id: 'no-effect',
          option: 2,
          say: 'They do change it: the best isochrone is pulled up by the light of the second stars.',
        },
      ],
      hints: ['What does the interval know about binaries?'],
      because:
        'It stays narrow and misses the true distance. An interval is a statement within a model; when the stars come from something the model leaves out, the fit gives a number and a narrow interval and nothing warns. You read it next.',
      tool: CL(),
    },
    {
      sid: 'add-binaries',
      after: 'predict-the-binaries',
      depth: 'advanced',
      type: 'measure',
      title: 'Add binary stars',
      decides:
        'How many binaries to add and whether to compare the fit’s distance with the one the cluster was drawn with.',
      body: `Choose cluster A at [Fe/H] &minus;0.25, set <em>Binary stars</em> to 30
             percent, switch on <em>Show the truth</em>, and read the distance modulus
             the fit gives and how far it is from the true 12.10.`,
      fields: [
        {
          id: 'd',
          label: 'Distance modulus with binaries',
          unit: 'mag',
          want: '12.04',
        },
        { id: 'e', label: 'True minus fitted', unit: 'mag', want: '0.06' },
      ],
      validate: v => {
        if (![v.d, v.e].every(Number.isFinite)) return null;
        if (near(v.d, 12.04, 0.02) && near(v.e, 0.06, 0.02)) {
          return {
            level: 'ok',
            message:
              'The fit gives 12.04, 0.06 mag too near, and its interval, 12.04 to 12.05, does not include the true 12.10. The binaries pulled the best isochrone up, and the fit did not warn: with no binaries in the model its interval stays narrow.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose cluster A, [Fe/H] −0.25, binaries 30 percent: the distance modulus reads about 12.04, against 12.10 drawn.',
        };
      },
      tool: CL(),
    },
    {
      sid: 'no-warning',
      after: 'add-binaries',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'No warning',
      decides:
        'Whether the interval, the fit’s own measure of uncertainty, is a reason to trust the distance when an assumption is wrong.',
      body: `With 30 percent binaries the fitted distance was too small by 0.06 mag, about
             seven times the half-width of its interval, and the panel said nothing.`,
      prompt: 'Why did the interval not widen?',
      options: [
        'The interval measures how the statistic rises about its best value under the model, and a model without binaries cannot see that its assumption is wrong',
        'Binaries do not affect a cluster’s fit',
        'The interval widens only above 40 percent binaries',
        'The distance is exact whatever the stars do',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'no-effect',
          option: 1,
          say: 'They did: 0.06 mag in distance here. Over a hundred clusters with 30 percent binaries the intervals held the true age 29 percent of the time and the true distance 8 percent.',
        },
      ],
      hints: ['What does the interval know about binaries?'],
      because:
        'An interval is a statement within a model. When the stars come from something the model leaves out, the fit gives a number and a narrow interval and nothing warns. The check of this method reports that behavior (coverage of 0.29 for age and 0.08 for distance on clusters with 30 percent binaries) rather than hiding it, and the panel lists “single stars” among its assumptions.',
      tool: CL({ binaries: 1, truth: 1 }),
    },
    {
      sid: 'a-real-cluster',
      after: 'no-warning',
      depth: 'advanced',
      type: 'read',
      title: 'A real cluster, and a limit',
      body: `The Observatory&rsquo;s cluster panel fits the same model to the stars of a
             real cluster, NGC 2420, from SDSS and SEGUE. At the metallicity assumed
             there (&minus;0.25), it gives 2.34 Gyr and a distance modulus of 11.82.
             Published values are 1.7 to 2.2 Gyr and 12.06 to 12.54. The fit
             <strong>does not</strong> agree with them, and this is a stated
             limit of the method, not a measurement of the cluster: a different
             assumed metallicity moves the age and the distance by far more than the
             interval, as you saw. A test of fitting the metallicity too, set before it
             was run, did not give intervals that held the truth, so the panel does not
             offer it.`,
      tool: CL(),
    },
    {
      sid: 'predict-who-is-left',
      after: 'a-real-cluster',
      depth: 'advanced',
      type: 'predict',
      reveal: 'the-turnoff-mass',
      decides:
        'Which stars of an old population you expect to be left on the main sequence, before the lifetimes are read.',
      title: 'Who is left',
      body: `An old population, such as the halo of the Galaxy, is about 12 billion years
             old. The evolution panel plays a model star&rsquo;s life from its cloud to its
             end. Before you open it to a star, commit.`,
      prompt: 'Which stars of that population are still on the main sequence?',
      options: [
        'Only those a little lighter than the Sun; every heavier one has left',
        'All of those heavier than the Sun, which are bigger and longer-lived',
        'Every star, because the main sequence lasts forever',
        'Only the heaviest, which burn the fastest',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'heavier-longer',
          option: 1,
          say: 'Heavier stars live shorter lives, not longer: the lifetime falls steeply with mass.',
        },
        {
          id: 'forever',
          option: 2,
          say: 'Every model star leaves the main sequence at some time; the red dwarfs just take longer than the age of the universe.',
        },
      ],
      hints: [
        'A heavier star runs through its hydrogen sooner. Where does 12 billion years fall?',
      ],
      because:
        'Only those a little lighter than the Sun. A solar-mass model leaves the main sequence after 9.9 billion years, so after 12 billion every star of about that mass or more has left, and what remains on the main sequence is the lighter ones. The lighter the star, the longer the wait, and a red dwarf of a fifth of a solar mass has trillions of years. You read the turnoff mass next.',
      tool: EVOL(),
    },
    {
      sid: 'the-turnoff-mass',
      after: 'predict-who-is-left',
      depth: 'advanced',
      type: 'measure',
      title: 'The turnoff of an old population',
      decides:
        'Which two stars to take the lifetimes from, and how to carry them to the mass whose main sequence just ends at 12 billion years.',
      body: `In the evolution panel choose the <strong>1 solar-mass</strong> star, move the
             position into its main sequence, and read how long that phase lasts (&ldquo;This
             phase&rdquo;). Do the same for the <strong>0.5 solar-mass</strong> star. Between
             the two, the lifetime falls as a power of the mass. Use your two lifetimes to find
             the power, and work out the mass whose main sequence ends at 12 billion
             years.`,
      fields: [
        { id: 'l1', label: 'Main sequence of the 1 solar-mass star (Gyr)' },
        { id: 'l05', label: 'Main sequence of the 0.5 solar-mass star (Gyr)' },
        {
          id: 'mt',
          label: 'Turnoff mass of a 12 Gyr population (solar masses)',
        },
      ],
      validate: v => {
        if (![v.l1, v.l05, v.mt].every(Number.isFinite)) return null;
        if (!near(v.l1, 9.88, 0.4) || !near(v.l05, 95.6, 4)) {
          return {
            level: 'error',
            message:
              'Read “This phase” while the position is inside the main sequence, for the 1 solar-mass star and then the 0.5 solar-mass star: about 9.9 and 96 billion years.',
          };
        }
        // M = 1 × (l1 / 12)^(1 / n), with n the power between 0.5 and 1 solar masses: the student's own two lifetimes.
        const n = Math.log(v.l05 / v.l1) / Math.LN2;
        const mine = (v.l1 / 12) ** (1 / n);
        if (near(v.mt, mine, 0.03)) {
          return {
            level: 'ok',
            message:
              'About 0.94 solar masses: the lifetime falls as the mass to the power 3.3 between the two stars, and a 12 billion-year population has only stars of a little under one solar mass left on the main sequence. These tracks are for the Sun’s composition, and a metal-poor star of the same mass lives somewhat less, so for a halo population the turnoff is a little lower: the answer is a bound.',
          };
        }
        return {
          level: 'error',
          message:
            'The power is the logarithm of the ratio of the two lifetimes over the logarithm of 2. Then the mass is (the 1 solar-mass lifetime over 12) to the power of 1 over that power.',
        };
      },
      tool: EVOL({ track: 'm100' }),
    },
    {
      sid: 'what-an-age-is',
      after: 'the-turnoff-mass',
      depth: 'advanced',
      type: 'read',
      title: 'What an age is',
      body: `A cluster&rsquo;s age from a fit is a model&rsquo;s reading of a diagram,
             given a metallicity, a reddening and single stars. State the three with it,
             quote the shift a plausible change of them makes, and say that the
             difference of two ages fitted alike is steadier than either age.
             \n\nTwo things sort the populations in the sky that this investigation does
             not draw. One is <strong>motion</strong>: Population I stars move in the
             disc of the Galaxy on nearly circular orbits and Population II stars in a
             halo on eccentric ones, and no panel here holds the velocities that would
             show it. The other is the evolutionary tracks, which are for the Sun&rsquo;s
             composition: a metal-poor star of the same mass lives somewhat less, so a
             turnoff mass read from them is a bound for an old population, not an
             answer.`,
      tool: CL(),
    },
  ],
};

export const TWO_CLUSTERS_TWO_AGES_ES = {
  title: 'Dos cúmulos, dos edades',
  subtitle:
    'Ajusta una edad y una distancia a dos cúmulos de estrellas, mira cuánto se mueve cada una al cambiar la metalicidad que supones y aprende por qué la diferencia de dos edades es más estable que cada una',
  objectives: [
    'Decir cuál de dos cúmulos es más viejo por dónde sus estrellas dejan la secuencia principal',
    'Decir que una estrella al doble de distancia se ve cuatro veces más débil, y que el módulo de distancia es el mismo desplazamiento para todas las estrellas de un cúmulo',
    'Leer la edad y la distancia que da un ajuste de isócronas, con el intervalo que declara',
    'Decir que el intervalo depende de la metalicidad y el enrojecimiento supuestos, y que cambiar la metalicidad mueve la edad muchas veces su ancho',
    'Decir qué significa una metalicidad de −0,5, y que las mismas estrellas dan otra edad y otra distancia cuando se supone otra metalicidad',
    'Decir por qué la diferencia entre las edades de dos cúmulos, ajustados igual, es más estable que cada edad',
    'Decir qué estrellas siguen en la secuencia principal en una población muy vieja, y qué deja fuera esta investigación',
  ],
  steps: [
    {
      title: 'Dos cúmulos',
      body: 'Un cúmulo estelar es de unos cientos a un millón de estrellas nacidas juntas, así que tienen una sola edad y están a una sola distancia. El panel muestra dos cúmulos, <strong>A</strong> y <strong>B</strong>, como los <strong>diagramas color–magnitud</strong> de sus estrellas: cada punto es una estrella, más roja a la derecha, más brillante arriba. Las estrellas están sobre una curva, la <strong>secuencia principal</strong>, que termina donde las estrellas de una masa han gastado el hidrógeno de su núcleo: el <strong>punto de giro</strong>.\n\nLos cúmulos son <strong>sintéticos</strong>: los hizo un modelo de estrellas de una edad conocida, así que la respuesta se puede comprobar. El panel ajusta una <strong>isocrona</strong> (la curva de las estrellas de una edad) a las estrellas y da la edad y la distancia. Nunca ajusta la metalicidad: la indicas tú, y el panel lo dice.',
    },
    {
      title: '¿Cuál cúmulo es más viejo?',
      body: 'Mira el punto de giro del cúmulo A en el panel (donde las estrellas se separan de la secuencia principal recta hacia las gigantes rojas), y luego elige el cúmulo B en el panel y compara.',
      prompt: 'El cúmulo más viejo es aquel cuyo punto de giro es&hellip;',
      options: [
        'Más débil y más rojo, porque solo sus estrellas de menor masa siguen en la secuencia principal',
        'Más brillante y más azul, porque las estrellas viejas son más calientes',
        'El mismo: el punto de giro no depende de la edad',
        'No medible en un diagrama, solo en un espectro',
      ],
      hints: [
        'Las estrellas masivas son brillantes y azules, y gastan antes su hidrógeno. ¿Qué estrellas quedan en la secuencia principal de un cúmulo viejo?',
      ],
      because:
        'Una estrella deja la secuencia principal cuando se acaba el hidrógeno de su núcleo, y una estrella masiva lo hace antes. En un cúmulo viejo las estrellas masivas, brillantes y azules ya se han ido; el punto de giro está en una masa menor, así que es más débil y más rojo. Por eso un diagrama color–magnitud lee una edad.',
    },
    {
      title: 'En qué sentido mueve la distancia a las estrellas',
      body: 'Una estrella al doble de distancia se ve cuatro veces más débil. Las estrellas de un cúmulo están todas a una distancia, así que todas se ven más débiles de lo que son en el mismo número de magnitudes. La curva del modelo que ajusta el panel está dibujada en magnitud <em>absoluta</em>, lo brillante que se vería una estrella desde 10 parsecs. El <strong>módulo de distancia</strong> es el desplazamiento que alinea la curva con las estrellas.\n\nEste cúmulo está muy por encima de 10 parsecs. Quita el desplazamiento en sentido contrario: úsalo para poner las estrellas del cúmulo en la escala del modelo.',
      prompt:
        'Cuando se aplica el módulo de distancia para llevar las estrellas a 10 parsecs, cada estrella se mueve&hellip;',
      options: [
        'hacia abajo en el diagrama, más débil, cada estrella en el mismo número de magnitudes',
        'hacia arriba en el diagrama, más brillante, cada estrella en el mismo número de magnitudes',
        'hacia arriba en el diagrama, las estrellas débiles más que las brillantes',
        'hacia un lado, a otro color, porque la distancia enrojece una estrella',
      ],
      misconceptions: [
        {
          say: 'Acercar una estrella la hace verse más brillante, no más débil. El cúmulo está mucho más lejos que 10 parsecs, así que el desplazamiento sube todas las estrellas.',
        },
        {
          say: 'Una distancia atenúa todas las estrellas por el mismo factor, así que son las mismas magnitudes para una estrella débil que para una brillante.',
        },
      ],
      hints: [
        '¿Cuál se vería más brillante: la misma estrella a 10 parsecs, o a la distancia del cúmulo?',
      ],
      because:
        'Hacia arriba, cada estrella en la misma cantidad. A la distancia del cúmulo todas las estrellas están atenuadas por el mismo factor, que es el mismo desplazamiento en magnitudes sea cual sea su brillo, así que llevar el cúmulo a 10 parsecs sube todas sus estrellas a la vez y la curva del modelo se alinea con ellas. El paso siguiente lee ese desplazamiento del ajuste. La distancia no cambia el color de una estrella; el polvo entre nosotros y el cúmulo sí, y el ajuste declara lo que supone sobre él.',
    },
    {
      title: 'Ajusta el cúmulo A',
      body: 'Con el cúmulo A elegido y la metalicidad supuesta en −0,25 (los valores con que se abre el panel), lee la <strong>edad</strong> ajustada en gigaaños y el <strong>módulo de distancia</strong> en magnitudes. La curva naranja es la mejor isocrona; el intervalo es de un sigma.',
      fields: [
        { label: 'Edad del cúmulo A' },
        { label: 'Módulo de distancia' },
      ],
    },
    {
      title: 'Ajusta el cúmulo B',
      body: 'Elige el cúmulo B en el panel, con la misma metalicidad, y lee su edad y su módulo de distancia.',
      fields: [
        { label: 'Edad del cúmulo B' },
        { label: 'Módulo de distancia' },
      ],
    },
    {
      title: '¿Cuánto más viejo?',
      body: 'Las dos edades salieron del mismo ajuste con los mismos supuestos. Réstalas.',
      fields: [{ label: 'Edad de B menos edad de A' }],
    },
    {
      title: 'Lo que dice el intervalo',
      body: 'El panel da cada edad con un intervalo de un sigma, de unos ±0,03 Gyr para A. Activa <em>Mostrar la verdad</em> para A: la edad con que se generó es 2,00 Gyr, y el intervalo va de 2,00 a 2,05.',
      prompt: '¿Qué afirma ese intervalo?',
      options: [
        'Cuánto se dispersaría la edad ajustada si se generara otra vez un cúmulo del mismo tipo y se ajustara igual, con todos los supuestos ciertos; unos dos de cada tres intervalos así contienen la edad verdadera',
        'Que la edad del cúmulo está seguro dentro de él',
        'Que la metalicidad se conoce con esa precisión',
        'Que los modelos de isócronas son exactos',
      ],
      misconceptions: [
        {
          say: 'Un intervalo de un sigma contiene la verdad unas dos de cada tres veces (0,67 y 0,60 para la edad y la distancia en cien cúmulos generados), y aquí por poco la pierde: 2,00 frente a 2,00 a 2,05. Eso es lo que significa un sigma.',
        },
        {
          say: 'La metalicidad no está en el intervalo: se fijó, no se ajustó. Los pasos siguientes la cambian.',
        },
      ],
      hints: [
        'El panel puede generar otra vez el mismo cúmulo y ajustarlo: lo hizo cien veces para comprobar este intervalo.',
      ],
      because:
        'El intervalo sale de cómo sube el estadístico del ajuste cuando la edad se aleja de su mejor valor, con todo lo demás fijo y verdadero. En cien cúmulos sintéticos con todos los supuestos ciertos contuvo la edad verdadera el 67 por ciento de las veces y la distancia verdadera el 60 por ciento, dentro de la banda fijada antes de la comprobación (56 a 80 por ciento). No dice nada de supuestos que sean falsos.',
    },
    {
      title: 'Qué significa menos un medio',
      body: 'El panel nunca ajusta la metalicidad: se la indicas tú, y ofrece tres valores, &minus;0,50, &minus;0,25 y 0. La medida es <strong>[Fe/H]</strong>: el logaritmo de la razón entre el hierro y el hidrógeno de una estrella, menos lo mismo para el Sol. El Sol es 0, y una estrella con una décima del hierro del Sol es &minus;1.',
      prompt: 'Un cúmulo al que se supone [Fe/H] = −0,5 tiene…',
      options: [
        'cerca de un tercio del hierro del Sol respecto a su hidrógeno',
        'la mitad del hierro del Sol respecto a su hidrógeno',
        'cerca de una décima del hierro del Sol respecto a su hidrógeno',
        'la mitad de la masa del Sol',
      ],
      misconceptions: [
        {
          say: 'La escala es logarítmica: −0,5 dex es un factor de 10^0,5, cerca de 3,2, no 2.',
        },
        {
          say: '[Fe/H] es una composición y no dice nada de la masa de una estrella ni de un cúmulo.',
        },
      ],
      hints: ['10 elevado a −0,5 es 1 entre la raíz cuadrada de 10.'],
      because:
        '10^(−0,5) = 0,316: cerca de un tercio de la razón hierro-hidrógeno del Sol. Un menos un medio no es la mitad; es un factor de 3,2 por debajo. La escala es logarítmica porque las estrellas abarcan varios factores de diez.',
    },
    {
      title: 'Un supuesto distinto',
      body: 'Las estrellas del panel no cambiarán. Solo cambiará la metalicidad que le dices al ajuste que suponga: de los &minus;0,25 con que se abre a &minus;0,50, un cúmulo más pobre en metales, y luego a 0, la del Sol. Comprométete antes de probarlo.',
      prompt:
        'Si se supone que las estrellas son más pobres en metales, el ajuste dará al cúmulo A…',
      options: [
        'una edad menor, y B seguirá siendo el cúmulo más viejo',
        'una edad mayor, y B seguirá siendo el cúmulo más viejo',
        'una edad mayor, y A pasará a ser el cúmulo más viejo',
        'la misma edad: las estrellas no cambiaron',
      ],
      misconceptions: [
        {
          say: 'Las estrellas no cambiaron, pero el ajuste las compara con el modelo de la metalicidad que indicas, y ese modelo sí cambia.',
        },
        {
          say: 'Un supuesto que comparten los dos ajustes mueve ambas edades igual, así que cuál cúmulo es más viejo no se invierte tan fácilmente.',
        },
      ],
      hints: [
        'Una estrella pobre en metales de una masa dada es más caliente y más brillante que una rica en metales. ¿De qué estrellas debe estar hecho el punto de giro para quedar donde está?',
      ],
      because:
        'Una edad mayor, y B sigue siendo el más viejo. Un modelo pobre en metales, de cualquier masa, es más caliente y más brillante, así que para igualar el punto de giro donde lo tienen las estrellas estas deben ser de menor masa, y una estrella de menor masa tarda más en dejar la secuencia principal: el cúmulo debe ser más viejo. El supuesto no cambia las estrellas; lo que cambia es el modelo con que se comparan. Ambos cúmulos se mueven igual, así que su orden se mantiene. La distancia también se mueve, y la lees a continuación.',
    },
    {
      title: 'Las mismas estrellas, dos supuestos',
      body: 'Elige el cúmulo <strong>A</strong> y pon la metalicidad supuesta en <strong>&minus;0,50</strong>. Toma su edad y su distancia del panel, y haz lo mismo con <strong>0</strong>. Luego toma la edad del cúmulo <strong>B</strong> con cada uno de los dos valores. Las estrellas no cambian; solo cambia el supuesto.',
      fields: [
        { label: 'Cúmulo A con [Fe/H] −0,50: edad (Gyr)' },
        { label: 'Cúmulo A con [Fe/H] −0,50: distancia (pc)' },
        { label: 'Cúmulo A con [Fe/H] 0: edad (Gyr)' },
        { label: 'Cúmulo A con [Fe/H] 0: distancia (pc)' },
        { label: 'Cúmulo B con [Fe/H] −0,50: edad (Gyr)' },
        { label: 'Cúmulo B con [Fe/H] 0: edad (Gyr)' },
      ],
    },
    {
      title: 'Lo que da un ajuste',
      body: 'La edad y la distancia de un cúmulo, en este panel, son los mejores valores de dos números dado todo lo demás que supusiste: la <strong>metalicidad</strong>, el enrojecimiento por polvo, que las estrellas son simples y que el modelo de los errores de su brillo es correcto. El intervalo dice cuán bien fijan las estrellas los dos números <em>con esos supuestos</em>. Una edad merece citarse con ellos.',
    },
  ],
};

export const TWO_CLUSTERS_TWO_AGES_DEEPER_ES = {
  steps: [
    {
      title: 'Cambio o intervalo',
      body: 'Moviste la metalicidad supuesta 0,25 dex en cada sentido desde el valor con que se abre el panel, y la edad de A se movió con ella. Compara el tamaño de cada cambio con el ancho del intervalo que da el panel para A con &minus;0,25.',
      prompt: '¿Con qué debe citarse la edad de un cúmulo?',
      options: [
        'Solo con el intervalo: es la incertidumbre del ajuste',
        'Con la metalicidad que se supuso y el cambio que produce una variación plausible de ella, que aquí es muchas veces el intervalo',
        'Con nada: la edad es la edad',
        'Con un intervalo mayor, hecho multiplicando por diez el ajustado',
      ],
      misconceptions: [
        {
          say: 'El intervalo mantiene fija la metalicidad. Un cambio de 0,25 dex mueve la edad de diez a veinticuatro anchos de intervalo, así que el intervalo solo subestima cuán bien se conoce la edad.',
        },
        {
          say: 'Un factor no es una medición. La afirmación honesta es el supuesto y lo que hace, que el panel te deja ver.',
        },
      ],
      hints: [
        'Resta la edad con −0,25 a cada una de tus dos edades, y compara el resultado con el ancho del intervalo.',
      ],
      because:
        'El intervalo del ajuste depende de la metalicidad, así que no puede incluirla. Mover el supuesto 0,25 dex movió la edad de A 1,3 Gyr en un sentido y 0,55 Gyr en el otro, frente a un intervalo de unos 0,05 Gyr de ancho. La edad que sale es la edad con esa metalicidad, y citarla con su supuesto (y el cambio que produce un intervalo plausible de metalicidad) es lo que permite al lector sopesarla. El registro del panel dice lo supuesto por esto.',
    },
    {
      title: 'La diferencia con la metalicidad del Sol',
      body: 'Tomaste las edades de ambos cúmulos con [Fe/H] 0. Con &minus;0,25 la resta de «¿Cuánto más viejo?» dio 1,14 Gyr.',
      prompt: 'La edad de B menos la edad de A con 0, en gigaaños',
      hints: ['Resta las dos edades que tomaste con 0.'],
      worked:
        '2,242 − 1,466 = 0,78 Gyr. El orden nunca cambió, B más viejo, pero el tamaño de la diferencia sí: 1,14 con −0,25 y 0,78 con 0. La diferencia es más estable que las edades, no exacta.',
      feedback: {
        close: 'Casi. Resta la edad de A a la de B, ambas con 0.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: las dos edades difieren en menos de un gigaaño.',
        off: 'La edad de B con 0 menos la edad de A con 0.',
      },
    },
    {
      title: '¿Cuál es más estable?',
      body: 'Pon lado a lado las edades que tomaste para A y para B con las metalicidades que probaste, con la diferencia entre ellas en cada una.',
      prompt: '¿Qué dice eso?',
      options: [
        'Que cuál cúmulo es más viejo es más estable frente a la metalicidad supuesta que cuán viejo es cada uno, cuando ambos se ajustan igual',
        'Que los cúmulos no tienen edad',
        'Que la metalicidad puede leerse de la diferencia',
        'Que el ajuste falla siempre que se cambia la metalicidad',
      ],
      misconceptions: [
        {
          say: 'Cada cúmulo tiene una edad. Lo que cambia es lo que un ajuste puede decir de ella cuando un número que no se le dio es falso.',
        },
        {
          say: 'Aquí la metalicidad nunca se ajusta; se probó ajustarla también por separado y sus intervalos no cubrieron la verdad, así que no se ofrece.',
        },
      ],
      hints: ['Mira cuál cúmulo es más viejo con cada valor que probaste.'],
      because:
        'Un error compartido por dos ajustes, como una metalicidad falsa para ambos, desplaza ambas edades igual, así que su orden sobrevive y parte de su diferencia también. Una afirmación de cuál es más viejo, o de cuánto aproximadamente, es más estable que cada edad. Es más estable, no segura: una metalicidad distinta entre los cúmulos no se cancelaría.',
    },
    {
      title: '¿Avisará el intervalo?',
      body: 'Los cúmulos reales tienen estrellas binarias, cuyas dos estrellas suman su luz y quedan sobre la secuencia principal. El modelo del ajuste <em>no</em> tiene binarias. Le darás al cúmulo A un 30 por ciento de ellas y activarás la verdad, que muestra la distancia con que se generó el cúmulo. Comprométete primero.',
      prompt:
        'Con las binarias añadidas, el intervalo de la distancia ajustada…',
      options: [
        'se ensanchará lo bastante para contener la distancia verdadera, porque el ajuste ve que algo va mal',
        'seguirá estrecho y no contendrá la distancia verdadera, porque el modelo no puede ver lo que omite',
        'no se moverá, porque las binarias no cambian el ajuste',
        'se encogerá, porque hay más estrellas que ajustar',
      ],
      misconceptions: [
        {
          say: 'Un intervalo mide cómo sube el estadístico en torno a su mejor valor dentro del modelo. Un modelo sin binarias no tiene nada que pueda subir cuando hay binarias.',
        },
        {
          say: 'Sí lo cambian: la mejor isocrona sube con la luz de las segundas estrellas.',
        },
      ],
      hints: ['¿Qué sabe el intervalo de las binarias?'],
      because:
        'Seguirá estrecho y no contendrá la distancia verdadera. Un intervalo es una afirmación dentro de un modelo; cuando las estrellas vienen de algo que el modelo omite, el ajuste da un número y un intervalo estrecho y nada avisa. Lo lees a continuación.',
    },
    {
      title: 'Añade estrellas binarias',
      body: 'Elige el cúmulo A con [Fe/H] &minus;0,25, pon <em>Estrellas binarias</em> en 30 por ciento, activa <em>Mostrar la verdad</em> y lee el módulo de distancia que da el ajuste y cuánto dista del 12,10 verdadero.',
      fields: [
        { label: 'Módulo de distancia con binarias' },
        { label: 'Verdadero menos ajustado' },
      ],
    },
    {
      title: 'Sin aviso',
      body: 'Con 30 por ciento de binarias la distancia ajustada fue 0,06 mag demasiado pequeña, unas siete veces la semianchura de su intervalo, y el panel no dijo nada.',
      prompt: '¿Por qué no se ensanchó el intervalo?',
      options: [
        'El intervalo mide cómo sube el estadístico en torno a su mejor valor dentro del modelo, y un modelo sin binarias no puede ver que su supuesto es falso',
        'Las binarias no afectan al ajuste de un cúmulo',
        'El intervalo solo se ensancha por encima de 40 por ciento de binarias',
        'La distancia es exacta hagan lo que hagan las estrellas',
      ],
      misconceptions: [
        {
          say: 'Sí afectan: 0,06 mag en la distancia aquí. En cien cúmulos con 30 por ciento de binarias los intervalos contuvieron la edad verdadera el 29 por ciento de las veces y la distancia verdadera el 8 por ciento.',
        },
      ],
      hints: ['¿Qué sabe el intervalo de las binarias?'],
      because:
        'Un intervalo es una afirmación dentro de un modelo. Cuando las estrellas vienen de algo que el modelo omite, el ajuste da un número y un intervalo estrecho y nada avisa. La comprobación de este método informa de ese comportamiento (cobertura de 0,29 para la edad y 0,08 para la distancia en cúmulos con 30 por ciento de binarias) en lugar de ocultarlo, y el panel lista «estrellas simples» entre sus supuestos.',
    },
    {
      title: 'Un cúmulo real, y un límite',
      body: 'El panel de cúmulos del Observatorio ajusta el mismo modelo a las estrellas de un cúmulo real, NGC 2420, de SDSS y SEGUE. Con la metalicidad supuesta allí (−0,25) da 2,34 Gyr y un módulo de distancia de 11,82. Los valores publicados son 1,7 a 2,2 Gyr y 12,06 a 12,54. El ajuste <strong>no</strong> concuerda con ellos, y esto es un límite declarado del método, no una medición del cúmulo: una metalicidad supuesta distinta mueve la edad y la distancia mucho más que el intervalo, como viste. Una prueba de ajustar también la metalicidad, fijada antes de hacerla, no dio intervalos que contuvieran la verdad, así que el panel no la ofrece.',
    },
    {
      title: 'Quién queda',
      body: 'Una población vieja, como el halo de la Galaxia, tiene unos 12 mil millones de años. El panel de evolución reproduce la vida de una estrella modelo desde su nube hasta su final. Antes de abrirlo en una estrella, comprométete.',
      prompt:
        '¿Qué estrellas de esa población siguen en la secuencia principal?',
      options: [
        'Solo las un poco más ligeras que el Sol; toda la más pesada se ha ido',
        'Todas las más pesadas que el Sol, que son más grandes y viven más',
        'Todas, porque la secuencia principal dura para siempre',
        'Solo las más pesadas, que arden más rápido',
      ],
      misconceptions: [
        {
          say: 'Las estrellas más pesadas viven menos, no más: la duración de su vida cae con fuerza con la masa.',
        },
        {
          say: 'Toda estrella modelo deja la secuencia principal en algún momento; las enanas rojas solo tardan más que la edad del universo.',
        },
      ],
      hints: [
        'Una estrella más pesada gasta su hidrógeno antes. ¿Dónde cae 12 mil millones de años?',
      ],
      because:
        'Solo las un poco más ligeras que el Sol. Un modelo de una masa solar deja la secuencia principal a los 9,9 mil millones de años, así que a los 12 mil millones toda estrella de esa masa o más se ha ido, y lo que queda en la secuencia principal son las más ligeras. Cuanto más ligera la estrella, más larga la espera, y una enana roja de una quinta parte de masa solar tiene billones de años. La masa del punto de giro la lees a continuación.',
    },
    {
      title: 'El punto de giro de una población vieja',
      body: 'En el panel de evolución elige la estrella de <strong>1 masa solar</strong>, mueve la posición hasta su secuencia principal y lee cuánto dura esa fase («Esta fase»). Haz lo mismo con la estrella de <strong>0,5 masas solares</strong>. Entre las dos, la duración cae como una potencia de la masa. Usa tus dos duraciones para hallar la potencia y calcula la masa cuya secuencia principal termina a los 12 mil millones de años.',
      fields: [
        { label: 'Secuencia principal de la estrella de 1 masa solar (Gyr)' },
        {
          label:
            'Secuencia principal de la estrella de 0,5 masas solares (Gyr)',
        },
        {
          label:
            'Masa del punto de giro de una población de 12 Gyr (masas solares)',
        },
      ],
    },
    {
      title: 'Qué es una edad',
      body: 'La edad de un cúmulo por un ajuste es la lectura de un modelo de un diagrama, dados una metalicidad, un enrojecimiento y estrellas simples. Declara los tres con ella, cita el cambio que produce una variación plausible de ellos, y di que la diferencia de dos edades ajustadas igual es más estable que cada edad.\n\nHay dos cosas que ordenan las poblaciones en el cielo que esta investigación no dibuja. Una es el <strong>movimiento</strong>: las estrellas de Población I se mueven en el disco de la Galaxia en órbitas casi circulares y las de Población II en un halo en órbitas excéntricas, y ningún panel de aquí tiene las velocidades que lo mostrarían. La otra son las trayectorias evolutivas, que son para la composición del Sol: una estrella pobre en metales de la misma masa vive algo menos, así que una masa del punto de giro leída de ellas es una cota para una población vieja, no una respuesta.',
    },
  ],
};

const CONTENT = {
  'two-clusters-two-ages': {
    topic:
      'What a fit of isochrones to a cluster’s color–magnitude diagram gives and what it assumes: the turnoff reads an age (the older cluster’s is fainter and redder); an age and a distance modulus come with one-sigma intervals that hold the truth about two times in three when every assumption is true; the intervals are conditional on the metallicity (never fitted here), the reddening and single stars; [Fe/H] is a logarithm (−0.5 is about a third of the Sun’s iron), and assuming the same stars more metal-poor gives an older age and a nearer distance; a change of 0.25 dex of metallicity moves the age by ten to twenty-four interval widths, while which of two clusters is older, and roughly by how much, is steadier; binaries that the model lacks bias the distance without widening the interval; the real cluster NGC 2420 falls outside the published range at the stated metallicity, a labeled limit; and in a population 12 Gyr old only stars a little under one solar mass are left on the main sequence.',
    difficulty:
      'Majors (read an age and a distance from a fit and say what it assumes, and predict what a different assumed metallicity does); the deeper steps add the shift against the interval, the steadier difference, the binary limit and the turnoff mass of an old population',
    placement:
      'After the investigation on the lives of stars, in a course that has met the main sequence and its turnoff. It supports OpenStax Astronomy 2e chapter 21. It needs a ratio and a subtraction at the survey depth.',
    overview:
      'Students predict that the older of two clusters has the fainter, redder turnoff, fit two synthetic clusters of 2.0 and 3.2 Gyr at one distance (2.02 and 3.16 Gyr, distance modulus 12.10 and 12.09), subtract the ages (1.14 Gyr) and read what a one-sigma interval claims. They say what [Fe/H] = −0.5 means, predict what assuming the same stars more metal-poor does to the age and to which cluster is older, and take the ages and distances at −0.50 and at 0 (cluster A 3.35 Gyr at 2,358 pc and 1.47 Gyr at 3,055 pc; cluster B 3.98 and 2.24 Gyr, still the older). At depth they set the shifts against the interval, find the difference steadier than either age (1.14 Gyr at −0.25, 0.78 at 0), predict and then see 30 percent binaries bias the distance by 0.06 mag with no warning, meet NGC 2420 as a stated limit, and predict which stars of a 12 Gyr population are left before reading the turnoff mass (about 0.94 solar masses) from two stars’ lifetimes.',
    priorKnowledge: [
      'That the stars of a cluster formed together, so they share an age and a distance',
      'The main sequence and that massive stars leave it first',
      'A magnitude as a logarithmic brightness, and a distance modulus as the magnitude difference that a distance makes',
    ],
    keyConcepts: [
      {
        heading: 'The turnoff reads an age',
        body: 'Massive stars leave the main sequence first, so the older a cluster the fainter and redder its turnoff. An isochrone is the curve of stars of one age, and the fit slides one over the stars.',
      },
      {
        heading: 'An interval is conditional',
        body: 'The one-sigma interval holds the truth about two times in three when every assumption is true (0.67 for age and 0.60 for distance over a hundred synthetic clusters). It says nothing about the metallicity, the reddening or the single-star model, which were assumed.',
      },
      {
        heading: 'Quote an age with its assumptions',
        body: 'A change of 0.25 dex of the assumed metallicity moves the age by ten to twenty-four interval widths. Which of two clusters is older is steadier than either age, because an error both fits share moves both.',
      },
    ],
    features: [
      {
        name: 'The cluster-fit panel (cluster-fit)',
        text: 'A synthetic cluster’s color–magnitude diagram through the plot component with the best isochrone, the fitted age and distance modulus with one-sigma intervals, the age–distance correlation and the list of what was assumed; the metallicity, the presence of binaries and the truth are controls.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: compare a shift with an interval, find the difference steadier. Advanced: binaries that the model lacks (predicted first), NGC 2420 as a labeled limit, the turnoff mass of an old population read from the evolution panel, what an age is.',
      },
      {
        name: 'The evolution panel (stellar-evolution)',
        text: 'Opened only at the advanced depth, parked at the start of a star’s life: the student moves into the main sequence and reads how long the phase lasts for the 1 and the 0.5 solar-mass star.',
      },
      {
        name: 'Synthetic data, stated',
        text: 'Both clusters are drawn from MIST isochrones with a seeded draw; the truth is shown when asked. The method is validated against an independent numpy and emcee implementation and on ensembles (CLUSTER_FITTING.md), and its failed legs are stated there.',
      },
    ],
    misconceptions: [
      {
        claim: 'The interval says how well the age is known.',
        response:
          'It says how well these stars fix the age given the metallicity and reddening that were assumed. A change of the metallicity moves it by far more.',
      },
      {
        claim: 'Older stars are hotter and bluer.',
        response:
          'The older cluster’s turnoff is redder and fainter: the hotter, more massive stars have left the main sequence.',
      },
      {
        claim: 'A fit that gives a narrow interval has no problem.',
        response:
          'With 30 percent binaries the fit is 0.06 mag off and its interval does not widen; nothing in the fit can see an assumption it does not contain.',
      },
      {
        claim:
          'The same stars should give the same age whatever metallicity is assumed.',
        response:
          'The fit matches the stars to the model for the metallicity it is told. A metal-poor model of a given mass is hotter and brighter, so the turnoff needs lower-mass stars, which live longer: the same stars come out older (3.35 Gyr against 1.47) and nearer.',
      },
      {
        claim: 'The panel agrees with the published age of NGC 2420.',
        response:
          'At the stated metallicity it does not (2.34 Gyr against 1.7 to 2.2). The investigation says so; it is the metallicity assumption showing, not a measurement.',
      },
    ],
    teachingNotes: [
      'The clusters are drawn from MIST v1.2 isochrones: A at log age 9.30 (2.00 Gyr), B at 9.50 (3.16 Gyr), both at distance modulus 12.10, [Fe/H] −0.25, E(g − r) 0.042, 260 stars each with 15 percent from the field; the fit returns 2.02 and 3.16 Gyr.',
      'The method was validated before the investigation: coverage 0.67 and 0.60, recovery within three half-widths over the square root of the ensemble size, and agreement with an independent numpy implementation and emcee (CLUSTER_FITTING.md). Two legs failed and stay failing: NGC 2420 at the stated metallicity and the edge of the grid. The investigation shows only the first, as a limit.',
      'Fitting the metallicity as well was tested in a separate gate (CLUSTER_FOUR_PARAMETER_GATE.md) and the intervals did not cover the truth; the investigation says so and does not offer it.',
      'The one-sigma interval of A just misses the drawn age (2.00 against a lower end of 2.00): that is the third of one-sigma intervals that miss, and a useful moment to discuss what one sigma means.',
    ],
    discussion: [
      'Two clusters are fitted with the same assumed metallicity but one is really more metal-rich. Does the difference of their ages stay steady?',
      'Why would a cluster with many binaries look younger or closer than it is?',
      'The panel’s interval for a real cluster excludes the published age. What would you check first?',
    ],
    extensions: [
      'Fit cluster B at all three metallicities and say at which the panel calls its age open, and why.',
      'Turn binaries on for cluster B and say whether the order of the two ages survives.',
    ],
    modelNotes:
      'js/kernels/clusters/ (the isochrone morph, the forward model, the binned deviance, the profile intervals), js/clusterFitField.js, js/clusterFitWidgets.js, CLUSTER_FITTING.md.',
  },
};

const FLOW = {
  'two-clusters-two-ages': [
    {
      from: 'two-clusters',
      to: 'which-is-older',
      text: 'Two synthetic clusters and the prediction of which is older from its turnoff, before the fit shows it.',
    },
    {
      from: 'which-way-the-stars-move',
      to: 'fit-b',
      text: 'Which way a distance moves every star of a cluster, asked before the fit, and then the two fits at one metallicity: 2.02 and 3.16 Gyr at one distance.',
    },
    {
      from: 'how-much-older',
      to: 'how-much-older',
      text: 'The subtraction of the two ages, 1.14 Gyr, and what it will be tested against in the deeper steps.',
    },
    {
      from: 'what-the-interval-says',
      to: 'what-the-interval-says',
      text: 'What a one-sigma interval claims, read against the age the cluster was drawn with.',
    },
    {
      from: 'what-fe-h-means',
      to: 'ages-at-two-assumptions',
      text: 'What [Fe/H] = −0.5 means, the prediction of what a more metal-poor assumption does, and the readings that settle it.',
    },
    {
      from: 'what-a-fit-gives',
      to: 'what-a-fit-gives',
      text: 'That an age is the best value given what was assumed, and that its interval is conditional on those assumptions.',
    },
  ],
};

const EXPECTATIONS = {
  'two-clusters-two-ages': {
    'fit-a':
      'The age of cluster A at [Fe/H] −0.25 about 2.02 Gyr (within 0.06) and its distance modulus about 12.10 (within 0.03).',
    'fit-b':
      'The age of cluster B about 3.16 Gyr (within 0.08) and its distance modulus about 12.09 (within 0.03).',
    'how-much-older':
      'The age of cluster B minus the age of cluster A, about 1.14 Gyr (within 0.1).',
    'ages-at-two-assumptions':
      'Cluster A at [Fe/H] −0.50: 3.35 Gyr (within 0.1) and 2,358 pc (within 30); at 0: 1.47 Gyr (within 0.06) and 3,055 pc (within 35). Cluster B: 3.98 Gyr or more at −0.50 (within 0.15) and 2.24 Gyr at 0 (within 0.07). Each reading is taken from the panel at the cluster and metallicity its label names.',
  },
};

const BANDS = {
  'two-clusters-two-ages': {
    core: 'medium',
    quantitative: 'long',
    advanced: 'long',
  },
};

/** The guides, flows, expectations and time bands of the lesson above. */
export const INSTRUCTOR = {
  content: CONTENT,
  flow: FLOW,
  expectations: EXPECTATIONS,
  bands: BANDS,
};

/** The Spanish shadows by lesson id (what instructorLocale.js spreads). */
export const SHADOWS = {
  'two-clusters-two-ages': TWO_CLUSTERS_TWO_AGES_ES,
};

/** The deeper steps by lesson id (what js/investigations/depth*.js read). */
export const DEPTH = {
  'two-clusters-two-ages': TWO_CLUSTERS_TWO_AGES_DEEPER,
};
export const DEPTH_ES = {
  'two-clusters-two-ages': TWO_CLUSTERS_TWO_AGES_DEEPER_ES,
};

/** The lessons, in catalog order (what js/data/investigations.js spreads). */
export default [TWO_CLUSTERS_TWO_AGES];
