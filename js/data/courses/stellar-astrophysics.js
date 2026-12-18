import { ID_COURSE_PACK } from '../../names.js';
// =============================================================================
// Stellar astrophysics: a majors course package (Prompt 224)
// -----------------------------------------------------------------------------
// A gravitas.course-pack/2 (js/course/pack.js, COURSE_PACKS.md), pinned to the
// investigations as they are now: the stellar unit of an astronomy major, OpenStax
// Astronomy 2e chapters 17 to 23, with the topics Gravitas has no investigation for,
// or whose gate was not passed, listed as readings with the reason (D-R10-224-04).
// Opened as /course/?course=stellar-astrophysics. Teaching material under CC BY 4.0
// like the lessons it orders (LICENSES.md); the Spanish has not been read by a fluent
// speaker.
// =============================================================================

export const STELLAR_ASTROPHYSICS = {
  format: ID_COURSE_PACK,
  formatVersion: 2,
  id: 'stellar-astrophysics',
  version: '2.0.0',
  gravitas: '1.0.0',
  locales: ['en', 'es'],
  pinning: 'compatible',
  courseLevel: 'majors',
  title: {
    en: 'Stellar astrophysics',
    es: 'Astrofísica estelar',
    esOf: 'ae11e172',
  },
  summary: {
    en: 'Five units for the stellar part of an astronomy major, with the OpenStax Astronomy 2e chapters they follow (17 to 23): starlight, the census of the stars, distances and variables, evolution, and death. Each unit has the investigations in order, with prerequisites, and the last unit lists readings for topics that have no investigation. Times are estimates, not timed with a class.',
    es: 'Cinco unidades para la parte estelar de un grado en astronomía, con los capítulos de OpenStax Astronomy 2e que siguen (17 a 23): la luz de las estrellas, el censo de las estrellas, distancias y variables, evolución y muerte. Cada unidad tiene las investigaciones en orden, con requisitos, y la última unidad enumera lecturas de los temas que no tienen investigación. Los tiempos son estimaciones, no medidos con una clase.',
    esOf: 'b85fe142',
  },
  audience: {
    en: 'Students of astronomy or physics with algebra and logarithms; a course for majors, after a first course.',
    es: 'Estudiantes de astronomía o física con álgebra y logaritmos; un curso para especialistas, después de un primer curso.',
    esOf: '64591b4f',
  },
  teacherGuide: {
    en: 'Run the units in order, beside the chapters. The core path of each investigation is short; the quantitative and advanced depths add a derived number or a limit, and every investigation has an instructor guide and key. The last unit lists readings for the topics the stellar investigations do not cover, so it can be assigned as reading.',
    es: 'Haz las unidades en orden, junto a los capítulos. El camino principal de cada investigación es corto; los niveles cuantitativo y avanzado añaden un número derivado o un límite, y cada investigación tiene notas para el docente y clave. La última unidad enumera lecturas de los temas que las investigaciones estelares no cubren, para poder asignarla como lectura.',
    esOf: 'ac81cdb5',
  },
  objectives: [
    {
      id: 'light',
      text: {
        en: 'Say what a star’s color and spectrum tell and do not tell: temperature from the pattern of lines, gravity from their width.',
        es: 'Decir qué dicen y qué no dicen el color y el espectro de una estrella: la temperatura por el patrón de líneas, la gravedad por su anchura.',
        esOf: '249cf55e',
      },
    },
    {
      id: 'census',
      text: {
        en: 'Read the HR diagram, weigh stars from orbits and eclipses, and say what a rotation period and a flare record give.',
        es: 'Leer el diagrama HR, pesar estrellas a partir de órbitas y eclipses, y decir qué dan un período de rotación y un registro de erupciones.',
        esOf: '86f3ff1a',
      },
    },
    {
      id: 'distance',
      text: {
        en: 'Use pulsating stars as distance indicators, with the metallicity term and the ways a variable can be mistaken.',
        es: 'Usar las estrellas pulsantes como indicadores de distancia, con el término de metalicidad y las formas en que se puede confundir una variable.',
        esOf: '3cb5429b',
      },
    },
    {
      id: 'evolution',
      text: {
        en: 'Follow a star’s life in numbers and date a cluster by its turnoff, with the metallicity it assumes.',
        es: 'Seguir la vida de una estrella en números y fechar un cúmulo por su punto de giro, con la metalicidad que supone.',
        esOf: 'af429a23',
      },
    },
    {
      id: 'death',
      text: {
        en: 'Say which stars end as white dwarfs, neutron stars or black holes, how uncertain the edges are, and what a collapse releases.',
        es: 'Decir qué estrellas acaban como enanas blancas, estrellas de neutrones o agujeros negros, lo inciertos que son los límites y qué libera un colapso.',
        esOf: '73659acb',
      },
    },
  ],
  prerequisites: [
    {
      text: {
        en: 'Algebra, logarithms and powers of ten; a first course in astronomy.',
        es: 'Álgebra, logaritmos y potencias de diez; un primer curso de astronomía.',
        esOf: '9084f5fe',
      },
    },
  ],
  units: [
    {
      id: 'light',
      title: {
        en: 'Starlight (chapter 17)',
        es: 'La luz de las estrellas (capítulo 17)',
        esOf: '2f1515c3',
      },
      summary: {
        en: 'Color, spectra, and what a line can and cannot say.',
        es: 'Color, espectros, y lo que una línea puede y no puede decir.',
        esOf: '1ae466b1',
      },
      items: [
        {
          id: 'read-ch17',
          kind: 'reading',
          path: 'intro',
          minutes: 60,
          objectives: ['light'],
          title: {
            en: 'Reading: Astronomy 2e, chapter 17: Analyzing Starlight',
            es: 'Lectura: Astronomy 2e, capítulo 17: Análisis de la luz estelar (en inglés)',
            esOf: 'c3ede7b2',
          },
          cite: {
            authors:
              'Andrew Fraknoi, David Morrison, Sidney C. Wolff and others',
            year: 2022,
            source: 'OpenStax, Rice University',
            url: 'https://openstax.org/details/books/astronomy-2e',
          },
          license: 'CC BY 4.0',
          access: 'open',
          studentNote: {
            en: 'This chapter covers how a star’s light is read: its color, its spectrum and what a line can say. Look for how a spectrum gives a temperature. Read it before the first investigation if spectra are new.',
            es: 'Este capítulo trata de cómo se lee la luz de una estrella: su color, su espectro y lo que puede decir una línea. Fíjate en cómo un espectro da una temperatura. Léelo antes de la primera investigación si los espectros son nuevos.',
            esOf: '07781e35',
          },
        },
        {
          id: 'color-and-temperature',
          kind: 'lesson',
          lesson: 'color-and-temperature',
          objectives: ['light'],
          pin: {
            fp: '6facc345',
            n: 13,
          },
        },
        {
          id: 'lines-and-motion',
          kind: 'lesson',
          lesson: 'lines-and-motion',
          objectives: ['light'],
          needs: ['color-and-temperature'],
          pin: {
            fp: '26286db2',
            n: 11,
          },
        },
        {
          id: 'what-a-spectrum-is-made-of',
          kind: 'lesson',
          lesson: 'what-a-spectrum-is-made-of',
          objectives: ['light'],
          needs: ['lines-and-motion'],
          pin: {
            fp: '0bfb78da',
            n: 10,
          },
        },
      ],
    },
    {
      id: 'census',
      title: {
        en: 'The stars and their properties (chapter 18)',
        es: 'Las estrellas y sus propiedades (capítulo 18)',
        esOf: '561cf9a6',
      },
      summary: {
        en: 'The HR diagram, masses and radii, rotation and flares.',
        es: 'El diagrama HR, masas y radios, rotación y erupciones.',
        esOf: '1e836b61',
      },
      items: [
        {
          id: 'read-ch18',
          kind: 'reading',
          path: 'intro',
          minutes: 60,
          objectives: ['census'],
          title: {
            en: 'Reading: Astronomy 2e, chapter 18: The Stars: A Celestial Census',
            es: 'Lectura: Astronomy 2e, capítulo 18: Las estrellas, un censo celeste (en inglés)',
            esOf: 'bf4243c6',
          },
          cite: {
            authors:
              'Andrew Fraknoi, David Morrison, Sidney C. Wolff and others',
            year: 2022,
            source: 'OpenStax, Rice University',
            url: 'https://openstax.org/details/books/astronomy-2e',
          },
          license: 'CC BY 4.0',
          access: 'open',
          studentNote: {
            en: 'This chapter covers the census of the stars: their luminosities, temperatures, radii and masses, and the HR diagram that sorts them. Look for how a star’s place on the diagram says its size. It gives the vocabulary of the diagram.',
            es: 'Este capítulo trata del censo de las estrellas: sus luminosidades, temperaturas, radios y masas, y el diagrama HR que las ordena. Fíjate en cómo el lugar de una estrella en el diagrama dice su tamaño. Da el vocabulario del diagrama.',
            esOf: 'd89a2639',
          },
        },
        {
          id: 'a-universe-of-stars',
          kind: 'lesson',
          lesson: 'a-universe-of-stars',
          objectives: ['census'],
          pin: {
            fp: 'b0b1e010',
            n: 37,
          },
        },
        {
          id: 'weighing-stars',
          kind: 'lesson',
          lesson: 'weighing-stars',
          objectives: ['census'],
          pin: {
            fp: '83fcaad7',
            n: 36,
          },
        },
        {
          id: 'two-stars-eclipsing',
          kind: 'lesson',
          lesson: 'two-stars-eclipsing',
          objectives: ['census'],
          pin: {
            fp: '209ca694',
            n: 9,
          },
        },
        {
          id: 'weighing-the-stars-for-real',
          kind: 'lesson',
          lesson: 'weighing-the-stars-for-real',
          objectives: ['census'],
          needs: ['two-stars-eclipsing'],
          pin: {
            fp: '5d8b64b3',
            n: 7,
          },
        },
        {
          id: 'how-fast-does-the-star-spin',
          kind: 'lesson',
          lesson: 'how-fast-does-the-star-spin',
          objectives: ['census'],
          pin: {
            fp: 'dbf5c6f9',
            n: 11,
          },
        },
        {
          id: 'flares',
          kind: 'lesson',
          lesson: 'flares',
          objectives: ['census'],
          pin: {
            fp: 'a0309510',
            n: 6,
          },
        },
      ],
    },
    {
      id: 'distance',
      title: {
        en: 'Distances and variable stars (chapter 19)',
        es: 'Distancias y estrellas variables (capítulo 19)',
        esOf: 'c105af4d',
      },
      summary: {
        en: 'Cepheids as a ladder, the metallicity term, and telling variables apart.',
        es: 'Las cefeidas como escalera, el término de metalicidad, y distinguir variables.',
        esOf: 'a9406cce',
      },
      items: [
        {
          id: 'read-ch19',
          kind: 'reading',
          path: 'intro',
          minutes: 60,
          objectives: ['distance'],
          title: {
            en: 'Reading: Astronomy 2e, chapter 19: Celestial Distances',
            es: 'Lectura: Astronomy 2e, capítulo 19: Distancias celestes (en inglés)',
            esOf: '197e63b9',
          },
          cite: {
            authors:
              'Andrew Fraknoi, David Morrison, Sidney C. Wolff and others',
            year: 2022,
            source: 'OpenStax, Rice University',
            url: 'https://openstax.org/details/books/astronomy-2e',
          },
          license: 'CC BY 4.0',
          access: 'open',
          studentNote: {
            en: 'This chapter covers the distance ladder this unit’s Cepheids stand on. Look for how each rung is calibrated by the one below it.',
            es: 'Este capítulo trata de la escalera de distancias en la que se apoyan las cefeidas de esta unidad. Fíjate en cómo cada peldaño se calibra con el que tiene debajo.',
            esOf: 'e5d25ed0',
          },
        },
        {
          id: 'the-beat-of-a-star',
          kind: 'lesson',
          lesson: 'the-beat-of-a-star',
          objectives: ['distance'],
          pin: {
            fp: '6ec8728d',
            n: 13,
          },
        },
        {
          id: 'leavitts-law',
          kind: 'lesson',
          lesson: 'leavitts-law',
          objectives: ['distance'],
          needs: ['the-beat-of-a-star'],
          pin: {
            fp: 'e2d18519',
            n: 9,
          },
        },
        {
          id: 'which-kind-of-variable',
          kind: 'lesson',
          lesson: 'which-kind-of-variable',
          objectives: ['distance'],
          needs: ['the-beat-of-a-star'],
          pin: {
            fp: 'dbb6d7e8',
            n: 9,
          },
        },
        {
          id: 'the-first-rung',
          kind: 'lesson',
          lesson: 'the-first-rung',
          objectives: ['distance'],
          needs: ['leavitts-law'],
          pin: {
            fp: '751b87a0',
            n: 9,
          },
        },
        {
          id: 'the-metallicity-term',
          kind: 'lesson',
          lesson: 'the-metallicity-term',
          objectives: ['distance'],
          needs: ['leavitts-law', 'the-first-rung'],
          pin: {
            fp: '46b4bb34',
            n: 7,
          },
        },
      ],
    },
    {
      id: 'evolution',
      title: {
        en: 'Stars from birth to old age (chapters 21 and 22)',
        es: 'Las estrellas del nacimiento a la vejez (capítulos 21 y 22)',
        esOf: '0f39d4bf',
      },
      summary: {
        en: 'A star’s life in numbers, its interior, and clusters as clocks.',
        es: 'La vida de una estrella en números, su interior, y los cúmulos como relojes.',
        esOf: 'c9deb7b4',
      },
      items: [
        {
          id: 'read-ch21-22',
          kind: 'reading',
          path: 'intro',
          minutes: 90,
          objectives: ['evolution'],
          title: {
            en: 'Reading: Astronomy 2e, chapters 21 and 22: The Birth of Stars and the Discovery of Planets outside the Solar System, and Stars from Adolescence to Old Age',
            es: 'Lectura: Astronomy 2e, capítulos 21 y 22: El nacimiento de las estrellas y el descubrimiento de planetas fuera del sistema solar, y Estrellas de la adolescencia a la vejez (en inglés)',
            esOf: '040d4c9f',
          },
          cite: {
            authors:
              'Andrew Fraknoi, David Morrison, Sidney C. Wolff and others',
            year: 2022,
            source: 'OpenStax, Rice University',
            url: 'https://openstax.org/details/books/astronomy-2e',
          },
          license: 'CC BY 4.0',
          access: 'open',
          studentNote: {
            en: 'These chapters cover how stars form and how they age. Look for what sets how long a star stays on the main sequence. Chapter 22 covers the evolution this unit puts into numbers.',
            es: 'Estos capítulos tratan de cómo se forman y envejecen las estrellas. Fíjate en qué fija cuánto tiempo permanece una estrella en la secuencia principal. El capítulo 22 trata de la evolución que esta unidad pone en números.',
            esOf: 'c4fc2417',
          },
        },
        {
          id: 'lives-of-stars',
          kind: 'lesson',
          lesson: 'lives-of-stars',
          objectives: ['evolution'],
          pin: {
            fp: 'c2caed69',
            n: 33,
          },
        },
        {
          id: 'inside-a-star',
          kind: 'lesson',
          lesson: 'inside-a-star',
          objectives: ['evolution'],
          needs: ['lives-of-stars'],
          pin: {
            fp: '70d52819',
            n: 12,
          },
        },
        {
          id: 'scaling-the-main-sequence',
          kind: 'lesson',
          lesson: 'scaling-the-main-sequence',
          objectives: ['evolution'],
          needs: ['inside-a-star'],
          pin: {
            fp: 'd1a9c0df',
            n: 15,
          },
        },
        {
          id: 'cluster-membership',
          kind: 'lesson',
          lesson: 'cluster-membership',
          objectives: ['evolution'],
          pin: {
            fp: '32d1e99e',
            n: 11,
          },
        },
        {
          id: 'two-clusters-two-ages',
          kind: 'lesson',
          lesson: 'two-clusters-two-ages',
          objectives: ['evolution'],
          needs: ['lives-of-stars'],
          pin: {
            fp: '5ba45441',
            n: 11,
          },
        },
      ],
    },
    {
      id: 'death',
      title: {
        en: 'The death of stars (chapter 23)',
        es: 'La muerte de las estrellas (capítulo 23)',
        esOf: 'f16fe875',
      },
      summary: {
        en: 'White dwarfs, the limit, remnants and explosions.',
        es: 'Enanas blancas, el límite, remanentes y explosiones.',
        esOf: '3ad71422',
      },
      items: [
        {
          id: 'read-ch23',
          kind: 'reading',
          path: 'intro',
          minutes: 60,
          objectives: ['death'],
          title: {
            en: 'Reading: Astronomy 2e, chapter 23: The Death of Stars',
            es: 'Lectura: Astronomy 2e, capítulo 23: La muerte de las estrellas (en inglés)',
            esOf: '9e5db47f',
          },
          cite: {
            authors:
              'Andrew Fraknoi, David Morrison, Sidney C. Wolff and others',
            year: 2022,
            source: 'OpenStax, Rice University',
            url: 'https://openstax.org/details/books/astronomy-2e',
          },
          license: 'CC BY 4.0',
          access: 'open',
          studentNote: {
            en: 'This chapter covers the remnants stars leave and the explosions that make some of them. Look for what decides whether a star ends as a white dwarf, a neutron star or a black hole.',
            es: 'Este capítulo trata de los remanentes que dejan las estrellas y de las explosiones que forman algunos. Fíjate en qué decide si una estrella termina como enana blanca, estrella de neutrones o agujero negro.',
            esOf: '137b1da7',
          },
        },
        {
          id: 'the-limit',
          kind: 'lesson',
          lesson: 'the-limit',
          objectives: ['death'],
          pin: {
            fp: 'f1a9525f',
            n: 11,
          },
        },
        {
          id: 'how-old-is-this-white-dwarf',
          kind: 'lesson',
          lesson: 'how-old-is-this-white-dwarf',
          objectives: ['death'],
          needs: ['the-limit'],
          pin: {
            fp: 'e81502cb',
            n: 7,
          },
        },
        {
          id: 'from-star-to-remnant',
          kind: 'lesson',
          lesson: 'from-star-to-remnant',
          objectives: ['death'],
          needs: ['the-limit'],
          pin: {
            fp: '0012f3e9',
            n: 8,
          },
        },
        {
          id: 'when-a-star-explodes',
          kind: 'lesson',
          lesson: 'when-a-star-explodes',
          objectives: ['death'],
          needs: ['from-star-to-remnant'],
          pin: {
            fp: 'cf97b811',
            n: 6,
          },
        },
      ],
    },
    {
      id: 'not-yet',
      title: {
        en: 'More readings, with no investigation (optional)',
        es: 'Más lecturas, sin investigación (opcional)',
        esOf: '19b4bfad',
      },
      summary: {
        en: 'Topics of these chapters that Gravitas has no investigation for. Each item is a reading.',
        es: 'Temas de estos capítulos para los que Gravitas no tiene una investigación. Cada elemento es una lectura.',
        esOf: 'd283cb52',
      },
      items: [
        {
          id: 'not-yet-visual-binaries',
          kind: 'reading',
          path: 'advanced',
          minutes: 30,
          objectives: ['census'],
          title: {
            en: 'Reading: Astronomy 2e, chapter 18: masses from visual binaries',
            es: 'Lectura: Astronomy 2e, capítulo 18: masas a partir de binarias visuales (en inglés)',
            esOf: 'ae2ab217',
          },
          cite: {
            authors:
              'Andrew Fraknoi, David Morrison, Sidney C. Wolff and others',
            year: 2022,
            source: 'OpenStax, Rice University',
            url: 'https://openstax.org/details/books/astronomy-2e',
          },
          license: 'CC BY 4.0',
          access: 'open',
          studentNote: {
            en: 'This chapter covers how the masses of stars come from binaries, among them visual binaries, whose two stars a telescope sees apart. Look for what a visual binary needs that an eclipsing one does not: the distance to the pair and its orbit on the sky. Weighing the Stars includes the observed orbit of Sirius and its companion, and the advanced depth of Weighing the Stars, for Real weighs visual pairs made for the investigation. Gravitas has no investigation that weighs a real visual binary from its own measurements, so that part is a reading.',
            es: 'Este capítulo trata de cómo salen las masas de las estrellas de las binarias, entre ellas las binarias visuales, cuyas dos estrellas el telescopio ve por separado. Fíjate en lo que necesita una binaria visual y no una eclipsante: la distancia al par y su órbita en el cielo. Pesar las estrellas incluye la órbita observada de Sirio y su compañera, y la profundidad avanzada de Pesar las estrellas, de verdad pesa pares visuales hechos para la investigación. Gravitas no tiene una investigación que pese una binaria visual real a partir de sus propias mediciones, así que esa parte es una lectura.',
            esOf: 'f68f9889',
          },
        },
        {
          id: 'not-yet-asteroseismology',
          kind: 'reading',
          path: 'advanced',
          minutes: 30,
          objectives: ['evolution'],
          title: {
            en: 'Reading: Astronomy 2e, chapter 22: oscillations and the interiors of stars',
            es: 'Lectura: Astronomy 2e, capítulo 22: oscilaciones e interiores de las estrellas (en inglés)',
            esOf: 'c0da90b8',
          },
          cite: {
            authors:
              'Andrew Fraknoi, David Morrison, Sidney C. Wolff and others',
            year: 2022,
            source: 'OpenStax, Rice University',
            url: 'https://openstax.org/details/books/astronomy-2e',
          },
          license: 'CC BY 4.0',
          access: 'open',
          studentNote: {
            en: 'This reading covers how the oscillations of a star can show what lies inside it. Look for how oscillations are used like seismic waves to learn about a star’s interior. Gravitas has no investigation on stellar oscillations, so it is a reading.',
            es: 'Esta lectura trata de cómo las oscilaciones de una estrella pueden mostrar lo que hay dentro de ella. Fíjate en cómo se usan las oscilaciones, como las ondas sísmicas, para conocer el interior de una estrella. Gravitas no tiene una investigación sobre las oscilaciones estelares, así que es una lectura.',
            esOf: '84aac4c9',
          },
        },
        {
          id: 'not-yet-activity-ages',
          kind: 'reading',
          path: 'advanced',
          minutes: 30,
          objectives: ['census'],
          title: {
            en: 'Reading: Astronomy 2e, chapter 18: stellar rotation, age and flare energy',
            es: 'Lectura: Astronomy 2e, capítulo 18: rotación estelar, edad y energía de las erupciones (en inglés)',
            esOf: '9763b881',
          },
          cite: {
            authors:
              'Andrew Fraknoi, David Morrison, Sidney C. Wolff and others',
            year: 2022,
            source: 'OpenStax, Rice University',
            url: 'https://openstax.org/details/books/astronomy-2e',
          },
          license: 'CC BY 4.0',
          access: 'open',
          studentNote: {
            en: 'This reading covers how a star’s spin and its flaring change as it ages. Look for what a spin period can and cannot say about age. The investigations in this unit measure a spin period and a flare rate; Gravitas gives no age from rotation and no flare energy, so what links them to a star’s age is a reading.',
            es: 'Esta lectura trata de cómo cambian el giro de una estrella y sus erupciones a medida que envejece. Fíjate en lo que un período de rotación puede y no puede decir de la edad. Las investigaciones de esta unidad miden un período de rotación y una tasa de erupciones; Gravitas no da una edad a partir de la rotación ni una energía de las erupciones, así que lo que las une con la edad de una estrella es una lectura.',
            esOf: '22e3bc88',
          },
        },
        {
          id: 'not-yet-four-parameter-clusters',
          kind: 'reading',
          path: 'advanced',
          minutes: 30,
          objectives: ['evolution'],
          title: {
            en: 'Reading: Astronomy 2e, chapter 22: fitting a cluster’s age, distance, metallicity and reddening together',
            es: 'Lectura: Astronomy 2e, capítulo 22: ajustar juntos la edad, la distancia, la metalicidad y el enrojecimiento de un cúmulo (en inglés)',
            esOf: 'c24672c1',
          },
          cite: {
            authors:
              'Andrew Fraknoi, David Morrison, Sidney C. Wolff and others',
            year: 2022,
            source: 'OpenStax, Rice University',
            url: 'https://openstax.org/details/books/astronomy-2e',
          },
          license: 'CC BY 4.0',
          access: 'open',
          studentNote: {
            en: 'This reading covers fitting a cluster’s age, distance, metallicity and reddening together. Look for which of the four trade against one another. In this course’s cluster investigations the student sets the metallicity and reads the age and the distance from the fit; Gravitas has no investigation that fits all four together, so that is a reading.',
            es: 'Esta lectura trata de ajustar juntos la edad, la distancia, la metalicidad y el enrojecimiento de un cúmulo. Fíjate en cuáles de los cuatro se compensan entre sí. En las investigaciones de cúmulos de este curso el estudiante fija la metalicidad y lee la edad y la distancia del ajuste; Gravitas no tiene una investigación que ajuste los cuatro a la vez, así que eso es una lectura.',
            esOf: '289b5ac8',
          },
        },
        {
          id: 'not-yet-supernova-light-curves',
          kind: 'reading',
          path: 'advanced',
          minutes: 30,
          objectives: ['death'],
          title: {
            en: 'Reading: Astronomy 2e, chapter 23: supernova light curves',
            es: 'Lectura: Astronomy 2e, capítulo 23: curvas de luz de supernovas (en inglés)',
            esOf: 'b2d5a46b',
          },
          cite: {
            authors:
              'Andrew Fraknoi, David Morrison, Sidney C. Wolff and others',
            year: 2022,
            source: 'OpenStax, Rice University',
            url: 'https://openstax.org/details/books/astronomy-2e',
          },
          license: 'CC BY 4.0',
          access: 'open',
          studentNote: {
            en: 'This chapter covers how a supernova’s light rises and fades, and what its shape says about the explosion. Look for what sets how long the light stays bright. The explosion investigation in this unit works from the star before it explodes and the energy it can release; Gravitas has no investigation that uses a real supernova’s light curve, so that is a reading.',
            es: 'Este capítulo trata de cómo sube y baja la luz de una supernova, y de lo que su forma dice de la explosión. Fíjate en qué fija cuánto tiempo permanece brillante la luz. La investigación de la explosión de esta unidad parte de la estrella antes de explotar y de la energía que puede liberar; Gravitas no tiene una investigación que use la curva de luz de una supernova real, así que eso es una lectura.',
            esOf: 'a4f34f12',
          },
        },
        {
          id: 'not-yet-population-kinematics',
          kind: 'reading',
          path: 'advanced',
          minutes: 30,
          objectives: ['evolution'],
          title: {
            en: 'Reading: Astronomy 2e, chapter 22: the motions of the disc and halo populations',
            es: 'Lectura: Astronomy 2e, capítulo 22: los movimientos de las poblaciones del disco y del halo (en inglés)',
            esOf: '99a519eb',
          },
          cite: {
            authors:
              'Andrew Fraknoi, David Morrison, Sidney C. Wolff and others',
            year: 2022,
            source: 'OpenStax, Rice University',
            url: 'https://openstax.org/details/books/astronomy-2e',
          },
          license: 'CC BY 4.0',
          access: 'open',
          studentNote: {
            en: 'This reading covers the motions of the stars of the disc and the halo. Look for how the speeds of old and young stars differ. The investigations here cover the metallicity half of the two populations; Gravitas has no investigation on their motions, which needs a sample of stars with both velocities and metallicities, so the motions are a reading.',
            es: 'Esta lectura trata de los movimientos de las estrellas del disco y del halo. Fíjate en cómo se diferencian las velocidades de las estrellas viejas y jóvenes. Las investigaciones de aquí cubren la mitad de metalicidad de las dos poblaciones; Gravitas no tiene una investigación sobre sus movimientos, que necesitaría una muestra de estrellas con velocidades y metalicidades, así que los movimientos son una lectura.',
            esOf: '73ca144f',
          },
        },
        {
          id: 'not-yet-variable-classifier',
          kind: 'reading',
          path: 'advanced',
          minutes: 30,
          objectives: ['distance'],
          title: {
            en: 'Reading: Astronomy 2e, chapter 19: classifying variables by machine',
            es: 'Lectura: Astronomy 2e, capítulo 19: clasificar variables con una máquina (en inglés)',
            esOf: '02af5afc',
          },
          cite: {
            authors:
              'Andrew Fraknoi, David Morrison, Sidney C. Wolff and others',
            year: 2022,
            source: 'OpenStax, Rice University',
            url: 'https://openstax.org/details/books/astronomy-2e',
          },
          license: 'CC BY 4.0',
          access: 'open',
          studentNote: {
            en: 'This reading covers how variable stars are sorted into kinds, and what a machine classifier needs. Look for what a classifier needs besides the features of a light curve: examples whose kind is known independently. In this unit the student sorts variables by their features; Gravitas has no investigation that classifies by machine, so that is a reading.',
            es: 'Esta lectura trata de cómo se ordenan las estrellas variables en clases, y de lo que necesita un clasificador automático. Fíjate en lo que necesita un clasificador además de los rasgos de una curva de luz: ejemplos cuya clase se conozca de forma independiente. En esta unidad el estudiante ordena las variables por sus rasgos; Gravitas no tiene una investigación que clasifique con una máquina, así que eso es una lectura.',
            esOf: '5d4b5334',
          },
        },
      ],
    },
  ],
};
