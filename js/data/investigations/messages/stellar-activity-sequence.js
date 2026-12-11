// Spanish for what the checks of js/data/investigations/stellar-activity-sequence.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  '1k3y9xx':
    'El periodo hallado es de {0} días, el mismo con el que se hizo la estrella, y la mancha la atenúa en cerca de un {1} por ciento. En esta estrella de una sola mancha, el periodo de la atenuación es el periodo del giro.',
  z4t6pz:
    'Lee las filas Periodo hallado y Atenuación por las manchas de la lectura del primer panel, sin cambiarlo.',
  '1qsq2jq':
    'Unos {0} días, sin que se excluyan {1} días. Los análisis publicados de todos los sectores de TESS dan {2} ± {3} días; la posibilidad de {4} días no puede descartarse solo con este sector, porque las dos mitades del ciclo más largo se parecen.',
  '14rl2wv':
    'Elige AU Microscopii y el periodograma: el periodo es de unos {0} días y el otro periodo que podría ser, el doble, de unos {1} días.',
  '1ecek5z':
    'El primer par de lecturas se tomó con más de un ajuste movido, así que no puede decir cuál cambió la luz. Devuelve el instrumento a su posición inicial, mueve solo la inclinación del eje de giro y vuelve a tomar las dos lecturas. Si un botón dice que ya tiene esa lectura, vuelve a escribir el número en su casilla.',
  '9kxzxp':
    'El primer par de lecturas se tomó con más de un ajuste movido, así que no puede decir cuál cambió la luz. Devuelve el instrumento a su posición inicial, mueve solo la latitud de la mancha y vuelve a tomar las dos lecturas. Si un botón dice que ya tiene esa lectura, vuelve a escribir el número en su casilla.',
  '10ixe09':
    'El segundo par de lecturas se tomó con más de un ajuste movido, así que no puede decir cuál cambió la luz. Devuelve el instrumento a su posición inicial, mueve solo la inclinación del eje de giro y vuelve a tomar las dos lecturas. Si un botón dice que ya tiene esa lectura, vuelve a escribir el número en su casilla.',
  '103phoj':
    'El segundo par de lecturas se tomó con más de un ajuste movido, así que no puede decir cuál cambió la luz. Devuelve el instrumento a su posición inicial, mueve solo la latitud de la mancha y vuelve a tomar las dos lecturas. Si un botón dice que ya tiene esa lectura, vuelve a escribir el número en su casilla.',
  '1680c5y':
    'El primer par necesita la inclinación en {0} grados o menos y el segundo la mancha en {1} grados o más, cada una movida por sí sola desde donde se abre el panel.',
  q5gk2t:
    'Las lecturas no coinciden con lo que muestra el panel para estos dos ajustes. Toma cada par con sus botones, moviendo un solo ajuste cada vez.',
  '1ysdale':
    'Inclinar el eje cambió la atenuación y dejó el periodo donde estaba; mover la mancha hacia el polo cambió el periodo, porque con rotación diferencial una mancha a otra latitud gira al ritmo de esa latitud, y también cambió la atenuación.',
  '1xnhnhm':
    'Elige una latitud de {0} a {1} grados y una rotación diferencial de {2} a {3}, para que el periodo de la mancha difiera del del ecuador lo bastante como para leerse.',
  '1r3maci':
    'El ecuador gira en {0} días y la mancha, a tu latitud, en el periodo que leíste, que coincide con {1} dividido entre ({2} − k sen² de la latitud). Un periodo leído de las manchas es el periodo de la latitud de las manchas, que en una estrella que gira de forma desigual no es el del ecuador.',
  '1vjmfdv':
    'Pon la Latitud de la mancha y la Rotación diferencial, k, en los valores que escribiste, y luego lee el periodo del ecuador y el de la mancha en la misma fila de la lectura.',
  gqtzi1:
    'Un periodo de {0} días, con un intervalo de {1} a {2}: más ancho, en días, que el de AU Microscopii, porque la señal de las manchas es más débil ({3} por ciento frente a {4}) y la dispersión alrededor de la curva ajustada está correlacionada de un punto al siguiente.',
  tuhg81:
    'Elige EK Draconis y el periodograma: {0} días, con un intervalo de {1} a {2} días.',
  '19dhufk':
    'Una duración equivalente de unos {0} segundos (más o menos {1}), un pico un {2} por ciento por encima del nivel en calma y una anchura a la mitad del pico de unos {3} minutos: unos pocos por ciento más brillante durante unas pocas decenas de minutos.',
  '1fcql9y':
    'Elige la vista de cerca y «Erupción, de la mayor a la menor» {0}, y lee las tres filas.',
  xsa1rx:
    'Setenta y seis erupciones en {0} días de datos buenos: unas {1} al día, o una cada ocho horas. Este es el número que halla la regla; las erupciones más débiles se pierden, así que el ritmo verdadero es al menos este.',
  rw0oxw:
    'Lee la lectura del segundo panel: las erupciones halladas y los días de datos buenos que indica; divide las primeras entre los segundos para obtener las de un día.',
  mmjp6j:
    'α = {0}, con un intervalo del {1} por ciento de {2} a {3}, a partir de {4} erupciones por encima de un suelo de {5} segundos. Una pendiente cercana a {6} es típica de las estrellas con erupciones; el intervalo es ancho porque {7} erupciones son pocas.',
  '1fte006':
    'Usa AU Microscopii con el suelo en la completitud: α cerca de {0}, intervalo de {1} a {2}, {3} erupciones.',
  '66g0bi':
    'Una de las lecturas se tomó de la estrella sintética. Pon «Erupciones de» en AU Microscopii y vuelve a tomarla.',
  '1ugmfko':
    'Dos de las lecturas se tomaron con el mismo suelo. Mueve el suelo a un ajuste que todavía no hayas leído.',
  '1mkcp8':
    'Al menos una pendiente se tomó con un suelo por debajo del límite de completitud, donde el telescopio pierde las erupciones pequeñas y los recuentos se curvan. Registra pendientes con suelos desde el límite de completitud hacia arriba: esa es la meseta, donde la pendiente ya no depende del suelo.',
  r5hvku:
    'Una pendiente que escribiste no es una de las que da el panel para AU Microscopii. Toma cada una con su botón después de mover el suelo.',
  '75rma5':
    'Tres suelos desde el límite de completitud hacia arriba, y pendientes que coinciden dentro de sus intervalos: por encima de ese límite la pendiente se queda en una meseta y solo se ensancha el intervalo a medida que se descartan erupciones.',
};
