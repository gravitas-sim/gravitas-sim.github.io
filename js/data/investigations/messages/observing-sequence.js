// Spanish for what the checks of js/data/investigations/observing-sequence.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  '1o2v4y3':
    '{0} segundos ({1} horas), {2} segundos ({3} minutos) y {4} segundos: la misma estrella con la misma señal a ruido tarda {5} veces más en el telescopio más pequeño que en Rubin. Las tres están limitadas por el cielo con este brillo, así que el tiempo lo fija cuánta luz recoge la abertura frente a cuánto cielo ve.',
  afivas:
    'Pon el brillo en {0}, la señal a ruido objetivo en {1} y las exposiciones en {2}, y lee «Exposición total» para cada una de las tres instalaciones por turno.',
  '3x0kj9':
    '{0} ÷ {1} = {2} píxeles a través del desenfoque, algo menos de los dos que pide la regla: el centro de una estrella se hallará peor de lo que promete la señal a ruido sola. El telescopio de {3} m tiene {4} y Rubin {5} con su propio seeing.',
  '23p5nt':
    'Lee la escala de píxel ({0}) y el seeing ({1}) del telescopio de {2} m en la fila «De la biblioteca de instrumentos».',
  o6fejd:
    'Elige Rubin, r, magnitud {0}, dos exposiciones, un objetivo de {1} y el radio de la apertura en el valor con que se abre, {2}, y toma después la exposición total.',
  '1kpimnh':
    'El radio que escribiste y la exposición que tomaste no van juntos: pon el control en el radio que elegiste, en pasos de un cuarto, de {0} a {1}, y toma ahí la exposición total.',
  '1baeiyz':
    'Ese radio necesita tanto tiempo como el radio con que se abre, o más. Un círculo más ancho contiene más cielo y la estrella gana poco: mira radios menores.',
  foxii3:
    'Más corta que con el radio inicial, pero no la más corta: la exposición baja y luego vuelve a subir al estrechar el círculo, así que prueba los radios cercanos al tuyo.',
  '1jenjj8':
    'Unos {0} segundos con {1} veces el seeing, frente a {2} con el radio inicial: menos de la mitad. Un círculo más pequeño contiene menos cielo, hasta que empieza a cortar la propia estrella. Este es el mejor de los pasos de un cuarto del control para esta estrella, este cielo y un círculo de fuente puntual; no es un óptimo general, y una estrella más brillante, un plan limitado por la lectura o un seeing distinto lo mueven.',
  '1j8meav':
    '{0} segundos frente a {1}: {2} veces más, con {3} veces la luz del cielo. La parte del cielo en el ruido pasó del {4} al {5} por ciento, así que la exposición se dedica ahora casi por entero a pagar el cielo.',
  '18c4mbl':
    'Toma la exposición de cielo oscuro, con el cielo más brillante en {0}, y luego pon el cielo más brillante en {1} magnitudes con lo demás sin cambios y toma «Exposición total»: unos {2} y {3} segundos.',
  '6e37sd':
    'La exposición de la estrella débil crece {0} veces (de {1} a {2} segundos); la de la brillante crece {3} veces (de {4} a {5} segundos). Para una estrella brillante la exposición la fijan su propia luz y el ruido de lectura de la cámara, y el cielo es un término pequeño incluso cuando es {6} veces más brillante. Un programa de fuentes débiles pide una noche oscura; uno de estrellas brillantes puede observar con la Luna.',
  zdp01j:
    'Elige «Las Cumbres {0} m, V», una exposición, un objetivo de {1} y toma «Exposición total» para cada uno de los cuatro casos (magnitud {2} y {3}; cielo más brillante en {4} y {5}).',
  fejyjx:
    '{0} minutos en {1} noches, {2} minutos por noche: {3} minutos {4} segundos, la cifra del día sidéreo. El panel la halla a partir del giro del cielo, sin ningún reloj en la cuenta.',
  enm1ew:
    'Pon la estrella en Sirio y la latitud en {0}, y toma la fila «Cruza el meridiano» (minutos tras el mediodía) con {1} y con {2} noches.',
  '1r0jj8f':
    'Eso se sigue de tus dos lecturas. El sistema de control de un telescopio hace exactamente esta aritmética para saber qué hay en el meridiano. La propia fila de cruce del panel es un número distinto para la misma estrella: el paso siguiente halla cuánto difiere.',
  '17b8da2':
    'Cerca, pero no es lo que dan las dos lecturas. Si copiaste la propia fila de cruce del panel, ese es el número del panel para dónde está la estrella en la fecha; este paso pide el cruce que dan el tiempo sidéreo y la ascensión recta del catálogo.',
  '1pwnsxu':
    'Calcúlalo a partir de tus dos lecturas: cuántas horas del reloj pasan desde la medianoche hasta que el tiempo sidéreo es igual a la ascensión recta, y pásalo luego a minutos tras el mediodía. Ojo con el signo: antes de la medianoche es menos de {0}.',
  '291olm':
    'Los dos deberían estar a pocos minutos de distancia. Comprueba que ambos son de la misma estrella y la misma noche, y que el tuyo es el cruce que calculaste en minutos tras el mediodía.',
  '99uxbz':
    'Ninguna diferencia: el tuyo es el propio número del panel. Usa el cruce que calculaste a partir del tiempo sidéreo y la ascensión recta.',
  '156jido':
    'El panel cruza la estrella algo más tarde de lo que dice la aritmética del catálogo (unos {0} minutos para Sirio la primera noche). La ascensión recta del catálogo es para una referencia fija, J{1}; el panel cruza la estrella donde está en la fecha. El paso siguiente dice por qué difieren.',
  q3m9ik:
    '{0} horas de oscuridad, {1} de ellas con Régulo por debajo de una masa de aire de {2}, y {3} como mejor valor: el plan entrega a la estación siguiente una masa de aire de unos {4}, que es la que usará la exposición. Con la Luna bajo el horizonte toda la noche, nada se suma al cielo.',
  '44d5bz':
    'Pon la latitud en {0}° y la fecha en {1}-{2}-{3}, y lee «Oscuridad astronómica» y la fila de Régulo: «horas utilizables; mejor masa de aire».',
  djxyh1:
    'Unos {0} segundos, con la mitad del ruido al cuadrado debida a la propia estrella. La exposición entrega a la estación siguiente una imagen, y al plan un coste de un minuto de tiempo de telescopio. Ahora la misma estación con un objetivo y una meta tuyos.',
  '4junnv':
    'Elige «Las Cumbres {0} m, V», brillo {1}, un objetivo de {2}, una exposición y una masa de aire de {3}, y toma «Exposición total» y «Presupuesto de ruido: los fotones del objetivo».',
  '25kxf':
    'Elige un brillo entre {0} y {1} para poder calibrar la estrella con las estrellas patrón de la estación siguiente.',
  '3g4xrl':
    'Elige una meta entre {0} y {1}: la cadena de abajo se construye sobre metas que la imagen puede comprobar.',
  hp4xeo:
    'Toma la exposición total de la fila del planificador cuando tu plan esté fijado.',
  '1gj3wmi':
    'Tu plan está fijado: la exposición de arriba es el coste de tu meta en tu estrella. A continuación viene la calibración; luego, una imagen de exactamente tu plan lo pone a prueba frente a la meta.',
  '1d3niwa':
    'Un punto cero de {0} y una extinción de {1} magnitudes por masa de aire, cada uno con una precisión de tres milésimas, y un objetivo calibrado con una incertidumbre de {2} magnitudes. La estación de calibración entrega al informe una incertidumbre: {3}.',
  '1v47bqm':
    'En la noche despejada lee «Punto cero a masa de aire {0}», «Extinción del aire» y el «±» que sigue a la magnitud calibrada en «Estrella objetivo».',
  oxpjba:
    'La cadena cierra en tu meta: la señal a ruido predicha de la imagen está a menos de una décima de ella, y la medida es una sola extracción del ruido en torno a la predicción. El informe da la magnitud con la incertidumbre total de arriba, que es el término de fotones y la calibración sumados en cuadratura.',
  '1ckl84o':
    'La señal a ruido predicha de la imagen no está cerca de tu meta. Pon el planificador en el plan que elegiste en la estación {0} (el telescopio, el brillo, la meta, una exposición y una masa de aire de {1}) y toma de nuevo la fila «Predicho para la abertura de la propia imagen».',
  '15o5a9j':
    'Escribe la incertidumbre del objetivo calibrado que leíste en la estación {0}, en magnitudes.',
};
