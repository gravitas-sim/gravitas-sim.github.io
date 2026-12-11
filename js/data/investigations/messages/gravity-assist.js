// Spanish for what the checks of js/data/investigations/gravity-assist.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // Those two should be the same number to four figures. Check you are reading the left-hand column, which is measured relative to the planet.
  '1j79xbi':
    'Esos dos deberían ser el mismo número con cuatro cifras. Comprueba que estás leyendo la columna izquierda, que se mide respecto del planeta.',
  // The right-hand column should have grown. Check the impact parameter is +40 rather than −40.
  '1k0ogxg':
    'La columna derecha debería haber crecido. Comprueba que el parámetro de impacto sea +{0} y no {1}.',
  // Identical on the left, most of a factor of two larger on the right. Same encounter, same two moments.
  '9xs9rl':
    'Iguales a la izquierda, casi el doble a la derecha. El mismo encuentro, los mismos dos instantes.',
  // Enter the loss as a positive number — how much speed it lost. The sign is in the question, not in the answer.
  '1xdtim2':
    'Escribe la pérdida como un número positivo: cuánta rapidez perdió. El signo está en la pregunta, no en la respuesta.',
  // Those two came out the same size. Check you have read the "change in speed" row and not the "change in velocity" row: it is the velocity change that matches on both sides.
  hw0cry:
    'Esos dos salieron del mismo tamaño. Comprueba que has leído la fila «cambio de rapidez» y no la de «cambio de velocidad»: el que coincide en los dos lados es el cambio de velocidad.',
  // The change in velocity should be the largest of the three. It is the length of the arrow between the before and after velocities, and neither speed changed by that much.
  qtwwt0:
    'El cambio de velocidad debería ser el mayor de los tres. Es la longitud de la flecha entre las velocidades de antes y de después, y ninguna de las dos rapideces cambió tanto.',
  // A gain of about 2.6 and a loss of about 1.7 — not mirror images — and one velocity change of about 4.3 shared by both. The next screen is why.
  mol870:
    'Una ganancia de unos {0} y una pérdida de unos {1} —no son imágenes especulares— y un solo cambio de velocidad de unos {2} compartido por ambas. La pantalla siguiente explica por qué.',
  // That looks like the planet’s speed rather than its change. The row you want says "What it cost the planet".
  '1pooxl7':
    'Eso parece la velocidad del planeta y no su cambio. La fila que buscas dice «Lo que le costó al planeta».',
  // A few millimeters per second, against its own 2.83 km/s — about one part in a million, and exactly the momentum the spacecraft gained.
  '1qv2o0v':
    'Unos pocos milímetros por segundo, frente a sus propios {0} km/s: una parte en un millón, y exactamente el momento lineal que ganó la nave.',
  // The closer pass should have gained more, not less. Check which row is which: 20 is the top row and it is the closest pass, not the widest.
  l9lg55:
    'El paso más cercano debería haber ganado más, no menos. Comprueba qué fila es cuál: {0} es la fila de arriba y es el paso más cercano, no el más amplio.',
  // That looks like the turn at a wider pass. At b = 20 the spacecraft is turned by about 97 degrees.
  '107nlxr':
    'Eso parece el giro de un paso más amplio. Con b = {0} la nave gira unos {1} grados.',
  // Halving the impact parameter from 40 to 20 turned the spacecraft half as far again and bought about a kilometer per second. Whether the next halving would buy as much is the question.
  '1bio6jy':
    'Reducir el parámetro de impacto a la mitad, de {0} a {1}, hizo girar la nave la mitad más y ganó cerca de un kilómetro por segundo. Si la siguiente reducción a la mitad ganaría otro tanto es la cuestión.',
};
