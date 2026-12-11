// El movimiento del Sol - español, paso a paso con ../the-suns-motion.js.
export default {
  title: 'El movimiento del Sol',
  subtitle: 'Medir el ápex solar a partir de estrellas cercanas en Gaia',
  objectives: [
    'Convertir el paralaje, el movimiento propio y la velocidad radial de una estrella en una velocidad tridimensional',
    'Medir la velocidad del Sol respecto de las estrellas cercanas como menos la velocidad media de ellas, con una incertidumbre',
    'Decir hacia dónde va el Sol (el ápex) y por qué no es la dirección de rotación de la Galaxia',
    'Explicar por qué el movimiento medio de las estrellas no es el sistema local en reposo, y qué es la deriva asimétrica',
    'Declarar, como supuesto, qué valor del movimiento del Sol respecto del sistema local en reposo se usa, y qué depende de esa elección',
  ],
  steps: {
    'from-stars-to-velocities': {
      title: 'Tres números, luego una velocidad',
      body: '¿Hacia dónde se mueve el Sol, y respecto de qué? Gaia permite medirlo a partir de las propias estrellas.\n\nGaia mide a qué distancia está una estrella (su <strong>paralaje</strong>) y con qué rapidez cruza el cielo (su <strong>movimiento propio</strong>). Juntos dan la rapidez de la estrella a través de tu línea de visión. Su <strong>velocidad radial</strong>, del corrimiento Doppler que conociste en Líneas y movimiento, da la rapidez a lo largo de ella. Tres números hacen una velocidad en el espacio.\n\nEl instrumento de abajo guarda 1.570 estrellas de Gaia DR3 que tienen velocidad radial. Resuelve cada una en <strong>U</strong> (hacia el centro galáctico), <strong>V</strong> (el sentido en que gira la Galaxia) y <strong>W</strong> (hacia el polo norte galáctico). Se abre en un mapa del cielo, con cada estrella dentro del límite de distancia como un punto; cada número está en la lista de debajo.',
    },
    'predict-the-mean': {
      title: 'Qué dice el promedio de los vecinos',
      body: 'Supón que el Sol se mueve a través de un enjambre de estrellas cercanas que, en conjunto, no van a ninguna parte. El mapa solo muestra dónde están las estrellas en el cielo; sus velocidades vienen en el paso siguiente. Todavía no cambies el instrumento.',
      prompt:
        'Visto desde el Sol, la velocidad media de las estrellas apuntará&hellip;',
      options: [
        'en sentido opuesto al movimiento del propio Sol',
        'en el mismo sentido que el movimiento del propio Sol',
        'a ninguna parte: promediará cero',
        'hacia el centro galáctico, haga lo que haga el Sol',
      ],
      hints: [
        'Piensa en caminar entre una multitud que está quieta: ¿hacia dónde parece que va la gente?',
      ],
      because:
        'En sentido opuesto. Para un observador en movimiento una multitud quieta fluye al revés, así que el movimiento del Sol es menos la velocidad media de las estrellas. Ese es el signo que tenían que llevar tus lecturas.',
    },
    'read-the-mean-cross': {
      title: 'El movimiento del Sol a partir de la media de las estrellas',
      body: 'Deja las <strong>estrellas a menos de 100 pc</strong> y pon <strong>Medir la V del Sol respecto de</strong> en <strong>la media de estas estrellas</strong>. La imagen traza la velocidad de cada estrella vista desde el Sol, U en horizontal y V en vertical; la cruz es la media de esos puntos. Lee la U y la V de la cruz en los ejes, con la precisión que los ejes permitan. Luego toma de la lista la <strong>U</strong>, la <strong>V</strong> y la <strong>W</strong> del Sol con los botones de lectura, y comprueba el signo de cada una frente a la cruz.',
      fields: [
        {
          label: 'U media de las estrellas (la cruz)',
          misconceptions: [
            {
              say: 'Ese es el signo del movimiento del Sol, no el de la cruz. Mira a qué lado del eje vertical está la cruz.',
            },
          ],
        },
        {
          label: 'V media de las estrellas (la cruz)',
          misconceptions: [
            {
              say: 'Ese es el signo del movimiento del Sol, no el de la cruz. Mira a qué lado del eje horizontal está la cruz.',
            },
          ],
        },
        {
          label: 'U del Sol',
          misconceptions: [
            {
              say: 'Ese tiene el signo de las estrellas. El movimiento del Sol es menos la media de las estrellas, así que su U tiene el signo opuesto al de la U de la cruz.',
            },
          ],
        },
        {
          label: 'V del Sol',
          misconceptions: [
            {
              say: 'Ese tiene el signo de las estrellas. El movimiento del Sol es menos la media de las estrellas, así que su V tiene el signo opuesto al de la V de la cruz.',
            },
          ],
        },
        {
          label: 'W del Sol',
          misconceptions: [
            {
              say: 'Ese tiene el signo de las estrellas. El movimiento del Sol es menos la media de las estrellas, así que su W tiene el signo opuesto al de la W media de las estrellas.',
            },
          ],
        },
        {
          label:
            'La rapidez del Sol respecto de estas estrellas, calculada por la página',
        },
      ],
    },
    'why-v-is-big': {
      title: '¿Por qué V es la mayor?',
      body: 'Tus lecturas ponen la V del Sol bien por encima de su U y su W. La Galaxia gira a más de 200 km/s en la dirección V, así que V es donde siempre cabía un número grande.',
      prompt: '¿Cuál es la razón más probable de que V sea mayor que U o W?',
      options: [
        'Las estrellas como grupo se retrasan respecto de la rotación de la Galaxia, así que el Sol se adelanta a ellas',
        'Gaia mide V peor que U o W',
        'El Sol es una estrella fugitiva expulsada de un cúmulo',
        'El Sol es la única estrella que se mueve en el sentido de rotación',
      ],
      misconceptions: [
        {
          say: 'La incertidumbre de V en la lista no es mayor que las de U y W. El tamaño de V es una propiedad real del movimiento de estas estrellas.',
        },
      ],
      hints: [
        'Las estrellas más viejas y de movimientos más agitados se quedan atrás de la rotación. Los pasos siguientes le ponen nombre.',
      ],
      because:
        'El grupo se retrasa. Las estrellas de órbitas más agitadas (mayor dispersión de rapideces) se alejan y se retrasan respecto de la órbita circular; esto se llama deriva asimétrica. Respecto de un grupo rezagado, el Sol, que va en una órbita casi circular, parece adelantarse.',
      compare:
        'La cruz y el movimiento del Sol quedan en lados opuestos del origen, así que cada lectura del Sol debería ser menos la lectura correspondiente de la cruz, dentro de lo que alcanzaste a leer en la gráfica.',
    },
    'choose-two-samples': {
      title: 'Dos muestras tuyas',
      body: 'La incertidumbre de una media se reduce cuantas más estrellas entran en ella, pero las estrellas lejanas no son vecinas del Sol en el mismo sentido. Elige tú dos valores de <strong>Usar estrellas a menos de</strong>, uno que dé una muestra menor y otro una mayor, y deja <strong>la media de estas estrellas</strong> como sistema. En cada uno, toma con los botones de lectura la <strong>U</strong> del Sol, su <strong>incertidumbre</strong> y el <strong>número de estrellas</strong>, empezando por la muestra menor.',
      fields: [
        { label: 'Muestra menor: U del Sol' },
        { label: 'Muestra menor: su incertidumbre' },
        { label: 'Muestra menor: estrellas usadas' },
        { label: 'Muestra mayor: U del Sol' },
        { label: 'Muestra mayor: su incertidumbre' },
        { label: 'Muestra mayor: estrellas usadas' },
      ],
    },
    'which-sample': {
      title: 'Qué muestra creer',
      body: 'Tus dos muestras dan dos valores de la U del Sol, cada uno con una incertidumbre.',
      prompt:
        '¿En qué muestra confiarías para la U del Sol, y por qué cambió la incertidumbre entre ellas? Di qué no incluye la incertidumbre.',
    },
    'predict-which-frame': {
      title: '¿Qué sistema mueve más V?',
      body: 'Las estrellas se retrasan respecto de la rotación de la Galaxia, así que su media no es el <strong>sistema local en reposo</strong> (LSR), el movimiento circular a la distancia del Sol. El instrumento tiene dos maneras de dar la V del Sol respecto del LSR. La <strong>corrección de Strömberg</strong> resta un retraso calculado a partir de la propia dispersión de las estrellas, que la lista muestra en la fila «Retraso de Strömberg». El otro valor viene de <strong>Schönrich et al. (2010)</strong>: se adopta a partir de otras estrellas, no se mide aquí. Todavía no cambies el sistema.',
      prompt:
        'Comparado con la media de estas estrellas, ¿cuál bajará más la V del Sol?',
      options: [
        'La corrección de Strömberg',
        'El valor de Schönrich et al.',
        'La bajarán en la misma cantidad',
        'Ninguno: V no depende del sistema',
      ],
      hints: [
        'El retraso de Strömberg está en la lista, con el límite que pusiste. Del otro valor, pregúntate qué te han dicho sobre su tamaño.',
      ],
      because:
        'La de Strömberg. Resta todo el retraso de la lista. El valor adoptado resta menos, y el paso siguiente pone ambos valores de V en tus lecturas.',
    },
    'read-both-frames': {
      title: 'La V del Sol en dos sistemas',
      body: 'Pon <strong>Usar estrellas a menos de</strong> en <strong>100 pc</strong>. Pon <strong>Medir la V del Sol respecto de</strong> en <strong>el LSR por la corrección de Strömberg</strong> y toma V; luego en <strong>el LSR de Schönrich et al. 2010</strong> y toma V otra vez. El segundo no se mide aquí: el instrumento lo adopta.',
      fields: [
        {
          label: 'V, corrección de Strömberg',
          misconceptions: [
            {
              say: 'Esa es la V del Sol respecto de la media de las estrellas, antes de restar ningún retraso. Pon el sistema en la corrección de Strömberg y toma V otra vez.',
            },
          ],
        },
        {
          label: 'V, Schönrich et al.',
          misconceptions: [
            {
              say: 'Esa es la V del Sol respecto de la media de las estrellas. Pon el sistema en el LSR de Schönrich et al. y toma V otra vez.',
            },
            {
              say: 'Ese es el valor de Strömberg. Cambia el sistema al LSR de Schönrich et al. y toma V otra vez.',
            },
          ],
        },
        {
          label: 'La diferencia entre tus dos valores, calculada por la página',
        },
      ],
    },
    'the-lsr-problem': {
      title: '¿Respecto de qué sistema en reposo?',
      body: 'El movimiento del Sol respecto de <em>estas estrellas</em> no es todavía el movimiento del Sol respecto del movimiento circular de la Galaxia aquí, el <strong>sistema local en reposo</strong> (LSR). Las estrellas se retrasan respecto de él, en una cantidad que crece con lo agitadas que estén. La relación de Strömberg estima el retraso como σ<sub>U</sub>² ÷ 80&nbsp;km/s, a partir de la propia dispersión σ<sub>U</sub> de las estrellas; el instrumento la lista.\n\nLa corrección es una afirmación sobre <em>esta muestra</em>: toma el retraso de lo agitadas que están estas estrellas, mediante una relación calibrada con otras estrellas. No mide directamente el LSR.\n\nSchönrich, Binney y Dehnen (2010) hicieron una determinación independiente del movimiento del Sol. Sostuvieron, con estrellas de distinta metalicidad, que el retraso depende de algo más que de la dispersión. Tus dos lecturas difieren en más que la incertidumbre de cualquiera de ellas. Esta muestra no puede elegir entre los dos, y Gravitas tampoco: el tercer sistema del instrumento está rotulado como un supuesto, y así debe estarlo tu respuesta.',
      compare:
        'La diferencia entre tus dos valores no es una barra de error: es la diferencia entre dos supuestos sobre el sistema local en reposo.',
    },
    'where-is-the-apex': {
      title: '¿Hacia dónde va el Sol?',
      body: 'Abre el mapa del cielo con el LSR de Strömberg y luego con el de Schönrich, y compara los dos. La cruz marca el <strong>ápex</strong>: el punto del cielo hacia el que se mueve el Sol. El centro galáctico está en medio del mapa, en l = 0°.',
      prompt: '¿Qué es cierto del ápex en cualquiera de los dos sistemas?',
      options: [
        'Está bien a un lado del centro galáctico: el Sol no se mueve directo hacia su centro',
        'Es el centro galáctico',
        'Es el polo norte galáctico',
        'Es el mismo en los dos sistemas',
      ],
      misconceptions: [
        {
          say: 'El ápex estaría en l = 0° solo si V fuera cero. No lo es: lee la fila del ápex en cada sistema y compara su l con 0° (el centro) y 90° (el sentido de la rotación).',
        },
      ],
      hints: [
        'Compara la l del ápex con 0° (el centro) y 90° (el sentido de rotación).',
      ],
      because:
        'Bien a un lado: l queda a decenas de grados del centro en los dos sistemas (unos 20° y 49° a 100 pc), porque el movimiento del Sol tiene una V además de una U: tan l es V entre U, y el LSR que se suponga fija V.',
    },
    'state-the-assumption': {
      title: 'Tu supuesto',
      body: 'Un informe de la rapidez del Sol tiene que decir qué sistema usó.',
      prompt:
        'Escribe la frase que pondrías en un informe: qué valor de la V del Sol respecto del LSR usas, y qué lo hace un supuesto.',
    },
    'what-you-worked-out': {
      title: 'Lo que has deducido',
      body: 'Preguntaste hacia dónde se mueve el Sol, y respecto de qué. El paralaje, el movimiento propio y la velocidad radial hacen una velocidad. El movimiento del Sol respecto de las estrellas cercanas es menos su velocidad media, con una incertidumbre que viene de su dispersión y que se reduce al usar más estrellas: unos 10, 22 y 9&nbsp;km/s en U, V y W. Las estrellas se retrasan respecto de la rotación de la Galaxia, así que ese no es el movimiento respecto del sistema local en reposo. Corregir el retraso necesita un modelo, y los dos que probaste difieren en V en más que sus incertidumbres: una elección que una medición aquí no puede hacer, y por tanto un supuesto que declarar. El disco que gira lleva los movimientos propios de las mismas estrellas más lejos, para medir cómo gira la Galaxia.',
    },
  },
};

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/the-suns-motion.js')]),
    () => {}
  );
