// Spanish for what the checks of js/data/investigations/depth/measurement-sequence.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  f6ua2d:
    'El mar lunar tiene dos cráteres así de grandes y las tierras altas {0}: el cociente es {1}, y su intervalo va de {2} a {3}. El veredicto no ha cambiado, pero el intervalo se ha vuelto enorme. Menos cráteres dan un intervalo más ancho, apunten los recuentos hacia donde apunten.',
  eo13yo:
    'Elige la Luna, pon «Contar cráteres de al menos» en {0} km y lee el número de cráteres del mar lunar y el extremo superior del intervalo del cociente de densidades.',
  v01sfw:
    'Un cociente de {0} y un extremo inferior de {1}: el intervalo contiene {2}. Con {3} km no lo contiene (el extremo inferior queda justo por encima de {4}), con {5} km sí. El veredicto dependió de dónde pusiste el diámetro, y por eso hay que declarar el diámetro, y elegirlo antes de leer los recuentos.',
  '1sm4y70':
    'Elige Marte, pon «Contar cráteres de al menos» en {0} km y lee «Cociente de densidades, la primera entre la segunda» y el extremo inferior entre paréntesis.',
  '15d2q4j':
    'Cinco y ninguno. El cociente en sí no está definido, y el instrumento da solo una cota inferior: al menos {0}. Un recuento de cero no es un recuento de nada: es un límite superior, y la comparación sigue funcionando, pero solo en un sentido.',
  '14k75qr':
    'Elige la Luna, pon «Contar cráteres de al menos» en {0} km y lee el número de cráteres de las tierras altas y el extremo inferior del intervalo del cociente.',
  '1tk3j6f':
    'Catorce cráteres, un índice de {0} y un intervalo de {1} a {2}: más del doble de ancho que con {3}. Subir el diámetro mínimo descarta cráteres, y cada uno descartado cuesta anchura.',
  '1mxlyjd':
    'Elige las tierras altas lunares ({0}), pon «Ajustar cráteres de al menos» en {1} km y lee el número de cráteres del ajuste y el extremo superior del intervalo.',
  '1jhmbwc':
    '{0}, frente a {1} por máxima verosimilitud: el cociente es (n − {2})/n, {3} entre {4}. Con {5} cráteres los dos coinciden con una diferencia de una fracción de punto porcentual. El intervalo es el exacto de chi cuadrado y no depende de cuál cites.',
  c6efb1:
    'Elige el mar lunar ({0}), pon «Ajustar cráteres de al menos» en {1} km y lee «Índice, forma insesgada».',
  '5kls6':
    '{0} km, con {1} por ciento por colocar el círculo. Una mano coloca un punto con una fracción de píxel de precisión, y esa fracción es una parte mayor de un círculo pequeño: el término va como uno sobre el radio. Por debajo de {2} píxeles de ancho un círculo es demasiado pequeño para colocarlo, y el instrumento lo dice.',
  '5yv0y0':
    'Pon «Punto del borde, distancia al centro» en {0} px, deja lo demás como está, y lee el diámetro y «Incertidumbre de colocar el círculo».',
  dsxrhr:
    '{0} por ciento. El instrumento trata el diámetro como una curva en campana (una distribución normal) con la sigma que lees, {1} ± {2} km, y la probabilidad es la parte que queda por encima de {3} km: el umbral está a un tercio de sigma. Un cráter cerca del umbral es una moneda al aire para el recuento, y la incertidumbre del diámetro se da aparte del intervalo de Poisson del recuento, nunca sumada a él.',
  '450zwd':
    'Deja el círculo en su posición inicial, pon «Contando cráteres de al menos» en {0} km y lee «Probabilidad de que mida al menos {1} km».',
  kmazie:
    'El catálogo da {0} km y el círculo {1} ± {2}: coinciden, bien dentro de una sigma. Eso es coincidencia entre dos medidas, cada una con su propia incertidumbre, y no una comprobación con la verdad: el catálogo son los círculos de otra persona.',
  '1il22h3':
    'Activa «Los círculos del catálogo» y lee «El cráter del catálogo bajo tu centro».',
};
