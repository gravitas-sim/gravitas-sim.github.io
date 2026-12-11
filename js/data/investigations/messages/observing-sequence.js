// Spanish for what the checks of js/data/investigations/observing-sequence.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // 12,070 seconds (3.4 hours), 602 seconds (10 minutes) and 15 seconds: the same star at the same signal-to-noise takes 800 times longer on the smallest telescope than on Rubin. All three are sky-limited at this brightness, so the time is set by how much light the aperture gathers against how much sky it sees.
  '1o2v4y3':
    '{0} segundos ({1} horas), {2} segundos ({3} minutos) y {4} segundos: la misma estrella con la misma señal a ruido tarda {5} veces más en el telescopio más pequeño que en Rubin. Las tres están limitadas por el cielo con este brillo, así que el tiempo lo fija cuánta luz recoge la abertura frente a cuánto cielo ve.',
  // Set the brightness to 22, the target signal-to-noise to 20 and the exposures to 1, then read “Total exposure” for each of the three facility choices in turn.
  afivas:
    'Pon el brillo en {0}, la señal a ruido objetivo en {1} y las exposiciones en {2}, y lee «Exposición total» para cada una de las tres instalaciones por turno.',
  // 1.3 ÷ 0.73 = 1.8 pixels across the blur, a little under the two the rule asks: a star’s center will be found less well than the signal-to-noise alone promises. The 1.0 m telescope has 2.3 and Rubin 3.3 in their own seeing.
  '3x0kj9':
    '{0} ÷ {1} = {2} píxeles a través del desenfoque, algo menos de los dos que pide la regla: el centro de una estrella se hallará peor de lo que promete la señal a ruido sola. El telescopio de {3} m tiene {4} y Rubin {5} con su propio seeing.',
  // Read the pixel scale (0.73) and the seeing (1.3) of the 0.35 m telescope in the “From the instrument library” row.
  '23p5nt':
    'Lee la escala de píxel ({0}) y el seeing ({1}) del telescopio de {2} m en la fila «De la biblioteca de instrumentos».',
  // Set Rubin r, magnitude 23, two exposures, a target of 20 and the aperture radius at its opening value, 1.5, then take the total exposure.
  o6fejd:
    'Elige Rubin, r, magnitud {0}, dos exposiciones, un objetivo de {1} y el radio de la apertura en el valor con que se abre, {2}, y toma después la exposición total.',
  // The radius you typed and the exposure you took do not belong together: set the control to the radius you chose, in quarter steps from 0.5 to 2.5, and take the total exposure there.
  '1kpimnh':
    'El radio que escribiste y la exposición que tomaste no van juntos: pon el control en el radio que elegiste, en pasos de un cuarto, de {0} a {1}, y toma ahí la exposición total.',
  // That radius needs as long as the opening one, or longer. A wider circle holds more sky and the star gains little: look at smaller radii.
  '1baeiyz':
    'Ese radio necesita tanto tiempo como el radio con que se abre, o más. Un círculo más ancho contiene más cielo y la estrella gana poco: mira radios menores.',
  // Shorter than at the opening radius, but not the shortest: the exposure falls and then rises again as the circle narrows, so try the radii around yours.
  foxii3:
    'Más corta que con el radio inicial, pero no la más corta: la exposición baja y luego vuelve a subir al estrechar el círculo, así que prueba los radios cercanos al tuyo.',
  // About 35 seconds at 0.75 times the seeing, against 80 at the opening radius: less than half. A smaller circle holds less sky, until it starts to cut away the star itself. This is the best of the control’s quarter steps for this star, this sky and a point-source circle; it is not a general optimum, and a brighter star, a read-limited plan or a different seeing moves it.
  '1jenjj8':
    'Unos {0} segundos con {1} veces el seeing, frente a {2} con el radio inicial: menos de la mitad. Un círculo más pequeño contiene menos cielo, hasta que empieza a cortar la propia estrella. Este es el mejor de los pasos de un cuarto del control para esta estrella, este cielo y un círculo de fuente puntual; no es un óptimo general, y una estrella más brillante, un plan limitado por la lectura o un seeing distinto lo mueven.',
  // 443 seconds against 80: 5.6 times longer, for 6.3 times the sky’s light. The sky’s share of the noise went from 87 to 99 percent, so the exposure is now almost entirely paying for the sky.
  '1j8meav':
    '{0} segundos frente a {1}: {2} veces más, con {3} veces la luz del cielo. La parte del cielo en el ruido pasó del {4} al {5} por ciento, así que la exposición se dedica ahora casi por entero a pagar el cielo.',
  // Take the dark-sky exposure with the sky brighter by 0, then set the sky brighter by 2 magnitudes with the rest unchanged and take “Total exposure”: about 80 and 443 seconds.
  '18c4mbl':
    'Toma la exposición de cielo oscuro, con el cielo más brillante en {0}, y luego pon el cielo más brillante en {1} magnitudes con lo demás sin cambios y toma «Exposición total»: unos {2} y {3} segundos.',
  // The faint star’s exposure grows 4.7 times (43 to 204 seconds); the bright one’s grows 1.2 times (2.3 to 2.7 seconds). For a bright star the exposure is set by its own light and the camera’s read noise, and the sky is a small term even when it is 16 times brighter. A faint-source program asks for a dark night; a bright-star program can observe under the Moon.
  '6e37sd':
    'La exposición de la estrella débil crece {0} veces (de {1} a {2} segundos); la de la brillante crece {3} veces (de {4} a {5} segundos). Para una estrella brillante la exposición la fijan su propia luz y el ruido de lectura de la cámara, y el cielo es un término pequeño incluso cuando es {6} veces más brillante. Un programa de fuentes débiles pide una noche oscura; uno de estrellas brillantes puede observar con la Luna.',
  // Choose “Las Cumbres 1.0 m, V”, one exposure, a target of 20 and take “Total exposure” for each of the four cases (magnitude 20 and 17; sky brighter by 0 and 3).
  zdp01j:
    'Elige «Las Cumbres {0} m, V», una exposición, un objetivo de {1} y toma «Exposición total» para cada uno de los cuatro casos (magnitud {2} y {3}; cielo más brillante en {4} y {5}).',
  // 117.9 minutes over 30 nights, 3.93 minutes a night: 3 minutes 56 seconds, the figure of the sidereal day. The panel finds it from the sky’s turning, with no clock in the sum.
  fejyjx:
    '{0} minutos en {1} noches, {2} minutos por noche: {3} minutos {4} segundos, la cifra del día sidéreo. El panel la halla a partir del giro del cielo, sin ningún reloj en la cuenta.',
  // Set the star to Sirius and the latitude to 40, then take the “Crosses the meridian” row (minutes after noon) at 0 and at 30 nights.
  enm1ew:
    'Pon la estrella en Sirio y la latitud en {0}, y toma la fila «Cruza el meridiano» (minutos tras el mediodía) con {1} y con {2} noches.',
  // That follows from your two readings. A telescope’s control system does exactly this arithmetic to know what is on the meridian. The panel’s own crossing row is a different number for the same star: the next step finds by how much.
  '1r0jj8f':
    'Eso se sigue de tus dos lecturas. El sistema de control de un telescopio hace exactamente esta aritmética para saber qué hay en el meridiano. La propia fila de cruce del panel es un número distinto para la misma estrella: el paso siguiente halla cuánto difiere.',
  // Close, but not what the two readings give. If you copied the panel’s own crossing row, that is the panel’s number for where the star is on the date; this step asks for the crossing the sidereal time and the catalog right ascension give.
  '17b8da2':
    'Cerca, pero no es lo que dan las dos lecturas. Si copiaste la propia fila de cruce del panel, ese es el número del panel para dónde está la estrella en la fecha; este paso pide el cruce que dan el tiempo sidéreo y la ascensión recta del catálogo.',
  // Work it out from your two readings: how many clock hours from midnight until the sidereal time equals the right ascension, then to minutes after noon. Mind the sign: before midnight is fewer than 720.
  '1pwnsxu':
    'Calcúlalo a partir de tus dos lecturas: cuántas horas del reloj pasan desde la medianoche hasta que el tiempo sidéreo es igual a la ascensión recta, y pásalo luego a minutos tras el mediodía. Ojo con el signo: antes de la medianoche es menos de {0}.',
  // The two should be within a few minutes. Check that both are for the same star and night, and that yours is the crossing you worked out in minutes after noon.
  '291olm':
    'Los dos deberían estar a pocos minutos de distancia. Comprueba que ambos son de la misma estrella y la misma noche, y que el tuyo es el cruce que calculaste en minutos tras el mediodía.',
  // No gap: yours is the panel’s own number. Use the crossing you worked out from the sidereal time and the right ascension.
  '99uxbz':
    'Ninguna diferencia: el tuyo es el propio número del panel. Usa el cruce que calculaste a partir del tiempo sidéreo y la ascensión recta.',
  // The panel crosses the star a little later than the catalog arithmetic says (about 1.1 minutes for Sirius on the first night). The catalog’s right ascension is for a fixed reference, J2000.0; the panel crosses the star where it is on the date. The next step says why the two differ.
  '156jido':
    'El panel cruza la estrella algo más tarde de lo que dice la aritmética del catálogo (unos {0} minutos para Sirio la primera noche). La ascensión recta del catálogo es para una referencia fija, J{1}; el panel cruza la estrella donde está en la fecha. El paso siguiente dice por qué difieren.',
  // 10.5 hours of dark, 8.1 of them with Regulus below an airmass of 2, and 1.05 at best: the plan hands the next station an airmass of about 1.1, which is the one the exposure will use. With the Moon down all night, nothing adds to the sky.
  q3m9ik:
    '{0} horas de oscuridad, {1} de ellas con Régulo por debajo de una masa de aire de {2}, y {3} como mejor valor: el plan entrega a la estación siguiente una masa de aire de unos {4}, que es la que usará la exposición. Con la Luna bajo el horizonte toda la noche, nada se suma al cielo.',
  // Set the latitude to 30° and the night to 2025-01-29, then read “Astronomical dark” and the row for Regulus: “hours usable; best airmass”.
  '44d5bz':
    'Pon la latitud en {0}° y la fecha en {1}-{2}-{3}, y lee «Oscuridad astronómica» y la fila de Régulo: «horas utilizables; mejor masa de aire».',
  // About 59 seconds, with half the noise squared the star’s own. The exposure hands the next station a frame, and the plan a cost of a minute of telescope time. Now the same station with a target and a goal of your own.
  djxyh1:
    'Unos {0} segundos, con la mitad del ruido al cuadrado debida a la propia estrella. La exposición entrega a la estación siguiente una imagen, y al plan un coste de un minuto de tiempo de telescopio. Ahora la misma estación con un objetivo y una meta tuyos.',
  // Choose “Las Cumbres 1.0 m, V”, brightness 19, a target of 50, one exposure and an airmass of 1.1, then take “Total exposure” and “Noise budget: the target’s photons”.
  '4junnv':
    'Elige «Las Cumbres {0} m, V», brillo {1}, un objetivo de {2}, una exposición y una masa de aire de {3}, y toma «Exposición total» y «Presupuesto de ruido: los fotones del objetivo».',
  // Choose a brightness between 15 and 21 so the star can be calibrated against the standards of the next station.
  '25kxf':
    'Elige un brillo entre {0} y {1} para poder calibrar la estrella con las estrellas patrón de la estación siguiente.',
  // Choose a goal between 20 and 100: the chain below is built on goals the frame can check.
  '3g4xrl':
    'Elige una meta entre {0} y {1}: la cadena de abajo se construye sobre metas que la imagen puede comprobar.',
  // Take the total exposure from the planner row once your plan is set.
  hp4xeo:
    'Toma la exposición total de la fila del planificador cuando tu plan esté fijado.',
  // Your plan is set: the exposure above is the cost of your goal on your star. The calibration comes next; then a frame of exactly your plan tests it against the goal.
  '1gj3wmi':
    'Tu plan está fijado: la exposición de arriba es el coste de tu meta en tu estrella. A continuación viene la calibración; luego, una imagen de exactamente tu plan lo pone a prueba frente a la meta.',
  // A zero point of 24.803 and an extinction of 0.213 magnitudes per airmass, each to three thousandths, and a calibrated target good to 0.008 magnitude. The calibration station hands the report one uncertainty: 0.008.
  '1d3niwa':
    'Un punto cero de {0} y una extinción de {1} magnitudes por masa de aire, cada uno con una precisión de tres milésimas, y un objetivo calibrado con una incertidumbre de {2} magnitudes. La estación de calibración entrega al informe una incertidumbre: {3}.',
  // On the clear night read “Zero point at airmass 1”, “Extinction of the air” and the “±” after the calibrated magnitude in “Target star”.
  '1v47bqm':
    'En la noche despejada lee «Punto cero a masa de aire {0}», «Extinción del aire» y el «±» que sigue a la magnitud calibrada en «Estrella objetivo».',
  // The chain closes at your goal: the frame’s predicted signal-to-noise sits within a tenth of it, and the measured one is a single draw of the noise around the prediction. The report reads the magnitude with the total uncertainty above, which is the photon term and the calibration added in quadrature.
  oxpjba:
    'La cadena cierra en tu meta: la señal a ruido predicha de la imagen está a menos de una décima de ella, y la medida es una sola extracción del ruido en torno a la predicción. El informe da la magnitud con la incertidumbre total de arriba, que es el término de fotones y la calibración sumados en cuadratura.',
  // The frame’s predicted signal-to-noise is not near your goal. Set the planner to the plan you chose at station 2 (the telescope, brightness, goal, one exposure and an airmass of 1.1), then take the “Predicted for the frame’s own aperture” row again.
  '1ckl84o':
    'La señal a ruido predicha de la imagen no está cerca de tu meta. Pon el planificador en el plan que elegiste en la estación {0} (el telescopio, el brillo, la meta, una exposición y una masa de aire de {1}) y toma de nuevo la fila «Predicho para la abertura de la propia imagen».',
  // Type the uncertainty of the calibrated target you read at station 3, in magnitudes.
  '15o5a9j':
    'Escribe la incertidumbre del objetivo calibrado que leíste en la estación {0}, en magnitudes.',
};
