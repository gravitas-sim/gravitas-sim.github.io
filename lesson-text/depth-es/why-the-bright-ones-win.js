// Por qué ganan las brillantes, más a fondo: las palabras en español, paso a paso con ../why-the-bright-ones-win.js.
export default {
  steps: {
    'formula-by-hand': {
      title: 'Comprueba las lecturas con la forma cerrada',
      body: 'Para estrellas de igual densidad numérica, cortadas en una magnitud aparente fija, la magnitud absoluta media de una función de luminosidad gaussiana se desplaza −(3 ln 10 ÷ 5) σ² = −1,3816 σ². Las candelas estándar tienen σ = 0,7&nbsp;magnitudes. Calcula el tamaño del desplazamiento y compáralo con las dos lecturas que tomaste.',
      prompt: 'El tamaño del desplazamiento',
      hints: [
        'Eleva primero 0,7 al cuadrado: 0,49. Luego multiplica por 1,3816.',
      ],
      worked:
        '0,7² = 0,49 y 1,3816 × 0,49 = 0,677 magnitudes, más brillante que la media de la población. Tus lecturas coinciden con él dentro de su dispersión. Con σ = 1,4 la misma forma da 1,3816 × 1,96 = 2,708 magnitudes: cuatro veces el desplazamiento, un factor de doce en luminosidad. La función de luminosidad real de las estrellas es mucho más ancha que 1,4 magnitudes, y por eso un catálogo de estrellas limitado por magnitud es tan distinto de las estrellas que hay.',
      feedback: {
        close: 'Casi. Eleva σ al cuadrado antes de multiplicar por 1,3816.',
        off: 'Desplazamiento = 1,3816 × σ², con σ = 0,7.',
      },
    },
    'luminosity-error': {
      title: 'Qué hace el sesgo de paralaje a una luminosidad',
      body: 'Con un corte de paralaje de 3 y límite 18, las magnitudes absolutas salen 0,25 magnitudes demasiado débiles. Una luminosidad es L ∝ 10<sup>−0,4 M</sup>.',
      prompt: '¿En qué porcentaje se subestima la luminosidad?',
      hints: [
        'El cociente de la luminosidad estimada y la verdadera es 10 elevado a −0,4 × 0,25.',
      ],
      worked:
        '10^(−0,1) = 0,794: la luminosidad es el 79 % de la verdadera, una subestimación del 20,6 %. Para una distancia medida con esa luminosidad el error sería de un 10 % (la raíz cuadrada del cociente de flujos).',
      feedback: {
        close: 'Casi. Resta el cociente de 1 para obtener la subestimación.',
        off: 'Subestimación = 1 − 10^(−0,4 × 0,25).',
      },
    },
    'real-sample-malmquist': {
      title: 'Un catálogo real también lo hace',
      body: 'El paquete del entorno solar (estrellas reales de Gaia) da la magnitud absoluta media en cuatro capas de distancia, desde menos de 100&nbsp;pc hasta 500–1.000&nbsp;pc: las medias cercana y lejana son las de la deriva real de Quién entra en la cuenta, y las dos capas intermedias continúan la misma caída. Esa muestra se seleccionó por una velocidad radial, que Gaia mide solo para estrellas más brillantes que la magnitud 14 o 15.',
      prompt:
        '¿Esa deriva es prueba de que las estrellas son más brillantes lejos del Sol?',
      options: [
        'No: una muestra limitada por flujo muestra la misma deriva con la distancia aunque las estrellas sean iguales en todas partes',
        'Sí: las estrellas son realmente más brillantes más lejos',
        'Sí: las paralajes son mejores lejos',
        'No: los datos son demasiado ruidosos para decir nada',
      ],
      misconceptions: [
        {
          say: 'Las estrellas sintéticas tienen la misma población en todas partes y muestran la misma deriva. Una deriva así es lo que predice la selección; no puede leerse como un gradiente de las estrellas sin un modelo de la selección.',
        },
      ],
      hints: [
        'Compara con las capas del sondeo sintético, donde las estrellas son iguales en todas partes.',
      ],
      because:
        'No. Las estrellas sintéticas son iguales en cada capa y el sondeo deriva exactamente así. Para decir algo de las estrellas reales se necesita la función de selección del sondeo, que es lo que construye la tercera investigación.',
    },
  },
};
