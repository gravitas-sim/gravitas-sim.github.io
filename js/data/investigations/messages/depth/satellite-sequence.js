// Spanish for what the checks of js/data/investigations/depth/satellite-sequence.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  h82zvk:
    '{0} días y {1} radios de Júpiter, {2} millones de km. La tercera ley de Kepler convierte estos dos números en una masa.',
  '1lvddqp':
    'Elige Ganímedes ({0}) con el muestreo diseñado ({1}), y lee «Período» y «Amplitud».',
  cifiog:
    'Las cuatro ya concuerdan (chi cuadrado {0} con {1} grados de libertad, p = {2}: cuatro lunas comparten una media, lo que deja tres grados de libertad. La prueba se supera cuando el azar por sí solo daría un valor así de grande o mayor más de una vez de cada cien, y aquí lo daría una vez de cada diez, más o menos. Con la corrección desactivada, la misma prueba da {3}, un valor que el azar da una vez de cada once mil, más o menos), y la media, {4} ± {5} millones, está un {6} por ciento por encima del valor de JPL para el planeta: {7} de sus propias incertidumbres. El abultamiento de Júpiter eleva el GM aparente de cada luna en un {8} por ciento para Ío, y mucho menos para Calisto, y las masas de las propias lunas añaden un poco: no se quitan, y caben en lo que queda.',
  '1xxnjml':
    'Elige las cuatro ({0}), activa la corrección ({1}) y lee «Media ponderada de las cuatro» y el chi cuadrado en «¿Concuerdan las cuatro?».',
  bs9u6b:
    'Con el doble de ancho, la ventana contiene {0} objetos y está vaciada en un {1} por ciento en vez de un {2}. El cinturón no cambió: la ventana más ancha abarca los hombros del hueco, donde los objetos son más numerosos. Un vaciamiento pertenece a una ventana declarada, así que cítalo junto con su ventana.',
  '1u5fn8o':
    'Mantén la ventana en {0}:{1}, pon su ancho en {2} y lee «Encontrados» y el porcentaje en «Vaciamiento contra la línea base».',
  yars2t:
    '{0} encontrados donde se esperan {1}: {2} por ciento, intervalo de {3} a {4}. El mismo hueco, con la misma profundidad dentro del intervalo, pero el intervalo es unas tres veces más ancho ({5} puntos a cada lado frente a {6}) porque hay muchos menos objetos. El hueco sigue resuelto; su profundidad es menos segura.',
  '11eiwcl':
    'Pon el ancho en {0} y el límite de H en {1}, y lee «Encontrados», el porcentaje y el extremo bajo en «Vaciamiento contra la línea base».',
  '1kpgeg3':
    '{0} hildas y {1} troyanos con H menor que {2}. Son recuentos de lo que guarda el catálogo: los troyanos, a {3} UA, están lejos y son débiles, y la propia nota del catálogo dice que está menos completo allí que en el cinturón interior con la misma H.',
  qycomr:
    'Activa el recuento por clases de órbita y lee «hildas» y «troyanos de Júpiter» en «Clases de órbita».',
  '1uhjnwu':
    '{0} veces, y una media de {1} UA frente a {2} UA reales. Un histograma de descubrimientos queda sesgado hacia dentro solo por la selección. El corte de este catálogo, H menor que {3}, está pensado para quedar por encima de ese límite en el cinturón principal, y por eso los huecos pueden medirse en él; ese mismo corte no es de fiar para cuerpos a {4} UA.',
  tvgnhu:
    'Activa «Mostrar lo que conserva un sondeo» y lee las dos filas «Un sondeo limitado por magnitud» y «La media de lo que se encuentra».',
  '1alubrl':
    '{0} en el grado {1} y {2} en el grado {3}: una diferencia de {4} puntos, del orden de la semianchura del intervalo ({5} puntos). El intervalo indica solo el error de muestreo; la elección de la línea base añade un sistemático del mismo tamaño. En {6}:{7} la diferencia es todavía mayor, {8} en el grado {9} y {10} en el grado {11}.',
  zvayje:
    'Mantén la ventana en {0}:{1}, pon el grado en {2} y luego en {3}, y lee cada vez el porcentaje en «Vaciamiento contra la línea base».',
  rsribp:
    '{0} ± {1} h, frente a {2} ± {3} con cinco noches. La incertidumbre bajó más de treinta veces mientras los puntos se multiplicaban por cinco: una línea de base larga, de días, fija un periodo mucho mejor que más puntos en una sola noche. El periodo de la simulación es {4} h, y el valor de una noche se desvía de él en {5} de sus propias sigmas.',
  vihw1x:
    'Usa el objetivo A con una noche y lee los dos números de «Periodo de rotación».',
  evxdod:
    '{0} ± {1} h. El periodo de la simulación es {2} h, que está a más de dos de estas sigmas. El ± sale de remuestrear las mediciones, lo que supone que son independientes; es un suelo para el error, no todo él, y una diferencia de dos errores así no es un fallo del método.',
  '13603qo':
    'Elige el objetivo B, mantén cinco noches y lee los dos números de «Periodo de rotación».',
  '18gzhlk':
    '{0} mag y a/b de al menos {1} (la verdad de la simulación, que se muestra si la pides, es {2}). La cota se cumple, pero dice poco: solo te dice que el cuerpo no es una esfera. Una amplitud pequeña es una restricción débil sobre la forma, y ninguna sobre lo aplanado que es el cuerpo.',
  s1zg42:
    'Elige el objetivo B y lee «Amplitud» y el número de «La razón de ejes a/b».',
  '8b8kma':
    '{0} h y {1} h, y el veredicto es ambiguo. El pico más fuerte es el primero, y es erróneo: el periodo de la simulación es {2} h. La fila de rotación llega a dar {3} ± {4} h. Muestrear una vez al día no distingue una frecuencia de esa misma frecuencia más o menos un ciclo al día, y una barra de error tan pequeña no significa nada cuando los periodos no se pueden distinguir.',
  une08d:
    'Usa el objetivo A y un punto por noche, y lee los dos periodos en «Los periodos en competencia».',
};
