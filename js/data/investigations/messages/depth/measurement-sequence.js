// Spanish for what the checks of js/data/investigations/depth/measurement-sequence.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // The mare has two craters this large and the highland 17: the ratio is 9.5, and its interval runs from 2.3 to 84.8. The verdict has not changed, but the interval has become enormous. Fewer craters give a wider interval, whichever way the counts point.
  f6ua2d:
    'El mar lunar tiene dos cráteres así de grandes y las tierras altas {0}: el cociente es {1}, y su intervalo va de {2} a {3}. El veredicto no ha cambiado, pero el intervalo se ha vuelto enorme. Menos cráteres dan un intervalo más ancho, apunten los recuentos hacia donde apunten.',
  // Choose the Moon, set “Count craters at least” to 50 km and read the number of craters in the mare and the upper end of the interval of the density ratio.
  eo13yo:
    'Elige la Luna, pon «Contar cráteres de al menos» en {0} km y lee el número de cráteres del mar lunar y el extremo superior del intervalo del cociente de densidades.',
  // A ratio of 3.00 and a lower end of 0.91: the interval holds 1. At 55 km it does not (the lower end is just above 1), at 60 km it does. The verdict depended on where you set the diameter, which is why the diameter has to be stated, and chosen before the counts are read.
  v01sfw:
    'Un cociente de {0} y un extremo inferior de {1}: el intervalo contiene {2}. Con {3} km no lo contiene (el extremo inferior queda justo por encima de {4}), con {5} km sí. El veredicto dependió de dónde pusiste el diámetro, y por eso hay que declarar el diámetro, y elegirlo antes de leer los recuentos.',
  // Choose Mars, set “Count craters at least” to 60 km and read “Density ratio, first over second” and the lower end in brackets.
  '1sm4y70':
    'Elige Marte, pon «Contar cráteres de al menos» en {0} km y lee «Cociente de densidades, la primera entre la segunda» y el extremo inferior entre paréntesis.',
  // Five and none. The ratio itself is undefined, and the instrument gives only a floor: at least 1.02. A count of zero is not a count of nothing: it is an upper limit, and the comparison still works, but only in one direction.
  '15d2q4j':
    'Cinco y ninguno. El cociente en sí no está definido, y el instrumento da solo una cota inferior: al menos {0}. Un recuento de cero no es un recuento de nada: es un límite superior, y la comparación sigue funcionando, pero solo en un sentido.',
  // Choose the Moon, set “Count craters at least” to 100 km and read the number of craters in the highland and the lower end of the ratio’s interval.
  '14k75qr':
    'Elige la Luna, pon «Contar cráteres de al menos» en {0} km y lee el número de cráteres de las tierras altas y el extremo inferior del intervalo del cociente.',
  // Fourteen craters, an index of 2.24 and an interval from 1.23 to 3.56: more than twice as wide as with 40. Raising the floor throws away craters, and every one thrown away costs width.
  '1tk3j6f':
    'Catorce cráteres, un índice de {0} y un intervalo de {1} a {2}: más del doble de ancho que con {3}. Subir el diámetro mínimo descarta cráteres, y cada uno descartado cuesta anchura.',
  // Choose the lunar highland (0), set “Fit craters at least” to 60 km and read the number of craters in the fit and the upper end of the interval.
  '1mxlyjd':
    'Elige las tierras altas lunares ({0}), pon «Ajustar cráteres de al menos» en {1} km y lee el número de cráteres del ajuste y el extremo superior del intervalo.',
  // 2.97, against the maximum-likelihood 3.47: the ratio is (n − 1)/n, 6 over 7. With 91 craters the two agree to a fraction of a percent. The interval is the exact chi-square one and does not depend on which you quote.
  '1jhmbwc':
    '{0}, frente a {1} por máxima verosimilitud: el cociente es (n − {2})/n, {3} entre {4}. Con {5} cráteres los dos coinciden con una diferencia de una fracción de punto porcentual. El intervalo es el exacto de chi cuadrado y no depende de cuál cites.',
  // Choose the lunar mare (1), set “Fit craters at least” to 30 km and read “Index, unbiased form”.
  c6efb1:
    'Elige el mar lunar ({0}), pon «Ajustar cráteres de al menos» en {1} km y lee «Índice, forma insesgada».',
  // 22.4 km, with 8.2 percent from placing the circle. A hand places a point to a fraction of a pixel, and that fraction is a larger share of a small circle: the term goes as one over the radius. Under 8 pixels across a circle is too small to place, and the instrument says so.
  '5kls6':
    '{0} km, con {1} por ciento por colocar el círculo. Una mano coloca un punto con una fracción de píxel de precisión, y esa fracción es una parte mayor de un círculo pequeño: el término va como uno sobre el radio. Por debajo de {2} píxeles de ancho un círculo es demasiado pequeño para colocarlo, y el instrumento lo dice.',
  // Set “Rim point, distance from the center” to 5 px, leave the rest as it is, and read the diameter and “Uncertainty from placing the circle”.
  '5yv0y0':
    'Pon «Punto del borde, distancia al centro» en {0} px, deja lo demás como está, y lee el diámetro y «Incertidumbre de colocar el círculo».',
  // 63 percent. The instrument treats the diameter as a bell curve (a normal distribution) with the sigma you read, 112.0 ± 5.9 km, and the chance is the part of it above 110 km: the threshold is a third of a sigma away. A crater near the threshold is a coin toss for the count, and the diameter’s uncertainty is reported apart from the Poisson interval of the count, never added to it.
  dsxrhr:
    '{0} por ciento. El instrumento trata el diámetro como una curva en campana (una distribución normal) con la sigma que lees, {1} ± {2} km, y la probabilidad es la parte que queda por encima de {3} km: el umbral está a un tercio de sigma. Un cráter cerca del umbral es una moneda al aire para el recuento, y la incertidumbre del diámetro se da aparte del intervalo de Poisson del recuento, nunca sumada a él.',
  // Leave the circle at its start, set “Counting craters at least” to 110 km and read “Chance it is at least 110 km across”.
  '450zwd':
    'Deja el círculo en su posición inicial, pon «Contando cráteres de al menos» en {0} km y lee «Probabilidad de que mida al menos {1} km».',
  // The catalog gives 112.2 km and the circle 112.0 ± 5.9: they agree, well inside one sigma. That is agreement between two measurements, each with its own uncertainty, and not a check against the truth: the catalog is another person’s circles.
  kmazie:
    'El catálogo da {0} km y el círculo {1} ± {2}: coinciden, bien dentro de una sigma. Eso es coincidencia entre dos medidas, cada una con su propia incertidumbre, y no una comprobación con la verdad: el catálogo son los círculos de otra persona.',
  // Switch “The catalog’s circles” on and read “The catalog’s crater under your center”.
  '1il22h3':
    'Activa «Los círculos del catálogo» y lee «El cráter del catálogo bajo tu centro».',
};
