// Candelas estándar - español, paso a paso con ../standard-candles.js.
export default {
  title: 'Candelas estándar',
  subtitle:
    'De las cefeidas a las supernovas: cómo un error en un peldaño se vuelve un error en la constante de Hubble',
  objectives: [
    'Decir qué es una candela estándar y por qué el módulo de distancia de una supernova da una distancia',
    'Predecir qué mueve un error en la calibración de una candela, cambiar luego tú mismo la calibración y hallar en cuánto cambia la constante de Hubble por cada décima de magnitud',
    'Decir por qué las supernovas solas no pueden dar la constante de Hubble, y qué aportan los peldaños de debajo',
    'Comparar el error de un peldaño con el tamaño del error que transmite',
  ],
  steps: {
    'a-candle-and-its-distance': {
      title: 'Una candela y su distancia',
      body: `Una <strong>candela estándar</strong> es un objeto cuyo brillo verdadero puedes conocer sin conocer su distancia. Una supernova de tipo Ia, una enana blanca empujada más allá de su límite, es casi una: todas alcanzan más o menos la misma luminosidad en el máximo, tras una pequeña corrección por la rapidez con que se apagan. Compara lo brillante que parece una con lo brillante que es, y la diferencia en magnitudes es su <strong>módulo de distancia</strong>.
             \n\nEl diagrama representa los módulos de 1.829 supernovas del Dark Energy Survey frente a sus corrimientos al rojo. Son <strong>auténticas</strong>, con solo errores estadísticos. La curva cálida es un universo plano con la densidad de materia y la constante de Hubble que fijes. Una supernova a la izquierda está cerca y una a la derecha está lejos, y nada aquí dice lo brillante que es de verdad cada una: eso viene de las cefeidas y los otros peldaños de la escalera, más abajo.
             \n\nUn control no es una propiedad del universo. <strong>Error en la magnitud absoluta de las supernovas</strong> sustituye a un error en lo brillantes que son de verdad las supernovas, lo que aportarían los peldaños de debajo. El instrumento no puede medir ese brillo, así que te deja poner un desplazamiento y leer lo que implicaría. Lo usarás dentro de tres pasos.`,
    },
    'the-sample': {
      title: 'La muestra',
      body: `Estos dos números no dependen de ningún control, así que el instrumento los muestra desde el principio. Toma el <strong>número de supernovas</strong> y el <strong>chi cuadrado</strong> del mejor ajuste, el primer número del par: el chi cuadrado es la referencia con la que compararás el recorrido dos pasos más adelante.`,
      fields: [
        { label: 'Supernovas' },
        { label: 'Chi cuadrado del mejor ajuste' },
      ],
    },
    'predict-what-calibration-moves': {
      title: 'Una candela que no es lo que creías',
      body: `Supón que la calibración de las supernovas falla en 0,1 magnitudes, lo mismo para todas. El control <strong>Error en la magnitud absoluta de las supernovas</strong> pone ese desplazamiento. Todavía no cambies el instrumento.`,
      prompt: 'Con ese desplazamiento, ¿cuál de estas cosas cambiará?',
      options: [
        'Tanto la constante de Hubble que implican las supernovas como el chi cuadrado de la curva',
        'La constante de Hubble que implican las supernovas, pero no el chi cuadrado de la curva',
        'El chi cuadrado de la curva, pero no la constante de Hubble que implican las supernovas',
        'Ninguna: los corrimientos al rojo de las supernovas no cambiaron',
      ],
      hints: [
        'El ajuste deja que toda la curva suba o baje con un único desfase libre en magnitud. Pregunta qué hace eso con un desplazamiento igual para todas las supernovas.',
      ],
      because:
        'Cambia la constante de Hubble que implican las supernovas y no cambia el chi cuadrado. Un desplazamiento igual para todas las supernovas lo absorbe el desfase libre del ajuste, así que la curva se ajusta igual de bien, y lo que se mueve es la constante de Hubble que implica la calibración desplazada. El paso siguiente mide cuánto.',
    },
    'a-calibration-shift': {
      title: 'Desplaza y lee',
      body: `Pon <strong>Error en la magnitud absoluta de las supernovas</strong> en un desplazamiento que elijas. Toma la <strong>constante de Hubble implícita</strong> y el <strong>chi cuadrado de la curva que elegiste</strong>. Luego cambia el desplazamiento a otros tres valores, de uno en uno, positivos o negativos, y toma en cada uno la constante de Hubble implícita; tras el último, toma otra vez el chi cuadrado. Deja la densidad de materia y la constante de Hubble de la curva donde están: solo debe cambiar el desplazamiento.
             \n\nCon tus lecturas calcula cuántos por ciento cambia la constante de Hubble por cada 0,1 magnitudes de desplazamiento, partiendo de 70.`,
      fields: [
        { label: 'Constante de Hubble implícita, primer desplazamiento' },
        { label: 'Chi cuadrado de la curva, primer desplazamiento' },
        { label: 'Constante de Hubble implícita, segundo desplazamiento' },
        { label: 'Constante de Hubble implícita, tercer desplazamiento' },
        { label: 'Constante de Hubble implícita, cuarto desplazamiento' },
        { label: 'Chi cuadrado de la curva, cuarto desplazamiento' },
        { label: 'Cambio en H₀ por cada 0,1 mag, según tus lecturas' },
      ],
    },
    'the-degeneracy': {
      title: 'Por qué las supernovas solas no pueden decirlo',
      body: `En tu recorrido la constante de Hubble que implica el instrumento se movió con cada desplazamiento, y el chi cuadrado de la curva se quedó donde estaba. Lo mismo vale para la constante de Hubble de la propia curva: el chi cuadrado para 50, 70 y 90 se diferencia en unos 10<sup>−12</sup>.`,
      prompt: '¿Qué te dice eso?',
      options: [
        'Las supernovas fijan la forma de la curva, y la constante de Hubble y el brillo verdadero de las supernovas desplazan todos los módulos por igual, así que las supernovas no pueden separarlos; la escala tiene que venir de los peldaños de debajo',
        'Las supernovas miden la constante de Hubble a la perfección, así que da igual cuál elijas',
        'El ajuste no convergió',
        'La constante de Hubble no afecta a las distancias',
      ],
      misconceptions: [
        {
          say: 'Es lo contrario: el ajuste es ciego a la escala. El chi cuadrado sería el mismo para cualquier valor, así que los datos no dicen cuál es el correcto.',
        },
        {
          say: 'La constante de Hubble cambia todas las distancias. Lo que no puede es cambiar la forma de un modo que el ajuste vea, porque un desfase es libre y lo absorbe.',
        },
      ],
      hints: [
        'El ajuste resuelve un desfase vertical libre en magnitud. Pregunta qué más podría absorber un desfase.',
      ],
      because:
        'La curva del módulo de distancia frente al corrimiento al rojo tiene una forma y una posición vertical. Las supernovas fijan la forma; la posición vertical es la constante de Hubble y la calibración, juntas. Para fijarla necesitas la distancia a unas pocas galaxias anfitrionas de supernovas por otra vía, como las cefeidas, y eso es la escalera.',
    },
    'the-rung-below': {
      title: 'Un error transmitido',
      body: `La investigación <em>El primer peldaño</em> halla un módulo de distancia por cefeidas bueno a 0,051 magnitudes. Un error de módulo Δμ es un error de distancia de Δd ÷ d = 0,4605 Δμ, y una constante de Hubble lleva el mismo error fraccionario que la distancia por la que se divide. Tu recorrido encontró esa conversión en acción: cerca de un 4,5 por ciento por cada décima de magnitud, cerca de 0,46 por cada magnitud entera.`,
      prompt:
        '¿Qué error en la constante de Hubble transmiten 0,051 magnitudes?',
      options: [
        'Un 0,05 por ciento, más o menos, porque 0,051 es pequeño',
        'Un 2,4 por ciento, más o menos, por 0,4605 × 0,051',
        'Un 5 por ciento, más o menos, el mismo número',
        'Un 24 por ciento, más o menos, porque las magnitudes son logarítmicas',
      ],
      misconceptions: [
        {
          say: 'Una magnitud no es un porcentaje. La conversión es 0,4605 por magnitud, así que 0,051 magnitudes son un par de por cientos.',
        },
        {
          say: 'Las magnitudes son logarítmicas: 0,05 de una son unos pocos por ciento de una distancia, no una veinteava parte de un por ciento.',
        },
      ],
      hints: ['0,4605 × 0,051 × 100.'],
      because:
        '0,4605 × 0,051 = 0,0235: un 2,4 por ciento, más o menos, de este solo peldaño, antes de usar una sola supernova. Los peldaños de arriba añaden sus propios términos, y un resultado bueno a uno o dos por ciento pide cada peldaño bueno a unas centésimas de magnitud.',
    },
    'what-you-worked-out': {
      title: 'Lo que has deducido',
      body: `Una candela estándar convierte brillo en distancia solo tan bien como se conoce su brillo verdadero. Predijiste que un desplazamiento en la calibración movería la constante de Hubble y no el chi cuadrado, y tu recorrido lo encontró: cerca de un 4,5 por ciento por cada décima de magnitud, con el chi cuadrado de las supernovas incapaz de verlo, porque las supernovas fijan la forma del diagrama y no su escala. La escala se transmite desde los peldaños de debajo, y un error en un peldaño es un error en todos los que se apoyan en él.
             \n\nNo se hace aquí: las correcciones dependientes del corrimiento al rojo de un análisis real de supernovas, los errores que comparten dos supernovas, y la dependencia del brillo máximo respecto de la galaxia anfitriona. Los módulos de distancia de la tabla están en la escala propia del sondeo; el «error en la magnitud absoluta» del instrumento sustituye a lo que cambiaría la calibración verdadera.`,
    },
  },
};

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/standard-candles.js')]),
    () => {}
  );
