// Spanish for what the checks of js/data/investigations/scaling-the-main-sequence.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // Predicted 3.00, fitted 3.16, with 0.14 dex of scatter: the models are within a factor of 1.4 of the scaling line over a factor of twenty in mass. For a one-line argument that is a good prediction, and 0.14 dex is the size of what it leaves out.
  '12vn7c9':
    'Predicho {0}, ajustado {1}, con {2} dex de dispersión: los modelos están dentro de un factor de {3} de la recta de la escala en un factor de veinte en masa. Para un argumento de una línea es una buena predicción, y {4} dex es el tamaño de lo que deja fuera.',
  // Use the first preset (“Luminosity of massive stars”), then read “Exponent the scaling predicts”, “Exponent fitted over 2 to 40 solar masses” and the scatter row for the same range.
  '1r9evrp':
    'Usa la primera opción predefinida («Luminosidad de las estrellas masivas»), y lee «Exponente que predice la escala», «Exponente ajustado entre {0} y {1} masas solares» y la fila de dispersión del mismo intervalo.',
  // Predicted 5.46, fitted 4.43. The scaling is steeper than the models by about one in the exponent: from 0.5 to 2 solar masses it predicts a factor of about 1,900 in luminosity and the models give about 460. It gets the direction and the rough size, not the number. The low-mass star has a convective envelope, which the scaling does not know about.
  c63q8e:
    'Predicho {0}, ajustado {1}. La escala es más empinada que los modelos en cerca de una unidad del exponente: de {2} a {3} masas solares predice un factor de unos {4} en luminosidad y los modelos dan unos {5}. Acierta el sentido y el tamaño aproximado, no el número. La estrella de poca masa tiene una envoltura convectiva, que la escala no conoce.',
  // Use the second preset (“Luminosity of low-mass stars”), then read “Exponent the scaling predicts” and “Exponent fitted over 0.5 to 2 solar masses”.
  oas074:
    'Usa la segunda opción predefinida («Luminosidad de las estrellas de poca masa»), y lee «Exponente que predice la escala» y «Exponente ajustado entre {0} y {1} masas solares».',
  // The first scatter was taken with other settings than the low-mass law. Keep luminosity, set Kramers and the proton-proton chain, and take it again.
  '1be14g':
    'La primera dispersión se tomó con una configuración distinta de la ley de poca masa. Deja la luminosidad, pon Kramers y la cadena protón-protón, y tómala otra vez.',
  // The second scatter was taken with other settings than the massive-star law. Keep luminosity, set electron scattering and the CNO cycle, and take it again.
  '1tqmk7p':
    'La segunda dispersión se tomó con una configuración distinta de la ley de las estrellas masivas. Deja la luminosidad, pon dispersión de electrones y ciclo CNO, y tómala otra vez.',
  // That scatter belongs to Kramers opacity with the CNO cycle, a mixture. The low-mass law is Kramers with the proton-proton chain.
  '1c4umc9':
    'Esa dispersión corresponde a la opacidad de Kramers con el ciclo CNO, una mezcla. La ley de poca masa es Kramers con la cadena protón-protón.',
  // 1.05 dex and 0.35 dex: a factor of 11 in one direction and 2.3 in the other. A wrong physical law gives a large residual, so the residual is how the model is tested, and the mismatch is worse where the law was carried further from its own range.
  '158e8hj':
    '{0} dex y {1} dex: un factor de {2} en un sentido y {3} en el otro. Una ley física equivocada da un residuo grande, así que el residuo es la manera de poner a prueba el modelo, y el desajuste es peor donde la ley se llevó más lejos de su propio intervalo.',
  // Choose luminosity, Kramers opacity and the proton-proton chain and read the scatter for 2 to 40 solar masses; then electron scattering and the CNO cycle and read the scatter for 0.5 to 2 solar masses.
  ih1afz:
    'Elige luminosidad, opacidad de Kramers y cadena protón-protón y lee la dispersión de {0} a {1} masas solares; luego dispersión de electrones y ciclo CNO y lee la dispersión de {2} a {3} masas solares.',
  // One of these luminosities was taken from a different model than the mass beside it. Select the 0.5 solar-mass model, then the 0.2, and take each reading again.
  '1mlp82v':
    'Una de estas luminosidades se tomó de un modelo distinto del de la masa que tiene al lado. Elige el modelo de {0} masas solares, luego el de {1}, y vuelve a tomar cada lectura.',
  // Select the 0.5 solar-mass model and read “Its luminosity”, then select the 0.2 solar-mass model and read it again.
  '1vkjh4b':
    'Elige el modelo de {0} masas solares y lee «Su luminosidad», luego elige el modelo de {1} masas solares y léela otra vez.',
  // The residual does not follow from your luminosities and your fitted exponent. The line at 0.2 is the 0.5 luminosity times (0.2 ÷ 0.5) to that exponent; then take the log of the model’s luminosity divided by it.
  pf12wx:
    'El residuo no se deduce de tus luminosidades ni de tu exponente ajustado. La recta en {0} es la luminosidad en {1} por ({2} ÷ {3}) elevado a ese exponente; luego toma el logaritmo de la luminosidad del modelo dividida entre ella.',
  // The 0.2 solar-mass model is far brighter than the low-mass line says: the law steepens too much below half a solar mass. A star that small is convective all the way through, which the scaling argument does not know about, so this is where the law stops.
  zm3yem:
    'El modelo de {0} masas solares es mucho más brillante de lo que dice la recta de poca masa: la ley se vuelve demasiado empinada por debajo de media masa solar. Una estrella tan pequeña es convectiva de arriba abajo, algo que el argumento de escala no conoce, así que aquí es donde la ley se acaba.',
  // Predicted 0.79, fitted 0.55. The radius depends on the energy source’s steepness, which the scaling treats as one power law through a core where the temperature changes by orders of magnitude. The luminosity is the more robust prediction; the radius is the more sensitive one.
  '3cirhk':
    'Predicho {0}, ajustado {1}. El radio depende de lo empinada que sea la fuente de energía, que la escala trata como una sola ley de potencias a través de un núcleo donde la temperatura cambia en órdenes de magnitud. La luminosidad es la predicción más robusta; el radio es la más sensible.',
  // Use the third preset (“Radius of massive stars”), then read the predicted exponent and the exponent fitted over 2 to 40 solar masses.
  '1kv44j':
    'Usa la tercera opción predefinida («Radio de las estrellas masivas»), y lee el exponente predicho y el exponente ajustado entre {0} y {1} masas solares.',
  // Predicted −2, fitted −1.8. Doubling the mass of a massive star shortens its life by about a factor of 3.5 (the scaling says 4). A 40-solar-mass star lives under five million years, and the Sun’s ten billion years is two thousand times longer.
  '1esuohv':
    'Predicho {0}, ajustado {1}. Duplicar la masa de una estrella masiva acorta su vida en un factor de unos {2} (la escala dice {3}). Una estrella de {4} masas solares vive menos de cinco millones de años, y los diez mil millones de años del Sol son dos mil veces más.',
  // Use the fourth preset (“Lifetimes”), then read the predicted exponent and the exponent fitted over 2 to 40 solar masses (both negative).
  '1q6x0gx':
    'Usa la cuarta opción predefinida («Vidas»), y lee el exponente predicho y el exponente ajustado entre {0} y {1} masas solares (ambos negativos).',
  // MIST gives 9.9 billion years and the estimate 13.9, about 40 percent apart. The estimate uses the zero-age luminosity, which is a quarter below the Sun’s luminosity today, and a fixed tenth of the mass. A rough clock that is right in kind and in order of magnitude is what a scaling argument is for.
  '10evtwh':
    'MIST da {0} miles de millones de años y la estimación {1}, con una diferencia de unos {2} por ciento. La estimación usa la luminosidad de edad cero, que está una cuarta parte por debajo de la luminosidad actual del Sol, y una décima parte fija de la masa. Un reloj tosco que acierta en la clase y en el orden de magnitud es para lo que sirve un argumento de escala.',
  // Select the 1 solar-mass zero-age model, then read “Its main-sequence life (MIST)” and “Nuclear timescale”.
  b93brm:
    'Elige el modelo de edad cero de {0} masa solar, y lee «Su vida en la secuencia principal (MIST)» y «Escala de tiempo nuclear».',
};
