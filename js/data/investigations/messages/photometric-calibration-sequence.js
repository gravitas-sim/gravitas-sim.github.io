// Spanish for what the checks of js/data/investigations/photometric-calibration-sequence.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // About 0.21 magnitudes per airmass, so a star at airmass 2.4 is about 0.3 magnitudes, a third of a magnitude, fainter than overhead. Turn on the truth row and the night says what it was made with: 0.210. The fit finds 0.213 with an uncertainty of 0.003, the scatter of the points made honest.
  '10aml3z':
    'Unas {0} magnitudes por masa de aire, así que una estrella con masa de aire {1} se ve unas {2} magnitudes, un tercio de magnitud, más débil que en el cenit. Muestra la verdad y la noche dice con qué se hizo: {3}. El ajuste halla {4} con una incertidumbre de {5}, la dispersión de los puntos hecha honesta.',
  // Read the number in the “Extinction of the air, k” row (the slope of the dashed line, about 0.2 magnitudes per airmass); the fainter-by value is k times 1.4.
  '1ytpa50':
    'Lee el número de la fila «Extinción del aire, k» (la pendiente de la recta discontinua, unas {0} magnitudes por masa de aire); cuánto más débil se ve la estrella es k por {1}.',
  // Z1 is 24.803 with an uncertainty of 0.003 magnitudes, and outside the atmosphere the zero point is 24.590. Z1 is the one that goes with measurements, which are made through the air, and it is the zero point at airmass 1 that the calibration equation uses.
  '1tj8877':
    'Z{0} es {1} con una incertidumbre de {2} magnitudes, y fuera de la atmósfera el punto cero es {3}. Z{4} es el que va con las medidas, que se hacen a través del aire, y es el punto cero a masa de aire {5} el que usa la ecuación de calibración.',
  // Read Z1 from the “Zero point at airmass 1” row (about 24.8) and k from the next row (about 0.21).
  gagswe:
    'Lee Z{0} en la fila «Punto cero a masa de aire {1}» (unos {2}) y k en la fila siguiente (unos {3}).',
  // The target calibrates to 13.203 with an uncertainty of 0.008; the truth is 13.200, three thousandths of a magnitude away, well inside the error. The error is not the noise of the target alone: it folds in the uncertainties of the zero point, the extinction and the color term, and the correlations between them.
  pdgafm:
    'El objetivo se calibra en {0} con una incertidumbre de {1}; la verdad es {2}, a tres milésimas de magnitud, bien dentro del error. El error no es solo el ruido del objetivo: incluye las incertidumbres del punto cero, la extinción y el término de color, y las correlaciones entre ellas.',
  // Read the “Target star” row: the calibrated magnitude (about 13.2) and the number after the plus-minus sign (about 0.008).
  c5hi8a:
    'Lee la fila «Estrella objetivo»: la magnitud calibrada (unas {0}) y el número que sigue al signo más-menos (unos {1}).',
  // Six measurements are left out, and the extinction without them is 0.2095, a hair under the 0.213 before. Leaving data out is not free; the rule is stated before the data are seen: beyond airmass 2.5 the standards are flagged and not used, and a target there is refused.
  k6dm31:
    'Se dejan fuera seis medidas, y la extinción sin ellas es {0}, un pelo por debajo de la {1} de antes. Dejar datos fuera no es gratis; la regla se enuncia antes de ver los datos: más allá de la masa de aire {2} los patrones se marcan y no se usan, y un objetivo ahí se rechaza.',
  // Set the highest airmass to 3.0, then read the “Excluded” row (the number of measurements) and the extinction row.
  s08r8l:
    'Pon la mayor masa de aire en {0} y lee la fila «Excluidas» (el número de medidas) y la fila de la extinción.',
  // On the clear night the extinction is fixed to a few thousandths of a magnitude per airmass. On the narrow night, which spans an airmass range of 0.12, the tool gives no number for the extinction or the zero point, not a zero and not a guess, and refuses the target. The color term is still fixed there (0.079 with an uncertainty of 0.006), because those standards do span color.
  '1wuqcdd':
    'En la noche despejada la extinción queda fijada con una precisión de unas milésimas de magnitud por masa de aire. En la noche estrecha, que abarca un intervalo de masa de aire de {0}, la herramienta no da ningún número para la extinción ni para el punto cero, ni un cero ni una conjetura, y rechaza el objetivo. El término de color sigue fijado allí ({1} con una incertidumbre de {2}), porque esos patrones sí abarcan el color.',
  // Choose the clear night, then take the number after the plus-minus sign in the “Extinction of the air, k” row.
  '1y1t1zc':
    'Elige la noche despejada y toma el número que sigue al signo más-menos en la fila «Extinción del aire, k».',
  // The target comes out at 13.220 with an uncertainty of 0.0115, 0.020 from the truth, inside the 95 percent interval (13.198 to 13.243) and flagged: the extinction is the cited one. The borrowed coefficient was for another site and another night, and it pulled the extinction to 0.181; the true night’s was 0.210. The flag is the honest part of the answer.
  '1w40lvf':
    'El objetivo sale en {0} con una incertidumbre de {1}, a {2} de la verdad, dentro del intervalo del {3} por ciento ({4} a {5}) y marcado: la extinción es la citada. El coeficiente prestado era de otro sitio y otra noche, y llevó la extinción a {6}; la de la noche verdadera era {7}. La marca es la parte honesta de la respuesta.',
  // Choose the narrow night, turn the cited coefficient on, then read the “Target star” row: about 13.22 with an uncertainty of about 0.012.
  yd3pvx:
    'Elige la noche estrecha, activa el coeficiente citado y lee la fila «Estrella objetivo»: unas {0} con una incertidumbre de unas {1}.',
  // Take the target’s uncertainty with the number of standards you chose: set that number in the “Standard stars used” control and take the reading again.
  dd5k1w:
    'Toma la incertidumbre del objetivo con el número de patrones que elegiste: pon ese número en el control «Estrellas patrón usadas» y vuelve a tomar la lectura.',
  // Choose a whole number of standards from 2 to 14, the range of the “Standard stars used” control.
  '1d55l5c':
    'Elige un número entero de patrones de {0} a {1}, el rango del control «Estrellas patrón usadas».',
  // With that few standards the target’s uncertainty is above the 0.02 magnitudes you set as the bar, and the tool flags the fit. Two stars cannot fix both the extinction and a color term: raise the number until the uncertainty falls under the bar, and take the reading again.
  si81d9:
    'Con tan pocos patrones la incertidumbre del objetivo supera las {0} magnitudes que fijaste como listón, y la herramienta marca el ajuste. Dos estrellas no pueden fijar a la vez la extinción y un término de color: sube el número hasta que la incertidumbre baje del listón y vuelve a tomar la lectura.',
  // Three standards leave the target uncertain to about 0.009 magnitudes, under the bar, while two leave 0.081. The third standard is not three-halves as good as the second; it is the difference between a term being determined and being missing. A fourth and a fifth buy almost nothing more.
  dxo7d9:
    'Tres patrones dejan el objetivo incierto en unas {0} magnitudes, por debajo del listón, mientras que dos dejan {1}. El tercer patrón no es una vez y media mejor que el segundo; es la diferencia entre que un término esté determinado y que falte. Un cuarto y un quinto patrón no compran casi nada más.',
  // That number is under the bar. Three standards already reach it (about 0.009 magnitudes), and every standard after the third buys almost nothing, so you have paid for more than the bar asks.
  '12w0pfk':
    'Ese número está por debajo del listón. Tres patrones ya lo alcanzan (unas {0} magnitudes), y cada patrón después del tercero no compra casi nada, así que has pagado por más de lo que pide el listón.',
  // The chi-square drops by 67.8 for one added term, a chance of about 10 to the minus 16, and the term is −0.047 with an uncertainty of 0.006. With it the fit is good (p = 0.70). The night was made with −0.040; the fit finds a term within about one standard error of it.
  '1usoj5i':
    'El chi cuadrado baja en {0} por un término añadido, con una probabilidad de unos {1} elevado a menos {2}, y el término es {3} con una incertidumbre de {4}. Con él el ajuste es bueno (p = {5}). La noche se hizo con {6}; el ajuste halla un término dentro de aproximadamente un error estándar de él.',
  // On the color-dependent night in the first-order model read the “Is there more in the data?” row (about 67.8); then choose the second-order model and read the k2 row (about −0.047).
  '1o8w692':
    'En la noche de la extinción que depende del color, con el modelo de primer orden, lee la fila «¿Hay más en los datos?» (unos {0}); luego elige el modelo de segundo orden y lee la fila k{1} (unos {2}).',
  // The first-order calibration gives 13.215 for the blue star, 0.015 from the truth, with the lack of fit flagged and its error widened to 0.014; the second-order one gives 13.202, within 0.002. A model that is too simple does not fail loudly: the answer is wrong by a small amount and the flag is the clue.
  '109czm3':
    'La calibración de primer orden da {0} para la estrella azul, a {1} de la verdad, con la falta de ajuste marcada y su error ensanchado a {2}; la de segundo orden da {3}, a {4}. Un modelo demasiado simple no falla con estrépito: la respuesta se equivoca en poco y la marca es la pista.',
  // On the color-dependent night set the target color to −0.2 and read the “Target star” row in each model: about 13.215 first order, 13.202 second order.
  '1dlme7f':
    'En la noche de la extinción que depende del color pon el índice de color del objetivo en {0} y lee la fila «Estrella objetivo» en cada modelo: unas {1} en primer orden y {2} en segundo orden.',
};
