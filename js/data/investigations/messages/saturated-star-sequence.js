// Spanish for what the checks of js/data/investigations/saturated-star-sequence.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  ap3cx:
    'S se mide con {0} segundos y se rechaza desde {1}. Con {2} segundos la suma recortada leería cerca del {3} por ciento de los electrones que puso el modelo: el centro de la estrella quedó cortado en la capacidad máxima y falta el {4} por ciento de su luz en la suma. La herramienta se niega a dar ese número; una estrella tan brillante no se mide sumando lo que queda.',
  of2h3:
    'La herramienta todavía mide S con esa exposición. Sube la Exposición un paso y vuelve a leer la fila Estrella S: dice «rechazada» cuando no la mide.',
  '19fc03x':
    'La herramienta ya había rechazado S con una exposición más corta. Baja la Exposición paso a paso hasta que la fila Estrella S pase de una medida a un rechazo, y toma ahí la fila Exposición.',
  '1oxt0px':
    'Dos rechazadas, N{0} y N{1}, y {2} píxeles alimentados por la carga derramada. Los píxeles a lo largo de la estela están en la capacidad máxima, así que una estrella cuyo círculo los contiene ha sido sustituida allí por la estela. C está en otra columna y se mide con normalidad. El rechazo es la respuesta segura: la carga de la estela no es la de la estrella.',
  pbpu7n:
    'Activa el desbordamiento de carga, y lee las filas de las tres estrellas débiles (rechazada o medida) y la fila Desbordamiento.',
  '1u10uzq':
    'V = {0} se mide y V = {1} se rechaza (con una exposición de {2} segundos). Media magnitud es un factor de {3} en flujo: el intervalo seguro termina entre esas dos, dentro de la estimación del paso siguiente.',
  '1kyoo7i':
    'Pon el brillo en {0}, luego en {1}, y lee si la fila Estrella S es una medida o un rechazo.',
  '1vwrpjb':
    'Con {0} segundos S se mide con una anchura de {1} píxeles y también con {2}, donde su píxel más brillante puede guardar hasta el {3} por ciento de su luz. Una exposición más larga tiene más luz, pero no una que la estrella pueda conservar en su peor posición.',
  vplhos:
    'Con {0} segundos se mide con una anchura de {1} píxeles. Pon la anchura en {2} y lee la fila Estrella S: la herramienta la rechaza, porque el píxel más brillante guarda entonces mucha más luz. El límite es sobre un píxel, así que debe cumplirse en la peor posición de la estrella.',
  '11zvz76':
    'La herramienta ya rechaza S con esa exposición: la fila Estrella S lo dice, y muestra qué habría leído la suma recortada. Elige una exposición más corta y compruébala con una anchura de {0}.',
  odjrh0:
    'Esa exposición es segura pero más corta de lo necesario. Las exposiciones avanzan por {0}, {1}, {2}, {3}, {4} y {5} segundos; da la más larga con la que S se mide con las dos anchuras.',
};
