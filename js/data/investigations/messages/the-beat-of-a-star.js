// Spanish for what the checks of js/data/investigations/the-beat-of-a-star.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // A period of 0.6604 days, 15.85 hours, with a peak 0.0167 days wide. The peak is narrow because the run holds almost forty cycles: a wrong period would put the later cycles badly out of step with the first.
  '11p8wj6':
    'Un periodo de {0} días, {1} horas, con un pico de {2} días de ancho. El pico es estrecho porque la serie contiene casi cuarenta ciclos: un periodo equivocado dejaría los últimos ciclos muy desfasados respecto del primero.',
  // Pick “SU Draconis (an RR Lyrae star), the whole run” and “The period search”, then read “Highest peak of the period search” and “Width of that peak (at half power)”, both in days.
  penhh4:
    'Elige «SU Draconis (una estrella RR Lyrae), toda la serie» y «La búsqueda de periodo», y lee «Pico más alto de la búsqueda de periodo» y «Anchura de ese pico (a media potencia)», ambos en días.',
  // 0.66041 ± 0.00015 days, a precision of 0.02 percent, and a star that varies by 0.71 magnitudes, a factor of 1.9 in brightness, in the TESS band. The published period is 0.66042 days: this run gets it to a part in 100,000. The bootstrap treats the points as independent, so its error is a floor.
  '7wxiqm':
    '{0} ± {1} días, una precisión del {2} por ciento, y una estrella que varía {3} magnitudes, un factor de {4} en brillo, en la banda de TESS. El periodo publicado es {5} días: esta serie lo obtiene con una precisión de una parte en {6}. El bootstrap trata los puntos como independientes, así que su error es una cota inferior.',
  // Choose “Folded on a period” (or stay on the search) and read “Period (refined with a Fourier series)”, “Period error (bootstrap)” and “Amplitude, peak to peak”.
  '408y3p':
    'Elige «Plegada con un periodo» (o quédate en la búsqueda) y lee «Periodo (refinado con una serie de Fourier)», «Error del periodo (bootstrap)» y «Amplitud, de pico a pico».',
  // 1.3208 days, twice 0.66041. The curve is as thin as before and now repeats inside the fold: a fold on twice the period (or any whole multiple) is not wrong, only redundant, which is why the shortest period that folds the curve onto itself is the one to report. Try “half the period” as well: each fold then covers half a cycle, and the two halves of the true curve land on top of each other as a band, not a single curve.
  g6j41r:
    '{0} días, el doble de {1}. La curva es tan delgada como antes y ahora se repite dentro del pliegue: un pliegue con el doble del periodo (o con cualquier múltiplo entero) no es erróneo, solo redundante, y por eso el periodo que hay que dar es el más corto que pliega la curva sobre sí misma. Prueba también «la mitad del periodo»: cada pliegue cubre entonces medio ciclo, y las dos mitades de la curva verdadera caen una sobre otra como una banda, no como una sola curva.',
  // Set “Fold on” to “twice the period”, with “Folded on a period” as the picture, then read “Period the fold uses”.
  zf5oui:
    'Pon «Plegar con» en «el doble del periodo», con «Plegada con un periodo» como imagen, y lee «Periodo que usa el pliegue».',
  // 0.6736 days, 0.013 days too long. That sounds small, but it is a fresh error in every cycle, and 39 cycles of them add up: the last cycle is most of a cycle out of step with the first, so the points no longer line up. A period search is a search for the period at which they do.
  '1u21gp0':
    '{0} días, {1} días más largo de lo debido. Parece poco, pero es un error nuevo en cada ciclo, y {2} ciclos de ellos se suman: el último ciclo queda desfasado respecto del primero en buena parte de un ciclo, así que los puntos ya no se alinean. Una búsqueda de periodo es la búsqueda del periodo con el que sí lo hacen.',
  // Set “Fold on” to “the period”, “Period, above or below the best one” to +2.0 %, and read “Period the fold uses”.
  '11155hl':
    'Pon «Plegar con» en «el periodo», «Periodo, por encima o por debajo del mejor» en +{0} %, y lee «Periodo que usa el pliegue».',
  // 7.226 ± 0.030 days over 3.7 cycles. The published period is 7.177 days, which is 0.7 percent away. The error here is 0.4 percent of the period, against 0.02 percent for SU Draconis, and the peak in the period search is 2.1 days wide: with so few cycles the run cannot tell nearby periods apart.
  gu9wjg:
    '{0} ± {1} días en {2} ciclos. El periodo publicado es {3} días, del que dista un {4} por ciento. El error aquí es un {5} por ciento del periodo, frente a un {6} por ciento para SU Draconis, y el pico de la búsqueda de periodo tiene {7} días de ancho: con tan pocos ciclos la serie no puede distinguir periodos cercanos.',
  // Choose “Eta Aquilae (a Cepheid), the whole run” and read “Period (refined with a Fourier series)”, “Period error (bootstrap)” and “Cycles in the run”.
  '15c4xes':
    'Elige «Eta Aquilae (una cefeida), toda la serie» y lee «Periodo (refinado con una serie de Fourier)», «Error del periodo (bootstrap)» y «Ciclos en la serie».',
  // A reading was taken at a different star than its row names. Take the first at “SU Draconis, the whole run”, and the other two at “SU Draconis, seen once a night”, both with the period search.
  '1lliu2j':
    'Una lectura se tomó de una estrella distinta de la que nombra su fila. Toma la primera en «SU Draconis, toda la serie» y las otras dos en «SU Draconis, vista una vez por noche», ambas con la búsqueda de periodo.',
  // The whole run peaks at the true period; seen once a night the highest peak is at 1.97 days, three times the star’s true period, and it is the wrong answer. The search also has peaks at 0.66 and 0.40 days that are within about two percent of it in power; with these data nothing in the numbers says which is the star. Folded on 1.97 days the star seems to vary by 1.45 magnitudes, twice the 0.71 of the whole run. The 0.21 days of width is how closely 178 nightly points can place a peak, so the 1.97 stands for any period inside it, and the next step finds the false periods that fall there.
  '1ebc5kd':
    'La serie completa tiene su pico en el periodo verdadero; vista una vez por noche, el pico más alto está en {0} días, tres veces el periodo verdadero de la estrella, y es la respuesta equivocada. La búsqueda tiene además picos en {1} y {2} días con una potencia a menos de un dos por ciento de la suya; con estos datos nada en los números dice cuál es el de la estrella. Plegada con {3} días la estrella parece variar {4} magnitudes, el doble de las {5} de la serie completa. Los {6} días de anchura son lo bien que {7} puntos nocturnos pueden situar un pico, así que {8} vale por cualquier periodo dentro de ese ancho, y el paso siguiente halla los falsos periodos que caen ahí.',
  // Choose “SU Draconis, the whole run” with “The period search” and read “Highest peak of the period search”; then choose “SU Draconis, seen once a night” and read “Highest peak of the period search” and “Width of that peak (at half power)”.
  icb3xv:
    'Elige «SU Draconis, toda la serie» con «La búsqueda de periodo» y lee «Pico más alto de la búsqueda de periodo»; luego elige «SU Draconis, vista una vez por noche» y lee «Pico más alto de la búsqueda de periodo» y «Anchura de ese pico (a media potencia)».',
  // Choose “SU Draconis (an RR Lyrae star), the whole run”, then read “First alias, 1 per day longer” and “Second alias, 1 per day shorter”.
  '1xby94i':
    'Elige «SU Draconis (una estrella RR Lyrae), toda la serie» y lee «Primer alias, {0} por día más largo» y «Segundo alias, {1} por día más corto».',
  // Look at the whole run’s search: only the tall peak at the true period stands; the other two marks sit on an almost empty search. Then look at the once-a-night search, where peaks stand on all three.
  '1v022et':
    'Mira la búsqueda de la serie completa: solo se alza el pico alto en el periodo verdadero; las otras dos marcas están sobre una búsqueda casi vacía. Luego mira la búsqueda de una vez por noche, donde hay picos en las tres.',
  // 1.945 and 0.398 days: peaks near exactly those periods stand in the once-a-night search, one of them the highest, and they vanish from the whole run, where only the true period is a peak. They belong to the sampling, not to the star. An alias is a frequency that differs from the true one by a whole number of samplings per day. The true frequency is 1.514 per day, and 1.514 − 1 and 1.514 + 1 give 1.945 days and 0.398 days.
  gfql2s:
    '{0} y {1} días: en la búsqueda de una vez por noche se alzan picos casi exactamente en esos periodos, uno de ellos el más alto, y desaparecen en la serie completa, donde solo el periodo verdadero es un pico. Pertenecen al muestreo, no a la estrella. Un alias es una frecuencia que difiere de la verdadera en un número entero de muestreos por día. La frecuencia verdadera es {2} por día, y {3} − {4} y {5} + {6} dan {7} días y {8} días.',
};
