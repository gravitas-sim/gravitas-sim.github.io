// Spanish for what the checks of js/data/investigations/cluster-sequence.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // About 2.02 Gyr and a distance modulus of 12.10 (2.6 kiloparsecs), with intervals of a few percent of the age and a hundredth of a magnitude. Switch on “Show the truth” to see the age the cluster was drawn with.
  kyiw70:
    'Unos {0} Gyr y un módulo de distancia de {1} ({2} kiloparsecs), con intervalos de unos pocos por ciento de la edad y una centésima de magnitud. Activa «Mostrar la verdad» para ver la edad con la que se dibujó el cúmulo.',
  // Choose cluster A, [Fe/H] −0.25, no binaries, and read the age and the distance modulus from the readout: about 2.02 Gyr and 12.10.
  '13pjiwk':
    'Elige el cúmulo A, [Fe/H] {0}, sin binarias, y lee la edad y el módulo de distancia en la lectura del panel: unos {1} Gyr y {2}.',
  // About 3.16 Gyr and 12.09: cluster B is older, with a fainter, redder turnoff, and at the same distance as A to within a hundredth of a magnitude. That is what your prediction said.
  '1knz3cx':
    'Unos {0} Gyr y {1}: el cúmulo B es más viejo, con un punto de giro más débil y más rojo, y está a la misma distancia que A, con una diferencia de menos de una centésima de magnitud. Eso es lo que decía tu predicción.',
  // Choose cluster B, [Fe/H] −0.25, no binaries: about 3.16 Gyr and a distance modulus of 12.09.
  unld6n:
    'Elige el cúmulo B, [Fe/H] {0}, sin binarias: unos {1} Gyr y un módulo de distancia de {2}.',
  // About 1.1 Gyr, 3.16 minus 2.02. Each age has an interval of a few hundredths of a gigayear, so on these assumptions B is older than A by a great many of them.
  '7diwh6':
    'Unos {0} Gyr, {1} menos {2}. Cada edad tiene un intervalo de unas centésimas de gigaaño, así que con estos supuestos B es más viejo que A por muchísimos de ellos.',
  // Subtract the two ages you read: 3.16 − 2.02 is about 1.14 Gyr.
  '1075udv': 'Resta las dos edades que leíste: {0} − {1} da unos {2} Gyr.',
  // A reading was taken at a different cluster or metallicity from the one its label names. Choose the cluster and the metallicity first, then take the reading.
  vdx89u:
    'Una lectura se tomó con un cúmulo o una metalicidad distintos de los que nombra su etiqueta. Elige primero el cúmulo y la metalicidad, y luego toma la lectura.',
  // The same stars give cluster A 3.35 Gyr at −0.50, 2.02 at −0.25 and 1.47 at 0: an age more than twice as large when the cluster is assumed metal-poor, and nearer (about 2,360 pc against 3,060). Cluster B stays the older at both settings, 3.98 Gyr or more against 3.35 and 2.24 against 1.47: the assumption moved both clusters the same way.
  '1ga0ibx':
    'Las mismas estrellas dan al cúmulo A {0} Gyr con {1}, {2} con {3} y {4} con {5}: una edad más del doble de grande cuando se supone el cúmulo pobre en metales, y más cercano (unos {6} pc frente a {7}). El cúmulo B sigue siendo el más viejo con los dos supuestos, {8} Gyr o más frente a {9} y {10} frente a {11}: el supuesto movió los dos cúmulos en el mismo sentido.',
  // Choose each cluster and metallicity, then take the age or the distance from the panel: cluster A at −0.50 and at 0, then cluster B at −0.50 and at 0. The age falls as the assumed metallicity rises.
  '1j1ijd7':
    'Elige cada cúmulo y metalicidad, y toma la edad o la distancia del panel: el cúmulo A con {0} y con {1}, y luego el cúmulo B con {2} y con {3}. La edad baja a medida que sube la metalicidad supuesta.',
  // The fit gives 12.04, 0.06 mag too near, and its interval, 12.04 to 12.05, does not include the true 12.10. The binaries pulled the best isochrone up, and the fit did not warn: with no binaries in the model its interval stays narrow.
  '6angwp':
    'El ajuste da {0}, {1} mag demasiado cerca, y su intervalo, de {2} a {3}, no incluye el valor verdadero, {4}. Las binarias empujaron hacia arriba la mejor isocrona, y el ajuste no avisó: sin binarias en el modelo, su intervalo sigue siendo estrecho.',
  // Choose cluster A, [Fe/H] −0.25, binaries 30 percent: the distance modulus reads about 12.04, against 12.10 drawn.
  ior6aj:
    'Elige el cúmulo A, [Fe/H] {0}, binarias {1} por ciento: el módulo de distancia sale de unos {2}, frente a {3} con el que se dibujó.',
  // Read “This phase” while the position is inside the main sequence, for the 1 solar-mass star and then the 0.5 solar-mass star: about 9.9 and 96 billion years.
  cewyqb:
    'Lee «Esta fase» mientras la posición está dentro de la secuencia principal, para la estrella de {0} masa solar y luego la de {1} masas solares: unos {2} y {3} mil millones de años.',
  // About 0.94 solar masses: the lifetime falls as the mass to the power 3.3 between the two stars, and a 12 billion-year population has only stars of a little under one solar mass left on the main sequence. These tracks are for the Sun’s composition, and a metal-poor star of the same mass lives somewhat less, so for a halo population the turnoff is a little lower: the answer is a bound.
  '1bv273i':
    'Unas {0} masas solares: el tiempo de vida cae como la masa elevada a la potencia {1} entre las dos estrellas, y una población de {2} mil millones de años solo tiene en la secuencia principal estrellas de algo menos de una masa solar. Estas trayectorias son para la composición del Sol, y una estrella pobre en metales de la misma masa vive algo menos, así que para una población del halo el punto de giro es algo más bajo: la respuesta es una cota.',
  // The power is the logarithm of the ratio of the two lifetimes over the logarithm of 2. Then the mass is (the 1 solar-mass lifetime over 12) to the power of 1 over that power.
  '1ptka26':
    'La potencia es el logaritmo del cociente de los dos tiempos de vida dividido entre el logaritmo de {0}. Luego la masa es (el tiempo de vida de la estrella de {1} masa solar dividido entre {2}) elevado a {3} dividido entre esa potencia.',
};
