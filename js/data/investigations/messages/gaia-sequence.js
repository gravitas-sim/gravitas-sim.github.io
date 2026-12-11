// Spanish for what the checks of js/data/investigations/gaia-sequence.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  '1ahxiwm':
    'La distancia es {0} kpc y el intervalo del {1} por ciento va de {2} a {3} kpc. El intervalo es el de la verosimilitud, no un simple {4} dividido entre la paralaje: es uno dividido entre (paralaje más el error) y uno dividido entre (paralaje menos el error).',
  '1xbmh4i':
    'Pon la paralaje en {0} y el error en {1}, sin distribución previa, y lee la línea «Distancia según la verosimilitud»: una distancia con un intervalo que va de un extremo inferior a uno superior.',
  '13h97dz':
    '{0} dividido entre {1} es un {2} por ciento, y el intervalo de {3} a {4} kpc es de aproximadamente un {5} por ciento a cada lado de {6}. Para una paralaje unas pocas veces mayor que su error, el error relativo de la distancia es el de la paralaje, en buena aproximación; la aproximación falla al bajar el cociente, y por eso el intervalo se inclina.',
  '195pj7k':
    'Divide el error ({0}) entre la paralaje ({1}) y da el resultado en porcentaje. El «veces su error» del panel es la inversa de esto.',
  '15q6k0n':
    'Con {0} mas la paralaje corregida es {1} veces su error, y con {2} el panel pasa a señal baja. El umbral de cinco es una elección declarada: por debajo de él la distancia es el máximo de una verosimilitud ancha y no una medida.',
  '9389r0':
    'Más allá de ese error el panel ya ha cambiado: lee su línea de estado en el valor que diste. Una distancia puntual necesita una paralaje de al menos cinco veces el error.',
  '1snyexg':
    'El panel todavía respalda una distancia puntual con un error mayor que ese. Sigue subiendo el error un paso cada vez y espera a que cambie la línea de estado.',
  u9szhe:
    'Con {0} mas el intervalo empieza en {1} kpc y no tiene extremo lejano; con {2} mas se cierra, en {3} kpc. El extremo lejano aparece solo cuando la paralaje corregida supera su error: uno dividido entre (paralaje menos error) es finito solo entonces.',
  '2r5cgs':
    'Con {0} mas y un error de {1}, lee el extremo inferior (el intervalo no tiene extremo superior); luego pon la paralaje en {2} y lee el extremo superior, uno dividido entre {3}.',
  '1o9l3n4':
    '{0} por {1} por {2} kpc son {3} km/s, y el intervalo es el intervalo de la distancia multiplicado por el mismo factor, de {4} a {5} km/s. La velocidad hereda la inclinación de la distancia; y el error propio del movimiento propio no está en este número.',
  '1eqk6mt':
    'Pon el movimiento propio en {0} mas/año y lee la línea «Velocidad tangencial»: la distancia de {1} kpc y su intervalo, cada uno multiplicado por {2} y por {3}.',
  h2qimd:
    'La previa cerró el intervalo: de «al menos {0} kpc, sin extremo lejano» a una mediana de {1} kpc entre {2} y {3}. Eso es la previa haciendo el trabajo, no la paralaje, y el panel lo dice con el estado «dominada por la previa».',
  wkunfw:
    'Pon la paralaje en {0} y el error en {1}, activa la previa con una longitud de escala de {2}, y lee la línea «Con la previa».',
  bvb46d:
    'La paralaje corregida es {0} mas, así que la distancia es {1} kpc, no {2}. El cambio de {3} kpc es mayor que el intervalo del {4} por ciento para este error ({5} a {6} kpc); un punto cero que no se declara o no se aplica es un error que el intervalo no contiene.',
  '11a3te6':
    'Pon el desfase del punto cero en {0} mas con una paralaje de {1} y un error de {2}. La paralaje corregida es la observada menos el desfase: {3}.',
  '1bw64lj':
    'Con el punto cero, {0} kpc; sin él, {1} kpc: el punto cero mueve la distancia en {2} kpc, más de {3} veces la semianchura del primer intervalo. El primer intervalo, de {4} a {5} kpc, es solo estadístico: no lleva un suelo sistemático, porque aquí no se conoce la propia incertidumbre del punto cero.',
  '13j1ri5':
    'Lee la línea «Distancia del cúmulo» dos veces: una con «Punto cero por estrella» activado y otra con él desactivado. La primera es la distancia menor.',
  m2po1l:
    'Se quitan {0} de {1} estrellas y quedan {2}: un límite {3} magnitudes más brillante que el del conjunto de datos quita tres cuartos de él. Las filas suman: {4} y {5} hacen {6}.',
  j9idtn:
    'Pon el límite de magnitud en {0}, con todos los demás cortes desactivados, y lee las líneas «Cortes activos» y «Estrellas que quedan»; los dos números suman {1}.',
  ywo3df:
    'La distancia baja de {0} a {1} kpc, y los dos intervalos no se tocan: el extremo superior del corte queda por debajo del extremo inferior del primer intervalo. El corte quita sobre todo estrellas débiles, porque los errores de paralaje crecen hacia las magnitudes débiles, y quita también estrellas cuya paralaje se midió baja.',
  '1of05ev':
    'Tus dos distancias son iguales. Pon «Paralaje sobre error: conservar al menos» en {0} para la segunda lectura y deja desactivados los demás cortes.',
  ugohft:
    'Lee la línea «Distancia del cúmulo» dos veces, con todos los cortes desactivados y con «Paralaje sobre error: conservar al menos» en {0}, con el punto cero por estrella activado: una distancia, y luego sus extremos inferior y superior.',
  zinsx3:
    'Por sí solo quita {0} estrellas; después de G menor que {1}, solo {2}. El corte se solapa casi por completo con el límite de magnitud: las estrellas que quitaría son las débiles que el primer corte ya se llevó. Los cortes no son aditivos, así que el orden importa para lo que un corte parece hacer.',
  '1pubdkv':
    'Pon G menor que {0}, paralaje sobre error de al menos {1} y RUWE menor que {2}, y lee la línea del segundo corte: «por sí solo quita» y «de las que dejaron los cortes anteriores quita».',
  a8mq3j:
    'El punto cero medio es {0} mas frente a {1} sin corte: la corrección aplicada a una muestra no es constante, sino que sigue a las estrellas que se conservaron. Por eso la corrección es por estrella y por eso un «{2} mas de media» citado no puede sustituirla.',
  bp58e3:
    'Pon el mínimo de paralaje sobre error en {0}, con el punto cero por estrella activado, y lee la línea «Paralaje media de los miembros»: su último número es el punto cero medio.',
  cuvcjx:
    'Unos {0} km/s en ascensión recta y {1} en declinación. Estos valores incluyen los errores de movimiento propio, así que el movimiento interno real de las estrellas es menor; el cúmulo se mantiene unido hasta aproximadamente un kilómetro por segundo a {2} kpc.',
  x1ae83:
    'Elige la imagen de las velocidades, con todos los cortes desactivados, y lee la línea «Velocidades tangenciales»: la primera de las dos dispersiones.',
};
