// Spanish for what the checks of js/data/investigations/signal-noise-and-exposure.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  '1cv5aqe':
    '{0} electrones en la abertura frente a un ruido de {1}: una señal a ruido de {2}, una medida buena al {3} por ciento, o {4} magnitudes. Los fotones de la propia estrella son la mayor parte del ruido: la raíz cuadrada de {5} es {6}.',
  lhzvsu:
    'Pon V = {0}, {1} segundos, un radio de {2} píxeles y «un sitio oscuro», y lee «Electrones de la estrella en la abertura (S)», «Ruido total» y «Señal a ruido».',
  '1tj6iii':
    '{0}, un cociente de {1}: algo más que la raíz cuadrada de cuatro, porque el ruido de lectura, que se paga una vez, importa un poco menos en una exposición más larga. En el régimen limitado por fotones el cociente sería exactamente {2}.',
  pzxae6:
    'Pon la exposición en {0} segundos y lee «Señal a ruido»; divídela entre {1}.',
  cvkq0l:
    '{0} con {1} segundos y {2} con {3}: cuatro veces la exposición dio tres veces la calidad, no dos. La estrella es débil y la exposición corta, así que domina el ruido de lectura, y mientras lo hace, la señal a ruido crece casi tan deprisa como la exposición.',
  hdahvz:
    'Pon V = {0}, un radio de {1} píxeles y «un sitio oscuro», y lee «Señal a ruido» a {2} segundos y a {3} segundos.',
  '1t28dih':
    '{0} segundos en el barrio periférico y {1} bajo una Luna brillante, {2} veces más, para la misma estrella. Un cielo más brillante añade ruido pero no señal, y su coste se paga en tiempo.',
  o5bte9:
    'Pon «un barrio periférico», un objetivo de {0}, V = {1} y un radio de {2} píxeles, y lee «Exposición para el objetivo»; luego pon «una Luna brillante» y léela otra vez.',
  z808lt:
    'V = {0} en un minuto, y {1} magnitud más débil en cuatro minutos: {2}. Una ley de raíz cuadrada pura, con los fotones de la propia estrella, daría {3}, y una estrella débil limitada por el ruido de lectura daría más. Cuatro veces el tiempo no son cuatro magnitudes; el cielo también crece.',
  '1c32hhx':
    'Pon «un sitio oscuro», un radio de {0} píxeles, y lee «La estrella más débil con señal a ruido {1}» para {2} segundos y para {3} segundos; resta.',
};
