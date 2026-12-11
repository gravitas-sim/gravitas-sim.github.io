// Spanish for what the checks of js/data/investigations/measurement-images.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // The star shifted 549 mas in 1.92 years: 0.287 arcsec a year if it were all motion. The result carries its label: a shift under a fixed-motion assumption, not a parallax, so there is no distance in it.
  '1b9pq95':
    'La estrella se desplazó {0} mas en {1} años: {2} segundos de arco por año si todo fuera movimiento. El resultado lleva su etiqueta: un desplazamiento bajo un supuesto de movimiento fijo, no un paralaje, así que no hay en él ninguna distancia.',
  // Choose the two-epoch shift with 14 epochs, then read “Size of the shift” and “Rate if it were all motion”.
  cex09p:
    'Elige el desplazamiento entre dos épocas con {0} épocas y lee después «Tamaño del desplazamiento» y «Velocidad si todo fuera movimiento».',
  // A chi-square of 1576 for 24 degrees of freedom: each position misses the line by about eight of its own error bars, where a line that described the star would miss by about one. The tool says the residuals are not consistent with the errors, and the straight line is refused as a description.
  wijwbt:
    'Un chi cuadrado de {0} con {1} grados de libertad: cada posición se aparta de la recta en unas ocho de sus propias barras de error, mientras que una recta que describiera la estrella se apartaría en una, más o menos. La herramienta dice que los residuos no son coherentes con los errores, y la recta se rechaza como descripción.',
  // Choose the proper motion with 14 epochs, then read “Chi-square of the fit” and “Degrees of freedom”.
  '1eqgi27':
    'Elige el movimiento propio con {0} épocas y lee después «Chi cuadrado del ajuste» y «Grados de libertad».',
  // A parallax of 60.3 ± 1.5 mas is a distance of about 16.6 parsecs, and the residuals are now consistent with the errors (chi-square 13.2 for 23 degrees of freedom). A model with the loop describes the star; one without it did not.
  '1oow1og':
    'Un paralaje de {0} ± {1} mas es una distancia de unos {2} pársecs, y los residuos ya son coherentes con los errores (chi cuadrado {3} con {4} grados de libertad). Un modelo con el lazo describe la estrella; uno sin él no la describía.',
  // Choose parallax and motion with 14 epochs, then read “Parallax, relative”, its uncertainty and “Distance, 1 over the parallax”.
  es6c4u:
    'Elige paralaje y movimiento con {0} épocas y lee después «Paralaje, relativo», su incertidumbre y «Distancia, {1} sobre el paralaje».',
  // Eight epochs give 61.4 ± 2.3 mas, against 60.3 ± 1.5 with all fourteen: nearly the same parallax with a wider bar. Seven epochs cover 0.88 of a year and are refused; eight cover 1.03 years. A refusal is a result, not a failure.
  '1smu97a':
    'Ocho épocas dan {0} ± {1} mas, frente a {2} ± {3} con las catorce: casi el mismo paralaje con una barra más ancha. Siete épocas cubren {4} de un año y se rechazan; ocho cubren {5} años. Un rechazo es un resultado, no un fallo.',
  // The panel gave a parallax at a lower count too. Lower “Epochs used” one at a time, and record the lowest count at which it still gives a number.
  '9r5re4':
    'El panel dio también un paralaje con un recuento menor. Baja «Épocas usadas» de una en una y anota el recuento más bajo con el que todavía da un número.',
  // The panel gives no parallax at that count. Raise “Epochs used” until the status changes, and record the first count that gives a number.
  '119jxfi':
    'El panel no da ningún paralaje con ese recuento. Sube «Épocas usadas» hasta que cambie el estado y anota el primer recuento que da un número.',
  // Read “Parallax, relative” at the count you recorded, with parallax and motion fitted.
  b9a041:
    'Lee «Paralaje, relativo» con el recuento que anotaste, con paralaje y movimiento ajustados.',
  // A chi-square of 5225 for 19 degrees of freedom: each position misses the circle by about sixteen of its own error bars. The panel refuses the fit and gives no orbit.
  '1ibzygy':
    'Un chi cuadrado de {0} con {1} grados de libertad: cada posición se aparta del círculo en unas dieciséis de sus propias barras de error. El panel rechaza el ajuste y no da ninguna órbita.',
  // Set “Orbit model” to circular with 12 epochs, then read the chi-square in the panel’s refusal.
  '1tvx17k':
    'Pon «Modelo de órbita» en circular con {0} épocas y lee después el chi cuadrado en el rechazo del panel.',
  // The period holds at 14.15, 14.18 and 14.13 years while its uncertainty falls from 0.16 to 0.09 to 0.06: more of the orbit does not move the period, it narrows it. Twelve epochs cover 1.16 of a period, the first count that covers more than one; below eight epochs the panel gives no orbit.
  '1oiarpa':
    'El período se mantiene en {0}, {1} y {2} años mientras su incertidumbre baja de {3} a {4} y a {5}: más órbita no mueve el período, lo estrecha. Doce épocas cubren {6} de un período, el primer recuento que cubre más de uno; con menos de ocho épocas el panel no da ninguna órbita.',
  // Choose the elliptical orbit, set “Epochs used” to 8, 10 and 12 in turn, and take “Period” and “Uncertainty of the period” at each count.
  '1wwrcxr':
    'Elige la órbita elíptica, pon «Épocas usadas» en {0}, {1} y {2} por turno, y toma «Período» e «Incertidumbre del período» con cada recuento.',
  // The two stars together weigh about 3.8 solar masses, between 3.3 and 4.2 at 68 percent. The interval is lopsided and wide, because the mass goes as the cube of the distance and the parallax is known to 4 percent.
  ljcqgr:
    'Las dos estrellas juntas pesan unas {0} masas solares, entre {1} y {2} al {3} por ciento. El intervalo es asimétrico y ancho, porque la masa va como el cubo de la distancia y el paralaje se conoce con un {4} por ciento de incertidumbre.',
  // Set “Parallax” to 100 mas, then take “Parallax used” and “Mass sum” again.
  '1je0ydy':
    'Pon «Paralaje» en {0} mas y toma de nuevo «Paralaje usado» y «Suma de masas».',
  // Use the elliptical orbit with 12 epochs and the parallax at 100 mas, then take the axis, the period, the parallax and the mass sum.
  '4c59m6':
    'Usa la órbita elíptica con {0} épocas y el paralaje en {1} mas, y toma el semieje mayor, el período, el paralaje y la suma de masas.',
  // Thirty sources and no flags. Whether that is every star is something the list cannot say: it holds what stood out of the noise, and says nothing of what did not. Here the truth is known and the next step looks at it; in a real frame it never is.
  '1ce5xs0':
    'Treinta fuentes y ninguna con marca. Que sean todas las estrellas es algo que la lista no puede decir: contiene lo que sobresalió del ruido y no dice nada de lo que no sobresalió. Aquí se conoce la verdad y el paso siguiente la mira; en un cuadro real nunca se conoce.',
  // Set “Threshold” to 4 σ, then read “Sources listed” and “Sources carrying a flag”.
  '644gar':
    'Pon «Umbral» en {0} σ y lee «Fuentes listadas» y «Fuentes con una marca».',
  // Forty-four sources, seven of them noise. The threshold bought seven more stars, 37 of the 40 now listed, and cost seven places that are only noise that crossed it. At 2 sigma the list has 73 sources and 36 are noise.
  '1ive01x':
    'Cuarenta y cuatro fuentes, siete de ellas ruido. El umbral compró siete estrellas más, {0} de las {1} que figuran ahora en la lista, y costó siete lugares que son solo ruido que lo cruzó. A {2} sigmas la lista tiene {3} fuentes y {4} son ruido.',
  // Set “Threshold” to 2.5 σ, switch “Placed stars” to shown, then take “Sources listed” and “Sources that are not a star that was placed”.
  '1xmr5qh':
    'Pon «Umbral» en {0} σ, cambia «Estrellas colocadas» a mostradas y toma después «Fuentes listadas» y «Fuentes que no son una estrella colocada».',
  // Six stars give a width of 3.00 ± 0.02 pixels, and a Gaussian and a Moffat model agree on it. It is the width of the stars in this frame and nowhere else: a different night, a different focus would give another.
  r6t3w4:
    'Seis estrellas dan un ancho de {0} ± {1} píxeles, y un modelo gaussiano y uno de Moffat coinciden en él. Es el ancho de las estrellas en este cuadro y en ningún otro: otra noche u otro enfoque darían uno distinto.',
  // Set “Threshold” to 4 σ with the truth hidden, then read “Stars used for the width” and “Width of the stars”.
  mw70r7:
    'Pon «Umbral» en {0} σ con la verdad oculta y lee «Estrellas usadas para el ancho» y «Ancho de las estrellas».',
  // All 34 of the brightest were found, and 12 of 39 in the bin from −2.5 to −2.2: 31 percent, with a 68 percent interval of 23 to 40. A share of a few dozen added stars is a measured fraction, and carries the binomial uncertainty of that few.
  cczgn2:
    'Se hallaron todas las {0} más brillantes, y {1} de {2} en el intervalo de magnitud de {3} a {4}: el {5} por ciento, con un intervalo del {6} por ciento de {7} a {8}. Una proporción sobre unas pocas decenas de estrellas añadidas es una fracción medida, y lleva la incertidumbre binomial de esas pocas.',
  // Use the threshold 4 σ and the width 3 px, then read the two bins’ shares (“Magnitude −3.4 to −3.1” and “Magnitude −2.5 to −2.2”).
  '17e2x3y':
    'Usa el umbral de {0} σ y el ancho de {1} px, y lee las proporciones de los dos intervalos («Magnitud {2} a {3}» y «Magnitud {4} a {5}»).',
  // Half are found at magnitude −2.47 (the interval’s edges cross at −2.52 and −2.42) and nine in ten at −2.87. The detector goes from nearly always finding a star to missing every second one in less than half a magnitude.
  ywszsk:
    'La mitad se halla en la magnitud {0} (los extremos del intervalo cruzan en {1} y {2}) y nueve de cada diez en {3}. El detector pasa de hallar casi siempre una estrella a dejar escapar una de cada dos en menos de media magnitud.',
  // Use the threshold 4 σ and the width 3 px, then read “Magnitude at 50 percent found” and “Magnitude at 90 percent found”.
  '1a9eodx':
    'Usa el umbral de {0} σ y el ancho de {1} px, y lee «Magnitud con el {2} por ciento hallado» y «Magnitud con el {3} por ciento hallado».',
};
