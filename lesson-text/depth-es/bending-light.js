// La luz que se curva, más a fondo: las palabras en español, paso a paso con ../bending-light.js.
export default {
  steps: {
    'read-the-slope': {
      title: 'La pendiente de la desviación',
      body: 'En la gráfica logarítmica del instrumento una ley de potencias es una recta, y su pendiente dice la potencia. Mantén la masa en 1 masa solar. Elige dos máximos acercamientos, toma la desviación en cada uno, y la página calcula la pendiente de log(desviación) frente a log(máximo acercamiento) entre ellos. Elígelos con un factor diez de diferencia como mínimo.',
      fields: [
        { label: 'Primer máximo acercamiento' },
        { label: 'Desviación ahí' },
        { label: 'Segundo máximo acercamiento' },
        { label: 'Desviación ahí' },
        {
          label: 'Pendiente de log(desviación) frente a log(máximo acercamiento)',
        },
      ],
    },
    'what-the-slope-means': {
      title: 'Lo que dice la pendiente',
      body: 'La pendiente que calculaste es la potencia de una ley de potencias: una pendiente de 1 significaría que la desviación crece en proporción al máximo acercamiento, y una pendiente de 0 que no depende de él en absoluto. Usa la pendiente que te dio la página.',
      prompt:
        '¿Qué dice la pendiente de la desviación cuando un rayo pasa más lejos de la masa?',
      options: [
        'Diez veces la distancia da una décima parte de la desviación: es inversamente proporcional al máximo acercamiento',
        'Diez veces la distancia da una centésima parte de la desviación: cae como el cuadrado de la distancia',
        'Diez veces la distancia da diez veces la desviación',
        'La desviación no depende del máximo acercamiento',
      ],
      misconceptions: [
        {
          say: 'La atracción de la gravedad sobre un cuerpo cae como el cuadrado de la distancia, pero esta desviación es otra cantidad. Una pendiente de −2 bajaría la recta dos décadas por cada década de distancia: compárala con la pendiente que dieron tus dos lecturas.',
        },
        {
          say: 'Revisa el signo de tu pendiente: una recta que baja hacia la derecha tiene pendiente negativa, y la desviación se hace menor cuando el rayo pasa más lejos.',
        },
      ],
      hints: [
        'Lee la pendiente que calculaste: ¿en qué factor cambia la desviación cuando el máximo acercamiento cambia en un factor diez?',
      ],
      because:
        'Pasos iguales en el máximo acercamiento, multiplicado por diez, cambian la desviación en una décima parte cada vez: la desviación es inversamente proporcional al máximo acercamiento, que es lo que dice 4GM ÷ (c²b). La pendiente es la misma allí donde la leas, así que la línea es recta.',
    },
    'predict-a-new-body': {
      title: 'Un cuerpo a tu elección',
      body: 'Elige un cuerpo que esta investigación no ha usado: una masa de al menos 30 masas solares (un cúmulo de estrellas, el centro de una galaxia) y un máximo acercamiento donde creas que vale la fórmula. Ponlos en el instrumento. Imprime la desviación en cuanto fijas el cuerpo, así que escribe tu predicción en la primera casilla antes de mirar esa fila. Predícela con la regla, partiendo del valor del Sol a una masa solar y un radio solar, y escribe tu predicción en la primera casilla. Luego toma la desviación del instrumento y compara.',
      fields: [
        {
          label: 'Tu desviación predicha',
          hint: 'calculada antes de tomar la lectura',
        },
        { label: 'La desviación del instrumento' },
      ],
    },
    'where-the-rays-cross': {
      title: 'Dónde se cruzan los rayos',
      body: 'La luz de una fuente lejana situada detrás del Sol se desvía al pasar. Los rayos que rozan el Sol se desvían todos hacia él el ángulo que da el instrumento en su limbo, así que cruzan la recta que va de la fuente al centro del Sol a una distancia <em>d</em> = R ÷ α del Sol, donde R es el radio y α está en radianes. Un telescopio colocado ahí recibiría la luz de esa fuente que pasa por todo el contorno del limbo, reunida. La unidad astronómica son 1,496 × 10<sup>8</sup> km.',
      prompt: 'La distancia a la que se cruzan los rayos del limbo',
      hints: [
        'd = 695.700 km ÷ 8,49 × 10⁻⁶, y luego divide entre la unidad astronómica.',
      ],
      worked:
        'd = 695.700 km ÷ 8,49 × 10⁻⁶ = 8,19 × 10¹⁰ km, que son 548 unidades astronómicas: unas dieciocho veces la distancia orbital de Neptuno (30 unidades astronómicas). Es el punto más cercano de la lente gravitatoria del Sol. Un rayo que pasa más lejos se desvía menos, así que cruza más lejos: a dos radios solares la desviación es la mitad y el cruce está cuatro veces más lejos, de modo que la lente del Sol es una línea de focos y no un punto.',
      feedback: {
        close:
          'Casi. Comprueba que α esté en radianes al dividir R entre ella.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: 8 × 10¹⁰ km dividido entre 1,5 × 10⁸ km por unidad astronómica son cientos.',
        off: 'd = R ÷ α con α = 8,49 × 10⁻⁶ rad, en unidades astronómicas.',
      },
    },
    'a-line-of-foci': {
      title: 'Una línea de focos, y un telescopio',
      body: 'Un rayo que pasa por el Sol a dos radios solares se desvía la mitad que uno que lo roza, porque la desviación es inversamente proporcional al máximo acercamiento. Calcula dónde cruza la recta que pasa por el centro del Sol, y piensa luego qué hace eso a un telescopio colocado en esa recta.',
      prompt: '¿Qué hace la lente del Sol por un telescopio en esa recta?',
      options: [
        'Los rayos de más lejos cruzan a mayores distancias, así que un telescopio a una distancia recoge luz de los rayos que pasaron a un máximo acercamiento, y moverse por la recta elige otros rayos',
        'Todos los rayos cruzan a la misma distancia que los del limbo, así que un telescopio allí los recoge todos',
        'Los rayos de más lejos cruzan más cerca del Sol, así que el punto más cercano es el mejor lugar para un telescopio',
        'Ningún telescopio puede usar la luz desviada, porque los rayos solo divergen del Sol',
      ],
      misconceptions: [
        {
          say: 'Eso sería un foco puntual, como el de una buena lente. Aquí la desviación depende del máximo acercamiento: un rayo a dos radios solares se desvía la mitad, así que necesita un recorrido más largo para llegar a la recta, y además parte al doble de distancia de ella, de modo que cruza cuatro veces más lejos.',
        },
        {
          say: 'Un rayo que pasa más lejos se desvía menos, y además parte más lejos de la recta, así que los dos cambios empujan su cruce hacia fuera. Comprueba en qué sentido se mueve la distancia de cruce.',
        },
      ],
      hints: [
        'La distancia de cruce es el máximo acercamiento del rayo dividido por su desviación. Ambos cambian al cambiar el máximo acercamiento: ¿cuál gana?',
      ],
      because:
        'La distancia de cruce es b ÷ α, y α es 4GM ÷ (c²b), así que crece como b²: un rayo a dos radios solares cruza cuatro veces más lejos que uno en el limbo. Un telescopio a una distancia capta un anillo brillante de un máximo acercamiento y pierde el resto; moverse hacia fuera por la recta enfoca otros rayos. La lente del Sol es una línea de focos, y una misión tiene que elegir en qué punto de ella situarse. Este modelo deja fuera la luz del propio Sol, que un telescopio real tendría que bloquear.',
    },
  },
};
