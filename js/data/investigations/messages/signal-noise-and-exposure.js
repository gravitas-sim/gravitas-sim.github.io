// Spanish for what the checks of js/data/investigations/signal-noise-and-exposure.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // 33,600 electrons in the aperture against a noise of 221: a signal-to-noise of 152, a measurement good to 0.7 percent, or 0.007 magnitude. The star’s own photons are most of the noise: the square root of 33,600 is 183.
  '1cv5aqe':
    '{0} electrones en la abertura frente a un ruido de {1}: una señal a ruido de {2}, una medida buena al {3} por ciento, o {4} magnitudes. Los fotones de la propia estrella son la mayor parte del ruido: la raíz cuadrada de {5} es {6}.',
  // Set V = 15, 60 seconds, a 5 pixel radius and “a dark site”, then read “Star’s electrons in the aperture (S)”, “Total noise” and “Signal-to-noise”.
  lhzvsu:
    'Pon V = {0}, {1} segundos, un radio de {2} píxeles y «un sitio oscuro», y lee «Electrones de la estrella en la abertura (S)», «Ruido total» y «Señal a ruido».',
  // 321, a ratio of 2.10: slightly more than the square root of four, because the read noise, paid once, matters a little less in a longer exposure. In the photon-limited regime the ratio would be exactly 2.
  '1tj6iii':
    '{0}, un cociente de {1}: algo más que la raíz cuadrada de cuatro, porque el ruido de lectura, que se paga una vez, importa un poco menos en una exposición más larga. En el régimen limitado por fotones el cociente sería exactamente {2}.',
  // Set the exposure to 240 seconds and read “Signal-to-noise”; divide it by 152.5.
  pzxae6:
    'Pon la exposición en {0} segundos y lee «Señal a ruido»; divídela entre {1}.',
  // 2.6 at 10 seconds and 8.1 at 40: four times the exposure gave three times the quality, not two. The star is faint and the exposure short, so the read noise dominates, and while it does, the signal-to-noise grows nearly as fast as the exposure.
  cvkq0l:
    '{0} con {1} segundos y {2} con {3}: cuatro veces la exposición dio tres veces la calidad, no dos. La estrella es débil y la exposición corta, así que domina el ruido de lectura, y mientras lo hace, la señal a ruido crece casi tan deprisa como la exposición.',
  // Set V = 19, a 3 pixel radius and “a dark site”, then read “Signal-to-noise” at 10 seconds and at 40 seconds.
  hdahvz:
    'Pon V = {0}, un radio de {1} píxeles y «un sitio oscuro», y lee «Señal a ruido» a {2} segundos y a {3} segundos.',
  // 40 seconds in the suburb and 89 under a bright moon, 2.2 times as long, for the same star. A brighter sky adds noise but no signal, and the cost of it is paid in time.
  '1t28dih':
    '{0} segundos en el barrio periférico y {1} bajo una Luna brillante, {2} veces más, para la misma estrella. Un cielo más brillante añade ruido pero no señal, y su coste se paga en tiempo.',
  // Set “a suburb”, a target of 100, V = 15 and a 5 pixel radius, read “Exposure for the target”; then “a bright moon” and read it again.
  o5bte9:
    'Pon «un barrio periférico», un objetivo de {0}, V = {1} y un radio de {2} píxeles, y lee «Exposición para el objetivo»; luego pon «una Luna brillante» y léela otra vez.',
  // V = 19.3 in a minute, and 1 magnitude fainter in four minutes: 0.96. A pure square-root law, with the star’s own photons, would give 0.75, and a read-noise-limited faint star would give more. Four times the time is not four magnitudes; the sky grows too.
  z808lt:
    'V = {0} en un minuto, y {1} magnitud más débil en cuatro minutos: {2}. Una ley de raíz cuadrada pura, con los fotones de la propia estrella, daría {3}, y una estrella débil limitada por el ruido de lectura daría más. Cuatro veces el tiempo no son cuatro magnitudes; el cielo también crece.',
  // Set “a dark site”, a 5 pixel radius, and read “Faintest star at signal-to-noise 5” for 60 seconds and for 240 seconds; subtract.
  '1c32hhx':
    'Pon «un sitio oscuro», un radio de {0} píxeles, y lee «La estrella más débil con señal a ruido {1}» para {2} segundos y para {3} segundos; resta.',
};
