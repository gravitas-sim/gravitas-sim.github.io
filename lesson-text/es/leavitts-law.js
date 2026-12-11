// La ley de Leavitt - español, paso a paso con ../leavitts-law.js.
export default {
  title: 'La ley de Leavitt',
  subtitle:
    'Ajustar la relación periodo-luminosidad de las cefeidas de la Gran Nube de Magallanes',
  objectives: [
    'Decir por qué las cefeidas de una sola galaxia sirven para calibrar el brillo frente al periodo',
    'Ajustar la relación periodo-luminosidad a 339 cefeidas y leer su pendiente, su punto cero y su dispersión',
    'Decir por qué se usa una magnitud de Wesenheit y cuánto polvo deja todavía',
    'Convertir la pendiente en una razón de brillos entre una cefeida de periodo largo y una de periodo corto',
  ],
  steps: {
    'brighter-and-slower': {
      title: 'Periodo y brillo',
      body: `En 1912 Henrietta Leavitt, clasificando placas fotográficas de la Pequeña Nube de Magallanes, puso los periodos de sus variables cefeidas junto a lo brillantes que se veían, y buscó un patrón. Una cefeida es una estrella que se hincha y se encoge con un horario de días a meses; su periodo es lo que tarda.
             \n\nLos pasos siguientes usan una versión moderna de su pregunta, con mediciones del telescopio espacial Hubble de 339 cefeidas de la Gran Nube de Magallanes, vecina de la Pequeña. Son mediciones <strong>auténticas</strong>.`,
    },
    'predict-the-trend': {
      title: 'Hacia dónde se inclina',
      body: `El gráfico siguiente tendrá el periodo abajo, en escala logarítmica, y la magnitud a un lado, con las estrellas más brillantes más arriba. Cada punto es una cefeida de la Gran Nube de Magallanes, todas casi a la misma distancia de nosotros. Di lo que esperas antes de que aparezca.`,
      prompt:
        'Comparada con una cefeida de periodo corto, una de periodo largo aparecerá&hellip;',
      options: [
        'más arriba en el gráfico, más brillante, así que la recta sube hacia la derecha',
        'más abajo en el gráfico, más débil, así que la recta baja hacia la derecha',
        'a la misma altura: el periodo no dice nada del brillo',
        'más arriba, pero solo para periodos de más de treinta días',
      ],
      hints: [
        'Las magnitudes van al revés: una estrella más brillante tiene una magnitud menor, y en este gráfico queda más arriba.',
        'Una cefeida se hincha y se encoge con un horario. ¿Una estrella más grande tardaría más o menos en hacerlo, y daría más luz o menos?',
      ],
      because:
        'Más arriba, más brillante: la recta sube hacia la derecha en este gráfico. Las magnitudes van al revés, así que una estrella más brillante tiene una magnitud menor, y la pendiente ajustada es negativa. El paso siguiente la lee.',
    },
    'the-calibration': {
      title: 'La calibración',
      body: `El instrumento dibuja cada cefeida como un punto de magnitud de Wesenheit (brillo con el efecto del polvo casi eliminado) frente al periodo; lo más brillante está arriba. La recta es un ajuste por mínimos cuadrados, y la fuente de la tabla está en la primera fila del instrumento. Lee la <strong>pendiente</strong> del ajuste en magnitudes por dex (un dex es un factor diez en el periodo) y la <strong>magnitud que da con un periodo de 10 días</strong>, el punto cero de la relación.`,
      fields: [{ label: 'Pendiente' }, { label: 'Magnitud a los 10 días' }],
    },
    'how-tight': {
      title: 'Qué tan ceñida es la relación',
      body: `Lee la <strong>dispersión alrededor de la relación</strong>, la separación de las estrellas por encima y por debajo de la recta, y el <strong>polvo que queda en una magnitud de Wesenheit</strong> por cada magnitud de atenuación visual por polvo (A<sub>V</sub>).`,
      fields: [
        { label: 'Dispersión alrededor de la relación' },
        { label: 'Polvo que queda por magnitud de A_V' },
      ],
    },
    'a-period-of-your-own': {
      title: 'Un periodo a tu elección',
      body: `La recta es <em>m</em> = <em>a</em> + <em>b</em> (log₁₀ <em>P</em> − 1), con <em>a</em> la magnitud a los 10 días, <em>b</em> la pendiente y <em>P</em> el periodo en días. Elige un periodo entre 3 y 150 días y calcula la magnitud que le da la recta. Luego mira las cefeidas dibujadas cerca de ese periodo y di, a ojo y en magnitudes, a qué distancia por encima o por debajo de tu valor están.`,
      fields: [
        { label: 'El periodo que elegiste' },
        { label: 'La magnitud de la recta con ese periodo' },
        {
          label:
            'A qué distancia de tu valor están las cefeidas dibujadas cerca',
        },
      ],
    },
    'why-wesenheit': {
      title: 'Por qué una magnitud de Wesenheit',
      body: `El brillo medido de una cefeida está atenuado por el polvo que hay entre ella y nosotros, en una cantidad que cambia de una estrella a otra. La magnitud de Wesenheit combina el brillo infrarrojo con la diferencia de dos colores visibles, en la proporción en que el polvo los atenúa.`,
      prompt: '¿Qué hace la combinación?',
      options: [
        'Hace las estrellas más brillantes para que la relación se vea mejor',
        'Cancela casi toda la atenuación por polvo, porque el polvo cambia los colores y el brillo a la vez en una proporción conocida',
        'Elimina el efecto de la propia pulsación de la estrella',
        'Corrige la distancia de la estrella',
      ],
      misconceptions: [
        {
          say: 'No se hace nada más brillante: la combinación está construida para que el polvo, que atenúa y enrojece, la deje casi sin cambio.',
        },
        {
          say: 'No se corrige la distancia: las estrellas de aquí están todas casi a la misma, y por eso la relación se puede ajustar.',
        },
      ],
      hints: [
        'El polvo atenúa más la luz azul que la roja; lo que mides en dos colores dice cuánta atenuación ha sufrido la estrella.',
      ],
      because:
        'El polvo atenúa los colores en una razón conocida, así que una mezcla concreta de las magnitudes (la de Wesenheit) no lo ve: lo que queda son 0,04 magnitudes por magnitud de atenuación en V, con la ley de extinción de Cardelli, Clayton y Mathis (1989) y un R_V estándar de 3,3. Otra ley de polvo u otro R_V cambiaría esa cifra, y ese es el supuesto declarado.',
    },
    'the-tenfold-step': {
      title: 'Un paso de diez en el periodo',
      body: `La pendiente ajustada es −3,29 magnitudes por dex. Dos cefeidas tienen periodos de 10 y 100 días.`,
      prompt: '¿Cuántas magnitudes más brillante es la cefeida de 100 días?',
      options: [
        '0,33 magnitudes',
        '3,3 magnitudes',
        '33 magnitudes',
        'Igual: son el mismo tipo de estrella',
      ],
      misconceptions: [
        {
          say: 'Un factor diez en el periodo es un dex, y la pendiente son 3,29 magnitudes por cada dex, no por cada décima de dex.',
        },
      ],
      hints: ['El paso de 10 a 100 días es exactamente un dex.'],
      because:
        'Un dex son 3,29 magnitudes, y cinco magnitudes son un factor 100 en brillo, así que 3,29 magnitudes son un factor 10^(0,4 × 3,29) = 21. Una cefeida diez veces más lenta es veintiuna veces más luminosa.',
    },
    'why-one-galaxy': {
      title: 'Por qué ajustar en una sola galaxia',
      body: `La relación se ajusta con estrellas de la Gran Nube de Magallanes, no con una mezcla de galaxias.`,
      prompt: '¿Por qué?',
      options: [
        'Las cefeidas de otros sitios son otro tipo de estrella y no obedecen ninguna relación',
        'Todas sus estrellas están casi a la misma distancia, así que las diferencias de brillo son diferencias de luminosidad',
        'Es la galaxia más cercana, y las estrellas más cercanas sufren menos el polvo',
        'El Hubble no pudo observar ninguna otra galaxia',
      ],
      misconceptions: [
        {
          say: 'La misma relación se usa en otras galaxias en la investigación siguiente. El motivo de una sola galaxia es que la distancia allí es una constante.',
        },
      ],
      hints: [
        'Si las estrellas estuvieran a distancias distintas, una débil podría ser una cefeida luminosa lejana.',
      ],
      because:
        'En una galaxia la distancia es un único número, así que las magnitudes de las estrellas difieren solo por la luminosidad, y el ajuste lee la luminosidad a partir del periodo. Para convertirlo en una escala absoluta hay que conocer la distancia de la nube por otro camino, que viene de binarias eclipsantes y entra en la investigación siguiente como un número declarado.',
    },
    'what-you-worked-out': {
      title: 'Lo que has deducido',
      body: `Las cefeidas de la Gran Nube de Magallanes están sobre una recta: la magnitud de Wesenheit baja 3,29 magnitudes por cada factor diez en el periodo, con un punto cero de 12,60 a los 10 días y una dispersión de 0,09 magnitudes, así que una cefeida diez veces más lenta es veintiuna veces más luminosa. Una magnitud de Wesenheit cancela casi toda la atenuación por polvo. Ajustar en una sola galaxia funciona porque todas sus estrellas están a una misma distancia.
             \n\nLa recta es una regla cuya longitud solo se conoce salvo la distancia de la nube. La investigación siguiente la pone frente a cefeidas de otras dos galaxias y mide a qué distancia están, con un presupuesto de cada error. Sin corregir aquí: la metalicidad, que cambia algo la relación, y el apiñamiento en las imágenes de las galaxias anfitrionas.`,
    },
  },
};

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m =>
      m.speech([
        () => import('../messages/depth/leavitts-law.js'),
        () => import('../messages/leavitts-law.js'),
      ]),
    () => {}
  );
