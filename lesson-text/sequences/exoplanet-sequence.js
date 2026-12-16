export const ONE_PLANET_EVERY_METHOD_ES = {
  title: 'Un planeta, todos los métodos',
  subtitle:
    'Sigue a un planeta por el tránsito, la curva de velocidades, el ajuste conjunto y la lista de comprobación, y anota cada registro con su incertidumbre',
  objectives: [
    'Decir qué da un tránsito (una razón de radios, una profundidad, la forma) y qué da una curva de velocidades (una amplitud), y que una densidad necesita las dos',
    'Leer la densidad de un planeta con su incertidumbre en un ajuste conjunto, y decir qué parte de esa incertidumbre es de la estrella',
    'Decir que un candidato que supera una lista de comprobación no está validado, y qué debe llevar un informe además de los valores',
    'Escribir un registro por método, a partir de tus propias lecturas: su valor, su incertidumbre, su método y su suposición',
  ],
  steps: {
    'two-methods-one-planet': {
      title: 'Dos métodos, un planeta',
      body: `Un planeta que pasa delante de su estrella la atenúa, y la caída es el área del planeta como fracción de la de la estrella: una <em>razón</em> de radios de 0,118, una profundidad del 1,40 por ciento, una forma que da el tamaño de la órbita en radios estelares (9,04) y un periodo de 3,52 días. El mismo planeta tira de su estrella a un lado y a otro, y la curva de velocidades da una amplitud de 85,6 metros por segundo.
             \n\nNinguno da lo que más queremos saber de la composición del planeta. Una densidad necesita una masa y un radio, y cada uno necesita a la <em>estrella</em>: la razón está en radios estelares, y la amplitud es una masa solo con la masa de la estrella dentro. El panel es el ajuste conjunto de los dos conjuntos de datos para un Júpiter caliente <strong>sintético</strong> (con un periodo como el de HD 209458 b, para que las respuestas se conozcan), con la incertidumbre de la estrella en los controles.`,
    },
    'what-needs-both': {
      title: 'Qué necesita los dos',
      body: `Mira qué mide cada método y qué deduce el panel de los dos juntos.`,
      prompt:
        '¿Cuál de estas cosas necesita la curva de tránsito y la de velocidades?',
      options: [
        'La densidad media del planeta: la masa de la curva de velocidades, el radio del tránsito y la estrella detrás de las dos',
        'El periodo orbital: hacen falta los dos métodos para hallarlo',
        'La razón de radios: la fija la curva de velocidades',
        'La profundidad de la caída: necesita la masa del planeta',
      ],
      hints: [
        'La densidad es masa entre volumen. ¿Qué método da una masa y cuál un tamaño?',
      ],
      because:
        'La densidad media. La curva de velocidades da la masa (con la masa de la estrella dentro), el tránsito da el radio (en radios estelares) y la densidad necesita las dos. El periodo y la profundidad salen solo del tránsito, y ninguno necesita la masa del planeta.',
      misconceptions: [
        {
          say: 'Cada método halla el periodo por sí solo; es lo que hace que los dos conjuntos de datos compartan un reloj, y por eso el ajuste puede usar ambos.',
        },
        {
          say: 'La razón de radios es del tránsito, y es el tamaño de la sombra; la curva de velocidades no sabe nada del tamaño.',
        },
      ],
    },
    'read-the-record': {
      title: 'Lee la densidad y lo que lleva',
      body: `El panel se abre con la estrella tomada como exacta. Pon la <strong>incertidumbre de la masa</strong> de la estrella en 5 por ciento y la <strong>incertidumbre de su radio</strong> en 3,5 por ciento, con la correlación en 0,5, como lo estaría una estrella declarada. Luego toma del panel la <strong>densidad media</strong> del planeta y su <strong>incertidumbre a una sigma</strong> (el «más menos»). Un valor sin su incertidumbre todavía no es un registro.`,
      fields: [
        { label: 'Densidad media' },
        { label: 'Su incertidumbre a una sigma (más menos)' },
      ],
    },
    'star-share-hunt': {
      title: 'Dónde la parte de la estrella llega a la mitad',
      body: `La incertidumbre de la densidad tiene dos fuentes: los datos propios del planeta (el tránsito y las velocidades) y la masa y el radio declarados de la estrella. El panel se abre con la estrella tomada como exacta, así que solo cuentan los datos. Sube juntas la <strong>incertidumbre de la masa</strong> y la <strong>incertidumbre del radio</strong> de la estrella, un paso cada vez, y mira la parte de la varianza de la densidad que es de la estrella. Busca el ajuste en el que la parte de la estrella se acerca más a la de los datos, que es una mitad.`,
      fields: [
        {
          label:
            'La incertidumbre de la estrella (masa y radio puestos a ella) donde su parte se acerca más a la mitad',
        },
      ],
    },
    'record-density': {
      title: 'Escribe el registro de la densidad',
      body: `Usa la densidad y la incertidumbre que tomaste, y el ajuste que encontraste para la parte de la estrella. Un registro tiene cuatro partes: el <strong>valor</strong>, su <strong>incertidumbre</strong>, el <strong>método</strong> que lo dio y la <strong>suposición</strong> en que se apoya.`,
      prompt:
        'Escribe el registro de la densidad media del planeta: su valor, su incertidumbre, su método y su suposición, a partir de tus propias lecturas.',
      rubric:
        'Valor: unos 0,365 g/cm³. Incertidumbre: más o menos unos 0,050 g/cm³ (una sigma, cerca del 14 por ciento), con cerca de la mitad de la varianza de la estrella con las incertidumbres estelares de apertura de 5 y 3,5 por ciento. Método: el ajuste conjunto del tránsito (el radio en radios estelares) y las velocidades (la masa, con la masa de la estrella dentro). Suposición: la masa y el radio de la estrella declarados (1,10 y 1,15 unidades solares, con sus incertidumbres y una correlación de 0,5), una órbita circular con un solo planeta, y un sistema sintético. Un registro que da el valor sin la incertidumbre, o que no nombra ninguna suposición sobre la estrella, todavía no está completo.',
    },
    'a-dip-is-a-candidate': {
      title: '¿Es un planeta?',
      body: `Antes de todo esto, la caída tenía que ser un planeta. El panel muestra un candidato (un sistema sintético distinto del de arriba; ningún panel lleva todos los métodos en una estrella) que ha pasado tres pruebas: si las caídas impares y pares coinciden, si aparece un segundo eclipse media órbita después y si la luz se mueve en el cielo durante la caída. Pasa las tres.`,
      prompt: '¿Validan al candidato como planeta las tres pruebas superadas?',
      options: [
        'No: ha superado las pruebas que se hicieron; lo que esas pruebas no pueden ver sigue abierto',
        'Sí: tres pruebas bastan para validar cualquier planeta',
        'Sí, si la caída es lo bastante profunda',
        'No: un candidato nunca puede validarse',
      ],
      hints: [
        'Una prueba puede rechazar un falso positivo; superarla no excluye los que la prueba no puede ver.',
      ],
      because:
        'Superar no es validar. Cada prueba rechaza algunos falsos positivos y deja pasar otros, y una lista con todo aprobado deja los que ninguna prueba podía ver. Validar es una afirmación sobre lo probable que es cada alternativa, no un recuento de pruebas superadas.',
      misconceptions: [
        {
          say: 'No hay un número de pruebas que baste en general; lo que importa es qué falsos positivos puede ver cada prueba y cuáles no.',
        },
        {
          say: 'Los candidatos se validan, mostrando que las alternativas son mucho menos probables que un planeta; superar una lista es una aportación, no el todo.',
        },
      ],
    },
    'record-verdict': {
      title: 'Escribe el registro del candidato',
      body: `El candidato del paso anterior superó las profundidades pares e impares, un segundo eclipse medio periodo después y dónde cae la luz en el cielo. Su fila del informe tiene las mismas cuatro partes que la de la densidad.`,
      prompt:
        'Escribe el registro del veredicto de comprobación del candidato: su valor, su incertidumbre, su método y su suposición.',
      rubric:
        'Valor: superó las tres pruebas (no rechazado), no validado. Incertidumbre: no es un número de estas pruebas; los falsos positivos que ninguna de las tres puede ver siguen abiertos, y se listan los fallos y las pruebas sin decidir. Método: la lista de tres pruebas (profundidades pares e impares, un segundo eclipse, dónde cae la luz). Suposición: que las pruebas habrían rechazado los falsos positivos a los que son sensibles, en un sistema sintético distinto del de la densidad; validar necesita la verosimilitud de cada alternativa, que un recuento de pruebas superadas no da.',
    },
    'the-record': {
      title: 'El registro',
      body: `Pon tus dos registros junto a las filas que lleva un informe de este planeta. Cada fila tiene su <strong>valor</strong>, su <strong>incertidumbre</strong>, su <strong>método</strong> y su <strong>suposición</strong>: el periodo (el tránsito), la profundidad del 1,40 por ciento (el tránsito), la amplitud de velocidad de 85,6 m/s (las velocidades), la masa de 0,684 &plusmn; 0,024 masas de Júpiter (el ajuste conjunto, con la masa de la estrella dentro), el radio de 1,325 &plusmn; 0,064 radios de Júpiter (el ajuste conjunto, en radios estelares y por tanto con el radio de la estrella dentro), la densidad de 0,365 &plusmn; 0,050 g/cm³ y, junto a ellas, la fila de la comprobación: <em>supera tres pruebas, no validado</em>.
             \n\nHay dos cosas que van en el informe y no son valores: la parte de cada incertidumbre que es de la estrella, porque dice dónde ayudaría una medida mejor, y los fallos y las pruebas sin decidir, porque quien lee necesita saber qué se intentó. Los pasos más profundos ponen el cuarto método, un eclipse, junto a estos, con la suposición que debe llevar su registro.`,
    },
  },
};

export const ONE_PLANET_EVERY_METHOD_DEEPER_ES = {
  steps: {
    'the-depth': {
      title: 'De la razón a la caída',
      body: `Una caída es el área del planeta entre la de la estrella, así que es la <em>razón</em> de radios al cuadrado. La razón que dio el tránsito es 0,1184.`,
      prompt: 'La profundidad de la caída, como porcentaje',
      hints: ['Eleva 0,1184 al cuadrado y multiplica por 100.'],
      worked:
        '0,1184² = 0,01402, así que el 1,40 por ciento de la luz de la estrella. Un planeta de una décima del radio de la estrella tapa una centésima de su luz.',
      feedback: {
        close: 'Casi. Eleva la razón al cuadrado y exprésala como porcentaje.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: eleva la razón al cuadrado y convierte la fracción en porcentaje.',
        off: '0,1184 × 0,1184 × 100.',
      },
    },
    'the-eclipse': {
      title: 'Un cuarto método: el eclipse',
      body: `Cuando un planeta pasa detrás de su estrella, la luz que emite desaparece un rato, y la <strong>profundidad del eclipse</strong> en una banda es el brillo propio del planeta entre el de la estrella. El panel muestra cuatro bandas de un planeta <strong>sintético</strong> (otro sistema, declarado como tal; no se comparó ninguna tabla publicada). preparado con la luz reflejada en <strong>suponer ninguna</strong>. Lee la temperatura de brillo en la banda de 3,2 a 4,0 micras, y fíjate en lo que debe llevar el registro de ese número además de él.`,
      prompt: 'La temperatura de brillo en la banda de 3,2 a 4,0 micras',
      hints: [
        'Es la temperatura del cuerpo negro que daría esa profundidad en esa banda.',
      ],
      worked:
        'Cerca de 2094 K. Es una cota bajo suposiciones que declara la lectura (un cuerpo negro uniforme, sin luz reflejada, una sola capa isoterma): es el lado diurno del planeta en una banda, no su temperatura, y va en el informe con esas palabras. El registro de este número lleva al lado la suposición: toda la profundidad del eclipse es brillo propio del planeta. Si parte fuera luz estelar reflejada, el brillo propio, y con él la temperatura, sería menor.',
      feedback: {
        close:
          'Casi. Lee la fila de 3,2 a 4,0 micras con la luz reflejada en suponer ninguna.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: el lado diurno de un planeta caliente está en un par de miles de kelvin.',
        off: 'Pon la luz reflejada en suponer ninguna y lee la temperatura de brillo de la tercera banda.',
      },
    },
  },
};

export const WHAT_KINDS_OF_PLANETS_EXIST_ES = {
  title: '¿Qué tipos de planetas existen?',
  subtitle:
    'Lee los planetas por su masa y su radio, y luego la cuadrícula de tamaños y periodos de un sondeo frente a lo que el sondeo podía ver',
  objectives: [
    'Situar un planeta entre los tipos del Sistema Solar por su densidad media en un diagrama masa-radio, y decir qué dice y qué no dice una densidad media',
    'Predecir qué casillas de la cuadrícula de tamaños y periodos de un sondeo cuenta de menos, y comparar luego el listado con la verdad',
    'Leer una tasa a partir de unos pocos planetas listados, y decir por qué un intervalo sin listados es un límite superior en un sitio y no está acotado en otro',
    'Decir que un diagrama de masa y radio no puede decir si un planeta conserva una atmósfera',
  ],
  steps: {
    'a-diagram-of-planets': {
      title: 'Un diagrama de planetas',
      body: `¿Qué tipos de planetas existen, y cuánto de cualquier retrato de ellos es lo que un sondeo podía ver? Dos diagramas responden a mitades distintas. Este pone cada planeta en una gráfica de su <strong>masa</strong> contra su <strong>radio</strong>, ambos en unidades terrestres, y añade líneas de <strong>densidad media</strong> constante. Los planetas del Sistema Solar caen en grupos: la Tierra, Venus y Mercurio cerca de 5,5 gramos por centímetro cúbico, roca y metal; Júpiter y Saturno cerca de 1,3 y 0,7, sobre todo hidrógeno; Urano y Neptuno cerca de 1,3 a 1,6, en medio.
             \n\nEl panel muestra las líneas y el Sistema Solar, con la caja del Júpiter caliente sintético de la investigación <em>Un planeta, todos los métodos</em>, dibujada con su incertidumbre. Nada de esto dice de qué está hecho un planeta; dice qué densidad tiene, y varias mezclas pueden tener una misma densidad.`,
    },
    'place-among-the-planets': {
      title: 'Dónde está entre los planetas',
      body: `Busca el punto del Júpiter caliente sintético y su caja entre los puntos verdes de los planetas del Sistema Solar, y lee su fila <em>Densidad</em> frente a las líneas. <em>¿De qué está hecho?</em> lee qué dice una densidad sobre la composición; aquí la pregunta es dónde pone a este planeta entre los planetas que conocemos.`,
      prompt:
        '¿Qué afirmación apoya su lugar entre los planetas del Sistema Solar?',
      options: [
        'Su densidad media está por debajo de la de cualquier planeta del Sistema Solar, la de Saturno incluida: es un tipo de planeta que el Sistema Solar no tiene',
        'Es un gemelo de Júpiter, porque tiene casi la misma masa',
        'Está hecho sobre todo de roca, porque es pesado',
        'Se parece a Saturno, porque tienen la misma densidad',
      ],
      hints: [
        'Compáralo por densidad, no por masa: ¿qué línea tiene más cerca, y qué puntos del Sistema Solar quedan por encima y por debajo de esa línea?',
      ],
      because:
        'Su densidad media está cerca de la línea de 0,3, por debajo de la de Saturno, el planeta más ligero del Sistema Solar. Por masa se parece a Júpiter y por densidad a ninguno de nuestros planetas: un planeta tan grande y tan ligero es un tipo que el Sistema Solar no tiene. Una densidad dice a qué familia pertenece un planeta, no de qué está hecho.',
      misconceptions: [
        {
          say: 'Júpiter es más denso (1,33 g/cm³) y más pequeño. Un planeta de la masa de Júpiter pero de radio mucho mayor es otro objeto.',
        },
        {
          say: 'La masa sola no es densidad: este planeta es pesado y muy grande, y el gran volumen da la densidad baja.',
        },
        {
          say: 'Saturno es el planeta más ligero del Sistema Solar, pero el punto de este planeta queda por debajo, más cerca de la línea de 0,3 que Saturno.',
        },
      ],
    },
    'what-the-survey-sees': {
      title: 'Lo que un sondeo podía ver',
      body: `Un diagrama de los planetas que halló un sondeo es un diagrama de lo que el sondeo <em>halló</em>. El panel es la cuadrícula de un sondeo sintético de 2000 estrellas: para cada casilla de tamaño de planeta y periodo orbital lista cuántos planetas halló el sondeo y la tasa por estrella en que la completitud del sondeo convierte ese recuento. Los planetas sintéticos se sortearon de una verdad conocida, que el panel oculta hasta que activas <strong>Mostrar las tasas verdaderas</strong>.`,
    },
    'which-bins-are-missed': {
      title: 'Dónde un sondeo cuenta de menos',
      body: `Cuatro casillas de la cuadrícula, por radio del planeta y periodo orbital. La verdad sigue oculta. Piensa qué tiene que hacer un sondeo de tránsitos para hallar un planeta en cada uno.`,
      prompt:
        '¿En cuál de estas casillas se quedará el listado del sondeo más corto respecto de los planetas que hay?',
      options: [
        'Planetas de 4 a 8 radios terrestres con periodos de 2 a 4 días',
        'Planetas de 4 a 8 radios terrestres con periodos de 32 a 64 días',
        'Planetas de 0,5 a 1 radios terrestres con periodos de 32 a 64 días',
        'Planetas de 0,5 a 1 radios terrestres con periodos de 128 a 256 días',
      ],
      hints: [
        'Un sondeo tiene que ver la caída al menos unas cuantas veces, y la caída de un planeta pequeño es poco profunda.',
      ],
      because:
        'Planetas pequeños en periodos largos: sus caídas son poco profundas y ocurren con demasiada poca frecuencia para que el sondeo las vea a menudo. En cualquier casilla de ese tipo casi todos se pierden, así que un listado corto allí es una prueba débil de cuántos existen.',
    },
    'truth-beside-the-count': {
      title: 'El listado junto a la verdad',
      body: `Activa <strong>Mostrar las tasas verdaderas</strong>. Para cada una de las cuatro casillas del paso anterior, fija <strong>Casilla de radio del planeta</strong> y <strong>Casilla de periodo orbital</strong> y compara los planetas que listó el sondeo con la tasa verdadera.`,
      prompt:
        '¿Qué muestran las cuatro casillas sobre el listado de un sondeo?',
      options: [
        'El listado es una medida razonable de la verdad donde el sondeo buscó a fondo y una mala donde apenas podía ver: la casilla de planetas pequeños en los periodos más largos es la más lejana de la verdad',
        'El listado coincide con la verdad en todas las casillas, porque un sondeo lista todos los planetas que hay',
        'El listado está más lejos de la verdad para los planetas grandes, porque hay menos',
        'La verdad es la misma en todas las casillas, así que las diferencias son ruido',
      ],
      hints: [
        'Compara el recuento listado con la verdad en cada casilla y pregunta en cuál de las cuatro el listado es la fracción más pequeña de ella.',
      ],
      because:
        'Donde el sondeo buscó a fondo, un listado vacío o corto es una afirmación justa de lo que hay (la casilla de planetas grandes y cercanos tiene pocos en la verdad). Donde apenas podía ver, el mismo listado corto está junto a una tasa verdadera grande: los planetas pequeños en los periodos más largos abundan y casi ninguno figura en el listado. Una tasa de una casilla débil necesita la completitud declarada, y la verdad, que un sondeo real nunca tiene, es lo que muestra cuánto se equivoca el listado en bruto.',
      misconceptions: [
        {
          say: 'Un sondeo lista lo que pudo ver; con la verdad activada puedes comparar las dos cosas, y se separan en las casillas débiles.',
        },
        {
          say: 'Cuántos planetas hay no es lo mismo que la probabilidad de hallar uno que está ahí: los planetas grandes son fáciles de ver, así que el sondeo recupera casi todos.',
        },
      ],
    },
    'a-rate-from-few': {
      title: 'Una tasa a partir de unos pocos',
      body: `En la cuadrícula, el intervalo de <strong>0,5 a 1 radios terrestres</strong> y <strong>32 a 64 días</strong> lista solo unos pocos planetas, porque el sondeo apenas podía verlos. Lee cuántos lista y la tasa por estrella en que la completitud del sondeo convierte ese recuento (la primera semilla, fiabilidad como se declara).`,
      fields: [
        { label: 'Planetas listados en el intervalo' },
        { label: 'La tasa, en planetas por estrella' },
      ],
    },
    'what-an-atmosphere-needs': {
      title: '¿Podría tener una atmósfera?',
      body: `Una pregunta natural es si un planeta de una masa y un radio dados conserva un gas, y el diagrama no la responde. Una densidad baja dice que el planeta <em>tiene</em> una envoltura gruesa; si un mundo pequeño y caliente puede <em>retener</em> una es un equilibrio entre lo rápido que se mueve el gas a su temperatura y lo que tarda en escapar, y depende de la luz de la estrella a lo largo del tiempo, que ningún diagrama de masa y radio lleva.
             \n\nEsta investigación no tiene un instrumento para el escape de un gas de un mundo, así que este paso es lectura y no se mide nada. La afirmación honesta desde este diagrama es la de la caja: una densidad media, con su incertidumbre, y nada sobre lo que un planeta conserva.`,
    },
    'kinds-and-what-they-hide': {
      title: 'Tipos, y lo que oculta cada diagrama',
      body: `Dos diagramas, dos clases de afirmación. El diagrama masa&ndash;radio dice cuál es la densidad media de un planeta y por tanto a qué familia pertenece, con la incertidumbre que añade la estrella. La cuadrícula de tamaños y periodos dice cuántos planetas pudo contar un sondeo en cada intervalo, y una tasa sale solo cuando se declara la completitud del sondeo: pocos listados en un intervalo débil es un rango amplio, y un intervalo que el sondeo no podía ver no dice nada.
             \n\nNinguno de los dos diagramas es un mapa de los planetas que existen. Qué tipos parecen comunes en un listado depende de cuáles son fáciles de ver, y los pasos más profundos dicen cómo distinguirlo.`,
    },
  },
};

export const WHAT_KINDS_OF_PLANETS_EXIST_DEEPER_ES = {
  steps: {
    'jupiters-density': {
      title: 'La densidad de Júpiter por su lugar',
      body: `En unidades terrestres, la densidad es los 5,51 g/cm³ de la Tierra por la masa dividida entre el radio al cubo. Júpiter tiene 317,8 masas terrestres y 10,96 radios terrestres.`,
      prompt: 'La densidad media de Júpiter',
      hints: ['5,51 × 317,8 / 10,96³; el cubo de 10,96 es cerca de 1317.'],
      worked:
        '10,96³ = 1317, y 317,8 / 1317 = 0,2413, así que 5,51 × 0,2413 = 1,33 g/cm³: una cuarta parte de la densidad de la Tierra, y por eso los planetas de su clase están lejos de la línea de la roca.',
      feedback: {
        close:
          'Casi. Eleva el radio al cubo, divide la masa entre él y multiplica por 5,51.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: un gigante gaseoso tiene cerca de una cuarta parte de la densidad de la Tierra, no diez veces ni una décima.',
        off: '5,51 × 317,8 / 10,96³.',
      },
    },
    'an-upper-limit': {
      title: 'Dos intervalos vacíos',
      body: `Dos intervalos no listan ningún planeta. En el de 4 a 8 radios terrestres y 2 a 4 días el sondeo listaría unos 242 planetas por cada planeta por estrella que hay; en el de 0,5 a 1 radios terrestres y 128 a 256 días solo unos 1,3. El panel da al primero un límite superior de cerca de 0,012 por estrella y dice que el segundo <em>no está acotado</em>.`,
      prompt: '¿Por qué los mismos listados vacíos dicen cosas tan distintas?',
      options: [
        'El primer intervalo se buscó a fondo, así que no hallar ninguno descarta una tasa alta; el segundo apenas se buscó, así que no hallar ninguno casi no dice nada',
        'El primer intervalo tiene menos planetas en realidad, y el segundo más',
        'El panel es incoherente: un intervalo vacío es un intervalo vacío',
        'El primer intervalo está más cerca de la estrella, así que no se cuentan los planetas',
      ],
      hints: [
        'Pregunta cuántos planetas habría listado el sondeo si estuvieran ahí a una tasa dada.',
      ],
      because:
        'La completitud. Con un rendimiento de 242 por planeta por estrella, una tasa por encima de cerca de 0,012 habría producido muy probablemente un listado, así que ninguno es un límite superior. Con 1,3, una tasa de uno por estrella produciría un listado de media, así que ninguno no dice nada: el sondeo es ciego ahí.',
      misconceptions: [
        {
          say: 'La verdad puede ser cualquier cosa en los dos; lo que difiere es lo bien que el sondeo habría visto un planeta si lo hubiera.',
        },
        {
          say: 'Un listado vacío significa cosas distintas cuando la búsqueda fue a fondo y cuando fue ciega; declarar el rendimiento es lo que las separa.',
        },
      ],
    },
    'a-selection-in-each-diagram': {
      title: 'La selección de cada diagrama',
      body: `Para los planetas más pequeños la eficiencia cae de 64 por ciento a 1 a 2 días a 8 por ciento a 128 a 256 días. Para los mayores se mantiene por encima de 99 por ciento hasta 32 días.`,
      prompt:
        '¿Qué diagrama de los planetas que un sondeo <em>listó</em> engañaría si se leyera como un diagrama de los planetas que existen?',
      options: [
        'Los dos: el listado de periodo contra radio se agolpa hacia los planetas grandes y cercanos porque son fáciles de ver, y el diagrama masa-radio de planetas medidos se limita a los que tienen tránsito y amplitud de velocidad',
        'Ninguno: un sondeo lista todos los planetas que hay',
        'Solo el diagrama periodo–radio: un diagrama masa-radio no tiene selección',
        'Solo el diagrama masa-radio: un diagrama periodo–radio cuenta todos los planetas',
      ],
      hints: [
        'Un planeta tiene que hallarse, y para una masa tiene que medirse además por otro método.',
      ],
      because:
        'Los dos. El listado de tamaños y periodos lo da la eficiencia, mucho menor para planetas pequeños y lejanos. El diagrama masa–radio guarda solo los planetas con masa medida además, que son los de gran amplitud de velocidad. Una tasa necesita la completitud; una densidad media necesita las dos medidas, y las que faltan no faltan al azar.',
      misconceptions: [
        {
          say: 'Un sondeo lista lo que podía ver; la eficiencia de 8 por ciento de los planetas pequeños de periodo largo dice que ve uno de cada doce.',
        },
        {
          say: 'Un diagrama masa-radio tiene su propia selección: un planeta necesita una masa, y las masas se miden en los planetas que más tiran de su estrella.',
        },
      ],
    },
  },
};

export const THE_TRANSIT_THAT_WAS_A_STAR_ES = {
  title: 'El tránsito que era una estrella',
  subtitle:
    'Cuatro candidatos cuyas caídas eran en realidad una estrella: qué rechazó a dos de ellos, qué no puede ver una lista de comprobación en los otros y qué hace una vecina a la caída de un planeta real',
  objectives: [
    'Decir por qué las caídas alternas de distinta profundidad apuntan a un par eclipsante al doble del periodo',
    'Decir qué hace un par de estrellas iguales a la prueba impar-par, y qué ve la prueba de la imagen diferencia',
    'Decir por qué una mezcla dentro del radio de exclusión de la prueba supera todas las pruebas, y qué cuesta eso a una afirmación',
    'Decir las dos formas en que una vecina cambia un tránsito: puede ser la caída, o puede diluir una real',
  ],
  steps: {
    'a-dip-with-company': {
      title: 'Una caída con compañía',
      body: `Muchas estrellas de un sondeo tienen una vecina demasiado cerca para separarla, y una vecina puede ser una <strong>binaria eclipsante</strong>: dos estrellas que pasan una delante de la otra. Sus eclipses parecen un tránsito, solo que más o menos profundos, y la luz de la estrella objetivo los diluye. El panel tiene ocho candidatos <strong>sintéticos</strong>; esta investigación recorre cuatro cuya verdad es una mezcla.
             \n\n<em>¿Planeta o no?</em> trabaja la lista de comprobación por sí misma, un candidato cada vez; empieza por ahí si las tres pruebas son nuevas. Esta investigación añade lo que una vecina puede hacer a un tránsito: puede ser la caída, o puede diluir una real. El candidato <strong>B</strong> es el primero: sus caídas impares y pares (las de órbitas alternas) se dibujan por separado en el panel.`,
    },
    'odd-and-even': {
      title: 'Impares y pares',
      body: `Un planeta tapa la misma fracción de la luz en cada tránsito. Las caídas del candidato B vienen en dos tamaños que se alternan.`,
      prompt: '¿Qué dice la alternancia?',
      options: [
        'Las caídas son dos eclipses distintos de un par de estrellas: la más profunda es una estrella delante de la otra, la menos profunda lo inverso, y el periodo verdadero es el doble del buscado',
        'El planeta cambia de tamaño de una órbita a la siguiente',
        'El telescopio mide mal cada segundo tránsito',
        'El planeta tiene dos lunas, una por cada caída',
      ],
      hints: [
        'Un par de estrellas de distinto brillo superficial da un eclipse más profundo cuando se tapa la estrella más caliente.',
      ],
      because:
        'Un par de estrellas de distinto brillo da dos eclipses distintos por órbita, y una búsqueda que mira una caída por periodo halla la mitad del periodo real. La diferencia impar–par es 98 veces su incertidumbre, así que no es ruido. Un planeta no cambia de tamaño, y por eso funciona la prueba.',
      misconceptions: [
        {
          say: 'Un planeta no cambia de tamaño entre órbitas; un cambio de profundidad de esa escala indica que no es un solo cuerpo cruzando una sola estrella.',
        },
        {
          say: 'La diferencia es unas 98 veces su incertidumbre: es demasiado grande para ser una mala medida de una sola profundidad.',
        },
      ],
    },
    'the-twin': {
      title: 'La gemela',
      body: `El candidato <strong>D</strong> tiene <em>ninguna imagen</em>, así que no se hizo la prueba de la imagen diferencia. Mueve <strong>Candidato</strong> a D y lee las dos pruebas que se le hicieron.`,
      prompt: '¿Qué puede decirse de D?',
      options: [
        'Nada en los datos lo rechaza, y nada lo valida: dos estrellas iguales dan caídas iguales, y no se hizo la única prueba que podía ver a una vecina',
        'Es un planeta, porque pasa todas las pruebas que se hicieron',
        'Es una estrella, porque las caídas son iguales',
        'No puede ser nada, porque no hay imágenes',
      ],
      hints: [
        'Dos estrellas idénticas que se eclipsan dan la misma caída siempre. ¿Qué prueba no se hizo?',
      ],
      because:
        'D supera las pruebas, y es una mezcla justo de la clase que las dos primeras no pueden captar: un par de estrellas iguales al doble del periodo da una caída cada periodo, todas iguales, así que las impares y las pares coinciden y no aparece nada media órbita después. Solo una prueba de dónde cae la luz en el cielo podía verla, y no se hizo.',
      misconceptions: [
        {
          say: 'Superar las pruebas que se pudieron hacer no es validar; una prueba que no se hizo no podía rechazar nada.',
        },
        {
          say: 'Caídas iguales no prueban una estrella: son lo que dan dos estrellas iguales y también lo que da un planeta, que es el punto.',
        },
      ],
    },
    'the-frames': {
      title: 'Las imágenes',
      body: `El candidato <strong>E</strong> tiene las mismas caídas iguales, pero con imágenes tomadas durante las caídas y entre ellas. La prueba de la <strong>imagen diferencia</strong> mide dónde está en el cielo la luz que desapareció. Lee a qué distancia del objetivo queda el centroide de la luz que falta, en píxeles.`,
      fields: [{ label: 'Desplazamiento de la luz que cae' }],
    },
    'too-close-to-see': {
      title: 'Demasiado cerca para verla',
      body: `El candidato <strong>G</strong> también tiene imágenes. Mueve <strong>Candidato</strong> a G y lee la tercera línea: dónde está la luz que cae y el radio de exclusión que declara la prueba para este candidato.`,
      prompt: '¿Qué significa que G supere la prueba del centroide?',
      options: [
        'Significa que la vecina, si la hay, está dentro del radio de exclusión de la prueba: la prueba no puede situar la caída fuera del objetivo, y una mezcla tan cercana la supera',
        'Significa que la caída está en el objetivo, así que G es un planeta',
        'Significa que la prueba está rota',
        'Significa que el radio de exclusión es cero',
      ],
      hints: [
        'Una prueba que mide una posición tiene un desplazamiento mínimo que puede resolver, y por debajo dice en el objetivo.',
      ],
      because:
        'La prueba no ve dentro de su radio de exclusión. G pasa porque la caída está a menos de 0,30 píxeles del objetivo, lo que incluye una vecina que de verdad está a 0,15 (activa la verdad del panel para ver que G es una mezcla). Una prueba del centroide superada dice que la caída está en el objetivo dentro de ese radio, no mejor.',
      misconceptions: [
        {
          say: '«En el objetivo» significa dentro del radio de exclusión, que aquí es mayor que la separación de una mezcla que de verdad está ahí.',
        },
        {
          say: 'La prueba funciona como se diseñó; tiene una resolución, y una vecina más cercana que eso la supera.',
        },
      ],
    },
    'the-whole-story': {
      title: 'La historia entera',
      body: `Una vecina cambia un tránsito de dos formas. Puede <strong>ser</strong> la caída: un par eclipsante que las pruebas rechazan cuando pueden verlo (B por sus dos profundidades, E por dónde cae la luz) y supera cuando no pueden (D sin imágenes, G dentro del radio de exclusión). O puede <strong>diluir</strong> un planeta real: la luz de más rellena la caída, y el planeta se mide menor de lo que es. El panel de dilución muestra el segundo caso: un planeta medido de 2 radios terrestres con una compañera una magnitud más débil es un planeta de 2,4.
             \n\nLos dos casos son opuestos en lo que hacen a una afirmación: el primero puede hacer un planeta de una estrella, y el segundo puede hacer que parezca rocoso un mundo que no lo era. La respuesta en ambos es una imagen de alta resolución del anfitrión, a lo que los pasos más profundos ponen números.`,
    },
  },
};

export const THE_TRANSIT_THAT_WAS_A_STAR_DEEPER_ES = {
  steps: {
    'the-two-depths': {
      title: 'Cuánto menos profunda',
      body: `Mueve <strong>Candidato</strong> a B y lee sus profundidades impar y par.`,
      prompt: 'La profundidad par como fracción de la impar',
      hints: ['Divide la profundidad par entre la impar.'],
      worked:
        '0,436 / 0,927 = 0,47. Para dos eclipses de un mismo par, la razón de profundidades es la razón de los brillos superficiales de las dos estrellas, así que la estrella que está delante en el eclipse más profundo es cerca del doble de brillante por unidad de área que la otra.',
      feedback: {
        close: 'Casi. Divide 0,436 entre 0,927.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: las dos profundidades son de un tamaño parecido, así que la razón está cerca de un medio.',
        off: '0,436 / 0,927.',
      },
    },
    'the-diluted-radius': {
      title: 'El planeta tras el resplandor',
      body: `Una curva de luz mezclada dio un planeta de 2,0 radios terrestres, y una compañera en la apertura es una magnitud más débil que la estrella. La corrección del panel es la raíz cuadrada de uno más la razón de flujos de la compañera.`,
      prompt: 'El radio verdadero del planeta',
      hints: [
        'La razón de flujos de una estrella una magnitud más débil es 10 elevado a menos 0,4, cerca de 0,398.',
      ],
      worked:
        'La razón de flujos es 0,398, la corrección es √1,398 = 1,18 y el radio 2,0 × 1,18 = 2,37 R⊕. Siempre sube: una vecina solo puede hacer que un planeta parezca menor.',
      feedback: {
        close: 'Casi. Multiplica 2,0 por la raíz cuadrada de 1 más 0,398.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: la corrección es una fracción de un radio, no un factor de diez.',
        off: '2,0 × √(1 + 10^(−0,4)).',
      },
    },
    'the-share-of-the-light': {
      title: 'Cuánta de la luz es de la vecina',
      body: `Pon el contraste de la compañera en <strong>0,5</strong> magnitudes y lee la parte de la luz de la apertura que no viene de la estrella en tránsito.`,
      prompt: 'La parte de la luz que viene de la compañera',
      hints: [
        'Es f entre 1 + f, donde f es la razón de flujos, 0,631 para media magnitud.',
      ],
      worked:
        '0,631 / 1,631 = 0,387: casi dos quintos de la luz no son de la estrella objetivo, y el radio del planeta sale demasiado pequeño por un factor de 1,28.',
      feedback: {
        close: 'Casi. La parte es f / (1 + f) con f = 10^(−0,2).',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: la parte es unas pocas decenas de por ciento.',
        off: '0,631 / 1,631 × 100.',
      },
    },
    'how-faint-is-harmless': {
      title: 'Cuán débil es inofensiva',
      body: `La dilución cambia un radio en menos de un uno por ciento cuando la corrección es menor que 1,01.`,
      prompt:
        'El contraste de la compañera con el que la corrección baja al 1 por ciento',
      hints: [
        'La corrección es la raíz cuadrada de uno más la razón de flujos. ¿Qué razón de flujos da 1,01?',
        'El contraste en magnitudes es −2,5 veces el logaritmo decimal de la razón de flujos.',
      ],
      worked:
        '−2,5 log₁₀(0,0201) = 4,24 magnitudes: una compañera más de cuatro magnitudes más débil cambia un radio en menos de un uno por ciento, y una tres magnitudes más débil en un tres.',
      feedback: {
        close: 'Casi. Toma −2,5 veces el logaritmo decimal de 0,0201.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: son unas pocas magnitudes.',
        off: '−2,5 × log₁₀(0,0201).',
      },
    },
  },
};
