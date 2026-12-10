export const PLANNING_A_TRANSIT_CAMPAIGN_ES = {
  title: 'Planificar una campaña de tránsitos',
  subtitle:
    'Un planeta con una efeméride conocida, un observatorio, diez noches y el tiempo: qué tránsitos pueden captarse enteros y qué deja el cielo',
  objectives: [
    'Decir que una campaña de tránsitos necesita un tránsito entero y una línea base a cada lado dentro de la ventana de la noche, y hallar las noches que cumplen a partir de una efeméride',
    'Decir que el tiempo se lleva noches al azar y que un plan declara un recuento esperado, no una promesa',
    'Decir que una cadencia pensada para hallar un periodo no es una secuencia de tránsito',
    'Decir que un objetivo que está arriba demasiado poco tiempo no puede planificarse, y qué hace una efeméride que envejece a la línea base',
  ],
  steps: {
    'what-a-campaign-needs': {
      title: 'Qué necesita una campaña',
      body: 'Un planeta de periodo conocido transita en momentos que puedes predecir, así que la pregunta no es <em>si</em> mirar sino <em>cuándo puede captarse entero</em>. Supón que un planeta transita cada <strong>2 días</strong>, que el primer tránsito está centrado <strong>1,0 hora después de la medianoche local</strong> de la primera noche, y que un tránsito dura <strong>2,8 horas</strong>. Para medir su profundidad quieres una hora de línea base a cada lado, así que <strong>4,8 horas</strong> seguidas de objetivo, cielo oscuro y buen tiempo.\n             \n\nEl panel es el planificador de ventanas de observación para un telescopio de Cerro Tololo y un objetivo austral. Cada noche muestra la ventana en que el objetivo está arriba y el cielo oscuro, en horas desde la medianoche local, y qué noches se llevó el tiempo (un sorteo sintético, elegido con <em>Sorteo del tiempo</em>). No marca los tránsitos del planeta: esos los colocas tú a partir de la efeméride. Las visitas que también planea, y su control <em>Período verdadero</em>, son para buscar un periodo que nadie conoce; esta investigación usa solo las ventanas y el tiempo.',
    },
    'mark-the-transit-nights': {
      title: 'Marca las noches de tránsito',
      body: 'La efeméride: un tránsito cada 2 días, el primero centrado 1,0 hora después de la medianoche local de la noche 1, con una duración de 2,8 horas y una hora de línea base a cada lado. El panel da la ventana de cada noche en las filas <em>Noche</em>, en horas desde la medianoche local. Calcula cuándo cae el tránsito en cada una de las diez noches y anota las noches en que el tránsito entero y su línea base caben dentro de la ventana de esa noche, sin contar el tiempo. Escribe los números de noche separados por comas. El control <em>Período verdadero</em> (0,8 días) y la <em>Separación de las visitas</em> no son el periodo del planeta, de 2 días: déjalos como están.',
      fields: [
        { label: 'Noches con un tránsito entero y línea base' },
        { label: 'Cuántas noches anotaste' },
      ],
    },
    'run-the-weather-draws': {
      title: 'Ejecuta los sorteos del tiempo',
      body: 'El tiempo se lleva noches enteras al azar. Pon el <em>Sorteo del tiempo</em> en 0 y mira las filas <em>Noche</em> de las noches que anotaste: una noche con visitas hechas está despejada, y una con visitas perdidas por el tiempo no. Cuenta cuántas de tus noches están despejadas y escríbelo para el sorteo 0. Luego pon el sorteo en 1, en 2 y así hasta 9, y escribe el recuento cada vez. Deja los demás ajustes como están. El panel calcula la media de tus diez recuentos.',
      fields: [
        { label: 'Tus noches despejadas, sorteo 0' },
        { label: 'Tus noches despejadas, sorteo 1' },
        { label: 'Tus noches despejadas, sorteo 2' },
        { label: 'Tus noches despejadas, sorteo 3' },
        { label: 'Tus noches despejadas, sorteo 4' },
        { label: 'Tus noches despejadas, sorteo 5' },
        { label: 'Tus noches despejadas, sorteo 6' },
        { label: 'Tus noches despejadas, sorteo 7' },
        { label: 'Tus noches despejadas, sorteo 8' },
        { label: 'Tus noches despejadas, sorteo 9' },
        { label: 'Media de tus diez recuentos' },
      ],
    },
    'the-other-target': {
      title: 'Un objetivo del norte',
      body: 'Cambia el objetivo al <strong>del norte</strong> (el segundo). Desde el mismo telescopio su ventana de la primera noche es de solo 1,2 horas, de 4,3 horas antes de la medianoche local a 3,2 antes.',
      prompt: '¿Qué le hace eso a la campaña?',
      options: [
        'La termina: un tránsito con su línea base necesita 4,8 horas y el objetivo está arriba 1,2, así que no puede captarse ningún tránsito entero desde este observatorio',
        'Reduce a la mitad el número de tránsitos, porque la ventana es más corta',
        'Nada: un tránsito dura 2,8 horas, y la ventana solo necesita ser de esa duración',
        'Ayuda: una ventana corta significa menos mal tiempo',
      ],
      hints: [
        'Compara 4,8 horas de objetivo con la ventana que muestra el panel.',
      ],
      because:
        'Una ventana más corta que el tránsito más la línea base no puede contener uno, por muchas noches que haya. Es lo primero que hay que comprobar en un plan, antes del tiempo o la cadencia: el objetivo tiene que estar arriba el tiempo suficiente. Otro observatorio, o una época del año en que el objetivo esté más alto, es el remedio.',
      misconceptions: [
        {
          say: 'No es una fracción de los tránsitos: ninguna noche tiene una ventana suficiente, así que el recuento es cero.',
        },
        {
          say: 'La línea base importa: sin tiempo a cada lado no puede medirse la profundidad frente a una estrella plana, así que la ventana necesita el tránsito y la línea base.',
        },
      ],
    },
    'visits-are-not-a-transit': {
      title: 'Las visitas no son un tránsito',
      body: 'El panel también planea <em>Visitas por noche</em>, tres visitas cortas separadas una hora y media: una cadencia pensada para hallar un periodo desconocido sin dejarse engañar por alias. Ese periodo es su propio control <em>Período verdadero</em>, no los 2 días de este planeta.',
      prompt: '¿Qué muestreo quiere en cambio un tránsito conocido?',
      options: [
        'Una secuencia continua desde una hora antes del ingreso previsto hasta una hora después del egreso, porque la forma de la caída es la medida',
        'Las mismas tres visitas por noche, porque una cadencia que halla un periodo halla un tránsito',
        'Una visita en el mínimo previsto del tránsito',
        'Una visita cada noche durante las diez noches',
      ],
      hints: [
        'Un tránsito es una forma en el tiempo. ¿Qué ve de ella una visita cada hora y media?',
      ],
      because:
        'Un tránsito dura menos de tres horas, y tres visitas repartidas en cuatro horas y media lo muestrearían en tres puntos. La secuencia que mide una profundidad, una duración y un instante de mitad de tránsito es continua a lo largo del suceso con línea base a ambos lados. La cadencia del plan es para otra pregunta.',
      misconceptions: [
        {
          say: 'Esa cadencia distingue un periodo de sus alias cuando el periodo se desconoce; con una efeméride conocida la pregunta es otra.',
        },
        {
          say: 'Un solo punto no puede dar una profundidad frente a una línea base ni una duración, y un error en la efeméride lo pondría fuera de la caída.',
        },
      ],
    },
    'the-campaign-in-one-line': {
      title: 'La campaña en una línea',
      body: 'Una campaña de tránsitos es la intersección de tres cosas: la <strong>efeméride</strong> (cuándo están los tránsitos), la <strong>ventana</strong> (cuándo está el objetivo arriba en un cielo oscuro, el tiempo suficiente para el tránsito y su línea base) y el <strong>tiempo</strong> (que se lleva noches al azar). La respuesta es una lista de noches y un número esperado de tránsitos enteros, con las suposiciones del plan: la efeméride es exacta, la línea base es de una hora, el tiempo es la fracción declarada. Tus diez sorteos dieron un recuento que cambiaba de un sorteo a otro; el plan declara dónde está centrado.\n             \n\nLos pasos más profundos comparan el recuento esperado con tu tabla, ensanchan el tiempo y ponen un número a lo que hace una efeméride que se equivoca poco a poco a la línea base.',
    },
  },
};

export const PLANNING_A_TRANSIT_CAMPAIGN_DEEPER_ES = {
  steps: {
    'the-share-of-the-night': {
      title: 'La parte de la noche',
      body: 'Un tránsito con su línea base ocupa 4,8 horas. Toma la ventana de la primera noche de la fila <em>Noche 1</em> del panel (se abre y se cierra en horas desde la medianoche local).',
      prompt: 'La parte de la ventana de la noche que usa un tránsito',
      hints: [
        'La ventana es el tiempo entre su apertura y su cierre. Divide 4,8 horas entre ella y exprésalo como porcentaje.',
      ],
      worked:
        '4,8 / 8,81 = 0,545: más de la mitad de la ventana. Un tránsito centrado una hora fuera del medio de la noche aún cabe; uno que cae a más de unas 2 horas del medio de la ventana no.',
      feedback: {
        close:
          'Casi. Divide 4,8 entre la longitud de la ventana y multiplica por 100.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: es cerca de la mitad de la ventana.',
        off: '4,8 dividido entre la ventana, como porcentaje.',
      },
    },
    'the-expected-count': {
      title: 'El recuento esperado',
      body: 'Toma el número de noches que anotaste y el ajuste <em>Noches despejadas</em> del panel, la probabilidad de que una noche esté despejada. Luego pon el resultado junto a la media de tus diez sorteos.',
      prompt: 'El número esperado de tránsitos enteros captados',
      hints: [
        'Multiplica el número de noches que anotaste por la probabilidad de que una noche esté despejada.',
      ],
      worked:
        '5 × 0,6 = 3,0. Los diez sorteos promedian 3,1: cerca de la esperanza pero no igual, porque diez sorteos son una muestra pequeña de un tiempo aleatorio. La esperanza es la afirmación del plan, y una campaña real puede caer en cualquier punto de 0 a 5.',
      feedback: {
        close:
          'Casi. Multiplica tu número de noches por la probabilidad de que una noche esté despejada.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: el recuento esperado está entre 0 y tu número de noches.',
        off: 'El número de noches que anotaste por la probabilidad de que una noche esté despejada.',
      },
    },
    'clumped-weather': {
      title: 'Un tiempo que se agrupa',
      body: 'Pon la <em>Persistencia del tiempo</em> en 0,9, de modo que a una noche despejada le siga con más probabilidad otra despejada, y a una nublada otra nublada, y deja todo lo demás como estaba. Ejecuta de nuevo los sorteos de 0 a 9 y cuenta, en cada uno, cuántas de tus noches están despejadas. Escribe el recuento más bajo, el más alto y la media de los diez. Compáralos con tu primera tabla, que se hizo con 0,5.',
      fields: [
        { label: 'Recuento más bajo de los diez sorteos' },
        { label: 'Recuento más alto de los diez sorteos' },
        { label: 'Media de los diez sorteos' },
      ],
    },
    'a-count-is-not-a-promise': {
      title: 'Por qué un plan declara un recuento esperado',
      body: 'Dos tablas de diez sorteos: una con el tiempo que se asienta deprisa, otra con el tiempo que se agrupa. Las dos están centradas cerca del mismo recuento.',
      prompt:
        '¿Por qué un plan declara un recuento esperado y no el número de tránsitos que captará?',
      options: [
        'El tiempo es un sorteo aleatorio: una campaña puede caer en cualquier punto entre ninguna de las noches y todas, más ampliamente si el tiempo se agrupa, y solo puede declararse el centro de muchas campañas',
        'La efeméride nunca se conoce lo bastante bien para decir qué noches contienen un tránsito',
        'Diez sorteos son pocos: con suficientes sorteos cada campaña daría el recuento esperado',
        'El recuento esperado es el número de noches que estarán despejadas',
      ],
      hints: [
        'Compara los recuentos más bajo y más alto de tus dos tablas con sus medias.',
      ],
      because:
        'El recuento de una campaña es una tirada del tiempo, y una tabla de sorteos muestra cuánto puede alejarse una tirada del centro, más cuando el tiempo agrupado se lleva varias noches juntas. Un plan dice por tanto qué espera y cuánto podría alejarse una campaña de eso, no qué captará.',
      misconceptions: [
        {
          say: 'Más sorteos asientan su promedio cerca de la esperanza, pero la campaña real es un solo sorteo, y uno solo puede caer lejos de ella.',
        },
        {
          say: 'La esperanza es un promedio sobre muchos tiempos posibles. Ni siquiera tiene por qué ser un número entero, y ninguna campaña la obtiene.',
        },
      ],
    },
    'the-ephemeris-grows-old': {
      title: 'Una efeméride que envejece',
      body: 'El periodo se conoce solo con 0,001 días, y el último tránsito medido está 30 ciclos antes del que planeas. El error en el instante de mitad de tránsito crece con el número de ciclos.',
      prompt: 'La incertidumbre en el instante previsto de mitad de tránsito',
      hints: [
        'Multiplica la incertidumbre del periodo por el número de ciclos, y luego por 24 horas.',
      ],
      worked:
        '30 × 0,001 d = 0,03 d = 0,72 h. La hora de línea base lo cubre, pero tras unos 60 ciclos la incertidumbre llega a 1,44 horas y hay que ensanchar la línea base o volver a medir la efeméride.',
      feedback: {
        close: 'Casi. 30 ciclos por 0,001 días, convertido a horas.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: es una fracción de hora.',
        off: '30 × 0,001 × 24.',
      },
    },
  },
};
