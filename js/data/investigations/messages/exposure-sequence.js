// Spanish for what the checks of js/data/investigations/exposure-sequence.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // About 455 seconds in two exposures, and the same exposure would reach a star of magnitude 25.5 at a signal-to-noise of 5: 1.5 magnitudes fainter than the target, because 20 is four times 5 and the exposure grows as the square of the signal-to-noise. Sky is 96 percent of the noise squared.
  tu8rvs:
    'Unos {0} segundos en dos exposiciones, y la misma exposición alcanzaría una estrella de magnitud {1} con una señal a ruido de {2}: {3} magnitudes más débil que el objetivo, porque {4} es cuatro veces {5} y la exposición crece con el cuadrado de la señal a ruido. El cielo es el {6} por ciento del ruido al cuadrado.',
  // Set the facility to “Rubin, r”, brightness 24, two exposures and a target of 20, then read “Total exposure” and “Faintest object this exposure reaches”.
  '1u6iyl0':
    'Pon la instalación en «Rubin, r», brillo {0}, dos exposiciones y un objetivo de {1}, y lee «Exposición total» y «Objeto más débil que alcanza esta exposición».',
  // 512 seconds against 455: 12 percent longer, and the read noise has gone from 2 percent of the noise squared to 12. Splitting costs read noise and nothing else; it is worth paying when the alternative is a saturated or ruined frame.
  '1fqbh8c':
    '{0} segundos frente a {1}: una exposición un {2} por ciento más larga, y el ruido de lectura ha pasado de ser el {3} por ciento del ruido al cuadrado a ser el {4}. Dividir cuesta ruido de lectura y nada más; vale la pena pagarlo cuando la alternativa es una imagen saturada o arruinada.',
  // Set the exposures to 20 and read “Total exposure” and the row “Noise budget: the read noise” (its percent).
  iwc6po:
    'Pon las exposiciones en {0} y lee «Exposición total» y la fila «Presupuesto de ruido: el ruido de lectura» (su porcentaje).',
  // Both rows are taken. The next step asks whether they agree.
  '1i8w989':
    'Las dos filas están tomadas. El paso siguiente pregunta si concuerdan.',
  // Set Rubin r, magnitude 24, 2 exposures, a target of 20 and an airmass of 1, then take the rows “Predicted for the frame’s own aperture” and “Measured on the frame”.
  jjqd88:
    'Pon Rubin r, magnitud {0}, {1} exposiciones, un objetivo de {2} y una masa de aire de {3}, y toma las filas «Predicho para la abertura de la propia imagen» y «Medido en la imagen».',
};
