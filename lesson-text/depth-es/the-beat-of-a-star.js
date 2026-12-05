// El latido de una estrella, más a fondo: las palabras en español, paso a paso con ../the-beat-of-a-star.js.
export default {
  steps: {
    'the-width-from-the-run': {
      title: 'La anchura a partir de la duración de la serie',
      body: 'La anchura de un pico de la búsqueda de periodos es aproximadamente P² ÷ T, donde P es el periodo y T la duración de la serie. La serie de SU Draconis tiene 39,4 ciclos de 0,66041 días (el instrumento da ambos), así que T = 39,4 × 0,66041 días. Calcula P² ÷ T y compáralo con la anchura que leíste.',
      prompt: 'P² ÷ T para SU Draconis, en días',
      hints: ['T = 39,4 × 0,66041 = 26,0 días. P² = 0,436 días².'],
      worked:
        'T = 26,02 días y P² = 0,4361 días², así que P² ÷ T = 0,0168 días, frente a 0,0167 leído en la búsqueda. La anchura la fija cuánto tiempo se observa, no la estrella: duplica la serie y el pico será la mitad de ancho.',
      feedback: {
        close:
          'Casi. Comprueba T = ciclos × periodo, y luego eleva el periodo al cuadrado.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: P² es 0,44 días² y T es 26 días, así que el cociente es de unas centésimas.',
        off: '(0,66041)² ÷ (39,4 × 0,66041), que es 0,66041 ÷ 39,4.',
      },
    },
    'the-drift-by-hand': {
      title: 'Cuánto se desfasa',
      body: 'Un periodo de plegado un 2 por ciento demasiado largo se equivoca en 0,02 de ciclo en cada ciclo. A lo largo de los 39,4 ciclos de la serie esos errores se suman. Da la deriva total del último ciclo respecto del primero, en ciclos.',
      prompt: 'Deriva a lo largo de toda la serie, en ciclos',
      hints: [
        'Los ciclos de la serie por la parte de ciclo que se pierde en cada uno: 39,4 × 0,02. Estrictamente el periodo de plegado es 1,02 veces demasiado largo, lo que cambia la tercera cifra.',
      ],
      worked:
        '39,4 ciclos × 0,02 son 0,79 ciclos, o 0,77 usando exactamente el periodo de plegado (1,02 P). En cualquier caso el final de la serie va desfasado casi un ciclo, por eso los puntos plegados se abren en una banda. Una deriva de una décima de ciclo aún parecería una curva; por eso el error del periodo debe estar muy por debajo de 1 ÷ 39,4, el 2,5 por ciento.',
      feedback: {
        close: 'Casi. Multiplica los ciclos por el error de cada ciclo.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: 39 ciclos a 0,02 cada uno son menos de un ciclo.',
        off: '39,4 × 0,02, y luego tener en cuenta que el periodo de plegado es 1,02 P, no P.',
      },
    },
    'the-alias-by-hand': {
      title: 'Un alias a mano',
      body: 'Toma la frecuencia verdadera, 1 ÷ 0,66041 días, y réstale un ciclo por día, la frecuencia de muestreo de quien observa una vez por noche. El periodo de lo que queda es el alias más largo. Compáralo con el primer alias que lista el instrumento.',
      prompt: 'El periodo del alias más largo, en días',
      hints: ['1 ÷ 0,66041 = 1,5142 por día. Resta 1 y luego invierte.'],
      worked:
        '1,5142 − 1 = 0,5142 por día, y 1 ÷ 0,5142 = 1,945 días. Suma un ciclo por día en su lugar y obtienes 2,5142 por día, o 0,3977 días. Una frecuencia verdadera f se confunde con |f − n| para cada entero n, así que cada estrella tiene infinitos alias y quien observa de noche ve los más fuertes.',
      feedback: {
        close: 'Casi. Trabaja en frecuencia, resta 1 por día y luego invierte.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: resta en frecuencia (por día), no en días.',
        off: '1 ÷ (1 ÷ 0,66041 − 1).',
      },
    },
    'predict-the-alias-at-1-5-days': {
      title: 'Un observador que mira cada 1,5 días',
      body: 'Otro observador solo puede mirar SU Draconis una vez cada 1,5 días, no una vez al día. La regla que dio el alias más largo para una visita diaria sigue valiendo: una frecuencia verdadera se confunde con esa frecuencia menos la frecuencia de muestreo. El instrumento no puede cambiar la cadencia, así que esto se hace en papel.',
      prompt:
        'Comparado con el alias más largo del observador nocturno, el alias más largo de este observador será&hellip;',
      options: [
        'más largo: mirar con menos frecuencia empuja el periodo falso hacia fuera',
        'más corto: mirar con menos frecuencia lo acerca',
        'el mismo, porque el periodo verdadero de la estrella es el mismo',
        'inexistente: una visita cada 1,5 días distingue la estrella de cualquier alias',
      ],
      misconceptions: [
        {
          say: 'Un muestreo más lento es una frecuencia menor que restar, así que queda más de la frecuencia de la propia estrella, y una frecuencia mayor es un periodo más corto. Mirar con menos frecuencia acerca el alias.',
        },
        {
          say: 'El periodo de la estrella es el mismo, pero el alias depende también del muestreo: es la frecuencia verdadera menos la frecuencia de muestreo, así que otra cadencia da otro alias.',
        },
      ],
      hints: [
        'La frecuencia del alias es la frecuencia verdadera menos la frecuencia de muestreo. ¿Es la frecuencia de muestreo mayor o menor para una visita cada 1,5 días que para una cada día?',
      ],
      because:
        'Más corto. Una visita cada 1,5 días es una frecuencia de muestreo de dos tercios de ciclo por día, menor que uno por día, así que se resta menos de la frecuencia de la estrella, la frecuencia del alias es mayor y su periodo más corto. El paso siguiente lo calcula.',
    },
    'the-alias-at-1-5-days': {
      title: 'La misma regla con otra cadencia',
      body: 'Una visita cada 1,5 días es una frecuencia de muestreo de 1 ÷ 1,5 por día. Toma la frecuencia verdadera, 1 ÷ 0,66041 días, réstale la frecuencia de muestreo y da el periodo de lo que queda: el alias más largo de este observador. Compáralo con el que el instrumento lista para una visita cada día.',
      prompt: 'El periodo del alias más largo con una visita cada 1,5 días, en días',
      hints: ['1 ÷ 0,66041 = 1,5142 por día, y 1 ÷ 1,5 = 0,6667 por día.'],
      worked:
        '1,5142 − 0,6667 = 0,8475 por día, y 1 ÷ 0,8475 = 1,180 días: más corto que los 1,945 días de una visita cada día, como se predijo. La misma estrella pone sus picos falsos en periodos distintos para observadores distintos, y la regla es la misma: el alias es la frecuencia verdadera menos la frecuencia de muestreo.',
      feedback: {
        close:
          'Casi. Resta en frecuencia, la frecuencia de muestreo 1 ÷ 1,5, y luego invierte.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: las dos frecuencias son por día, y el periodo que queda es del orden de un día.',
        off: '1 ÷ (1 ÷ 0,66041 − 1 ÷ 1,5).',
      },
    },
    'the-honest-error': {
      title: 'El pico y el periodo afinado',
      body: 'Para Eta Aquilae el pico más alto de la búsqueda está en 7,502 días, y el periodo afinado es 7,226 días. Su diferencia, dividida por la anchura del pico, 2,12 días, dice qué parte de la anchura del pico movió el afinado a la respuesta.',
      prompt: 'El desplazamiento como fracción de la anchura del pico',
      hints: ['(7,502 − 7,226) ÷ 2,12.'],
      worked:
        '0,276 ÷ 2,12 = 0,13. El afinado movió la respuesta un octavo de la anchura: bien dentro del pico, así que es un afinado y no una respuesta distinta. Observa que el desplazamiento (0,28 días) es nueve veces el error del bootstrap (0,030 días): el bootstrap mide cómo oscila la respuesta con el ruido, no lo bien que el método sitúa el periodo.',
      feedback: {
        close:
          'Casi. Resta primero los dos periodos y luego divide entre la anchura.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: la diferencia es 0,28 días y la anchura 2,12.',
        off: '(7,502 − 7,226) ÷ 2,12.',
      },
    },
    'the-sigma-count': {
      title: 'Cuántos sigma del catálogo',
      body: 'El Catálogo General de Estrellas Variables da el periodo de Eta Aquilae como 7,1766 días, tras décadas de observación. La serie midió 7,226 ± 0,030 días. Expresa la diferencia en unidades del error del bootstrap.',
      prompt: 'La diferencia en errores del bootstrap',
      hints: ['(7,226 − 7,1766) ÷ 0,030.'],
      worked:
        '0,0498 ÷ 0,030 = 1,7. Una diferencia de 1,7σ es corriente, pero el bootstrap trata los puntos como independientes y los vecinos de una curva de luz suave no lo son, así que su error es un mínimo y la incertidumbre verdadera es mayor. Lo honesto es decir que la serie concuerda con el catálogo y no habría podido hacerlo mejor con 3,7 ciclos.',
      feedback: {
        close: 'Casi. Divide la diferencia entre 0,030, no entre el periodo.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: la diferencia es 0,05 días y σ es 0,03.',
        off: '(7,226 − 7,1766) ÷ 0,030.',
      },
    },
  },
};
