// Spanish for what the checks of js/data/investigations/gaia-sequence.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // The distance is 2.5 kpc and the 68 percent interval runs from 2.22 to 2.86 kpc. The interval is the likelihood’s, not a bare 1 divided by the parallax: it is one divided by (parallax plus the error) and one divided by (parallax minus the error).
  '1ahxiwm':
    'La distancia es {0} kpc y el intervalo del {1} por ciento va de {2} a {3} kpc. El intervalo es el de la verosimilitud, no un simple {4} dividido entre la paralaje: es uno dividido entre (paralaje más el error) y uno dividido entre (paralaje menos el error).',
  // Set the parallax to 0.40 and the error to 0.05, prior off, and read the “Distance from the likelihood” line: a distance with an interval from a lower to an upper end.
  '1xbmh4i':
    'Pon la paralaje en {0} y el error en {1}, sin distribución previa, y lee la línea «Distancia según la verosimilitud»: una distancia con un intervalo que va de un extremo inferior a uno superior.',
  // 0.05 divided by 0.40 is 12.5 percent, and the interval of 2.22 to 2.86 kpc is about 13 percent either side of 2.5. For a parallax a few times larger than its error the distance’s relative error is the parallax’s, to a good approximation; the approximation fails as the ratio falls, which is why the interval leans.
  '13h97dz':
    '{0} dividido entre {1} es un {2} por ciento, y el intervalo de {3} a {4} kpc es de aproximadamente un {5} por ciento a cada lado de {6}. Para una paralaje unas pocas veces mayor que su error, el error relativo de la distancia es el de la paralaje, en buena aproximación; la aproximación falla al bajar el cociente, y por eso el intervalo se inclina.',
  // Divide the error (0.05) by the parallax (0.40), and give the result in percent. The panel’s “times its error” is the inverse of this.
  '195pj7k':
    'Divide el error ({0}) entre la paralaje ({1}) y da el resultado en porcentaje. El «veces su error» del panel es la inversa de esto.',
  // At 0.08 mas the corrected parallax is 5 times its error, and at 0.09 the panel changes to low signal. The threshold of five is a stated choice: below it the distance is the maximum of a wide likelihood and not a measurement.
  '15q6k0n':
    'Con {0} mas la paralaje corregida es {1} veces su error, y con {2} el panel pasa a señal baja. El umbral de cinco es una elección declarada: por debajo de él la distancia es el máximo de una verosimilitud ancha y no una medida.',
  // Past that error the panel has already changed: read its status line at the value you gave. A point distance needs the parallax to be at least five times the error.
  '9389r0':
    'Más allá de ese error el panel ya ha cambiado: lee su línea de estado en el valor que diste. Una distancia puntual necesita una paralaje de al menos cinco veces el error.',
  // The panel still supports a point distance at a larger error than that. Keep raising the error by one step and watch for the status line to change.
  '1snyexg':
    'El panel todavía respalda una distancia puntual con un error mayor que ese. Sigue subiendo el error un paso cada vez y espera a que cambie la línea de estado.',
  // At 0.10 mas the interval starts at 5 kpc and has no far end; at 0.15 mas it closes, at 20 kpc. The far end appears only when the corrected parallax exceeds its error: one divided by (parallax minus error) is finite only then.
  u9szhe:
    'Con {0} mas el intervalo empieza en {1} kpc y no tiene extremo lejano; con {2} mas se cierra, en {3} kpc. El extremo lejano aparece solo cuando la paralaje corregida supera su error: uno dividido entre (paralaje menos error) es finito solo entonces.',
  // With 0.10 mas and an error of 0.10, read the lower end (the interval has no upper one); then set the parallax to 0.15 and read the upper end, one divided by 0.05.
  '2r5cgs':
    'Con {0} mas y un error de {1}, lee el extremo inferior (el intervalo no tiene extremo superior); luego pon la paralaje en {2} y lee el extremo superior, uno dividido entre {3}.',
  // 4.74 times 5 times 2.5 kpc is 59.3 km/s, and the interval is the distance’s interval multiplied by the same factor, 52.7 to 67.7 km/s. The speed inherits the distance’s lean; and the proper motion’s own error is not in this number.
  '1o9l3n4':
    '{0} por {1} por {2} kpc son {3} km/s, y el intervalo es el intervalo de la distancia multiplicado por el mismo factor, de {4} a {5} km/s. La velocidad hereda la inclinación de la distancia; y el error propio del movimiento propio no está en este número.',
  // Set the proper motion to 5.0 mas/yr and read the “Tangential speed” line: the distance of 2.5 kpc and its interval, each times 4.74 times 5.
  '1eqk6mt':
    'Pon el movimiento propio en {0} mas/año y lee la línea «Velocidad tangencial»: la distancia de {1} kpc y su intervalo, cada uno multiplicado por {2} y por {3}.',
  // The prior closed the interval: from “at least 5 kpc, no far end” to a median of 5.1 kpc between 3.9 and 6.9. That is the prior doing the work, not the parallax, and the panel says so: the status is prior-dominated.
  h2qimd:
    'La previa cerró el intervalo: de «al menos {0} kpc, sin extremo lejano» a una mediana de {1} kpc entre {2} y {3}. Eso es la previa haciendo el trabajo, no la paralaje, y el panel lo dice con el estado «dominada por la previa».',
  // Set the parallax to 0.10 and the error to 0.10, switch the prior on with a scale length of 1.0, and read the “With the prior” line.
  wkunfw:
    'Pon la paralaje en {0} y el error en {1}, activa la previa con una longitud de escala de {2}, y lee la línea «Con la previa».',
  // The corrected parallax is 0.44 mas, so the distance is 2.27 kpc, not 2.5. The shift of 0.23 kpc is larger than the 68 percent interval for this error (2.38 to 2.63 kpc); a zero point that is not stated or applied is an error the interval does not contain.
  bvb46d:
    'La paralaje corregida es {0} mas, así que la distancia es {1} kpc, no {2}. El cambio de {3} kpc es mayor que el intervalo del {4} por ciento para este error ({5} a {6} kpc); un punto cero que no se declara o no se aplica es un error que el intervalo no contiene.',
  // Set the zero-point offset to −0.040 mas with a parallax of 0.40 and an error of 0.02. The corrected parallax is the observed one minus the offset: 0.44.
  '11a3te6':
    'Pon el desfase del punto cero en {0} mas con una paralaje de {1} y un error de {2}. La paralaje corregida es la observada menos el desfase: {3}.',
  // With the zero point 2.324 kpc, without it 2.555 kpc: the zero point moves the distance by 0.23 kpc, more than 25 times the half-width of the first interval. The first interval, 2.316 to 2.332 kpc, is statistics only: it carries no systematic floor, because the zero point’s own uncertainty is not known here.
  '1bw64lj':
    'Con el punto cero, {0} kpc; sin él, {1} kpc: el punto cero mueve la distancia en {2} kpc, más de {3} veces la semianchura del primer intervalo. El primer intervalo, de {4} a {5} kpc, es solo estadístico: no lleva un suelo sistemático, porque aquí no se conoce la propia incertidumbre del punto cero.',
  // Read the “Distance of the cluster” line twice: once with “Zero point per star” on and once with it off. The first is the smaller distance.
  '13j1ri5':
    'Lee la línea «Distancia del cúmulo» dos veces: una con «Punto cero por estrella» activado y otra con él desactivado. La primera es la distancia menor.',
  // 755 of 993 stars are removed and 238 left: a limit 2.5 magnitudes brighter than the dataset’s removes three quarters of it. The rows add up: 755 and 238 make 993.
  m2po1l:
    'Se quitan {0} de {1} estrellas y quedan {2}: un límite {3} magnitudes más brillante que el del conjunto de datos quita tres cuartos de él. Las filas suman: {4} y {5} hacen {6}.',
  // Set the magnitude limit to 15.0 with every other cut off and read the “Cuts on” and “Stars left” lines; the two numbers add up to 993.
  j9idtn:
    'Pon el límite de magnitud en {0}, con todos los demás cortes desactivados, y lee las líneas «Cortes activos» y «Estrellas que quedan»; los dos números suman {1}.',
  // The distance falls from 2.324 to 2.299 kpc, and the two intervals do not touch: the cut’s upper end is below the first interval’s lower end. The cut removes mostly faint stars, because parallax errors grow toward faint magnitudes, and it also removes stars whose parallax was measured low.
  ywo3df:
    'La distancia baja de {0} a {1} kpc, y los dos intervalos no se tocan: el extremo superior del corte queda por debajo del extremo inferior del primer intervalo. El corte quita sobre todo estrellas débiles, porque los errores de paralaje crecen hacia las magnitudes débiles, y quita también estrellas cuya paralaje se midió baja.',
  // Your two distances are the same. Set “Parallax over error: keep at least” to 10 for the second reading and leave the other cuts off.
  '1of05ev':
    'Tus dos distancias son iguales. Pon «Paralaje sobre error: conservar al menos» en {0} para la segunda lectura y deja desactivados los demás cortes.',
  // Read the “Distance of the cluster” line twice, with every cut off and with “Parallax over error: keep at least” at 10, zero point per star on: a distance, then its lower and upper ends.
  ugohft:
    'Lee la línea «Distancia del cúmulo» dos veces, con todos los cortes desactivados y con «Paralaje sobre error: conservar al menos» en {0}, con el punto cero por estrella activado: una distancia, y luego sus extremos inferior y superior.',
  // Alone it removes 189 stars; after G below 16 only 5. The cut overlaps the magnitude limit almost completely: the stars it would remove are the faint ones the first cut already took. Cuts are not additive, so the order matters for what a cut appears to do.
  zinsx3:
    'Por sí solo quita {0} estrellas; después de G menor que {1}, solo {2}. El corte se solapa casi por completo con el límite de magnitud: las estrellas que quitaría son las débiles que el primer corte ya se llevó. Los cortes no son aditivos, así que el orden importa para lo que un corte parece hacer.',
  // Set G below 16, parallax over error at least 5 and RUWE below 1.10 and read the second cut’s line: “removed alone” and “of those the earlier cuts left”.
  '1pubdkv':
    'Pon G menor que {0}, paralaje sobre error de al menos {1} y RUWE menor que {2}, y lee la línea del segundo corte: «por sí solo quita» y «de las que dejaron los cortes anteriores quita».',
  // The mean zero point is −0.0417 mas against −0.0368 with no cut: the correction applied to a sample is not a constant but follows the stars that were kept. That is why the correction is per star and why a quoted “−0.017 mas on average” cannot stand in for it.
  a8mq3j:
    'El punto cero medio es {0} mas frente a {1} sin corte: la corrección aplicada a una muestra no es constante, sino que sigue a las estrellas que se conservaron. Por eso la corrección es por estrella y por eso un «{2} mas de media» citado no puede sustituirla.',
  // Set the parallax-over-error minimum to 10 with the zero point per star on, and read the “Mean parallax of the members” line: its last number is the mean zero point.
  bp58e3:
    'Pon el mínimo de paralaje sobre error en {0}, con el punto cero por estrella activado, y lee la línea «Paralaje media de los miembros»: su último número es el punto cero medio.',
  // About 1.04 km/s along right ascension and 0.97 along declination. These include the proper-motion errors, so the stars’ real internal motion is smaller; the cluster hangs together to about a kilometre per second at 2.3 kpc.
  cuvcjx:
    'Unos {0} km/s en ascensión recta y {1} en declinación. Estos valores incluyen los errores de movimiento propio, así que el movimiento interno real de las estrellas es menor; el cúmulo se mantiene unido hasta aproximadamente un kilómetro por segundo a {2} kpc.',
  // Choose the velocities picture, with every cut off, and read the “Tangential velocities” line: the first of the two scatters.
  x1ae83:
    'Elige la imagen de las velocidades, con todos los cortes desactivados, y lee la línea «Velocidades tangenciales»: la primera de las dos dispersiones.',
};
