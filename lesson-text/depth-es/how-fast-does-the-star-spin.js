// ¿Con qué rapidez gira la estrella?, más a fondo: las palabras en español, paso a paso con ../how-fast-does-how-fast-does-the-star-spin.js.
export default {
  steps: {
    'a-second-star': {
      title: 'Una segunda estrella: EK Draconis',
      body: 'EK Draconis es una estrella joven parecida al Sol, observada durante 27 días por TESS. Lee su <strong>periodo de rotación</strong> y los dos extremos de su <strong>intervalo del 95 por ciento</strong>.',
      fields: [
        {
          label: 'Periodo de rotación',
        },
        {
          label: 'Extremo inferior del intervalo',
        },
        {
          label: 'Extremo superior del intervalo',
        },
      ],
    },
    'why-the-interval-is-wider': {
      title: 'Por qué el intervalo es ancho',
      body: 'El pico de un periodograma tiene una anchura que fija cuántas vueltas contienen los datos, y el intervalo que da el panel es más ancho que eso. EK Draconis se ensancha por un factor de 6,2 y AU Microscopii por 2,9.',
      prompt: '¿Para qué sirve el ensanchamiento?',
      options: [
        'La dispersión alrededor de la curva ajustada está correlacionada de un punto al siguiente, como ocurre cuando las manchas cambian de forma durante el sector; los puntos vecinos no son pruebas independientes, y el periodo es menos seguro de lo que sugiere el número de puntos',
        'Las estrellas mayores tienen intervalos más anchos, y EK Draconis es mayor',
        'Para tener en cuenta la distancia de la estrella, de la que depende el periodo',
        'Para que el intervalo parezca más cauto de lo que justifican los datos',
      ],
      hints: [
        'Un ajuste que trata cada punto como independiente está demasiado seguro cuando los residuos van en tramos largos por encima y por debajo de la curva.',
      ],
      because:
        'El ajuste trata los puntos como independientes. Cuando los residuos están correlacionados (una mancha que crece, se apaga o se mueve deja tramos de datos por encima o por debajo de la curva ajustada), la información real es menor que el número de puntos, y el intervalo se ensancha por el factor que da la correlación de los residuos vecinos. El periodo no depende de la distancia, y el ensanchamiento no es discrecional: se calcula a partir de los residuos.',
      misconceptions: [
        {
          say: 'Un periodo es un tiempo, medido igual desde cualquier distancia.',
        },
        {
          say: 'El factor se calcula con los datos, no se elige, y la validación de la cobertura del intervalo lo probó con estrellas sintéticas de periodo conocido.',
        },
      ],
    },
    'fold-it-twice': {
      title: 'Pliégalo dos veces',
      body: 'Plegar una curva de luz a un periodo es poner cada ciclo encima del anterior, por fase. El panel puede plegar AU Microscopii a su periodo de 4,86 días y al doble, 9,71 días. Prueba las dos.',
      prompt: '¿Qué muestra el pliegue de 9,71 días?',
      options: [
        'Las dos mitades quedan una sobre otra dentro del ruido, así que los datos no pueden descartar 9,71 días como periodo de rotación',
        'Las dos mitades difieren, así que 9,71 días es el periodo verdadero',
        'El pliegue está vacío, porque 9,71 días es más largo que los datos',
        'El pliegue tiene dos manchas, así que la estrella tiene dos manchas',
      ],
      hints: [
        'Si la estrella girara en 9,71 días con dos manchas parecidas en lados opuestos, las dos mitades del ciclo se verían iguales.',
      ],
      because:
        'Las dos mitades coinciden (la prueba del panel sobre si difieren da una probabilidad de 0,63 de ver una diferencia así de grande solo por el ruido), así que la luz muestra un patrón cada 4,86 días y no distingue una rotación de 4,86 días de una de 9,71 con dos manchas parecidas. Solo si las mitades difirieran, como con manchas distintas, quedaría demostrado el periodo más largo. El ciclo de 9,71 días cabe 2,8 veces en el sector de 27 días.',
      misconceptions: [
        {
          say: 'Si las mitades difirieran, el periodo más largo sería el que prefieren los datos. Aquí no difieren.',
        },
      ],
    },
    'a-baseline-too-short': {
      title: 'Un alias que los datos no pueden probar',
      body: 'Vuelve a la estrella modelo con una mancha. Sus 16 días contienen cuatro vueltas de 4,00 días. El panel anota 8,00 días como otro periodo posible, y dice que no se puede probar.',
      prompt: '¿Por qué no pueden probar los datos 8,00 días?',
      options: [
        'Una prueba necesita que los datos contengan al menos dos ciclos del periodo probado, y 16 días contienen algo menos de dos ciclos de 8,00',
        'Porque 8,00 días no es múltiplo de 4,00',
        'Porque la estrella no gira tan despacio',
        'Porque el ruido es demasiado grande',
      ],
      hints: [
        'Para ver si las dos mitades de un ciclo de 8,00 días difieren, hacen falta dos de esos ciclos.',
      ],
      because:
        'Para decir si los mínimos pares e impares difieren hay que ver más de un ciclo del periodo más largo, y 16 días son algo menos de dos ciclos de 8,00. El panel marca entonces el periodo más largo como no comprobable en vez de decir que está excluido o permitido. Un sector más largo, o la misma estrella observada otra vez, lo probaría.',
    },
    'the-equator-from-a-spot': {
      title: 'El ecuador a partir de una mancha',
      body: 'Una estrella modelo con su mancha a 60&deg; y rotación diferencial 0,20 muestra un periodo de 4,71 días en su luz.',
      prompt: '¿Puedes saber su periodo ecuatorial solo con la curva de luz?',
      options: [
        'No: la luz da el periodo de la latitud de la mancha, y el del ecuador se sigue solo si se conocen la latitud y la rotación diferencial',
        'Sí: es el mismo que el periodo de la luz',
        'Sí: es la mitad del periodo de la luz',
        'No, porque una estrella con rotación diferencial no tiene periodo',
      ],
      hints: [
        'La regla del modelo es P(lat) = P(ecuador) / (1 − k sen² lat). ¿Cuáles de ellos se conocen por la luz?',
      ],
      because:
        'El periodo de la luz es el de las manchas, P(lat) = P(ecuador) / (1 − k sen² lat), y la luz sola no da ni la latitud ni k. Una estrella con varias manchas a varias latitudes muestra varios periodos y el pico del periodograma es el más fuerte. Es un límite declarado del modelo, y el periodo que da el panel es el de las manchas, no un periodo de rotación de toda la estrella.',
      misconceptions: [
        {
          say: 'Coinciden solo para k = 0, una estrella que gira como una rueda sólida.',
        },
      ],
    },
  },
};
