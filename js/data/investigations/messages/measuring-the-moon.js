// Spanish for what the checks of js/data/investigations/measuring-the-moon.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  uc22oa:
    'La escala es el ancho de la Luna dividido entre la longitud del par. Toma las dos lecturas del instrumento.',
  '1ptps3g':
    'El par se queda corto del borde de la Luna. La herramienta lo cuenta aun así como el ancho entero de la Luna, así que cada píxel parece mayor de lo que es. Mira dónde toca cada extremo de la línea el borde del disco.',
  i63znn:
    'El par llega a los dos bordes, así que un píxel mide unos {0} km en la Luna. La escala es tan buena como las dos cosas en que se apoya: el diámetro supuesto y dónde están los dos extremos.',
  ap4qxi:
    'La escala y el diámetro tienen que salir del mismo par. Vuelve a tomar los dos cuando el par esté donde quieres.',
  '1miww2o':
    'Ese par sigue cerca del borde, dentro de lo que la herramienta ya indica. Mueve el extremo derecho hacia dentro {0} píxeles o más y vuelve a tomar las dos lecturas.',
  '1a2ypqg':
    'El círculo no cambió, pero su diámetro sí. Un par que se queda corto en cierta proporción hace que toda longitud leída de la imagen salga demasiado larga en la misma proporción, así que un error de escala pasa a todos los tamaños.',
  lx334z:
    'Eso está dentro de los pocos píxeles con que una persona cuidadosa puede colocar el borde suave de una llanura oscura. La herramienta indica una incertidumbre mucho menor; los pasos siguientes tratan de lo que deja fuera.',
  hm5a4u:
    'Ajusta el círculo al borde de la llanura oscura y toma después el diámetro del círculo en kilómetros.',
  '1ibsvmt':
    'A lo largo de la línea hacia el centro del disco la llanura se ve unos pocos por ciento más estrecha de lo que es, y a través de esa línea no. Un círculo redondo sobre ella mide por tanto algo menos que el ancho verdadero de la llanura.',
  '4apzl7':
    'Pon el círculo otra vez sobre la llanura (centro cerca de x = {0}, y = {1}) y toma después el ancho a lo largo de la línea hacia el centro.',
};
