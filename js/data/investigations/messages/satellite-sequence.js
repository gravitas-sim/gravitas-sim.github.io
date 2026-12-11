// Spanish for what the checks of js/data/investigations/satellite-sequence.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // About 9.7 Jupiter radii west of Jupiter, and 0.9 radii closer after two hours, about 0.45 an hour. A moon that moves this fast has changed a great deal by the next night, which matters in a moment.
  '1694kok':
    'Unos {0} radios de Júpiter al oeste de Júpiter, y {1} radios más cerca dos horas después, unos {2} por hora. Una luna que se mueve así de rápido ha cambiado mucho a la noche siguiente, lo que importará dentro de un momento.',
  // Set the frame to 14, read the distance in the Ganymede row, then set the frame to 16 and subtract.
  '1psu645':
    'Pon la imagen en {0}, lee la distancia en la fila de Ganímedes, luego pon la imagen en {1} y resta.',
  // Io goes round in 1.768 days, at 5.89 Jupiter radii, about 421,000 km from Jupiter’s center. The period is the one the Earth sees, and it is the next steps’ question how it differs from the true one.
  o9qk2v:
    'Ío da una vuelta en {0} días, a {1} radios de Júpiter, unos {2} km del centro de Júpiter. El período es el que ve la Tierra, y en qué se diferencia del verdadero es la pregunta de los pasos siguientes.',
  // Choose Io (1) with the designed sampling (1), then read “Period” and “Amplitude”.
  lerh3l:
    'Elige Ío ({0}) con el muestreo diseñado ({1}), y lee «Período» y «Amplitud».',
  // A clean sinusoid with a good fit. The next step sets the period you read beside what you predicted.
  '1cr7gcl':
    'Una sinusoide limpia con un buen ajuste. El paso siguiente pone el período que leíste junto a lo que predijiste.',
  // Choose Io (1), set the sampling to 0, then read “Period”.
  pwwaz: 'Elige Ío ({0}), pon el muestreo en {1}, y lee «Período».',
  // That Q gives a recession slower than laser ranging measures. A smaller Q is a tide that loses more energy: try lower, and read “Moon’s recession now”.
  '1e6c6qd':
    'Esa Q da un alejamiento más lento de lo que mide la telemetría láser. Una Q menor es una marea que pierde más energía: prueba más baja, y lee «Alejamiento de la Luna ahora».',
  // That Q gives a recession faster than laser ranging measures. A larger Q is a tide that loses less energy: try higher, and read “Moon’s recession now”.
  '1wm5dbx':
    'Esa Q da un alejamiento más rápido de lo que mide la telemetría láser. Una Q mayor es una marea que pierde menos energía: prueba más alta, y lee «Alejamiento de la Luna ahora».',
  // Q = 12 comes as close to the measured recession as the slider allows, and the same Q gives a day that lengthens by about 2 ms per century, close to the record of ancient eclipses. Q was chosen to fit the present: it is a fitted parameter, not a measurement of the oceans.
  '12b18bz':
    'Con Q = {0} el alejamiento se acerca al medido tanto como permite el deslizador, y la misma Q da un día que se alarga unos {1} ms por siglo, cerca del registro de los eclipses antiguos. La Q se eligió para ajustar el presente: es un parámetro ajustado, no una medida de los océanos.',
  // Take the day’s lengthening from the row “The day’s lengthening now”, with the Q you found and the time at 0.
  dboecu:
    'Toma el alargamiento del día de la fila «Alargamiento del día ahora», con la Q que hallaste y el tiempo en {0}.',
  // 414.6 thousand km, 65 Earth radii, and a day of 29.5 hours. The Moon is a tenth farther and the day a fifth longer in a billion years.
  q1asr3:
    '{0} mil km, {1} radios terrestres, y un día de {2} horas. Dentro de mil millones de años la Luna está una décima parte más lejos y el día una quinta parte más largo.',
  // Keep k2 = 0.30 and the Q you found, set the time to 1, and read the distance and the day.
  '1csicb1':
    'Mantén k{0} = {1} y la Q que hallaste, pon el tiempo en {2}, y lee la distancia y el día.',
  // 1.58 billion years ago. The Moon is older than that by almost three billion years, so a Q that stays 12 for the whole history cannot be right: the model, run backward, contradicts the record. That is what the Q was always a parameter for, not a measurement.
  izdcux:
    'Hace {0} miles de millones de años. La Luna es más vieja que eso en casi tres mil millones de años, así que una Q que se mantiene en {1} durante toda la historia no puede ser correcta: el modelo, corrido hacia atrás, contradice el registro. Eso es lo que siempre fue la Q: un parámetro, no una medida.',
  // Set the time to −2 and read “The model stops”: it gives how many billion years away.
  '1qh4zfd':
    'Pon el tiempo en {0} y lee «El modelo se detiene»: da a cuántos miles de millones de años de distancia.',
  // Two readings with k2 and Q held fixed and only the eccentricity changed. Compare them with the prediction you made: the next screen sets them side by side.
  '1f7ew2w':
    'Dos lecturas con k{0} y Q fijas y solo la excentricidad cambiada. Compáralas con la predicción que hiciste: la pantalla siguiente las pone una junto a otra.',
  // Leave k2 and Q as the instrument opens, change only the eccentricity, and take the Heating at 0.0041 and then at twice that.
  '1iyynwp':
    'Deja k{0} y Q como se abre el instrumento, cambia solo la excentricidad, y toma el Calentamiento con {1} y luego con el doble.',
  // Both pairs must be ones the sliders can set: k2 from 0.1 to 1.5 and Q from 5 to 500.
  qokd93:
    'Los dos pares deben ser de los que pueden fijar los deslizadores: k{0} de {1} a {2} y Q de {3} a {4}.',
  // Too much: one of your pairs gives more heat than Io is observed to radiate. Read the row Heating against the observed range, and change k2 or Q to bring it inside.
  '1hdpn29':
    'Demasiado: uno de tus pares da más calor del que se observa que irradia Ío. Lee la fila Calentamiento frente al intervalo observado, y cambia k{0} o Q para dejarlo dentro.',
  // Too little: one of your pairs gives less heat than Io is observed to radiate. Read the row Heating against the observed range, and change k2 or Q to bring it inside.
  '15s8fze':
    'Demasiado poco: uno de tus pares da menos calor del que se observa que irradia Ío. Lee la fila Calentamiento frente al intervalo observado, y cambia k{0} o Q para dejarlo dentro.',
  // Your two pairs are nearly the same interior. Make k2 differ by at least 0.2 and find the Q that goes with it.
  '3b0s1z':
    'Tus dos pares son casi el mismo interior. Haz que k{0} difiera al menos en {1} y halla la Q que le corresponde.',
  // Two different interiors, with different k2 and Q, both give the observed heat. The heating depends on k2 divided by Q, so the observed heat fixes that ratio and not the two numbers: it cannot tell these interiors apart.
  '4qwhxn':
    'Dos interiores distintos, con k{0} y Q distintas, dan los dos el calor observado. El calentamiento depende de k{1} dividida entre Q, así que el calor observado fija ese cociente y no los dos números: no puede distinguir estos interiores.',
  // 26 found where 216 are expected. The window is not empty, and it is far below what the smooth curve gives.
  ywff8z:
    '{0} encontrados donde se esperan {1}. La ventana no está vacía, y está muy por debajo de lo que da la curva suave.',
  // Set the window to 3:1 and read “Found” and “expected” in “Found, and expected from the baseline”.
  megefc:
    'Pon la ventana en {0}:{1} y lee «Encontrados» y «esperados» en «Encontrados, y esperados según la línea base».',
  // 88.0 percent, 82.9 to 92.4: the window holds about one object in eight of what a smooth belt would. The interval is the sampling error of this catalog; it does not include the choice of window or baseline, which the deeper steps vary.
  ez6lms:
    '{0} por ciento, de {1} a {2}: la ventana contiene cerca de un objeto de cada ocho de los que tendría un cinturón suave. El intervalo es el error de muestreo de este catálogo; no incluye la elección de la ventana ni de la línea base, que varían los pasos más profundos.',
  // Set the window to 3:1 and read the percent and the two ends of the interval in “Depletion against the baseline”.
  '19wxrow':
    'Pon la ventana en {0}:{1} y lee el por ciento y los dos extremos del intervalo en «Vaciamiento contra la línea base».',
  // 115 found of 314 expected: a depletion of 63.3 percent, interval 56.5 to 70.0. The 3:1 gap is 88 percent deep and the 5:2 gap 63, and their intervals do not overlap: the gaps differ in depth, and each is a measurement of its own.
  mxodkk:
    '{0} encontrados de {1} esperados: un vaciamiento de {2} por ciento, intervalo de {3} a {4}. El hueco {5}:{6} tiene {7} por ciento de profundidad y el hueco {8}:{9} {10}, y sus intervalos no se solapan: los huecos difieren en profundidad, y cada uno es una medición propia.',
  // Set the window to 5:2 and read “Found” and the percent in “Depletion against the baseline”.
  oyofmx:
    'Pon la ventana en {0}:{1} y lee «Encontrados» y el por ciento en «Vaciamiento contra la línea base».',
  // The light repeats every 3.099 h, and the rotation period is twice that, 6.199 ± 0.001 h, taking two maxima a rotation. The ± is from resampling the measurements: it assumes they are independent, and it is a floor on the error, not the whole of it.
  xltqsn:
    'La luz se repite cada {0} h, y el periodo de rotación es el doble, {1} ± {2} h, tomando dos máximos por rotación. El ± sale de remuestrear las medidas: supone que son independientes, y es un piso del error, no todo el error.',
  // Use target A with five nights and read “Strongest peak” and “Rotation period”.
  '1nyybhe':
    'Usa el objetivo A con cinco noches y lee «Pico más fuerte del periodograma» y «Periodo de rotación».',
  // 0.333 mag (interval 0.331 to 0.339) and a/b of at least 1.36: the body is at least 1.36 times longer than wide. It is a lower bound: it equals a/b only if we look at the body exactly along its equator.
  '3djap7':
    '{0} mag (intervalo de {1} a {2}) y a/b de al menos {3}: el cuerpo es al menos {4} veces más largo que ancho. Es una cota inferior: solo es igual a a/b si miramos el cuerpo exactamente a lo largo de su ecuador.',
  // Read “Amplitude” and the number in “The axis ratio a/b”.
  y1f2k5: 'Lee «Amplitud» y el número en «La razón de ejes a/b».',
};
