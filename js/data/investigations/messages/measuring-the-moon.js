// Spanish for what the checks of js/data/investigations/measuring-the-moon.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // The scale is the Moon’s width divided by the length of the pair. Take both readings from the instrument.
  uc22oa:
    'La escala es el ancho de la Luna dividido entre la longitud del par. Toma las dos lecturas del instrumento.',
  // The pair stops short of the Moon’s edge. The tool still counts it as the Moon’s whole width, so every pixel is made to look bigger than it is. Look at where each end of the line meets the edge of the disc.
  '1ptps3g':
    'El par se queda corto del borde de la Luna. La herramienta lo cuenta aun así como el ancho entero de la Luna, así que cada píxel parece mayor de lo que es. Mira dónde toca cada extremo de la línea el borde del disco.',
  // The pair reaches both edges, so one pixel is about 7 km on the Moon. The scale is only as good as the two things it rests on: the diameter assumed, and where the two ends sit.
  i63znn:
    'El par llega a los dos bordes, así que un píxel mide unos {0} km en la Luna. La escala es tan buena como las dos cosas en que se apoya: el diámetro supuesto y dónde están los dos extremos.',
  // The scale and the diameter must come from the same pair. Take both again once the pair is where you want it.
  ap4qxi:
    'La escala y el diámetro tienen que salir del mismo par. Vuelve a tomar los dos cuando el par esté donde quieres.',
  // That pair is still close to the edge, within what the tool already states. Move the right end in by 30 pixels or more, then take both readings again.
  '1miww2o':
    'Ese par sigue cerca del borde, dentro de lo que la herramienta ya indica. Mueve el extremo derecho hacia dentro {0} píxeles o más y vuelve a tomar las dos lecturas.',
  // The circle did not change, yet its diameter did. A pair that is short by some share makes every length read off the picture too long by the same share, so a scale error is carried into every size.
  '1a2ypqg':
    'El círculo no cambió, pero su diámetro sí. Un par que se queda corto en cierta proporción hace que toda longitud leída de la imagen salga demasiado larga en la misma proporción, así que un error de escala pasa a todos los tamaños.',
  // That is within the few pixels a careful person can place the edge of a soft dark plain. The tool states a much smaller uncertainty; the next steps are about what it leaves out.
  lx334z:
    'Eso está dentro de los pocos píxeles con que una persona cuidadosa puede colocar el borde suave de una llanura oscura. La herramienta indica una incertidumbre mucho menor; los pasos siguientes tratan de lo que deja fuera.',
  // Fit the circle to the edge of the dark plain, then take the diameter of the circle in kilometers.
  hm5a4u:
    'Ajusta el círculo al borde de la llanura oscura y toma después el diámetro del círculo en kilómetros.',
  // Along the line to the disc’s center the plain looks a few percent narrower than it is, and across that line it does not. A round circle on it therefore measures somewhat less than the plain’s true width.
  '1ibsvmt':
    'A lo largo de la línea hacia el centro del disco la llanura se ve unos pocos por ciento más estrecha de lo que es, y a través de esa línea no. Un círculo redondo sobre ella mide por tanto algo menos que el ancho verdadero de la llanura.',
  // Put the circle back on the plain (center near x = 289, y = 306), then take the width along the line to the center.
  '4apzl7':
    'Pon el círculo otra vez sobre la llanura (centro cerca de x = {0}, y = {1}) y toma después el ancho a lo largo de la línea hacia el centro.',
};
