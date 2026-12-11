// Spanish for what the checks of js/data/investigations/where-galaxies-live.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // 363 galaxies, the farthest at 170 megaparsecs, about 550 million light-years. A redshift of 0.04 is a velocity of 12,000 km/s, and at these distances the distance is close to the redshift times the speed of light over the Hubble constant.
  nmbdn6:
    '{0} galaxias, la más lejana a {1} megapársecs, unos {2} millones de años luz. Un corrimiento al rojo de {3} es una velocidad de {4} km/s, y a estas distancias la distancia es casi el corrimiento al rojo por la velocidad de la luz dividida entre la constante de Hubble.',
  // Set the range to z ≤ 0.04 and read “Galaxies shown” and “Distance of the farthest, in the cosmology chosen”.
  '11siaj6':
    'Pon el intervalo en z ≤ {0} y lee «Galaxias mostradas» y «Distancia de la más lejana, en la cosmología elegida».',
  // 2,911 galaxies out to 500 megaparsecs. Three times the redshift is three times the distance, to within a few percent, but 8 times the galaxies: the volume grows as the cube of the distance, and the wedge grows with it.
  '1c9336t':
    '{0} galaxias hasta {1} megapársecs. Tres veces el corrimiento al rojo es tres veces la distancia, con unos pocos por ciento de margen, pero {2} veces las galaxias: el volumen crece como el cubo de la distancia, y la cuña crece con ella.',
  // Set the range to z ≤ 0.12 and read “Galaxies shown” and “Distance of the farthest”.
  '2ppxxw':
    'Pon el intervalo en z ≤ {0} y lee «Galaxias mostradas» y «Distancia de la más lejana».',
  // 9.79: the counts vary as if the typical cell’s spread were 3.1 times what chance allows (the square root). Galaxies live in clusters and in the walls between voids; a random scatter would give 1. This is the large-scale structure the wedge shows.
  yu4slz:
    '{0}: los recuentos varían como si la dispersión de una celda típica fuera {1} veces lo que permite el azar (la raíz cuadrada). Las galaxias viven en cúmulos y en las paredes entre vacíos; una dispersión al azar daría {2}. Esta es la estructura a gran escala que muestra la cuña.',
  // With z ≤ 0.12, read “Variance over mean of counts in cells (1 for no clustering)”.
  '1h5og4a':
    'Con z ≤ {0}, lee «Varianza entre media de los recuentos por celda ({1} si no hay agrupación)».',
  // The matter density used for the distances was changed between readings, which moves the shells. Put it back and take the four readings again at one setting.
  r6qqjl:
    'La densidad de materia usada para las distancias cambió entre lecturas, y eso mueve las capas. Devuélvela a su valor y toma otra vez las cuatro lecturas con un mismo ajuste.',
  // That is the scatter of the count, in galaxies. As a share of the count it is 100 ÷ √N percent: divide by N and multiply by 100.
  '1fjrhx5':
    'Esa es la dispersión del recuento, en galaxias. Como parte del recuento es {0} ÷ √N por ciento: divide entre N y multiplica por {1}.',
  // The scatter of a count N is √N, which is # percent of N = # when written as 100 ÷ √N. Check the near shell’s figure against its own count.
  c61tc9:
    'La dispersión de un recuento N es √N, que es el {0} por ciento de N = {1} cuando se escribe como {2} ÷ √N. Comprueba la cifra de la capa cercana con su propio recuento.',
  // The scatter of a count N is √N, which is # percent of N = # when written as 100 ÷ √N. Check the far shell’s figure against its own count.
  k8qxj4:
    'La dispersión de un recuento N es √N, que es el {0} por ciento de N = {1} cuando se escribe como {2} ÷ √N. Comprueba la cifra de la capa lejana con su propio recuento.',
  // Both densities are in the same proportion to their counts: take the density and the count from the same shell for each pair.
  m25abx:
    'Las dos densidades están en la misma proporción que sus recuentos: toma la densidad y el recuento de la misma capa para cada par.',
  // Near: # galaxies per million cubic megaparsecs from # galaxies (# percent). Far: # from # (# percent). The far shell is # times thinner, and the counts’ scatter together is about # percent: a fall this large is not an accident of counting. What makes it fall is not in these numbers yet.
  '1cl42wl':
    'Cerca: {0} galaxias por millón de megapársecs cúbicos a partir de {1} galaxias ({2} por ciento). Lejos: {3} a partir de {4} ({5} por ciento). La capa lejana es {6} veces menos densa, y la dispersión conjunta de los recuentos es de cerca de un {7} por ciento: una caída tan grande no es un accidente del recuento. Lo que la hace caer todavía no está en estos números.',
  // That absolute magnitude is outside the range of galaxies. Brighter is more negative: choose a value between about −16 and −22.
  '1gwe513':
    'Esa magnitud absoluta queda fuera del intervalo de las galaxias. Más brillante es más negativo: elige un valor entre unos {0} y {1}.',
  // That is in parsecs. Give the distance in megaparsecs: divide by a million.
  '176z2s0':
    'Eso está en pársecs. Da la distancia en megapársecs: divide entre un millón.',
  // The sign of M is the wrong way round: a brighter galaxy has a more negative M, and is seen farther.
  f2kt7g:
    'El signo de M está al revés: una galaxia más brillante tiene una M más negativa, y se ve más lejos.',
  // That does not follow from m − M = 5 log₁₀(d ÷ 10 pc). Solve it for d: d = 10 pc × 10^((m − M) ÷ 5), then give it in megaparsecs.
  '11i245x':
    'Eso no se deduce de m − M = {0} log₁₀(d ÷ {1} pc). Despeja d: d = {2} pc × {3}^((m − M) ÷ {4}), y da el resultado en megapársecs.',
  // A galaxy of M = # can be seen out to # megaparsecs, which is inside the near shell: it would not be in the sample at 100 to 125 megaparsecs. Your arithmetic is right. Choose an M for which the greatest distance lies between the two shells, to see what the survey does to a galaxy like it.
  '102qnmu':
    'Una galaxia de M = {0} puede verse hasta {1} megapársecs, que queda dentro de la capa cercana: no estaría en la muestra de {2} a {3} megapársecs. Tu aritmética es correcta. Elige una M para la que la mayor distancia quede entre las dos capas, para ver qué hace el sondeo con una galaxia como esa.',
  // A galaxy of M = # can be seen out to # megaparsecs, which is beyond the far shell: it would be in both shells. Your arithmetic is right. Choose an M for which the greatest distance lies between the two shells, to see what the survey does to a galaxy like it.
  w3zbpx:
    'Una galaxia de M = {0} puede verse hasta {1} megapársecs, que queda más allá de la capa lejana: estaría en las dos capas. Tu aritmética es correcta. Elige una M para la que la mayor distancia quede entre las dos capas, para ver qué hace el sondeo con una galaxia como esa.',
  // A galaxy of M = # passes the limit out to # megaparsecs: the survey sees it in the shell at 100 to 125 and not in the one at 300 to 325. A fainter galaxy is lost nearer, and only a brighter one reaches the far shell, so a survey with a limit counts a different set of galaxies at each distance.
  wzutzu:
    'Una galaxia de M = {0} pasa el límite hasta {1} megapársecs: el sondeo la ve en la capa de {2} a {3} y no en la de {4} a {5}. Una galaxia más débil se pierde a menor distancia, y solo una más brillante llega a la capa lejana, así que un sondeo con límite cuenta un conjunto distinto de galaxias a cada distancia.',
};
