// Spanish for what the checks of js/data/investigations/atmosphere-sequence.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  '1by7en7':
    'Unos {0} grados al norte y {1} grados al este del meridiano central, con una incertidumbre de colocación de {2} grados en longitud para {3} píxeles. El disco es una esfera vista desde un lado, y un píxel cerca del centro es una pequeña fracción de grado: por eso el centro del disco es el mejor sitio para leer.',
  ompec:
    'Deja la cruz donde empieza ({0} en horizontal, {1} en vertical) el día {2} y lee «latitud» y «longitud» en la fila de la cruz.',
  '12s0z4t':
    'De {0} a {1} grados en tres días, {2} grados al día. Dos puntos dan una velocidad, no una medida de lo buena que es. El paso siguiente usa todos los días.',
  '1tpprid':
    'Pon el día en {0}, lee la longitud en la fila «Marca del autor de G{1}» y divide cuánto se movió desde el día {2} entre los días transcurridos.',
  '1xwh8j0':
    '{0} ± {1} grados al día, un período de {2} días entre que una mancha nos mira y vuelve a mirarnos. Las marcas están sobre la recta dentro de sus incertidumbres. Este es el período que ve la Tierra; no es el propio del Sol.',
  '1shia5k':
    'Elige G{0} con el primer día {1} y el último día {2} y lee «Velocidad sinódica» y «Período sinódico».',
  tsd8k9:
    '{0} ± {1} grados al día, un período de {2} días ({3} por ciento: de {4} a {5}). Es más corto que el sinódico, {6}, como se predijo. Cerca del ecuador el Sol gira en unos {7} días, y más cerca de los polos tarda más, y eso lo usan los pasos siguientes.',
  '16gmfb6':
    'Deja G{0} y lee «Velocidad sideral» y «Período sideral»: la velocidad sinódica más el movimiento de la Tierra.',
  '6r75mj':
    '{0} en la Tierra y {1} a {2} UA: la Tierra estaba un {3} por ciento más lejos que una unidad astronómica, así que su flujo era un {4} por ciento menor que a {5} UA. Un flujo solo se puede comparar con otro cuando los dos están a la misma distancia.',
  qjz97v:
    'Usa un día y lee «En la Tierra» y «A {0} UA» (el primer día y el último son el mismo aquí).',
  '1yil41t':
    '{0} × {1}²⁶ W y {2} K. Esos son los {3} K del Sol en Color y temperatura, y la clase G de Un universo de estrellas. Es una superficie que irradia como un cuerpo negro, no una temperatura que se pudiera medir con un termómetro en ningún punto del Sol.',
  pxr9q:
    'Pon los días en {0} con la corrección activada, y lee «La luminosidad del Sol» y «Temperatura efectiva».',
  c9fynz:
    'Unos {0} K, con un intervalo del {1} por ciento de {2} a {3} K. Es la temperatura de un cuerpo negro que da la profundidad en esa banda si no hay luz reflejada en ella: un supuesto, declarado, no una medida del suelo.',
  usiuz0:
    'Elige Planeta X, pon «Luz reflejada» en «suponer que no hay» y lee «Temperatura de brillo, banda C».',
  x6tzg4:
    'La banda A marca {0} K y la banda B {1} K, a {2} K una de otra. Cada profundidad lleva {3} ppm de ruido, que es la dispersión que ves, así que los cuatro números son cuatro lecturas de una sola temperatura, no cuatro temperaturas.',
  jtvi8d:
    'Lee las cuatro filas «Temperatura de brillo» del planeta X con la luz reflejada en «suponer que no hay», y anota la más alta y la más baja.',
  lpqc3x:
    'La temperatura que escribiste no es la que tenía el deslizador cuando tomaste el chi cuadrado. Escribe la temperatura a la que leíste el chi cuadrado.',
  '1od5nd9':
    'El chi cuadrado más bajo es {0} a {1} K, algo por encima de los {2} o así de un buen ajuste: con cuatro puntos y ruido, eso es lo que da un cuerpo negro. Una sola temperatura ajusta las cuatro bandas del planeta X.',
  '1tjv2nh':
    'El chi cuadrado aún está bajando, o te has pasado de su punto más bajo. Mueve «Mi temperatura de cuerpo negro» con pasos más pequeños hasta que un paso en cualquier sentido haga mayor el chi cuadrado, y toma ahí la fila «Mi cuerpo negro frente a las cuatro profundidades».',
  '1j6w9an':
    'Ninguna. A {0} radios planetarios, la luz reflejada con un albedo de hasta {1} podría ser de {2} ppm, más que la mayor de las cuatro profundidades, {3} ppm. Una profundidad no se convierte en temperatura hasta que dices cuál es la luz reflejada, y por eso el instrumento se niega y por eso «suponer que no hay» es un supuesto declarado.',
  x3cqul:
    'Pon «Luz reflejada» en «tenerla en cuenta» y cuenta las filas que dan una temperatura; cada una que no la da dice que no se convierte.',
  '1wcirly':
    'La banda C marca unos {0} K, {1} K menos que los {2} K del planeta X, mientras que las bandas A, B y D marcan {3}, {4} y {5} K, como antes. Una banda se ha movido y las otras tres no.',
  '14zycm4':
    'Elige Planeta Y, pon «Luz reflejada» en «suponer que no hay» y toma las cuatro filas «Temperatura de brillo».',
  '1h3cqdp':
    'El albedo que escribiste no es el que tenía el deslizador cuando tomaste el chi cuadrado. Escribe el albedo al que leíste el chi cuadrado.',
  '1izz34r':
    'El chi cuadrado más bajo es {0} con un albedo de {1}, algo por encima de los {2} que se esperan para {3} puntos: es lo que da una curva de Lambert con este ruido. Moverlo {4} en un sentido o en otro lo sube a {5} y {6}, así que la curva fija el albedo.',
  '1o0fja7':
    'El chi cuadrado aún está bajando, o te has pasado de su punto más bajo. Mueve «Mi albedo geométrico» en pasos de {0} hasta que un paso en cualquier sentido haga mayor el chi cuadrado, y toma ahí la fila «Mi albedo frente a la curva».',
  '16n39nt':
    'Un albedo geométrico de {0}, entre {1} y {2} al {3} por ciento, y un albedo de Bond de {4}, que es {5}/{6} de él. El albedo hallado es el de una esfera de Lambert: otro tipo de superficie daría otro número.',
  ol39ir:
    'Elige Planeta P y lee «Albedo geométrico de la esfera de Lambert que ajusta» y «Albedo de Bond de esa esfera de Lambert».',
  '1oxzglr':
    'Unos {0}, y ningún albedo lo baja más. Una curva que un modelo describe se acercaría a {1}; esta se queda muy por encima por mucho que muevas el albedo, así que lo que falla no es la altura: es la forma. El paso siguiente pone tu elección junto a tu propio chi cuadrado más bajo.',
  '1wdalhk':
    'Ese todavía no es el chi cuadrado más bajo. Elige Planeta Q y luego mueve «Mi albedo geométrico» en pasos de {0} hasta que un paso en cualquier sentido haga mayor el chi cuadrado, y toma ahí la fila «Mi albedo frente a la curva».',
};
