export const DEEP_OR_WIDE_ES = {
  title: '¿Profundo o ancho?',
  subtitle:
    'Las mismas noches pueden alcanzar fuentes débiles en un área pequeña o fuentes brillantes en un área grande: cuál encuentra más depende de la clase de fuente',
  objectives: [
    'Predecir si exposiciones largas sobre un área pequeña o cortas sobre un área grande encuentran más fuentes de una clase cuyos conteos crecen con fuerza',
    'Leer en el panel la exposición que encuentra más fuentes en tres clases, acotar dónde la mejor exposición pasa al extremo del control y decir que la pendiente de los conteos de la clase lo decide, con 0,8 dex por magnitud como punto de equilibrio limitado por el cielo con el que la cota es coherente',
    'Decir qué compra un umbral de detección más bajo (más fuentes) y qué cuesta (más falsas)',
  ],
  steps: {
    'two-ways-to-spend-the-nights': {
      title: 'Dos formas de gastar las noches',
      body: 'Diez noches en un telescopio de un metro. Puedes tomar exposiciones largas: cada apuntado alcanza fuentes débiles, pero las noches compran pocos apuntados. O exposiciones cortas: cada apuntado es poco profundo, pero hay muchos. El panel que usarás muestra el <strong>área observada</strong> y las <strong>fuentes encontradas</strong> frente a la exposición, para una <em>clase</em> de fuente cuyos conteos crecen con la profundidad según una pendiente declarada.\n\nLa clase es un modelo didáctico, una ley de potencias con pendiente declarada, no una población real; todo número es un modelo con los límites que el panel enumera. El panel tiene tres clases, con pendientes de 0,4, 0,6 y 1,0 dex por magnitud: pondrás cada una por turno.',
    },
    'predict-deep-or-wide': {
      title: '¿Cuál encuentra más?',
      body: 'Una clase de fuente cuyos conteos crecen <em>con fuerza</em> con la profundidad: por cada magnitud más débil, unas diez veces más fuentes (una pendiente de 1,0 dex por magnitud). Las mismas diez noches se gastan en exposiciones largas sobre un área pequeña o en cortas sobre un área grande. El panel no se muestra en este paso: decide primero.',
      prompt: '¿Qué estrategia encuentra más de esta clase?',
      options: [
        'Profundo: las exposiciones largas, porque cada magnitud extra trae tantas fuentes más que compensa el área cedida',
        'Ancho: las exposiciones cortas, porque más cielo es siempre mejor que más profundidad',
        'Encuentran lo mismo, porque el tiempo de telescopio es el mismo',
        'No se puede decir sin conocer el telescopio',
      ],
      hints: [
        '¿Qué cede una exposición más larga y qué gana? Pesa lo uno contra lo otro para una clase cuyos conteos suben con fuerza.',
      ],
      because:
        'Las exposiciones largas ceden área, pero ganan profundidad, y en una clase empinada cada magnitud de profundidad multiplica por unas diez las fuentes por grado cuadrado. Aquí la ganancia supera la pérdida: gana lo profundo.',
    },
    'predict-euclid-end': {
      title: '¿Llega la clase euclídea al extremo?',
      body: 'Ahora una clase con la pendiente que dan las fuentes repartidas por igual en el espacio, 0,6 dex por magnitud, más plana que la empinada. El control de exposición va de 3 segundos a unos 3.000 segundos. El panel no se muestra en este paso: decide primero.',
      prompt:
        'La exposición que encuentra más fuentes de esta clase estará&hellip;',
      options: [
        'Dentro del control: alguna exposición menor que la más larga encuentra más',
        'En el extremo largo del control, como en la clase empinada',
        'En el extremo corto del control',
        'En ninguna parte: el número encontrado no cambia con la exposición',
      ],
      hints: [
        'Una clase más plana gana menos con cada magnitud extra que la empinada. ¿Qué pasa con el equilibrio entre área y profundidad?',
      ],
      because:
        'El equilibrio vuelve hacia el área: en una clase más plana las fuentes que se ganan yendo más profundo ya no compensan el área cedida a partir de cierta exposición, así que se encuentran más fuentes con una exposición dentro del control.',
    },
    'euclid-best': {
      title: 'Una clase con la pendiente euclídea',
      body: 'Pon <strong>Clase de fuente</strong> en la euclídea (0,6 dex por magnitud) y pulsa <strong>Tomar la lectura</strong> junto a la exposición que encuentra más fuentes, la fila <em>Mejor exposición</em>. ¿Está dentro del control o en su extremo?',
      fields: [{ label: 'La exposición que encuentra más fuentes' }],
    },
    'flattened-class': {
      title: 'Una clase con pendiente plana',
      body: 'Pon <strong>Clase de fuente</strong> en la aplanada (0,4 dex por magnitud) y toma la exposición que encuentra más fuentes. ¿Dentro del control o en su extremo?',
      fields: [{ label: 'La exposición que encuentra más fuentes' }],
    },
    'steep-class': {
      title: 'Una clase con pendiente empinada',
      body: 'Pon <strong>Clase de fuente</strong> en la empinada (1,0 dex por magnitud), la clase de la predicción, y toma la exposición que encuentra más fuentes. ¿Hay una mejor exposición dentro del control, o llega al extremo?',
      fields: [{ label: 'La exposición que encuentra más fuentes' }],
    },
    'bracket-the-break': {
      title: '¿Dónde llega al extremo la mejor exposición?',
      body: 'Tienes la mejor exposición de tres clases: 84 s con 0,4, 335 s con 0,6 y el extremo del control con 1,0. El panel no tiene ninguna clase entre 0,6 y 1,0, así que no puede situar el cambio con más precisión que las dos clases de uno y otro lado.',
      prompt:
        '¿Qué puedes inferir de tus tres lecturas sobre la pendiente a partir de la cual la mejor exposición deja de estar dentro del control?',
      options: [
        'Está entre 0,6 y 1,0: la clase euclídea aún tiene una mejor exposición dentro del control y la empinada no',
        'Está entre 0,4 y 0,6, donde la mejor exposición pasa de 84 s a 335 s',
        'Es exactamente 0,6, la pendiente euclídea',
        'Está por encima de 1,0: todas las clases tienen una mejor exposición dentro del control',
      ],
      misconceptions: [
        {
          say: 'La mejor exposición sí crece de 84 s a 335 s, pero las dos están dentro del control. El cambio que acotas es de dentro al extremo, y solo la clase más empinada está en el extremo.',
        },
        {
          say: 'La clase euclídea aún tiene una mejor exposición dentro del control (unos 335 s), así que el cambio llega con una pendiente más empinada que 0,6.',
        },
        {
          say: 'La clase empinada, 1,0, llegó al extremo del control, así que el cambio ya ocurrió en 1,0 o por debajo.',
        },
      ],
      hints: [
        '¿Cuál de tus tres clases tiene su mejor exposición en el extremo del control, y cuál es la más empinada que no?',
      ],
      because:
        'La mejor exposición está dentro del control con 0,4 y 0,6 y en el extremo con 1,0, así que el cambio está entre 0,6 y 1,0. Tres clases pueden acotarlo pero no situarlo; el paso siguiente dice dónde lo pone un cálculo.',
    },
    'what-decides-the-break': {
      title: '¿Qué lo decide?',
      body: 'Un cálculo limitado por el cielo da las fuentes encontradas como la exposición elevada a 1,25 veces la pendiente, menos 1: la profundidad gana 1,25 magnitudes por década de exposición y el área cae como uno entre la exposición. Esa potencia es cero donde 1,25 veces la pendiente vale 1, una pendiente de 0,8. El panel no midió 0,8; es un resultado del cálculo, y tu cota entre 0,6 y 1,0 es coherente con él.',
      prompt: '¿Qué propiedad de la clase decide entre profundo y ancho?',
      options: [
        'Con qué rapidez crecen sus conteos con la profundidad: por el cálculo, gana lo profundo solo por encima de 0,8 dex por magnitud, un valor que tu cota contiene pero que no leíste en el panel',
        'Qué tan brillante es su fuente más brillante',
        'Qué tan grande es el telescopio',
        'Cuántas noches hay',
      ],
      misconceptions: [
        {
          say: 'El telescopio fija hasta dónde llega una exposición; los conteos de la clase fijan si esa profundidad compensa.',
        },
      ],
      hints: ['Compara 1,25 veces la pendiente con 1.'],
      because:
        'Los conteos encontrados van como la exposición elevada a 1,25 veces la pendiente menos 1, limitados por el cielo. Eso es positivo (gana lo profundo) por encima de una pendiente de 0,8 y negativo (gana lo ancho) por debajo, donde 1,25 por 0,8 menos 1 es cero. La cota del panel, de 0,6 a 1,0, contiene 0,8.',
    },
    'the-rule-and-its-limits': {
      title: 'Una regla con límites',
      body: 'Por el cálculo, gana lo profundo donde los conteos crecen más rápido que 0,8 dex por magnitud, y lo ancho donde crecen más despacio: las galaxias débiles reales se aplanan por debajo de eso, y por eso dominan los censos anchos. Los conteos aquí son solo de Poisson (sin agrupamiento), las clases son leyes de potencias declaradas y el tiempo es una fracción despejada supuesta. Un censo real pondría a prueba la regla con sus propios conteos.',
    },
  },
};

export const DEEP_OR_WIDE_DEEPER_ES = {
  steps: {
    'measure-the-exponent': {
      title: 'El exponente desde el panel',
      body: 'Elige la clase empinada (1,0 dex por magnitud) y toma el número de <em>fuentes encontradas</em> con una exposición de 1000 s, y luego con 3162 s, la más larga del control. La página da después la potencia p en encontradas que va como exposición<sup>p</sup> entre las dos exposiciones.',
      decides:
        'Qué dos exposiciones comparar, y si un número medido en un intervalo corto de exposición debe coincidir con un cálculo límite.',
      fields: [
        { label: 'Fuentes encontradas con 1000 s' },
        { label: 'Fuentes encontradas con 3162 s' },
        { label: 'La potencia p entre 1000 s y 3162 s' },
      ],
    },
    'the-exponent': {
      title: 'El exponente que da el cálculo',
      body: 'Mediste una potencia de unos 0,34 en las exposiciones más largas. Limitada por el cielo, la profundidad gana 1,25 magnitudes por década de exposición y el área cae como uno entre la exposición; el cálculo da su propia potencia.',
      prompt:
        'Para una clase con pendiente 1,0, las fuentes encontradas van como la exposición elevada a p. ¿Cuánto vale p según el cálculo?',
      misconceptions: [
        {
          say: 'Eso es 1,25 veces la pendiente, la potencia con que crecen los conteos por grado cuadrado. El área observada cae como uno entre la exposición, lo que resta uno a la potencia.',
        },
        {
          say: 'El signo es el contrario: con una pendiente de 1,0 las fuentes encontradas crecen con la exposición (gana lo profundo), así que la potencia es positiva.',
        },
      ],
      hints: [
        '¿Qué dos potencias de la exposición se multiplican: una para la profundidad y otra para el área?',
      ],
      because:
        'Los conteos por grado cuadrado van como la exposición elevada a 1,25 veces la pendiente, y el área como la exposición a menos uno: 1,25 - 1 = 0,25. Tu 0,34 medido es mayor: el panel conserva términos que el cálculo omite (el tiempo muerto de cada imagen, el ruido de lectura de la cámara y el ruido propio de la fuente), así que en este intervalo de exposición su potencia queda por encima del límite que da el cálculo.',
    },
    'the-rule-undershoots': {
      title: '¿Encuentra la regla la mejor exposición?',
      body: 'Para la clase aplanada (pendiente 0,4) el panel da tanto la exposición que encuentra más fuentes como la estimación de la regla limitada por el cielo, 1,25 veces la pendiente entre uno menos eso, por el tiempo muerto. Lee ambas.',
      fields: [
        { label: 'Mejor exposición encontrada' },
        { label: 'La regla limitada por el cielo da' },
      ],
    },
    'a-lower-threshold': {
      title: 'Profundidad frente a contaminación',
      body: 'Bajar el umbral de detección encuentra fuentes más débiles, pero los picos de ruido también lo superan. Para la clase empinada en el telescopio de un metro, 31,6 s por visita, diez noches, a <strong>3 sigma</strong>: lee la profundidad y la parte de las detecciones que son reales.',
      fields: [
        { label: 'Profundidad en el umbral' },
        { label: 'Fiabilidad, la parte real de las detecciones' },
      ],
    },
    'what-a-threshold-costs': {
      title: 'Lo que cuesta un umbral',
      body: 'A 3 sigma el censo es media magnitud más profundo y encuentra muchas más fuentes, con una de cada diez falsa.',
      prompt: 'Para una clase rara, ¿qué le pasa a la fiabilidad a 3 sigma?',
      options: [
        'Cae mucho más: los falsos positivos no dependen de la clase, así que ahogan a una clase rara',
        'Se mantiene igual, porque la tasa de falsos es propia del umbral solo para las fuentes reales',
        'Sube, porque una clase rara es más fácil de distinguir',
        'No se puede decir',
      ],
      hints: [
        'Los falsos positivos por grado cuadrado dependen del ruido y del umbral, no de la clase.',
      ],
      because:
        'El número de detecciones falsas por grado cuadrado es la cola del ruido sobre el umbral por el número de elementos independientes: no depende de cuántas fuentes reales haya, así que cuantas menos haya, mayor es la parte falsa. Para una clase rara a 3 sigma puede superar la mitad.',
    },
  },
};

export const TWO_TELESCOPES_ES = {
  title: 'Dos telescopios, una pregunta',
  subtitle:
    'La misma profundidad sobre la misma área con un telescopio de un metro y uno de 8,4 metros: cuánto más tarda el pequeño, y por qué',
  objectives: [
    'Elegir un objetivo, una profundidad y un área, y decir cuál de un telescopio de un metro y uno de 8,4 metros termina primero y por qué factor',
    'Decir que dos cosas lo fijan: la luz que reúne cada apuntado (profundidad) y el campo que cubre (área)',
    'Decir si algún objetivo del intervalo del panel favorece al telescopio de un metro, y qué limita lo cerca que llega la carrera',
  ],
  steps: {
    'one-goal-two-telescopes': {
      title: 'Un objetivo, dos telescopios',
      body: 'Un objetivo es una profundidad que alcanzar y un área que cubrir. Elegirás uno y preguntarás cuál de dos instalaciones lo termina primero: el Las Cumbres de 1,0 m y Rubin (8,4 m). El panel da, para cada instalación, las visitas que debe apilar en cada apuntado para alcanzar la profundidad, los apuntados para cubrir el área y las horas, con 100 s por visita; su rendimiento es un valor supuesto y el campo, la escala de píxel y el tiempo muerto vienen de la tabla citada.\n\nCuánto cielo cubre cada telescopio por segundo es el tema de Qué instrumento para qué pregunta; aquí la pregunta es qué le hace un objetivo a la carrera.',
    },
    'predict-who-finishes-first': {
      title: '¿Quién termina primero?',
      body: 'Cada instalación toma 100 s por visita. Vas a elegir un objetivo: una profundidad entre la magnitud 18 y la 27, y un área desde una décima de grado cuadrado hasta decenas de miles. El panel no se muestra en este paso: decide primero.',
      prompt:
        '¿Qué instalación terminará primero, entre los objetivos que puedes elegir?',
      options: [
        'La de 1,0 m en los objetivos pequeños, poco profundos y de área pequeña, y Rubin en los grandes',
        'Rubin en todos los objetivos que puedes elegir, por un factor que depende del objetivo',
        'La de 1,0 m en todos: no necesita apilar visitas',
        'Ninguna: tardan lo mismo sea cual sea el objetivo',
      ],
      hints: [
        'Piensa en el objetivo más pequeño que puedes elegir. ¿Cuántas visitas y cuántos apuntados necesita cada instalación?',
      ],
      because:
        'Incluso para el objetivo más pequeño cada instalación necesita una visita en un apuntado, y la visita de Rubin es más corta en total. En objetivos mayores Rubin necesita además menos visitas (su espejo alcanza antes la profundidad) y muchos menos apuntados (su campo cubre más cielo). El factor cambia con el objetivo; el ganador no.',
    },
    'choose-a-goal': {
      title: 'Elige un objetivo y toma las horas',
      body: 'Elige un objetivo propio con <strong>Profundidad del objetivo</strong> y <strong>Área del objetivo</strong>, dejando la exposición en 100 s. Pulsa <strong>Tomar la lectura</strong> junto a las horas que necesita cada instalación: la fila <em>Primera</em> para la de 1,0 m y la fila <em>Segunda</em> para Rubin. La página da después cuántas veces tarda Rubin lo que la de 1,0 m.',
      decides: 'Qué objetivo poner: cuán profundo y cuán grande.',
      fields: [
        { label: 'Horas de la de 1,0 m (primera)' },
        { label: 'Horas de Rubin (segunda)' },
        { label: 'Rubin tarda este número de veces lo que la de 1,0 m' },
      ],
    },
    'why-so-much': {
      title: '¿Por qué tanto?',
      body: 'En los objetivos que probaste, Rubin tardó una pequeña fracción del tiempo de la de 1,0 m.',
      prompt: '¿Qué dos ventajas del telescopio grande se combinan para darlo?',
      options: [
        'Su espejo mayor alcanza la profundidad con menos visitas (profundidad por apuntado), y su campo más ancho necesita muchos menos apuntados (área por apuntado)',
        'Solo su espejo: el campo no importa',
        'Solo su campo: el espejo no importa',
        'Su sitio más alto: el cielo es el mismo para ambos',
      ],
      hints: [
        'Cuenta las visitas y los apuntados que necesita cada instalación.',
      ],
      because:
        'El tiempo es los apuntados por las visitas por el coste de una visita. Para un objetivo de magnitud 23 sobre 10 grados cuadrados, la de 1,0 m necesita dos visitas en cada uno de 52 apuntados y Rubin una visita en cada uno de dos: 26 veces menos apuntados y un apilado menor, así que el tiempo cae unas 65 veces. Tu propio objetivo da otros números a partir de los mismos dos factores.',
    },
    'two-limits-of-the-comparison': {
      title: 'Límites de la comparación',
      body: 'Ambas instalaciones toman la misma exposición por visita y el mismo umbral de detección, con un rendimiento supuesto de 0,5 y la misma fracción despejada; los apuntados no se solapan. Otra exposición cambia la respuesta: un telescopio pequeño con una exposición más larga desperdicia menos tiempo en tiempo muerto. El cociente es un modelo para una conversación de planificación, no un pronóstico.',
    },
  },
};

export const TWO_TELESCOPES_DEEPER_ES = {
  steps: {
    'the-closest-race': {
      title: 'La carrera más ajustada que encuentres',
      body: '¿Algún objetivo favorece a la de 1,0 m? Búscalo: cambia la profundidad del objetivo, el área del objetivo y la exposición, y toma la fila <em>Cociente</em> de la carrera más ajustada que encuentres, un cociente lo más cercano a 1 que logres.',
      decides:
        'Qué objetivo y qué exposición probar, y cuándo el cociente deja de acercarse a 1.',
      fields: [{ label: 'El cociente más cercano a 1 que encontraste' }],
    },
    'the-fixed-exposure': {
      title: 'Una exposición fija',
      body: 'Ambas instalaciones toman 100 s por visita.',
      prompt:
        '¿Por qué una exposición distinta puede cambiar qué instalación parece mejor?',
      options: [
        'Cada visita cuesta un tiempo muerto que la exposición no cambia, así que una exposición corta desperdicia una parte mayor en una instalación de tiempo muerto largo, y una exposición más profunda de lo que pide el objetivo desperdicia tiempo',
        'La exposición no importa: solo el espejo y el campo',
        'Una exposición más larga favorece siempre al telescopio mayor',
        'El detector se satura a los 100 s',
      ],
      hints: [
        'Compara los 28 s de tiempo muerto del telescopio de un metro con su visita de 100 s.',
      ],
      because:
        'El tiempo por apuntado es las visitas por (exposición más tiempo muerto); una exposición mucho más corta o más profunda de lo que pide el objetivo cambia esa mezcla. La comparación es función de la exposición.',
    },
  },
};

export const PROPOSE_AN_OBSERVATION_ES = {
  title: 'Propón una observación',
  subtitle:
    'Diseña un censo para un objetivo declarado, predice qué encontrará, compruébalo con el modelo y justifica el plan: muchos planes son correctos',
  objectives: [
    'Elegir una instalación, exposición, visitas, noches y umbral que cumplan una profundidad, un área y una fiabilidad declaradas, y decir qué encontrará el plan antes de comprobarlo',
    'Justificar la elección por lo que cede, y nombrar una alternativa que también cumpla el objetivo',
    'Decir qué deja fuera el modelo (agrupamiento, una población real, el tiempo) y qué le hace al intervalo del conteo',
  ],
  steps: {
    'the-brief': {
      title: 'El encargo',
      body: 'Tienes <strong>diez noches</strong>. Encuentra fuentes de la <em>clase aplanada</em> (conteos que crecen 0,4 dex por magnitud) hasta una profundidad de <strong>magnitud 22,5</strong>, sobre al menos <strong>100 grados cuadrados</strong>, con al menos un <strong>95 por ciento</strong> de las detecciones reales. Hay tres instalaciones: los telescopios Las Cumbres de 0,35 m y de 1,0 m y Rubin. Explora con el panel y propón después un plan.\n\nNo hay un único plan correcto. Se comprueba si tu plan cumple el objetivo y si lo que dices que alcanza coincide con él.',
    },
    'write-your-plan': {
      title: 'Escribe tu plan',
      body: 'A partir de lo que exploraste, escribe tu plan: la instalación, la exposición, las visitas apiladas, las noches (como máximo 10) y el umbral de detección. El panel no se muestra en este paso. Los pasos siguientes preguntan qué esperas que alcance el plan y luego lo muestran.',
      decides:
        'Qué instalación, exposición, apilado, noches y umbral comprometer.',
      fields: [
        {
          label:
            'Instalación, contada desde 1: 1 LCO 0,35 m, 2 LCO 1,0 m, 3 Rubin 8,4 m',
        },
        { label: 'Exposición por visita' },
        { label: 'Visitas apiladas' },
        { label: 'Noches' },
        { label: 'Umbral de detección (en sigma)' },
      ],
    },
    'predict-the-depth': {
      title: '¿Qué profundidad alcanzará?',
      body: 'La profundidad de un plan es la magnitud a la que se encuentra la mitad de las fuentes. El panel no se muestra en este paso.\n\nDa un intervalo en el que apostarías que cae la profundidad de tu plan.',
      unit: 'mag',
      prompt: 'La profundidad que alcanza mi plan estará entre',
    },
    'predict-the-density': {
      title: '¿Cuántas fuentes por grado cuadrado?',
      body: 'Las fuentes que encuentra un plan por grado cuadrado dependen de su profundidad y de su umbral. El panel no se muestra en este paso.\n\nDa un intervalo en el que apostarías que cae el número encontrado por grado cuadrado.',
      unit: 'fuentes por grado cuadrado',
      prompt: 'Las fuentes encontradas por grado cuadrado estarán entre',
    },
    'what-the-plan-reaches': {
      title: 'Lo que dice el modelo que alcanza tu plan',
      body: 'Pon el panel en el plan que escribiste: <strong>Instalación</strong>, <strong>Exposición</strong>, <strong>Visitas</strong>, <strong>Noches</strong> y <strong>Umbral</strong>. Pulsa <strong>Tomar la lectura</strong> junto a la profundidad y a las fuentes encontradas por grado cuadrado.',
      fields: [
        { label: 'Profundidad que da el panel', unit: 'mag' },
        {
          label: 'Fuentes por grado cuadrado que da el panel',
          unit: 'fuentes por grado cuadrado',
        },
      ],
    },
    'how-close-was-the-depth': {
      title: '¿Cayó la profundidad en tu intervalo?',
      body: 'Tu intervalo para la profundidad está junto a lo que dio el panel.',
      compare:
        'Pon tu intervalo junto a la profundidad del panel: ¿cayó dentro y, si no, de qué lado?',
      prompt:
        'Di en una frase qué dejaste fuera o contaste de más si la profundidad cayó fuera de tu intervalo, o en qué te apoyaste si cayó dentro.',
      rubric:
        'Crédito por decir si la profundidad cayó dentro del intervalo y, si no, de qué lado, y por nombrar una cosa en la que se apoyó la estimación o que omitió (la exposición y el apilado, el umbral, el seeing, que la profundidad es donde se encuentra la mitad de las fuentes). No se puntúa si la predicción estuvo cerca.',
      hints: [
        'Compara la profundidad del panel con los dos extremos de tu intervalo.',
      ],
    },
    'how-close-was-the-density': {
      title: '¿Cayó la densidad en tu intervalo?',
      body: 'Tu intervalo para las fuentes por grado cuadrado está junto a lo que dio el panel.',
      compare:
        'Pon tu intervalo junto al número del panel: ¿cayó dentro y, si no, por qué factor se equivocó?',
      prompt:
        'Di en una frase de qué depende el número que no tuviste en cuenta, o en qué te apoyaste si cayó dentro.',
      rubric:
        'Crédito por decir si el número cayó dentro del intervalo, por qué factor se equivocó si no, y por nombrar una cosa en la que se apoyó la estimación o que omitió (la profundidad, el umbral, los conteos de la clase, las detecciones falsas). No se puntúa si la predicción estuvo cerca.',
      hints: [
        'Compara el número del panel con los dos extremos de tu intervalo, como un factor.',
      ],
    },
    'justify-the-plan': {
      title: '¿Por qué este plan?',
      body: 'Un plan es un conjunto de compromisos. Di a qué renuncia el tuyo.',
      prompt:
        '¿Por qué este plan? Di a qué renunciaste y nombra un plan distinto que también habría cumplido el objetivo y por qué no lo elegiste.',
      rubric:
        'Crédito por nombrar un compromiso real (profundidad frente a área, umbral frente a falsos positivos, tiempo muerto frente a exposición), por un segundo plan que sí cumpla el objetivo (por ejemplo otra instalación) y por decir qué deja fuera el modelo (agrupamiento, una población real, el tiempo). Cualquier plan que la pantalla aceptó es una respuesta válida; no califique la elección, califique el razonamiento.',
      rubricCriteria: [
        {
          name: 'El plan cumple el objetivo',
          levels: [
            {
              label: 'Completo',
              text: 'El plan propuesto fue aceptado: viable y coherente.',
            },
            {
              label: 'Aún no',
              text: 'El plan no fue aceptado, o no se introdujo ninguno.',
            },
          ],
        },
        {
          name: 'Nombra el compromiso',
          levels: [
            {
              label: 'Completo',
              text: 'Dice a qué renuncia el plan y por qué valió la pena.',
            },
            { label: 'Aún no', text: 'Repite el plan sin un compromiso.' },
          ],
        },
        {
          name: 'Un plan válido distinto',
          levels: [
            {
              label: 'Completo',
              text: 'Nombra una alternativa que también cumple el objetivo.',
            },
            {
              label: 'Aún no',
              text: 'No nombra ninguna, o una que no cumple el objetivo.',
            },
          ],
        },
        {
          name: 'Lo que deja fuera el modelo',
          levels: [
            {
              label: 'Completo',
              text: 'Dice qué no incluye el intervalo del conteo (agrupamiento, una población real, el tiempo).',
            },
            {
              label: 'Aún no',
              text: 'Trata el intervalo como toda la incertidumbre.',
            },
          ],
        },
      ],
      hints: [
        'Dos planes en instalaciones distintas pueden cumplir este objetivo.',
      ],
    },
    'two-valid-plans': {
      title: 'Muchos planes, un objetivo',
      body: 'Instalaciones, exposiciones y apilados distintos pueden cumplir este objetivo; un umbral más bajo profundiza cada uno pero puede incumplir la fiabilidad. La pantalla juzga la viabilidad y la coherencia, nunca una respuesta única. El intervalo del conteo es solo de Poisson: un censo real dispersa más, por el agrupamiento y porque la población real difiere de una clase declarada.',
    },
  },
};

export const PROPOSE_AN_OBSERVATION_DEEPER_ES = {
  steps: {
    'a-second-plan': {
      title: 'Un segundo plan',
      body: 'Propón ahora un segundo plan que también cumpla el objetivo, en una instalación distinta de la primera. Pruébalo en el panel antes de escribirlo.',
      decides: 'Qué instalación distinta, y qué exposición y apilado necesita.',
      fields: [
        {
          label:
            'Instalación, contada desde 1: 1 LCO 0,35 m, 2 LCO 1,0 m, 3 Rubin 8,4 m',
        },
        { label: 'Exposición por visita' },
        { label: 'Visitas apiladas' },
        { label: 'Noches' },
        { label: 'Umbral de detección (en sigma)' },
        { label: 'Profundidad que alcanza tu plan (se encuentra la mitad)' },
        { label: 'Fuentes que encuentra tu plan por grado cuadrado' },
      ],
    },
    'compare-and-trade': {
      title: 'Compara tus dos planes y cede algo',
      body: 'Ambos planes cumplen el objetivo. En el panel, toma el mejor de los dos y baja su <strong>Umbral</strong> un sigma: alcanza más profundidad y una parte mayor de sus detecciones es falsa. Lee qué gana en profundidad y qué cuesta en fiabilidad.',
      decides:
        'Qué plan defender, y cuánta fiabilidad ceder por profundidad, si alguna.',
      prompt:
        '¿Cuál de tus planes propondrías a un comité de asignación de tiempo, qué gana y qué pierde al bajar el umbral y qué te haría cambiar de opinión?',
      rubric:
        'Crédito por elegir con un criterio declarado (robustez frente al tiempo, tiempo usado, margen sobre la profundidad, fiabilidad), por decir tanto la profundidad que se gana como la fiabilidad que se pierde al bajar el umbral y por nombrar algo que cambiaría la elección. Ningún plan es la respuesta.',
    },
    'what-the-interval-misses': {
      title: 'Lo que pierde el intervalo',
      body: 'El panel da un conteo con un intervalo de Poisson.',
      prompt:
        '¿Qué efecto hace que el conteo de un censo real disperse más que ese intervalo?',
      options: [
        'El agrupamiento y la varianza cósmica: las fuentes no se reparten de forma independiente, así que el conteo en un campo varía más que Poisson',
        'La forma del espejo del telescopio',
        'El tiempo de exposición',
        'El número de visitas',
      ],
      hints: ['Piensa en qué supone Poisson sobre dónde están las fuentes.'],
      because:
        'Un conteo de Poisson supone que las fuentes caen de forma independiente. Las fuentes reales se agrupan, así que la varianza entre campos es mayor, y un censo debe dar su intervalo con eso incluido.',
    },
  },
};
