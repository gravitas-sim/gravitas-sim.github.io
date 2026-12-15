// =============================================================================
// The steps the populations guides have retired
// -----------------------------------------------------------------------------
// Steps revised under the task-change contract (CONTRIBUTING_CONTENT.md): the
// old id keeps its saved answer, shown as an earlier version on the step that
// replaced it (`to`), with what it asked (`was`) in each language. Data only,
// beside js/observatory/guides/populations.js, which reads it.
// =============================================================================

export const RETIRED = {
  'pop-spectra': {
    rank: {
      to: 'rank-driver',
      release: '3.1',
      was: {
        en: 'With the page’s four H-alpha strengths in front of you, say what sets their order.',
        es: 'Con las cuatro intensidades de H-alfa que mostraba la página, decir qué fija su orden.',
      },
    },
    gravity: {
      to: 'gravity-size',
      release: '3.1',
      was: {
        en: 'Told that the A star’s gravity is a tenth of the others’, say what that gravity says about the star.',
        es: 'Sabiendo que la gravedad de la estrella A es una décima de la de las otras, decir qué dice esa gravedad de la estrella.',
      },
    },
    halo: {
      to: 'halo-where',
      release: '3.1',
      was: {
        en: 'Given the A star’s gravity, metallicity and velocity of about 240 km/s toward us, say where in the Galaxy it is from.',
        es: 'Dadas la gravedad, la metalicidad y una velocidad de unos 240 km/s hacia nosotros de la estrella A, decir de dónde viene en la Galaxia.',
      },
    },
  },
  'pop-age': {
    'fit-mid': {
      to: 'run-first',
      release: '3.1',
      was: {
        en: 'Compare the members with the isochrones at the model metallicity −0.25, the other settings as they come, and measure.',
        es: 'Comparar los miembros con las isócronas con la metalicidad del modelo −0,25, los demás ajustes como vienen, y medir.',
      },
    },
    'age-mid': {
      to: 'age-first',
      release: '3.1',
      was: {
        en: 'Say what age the comparison at [Fe/H] −0.25 gave, in Gyr.',
        es: 'Decir qué edad dio la comparación con [Fe/H] −0,25, en Ga.',
      },
    },
    'dm-mid': {
      to: 'dm-first',
      release: '3.1',
      was: {
        en: 'Say what distance modulus the comparison at [Fe/H] −0.25 gave.',
        es: 'Decir qué módulo de distancia dio la comparación con [Fe/H] −0,25.',
      },
    },
    'fit-solar': {
      to: 'run-second',
      release: '3.1',
      was: {
        en: 'Measure again with the model metallicity 0, the Sun’s, nearer APOGEE’s value.',
        es: 'Medir otra vez con la metalicidad del modelo 0, la del Sol, más cerca del valor de APOGEE.',
      },
    },
    'dm-solar': {
      to: 'dm-first',
      release: '3.1',
      was: {
        en: 'Say what distance modulus the comparison at [Fe/H] 0 gave.',
        es: 'Decir qué módulo de distancia dio la comparación con [Fe/H] 0.',
      },
    },
    better: {
      to: 'closest',
      release: '3.1',
      was: {
        en: 'Say which of your two comparisons, at [Fe/H] −0.25 or 0, lay closer to the members by the statistic.',
        es: 'Decir cuál de tus dos comparaciones, con [Fe/H] −0,25 o 0, quedaba más cerca de los miembros según el estadístico.',
      },
    },
    'fit-map': {
      to: 'run-third',
      release: '3.1',
      was: {
        en: 'Measure at [Fe/H] −0.25 with the reddening fixed at the dust map’s 0.042.',
        es: 'Medir con [Fe/H] −0,25 y el enrojecimiento fijo en 0,042 del mapa de polvo.',
      },
    },
    'age-map': {
      to: 'range',
      release: '3.1',
      was: {
        en: 'Say what age the comparison with the dust map’s reddening gave, in Gyr.',
        es: 'Decir qué edad dio la comparación con el enrojecimiento del mapa de polvo, en Ga.',
      },
    },
    distance: {
      to: 'distance-spread',
      release: '3.1',
      was: {
        en: 'Say what distance, in parsecs, your comparison at [Fe/H] 0 gave.',
        es: 'Decir qué distancia, en parsecs, dio tu comparación con [Fe/H] 0.',
      },
    },
  },
};
