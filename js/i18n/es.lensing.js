// =============================================================================
// Las palabras de los instrumentos de lentes, en español
// -----------------------------------------------------------------------------
// Las mismas claves que en.lensing.js; las registra js/lensingWidgets.js.
// =============================================================================

export const ES_LENSING = {
  'lensW.row.source': 'Qué es esto',
  'lensW.row.how': 'Lo que se deja fuera',
  'lensW.b.title': 'La luz que se curva',
  'lensW.b.note':
    'Un rayo de luz pasa junto a una masa puntual. La línea muestra cuánto se curva el rayo según su distancia de máximo acercamiento; la línea gris es el Sol, la de color es la masa que elegiste, el punto es por donde pasa el rayo. La parte sombreada está a menos de diez radios de Schwarzschild, donde no se puede confiar en la fórmula.',
  'lensW.b.control.mass': 'Masa de la lente',
  'lensW.b.control.impact': 'Máximo acercamiento del rayo',
  'lensW.b.preset.sun': 'Luz rozando el Sol',
  'lensW.b.preset.far': 'A cien radios solares',
  'lensW.b.preset.ten': 'Una estrella de diez masas solares',
  'lensW.b.preset.bh': 'Un agujero negro de 100 millones de Soles',
  'lensW.b.axisB': 'máximo acercamiento, log₁₀ de radios solares',
  'lensW.b.axisA': 'log₁₀ de la desviación, segundos de arco',
  'lensW.b.legend':
    'el Sol · tu masa · este rayo · demasiado cerca para fiarse',
  'lensW.b.legendBare': 'este rayo',
  'lensW.b.value.source':
    'Un modelo: una masa puntual y un rayo de luz, en campo débil',
  'lensW.b.value.how':
    'Lente delgada, campo débil, una masa puntual: la desviación es 4GM/(c²b), válida solo muy fuera del radio de Schwarzschild',
  'lensW.b.value.howBare':
    'Lente delgada, campo débil, una masa puntual: válida solo muy fuera del radio de Schwarzschild',
  'lensW.b.row.mass': 'Masa de la lente',
  'lensW.b.row.impact': 'Máximo acercamiento',
  'lensW.b.row.rs': 'Radio de Schwarzschild 2GM/c²',
  'lensW.b.row.ratio':
    'Máximo acercamiento dividido por el radio de Schwarzschild',
  'lensW.b.row.alpha': 'Desviación del rayo, 4GM/(c² b)',
  'lensW.b.row.alphaBare': 'Desviación del rayo',
  'lensW.b.row.newton': 'La mitad: la desviación de una partícula newtoniana',
  'lensW.b.row.valid': '¿Es fiable aquí la fórmula de campo débil?',
  'lensW.b.value.valid': 'Sí: el rayo pasa a más de 10 radios de Schwarzschild',
  'lensW.b.value.invalid':
    'No: el rayo pasa a menos de 10 radios de Schwarzschild, y la relatividad general da otra respuesta',
  'lensW.p.title': 'El plano de la lente',
  'lensW.p.note':
    'El cielo alrededor de una lente, en unidades de su radio de Einstein (el anillo de trazos). El disco naranja es la fuente, las formas azules son las imágenes que la lente hace de ella. La fuente está al doble de distancia que la lente. Con desplazamiento cero las imágenes se unen en un anillo.',
  'lensW.p.control.kind': 'Tipo de lente',
  'lensW.p.kind.point': 'Una masa puntual',
  'lensW.p.kind.sis': 'Una esfera isoterma singular (una galaxia)',
  'lensW.p.control.mass': 'Masa dentro del radio de Einstein',
  'lensW.p.control.dist': 'Distancia a la lente',
  'lensW.p.control.y':
    'Desplazamiento de la fuente respecto de la lente (radios de Einstein)',
  'lensW.p.control.size': 'Radio de la fuente (radios de Einstein)',
  'lensW.p.preset.star': 'Un Sol a 4 kpc',
  'lensW.p.preset.ring': 'Una galaxia a 1 Gpc, fuente justo detrás',
  'lensW.p.preset.offset': 'Lo mismo, con la fuente a un lado',
  'lensW.p.preset.sis': 'Una galaxia isoterma, fuente a un lado',
  'lensW.p.legend': 'lente · anillo de Einstein · fuente · imágenes',
  'lensW.p.value.source':
    'Un modelo: una lente delgada, una fuente, en campo débil; la fuente está al doble de distancia que la lente',
  'lensW.p.value.how':
    'Distancias euclídeas (la fuente al doble de la distancia de la lente), sin cosmología, sin elipticidad ni cizalla, una lente circular',
  'lensW.p.value.noDelay': 'No se calcula para esta lente',
  'lensW.p.row.mass': 'Masa dentro del radio de Einstein',
  'lensW.p.row.thetaMas': 'Radio de Einstein, en milisegundos de arco',
  'lensW.p.row.thetaArcsec': 'Radio de Einstein, en segundos de arco',
  'lensW.p.row.radius': 'Radio de Einstein en la lente',
  'lensW.p.row.sigma':
    'Dispersión de velocidades de una galaxia que hace este anillo',
  'lensW.p.row.count': 'Imágenes',
  'lensW.p.row.outer': 'Imagen exterior, en radios de Einstein',
  'lensW.p.row.inner': 'Imagen interior, en radios de Einstein',
  'lensW.p.row.outerArcsec':
    'Imagen exterior, en segundos de arco desde la lente',
  'lensW.p.row.innerArcsec':
    'Imagen interior, en segundos de arco desde la lente (lado opuesto)',
  'lensW.p.row.muOuter': 'Amplificación de la imagen exterior',
  'lensW.p.row.muInner':
    'Amplificación de la imagen interior (negativa: invertida)',
  'lensW.p.row.total': 'Amplificación total',
  'lensW.p.row.delay': 'Retraso de la luz entre las dos imágenes',
  'lensW.m.title': 'Una lente que pasa',
  'lensW.m.note':
    'El brillo de una estrella cuando una lente pasa por delante. La lente cruza el radio de Einstein en el tiempo tE, que depende a la vez de la masa, la distancia y la velocidad. La curva es el flujo sobre su nivel base. Con el suceso sintético activado, los puntos grises son un suceso sintético con ruido.',
  'lensW.m.control.mass': 'Masa de la lente',
  'lensW.m.control.dist': 'Distancia a la lente (la fuente está a 8 kpc)',
  'lensW.m.control.speed': 'Velocidad transversal de la lente',
  'lensW.m.control.u0': 'Máximo acercamiento (radios de Einstein)',
  'lensW.m.control.fs': 'Parte de la luz que es de la fuente',
  'lensW.m.control.rho': 'Radio de la fuente (radios de Einstein)',
  'lensW.m.control.data': 'Suceso sintético con ruido',
  'lensW.m.data.on': 'Activado',
  'lensW.m.data.off': 'Desactivado',
  'lensW.m.preset.typical': 'Un suceso típico del bulbo',
  'lensW.m.preset.finite': 'Un paso muy cercano, fuente finita',
  'lensW.m.preset.blend': 'El mismo suceso, con la mitad de la luz mezclada',
  'lensW.m.preset.data': 'Ajusta el suceso sintético',
  'lensW.m.axisT': 'tiempo desde el máximo acercamiento, días',
  'lensW.m.axisF': 'flujo sobre el nivel base',
  'lensW.m.legend': 'la curva de luz del modelo',
  'lensW.m.legendData': 'la curva de luz del modelo · datos sintéticos',
  'lensW.m.value.source':
    'Un modelo: una lente puntual que pasa junto a una estrella; los datos, cuando se muestran, son sintéticos con verdad conocida',
  'lensW.m.value.how':
    'Una lente puntual, disco uniforme para la fuente, movimiento recto y a velocidad constante; sin paralaje, oscurecimiento del limbo, lente binaria ni segunda fuente',
  'lensW.m.value.pm': '{v} ± {e} {u}',
  'lensW.m.row.thetaE': 'Radio de Einstein, ángulo',
  'lensW.m.row.radius': 'Radio de Einstein en la lente',
  'lensW.m.row.tE': 'Tiempo de cruce tE',
  'lensW.m.row.peak': 'Flujo máximo sobre el nivel base',
  'lensW.m.row.above': 'Tiempo más brillante que 1,34 veces el nivel base',
  'lensW.m.row.near': 'Masa para este tE a 2 kpc y 100 km/s',
  'lensW.m.row.far': 'Masa para este tE a 6 kpc y 300 km/s',
  'lensW.m.row.chi': 'Tu modelo frente a los datos, chi cuadrado por punto',
  'lensW.m.row.fitHeld.tE': 'Mejor ajuste sin mezcla: tE',
  'lensW.m.row.fitHeld.u0': 'Mejor ajuste sin mezcla: máximo acercamiento',
  'lensW.m.row.fitHeld.chi': 'Mejor ajuste sin mezcla: chi cuadrado por punto',
  'lensW.m.row.fitFree.tE': 'Mejor ajuste con mezcla libre: tE',
  'lensW.m.row.fitFree.u0':
    'Mejor ajuste con mezcla libre: máximo acercamiento',
  'lensW.m.row.fitFree.chi':
    'Mejor ajuste con mezcla libre: chi cuadrado por punto',
  'lensW.m.row.fitFree.fs':
    'Mejor ajuste con mezcla libre: parte de la luz de la fuente',
  // The sentences the lensing lessons' checks produce, keyed by the English they say (js/i18n/lesson.js).
  'lessonFn.theBendingOfARayThat112':
    'La desviación de un rayo que roza el Sol, que Einstein calculó en 1915. Los demás pasos se comparan con ella.',
  'lessonFn.thisReadingWasTakenAtA151':
    'Esta lectura se tomó con una masa o un máximo acercamiento distintos de los del limbo del Sol. El Sol es 1 masa solar y un rayo que lo roza pasa a 1 radio solar.',
  'lessonFn.checkTheSettingsTheStepNames63':
    'Revisa los ajustes que nombra el paso y vuelve a tomar la lectura.',
  'lessonFn.seventeenThousandthsOfAnArcsecondA125':
    'Diecisiete milésimas de segundo de arco, una centésima del valor en el limbo. La desviación cae con la distancia, pero despacio.',
  'lessonFn.recordedBothNumbersCameFromThe92':
    'Anotado. Los dos números salieron del mismo ajuste: una masa de 10 y un máximo acercamiento de 1.',
  'lessonFn.recordedTheRayPassesAt2113':
    'Anotado: el rayo pasa a 2,4 radios de Schwarzschild. El paso siguiente pregunta qué significa eso para la respuesta de la fórmula.',
  'lessonFn.theTwoBendingsWereTakenAt137':
    'Las dos desviaciones se tomaron con masas distintas, así que la pendiente mezcla dos cosas. Mantén fija la masa y cambia solo el máximo acercamiento.',
  'lessonFn.thoseTwoClosestApproachesAreLess142':
    'Esos dos máximos acercamientos difieren en menos de un factor diez, así que en la pendiente se nota el redondeo de lo impreso. Toma una lectura mucho más lejos.',
  'lessonFn.theSlopeComesFromYourTwo102':
    'La pendiente sale de tus dos lecturas. Prueba con otro par: ¿cambia según dónde las tomes?',
  'lessonFn.thatReadingIsOfABody104':
    'Esa lectura es de un cuerpo ya usado en esta investigación. Elige una masa de al menos 30 masas solares.',
  'lessonFn.theRayPassesWithinTenSchwarzschild192':
    'El rayo pasa a menos de diez radios de Schwarzschild de este cuerpo, que el instrumento marca como el límite de la fórmula. Elige un máximo acercamiento más lejano, vuelve a predecir y luego toma la lectura.',
  'lessonFn.yourPredictionAndTheInstrumentAgree133':
    'Tu predicción y el instrumento coinciden dentro del 5 por ciento: el valor del Sol escalado por la masa y dividido por el máximo acercamiento.',
  'lessonFn.yourPredictionIsNotWithin5214':
    'Tu predicción no está dentro del 5 por ciento de la lectura. Parte de 1,75 segundos de arco con una masa de 1 y un máximo acercamiento de 1, multiplica por la masa en masas solares y divide por el máximo acercamiento en radios solares.',
  'lessonFn.oneOfYourLensesPutsThe204':
    'Una de tus lentes pone las dos imágenes a distancias equivocadas una respecto de la otra. Lo desigual que es el par depende de lo lejos que esté la fuente a un lado: cambia el desplazamiento de la fuente.',
  'lessonFn.oneOfYourLensesHasThe161':
    'Una de tus lentes tiene las proporciones correctas pero es demasiado pequeña. El tamaño del patrón lo fija el radio de Einstein, que depende de la masa y de la distancia.',
  'lessonFn.oneOfYourLensesHasThe159':
    'Una de tus lentes tiene las proporciones correctas pero es demasiado grande. El tamaño del patrón lo fija el radio de Einstein, que depende de la masa y de la distancia.',
  'lessonFn.aboutAMilliarcsecondAt4Kiloparsecs178':
    'Alrededor de un milisegundo de arco: a 4 kiloparsecs son solo 4 unidades astronómicas. La imagen convencional no resuelve el anillo, así que una estrella suele actuar como lente cambiando el brillo.',
  'lessonFn.aRingOfTwoThirdsOf253':
    'Un anillo de dos tercios de segundo de arco, de 3 kiloparsecs de radio (6 de ancho) en la lente, queda bien dentro de lo que resuelve el Telescopio Espacial Hubble. Una galaxia tiene cien mil millones de veces la masa de la estrella, y su anillo es seiscientas veces mayor en el cielo.',
  'lessonFn.about2510SolarMasses233':
    'Unas 2,5 × 10¹¹ masas solares. El anillo crece como la raíz cuadrada de la masa, así que un anillo 1,6 veces mayor (1,0 frente a 0,64) contiene 2,5 veces la masa. Un anillo es una escala en el cielo para una masa, medida sin saber de qué está hecha.',
  'lessonFn.bothSetsWereTakenWithAn110':
    'Los dos conjuntos se tomaron con una esfera isoterma. Toma el segundo conjunto con el otro tipo de lente, una masa puntual.',
  'lessonFn.bothSetsWereTakenWithA110':
    'Los dos conjuntos se tomaron con una masa puntual. Toma el segundo conjunto con el otro tipo de lente, una esfera isoterma.',
  'lessonFn.bothLensesReproduceTheTwoPositions142':
    'Las dos lentes reproducen las dos posiciones, dentro de una décima de cada una, con masas y desplazamientos de la fuente distintos: compara los demás números que tomaste.',
  'lessonFn.anImageCannotBeAtZero110':
    'Una imagen no puede estar a distancia cero ni negativa de la lente. Vuelve a tomar las posiciones del instrumento.',
  'lessonFn.aLensMakesTwoImagesThat172':
    'Una lente hace dos imágenes que juntas brillan al menos tanto como la fuente sola, así que la amplificación total no puede ser negativa ni menor que 1. Vuelve a tomarla del instrumento.',
  'lessonFn.theThreeReadingsOfOneLens188':
    'Las tres lecturas de una lente deben salir de un mismo ajuste del instrumento, y algunas de las tuyas se tomaron con ajustes distintos. Vuelve a tomar las tres sin cambiar ningún control entre una y otra.',
  'lessonFn.oneOfYourLensesHasA256':
    'Una de tus lentes tiene una amplificación total que no corresponde a las posiciones de sus dos imágenes: para un tipo de lente dado, dónde están las dos imágenes fija cuánto brillan juntas. Toma las tres lecturas juntas, con un solo ajuste, sin editarlas.',
  'lessonFn.oneOfYourLensesHasA237':
    'Una de tus lentes tiene una amplificación total que no corresponde a las posiciones de sus dos imágenes, y algunos de sus números parecen redondeados a dos cifras. Usa las tres cifras que imprime el instrumento, o toma las lecturas con “Tomar la lectura”.',
  'lessonFn.theSameRingADifferentGalaxy259':
    'El mismo anillo, otra galaxia, otras imágenes: 1,5 y 0,5 radios de Einstein, y una amplificación total de 4. Para esta lente el total es 2 ÷ desplazamiento. Qué lente sea cambia lo que significa una imagen dada, así que un anillo solo no dice cómo está repartida la masa.',
  'lessonFn.thisStepStartsFromTheMass99':
    'Este paso parte de la masa que hallaste en “Pesa una galaxia con su anillo”. Responde primero ese paso.',
  'lessonFn.about14PercentLessTheMass153':
    'Alrededor de un 14 por ciento menos: la masa de un anillo vale lo que valgan las distancias en que se apoya, y las cifras euclídeas del instrumento a un gigaparsec son aproximadas.',
  'lessonFn.thatScalesTheMassWithD90':
    'Eso escala la masa solo con D_s. La masa depende de D_s ÷ D_ls, y D_ls también cambia.',
  'lessonFn.compareDSDLsFor134':
    'Compara D_s ÷ D_ls en los dos casos: 2 ÷ 1 para la fuente del instrumento y 2,4 ÷ 1,4 para esta. La masa va en proporción a ello.',
  'lessonFn.aTenfoldBrightening1004For166':
    'Un aumento de diez veces, 10,04, para un paso a una décima del radio de Einstein. Un paso a 0,01 radios de Einstein sería cien veces más brillante, si la estrella fuera un punto.',
  'lessonFn.theLensTakes166Days178':
    'La lente tarda 16,6 días en cruzar su radio de Einstein, y la estrella brilla más de 1,34 veces su nivel base durante cerca del doble, 33 días. Los sucesos típicos del bulbo duran unas semanas.',
  'lessonFn.halfTheTime83Days160':
    'La mitad del tiempo, 8,3 días: el tiempo de cruce es el radio de Einstein dividido por la velocidad. El máximo no cambia, porque depende solo de lo cerca que sea el paso.',
  'lessonFn.atLeastOneOfTheseScores252':
    'Al menos una de estas puntuaciones supera 1,3, así que esa curva aún no coincide con los puntos. El ancho de la curva lo fija el tiempo de cruce, que depende de la masa, la distancia y la velocidad juntas; su altura, el máximo acercamiento y la parte de la luz.',
  'lessonFn.useTakeReadingForEachScore127':
    'Usa “Tomar la lectura” en cada puntuación, para que quede registrada la lente que la produjo. Las puntuaciones escritas a mano no pueden mostrar que las tres lentes difieren.',
  'lessonFn.oneReadingWasTakenWithThe119':
    'Una lectura se tomó con el suceso sintético desactivado. Actívalo: la puntuación compara tu curva con los puntos.',
  'lessonFn.twoOfTheseLensesHaveNearly156':
    'Dos de estas lentes tienen casi la misma masa. Halla una con otra masa: el tiempo de cruce puede seguir igual si cambias la distancia y la velocidad.',
  'lessonFn.threeLensesOfDifferentMassMatch129':
    'Tres lentes de masa distinta coinciden con los mismos puntos: los datos fijan el tiempo de cruce, y la masa, la distancia y la velocidad cambian juntas.',
  'lessonFn.theSameEventPeaksAt5159':
    'El mismo suceso llega a 5,5, no a 10: la luz de las otras estrellas diluye el aumento. Un ajuste que ignorara la mezcla lo tomaría por un paso a unos 0,18 radios de Einstein.',
  'lessonFn.thisPeakWasTakenAtA123':
    'Este máximo se tomó con un máximo acercamiento distinto de 0,05. Ponlo en 0,05 para que la comparación sea con el mismo paso.',
  'lessonFn.thePeakYouTookWasAt113':
    'El máximo que tomaste era de un radio de la fuente distinto del que escribiste. Vuelve a tomarlo con el radio que elegiste.',
  'lessonFn.atThisRadiusThePeakIs146':
    'A este radio el máximo está a menos del 3 por ciento de los 20,0 que da una fuente puntual, así que la curva aún parece la de una fuente puntual. Prueba con un radio mayor.',
  'lessonFn.byThisRadiusThePeakIs155':
    'A este radio el máximo está lejos de los 20,0 de una fuente puntual: la curva cambió bastante antes. Vuelve a un radio menor y busca dónde cambia por primera vez.',
  'lessonFn.theStarSDiskAveragesRegions340':
    'El disco de la estrella promedia regiones de amplificación muy distinta, así que el máximo cambia cuando su radio es una fracción apreciable del máximo acercamiento, aquí 0,05. Para un paso mucho más cercano que el radio de la estrella el máximo mide el tamaño de la estrella, unos 2 ÷ ρ: a 0,01 un punto sería cien veces más brillante, y una estrella de radio 0,1 da unos 20.',
  'lessonFn.theTwoReadingsDifferInMore192':
    'Las dos lecturas difieren en algo más que la masa. Mantén fijas la distancia, la velocidad y el máximo acercamiento, y cambia solo la masa, para que la masa sea lo único que mueve el tiempo de cruce.',
  'lessonFn.theTwoMassesDifferByLess89':
    'Las dos masas difieren en menos de un factor dos. Toma una con una masa claramente distinta.',
  'lessonFn.aPowerOfOneHalfFour133':
    'Una potencia de un medio: cuatro veces la masa dobla el tiempo de cruce, porque el radio de Einstein crece como la raíz cuadrada de la masa.',
  'lessonFn.workOutNFromYourReadings110':
    'Calcula n a partir de tus lecturas: n = log(tb ÷ ta) ÷ log(masa b ÷ masa a). Toma los dos logaritmos en la misma base.',
  'lessonFn.recordedKeepTheErrorBarsIn91':
    'Anotado. Ten a la vista las barras de error: el paso siguiente pregunta cuál de los dos ajustes creer.',
  'lessonFn.aClosestApproachAndABending89':
    'Un máximo acercamiento y una desviación son mayores que cero. Toma otra vez cada uno del panel.',
  'lessonFn.aCrossingTimeIsAboveZero66':
    'Un tiempo de cruce es mayor que cero. Toma otra vez cada uno del panel.',
};
