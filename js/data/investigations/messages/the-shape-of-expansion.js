// Spanish for what the checks of js/data/investigations/the-shape-of-expansion.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // That reading was taken at Ωm = #. Set Matter density, Ωm (flat) to 1 and take the chi-square of the curve you chose again.
  my5sgl:
    'Esa lectura se tomó con Ωm = {0}. Pon Densidad de materia, Ωm (plano) en {1} y toma de nuevo el chi cuadrado de la curva elegida.',
  // A chi-square of 3,303 for 1,827 degrees of freedom. A curve that describes the points as well as their errors say it should sits near the number of degrees of freedom, so this one is far from it. Look at the residual picture: the curve runs below the points. Compare that with what you predicted, and keep the number for the step after the scan.
  rezutv:
    'Un chi cuadrado de {0} para {1} grados de libertad. Una curva que describe los puntos tan bien como dicen sus errores que debería hacerlo queda cerca del número de grados de libertad, así que esta está lejos de él. Mira la imagen de residuos: la curva queda por debajo de los puntos. Compáralo con lo que predijiste, y guarda el número para el paso posterior al recorrido.',
  // Set Ωm to 1 and take “Chi-square of the curve you chose”, not the best fit’s.
  '1tyc8p3':
    'Pon Ωm en {0} y toma «Chi cuadrado de la curva elegida», no el del mejor ajuste.',
  // Two of your five readings were taken at the same Ωm. Change Matter density, Ωm (flat) before each reading.
  '1db6cl1':
    'Dos de tus cinco lecturas se tomaron con el mismo Ωm. Cambia Densidad de materia, Ωm (plano) antes de cada lectura.',
  // Your five readings run only from Ωm = # to #. A scan that stays in one corner cannot show where the chi-square is lowest: spread them over a wider range, and put the later ones where the earlier ones were low.
  '69hvp9':
    'Tus cinco lecturas van solo de Ωm = {0} a {1}. Un recorrido que se queda en un rincón no puede mostrar dónde es más bajo el chi cuadrado: repártelas en un intervalo más amplio, y pon las últimas donde las primeras fueron bajas.',
  // Your lowest chi-square is at the edge of your scan, at Ωm = #, so it may keep falling beyond it. No minimum is found until a reading on each side of the lowest is higher: take readings farther on that side, and replace one you no longer need.
  vr0os6:
    'Tu chi cuadrado más bajo está en el borde de tu recorrido, en Ωm = {0}, así que puede seguir bajando más allá. No se halla un mínimo hasta que una lectura a cada lado de la más baja sea mayor: toma lecturas más allá en ese lado, y reemplaza una que ya no necesites.',
  // Your lowest reading is at Ωm = #, with higher readings at # and #. Your best Ωm should lie between those two.
  '19dfyk':
    'Tu lectura más baja está en Ωm = {0}, con lecturas más altas en {1} y {2}. Tu mejor Ωm debería estar entre esos dos.',
  // The range must run from a lower value of Ωm to a higher one, with your best between them.
  '161j0y5':
    'El intervalo debe ir de un valor menor de Ωm a uno mayor, con tu mejor valor entre ellos.',
  // Your reading at Ωm = # is # above your lowest, but it lies inside the range you gave. A range where the chi-square stays within 1 cannot contain it: narrow the range, or take readings between to see where the chi-square crosses 1 above the lowest.
  w38mdk:
    'Tu lectura en Ωm = {0} está {1} por encima de tu más baja, pero cae dentro del intervalo que diste. Un intervalo en el que el chi cuadrado se mantiene a menos de {2} no puede contenerla: estrecha el intervalo, o toma lecturas entre medias para ver dónde cruza el chi cuadrado {3} por encima del más bajo.',
  // Your reading at Ωm = # is within 1 of your lowest but lies outside the range you gave. Widen the range to include it.
  '15haq57':
    'Tu lectura en Ωm = {0} está a menos de {1} de tu más baja pero cae fuera del intervalo que diste. Amplía el intervalo para incluirla.',
  // Your lowest reading is at Ωm = # (chi-square #), with higher readings on both sides, and you put the best between them with a range from # to #. How well your readings place it depends on how close together you took them near the lowest. The next step compares it with the fit the instrument prints.
  '1l36aqu':
    'Tu lectura más baja está en Ωm = {0} (chi cuadrado {1}), con lecturas más altas a ambos lados, y pusiste el mejor valor entre ellas con un intervalo de {2} a {3}. Lo bien que tus lecturas lo sitúan depende de lo juntas que las tomaste cerca de la más baja. El paso siguiente lo compara con el ajuste que muestra el instrumento.',
  // Take “Best-fit matter density, Ωm”, not the chi-square or a number from your scan.
  '1wzc479':
    'Toma «Densidad de materia del mejor ajuste, Ωm», no el chi cuadrado ni un número de tu recorrido.',
  // Your # lies inside the instrument’s 68% interval, 0.349 to 0.372, around its best fit of 0.361. A scan of five readings found what the fit finds, to the precision the interval gives. The rest of the universe in this model, 0.639, is the cosmological constant.
  '1k69t2u':
    'Tu valor, {0}, queda dentro del intervalo del {1} por ciento del instrumento, de {2} a {3}, alrededor de su mejor ajuste de {4}. Un recorrido de cinco lecturas halló lo que halla el ajuste, con la precisión que da el intervalo. El resto del universo en este modelo, {5}, es la constante cosmológica.',
  // Your # is near the best fit, 0.361, but outside its 68% interval, 0.349 to 0.372. That is the size of your scan’s step: with readings farther apart than the interval, five readings cannot place the minimum more closely. Taking more readings close to your lowest would.
  '5cywgp':
    'Tu valor, {0}, está cerca del mejor ajuste, {1}, pero fuera de su intervalo del {2} por ciento, de {3} a {4}. Ese es el tamaño del paso de tu recorrido: con lecturas más separadas que el intervalo, cinco lecturas no pueden situar el mínimo con más precisión. Tomar más lecturas cerca de la más baja sí lo lograría.',
  // Your # is far from the best fit, 0.361. Go back to the scan and look at which readings are lowest: the best should lie between the two readings either side of the lowest one.
  '16e06oe':
    'Tu valor, {0}, está lejos del mejor ajuste, {1}. Vuelve al recorrido y mira qué lecturas son las más bajas: el mejor valor debería estar entre las dos lecturas a cada lado de la más baja.',
  // That reading was taken at Ωm = #. Set Ωm to 0.30 and take it again.
  hhfbaw: 'Esa lectura se tomó con Ωm = {0}. Pon Ωm en {1} y tómala de nuevo.',
  // 30.9 above the best fit. For one fitted parameter, a chi-square 30.9 higher is 5.6 standard deviations away, if these errors are all there is. So by statistical errors alone, 0.30 is excluded.
  '5uw0vf':
    '{0} por encima del mejor ajuste. Para un parámetro ajustado, un chi cuadrado {1} más alto está a {2} desviaciones típicas, si estos errores son todo lo que hay. Así que solo con errores estadísticos, {3} queda excluido.',
  // Set Ωm to 0.30 and take “Chi-square above the best fit”.
  lm547r: 'Pon Ωm en {0} y toma «Chi cuadrado por encima del mejor ajuste».',
  // One reading was taken with the shift at zero. Set Error in the supernovae’s absolute magnitude at least 0.05 magnitudes from zero and take all three again.
  '11tawwr':
    'Una lectura se tomó con el desplazamiento en cero. Pon Error en la magnitud absoluta de las supernovas a al menos {0} magnitudes de cero y toma las tres de nuevo.',
  // The shift was changed between readings. Leave Error in the supernovae’s absolute magnitude at one value and change only Ωm.
  uef4qf:
    'El desplazamiento cambió entre lecturas. Deja Error en la magnitud absoluta de las supernovas en un solo valor y cambia solo Ωm.',
  // Two readings were taken at the same Ωm. Take one at the best you found, one below it and one above.
  o4m5w:
    'Dos lecturas se tomaron con el mismo Ωm. Toma una en el mejor valor que hallaste, una por debajo y una por encima.',
  // The middle one of your three, at Ωm = #, is not the lowest. Put the middle value at the best you found in your scan, with one value below it and one above, so that you can see whether it stays the lowest.
  '1ririi7':
    'La del medio de tus tres, en Ωm = {0}, no es la más baja. Pon el valor del medio en el mejor que hallaste en tu recorrido, con un valor por debajo y otro por encima, para poder ver si sigue siendo el más bajo.',
  // With the shift at # magnitudes the chi-square is still lowest at Ωm = #, the middle of your three, and each reading is the one you would have read at the same Ωm with no shift: the shift did not move the best density, which you can now set against what you predicted. Why not is the next question.
  '1ok0bs5':
    'Con el desplazamiento en {0} magnitudes el chi cuadrado sigue siendo el más bajo en Ωm = {1}, el del medio de tus tres, y cada lectura es la que habrías leído con el mismo Ωm sin desplazamiento: el desplazamiento no movió la mejor densidad, lo que ya puedes contrastar con lo que predijiste. El porqué es la pregunta siguiente.',
};
