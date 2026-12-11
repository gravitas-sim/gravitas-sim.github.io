// Spanish for what the checks of js/data/investigations/phases-and-eclipses.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // The day you typed, the fraction and the elongation were not all read on one day. Set the slider to your day, take the fraction and the elongation there, and type that day.
  '1rozo82':
    'El día que escribiste, la fracción y la elongación no se leyeron todos en un mismo día. Pon el control en tu día, toma ahí la fracción y la elongación, y escribe ese día.',
  // 7.4 days is one of the instrument’s presets, not the half-lit day: there 0.57 of the disc is lit and the Moon is 98° from the Sun. Step the slider until the fraction reads 0.50.
  '14raye6':
    '{0} días es uno de los preajustes del instrumento, no el día de media Luna: allí está iluminado {1} del disco y la Luna está a {2}° del Sol. Avanza el control hasta que la fracción marque {3}.',
  // More than half the disc is lit on that day. Step the slider back until the fraction reads 0.50.
  '1p04ujd':
    'Ese día está iluminada más de la mitad del disco. Retrocede el control hasta que la fracción marque {0}.',
  // Less than half the disc is lit on that day. Step the slider forward until the fraction reads 0.50.
  z5fi7l:
    'Ese día está iluminada menos de la mitad del disco. Avanza el control hasta que la fracción marque {0}.',
  // Take the elongation from its own row, on the day you found.
  '1mgw87c': 'Toma la elongación de su propia fila, en el día que hallaste.',
  // Set the 7.4-day preset and take the fraction and the elongation there.
  '897yy':
    'Pon el preajuste de {0} días y toma ahí la fracción y la elongación.',
  // Half the disc is lit when the Moon is 90° from the Sun, at a right angle, as you predicted. In this model that is about day 6.8 of the month (and again near day 22.2 on the way down), not at the 7.4-day preset, where the Moon is 98° out and 0.57 of the disc is lit. The model’s Moon does not move evenly: it gains about 13° a day on the Sun over these first days, where an even pace would be 12.2° a day (360° in 29.5 days).
  '19jrn':
    'La mitad del disco está iluminada cuando la Luna está a {0}° del Sol, en ángulo recto, como predijiste. En este modelo eso ocurre hacia el día {1} del mes (y otra vez cerca del día {2} al decrecer), no en el preajuste de {3} días, donde la Luna está a {4}° y está iluminado {5} del disco. La Luna del modelo no se mueve de manera uniforme: gana unos {6}° al día sobre el Sol en estos primeros días, donde un ritmo uniforme sería de {7}° al día ({8}° en {9} días).',
  // Two in each half year: a total lunar eclipse and a partial solar eclipse about two weeks apart in March, and the same pair in September. Out of 24 new and full Moons. The limit is built from the sizes of the Sun’s and the Moon’s discs, each about half a degree across, and the Moon’s parallax, which is why it is larger than either disc. It is a rough limit, not a forecast.
  '1eblxt4':
    'Dos en cada semestre: un eclipse lunar total y un eclipse solar parcial con unas dos semanas de diferencia en marzo, y la misma pareja en septiembre. De {0} lunas nuevas y llenas. El límite se construye con los tamaños de los discos del Sol y de la Luna, de cerca de medio grado cada uno, y con el paralaje de la Luna, por lo que es mayor que cualquiera de los dos discos. Es un límite aproximado, no un pronóstico.',
  // Count the rows whose latitude is smaller than the limit, once for each half year.
  lugxx2:
    'Cuenta las filas cuya latitud es menor que el límite, una vez por cada semestre.',
};
