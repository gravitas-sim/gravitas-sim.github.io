// Spanish for what the checks of js/data/investigations/vetting-sequence.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // About 37 percent of the depth. A 20 percent difference is below it, so the test could not have seen it: its pass for H only rules out differences larger than that.
  '1rte11w':
    'Cerca del {0} por ciento de la profundidad. Una diferencia del {1} por ciento queda por debajo, así que la prueba no pudo haberla visto: su aprobación para H solo descarta diferencias mayores que esa.',
  // Choose candidate H and read the odd and even depths line: it could see a difference of 0.43 percent, about 37 percent of the depth.
  '134dhin':
    'Elige el candidato H y lee la línea de las profundidades impares y pares: podía ver una diferencia del {0} por ciento, cerca del {1} por ciento de la profundidad.',
  // The dip is 0.17 pixels from the target, inside the 0.30 exclusion radius: the frames cannot tell a neighbor that close from the target itself. The radius is 3.44 times the uncertainty of the dip’s position, which a brighter target or more frames would shrink.
  '19yxbwg':
    'La caída está a {0} píxeles del objetivo, dentro del radio de exclusión de {1}: las imágenes no pueden distinguir una vecina tan cercana del propio objetivo. El radio es {2} veces la incertidumbre de la posición de la caída, que un objetivo más brillante o más imágenes reducirían.',
  // Choose candidate G and read the third line: the dip is 0.17 pixels from the target and the exclusion radius is 0.30 pixels.
  '1og5ti9':
    'Elige el candidato G y lee la tercera línea: la caída está a {0} píxeles del objetivo y el radio de exclusión es de {1} píxeles.',
};
