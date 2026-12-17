export const TWO_CLUSTERS_TWO_AGES_ES = {
  title: 'Dos cúmulos, dos edades',
  subtitle:
    'Ajusta una edad y una distancia a dos cúmulos de estrellas, mira cuánto se mueve cada una al cambiar la metalicidad que supones y aprende por qué la diferencia de dos edades es más estable que cada una',
  objectives: [
    'Decir cuál de dos cúmulos es más viejo por dónde sus estrellas dejan la secuencia principal',
    'Decir que una estrella al doble de distancia se ve cuatro veces más débil, y que el módulo de distancia es el mismo desplazamiento para todas las estrellas de un cúmulo',
    'Leer la edad y la distancia que da un ajuste de isócronas, con el intervalo que declara',
    'Decir que el intervalo depende de la metalicidad y el enrojecimiento supuestos, y que cambiar la metalicidad mueve la edad muchas veces su ancho',
    'Decir qué significa una metalicidad de −0,5, y que las mismas estrellas dan otra edad y otra distancia cuando se supone otra metalicidad',
    'Decir por qué la diferencia entre las edades de dos cúmulos, ajustados igual, es más estable que cada edad',
    'Decir qué estrellas siguen en la secuencia principal en una población muy vieja, y qué deja fuera esta investigación',
  ],
  steps: {
    'two-clusters': {
      title: 'Dos cúmulos',
      body: 'Un cúmulo estelar es de unos cientos a un millón de estrellas nacidas juntas, así que tienen una sola edad y están a una sola distancia. El panel muestra dos cúmulos, <strong>A</strong> y <strong>B</strong>, como los <strong>diagramas color–magnitud</strong> de sus estrellas: cada punto es una estrella, más roja a la derecha, más brillante arriba. Las estrellas están sobre una curva, la <strong>secuencia principal</strong>, que termina donde las estrellas de una masa han gastado el hidrógeno de su núcleo: el <strong>punto de giro</strong>.\n\nLos cúmulos son <strong>sintéticos</strong>: los hizo un modelo de estrellas de una edad conocida, así que la respuesta se puede comprobar. El panel ajusta una <strong>isocrona</strong> (la curva de las estrellas de una edad) a las estrellas y da la edad y la distancia. Nunca ajusta la metalicidad: la indicas tú, y el panel lo dice.',
    },
    'which-is-older': {
      title: '¿Cuál cúmulo es más viejo?',
      body: 'Mira el punto de giro del cúmulo A en el panel (donde las estrellas se separan de la secuencia principal recta hacia las gigantes rojas), y luego elige el cúmulo B en el panel y compara.',
      prompt: 'El cúmulo más viejo es aquel cuyo punto de giro es&hellip;',
      options: [
        'Más débil y más rojo, porque solo sus estrellas de menor masa siguen en la secuencia principal',
        'Más brillante y más azul, porque las estrellas viejas son más calientes',
        'El mismo: el punto de giro no depende de la edad',
        'No medible en un diagrama, solo en un espectro',
      ],
      hints: [
        'Las estrellas masivas son brillantes y azules, y gastan antes su hidrógeno. ¿Qué estrellas quedan en la secuencia principal de un cúmulo viejo?',
      ],
      because:
        'Una estrella deja la secuencia principal cuando se acaba el hidrógeno de su núcleo, y una estrella masiva lo hace antes. En un cúmulo viejo las estrellas masivas, brillantes y azules ya se han ido; el punto de giro está en una masa menor, así que es más débil y más rojo. Por eso un diagrama color–magnitud lee una edad.',
    },
    'which-way-the-stars-move': {
      title: 'En qué sentido mueve la distancia a las estrellas',
      body: 'Una estrella al doble de distancia se ve cuatro veces más débil. Las estrellas de un cúmulo están todas a una distancia, así que todas se ven más débiles de lo que son en el mismo número de magnitudes. La curva del modelo que ajusta el panel está dibujada en magnitud <em>absoluta</em>, lo brillante que se vería una estrella desde 10 parsecs. El <strong>módulo de distancia</strong> es el desplazamiento que alinea la curva con las estrellas.\n\nEste cúmulo está muy por encima de 10 parsecs. Quita el desplazamiento en sentido contrario: úsalo para poner las estrellas del cúmulo en la escala del modelo.',
      prompt:
        'Cuando se aplica el módulo de distancia para llevar las estrellas a 10 parsecs, cada estrella se mueve&hellip;',
      options: [
        'hacia abajo en el diagrama, más débil, cada estrella en el mismo número de magnitudes',
        'hacia arriba en el diagrama, más brillante, cada estrella en el mismo número de magnitudes',
        'hacia arriba en el diagrama, las estrellas débiles más que las brillantes',
        'hacia un lado, a otro color, porque la distancia enrojece una estrella',
      ],
      misconceptions: [
        {
          say: 'Acercar una estrella la hace verse más brillante, no más débil. El cúmulo está mucho más lejos que 10 parsecs, así que el desplazamiento sube todas las estrellas.',
        },
        {
          say: 'Una distancia atenúa todas las estrellas por el mismo factor, así que son las mismas magnitudes para una estrella débil que para una brillante.',
        },
      ],
      hints: [
        '¿Cuál se vería más brillante: la misma estrella a 10 parsecs, o a la distancia del cúmulo?',
      ],
      because:
        'Hacia arriba, cada estrella en la misma cantidad. A la distancia del cúmulo todas las estrellas están atenuadas por el mismo factor, que es el mismo desplazamiento en magnitudes sea cual sea su brillo, así que llevar el cúmulo a 10 parsecs sube todas sus estrellas a la vez y la curva del modelo se alinea con ellas. El paso siguiente lee ese desplazamiento del ajuste. La distancia no cambia el color de una estrella; el polvo entre nosotros y el cúmulo sí, y el ajuste declara lo que supone sobre él.',
    },
    'fit-a': {
      title: 'Ajusta el cúmulo A',
      body: 'Con el cúmulo A elegido y la metalicidad supuesta en −0,25 (los valores con que se abre el panel), lee la <strong>edad</strong> ajustada en gigaaños y el <strong>módulo de distancia</strong> en magnitudes. La curva naranja es la mejor isocrona; el intervalo es de un sigma.',
      fields: [
        { label: 'Edad del cúmulo A' },
        { label: 'Módulo de distancia' },
      ],
    },
    'fit-b': {
      title: 'Ajusta el cúmulo B',
      body: 'Elige el cúmulo B en el panel, con la misma metalicidad, y lee su edad y su módulo de distancia.',
      fields: [
        { label: 'Edad del cúmulo B' },
        { label: 'Módulo de distancia' },
      ],
    },
    'how-much-older': {
      title: '¿Cuánto más viejo?',
      body: 'Las dos edades salieron del mismo ajuste con los mismos supuestos. Réstalas.',
      fields: [{ label: 'Edad de B menos edad de A' }],
    },
    'what-the-interval-says': {
      title: 'Lo que dice el intervalo',
      body: 'El panel da cada edad con un intervalo de un sigma, de unos ±0,03 Gyr para A. Activa <em>Mostrar la verdad</em> para A: la edad con que se generó es 2,00 Gyr, y el intervalo va de 2,00 a 2,05.',
      prompt: '¿Qué afirma ese intervalo?',
      options: [
        'Cuánto se dispersaría la edad ajustada si se generara otra vez un cúmulo del mismo tipo y se ajustara igual, con todos los supuestos ciertos; unos dos de cada tres intervalos así contienen la edad verdadera',
        'Que la edad del cúmulo está seguro dentro de él',
        'Que la metalicidad se conoce con esa precisión',
        'Que los modelos de isócronas son exactos',
      ],
      misconceptions: [
        {
          say: 'Un intervalo de un sigma contiene la verdad unas dos de cada tres veces (0,67 y 0,60 para la edad y la distancia en cien cúmulos generados), y aquí por poco la pierde: 2,00 frente a 2,00 a 2,05. Eso es lo que significa un sigma.',
        },
        {
          say: 'La metalicidad no está en el intervalo: se fijó, no se ajustó. Los pasos siguientes la cambian.',
        },
      ],
      hints: [
        'El panel puede generar otra vez el mismo cúmulo y ajustarlo: lo hizo cien veces para comprobar este intervalo.',
      ],
      because:
        'El intervalo sale de cómo sube el estadístico del ajuste cuando la edad se aleja de su mejor valor, con todo lo demás fijo y verdadero. En cien cúmulos sintéticos con todos los supuestos ciertos contuvo la edad verdadera el 67 por ciento de las veces y la distancia verdadera el 60 por ciento, dentro de la banda fijada antes de la comprobación (56 a 80 por ciento). No dice nada de supuestos que sean falsos.',
    },
    'what-fe-h-means': {
      title: 'Qué significa menos un medio',
      body: 'El panel nunca ajusta la metalicidad: se la indicas tú, y ofrece tres valores, &minus;0,50, &minus;0,25 y 0. La medida es <strong>[Fe/H]</strong>: el logaritmo de la razón entre el hierro y el hidrógeno de una estrella, menos lo mismo para el Sol. El Sol es 0, y una estrella con una décima del hierro del Sol es &minus;1.',
      prompt: 'Un cúmulo al que se supone [Fe/H] = −0,5 tiene…',
      options: [
        'cerca de un tercio del hierro del Sol respecto a su hidrógeno',
        'la mitad del hierro del Sol respecto a su hidrógeno',
        'cerca de una décima del hierro del Sol respecto a su hidrógeno',
        'la mitad de la masa del Sol',
      ],
      misconceptions: [
        {
          say: 'La escala es logarítmica: −0,5 dex es un factor de 10^0,5, cerca de 3,2, no 2.',
        },
        {
          say: '[Fe/H] es una composición y no dice nada de la masa de una estrella ni de un cúmulo.',
        },
      ],
      hints: ['10 elevado a −0,5 es 1 entre la raíz cuadrada de 10.'],
      because:
        '10^(−0,5) = 0,316: cerca de un tercio de la razón hierro-hidrógeno del Sol. Un menos un medio no es la mitad; es un factor de 3,2 por debajo. La escala es logarítmica porque las estrellas abarcan varios factores de diez.',
    },
    'predict-the-metallicity': {
      title: 'Un supuesto distinto',
      body: 'Las estrellas del panel no cambiarán. Solo cambiará la metalicidad que le dices al ajuste que suponga: de los &minus;0,25 con que se abre a &minus;0,50, un cúmulo más pobre en metales, y luego a 0, la del Sol. Comprométete antes de probarlo.',
      prompt:
        'Si se supone que las estrellas son más pobres en metales, el ajuste dará al cúmulo A…',
      options: [
        'una edad menor, y B seguirá siendo el cúmulo más viejo',
        'una edad mayor, y B seguirá siendo el cúmulo más viejo',
        'una edad mayor, y A pasará a ser el cúmulo más viejo',
        'la misma edad: las estrellas no cambiaron',
      ],
      misconceptions: [
        {
          say: 'Las estrellas no cambiaron, pero el ajuste las compara con el modelo de la metalicidad que indicas, y ese modelo sí cambia.',
        },
        {
          say: 'Un supuesto que comparten los dos ajustes mueve ambas edades igual, así que cuál cúmulo es más viejo no se invierte tan fácilmente.',
        },
      ],
      hints: [
        'Una estrella pobre en metales de una masa dada es más caliente y más brillante que una rica en metales. ¿De qué estrellas debe estar hecho el punto de giro para quedar donde está?',
      ],
      because:
        'Una edad mayor, y B sigue siendo el más viejo. Un modelo pobre en metales, de cualquier masa, es más caliente y más brillante, así que para igualar el punto de giro donde lo tienen las estrellas estas deben ser de menor masa, y una estrella de menor masa tarda más en dejar la secuencia principal: el cúmulo debe ser más viejo. El supuesto no cambia las estrellas; lo que cambia es el modelo con que se comparan. Ambos cúmulos se mueven igual, así que su orden se mantiene. La distancia también se mueve, y la lees a continuación.',
    },
    'ages-at-two-assumptions': {
      title: 'Las mismas estrellas, dos supuestos',
      body: 'Elige el cúmulo <strong>A</strong> y pon la metalicidad supuesta en <strong>&minus;0,50</strong>. Toma su edad y su distancia del panel, y haz lo mismo con <strong>0</strong>. Luego toma la edad del cúmulo <strong>B</strong> con cada uno de los dos valores. Las estrellas no cambian; solo cambia el supuesto.',
      fields: [
        { label: 'Cúmulo A con [Fe/H] −0,50: edad (Gyr)' },
        { label: 'Cúmulo A con [Fe/H] −0,50: distancia (pc)' },
        { label: 'Cúmulo A con [Fe/H] 0: edad (Gyr)' },
        { label: 'Cúmulo A con [Fe/H] 0: distancia (pc)' },
        { label: 'Cúmulo B con [Fe/H] −0,50: edad (Gyr)' },
        { label: 'Cúmulo B con [Fe/H] 0: edad (Gyr)' },
      ],
    },
    'what-a-fit-gives': {
      title: 'Lo que da un ajuste',
      body: 'La edad y la distancia de un cúmulo, en este panel, son los mejores valores de dos números dado todo lo demás que supusiste: la <strong>metalicidad</strong>, el enrojecimiento por polvo, que las estrellas son simples y que el modelo de los errores de su brillo es correcto. El intervalo dice cuán bien fijan las estrellas los dos números <em>con esos supuestos</em>. Una edad merece citarse con ellos.',
    },
  },
};

export const TWO_CLUSTERS_TWO_AGES_DEEPER_ES = {
  steps: {
    'shift-or-interval': {
      title: 'Cambio o intervalo',
      body: 'Moviste la metalicidad supuesta 0,25 dex en cada sentido desde el valor con que se abre el panel, y la edad de A se movió con ella. Compara el tamaño de cada cambio con el ancho del intervalo que da el panel para A con &minus;0,25.',
      prompt: '¿Con qué debe citarse la edad de un cúmulo?',
      options: [
        'Solo con el intervalo: es la incertidumbre del ajuste',
        'Con la metalicidad que se supuso y el cambio que produce una variación plausible de ella, que aquí es muchas veces el intervalo',
        'Con nada: la edad es la edad',
        'Con un intervalo mayor, hecho multiplicando por diez el ajustado',
      ],
      misconceptions: [
        {
          say: 'El intervalo mantiene fija la metalicidad. Un cambio de 0,25 dex mueve la edad de diez a veinticuatro anchos de intervalo, así que el intervalo solo subestima cuán bien se conoce la edad.',
        },
        {
          say: 'Un factor no es una medición. La afirmación honesta es el supuesto y lo que hace, que el panel te deja ver.',
        },
      ],
      hints: [
        'Resta la edad con −0,25 a cada una de tus dos edades, y compara el resultado con el ancho del intervalo.',
      ],
      because:
        'El intervalo del ajuste depende de la metalicidad, así que no puede incluirla. Mover el supuesto 0,25 dex movió la edad de A 1,3 Gyr en un sentido y 0,55 Gyr en el otro, frente a un intervalo de unos 0,05 Gyr de ancho. La edad que sale es la edad con esa metalicidad, y citarla con su supuesto (y el cambio que produce un intervalo plausible de metalicidad) es lo que permite al lector sopesarla. El registro del panel dice lo supuesto por esto.',
    },
    'the-difference-at-zero': {
      title: 'La diferencia con la metalicidad del Sol',
      body: 'Tomaste las edades de ambos cúmulos con [Fe/H] 0. Con &minus;0,25 la resta de «¿Cuánto más viejo?» dio 1,14 Gyr.',
      prompt: 'La edad de B menos la edad de A con 0, en gigaaños',
      hints: ['Resta las dos edades que tomaste con 0.'],
      worked:
        '2,242 − 1,466 = 0,78 Gyr. El orden nunca cambió, B más viejo, pero el tamaño de la diferencia sí: 1,14 con −0,25 y 0,78 con 0. La diferencia es más estable que las edades, no exacta.',
      feedback: {
        close: 'Casi. Resta la edad de A a la de B, ambas con 0.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: las dos edades difieren en menos de un gigaaño.',
        off: 'La edad de B con 0 menos la edad de A con 0.',
      },
    },
    'which-is-steadier': {
      title: '¿Cuál es más estable?',
      body: 'Pon lado a lado las edades que tomaste para A y para B con las metalicidades que probaste, con la diferencia entre ellas en cada una.',
      prompt: '¿Qué dice eso?',
      options: [
        'Que cuál cúmulo es más viejo es más estable frente a la metalicidad supuesta que cuán viejo es cada uno, cuando ambos se ajustan igual',
        'Que los cúmulos no tienen edad',
        'Que la metalicidad puede leerse de la diferencia',
        'Que el ajuste falla siempre que se cambia la metalicidad',
      ],
      misconceptions: [
        {
          say: 'Cada cúmulo tiene una edad. Lo que cambia es lo que un ajuste puede decir de ella cuando un número que no se le dio es falso.',
        },
        {
          say: 'Aquí la metalicidad nunca se ajusta; se probó ajustarla también por separado y sus intervalos no cubrieron la verdad, así que no se ofrece.',
        },
      ],
      hints: ['Mira cuál cúmulo es más viejo con cada valor que probaste.'],
      because:
        'Un error compartido por dos ajustes, como una metalicidad falsa para ambos, desplaza ambas edades igual, así que su orden sobrevive y parte de su diferencia también. Una afirmación de cuál es más viejo, o de cuánto aproximadamente, es más estable que cada edad. Es más estable, no segura: una metalicidad distinta entre los cúmulos no se cancelaría.',
    },
    'predict-the-binaries': {
      title: '¿Avisará el intervalo?',
      body: 'Los cúmulos reales tienen estrellas binarias, cuyas dos estrellas suman su luz y quedan sobre la secuencia principal. El modelo del ajuste <em>no</em> tiene binarias. Le darás al cúmulo A un 30 por ciento de ellas y activarás la verdad, que muestra la distancia con que se generó el cúmulo. Comprométete primero.',
      prompt:
        'Con las binarias añadidas, el intervalo de la distancia ajustada…',
      options: [
        'se ensanchará lo bastante para contener la distancia verdadera, porque el ajuste ve que algo va mal',
        'seguirá estrecho y no contendrá la distancia verdadera, porque el modelo no puede ver lo que omite',
        'no se moverá, porque las binarias no cambian el ajuste',
        'se encogerá, porque hay más estrellas que ajustar',
      ],
      misconceptions: [
        {
          say: 'Un intervalo mide cómo sube el estadístico en torno a su mejor valor dentro del modelo. Un modelo sin binarias no tiene nada que pueda subir cuando hay binarias.',
        },
        {
          say: 'Sí lo cambian: la mejor isocrona sube con la luz de las segundas estrellas.',
        },
      ],
      hints: ['¿Qué sabe el intervalo de las binarias?'],
      because:
        'Seguirá estrecho y no contendrá la distancia verdadera. Un intervalo es una afirmación dentro de un modelo; cuando las estrellas vienen de algo que el modelo omite, el ajuste da un número y un intervalo estrecho y nada avisa. Lo lees a continuación.',
    },
    'add-binaries': {
      title: 'Añade estrellas binarias',
      body: 'Elige el cúmulo A con [Fe/H] &minus;0,25, pon <em>Estrellas binarias</em> en 30 por ciento, activa <em>Mostrar la verdad</em> y lee el módulo de distancia que da el ajuste y cuánto dista del 12,10 verdadero.',
      fields: [
        { label: 'Módulo de distancia con binarias' },
        { label: 'Verdadero menos ajustado' },
      ],
    },
    'no-warning': {
      title: 'Sin aviso',
      body: 'Con 30 por ciento de binarias la distancia ajustada fue 0,06 mag demasiado pequeña, unas siete veces la semianchura de su intervalo, y el panel no dijo nada.',
      prompt: '¿Por qué no se ensanchó el intervalo?',
      options: [
        'El intervalo mide cómo sube el estadístico en torno a su mejor valor dentro del modelo, y un modelo sin binarias no puede ver que su supuesto es falso',
        'Las binarias no afectan al ajuste de un cúmulo',
        'El intervalo solo se ensancha por encima de 40 por ciento de binarias',
        'La distancia es exacta hagan lo que hagan las estrellas',
      ],
      misconceptions: [
        {
          say: 'Sí afectan: 0,06 mag en la distancia aquí. En cien cúmulos con 30 por ciento de binarias los intervalos contuvieron la edad verdadera el 29 por ciento de las veces y la distancia verdadera el 8 por ciento.',
        },
      ],
      hints: ['¿Qué sabe el intervalo de las binarias?'],
      because:
        'Un intervalo es una afirmación dentro de un modelo. Cuando las estrellas vienen de algo que el modelo omite, el ajuste da un número y un intervalo estrecho y nada avisa. La comprobación de este método informa de ese comportamiento (cobertura de 0,29 para la edad y 0,08 para la distancia en cúmulos con 30 por ciento de binarias) en lugar de ocultarlo, y el panel lista «estrellas simples» entre sus supuestos.',
    },
    'a-real-cluster': {
      title: 'Un cúmulo real, y un límite',
      body: 'El panel de cúmulos del Observatorio ajusta el mismo modelo a las estrellas de un cúmulo real, NGC 2420, de SDSS y SEGUE. Con la metalicidad supuesta allí (−0,25) da 2,34 Gyr y un módulo de distancia de 11,82. Los valores publicados son 1,7 a 2,2 Gyr y 12,06 a 12,54. El ajuste <strong>no</strong> concuerda con ellos, y esto es un límite declarado del método, no una medición del cúmulo: una metalicidad supuesta distinta mueve la edad y la distancia mucho más que el intervalo, como viste. Una prueba de ajustar también la metalicidad, fijada antes de hacerla, no dio intervalos que contuvieran la verdad, así que el panel no la ofrece.',
    },
    'predict-who-is-left': {
      title: 'Quién queda',
      body: 'Una población vieja, como el halo de la Galaxia, tiene unos 12 mil millones de años. El panel de evolución reproduce la vida de una estrella modelo desde su nube hasta su final. Antes de abrirlo en una estrella, comprométete.',
      prompt:
        '¿Qué estrellas de esa población siguen en la secuencia principal?',
      options: [
        'Solo las un poco más ligeras que el Sol; toda la más pesada se ha ido',
        'Todas las más pesadas que el Sol, que son más grandes y viven más',
        'Todas, porque la secuencia principal dura para siempre',
        'Solo las más pesadas, que arden más rápido',
      ],
      misconceptions: [
        {
          say: 'Las estrellas más pesadas viven menos, no más: la duración de su vida cae con fuerza con la masa.',
        },
        {
          say: 'Toda estrella modelo deja la secuencia principal en algún momento; las enanas rojas solo tardan más que la edad del universo.',
        },
      ],
      hints: [
        'Una estrella más pesada gasta su hidrógeno antes. ¿Dónde cae 12 mil millones de años?',
      ],
      because:
        'Solo las un poco más ligeras que el Sol. Un modelo de una masa solar deja la secuencia principal a los 9,9 mil millones de años, así que a los 12 mil millones toda estrella de esa masa o más se ha ido, y lo que queda en la secuencia principal son las más ligeras. Cuanto más ligera la estrella, más larga la espera, y una enana roja de una quinta parte de masa solar tiene billones de años. La masa del punto de giro la lees a continuación.',
    },
    'the-turnoff-mass': {
      title: 'El punto de giro de una población vieja',
      body: 'En el panel de evolución elige la estrella de <strong>1 masa solar</strong>, mueve la posición hasta su secuencia principal y lee cuánto dura esa fase («Esta fase»). Haz lo mismo con la estrella de <strong>0,5 masas solares</strong>. Entre las dos, la duración cae como una potencia de la masa. Usa tus dos duraciones para hallar la potencia y calcula la masa cuya secuencia principal termina a los 12 mil millones de años.',
      fields: [
        { label: 'Secuencia principal de la estrella de 1 masa solar (Gyr)' },
        {
          label:
            'Secuencia principal de la estrella de 0,5 masas solares (Gyr)',
        },
        {
          label:
            'Masa del punto de giro de una población de 12 Gyr (masas solares)',
        },
      ],
    },
    'what-an-age-is': {
      title: 'Qué es una edad',
      body: 'La edad de un cúmulo por un ajuste es la lectura de un modelo de un diagrama, dados una metalicidad, un enrojecimiento y estrellas simples. Declara los tres con ella, cita el cambio que produce una variación plausible de ellos, y di que la diferencia de dos edades ajustadas igual es más estable que cada edad.\n\nHay dos cosas que ordenan las poblaciones en el cielo que esta investigación no dibuja. Una es el <strong>movimiento</strong>: las estrellas de Población I se mueven en el disco de la Galaxia en órbitas casi circulares y las de Población II en un halo en órbitas excéntricas, y ningún panel de aquí tiene las velocidades que lo mostrarían. La otra son las trayectorias evolutivas, que son para la composición del Sol: una estrella pobre en metales de la misma masa vive algo menos, así que una masa del punto de giro leída de ellas es una cota para una población vieja, no una respuesta.',
    },
  },
};
