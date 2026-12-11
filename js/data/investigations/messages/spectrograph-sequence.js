// Spanish for what the checks of js/data/investigations/spectrograph-sequence.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // No dip at 500, 7 percent at 1000 and 88 percent at 2000. Two Gaussian lines of equal height first show two peaks when they are 0.85 of a FWHM apart (two sigma); at one FWHM the dip is 7 percent, and at two FWHM it is nearly complete. This criterion is for Gaussian profiles, and it is not Rayleigh&rsquo;s, which belongs to the Airy pattern of an aperture.
  jvhnjg:
    'Sin hundimiento con {0}, {1} por ciento con {2} y {3} por ciento con {4}. Dos líneas gaussianas de igual altura muestran dos picos por primera vez cuando están a {5} de un FWHM (dos sigma); con un FWHM el hundimiento es del {6} por ciento, y con dos FWHM es casi completo. Este criterio es para perfiles gaussianos, y no es el de Rayleigh, que corresponde al patrón de Airy de una abertura.',
  // Keep the separation at 0.5 nm and the noise off, and read the “Dip between the lines” row: 0, 7.3 and 87.5.
  f3mfjl:
    'Deja la separación en {0} nm y el ruido desactivado, y lee la fila «Hundimiento entre las líneas»: {1}, {2} y {3}.',
  // One, one and two. Finer pixels cannot split lines the line-spread function has merged (R = 500 stays one peak at any sampling). They can reveal a dip that is really there: at R = 1000 a grid of only 2 pixels per FWHM can miss a 7 percent dip, and 8 pixels per FWHM shows it. Sampling decides whether you see what the instrument delivered; the resolving power decides what it delivered.
  im33sl:
    'Una, una y dos. Los píxeles más finos no pueden separar líneas que la función de dispersión ya fundió (R = {0} sigue siendo un solo pico con cualquier muestreo). Sí pueden mostrar una caída que de verdad está ahí: con R = {1} una cuadrícula de solo {2} píxeles por FWHM puede pasar por alto una caída del {3} por ciento, y {4} píxeles por FWHM la muestran. El muestreo decide si ves lo que entregó el instrumento; el poder de resolución decide lo que entregó.',
  // Set R to 500 with 8 pixels per FWHM, then R to 1000 with 2 and with 8, and read the “Peaks in the pixels” row each time.
  '13dwok8':
    'Pon R en {0} con {1} píxeles por FWHM, luego R en {2} con {3} y con {4}, y lee la fila «Picos en los píxeles» cada vez.',
  // 16 percent. A line that is wider than the instrument allows is the signature of a blend, or of a line with a width of its own: a flag, not a proof. The deeper steps use it to leave blends out of a calibration.
  s1znva:
    '{0} por ciento. Una línea más ancha de lo que permite el instrumento es la firma de una mezcla, o de una línea con un ancho propio: un aviso, no una prueba. Los pasos más profundos lo usan para dejar fuera las mezclas de una calibración.',
  // Set R to 500, the sampling to 3 and the separation to 0.5 nm, and read the percent in the “Fitted as one line” row.
  erra5a:
    'Pon R en {0}, el muestreo en {1} y la separación en {2} nm, y lee el por ciento en la fila «Ajustadas como una sola línea».',
  // 1, 4 and 10: the number of lines minus the four coefficients. A cubic needs four lines to be determined and five to be tested, and two lines for a cubic is not constrained at all. A solution should never have as many parameters as lines.
  rimcc8:
    '{0}, {1} y {2}: el número de líneas menos los cuatro coeficientes. Una cúbica necesita cuatro líneas para quedar determinada y cinco para ponerla a prueba, y dos líneas para una cúbica no la restringen en absoluto. Una solución nunca debería tener tantos parámetros como líneas.',
  // Set the degree to 3 and mark 5, 8 and 14 lines in turn; the degrees of freedom are lines minus 4.
  vk63c7:
    'Pon el grado en {0} y marca {1}, {2} y {3} líneas por turno; los grados de libertad son las líneas menos {4}.',
  // 0.0005 nm for the cubic, about a twentieth of a pixel, and 0.018 nm for the line, thirty-six times larger, with the reduced chi-square near 1,400 and the flag raised. The residuals of a wrong model are not noise: they trace the part of the solution the model leaves out.
  '1kff0k6':
    '{0} nm para la cúbica, cerca de una veinteava parte de un píxel, y {1} nm para la recta, treinta y seis veces mayor, con el chi cuadrado reducido cerca de {2} y el aviso activado. Los residuos de un modelo equivocado no son ruido: trazan la parte de la solución que el modelo deja fuera.',
  // Mark 8 lines, then set the degree to 3 and to 1 and read the rms in the “Residuals” row.
  '1blzpzu':
    'Marca {0} líneas, luego pon el grado en {1} y en {2} y lee el rms en la fila «Residuos».',
  // About 116 km/s with an uncertainty of 3 km/s. The star was made with 120 km/s (the panel does not say), and 116 is 1.3 of its own uncertainties away, as the uncertainty promises about two times in three. With only two lines marked and a straight-line solution the panel would say 92 km/s with the same 3 km/s: a line through two points has no residual to warn you that the scale bends.
  y7wqti:
    'Unos {0} km/s con una incertidumbre de {1} km/s. La estrella se hizo con {2} km/s (el panel no lo dice), y {3} está a {4} de sus propias incertidumbres, como promete la incertidumbre en unas dos de cada tres veces. Con solo dos líneas marcadas y una solución de recta el panel diría {5} km/s con los mismos {6} km/s: una recta por dos puntos no tiene residuo que avise de que la escala se curva.',
  // Mark 8 lines, degree 3, the line H-beta and the medium air, and read the “Radial velocity” row.
  '9zw47':
    'Marca {0} líneas, grado {1}, la línea Hβ y aire como medio, y lee la fila «Velocidad radial».',
  // 32 km/s instead of 116, a difference of 84 km/s: the offset between air and vacuum, 0.028 percent of the wavelength, is as large as a fast star&rsquo;s velocity. The panel refuses the mixed request on purpose, and a velocity always carries the medium it was measured in.
  '1wrofxm':
    '{0} km/s en vez de {1}, una diferencia de {2} km/s: el desfase aire-vacío, {3} por ciento de la longitud de onda, es tan grande como la velocidad de una estrella rápida. El panel rechaza a propósito la petición mezclada, y una velocidad siempre lleva consigo el medio en que se midió.',
  // Set the medium to vacuum, read “If the media were ignored”, and compute 299,792 × (486.2708 / 486.135 − 1).
  t821us:
    'Pon el medio en vacío, lee «Si se ignoraran los medios» y calcula {0} × ({1} / {2} − {3}).',
  // 76 and 28 percent. At R = 3000 the slit is exactly the seeing (1 arcsecond) and passes 76 percent of a Gaussian seeing disk; at R = 10000 it is 0.3 arcsecond and passes 28 percent. Beyond the point where the slit equals the seeing the light falls roughly as one over R.
  '1x4vq4e':
    '{0} y {1} por ciento. Con R = {2} la rendija es exactamente el seeing ({3} segundo de arco) y deja pasar el {4} por ciento de un disco de seeing gaussiano; con R = {5} es de {6} segundos de arco y deja pasar el {7} por ciento. Más allá del punto donde la rendija iguala al seeing la luz cae aproximadamente como uno entre R.',
  // Set R to 3000 and then 10000 with the seeing at 1.0 and R_s at 3000, and read the percent in “Slit width that gives this R”.
  m23ffz:
    'Pon R en {0} y luego en {1} con el seeing en {2} y R_s en {3}, y lee el por ciento en «Ancho de rendija que da este R».',
  // R of about 2350 and a signal to noise of 12.6. The line is resolved when R reaches about 2350, where the line-spread width equals its own; a lower R blurs it into the continuum, a higher one only starves it. Choosing a resolving power is matching the instrument to the line, not buying the most.
  vqwi8r:
    'R de unos {0} y una señal a ruido de {1}. La línea queda resuelta cuando R llega a unos {2}, donde el ancho de la función de dispersión iguala el suyo propio; un R menor la funde con el continuo, uno mayor solo la deja sin luz. Elegir un poder de resolución es ajustar el instrumento a la línea, no comprar el máximo.',
  // Set the line’s own width to 0.1 nm, with R_s = 3000, and read the “resolving power that maximises it” row.
  '12gkm8g':
    'Pon el ancho propio de la línea en {0} nm, con R_s = {1}, y lee la fila «El poder de resolución que la maximiza».',
};
