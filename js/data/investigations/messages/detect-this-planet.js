// Spanish for what the checks of js/data/investigations/detect-this-planet.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // There are only ten bins, so the count cannot exceed ten.
  kystcw:
    'Solo hay diez intervalos, así que el recuento no puede pasar de diez.',
  // That is much lower than this schedule gives. Check the preset is Schedule A and the uncertainty is 8 m/s.
  g0dad2:
    'Eso es mucho menor de lo que da este calendario. Comprueba que el preajuste es el calendario A y que la incertidumbre es de {0} m/s.',
  // Full phase coverage, and a scatter many times larger than the error bars can account for.
  '1f960qj':
    'Cobertura de fase completa, y una dispersión muchas veces mayor de lo que pueden explicar las barras de error.',
  // Schedule B should cover very few bins. Check the cadence is 3.52 days.
  '7ogj6e':
    'El calendario B debería cubrir muy pocos intervalos. Comprueba que la cadencia es de {0} días.',
  // Two bins out of ten, and a χ²/dof a careful person would not publish either way.
  xgy03:
    'Dos intervalos de diez, y un χ²/gdl que una persona prudente no publicaría de ninguna manera.',
  // Those look swapped. The space-based figure is the large one — about 587 against about 4.
  '1wg3vlh':
    'Parece que están intercambiados. La cifra del telescopio espacial es la grande: unos {0} frente a unos {1}.',
  // A factor of about 150 between them, and the same planet in both. The within-transit bar is what did it — and unlike the persistent one, that bar does come down with more nights.
  '12bfrx1':
    'Un factor de unos {0} entre las dos, y el mismo planeta en ambas. La barra de dentro del tránsito es la que lo logró, y, a diferencia de la persistente, esa barra sí baja con más noches.',
};
