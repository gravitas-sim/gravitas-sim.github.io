// Dónde viven las galaxias, más a fondo: las palabras en español, paso a paso con ../where-galaxies-live.js.
export default {
  steps: {
    'the-density-ratio': {
      title: 'La razón de las densidades',
      body: `Divide la densidad de la capa cercana entre la de la lejana, tal como se leyeron: 15.800 y 4.860.`,
      prompt: 'La densidad cercana sobre la lejana',
      hints: ['15.800 ÷ 4.860.'],
      worked:
        '15.800 ÷ 4.860 = 3,26. La capa lejana tiene 3,3 veces menos galaxias por volumen, y el volumen que abarca es mayor, así que contiene más en total: 217 frente a 92.',
      feedback: {
        close: 'Casi. Cercana sobre lejana, no al revés.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: las dos densidades difieren en un factor pequeño.',
        off: 'cercana ÷ lejana.',
      },
    },
    'the-volume-of-a-shell': {
      title: 'El volumen de una capa',
      body: `La franja cubre un ángulo sólido de 120° × 0,5°, que son 0,01828 estereorradianes. El volumen entre dos distancias r<sub>1</sub> y r<sub>2</sub> es (ángulo sólido ÷ 3)(r<sub>2</sub>³ − r<sub>1</sub>³). Halla el volumen de la capa de 100 a 125 megapársecs.`,
      prompt: 'El volumen de la capa, en megapársecs cúbicos',
      hints: ['0,01828 ÷ 3 = 0,006093, y 125³ − 100³ = 953.125.'],
      worked:
        '0,006093 × 953.125 = 5.807 megapársecs cúbicos. La capa contiene 92 galaxias, que son 92 ÷ 5.807 = 0,01584 por megapársec cúbico, o 15.840 por millón, que el instrumento muestra con tres cifras como 15.800.',
      feedback: {
        close:
          'Casi. Eleva ambas distancias al cubo, resta, y multiplica por un tercio del ángulo sólido.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: los cubos son del orden de un millón, el tercio del ángulo sólido del orden de una centésima.',
        off: '(0,01828 ÷ 3)(125³ − 100³).',
      },
    },
    'the-fainter-galaxy': {
      title: 'Una galaxia más débil',
      body: `Toma la galaxia que elegiste. Considera ahora una 2,5 magnitudes más débil, que es diez veces menos luminosa. El límite es el mismo, 17,77. Estima primero cómo se compara la mayor distancia a la que pasa el límite con la de la primera galaxia, y luego calcúlala a partir del módulo de distancia.`,
      prompt:
        'La mayor distancia de la galaxia más débil, como fracción de la de la primera',
      hints: [
        'Sumar 2,5 a M suma 2,5 a m − M. ¿Cuántas veces más corta es d cuando 5 log₁₀(d) baja 2,5?',
      ],
      worked:
        'Sumar 2,5 magnitudes a M baja m − M en 2,5, así que el log₁₀ de la distancia baja 2,5 ÷ 5 = 0,5, y la distancia es 10^−0,5 = 0,316 de la de la primera: diez veces menos luminosa es algo más de tres veces más cerca. El volumen en el que puede verse la galaxia cae como el cubo, en un factor de unos 30.',
      feedback: {
        close:
          'Casi. Una décima parte de la luz es una distancia de 1 ÷ √10, no de 1 ÷ 10.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: la distancia cae en un factor de unos tres, no de treinta.',
        off: '10 elevado a −0,5.',
      },
    },
    'how-much-brighter': {
      title: 'Cuánto más brillante',
      body: `Un límite de flujo significa que una galaxia solo puede verse hasta una distancia que crece como la raíz cuadrada de su luminosidad. Una galaxia que apenas pasa el corte a 100 megapársecs queda fuera de alcance a 300 salvo que sea más brillante. ¿Cuántas veces más luminosa debe ser?`,
      prompt:
        'El factor de luminosidad necesario para llegar a 300 megapársecs en lugar de 100',
      hints: [
        'La distancia es tres veces mayor, y el flujo cae como el cuadrado de la distancia.',
      ],
      worked:
        'La distancia es 3 veces mayor, el flujo cae como 3² = 9, así que la galaxia debe ser 9 veces más luminosa. A 300 megapársecs el sondeo solo ve galaxias 9 veces más brillantes que las más débiles que ve a 100, y hay muchas menos de esas: ese es todo el enrarecimiento.',
      feedback: {
        close: 'Casi. El flujo cae como el cuadrado de la razón de distancias.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: el factor es un número entero pequeño.',
        off: '(300 ÷ 100)².',
      },
    },
    'that-in-magnitudes': {
      title: 'Eso en magnitudes',
      body: `Un factor de luminosidad L son 2,5 log<sub>10</sub>(L) magnitudes. Pasa a magnitudes el factor del paso anterior. Es la cifra para un espacio estático y euclídeo, con toda distancia una distancia simple.`,
      prompt: 'El mismo factor, en magnitudes',
      hints: ['2,5 × log₁₀(9).'],
      worked:
        '2,5 × 0,9542 = 2,39 magnitudes. Un sondeo con límite de magnitud pierde 2,4 magnitudes de profundidad en la función de luminosidad entre 100 y 300 megapársecs, aunque ambas capas son el mismo universo. Esa cifra es para un espacio estático y euclídeo: con el módulo de distancia del modelo en expansión con Ωm = 0,3 las dos capas difieren en unas 2,5 magnitudes, porque la distancia de luminosidad es mayor que la comóvil en un factor 1 + z.',
      feedback: {
        close: 'Casi. 2,5 veces el log₁₀ del factor.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: unas pocas magnitudes como mucho.',
        off: '2,5 × log₁₀(9).',
      },
    },
    'what-a-luminosity-function-adds': {
      title: 'Qué añade una función de luminosidad',
      body: `Una función de luminosidad dice cuántas galaxias hay de cada brillo verdadero. Un sondeo limitado por flujo ve, a cada distancia, solo las galaxias lo bastante brillantes para pasar el límite.`,
      prompt:
        '¿Qué te dejaría hacer una función de luminosidad que la franja sola no puede?',
      options: [
        'Calcular qué fracción de todas las galaxias ve el sondeo a cada distancia, y así corregir el enrarecimiento a una densidad que pueda compararse entre capas',
        'Quitar la agrupación de la franja, de modo que cada celda contenga el mismo número',
        'Sustituir los corrimientos al rojo por distancias exactas',
        'Mostrar que el universo es igual a toda distancia, sin ninguna otra suposición',
      ],
      misconceptions: [
        {
          say: 'Una función de luminosidad trata del brillo, no de la posición: no puede alisar la agrupación, que es una propiedad de dónde están las galaxias.',
        },
        {
          say: 'Una densidad corregida puede compararse entre capas, pero que el universo sea igual a toda distancia es algo que comprobar, no que suponer.',
        },
      ],
      hints: [
        'Pregunta qué necesitarías saber para decir cuántas galaxias a cada distancia no pudo ver el sondeo.',
      ],
      because:
        'La función de luminosidad da la proporción de galaxias más brillantes que la más débil visible a cada distancia. Dividir el recuento de una capa por esa proporción estima la densidad de todas las galaxias allí, y entonces pueden compararse las capas. El recorte de la propia franja seguiría sin captar lo que un corrimiento al rojo no lleva: la velocidad extra de una galaxia en su cúmulo difumina las posiciones a lo largo de la línea de visión, y las galaxias eran distintas hace mucho, así que una galaxia de un brillo hoy no es lo que era a una distancia en la que la vemos como era entonces.',
    },
    'what-the-statistic-cannot-say': {
      title: 'Qué no puede decir el cociente',
      body: `La varianza sobre la media de los recuentos en celdas salió de una franja de medio grado de grosor, en celdas de 5 grados, en capas de 25 megapársecs. Algunas de esas capas contienen unas pocas decenas de galaxias, repartidas en 24 celdas.`,
      prompt: '¿Qué frase enuncia los límites del cociente?',
      options: [
        'Se apoya en pocas galaxias por celda y capa, cambia con las capas y celdas elegidas, y sale de una sola línea de visión estrecha, así que describe esta franja y no el universo',
        'Es exacto, porque los recuentos son recuentos y no mediciones',
        'Es una propiedad del universo, porque toda franja da el mismo número',
        'Solo es fiable si está cerca de 1',
      ],
      misconceptions: [
        {
          say: 'Un recuento tiene una dispersión propia, de cerca de la raíz cuadrada del recuento, y un cociente de dos números así lleva más.',
        },
        {
          say: 'Otra franja, u otras celdas, darían otro cociente: eso es lo que ya muestran las otras capas de esta franja.',
        },
      ],
      hints: [
        'Piensa en qué cambió entre los cocientes de distintas capas de la misma franja.',
      ],
      because:
        'Un puñado de galaxias en una celda da un cociente que se mueve bastante de capa en capa, como muestran las otras capas de esta franja (de 4 a 18 aquí), y celdas de otros tamaños darían otros valores. Una sola línea de visión estrecha además muestrea unas pocas estructuras de muchas. Un intervalo sobre el cociente pondría cifra a lo primero; no quitaría lo otro.',
    },
  },
};
