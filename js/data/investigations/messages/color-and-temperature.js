// Spanish for what the checks of js/data/investigations/color-and-temperature.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  '1fp5fgl':
    'Un máximo y su temperatura no van juntos. Pon la temperatura que escribes y toma la fila «Longitud de onda del máximo» con ese ajuste, en nm. Al duplicar la temperatura debería reducirse a la mitad.',
  jq9xwu:
    'Tus lecturas coinciden, pero tus temperaturas están muy juntas, así que no pueden mostrar cómo cambia el máximo cuando cambia la temperatura. Elige tres más separadas, la más caliente al menos tres veces la más fría, y léelas otra vez.',
  '1r4u43o':
    'Sean cuales sean las tres temperaturas que elegiste, máximo × temperatura sale igual: unos {0} millones de nm·K. El doble de temperatura da la mitad de longitud de onda. Esa constante es la ley de Wien.',
  '1wg4say':
    'Las dos temperaturas quedan guardadas. Un cuerpo negro tiene una sola temperatura: ponlas una junto a otra antes de responder en el paso siguiente.',
  '1fchz6o':
    'Temperatura = {0} nm·K ÷ la longitud de onda del máximo en nm, para la primera. Para la segunda, pon las bandas en B − V y mueve la temperatura hasta que esa fila marque {1}.',
};
