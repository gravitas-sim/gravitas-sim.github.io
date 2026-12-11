// Spanish for what the checks of js/data/investigations/standard-candles.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // 1,829 supernovae, and a chi-square of 1,688 for 1,827 degrees of freedom: the curve describes the points about as well as their errors say it should. That is a good fit; it does not say the errors are the whole story, because they are statistical only.
  '1mu0z0q':
    '{0} supernovas y un chi cuadrado de {1} con {2} grados de libertad: la curva describe los puntos más o menos tan bien como dicen sus errores que debería. Es un buen ajuste; no dice que los errores sean toda la historia, porque son solo estadísticos.',
  // Take “Supernovae” and “Chi-square of the best fit, with its degrees of freedom”, which is the first number of the pair.
  '1dyc8ld':
    'Toma «Supernovas» y «Chi cuadrado del mejor ajuste, con sus grados de libertad», que es el primer número del par.',
  // One reading was taken with no shift, which is the starting point and not a shift. Set Error in the supernovae’s absolute magnitude away from zero for each of the four, and take it again.
  '1knvey3':
    'Una lectura se tomó sin desplazamiento, que es el punto de partida y no un desplazamiento. Pon Error en la magnitud absoluta de las supernovas lejos de cero en cada una de las cuatro y vuelve a tomar las lecturas.',
  // Two of the four Hubble constant readings were taken at the same shift. Change Error in the supernovae’s absolute magnitude before each reading.
  rwyz0l:
    'Dos de las cuatro lecturas de la constante de Hubble se tomaron con el mismo desplazamiento. Cambia Error en la magnitud absoluta de las supernovas antes de cada lectura.',
  // Your four shifts run only from # to # magnitudes. A scan that stays near one value cannot show how the Hubble constant changes: use at least one positive and one negative shift, or shifts at least 0.2 apart.
  m60hyd:
    'Tus cuatro desplazamientos van solo de {0} a {1} magnitudes. Un recorrido que se queda cerca de un solo valor no puede mostrar cómo cambia la constante de Hubble: usa al menos un desplazamiento positivo y uno negativo, o desplazamientos separados entre sí al menos {2}.',
  // The matter density or the Hubble constant of the curve was changed between readings, which moves the chi-square. Put both back where they were and take the readings again, so that only the shift changes.
  '3t9rvk':
    'Se cambió la densidad de materia o la constante de Hubble de la curva entre una lectura y otra, y eso mueve el chi cuadrado. Vuelve a poner las dos donde estaban y toma las lecturas otra vez, para que solo cambie el desplazamiento.',
  // That is the change for a whole magnitude, about ten times what a tenth of a magnitude gives. Divide it to the change for each 0.1 magnitude.
  '1jo84z9':
    'Ese es el cambio para una magnitud entera, unas diez veces lo que da una décima de magnitud. Divídelo para obtener el cambio por cada {0} magnitudes.',
  // That reads like a fraction of the Hubble constant, not a percent. Multiply by 100 to give it as a percent.
  '11ct1en':
    'Eso parece una fracción de la constante de Hubble, no un por ciento. Multiplica por {0} para darlo en por ciento.',
  // That does not follow from your readings. For each reading, take its distance from 70 as a percent of 70, then divide by the shift in tenths of a magnitude; the readings should agree to a few tenths of a percent.
  vogh8w:
    'Eso no se sigue de tus lecturas. Para cada lectura, toma su diferencia con {0} como un por ciento de {1} y divídela entre el desplazamiento en décimas de magnitud; las lecturas deben coincidir en unas pocas décimas de por ciento.',
  // The Hubble constant moved with every shift and the chi-square of the curve did not: # and #. About # percent for each tenth of a magnitude, a little more for a negative shift and a little less for a large positive one, because the relation is a power of the shift and not a straight line. The supernovae cannot tell that anything is wrong: the fit absorbs the shift in its offset, and what moves is the Hubble constant the shifted calibration implies.
  mt6l13:
    'La constante de Hubble se movió con cada desplazamiento y el chi cuadrado de la curva no: {0} y {1}. Cerca de un {2} por ciento por cada décima de magnitud, algo más para un desplazamiento negativo y algo menos para uno positivo grande, porque la relación es una potencia del desplazamiento y no una recta. Las supernovas no pueden decir que algo va mal: el ajuste absorbe el desplazamiento en su desfase, y lo que se mueve es la constante de Hubble que implica la calibración desplazada.',
};
