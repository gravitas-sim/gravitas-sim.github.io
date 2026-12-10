// =============================================================================
// Lo que calculan las comprobaciones de los tres pasos de medición, en español
// -----------------------------------------------------------------------------
// Las frases que devuelven los validadores de js/data/investigations/
// measurement-sequence.js y de su archivo de profundidad, traducidas por lo que
// dicen (js/i18n/lesson.js: la clave sale del inglés, así que una frase
// reescrita pierde su traducción vieja). Solo español: el inglés es la frase
// misma. Las registra js/claimWidgets.js. Sin lectura por una persona que lea
// español con fluidez.
// =============================================================================

export const ES_CLAIMSENTENCES = {
  'lessonFn.theFiveMarksSitWithinAbout168':
    'Las cinco marcas quedan a menos de un píxel de 31,1, y una marca suelta está típicamente a 0,8 píxeles de esa media. Esa dispersión es lo que las cinco marcas muestran del propio marcado.',
  'lessonFn.setHowManyMarksTo581':
    'Pon «Cuántas marcas» en 5 y lee «Posición x media» y «Dispersión de las marcas en x».',
  'lessonFn.aboutAThirdOfAPixel150':
    'Más o menos un tercio de píxel en cada eje. Es menor que la dispersión de una marca, porque el promedio de cinco marcas se desvía menos que una sola marca.',
  'lessonFn.readTheRowsStandardErrorOf75':
    'Lee las filas «Error estándar de x» y «Error estándar de y» con 5 marcas.',
  'lessonFn.setHowManyMarksTo2064':
    'Pon primero «Cuántas marcas» en 20 y lee «Error estándar de x».',
  'lessonFn.chooseATargetBetween0145142':
    'Elige un objetivo entre 0,145 y 0,17 píxeles: un poco por debajo de lo que dieron 20 marcas, y ninguna cantidad de las 30 que permite el cuadro baja mucho de 0,14.',
  'lessonFn.thatManyMarksDoNotReach155':
    'Esa cantidad de marcas no llega a tu objetivo. Pon «Cuántas marcas» en tu cantidad, lee «Error estándar de x» y añade marcas hasta que sea igual o menor que el objetivo.',
  'lessonFn.yourTargetWasAlreadyMetWith113':
    'Tu objetivo ya se cumplía con menos marcas. Parar cuando se cumple el objetivo ahorra marcas, y las marcas cuestan esfuerzo.',
  'lessonFn.youStoppedAtTheFirstCount228':
    'Paraste en la primera cantidad que cumple tu objetivo. Con veinte marcas el error estándar bajó a más o menos la mitad de su valor con cinco: cuatro veces las marcas son un factor de dos. Cada bajada posterior cuesta más marcas que la anterior.',
  'lessonFn.theMeanIs03Pixel187':
    'La media está 0,3 píxeles a la izquierda de la verdad, que es menos de un error estándar. El signo importa: la media queda por debajo de la verdad. La verdad estaba dentro del intervalo que describe el error estándar.',
  'lessonFn.showTheTruthThenReadError120':
    'Muestra la verdad y lee «Error de la media en x» y «Ese error en errores estándar», con 5 marcas y el signo visible.',
  'lessonFn.bothDoubledABlurrierSpotIs159':
    'Los dos se duplicaron: una mancha más borrosa es más difícil de situar, y las mismas cinco marcas dan una media que se conoce la mitad de bien. El mismo método da una respuesta peor, y lo dice.',
  'lessonFn.setWidthOfTheStarTo112':
    'Pon «Ancho de la estrella» en 8 píxeles y «Cuántas marcas» en 5, y lee la dispersión y el error estándar de x.',
  'lessonFn.justOverTwoInThreeThe127':
    'Algo más de dos de cada tres. La afirmación de «una sigma» se sostuvo: el intervalo declarado contiene la verdad más o menos tan a menudo como dice que debería.',
  'lessonFn.setTheIntervalTo1With101':
    'Pon el intervalo en ±1 σ con 2000 repeticiones y lee «Intervalos que contienen la verdad» y «Cobertura».',
  'lessonFn.nineteenInTwentyAWiderInterval133':
    'Diecinueve de cada veinte. Un intervalo más ancho es una afirmación más segura y menos precisa: un intervalo de dos sigmas se equivoca en una repetición de cada veinte.',
  'lessonFn.setTheIntervalTo2And52':
    'Pon el intervalo en ±2 σ y lee las mismas dos filas.',
  'lessonFn.barelyOverAThirdAtOne174':
    'Apenas más de un tercio con una sigma, y tres de cada cuatro con dos sigmas, para una afirmación que decía dos de cada tres y diecinueve de cada veinte. La dispersión es pequeña y la respuesta sigue desviada.',
  'lessonFn.useTheBiasedInstrumentThenRead68':
    'Usa el instrumento sesgado y lee «Cobertura» con ±1 σ y con ±2 σ.',
  'lessonFn.theAsymmetricIntervalHoldsTheTruth210':
    'El intervalo asimétrico contiene la verdad dos veces de cada tres, como debe un intervalo de una sigma, porque es el intervalo del paralaje llevado a través de la división. Unas pocas repeticiones no pueden decir a qué distancia está la estrella.',
  'lessonFn.chooseTheThirdCaseWithThe94':
    'Elige el tercer caso con la forma asimétrica en ±1 σ y lee «Cobertura» y «Sin extremo superior».',
  'lessonFn.notTwoInThreeTheSymmetric187':
    'No dos de cada tres. El atajo simétrico dice una sigma y contiene la verdad casi cuatro veces de cada cinco, así que afirma más de lo que cubre y la afirmación no es la que parece hacer.',
  'lessonFn.chooseTheSymmetricFormAt154':
    'Elige la forma simétrica en ±1 σ y lee «Cobertura».',
  'lessonFn.near95PercentAtOneRate213':
    'Cerca del 95 por ciento con una tasa y bastante por encima con la otra: un límite superior es una promesa de al menos esa cobertura, así que se cumple más a menudo de lo que dice con casi todas las tasas. Es conservador, y nunca promete menos.',
  'lessonFn.readCoverageAtTheRate349':
    'Lee «Cobertura» con la tasa 3,0 y otra vez con 4,0.',
  'lessonFn.aMassOf2FitsThe145':
    'Una masa de 2 ajusta perfectamente los datos, con una inclinación de unos 25 grados respecto de la vista de frente. Los datos no pueden distinguirla de 0,85 masas de Júpiter vista de canto.',
  'lessonFn.setTrialMassTo2066':
    'Pon «Masa de prueba» en 2,0 y lee la mejor inclinación y el chi cuadrado.',
  'lessonFn.theTiltIsPinnedAtIts169':
    'La inclinación queda clavada en su límite y el ajuste cuesta 34 de chi cuadrado: muy fuera de cualquier intervalo plausible. Las masas por debajo del producto quedan descartadas, y las que están por encima no.',
  'lessonFn.setTrialMassTo0551':
    'Pon «Masa de prueba» en 0,5 y lee las mismas dos filas.',
  'lessonFn.theDataRuleOutMassesBelow182':
    'Los datos descartan masas por debajo de unas 0,79 masas de Júpiter con una sigma y por debajo de 0,73 con el 95 por ciento. No dicen nada de cuán grande puede ser la masa: la curva es plana desde ahí.',
  'lessonFn.readTheRowsSmallestMassInside65':
    'Lee las filas «Masa más pequeña dentro de una subida de 1» y «… de 3,84».',
  'lessonFn.aSlopeOf10780242':
    'Una pendiente de 1,078 ± 0,024 viene con un chi cuadrado reducido de 7,6: los puntos fallan la recta por unas tres barras de error cada uno, donde una recta que los describiera fallaría por una. La incertidumbre ordenada de la pendiente describe un modelo que no es el de los datos.',
  'lessonFn.useAStraightLineTwoTerms91':
    'Usa una recta (dos términos) y lee «Pendiente», su incertidumbre y «Chi cuadrado reducido».',
  'lessonFn.theParabolaDescribesThePointsThe213':
    'La parábola describe los puntos: el chi cuadrado reducido es menor que 1 y el término al cuadrado está a unas cinco veces su propia incertidumbre de cero. Es un modelo que ajusta, no una prueba de que la curva verdadera sea una parábola.',
  'lessonFn.useTheParabolaThreeTermsThen84':
    'Usa la parábola (tres términos) y lee «Chi cuadrado reducido» y el término al cuadrado.',
  'lessonFn.divideTheSpreadOfOneMark167':
    'Divide la dispersión de una marca entre el error estándar que quieres y elévalo al cuadrado. El cuadro permite 30 marcas, así que elige una cantidad de 25 a 30 y pon «Cuántas marcas» en ella.',
  'lessonFn.setHowManyMarksToYour104':
    'Pon «Cuántas marcas» en tu cantidad y «Ancho de la estrella» en 4 píxeles, y lee «Error estándar de x».',
  'lessonFn.thatCountDoesNotReach0100':
    'Esa cantidad no llega a 0,15 píxeles. Eleva al cuadrado el cociente entre la dispersión y el error estándar que quieres.',
  'lessonFn.theCountYouWorkedOutBrings239':
    'La cantidad que calculaste lleva el error estándar a más o menos el objetivo. La cantidad es el cuadrado de la dispersión entre el objetivo, así que un objetivo la mitad de grande cuesta cuatro veces las marcas, y por eso las 30 marcas del cuadro se quedan cortas de 0,1 píxeles.',
  'lessonFn.theStandardErrorIsSmall0169':
    'El error estándar es pequeño, 0,14 píxeles, y la media está a seis de ellos de la verdad. Más marcas hicieron más pequeño el error estándar y dejaron el desplazamiento exactamente donde estaba.',
  'lessonFn.setTheOffsetTo1094':
    'Pon el desplazamiento en 1,0, el número de marcas en 30 y muestra la verdad, y lee las tres filas.',
  'lessonFn.seventyPercentGiveOrTakeFour158':
    'Setenta por ciento, más o menos cuatro y medio: una cuenta de cien repeticiones no distingue 68 de 72. Una comprobación de cobertura es una medición, con su propia barra de error.',
  'lessonFn.setRepeatsTo100AndThe88':
    'Pon «Repeticiones» en 100 y el intervalo en ±1 σ, y lee «Cobertura» y su incertidumbre.',
};
