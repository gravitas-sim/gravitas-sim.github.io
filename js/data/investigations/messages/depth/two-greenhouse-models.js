// Spanish for what the checks of js/data/investigations/depth/two-greenhouse-models.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // About 0.006 and 0.004: both models need almost no atmosphere, because Mars’s measured surface temperature is within a fraction of a kelvin of its equilibrium temperature. The two numbers are tiny and close, but they are still different quantities. Real Mars has a day and night swing the model leaves out.
  '6ta5s5':
    'Unos {0} y {1}: los dos modelos necesitan casi nada de atmósfera, porque la temperatura superficial medida de Marte está a una fracción de kelvin de su temperatura de equilibrio. Los dos números son diminutos y parecidos, pero siguen siendo cantidades distintas. El Marte real tiene una oscilación entre el día y la noche que el modelo deja fuera.',
  // Choose Mars (2) and read “Emissivity of one layer that gives the measured temperature” and “Optical depth that gives the measured temperature”.
  phi41s:
    'Elige Marte ({0}) y lee «Emisividad de una capa que da la temperatura medida» y «Profundidad óptica que da la temperatura medida».',
  // 292.2 K and 302.1 K. A layer that absorbs everything and a column one optical depth thick are not the same: the gray column lets some of the infrared from the ground escape through its upper layers, and the layer does not. “1” means a different thing in each model.
  '15xcld9':
    '{0} K y {1} K. Una capa que lo absorbe todo y una columna de una profundidad óptica de grosor no son lo mismo: la columna gris deja escapar parte del infrarrojo del suelo a través de sus capas altas, y la capa no. «{2}» significa algo distinto en cada modelo.',
  // Choose Earth (1), set the optical depth to 1 and the emissivity to 1, then read “Ground temperature, gray model” and “Ground temperature, one layer”.
  '1jr6x9l':
    'Elige la Tierra ({0}), pon la profundidad óptica en {1} y la emisividad en {2}, y lee «Temperatura del suelo, modelo gris» y «Temperatura del suelo, una capa».',
  // About 3.7 percent warm at the top, and the curves close together with depth. That is the stated error of the Eddington closure and not a quantity to minimise. The larger omission is the one the model is named for: gray opacity, the same at every wavelength.
  gde9rt:
    'Un {0} por ciento más cálido arriba, aproximadamente, y las curvas se juntan con la profundidad. Ese es el error declarado del cierre de Eddington y no una cantidad que minimizar. La omisión mayor es la que da nombre al modelo: la opacidad gris, la misma en todas las longitudes de onda.',
  // Read “Eddington against the exact gray solution, at the top” in the instrument.
  '1uatbht':
    'Lee «Eddington frente a la solución gris exacta, arriba» en el instrumento.',
};
