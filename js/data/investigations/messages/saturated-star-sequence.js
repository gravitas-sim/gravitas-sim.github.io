// Spanish for what the checks of js/data/investigations/saturated-star-sequence.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // S is measured at 5 seconds and refused from 10. At 60 seconds the clipped sum would read about 30 percent of the electrons the model put in: the middle of the star was cut off at the full well and 70 percent of its light is missing from the sum. The tool refuses to give that number; a star that bright is not measured by adding up what is left.
  ap3cx:
    'S se mide con {0} segundos y se rechaza desde {1}. Con {2} segundos la suma recortada leería cerca del {3} por ciento de los electrones que puso el modelo: el centro de la estrella quedó cortado en la capacidad máxima y falta el {4} por ciento de su luz en la suma. La herramienta se niega a dar ese número; una estrella tan brillante no se mide sumando lo que queda.',
  // The tool still measures S at that exposure. Raise Exposure one step and read the Star S row again: it says “refused” when it will not measure.
  of2h3:
    'La herramienta todavía mide S con esa exposición. Sube la Exposición un paso y vuelve a leer la fila Estrella S: dice «rechazada» cuando no la mide.',
  // The tool had already refused S at a shorter exposure. Step Exposure down until the Star S row changes from a measurement to a refusal, and take the Exposure row there.
  '19fc03x':
    'La herramienta ya había rechazado S con una exposición más corta. Baja la Exposición paso a paso hasta que la fila Estrella S pase de una medida a un rechazo, y toma ahí la fila Exposición.',
  // Two refused, N1 and N2, and 85 pixels fed by the spill. The pixels along the trail sit at the full well, so a star whose circle holds them has been replaced there by the trail. C is on another column and measures normally. The refusal is the safe answer: the trail’s charge is not the star’s.
  '1oxt0px':
    'Dos rechazadas, N{0} y N{1}, y {2} píxeles alimentados por la carga derramada. Los píxeles a lo largo de la estela están en la capacidad máxima, así que una estrella cuyo círculo los contiene ha sido sustituida allí por la estela. C está en otra columna y se mide con normalidad. El rechazo es la respuesta segura: la carga de la estela no es la de la estrella.',
  // Switch bleeding on, then read the three faint stars’ rows (refused or measured) and the Bleeding row.
  pbpu7n:
    'Activa el desbordamiento de carga, y lee las filas de las tres estrellas débiles (rechazada o medida) y la fila Desbordamiento.',
  // V = 12.5 is measured and V = 12 is refused (at a 60 second exposure). A half magnitude is a factor of 1.26 in flux: the safe range ends between those two, within the next step’s estimate.
  '1u10uzq':
    'V = {0} se mide y V = {1} se rechaza (con una exposición de {2} segundos). Media magnitud es un factor de {3} en flujo: el intervalo seguro termina entre esas dos, dentro de la estimación del paso siguiente.',
  // Set the brightness to 12.5, then 12, and read whether the Star S row is a measurement or a refusal.
  '1kyoo7i':
    'Pon el brillo en {0}, luego en {1}, y lee si la fila Estrella S es una medida o un rechazo.',
  // At 5 seconds S is measured at a width of 2.8 pixels and still at 1.2, where its brightest pixel can hold up to 45 percent of its light. A longer exposure has more light but not one the star can keep at its worst place.
  '1vwrpjb':
    'Con {0} segundos S se mide con una anchura de {1} píxeles y también con {2}, donde su píxel más brillante puede guardar hasta el {3} por ciento de su luz. Una exposición más larga tiene más luz, pero no una que la estrella pueda conservar en su peor posición.',
  // 10 seconds is measured at a width of 2.8 pixels. Set the width to 1.2 and read the Star S row: the tool refuses it, because the brightest pixel then holds far more of the light. The limit is on a pixel, so it must hold at the star’s worst place.
  vplhos:
    'Con {0} segundos se mide con una anchura de {1} píxeles. Pon la anchura en {2} y lee la fila Estrella S: la herramienta la rechaza, porque el píxel más brillante guarda entonces mucha más luz. El límite es sobre un píxel, así que debe cumplirse en la peor posición de la estrella.',
  // The tool refuses S at that exposure already: the Star S row says so, and shows what the clipped sum would have read. Choose a shorter exposure and check it at a width of 1.2.
  '11zvz76':
    'La herramienta ya rechaza S con esa exposición: la fila Estrella S lo dice, y muestra qué habría leído la suma recortada. Elige una exposición más corta y compruébala con una anchura de {0}.',
  // That exposure is safe but shorter than it needs to be. The exposures step through 5, 10, 30, 60, 120 and 300 seconds; give the longest one at which S is measured at both widths.
  odjrh0:
    'Esa exposición es segura pero más corta de lo necesario. Las exposiciones avanzan por {0}, {1}, {2}, {3}, {4} y {5} segundos; da la más larga con la que S se mide con las dos anchuras.',
};
