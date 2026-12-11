// Spanish for what the checks of js/data/investigations/spectrograph-sequence.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  jvhnjg:
    'Sin hundimiento con {0}, {1} por ciento con {2} y {3} por ciento con {4}. Dos líneas gaussianas de igual altura muestran dos picos por primera vez cuando están a {5} de un FWHM (dos sigma); con un FWHM el hundimiento es del {6} por ciento, y con dos FWHM es casi completo. Este criterio es para perfiles gaussianos, y no es el de Rayleigh, que corresponde al patrón de Airy de una abertura.',
  f3mfjl:
    'Deja la separación en {0} nm y el ruido desactivado, y lee la fila «Hundimiento entre las líneas»: {1}, {2} y {3}.',
  im33sl:
    'Una, una y dos. Los píxeles más finos no pueden separar líneas que la función de dispersión ya fundió (R = {0} sigue siendo un solo pico con cualquier muestreo). Sí pueden mostrar una caída que de verdad está ahí: con R = {1} una cuadrícula de solo {2} píxeles por FWHM puede pasar por alto una caída del {3} por ciento, y {4} píxeles por FWHM la muestran. El muestreo decide si ves lo que entregó el instrumento; el poder de resolución decide lo que entregó.',
  '13dwok8':
    'Pon R en {0} con {1} píxeles por FWHM, luego R en {2} con {3} y con {4}, y lee la fila «Picos en los píxeles» cada vez.',
  s1znva:
    '{0} por ciento. Una línea más ancha de lo que permite el instrumento es la firma de una mezcla, o de una línea con un ancho propio: un aviso, no una prueba. Los pasos más profundos lo usan para dejar fuera las mezclas de una calibración.',
  erra5a:
    'Pon R en {0}, el muestreo en {1} y la separación en {2} nm, y lee el por ciento en la fila «Ajustadas como una sola línea».',
  rimcc8:
    '{0}, {1} y {2}: el número de líneas menos los cuatro coeficientes. Una cúbica necesita cuatro líneas para quedar determinada y cinco para ponerla a prueba, y dos líneas para una cúbica no la restringen en absoluto. Una solución nunca debería tener tantos parámetros como líneas.',
  vk63c7:
    'Pon el grado en {0} y marca {1}, {2} y {3} líneas por turno; los grados de libertad son las líneas menos {4}.',
  '1kff0k6':
    '{0} nm para la cúbica, cerca de una veinteava parte de un píxel, y {1} nm para la recta, treinta y seis veces mayor, con el chi cuadrado reducido cerca de {2} y el aviso activado. Los residuos de un modelo equivocado no son ruido: trazan la parte de la solución que el modelo deja fuera.',
  '1blzpzu':
    'Marca {0} líneas, luego pon el grado en {1} y en {2} y lee el rms en la fila «Residuos».',
  y7wqti:
    'Unos {0} km/s con una incertidumbre de {1} km/s. La estrella se hizo con {2} km/s (el panel no lo dice), y {3} está a {4} de sus propias incertidumbres, como promete la incertidumbre en unas dos de cada tres veces. Con solo dos líneas marcadas y una solución de recta el panel diría {5} km/s con los mismos {6} km/s: una recta por dos puntos no tiene residuo que avise de que la escala se curva.',
  '9zw47':
    'Marca {0} líneas, grado {1}, la línea Hβ y aire como medio, y lee la fila «Velocidad radial».',
  '1wrofxm':
    '{0} km/s en vez de {1}, una diferencia de {2} km/s: el desfase aire-vacío, {3} por ciento de la longitud de onda, es tan grande como la velocidad de una estrella rápida. El panel rechaza a propósito la petición mezclada, y una velocidad siempre lleva consigo el medio en que se midió.',
  t821us:
    'Pon el medio en vacío, lee «Si se ignoraran los medios» y calcula {0} × ({1} / {2} − {3}).',
  '1x4vq4e':
    '{0} y {1} por ciento. Con R = {2} la rendija es exactamente el seeing ({3} segundo de arco) y deja pasar el {4} por ciento de un disco de seeing gaussiano; con R = {5} es de {6} segundos de arco y deja pasar el {7} por ciento. Más allá del punto donde la rendija iguala al seeing la luz cae aproximadamente como uno entre R.',
  m23ffz:
    'Pon R en {0} y luego en {1} con el seeing en {2} y R_s en {3}, y lee el por ciento en «Ancho de rendija que da este R».',
  vqwi8r:
    'R de unos {0} y una señal a ruido de {1}. La línea queda resuelta cuando R llega a unos {2}, donde el ancho de la función de dispersión iguala el suyo propio; un R menor la funde con el continuo, uno mayor solo la deja sin luz. Elegir un poder de resolución es ajustar el instrumento a la línea, no comprar el máximo.',
  '12gkm8g':
    'Pon el ancho propio de la línea en {0} nm, con R_s = {1}, y lee la fila «El poder de resolución que la maximiza».',
};
