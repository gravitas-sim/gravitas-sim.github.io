// ¿Con qué rapidez gira la estrella? - español, paso a paso con ../how-fast-does-the-star-spin.js.
export default {
  title: '¿Con qué rapidez gira la estrella?',
  subtitle:
    'Lee el periodo de rotación de una estrella a partir de la atenuación de sus manchas, cambia un ajuste del modelo cada vez para ver qué puede y qué no puede decir la luz, y mide dos estrellas reales',
  objectives: [
    'Leer el periodo de la atenuación de una estrella con manchas, y decir cuántos mínimos produce en un tramo de días',
    'Decir por qué la luz sola puede dejar abierto un segundo periodo, y cuál produce un par de manchas opuestas',
    'Cambiar un ajuste cada vez para ver qué recupera una curva de luz, y leer el periodo de una estrella real',
    'Decir que las estrellas giran más deprisa en el ecuador que cerca de los polos, y qué hace eso a un periodo leído de las manchas',
  ],
  steps: {
    'a-spot-turns-with-the-star': {
      title: 'Una mancha gira con la estrella',
      body: 'Una estrella no es un disco uniforme. Las <strong>manchas estelares</strong> son zonas más frías y oscuras, como las manchas solares, y viajan por la superficie mientras la estrella gira. Cuando una mancha nos mira, la estrella es un poco más tenue; al pasar el limbo, la estrella se aviva otra vez.\n\nEl panel hace girar una estrella modelo con una mancha oscura y registra su luz durante un tramo de días, con un poco de ruido. Se abre con un <strong>periodograma</strong>: un gráfico de lo bien que cada periodo de prueba repite la luz de la estrella, cuyo pico más alto es el periodo en que la luz se repite. Los datos son sintéticos y el panel lo dice.',
    },
    'read-the-period': {
      title: 'Lee el periodo',
      body: 'Lee el <strong>periodo hallado</strong> y la <strong>atenuación por las manchas</strong>, de pico a valle, en la lectura del panel. Cada una tiene un botón que toma la lectura tal como está.',
      fields: [
        {
          label: 'Periodo hallado',
        },
        {
          label: 'Atenuación por las manchas',
        },
      ],
    },
    'how-many-dips': {
      title: '¿Cuántos mínimos en la ventana?',
      body: 'Una mancha oscura atenúa la estrella mientras nos mira y no hace nada mientras está en la cara lejana. Ya leíste el periodo; la nota del panel dice cuántos días de luz registra. Todavía no pases a la curva de luz.',
      prompt: 'En esos días la curva de luz mostrará&hellip;',
      options: [
        'cuatro mínimos, uno cada vez que la mancha vuelve: una vez por vuelta',
        'ocho mínimos, uno cuando la mancha nos mira y otro cuando está oculta en la cara lejana',
        'un solo mínimo largo, porque la mancha sigue en la estrella',
        'ninguno: una mancha es demasiado pequeña para cambiar la luz de una estrella',
      ],
      hints: [
        'La mancha atenúa la estrella solo mientras está en la cara que vemos, y está en esa cara una vez por vuelta.',
        '¿Cuántas vueltas del periodo que leíste caben en los días que dice la nota?',
      ],
      because:
        'Cuatro. La mancha atenúa la estrella cuando nos mira y no hace nada mientras está en la cara lejana, así que hay un mínimo por vuelta: 16 días son cuatro vueltas de 4,00 días. Incluso una mancha de pocos por ciento del disco atenúa la estrella unos pocos por ciento, lo que un telescopio espacial mide con facilidad.',
    },
    'the-dips-counted': {
      title: 'Tu elección y la curva de luz',
      body: 'Pasa el panel a <strong>curva de luz</strong> y cuenta los mínimos. Debajo está tu elección.',
    },
    'two-spots': {
      title: 'Una segunda mancha, en la cara lejana',
      body: 'Activa <strong>Segunda mancha, en el lado opuesto</strong>: una mancha del mismo tamaño media vuelta más allá de la primera, en una estrella que gira como antes. Lee el periodograma y la lista de otros periodos que el panel dice que podría tener la estrella.',
      prompt:
        '¿Qué dice esta curva de luz sola sobre el periodo de rotación de la estrella?',
      options: [
        'La luz se repite en el periodo que el panel halla ahora, así que la estrella gira en ese tiempo o en el doble, y la luz sola no puede decir cuál',
        'La estrella gira en el periodo que el panel halla ahora: el pico del periodograma es el periodo de rotación',
        'La estrella gira en el periodo que leíste con una mancha, porque eso es con lo que se hizo el panel',
        'No tiene periodo de rotación, porque dos manchas se cancelan',
      ],
      hints: [
        'Con dos manchas iguales opuestas, ¿cómo se ve la estrella media vuelta después?',
      ],
      because:
        'Media vuelta después la estrella se ve igual, así que la luz se repite cada 2,00 días. Que la estrella gire en 2,00 días con un patrón o en 4,00 con dos manchas iguales da la misma luz: el periodo de la atenuación es una respuesta y su doble es la otra, y solo algo más allá de la curva de luz (un espectro, una segunda estrella, el tamaño y la velocidad de la estrella) puede elegir. Por eso el panel da 4,00 días como no excluido en vez de descartarlo. El panel dice con qué se hizo porque es sintético; una estrella real no lo dice.',
      misconceptions: [
        {
          say: 'El pico es el periodo de la atenuación, que es el periodo de rotación solo cuando el patrón aparece una vez por vuelta. Dos manchas iguales lo hacen aparecer dos veces.',
        },
        {
          say: 'La verdad se conoce aquí solo porque los datos son sintéticos. Con una estrella real, la curva de luz es todo lo que hay, y no trae la respuesta.',
        },
      ],
    },
    'a-real-star': {
      title: 'Una estrella real: AU Microscopii',
      body: 'AU Microscopii es una enana roja joven, a 32 años luz, y el telescopio espacial TESS la observó durante 27 días. Este es su periodograma. Lee el <strong>periodo de rotación</strong> y el <strong>otro periodo que podría ser</strong>, en días.',
      fields: [
        {
          label: 'Periodo de rotación',
        },
        {
          label: 'Otro periodo que podría ser',
        },
      ],
    },
    'predict-the-amplitude': {
      title: 'Inclinar la estrella',
      body: 'A continuación inclinarás el eje de giro de la estrella modelo un buen trecho, hasta 30 grados o menos en el deslizador <strong>Inclinación del eje de giro</strong>, y leerás otra vez la atenuación y el periodo. El panel se abre con la mancha a 30 grados de latitud y la estrella girando algo de forma desigual, con rotación diferencial 0,20; fíjate en las dos lecturas con que se abre. Todavía no muevas nada.',
      prompt:
        'Comparado con las lecturas con que se abre, inclinar solo el eje hará…',
      options: [
        'la atenuación menor, y el periodo igual',
        'la atenuación menor, y el periodo más largo',
        'la atenuación igual, y el periodo más corto',
        'ningún cambio, porque una inclinación no está en la luz',
      ],
      hints: [
        'Vista desde más cerca del polo, ¿atenúa una mancha la estrella durante toda la vuelta o durante parte de ella? ¿Y se hace más lenta la vuelta misma?',
      ],
      because:
        'La atenuación es menor y el periodo es el mismo. Inclinar el eje cambia cuánto de la vuelta está a la vista una mancha, así que la atenuación cambia; no cambia cuánto dura una vuelta, así que el periodo sigue donde estaba.',
    },
    'which-changes-the-period': {
      title: 'Inclina el eje y luego mueve la mancha',
      body: 'El panel se abre con el eje inclinado, la mancha a 30 grados de latitud y la rotación diferencial activada. Primero mueve <strong>solo</strong> la <strong>Inclinación del eje de giro</strong> a 30 grados o menos y toma la atenuación y el periodo. Luego usa <em>Devolver el instrumento a su posición inicial</em>, mueve <strong>solo</strong> la <strong>Latitud de la mancha</strong> a 60 grados o más, y toma las mismas dos lecturas.',
      fields: [
        {
          label: 'Atenuación tras inclinar el eje, por ciento',
        },
        {
          label: 'Periodo tras inclinar el eje, días',
        },
        {
          label: 'Atenuación tras mover la mancha, por ciento',
        },
        {
          label: 'Periodo tras mover la mancha, días',
        },
      ],
    },
    'what-the-light-recovers': {
      title: 'Lo que recupera la luz',
      body: 'Debajo están tu elección y tus cuatro lecturas. Antes de responder, mueve los deslizadores <strong>Radio de la mancha</strong> y <strong>Brillo de la mancha</strong> y mira la fila de la atenuación; luego devuélvelos a su sitio.',
      compare:
        'Pon tu elección junto a tus lecturas: el periodo se mantuvo cuando se movió la inclinación y cambió cuando se movió la mancha; la atenuación se movió con la inclinación, pero los deslizadores de radio y brillo también la mueven.',
      prompt: '¿Qué afirmación apoyan tus lecturas?',
      options: [
        'El periodo pasó la inclinación sin cambio, así que la luz lo recupera; la atenuación se movió con la inclinación, pero una mancha mayor o más oscura también la mueve, así que la atenuación sola no puede decir si cambió la inclinación, el tamaño o el brillo',
        'La atenuación da la inclinación de la estrella: una atenuación menor significa siempre que el eje está más inclinado',
        'El periodo da la inclinación de la estrella, porque cambió cuando se movió la mancha',
        'La luz no recupera nada de la estrella, porque cada ajuste cambia las dos lecturas',
      ],
      hints: [
        'Cambia solo el radio de la mancha y mira la atenuación. ¿Podría una inclinación haber hecho el mismo cambio?',
      ],
      because:
        'El periodo sobrevivió a un cambio de inclinación, así que la curva de luz lo recupera. La atenuación se movió, pero una mancha mayor o más oscura también la mueve, y el modelo da la misma atenuación con inclinaciones de 50 y 70 grados: solo con la atenuación no se distinguen la inclinación, el tamaño y el brillo. El periodo mismo depende de dónde está la mancha cuando la estrella gira de forma desigual, que es lo que trata el paso siguiente.',
      misconceptions: [
        {
          say: 'El radio y el brillo de la mancha también mueven la atenuación, y el modelo da la misma atenuación con dos inclinaciones distintas; una atenuación no es una inclinación.',
        },
        {
          say: 'El periodo no cambió cuando cambió la inclinación. Cambió cuando se movió la mancha, porque la estrella gira de forma desigual.',
        },
      ],
    },
    'choose-the-latitude-and-shear': {
      title: 'El Sol, y las estrellas como él, giran de forma desigual',
      body: 'El Sol no es una rueda sólida. Sus manchas cerca del ecuador dan la vuelta en unos 25 días y las que están cerca de los 60&deg; de latitud tardan unos 30 (mira <em>El Sol que gira</em>). Haz lo mismo con la estrella modelo: elige una <strong>Latitud de la mancha</strong> y una <strong>Rotación diferencial, k</strong> mayor que cero, y lee el periodo en el ecuador y el periodo de la latitud de la mancha. Escribe también la latitud y la k que elegiste.',
      fields: [
        {
          label: 'Latitud de la mancha que elegiste, grados',
        },
        {
          label: 'Rotación diferencial k que elegiste',
        },
        {
          label: 'Periodo en el ecuador',
        },
        {
          label: 'Periodo de la latitud de la mancha',
        },
      ],
    },
    'why-no-age': {
      title: 'Lo que el periodo no da',
      body: 'Una estrella joven gira deprisa y se frena al envejecer, así que se han usado un periodo de giro y un color para estimar la edad de una estrella, un método llamado <strong>girocronología</strong>. Esta investigación se detiene en el periodo, a propósito. Las relaciones publicadas valen solo para las estrellas y edades con que se calibraron, tienen una dispersión grande, y dos de las más conocidas discrepan en una estrella más de lo que dicen sus intervalos. Gravitas comprobó con qué frecuencia se cumplía el intervalo que daría en una muestra sintética, y la comprobación quedó por debajo del listón que se había fijado de antemano; por eso no da una edad.\n\nEl periodo, su intervalo y el periodo que podría ser es lo que da la curva de luz; la atenuación que moviste con la inclinación, el tamaño y el brillo no da ninguno de ellos por sí sola. Los niveles más profundos leen una segunda estrella, preguntan por qué es ancho el intervalo y miran lo que el modelo deja fuera.',
    },
  },
};

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/stellar-activity-sequence.js')]),
    () => {}
  );
