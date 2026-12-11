// Spanish for what the checks of js/data/investigations/color-and-temperature.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // A peak and its temperature do not go together. Set the temperature you enter, then take the “Peak wavelength” row at that setting, in nm. Doubling the temperature should halve it.
  '1fp5fgl':
    'Un máximo y su temperatura no van juntos. Pon la temperatura que escribes y toma la fila «Longitud de onda del máximo» con ese ajuste, en nm. Al duplicar la temperatura debería reducirse a la mitad.',
  // Your readings agree, but your temperatures are close together, so they cannot show how the peak changes as the temperature changes. Choose three that are further apart, the hottest at least three times the coolest, and read them again.
  jq9xwu:
    'Tus lecturas coinciden, pero tus temperaturas están muy juntas, así que no pueden mostrar cómo cambia el máximo cuando cambia la temperatura. Elige tres más separadas, la más caliente al menos tres veces la más fría, y léelas otra vez.',
  // Whatever three temperatures you chose, peak × temperature comes out the same: about 2.9 million nm·K. Twice the temperature gives half the wavelength. That constant is Wien’s law.
  '1r4u43o':
    'Sean cuales sean las tres temperaturas que elegiste, máximo × temperatura sale igual: unos {0} millones de nm·K. El doble de temperatura da la mitad de longitud de onda. Esa constante es la ley de Wien.',
  // Both temperatures kept. A blackbody has one temperature: set yours beside each other before you answer the next step.
  '1wg4say':
    'Las dos temperaturas quedan guardadas. Un cuerpo negro tiene una sola temperatura: ponlas una junto a otra antes de responder en el paso siguiente.',
  // Temperature = 2,897,772 nm·K ÷ the peak wavelength in nm, for the first. For the second, set the bands to B − V and move the temperature until that row reads 0.676.
  '1fchz6o':
    'Temperatura = {0} nm·K ÷ la longitud de onda del máximo en nm, para la primera. Para la segunda, pon las bandas en B − V y mueve la temperatura hasta que esa fila marque {1}.',
};
