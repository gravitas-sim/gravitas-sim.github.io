export const LIVES_OF_STARS_DEEPER_ES = {
  steps: {
    'the-slope-changes': {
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
    'the-turnoff-as-a-clock': {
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
  },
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
  steps: {
    'the-end-of-a-heavy-star': {
      title: 'El final de una estrella pesada',
      body: `Una estrella fusiona hidrógeno, luego helio, luego elementos más pesados en capas, cada etapa más corta que la anterior. Si su núcleo crece más allá de lo que aguanta la presión de sus electrones, el núcleo cae hasta que algo lo detiene: una <strong>estrella de neutrones</strong> o, para las más pesadas, un <strong>agujero negro</strong>. La caída libera muchísima energía y expulsa las capas externas: una <strong>supernova</strong>. Las estrellas por debajo de cierta masa nunca llegan ahí; sus núcleos se vuelven enanas blancas y sus capas externas se dispersan.
             \n\nEl panel es el panel de remanentes de «De estrella a remanente»: para una masa inicial da la probabilidad de cada resultado, a partir de umbrales publicados que cita, con los límites dibujados como intervalos. Está puesto en una estrella de 15 masas solares.`,
    },
    'which-stars-explode': {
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
    'a-star-near-the-edge': {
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
    'where-the-energy-goes': {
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
    'your-share-in-the-blast': {
      title: 'Tu parte de la explosión',
      body: `Usa la energía de ligadura que calculaste arriba, o calcúlala ahora: (3/5) <em>G M</em><sup>2</sup> / <em>R</em> con la masa y el radio del núcleo, y <em>G</em> = 6,674 &times; 10<sup>&minus;11</sup> en unidades del SI. El panel no muestra el movimiento de la explosión: es un dato dado, unos 1 &times; 10<sup>44</sup> julios para una supernova típica (Janka 2012). Divide el movimiento de la explosión entre tu energía de ligadura y da la parte como porcentaje.`,
      fields: [
        { label: 'Energía de ligadura, en 10^46 J' },
        { label: 'Parte de la explosión' },
      ],
    },
    'what-a-light-curve-would-add': {
      title: 'Lo que añadiría una curva de luz',
      body: `El progenitor sale de los umbrales de masa de arriba, y la energía es una cota: lo máximo que puede liberar un colapso es su energía de ligadura, y la explosión y la luz son una pequeña fracción de ella. Lo que añade la <strong>curva de luz</strong> de una supernova es cómo sale esa fracción a lo largo de semanas: la subida, el máximo y el largo descenso. Esta investigación no muestra ninguna. Ninguna curva de luz pública tiene una decisión de derechos registrada para redistribuirla aquí, y dibujar una sintética sería enseñar una curva que el programa nunca ajustó. La energía de ligadura es una estimación de densidad uniforme; una estrella de neutrones no es uniforme, y la estimación vale hasta unas pocas decenas de por ciento.`,
    },
  },
};

export const WHEN_A_STAR_EXPLODES_DEEPER_ES = {
  steps: {
    'compute-the-bound': {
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
    'compared-with-a-sun': {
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
  },
};
