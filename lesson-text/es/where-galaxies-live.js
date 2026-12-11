// Dónde viven las galaxias - español, paso a paso con ../where-galaxies-live.js.
export default {
  title: 'Dónde viven las galaxias',
  subtitle:
    'Una cuña del cielo del sondeo Sloan: su agrupación, y qué puede y no puede significar un enrarecimiento',
  objectives: [
    'Decir cómo un corrimiento al rojo se vuelve una posición, y leer una cuña de galaxias como un mapa',
    'Medir cuán agrupadas están las galaxias frente a una dispersión al azar, y si eso depende de la capa que miras',
    'Contar las galaxias de dos capas, decir cuán incierta es cada densidad, y calcular hasta dónde puede verse una galaxia de un brillo que elijas a través del límite del sondeo',
    'Decir qué muestra y qué no muestra una densidad que cae sobre estructura y selección',
  ],
  steps: {
    'a-slice-of-the-universe': {
      title: 'Una rebanada del universo',
      body: `El corrimiento al rojo de una galaxia da su distancia, por la expansión, y su posición en el cielo da su dirección. Juntos la sitúan en el espacio. El instrumento muestra 2.911 galaxias del Sloan Digital Sky Survey en una franja de 120 grados de largo y medio grado de grosor, vista desde arriba: estamos abajo, y la distancia crece hacia arriba. Son corrimientos al rojo <strong>auténticos</strong>.
             \n\nLo primero que hay que leer es hasta dónde llega la imagen. Elige las galaxias más cercanas, <strong>z ≤ 0,04</strong>, y lee cuántas hay y a qué distancia está la más lejana.`,
    },
    'the-near-sample': {
      title: 'La muestra cercana',
      body: `Con el intervalo en <strong>z ≤ 0,04</strong>, lee las <strong>galaxias mostradas</strong> y la <strong>distancia de la más lejana</strong>.`,
      fields: [
        { label: 'Galaxias mostradas' },
        { label: 'Distancia de la más lejana' },
      ],
    },
    'the-whole-strip': {
      title: 'La franja entera',
      body: `Ahora toma todo, <strong>z ≤ 0,12</strong>. Lee las galaxias mostradas y la distancia de la más lejana.`,
      fields: [
        { label: 'Galaxias mostradas' },
        { label: 'Distancia de la más lejana' },
      ],
    },
    'the-clumping': {
      title: 'Cuán agrupadas',
      body: `Divide la franja en 24 celdas de 5 grados de ascensión recta, en cada capa de distancia, y cuenta las galaxias de cada una. Para una dispersión al azar, la varianza de los recuentos es igual a su media, así que su cociente es 1. Con la franja entera a la vista, lee la <strong>varianza sobre la media</strong> de los recuentos en celdas, que el instrumento promedia sobre las capas.`,
      fields: [{ label: 'Varianza sobre la media' }],
    },
    'clumping-by-distance': {
      title: '¿Depende la agrupación de la capa?',
      body: `La varianza sobre la media que acabas de leer es un promedio sobre las capas de la franja. El instrumento la da también para dos capas por separado, la de 100 a 125 megapársecs y la de 300 a 325, cada una a partir de los recuentos en las 24 celdas de 5 grados. Lee las dos filas.`,
      prompt: '¿Qué dicen las dos lecturas?',
      options: [
        'La capa lejana es mucho más lisa que la cercana, así que la agrupación se desvanece con la distancia',
        'La capa lejana está mucho más agrupada que la cercana, así que la agrupación crece con la distancia',
        'Las dos están muy por encima de 1 y son parecidas: la franja muestra agrupación en ambas capas, y una pequeña diferencia entre dos cocientes, cada uno de 24 celdas, no significaría que la agrupación depende de la capa',
        'Ninguna capa está agrupada: un cociente de unas pocas unidades no es más que azar',
      ],
      misconceptions: [
        {
          say: 'Vuelve a leer las dos filas. Una dispersión lisa pondría el cociente cerca de 1; el de la capa lejana está muy por encima y no lejos del de la cercana.',
        },
        {
          say: 'Vuelve a leer las dos filas: el cociente de la capa lejana es parecido al de la cercana, no mucho mayor. Un cociente de 24 celdas se mueve bastante de capa en capa sin que eso signifique un cambio de la agrupación.',
        },
        {
          say: 'Para una dispersión al azar el cociente es 1, con una dispersión de cerca de una cuarta parte de eso para 24 celdas. Un cociente varias veces 1 en ambas capas no es azar.',
        },
      ],
      hints: [
        'Compara cada lectura con 1, el valor de una dispersión al azar, y luego con la otra.',
      ],
      because:
        'Las dos capas están muy por encima de 1, y son parecidas. Cada cociente sale de 24 celdas con pocas galaxias cada una, así que lleva una dispersión propia, y dos cocientes tan cercanos dicen que la agrupación está en ambas y no que dependa de la capa. Otras capas de la franja dan cocientes de 4 a 18 con los mismos datos, que es la misma idea: este cociente depende de las capas que elijas, y ninguna lectura suya es una propiedad del universo.',
    },
    'predict-the-thinning': {
      title: 'Cerca y lejos',
      body: `Cuenta las galaxias de una capa y divide por el volumen de la capa: esa es la densidad. La franja está en pantalla. Compara la capa de 100 a 125 megapársecs con la de 300 a 325. El instrumento da la densidad y el recuento de cada una; todavía no los leas.`,
      prompt:
        'Las galaxias por megapársec cúbico a 300 megapársecs, frente a 100, serán&hellip;',
      options: [
        'más o menos las mismas, si el universo es igual a toda distancia',
        'más, porque la capa lejana es mayor y contiene más galaxias',
        'menos, por más de lo que permitiría la dispersión de los recuentos',
        'cero: la franja no contiene galaxias a 300 megapársecs',
      ],
      hints: [
        'La capa lejana tiene mayor volumen. Pregunta si su recuento crece tan deprisa como su volumen.',
      ],
      because:
        'Son menos, por mucho más de lo que permite la dispersión de los recuentos: el paso siguiente lee las dos densidades y el número de galaxias detrás de cada una. Si eso es el universo o el sondeo es la pregunta que viene después.',
    },
    'densities-and-counts': {
      title: 'Densidad cercana y lejana, y su dispersión',
      body: `Cambia a la imagen de galaxias por volumen frente a distancia. Toma las <strong>galaxias por millón de megapársecs cúbicos</strong> y las <strong>galaxias contadas</strong> en la capa de 100 a 125 megapársecs, y en la de 300 a 325.
             \n\nUn recuento de N galaxias lleva una dispersión de √N, así que la densidad lleva la misma parte de sí misma: 100 ÷ √N por ciento. Calcúlalo para cada capa a partir de su recuento. Deja la densidad de materia usada para las distancias donde está.`,
      fields: [
        { label: 'Densidad de 100 a 125 Mpc' },
        { label: 'Galaxias contadas de 100 a 125 Mpc' },
        { label: 'Densidad de 300 a 325 Mpc' },
        { label: 'Galaxias contadas de 300 a 325 Mpc' },
        { label: 'Dispersión de la densidad cercana, a partir de su recuento' },
        { label: 'Dispersión de la densidad lejana, a partir de su recuento' },
      ],
    },
    'how-far-can-it-be-seen': {
      title: 'Hasta dónde puede verse una galaxia',
      body: `Toma el límite del sondeo como premisa: una galaxia está en la muestra solo si su magnitud aparente en la banda r es <strong>17,77 o más brillante</strong> (un número menor). El módulo de distancia lo une al brillo verdadero de una galaxia, su magnitud absoluta M: m − M = 5 log<sub>10</sub>(d ÷ 10 pc). Las galaxias van de unos −16 para una enana a unos −22 para una gigante, y más brillante es más negativo.
             \n\nElige una <strong>magnitud absoluta M</strong> para una galaxia que el sondeo aún vería en la capa de 100 a 125 megapársecs y no en la de 300 a 325. Luego calcula la mayor distancia, en megapársecs, a la que una galaxia de esa M tiene m = 17,77.
             \n\nEsto ignora el estiramiento de la luz por el corrimiento al rojo, cómo cambian las galaxias con la edad y el polvo que contienen. La distancia es una distancia de luminosidad, un 7 por ciento mayor que la distancia comóvil de las capas de la franja a 300 megapársecs.`,
      fields: [
        { label: 'Magnitud absoluta de la galaxia que elegiste' },
        { label: 'Mayor distancia a la que puede verse' },
      ],
    },
    'what-the-fall-allows': {
      title: 'Qué te deja decir la caída',
      body: `Tienes la densidad en dos capas con la dispersión de cada recuento, y la mayor distancia a la que una galaxia del brillo que elegiste aún pasa el límite del sondeo. La franja guarda la posición y el corrimiento al rojo de cada galaxia, y ningún brillo.`,
      prompt: '¿Qué afirmación respaldan estos números?',
      options: [
        'La caída es estructura real: la capa lejana está en una región menos densa del universo que la cercana',
        'El límite del sondeo tiene que enrarecer la muestra con la distancia, como muestra tu cálculo; la caída es mucho mayor que la dispersión de los recuentos, pero esta franja no puede decir cuánto de ella es el límite y cuánto estructura real, como un vacío o una pared',
        'La caída es solo el límite del sondeo: no interviene estructura real',
        'La caída es un accidente del recuento: la dispersión de los recuentos es tan grande como la diferencia',
      ],
      misconceptions: [
        {
          say: 'Una región menos densa podría enrarecer los recuentos, y esta franja no puede descartarla. Pero tu cálculo muestra que el límite del sondeo por sí solo enrarece la muestra con la distancia, así que la caída no es prueba de ella.',
        },
        {
          say: 'Tu cálculo muestra que un límite tiene que enrarecer la muestra. No dice cuánto, y la franja está agrupada (la varianza sobre la media es varias veces 1 en cada capa), así que también hay diferencias reales entre capas. Nada aquí separa las dos cosas.',
        },
        {
          say: 'Compara la dispersión que calculaste, de cerca de un diez y un siete por ciento, con una caída de un factor tres. Los recuentos son demasiado estables para eso.',
        },
      ],
      hints: [
        'Pregunta qué muestra tu cálculo que tiene que ocurrir, sea como sea el universo, y qué deja sin decir.',
      ],
      because:
        'Un límite de flujo quita las galaxias débiles de las capas lejanas, así que un sondeo como este tiene que encontrar menos galaxias por volumen allí, y los recuentos son lo bastante estables como para que la caída no sea azar. Lo que la franja no puede dar es la parte: sin un brillo para cada galaxia, no puede recortar a las galaxias que pasan el límite a toda distancia y comparar otra vez las capas, que es la prueba que separaría el límite de la estructura real. Una corrección por el límite necesitaría la función de luminosidad. Los efectos de selección son el tema del siguiente grupo de investigaciones.',
    },
    'what-you-worked-out': {
      title: 'Lo que has deducido',
      body: `Un corrimiento al rojo colocó 2.911 galaxias en una cuña de 500 megapársecs de fondo, y la cuña no es lisa: los recuentos en celdas varían con una varianza 9,8 veces la media, donde el azar daría 1, y unas 5 veces en cada una de las dos capas que leíste por separado. Las galaxias se reúnen en cúmulos y paredes con vacíos entre ellos. La densidad cayó en un factor 3,3 entre la capa cercana y la lejana, mucho más que la dispersión de los recuentos. Un límite de flujo tiene que enrarecer un sondeo con la distancia, y calculaste hasta dónde puede verse una galaxia de un brillo que elegiste. Lo que esta franja no puede decir es cuánto de la caída es el límite y cuánto estructura real.
             \n\nNo se hace aquí: recortar el sondeo a las galaxias lo bastante brillantes para verse a toda distancia y medir otra vez las capas, que la franja no puede hacer porque no guarda un brillo para cada galaxia; el estiramiento de un corrimiento al rojo por el propio movimiento de una galaxia (que estira los cúmulos a lo largo de la línea de visión); la corrección por el límite del sondeo que mostraría la densidad verdadera; y la imagen tridimensional de un sondeo de todo el cielo. Las distancias usan un universo plano con la densidad de materia que fijes.`,
    },
  },
};

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/where-galaxies-live.js')]),
    () => {}
  );
