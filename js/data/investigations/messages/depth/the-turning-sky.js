// Spanish for what the checks of js/data/investigations/depth/the-turning-sky.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // Divide a solar day in minutes by the number of turns the Earth makes in a year, and keep the answer to four decimals.
  tri1p9:
    'Divide un día solar en minutos entre el número de vueltas que da la Tierra en un año, y deja la respuesta con cuatro decimales.',
  // Use the shift each night from your own two rising times: the earlier of the two, minus the later, over the nights between them.
  '1pnxhl':
    'Usa el adelanto de cada noche a partir de tus dos horas de salida: la más temprana de las dos, menos la más tardía, entre las noches que hay entre ellas.',
  // Your shift and the year’s agree to within the readout’s rounding: 0.1 minute on each of two times, over 30 nights, is about 0.003 minute a night.
  dvhud5:
    'Tu adelanto y el del año concuerdan dentro del redondeo de la lectura: {0} minutos en cada una de las dos horas, a lo largo de {1} noches, son unos {2} minutos por noche.',
  // The two differ by more than the rounding of the readout allows (about 0.003 minute a night). Work from the two rising times to every digit the readout gives, not from a shift you rounded to one or two figures.
  '60n31h':
    'Los dos difieren en más de lo que permite el redondeo de la lectura (unos {0} minutos por noche). Trabaja a partir de las dos horas de salida con todas las cifras que da la lectura, no con un adelanto que hayas redondeado a una o dos cifras.',
  // Read the “Does it rise and set here?” row for each of the eight stars at latitude 60°, and count each kind. The three counts add up to eight.
  '165fhoo':
    'Lee la fila «¿Sale y se pone aquí?» de cada una de las ocho estrellas en la latitud {0}°, y cuenta cada clase. Los tres recuentos suman ocho.',
  // The counts are right. Now look at the declination each star has, in the Star row, and find where the dividing line falls. Change the latitude and watch which star changes kind.
  kywikp:
    'Los recuentos son correctos. Ahora mira la declinación de cada estrella, en la fila «Estrella», y halla dónde cae la línea divisoria. Cambia la latitud y observa qué estrella cambia de clase.',
  // The line is at 30°, which is 90° minus the latitude: a star closer to the pole than the pole is high never sets.
  jgmkal:
    'La línea está en {0}°, que es {1}° menos la latitud: una estrella más cerca del polo que la altura del polo nunca se pone.',
  // That line fits the eight stars but so do others. Change the latitude and see where a star changes kind: the line moves with it.
  '1vgsaum':
    'Esa línea encaja con las ocho estrellas, pero otras también. Cambia la latitud y mira dónde cambia de clase una estrella: la línea se mueve con ella.',
  // The line has to fall between the highest declination of a star that sets and the lowest of one that does not.
  '1xzil8d':
    'La línea tiene que caer entre la mayor declinación de una estrella que se pone y la menor de una que no se pone.',
};
