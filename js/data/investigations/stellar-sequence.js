// =============================================================================
// The stellar closeout investigations (Prompt 224)
// -----------------------------------------------------------------------------
// The connecting investigations of the stellar unit (Prompts 217 to 223), in one
// module that also carries their Spanish words, their deeper steps and their
// instructor content: the one closure file the closeout adds (D-R10-224-01),
// because the shared sequence files sit at their line ceilings. The per-lesson
// path every loader builds from an id is a one-line re-export of a named export
// here (English, `_ES` for the Spanish, `_DEEPER` and `_DEEPER_ES` for the deeper
// steps), and the instructor modules read INSTRUCTOR.
//
// Content, no imports: every number a step states is recomputed in
// tests/stellarCloseout.test.js from the instruments the lesson points at (the
// cluster-fit panel and the bundled MIST tracks behind the evolution playback,
// the remnant panel, the SDSS spectrum dataset's own grid and temperatures). Every
// step carries a `sid`, an opaque stable id that student progress is keyed by:
// reword a step, move it, translate it, never change its sid.
//
// What the five investigations are, and are not (D-R10-224-02):
// - They use the panels that already exist. No instrument is added, no dataset
//   is added, and nothing is fetched.
// - Every cluster is synthetic and says so; the evolutionary tracks are MIST
//   models at solar metallicity, not observations of named stars; the four SDSS
//   spectra are observations, and the investigation about them never claims a
//   measurement they cannot support (they hold no giant to set against a dwarf).
// - A public supernova light curve is not shipped: no rights decision exists for
//   one, and a synthetic curve would need a new instrument. "When a Star
//   Explodes" is about the progenitor and the energy bound, and says that the
//   light curve is the missing half.
// - The metallicity and kinematic split of the stellar populations needs a
//   sample (R18) that no panel carries; the metallicity half is taught with the
//   cluster fit in "Two Clusters, Two Ages" (where "Populations I and II" was
//   retired into, js/data/retiredInvestigations.js), which says what is left out.
// =============================================================================

const near = (x, target, tolerance) =>
  Number.isFinite(x) && Math.abs(x - target) <= tolerance;

/** The remnant panel: initial mass in solar masses, view 1 the outcome probabilities. */
const OUT = (values = {}) => ({
  id: 'remnant-outcome',
  values: { mi: 15, relation: 0, view: 1, ...values },
});
// -----------------------------------------------------------------------------
// Lives of Stars, deeper: the two steps of A Star's Life in Numbers that were folded
// into it (js/data/retiredInvestigations.js), with their ids and answers unchanged.
// Quantitative: how fast the main-sequence lifetime falls with mass between two
// tracks, which is the exponent, and why it is not one number. Advanced: the mass at
// the turnoff of a cluster of a given age. The same evolution playback and tracks.
// -----------------------------------------------------------------------------
const EVOL = (extra = {}) => ({
  id: 'stellar-evolution',
  bind: 'star',
  autoplay: false,
  capture: false,
  ...extra,
});

export const LIVES_OF_STARS_DEEPER = {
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
             A cluster with a fitted age of 2.02 Gyr (cluster A of Two Clusters, Two Ages) has its turnoff where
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

// -----------------------------------------------------------------------------
// 3. When a star explodes
// -----------------------------------------------------------------------------
export const WHEN_A_STAR_EXPLODES = {
  id: 'when-a-star-explodes',
  thumbnail: 'images/investigations/when-a-star-explodes.webp',
  title: 'When a Star Explodes',
  subtitle:
    'Which stars end in a collapse, how uncertain the edge is, and how much energy the collapse releases compared with the blast we see',
  duration: '6-10 min',
  level: 'Introductory to upper-level astronomy',
  audience: 'intro',
  textbook: { chapter: 23, section: null },
  courseLevel: 'majors',
  mathematics: 'algebra',
  prerequisites: ['from-star-to-remnant'],
  tags: ['compact-objects', 'stars'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'the-share-in-the-blast': {
      to: 'your-share-in-the-blast',
      release: '3.1',
      was: {
        en: 'Take the binding energy as 2.6 × 10^46 J and the motion of the blast as 1 × 10^44 J, and work out the share, as a percentage.',
        es: 'Tomar la energía de ligadura como 2,6 × 10^46 J y el movimiento de la explosión como 1 × 10^44 J, y calcular la parte, como porcentaje.',
      },
    },
  },
  depths: ['core', 'quantitative', 'advanced'],
  objectives: [
    'Say which stars end in a core collapse and which end as white dwarfs without an explosion, and that the boundary is a range',
    'Read an outcome panel that gives probabilities and say what a probability means there',
    'Say that the energy a collapse releases is its gravitational binding energy, and compare it with the energy of the blast',
    'Say what a light curve would add, and that this investigation does not show one',
  ],
  steps: [
    {
      sid: 'the-end-of-a-heavy-star',
      canvas: 'quiet',
      type: 'read',
      title: 'The end of a heavy star',
      body: `A star fuses hydrogen, then helium, then heavier elements in shells, each stage shorter than
             the one before. If its core grows past what the pressure of its electrons can hold up, the
             core falls in until something stops it: a <strong>neutron star</strong> or, for the heaviest, a
             <strong>black hole</strong>. The fall releases a great deal of energy and throws off the outer
             layers: a <strong>supernova</strong>. Stars below a certain mass never get there; their cores
             become white dwarfs and their outer layers drift off.
             \n\nThe panel is the remnant panel of &ldquo;From Star to Remnant&rdquo;: for an initial mass it gives the
             probability of each outcome, from published thresholds that it cites, with the edges drawn as
             ranges. It is set to a star of 15 solar masses.`,
      tool: OUT(),
    },
    {
      sid: 'which-stars-explode',
      type: 'question',
      kind: 'choice',
      title: 'Which stars explode',
      body: `Set the initial mass to <strong>5</strong> solar masses and read the outcome, then to
             <strong>15</strong>.`,
      prompt: 'What ends a star of 5 solar masses, and what ends one of 15?',
      options: [
        'The 5 solar-mass star becomes a white dwarf without a supernova; the 15 solar-mass star collapses to a neutron star',
        'Both explode, because every star of more than the Sun’s mass does',
        'Neither explodes: supernovae need a companion star',
        'The 5 solar-mass star becomes a black hole and the 15 solar-mass star a white dwarf',
      ],
      answer: 0,
      hints: [
        'Read the probabilities: at 5 solar masses, which outcome has all of them?',
      ],
      because:
        'Below roughly 7 to 9.5 solar masses the core never reaches collapse and the star ends as a white dwarf; above it, up to roughly 20 to 40, the collapse leaves a neutron star. Some supernovae do need a companion (a white dwarf that takes in matter), but a star of 15 solar masses collapses on its own.',
      misconceptions: [
        {
          id: 'every',
          option: 1,
          say: 'A star of 5 solar masses does not explode: the panel gives its outcome as a white dwarf with probability 1.',
        },
        {
          id: 'companion',
          option: 2,
          say: 'One kind of supernova needs a companion, but a massive star’s own core collapse does not.',
        },
      ],
      tool: OUT({ mi: 5 }),
    },
    {
      sid: 'a-star-near-the-edge',
      type: 'question',
      kind: 'choice',
      title: 'A star near the edge',
      body: `Set the initial mass to <strong>9</strong> solar masses and read the panel&rsquo;s odds and its
             verdict. How the odds are made, and what they are not, is the subject of &ldquo;From Star to
             Remnant&rdquo;.`,
      prompt: 'What does that probability mean?',
      options: [
        'The boundary between the two outcomes is only known to lie between 7 and 9.5 solar masses, and at 9 the sources do not decide: it is a statement about what is known, not that a fifth of the star becomes a white dwarf',
        'Eighty percent of the star’s mass collapses and twenty percent does not',
        'The model flips a coin for each star of this mass',
        'The star ends as a white dwarf 20 percent of the time because of its rotation',
      ],
      answer: 0,
      hints: [
        'Look at the thresholds the panel cites: they are ranges, not numbers.',
      ],
      because:
        'The thresholds come from published work that gives a range (the minimum mass for a supernova is 8 ± 1 solar masses in one review, and about 9 in another), so a star at 9 is inside the range and the panel gives a probability over the sources’ disagreement. It is not a share of the star, and it is not a measured rate.',
      misconceptions: [
        {
          id: 'share',
          option: 1,
          say: 'The probability is about the outcome of the whole star, not a share of its mass.',
        },
        {
          id: 'coin',
          option: 2,
          say: 'Nothing is random: the same star of the same mass always gets the same two numbers, because they describe how well the edge is known.',
        },
      ],
      tool: OUT({ mi: 9 }),
    },
    {
      sid: 'where-the-energy-goes',
      type: 'predict',
      reveal: 'your-share-in-the-blast',
      title: 'Where the energy goes',
      body: `The core of a star of 15 solar masses falls in until it is a neutron star of 1.4 solar masses
             (2.79 &times; 10<sup>30</sup> kilograms) and a radius of 12 kilometers. The fall releases the
             core&rsquo;s gravitational binding energy, and the layers of the supernova that follows are thrown
             outward. Before you work anything out, commit.`,
      prompt: 'The blast’s motion is, of what the collapse releases…',
      options: [
        'most of it',
        'about a tenth of it',
        'well under one percent: nearly all the rest leaves in another form, mainly neutrinos',
        'none of it: the collapse releases no energy',
      ],
      answer: 2,
      because:
        'Well under one percent. A neutron star’s binding energy is about a tenth of its rest energy, and almost all of it leaves as neutrinos in seconds; the motion of the blast and the light are small fractions. The next step has you divide your own binding energy into the blast’s motion.',
      tool: OUT(),
    },
    {
      sid: 'your-share-in-the-blast',
      type: 'measure',
      title: 'Your share in the blast',
      body: `Use the binding energy you worked out above, or work it out now: (3/5) <em>G M</em><sup>2</sup> /
             <em>R</em> for the core&rsquo;s mass and radius, with <em>G</em> = 6.674 &times; 10<sup>&minus;11</sup>
             in SI units. The motion of the blast is not shown by the panel: it is a stated datum, about
             1 &times; 10<sup>44</sup> joules for a typical supernova (Janka 2012). Divide the blast by your
             binding energy, and give the share as a percentage.`,
      fields: [
        { id: 'bound', label: 'Binding energy, in 10^46 J', want: '2.6' },
        { id: 'share', label: 'Share in the blast', unit: '%', want: '0.39' },
      ],
      validate: v => {
        if (![v.bound, v.share].every(Number.isFinite)) return null;
        // the blast over the student's own binding energy, in percent: 100 × 1e44 / (bound × 1e46)
        if (near(v.bound, 2.6, 0.2) && near(v.share, 1 / v.bound, 0.05)) {
          return {
            level: 'ok',
            message:
              'About 0.4 percent: the blast carries well under one percent of what the collapse releases. The energy you see is a small part of the energy there is, and the rest is in a form the sky shows far less easily.',
          };
        }
        return {
          level: 'error',
          message:
            'Check your binding energy first (0.6 × G × M² / R, with M in kilograms and R in meters: about 2.6 × 10^46 joules), then divide 1 × 10^44 joules by it and multiply by 100.',
        };
      },
      tool: OUT(),
    },
    {
      sid: 'what-a-light-curve-would-add',
      type: 'read',
      title: 'What a light curve would add',
      body: `The progenitor comes from the mass thresholds above, and the energy is a bound: the most a
             collapse can release is its binding energy, and the blast and the light are a small fraction
             of it. What a supernova&rsquo;s <strong>light curve</strong> adds is how that fraction comes
             out over weeks: the rise, the peak and the long decline. This investigation does not show one.
             No public light curve has a recorded rights decision for redistribution here, and drawing a
             synthetic one would be teaching a curve the program never fitted. The binding energy is a
             uniform-density estimate; a neutron star is not uniform, and the estimate is good to a few
             tens of percent.`,
      tool: OUT(),
    },
  ],
};

export const WHEN_A_STAR_EXPLODES_DEEPER = {
  id: 'when-a-star-explodes',
  steps: [
    {
      sid: 'compute-the-bound',
      after: 'where-the-energy-goes',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'The bound by hand',
      decides: 'Which radius and constants to take.',
      body: `A uniform ball of mass <em>M</em> and radius <em>R</em> has gravitational binding energy
             (3/5) <em>G M</em><sup>2</sup> / <em>R</em>. Use <em>M</em> = 1.4 solar masses
             (2.79 &times; 10<sup>30</sup> kg) and <em>R</em> = 12 km, with <em>G</em> =
             6.674 &times; 10<sup>&minus;11</sup> in SI units.`,
      prompt: 'The binding energy, in units of 10^46 joules',
      unit: '',
      answer: 2.6,
      tolerance: 0.1,
      hints: ['0.6 × 6.674e−11 × (2.785e30)² / 1.2e4.'],
      worked:
        '0.6 × 6.674e−11 × (2.785e30)² / 12,000 = 2.59e46 J. A real neutron star is denser at the center than a uniform ball and relativistic effects matter, so the true figure is within a few tens of percent of this; the order of magnitude, 10^46 to 10^47 joules, is firm.',
      feedback: {
        close:
          'Close. Square the mass first, then divide by the radius in meters.',
        'wrong-order-of-magnitude':
          'A power of ten out: the radius is 12,000 meters, not 12.',
        off: '0.6 × G × M² / R in SI units.',
      },
      tool: OUT(),
    },
    {
      sid: 'compared-with-a-sun',
      after: 'your-share-in-the-blast',
      depth: 'advanced',
      type: 'question',
      kind: 'numeric',
      title: 'Against a star’s whole life',
      decides: 'Which energy of the Sun to compare with, and what to claim.',
      body: `The Sun fuses the hydrogen of its core, about a tenth of its mass, and 0.7 percent of the
             mass of hydrogen that fuses becomes energy. The energy released is
             0.007 &times; 0.1 &times; <em>M c</em><sup>2</sup> for <em>M</em> = 1.989 &times; 10<sup>30</sup> kg.`,
      prompt:
        'How many times the Sun’s main-sequence energy output is the collapse’s binding energy?',
      unit: '',
      answer: 207,
      tolerance: 5,
      hints: ['The Sun’s main-sequence energy is about 1.25 × 10^44 J.'],
      worked:
        '0.0007 × 1.989e30 × (2.998e8)² = 1.25e44 J, about the energy of the blast; the binding energy 2.59e46 over that is 207. A core that collapses for a second releases about two hundred times what a star radiates in its whole hydrogen-burning life.',
      feedback: {
        close: 'Close. Divide 2.59e46 by 1.25e44.',
        'wrong-order-of-magnitude':
          'A power of ten out: the ratio is a couple of hundred.',
        off: '2.59e46 / (0.0007 × M × c²).',
      },
      tool: OUT(),
    },
  ],
};

// =============================================================================
// Spanish (the shadows of the lessons above; not read by a fluent speaker)
// =============================================================================

export const LIVES_OF_STARS_DEEPER_ES = {
  steps: [
    {
      decides:
        'Si dar la vida en la secuencia principal como una sola potencia de la masa, o decir entre qué masas vale esa potencia.',
      title: 'La pendiente no es constante',
      body: 'Entre 1 y 2 masas solares la secuencia principal cae de 9,88 Gyr a 1,05 Gyr. Si la vida va como la masa elevada a &minus;<em>k</em>, <em>k</em> es el logaritmo del cociente de las vidas entre el logaritmo de 2.',
      prompt: 'La potencia k entre 1 y 2 masas solares',
      hints: [
        'Si la vida va como la masa elevada a −k, duplicar la masa divide la vida entre 2 elevado a k.',
      ],
      worked:
        'log₂(9,878/1,054) = 3,23. Entre 10 y 20 masas solares el mismo cálculo da 1,44, porque entre las estrellas más pesadas la luminosidad crece más despacio con la masa y los núcleos convectivos mayores llevan más hidrógeno a la combustión. La vida no es una potencia de la masa, así que una regla práctica tiene que decir dónde vale.',
      feedback: {
        close:
          'Casi. Toma el logaritmo del cociente de las dos vidas y divídelo entre el logaritmo de 2.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: k es unos pocos, no unas décimas ni decenas.',
        off: 'El logaritmo del cociente de las vidas, dividido entre el logaritmo de 2.',
      },
    },
    {
      decides:
        'Qué masa llamar punto de giro de un cúmulo de una edad dada, a partir de la vida de las estrellas que dejan la secuencia principal.',
      title: 'El punto de giro como reloj',
      body: 'Las estrellas que dejan la secuencia principal en un cúmulo son aquellas cuya vida iguala su edad. Un cúmulo con una edad ajustada de 2,02 Gyr (el cúmulo A de Dos cúmulos, dos edades) tiene su punto de giro donde la vida es de 2,02 Gyr. Entre 1 y 2 masas solares la vida va como la masa elevada a &minus;3,23 desde 9,88 Gyr a 1 masa solar.',
      prompt:
        'La masa de las estrellas en el punto de giro de ese cúmulo, en masas solares',
      hints: [
        'Las estrellas del punto de giro son aquellas cuya vida es la edad del cúmulo: invierte la ley de potencias para hallar la masa.',
      ],
      worked:
        '(9,878/2,022)^(1/3,23) = 1,63 M☉. Un cúmulo de 3,16 Gyr da 1,42. Es una interpolación entre dos trayectorias y la estrella del punto de giro no está exactamente donde las trayectorias terminan la secuencia principal, así que un ajuste con una rejilla más fina de isócronas diferirá algo; lo importante es que la edad de un cúmulo es la vida de las estrellas de su punto de giro.',
      feedback: {
        close:
          'Casi. La masa es aquella cuya vida es la edad, así que sale de la ley de potencias que acabas de usar.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: la masa del punto de giro es un poco más de una masa solar.',
        off: 'Resuelve 2,02 = 9,88 × M^(−3,23) para M.',
      },
    },
  ],
};

export const WHEN_A_STAR_EXPLODES_ES = {
  title: 'Cuando una estrella explota',
  subtitle:
    'Qué estrellas acaban en un colapso, lo incierto que es el límite y cuánta energía libera el colapso comparada con la explosión que vemos',
  objectives: [
    'Decir qué estrellas acaban en un colapso del núcleo y cuáles acaban como enanas blancas sin explosión, y que la frontera es un intervalo',
    'Leer un panel de resultados que da probabilidades y decir qué significa una probabilidad ahí',
    'Decir que la energía que libera un colapso es su energía de ligadura gravitatoria, y compararla con la energía de la explosión',
    'Decir qué añadiría una curva de luz, y que esta investigación no muestra ninguna',
  ],
  steps: [
    {
      title: 'El final de una estrella pesada',
      body: `Una estrella fusiona hidrógeno, luego helio, luego elementos más pesados en capas, cada etapa más corta que la anterior. Si su núcleo crece más allá de lo que aguanta la presión de sus electrones, el núcleo cae hasta que algo lo detiene: una <strong>estrella de neutrones</strong> o, para las más pesadas, un <strong>agujero negro</strong>. La caída libera muchísima energía y expulsa las capas externas: una <strong>supernova</strong>. Las estrellas por debajo de cierta masa nunca llegan ahí; sus núcleos se vuelven enanas blancas y sus capas externas se dispersan.
             \n\nEl panel es el panel de remanentes de «De estrella a remanente»: para una masa inicial da la probabilidad de cada resultado, a partir de umbrales publicados que cita, con los límites dibujados como intervalos. Está puesto en una estrella de 15 masas solares.`,
    },
    {
      title: 'Qué estrellas explotan',
      body: `Pon la masa inicial en <strong>5</strong> masas solares y lee el resultado, y luego en <strong>15</strong>.`,
      prompt:
        '¿Qué acaba con una estrella de 5 masas solares, y qué con una de 15?',
      options: [
        'La estrella de 5 masas solares se vuelve enana blanca sin supernova; la de 15 masas solares colapsa en una estrella de neutrones',
        'Las dos explotan, porque toda estrella de más de una masa solar lo hace',
        'Ninguna explota: las supernovas necesitan una estrella compañera',
        'La estrella de 5 masas solares se vuelve agujero negro y la de 15 masas solares enana blanca',
      ],
      hints: [
        'Lee las probabilidades: con 5 masas solares, ¿qué resultado las tiene todas?',
      ],
      because:
        'Por debajo de unas 7 a 9,5 masas solares el núcleo nunca llega al colapso y la estrella acaba como enana blanca; por encima, hasta unas 20 a 40, el colapso deja una estrella de neutrones. Algunas supernovas sí necesitan una compañera (una enana blanca que recibe materia), pero una estrella de 15 masas solares colapsa por sí sola.',
      misconceptions: [
        {
          say: 'Una estrella de 5 masas solares no explota: el panel da su resultado como enana blanca con probabilidad 1.',
        },
        {
          say: 'Un tipo de supernova necesita una compañera, pero el colapso del núcleo de una estrella masiva no.',
        },
      ],
    },
    {
      title: 'Una estrella cerca del límite',
      body: `Pon la masa inicial en <strong>9</strong> masas solares y lee las probabilidades del panel y su veredicto. Cómo se hacen las probabilidades, y qué no son, es el asunto de &ldquo;De estrella a remanente&rdquo;.`,
      prompt: '¿Qué significa esa probabilidad?',
      options: [
        'La frontera entre los dos resultados solo se sabe que está entre 7 y 9,5 masas solares, y con 9 las fuentes no deciden: es una afirmación sobre lo que se sabe, no que una quinta parte de la estrella se vuelva enana blanca',
        'El ochenta por ciento de la masa de la estrella colapsa y el veinte por ciento no',
        'El modelo lanza una moneda para cada estrella de esta masa',
        'La estrella acaba como enana blanca el 20 por ciento de las veces por su rotación',
      ],
      hints: [
        'Mira los umbrales que cita el panel: son intervalos, no números.',
      ],
      because:
        'Los umbrales vienen de trabajos publicados que dan un intervalo (la masa mínima para una supernova es 8 ± 1 masas solares en una revisión, y alrededor de 9 en otra), así que una estrella en 9 está dentro del intervalo y el panel da una probabilidad sobre el desacuerdo de las fuentes. No es una parte de la estrella, y no es una tasa medida.',
      misconceptions: [
        {
          say: 'La probabilidad es sobre el resultado de toda la estrella, no una parte de su masa.',
        },
        {
          say: 'Nada es aleatorio: la misma estrella de la misma masa recibe siempre los mismos dos números, porque describen lo bien que se conoce el límite.',
        },
      ],
    },
    {
      title: 'Adónde va la energía',
      body: `El núcleo de una estrella de 15 masas solares cae hasta ser una estrella de neutrones de 1,4 masas solares (2,79 &times; 10<sup>30</sup> kilogramos) y un radio de 12 kilómetros. La caída libera la energía de ligadura gravitatoria del núcleo, y las capas de la supernova que sigue salen despedidas. Antes de calcular nada, comprométete.`,
      prompt: 'El movimiento de la explosión es, de lo que libera el colapso…',
      options: [
        'la mayor parte de ella',
        'más o menos una décima de ella',
        'mucho menos del uno por ciento: casi todo el resto sale de otra forma, sobre todo neutrinos',
        'nada de ella: el colapso no libera energía',
      ],
      because:
        'Mucho menos del uno por ciento. La energía de ligadura de una estrella de neutrones es más o menos una décima de su energía en reposo, y casi toda sale como neutrinos en segundos; el movimiento de la explosión y la luz son fracciones pequeñas. El paso siguiente te hace dividir tu propia energía de ligadura entre el movimiento de la explosión.',
    },
    {
      title: 'Tu parte de la explosión',
      body: `Usa la energía de ligadura que calculaste arriba, o calcúlala ahora: (3/5) <em>G M</em><sup>2</sup> / <em>R</em> con la masa y el radio del núcleo, y <em>G</em> = 6,674 &times; 10<sup>&minus;11</sup> en unidades del SI. El panel no muestra el movimiento de la explosión: es un dato dado, unos 1 &times; 10<sup>44</sup> julios para una supernova típica (Janka 2012). Divide el movimiento de la explosión entre tu energía de ligadura y da la parte como porcentaje.`,
      fields: [
        { label: 'Energía de ligadura, en 10^46 J' },
        { label: 'Parte de la explosión' },
      ],
    },
    {
      title: 'Lo que añadiría una curva de luz',
      body: `El progenitor sale de los umbrales de masa de arriba, y la energía es una cota: lo máximo que puede liberar un colapso es su energía de ligadura, y la explosión y la luz son una pequeña fracción de ella. Lo que añade la <strong>curva de luz</strong> de una supernova es cómo sale esa fracción a lo largo de semanas: la subida, el máximo y el largo descenso. Esta investigación no muestra ninguna. Ninguna curva de luz pública tiene una decisión de derechos registrada para redistribuirla aquí, y dibujar una sintética sería enseñar una curva que el programa nunca ajustó. La energía de ligadura es una estimación de densidad uniforme; una estrella de neutrones no es uniforme, y la estimación vale hasta unas pocas decenas de por ciento.`,
    },
  ],
};

export const WHEN_A_STAR_EXPLODES_DEEPER_ES = {
  steps: [
    {
      title: 'La cota a mano',
      body: `Una bola uniforme de masa <em>M</em> y radio <em>R</em> tiene energía de ligadura gravitatoria (3/5) <em>G M</em><sup>2</sup> / <em>R</em>. Usa <em>M</em> = 1,4 masas solares (2,79 &times; 10<sup>30</sup> kg) y <em>R</em> = 12 km, con <em>G</em> = 6,674 &times; 10<sup>&minus;11</sup> en unidades del SI.`,
      prompt: 'La energía de ligadura, en unidades de 10^46 julios',
      hints: ['0,6 × 6,674e−11 × (2,785e30)² / 1,2e4.'],
      worked:
        '0,6 × 6,674e−11 × (2,785e30)² / 12 000 = 2,59e46 J. Una estrella de neutrones real es más densa en el centro que una bola uniforme y los efectos relativistas importan, así que la cifra verdadera está a unas pocas decenas de por ciento de esta; el orden de magnitud, de 10^46 a 10^47 julios, es firme.',
      feedback: {
        close:
          'Casi. Eleva primero la masa al cuadrado, luego divide entre el radio en metros.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: el radio son 12 000 metros, no 12.',
        off: '0,6 × G × M² / R en unidades del SI.',
      },
    },
    {
      title: 'Frente a toda la vida de una estrella',
      body: `El Sol fusiona el hidrógeno de su núcleo, más o menos una décima de su masa, y el 0,7 por ciento de la masa del hidrógeno que se fusiona se vuelve energía. La energía liberada es 0,007 &times; 0,1 &times; <em>M c</em><sup>2</sup> para <em>M</em> = 1,989 &times; 10<sup>30</sup> kg.`,
      prompt:
        '¿Cuántas veces la energía que emite el Sol en la secuencia principal es la energía de ligadura del colapso?',
      hints: [
        'La energía del Sol en la secuencia principal es unos 1,25 × 10^44 J.',
      ],
      worked:
        '0,0007 × 1,989e30 × (2,998e8)² = 1,25e44 J, más o menos la energía de la explosión; la energía de ligadura 2,59e46 entre eso es 207. Un núcleo que colapsa durante un segundo libera unas doscientas veces lo que una estrella irradia en toda su vida quemando hidrógeno.',
      feedback: {
        close: 'Casi. Divide 2,59e46 entre 1,25e44.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: el cociente es un par de cientos.',
        off: '2,59e46 / (0,0007 × M × c²).',
      },
    },
  ],
};

// =============================================================================
// Instructor content
// =============================================================================

const GUIDE = (
  topic,
  overview,
  difficulty,
  placement,
  concepts,
  misconceptions,
  notes,
  discussion,
  extensions,
  priorKnowledge
) => ({
  topic,
  difficulty,
  placement,
  overview,
  priorKnowledge,
  keyConcepts: concepts,
  features: [
    {
      name: 'The panels (stellar lab, evolution playback, cluster fit, remnant outcome and spectra comparison)',
      text: 'The instruments of the stellar unit, set to a prepared state: every number a step states is the panel’s own or is recomputed from the bundled MIST tracks, the cluster fit, the remnant thresholds or the SDSS spectrum dataset’s own grid and catalog temperatures. No instrument was added for these investigations.',
    },
    {
      name: 'Depth',
      text: 'Each investigation has quantitative and advanced steps that add a derived number or a limit; the core path asks for readings and reasoning only.',
    },
    {
      name: 'What is synthetic and what is a model',
      text: 'The clusters are synthetic and carry their truth; the evolutionary tracks are MIST models at the Sun’s composition and not named stars; the four spectra are SDSS observations. Each investigation says what it leaves out.',
    },
  ],
  misconceptions,
  teachingNotes: notes,
  discussion,
  extensions,
  modelNotes:
    'The cluster panel is js/clusterFitWidgets.js over js/clusterFitField.js and js/kernels/clusters/ (CLUSTER_FITTING.md); the evolution playback is js/stellarEvolutionWidgets.js over js/stellar/tracks.js and js/data/stellar/mistTracks.js; the remnant panel is js/remnantsWidgets.js over js/remnantsField.js and js/kernels/remnants/ (REMNANTS.md); the spectra panel is js/stellarSpectraWidgets.js over js/data/spectra/sdssSpectra.js; the diagram is js/stellarWidgets.js.',
});

const CONTENT = {
  'when-a-star-explodes': GUIDE(
    'Which stars end in a core collapse, how uncertain the boundary is, and the energy of a collapse (about 2.6 × 10^46 J) against the energy of a typical blast (about 10^44 J)',
    'Students read the outcome of 5, 9 and 15 solar masses on the remnant panel, say what a probability of 0.8 means at the edge of a range, work out the share of the blast (0.39 percent of the binding energy), and in the deeper steps compute the binding energy by hand and compare it with a Sun’s whole fusing life (207 times).',
    'Majors stellar unit (the quantitative depth adds the binding energy; the advanced depth the comparison)',
    'In a stellar unit after From Star to Remnant; before the compact-object investigations.',
    [
      {
        heading: 'The edge is a range',
        body: 'The white-dwarf boundary lies between about 7 and 9.5 solar masses in the cited sources; a probability at 9 is about what is known.',
      },
      {
        heading: 'The energy is a bound',
        body: 'The most a collapse can release is its binding energy, about 2.6 × 10^46 J for 1.4 solar masses and 12 km; the motion of the blast, a stated datum the panel does not show, is a few tenths of a percent of it.',
      },
      {
        heading: 'What the light curve adds',
        body: 'It shows how the small visible fraction comes out over weeks; none is shown here, for want of a recorded rights decision.',
      },
    ],
    [
      {
        claim: 'Every star more massive than the Sun explodes.',
        response:
          'A star of 5 solar masses ends as a white dwarf without a supernova.',
      },
      {
        claim: 'Most of the energy of a supernova is light.',
        response:
          'The light is a tiny part; almost all the binding energy leaves as neutrinos.',
      },
      {
        claim: 'A probability in the panel is a measured rate.',
        response:
          'It states how well the edge is known, not how often anything happens.',
      },
      {
        claim: 'Every collapse leaves a black hole.',
        response:
          'The remnant depends on the mass: the lighter collapses leave neutron stars, and the panel gives a probability for each at the edge of the range.',
      },
    ],
    [
      'The binding energy is a uniform-density estimate, good to a few tens of percent; the order of magnitude is firm.',
      'The blast energy of 10^44 J is a typical value from a review (Janka 2012), not computed in Gravitas.',
      'No light curve ships: no rights decision exists for a public one and a synthetic one would need a new instrument.',
      'Keep the exponents in view: the blast’s 10^44 J against the binding energy’s 10^46 J is a ratio of two powers of ten, and students who lose a factor of 100 usually dropped an exponent, not a digit.',
    ],
    [
      'Why does the same total energy come out so differently as motion and as neutrinos?',
      'What would a light curve tell you that the binding energy cannot?',
      'Why can a collapse release so much more energy than the explosion itself shows?',
    ],
    [
      'Compute the binding energy for a radius of 10 km and 15 km and say how the share moves.',
      'Find the mass at which the panel first says black hole with probability above one half.',
    ],
    [
      'Lives of Stars and From Star to Remnant',
      'Gravitational potential energy',
      'Mass–energy equivalence',
    ]
  ),
};

const FLOW = {
  'when-a-star-explodes': [
    {
      from: 'the-end-of-a-heavy-star',
      to: 'which-stars-explode',
      text: 'The end of a heavy star, and which stars collapse.',
    },
    {
      from: 'a-star-near-the-edge',
      to: 'a-star-near-the-edge',
      text: 'The uncertain edge of the collapse range.',
    },
    {
      from: 'where-the-energy-goes',
      to: 'your-share-in-the-blast',
      text: 'The prediction of where the energy goes, and the student’s own binding energy divided into the blast’s motion.',
    },
    {
      from: 'what-a-light-curve-would-add',
      to: 'what-a-light-curve-would-add',
      text: 'What a light curve would add.',
    },
  ],
};

const EXPECTATIONS = {
  'when-a-star-explodes': {
    'your-share-in-the-blast':
      'The student’s own binding energy, about 2.6 × 10^46 J (within 0.2), and the share 10^44 J over it, about 0.39 percent (within 5 percent of the student’s own quotient).',
  },
};

const BANDS = {
  'when-a-star-explodes': {
    core: 'short',
    quantitative: 'short',
    advanced: 'short',
  },
};

/** The guides, flows, expectations and time bands of the lessons above. */
export const INSTRUCTOR = {
  content: CONTENT,
  flow: FLOW,
  expectations: EXPECTATIONS,
  bands: BANDS,
};

/** The Spanish shadows by lesson id (what instructorLocale.js spreads). */
export const SHADOWS = {
  'when-a-star-explodes': WHEN_A_STAR_EXPLODES_ES,
};

/** The deeper steps by lesson id (what js/investigations/depth*.js read). */
export const DEPTH = {
  'lives-of-stars': LIVES_OF_STARS_DEEPER,
  'when-a-star-explodes': WHEN_A_STAR_EXPLODES_DEEPER,
};
export const DEPTH_ES = {
  'lives-of-stars': LIVES_OF_STARS_DEEPER_ES,
  'when-a-star-explodes': WHEN_A_STAR_EXPLODES_DEEPER_ES,
};

/** The lessons, in catalog order (what js/data/investigations.js spreads). */
// The catalog order is the order the lessons are written in this file: the
// registry generator reads it from the text (tools/capability-registries.mjs).
export default [WHEN_A_STAR_EXPLODES];
