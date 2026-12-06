// The words of the sandbox's measure kit that are fetched with it: a kept reading and the
// plot against time (js/sandboxReading.js, js/sandboxSeriesPanel.js), in Spanish.
export const ES_MEASUREKIT = {
  'keep.kept': 'Guardada: {what}, {value}',
  'keep.notNumber': 'No se guardó nada: {what} todavía no es un número.',
  'keep.unnamed': 'un cuerpo sin nombre',
  'keep.space': 'un punto del espacio',
  'keep.ruler.label': 'Regla: {a} a {b}',
  'keep.ruler.what': 'la distancia de {a} a {b}',
  'keep.protractor.label': 'Ángulo del transportador',
  'keep.protractor.what':
    'el ángulo en {v} entre las direcciones a {a} y a {b}',
  'keep.stopwatch.label': 'Cronómetro',
  'keep.stopwatch.on': 'Cronómetro en {body}',
  'keep.stopwatch.latched':
    'tiempo simulado entre pasos por el periastro de {body}',
  'keep.stopwatch.manual': 'tiempo simulado desde Marcar',
  'plot.title': 'Gráfica contra el tiempo',
  'plot.close': 'Cerrar la gráfica contra el tiempo',
  'plot.quantity': 'Magnitud',
  'plot.body': 'Cuerpo graficado',
  'plot.relative': 'Respecto a',
  'plot.relative.auto': 'su primario, {name}',
  'plot.relative.noPrimary': 'su primario (ninguno: elige un cuerpo)',
  'plot.q.separation': 'Separación',
  'plot.q.speed': 'Velocidad relativa',
  'plot.q.a': 'Semieje mayor (dos cuerpos)',
  'plot.q.e': 'Excentricidad (dos cuerpos)',
  'plot.q.energy': 'Energía del par',
  'plot.c.sep': 'Separación',
  'plot.c.speed': 'Velocidad relativa',
  'plot.c.a': 'Semieje mayor',
  'plot.c.e': 'Excentricidad',
  'plot.c.ke': 'Energía cinética',
  'plot.c.pe': 'Energía potencial',
  'plot.c.total': 'Energía total',
  'plot.col.time': 'Tiempo (d)',
  'plot.rule':
    'Un punto cada {interval} de tiempo simulado, {n} puntos que cubren {horizon} desde que empezó la gráfica, como máximo {max}. Los puntos los marcan los pasos de la simulación, no los fotogramas.',
  'plot.rule.none':
    'La gráfica empieza con el próximo paso de la simulación: un punto por paso al principio, como máximo {max} puntos; luego se descarta un punto de cada dos a medida que crece.',
  'plot.none':
    'Selecciona un cuerpo, con un clic o con la tecla O, para graficarlo contra el tiempo.',
  'plot.noReference':
    'Este cuerpo no tiene primario. Elige un cuerpo respecto al cual graficarlo.',
  'plot.wait':
    'Esperando a que corra la simulación. Pulsa Reproducir o avanza un paso.',
  'plot.points': '{n} puntos',
  'plot.canvasLabel':
    'Gráfica de {what} contra el tiempo simulado, {n} puntos. La tabla de debajo tiene los mismos números.',
  'plot.described':
    '{n} puntos, tiempo simulado de {lo} a {hi} días. La tabla tiene cada valor.',
  'plot.read': 'Punto {n}: {xl} {x}, {yl} {y}',
  'plot.row': 'Punto',
  'plot.missing': 'sin dato',
  'plot.table': 'Tabla de los valores graficados',
  'plot.tableCaption': 'Valores graficados de {what}: {n} puntos',
  'plot.run': 'Seleccionar un tramo de filas',
  'plot.update': 'Actualizar',
  'plot.held':
    'La vista se mantiene mientras la lees. {n} puntos más recientes: pulsa Actualizar.',
  'plot.keepPoint': 'Guardar lectura: punto elegido',
  'plot.replay': 'Reproducir desde aquí',
  'plot.link.gone':
    'Ese instante es anterior a los fotogramas grabados, así que la escena no puede mostrarlo. La tabla sigue teniendo el valor.',
  'plot.link.parked':
    'La escena muestra el momento más cercano a {time}. Vuelve al presente, o reproduce, desde la barra de transporte; no se descartó nada posterior.',
  'plot.keep.label': '{q}, {body}',
  'plot.keep.what':
    '{body} respecto a {ref}, en t = {time}, tomado de la gráfica',
  'plot.keep.mean': 'Media de {q}, {body}',
  'plot.keep.span': '{n} puntos de t = {from} a {to}',
  'plot.span': 'Media en un intervalo',
  'plot.span.from': 'Desde (d)',
  'plot.span.to': 'Hasta (d)',
  'plot.span.keep': 'Guardar lectura: media',
  'plot.span.pick': 'Elige dos filas de la tabla, o escribe los dos tiempos.',
  'plot.span.few': 'Hay menos de dos puntos entre esos tiempos.',
  'plot.span.result':
    'Media {mean} {unit}, error estándar {se}, con {n} puntos.',
  'plot.span.clip': 'El intervalo se recortó a los datos.',
  'plot.span.note':
    'El error estándar es la dispersión de los puntos, no una incertidumbre de medida.',
};
