// Spanish for what the checks of js/data/investigations/two-greenhouse-models.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  ma8zjg:
    'La emisividad que introdujiste no es la que tenía el deslizador cuando tomaste la temperatura del suelo. Introduce la emisividad a la que leíste la temperatura.',
  '6n2wza':
    'El modelo de una capa da los {0} K de la Tierra, y cualquier emisividad a menos de un kelvin de ese valor también: una capa que absorbe cerca de cuatro quintos del infrarrojo que viene de abajo deja el suelo en ese punto.',
  '1bntaq4':
    'Elige la Tierra ({0}) y mueve «Emisividad (una capa)» hasta que «Temperatura del suelo, una capa» marque {1} K; luego toma esa lectura.',
  '1ep5sv4':
    'La profundidad que introdujiste no es la que tenía el deslizador cuando tomaste la temperatura del suelo. Introduce la profundidad óptica a la que leíste la temperatura.',
  '13o3qjr':
    'El modelo gris da los {0} K de la Tierra, y cualquier profundidad a menos de un kelvin de ese valor también: la columna gris tiene que ser algo menos de una profundidad óptica de espesor para dejar el suelo en ese punto.',
  vjzf3h:
    'Elige la Tierra ({0}) y mueve «Profundidad óptica (modelo gris)» hasta que «Temperatura del suelo, modelo gris» marque {1} K; luego toma esa lectura.',
  '1h00fl0':
    'Una capa llega como máximo a {0} K, y el instrumento no da ninguna emisividad que alcance {1} K. El modelo gris pasa de {2} K antes del final de su deslizador, así que alguna profundidad intermedia coincide: la que halla Por qué Venus es caliente. Un modelo con un techo puede ser rechazado por un planeta; que lo rechace es información.',
  '151v00e':
    'Elige Venus ({0}). Lleva la emisividad a su valor más grande y lee «Temperatura del suelo, una capa»; luego lleva la profundidad óptica a su valor más grande y lee «Temperatura del suelo, modelo gris».',
};
