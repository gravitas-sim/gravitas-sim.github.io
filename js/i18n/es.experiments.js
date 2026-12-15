// =============================================================================
// The experiment runner, in Spanish
// -----------------------------------------------------------------------------
// Every id in ./en.experiments.js, translated. js/experiments/i18n.js reads
// the pair and nothing else.
// =============================================================================

export const ES_EXPERIMENTS = {
  'exp.doc.title': 'Ejecutor de experimentos | Gravitas',
  'exp.title': 'Ejecutar un experimento',
  'exp.intro':
    'Varía un ajuste de laboratorio a lo largo de un intervalo, ejecuta cada valor con varias semillas y observa qué cambió. Cada ensayo se ejecuta en un proceso de fondo propio, varios a la vez, así que la página sigue respondiendo; no se envía nada a ninguna parte. Antes de ejecutar nada, se construye un ensayo y se estima el coste del experimento completo en este dispositivo, y un experimento demasiado grande para él se rechaza explicando por qué.',

  'exp.what.title': 'Qué ejecutar',
  'exp.what.scenario': 'Escenario',
  'exp.what.param': 'Ajuste que se varía',
  'exp.values.title': 'Valores',
  'exp.values.from': 'Desde',
  'exp.values.to': 'Hasta',
  'exp.values.count': 'Cuántos valores',
  'exp.values.range': 'Permitido de {min} a {max}{exclude}.',
  'exp.values.exclude':
    ', salvo de {from} a {to}, donde la sonda choca con el planeta',
  'exp.values.spacing': 'Espaciado',
  'exp.values.even': 'Regular',
  'exp.values.random': 'Al azar',
  'exp.second.title': 'Un segundo ajuste',
  'exp.second.param': 'Variar también',
  'exp.second.none': 'Nada más',
  'exp.runs.step': 'Paso de integración',
  'exp.analysis.title': 'Analizar: incertidumbre, sensibilidad, distribución',
  'exp.runs.title': 'Semillas y duración',
  'exp.runs.seeds': 'Semillas por valor',
  'exp.runs.seedBase': 'Nombre de la semilla',
  'exp.runs.seedHint':
    'Cada valor se ejecuta una vez por semilla. En estos escenarios de laboratorio la semilla no cambia nada de la configuración, así que más semillas confirman que la respuesta se repite; no añaden dispersión.',
  'exp.runs.duration': 'Tiempo simulado por ensayo',
  'exp.measure.title': 'Qué medir',
  'exp.measure.metric': 'Medida',

  'exp.question.binary-planet-lab':
    '¿Hasta qué distancia de la estrella A puede empezar un planeta y seguir con ella?',
  'exp.question.circumbinary-planet-lab':
    '¿A qué distancia por fuera del par de estrellas debe empezar un planeta para seguir orbitando a las dos?',
  'exp.question.gravity-assist-lab':
    '¿Cuánto depende la rapidez de una sonda del lado por el que pasa de un planeta y de lo cerca que pasa?',
  'exp.question.gravity-assist-heliocentric':
    '¿Un paso cercano sigue cambiando la rapidez de una sonda cuando también tira de ella una estrella?',
  'exp.look.binary-planet-lab':
    'La primera ejecución: ocho órbitas iniciales de 0,05 a 0,4 separaciones estelares, una semilla. Lee la distancia media a la estrella A y busca valores muy por encima del resto: esos planetas no se quedaron.',
  'exp.look.circumbinary-planet-lab':
    'La primera ejecución: siete órbitas iniciales de 2 a 5 separaciones estelares, una semilla, unas dos órbitas cada una. Lee la distancia media a la estrella A frente a la órbita inicial y busca los valores que se salen de la línea regular.',
  'exp.look.gravity-assist-lab':
    'La primera ejecución: ocho parámetros de impacto de −90 a 90, una semilla; el signo es el lado del planeta por el que pasa la sonda. Lee la rapidez media de la sonda durante toda la ejecución, que es un promedio y no su rapidez después del paso.',
  'exp.look.gravity-assist-heliocentric':
    'La primera ejecución: siete parámetros de impacto de 10 a 40, de un solo lado, una semilla. Lee la rapidez media de la sonda durante toda la ejecución, medida con la estrella en reposo, que es un promedio y no su rapidez después del paso.',
  'exp.first.use': 'Usar la primera ejecución',
  'exp.expect.title': 'Antes de ejecutar',
  'exp.expect.label': '¿Qué esperas? (opcional)',
  'exp.expect.hint':
    'Una frase sobre lo que crees que mostrará la tabla. Se guarda en el archivo de resultado que descargas, y en ningún otro sitio.',

  'exp.guide.title': 'Barrido guiado: ¿una estrella cambia un sobrevuelo?',
  'exp.guide.s1':
    'Predice. En «¿Qué esperas?», escribe si el efecto del planeta sobre la rapidez de la sonda crece a medida que el paso se estrecha (un parámetro de impacto menor) cuando también tira una estrella.',
  'exp.guide.s2':
    'Barre. Pulsa «Usar la primera ejecución» y luego Ejecutar. Hace siete pasos, con parámetros de impacto de 10 a 40, y anota la rapidez media de la sonda en cada uno.',
  'exp.guide.s3':
    'Comprueba el paso. Pon «Paso de integración» en 1/120 s y pulsa Ejecutar otra vez. Compara las dos tablas valor por valor.',
  'exp.guide.q': '¿Qué concluyes de las dos tablas?',
  'exp.guide.o1':
    'Las rapideces medias casi no se movieron al reducir el paso a la mitad, así que es poco probable que el error numérico del paso explique cómo dependen del paso por el planeta.',
  'exp.guide.o2':
    'Las rapideces medias cambiaron mucho al reducir el paso a la mitad, así que el patrón es numérico.',
  'exp.guide.o3':
    'El paso no puede importar, porque el motor no integra por pasos.',
  'exp.guide.o4':
    'Las dos tablas coinciden, así que el parámetro de impacto no afecta a la sonda.',
  'exp.guide.f1':
    'Sí. Un error numérico se reduciría con un paso menor, y estos no se movieron. El residuo que mide la investigación sobre la asistencia gravitatoria en el sobrevuelo heliocéntrico se comporta igual: es un efecto real del tirón de la estrella sobre un planeta que a su vez gira en una curva, no un error del tamaño del paso. Esta página no mide la deflexión, así que ese residuo se lee en la investigación.',
  'exp.guide.f2':
    'Mira otra vez: compara las dos tablas fila por fila. Si coinciden en varias cifras, reducir el paso no cambió el resultado.',
  'exp.guide.f3':
    'El motor sí integra por pasos; el ajuste Paso de integración es su tamaño.',
  'exp.guide.f4':
    'Compara hacia abajo dentro de una tabla, no entre las dos: cada tabla sí cambia con el parámetro de impacto. Las dos tablas son para dos tamaños de paso.',

  'exp.scenario.binary-planet-lab': 'Laboratorio de planeta en binaria',
  'exp.scenario.circumbinary-planet-lab':
    'Laboratorio de planeta circumbinario',
  'exp.scenario.gravity-assist-lab': 'Laboratorio de asistencia gravitatoria',
  'exp.scenario.gravity-assist-heliocentric':
    'Asistencia gravitatoria: heliocéntrica',
  'exp.param.binary_lab_planet_a':
    'Tamaño de la órbita del planeta (separaciones estelares)',
  'exp.param.assist_impact_parameter':
    'Parámetro de impacto (unidades de simulación)',
  'exp.param.assist_v_infinity':
    'Velocidad de aproximación (unidades de simulación)',
  'exp.metric.distance_to_primary': 'Distancia media a la primaria',
  'exp.metric.orbital_period': 'Período orbital',
  'exp.metric.closest_approach': 'Máximo acercamiento',
  'exp.metric.speed': 'Rapidez media',
  'exp.metric.separation': 'Separación media',
  'exp.metric.total_energy': 'Energía total al final',
  'exp.metric.angular_momentum': 'Momento angular al final',
  'exp.metric.energy_drift': 'Deriva de la energía al final',
  'exp.metric.angular_drift': 'Deriva del momento angular al final',

  'exp.device.low-end':
    'Este dispositivo se considera modesto: {cores} núcleos. Los experimentos usan como máximo {realms} procesos y pueden durar hasta {minutes} minutos.',
  'exp.device.desktop':
    'Este dispositivo se considera de escritorio: {cores} núcleos. Los experimentos usan hasta {realms} procesos y pueden durar hasta {minutes} minutos.',
  'exp.plan.pending': 'Estimando el coste del experimento…',
  'exp.plan.timeout':
    'Construir un ensayo para estimar el coste tardó demasiado.',
  'exp.plan.failed':
    'No se pudo construir un ensayo, así que no se puede estimar el coste.',
  'exp.invalid':
    'No es un experimento que esta página pueda ejecutar: {path} {message}.',
  'exp.estimate':
    '{trials} ensayos de {bodies} cuerpos y {steps} pasos cada uno: unos {seconds} s aquí, en {realms} procesos, medido en este dispositivo.',
  'exp.estimate.untimed':
    '{trials} ensayos de {bodies} cuerpos y {steps} pasos cada uno: unos {seconds} s en {realms} procesos. El reloj de este dispositivo es demasiado grueso para medir un ensayo, así que el cálculo es una estimación prudente.',
  'exp.refuse.tooManyTrials':
    '{trials} ensayos son más de los que este dispositivo ejecuta en un experimento (como máximo {max}).',
  'exp.refuse.tooLong':
    'Tardaría unos {seconds} segundos, más que el límite de {max} de este dispositivo.',
  'exp.refuse.trialTooLong':
    'Un ensayo tardaría unos {seconds} segundos, demasiado cerca del límite de {max} segundos por ensayo.',
  'exp.refuse.tooMuchData':
    'Sus resultados ocuparían unos {mb} MB, más que el límite de {max} MB.',
  'exp.refuse.tooManySamples':
    'Guarda {samples} muestras por ensayo; este dispositivo guarda como máximo {max}.',
  'exp.refuse.wouldBeCapped':
    'Cada ensayo llegaría al límite de muestras tras {reachable} de sus {duration} unidades de tiempo, y un ensayo interrumpido queda fuera de todos los promedios. Acorta los ensayos a {reachable} unidades o menos.',
  'exp.refuse.tooMuchMemory':
    'Ocuparía unos {mb} MB a la vez, más que el límite de {max} MB de este dispositivo.',
  'exp.refuse.tooManyRealms':
    'Pide {realms} procesos; este dispositivo ejecuta como máximo {max}.',

  'exp.run': 'Ejecutar',
  'exp.cancel': 'Cancelar',
  'exp.resume': 'Reanudar ({done} de {total} hechos)',
  'exp.canceled': 'Cancelado desde la página.',
  'exp.progress.label': 'Progreso',
  'exp.progress': '{done} de {total} ensayos terminados; {running} en curso.',
  'exp.done.complete':
    'Terminado: {ok} de {total} ensayos dieron una medida, en {seconds} s.',
  'exp.done.partial':
    'Detenido antes de tiempo: {reason} {ok} de {total} ensayos dieron una medida. Lo terminado se conserva, y Reanudar ejecuta el resto.',
  'exp.done.canceled':
    'Cancelado. {ok} de {total} ensayos dieron una medida antes de detenerse. Lo terminado se conserva, y Reanudar ejecuta el resto.',
  'exp.checkpoint.skipped':
    'Los resultados eran demasiado grandes para guardarlos en este navegador, así que esta ejecución no se puede reanudar.',
  'exp.noWorkers':
    'Este navegador no puede ejecutar procesos de fondo, así que aquí no se pueden ejecutar experimentos.',

  'exp.results.title': 'Resultados',
  'exp.results.empty':
    'Aún no hay resultados. Arriba hay una primera ejecución preparada: pulsa Ejecutar, o cámbiala antes. El gráfico, la tabla y las descargas aparecen aquí.',
  'exp.plot.label':
    '{metric} frente a {param}: {ok} ensayos con medida, {failed} sin ella. La tabla de abajo tiene los mismos números.',
  'exp.plot.log': '(escala logarítmica)',
  'exp.plot.caption':
    'Cada punto es un ensayo; la línea une la media de cada valor; una cruz sobre el eje es un ensayo sin medida.',
  'exp.summary.caption':
    '{metric} ({unit}) en cada valor, con {seeds} semilla(s)',
  'exp.summary.value': 'Valor',
  'exp.summary.mean': 'Media',
  'exp.summary.min': 'Mínimo',
  'exp.summary.max': 'Máximo',
  'exp.summary.spread': 'Dispersión (d. e.)',
  'exp.summary.n': 'Ensayos usados',
  'exp.summary.left': 'Excluidos',
  'exp.trials.caption': 'Todos los ensayos, en el orden en que se planificaron',
  'exp.trials.index': 'Ensayo',
  'exp.trials.value': 'Valor',
  'exp.trials.seed': 'Semilla',
  'exp.trials.status': 'Resultado',
  'exp.trials.result': 'Medida',
  'exp.trials.steps': 'Pasos',
  'exp.trials.wall': 'Tiempo (ms)',
  'exp.mine.save': 'Guardar en Mi trabajo',
  'exp.mine.saved':
    'Guardado en Mi trabajo: el manifiesto, el motor y todos los ensayos.',
  'exp.mine.slim':
    'Guardado en Mi trabajo sin los ensayos (son demasiados para guardarlos aquí). Descarga el archivo del resultado para tenerlos.',
  'exp.mine.failed':
    'Este navegador no lo guardó. Libera espacio o descarga el resultado.',
  'exp.download.json': 'Descargar el resultado (JSON)',
  'exp.download.csv': 'Descargar los ensayos (CSV)',
  'exp.manifest.title': 'El experimento como archivo',

  'exp.status.ok': 'medido',
  'exp.status.buildFailed': 'no se construyó',
  'exp.status.bodiesMissing': 'faltan cuerpos',
  'exp.status.notFinite': 'sin valor finito',
  'exp.status.lostBody': 'se perdió un cuerpo',
  'exp.status.canceled': 'cancelado',
  'exp.status.stalled': 'detenido',
  'exp.status.capped': 'límite de muestras alcanzado',
  'exp.status.timeout': 'se agotó el tiempo',
  'exp.status.corrupt': 'respuesta ilegible',
  'exp.status.workerFailed': 'falló el proceso',
  'exp.status.resourceLimit': 'resultado demasiado grande',

  'exp.check.title': 'Comprobar un resultado guardado',
  'exp.check.hint':
    'Pega un archivo de resultado que haya guardado esta página, o un archivo de experimento, para ver si se puede reproducir aquí y, si no, por qué.',
  'exp.check.input': 'Resultado o experimento (JSON)',
  'exp.check.run': 'Comprobar',
  'exp.check.notJson': 'Eso no es JSON.',
  'exp.check.cannot': 'Esto no se puede leer aquí: {reason}.',
  'exp.check.manifest':
    'Un experimento que esta página puede leer. Notas: {notes}.',
  'exp.check.yes':
    'Reproducible aquí: el mismo experimento da los mismos números en esta versión. Notas: {notes}.',
  'exp.check.no': 'No es reproducible aquí, porque {reasons}.',
};
