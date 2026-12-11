// Spanish for what the checks of js/data/investigations/occurrence-sequence.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // The row says 36 percent for this bin: of the planets that transit here, about a third are recovered.
  '1v30bi5':
    'La fila dice {0} por ciento para esta casilla: de los planetas que transitan aquí, se recupera alrededor de un tercio.',
  // A transit that is in the data is not always found: the dip of a planet this small is a fraction of the noise of one cadence, and the search needs the transits together. Read the efficiency row for this bin.
  ll8ay6:
    'Un tránsito que está en los datos no siempre se encuentra: la caída de un planeta tan pequeño es una fracción del ruido de una sola cadencia, y la búsqueda necesita los tránsitos juntos. Lee la fila de la eficiencia de esta casilla.',
  // Take the share from the efficiency row after setting the radius bin to 0.5 to 1 and the period bin to 8 to 16: it is the row that says how many percent of the planets that transit are recovered.
  lbu9fd:
    'Toma la parte de la fila de la eficiencia después de poner la casilla de radio en {0} a {1} y la casilla de período en {2} a {3}: es la fila que dice qué por ciento de los planetas que transitan se recuperan.',
  // Ten listings times a reliability of 0.95, over a completeness of 81.8, give 0.116 planets per star, and the exact Poisson interval for ten counts runs from 0.080 to 0.166.
  eqnsbt:
    'Diez listados por una fiabilidad de {0}, entre una completitud de {1}, dan {2} planetas por estrella, y el intervalo exacto de Poisson para un recuento de diez va de {3} a {4}.',
  // Read the rate row for seed 1, 1 to 2 Earth radii and 8 to 16 days: 0.116 planets per star, up to 0.166 at 68 percent.
  t2al9h:
    'Lee la fila de la tasa con la semilla {0}, de {1} a {2} radios terrestres y de {3} a {4} días: {5} planetas por estrella, hasta {6} al {7} por ciento.',
  // With no listing the limit is 3.0 over the completeness: 3.0 over 96.4 is 0.031. Fewer than about one star in thirty has such a planet at these periods, at 95 percent. It is a limit, not a rate of zero.
  '1385yuk':
    'Sin ningún listado el límite es {0} entre la completitud: {1} entre {2} es {3}. Menos de una estrella de cada treinta, más o menos, tiene un planeta así con estos períodos, al {4} por ciento. Es un límite, no una tasa cero.',
  // Read the rate row: the limit is 0.031 planets per star, and the completeness row says 96 planets listed for every planet per star.
  '1anl4tn':
    'Lee la fila de la tasa: el límite es {0} planetas por estrella, y la fila de la completitud dice {1} planetas listados por cada planeta por estrella.',
};
