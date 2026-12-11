// Spanish for what the checks of js/data/investigations/atmosphere-sequence.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // About 7 degrees north and 7 degrees east of the central meridian, with a placement uncertainty of 0.2 degree in longitude for 1.5 pixels. The disc is a sphere seen from one side, and a pixel near the middle is a small fraction of a degree: that is why the middle of the disc is the best place to read from.
  '1by7en7':
    'Unos {0} grados al norte y {1} grados al este del meridiano central, con una incertidumbre de colocación de {2} grados en longitud para {3} píxeles. El disco es una esfera vista desde un lado, y un píxel cerca del centro es una pequeña fracción de grado: por eso el centro del disco es el mejor sitio para leer.',
  // Leave the crosshair where it starts (452 across, 422 down) on day 1 and read “latitude” and “longitude” from the crosshair row.
  ompec:
    'Deja la cruz donde empieza ({0} en horizontal, {1} en vertical) el día {2} y lee «latitud» y «longitud» en la fila de la cruz.',
  // From −7.2 to 32.4 degrees in three days, 13.2 degrees a day. Two points make a rate and not a measurement of how good it is. The next step uses all the days.
  '12s0z4t':
    'De {0} a {1} grados en tres días, {2} grados al día. Dos puntos dan una velocidad, no una medida de lo buena que es. El paso siguiente usa todos los días.',
  // Set the day to 4, read the longitude in the “Author’s mark of G1” row, and divide how far it moved since day 1 by the days between.
  '1tpprid':
    'Pon el día en {0}, lee la longitud en la fila «Marca del autor de G{1}» y divide cuánto se movió desde el día {2} entre los días transcurridos.',
  // 13.17 ± 0.06 degrees a day, a period of 27.3 days between a spot facing us and facing us again. The marks lie on the line within their uncertainties. This is the period the Earth sees; it is not the Sun’s own.
  '1xwh8j0':
    '{0} ± {1} grados al día, un período de {2} días entre que una mancha nos mira y vuelve a mirarnos. Las marcas están sobre la recta dentro de sus incertidumbres. Este es el período que ve la Tierra; no es el propio del Sol.',
  // Choose G1 with the first day 1 and the last day 9 and read “Synodic rate” and “Synodic period”.
  '1shia5k':
    'Elige G{0} con el primer día {1} y el último día {2} y lee «Velocidad sinódica» y «Período sinódico».',
  // 14.13 ± 0.06 degrees a day, a period of 25.5 days (95 percent: 25.3 to 25.7). It is shorter than the synodic 27.3, as predicted. Near the equator the Sun turns in about 25 days, and nearer the poles it takes longer, which the next steps use.
  tsd8k9:
    '{0} ± {1} grados al día, un período de {2} días ({3} por ciento: de {4} a {5}). Es más corto que el sinódico, {6}, como se predijo. Cerca del ecuador el Sol gira en unos {7} días, y más cerca de los polos tarda más, y eso lo usan los pasos siguientes.',
  // Keep G1 and read “Sidereal rate” and “Sidereal period”: the synodic rate plus the Earth’s motion.
  '16gmfb6':
    'Deja G{0} y lee «Velocidad sideral» y «Período sideral»: la velocidad sinódica más el movimiento de la Tierra.',
  // 1338.90 at the Earth and 1361.60 at 1 AU: the Earth was 0.8 percent farther than one astronomical unit, so its flux was 1.7 percent lower than at 1 AU. A flux is only comparable with another once both are at the same distance.
  '6r75mj':
    '{0} en la Tierra y {1} a {2} UA: la Tierra estaba un {3} por ciento más lejos que una unidad astronómica, así que su flujo era un {4} por ciento menor que a {5} UA. Un flujo solo se puede comparar con otro cuando los dos están a la misma distancia.',
  // Use one day and read “At the Earth” and “At 1 AU” (the first and the last day are the same here).
  qjz97v:
    'Usa un día y lee «En la Tierra» y «A {0} UA» (el primer día y el último son el mismo aquí).',
  // 3.828 × 10²⁶ W and 5772 K. That is the 5772 K of the Sun in Color and Temperature, and the class G of A Universe of Stars. It is a surface that radiates like a black body, not a temperature you could measure with a thermometer anywhere on the Sun.
  '1yil41t':
    '{0} × {1}²⁶ W y {2} K. Esos son los {3} K del Sol en Color y temperatura, y la clase G de Un universo de estrellas. Es una superficie que irradia como un cuerpo negro, no una temperatura que se pudiera medir con un termómetro en ningún punto del Sol.',
  // Set the days to 6 with the correction on, and read “The Sun’s luminosity” and “Effective temperature”.
  pxr9q:
    'Pon los días en {0} con la corrección activada, y lee «La luminosidad del Sol» y «Temperatura efectiva».',
  // About 2,094 K, with a 95 percent interval from 2,063 to 2,125 K. It is the temperature of a blackbody that gives the depth in that band if no reflected light is in it: an assumption, stated, not a measurement of the ground.
  c9fynz:
    'Unos {0} K, con un intervalo del {1} por ciento de {2} a {3} K. Es la temperatura de un cuerpo negro que da la profundidad en esa banda si no hay luz reflejada en ella: un supuesto, declarado, no una medida del suelo.',
  // Choose Planet X, set “Reflected light” to “assume none” and read “Brightness temperature, band C”.
  usiuz0:
    'Elige Planeta X, pon «Luz reflejada» en «suponer que no hay» y lee «Temperatura de brillo, banda C».',
  // Band A reads 2,171 K and band B 2,067 K, 104 K apart. Each depth carries 40 ppm of noise, which is the spread you see, so the four numbers are four readings of one temperature, not four temperatures.
  x6tzg4:
    'La banda A marca {0} K y la banda B {1} K, a {2} K una de otra. Cada profundidad lleva {3} ppm de ruido, que es la dispersión que ves, así que los cuatro números son cuatro lecturas de una sola temperatura, no cuatro temperaturas.',
  // Read the four “Brightness temperature” rows for Planet X with the reflected light set to “assume none”, and report the highest and the lowest.
  jtvi8d:
    'Lee las cuatro filas «Temperatura de brillo» del planeta X con la luz reflejada en «suponer que no hay», y anota la más alta y la más baja.',
  // The temperature you entered is not the one the slider was at when you took the chi-square. Enter the temperature you read the chi-square at.
  lpqc3x:
    'La temperatura que escribiste no es la que tenía el deslizador cuando tomaste el chi cuadrado. Escribe la temperatura a la que leíste el chi cuadrado.',
  // The least chi-square is 6.5 at 2,090 K, a little above the 4 or so of a good fit: with four points and noise, that is what one blackbody gives. A single temperature fits all four bands of Planet X.
  '1od5nd9':
    'El chi cuadrado más bajo es {0} a {1} K, algo por encima de los {2} o así de un buen ajuste: con cuatro puntos y ruido, eso es lo que da un cuerpo negro. Una sola temperatura ajusta las cuatro bandas del planeta X.',
  // The chi-square is still falling, or you have gone past its lowest point. Move “My blackbody temperature” in smaller steps until a step either way raises the chi-square, and take the “My blackbody against the four depths” row there.
  '1tjv2nh':
    'El chi cuadrado aún está bajando, o te has pasado de su punto más bajo. Mueve «Mi temperatura de cuerpo negro» con pasos más pequeños hasta que un paso en cualquier sentido haga mayor el chi cuadrado, y toma ahí la fila «Mi cuerpo negro frente a las cuatro profundidades».',
  // None. At 8 planet radii, reflected light with an albedo of up to 0.3 could be 4,688 ppm, more than the largest of the four depths, 2,817 ppm. A depth is not turned into a temperature until you say what the reflected light is, which is why the instrument refuses and why “assume none” is a stated assumption.
  '1j6w9an':
    'Ninguna. A {0} radios planetarios, la luz reflejada con un albedo de hasta {1} podría ser de {2} ppm, más que la mayor de las cuatro profundidades, {3} ppm. Una profundidad no se convierte en temperatura hasta que dices cuál es la luz reflejada, y por eso el instrumento se niega y por eso «suponer que no hay» es un supuesto declarado.',
  // Set “Reflected light” to “allow for it” and count the rows that give a temperature; each one that does not says it is not converted.
  x3cqul:
    'Pon «Luz reflejada» en «tenerla en cuenta» y cuenta las filas que dan una temperatura; cada una que no la da dice que no se convierte.',
  // Band C reads about 1,780 K, 314 K below the 2,094 K of Planet X, while bands A, B and D read 2,171, 2,067 and 2,088 K, as before. One band has moved and the other three have not.
  '1wcirly':
    'La banda C marca unos {0} K, {1} K menos que los {2} K del planeta X, mientras que las bandas A, B y D marcan {3}, {4} y {5} K, como antes. Una banda se ha movido y las otras tres no.',
  // Choose Planet Y, set “Reflected light” to “assume none” and take the four “Brightness temperature” rows.
  '14zycm4':
    'Elige Planeta Y, pon «Luz reflejada» en «suponer que no hay» y toma las cuatro filas «Temperatura de brillo».',
  // The albedo you entered is not the one the slider was at when you took the chi-square. Enter the albedo you read the chi-square at.
  '1h3cqdp':
    'El albedo que escribiste no es el que tenía el deslizador cuando tomaste el chi cuadrado. Escribe el albedo al que leíste el chi cuadrado.',
  // The least chi-square is 31.2 at an albedo of 0.35, a little above the 23 expected for 24 points: it is what one Lambert curve gives with this noise. Moving 0.05 either way raises it to 186 and 191, so the curve fixes the albedo.
  '1izz34r':
    'El chi cuadrado más bajo es {0} con un albedo de {1}, algo por encima de los {2} que se esperan para {3} puntos: es lo que da una curva de Lambert con este ruido. Moverlo {4} en un sentido o en otro lo sube a {5} y {6}, así que la curva fija el albedo.',
  // The chi-square is still falling, or you have gone past its lowest point. Move “My geometric albedo” in steps of 0.01 until a step either way raises the chi-square, and take the “My albedo against the curve” row there.
  '1o0fja7':
    'El chi cuadrado aún está bajando, o te has pasado de su punto más bajo. Mueve «Mi albedo geométrico» en pasos de {0} hasta que un paso en cualquier sentido haga mayor el chi cuadrado, y toma ahí la fila «Mi albedo frente a la curva».',
  // A geometric albedo of 0.35, between 0.34 and 0.36 at 95 percent, and a Bond albedo of 0.52, which is 3/2 of it. The albedo found is the albedo of a Lambert sphere: a different kind of surface would give a different number.
  '16n39nt':
    'Un albedo geométrico de {0}, entre {1} y {2} al {3} por ciento, y un albedo de Bond de {4}, que es {5}/{6} de él. El albedo hallado es el de una esfera de Lambert: otro tipo de superficie daría otro número.',
  // Choose Planet P and read “Geometric albedo of a Lambert sphere that fits” and “Bond albedo of that Lambert sphere”.
  ol39ir:
    'Elige Planeta P y lee «Albedo geométrico de la esfera de Lambert que ajusta» y «Albedo de Bond de esa esfera de Lambert».',
  // About 82, and no albedo takes it lower. A curve that a model describes would come near 23; this one stays far above it however you move the albedo, so the height is not what is wrong: the shape is. The next step sets your choice beside your own lowest chi-square.
  '1oxzglr':
    'Unos {0}, y ningún albedo lo baja más. Una curva que un modelo describe se acercaría a {1}; esta se queda muy por encima por mucho que muevas el albedo, así que lo que falla no es la altura: es la forma. El paso siguiente pone tu elección junto a tu propio chi cuadrado más bajo.',
  // That is not yet the lowest chi-square. Choose Planet Q, then move “My geometric albedo” in steps of 0.01 until a step either way raises the chi-square, and take the “My albedo against the curve” row there.
  '1wdalhk':
    'Ese todavía no es el chi cuadrado más bajo. Elige Planeta Q y luego mueve «Mi albedo geométrico» en pasos de {0} hasta que un paso en cualquier sentido haga mayor el chi cuadrado, y toma ahí la fila «Mi albedo frente a la curva».',
};
