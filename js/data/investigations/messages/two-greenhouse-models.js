// Spanish for what the checks of js/data/investigations/two-greenhouse-models.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // The emissivity you entered is not the one the slider was at when you took the ground temperature. Enter the emissivity you read the temperature at.
  ma8zjg:
    'La emisividad que introdujiste no es la que tenía el deslizador cuando tomaste la temperatura del suelo. Introduce la emisividad a la que leíste la temperatura.',
  // The one-layer model matches Earth’s 288 K, and any emissivity inside a kelvin of it does too: one layer absorbing about four-fifths of the infrared from below puts the ground there.
  '6n2wza':
    'El modelo de una capa da los {0} K de la Tierra, y cualquier emisividad a menos de un kelvin de ese valor también: una capa que absorbe cerca de cuatro quintos del infrarrojo que viene de abajo deja el suelo en ese punto.',
  // Choose Earth (1) and move “Emissivity (one layer)” until “Ground temperature, one layer” reads 288 K, then take that reading.
  '1bntaq4':
    'Elige la Tierra ({0}) y mueve «Emisividad (una capa)» hasta que «Temperatura del suelo, una capa» marque {1} K; luego toma esa lectura.',
  // The depth you entered is not the one the slider was at when you took the ground temperature. Enter the optical depth you read the temperature at.
  '1ep5sv4':
    'La profundidad que introdujiste no es la que tenía el deslizador cuando tomaste la temperatura del suelo. Introduce la profundidad óptica a la que leíste la temperatura.',
  // The gray model matches Earth’s 288 K, and any depth inside a kelvin of it does too: the gray column has to be a little under one optical depth thick to put the ground there.
  '13o3qjr':
    'El modelo gris da los {0} K de la Tierra, y cualquier profundidad a menos de un kelvin de ese valor también: la columna gris tiene que ser algo menos de una profundidad óptica de espesor para dejar el suelo en ese punto.',
  // Choose Earth (1) and move “Optical depth (gray model)” until “Ground temperature, gray model” reads 288 K, then take that reading.
  vjzf3h:
    'Elige la Tierra ({0}) y mueve «Profundidad óptica (modelo gris)» hasta que «Temperatura del suelo, modelo gris» marque {1} K; luego toma esa lectura.',
  // One layer tops out at 272 K, and the instrument reports no emissivity that reaches 737 K. The gray model passes 737 K before the end of its slider, so some depth in between matches: the one Why Venus Is Hot finds. A model with a ceiling can be refused by a planet; refusing is information.
  '1h00fl0':
    'Una capa llega como máximo a {0} K, y el instrumento no da ninguna emisividad que alcance {1} K. El modelo gris pasa de {2} K antes del final de su deslizador, así que alguna profundidad intermedia coincide: la que halla Por qué Venus es caliente. Un modelo con un techo puede ser rechazado por un planeta; que lo rechace es información.',
  // Choose Venus (0). Push the emissivity to its largest value and read “Ground temperature, one layer”, then push the optical depth to its largest value and read “Ground temperature, gray model”.
  '151v00e':
    'Elige Venus ({0}). Lleva la emisividad a su valor más grande y lee «Temperatura del suelo, una capa»; luego lleva la profundidad óptica a su valor más grande y lee «Temperatura del suelo, modelo gris».',
};
