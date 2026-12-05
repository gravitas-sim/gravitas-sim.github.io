// Vidas de las estrellas, más a fondo: las palabras en español, paso a paso con ../../js/data/investigations/depth/lives-of-stars.js.
export default {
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
      body: 'Las estrellas que dejan la secuencia principal en un cúmulo son aquellas cuya vida iguala su edad. Un cúmulo con una edad ajustada de 2,02 Gyr (el cúmulo A de las lecciones de cúmulos) tiene su punto de giro donde la vida es de 2,02 Gyr. Entre 1 y 2 masas solares la vida va como la masa elevada a &minus;3,23 desde 9,88 Gyr a 1 masa solar.',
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
