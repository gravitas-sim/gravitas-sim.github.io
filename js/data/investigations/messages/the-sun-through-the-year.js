// Spanish for what the checks of js/data/investigations/the-sun-through-the-year.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // The highest noon Sun is the larger altitude and the lowest the smaller one: the two readings are the wrong way round.
  '1xajywa':
    'El Sol de mediodía más alto es la altura mayor y el más bajo la menor: las dos lecturas están al revés.',
  // A reading was taken at another latitude than 40°. Set the latitude back, then find the highest and lowest noon Sun again.
  '1ozki38':
    'Se tomó una lectura a una latitud distinta de {0}°. Vuelve a poner la latitud y halla de nuevo el Sol de mediodía más alto y más bajo.',
  // The noon Sun at this latitude never gets that far. Take the reading from the row for the Sun’s altitude at noon, not from another row or a slider.
  b2or5l:
    'El Sol de mediodía a esta latitud nunca llega tan lejos. Toma la lectura de la fila de la altura del Sol al mediodía, no de otra fila ni de un control.',
  // About 73° at the highest and 27° at the lowest: a range near 47°, twice the 23.4° obliquity. The highest noon Sun is at the June solstice and the lowest at the December one; half way between, at the equinoxes, the noon Sun is 90° minus the latitude.
  '3yovf5':
    'Unos {0}° en el más alto y {1}° en el más bajo: un intervalo cercano a {2}°, el doble de los {3}° de oblicuidad. El Sol de mediodía más alto está en el solsticio de junio y el más bajo en el de diciembre; a medio camino, en los equinoccios, el Sol de mediodía está a {4}° menos la latitud.',
  // The altitude is still rising a little further along: there is a date where the noon Sun stands higher than the one you took. Keep moving the date slider.
  '1ao8jrw':
    'La altura sigue subiendo un poco más adelante: hay una fecha en que el Sol de mediodía está más alto que el que tomaste. Sigue moviendo el control de fecha.',
  // The altitude is still falling a little further along: there is a date where the noon Sun stands lower than the one you took. Keep moving the date slider.
  hdr2zz:
    'La altura sigue bajando un poco más adelante: hay una fecha en que el Sol de mediodía está más bajo que el que tomaste. Sigue moviendo el control de fecha.',
  // That is the real tilt, so nothing has changed. Choose another tilt and set the slider to it first.
  '1w7ows1':
    'Esa es la inclinación real, así que nada ha cambiado. Elige otra inclinación y pon antes el control de inclinación en ella.',
  // A reading was taken with the latitude, the date or the tilt different from the others. Change only the tilt, take both readings at the one setting, and keep the latitude and the date where the step began.
  qz3q8t:
    'Una lectura se tomó con la latitud, la fecha o la inclinación distintas de las otras. Cambia solo la inclinación, toma las dos lecturas con la misma configuración, y deja la latitud y la fecha donde estaban al empezar el paso.',
  // The tilt you typed is not the one the slider was at when you took the altitude.
  '1i5l6rx':
    'La inclinación que escribiste no es la que tenía el control cuando tomaste la altura.',
  // The noon altitude does not fit this tilt at 40° on the June solstice. Take the altitude again with the slider at the tilt you typed.
  kv5rc6:
    'La altura al mediodía no corresponde a esta inclinación a {0}° de latitud en el solsticio de junio. Toma la altura otra vez con el control en la inclinación que escribiste.',
  // The noon altitude moved with the tilt, one degree for one degree, and so did the day length, while the latitude and the date stayed put: the tilt alone sets how far the Sun can climb. With the real tilt the noon altitude is 73.4°.
  arpy3:
    'La altura al mediodía se movió con la inclinación, grado por grado, y la duración del día también, mientras la latitud y la fecha se quedaron quietas: la inclinación sola fija hasta dónde puede subir el Sol. Con la inclinación real la altura al mediodía es de {0}°.',
  // The day at the equator is always about 12 hours; the higher the latitude the longer the June day, until the Sun stops setting at the Arctic Circle.
  '16zv3kk':
    'El día en el ecuador dura siempre unas {0} horas; cuanto mayor es la latitud, más largo es el día de junio, hasta que el Sol deja de ponerse en el Círculo Polar Ártico.',
  // Use the June solstice preset, then read the “Length of the day” row at each latitude.
  '1bla0kr':
    'Usa el preajuste del solsticio de junio y lee la fila «Duración del día» a cada latitud.',
};
