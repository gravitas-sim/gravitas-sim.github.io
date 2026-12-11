// Spanish for what the checks of js/data/investigations/the-turning-sky.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // The two rising times of the first choice do not fit one star rising earlier from night to night. Read the "Rises" row, the minutes after noon, for the same star and latitude on night 0 and again on night 30, and check which number belongs to which night.
  '1mizxd9':
    'Los dos instantes de salida de la primera elección no corresponden a una misma estrella que sale antes de una noche a otra. Lee la fila «Sale», los minutos después del mediodía, para la misma estrella y latitud en la noche {0} y otra vez en la noche {1}, y comprueba qué número corresponde a qué noche.',
  // The two rising times of the second choice do not fit one star rising earlier from night to night. Read the "Rises" row, the minutes after noon, for the same star and latitude on night 0 and again on night 30, and check which number belongs to which night.
  w1v2u7:
    'Los dos instantes de salida de la segunda elección no corresponden a una misma estrella que sale antes de una noche a otra. Lee la fila «Sale», los minutos después del mediodía, para la misma estrella y latitud en la noche {0} y otra vez en la noche {1}, y comprueba qué número corresponde a qué noche.',
  // Both choices are the same star at the same latitude, so the second one cannot test anything the first did not. Change the star, the latitude or both for the second choice.
  '112worv':
    'Las dos elecciones son la misma estrella a la misma latitud, así que la segunda no puede comprobar nada que la primera no comprobara. Cambia la estrella, la latitud o las dos para la segunda elección.',
  // A pair of readings has to be for one star at one latitude: the star or the latitude was changed between the two nights.
  '1dk2teg':
    'Un par de lecturas tiene que ser de una estrella a una latitud: se cambió la estrella o la latitud entre las dos noches.',
  // About # minutes earlier each night, the same on both choices. It does not depend on the star or the latitude: a pattern in the sky, not in one star. One rising time jumped to the late end of the list on night 30: that star rose just after noon on night 0, so the rising inside the night-30 window is the next one, a day later. The shift is then the two times plus a day, shared over 31 risings.
  '1f5hjtk':
    'Unos {0} minutos antes cada noche, lo mismo en las dos elecciones. No depende de la estrella ni de la latitud: es un patrón del cielo, no de una estrella. Un instante de salida saltó al extremo tardío de la lista en la noche {1}: esa estrella salió justo después del mediodía en la noche {2}, así que la salida dentro de la ventana de la noche {3} es la siguiente, un día después. El adelanto resulta entonces de los dos instantes más un día, repartido entre {4} salidas.',
  // About # minutes earlier each night, the same on both choices. It does not depend on the star or the latitude: a pattern in the sky, not in one star.
  '12yswjl':
    'Unos {0} minutos antes cada noche, lo mismo en las dos elecciones. No depende de la estrella ni de la latitud: es un patrón del cielo, no de una estrella.',
  // The sidereal time at midnight moves ahead by about two hours in 30 nights: four minutes a night. It is the same four minutes, counted from the other side.
  '171lmpn':
    'El tiempo sidéreo a medianoche avanza unas dos horas en {0} noches: cuatro minutos por noche. Son los mismos cuatro minutos, contados desde el otro lado.',
  // Read the “Sidereal time at midnight” row, in hours, on night 0 and on night 30.
  '1qaehp3':
    'Lee la fila «Tiempo sidéreo a medianoche», en horas, en la noche {0} y en la noche {1}.',
};
