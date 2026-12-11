// Spanish for what the checks of js/data/investigations/depth/measurement-images.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // The absolute parallax is 61.3 ± 1.6 mas and the distance 16.3 pc, 0.3 pc less than the relative one gave. The uncertainty is a little larger, because the correction brings its own 0.5 mas.
  '1i8d7e2':
    'El paralaje absoluto es {0} ± {1} mas y la distancia {2} pc, {3} pc menos que la que dio el relativo. La incertidumbre es algo mayor, porque la corrección trae sus propios {4} mas.',
  // Set the correction to 1.0 mas with parallax and motion and 14 epochs, then read “Parallax, absolute” and the distance.
  wjhk92:
    'Pon la corrección en {0} mas con paralaje y movimiento y {1} épocas, y lee «Paralaje, absoluto» y la distancia.',
  // Half at −2.14 and nine in ten at −2.53: a third of a magnitude fainter than at 4 sigma, from the same frame. Nothing about the sky or the camera changed, only the setting. At 3 sigma this frame lists no source that is only noise, so the lower setting cost nothing here; at 2.5 it did.
  '7kd4wx':
    'La mitad en {0} y nueve de cada diez en {1}: un tercio de magnitud más débil que con {2} sigma, del mismo cuadro. Nada del cielo ni de la cámara cambió, solo el ajuste. Con {3} sigma este cuadro no lista ninguna fuente que sea solo ruido, así que el ajuste más bajo no costó nada aquí; con {4} sí.',
  // Set “Threshold” to 3 σ and “Width of added stars” to 3 px, then read “Magnitude at 50 percent found” and “Magnitude at 90 percent found”.
  '195mq2k':
    'Pon «Umbral» en {0} σ y «Ancho de las añadidas» en {1} px, y lee «Magnitud con el {2} por ciento hallado» y «Magnitud con el {3} por ciento hallado».',
  // The curve says 27.2 of the forty and the search listed 30. The curve is an average over 240 added stars; the search of this frame is one draw, in which each of the forty stars was found or missed. The difference, 2.8, is 1.7 times the scatter of 1.6 that forty stars, each found with a chance and not a certainty, would show: the two are consistent, though not identical. The curve was measured on added stars and was never shown the field’s own: that it predicts them is the test.
  '1dwhhmy':
    'La curva dice {0} de las cuarenta y la búsqueda listó {1}. La curva es un promedio sobre {2} estrellas añadidas; la búsqueda de este cuadro es un solo sorteo, en el que cada una de las cuarenta estrellas se halló o se perdió. La diferencia, {3}, es {4} veces la dispersión de {5} que mostrarían cuarenta estrellas, cada una hallada con una probabilidad y no con certeza: las dos son coherentes, aunque no idénticas. La curva se midió con estrellas añadidas y nunca se le mostraron las propias del campo: que las prediga es la prueba.',
  // Use the threshold 4 σ and the width 3 px, switch “Field’s own stars” to shown, then read “Stars of the field this curve says a search finds” and “Stars of the field the search listed”.
  d9u4xx:
    'Usa el umbral {0} σ y el ancho {1} px, pon «Estrellas del campo» en mostradas y lee «Estrellas del campo que esta curva dice que una búsqueda halla» y «Estrellas del campo que la búsqueda listó».',
  // Half at −2.79, a third of a magnitude brighter than for stars of 3 pixels (−2.47), and the curve never reaches nine in ten: even the brightest bin finds 90 percent. A wider star spreads its light over more pixels, so each is dimmer against the same noise. The tool also says this curve differs from the first search in its width: it describes a field of fatter stars than this one.
  '16fi3vl':
    'La mitad en {0}, un tercio de magnitud más brillante que para estrellas de {1} píxeles ({2}), y la curva nunca llega a nueve de cada diez: ni siquiera el intervalo más brillante halla más que {3} por ciento. Una estrella más ancha reparte su luz en más píxeles, así que cada uno es más débil frente al mismo ruido. La herramienta también dice que esta curva difiere de la primera búsqueda en el ancho: describe un campo de estrellas más anchas que este.',
  // Set “Width of added stars” to 4.5 px with the threshold at 4 σ, then read “Magnitude at 50 percent found” and the share in “Magnitude −3.4 to −3.1”.
  '4u5y9u':
    'Pon «Ancho de las añadidas» en {0} px con el umbral en {1} σ, y lee «Magnitud con el {2} por ciento hallado» y la proporción de «Magnitud {3} a {4}».',
};
