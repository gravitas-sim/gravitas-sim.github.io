// El primer peldaño - español, paso a paso con ../the-first-rung.js.
export default {
  title: 'El primer peldaño',
  subtitle:
    'La distancia a dos galaxias a partir de sus cefeidas, con cada error contabilizado',
  objectives: [
    'Medir el módulo de distancia de una galaxia deslizando la relación de las cefeidas sobre las suyas, y convertirlo en una distancia',
    'Contrastar una distancia por cefeidas con una independiente y decir si concuerdan dentro de sus errores',
    'Leer un presupuesto de errores y decir qué término limita la distancia y cuáles no importan',
    'Decir qué queda sin corregir y qué no alcanza este primer peldaño',
  ],
  steps: {
    'sliding-the-relation': {
      title: 'Deslizar la relación',
      body: `El periodo de una cefeida da su luminosidad, y su luminosidad con su brillo medido da su distancia. En la práctica no se hace estrella por estrella: se ajusta la relación con estrellas a una distancia conocida y luego se desliza toda la recta hacia arriba o hacia abajo hasta que pase por las cefeidas de otra galaxia. El deslizamiento, en magnitudes, es el <strong>módulo de distancia</strong>, μ, la diferencia entre lo brillantes que parecen las estrellas y lo brillantes que son. La distancia es 10<sup>(μ+5)/5</sup> pársecs.
             \n\nEl instrumento tiene la relación de la Gran Nube de Magallanes como la recta pálida. Elige una galaxia: sus cefeidas aparecen como puntos de color y la recta cálida es la relación deslizada. Son mediciones <strong>auténticas</strong> del Hubble, reducidas a una de cada cuatro estrellas.`,
    },
    'a-maser-galaxy': {
      title: 'NGC 4258',
      body: `Elige <strong>NGC 4258</strong>, una galaxia espiral de los Perros de Caza. Lee su <strong>módulo de distancia</strong> y su <strong>distancia</strong> en megapársecs.`,
      fields: [{ label: 'Módulo de distancia' }, { label: 'Distancia' }],
    },
    'predict-the-maser-check': {
      title: 'A qué distancia',
      body: `NGC 4258 tiene una segunda distancia, independiente. Los máseres de agua de su núcleo orbitan el agujero negro central, y su movimiento da la distancia geométricamente, sin ninguna cefeida; el instrumento la lista como módulo de distancia con su propio error. Todavía no cambies el instrumento.`,
      prompt:
        'El módulo de distancia por cefeidas que leíste quedará del de los máseres a&hellip;',
      options: [
        'menos de uno de los errores propios del valor de los máseres',
        'entre uno y tres de los errores propios del valor de los máseres',
        'más de tres de los errores propios del valor de los máseres',
        'nada que se pueda decir: uno es un módulo y la otra una distancia',
      ],
      misconceptions: [
        {
          say: 'Un módulo de distancia y una distancia son la misma cantidad en dos unidades, así que se pueden comparar; el instrumento lista el valor de los máseres como módulo por ese motivo.',
        },
      ],
      hints: [
        'Los dos números miden la misma distancia. Si ambos son correctos, ¿a qué distancia esperarías que cayeran uno del otro, contada en el tamaño del error?',
      ],
      because:
        'Menos de uno. Los dos métodos no comparten ningún paso salvo la distancia de la Gran Nube de Magallanes por el lado de las cefeidas, así que si ambos son correctos se dispersan alrededor del mismo valor en torno a sus errores. El paso siguiente lee el valor de los máseres.',
    },
    'the-maser-check': {
      title: 'El contraste con los máseres',
      body: `Elige de nuevo <strong>NGC 4258</strong> y lee el <strong>módulo de distancia por máseres de agua</strong> que indica el instrumento, y su error.`,
      fields: [
        { label: 'Módulo de distancia por máseres' },
        { label: 'Su error' },
      ],
    },
    'which-term-dominates': {
      title: 'Qué error es el mayor',
      body: `El error del módulo de distancia de una galaxia tiene cuatro partes, sumadas en cuadratura, así que la mayor fija casi todo el total. Son la dispersión propia de la galaxia (a qué distancia de la recta deslizada están sus cefeidas, promediada sobre las estrellas que tiene), el error en la distancia de la Nube de Magallanes, el error en el punto cero de la calibración por las 339 cefeidas de la Nube, y el error de llevar la pendiente a los periodos de la galaxia. Todavía no cambies el instrumento.`,
      prompt: 'Para NGC 4258 el mayor de los cuatro será&hellip;',
      options: [
        'la dispersión propia de la galaxia',
        'el error en la distancia de la Nube de Magallanes',
        'el error en el punto cero de la calibración',
        'el error de llevar la pendiente',
      ],
      misconceptions: [
        {
          say: 'La distancia de la Nube es un término grande, y será el suelo cuando la dispersión de una galaxia se promedie a la baja, pero para una galaxia que solo tiene sus propias cefeidas que promediar no es el mayor.',
        },
      ],
      hints: [
        '¿Cuáles de los cuatro dependen de cuántas cefeidas tiene una galaxia, y cuáles de un número medido una sola vez?',
      ],
      because:
        'La dispersión propia de la galaxia: una galaxia tiene muchas menos cefeidas que la Nube, así que su promedio es el peor conocido. El paso siguiente lee los cuatro términos.',
    },
    'the-budget': {
      title: 'El presupuesto',
      body: `Elige <strong>NGC 4258</strong> y lee el presupuesto que da el instrumento para su módulo de distancia. Toma los dos términos sobre los que predijiste: el <strong>error por la dispersión de esta galaxia</strong> y el <strong>error en la distancia de la Nube de Magallanes</strong>.`,
      fields: [
        { label: 'Por la dispersión de esta galaxia' },
        { label: 'Por la distancia de la Nube' },
      ],
    },
    'what-limits-it': {
      title: 'Qué limita la distancia',
      body: `Los cuatro términos son la dispersión de la galaxia sobre sus cefeidas, la distancia de la Nube, la dispersión de la calibración sobre las 339 cefeidas de la Nube y la pendiente.`,
      prompt:
        '¿Cuáles de ellos se reducirían si hallaras diez veces más cefeidas en ambas galaxias?',
      options: [
        'Los cuatro, a una décima',
        'Los dos términos de dispersión, que bajan como uno sobre la raíz cuadrada del número de estrellas, pero no la distancia de la Nube, que es una medición aparte',
        'Solo la distancia de la Nube',
        'Ninguno: más estrellas nunca ayudan',
      ],
      misconceptions: [
        {
          say: 'Los términos de dispersión bajan como uno sobre √N, así que diez veces más estrellas ayuda en un factor 3, no 10; y la distancia de la Nube no baja nada, porque es otra medición.',
        },
        {
          say: 'Más estrellas sí ayudan a los términos de dispersión. Solo que no alcanzan la parte del error que viene de fuera de las cefeidas.',
        },
      ],
      hints: [
        'Pregunta, para cada término, si es un promedio sobre estrellas o un número que vino de otra parte.',
      ],
      because:
        'Los términos de la galaxia y de la calibración son promedios sobre estrellas y bajan como 1/√N; la distancia de la Nube es una entrada fija con su propio error. Con cien veces más estrellas los términos de dispersión serían despreciables y los 0,026 de la Nube fijarían el suelo, un 1,2 por ciento en distancia. Ese suelo es la razón de que los anclajes importen tanto en la escalera de distancias.',
    },
    'another-galaxy': {
      title: 'M101',
      body: `Elige <strong>M101</strong>, la galaxia del Molinete, y lee su <strong>módulo de distancia</strong> y su <strong>distancia</strong>.`,
      fields: [{ label: 'Módulo de distancia' }, { label: 'Distancia' }],
    },
    'what-you-worked-out': {
      title: 'Lo que has deducido',
      body: `Deslizar la relación de las cefeidas de la Nube de Magallanes sobre las de NGC 4258 da un módulo de distancia de 29,40 ± 0,05, 7,59 ± 0,18 megapársecs, y la distancia geométrica por máseres concuerda con una décima del error combinado. M101 sale a 6,95 ± 0,17 megapársecs. El error es la dispersión propia de la galaxia y la distancia de la Nube; el resto no importa.
             \n\nEs el primer peldaño de la escalera de distancias: las cefeidas llegan a galaxias a decenas de millones de años luz, y las supernovas, calibradas con ellas, llegan mucho más lejos. Sin corregir aquí: el efecto del contenido de metales en las cefeidas, el apiñamiento en las imágenes y la covarianza en los errores de la tabla, que la dispersión alrededor de la relación sustituye. El enlace de esta escalera con la constante de Hubble se hace en <em>Candelas estándar</em>: el error de un peldaño es el error que transmite, y el paso avanzado de aquí lo cuenta. Las galaxias anfitrionas de supernovas que llevarían la escalera hasta la constante de Hubble no están en esta investigación.`,
    },
  },
};

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/the-first-rung.js')]),
    () => {}
  );
