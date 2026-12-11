// Spanish for what the checks of js/data/investigations/depth/satellite-sequence.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // 7.141 days and 14.97 Jupiter radii, 1.070 million km. Kepler’s third law turns these two numbers into a mass.
  h82zvk:
    '{0} días y {1} radios de Júpiter, {2} millones de km. La tercera ley de Kepler convierte estos dos números en una masa.',
  // Choose Ganymede (3) with the designed sampling (1), then read “Period” and “Amplitude”.
  '1lvddqp':
    'Elige Ganímedes ({0}) con el muestreo diseñado ({1}), y lee «Período» y «Amplitud».',
  // The four now agree (chi-square 6.1 for 3 degrees of freedom, p = 0.11: four moons share one mean, which leaves three degrees of freedom. The test passes when chance alone would give a value this large or larger more than one time in a hundred, and here it would give it about one time in ten. With the correction off, the same test gives 21, which chance gives about one time in eleven thousand), and the mean, 126.85 ± 0.13 million, is 0.13 percent above JPL’s planet value: 1.3 of its own uncertainties. Jupiter’s bulge raises each moon’s apparent GM by 0.06 percent for Io and far less for Callisto, and the moons’ own masses add a little: not removed, and within what is left.
  cifiog:
    'Las cuatro ya concuerdan (chi cuadrado {0} con {1} grados de libertad, p = {2}: cuatro lunas comparten una media, lo que deja tres grados de libertad. La prueba se supera cuando el azar por sí solo daría un valor así de grande o mayor más de una vez de cada cien, y aquí lo daría una vez de cada diez, más o menos. Con la corrección desactivada, la misma prueba da {3}, un valor que el azar da una vez de cada once mil, más o menos), y la media, {4} ± {5} millones, está un {6} por ciento por encima del valor de JPL para el planeta: {7} de sus propias incertidumbres. El abultamiento de Júpiter eleva el GM aparente de cada luna en un {8} por ciento para Ío, y mucho menos para Calisto, y las masas de las propias lunas añaden un poco: no se quitan, y caben en lo que queda.',
  // Choose all four (0), turn the correction on (1), then read “Weighted mean of the four” and the chi-square in “Do the four agree?”.
  '1xxnjml':
    'Elige las cuatro ({0}), activa la corrección ({1}) y lee «Media ponderada de las cuatro» y el chi cuadrado en «¿Concuerdan las cuatro?».',
  // Twice as wide, the window holds 170 objects and is depleted by 62.4 percent instead of 88.0. The belt did not change: the wider window takes in the shoulders of the gap, where the objects are more numerous. A depletion belongs to a stated window, so quote it with the window.
  bs9u6b:
    'Con el doble de ancho, la ventana contiene {0} objetos y está vaciada en un {1} por ciento en vez de un {2}. El cinturón no cambió: la ventana más ancha abarca los hombros del hueco, donde los objetos son más numerosos. Un vaciamiento pertenece a una ventana declarada, así que cítalo junto con su ventana.',
  // Keep the window at 3:1, set its width to 2, and read “Found” and the percent in “Depletion against the baseline”.
  '1u5fn8o':
    'Mantén la ventana en {0}:{1}, pon su ancho en {2} y lee «Encontrados» y el porcentaje en «Vaciamiento contra la línea base».',
  // 7 found where 43 are expected: 83.8 percent, interval 69.4 to 95.2. The same gap, at the same depth to within the interval, but the interval is about three times wider (13 points either side against 5) because there are far fewer objects. The gap is still resolved; its depth is less sure.
  yars2t:
    '{0} encontrados donde se esperan {1}: {2} por ciento, intervalo de {3} a {4}. El mismo hueco, con la misma profundidad dentro del intervalo, pero el intervalo es unas tres veces más ancho ({5} puntos a cada lado frente a {6}) porque hay muchos menos objetos. El hueco sigue resuelto; su profundidad es menos segura.',
  // Set the width to 1 and the H limit to 11, and read “Found” and the percent and low end in “Depletion against the baseline”.
  '11eiwcl':
    'Pon el ancho en {0} y el límite de H en {1}, y lee «Encontrados», el porcentaje y el extremo bajo en «Vaciamiento contra la línea base».',
  // 183 Hildas and 1,555 Trojans with H below 13. They are counts of what the catalog holds: the Trojans, at 5.2 AU, are far and faint, and the catalog’s own note says it is less complete there than in the inner belt at the same H.
  '1kpgeg3':
    '{0} hildas y {1} troyanos con H menor que {2}. Son recuentos de lo que guarda el catálogo: los troyanos, a {3} UA, están lejos y son débiles, y la propia nota del catálogo dice que está menos completo allí que en el cinturón interior con la misma H.',
  // Switch on the orbit-class counts and read “Hildas” and “Jupiter Trojans” in “Orbit classes”.
  qycomr:
    'Activa el recuento por clases de órbita y lee «hildas» y «troyanos de Júpiter» en «Clases de órbita».',
  // 40.0 times, and a mean of 2.35 AU against a true 2.75 AU. A histogram of discoveries is skewed inward by selection alone. This catalog’s cut, H below 13, is meant to sit above that limit in the main belt, which is why the gaps can be measured on it; the same cut cannot be trusted for bodies at 5 AU.
  '1uhjnwu':
    '{0} veces, y una media de {1} UA frente a {2} UA reales. Un histograma de descubrimientos queda sesgado hacia dentro solo por la selección. El corte de este catálogo, H menor que {3}, está pensado para quedar por encima de ese límite en el cinturón principal, y por eso los huecos pueden medirse en él; ese mismo corte no es de fiar para cuerpos a {4} UA.',
  // Switch on “Show what a survey keeps” and read the two rows “A magnitude-limited survey” and “The mean of what is found”.
  tvgnhu:
    'Activa «Mostrar lo que conserva un sondeo» y lee las dos filas «Un sondeo limitado por magnitud» y «La media de lo que se encuentra».',
  // 83.7 at degree 3 and 88.5 at degree 6: a spread of 4.8 points, about the size of the interval’s half-width (4.8 points). The interval states sampling error only; the choice of baseline adds a systematic of the same size. At 5:2 the spread is wider still, 74.3 at degree 3 and 62.2 at degree 6.
  '1alubrl':
    '{0} en el grado {1} y {2} en el grado {3}: una diferencia de {4} puntos, del orden de la semianchura del intervalo ({5} puntos). El intervalo indica solo el error de muestreo; la elección de la línea base añade un sistemático del mismo tamaño. En {6}:{7} la diferencia es todavía mayor, {8} en el grado {9} y {10} en el grado {11}.',
  // Keep the window at 3:1, set the degree to 3 and then 6, and read the percent in “Depletion against the baseline” each time.
  zvayje:
    'Mantén la ventana en {0}:{1}, pon el grado en {2} y luego en {3}, y lee cada vez el porcentaje en «Vaciamiento contra la línea base».',
  // 6.268 ± 0.036 h, against 6.199 ± 0.001 from five nights. The uncertainty fell by more than thirty times while the points grew five times: a long baseline of days fixes a period far better than more points in one night. The simulation’s period is 6.200 h, which the one-night value misses by 1.9 of its own sigmas.
  rsribp:
    '{0} ± {1} h, frente a {2} ± {3} con cinco noches. La incertidumbre bajó más de treinta veces mientras los puntos se multiplicaban por cinco: una línea de base larga, de días, fija un periodo mucho mejor que más puntos en una sola noche. El periodo de la simulación es {4} h, y el valor de una noche se desvía de él en {5} de sus propias sigmas.',
  // Use target A with one night and read the two numbers in “Rotation period”.
  vihw1x:
    'Usa el objetivo A con una noche y lee los dos números de «Periodo de rotación».',
  // 11.388 ± 0.005 h. The simulation’s period is 11.400 h, which is more than two of these sigmas away. The ± comes from resampling the measurements, which assumes they are independent; it is a floor on the error, not the whole of it, and a difference of two such errors is not a failure of the method.
  evxdod:
    '{0} ± {1} h. El periodo de la simulación es {2} h, que está a más de dos de estas sigmas. El ± sale de remuestrear las mediciones, lo que supone que son independientes; es un suelo para el error, no todo él, y una diferencia de dos errores así no es un fallo del método.',
  // Choose target B, keep five nights, and read the two numbers in “Rotation period”.
  '13603qo':
    'Elige el objetivo B, mantén cinco noches y lee los dos números de «Periodo de rotación».',
  // 0.106 mag and a/b of at least 1.10 (the simulation’s truth, shown if you ask, is 1.15). The bound holds but says little: it tells you only that the body is not a sphere. A small amplitude is a weak constraint on the shape, and no constraint at all on how flat the body is.
  '18gzhlk':
    '{0} mag y a/b de al menos {1} (la verdad de la simulación, que se muestra si la pides, es {2}). La cota se cumple, pero dice poco: solo te dice que el cuerpo no es una esfera. Una amplitud pequeña es una restricción débil sobre la forma, y ninguna sobre lo aplanado que es el cuerpo.',
  // Choose target B and read “Amplitude” and the number in “The axis ratio a/b”.
  s1zg42:
    'Elige el objetivo B y lee «Amplitud» y el número de «La razón de ejes a/b».',
  // 5.49 h and 6.20 h, and the verdict is ambiguous. The strongest peak is the first, and it is wrong: the simulation’s period is 6.2 h. The rotation row even prints 5.491 ± 0.000 h. Sampling once a day cannot tell a frequency from that frequency plus or minus one cycle a day, and an error bar that small is meaningless when the periods cannot be told apart.
  '8b8kma':
    '{0} h y {1} h, y el veredicto es ambiguo. El pico más fuerte es el primero, y es erróneo: el periodo de la simulación es {2} h. La fila de rotación llega a dar {3} ± {4} h. Muestrear una vez al día no distingue una frecuencia de esa misma frecuencia más o menos un ciclo al día, y una barra de error tan pequeña no significa nada cuando los periodos no se pueden distinguir.',
  // Use target A and one point a night, and read the two periods in “The competing periods”.
  une08d:
    'Usa el objetivo A y un punto por noche, y lee los dos periodos en «Los periodos en competencia».',
};
