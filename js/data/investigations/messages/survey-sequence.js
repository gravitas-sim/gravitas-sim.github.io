// Spanish for what the checks of js/data/investigations/survey-sequence.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // About 335 s: neither the shortest nor the longest. Too short and each frame wastes its 33 s of overhead; too long and the area falls faster than the depth pays.
  '14e9ek6':
    'Unos {0} s: ni la más corta ni la más larga. Si es demasiado corta, cada imagen desperdicia sus {1} s de tiempo muerto; si es demasiado larga, el área cae más deprisa de lo que paga la profundidad.',
  // Take the Best exposure row with the Euclidean class selected: it is a few hundred seconds.
  '5x30zv':
    'Toma la fila Mejor exposición con la clase euclídea elegida: son unos pocos cientos de segundos.',
  // About 84 s: inside the slider, and shorter than the Euclidean class’s. The flatter the class, the sooner the area given up outweighs the depth gained.
  '1cg0zm4':
    'Unos {0} s: dentro del control, y más corta que la de la clase euclídea. Cuanto más plana es la clase, antes pesa más el área cedida que la profundidad ganada.',
  // Take the Best exposure row with the flattened class selected: it is about 84 s.
  '4s3ddx':
    'Toma la fila Mejor exposición con la clase aplanada elegida: son unos {0} s.',
  // The longest exposure on the slider, 3162 s: with a steep class there is no best exposure inside the slider, and deep wins.
  cilhdm:
    'La exposición más larga del control, {0} s: con una clase empinada no hay una mejor exposición dentro del control, y gana lo profundo.',
  // Select the steep class (slope 1.0): the best exposure is the longest the slider offers.
  '1eedb86':
    'Elige la clase empinada (pendiente {0}): la mejor exposición es la más larga que ofrece el control.',
  // About 0.34: the sources found still rise with the exposure for the steep class, as the deep-wins side of the break says, but the next step says what the sky-limited calculation gives and why the two differ.
  '2o4lay':
    'Cerca de {0}: las fuentes encontradas siguen subiendo con la exposición para la clase empinada, como dice el lado del punto de equilibrio en que gana lo profundo, pero el paso siguiente dice lo que da el cálculo limitado por el cielo y por qué los dos difieren.',
  // Select the steep class, set the exposure to 1000 s and take “Sources found”, then set it to 3162 s and take it again: the two numbers are about 5.7 million and 8.4 million.
  '1x3nj0':
    'Elige la clase empinada, pon la exposición en {0} s y toma «Fuentes encontradas»; luego ponla en {1} s y tómala otra vez: los dos números son unos {2} millones y {3} millones.',
  // 84 s found, 33 s by the rule: the rule undershoots by a factor of two or more. It is the sky-limited limit; the source’s own noise and the read noise make the depth gain faster at short exposures, so longer ones pay.
  '13hfrh9':
    '{0} s hallados, {1} s por la regla: la regla se queda corta por un factor de dos o más. Es el límite del régimen limitado por el cielo; el ruido propio de la fuente y el ruido de lectura hacen que la profundidad gane más deprisa con exposiciones cortas, así que las más largas compensan.',
  // Select the flattened class and read the Best exposure row: about 84 s found against 33 s by the rule.
  '1jbj3ci':
    'Elige la clase aplanada y lee la fila Mejor exposición: unos {0} s hallados frente a {1} s por la regla.',
  // At 3 sigma the depth is 22.59 against 22.00 at 5 sigma, and about one detection in ten (5 million of 47 million) is false, where at 5 sigma it is one in 250.
  '1cwb3hr':
    'A {0} sigma la profundidad es {1} frente a {2} a {3} sigma, y alrededor de una detección de cada diez ({4} millones de {5} millones) es falsa, mientras que a {6} sigma es una de cada {7}.',
  // Set the threshold to 3 sigma: the depth is about 22.6 and the reliability about 90 percent.
  ucsjxh:
    'Pon el umbral en {0} sigma: la profundidad es de unos {1} y la fiabilidad, de un {2} por ciento.',
  // These are the hours for the goal the panel opened with. Choose a goal of your own with Goal depth and Goal area, then take the First and Second rows again.
  txcmoy:
    'Estas son las horas para el objetivo con el que se abrió el panel. Elige un objetivo propio con Profundidad objetivo y Área objetivo y toma otra vez las filas Primera y Segunda.',
  // Both rows are taken, and a ratio below 1 means Rubin finishes first for your goal. Try a second goal that is very different, deeper or larger, and see how the factor moves.
  '16g3wpt':
    'Las dos filas están tomadas, y un cociente por debajo de {0} significa que Rubin termina primero para tu objetivo. Prueba un segundo objetivo muy distinto, más profundo o más grande, y mira cómo se mueve el factor.',
  // The ratio is not below 1: check that the first facility is the 1.0 m and the second is Rubin, take the hours from the First and Second rows, and try again.
  '74qm72':
    'El cociente no es menor que {0}: comprueba que la primera instalación es la de {1} m y la segunda es Rubin, toma las horas de las filas Primera y Segunda, y vuelve a intentarlo.',
  // A ratio of 1 or more would say the 1.0 m finished first; check that the first facility is the 1.0 m and the second is Rubin.
  sqjjkh:
    'Un cociente de {0} o más diría que la de {1} m terminó primero; comprueba que la primera instalación es la de {2} m y la segunda es Rubin.',
  // Rubin is still well ahead at this goal. Try the smallest goal the panel allows: where each facility needs only one visit in one pointing.
  zhfnp:
    'Rubin sigue muy por delante con este objetivo. Prueba el objetivo más pequeño que permite el panel: aquel en que cada instalación necesita solo una visita en un apuntado.',
  // Below 1: Rubin finishes first. In this panel no goal puts the 1.0 m first. The nearest race is where each facility needs one visit in one pointing, so the time is only a visit and its overhead: about 107 s for Rubin against 133 s for the 1.0 m at 100 s a visit, a ratio of 0.80. Any larger goal gives Rubin the further advantage of fewer visits and pointings.
  '192ayqt':
    'Por debajo de {0}: Rubin termina primero. En este panel ningún objetivo pone primero a la de {1} m. La carrera más ajustada es donde cada instalación necesita una visita en un apuntado, así que el tiempo es solo una visita y su tiempo muerto: unos {2} s para Rubin frente a {3} s para la de {4} m con {5} s por visita, un cociente de {6}. Cualquier objetivo mayor da a Rubin la ventaja adicional de menos visitas y menos apuntados.',
};
