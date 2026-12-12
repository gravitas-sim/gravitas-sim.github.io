// =============================================================================
// The classroom activities' words, in Spanish
// -----------------------------------------------------------------------------
// Split out of ./es.teaching.js because two very different readers shared one
// catalog. /teaching/ reads all of it; the application reads only these
// `teach.activity.*` strings - an activity's title, its objectives and each
// format's opening - which is what js/activities/activityBridge.js registers
// when somebody opens an activity link.
//
// Before the split the bridge pulled the whole showcase page's prose into the
// application's lazy chunks: the cycle, the journey, the instrument
// descriptions, the demonstrations, the access notes, the evaluation template
// and the feedback form, in both languages, none of which the application can
// render. Fifty-seven kilobytes of a page the simulation never shows.
//
// ./es.teaching.js still exports everything by spreading this in, so the showcase
// page and every test that reads one catalog are unchanged.
// =============================================================================

export const ES_ACTIVITIES = {
  'teach.activity.duration': 'unos {n} minutos',
  'teach.activity.format.demonstration': 'Demostración',
  'teach.activity.format.guided': 'Actividad guiada',
  'teach.activity.format.lab': 'Práctica completa',

  'teach.activity.orbital-speed.title':
    'Movimiento orbital: ¿por qué cambian de velocidad los planetas?',
  'teach.activity.orbital-speed.question':
    'Un planeta en una órbita elíptica fija acelera y frena, sin que nada lo empuje y sin quemar combustible. ¿Qué se intercambia y qué se conserva?',
  'teach.activity.orbital-speed.audience':
    'Astronomía introductoria o física con álgebra. Sirve proyectada ante toda la clase, por parejas frente a un ordenador o como sesión de práctica.',
  'teach.activity.orbital-speed.prerequisites':
    'Basta con saber que la gravedad atrae dos masas y se debilita con la distancia. No hace falta cálculo, ni haber trabajado antes con elipses, ni conocer el momento angular: la actividad lo construye.',
  'teach.activity.orbital-speed.objective.1':
    'Predecir en qué punto de una órbita elíptica se mueve más rápido un planeta, y explicar por qué',
  'teach.activity.orbital-speed.objective.2':
    'Medir la velocidad y la distancia en el punto más cercano y en el más lejano, y enunciar la relación entre ambas',
  'teach.activity.orbital-speed.objective.3':
    'Explicar el cambio de velocidad mediante una magnitud conservada, e identificar qué le hace y qué no le hace la gravedad',

  'teach.activity.orbital-speed.demonstration.for':
    'Proyectada, dirigida por el profesorado',
  'teach.activity.orbital-speed.demonstration.intro':
    'Una predicción, el movimiento y la razón, en lo que se tarda en cambiar de tema. Pide a la clase que se moje antes de que nada se mueva; las porciones de área igual del final son la recompensa. Evalúa la predicción y si la clase sabe relacionarla con las áreas iguales; nadie mide nada ni escribe.',
  'teach.activity.orbital-speed.demonstration.closing':
    'Cierra preguntando qué tendría que pasar para que un planeta se moviera a velocidad constante. La respuesta —una órbita circular, donde la distancia nunca cambia— es la que demuestra que han entendido la idea y no solo la frase.',

  // --- Las tres rutas cortas de /teaching/ ----------------------------------
  'teach.activity.format.route': 'Ruta corta',

  'teach.activity.orbital-speed.route.for': 'Una persona, en un ordenador',
  'teach.activity.orbital-speed.route.intro':
    'Comprométete a dónde se mueve más rápido el planeta antes de que nada corra. Tu respuesta queda registrada y sin corregir hasta que la medida la resuelva: decide el experimento, no la clave de respuestas. Después ejecútalo, lee la velocidad y la distancia en ambos extremos con el vigía de eventos y di qué se está intercambiando. Esta ruta evalúa la predicción, las dos lecturas y una explicación escrita. Deja fuera la forma de la elipse, las porciones de área igual y la tercera ley.',
  'teach.activity.orbital-speed.route.closing':
    'Leíste la velocidad y la distancia en el punto más cercano y en el más lejano de una órbita, y la tabla calculó la razón entre las dos velocidades: el planeta va mucho más rápido cuando está más cerca. La velocidad cambia porque se conserva el momento angular: la gravedad tira a lo largo de la línea que une los dos cuerpos y no ejerce par respecto a la estrella. Multiplica cada velocidad por su distancia y los productos saldrán casi iguales; esta ruta no te lo pedía. La investigación completa lleva esas mismas lecturas a las tres leyes de Kepler y a dónde dejan de valer.',

  'teach.activity.binary-planets.title':
    'Planetas alrededor de dos estrellas: ¿dónde sobrevive una órbita?',
  'teach.activity.binary-planets.question':
    'Un planeta orbita una de las estrellas de un par binario cerrado. ¿Hasta dónde puede empezar y seguir ahí veinte periodos binarios después?',
  'teach.activity.binary-planets.audience':
    'Astronomía introductoria, o cualquiera que conozca el problema de dos cuerpos y esté listo para ver su límite. Sin cálculo.',
  'teach.activity.binary-planets.prerequisites':
    'Conviene saber qué es una órbita y que una órbita de dos cuerpos se repite. No se supone nada sobre estabilidad, resonancia ni caos: la comparación es la introducción.',
  'teach.activity.binary-planets.objective.1':
    'Predecir si un planeta situado a una fracción dada de la separación binaria sobrevive, y comprometerse antes de ejecutarlo',
  'teach.activity.binary-planets.objective.2':
    'Leer la ejecución que sigue y decir qué significa «expulsado» como medida y no como palabra',
  'teach.activity.binary-planets.route.for':
    'Una persona, dos ejecuciones de la misma binaria',
  'teach.activity.binary-planets.route.intro':
    'Primero ejecuta el planeta donde empieza, a 0,15 de la separación binaria, durante veinte periodos (media minuto, más o menos). Después predice qué ocurre al llevarlo a 0,30, ejecútalo y lee cuándo se marchó. La binaria, la semilla y los veinte periodos son los mismos: lo único que cambia entre las dos ejecuciones es dónde empieza el planeta. Esta ruta evalúa una predicción hecha frente a una referencia, un tiempo leído en una ejecución y qué significa «expulsado»; deja fuera el barrido en cinco separaciones, la comprobación con un paso menor y el planeta que gira alrededor de las dos estrellas.',
  'teach.activity.binary-planets.route.closing':
    'Dos ejecuciones de un sistema con semilla fija que difieren en un número son un experimento controlado, y la segunda termina con el planeta desligado en vez de en una órbita más ancha. La investigación completa lo repite en cinco separaciones, pregunta si el límite que encuentra es física o aritmética, y lo vuelve a comprobar con un paso de integración menor.',

  'teach.activity.star-sizes.title':
    'Dos estrellas, una temperatura: ¿cuál es más grande?',
  'teach.activity.star-sizes.question':
    'Dos estrellas tienen la misma temperatura superficial y una es trescientas veces más luminosa. ¿Qué dice eso de sus tamaños, y cómo lo sabrías?',
  'teach.activity.star-sizes.audience':
    'Astronomía introductoria. La aritmética es una raíz cuadrada; lo importante es que un tamaño que nadie puede resolver se puede medir igualmente.',
  'teach.activity.star-sizes.prerequisites':
    'Conviene saber que una superficie más caliente radia más por unidad de área. La relación entre luminosidad, radio y temperatura se construye aquí, no se supone.',
  'teach.activity.star-sizes.objective.1':
    'Predecir la razón de radios de dos estrellas a partir de sus luminosidades con la misma temperatura',
  'teach.activity.star-sizes.objective.2':
    'Leer el radio de cada estrella en la ficha de comparación y situar un punto en el diagrama H–R por su temperatura y su luminosidad',
  'teach.activity.star-sizes.route.for': 'Una persona, en un ordenador',
  'teach.activity.star-sizes.route.intro':
    'Hay dos estrellas sobre el lienzo y en el diagrama de al lado. Comprométete a una razón de radios y después selecciona cada una y lee los números que da la ficha de comparación. Luego usa el diagrama en el que viven esas estrellas: coloca su cursor, lee la temperatura y la luminosidad y muévete de lado a una luminosidad fija. Los números vienen de trazas evolutivas publicadas, no de la simulación, y la ficha lo dice. Esta ruta evalúa la predicción, los radios, los dos ejes y el movimiento de lado; no pregunta cuál de temperatura, luminosidad y radio se midió y cuál se dedujo.',
  'teach.activity.star-sizes.route.closing':
    'La luminosidad es el área de la superficie por lo que radia cada metro cuadrado, así que a temperatura fija el radio va como la raíz cuadrada de la luminosidad. Trescientas veces la luz son unas diecisiete veces el radio. La investigación completa construye así todo el diagrama H–R y después pregunta qué habría visto y qué no un sondeo de estrellas reales.',

  'teach.activity.orbital-speed.guided.for':
    'Una persona o una pareja, frente a un ordenador',
  'teach.activity.orbital-speed.guided.intro':
    'Mueve el control de excentricidad para ver cómo la forma de una elipse depende de ella, comprométete con una predicción sobre la velocidad y deja que la simulación se detenga en los dos momentos que la resuelven. Las mediciones se adjuntan al cuaderno según las tomas. El control dibuja su propia elipse y no cambia la órbita que mides. Esta actividad evalúa la predicción, las dos lecturas, la explicación y las porciones de área igual; deja fuera dónde está la estrella y la tercera ley.',
  'teach.activity.orbital-speed.guided.closing':
    'Para transferir lo aprendido: pon el control de excentricidad en 0,7 y después en 0,3, y di en cuál de las dos las velocidades en el punto más cercano y en el más lejano diferirían más, y por qué. El control solo dibuja la forma y la simulación no mide esas órbitas, así que la comprobación es tu propia explicación, no una lectura.',

  'teach.activity.orbital-speed.lab.for':
    'Una sesión completa, individualmente o por parejas',
  'teach.activity.orbital-speed.lab.intro':
    'Las dos primeras leyes, medidas en vez de afirmadas: dónde está la estrella y qué hay en el foco vacío, cómo se define la forma, una predicción sobre la velocidad comprobada en ambos extremos con el vigía de eventos, las áreas iguales y dónde deja de funcionar el razonamiento. Deja fuera la tercera ley: no se mide ningún periodo.',
  'teach.activity.orbital-speed.lab.closing':
    'Todo lo que mediste fue en una sola órbita alrededor de una sola estrella, así que las velocidades en sus dos extremos se pueden comparar directamente. El último paso pregunta dónde falla esa descripción: en un par de masas comparables, donde ninguno de los dos cuerpos orbita simplemente al otro. La tercera ley, y cómo un periodo permite pesar una estrella, están en la investigación completa.',
};
