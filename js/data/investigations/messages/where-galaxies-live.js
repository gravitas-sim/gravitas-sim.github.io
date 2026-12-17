// Spanish for what the checks of js/data/investigations/where-galaxies-live.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  nmbdn6:
    '{0} galaxias, la más lejana a {1} megapársecs, unos {2} millones de años luz. Un corrimiento al rojo de {3} es una velocidad de {4} km/s, y a estas distancias la distancia es casi el corrimiento al rojo por la velocidad de la luz dividida entre la constante de Hubble.',
  '11siaj6':
    'Pon el intervalo en z ≤ {0} y lee «Galaxias mostradas» y «Distancia de la más lejana, en la cosmología elegida».',
  '1c9336t':
    '{0} galaxias hasta {1} megapársecs. Tres veces el corrimiento al rojo es tres veces la distancia, con unos pocos por ciento de margen, pero {2} veces las galaxias: el volumen crece como el cubo de la distancia, y la cuña crece con ella.',
  '2ppxxw':
    'Pon el intervalo en z ≤ {0} y lee «Galaxias mostradas» y «Distancia de la más lejana».',
  yu4slz:
    '{0}: los recuentos varían como si la dispersión de una celda típica fuera {1} veces lo que permite el azar (la raíz cuadrada). Las galaxias viven en cúmulos y en las paredes entre vacíos; una dispersión al azar daría {2}. Esta es la estructura a gran escala que muestra la cuña.',
  '1h5og4a':
    'Con z ≤ {0}, lee «Varianza entre media de los recuentos por celda ({1} si no hay agrupación)».',
  r6qqjl:
    'La densidad de materia usada para las distancias cambió entre lecturas, y eso mueve las capas. Devuélvela a su valor y toma otra vez las cuatro lecturas con un mismo ajuste.',
  '1fjrhx5':
    'Esa es la dispersión del recuento, en galaxias. Como parte del recuento es {0} ÷ √N por ciento: divide entre N y multiplica por {1}.',
  c61tc9:
    'La dispersión de un recuento N es √N, que es el {0} por ciento de N = {1} cuando se escribe como {2} ÷ √N. Comprueba la cifra de la capa cercana con su propio recuento.',
  k8qxj4:
    'La dispersión de un recuento N es √N, que es el {0} por ciento de N = {1} cuando se escribe como {2} ÷ √N. Comprueba la cifra de la capa lejana con su propio recuento.',
  '1gwe513':
    'Esa magnitud absoluta queda fuera del intervalo de las galaxias. Más brillante es más negativo: elige un valor entre unos {0} y {1}.',
  '176z2s0':
    'Eso está en pársecs. Da la distancia en megapársecs: divide entre un millón.',
  f2kt7g:
    'El signo de M está al revés: una galaxia más brillante tiene una M más negativa, y se ve más lejos.',
  '11i245x':
    'Eso no se deduce de m − M = {0} log₁₀(d ÷ {1} pc). Despeja d: d = {2} pc × {3}^((m − M) ÷ {4}), y da el resultado en megapársecs.',
  '102qnmu':
    'Una galaxia de M = {0} puede verse hasta {1} megapársecs, que queda dentro de la capa cercana: no estaría en la muestra de {2} a {3} megapársecs. Tu aritmética es correcta. Elige una M para la que la mayor distancia quede entre las dos capas, para ver qué hace el sondeo con una galaxia como esa.',
  w3zbpx:
    'Una galaxia de M = {0} puede verse hasta {1} megapársecs, que queda más allá de la capa lejana: estaría en las dos capas. Tu aritmética es correcta. Elige una M para la que la mayor distancia quede entre las dos capas, para ver qué hace el sondeo con una galaxia como esa.',
  wzutzu:
    'Una galaxia de M = {0} pasa el límite hasta {1} megapársecs: el sondeo la ve en la capa de {2} a {3} y no en la de {4} a {5}. Una galaxia más débil se pierde a menor distancia, y solo una más brillante llega a la capa lejana, así que un sondeo con límite cuenta un conjunto distinto de galaxias a cada distancia.',
  xqjt2x:
    'Un recuento de galaxias es un número entero, de al menos {0}: no puede ser negativo ni una fracción. Vuelve a leer «Galaxias contadas» de cada capa.',
  msef4k:
    'Una densidad y una dispersión son siempre mayores que cero. Vuelve a leer las densidades en el panel y calcula cada dispersión a partir de su recuento.',
  '6gtm4d':
    'Una densidad es un recuento entre el volumen de su capa: {0} megapársecs cúbicos de {1} a {2} y {3} de {4} a {5}. Estas densidades y recuentos no encajan con esos volúmenes: toma cada par de su propia capa.',
  '1th6n1h':
    'Cerca: {0} galaxias por millón de megapársecs cúbicos a partir de {1} galaxias ({2} por ciento). Lejos: {3} a partir de {4} ({5} por ciento). La densidad cercana es {6} veces la lejana, una diferencia de {7} con una dispersión de {8} a partir de los dos recuentos: son {9} veces la dispersión, no más de lo que el azar del recuento podría producir. Vuelve a leer las dos capas.',
  '1dw0a3w':
    'Cerca: {0} galaxias por millón de megapársecs cúbicos a partir de {1} galaxias ({2} por ciento). Lejos: {3} a partir de {4} ({5} por ciento). La densidad cercana es {6} veces la lejana, una diferencia de {7} con una dispersión de {8} a partir de los dos recuentos: la caída es {9} veces la dispersión, demasiado grande para un accidente del recuento. Lo que la hace caer todavía no está en estos números.',
};
