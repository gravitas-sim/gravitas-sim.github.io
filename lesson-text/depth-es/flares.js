// Erupciones, más a fondo: las palabras en español, paso a paso con ../flares.js.
export default {
  steps: {
    'the-slope': {
      title: 'La pendiente',
      body: 'Por encima de un suelo, los recuentos de erupciones de al menos cada tamaño caen en una recta en estos ejes logarítmicos: una <strong>ley de potencias</strong> de pendiente α. El panel la ajusta por encima del tamaño que el telescopio halla por completo. Lee α, su intervalo del 95 por ciento y el número de erupciones por encima del suelo.',
      fields: [
        {
          label: 'Pendiente α',
        },
        {
          label: 'Extremo inferior del intervalo',
        },
        {
          label: 'Extremo superior del intervalo',
        },
        {
          label: 'Erupciones sobre el suelo',
        },
      ],
    },
    'predict-the-floor': {
      title: '¿Hacia dónde se mueve la pendiente?',
      body: 'El panel se abre con AU Microscopii y el ajuste por encima del límite de completitud. Subir el suelo deja fuera las más pequeñas de las erupciones que quedan y ajusta el resto. Todavía no muevas el suelo.',
      prompt:
        'Al subir el suelo por encima de donde se abre el panel, la pendiente&hellip;',
      options: [
        'subirá de forma constante: las erupciones que quedan son las mayores y las más raras, así que la recta debe inclinarse más',
        'bajará de forma constante: con menos erupciones la recta tiene menos que la empuje a ser más inclinada',
        'seguirá más o menos igual, solo que menos bien conocida al quitar erupciones',
        'saltará sin ningún patrón, porque las erupciones que se quitan se eligen al azar',
      ],
      hints: [
        'Por encima del límite de completitud el telescopio halla todas las erupciones. ¿Qué hace quitar algunas a una recta que pasa por el resto?',
      ],
      because:
        'Más o menos igual, y menos bien conocida. Por encima del límite de completitud los recuentos siguen la ley de potencias, así que quitar las erupciones menores deja la pendiente donde estaba, más o menos el ruido de tener menos erupciones; el intervalo se ensancha al caer el número.',
    },
    'choose-three-floors': {
      title: 'Elige tres suelos',
      body: 'Deja la fuente en AU Microscopii. Mueve <strong>Suelo del ajuste</strong> a tres ajustes distintos de tu elección, y tras cada uno toma la pendiente α con su botón. Qué ajustes eliges queda a tu criterio.',
      fields: [
        {
          label: 'Pendiente α en tu primer suelo',
        },
        {
          label: 'Pendiente α en tu segundo suelo',
        },
        {
          label: 'Pendiente α en tu tercer suelo',
        },
      ],
    },
    'what-the-smallest-flares-do': {
      title: 'Qué hacen las erupciones más pequeñas',
      body: 'Debajo están tu elección y las tres pendientes que tomaste. Ahora pon <strong>Suelo del ajuste</strong> en <em>ninguno</em>, de modo que el ajuste incluya las erupciones más pequeñas, y mira la recta frente a los puntos.',
      compare:
        'Pon tu elección junto a tus tres pendientes: coinciden desde el límite de completitud hacia arriba, que es la meseta, y la pendiente solo se mueve cuando el suelo baja de él.',
      prompt:
        '¿Qué hace incluir las erupciones más pequeñas al ajuste, y por qué?',
      options: [
        'Aplana la pendiente, porque el telescopio pierde parte de las erupciones pequeñas, así que hay menos de ellas de las que tiene la ley de potencias, y los recuentos se curvan por debajo del suelo',
        'Hace la pendiente más inclinada, porque hay más erupciones que ajustar y más erupciones hacen una recta más inclinada',
        'No cambia nada: las erupciones más pequeñas siguen la misma ley que las demás',
        'Mejora el ajuste, porque las erupciones más pequeñas son las más fiables',
      ],
      hints: [
        'Una erupción débil y breve puede esconderse en el ruido. ¿Qué hace eso al recuento de tamaños pequeños?',
      ],
      because:
        'Las erupciones débiles y breves se hallan solo en parte o no se hallan, así que los recuentos en tamaños pequeños caen por debajo de la ley de potencias y la recta ajustada se aplana (1,27 frente a 1,92). El límite de completitud es el tamaño por encima del cual la regla halla una erupción por completo en la prueba de inyección del panel, y ahí empieza el ajuste. Más puntos no son mejores puntos.',
      misconceptions: [
        {
          say: 'Las erupciones pequeñas que pierde el telescopio faltan en el recuento, así que hay menos de ellas, no más; la recta se aplana.',
        },
        {
          say: 'La pendiente se movió cuando el suelo bajó del límite de completitud; los recuentos se curvan ahí porque se pierden erupciones, no porque sigan otra ley.',
        },
      ],
    },
    'a-known-truth': {
      title: 'Un ajuste con una verdad conocida',
      body: 'Cambia la fuente a la estrella sintética. Sus erupciones se sortearon de una ley de potencias de pendiente 1,80, y se aplicaron la misma regla y el mismo ajuste a su curva de luz: el ajuste devuelve 1,74, con un intervalo del 95 por ciento de 1,55 a 1,96.',
      prompt: '¿Qué dice eso del ajuste?',
      options: [
        'El intervalo contiene la pendiente verdadera, 1,80, como debe hacer un intervalo del 95 por ciento unas diecinueve veces de cada veinte: el método funciona cuando se conoce la verdad',
        'El ajuste está mal, porque 1,74 no es 1,80',
        'El ajuste es exacto, porque los datos son sintéticos',
        'El intervalo es demasiado ancho para decir nada',
      ],
      hints: [
        'Un ajuste con un número finito de erupciones se desvía un poco. ¿Contiene el intervalo la verdad?',
      ],
      because:
        'El ajuste es una pendiente de máxima verosimilitud a partir de un número finito de erupciones, así que no es exactamente la pendiente verdadera; su intervalo del 95 por ciento debe contener la verdad unas diecinueve veces de cada veinte, y aquí lo hace. La validación del método lo ejecutó con muchas estrellas sintéticas. Una estrella muestra que puede funcionar, no con qué frecuencia.',
      misconceptions: [
        {
          say: 'Una pendiente de 48 erupciones no puede ser igual a la pendiente de la que se sorteó la población; el intervalo dice cuánto puede desviarse.',
        },
      ],
    },
    'the-floor-you-pick': {
      title: 'Un suelo elegido tras mirar',
      body: 'Pon <strong>Suelo del ajuste</strong> en <em>mejor ajuste</em> para AU Microscopii: el suelo que hace que la recta siga mejor los puntos es 6,1 segundos, y el ajuste da 1,98 (1,71 a 2,29) con 44 erupciones.',
      prompt: '¿Es una medida mejor que 1,92 con el límite de completitud?',
      options: [
        'No: el suelo se eligió tras mirar los datos, lo que hace el intervalo demasiado estrecho, y los dos coinciden dentro de sus intervalos',
        'Sí: usa más erupciones, así que es más precisa',
        'Sí: el mejor ajuste es siempre la mejor medida',
        'No: 1,98 queda fuera del primer intervalo',
      ],
      hints: [
        'Un suelo elegido por lo bien que ajusta se elige con los mismos datos en que luego se usa.',
      ],
      because:
        'El límite de completitud sale de una prueba de inyección con otros datos y no depende de esta curva de luz; el suelo que mejor ajusta se elige a partir de ella. Una elección hecha mirando el resultado no se cuenta en el intervalo, que por eso subestima la incertidumbre. 1,98 queda dentro del primer intervalo (1,62 a 2,28), así que los dos no discrepan.',
      misconceptions: [
        {
          say: '1,98 queda dentro de 1,62 a 2,28.',
        },
      ],
    },
    'how-many-flares': {
      title: 'Cuántas erupciones para una pendiente',
      body: 'El intervalo del 95 por ciento de la pendiente con 29 erupciones va de 1,62 a 2,28, unos 0,67 de ancho.',
      prompt:
        '¿Cuántas erupciones por encima del suelo harían falta, más o menos, para reducir a la mitad el ancho del intervalo?',
      options: [
        'Unas cuatro veces más, 120 o así: el ancho cae como uno sobre la raíz cuadrada del número',
        'El doble, 58',
        'Unas 30 más',
        'Ningún número: el ancho no se puede reducir',
      ],
      hints: [
        'El error de una media cae como uno sobre la raíz cuadrada del número de valores.',
      ],
      because:
        'El error de una pendiente ajustada por máxima verosimilitud va como (α − 1) dividido por la raíz cuadrada del número de erupciones, así que reducirlo a la mitad exige cuatro veces las erupciones. Para AU Microscopii son unas cuatro veces 27 días de buenos datos, o unos cuantos sectores más.',
    },
  },
};
