import { ID_COURSE_PACK } from '../../names.js';
// =============================================================================
// Observational astronomy lab: from a night plan to authentic data
// -----------------------------------------------------------------------------
// A gravitas.course-pack/2 (js/course/pack.js, COURSE_PACKS.md), pinned to the
// investigations as they are now. Roadmap II, Prompt 97. Opened as
// /course/?course=observing-lab; tests/coursePack.test.js holds it to the format and
// to a clean audit. Teaching material under CC BY 4.0 like the lessons it
// orders (LICENSES.md); the Spanish has not been reviewed by a native speaker.
// =============================================================================

export const OBSERVING_LAB = {
  format: ID_COURSE_PACK,
  formatVersion: 2,
  id: 'observing-lab',
  version: '1.2.0',
  gravitas: '1.0.0',
  locales: ['en', 'es'],
  pinning: 'compatible',
  courseLevel: 'majors',
  title: {
    en: 'Observational astronomy lab: from a night plan to authentic data',
    es: 'Laboratorio de astronomía observacional: del plan de una noche a datos auténticos',
    esOf: '72e1cf0b',
  },
  summary: {
    en: 'A lab course in how astronomical measurements are made and trusted: plan a night at a telescope, choose an instrument and an exposure, measure spectra, measure a light curve from frames and schedule an observing run, count what a survey misses, and work with real archive data. The detector and exposure investigations use a prepared plan and a table of two dark sites and one survey telescope; no city or moonlight model is claimed. Times are estimates, not timed with a class.',
    es: 'Un curso de laboratorio sobre cómo se hacen y se confían las mediciones astronómicas: planear una noche en un telescopio, elegir un instrumento y una exposición, medir espectros, medir una curva de luz a partir de imágenes y programar una campaña de observación, contar lo que un sondeo pierde y trabajar con datos reales de archivo. Las investigaciones de detector y exposición usan un plan preparado y una tabla de dos sitios oscuros y un telescopio de sondeo; no se afirma ningún modelo de ciudad ni de luz lunar. Los tiempos son estimaciones, no medidos con una clase.',
    esOf: '7e8018d1',
  },
  audience: {
    en: 'A second-year or majors observational astronomy lab. Algebra and logarithms; no calculus.',
    es: 'Un laboratorio de astronomía observacional de segundo año o para especialistas. Álgebra y logaritmos; sin cálculo.',
    esOf: 'a86c9c96',
  },
  teacherGuide: {
    en: "Seven units, one lab meeting each, with the quantitative depth of each investigation. The two instrument units follow the sequence Observing and instruments: the detector and the exposure first, then a facility, the sky and a whole night with a prepared plan, ending on the number a measurement reports. Students work with the same data a researcher would open: the datasets are real spectra, a TESS light curve and a cluster observed by SDSS, SEGUE and Gaia. Each dataset item gives a task and a question the data can answer, and names the guided investigation in the Observatory or the investigation in this course that teaches the method. Ask for a lab report from the last unit. The instructor notes and answer keys are in the instructors' portal.",
    es: 'Siete unidades, una sesión de laboratorio cada una, con la profundidad cuantitativa de cada investigación. Las dos unidades de instrumentos siguen la secuencia Observación e instrumentos: primero el detector y la exposición, luego una instalación, el cielo y una noche completa con un plan preparado, hasta el número que informa una medición. Los estudiantes trabajan con los mismos datos que abriría un investigador: espectros reales, una curva de luz de TESS y un cúmulo observado por SDSS, SEGUE y Gaia. Cada elemento de datos indica qué hacer y plantea una pregunta que los datos pueden responder, y nombra la investigación guiada del Observatorio o la investigación de este curso que enseña el método. Pide un informe de laboratorio de la última unidad. Las notas y las claves están en el portal para docentes.',
    esOf: '472b8984',
  },
  objectives: [
    {
      id: 'instruments',
      text: {
        en: 'Choose an instrument and an exposure for a question, and say what the sky, the detector and the arithmetic do to the number a measurement reports.',
        es: 'Elegir un instrumento y una exposición para una pregunta, y decir qué hacen el cielo, el detector y la aritmética con el número que informa una medición.',
        esOf: '9616c37c',
      },
    },
    {
      id: 'plan',
      text: {
        en: 'Plan an observing night and schedule a run under real constraints.',
        es: 'Planear una noche de observación y programar una campaña con restricciones reales.',
        esOf: '90284b40',
      },
    },
    {
      id: 'spectra',
      text: {
        en: 'Measure a spectrum: temperature from the continuum, speed from a line shift.',
        es: 'Medir un espectro: temperatura a partir del continuo y velocidad a partir del desplazamiento de una línea.',
        esOf: '6ea10a9a',
      },
    },
    {
      id: 'photometry',
      text: {
        en: 'Measure depth, period and noise on a light curve and say how well each is known.',
        es: 'Medir profundidad, período y ruido en una curva de luz y decir con qué precisión se conoce cada uno.',
        esOf: 'c720eb63',
      },
    },
    {
      id: 'selection',
      text: {
        en: 'Say what a survey cannot see and correct a sample for it.',
        es: 'Decir qué no puede ver un sondeo y corregir una muestra por ello.',
        esOf: '1f3421d5',
      },
    },
    {
      id: 'archive',
      text: {
        en: 'Work with real archive data and report what it shows.',
        es: 'Trabajar con datos reales de archivo e informar de lo que muestran.',
        esOf: 'e99efee8',
      },
    },
  ],
  prerequisites: [
    {
      text: {
        en: 'Algebra and logarithms.',
        es: 'Álgebra y logaritmos.',
        esOf: 'f1e986d4',
      },
    },
    {
      text: {
        en: 'Reading and plotting a graph with error bars.',
        es: 'Leer y trazar una gráfica con barras de error.',
        esOf: '5da2701c',
      },
    },
  ],
  units: [
    {
      id: 'planning',
      title: {
        en: 'Planning',
        es: 'Planificación',
        esOf: 'f4a277c4',
      },
      items: [
        {
          id: 'the-turning-sky',
          kind: 'lesson',
          lesson: 'the-turning-sky',
          objectives: ['plan'],
          pin: {
            fp: '5adaa77f',
            n: 10,
          },
        },
        {
          id: 'the-sun-through-the-year',
          kind: 'lesson',
          lesson: 'the-sun-through-the-year',
          objectives: ['plan'],
          needs: ['the-turning-sky'],
          pin: {
            fp: '5d102a6b',
            n: 10,
          },
        },
        {
          id: 'plan-a-night',
          kind: 'lesson',
          lesson: 'plan-a-night',
          depth: 'quantitative',
          objectives: ['plan'],
          needs: ['the-sun-through-the-year'],
          pin: {
            fp: '8cb9cfd0',
            n: 10,
          },
        },
        {
          id: 'coordinates-and-time',
          kind: 'lesson',
          lesson: 'coordinates-and-time',
          depth: 'quantitative',
          objectives: ['plan'],
          needs: ['the-turning-sky'],
          pin: {
            fp: '8ee45908',
            n: 8,
          },
        },
        {
          id: 'twelve-nights',
          kind: 'lesson',
          lesson: 'twelve-nights',
          objectives: ['plan'],
          pin: {
            fp: '40302168',
            n: 13,
          },
        },
      ],
    },
    {
      id: 'instruments',
      title: {
        en: 'Instruments and exposure',
        es: 'Instrumentos y exposición',
        esOf: '825a4b99',
      },
      items: [
        {
          id: 'what-a-ccd-records',
          kind: 'lesson',
          lesson: 'what-a-ccd-records',
          objectives: ['instruments'],
          pin: {
            fp: '79b2cf8c',
            n: 11,
          },
        },
        {
          id: 'what-a-telescope-resolves',
          kind: 'lesson',
          lesson: 'what-a-telescope-resolves',
          objectives: ['instruments'],
          pin: {
            fp: 'f230d249',
            n: 7,
          },
        },
        {
          id: 'signal-noise-and-exposure',
          kind: 'lesson',
          lesson: 'signal-noise-and-exposure',
          depth: 'quantitative',
          objectives: ['instruments'],
          needs: ['what-a-ccd-records'],
          pin: {
            fp: '146dbc90',
            n: 10,
          },
        },
        {
          id: 'plan-an-exposure',
          kind: 'lesson',
          lesson: 'plan-an-exposure',
          objectives: ['instruments'],
          needs: ['signal-noise-and-exposure'],
          pin: {
            fp: '33f616f4',
            n: 13,
          },
        },
      ],
    },
    {
      id: 'the-night',
      title: {
        en: 'A night at the telescope',
        es: 'Una noche en el telescopio',
        esOf: '60704854',
      },
      items: [
        {
          id: 'which-instrument-for-which-question',
          kind: 'lesson',
          lesson: 'which-instrument-for-which-question',
          objectives: ['instruments'],
          needs: ['plan-an-exposure'],
          pin: {
            fp: 'feb1d4f2',
            n: 12,
          },
        },
        {
          id: 'the-sky-background',
          kind: 'lesson',
          lesson: 'the-sky-background',
          objectives: ['instruments'],
          needs: ['plan-an-exposure'],
          pin: {
            fp: 'f20a7899',
            n: 12,
          },
        },
        {
          id: 'counts-to-magnitudes',
          kind: 'lesson',
          lesson: 'counts-to-magnitudes',
          objectives: ['instruments'],
          needs: ['what-a-ccd-records'],
          pin: {
            fp: 'd5fd216a',
            n: 6,
          },
        },
        {
          id: 'a-night-at-the-telescope',
          kind: 'lesson',
          lesson: 'a-night-at-the-telescope',
          objectives: ['instruments', 'plan'],
          needs: ['the-sky-background', 'counts-to-magnitudes'],
          teacherNote: {
            en: 'The capstone of the unit: one prepared night, five stations, each handing a number to the next. Run it as a survey would, following the plan; ask students for the five numbers and the assumption most likely to fail on a real night.',
            es: 'El cierre de la unidad: una noche preparada, cinco estaciones, cada una entrega un número a la siguiente. Hazla como lo haría un sondeo, siguiendo el plan; pide los cinco números y el supuesto con más probabilidad de fallar en una noche real.',
            esOf: '3563c0ac',
          },
          pin: {
            fp: '3508061d',
            n: 12,
          },
        },
        {
          id: 'from-photons-to-a-number',
          kind: 'lesson',
          lesson: 'from-photons-to-a-number',
          depth: 'quantitative',
          objectives: ['instruments'],
          needs: ['a-night-at-the-telescope'],
          pin: {
            fp: '43447032',
            n: 9,
          },
        },
      ],
    },
    {
      id: 'spectra',
      title: {
        en: 'Spectra',
        es: 'Espectros',
        esOf: '350b597f',
      },
      items: [
        {
          id: 'color-and-temperature',
          kind: 'lesson',
          lesson: 'color-and-temperature',
          objectives: ['spectra'],
          pin: {
            fp: '6facc345',
            n: 13,
          },
        },
        {
          id: 'lines-and-motion',
          kind: 'lesson',
          lesson: 'lines-and-motion',
          depth: 'quantitative',
          objectives: ['spectra'],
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
          depth: 'quantitative',
          objectives: ['spectra'],
          needs: ['lines-and-motion'],
          pin: {
            fp: '0bfb78da',
            n: 10,
          },
        },
        {
          id: 'data-sdss-a',
          kind: 'dataset',
          minutes: 20,
          objectives: ['spectra'],
          dataset: 'sdss-a',
          studentNote: {
            en: 'A real spectrum of an A star from the Sloan Digital Sky Survey (SDSS). Task: find the hydrogen lines and the wavelength where the light is brightest, working through the guided investigation “1. What a spectrum says” in the Observatory. Question: is the brightest point inside the range the survey measured or at its edge, and what does that mean for using the peak to find the star’s temperature?',
            es: 'Un espectro real de una estrella A del Sloan Digital Sky Survey (SDSS). Qué hacer: busca las líneas de hidrógeno y la longitud de onda donde la luz es más brillante, con la investigación guiada “1. Lo que dice un espectro” del Observatorio. Pregunta: ¿el punto más brillante está dentro del intervalo que midió el sondeo o en su borde, y qué significa eso para usar el máximo en la temperatura de la estrella?',
            esOf: 'ce72afc1',
          },
        },
        {
          id: 'data-sdss-k',
          kind: 'dataset',
          minutes: 20,
          objectives: ['spectra'],
          dataset: 'sdss-k',
          studentNote: {
            en: 'A real spectrum of a K star from the Sloan Digital Sky Survey (SDSS). Task: find the wavelength where the light is brightest and turn it into a temperature, with the same steps as in the guided investigation “1. What a spectrum says” in the Observatory, which uses an A star and an M star. Question: how sure are you of the peak, and does this star’s mix of lines, weak hydrogen and strong metals, agree with the temperature you found?',
            es: 'Un espectro real de una estrella K del Sloan Digital Sky Survey (SDSS). Qué hacer: busca la longitud de onda donde la luz es más brillante y conviértela en una temperatura, con los mismos pasos que la investigación guiada “1. Lo que dice un espectro” del Observatorio, que usa una estrella A y una M. Pregunta: ¿qué tan seguro estás del máximo y concuerda la mezcla de líneas de esta estrella, hidrógeno débil y metales intensos, con la temperatura que hallaste?',
            esOf: '4fe61991',
          },
        },
      ],
    },
    {
      id: 'photometry',
      title: {
        en: 'Photometry and time series',
        es: 'Fotometría y series temporales',
        esOf: '6ffd583d',
      },
      items: [
        {
          id: 'transit-photometry',
          kind: 'lesson',
          lesson: 'transit-photometry',
          depth: 'quantitative',
          objectives: ['photometry'],
          pin: {
            fp: '6a329d4d',
            n: 30,
          },
        },
        {
          id: 'data-tess-light-curve',
          kind: 'dataset',
          minutes: 30,
          objectives: ['photometry'],
          dataset: 'tess-light-curve',
          studentNote: {
            en: 'HD 209458, observed by TESS in sector 56. Task: find the dip that repeats, with the guided investigation “2. Find the transit” in the Observatory; “1. Whose light is it?” comes first if you want to check which points the data quality flags mark, and “3. Fit the transit” measures the depth. Question: how many transits does the sector hold, and how well does their spacing fix the period?',
            es: 'HD 209458, observada por TESS en el sector 56. Qué hacer: busca la caída que se repite, con la investigación guiada “2. Encuentra el tránsito” del Observatorio; “1. ¿De quién es la luz?” va antes si quieres comprobar qué puntos marcan los indicadores de calidad de los datos, y “3. Ajusta el tránsito” mide la profundidad. Pregunta: ¿cuántos tránsitos contiene el sector y con qué precisión fija su separación el período?',
            esOf: '6857cfe2',
          },
          needs: ['transit-photometry'],
        },
        {
          id: 'radial-velocity',
          kind: 'lesson',
          lesson: 'radial-velocity',
          objectives: ['photometry'],
          needs: ['transit-photometry'],
          pin: {
            fp: '306a4df0',
            n: 39,
          },
        },
        {
          id: 'detect-this-planet',
          kind: 'lesson',
          lesson: 'detect-this-planet',
          objectives: ['plan', 'photometry'],
          needs: ['transit-photometry', 'radial-velocity'],
          pin: {
            fp: '488c98f2',
            n: 26,
          },
        },
        {
          id: 'design-the-schedule',
          kind: 'lesson',
          lesson: 'design-the-schedule',
          objectives: ['plan'],
          needs: ['radial-velocity', 'detect-this-planet'],
          teacherNote: {
            en: 'This is the observing-plan unit of the course: ask for the schedule as a short written plan.',
            es: 'Esta es la unidad de plan de observación del curso: pide el calendario como un plan escrito breve.',
            esOf: '56275303',
          },
          pin: {
            fp: 'dbbc247b',
            n: 15,
          },
        },
        {
          id: 'the-beat-of-a-star',
          kind: 'lesson',
          lesson: 'the-beat-of-a-star',
          depth: 'quantitative',
          objectives: ['photometry'],
          pin: {
            fp: '6ec8728d',
            n: 13,
          },
        },
        {
          id: 'which-kind-of-variable',
          kind: 'lesson',
          path: 'advanced',
          lesson: 'which-kind-of-variable',
          objectives: ['photometry'],
          needs: ['the-beat-of-a-star'],
          pin: {
            fp: 'dbb6d7e8',
            n: 9,
          },
        },
        {
          id: 'a-variable-star-from-frames',
          kind: 'lesson',
          lesson: 'a-variable-star-from-frames',
          objectives: ['photometry'],
          needs: ['transit-photometry'],
          pin: {
            fp: 'a454252d',
            n: 9,
          },
        },
        {
          id: 'what-is-in-this-field',
          kind: 'lesson',
          lesson: 'what-is-in-this-field',
          depth: 'quantitative',
          objectives: ['photometry'],
          needs: ['a-variable-star-from-frames'],
          pin: {
            fp: '3092fa8a',
            n: 12,
          },
        },
      ],
    },
    {
      id: 'selection',
      title: {
        en: 'What a survey misses',
        es: 'Lo que un sondeo no ve',
        esOf: 'f2769576',
      },
      items: [
        {
          id: 'who-gets-counted',
          kind: 'lesson',
          lesson: 'who-gets-counted',
          objectives: ['selection'],
          pin: {
            fp: 'e320af99',
            n: 13,
          },
        },
        {
          id: 'why-the-bright-ones-win',
          kind: 'lesson',
          lesson: 'why-the-bright-ones-win',
          depth: 'quantitative',
          objectives: ['selection'],
          needs: ['who-gets-counted'],
          pin: {
            fp: 'b60267ae',
            n: 10,
          },
        },
        {
          id: 'the-completeness-curve',
          kind: 'lesson',
          lesson: 'the-completeness-curve',
          depth: 'quantitative',
          objectives: ['selection'],
          needs: ['why-the-bright-ones-win'],
          pin: {
            fp: '306b2238',
            n: 10,
          },
        },
      ],
    },
    {
      id: 'archive',
      title: {
        en: 'Authentic data',
        es: 'Datos auténticos',
        esOf: 'aaa4ee04',
      },
      items: [
        {
          id: 'lives-of-stars',
          kind: 'lesson',
          lesson: 'lives-of-stars',
          objectives: ['archive'],
          pin: {
            fp: 'c2caed69',
            n: 33,
          },
        },
        {
          id: 'cluster-membership',
          kind: 'lesson',
          lesson: 'cluster-membership',
          depth: 'quantitative',
          objectives: ['archive'],
          needs: ['lives-of-stars'],
          pin: {
            fp: '32d1e99e',
            n: 11,
          },
        },
        {
          id: 'data-ngc2420-photometry',
          kind: 'dataset',
          minutes: 30,
          objectives: ['archive'],
          dataset: 'ngc2420-photometry',
          studentNote: {
            en: 'SDSS photometry of the open cluster NGC 2420 and the stars around it. Task: plot the stars’ colors against their brightness, with the guided investigation “2. A cluster’s color–magnitude diagram” in the Observatory. Question: where does the cluster’s main sequence turn off, and which stars does the survey leave out?',
            es: 'Fotometría de SDSS del cúmulo abierto NGC 2420 y de las estrellas que lo rodean. Qué hacer: representa los colores de las estrellas frente a su brillo, con la investigación guiada “2. El diagrama color–magnitud de un cúmulo” del Observatorio. Pregunta: ¿dónde sale de la secuencia principal el cúmulo y qué estrellas deja fuera el sondeo?',
            esOf: '49298785',
          },
        },
        {
          id: 'data-ngc2420-segue',
          kind: 'dataset',
          minutes: 30,
          objectives: ['archive'],
          dataset: 'ngc2420-segue',
          studentNote: {
            en: 'SEGUE radial velocities and stellar parameters for stars in the field of NGC 2420. Task: pick out the cluster’s stars by their velocities, with the guided investigation “3. Who belongs?” in the Observatory. Question: which stars does a velocity cut keep as members, and which stars near the cut are hard to call?',
            es: 'Velocidades radiales y parámetros estelares de SEGUE de las estrellas del campo de NGC 2420. Qué hacer: separa las estrellas del cúmulo por sus velocidades, con la investigación guiada “3. ¿Quién pertenece?” del Observatorio. Pregunta: ¿qué estrellas conserva como miembros un corte en velocidad y cuáles cerca del corte son difíciles de decidir?',
            esOf: '42c37935',
          },
        },
        {
          id: 'data-gaia-ngc2420',
          kind: 'dataset',
          minutes: 30,
          objectives: ['archive'],
          dataset: 'gaia-ngc2420',
          studentNote: {
            en: 'Gaia DR3 proper motions and parallaxes of stars in the field of NGC 2420. Task: find the clump of stars that move together on the sky, as in the investigation Cluster Membership by Motion in this course. Question: which stars share the cluster’s proper motion and parallax, and how many are too uncertain to call?',
            es: 'Movimientos propios y paralajes de Gaia DR3 de las estrellas del campo de NGC 2420. Qué hacer: halla el grupo de estrellas que se mueven juntas en el cielo, como en la investigación Pertenencia a un cúmulo por movimiento de este curso. Pregunta: ¿qué estrellas comparten el movimiento propio y el paralaje del cúmulo y cuántas son demasiado inciertas para decidir?',
            esOf: '24e7080b',
          },
          teacherNote: {
            en: 'Gaia data are licensed for non-commercial use; credit ESA/Gaia/DPAC in a report.',
            es: 'Los datos de Gaia tienen licencia de uso no comercial; en un informe, reconoce a ESA/Gaia/DPAC.',
            esOf: '3e401e89',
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
          id: 'not-yet-a-city-sky',
          kind: 'reading',
          path: 'advanced',
          minutes: 30,
          objectives: ['plan'],
          title: {
            en: 'Reading: Astronomy 2e, chapter 6: telescopes at a real site',
            es: 'Lectura: Astronomy 2e, capítulo 6: telescopios en un sitio real (en inglés)',
            esOf: '1d84c43f',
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
            en: 'This chapter covers how the site of a telescope, from its sky to its weather, decides what it can do. Look for what a bright sky and the Moon cost an observation. The sky background investigation sets the Moon as a number of magnitudes, not as a place in the sky, and the telescopes in the investigations are at dark sites. Gravitas has no investigation of a city sky, twilight or moonlight geometry, so those are a reading.',
            es: 'Este capítulo trata de cómo el sitio de un telescopio, del cielo al clima, decide lo que puede hacer. Fíjate en lo que cuestan a una observación un cielo brillante y la Luna. La investigación del fondo de cielo da la Luna como un número de magnitudes, no como un lugar en el cielo, y los telescopios de las investigaciones están en sitios oscuros. Gravitas no tiene una investigación sobre un cielo de ciudad, el crepúsculo o la geometría de la luz lunar, así que eso es una lectura.',
            esOf: '5042ab24',
          },
        },
        {
          id: 'not-yet-colours-on-rubin',
          kind: 'reading',
          path: 'advanced',
          minutes: 30,
          objectives: ['instruments'],
          title: {
            en: 'Reading: Astronomy 2e, chapter 6: detectors and filters',
            es: 'Lectura: Astronomy 2e, capítulo 6: detectores y filtros (en inglés)',
            esOf: '16592254',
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
            en: 'This chapter covers how detectors and filters turn light into measurements. Look for why another filter changes the brightness of a star and of the sky. The exposure planner in the investigations has Rubin’s seeing in the r band only, so they work in r and with the Las Cumbres telescopes in V. Gravitas has no investigation of Rubin in the g and i bands, so those bands are a reading.',
            es: 'Este capítulo trata de cómo los detectores y los filtros convierten la luz en mediciones. Fíjate en por qué otro filtro cambia el brillo de una estrella y el del cielo. El planificador de exposiciones de las investigaciones tiene la calidad de imagen de Rubin solo en la banda r, así que trabajan en r y con los telescopios de Las Cumbres en V. Gravitas no tiene una investigación de Rubin en las bandas g e i, así que esas bandas son una lectura.',
            esOf: '3388ebef',
          },
        },
        {
          id: 'not-yet-a-weathered-night',
          kind: 'reading',
          path: 'advanced',
          minutes: 30,
          objectives: ['plan'],
          title: {
            en: 'Reading: Astronomy 2e, chapter 6: observing under real conditions',
            es: 'Lectura: Astronomy 2e, capítulo 6: observar en condiciones reales (en inglés)',
            esOf: '085f22be',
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
            en: 'This chapter covers observing under real conditions: clouds, a changing sky and the queue of other programs. Look for what a lost hour costs a plan. The night at the telescope follows a prepared plan, and the strategy planner states its weather fraction instead of modelling clouds. Gravitas has no investigation in which a student plans a whole night against weather and a queue of other programs, so that is a reading.',
            es: 'Este capítulo trata de observar en condiciones reales: nubes, un cielo cambiante y la cola de otros programas. Fíjate en lo que le cuesta a un plan una hora perdida. La noche en el telescopio sigue un plan preparado, y el planificador de estrategia da su fracción de clima en lugar de modelar las nubes. Gravitas no tiene una investigación en la que un estudiante planifique una noche entera frente al clima y a una cola de otros programas, así que eso es una lectura.',
            esOf: '85696e49',
          },
        },
      ],
    },
  ],
};
