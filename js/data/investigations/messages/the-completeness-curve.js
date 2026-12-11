// Spanish for what the checks of js/data/investigations/the-completeness-curve.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // Even with an edge this deep, a raw count loses 43 percent of the faintest bin: a red dwarf of absolute magnitude 11 is lost beyond 630 parsecs, inside the cone. The loss is not random. It is all in the faint end.
  '1j3uwy9':
    'Incluso con un borde tan profundo, una cuenta bruta pierde un {0} por ciento del intervalo más débil: una enana roja de magnitud absoluta {1} se pierde más allá de {2} parsecs, dentro del cono. La pérdida no es aleatoria. Está toda en el extremo débil.',
  // Use the first preset (limit 20, 50 percent at 20) and read the two “raw count, share of the truth” rows.
  jzc6bu:
    'Usa el primer ajuste (límite {0}, {1} por ciento en {2}) y lee las dos filas «cuenta bruta, parte de la verdad».',
  // A raw count gets 13 percent of the truth; the weighted count gets 97 percent, with an error of about 6 percent. Knowing the completeness curve turns a hopeless count into a usable one, in a part of the luminosity function where the survey is far from complete.
  '1g8nfd8':
    'Una cuenta bruta obtiene un {0} por ciento de la verdad; la cuenta ponderada obtiene un {1} por ciento, con un error de cerca del {2} por ciento. Conocer la curva de completitud convierte una cuenta sin remedio en una utilizable, en una parte de la función de luminosidad donde el sondeo está lejos de ser completo.',
  // Use the second preset (limit 20, 50 percent at 17, width 0.5) and read the raw and corrected rows of the first bin.
  '1moy2na':
    'Usa el segundo ajuste (límite {0}, {1} por ciento en {2}, anchura {3}) y lee las filas bruta y corregida del primer intervalo.',
  // Three stars stand for the whole bin, and the corrected value, 0.78, comes with an error of 0.46: it says almost nothing. A correction can put a fraction back, but only if some stars of that kind were counted.
  d0432z:
    'Tres estrellas representan todo el intervalo, y el valor corregido, {0}, viene con un error de {1}: no dice casi nada. Una corrección puede devolver una fracción, pero solo si se contaron algunas estrellas de ese tipo.',
  // Use the third preset (limit 17, 50 percent at 16, width 1) and read the last bin’s “stars counted” and the number after ± in its corrected row.
  e2ckzw:
    'Usa el tercer ajuste (límite {0}, {1} por ciento en {2}, anchura {3}) y lee las «estrellas contadas» del último intervalo y el número después de ± en su fila corregida.',
  // The same stars, with the same correction, give 1.00 with true magnitudes and 1.60 with the catalog’s: 60 percent too many. A star’s parallax error scatters it between bins, and where bins have a steep number gradient more stars scatter in than out.
  wwgfyt:
    'Las mismas estrellas, con la misma corrección, dan {0} con las magnitudes verdaderas y {1} con las del catálogo: un {2} por ciento de más. El error de paralaje de una estrella la dispersa entre intervalos, y donde los intervalos tienen un gradiente de número empinado entran más estrellas de las que salen.',
  // Use the first preset and read the last two rows of the bin from 10 to 12: the corrected value, and the one “from the catalog’s own magnitudes”.
  '1frl1si':
    'Usa el primer ajuste y lee las dos últimas filas del intervalo de {0} a {1}: el valor corregido y el de la fila «corregida con las magnitudes del propio catálogo».',
};
