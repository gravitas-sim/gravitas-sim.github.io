// El universo en expansión, más a fondo: las palabras en español, paso a paso con ../the-expanding-universe.js.
export default {
  steps: {
    'the-hubble-time': {
      title: 'El tiempo de Hubble',
      body: `Si las galaxias se hubieran movido siempre a sus velocidades actuales, una galaxia a distancia d habría partido hace d ÷ v = 1 ÷ H<sub>0</sub>. Con H<sub>0</sub> en kilómetros por segundo por megapársec, 1 ÷ H<sub>0</sub> son 977,8 ÷ H<sub>0</sub> miles de millones de años. Usa la pendiente de Hubble de 424.`,
      prompt:
        'El tiempo 1 ÷ H₀ para la pendiente de Hubble, en miles de millones de años',
      hints: ['977,8 ÷ 424.'],
      worked:
        '977,8 ÷ 423,9 = 2,31 miles de millones de años: una edad del universo menor que la de la Tierra, algo que notaron los contemporáneos de Hubble. Con 66,3 la misma estimación es de 14,7 miles de millones de años. Una pendiente demasiado grande daba un universo demasiado joven.',
      feedback: {
        close: 'Casi. Divide 977,8 entre la pendiente.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: una pendiente de varios cientos da un tiempo de unos pocos miles de millones de años.',
        off: '977,8 ÷ la pendiente en km/s/Mpc.',
      },
    },
    'the-age-and-its-error': {
      title: 'Qué hace el error de la pendiente a la edad',
      body: `La pendiente de Hubble es 424 ± 42 kilómetros por segundo por megapársec, y el tiempo 1 ÷ H<sub>0</sub> que sale de ella es 2,31 miles de millones de años. El error de 42 es más o menos una décima de la pendiente.`,
      prompt: '¿Qué hace el error de la pendiente a esa edad?',
      options: [
        'Hace la edad incierta en una décima de sí misma, unos 0,2 miles de millones de años: una pendiente incierta en una décima da un tiempo incierto en una décima, al revés',
        'Hace la edad incierta en unos 42 miles de millones de años, el tamaño del error de la pendiente',
        'Nada: la edad usa solo el valor de la pendiente, y su error es un asunto aparte',
        'Hace la edad incierta en una centésima de sí misma, porque invertir un número hace menor su error',
      ],
      misconceptions: [
        {
          say: 'El 42 está en kilómetros por segundo por megapársec, no en años. Pregunta qué fracción de la pendiente es, y la edad lleva esa misma fracción.',
        },
        {
          say: 'Un error fraccionario no cambia al invertir un número: si la pendiente es incierta en una décima, también lo es su inverso.',
        },
      ],
      hints: [
        'Escribe el error como fracción de la pendiente y pregunta qué es esa misma fracción de 2,31 miles de millones de años.',
      ],
      because:
        'Una décima de la edad, 2,31 ± 0,23 miles de millones de años. Un error fraccionario en una pendiente es el mismo error fraccionario en 1 ÷ H₀. Aun así, importa más la escala: todo el intervalo del error de la pendiente deja una edad menor que la de la Tierra, así que el error no puede rescatar una pendiente seis veces demasiado grande.',
    },
    'a-velocity-at-a-new-distance': {
      title: 'Una velocidad a una distancia nueva',
      body: `Una galaxia está a 150 megapársecs, mucho más allá de las nebulosas de Hubble, que se detienen en 2. La recta por el origen dice v = H<sub>0</sub> d, y tienes dos pendientes para ella: la del propio Hubble y la de las supernovas hasta z ≤ 0,10. Decide cuál te fías a 150 megapársecs y calcula la velocidad de recesión que predice. Luego comprueba tu número con el gráfico: busca 150 en el eje de distancias y mira dónde quedan ahí las supernovas.`,
      prompt:
        'La velocidad que predices a 150 megapársecs, en kilómetros por segundo',
      misconceptions: [
        {
          say: 'Esa es la pendiente de Hubble, 424, por 150. Mira el gráfico a 150 megapársecs: las supernovas no están ni cerca de esa velocidad. Su pendiente salió de nebulosas a menos de 2 megapársecs, con distancias demasiado pequeñas.',
        },
      ],
      hints: [
        'Compara la velocidad de cada pendiente a 150 megapársecs con dónde están los puntos en el gráfico ahí, y quédate con la pendiente cuya recta pasa por ellos.',
      ],
      worked:
        '66,33 × 150 = 9.950 kilómetros por segundo, un corrimiento al rojo de 0,033. En el gráfico las supernovas cerca de 150 megapársecs quedan en torno a 9.000 a 10.000 kilómetros por segundo, sobre la recta. La pendiente de Hubble pondría la galaxia a 424 × 150 = 63.600, un corrimiento al rojo de 0,21, muy lejos de los puntos. Una pendiente ajustada a galaxias hasta 2 megapársecs, con distancias demasiado pequeñas, no llega hasta 150; una pendiente ajustada a supernovas cerca de la distancia que quieres, sí.',
      feedback: {
        close: 'Casi. Multiplica por 150 la pendiente en la que te fías.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: 66 por cada uno de 150 megapársecs son unos diez mil.',
        off: 'pendiente × distancia, con la pendiente en la que te fías a 150 megapársecs.',
      },
    },
    'the-slopes-error': {
      title: 'El error como parte de la pendiente',
      body: `Una pendiente de 66,33 ± 0,24 km/s/Mpc. El error relativo es el error sobre la pendiente. Usa el 0,245 sin redondear del instrumento.`,
      prompt: 'El error de la pendiente, en porcentaje',
      hints: ['100 × 0,245 ÷ 66,33.'],
      worked:
        '100 × 0,245 ÷ 66,33 = 0,37 por ciento. Un tercio de uno por ciento, con 197 supernovas, que es solo el error estadístico: los errores sistemáticos de la escala de distancias son mucho mayores, como deja claro la investigación siguiente.',
      feedback: {
        close: 'Casi. Divide el error entre la pendiente y multiplica por 100.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: un cuarto de unidad en 66 es una fracción de uno por ciento.',
        off: '100 × error ÷ pendiente.',
      },
    },
    'how-many-errors-apart': {
      title: 'A cuántos errores',
      body: `La muestra cercana da 66,33 ± 0,245 y la lejana 59,35 ± 0,196. Para dos estimaciones independientes, la diferencia sobre la raíz cuadrada de la suma de los errores al cuadrado es el número de desviaciones típicas entre ellas.`,
      prompt: 'El número de desviaciones típicas entre las dos pendientes',
      hints: [
        'La diferencia es 6,98. El error combinado es sqrt(0,245² + 0,196²).',
      ],
      worked:
        '6,98 ÷ sqrt(0,0600 + 0,0384) = 6,98 ÷ 0,3137 = 22,3. Las muestras se solapan (la cercana está en la lejana), así que el número verdadero no es exactamente este, pero una pendiente que cambia veinte desviaciones típicas no es ruido. La muestra hasta z = 0,5 tiene la forma equivocada para una recta.',
      feedback: {
        close:
          'Casi. Divide la diferencia entre el error combinado, no entre uno solo.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: la diferencia es varias veces el error de cada pendiente, no cientos.',
        off: '(66,33 − 59,35) ÷ sqrt(0,245² + 0,196²).',
      },
    },
    'are-the-samples-independent': {
      title: 'Es creíble el 22',
      body: `La fórmula del número de desviaciones típicas supone que las dos pendientes salen de supernovas distintas. Toda supernova hasta z = 0,1 está también en la muestra hasta z = 0,5, y las 197 más cercanas son una quinta parte de las 955.`,
      prompt:
        '¿Es creíble el 22 como número de desviaciones típicas entre las pendientes?',
      options: [
        'Exactamente 22: la fórmula vale para cualquier par de estimaciones',
        'No exactamente: las muestras comparten sus supernovas más cercanas, así que sus errores no son independientes y el 22 es solo una estimación del tamaño; pero ninguna corrección razonable por el solapamiento baja una diferencia de tantos errores hasta una fluctuación',
        'No: como las muestras se solapan, las dos pendientes no pueden diferir en absoluto',
        'No: cualquier número de desviaciones típicas por encima de 5 debe ser un error de cálculo',
      ],
      misconceptions: [
        {
          say: 'La fórmula necesita estimaciones independientes, y estas dos comparten una quinta parte de sus supernovas. La parte compartida es lo que la fórmula deja fuera.',
        },
        {
          say: 'Compartir algunas supernovas hace las dos pendientes relacionadas, no iguales: la muestra lejana tiene además 758 supernovas que la cercana no tiene, y esas son las que bajan su pendiente.',
        },
      ],
      hints: [
        'Pregunta si las dos pendientes salieron de supernovas distintas, y luego cuánto podría cambiar una corrección por el solapamiento un número tan grande como 22.',
      ],
      because:
        'El número es solo una estimación del tamaño, porque las dos muestras no son independientes. Pero la conclusión no descansa en su valor exacto: una corrección por el solapamiento lo cambia por un factor del orden de uno, y una diferencia de decenas de desviaciones típicas está muy lejos de una fluctuación. Lo que mueve la pendiente es la forma de la relación, no el ruido.',
    },
  },
};
