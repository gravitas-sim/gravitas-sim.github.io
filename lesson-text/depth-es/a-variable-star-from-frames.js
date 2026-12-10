// Una estrella variable a partir de imágenes, más a fondo: las palabras en español, paso a paso con ../a-variable-star-from-frames.js.
export default {
  steps: {
    'magnitudes-to-percent': {
      title: 'Una dispersión como parte de la luz',
      body: `Un cambio de 0,0088 magnitudes es un cambio de brillo del factor 10<sup>0,4 × 0,0088</sup>. Para un cambio pequeño, una magnitud es el 92,1 por ciento de la luz, porque 0,4 veces el logaritmo natural de 10 es 0,921.`,
      prompt:
        'La dispersión de 0,0088 magnitudes de la estrella de control, como porcentaje de su luz',
      hints: ['0,0088 × 92,1.'],
      worked:
        '0,0088 × 92,1 = 0,81 por ciento. Una sola medida diferencial es buena a menos del uno por ciento de la luz de la estrella; la estrella sola, con 0,070 magnitudes, era buena al 6,5 por ciento.',
      feedback: {
        close: 'Casi. Multiplica la dispersión en magnitudes por 92,1.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: una centésima de magnitud es cerca de un uno por ciento.',
        off: 'magnitudes × 92,1 = porcentaje.',
      },
    },
    'the-period-in-hours': {
      title: 'El periodo en horas',
      body: `El mejor seno tiene un periodo de 0,1223 días.`,
      prompt: 'El periodo, en horas',
      hints: ['Multiplica los días por 24.'],
      worked:
        '0,1223 × 24 = 2,93 horas. Las 40 imágenes, separadas 11 minutos, cubren cerca de 7,2 horas, así que la serie contiene solo unos dos ciclos y medio, y un periodo ajustado a tan pocos ciclos es el número menos seguro de la tabla, que no imprime error para él.',
      feedback: {
        close: 'Casi. Multiplica los días por 24.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: una décima de día son un par de horas.',
        off: 'días × 24.',
      },
    },
    'how-many-errors': {
      title: 'La amplitud en errores',
      body: `La amplitud del mejor seno es de 0,0417 magnitudes con un error de 0,0018, según la tabla.`,
      prompt: 'Cuántos errores es la amplitud',
      hints: ['La amplitud sobre su error.'],
      worked:
        '0,0417 ÷ 0,0018 = 23: la amplitud está a más de veinte errores de cero. Una detección necesita solo unos pocos; lo importante del número es que se mide frente a un error que llevan los datos, no una suposición.',
      feedback: {
        close: 'Casi. Divide la amplitud entre su error.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: unas centésimas sobre un par de milésimas son unas decenas.',
        off: 'amplitud ÷ error.',
      },
    },
    'the-uncalibrated-night': {
      title: 'Una noche sin calibrar frente a la verdad',
      body: `Elige «ninguna: las imágenes crudas» para la calibración, muestra el manifiesto de la verdad, y mira la media de la variable frente a la de comparación y la verdad a su lado. Las dos son diferencias de magnitud.`,
      prompt: 'A cuánto está la media sin calibrar de la verdad, en magnitudes',
      hints: ['La media de la verdad menos la media sin calibrar.'],
      worked:
        'Cerca de 0,346 − 0,313 = 0,032 magnitudes, un tres por ciento en la razón de la luz de las dos estrellas. Sin sesgo, oscura ni plano, las dos estrellas están en partes distintas de la imagen y llevan desfases distintos, y tomar una diferencia de magnitudes no los cancela. Con todos los pasos, la media concuerda con la verdad a mejor que una milésima de magnitud.',
      feedback: {
        close: 'Casi. Resta la media sin calibrar de la verdad.',
        'wrong-order-of-magnitude':
          'Unas centésimas de magnitud: los dos números son cerca de un tercio de magnitud.',
        off: 'verdad − media sin calibrar.',
      },
    },
    'choose-the-comparison-star': {
      title: 'Elegir la estrella de comparación',
      body: `Esta investigación ha usado la reducción del laboratorio en una noche ordenada. El panel «De imágenes a una curva de luz» del Observatorio hace cada paso desde las imágenes en bruto de una secuencia inventada y te deja elegir la estrella de comparación. Ábrelo, deja la semilla en 1, marca «Hacer que la estrella de comparación C2 también varíe» y pulsa «Ejecutar el proceso». En el paso «Estrellas de comparación», cada candidata tiene una constancia (un chi cuadrado reducido): la estrella de control del proceso, una prueba de cada una frente a las demás. Mira la curva de luz que hace. Luego marca solo la candidata que la tabla llama inestable, pulsa «Usar las estrellas marcadas y ejecutar de nuevo», y mira otra vez la curva de luz y su chi cuadrado reducido.`,
      prompt:
        '¿Qué cambia cuando la única estrella de comparación es variable, y qué te lo advirtió antes?',
      options: [
        'Nada: cualquier estrella del campo quita las nubes igual de bien',
        'La curva ya no es la de la propia estrella: la variación de la comparación pasa a ella, el periodo sale mal y el seno ajusta mal; su constancia en la tabla lo advertía',
        'La curva es más brillante y por eso tiene menos ruido',
        'Las nubes ya no se cancelan, porque la estrella de comparación es más débil',
      ],
      misconceptions: [
        {
          say: 'Las nubes se dividen fuera con cualquier estrella de comparación constante, pero una estrella de comparación que varía mete su propia variación en el cociente. Compara la curva de luz y su chi cuadrado reducido con la primera ejecución.',
        },
        {
          say: 'Las nubes multiplican todas las estrellas de una imagen, así que se dividen fuera del cociente con cualquier estrella de comparación. Lo que añade una comparación variable es su propia variación.',
        },
      ],
      hints: [
        'Compara el periodo y el chi cuadrado reducido del seno en tus dos ejecuciones, y mira la columna de constancia antes de elegir.',
      ],
      because:
        'Se supone que una estrella de comparación es constante. Cuando varía, su variación se divide dentro del objetivo: el periodo de la curva de luz y el ajuste salen mal, y la prueba de constancia, que para cada candidata hace lo que la estrella de control hizo para la curva del laboratorio, la marca antes de que la uses. Elegida por su constancia además de por su brillo, una estrella de comparación da el periodo cerca de 2,88 horas y una semiamplitud cerca de 0,05 magnitudes con que se hizo la secuencia.',
    },
  },
};
