// Spanish for what the checks of js/data/investigations/scaling-the-main-sequence.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  '12vn7c9':
    'Predicho {0}, ajustado {1}, con {2} dex de dispersión: los modelos están dentro de un factor de {3} de la recta de la escala en un factor de veinte en masa. Para un argumento de una línea es una buena predicción, y {4} dex es el tamaño de lo que deja fuera.',
  '1r9evrp':
    'Usa la primera opción predefinida («Luminosidad de las estrellas masivas»), y lee «Exponente que predice la escala», «Exponente ajustado entre {0} y {1} masas solares» y la fila de dispersión del mismo intervalo.',
  c63q8e:
    'Predicho {0}, ajustado {1}. La escala es más empinada que los modelos en cerca de una unidad del exponente: de {2} a {3} masas solares predice un factor de unos {4} en luminosidad y los modelos dan unos {5}. Acierta el sentido y el tamaño aproximado, no el número. La estrella de poca masa tiene una envoltura convectiva, que la escala no conoce.',
  oas074:
    'Usa la segunda opción predefinida («Luminosidad de las estrellas de poca masa»), y lee «Exponente que predice la escala» y «Exponente ajustado entre {0} y {1} masas solares».',
  '1be14g':
    'La primera dispersión se tomó con una configuración distinta de la ley de poca masa. Deja la luminosidad, pon Kramers y la cadena protón-protón, y tómala otra vez.',
  '1tqmk7p':
    'La segunda dispersión se tomó con una configuración distinta de la ley de las estrellas masivas. Deja la luminosidad, pon dispersión de electrones y ciclo CNO, y tómala otra vez.',
  '1c4umc9':
    'Esa dispersión corresponde a la opacidad de Kramers con el ciclo CNO, una mezcla. La ley de poca masa es Kramers con la cadena protón-protón.',
  '158e8hj':
    '{0} dex y {1} dex: un factor de {2} en un sentido y {3} en el otro. Una ley física equivocada da un residuo grande, así que el residuo es la manera de poner a prueba el modelo, y el desajuste es peor donde la ley se llevó más lejos de su propio intervalo.',
  ih1afz:
    'Elige luminosidad, opacidad de Kramers y cadena protón-protón y lee la dispersión de {0} a {1} masas solares; luego dispersión de electrones y ciclo CNO y lee la dispersión de {2} a {3} masas solares.',
  '1mlp82v':
    'Una de estas luminosidades se tomó de un modelo distinto del de la masa que tiene al lado. Elige el modelo de {0} masas solares, luego el de {1}, y vuelve a tomar cada lectura.',
  '1vkjh4b':
    'Elige el modelo de {0} masas solares y lee «Su luminosidad», luego elige el modelo de {1} masas solares y léela otra vez.',
  pf12wx:
    'El residuo no se deduce de tus luminosidades ni de tu exponente ajustado. La recta en {0} es la luminosidad en {1} por ({2} ÷ {3}) elevado a ese exponente; luego toma el logaritmo de la luminosidad del modelo dividida entre ella.',
  zm3yem:
    'El modelo de {0} masas solares es mucho más brillante de lo que dice la recta de poca masa: la ley se vuelve demasiado empinada por debajo de media masa solar. Una estrella tan pequeña es convectiva de arriba abajo, algo que el argumento de escala no conoce, así que aquí es donde la ley se acaba.',
  '3cirhk':
    'Predicho {0}, ajustado {1}. El radio depende de lo empinada que sea la fuente de energía, que la escala trata como una sola ley de potencias a través de un núcleo donde la temperatura cambia en órdenes de magnitud. La luminosidad es la predicción más robusta; el radio es la más sensible.',
  '1kv44j':
    'Usa la tercera opción predefinida («Radio de las estrellas masivas»), y lee el exponente predicho y el exponente ajustado entre {0} y {1} masas solares.',
  '1esuohv':
    'Predicho {0}, ajustado {1}. Duplicar la masa de una estrella masiva acorta su vida en un factor de unos {2} (la escala dice {3}). Una estrella de {4} masas solares vive menos de cinco millones de años, y los diez mil millones de años del Sol son dos mil veces más.',
  '1q6x0gx':
    'Usa la cuarta opción predefinida («Vidas»), y lee el exponente predicho y el exponente ajustado entre {0} y {1} masas solares (ambos negativos).',
  '10evtwh':
    'MIST da {0} miles de millones de años y la estimación {1}, con una diferencia de unos {2} por ciento. La estimación usa la luminosidad de edad cero, que está una cuarta parte por debajo de la luminosidad actual del Sol, y una décima parte fija de la masa. Un reloj tosco que acierta en la clase y en el orden de magnitud es para lo que sirve un argumento de escala.',
  b93brm:
    'Elige el modelo de edad cero de {0} masa solar, y lee «Su vida en la secuencia principal (MIST)» y «Escala de tiempo nuclear».',
};
