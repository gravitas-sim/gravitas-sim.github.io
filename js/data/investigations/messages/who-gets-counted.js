// Spanish for what the checks of js/data/investigations/who-gets-counted.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // About one star in sixteen is counted. The other fifteen are in the cone, at known places, and the survey never sees them.
  '1ne5iqw':
    'Se cuenta cerca de una estrella de cada dieciséis. Las otras quince están en el cono, en lugares conocidos, y el sondeo nunca las ve.',
  // Set “Magnitude limit” to 14, then read “Stars counted” and “Share of the stars counted”.
  '18os2eq':
    'Pon «Límite de magnitud» en {0} y lee «Estrellas contadas» y «Parte de las estrellas contada».',
  // Forty times fainter in light brings the survey from one star in sixteen to one in two, not to all of them. Half of the stars in this cone are still missed by a deep survey.
  kitucj:
    'Cuarenta veces más débil en luz lleva al sondeo de una estrella de cada dieciséis a una de cada dos, no a todas. La mitad de las estrellas de este cono siguen sin contarse en un sondeo profundo.',
  // Set “Magnitude limit” to 18 and read the two rows again.
  urt35o: 'Pon «Límite de magnitud» en {0} y vuelve a leer las dos filas.',
  // Choose a limit from 14 to 18, set it on the instrument, and work from that number.
  '1o09qmf':
    'Elige un límite de {0} a {1}, ponlo en el instrumento y trabaja con ese número.',
  // Your two distances agree with the rows. The Sun-like star can be a long way off and still be counted; the red dwarf, eleven times less far, only if it is near. The dwarfs a survey counts are the ones that happen to be close.
  '1v30uup':
    'Tus dos distancias coinciden con las filas. La estrella como el Sol puede estar muy lejos y aun así contarse; la enana roja, once veces menos lejos, solo si está cerca. Las enanas que cuenta un sondeo son las que resultan estar cerca.',
  // A distance this large means m − M was not divided by 5 before 10 was raised to it. d = 10 pc × 10 raised to ((limit − M) ÷ 5).
  '1lv9dt2':
    'Una distancia tan grande significa que m − M no se dividió entre {0} antes de elevar {1} a ese valor. d = {2} pc × {3} elevado a ((límite − M) ÷ {4}).',
  // The red dwarf is the fainter star, so it is lost at the shorter distance: check which M went with which star.
  '1csprg5':
    'La enana roja es la estrella más débil, así que se pierde a la distancia más corta: comprueba qué M corresponde a cada estrella.',
  // Check the arithmetic: d = 10 pc × 10 raised to ((limit − M) ÷ 5), with M = 4.74 for the Sun-like star and 10 for the red dwarf, then compare with “A star like the Sun is lost beyond” and “A red dwarf is lost beyond”.
  '5wiu0y':
    'Comprueba la aritmética: d = {0} pc × {1} elevado a ((límite − M) ÷ {2}), con M = {3} para la estrella como el Sol y {4} para la enana roja, y compáralo con «Una estrella como el Sol se pierde más allá de» y «Una enana roja se pierde más allá de».',
  // One of the counted-star readings was taken at a different limit from the one named in its label. Set the limit first, then take the reading.
  '10nanbh':
    'Una de las lecturas de estrellas contadas se tomó con un límite distinto del que nombra su etiqueta. Pon primero el límite y luego toma la lectura.',
  // At limit 14 the counted stars average four and a half magnitudes brighter than the stars there are, a factor of sixty in luminosity. Four magnitudes deeper they are still brighter, by a little over one. A survey describes what it can see, and that is not the average.
  v3t6tq:
    'Con el límite en {0}, las estrellas contadas son en promedio cuatro magnitudes y media más brillantes que las estrellas que hay, un factor de sesenta en luminosidad. Con un límite cuatro magnitudes más profundo siguen siendo más brillantes, por algo más de una. Un sondeo describe lo que puede ver, y eso no es el promedio.',
  // Read the two “Mean absolute magnitude” rows at each limit: the counted stars at 14, the counted stars at 18, and the mean of every star, which does not change with the limit.
  opkdmh:
    'Lee las dos filas «Magnitud absoluta media» con cada límite: las estrellas contadas con {0}, las estrellas contadas con {1}, y la media de todas las estrellas, que no cambia con el límite.',
};
