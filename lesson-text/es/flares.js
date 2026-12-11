// Erupciones - español, paso a paso con ../flares.js.
export default {
  title: 'Erupciones',
  subtitle:
    'Halla las erupciones en la luz de una enana roja, mide cuánta luz da cada una como duración equivalente y cuenta las erupciones por tamaño',
  objectives: [
    'Decir qué aspecto tiene una erupción en una curva de luz y qué parte es más rápida, la subida o la bajada',
    'Decir qué es una duración equivalente y leer una con su incertidumbre',
    'Contar las erupciones de una estrella real y decir con qué frecuencia ocurren',
    'Decir qué significa la pendiente de la distribución de erupciones por tamaño, y por qué depende de dónde empieza el ajuste',
  ],
  steps: {
    'a-flare-is-a-spike': {
      title: 'Una erupción es un pico en la luz',
      body: 'Una <strong>erupción</strong> es una liberación repentina de energía magnética en la atmósfera de una estrella, el mismo tipo de suceso que una erupción solar. Las enanas rojas tienen erupciones a menudo, y una erupción puede sumar más de una décima de la luz de la estrella.\n\nEl panel muestra un día de la luz de AU Microscopii, una enana roja joven, del telescopio espacial TESS, con una lectura cada dos minutos. La línea azul es el nivel en calma de la estrella, los puntos son la luz, y cada anillo marca una erupción hallada por una regla: puntos al menos tres desviaciones típicas por encima del nivel en calma, tres o más seguidos.',
    },
    'rise-or-fall': {
      title: '¿Más rápida la subida o la bajada?',
      body: 'Una erupción se aviva por encima del nivel en calma de la estrella y luego vuelve a él. Mira los anillos en el día de luz, pero todavía no abras el primer plano: el paso después del siguiente muestra una erupción en detalle.',
      prompt: '¿Qué parte de una erupción es la más rápida?',
      options: [
        'La subida: unos minutos hacia arriba y una cola larga que se apaga despacio',
        'La bajada: la erupción se enciende despacio y acaba de golpe',
        'Las dos tardan lo mismo, así que una erupción es simétrica',
        'Depende de la estrella, y ninguna forma es típica',
      ],
      hints: [
        'Piensa en una hoguera: ¿cómo de deprisa se aviva comparado con lo que tarda en apagarse?',
      ],
      because:
        'La más rápida es la subida: la luz sube en minutos y luego baja en más tiempo, con una cola larga. Las erupciones de distinto tamaño comparten una forma común, una subida rápida y una bajada en dos partes, y por eso se puede ajustar una forma estándar para hallar el tamaño de una erupción.',
    },
    'read-a-flare': {
      title: 'Lee una erupción',
      body: 'El panel muestra de cerca la segunda mayor erupción de AU Microscopii. Lee su <strong>duración equivalente</strong> en segundos, su <strong>pico sobre el nivel en calma</strong> en por ciento y su <strong>anchura a la mitad del pico</strong> en minutos.',
      fields: [
        {
          label: 'Duración equivalente',
        },
        {
          label: 'Pico sobre el nivel en calma',
        },
        {
          label: 'Anchura a la mitad del pico',
        },
      ],
    },
    'what-is-an-equivalent-duration': {
      title: 'Qué es una duración equivalente',
      body: 'La erupción que leíste tiene una duración equivalente de unos 118 segundos.',
      prompt: '¿Qué significa ese número?',
      options: [
        'El tiempo que tardaría la estrella, en su nivel en calma, en emitir la misma luz que sumó la erupción',
        'Cuánto duró la erupción',
        'El tiempo desde el comienzo de la erupción hasta su pico',
        'La energía de la erupción, en julios',
      ],
      hints: [
        'Es el área bajo la luz extra de la erupción, dividida por la luz en calma de la estrella, así que tiene unidades de tiempo.',
      ],
      because:
        'La duración equivalente es la integral de la luz extra de la erupción dividida por la luz en calma, así que es el tiempo que necesitaría la estrella en calma para emitir la misma luz. No es cuánto dura la erupción (unos 29 minutos a la mitad del pico aquí, más en la cola), y es un tiempo en la banda del telescopio, no una energía: convertirlo en una exige la luminosidad de la estrella y la temperatura de la erupción, y Gravitas no da ninguna de las dos.',
      misconceptions: [
        {
          say: 'La duración de la erupción es cuánto dura; la duración equivalente mide cuánta luz suma, escrita como un tiempo.',
        },
        {
          say: 'Sería una energía solo tras multiplicar por la luminosidad de la estrella en la banda y corregir a todas las longitudes de onda, lo que exige más de lo que da esta curva de luz.',
        },
      ],
    },
    'count-the-flares': {
      title: 'Cuenta las erupciones',
      body: 'El segundo panel cuenta las erupciones de AU Microscopii por tamaño. Lee el <strong>número de erupciones halladas</strong> y calcula cuántas hay <strong>al día</strong> de media.',
      fields: [
        {
          label: 'Erupciones halladas',
        },
        {
          label: 'Erupciones al día',
        },
      ],
    },
    'a-time-not-an-energy': {
      title: 'Un tiempo, no una energía',
      body: 'Todos los números de aquí son en la banda del telescopio, que cubre más o menos de 600 a 1000 nanómetros. La energía de una erupción exigiría la luminosidad de la estrella en esa banda y una corrección por el resto del espectro, que depende de cuán caliente sea la erupción. Gravitas comprobó una corrección de ese tipo y vio que depende demasiado de la temperatura que se suponga, así que no da energía de erupción: la medida es la duración equivalente.\n\nLos niveles más profundos ajustan cómo se distribuyen las erupciones por tamaño y preguntan qué puede y qué no puede decir el ajuste.',
    },
  },
};

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/stellar-activity-sequence.js')]),
    () => {}
  );
