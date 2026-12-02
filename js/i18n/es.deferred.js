// Messages that arrive with the chunk that needs them (registerMessages()); a catalog apart because one object cannot be code-split.
export const ES_DEFERRED = {
  'binaryRun.close.hint': 'Ocultar el panel de ejecución en binaria',
  'assist.close.hint': 'Ocultar el panel de asistencia gravitatoria',
  'rvfit.close.hint': 'Ocultar el espacio de análisis',
  'rvfit.period': 'Periodo',
  'rvfit.amplitude': 'Amplitud K',
  'rvfit.phase': 'Fase',
  'rvfit.gamma': 'Velocidad sistémica',
  'rvfit.minPeriod': 'Buscar desde',
  'rvfit.maxPeriod': 'hasta',
  'rvfit.snap': 'Mejor ajuste a este periodo',
  'rvfit.search': 'Buscar en este rango',
  'rvfit.reveal': 'Revelar la verdad de la simulación',
  'rvfit.status.none': 'Sin registro',
  'rvfit.status.tooFew': 'No hay medidas suficientes',
  'rvfit.status.points': '{used} medidas ajustadas, {dropped} excluidas',
  'rvfit.status.degraded':
    '(De esas, {n} se interpolaron entre fotogramas demasiado espaciados para resolver la curva, as\u00ed que quedan fuera del ajuste.)',
  'rvfit.status.unverified':
    '({n} se interpolaron con muy poco historial para estimar el error, que es desconocido y no peque\u00f1o. S\u00ed entran en el ajuste.)',
  'rvfit.noStats':
    'Este modelo no se puede evaluar con estas mediciones. Revisa el periodo.',
  'rvfit.tooFew':
    'Un modelo circular tiene cuatro parámetros, así que necesita al menos tres medidas utilizables y este registro tiene {n}.',
  'rvfit.chi2': '\u03c7\u00b2 reducida {reduced}, RMS de residuos {rms} m/s',
  'rvfit.noChi2':
    'RMS de residuos {rms} m/s. Sin \u03c7\u00b2 reducida, porque estas medidas no llevan incertidumbres utilizables y una \u03c7\u00b2 calculada con pesos inventados no significaría nada.',
  'rvfit.rivalsList':
    'Periodos que ajustan dentro de \u0394\u03c7\u00b2 = 1 del mejor: {list}. Nada en estos datos los distingue.',
  'rvfit.oneMinimum':
    'Un mínimo claro en el rango buscado. Eso dice algo sobre este rango y este muestreo, no es una detección.',
  'rvfit.structured':
    'Los residuos cambian de signo {runs} veces donde por azar se esperarían {expected}. Tienen una forma, así que al modelo circular le falta algo.',
  'rvfit.unstructured':
    'Los residuos cambian de signo {runs} veces frente a las {expected} esperadas por azar, que es lo que parece ruido disperso.',
  'rvfit.truth':
    'La simulación usó: periodo {period} d, K {K} m/s, velocidad sistémica {gamma} m/s.',
  'rvfit.noTruth':
    'Este registro no lleva sus parámetros generadores, así que no hay nada que revelar.',
  'rvfit.badBounds':
    'La búsqueda necesita un rango con un límite inferior positivo por debajo del superior.',
  'rvfit.noData': 'Toma primero un registro',
  'rvfit.noSearch':
    'Ejecuta una búsqueda acotada para ver la curva de \u03c7\u00b2',
  'rvfit.plot.time': 'medidas y modelo',
  'rvfit.plot.folded': 'plegado sobre el periodo de prueba',
  'rvfit.plot.residuals': 'residuos',
  'rvfit.plot.periodogram': '\u03c7\u00b2 frente al periodo',
  'rvfit.rivals': '{n} periodos ajustan más o menos igual de bien',
  'rvfit.hint':
    'Un modelo circular de un solo planeta: periodo, amplitud, fase y velocidad sistémica, y nada más. Cuando no ajusta, los residuos mostrarán una forma en vez de absorber el problema en un parámetro, que es la razón de mantener el modelo así de restrictivo. El punto más bajo del periodograma no es una respuesta: en datos poco muestreados varios periodos ajustan igual de bien de forma rutinaria, y los que lo hacen se listan debajo.',
  'assist.impact': 'Parámetro de impacto (+ por detrás, \u2212 por delante)',
  'assist.run': 'Lanzarla',
  'assist.flip': 'El otro lado',
  'assist.planetFrame': 'Sistema del planeta',
  'assist.side': 'Pasó',
  'assist.side.leading': 'por delante del planeta',
  'assist.side.trailing': 'por detrás del planeta',
  'assist.closest': 'Máximo acercamiento',
  'assist.closest.value': '{au} AU ({radii} radios planetarios)',
  'assist.deflection': 'Desviada',
  'assist.deflection.value':
    '{measured}\u00b0 (dos cuerpos: {predicted}\u00b0)',
  'assist.frame.planet': 'Respecto del planeta',
  'assist.frame.inertial': 'Respecto de todo lo demás',
  'assist.before': 'Antes',
  'assist.after': 'Después',
  'assist.change': 'Cambio',
  'assist.change.value': '{delta} km/s ({percent}%)',
  'assist.recoil': 'Lo que le costó al planeta',
  'assist.recoil.value': '{dv} mm/s, o {ratio} de su propia velocidad',
  'assist.ledger':
    'La nave ganó {probe} de momento lineal y el planeta perdió {planet}: el mismo número con un {mismatch}% de diferencia. No se creó nada; se transfirió.',
  'assist.maxDeltaV':
    'Ningún sobrevuelo de este planeta a esta velocidad de aproximación puede cambiar la velocidad más de {max} km/s, que es el doble de la velocidad de aproximación y exige una inversión completa.',
  'assist.status.idle': 'Sin empezar',
  'assist.status.inbound': 'Acercándose',
  'assist.status.outbound': 'Alejándose',
  'assist.status.done': 'Sobrevuelo terminado',
  'assist.status.lost': 'La nave no sobrevivió al paso',
  'assist.caveat.pending':
    'Hay una estrella presente, así que los números de la izquierda no coincidirán exactamente. Lo cerca que estén es la medida de la aproximación, y aparece aquí cuando termine el sobrevuelo.',
  'assist.caveat.helio':
    'La velocidad respecto del planeta cambió un {residual}% en este encuentro, y en la versión aislada no cambia nada en absoluto. Ese residuo es la aproximación: el planeta acelera, así que su sistema no es inercial, y la estrella también tira de la nave. Las lecturas se tomaron a {gate} AU, frente a un radio de Hill de {hill} AU: la distancia más allá de la cual lo que la nave orbita de verdad es la estrella y no el planeta. Esto es la aproximación de cónicas empalmadas, y es la que usan de verdad quienes diseñan misiones.',
  'assist.hint':
    'Las dos columnas describen el mismo encuentro en los mismos dos instantes. La de la izquierda no puede cambiar, porque en el sistema del propio planeta este no realiza trabajo sobre la nave. La de la derecha cambia porque se ha rotado un vector de longitud fija y luego se ha sumado a la velocidad del planeta. No se crea nada: el momento lineal pasa del planeta a la nave, y el retroceso del planeta es minúsculo porque es mucho más pesado. Con la estrella presente el balance solo se cumple de forma aproximada.',
  'assist.exp.cancel': 'Detener',
  'assist.exp.keep': 'Guardar en el cuaderno',
  'assist.exp.running': 'Paso {done} de {total}\u2026',
  'assist.exp.refused': 'No se inicio ({reason}).',
  'assist.ab.title': 'Los dos lados, guardados uno al lado del otro',
  'assist.ab.hint':
    'El mismo encuentro dos veces, con +40 y \u221240, reconstruido cada vez desde la misma configuracion de partida para que el signo del parametro de impacto sea la unica diferencia entre ellos.',
  'assist.ab.run': 'Ejecutar los dos pasos',
  'assist.ab.done': '{done} de 2 pasos medidos, {seconds}s.',
  'assist.ab.col.gaining': 'Por detras ({b})',
  'assist.ab.col.losing': 'Por delante ({b})',
  'assist.ab.row.side': 'Paso',
  'assist.ab.row.closest': 'Máximo acercamiento',
  'assist.ab.row.deflection': 'Desviacion',
  'assist.ab.row.relBefore': 'Sistema del planeta, antes',
  'assist.ab.row.relAfter': 'Sistema del planeta, despues',
  'assist.ab.row.inertBefore': 'Sistema inercial, antes',
  'assist.ab.row.inertAfter': 'Sistema inercial, despues',
  'assist.ab.row.speedChange': 'Cambio de rapidez',
  'assist.ab.row.deltaV': 'Cambio de velocidad',
  'assist.ab.row.encounter': 'Encuentro',
  'assist.encounter.complete': 'medido a la entrada y a la salida',
  'assist.encounter.incomplete': 'nunca volvio a salir: no medido',
  'assist.encounter.noBefore': 'empezo dentro del umbral: sin lectura previa',
  'assist.encounter.lost': 'la nave se perdio',
  'assist.encounter.notRun': 'no se ejecuto',
  'assist.ab.caveat.incomplete':
    '{n} de los dos pasos no produjo un encuentro completo ({which}), asi que nada de su columna es un antes y un despues.',
  'assist.ab.caveat.canceled':
    'Esto se detuvo antes de terminar, asi que los pasos que nunca se ejecutaron aparecen marcados como tales en lugar de omitirse.',
  'assist.ab.caveat.deltaV':
    'Los dos pasos cambiaron la velocidad en la misma cantidad hasta un {percent}%, giraron el mismo angulo hasta un {deflection}% y se acercaron igual hasta un {closest}%. Eso es la imagen especular haciendo lo que debe hacer una imagen especular.',
  'assist.ab.caveat.notMirrored':
    'Los cambios de RAPIDEZ no son simetricos y nunca iban a serlo: {gain} km/s ganados frente a {loss} km/s perdidos, una razon de {ratio}. La rapidez es la longitud de una suma vectorial, y sumar un vector de longitud fija con dos angulos distintos no alarga y acorta esa suma en la misma medida.',
  'assist.ab.caveat.recoil':
    'La nave tiene masa, asi que el planeta retrocedio {recoil} mm/s. Ese retroceso es {ratio} del propio cambio de velocidad de la nave, frente a una razon de masas de {mass}: los dos {agree}, que es la conservacion del momento escrita como una division.',
  'assist.ab.caveat.agree': 'coinciden con un error menor del uno por ciento',
  'assist.ab.caveat.disagree': 'no coinciden, lo que merece investigarse',
  'assist.ab.caveat.conserved':
    'Asi que \u00abel sistema del planeta\u00bb nombra dos sistemas, no uno: uno antes del encuentro y otro despues, separados por ese retroceso. Lo que sobrevive al cambio no es la rapidez de la nave, que depende del sistema, sino el momento lineal del conjunto (equilibrado hasta un {ledger}%) y la rapidez relativa al planeta (cambiada un {residual}%).',
  'assist.ab.caveat.held':
    'Fijo en los dos pasos: velocidad de aproximacion {vinf} km/s, lecturas tomadas a {gate} UA en ambos tramos, paso de integracion {step}, semilla {seed}.',
  'assist.sweep.title': 'Opcional: barrer lo cerca que pasa',
  'assist.sweep.hint':
    'Cinco pasos por el lado que gana, de 20 a 90, con la velocidad de aproximacion y todo lo demas fijo. Los cinco libran al planeta por al menos tres de sus radios.',
  'assist.sweep.run': 'Ejecutar el barrido',
  'assist.sweep.done': '{n} pasos, {seconds}s.',
  'assist.sweep.col.b': 'Parámetro de impacto',
  'assist.sweep.col.deflection': 'Desviacion',
  'assist.sweep.col.speedChange': 'Cambio de rapidez',
  'assist.sweep.col.closest': 'Máximo acercamiento',
  'assist.sweep.col.encounter': 'Encuentro',
  'assist.sweep.plot.turn': 'giro (\u00b0)',
  'assist.sweep.plot.gain': 'cambio de rapidez (km/s)',
  'assist.sweep.plot.axis': 'Parámetro de impacto',
  'assist.sweep.caveat.incomplete':
    '{n} de los pasos no produjo un encuentro completo ({which}) y quedan fuera de la grafica en lugar de dibujarse en un valor que nunca midieron.',
  'assist.sweep.caveat.sameTrial':
    'En estos {n} pasos, el giro mayor y la mayor ganancia de rapidez son el mismo paso, en {b}.',
  'assist.sweep.caveat.differentTrials':
    'El giro mayor fue en {turned} y la mayor ganancia de rapidez en {gained}. No son el mismo paso.',
  'assist.sweep.caveat.notALaw':
    'Ninguna de las dos respuestas es una regla. Girar la velocidad relativa solo ayuda mientras se la lleva hacia la direccion en que se mueve el planeta; girala mas alla y la ganancia vuelve a caer. En este laboratorio ese giro optimo ronda los 131\u00b0 y el paso mas cercano que el planeta sobrevive alcanza unos 97\u00b0, asi que el barrido nunca llega al otro lado de la loma.',
  'assist.sweep.caveat.held':
    'Fijo en todos los pasos: velocidad de aproximacion {vinf} km/s, paso de integracion {step}, semilla {seed}. Solo cambio el parametro de impacto.',
  'bench.chaos.title': 'El par controlado de la investigación',
  'bench.chaos.hint':
    'Prepara la comparacion y ejecuta los dos brazos sobre el mismo tramo de tiempo simulado: capturar, Ejecucion A, volver al inicio, el empujon, Ejecucion B. Todo lo que hace es lo que habrias hecho a mano, en el mismo orden.',
  'bench.chaos.run': 'Preparar y ejecutar los dos',
  'bench.chaos.runSame': 'Ejecutarlo dos veces, sin cambios',
  'bench.chaos.changedNothing':
    'No se cambio nada entre las ejecuciones: este es el control de reproducibilidad, y la separacion que informa es lo que hace el motor con la misma entrada.',
  'bench.chaos.cancel': 'Detener',
  'bench.chaos.control': 'Control numerico',
  'bench.chaos.control.finerStep': 'la mitad del paso maximo',
  'bench.chaos.control.altIntegrator': 'otro integrador',
  'bench.chaos.runControl': 'Repetir como control',
  'bench.chaos.name.binary': 'Par de control binario',
  'bench.chaos.name.triple': 'Par de tres cuerpos',
  'bench.chaos.wrongScenario':
    'Esto es para los dos escenarios de la investigación del caos. Carga el Par Binario o el Laboratorio de Sensibilidad de Tres Cuerpos.',
  'bench.chaos.benchBusy':
    'El banco tiene \u00ab{name}\u00bb con ejecuciones grabadas. Guardalo o captura un inicio nuevo antes de ejecutar esto, para no perder nada tuyo.',
  'bench.chaos.running': 'Grabando la ejecucion {arm}\u2026',
  'bench.chaos.changed':
    'Lo que cambio entre las ejecuciones: {body} se movio {km} km a lo largo de {axis}, y nada mas.',
  'bench.chaos.settingsChanged':
    'Ajustes que tambien difieren entre las ejecuciones: {keys}. Eso es mas de una variable, y la comparacion no puede separarlas.',
  'bench.chaos.settingsSame':
    'Ningun ajuste difiere entre las dos ejecuciones, asi que el empujon es la unica diferencia.',
  'bench.chaos.intervals':
    'La ejecucion A cubrio {a} segundos simulados y la B {b}, frente a los {asked} pedidos. El ajuste usa su solape.',
  'bench.chaos.steps':
    'Paso medido: {mean} de media, de {min} a {max}, en {n} pasos, con {integrator}. Medido y no tomado de los ajustes, porque el motor divide cada fotograma en un numero maximo de subpasos y cual de los dos limites manda depende del escenario.',
  'bench.chaos.exponential':
    'Exponencial: tiempo de e-plegado {tau} segundos simulados, r\u00b2 {r2}, ajustado entre {from} y {to}.',
  'bench.chaos.resolved':
    'Resuelto: {n} controles que de verdad lo calcularon de otra manera coinciden en un {spread}%.',
  'bench.chaos.unresolved.need-two-estimates':
    'Todavia no resuelto: hacen falta dos repeticiones que calculen la respuesta de otra manera, y hay {n} hasta ahora. Hasta entonces la divergencia es un numero que produjo este integrador.',
  'bench.chaos.unresolved.controlsIneffective':
    'No resuelto: las repeticiones no cambiaron de verdad la aritmetica -el paso medido y el integrador salieron iguales-, asi que coinciden con el original por un motivo que no vale nada.',
  'bench.chaos.unresolved.behavior-changed':
    'NO RESUELTO: las repeticiones ni siquiera coincidieron en que tipo de crecimiento es este. El informe honesto es que esta medida no esta resuelta numericamente, no un numero menor.',
  'bench.chaos.unresolved.timescale-moved':
    'NO RESUELTO: los tiempos de e-plegado abarcan un {spread}%, mas de lo que el refinamiento deberia mover una respuesta fisica. El informe honesto es que esta medida no esta resuelta numericamente.',
  'bench.chaos.canceled':
    'Esto se detuvo antes de terminar, asi que al menos un brazo es mas corto de lo que se le pidio.',
  'cr3bp.pair.title': 'Dos direcciones, una misma region accesible',
  'cr3bp.pair.hint':
    'El mismo trazador, en el mismo sitio, a la misma rapidez en el sistema rotante, lanzado en dos direcciones. Misma constante de Jacobi, mismo cuello abierto, todo lo demas fijo. Dos periodos binarios cada uno.',
  'cr3bp.pair.run': 'Ejecutar las dos direcciones',
  'cr3bp.pair.cancel': 'Detener',
  'cr3bp.pair.keep': 'Guardar en el cuaderno',
  'cr3bp.pair.invalid':
    'Esto necesita un problema restringido de tres cuerpos valido con un trazador dentro.',
  'cr3bp.pair.benchBusy':
    'El banco tiene \u00ab{name}\u00bb con ejecuciones grabadas. Guardalo o captura un inicio nuevo primero, para no perder nada tuyo.',
  'cr3bp.pair.reset':
    'Trazador devuelto a ({x}, {y}) en reposo en el sistema rotante, para que las dos direcciones empiecen desde el mismo sitio declarado.',
  'cr3bp.pair.running': 'Ejecutando la direccion {done} de 2\u2026',
  'cr3bp.pair.done':
    'Las dos direcciones, {periods} periodos binarios cada una.',
  'cr3bp.pair.col.a': 'A ({deg}\u00b0)',
  'cr3bp.pair.col.b': 'B ({deg}\u00b0)',
  'cr3bp.pair.row.start': 'Empezo en',
  'cr3bp.pair.row.speed': 'Rapidez en el sistema rotante',
  'cr3bp.pair.row.direction': 'Direccion',
  'cr3bp.pair.row.jacobi': 'Constante de Jacobi',
  'cr3bp.pair.row.neck': 'Cuello de L1',
  'cr3bp.pair.row.crossed': '\u00bfLo cruzo?',
  'cr3bp.pair.row.closest': 'Lo mas cerca que estuvo de L1',
  'cr3bp.pair.row.reach': 'x alcanzada',
  'cr3bp.pair.row.watched': 'Observado',
  'cr3bp.pair.row.step': 'Paso medido',
  'cr3bp.pair.open': 'abierto',
  'cr3bp.pair.closed': 'cerrado',
  'cr3bp.pair.crossedAt': 'si, tras {t} periodos',
  'cr3bp.pair.notCrossed': 'no durante esta ejecucion',
  'cr3bp.pair.whole': 'toda la ventana',
  'cr3bp.pair.short': 'cortado antes',
  'cr3bp.pair.caveat.controlled':
    'Los dos brazos tuvieron la misma constante de Jacobi con un error de {d} y el mismo cuello abierto, asi que tenian permitido estar exactamente en los mismos sitios.',
  'cr3bp.pair.caveat.missingArm':
    'Uno de los dos brazos no se ejecuto, asi que no hay nada que comparar.',
  'cr3bp.pair.caveat.constantsDiffer':
    'Los dos brazos no salieron con la misma constante de Jacobi, asi que no tenian permitidos los mismos sitios y nada de lo de abajo es evidencia sobre trayectorias.',
  'cr3bp.pair.caveat.neckClosed':
    'El cuello de L1 no estaba abierto para los dos brazos, asi que \u00abno paso\u00bb es una afirmacion sobre un muro y no sobre un camino.',
  'cr3bp.pair.caveat.exteriorOpen':
    'El cuello de L2 tambien estaba abierto, asi que el trazador no estaba confinado a las regiones de las dos estrellas y \u00abno uso el cuello de L1\u00bb habla de un hueco entre varios.',
  'cr3bp.pair.caveat.canceled':
    'Esto se detuvo antes de terminar, asi que al menos un brazo se observo menos de la ventana completa.',
  'cr3bp.pair.caveat.window':
    'Todo esto se refiere a {periods} periodos binarios. Un camino que no uso el cuello en ese tiempo puede usarlo en el siguiente.',
  'cr3bp.pair.conclusion.notControlled':
    'El control fallo, asi que de estas dos ejecuciones no se sigue ninguna conclusion sobre caminos.',
  'cr3bp.pair.conclusion.windowIncomplete':
    'Al menos un brazo se corto antes, asi que no es que no cruzara: no se observo lo suficiente para decirlo.',
  'cr3bp.pair.conclusion.sameRegionDifferentPaths':
    'Misma region accesible, caminos distintos: que es justo la cuestion. Donde tenia PERMITIDO ir el trazador era identico en los dos brazos por construccion, y a donde FUE no lo era.',
  'cr3bp.pair.conclusion.sameRegionSimilarPaths':
    'Estos dos salieron parecidos, y eso vale: el diagrama no prohibe que dos direcciones se comporten igual, ni tampoco lo exige. Nada de aqui dice que los caminos tuvieran que coincidir.',
  'binaryRun.planetA': 'Inicio del planeta (a / a_binaria)',
  'binaryRun.periods': 'Periodos binarios a integrar',
  'binaryRun.timestep': 'Paso de integración',
  'binaryRun.start': 'Ejecutar',
  'binaryRun.halve': 'Repetir con la mitad del paso',
  'binaryRun.progress': 'Integrado',
  'binaryRun.progress.value':
    '{done} de {asked} periodos binarios, {steps} pasos',
  'binaryRun.drift': 'Deriva de energía',
  'binaryRun.step': 'Paso realmente usado',
  'binaryRun.step.varied': '{mean} de media, {max} el mayor',
  'binaryRun.encounters': 'Encuentros cercanos',
  'binaryRun.closest': 'Máximo acercamiento a la otra estrella',
  'binaryRun.farthest': 'Distancia máxima alcanzada',
  'binaryRun.orbit': 'Órbita actual del planeta',
  'binaryRun.orbit.value': 'a = {a} separaciones, e = {e}',
  'binaryRun.orbit.open': 'e = {e}, órbita abierta: ya no se cierra',
  'binaryRun.maxEcc': 'Excentricidad máxima alcanzada',
  'binaryRun.status.idle': 'Sin empezar',
  'binaryRun.status.running': 'En marcha',
  'binaryRun.status.finished': 'Terminada',
  'binaryRun.outcome.notStarted':
    'Fija un radio inicial y un número de periodos binarios, y ejecuta.',
  'binaryRun.outcome.running':
    'En marcha: {periods} de {asked} periodos binarios.',
  'binaryRun.outcome.survived':
    'El planeta sobrevivió a esta integración de {periods} periodos binarios. Eso dice algo sobre esta ejecución y no sobre el futuro: aquí la inestabilidad suele ser lenta, y el estudio publicado con el que se compara integró diez mil periodos binarios.',
  'binaryRun.outcome.ejected':
    'El planeta fue expulsado tras {periods} periodos binarios. Acabó desligado de ambas estrellas y a más de diez separaciones binarias, así que se está marchando y no está en una órbita ancha.',
  'binaryRun.outcome.collided':
    'El planeta chocó con una estrella tras {periods} periodos binarios. Aquí las estrellas miden en el modelo unas diez veces su tamaño real y se dibujan de ese tamaño, y hay colisión cuando el planeta llega a menos del radio del modelo de la estrella más el suyo, así que léelo como "pasó a menos de unas 0,06 AU de una estrella" y no como un impacto medido.',
  'binaryRun.outcome.unreliable':
    'Esta ejecución no es creíble. La energía cambió un {drift}%, por encima del filtro del {limit}%, lo que significa que el paso dejó de resolver algo de lo que depende el resultado: casi siempre un acercamiento. Lo que le pasó al planeta a partir de ahí es cosa de la aritmética. Repítela con la mitad del paso.',
  'binaryRun.outcome.vanished':
    'El planeta salió de la simulación sin quedar registrado como colisión. No hay ninguna afirmación física que hacer sobre eso; vuelve a empezar la ejecución.',
  'binaryRun.boundary.inside':
    'Holman y Wiegert sitúan el radio crítico para esta razón de masas y esta excentricidad en {critical} separaciones binarias; este planeta empezó en {a}, del lado que sobrevive.',
  'binaryRun.boundary.outside':
    'Holman y Wiegert sitúan el radio crítico para esta razón de masas y esta excentricidad en {critical} separaciones binarias; este planeta empezó en {a}, del lado que se desestabiliza.',
  'binaryRun.boundary.tooClose':
    'Este planeta empezó en {a} separaciones binarias y Holman y Wiegert sitúan el radio crítico en {critical}. Eso cae dentro de la propia incertidumbre del ajuste, así que no predice nada en ningún sentido.',
  'binaryRun.boundary.extrapolated':
    'Estos valores quedan fuera del rango sobre el que se hizo el ajuste, así que esa cifra es una extrapolación.',
  'binaryRun.boundary.source':
    'Fuente: Holman y Wiegert 1999, AJ 117, 621. El ajuste supone un planeta sin masa, coplanario y prógrado con la binaria, que empieza en órbita circular, y define la supervivencia como durar 10\u2074 periodos binarios. Es un ajuste a dónde está la transición la mayor parte de las veces, y el artículo describe islas de inestabilidad por dentro y de estabilidad por fuera.',
  'binaryRun.hint':
    'Un resultado de aquí describe esta integración y nada más. En estos sistemas la inestabilidad suele ser lenta: un planeta puede girar tranquilo durante cientos de periodos binarios antes de que su órbita se vaya del sistema, así que "sobrevivió" habla de la ejecución que hiciste, no del futuro. La deriva de energía es un filtro y no un certificado: la prueba que zanja un resultado es repetir la ejecución con la mitad del paso y obtener la misma respuesta.',
  'exoW.readout.depthOverNoise': 'Profundidad sobre ruido',
  'exoW.readout.totalNoise': 'Ruido total sobre la profundidad',
  'exoW.readout.photonAfterAveraging': 'Ruido de fotones, tras promediar',
  'exoW.readout.correlatedAfterTransits':
    'T\u00e9rmino intratr\u00e1nsito, tras {n} tr\u00e1nsitos',
  'exoW.readout.persistentFloor':
    'Suelo persistente (nunca promedia a la baja)',
  'exoW.readout.inTransitHours': 'Horas pasadas en tránsito',
  'exoW.readout.ceiling': 'Lo mejor posible, observando infinitamente',
  'exoW.whatSwampsATransit': 'Contra qué compite un tránsito',
  'exoW.whatSwampsATransit.note':
    'El ruido de fotones se da por hora y se promedia a lo largo de todo el tiempo en tránsito. Los otros dos están correlacionados en la escala de tiempo de un tránsito y no se promedian en absoluto.',
  'exoW.transitDepth': 'Profundidad del tránsito',
  'exoW.whitePerHour': 'Ruido blanco, \u03c3 de un bin de 1 hora',
  'exoW.correlatedWithinTransit':
    'Correlacionado dentro de un tr\u00e1nsito, independiente entre ellos',
  'exoW.persistentFloor': 'Coherente en toda la campa\u00f1a',
  'exoW.transitDuration': 'Duración del tránsito',
  'exoW.transitsObserved': 'Tránsitos observados',
  'exoW.ppmAxis': 'partes por millón',
  'exoW.depthMarker': 'profundidad',
  'exoW.depthOverNoise': 'profundidad / ruido = {ratio}',
  'exoW.noise.photon': 'fotones',
  'exoW.noise.correlated': 'correlado',
  'exoW.noise.floor': 'suelo sistemático',
  'exoW.noise.total': 'total',
  'exoW.preset.hotJupiterKepler': 'Júpiter caliente, Kepler',
  'exoW.preset.hotJupiterKepler.note':
    'Un Júpiter caliente tipo HAT-P-7 b: 6.400 ppm de profundidad, un tránsito de cuatro horas y seiscientos de ellos en cuatro años desde una plataforma estable por encima de la atmósfera. El extremo fácil del problema.',
  'exoW.preset.sameFromTheGround': 'El mismo planeta, desde tierra',
  'exoW.preset.sameFromTheGround.note':
    'El mismo planeta y la misma profundidad, a través del aire. El centelleo y las tendencias con la masa de aire están correlacionados justo en la escala de tiempo de un tránsito, así que fijan un suelo que más noches no pueden bajar.',
  'exoW.preset.superEarthTess': 'Supertierra, TESS',
  'exoW.preset.superEarthTess.note':
    'Pi Mensae c: el doble del radio terrestre alrededor de una estrella visible a simple vista, 290 ppm. Una detección real de TESS, y no precisamente cómoda.',
  'exoW.preset.rockyTess': 'Planeta rocoso en la zona habitable, TESS',
  'exoW.preset.rockyTess.note':
    'TOI-700 d: del tamaño de la Tierra, pero alrededor de una estrella roja pequeña, así que la profundidad es unos respetables 550 ppm. La dificultad es un periodo de 37 días: aproximadamente un tránsito por sector de TESS, y costó un año de ellos.',
  'exoW.preset.earthTwin': 'Gemela de la Tierra, TESS',
  'exoW.preset.earthTwin.note':
    'Una Tierra alrededor de un Sol, vista por TESS: 84 ppm, un tránsito de trece horas, un tránsito al año. El tránsito más largo de aquí y el planeta menos detectable, lo que merece una pausa.',
  'reliability.title': 'Fiabilidad numerica',
  'reliability.hint':
    'Repite este experimento dos veces durante el mismo tiempo simulado - una con el paso que usa el motor y otra con la mitad - e indica que conclusiones se mantienen.',
  'reliability.run': 'Comprobar con el paso a la mitad',
  'reliability.cancel': 'Detener',
  'reliability.running': 'Ejecutando {phase} de 2, {percent}% completado',
  'reliability.cost':
    'Dos pasadas de {duration} unidades simuladas tardaron {seconds}s: {coarseSub} subpasos por fotograma y luego {fineSub}.',
  'reliability.steps': 'Paso {coarse} frente a {fine}',
  'reliability.export': 'Exportar esta comprobacion',
  'reliability.verdict.converging':
    'Reducir el paso a la mitad no movio este resultado.',
  'reliability.verdict.unresolved':
    'Reducir el paso a la mitad movio este resultado. Es una afirmacion sobre el paso de integracion, no sobre el sistema.',
  'reliability.verdict.incomparable':
    'Las dos pasadas no miden lo mismo, asi que la diferencia no permite concluir nada.',
  'reliability.verdict.diverged':
    'Las dos trayectorias se separaron, pero las medidas agregadas se mantuvieron.',
  'reliability.reason.missingRun': 'Falta una de las dos pasadas.',
  'reliability.reason.noDuration':
    'Una pasada no cubrio tiempo simulado alguno.',
  'reliability.reason.differentDurations':
    'Las pasadas cubrieron cantidades distintas de tiempo simulado.',
  'reliability.reason.differentSystems':
    'Las pasadas terminaron con distinto numero de cuerpos: algo se fusiono o se destruyo en una y no en la otra. Eso ya es un hallazgo, y mas interesante que cualquier cifra de aqui.',
  'reliability.reason.phaseIncomplete':
    'Una de las dos ejecuciones se detuvo antes de cubrir la duracion pedida, asi que no son la misma prueba. Repite la comprobacion sin cambiar la velocidad ni abandonar la pestana.',
  'reliability.reason.phaseCapped':
    'Una de las dos ejecuciones alcanzo el limite de muestras antes de terminar, asi que cubre menos de lo que la comprobacion afirma. Acorta la duracion o baja la velocidad de la simulacion.',
  'reliability.reason.noStep': 'No se pudo leer el paso de integracion.',
  'reliability.reason.stepNotHalved':
    'La segunda pasada no se integro con mas finura que la primera.',
  'reliability.reason.noMeasurement':
    'No se midio nada que se pudiera comparar.',
  'reliability.reason.trajectoryDiverged':
    'Las trayectorias coincidieron al principio y se separaron después. Eso descarta un esquema que fuera erróneo desde el primer acercamiento; no dice por qué se separaron.',
  'reliability.reason.disagreedFromTheStart':
    'Las trayectorias discreparon desde el principio. Eso no tiene nada de caotico: la pasada mas gruesa no estaba resolviendo el movimiento.',
  'reliability.reason.outcomeMoved':
    'El resultado medido cambio mas que la tolerancia.',
  'reliability.reason.aggregateMovedToo':
    'Las trayectorias se separaron y el agregado tambien se movio, asi que no queda nada a lo que recurrir.',
  'reliability.reason.substepCeiling':
    'Este escenario ya se integra con {n} subpasos por fotograma y el motor no admite el doble. Aqui no se puede hacer una pasada mas fina, asi que no se ofrece comparacion en lugar de compararla con una pasada del mismo paso.',
  'reliability.reason.noExperiment': 'Captura primero un estado inicial.',
  'reliability.reason.recording': 'Se esta grabando una pasada.',
  'reliability.reason.sweeping':
    'Un barrido de parámetros está usando la simulación. Espera a que termine, o cancélalo.',
  'reliability.reason.checking':
    'Una comprobación de fiabilidad está usando la simulación. Espera a que termine, o cancélala.',
  'reliability.reason.alreadyRunning': 'Ya hay una comprobacion en curso.',
  'reliability.reason.noMetrics': 'Elige al menos una magnitud que medir.',
  'reliability.reason.canceled': 'Detenida. El mundo ha vuelto a donde estaba.',
  'reliability.conservationIsNotAccuracy':
    'La energia y el momento angular se muestran como evidencia aparte, no como veredicto. Una pasada que conserva bien puede seguir siendo erronea: la energia es un solo numero, y un encuentro cercano puede resolverse con muy poca finura sin alterarla.',
  'reliability.conservationNotExpected':
    'Este modelo no es un sistema cerrado, asi que una energia que deriva es el modelo funcionando como se diseno y no un fallo. Las cifras de deriva se informan pero no deciden nada.',
  'reliability.driftDidNotFall':
    'La deriva de energia no bajo al reducir el paso a la mitad. Es motivo para mirar con mas cuidado, no un veredicto: el veredicto de arriba se calculo sin ella.',
  'reliability.divergenceObserved':
    'Lo que muestra esta comparación: con estos dos tamaños de paso las medidas agregadas coinciden y las trayectorias no, a partir de cierto punto.',
  'reliability.divergenceIsNotChaos':
    'Ese patrón no demuestra caos. Una diferencia sistemática pequeña también lo produce: un paso de integración que desplaza el período orbital una fracción de un por ciento hace que dos ejecuciones se desfasen, y dos sinusoides de frecuencia ligeramente distinta coinciden al principio y se separan después por la misma razón. La dependencia sensible es una explicación entre varias.',
  'reliability.divergenceNextStep':
    'Distinguirlas requiere pruebas que esta ejecución no recoge: cómo crece la separación con el tiempo, y si crece igual desde muchos inicios cercanos. La convergencia de los agregados, la divergencia de la trayectoria y la evidencia de caos son tres hallazgos distintos.',
  'reliability.quoteStatistics':
    'Cita los agregados de esta ejecución en vez de posiciones en un instante dado.',
  'reliability.stillNotProof':
    'Eso no equivale a que el resultado sea correcto. Significa que este paso no es lo que lo esta decidiendo.',
  'reliability.agrees': 'sin cambio dentro de {tolerance}',
  'reliability.moved': 'cambio {change}',
  'reliability.noValue': 'no medido',
  'bench.title': 'Experimento A/B',
  'bench.untitled': 'Experimento sin título',
  'bench.copyOf': 'Copia de {name}',
  'bench.status.idle': 'Sin experimento',
  'bench.status.recording': 'Grabando: {n} muestras, {seconds} s',
  'bench.status.runs': '{n} de 2 ejecuciones grabadas',
  'bench.field.name': 'Nombre',
  'bench.field.namePlaceholder': '¿Qué estás probando?',
  'bench.field.primary': 'Medir distancia desde',
  'bench.field.chart': 'Gráfica',
  'bench.primary.none': 'Nada seleccionado',
  'bench.section.selection': 'Qué medir',
  'bench.section.saved': 'Experimentos guardados',
  'bench.hint.selection':
    'Elige los cuerpos de los que trata el experimento y después las magnitudes que se van a registrar. Una magnitud que necesita dos cuerpos permanece atenuada hasta que se eligen dos.',
  'bench.hint.noBodies': 'Captura primero un estado inicial.',
  'bench.action.capture': 'Capturar inicio',
  'bench.action.restore': 'Volver al inicio',
  'bench.action.record': 'Grabar',
  'bench.action.recording': 'Grabando',
  'bench.action.stop': 'Parar',
  'bench.action.save': 'Guardar',
  'bench.action.save.hint': 'Conservar este experimento en este navegador',
  'bench.action.close.hint': 'Ocultar el banco de experimentos',
  'bench.action.csv': 'Exportar CSV',
  'bench.action.json': 'Exportar JSON',
  'bench.action.share': 'Compartir montaje',
  'bench.action.duplicate': 'Duplicar',
  'bench.action.import': 'Abrir un archivo',
  'bench.action.delete': 'Eliminar este experimento',
  'bench.action.confirmMultivariable': 'Sí, los cambié a propósito',
  'bench.section.perturb': 'Perturbar el inicio',
  'bench.hint.perturb':
    'Cambia una coordenada de un cuerpo en el inicio capturado en una cantidad muy pequeña. La ejecución B se restaura entonces a ese estado perturbado, de modo que las dos ejecuciones difieren exactamente en eso y en nada más.',
  'bench.field.amount': 'Cantidad (km, o km/s)',
  'bench.axis.x': 'posición x',
  'bench.axis.y': 'posición y',
  'bench.axis.vx': 'velocidad x',
  'bench.axis.vy': 'velocidad y',
  'bench.action.perturb': 'Aplicar',
  'bench.action.asControl': 'Registrar como control numérico',
  'bench.perturb.applied':
    'Perturbado: {body}, {axis}, {km} km — una parte en {fraction} del sistema',
  'bench.perturb.done': 'El inicio capturado está perturbado',
  'bench.perturb.needAmount': 'Escribe una perturbación distinta de cero.',
  'bench.perturb.noExperiment': 'Captura primero un inicio.',
  'bench.perturb.no-bodies':
    'Este inicio capturado no tiene cuerpos que perturbar. Captura con el estado completo.',
  'bench.perturb.no-such-body': 'Ese cuerpo no está en el inicio capturado.',
  'bench.perturb.bad-axis': 'Eso no es una coordenada.',
  'bench.perturb.bad-delta': 'Escribe una perturbación distinta de cero.',
  'bench.control.row': '{label}: {behavior}, crecimiento {tau} s',
  'bench.control.recorded': 'Registrado como control: {label}',
  'bench.control.failed':
    'Graba primero ambas ejecuciones, con las posiciones entre las medidas.',
  'bench.run.a': 'Ejecución A',
  'bench.run.b': 'Ejecución B',
  'bench.run.empty': 'sin grabar',
  'bench.run.recorded': '{n} muestras en {seconds} s',
  'bench.start.captured': 'Inicio: {scenario}, semilla {seed}, estado {hash}',
  'bench.diff.heading': 'Qué cambió entre las ejecuciones',
  'bench.diff.none': 'Nada. Ambas ejecuciones usaron los mismos ajustes.',
  'bench.diff.incidental':
    'También difieren, pero no son variables experimentales: {list}',
  'bench.table.metric': 'Magnitud',
  'bench.table.delta': 'B - A',
  'bench.table.fraction': 'Fracción',
  'bench.chart.time': 'Tiempo simulado (s)',
  'bench.chart.label':
    'Ejecución A frente a ejecución B sobre un eje común de tiempo simulado',
  'bench.metric.position': 'Posición',
  'bench.metric.separation': 'Separación',
  'bench.metric.speed': 'Rapidez',
  'bench.metric.velocity_x': 'Velocidad, x',
  'bench.metric.velocity_y': 'Velocidad, y',
  'bench.metric.distance_to_primary': 'Distancia al primario',
  'bench.metric.orbital_period': 'Periodo orbital',
  'bench.metric.closest_approach': 'Máximo acercamiento',
  'bench.metric.total_energy': 'Energía total',
  'bench.metric.angular_momentum': 'Momento angular',
  'bench.metric.energy_drift': 'Deriva de energía',
  'bench.metric.angular_drift': 'Deriva de momento angular',
  'bench.metric.needs': 'Selecciona {n} cuerpos para medir esto',
  'bench.warn.noChange':
    'Ambas ejecuciones usaron ajustes idénticos, así que cualquier diferencia entre ellas es numérica, no física.',
  'bench.warn.multivariable':
    'Cambiaron {n} cosas entre las ejecuciones, no una: {list}. Una comparación con más de una variable independiente no puede decir cuál causó la diferencia.',
  'bench.warn.identical': 'Las dos ejecuciones partieron del mismo estado.',
  'bench.warn.noOverlap':
    'Las dos ejecuciones no se solapan en tiempo simulado, así que {metric} no se puede comparar.',
  'bench.warn.uneven':
    'La ejecución {run} se muestreó de forma irregular: su intervalo mayor es {ratio} veces el menor. Los valores intermedios se interpolan.',
  'bench.flash.captured': 'Inicio capturado',
  'bench.flash.restored': 'De vuelta al inicio capturado',
  'bench.flash.restoredDrift':
    'Restaurado, pero el hash del estado difiere: consulta el manifiesto',
  'bench.flash.stopped': 'Ejecución grabada',
  'bench.saved': 'Experimento guardado',
  'bench.saved.none': 'Todavía no hay nada guardado.',
  'bench.imported': 'Se abrió {name}',
  'bench.quota':
    '{used} KB de {total} KB usados, {count} de {max} experimentos',
  'bench.error.tooLarge':
    'Ese experimento ocupa {size} KB y el límite es {limit} KB. Expórtalo a un archivo.',
  'bench.error.storeFull':
    'Los experimentos guardados superarían {limit} KB. Elimina uno o exporta este a un archivo.',
  'bench.error.tooMany':
    'Ya tienes {limit} experimentos guardados. Elimina uno para hacer sitio.',
  'bench.error.quota':
    'Este navegador se negó a almacenar el experimento. Expórtalo a un archivo.',
  'bench.error.unavailable':
    'Este navegador no tiene almacenamiento local disponible, así que los experimentos no se pueden conservar entre visitas. Exporta a un archivo.',
  'bench.error.open': 'No se pudo abrir ese experimento ({reason}).',
  'bench.driftWithdrawn':
    'Una versión anterior grabó mal la deriva de energía y de momento angular de este experimento, como los totales multiplicados por cien. Esos valores se han quitado. Vuelve a grabar las ejecuciones para medir la deriva.',
  'bench.error.import': 'No se pudo leer ese archivo ({reason}).',
  'sweep.title': 'Barrido de parámetros',
  'sweep.hint':
    'Repite el mismo escenario varias veces cambiando un solo parametro, y muestra como se mueve la medida con el.',
  'sweep.scenario': 'Escenario',
  'sweep.parameter': 'Parámetro',
  'sweep.from': 'Desde',
  'sweep.to': 'hasta',
  'sweep.count': 'Valores',
  'sweep.duration': 'Tiempo simulado por prueba',
  'sweep.run': 'Ejecutar el barrido',
  'sweep.cancel': 'Detener',
  'sweep.export': 'Exportar el barrido',
  'sweep.guided': 'Ejemplo guiado',
  'sweep.progress': 'Prueba {trial} de {total}, {percent}%',
  'sweep.done':
    '{ok} de {total} pruebas medidas, {failed} fallidas, {canceled} sin ejecutar. {seconds}s.',
  'sweep.range': 'Rango permitido de {min} a {max}',
  'sweep.settings':
    'Las demas condiciones iniciales son las del escenario con la semilla {seed}. {integrator}, {substeps} subpasos por fotograma, paso {step}.',
  'sweep.param.planetA': 'Orbita inicial del planeta',
  'sweep.param.impact': 'Parámetro de impacto',
  'sweep.param.vInfinity': 'Velocidad de aproximacion lejana',
  'sweep.unit.separations': 'separaciones binarias',
  'sweep.unit.simUnits': 'unidades de simulacion',
  'sweep.unit.simVelocity': 'unidades de velocidad de simulacion',
  'sweep.status.ok': 'medida',
  'sweep.status.buildFailed': 'el mundo no se pudo construir con este valor',
  'sweep.status.bodiesMissing':
    'los cuerpos que necesita esta medida no estaban',
  'sweep.status.notFinite': 'la medida no resulto ser un numero',
  'sweep.status.lostBody':
    'un cuerpo se destruyo durante esta prueba, asi que las muestras posteriores son de otro sistema',
  'sweep.status.canceled': 'sin ejecutar',
  'sweep.status.stalled': 'se detuvo antes',
  'sweep.status.capped': 'alcanzo el limite de muestras',
  'sweep.reason.parameterNotSweepable':
    'Ese parametro no se puede barrer en este escenario. Solo las variables de laboratorio propias de un escenario sobreviven a la reconstruccion que necesita cada prueba.',
  'sweep.reason.valueCount':
    'Un barrido necesita entre {min} y {max} valores. Con dos valores ya esta la comparacion A/B del banco.',
  'sweep.reason.rangeNotNumeric': 'El rango debe ser dos numeros.',
  'sweep.reason.rangeEmpty': 'El rango empieza y termina en el mismo valor.',
  'sweep.reason.outOfRange':
    'Fuera del rango en el que este parametro esta definido aqui, que es de {min} a {max}.',
  'sweep.reason.crossesExcluded':
    'Ese rango pasa por {from} a {to}, donde el escenario no describe un sobrevuelo en absoluto.',
  'sweep.reason.valueExcluded':
    'Estos valores caen entre {from} y {to}, donde el escenario no describe ningun sobrevuelo: {inside}.',
  'sweep.reason.duration':
    'El tiempo simulado por prueba debe estar entre {min} y {max}.',
  'sweep.reason.noMetrics': 'Elige al menos una magnitud que medir.',
  'sweep.reason.notReady': 'El banco todavia se esta cargando.',
  'sweep.reason.alreadyRunning': 'Ya hay un barrido en curso.',
  'sweep.reason.recording': 'Se esta grabando una pasada.',
  'sweep.summary.changed':
    '{metric} paso de {min} a {max} a lo largo del rango.',
  'sweep.summary.monotonic': 'Cambio en una sola direccion en todo el rango.',
  'sweep.summary.turned':
    'Dio la vuelta en lugar de moverse en una sola direccion, asi que el valor interesante esta dentro del rango y no en un extremo.',
  'sweep.summary.flat':
    '{metric} no se movio de forma apreciable en este rango. Es un resultado sobre este rango y esta duracion, no sobre el parametro.',
  'sweep.incomplete':
    '{count} ensayos se ejecutaron pero no cubrieron la duracion pedida. Sus numeros estan en la tabla y no en el resumen de arriba: una curva trazada con ellos describiria un experimento mas corto que el que este barrido dice haber hecho.',
  'sweep.partial':
    'Algunas pruebas no dieron medida, asi que esto describe los valores que se ejecutaron y no el rango que se pidio.',
  'sweep.guide.title':
    'Hasta donde puede orbitar un planeta alrededor de una estrella de un par?',
  'sweep.guide.body':
    'Esto barre la orbita inicial del planeta desde muy cerca hasta bastante lejos, manteniendo fijas las estrellas, la semilla y el paso de integracion, y mide cuanto se aleja el planeta de su estrella. Cerca, la orbita es la del propio planeta y la distancia apenas cambia. Mas lejos la segunda estrella empieza a contar, y pasado cierto punto el planeta deja de estar en orbita.',
  'sweep.guide.after':
    'Fijate donde la medida deja de comportarse suavemente: ese es el limite que tiene este escenario, con esta duracion. Una pasada mas larga solo puede moverlo hacia dentro: una orbita que sobrevivio 20 periodos binarios no ha demostrado sobrevivir 200.',
  'sweep.guide.run': 'Ejecutar el barrido guiado',
  // --- Tareas para clase --- shown from lazy chunks (the builder, the link bridge, a lesson panel with an assignment open), never a first visit; ensureDeferredMessages() registers them.
  'assign.title': 'Crear una actividad',
  'assign.hint':
    'Elige los pasos que quieres asignar. Los pasos que construyen el mundo del que trata otro paso se añaden solos, y se indican donde corresponden.',
  'assign.close': 'Cerrar',
  'assign.name': 'Nombre de la actividad',
  'assign.intro': 'Instrucciones para el alumnado (opcional)',
  'assign.roster': 'Código de clase o de lista (opcional)',
  'assign.selectAll': 'Seleccionar todo',
  'assign.selectNone': 'Limpiar',
  'assign.count':
    '{chosen} elegidos, {included} incluidos, de {total} de la investigación',
  'assign.build': 'Crear el enlace',
  'assign.print': 'Instrucciones imprimibles',
  'assign.download': 'Guardar como archivo',
  'assign.link': 'Enlace de la actividad',
  'assign.link.ok': 'Son {n} caracteres, un tamaño cómodo.',
  'assign.link.long':
    'Este enlace tiene {n} caracteres, por encima de los {limit} que los clientes de correo y las plataformas de curso transportan con fiabilidad. Con menos pasos sería más corto; un enlace truncado falla en el lado del alumnado, donde nadie puede arreglarlo.',
  'assign.added.setup':
    'Anadido: construye el mundo {scenario} del que trata \u201c{step}\u201d.',
  'assign.added.requires':
    'Anadido: \u201c{step}\u201d usa lo que produce este paso.',
  'assign.added.summary':
    'Se anadieron {n} paso(s) porque los que elegiste tratan sobre los mundos que estos construyen.',
  'assign.subtitle':
    '{n} pasos de {lesson} ({total} en la investigación completa)',
  'assign.print.steps': '{n} pasos',
  'assign.print.open': 'Abre la actividad en esta dirección:',
  'assign.print.id': 'Actividad {id}, emitida el {date}.',
  'assign.print.roster': 'Código de clase: {code}',
  'assign.depth': 'Profundidad',
  'assign.error.nothingSelected': 'Elige al menos un paso.',
  'assign.error.noLesson': 'No se pudo leer esa investigación.',
  'assign.error.unknownSteps':
    'Esta actividad nombra pasos que la investigación no tiene.',
  'assign.error.tooManySteps': 'Una actividad admite como máximo {max} pasos.',
  'assign.error.titleTooLong': 'Ese nombre es demasiado largo.',
  'assign.error.introTooLong': 'Esas instrucciones son demasiado largas.',
  'assign.error.notAnObject': 'Ese enlace no contiene una actividad.',
  'assign.error.wrongKind': 'Ese enlace no es un enlace de actividad.',
  'assign.error.badVersion': 'Ese enlace de actividad está mal formado.',
  'assign.error.newerVersion':
    'Esa actividad se creó con una versión más nueva de Gravitas. Recarga la página e inténtalo de nuevo.',
  'assign.error.badLesson': 'Esa actividad no nombra ninguna investigación.',
  'assign.error.badId': 'Esa actividad no tiene un identificador utilizable.',
  'assign.error.noSteps': 'Esa actividad no contiene ningún paso.',
  'assign.error.badStepId':
    'Esa actividad nombra un paso en un formato que no podemos usar.',
  'assign.error.duplicateSteps': 'Esa actividad lista el mismo paso dos veces.',
  'assign.error.fingerprintMismatch':
    'Ese enlace de actividad está incompleto.',
  'assign.error.badText': 'Ese enlace de actividad está mal formado.',
  'assign.error.unexpectedField':
    'Ese archivo lleva un campo \u201c{field}\u201d, que una actividad nunca tiene. No lo creó esta herramienta y no se ha abierto.',
  'assign.error.notJson': 'Ese archivo no es una actividad.',
  'assign.error.tooLarge':
    'Ese enlace contiene más de lo que un enlace puede llevar, así que no se abrió. Pide la actividad como archivo.',
  'assign.error.corrupt':
    'Ese enlace parece incompleto. Algunos clientes de correo parten los enlaces largos en varias lineas.',
  'assign.error.noStepsLeft':
    'Ninguno de los pasos de esta actividad sigue en la investigación. Probablemente se creó con una versión anterior.',
  'assign.notice.changed':
    'Se han reescrito {n} paso(s) desde que se asigno esto. Esos empiezan en blanco en lugar de mostrar una respuesta a una pregunta que ya no se hace.',
  'assign.notice.missing':
    'Ya no hay {n} paso(s) en la investigación y se han dejado fuera.',
  'assign.notice.unpinned':
    'Esta actividad se creó antes de que las investigaciones vinieran en paquetes con versión. Se abre con {current}, y cualquier paso reescrito desde entonces aparece en blanco.',
  'assign.notice.major':
    'Esta actividad se creó con {pinned}; este Gravitas tiene {current}, una nueva versión principal. Sus pasos pueden haberse reescrito, y los que lo fueron aparecen en blanco.',
  'assign.notice.moved':
    'Esta actividad se creó con {pinned}, del que este Gravitas ya no toma la investigación. Se abre con la investigación tal como es ahora.',
  'assign.error.badPackage': 'Ese enlace de actividad nombra mal su paquete.',
  'burn.title': 'Planificador de maniobras',
  'burn.close': 'Ocultar el planificador de maniobras',
  'burn.body': 'Cuerpo',
  'burn.about':
    'En orbita alrededor de {name}. La \u0394v se mide respecto a el.',
  'burn.noPrimary':
    'Este cuerpo no orbita claramente alrededor de nada, asi que no hay un sistema de referencia en el que planificar un impulso.',
  'burn.radial': '\u0394v radial',
  'burn.transverse': '\u0394v transversal',
  'burn.frame':
    'La direccion radial se aleja del primario; la transversal es perpendicular a ella, en el sentido del movimiento. Solo coinciden con \u201ca lo largo de la velocidad\u201d donde la velocidad radial es cero: en todo punto de una orbita circular, y en el periastro y el apoastro de una elipse.',
  'burn.quantity': 'Magnitud',
  'burn.before': 'Ahora',
  'burn.after': 'Despues',
  'burn.periapsis': 'Periastro',
  'burn.apoapsis': 'Apoastro',
  'burn.energy': 'Energia especifica',
  'burn.angularMomentum': 'Momento angular especifico',
  'burn.period': 'Periodo',
  'burn.none': '\u2014',
  'burn.magnitude': '\u0394v total {dv}.',
  'burn.becomesUnbound':
    'Este impulso pone al cuerpo en una trayectoria de escape. No tiene apoastro ni periodo: se va y no vuelve.',
  'burn.staysUnbound':
    'El cuerpo ya esta en una trayectoria de escape y este impulso no lo captura.',
  'burn.becomesBound':
    'Este impulso captura al cuerpo en una orbita cerrada desde una trayectoria de escape.',
  'burn.twoBody':
    'La orbita prevista es la orbita osculadora de dos cuerpos alrededor de este primario: es lo que ocurriria si estos fueran los dos unicos cuerpos del universo. Se ignoran todos los demas, asi que en un sistema donde otra masa cuenta la trayectoria real se apartara de esta prediccion, y deprisa si esa masa esta cerca.',
  'burn.apply': 'Aplicar impulso',
  'burn.undo': 'Deshacer el último impulso',
  'burn.export': 'Exportar el registro de impulsos',
  'burn.logRow':
    'Impulso {n}: {body} en t = {time}, radial {radial}, transversal {transverse}.',

  // --- The investigations panel ------------------------------------------------
  'inv.stage.scale.display':
    'Escala comprimida: todas las estrellas se ven y el orden por tamaño es correcto, pero las proporciones en pantalla no son las del modelo.',
  'inv.stage.scale.true':
    'Escala real: los tamaños ya están en proporción, y las estrellas más pequeñas quedan por debajo de lo que el lienzo puede dibujar. Selecciónalas en la lista.',
  'inv.stage.nothingSelected':
    'Selecciona antes una estrella, en el lienzo o en la lista.',
  'inv.objects.many':
    '{count} objetos en el lienzo. Haz clic en uno para seleccionarlo; la lista vuelve cuando un paso nombra unos pocos.',
  'inv.objects.empty': 'Nada en esta actividad nombra un objeto.',
  'inv.tool.loading': 'Cargando este instrumento…',
  'inv.tool.failed':
    'No se pudo cargar este instrumento. Compruebe la conexión e inténtelo de nuevo.',
  'inv.tool.retry': 'Intentar de nuevo',
  'inv.tool.reloadNeeded':
    'Este instrumento sigue sin poder cargarse. Vuelva a cargar la página para intentarlo de nuevo; sus respuestas se conservan.',
  'inv.tool.reload': 'Volver a cargar la página',
  'inv.tool.start': 'Devolver el instrumento a su posición inicial',
  'inv.tool.pickable':
    'Un diagrama al que puedes apuntar. Haz clic o arrastra para mover el cursor; las flechas también lo mueven, y los deslizadores de abajo hacen lo mismo con números.',
  'inv.error.scenario': 'No se pudo cargar el escenario de este paso.',
  'inv.plot.placeholder': 'Los valores que introduzcas aparecen aquí',
  'inv.plot.title': 'Tus medidas',
  'inv.import.default': 'Usar el objeto seleccionado',
  'inv.import.needObject':
    'Selecciona primero un objeto con una órbita medible.',
  'inv.import.duplicate': 'Ese ya lo has registrado.',
  'inv.import.full':
    'Todas las filas están llenas. Vacía una para importar de nuevo.',
  'inv.take.default': 'Tomar la lectura',
  'inv.take.name': 'Tomar la lectura: {what}',
  'inv.take.predict': 'Haz primero tu predicción.',
  'inv.take.none': '{what} no se muestra, así que no hay nada que leer.',
  'inv.take.done': 'Lectura tomada: {what}, {value}.',
  'inv.take.from': 'Tomado de {what}.',
  'inv.take.typed': 'Escrito por ti.',
  'inv.run.go': 'Ejecutar {run}',
  'inv.run.change': 'Cambiar {param}',
  'inv.run.running': 'Ejecutando {run}. La escena vuelve después.',
  'inv.run.done': 'Ejecución {run} terminada: {readings}.',
  'inv.run.canceled': 'Ejecución cancelada. La escena está como estaba.',
  'inv.run.failed': 'La ejecución no terminó. Inténtalo de nuevo.',
  'inv.run.none': 'No hay escena que ejecutar. Vuelve un paso y regresa.',
  'inv.run.same': 'Cambia {param} antes de la siguiente ejecución.',
  'inv.run.all': 'Ya están todas. Bórralas para empezar.',
  'inv.run.clear': 'Borrar ejecuciones',
  'inv.run.cancel': 'Cancelar ejecución',
  'inv.run.empty': 'Aún no hay ejecuciones.',
  'inv.run.caption': 'Ejecuciones: {param}, y lo que leyó cada una',
  'inv.run.col': 'Ejecución',
  'inv.span.for': 'Intervalo para: {what}',
  'inv.span.title': 'Lectura de un intervalo',
  'inv.span.from': 'Desde',
  'inv.span.to': 'Hasta',
  'inv.span.step': 'Las flechas mueven un límite {step}.',
  'inv.span.pick': 'Elige los dos límites.',
  'inv.span.few': 'Hay menos de dos puntos entre los límites.',
  'inv.span.result':
    '{n} puntos, de {lo} a {hi}: media {mean}, error estándar {se}.',
  'inv.span.clip': 'Los límites se ajustaron a los datos.',
  'inv.span.note':
    'El error estándar es la dispersión de estos puntos dividida por la raíz de su número.',
  'inv.span.take': 'Tomar la lectura del intervalo',
  'inv.span.done':
    'Lectura tomada: {what}, media {mean}, {n} puntos, error estándar {se}.',
  'inv.slip.again': 'Puede intentarlo de nuevo.',
  'inv.action.finish': 'Terminar',
  'inv.action.next': 'Siguiente',
  'inv.probe.unavailable': 'Lectura no disponible',
  // The object list's chips: a role is the author's handle for a body; none here falls back to its key.
  'inv.role.star': 'estrella',
  'inv.role.planet': 'planeta',
  'inv.role.earth': 'Tierra',
  'inv.role.sun': 'Sol',
  'inv.role.mars': 'Marte',
  'inv.role.spacecraft': 'nave',
  'inv.role.starA': 'estrella A',
  'inv.role.starB': 'estrella B',
  'inv.role.io': 'Ío',
  'inv.role.europa': 'Europa',
  'inv.role.ganymede': 'Ganimedes',
  'inv.role.callisto': 'Calisto',
  'inv.role.circular': 'orbitador circular',
  'inv.role.eccentric': 'orbitador excéntrico',
  'inv.role.moon': 'Luna',
  'inv.role.alpha': 'alfa',
  'inv.role.beta': 'beta',
  'inv.role.gamma': 'gamma',
  'inv.role.station': 'estación',
  'inv.role.primary': 'primaria',
  'inv.role.secondary': 'secundaria',
  'inv.role.tracer': 'trazador',
  'inv.role.e': 'planeta e',
  'inv.role.f': 'planeta f',
  'inv.role.g': 'planeta g',
  'inv.role.mercury': 'Mercurio',
  'inv.role.jupiter': 'Júpiter',
  'inv.role.bulge': 'bulbo',
  'inv.role.inner': 'interior',
  'inv.role.middle': 'medio',
  'inv.role.outer': 'exterior',
  'inv.role.venus': 'Venus',
  'inv.role.ceres': 'Ceres',
  'inv.role.neptune': 'Neptuno',
  'inv.role.saturn': 'Saturno',
  'inv.role.dwarf': 'enana',
  'inv.role.giant': 'gigante',
  'inv.role.cursor': 'cursor',
  'inv.role.m020': '0,2 M☉',
  'inv.role.m050': '0,5 M☉',
  'inv.role.m100': '1 M☉',
  'inv.role.m200': '2 M☉',
  'inv.role.m500': '5 M☉',
  'inv.role.m1000': '10 M☉',
  'inv.role.m2000': '20 M☉',
  'inv.role.m4000': '40 M☉',
  'inv.role.a': 'A',
  'inv.role.b': 'B',
  'inv.role.visitor': 'visitante',
  'inv.role.hole': 'agujero negro',
  'inv.role.light': 'más ligera',
  'inv.role.heavy': 'más pesada',
  'inv.role.one': 'una',
  'inv.role.two': 'dos',
  'inv.role.three': 'tres',
  'inv.role.supergiant': 'supergigante',
  'inv.role.main': 'secuencia principal',
  'inv.role.wd': 'enana blanca',
  'inv.role.young': 'joven',
  'inv.role.old': 'vieja',
  'inv.answer.correct': 'Correcto.',
  'inv.evidenceFrom.engine':
    'Aqu\u00ed tu evidencia viene del motor de simulaci\u00f3n: los n\u00fameros se miden sobre cuerpos que integr\u00f3.',
  'inv.evidenceFrom.model':
    'Aqu\u00ed tu evidencia viene de un modelo especializado calculado en un panel, no del motor de simulaci\u00f3n.',
  'inv.evidenceFrom.data':
    'Aqu\u00ed tu evidencia viene de observaciones publicadas, reducidas y mostradas tal como las difundieron sus autores.',
  'inv.evidenceFrom.illustration':
    'Aqu\u00ed tu evidencia viene de un diagrama dibujado para explicar una relaci\u00f3n, no de una medici\u00f3n.',
  'inv.evidenceFrom.computation':
    'Aqu\u00ed tu evidencia viene de un cuaderno de Python que ejecutaste en la p\u00e1gina de c\u00e1lculo, sobre un archivo que escribi\u00f3 Gravitas: los n\u00fameros vienen del cuaderno, no de la simulaci\u00f3n.',
  'inv.answer.saysNothing':
    'Eso parece vac\u00edo. Escribe una o dos frases: qu\u00e9 mediste y c\u00f3mo se compara con lo que predijiste.',
  'inv.answer.recorded': 'Registrado.',
  'inv.answer.model': 'Respuesta modelo mostrada.',
  'inv.plot.point': 'Punto',
  'inv.plot.tableCaption': '{title}: los puntos representados, en números',
  'inv.plot.canvasLabel':
    '{title}: un diagrama de dispersión de {n} puntos. Los mismos puntos están en la tabla de abajo.',
  'inv.predict.held':
    'Tu respuesta queda registrada. No se corrige hasta que llegues a «{title}», para que la decida el experimento y no la clave de respuestas.',
  'inv.predict.youSaid': 'Predijiste: {choice}',
  'inv.predict.right': 'Eso es lo que ocurrió.',
  'inv.predict.wrong': 'Lo que ocurrió en su lugar: {answer}',
  'inv.announce.started': 'Investigación iniciada: {title}',
  'inv.report.building': 'Generando…',
  'inv.report.failed': 'No se pudo generar el informe.',
  'inv.report.download': 'Descargar informe de laboratorio (PDF)',
  'inv.report.downloadHtml': 'Descargar informe de laboratorio (página web)',
  'inv.finish.title': 'Terminado',
  'inv.finish.close': 'Cerrar sin descargar',
  'inv.finish.summary':
    'Has abierto <strong>{visited} de {steps}</strong> pasos y has respondido <strong>{answered} de {graded}</strong> preguntas.',
  'inv.finish.note':
    'Solo necesitas un informe si vas a entregar esto para una calificación. Si estás aquí por tu propio interés, puedes cerrar el panel: tu progreso se guarda de todos modos.',
  'inv.finish.name': 'Tu nombre, tal como debe aparecer en el informe',
  'inv.finish.namePh': 'p. ej., Ada Lovelace',
  'inv.finish.nameErr':
    'Escribe un nombre para que el informe se te pueda atribuir.',
  'inv.finish.back': 'Seguir trabajando',
  'inv.finish.fine':
    'El informe enumera cada pregunta, tus respuestas y cuáles de las comprobadas automáticamente coincidieron. También incluye enlaces que vuelven a abrir exactamente las simulaciones que usaste.',
  'inv.finish.progress': 'Descargar un archivo de progreso',
  'inv.token.show': 'Mostrar el código de entrega',
  'inv.token.label': 'Código de entrega. Pégalo donde te lo pida tu profesor.',
  'inv.token.copy': 'Copiar',
  'inv.token.copied': 'Código de entrega copiado.',
  'inv.token.noCopy': 'No se pudo copiar. Selecciona el texto y cópialo tú.',
  'inv.token.save': 'Descargar como archivo de texto',
  'inv.token.failed':
    'No se pudo generar el código de entrega. El informe en PDF sigue incluyendo todas las respuestas.',
  'inv.field.choose': 'Elige…',
  'inv.field.auto': 'calculado automáticamente',
  'inv.model.compare': 'Comparar con una respuesta modelo',
  'inv.model.writeFirst': 'Escribe primero tu propia respuesta.',
  'inv.answer.change': 'Cambiar respuesta',
  'inv.answer.changed':
    'Respuesta borrada. Tu primera respuesta sigue registrada.',
  'inv.wedge.readout':
    'Cada porción es el <strong>{share} %</strong> del área de la órbita, y el planeta tarda <strong>{time}</strong> en recorrer cada una.',
  'inv.import.added': 'Añadido: {value}.',
  'inv.depth.deeper': 'Profundizar',
  'inv.depth.shallower': 'Menos pasos',
  'inv.answer.needsUncertainty':
    'Da tu valor y su incertidumbre, por ejemplo 8,1 ± 0,2.',
  'inv.progress.steps': '{done} de {total} pasos',
  'inv.card.loading': 'Cargando…',
  'inv.card.review': 'Repasar la investigación',
  'inv.card.start': 'Empezar la investigación',
  'inv.card.resume': 'Continuar en el paso {n}',
  'inv.card.complete': 'Completada',
  'inv.card.seen': '{done} de {total} pasos vistos',
  'inv.card.report': 'Informe de laboratorio',
  'inv.card.series': '{label}, investigación {index} de {of}',
  'binW.twoStarsOrbiting': 'Dos estrellas, orbitando',
  'binW.bothStarsAreMovingWatch':
    'Las dos estrellas se mueven. Obsérvalas unos segundos antes de leer nada.',
  'binW.massOfStarA': 'Masa de la Estrella A',
  'binW.massOfStarB': 'Masa de la Estrella B',
  'binW.mark': 'Marcar',
  'binW.stop': '■ Parar',
  'binW.runPause': 'Ejecutar / Pausar',
  'binW.capture': 'Capturar esta órbita',
  'binW.reset': '↺ Reiniciar',
  'binW.starADistanceFromThe': 'Estrella A, distancia al baricentro',
  'binW.starBDistanceFromThe': 'Estrella B, distancia al baricentro',
  'binW.distanceBetweenTheTwoStars': 'Distancia entre las dos estrellas',
  'binW.whichStarIsCloserTo':
    'Qué estrella está más cerca del punto de equilibrio',
  'binW.yearsSinceYouStartedWatching': 'Años desde que empezaste a observar',
  'binW.stopwatch': 'Cronómetro',
  'binW.timeForOneFullOrbit': 'Tiempo de una órbita completa',
  'binW.totalMassOfThePair': 'Masa total del par',
  'binW.howFarThePlanetMoves': 'Cuánto se mueve el planeta',
  'binW.howFarTheStarMoves': 'Cuánto se mueve la estrella',
  'binW.theStarSWobbleCompared':
    'El bamboleo de la estrella, comparado con la órbita del planeta',
  'binW.lightweightPair': 'par ligero',
  'binW.heavyweightPair': 'par pesado',
  'binW.sameSizeOrbitDifferentMasses':
    'Órbita del mismo tamaño, masas distintas',
  'binW.bothPairsAreExactlyThe':
    'Ambos pares están exactamente a la misma distancia. Solo difieren las masas. Observa cuál da la vuelta primero.',
  'binW.yearsElapsed': 'Años transcurridos',
  'binW.separationOfEachPair': 'Separación de cada par',
  'binW.theBalancePoint': 'El punto de equilibrio',
  'binW.aSeeSawBalancesWhen':
    'Un balancín se equilibra cuando el niño más pesado se sienta más cerca del centro. Dos estrellas hacen exactamente lo mismo.',
  'binW.starADistanceFromThe2': 'Estrella A, distancia al centro',
  'binW.starBDistanceFromThe2': 'Estrella B, distancia al centro',
  'binW.1AuAnd2Au': '1 UA y 2 UA',
  'binW.starBIsTwiceAs':
    'La Estrella B está el doble de lejos, así que la Estrella A debe ser el doble de pesada para equilibrarla.',
  'binW.1AuAnd3Au': '1 UA y 3 UA',
  'binW.starBIsThreeTimes':
    'La Estrella B está tres veces más lejos, así que la Estrella A es tres veces más pesada.',
  'binW.2AuAnd4Au': '2 UA y 4 UA',
  'binW.twiceAsFarAgainSo':
    'Otra vez el doble de lejos, así que otra vez el doble de pesada. Solo importa el cociente de las dos distancias, no las distancias en sí.',
  'binW.equal2AuEach': 'Iguales, 2 UA cada una',
  'binW.equalDistancesMeanEqualMasses':
    'Distancias iguales significan masas iguales. Este es el caso con el que empezaste la investigación.',
  'binW.starAIsThisFar': 'La Estrella A está a esta distancia del centro',
  'binW.starBIsThisFar': 'La Estrella B está a esta distancia del centro',
  'binW.theHeavierStarAndBy': 'La estrella más pesada, y por cuánto',
  'binW.siriusWatchedForACentury': 'Sirio, observada durante un siglo',
  'binW.observationsUpTo': 'Observaciones hasta',
  'binW.oneDecade': 'Una década',
  'binW.threeDotsTheyAreMoving':
    'Tres puntos. Se mueven, pero nadie podría decirte la forma de la órbita a partir de esto.',
  'binW.halfAnOrbit': 'Media órbita',
  'binW.oneFullOrbit': 'Una órbita completa',
  'binW.aCentury': 'Un siglo',
  'binW.observationsPlotted': 'Observaciones representadas',
  'binW.yearsOfWatching': 'Años de observación',
  'binW.orbitsCompleted': 'Órbitas completadas',
  'binW.periodOnceTheOrbitCloses': 'Periodo, una vez que la órbita se cierra',
  'binW.orbitSizeOnceTheOrbit': 'Tamaño de la órbita, una vez que se cierra',
  'tideW.thePullOnThreePoints': 'La atracción sobre tres puntos',
  'tideW.distanceToTheCompanion': 'Distancia al compañero',
  'tideW.moonSDistance': '× la distancia de la Luna',
  'tideW.massOfTheCompanion': 'Masa del compañero',
  'tideW.moonSMass': '× la masa de la Luna',
  'tideW.pullOnTheNearSide': 'Atracción sobre el lado cercano',
  'tideW.pullOnTheCenter': 'Atracción sobre el centro',
  'tideW.pullOnTheFarSide': 'Atracción sobre el lado lejano',
  'tideW.nearSideMinusTheCenter': 'Lado cercano, menos el centro',
  'tideW.farSideMinusTheCenter': 'Lado lejano, menos el centro',
  'tideW.nearSideBiggerThanFar': 'El lado cercano supera al lejano en',
  'tideW.towardTheCompanion': 'hacia el compañero',
  'tideW.whatIsLeftOver': 'lo que queda',
  'tideW.tidalStrength': 'Intensidad de marea',
  'tideW.distance': 'Distancia',
  'tideW.mass': 'Masa',
  'tideW.tidalStretch': 'Estiramiento de marea',
  'tideW.inFullUnits': 'En unidades completas',
  'tideW.sevenRealTidesOnOne': 'Siete mareas reales, en una escala',
  'tideW.highlight': 'Resaltar',
  'tideW.pairing': 'Pareja',
  'tideW.separation': 'Separación',
  'tideW.comparedWithTheLunarTide': 'Comparada con la marea lunar',
  'tideW.cometIce': 'Hielo de cometa',
  'tideW.aPorousWeaklyBoundNucleus':
    'Un núcleo poroso y débilmente ligado. Muy poco agarre para su tamaño, así que la balanza se inclina muy lejos.',
  'tideW.theMoon': 'La Luna',
  'tideW.iron': 'Hierro',
  'tideW.aDenseMetallicBodyMore':
    'Un cuerpo metálico denso. Más agarre para su tamaño, así que puede acercarse más antes de que la balanza se incline.',
  'tideW.stretchAgainstGrip': 'Estiramiento contra agarre',
  'tideW.distanceFromTheEarthS': 'Distancia al centro de la Tierra',
  'tideW.earthRadii': 'radios terrestres',
  'tideW.densityOfTheBody': 'Densidad del cuerpo',
  'tideW.itsOwnGravityAtIts': 'Su propia gravedad, en su superficie',
  'tideW.tidalStretchAtItsSurface': 'Estiramiento de marea, en su superficie',
  'tideW.stretchGrip': 'Estiramiento ÷ agarre',
  'tideW.theTwoAreEqualAt': 'Los dos se igualan a',
  'tideW.whatThatMeans': 'Qué significa eso',
  'tideW.bringAMoonInToward': 'Acerca una luna a Saturno',
  'tideW.distanceFromSaturnSCentre': 'Distancia al centro de Saturno',
  'tideW.saturnRadii': 'radios de Saturno',
  'tideW.densityOfTheMoon': 'Densidad de la luna',
  'tideW.porousIce': 'Hielo poroso',
  'tideW.whatSaturnSRingParticles':
    'Lo que son de verdad las partículas de los anillos de Saturno: hielo de agua, poco compactado. Este es el caso que ponen a prueba los propios anillos.',
  'tideW.solidIce': 'Hielo sólido',
  'tideW.denseUnfracturedIceTheLimit':
    'Hielo denso y sin fracturar. El límite se mueve hacia dentro, porque un cuerpo más denso se agarra a sí mismo con más fuerza.',
  'tideW.rock': 'Roca',
  'tideW.denserSoItHoldsTogether':
    'Más denso, así que se mantiene unido más cerca. El límite de Roche no es una sola distancia: depende de lo que cae.',
  'tideW.denserStillAndTheLimit':
    'Más denso todavía, y el límite se mueve de nuevo hacia dentro. Cambia de qué está hecha la luna y cambias dónde se rompe.',
  'tideW.rocheLimitBodyWithNo': 'Límite de Roche, cuerpo sin resistencia',
  'tideW.rocheLimitBodyThatKeeps':
    'Límite de Roche, cuerpo que conserva su forma',
  'tideW.stretchGripWhereYouHave': 'Estiramiento ÷ agarre donde lo has puesto',
  'tideW.verdict': 'Veredicto',
  'tideW.forComparisonTheARing':
    'Como comparación, el borde exterior del anillo A',
  'tideW.andMimasTheInnermostRound': 'Y Mimas, la luna redonda más interior',
  'tideW.aSunLikeStarFalling':
    'Una estrella parecida al Sol cayendo hacia un agujero negro',
  'tideW.blackHoleMass': 'Masa del agujero negro',
  'tideW.stellar10M': 'Estelar, 10 M☉',
  'tideW.sagittariusA4MillionM': 'Sagitario A*, 4 millones de M☉',
  'tideW.aGiant1BillionM': 'Un gigante, 1000 millones de M☉',
  'tideW.starIsTornApartAt': 'La estrella se desgarra a',
  'tideW.eventHorizonAt': 'Horizonte de sucesos a',
  'tideW.tidalRadiusHorizon': 'Radio de marea ÷ horizonte',
  'tideW.whatAnOutsideObserverSees': 'Lo que ve un observador externo',
  'hzW.howMuchStarlightReachesThe': '¿Cuánta luz estelar llega al planeta?',
  'hzW.distanceFromTheStar': 'Distancia a la estrella',
  'hzW.halfOfEarthSDistance': 'La mitad de la distancia de la Tierra.',
  'hzW.earthSDistanceFromThe': 'La distancia de la Tierra al Sol.',
  'hzW.twiceEarthSDistance': 'El doble de la distancia de la Tierra.',
  'hzW.threeTimesEarthSDistance': 'Tres veces la distancia de la Tierra.',
  'hzW.starlightReachingEachSquareMeter':
    'Luz estelar que llega a cada metro cuadrado',
  'hzW.theSameThingInPhysical': 'Lo mismo en unidades físicas',
  'hzW.earthForComparison': 'La Tierra, como comparación',
  'hzW.theSameLightSpreadFurther': 'La misma luz, repartida más lejos',
  'hzW.theStarIsNotRunning':
    'La estrella no se está quedando sin luz. Observa el trozo de luz y la cáscara sobre la que cae a medida que crece la distancia.',
  'hzW.theShell': 'La cáscara',
  'hzW.soEachSquareMeterGets': 'Así que cada metro cuadrado recibe',
  'hzW.totalEnergyCrossingTheShell': 'Energía total que cruza la cáscara',
  'hzW.theShellIsThisMany': 'La cáscara es esta cantidad de veces mayor',
  'hzW.aDimRedDwarf': 'Una enana roja tenue',
  'hzW.likeProximaCentauriTheNearest':
    'Como Próxima Centauri, la estrella más cercana al Sol.',
  'hzW.anOrangeDwarf': 'Una enana naranja',
  'hzW.likeAlphaCentauriB': 'Como Alfa Centauri B.',
  'hzW.theSun': 'El Sol',
  'hzW.theStarWeKnowBest': 'La estrella que mejor conocemos.',
  'hzW.aHotterBrighterStar': 'Una estrella más caliente y más brillante',
  'hzW.likeProcyonA': 'Como Proción A.',
  'hzW.theSamePlanetADifferent': 'El mismo planeta, otra estrella',
  'hzW.star': 'Estrella',
  'hzW.planetSDistance': 'Distancia del planeta',
  'hzW.itsLuminosity': 'Su luminosidad',
  'hzW.starlightThePlanetReceives': 'Luz estelar que recibe el planeta',
  'hzW.habitableZoneRunsFrom': 'La zona habitable va de',
  'hzW.thisPlanetIs': 'Este planeta está',
  'hzW.whereTheEdgesComeFrom': 'De dónde salen los bordes',
  'hzW.definition': 'Definición',
  'hzW.conservative': 'Conservadora',
  'hzW.optimistic': 'Optimista',
  'hzW.definitionShown': 'Definición mostrada',
  'hzW.innerEdge': 'Borde interior',
  'hzW.outerEdge': 'Borde exterior',
  'hzW.widthOfTheZone': 'Anchura de la zona',
  'hzW.earthSitsAt': 'La Tierra está a',
  'hzW.aYearOnAnEccentric': 'Un año en una órbita excéntrica',
  'hzW.eccentricity': 'Excentricidad',
  'hzW.semiMajorAxis': 'Semieje mayor',
  'hzW.runPause': 'Ejecutar / Pausar',
  'hzW.reset': '↺ Reiniciar',
  'hzW.distanceRightNow': 'Distancia ahora mismo',
  'hzW.starlightRightNow': 'Luz estelar ahora mismo',
  'hzW.closestFurthest': 'Mínima / máxima',
  'hzW.starlightAtClosestFurthest':
    'Luz estelar en el punto más cercano / más lejano',
  'hzW.rightNowThePlanetIs': 'Ahora mismo el planeta está',
  'hzW.fractionOfTheYearInside': 'Fracción del año dentro de la zona',
  'hzW.trappist1AllSevenPlanets': 'TRAPPIST-1, los siete planetas',
  'hzW.zoneDefinition': 'Definición de la zona',
  'hzW.habitableZone': 'Zona habitable',
  'hzW.mercury': 'Mercurio',
  'hzW.venus': 'Venus',
  'hzW.earth': 'La Tierra',
  'hzW.planetA': 'Planeta A',
  'hzW.planetB': 'Planeta B',
  'hzW.planetC': 'Planeta C',
  'hzW.threePlanetsSimilarStarlight': 'Tres planetas, luz estelar parecida',
  'hzW.showing': 'Mostrando',
  'rvfit.mc.title': 'Análisis de incertidumbre (opcional)',
  'rvfit.mc.hint':
    'Simula esta campaña de observación una y otra vez —las mismas épocas, las mismas incertidumbres declaradas, un sorteo de ruido nuevo cada vez— y reajusta cada una con la búsqueda que acabas de hacer. Donde caen los reajustes indica con qué precisión tus datos fijan el período.',
  'rvfit.mc.trials': 'Pruebas',
  'rvfit.mc.seed': 'Semilla de ruido',
  'rvfit.mc.seedHint':
    'La misma semilla reproduce exactamente los mismos intervalos, y la exportación la incluye.',
  'rvfit.mc.run': 'Ejecutar análisis',
  'rvfit.mc.cancel': 'Cancelar',
  'rvfit.mc.running': 'Prueba {done} de {total}…',
  'rvfit.mc.idle': 'Sin ejecutar todavía.',
  'rvfit.mc.outcome.complete':
    'Todas las pruebas se ejecutaron y dieron ajuste.',
  'rvfit.mc.outcome.canceled':
    'Detenido por ti tras {done} de {total} pruebas.',
  'rvfit.mc.outcome.partial': '{done} de {total} pruebas dieron ajuste.',
  'rvfit.mc.stale':
    'La grabación, el ajuste o el rango de búsqueda han cambiado desde que se ejecutó este análisis, así que sus intervalos ya no describen lo que hay en pantalla. Vuelve a ejecutarlo.',
  'rvfit.mc.refused.noFit':
    'No hay ningún ajuste en pantalla alrededor del cual remuestrear. Fija primero un período.',
  'rvfit.mc.refused.tooFewPoints':
    'Solo {n} medidas utilizables; esto necesita al menos {need}.',
  'rvfit.mc.refused.noUncertainties':
    'Esta campaña no declara incertidumbres, así que no hay nada que propagar. Cada campaña simulada sería idéntica a tu ajuste y el intervalo saldría nulo, lo que se leería como un período perfectamente determinado en vez de como una ausencia de barras de error. Fija una incertidumbre distinta de cero en el panel de observación y vuelve a grabar.',
  'rvfit.mc.refused.badBounds':
    'El rango de períodos no es un rango. Revisa los límites de búsqueda de arriba.',
  'rvfit.mc.refused.badTrials': 'Elige entre {min} y {max} pruebas.',
  'rvfit.mc.failed.noSearch':
    'la búsqueda de período no encontró nada que ajustar',
  'rvfit.mc.failed.notFinite':
    'el cálculo devolvió un valor que no era un número',
  'rvfit.mc.assume.model':
    'Una órbita circular con un solo acompañante. Todos los intervalos de abajo están condicionados a que ese modelo sea el correcto.',
  'rvfit.mc.assume.gaussian':
    'Los errores son gaussianos, con la desviación típica que declara cada época.',
  'rvfit.mc.assume.independent':
    'Los errores son independientes entre épocas: sin sistemáticos de noche a noche ni derivas del instrumento.',
  'rvfit.mc.assume.sigmas':
    'Las incertidumbres declaradas son correctas. Si son optimistas, todos los intervalos de aquí también lo son.',
  'rvfit.mc.assume.precision':
    'Esto mide precisión, no corrección. Un modelo equivocado puede dar un intervalo muy estrecho.',
  'rvfit.mc.assumptions': 'Estos intervalos están condicionados a:',
  'rvfit.mc.result.single':
    'Período {median} d, de {p16} a {p84} ({pct}% de las pruebas). Amplitud {kMedian} m/s, de {kP16} a {kP84}.',
  'rvfit.mc.result.multimodal': {
    one: 'Los reajustes cayeron en {n} familia separada; mira abajo.',
    other:
      'Los reajustes cayeron en {n} familias separadas. Aquí no hay un único período con barra de error: dar uno promediaría soluciones que ajustan los datos casi igual de bien y no describiría nada.',
  },
  'rvfit.mc.result.gridLimited':
    'Todas las pruebas devolvieron el mismo período, lo que significa que la rejilla de búsqueda es más gruesa que la incertidumbre que se está midiendo. No se informa ningún intervalo, porque sería un retrato de la rejilla y no de los datos.',
  'rvfit.mc.result.incomplete':
    'Se ejecutaron {done} de {total} pruebas. Los intervalos de abajo salen de esas {done}.',
  'rvfit.mc.result.canceled': 'Cancelado tras {done} de {total} pruebas.',
  'rvfit.mc.result.failures': '{n} pruebas no dieron ajuste: {why}.',
  'rvfit.mc.result.epochs':
    '{n} épocas, línea de base de {baseline} d, {samples} puntos de rejilla por prueba, semilla {seed}.',
  'rvfit.mc.families': 'Familias de alias',
  'rvfit.mc.col.share': 'Proporción',
  'rvfit.mc.col.period': 'Período (d)',
  'rvfit.mc.col.amplitude': 'K (m/s)',
  'rvfit.mc.col.trials': 'Pruebas',
  'rvfit.mc.familyRow': '{median} ({p16}–{p84})',
  'rvfit.mc.otherFamilies': {
    one: 'y {n} familia más con menos del 1% de las pruebas',
    other: 'y {n} familias más con menos del 1% de las pruebas cada una',
  },

  'rvfit.mc.plot.period': 'Períodos recuperados',
  'rvfit.mc.plot.amplitude': 'Amplitudes recuperadas',
  'rvfit.mc.plot.periodAxis': 'Período (días)',
  'rvfit.mc.plot.amplitudeAxis': 'K (m/s)',
  'rvfit.mc.plot.none': 'Todavía no hay nada que dibujar.',

  'rvfit.mc.guidance.heading': 'La precisión no es la corrección',
  'rvfit.mc.guidance.a':
    'Un intervalo estrecho dice que el ruido de tus datos no habría movido mucho la respuesta. No dice que la respuesta sea correcta. Ajusta un modelo circular a una órbita excéntrica y puedes obtener un período fijado a cuatro decimales que está equivocado en el primero: el intervalo mide el ruido, y el error del modelo no es ruido.',
  'rvfit.mc.guidance.b':
    'Así que lee juntos el intervalo y los residuos. Un intervalo estrecho con residuos estructurados significa un parámetro determinado con precisión de un modelo que no ajusta. Lo que hay que creer es la estructura de los residuos.',
  'rvfit.mc.guidance.c':
    'Y cuando los reajustes se separan en familias, esa es la respuesta honesta: los datos admiten varios períodos. Lo que elimina familias son más observaciones, u observaciones espaciadas de otra forma, no más pruebas aquí. Ejecutar diez mil pruebas hace cada intervalo más suave y las familias igual de reales.',
  // --- Widget prose, moved off the start-up path ---------------------------
  'resW.periods.title': 'Periodos medidos y las razones entre ellos',
  'resW.periods.note':
    'Los periodos se miden de las propias órbitas y se promedian sobre toda la ejecución; no se leen de una tabla. La razón de enteros pequeños más cercana se halla por fracciones continuas, que encuentran una para cualquier número: por eso importa más la última cifra de cada fila —cuánto más cerca está la razón de lo que daría el azar— que la razón misma.',
  'resW.periods.axis': 'periodo orbital, logarítmico',
  'resW.periods.scaled': 'modelo a escala: distancias ×100, reloj ×1000',
  'resW.periods.true': 'escala real',
  'resW.angle.title': 'El ángulo resonante',
  'resW.angle.note':
    'Arriba: el ángulo plegado en una vuelta. Si recorre todos los valores, los cuerpos adoptan sucesivamente todas las geometrías relativas y no hay resonancia. Abajo: el mismo ángulo desplegado, donde una circulación es una rampa y una libración es una onda. El veredicto sale del gráfico inferior, y puede legítimamente ser «aún no se puede saber».',
  'resW.conj.title': 'Dónde se alinean los dos cuerpos',
  'resW.conj.note':
    'Cada conjunción de la ejecución, trazada dos veces: dónde ocurrió en el cielo y dónde estaba el cuerpo exterior en su propia órbita en ese momento. Una resonancia aparece como un cúmulo en el segundo disco; y si ese cúmulo está en 180°, toda alineación ocurre en el afelio del cuerpo exterior.',
  'resW.conj.sky': 'longitud en el cielo',
  'resW.conj.orbit': 'posición en la órbita exterior',
  'resW.frame.title': 'El marco rotante',
  'resW.frame.note':
    'El mismo sistema visto desde un marco que gira con el secundario, fijo a la derecha y a una unidad de distancia. L4 y L5 son los dos puntos triangulares de equilibrio. En este marco un cuerpo coorbital dibuja un lazo cerrado alrededor de uno de ellos; uno que no lo sea da la vuelta entera.',
  'resW.plot.wrapped': 'ángulo, plegado en 0–360°',
  'resW.plot.unwrapped': 'el mismo ángulo, desplegado',
  'resW.empty.no-world': 'no hay ningún sistema cargado',
  'resW.empty.warming-up': 'observando: deja correr la simulación',
  'resW.empty.no-argument':
    'este sistema no tiene un par para el argumento solicitado',
  'resW.empty.no-pair': 'los cuerpos indicados no están ambos aquí',
  'resW.empty.no-secondary':
    'no hay cuerpo secundario sobre el que construir un marco rotante',
  'resW.empty.no-conjunctions': 'aún no ha ocurrido ninguna alineación',
  'resW.row.status': 'Estado',
  'resW.row.argument': 'Argumento',
  'resW.row.ratio': 'P({a}) / P({b})',
  'resW.row.watched': 'Observado durante',
  'resW.row.verdict': 'Veredicto',
  'resW.row.center': 'Centro de libración',
  'resW.row.amplitude': 'Amplitud',
  'resW.row.libration': 'Periodo de libración',
  'resW.row.circulation': 'Periodo de circulación',
  'resW.row.needed': 'Qué falta',
  'resW.row.sampling': 'Muestreo',
  'resW.row.pair': 'Par',
  'resW.row.count': 'Conjunciones vistas',
  'resW.row.skySpread': 'Dispersión en el cielo',
  'resW.row.orbitSpread': 'Dispersión en la órbita exterior',
  'resW.row.where': 'Lo que significa',
  'resW.row.frame': 'El marco gira con',
  'resW.value.periodDays': '{days} días',
  'resW.value.periodYears': '{years} años',
  'resW.value.ratio':
    '{ratio} — la más cercana es {p}:{q}, desviada un {off}% ({chance}× más cerca que el azar)',
  'resW.value.watched': '{cycles} ciclos de conjunción ({days} días)',
  'resW.value.amplitudeBound': 'al menos ±{amp}°: todavía no ha dado la vuelta',
  'resW.value.librationPeriod':
    '{days} días = {cycles} ciclos de conjunción ({certainty})',
  'resW.value.measured': 'medido',
  'resW.value.provisional': 'de una sola oscilación, provisional',
  'resW.value.librationUnresolved':
    'más largo que esta ejecución: cualquier circulación tardaría más de {cycles} ciclos de conjunción',
  'resW.value.circulationPeriod': '{days} días = {cycles} ciclos de conjunción',
  'resW.value.needed':
    'el ángulo se ha movido {drift}° hasta ahora; eso es una libración de al menos esa anchura o una circulación de {cycles} ciclos de conjunción, y nada aquí las distingue',
  'resW.value.sampling': '{n} muestras, una cada {every} días',
  'resW.value.spread': 'centrado en {mean}°, dispersión ±{spread}°',
  'resW.value.tadpole': '{kind} en torno a {center}°, amplitud ±{amp}°',
  'resW.verdict.none': 'aún no se ha medido nada',
  'resW.verdict.circulation':
    'CIRCULACIÓN: el ángulo recorre todos los valores, así que no hay resonancia',
  'resW.verdict.libration':
    'LIBRACIÓN: el ángulo se da la vuelta en lugar de completar el giro; los cuerpos están enganchados',
  'resW.verdict.stationary':
    'EQUILIBRIO: el ángulo no se ha movido en absoluto; este cuerpo está en un punto de Lagrange',
  'resW.verdict.librationProvisional':
    'LIBRACIÓN: el ángulo se dio la vuelta y regresó a donde empezó; una inversión más confirmará el periodo',
  'resW.inconclusive.one-reversal':
    'NO CONCLUYENTE: se ha dado la vuelta una vez, cosa que también hace un ángulo que circula despacio con una oscilación encima',
  'resW.inconclusive.drifting-center':
    'NO CONCLUYENTE: oscila, pero cada oscilación termina más allá que la anterior, así que el centro se desplaza',
  'resW.inconclusive.confined':
    'NO CONCLUYENTE: confinado hasta ahora, pero aún no se ha dado la vuelta, y una circulación suficientemente lenta se vería igual',
  'resW.inconclusive.ambiguous-drift':
    'NO CONCLUYENTE: esta ejecución no distingue una libración amplia de una circulación lenta',
  'resW.inconclusive.too-few-samples':
    'NO CONCLUYENTE: aún no hay muestras suficientes',
  'resW.inconclusive.too-short':
    'NO CONCLUYENTE: la ejecución es más corta que veinte ciclos de conjunción',
  'resW.inconclusive.undersampled':
    'NO CONCLUYENTE: el ángulo se mueve demasiado deprisa entre muestras para seguirlo',
  'resW.inconclusive.no-window': 'NO CONCLUYENTE: no ha transcurrido tiempo',
  'resW.where.aphelion':
    'toda alineación ocurre cerca del afelio del cuerpo exterior, en su punto más lejano',
  'resW.where.perihelion':
    'toda alineación ocurre cerca del perihelio del cuerpo exterior, en su punto más cercano',
  'resW.where.side': 'las alineaciones se agrupan, pero lejos de ambos ápsides',
  'resW.where.scattered':
    'las alineaciones están repartidas por toda la órbita',
  'resW.kind.tadpole': 'renacuajo',
  'resW.kind.horseshoe': 'herradura',
  'chaosW.title': 'Cuán separadas están las dos ejecuciones',
  'chaosW.note':
    'La distancia entre la ejecución A y la B, sumada sobre todos los cuerpos y emparejada por identidad, en cada instante de tiempo simulado. Los mismos datos en dos ejes: lineal arriba, logarítmico abajo. Una recta en la gráfica inferior es crecimiento exponencial.',
  'chaosW.plot.linear': 'separación, escala lineal',
  'chaosW.plot.log': 'separación, escala logarítmica',
  'chaosW.plot.empty': 'no hay suficientes muestras solapadas',
  'chaosW.axis.separation': 'separación',
  'chaosW.axis.logSeparation': 'log₁₀ separación',
  'chaosW.axis.time': 'tiempo simulado →',
  'chaosW.empty.no-runs':
    'Graba la ejecución A y la B en el Banco A/B y vuelve aquí.',
  'chaosW.empty.no-overlap':
    'Las dos ejecuciones no se solapan en tiempo simulado. Grábalas con duraciones parecidas.',
  'chaosW.row.status': 'Estado',
  'chaosW.row.perturbation': 'Perturbación',
  'chaosW.row.start': 'Separación al principio',
  'chaosW.row.end': 'Separación al final',
  'chaosW.row.growth': 'Creció',
  'chaosW.row.behavior': 'Comportamiento',
  'chaosW.row.window': 'Ajustado en',
  'chaosW.row.noEstimate': 'Sin tiempo de crecimiento porque',
  'chaosW.row.straightLine': 'Una recta ajusta con',
  'chaosW.row.refinement': 'Bajo refinamiento',
  'chaosW.value.perturbation': '{body}, {axis}, {km}',
  'chaosW.value.window': 't = {from} a {to} s  ({efolds} factores e)',
  'chaosW.value.resolved':
    'resuelto: los tiempos de crecimiento coinciden dentro del {spread}%',
  'chaosW.verdict.none': 'todavía no se ha medido nada',
  'chaosW.verdict.identical':
    'las dos ejecuciones son idénticas: la simulación es determinista',
  'chaosW.verdict.bounded':
    'acotada: las dos ejecuciones se mantienen próximas',
  'chaosW.verdict.linear':
    'crece en proporción al tiempo: eso es deriva, no caos',
  'chaosW.verdict.saturated':
    'saturada: las ejecuciones están tan separadas como permite este sistema',
  'chaosW.verdict.exponential':
    'exponencial, tiempo de crecimiento {tau} s  (r² = {r2})',
  'chaosW.reject.too-few-points':
    'hay muy pocas muestras utilizables para ajustar nada',
  'chaosW.reject.too-little-range':
    'la separación no creció los suficientes factores e. Por debajo de tres, una recta puede imitar una exponencial.',
  'chaosW.reject.too-short':
    'el intervalo ajustado es más corto que dos tiempos de crecimiento',
  'chaosW.reject.poor-fit':
    'una exponencial no ajusta lo bastante bien como para citar una escala temporal',
  'chaosW.reject.not-growing': 'la separación no está creciendo',
  'chaosW.reject.no-window':
    'ningún intervalo de la ejecución sirve para un ajuste',
  'chaosW.reject.insufficient': 'no hay datos suficientes',
  'chaosW.unresolved.need-two-estimates':
    'vuelve a grabar la comparación con un paso temporal menor u otro integrador',
  'chaosW.unresolved.behavior-changed':
    'NO RESUELTO: el comportamiento mismo cambió con la numérica',
  'chaosW.unresolved.timescale-moved':
    'NO RESUELTO: el tiempo de crecimiento se movió con el paso temporal, así que es una propiedad del integrador',
  'energyW.theMoon': 'la Luna',
  'energyW.earth': 'la Tierra',
  'energyW.jupiter': 'Júpiter',
  'energyW.theSun': 'el Sol',
  'energyW.total': 'TOTAL',
  'energyW.doesItComeBack': '¿Vuelve?',
  'energyW.launchSpeed': 'Velocidad de lanzamiento',
  'energyW.slow6KmS': 'Lento: 6 km/s',
  'energyW.orbit78KmS': 'Órbita: 7,8 km/s',
  'energyW.boundary109KmS': 'Frontera: 10,9 km/s',
  'energyW.fast14KmS': 'Rápido: 14 km/s',
  'energyW.clearlyGoneItLeavesAlong':
    'Claramente se ha ido. Se marcha por una trayectoria abierta y todavía le sobra velocidad cuando está muy lejos.',
  'energyW.run': 'Ejecutar',
  'energyW.reset': '↺ Reiniciar',
  'energyW.totalEnergy': 'Energía total',
  'energyW.escapeSpeedFromHere': 'Velocidad de escape desde aquí',
  'energyW.furthestItGets': 'Hasta dónde llega',
  'energyW.energyAroundOneOrbit': 'Energía a lo largo de una órbita',
  'energyW.clickAPlanetInThe': 'Pulsa un planeta en la simulación',
  'energyW.watching': 'Observando',
  'energyW.energyOfMotion': 'Energía de movimiento',
  'energyW.howMuchTheTotalHas': 'Cuánto se ha movido el total',
  'energyW.whereItIs': 'Dónde está',
  'energyW.whatMakesEscapeHard': '¿Qué hace difícil escapar?',
  'energyW.escapeSpeedFromFourReal':
    'Velocidad de escape desde cuatro cuerpos reales. Mueve el deslizador para empezar más lejos y observa cómo caen todas las barras.',
  'energyW.startDistance': 'Distancia inicial',
  'energyW.bodyRadius': '× radio del cuerpo',
  'energyW.atTheSurface': 'En la superficie',
  'energyW.twiceAsFarOut': 'Al doble de distancia',
  'energyW.tenRadiiOut': 'A diez radios',
  'energyW.startingDistance': 'Distancia de partida',
  'energyW.oneLawThreeShapes': 'Una ley, tres formas',
  'energyW.theSamePlanetTheSame':
    'El mismo planeta, el mismo punto de lanzamiento, la misma ley de la gravedad. Solo cambia la velocidad.',
  'energyW.speedAsAFractionOf':
    'Velocidad, como fracción de la velocidad de escape',
  'energyW.belowEscape': 'Por debajo del escape',
  'energyW.exactlyEscape': 'Exactamente el escape',
  'energyW.aboveEscape': 'Por encima del escape',
  'energyW.shapeOfThePath': 'Forma de la trayectoria',
  'energyW.escapeSpeedHere': 'Velocidad de escape aquí',
  'energyW.belowEscapeEllipse': 'por debajo del escape: elipse',
  'energyW.escapeExactlyParabola': 'escape exacto: parábola',
  'energyW.aboveEscapeHyperbola': 'por encima del escape: hipérbola',
  // --- El cuaderno de pruebas --------------------------------------------------
  'nb.title': 'Cuaderno de pruebas',
  'nb.intro':
    'Mediciones que has guardado. Cada una queda congelada tal como se tomó, con las condiciones en que se tomó; las palabras son tuyas y puedes revisarlas, los números no. Ordénalas como se desarrolla tu argumento.',
  'nb.empty':
    'Aún no has guardado nada. Guarda un ajuste desde el espacio de velocidad radial, o un resultado del banco A/B, y aparecerá aquí.',
  'nb.untitled': 'Medición sin título',
  'nb.unknownTarget': 'un objetivo sin nombre',
  'nb.unknownScenario': 'un escenario sin nombre',
  'nb.nothingToSave': 'Todavía no hay ningún resultado terminado que guardar.',
  'nb.kind.measured': 'medido',
  'nb.kind.analytic': 'predicho',
  'nb.kind.truth': 'revelado',
  'nb.field.title': 'Encabezado',
  'nb.field.claim': 'Afirmación',
  'nb.field.evidence': 'Pruebas que la respaldan',
  'nb.field.limitations': 'Limitaciones',
  'nb.placeholder.claim': '¿Qué crees que muestra esta medición? Una frase.',
  'nb.placeholder.evidence':
    '¿Cuáles de los números de arriba lo respaldan, y con qué precisión?',
  'nb.placeholder.limitations':
    '¿Qué no resolvería esta medición, por buena que parezca? Una por línea.',
  'nb.action.save': 'Guardar en el cuaderno',
  'nb.action.report': 'Informe',
  'nb.action.report.hint':
    'Descargar un PDF del cuaderno: cada entrada con sus números, su figura, tus palabras y las condiciones en que se tomó.',
  'nb.action.download': 'Descargar',
  'nb.action.download.hint':
    'Descargar el cuaderno como archivo, para guardarlo o llevarlo a otro equipo. Es también la respuesta cuando el navegador se niega a almacenarlo.',
  'nb.action.restore': 'Restaurar',
  'nb.action.restore.hint':
    'Cargar un archivo de cuaderno. Las entradas que ya tienes se reemplazan por sus copias guardadas en vez de duplicarse.',
  'nb.action.close': 'Cerrar el cuaderno',
  'nb.action.up': 'Mover «{title}» antes',
  'nb.action.down': 'Mover «{title}» después',
  'nb.action.delete': 'Eliminar «{title}»',
  'nb.confirm.delete':
    '¿Eliminar «{title}»? La medición no se puede volver a tomar en un mundo que ya ha cambiado, y esto no se puede deshacer.',
  'nb.draft.heading': 'Guardar esta medición',
  'nb.draft.hint':
    'Los números ya están congelados, así que puedes tomarte tu tiempo con las palabras: cambiar la simulación ahora no alterará lo capturado.',
  'nb.draft.save': 'Guardarla',
  'nb.draft.discard': 'Descartar',
  'nb.entry.results': 'Lo que se registró',
  'nb.entry.conditions': 'Condiciones en que se tomó',
  'nb.entry.data': 'Los datos y lo que se hizo con ellos',
  'nb.entry.checksum': 'suma de control {code}',
  'nb.entry.figure': {
    one: 'Figura: {title} ({n} serie, dibujada en el informe)',
    other: 'Figura: {title} ({n} series, dibujadas en el informe)',
  },
  'nb.entry.tampered':
    'Esta entrada ya no coincide con su propia suma de control, así que sus números se cambiaron fuera de Gravitas. Se conserva tal como llegó y el informe lo indica.',
  'nb.save.ok': '{n} de {max} entradas · {pct}% del espacio usado',
  'nb.save.unavailable':
    'Este navegador no almacenará nada, así que el cuaderno solo existe en esta pestaña. Descárgalo antes de cerrar la página.',
  'nb.save.quota':
    'Tu navegador se negó a almacenar el cuaderno: probablemente esté lleno. El cuaderno sigue en pantalla; descárgalo ahora.',
  'nb.save.too-large':
    'Una entrada ocupa {bytes} KB, por encima del límite de {limit} KB por entrada. Sigue en pantalla; descarga el cuaderno.',
  'nb.save.total-exceeded':
    'El cuaderno ocupa {bytes} KB, por encima del límite de {limit} KB. Elimina una entrada, o descarga el cuaderno y empieza uno nuevo.',
  'nb.save.too-many':
    'El cuaderno tiene todas las entradas que puede tener ({limit}). Elimina una, o descarga este cuaderno y empieza otro.',
  'nb.save.from-a-newer-version':
    'El cuaderno almacenado lo escribió una versión más nueva de Gravitas y no se ha abierto, así que no se ha sobrescrito nada.',
  'nb.save.unreadable':
    'No se pudo leer el cuaderno almacenado. Está intacto; las entradas nuevas no se guardan hasta que decidas.',
  'failure.corrupt.title': 'No se pueden leer los datos guardados',
  'failure.corrupt.body':
    'No se ha modificado. Consérvalos, exporta una copia o descártalos una vez exportados.',
  'failure.corrupt.keep': 'Conservar',
  'failure.corrupt.export': 'Exportar una copia',
  'failure.corrupt.discard': 'Descartar',
  'nb.save.tooLarge': 'Ese archivo es demasiado grande para ser un cuaderno.',
  'nb.save.notJson': 'Ese archivo no se puede leer como un cuaderno.',
  'nb.save.notAnObject': 'Ese archivo no es un cuaderno.',
  'nb.save.notANotebook': 'Ese archivo no es un cuaderno de Gravitas.',
  'nb.save.noVersion': 'Ese archivo de cuaderno no indica de qué versión es.',
  'nb.save.tooNew':
    'Ese cuaderno lo escribió una versión más nueva de Gravitas.',
  'nb.save.noEntries': 'Ese archivo de cuaderno no contiene ninguna entrada.',
  'nb.save.tooManyEntries':
    'Ese archivo de cuaderno tiene más entradas de las que puede tener un cuaderno.',
  'nb.save.not-an-entry':
    'Ese archivo de cuaderno contiene algo que no es una entrada.',
  'nb.save.no-id': 'Una entrada de ese archivo no tiene identidad.',
  'nb.save.no-snapshot':
    'Una entrada de ese archivo no contiene ninguna medición registrada.',
  'nb.save.no-quantities':
    'Una entrada de ese archivo no registra ningún número.',
  'nb.save.bad-quantity':
    'Una entrada de ese archivo contiene un número ilegible.',
  'nb.save.unknown-kind':
    'Una entrada de ese archivo etiqueta un número de una forma que esta versión no conoce.',
  'nb.save.bad-figure':
    'Una entrada de ese archivo contiene una figura ilegible.',
  'nb.source.rv-fit': 'Ajuste de velocidad radial',
  'nb.source.bench-comparison': 'Comparación A/B',
  'nb.source.bench-reliability': 'Comprobación de fiabilidad',
  'nb.source.bench-sweep': 'Barrido de parámetro',
  'nb.prov.scenario': 'Escenario',
  'nb.prov.target': 'Objetivo',
  'nb.prov.simTime': 'Tiempo de simulación',
  'nb.prov.days': '{d} días',
  'nb.prov.seed': 'Semilla',
  'nb.prov.world': 'Generación del mundo',
  'nb.prov.interventions': 'Cambios manuales previos a esta medición',
  'nb.prov.revision': 'Compilación',
  'nb.prov.numerical': 'Ajustes numéricos',
  'nb.prov.step': 'paso máx. {v}',
  'nb.prov.speed': 'velocidad {v}',
  'nb.prov.geometry': 'Geometría de observación',
  'nb.prov.geometryValue': 'ángulo de posición {pa}°, inclinación {inc}°',
  'nb.prov.frame': 'Sistema de referencia',
  'nb.prov.quality': 'Renderizado durante la medición',
  'nb.prov.qualityValue': 'nivel {tier}, {fps} fps',
  'nb.prov.units': 'Unidades',
  'nb.prov.flags': 'Advertencias',
  'nb.prov.stateHash': 'Estado inicial',
  'nb.flag.truth-revealed':
    'la verdad de la simulación ya se había revelado antes de guardar esto',
  'nb.flag.degraded-epochs':
    'algunas épocas estaban degradadas y se descartaron',
  'nb.flag.unverified-epochs': 'algunas épocas no estaban verificadas',
  'nb.flag.weights-assumed':
    'las incertidumbres se supusieron, así que no hay chi-cuadrado reducido',
  'nb.flag.structured-residuals':
    'los residuos aún tienen forma, así que el modelo no es suficiente',
  'nb.flag.multivariable': 'más de una variable difería entre las ejecuciones',
  'nb.flag.bench-warning':
    'el banco emitió una advertencia sobre esta comparación',
  'nb.flag.canceled': 'la ejecución se canceló antes de terminar',
  'nb.flag.failed-trials': 'algunas pruebas no produjeron resultado',
  'nb.flag.reliability-check': 'esto es una comparación de dos tamaños de paso',
  'nb.flag.verdict-converging':
    'reducir el paso a la mitad no movió el resultado',
  'nb.flag.verdict-unresolved': 'reducir el paso a la mitad movió el resultado',
  'nb.flag.verdict-diverged':
    'las trayectorias se separaron mientras el agregado se mantuvo: caos, no un paso malo',
  'nb.flag.verdict-incomparable': 'las dos ejecuciones no medían lo mismo',
  'nb.rv.title': 'Ajuste de velocidad radial de {target}',
  'nb.rv.mcPeriod': 'Período, con intervalo de Monte Carlo',
  'nb.rv.mcK': 'K, con intervalo de Monte Carlo',
  'nb.rv.mcNote':
    'la mitad del rango entre los percentiles 16 y 84 sobre {n} pruebas, semilla {seed}',
  'nb.rv.mcFamilies': 'Familias de alias en las que se separaron los reajustes',
  'nb.rv.mcTopFamily':
    'la más poblada es {period} d, con el {pct}% de las pruebas; ningún intervalo único es significativo',
  'nb.flag.uncertainty-analyzed':
    'se guardó un análisis de incertidumbre con esta medición',
  'nb.flag.uncertainty-multimodal':
    'los reajustes se separaron en varias familias de alias, así que no se da un intervalo único',
  'nb.flag.uncertainty-canceled':
    'el análisis de incertidumbre se detuvo antes de terminar',
  'nb.flag.uncertainty-partial':
    'algunas pruebas de incertidumbre no dieron ajuste',
  'nb.flag.uncertainty-grid-limited':
    'el intervalo de incertidumbre se retuvo por estar limitado por la rejilla',
  'nb.flag.uncertainty-refused':
    'se intentó un análisis de incertidumbre y fue rechazado',
  'nb.flag.uncertainty-stale':
    'existe un análisis de incertidumbre pero se calculó para otro ajuste, así que no se adjunta',
  'nb.rv.period': 'Período',
  'nb.rv.K': 'Semiamplitud de velocidad K',
  'nb.rv.msini': 'da M sin i, no una masa',
  'nb.rv.gamma': 'Velocidad sistémica',
  'nb.rv.rms': 'RMS de los residuos',
  'nb.rv.chi2': 'Chi cuadrado reducido',
  'nb.rv.chi2Note':
    'del modelo tal como está ajustado a mano, no de uno reajustado',
  'nb.rv.truthPeriod': 'Período (simulación)',
  'nb.rv.truthK': 'K (simulación)',
  'nb.rv.figure': 'Velocidades plegadas sobre el período de prueba',
  'nb.rv.phase': 'Fase',
  'nb.rv.velocity': 'Velocidad radial (m/s)',
  'nb.rv.observed': 'Observado',
  'nb.rv.model': 'Modelo circular',
  'nb.rv.evidence':
    'Se ajustaron {used} épocas, con un RMS de residuos de {rms} m/s.',
  'nb.rv.limit.model':
    'Un modelo circular de un solo acompañante: una órbita excéntrica o un segundo acompañante aparecerían como estructura en los residuos, no como un período peor.',
  'nb.rv.limit.msini':
    'Solo se mide la componente en la línea de visión, así que K restringe M sin i y no una masa.',
  'nb.rv.limit.revealed':
    'La verdad de la simulación se reveló antes de guardar esto, así que cualquier coincidencia de abajo no es una comprobación independiente.',
  'nb.bench.title': 'Comparación A/B: {name}',
  'nb.bench.runA': '{metric}, ejecución A',
  'nb.bench.runB': '{metric}, ejecución B',
  'nb.bench.figure': '{metric} frente al tiempo simulado',
  'nb.bench.time': 'Muestra',
  'nb.bench.evidence': 'Las ejecuciones diferían en: {changed}.',
  'nb.bench.evidenceNone':
    'No se registró ninguna diferencia de parámetros entre las dos ejecuciones.',
  'nb.bench.limit.oneSeed':
    'Una semilla y un par de ejecuciones: esto muestra lo que pasó, no con qué frecuencia pasa.',
  'nb.bench.limit.multivariable':
    'Difería más de una variable, así que la comparación no aísla ninguna en particular.',
  'nb.sweep.title': '{parameter} barrido en {scenario}',
  'nb.sweep.trials': 'Pruebas que produjeron resultado',
  'nb.sweep.duration': 'Duración simulada por prueba',
  'nb.sweep.durationNote': 'la misma para todas las pruebas',
  'nb.sweep.min': '{metric}, mínimo',
  'nb.sweep.max': '{metric}, máximo',
  'nb.sweep.figure': '{metric} frente a {parameter}',
  'nb.sweep.changed':
    '{metric} cambia con {parameter} a lo largo del rango barrido, {direction}.',
  'nb.sweep.flat':
    '{metric} no cambia con {parameter} a lo largo del rango barrido, más allá de la tolerancia declarada.',
  'nb.sweep.dir.increasing': 'creciendo en todo el rango',
  'nb.sweep.dir.decreasing': 'decreciendo en todo el rango',
  'nb.sweep.dir.flat': 'sin una dirección constante',
  'nb.sweep.noSummary':
    'Demasiadas pocas pruebas tuvieron éxito para resumir una tendencia.',
  'nb.sweep.limit.oneVariable':
    'Se barrió una variable y se mantuvo todo lo demás: nada de aquí dice cómo interactúan los parámetros.',
  'nb.sweep.limit.failed':
    '{n} pruebas no produjeron resultado, así que el rango no está muestreado de forma uniforme.',
  'nb.sweep.limit.canceled':
    'El barrido se canceló, así que el rango no se cubrió como estaba previsto.',
  'nb.rel.title': 'Comprobación de fiabilidad: {scenario}',
  'nb.rel.coarse': '{metric} con el paso de trabajo',
  'nb.rel.fine': '{metric} con la mitad del paso',
  'nb.rel.agrees': 'sin cambio dentro de {tolerance}',
  'nb.rel.moved': 'se movió más de {tolerance}',
  'nb.rel.cost': 'Coste en tiempo real de la comprobación',
  'nb.rel.costNote': 'las dos ejecuciones juntas',
  'nb.rel.earlyWorst': 'Peor discrepancia inicial entre las trayectorias',
  'nb.rel.earlyNote': 'en las primeras {n} muestras',
  'nb.rel.worst': 'Peor discrepancia en toda la ejecución',
  'nb.rel.worstNote': 'relativa al rango de la magnitud',
  'nb.rel.evidence':
    'El mismo estado se ejecutó con un paso de {coarse} y con uno de {fine}, y ambos se compararon frente a una tolerancia de {tolerance}.',
  'nb.rel.limit.conservation':
    'Conservar la energía no es lo mismo que seguir la trayectoria correcta: un esquema puede conservar bien y aun así ir por el camino equivocado.',
  'nb.rel.limit.chaos':
    'En un sistema caótico dos ejecuciones útiles acaban separándose, así que una separación no es por sí misma señal de un paso mal elegido.',
  'nb.rel.limit.noFigure':
    'Solo se guardan los estadísticos resumen de las dos trayectorias, no las trayectorias en sí.',
  'nb.rel.limit.verdict.converging':
    'Reducir el paso a la mitad dejó el resultado igual. Es la afirmación más fuerte que respalda una comprobación de convergencia; no es afirmar que la respuesta sea correcta.',
  'nb.rel.limit.verdict.unresolved':
    'Reducir el paso a la mitad movió el resultado, así que esta medición describe el paso de integración tanto como el sistema.',
  'nb.rel.limit.verdict.diverged':
    'Las trayectorias se separaron mientras el agregado se mantuvo. Cita el estadístico, no la trayectoria.',
  'nb.rel.limit.verdict.incomparable':
    'Las dos ejecuciones no medían lo mismo, así que no se puede concluir nada de su coincidencia o discrepancia.',
  'nb.report.title': 'Cuaderno de pruebas',
  'nb.report.subtitle':
    'Mediciones guardadas de una sesión de Gravitas, cada una con las condiciones en que se tomó.',
  'nb.report.footer': 'Gravitas — cuaderno de pruebas',
  'nb.report.student': 'Guardado por',
  'nb.report.anonymous': 'sin indicar',
  'nb.report.generated': 'Informe generado',
  'nb.report.build': 'Compilación',
  'nb.report.entries': 'Entradas',
  'nb.report.howToRead': 'Cómo leer los números',
  'nb.report.readMeasured':
    'medido: obtenido de los datos que produjo el instrumento.',
  'nb.report.readAnalytic':
    'predicho: lo que dice un modelo de forma cerrada que debería pasar, no una observación.',
  'nb.report.readTruth':
    'revelado: leído del propio estado de la simulación. Disponible solo porque esto es una simulación, y no es una medición.',
  'nb.report.tampered': {
    one: '{n} entrada ya no coincide con su propia suma de control; mira la nota sobre ella más abajo.',
    other:
      '{n} entradas ya no coinciden con sus propias sumas de control; mira las notas sobre ellas más abajo.',
  },
  'nb.report.source': 'Origen',
  'nb.report.captured': 'Capturado',
  'nb.report.checksum': 'Suma de control',
  'nb.report.entryTampered':
    'Esta entrada no coincide con su propia suma de control: sus números se cambiaron fuera de Gravitas.',
  'nb.report.results': 'Lo que se registró',
  'nb.report.data': 'Los datos y lo que se hizo con ellos',
  'nb.report.colQuantity': 'Magnitud',
  'nb.report.colValue': 'Valor',
  'nb.report.colKind': 'Tipo',
  'nb.report.colNote': 'Nota',
  'nb.report.figure': 'Figura',
  'nb.report.conditions': 'Condiciones en que se tomó',
  'nb.report.noValue': 'no registrado',
  'nb.unc.failed': 'sin resultado',
  'nb.unc.notConstrained': 'no acotado',
  'nb.unc.method.data': 'datos',
  'nb.unc.method.data.tip':
    'La incertidumbre es la dispersión o las barras de error de las mediciones.',
  'nb.unc.method.model': 'modelo',
  'nb.unc.method.model.tip':
    'La incertidumbre es el error propio del modelo, como el de un integrador, y más datos no lo reducirían.',
  'nb.unc.method.scaled': 'reescalada',
  'nb.unc.method.scaled.tip':
    'La incertidumbre de los datos se reescaló para que el modelo ajuste tan bien como dice la dispersión que puede.',
  'nb.unc.method.profile': 'perfil',
  'nb.unc.method.profile.tip':
    'La incertidumbre se lee de lo rápido que empeora el ajuste al mover el valor, y puede ser asimétrica.',
  'nb.unc.method.propagated': 'propagada',
  'nb.unc.method.propagated.tip':
    'La incertidumbre se propagó desde las de las entradas a primer orden.',
  'nb.unc.method.stated': 'dada',
  'nb.unc.method.stated.tip':
    'La incertidumbre se dio, no se estimó a partir de nada.',
  'nb.unc.method.limit': 'límite',
  'nb.unc.method.limit.tip':
    'No se detectó nada, así que el valor es una cota, no una medición.',
  'nb.unc.method.exact': 'exacto',
  'nb.unc.method.exact.tip':
    'El análisis tomó el valor como exacto: no se estimó nada.',
  'nb.report.notRecorded': 'no registrado',
  'inv.filter.search.placeholder': 'Buscar por título, tema o materia',
  'inv.filter.query': 'Búsqueda',
  'inv.filter.subject': 'Materia',
  'inv.filter.subject.any': 'Cualquier materia',
  'inv.filter.subject.option': '{subject} ({n})',
  'inv.filter.length': 'Tiempo necesario',
  'inv.filter.length.any': 'Cualquier duración',
  'inv.filter.length.demo': 'Demostración (25 min o menos)',
  'inv.filter.length.period': 'Una clase (hasta 50 min)',
  'inv.filter.length.long': 'Más de una clase (50 min o más)',
  'inv.filter.calculation': 'Cálculo',
  'inv.filter.calculation.any': 'Cualquier cantidad de cálculo',
  'inv.filter.calculation.none': 'Sin números que calcular',
  'inv.filter.calculation.some': 'Unos pocos números que calcular',
  'inv.filter.calculation.lots': 'Varios números que calcular',
  'inv.filter.progress': 'Progreso',
  'inv.filter.progress.any': 'Cualquier progreso',
  'inv.filter.progress.new': 'Sin empezar',
  'inv.filter.progress.going': 'En curso',
  'inv.filter.progress.done': 'Terminadas',
  'inv.filter.clear': 'Quitar filtros',
  'inv.filter.count': {
    one: '{n} de {total} investigaciones coincide',
    other: '{n} de {total} investigaciones coinciden',
  },
  'inv.tag.chaos': 'Caos',
  'inv.tag.compact-objects': 'Objetos compactos',
  'inv.tag.exoplanets': 'Exoplanetas',
  'inv.tag.galaxies': 'Galaxias',
  'inv.tag.gravity': 'Gravedad',
  'inv.tag.habitability': 'Habitabilidad',
  'inv.tag.observing': 'Observación',
  'inv.tag.orbits': 'Órbitas',
  'inv.tag.resonance': 'Resonancia',
  'inv.tag.solar-system': 'El sistema solar',
  'inv.tag.spaceflight': 'Vuelo espacial',
  'inv.tag.stellar-evolution': 'Evolución estelar',
  'inv.tag.waves': 'Ondas gravitacionales',
  'inv.tag.stars': 'Estrellas',
  'inv.empty.search': 'Nada coincide con «{query}».',
  'inv.empty.filters': 'Ninguna investigación cumple todo eso a la vez.',
  'inv.empty.relax': {
    one: 'Ignorar {filter}: {n} investigación',
    other: 'Ignorar {filter}: {n} investigaciones',
  },
  // --- Los recorridos ---------------------------------------------------------
  'inv.seq.heading': 'Recorridos',
  'inv.seq.intro':
    'Cada investigación se sostiene sola, pero algunas se apoyan en otras. Estos son órdenes que funcionan, con lo que cada paso da por hecho.',
  'inv.seq.all': 'Todas las investigaciones',
  'inv.seq.needs': 'Da por hecho que ya hiciste: {lessons}.',
  'inv.seq.needs.none': 'No da nada por hecho. Empieza aquí.',
  'inv.seq.fit.demo': 'Cabe en una demostración',
  'inv.seq.fit.period': 'Cabe en una clase',
  'inv.seq.fit.long': 'Más larga que una clase',
  'inv.seq.assign':
    'Recorta una actividad más corta de esta investigación con el generador de actividades',
  'inv.seq.sky.title': 'El cielo',
  'inv.seq.sky.blurb':
    'Dónde están las cosas en el cielo y por qué se mueven: el giro de las estrellas, el año del Sol, las fases de la Luna y los eclipses, los lazos de los planetas, y luego planificar una noche en un telescopio. La primera secuencia para un curso introductorio; cada una dura de 10 a 20 minutos.',
  'inv.seq.sky.the-turning-sky':
    'Empieza aquí: coordenadas, tiempo sidéreo y los cuatro minutos.',
  'inv.seq.sky.the-sun-through-the-year':
    'La altura del Sol y la duración del día a lo largo del año, y las estaciones.',
  'inv.seq.sky.phases-and-eclipses':
    'Las fases de la Luna y por qué los eclipses son raros.',
  'inv.seq.sky.wanderers-on-the-sky':
    'Los lazos de los planetas, desde el cielo y desde arriba; va con Por qué Marte va hacia atrás.',
  'inv.seq.sky.plan-a-night':
    'Ponlo a trabajar: elige objetivos para una noche en un telescopio.',

  'inv.seq.gravity.title': 'Gravedad y órbitas',
  'inv.seq.gravity.blurb':
    'De la forma de una órbita a moverse entre dos, y luego un tercer cuerpo, los agujeros negros y las ondas gravitacionales. Empieza con las leyes de Kepler: todo lo demás vuelve a ellas.',
  'inv.seq.gravity.keplers-laws':
    'Las tres leyes, medidas en lugar de recitadas. Todo lo que viene después remite a la elipse y a la relación período–tamaño que encuentras aquí.',
  'inv.seq.gravity.retrograde-motion':
    'La ley de los períodos de Kepler aplicada a un enigma: por qué Marte parece hacer un lazo. Un cambio de marco, no de física.',
  'inv.seq.gravity.power-law-gravity':
    '¿Cómo serían las órbitas si la gravedad decayera de otra manera? Muestra qué partes de las leyes de Kepler dependen del inverso del cuadrado.',
  'inv.seq.gravity.orbital-energy':
    'Por qué una órbita más rápida es más baja. La contabilidad de energía de aquí es lo que hace que un impulso de transferencia tenga sentido en vez de parecer al revés.',
  'inv.seq.gravity.tides':
    'Una gravedad que cambia a lo largo de un cuerpo: por qué los océanos suben dos veces al día y por qué las lunas acaban mirando a su planeta.',
  'inv.seq.gravity.hohmann-transfer':
    'La forma más barata de pasar entre dos órbitas circulares, planificada y volada. Corta como para hacerla en demostración una vez asentado el argumento energético.',
  'inv.seq.gravity.gravity-assist':
    'La otra forma de cambiar de órbita: tomar prestado de un planeta en vez de gastar combustible. Acompaña a la investigación de transferencia más que continuarla.',
  'inv.seq.gravity.lagrange-points':
    'Los puntos de equilibrio del problema restringido y el marco giratorio donde viven. Ese marco es en lo que se apoya la siguiente investigación.',
  'inv.seq.gravity.when-orbits-lock':
    'La introducción más suave a un tercer cuerpo: pequeños tirones repetidos que se suman. Solo necesita el modelo de dos cuerpos.',
  'inv.seq.gravity.butterfly-effect':
    'Dependencia sensible, medida con una separación que ves crecer. Mucho más convincente después de haber visto una órbita que se queda donde está.',
  'inv.seq.gravity.black-holes':
    'La energía orbital llevada al límite: ¿cuánto se puede acercar algo en órbita y qué significa escapar cuando nada escapa?',
  'inv.seq.gravity.what-is-a-gravitational-wave':
    'No supone física previa y no hay nada que leer antes. Qué tiene que estar moviéndose, qué viaja, qué se estira y cómo lo nota un instrumento.',
  'inv.seq.gravity.listening-to-spacetime':
    'El mismo instrumento llevado mucho más lejos: medir una fuente a partir de su señal, y comparar un modelo con lo que dos detectores registraron de verdad. Mucho más fácil si has hecho la primera, pero no depende de ella.',
  'inv.seq.light.title': 'Luz y estrellas',
  'inv.seq.light.blurb':
    'Lo que lleva la luz de las estrellas: color y temperatura, líneas espectrales y movimiento, y luego qué son las estrellas, cómo se pesan, cómo funcionan por dentro y cómo terminan. Las trece primeras son el camino, y las tres primeras duran de 15 a 25 minutos; las doce de «En profundidad» van más lejos: espectros y gravedad, el diagrama HR, las vidas de las estrellas en números, masas y radios, poblaciones, rotación y erupciones, explosiones y las variables que miden distancias. Cada investigación dice lo que deja fuera.',
  'inv.seq.light.color-and-temperature':
    'Empieza aquí: por qué una estrella caliente es azul y una fría roja, y cómo leer una temperatura en un color.',
  'inv.seq.light.what-a-spectrum-is-made-of':
    'Un espectro dividido en sus tipos: continuo, de emisión y de absorción, y lo que cada uno dice del gas.',
  'inv.seq.light.lines-and-motion':
    'Las mismas líneas, desplazadas: la velocidad en la línea de visión a partir del efecto Doppler.',
  'inv.seq.light.a-universe-of-stars':
    'Brillo, distancia y luminosidad juntos: el diagrama de Hertzsprung–Russell, hecho con estrellas reales. No hace falta otra investigación antes.',
  'inv.seq.light.weighing-stars':
    'Órbitas de binarias convertidas en masas: la única forma directa de pesar una estrella.',
  'inv.seq.light.scaling-the-main-sequence':
    'Por qué las estrellas más masivas brillan tanto más: las leyes de escala que salen del equilibrio interior de una estrella.',
  'inv.seq.light.inside-a-star':
    'El equilibrio que sostiene una estrella y lo que cambia cuando se rompe. Necesita antes Las vidas de las estrellas.',
  'inv.seq.light.lives-of-stars':
    'Sigue estrellas de distintas masas del nacimiento a la muerte y lee sus edades en el diagrama.',
  'inv.seq.light.the-limit':
    'Donde acaba la muerte de una estrella: el límite de masa de una enana blanca y lo que hay más allá.',
  'inv.seq.light.two-clusters-two-ages':
    'Ajusta una edad y una distancia a dos cúmulos sintéticos, y mira cuánto se mueve la edad al cambiar la metalicidad supuesta.',
  'inv.seq.light.how-old-is-this-white-dwarf':
    'Lee cuánto tiempo lleva enfriándose una enana blanca y mantén el error de la ley de enfriamiento aparte de la incertidumbre de la medida. Necesita antes El límite.',
  'inv.seq.light.from-star-to-remnant':
    'De la masa con que nace una estrella a lo que deja: una enana blanca, una estrella de neutrones o un agujero negro, con las probabilidades. Necesita antes El límite y Las vidas de las estrellas.',
  'inv.seq.light.cluster-membership':
    'Datos reales de un cúmulo real: qué estrellas pertenecen a él, según sus movimientos. Usa el diagrama y la idea de población.',
  'inv.seq.planets.title': 'Planetas y exoplanetas',
  'inv.seq.planets.blurb':
    'Los dos métodos que han encontrado casi todos los planetas conocidos, usados juntos en una estrella desconocida, y luego si algún lugar es habitable y qué hacen dos estrellas a un planeta. Investigaciones largas: planea dos sesiones o deja parte para casa. Mejor después de Gravedad y órbitas.',
  'inv.seq.planets.transit-photometry':
    'Profundidad, duración y ruido, a partir de una curva de luz que mides tú. El vocabulario que usa el resto del recorrido.',
  'inv.seq.planets.radial-velocity':
    'La otra mitad del cuadro: lo que hace la estrella. El tránsito da el tamaño, esto da la masa, y ninguno por separado da una densidad.',
  'inv.seq.planets.detect-this-planet':
    'Un sistema desconocido con los dos instrumentos y sin solucionario. Vale la pena solo cuando ambos métodos resultan familiares.',
  'inv.seq.planets.design-the-schedule':
    'El mismo argumento en el instrumento real, donde la campaña dura minutos y no se puede rebobinar. Haz antes la versión analítica; esta te pide planificar tú la observación.',
  'inv.seq.planets.goldilocks-question':
    'Qué dice y qué no dice una detección sobre si algún sitio es habitable. Necesita la investigación de tránsitos; la de velocidad radial ayuda.',
  'inv.seq.planets.extending-an-experiment':
    'Un experimento de veinte planetas ampliado en Python a una poblaci\u00f3n, con lo que cubre su intervalo y lo que no. Necesita la p\u00e1gina de c\u00e1lculo y conexi\u00f3n.',
  'inv.seq.planets.refitting-a-transit':
    'El modelo de tr\u00e1nsito del panel de ajuste, ajustado de nuevo por otro camino en Python, y qu\u00e9 cambia el camino. Necesita la p\u00e1gina de c\u00e1lculo y conexi\u00f3n.',
  'inv.seq.planets.what-is-it-made-of':
    'El radio, la masa y la densidad de un planeta con la incertidumbre declarada de la estrella dentro: cuánto de cada uno es de la estrella, qué hace una estrella mal declarada y qué puede y qué no puede decir una densidad.',
  'inv.seq.planets.how-many-earths':
    'Un sondeo lista los planetas que podía ver. ¿Cuántos podía haber visto, en qué se convierte una cuenta de lo encontrado para ser una tasa y qué dice una casilla sin ninguno, o una que el sondeo apenas podía ver?',
  'inv.seq.planets.what-kinds-of-planets-exist':
    'Planetas ordenados por densidad media en un diagrama masa-radio, y la cuadrícula de tamaños y periodos de un sondeo leída frente a lo que podía ver: qué dice y qué no dice una densidad, en qué convierten una tasa unos pocos listados y por qué un diagrama no puede decir si un planeta conserva una atmósfera.',
  'inv.seq.planets.the-transit-that-was-a-star':
    'Cuatro candidatos cuyas caídas eran una estrella: qué significan las profundidades alternas, por qué un par igual supera dos pruebas, cómo una imagen diferencia rechaza una mezcla y por qué una demasiado cercana la supera, y qué hace una vecina al radio de un planeta real.',
  'inv.seq.planets.planning-a-transit-campaign':
    'Un planeta con una efeméride conocida, un telescopio y dos semanas de noches: qué tránsitos caben enteros en la ventana, qué deja el tiempo y por qué una cadencia de búsqueda de periodo y un objetivo que está arriba demasiado poco hacen fracasar una campaña.',
  'inv.seq.planets.one-planet-every-method':
    'Un planeta sintético por el tránsito, la curva de velocidades, el ajuste conjunto y la lista de comprobación: una densidad con la parte de su incertidumbre que es de la estrella, un candidato que superó las pruebas pero no se validó y qué debe llevar un informe por cada registro.',
  'inv.seq.planets.planet-or-not':
    'Ocho candidatos sint\u00e9ticos verificados con profundidades impares y pares, una b\u00fasqueda de segundo eclipse y una prueba del centroide, y lo que no significa una lista aprobada. Algunos no se pueden decidir.',
  'inv.seq.planets.why-we-cannot-see-earth':
    'Dos problemas distintos, un ángulo y un contraste: dónde está la Tierra en el cielo a diez pársecs, cuánto más débil que su estrella es, y por qué λ/D no es el ángulo de trabajo interno de un coronógrafo.',
  'inv.seq.planets.architectures':
    'Los planetas hallados por imagen directa y los planetas del sistema solar en un diagrama logarítmico: qué puede encontrar la imagen directa, y por qué la muestra de un método no es una población.',
  'inv.seq.planets.two-periodograms':
    'Un periodograma de Lomb-Scargle y uno de m\u00ednimos cuadrados de caja de una curva de luz, y qu\u00e9 puede afirmar un per\u00edodo de un periodograma. Necesita la p\u00e1gina de c\u00e1lculo y conexi\u00f3n.',
  'inv.seq.planets.sampling-a-posterior':
    'La posterior de un tr\u00e1nsito muestreada en Python, con las comprobaciones de convergencia que deciden cu\u00e1ndo puede citarse su intervalo. Necesita la p\u00e1gina de c\u00e1lculo y conexi\u00f3n.',
  'inv.seq.planets.the-clock-that-drifts':
    'Mide cuándo transita un planeta y lee la onda que un segundo planeta escribe en los instantes. Necesita antes la fotometría de tránsitos.',
  'inv.seq.gravity.integrators-in-practice':
    'Cuatro integradores comparados por la energ\u00eda que pierden en un sistema real, en Python. Necesita la p\u00e1gina de c\u00e1lculo y conexi\u00f3n.',
  'inv.seq.planets.why-venus-is-hot':
    'Por qué un planeta puede estar más caliente de lo que la luz solar sola lo deja: la Tierra y Venus.',
  'inv.seq.planets.two-greenhouse-models':
    'Dos modelos de efecto invernadero para un planeta, y por qué sus números libres difieren.',
  'inv.seq.planets.the-turning-sun':
    'Catorce días de imágenes del Sol: dónde está una mancha, con qué rapidez gira un grupo visto desde la Tierra y respecto de las estrellas, y qué pueden y qué no pueden mostrar dos grupos.',
  'inv.seq.planets.the-suns-power':
    'Un flujo medido en la Tierra llevado a una unidad astronómica, la luminosidad y la temperatura del Sol, y lo que deja fuera el intervalo de una media.',
  'inv.seq.planets.the-gaps-in-the-belt':
    'Un catálogo real de 8 886 asteroides numerados: cuán profundos son los huecos en las resonancias de Júpiter frente a una línea base suave, con un intervalo, y dónde dice el método que no puede distinguir.',
  'inv.seq.planets.how-fast-does-it-spin':
    'Una curva de luz sintética: el periodo de rotación a partir del periodograma, la amplitud y la cota que da de la forma, y qué oculta un punto por noche.',
  'inv.seq.planets.how-hot-is-the-day-side': 'Eclipse y calor del lado diurno.',
  'inv.seq.planets.phases-and-albedo': 'Una curva de fase y un albedo.',
  'inv.seq.planets.why-rings':
    'Por qué los anillos están dentro del límite de Roche de un planeta, y qué despeja en uno la resonancia de una luna.',
  'inv.seq.planets.tides-that-move-the-moon':
    'La marea de la Luna sobre la Tierra empuja a la Luna hacia fuera y alarga el día, hasta que el modelo se corre hacia atrás.',
  'inv.seq.planets.ios-fire':
    'La marea de Júpiter flexiona a Ío: el calor de una órbita, y por qué la fórmula da una cota.',
  'inv.seq.planets.binary-star-planets':
    'Estabilidad, resonancia y caos a la vez, decidiendo dónde puede sobrevivir un planeta alrededor de dos estrellas.',
  'inv.seq.solar.title': 'Planetas y el Sol',
  'inv.seq.solar.blurb':
    'El sistema solar como unidad: su escala, luego los mundos y sus atmósferas, los cráteres, las lunas, los anillos y las mareas, los cuerpos pequeños, los cometas y el Sol, y después las mismas investigaciones en las profundidades de especialidad y superior. Investigaciones cortas; las de curso general van primero. Aún no están aquí, con los motivos en el paquete de curso: cómo se comparan los mundos por dentro, marcar una superficie de Marte, el clima espacial y el ciclo de manchas solares, y las edades absolutas de los cráteres. Mejor tras Gravedad y órbitas.',
  'inv.seq.solar.the-scale-of-the-solar-system':
    'Distancias verdaderas, tiempo de la luz y una maqueta: los tamaños y los espacios entre ellos.',
  'inv.seq.solar.why-venus-is-hot':
    'Lo que da la luz del Sol a un planeta solo, y el hueco que cierra un efecto invernadero.',
  'inv.seq.solar.which-surface-is-older':
    'Contar cráteres para ordenar superficies por edad, sin calendario.',
  'inv.seq.solar.moons-of-the-giants':
    'Tres lunas que llevan el paso, y qué puede y qué no puede probar un casi 2.',
  'inv.seq.solar.why-rings':
    'Por qué un anillo y no una luna: el límite de Roche y las resonancias en un anillo.',
  'inv.seq.solar.tides-that-move-the-moon':
    'Cómo las mareas empujan a una luna hacia fuera, y qué le cuesta eso al giro del planeta.',
  'inv.seq.solar.ios-fire':
    'De dónde viene el calor de Ío, acotado por lo que nadie sabe de su interior.',
  'inv.seq.solar.the-gaps-in-the-belt':
    'Un catálogo real de asteroides: dónde no están, y por qué.',
  'inv.seq.solar.how-fast-does-it-spin':
    'Un periodo de rotación y una cota de la forma a partir de una curva de luz sintética.',
  'inv.seq.solar.comets-and-the-sun':
    'Los dos extremos de la órbita de un cometa, su calor en cada uno y hacia dónde apunta la cola.',
  'inv.seq.solar.the-turning-sun':
    'Una tasa de rotación a partir de una mancha, y una corrección por el propio movimiento de la Tierra.',
  'inv.seq.solar.the-suns-power':
    'La potencia del Sol a partir de un flujo medido en la Tierra.',
  'inv.seq.solar.goldilocks-question':
    'Por qué una zona habitable tiene bordes, y qué los mueve.',
  'inv.seq.solar.craters-by-size':
    'La distribución de tamaños de cráteres y lo que dice de una superficie. Requiere ¿Qué superficie es más antigua?',
  'inv.seq.solar.how-hot-is-the-day-side':
    'La profundidad del eclipse como calor, en la profundidad de especialidad. Requiere Por qué Venus es tan caliente.',
  'inv.seq.solar.weighing-jupiter':
    'La tercera ley de Kepler con cuatro lunas: la masa de un planeta a partir de sus satélites.',
  'inv.seq.solar.two-greenhouse-models':
    'Dos modelos de efecto invernadero y qué deja fuera cada uno, en la profundidad superior. Requiere Por qué Venus es tan caliente.',
  'inv.seq.solar.what-a-crater-diameter-is-worth':
    'Lo que dice y lo que no dice el diámetro de un cráter, en la profundidad superior. Requiere ¿Qué superficie es más antigua?',
  'inv.seq.solar.when-orbits-lock':
    'El argumento de Laplace librando durante años: qué prueba una resonancia. Larga.',
  'inv.seq.galaxies.title': 'Galaxias y el universo',
  'inv.seq.galaxies.blurb':
    'Nuestro lugar en la Vía Láctea, la masa que no vemos, la luz curvada por la gravedad, la escalera de distancias desde las estrellas variables y el universo en expansión. Investigaciones cortas en tres grupos. Mejor después de Gravedad y órbitas y de Luz y estrellas.',
  'inv.seq.galaxies.the-suns-motion':
    'Empieza aquí: el movimiento del propio Sol por la Galaxia, a partir de las estrellas que lo rodean.',
  'inv.seq.galaxies.the-rotating-disk':
    'Cómo gira todo el disco y por qué la curva de rotación no es la que predice la materia visible.',
  'inv.seq.galaxies.how-far-and-how-sure':
    'Lo que respalda una paralaje de Gaia: una verosimilitud de la distancia, su intervalo, un l\u00edmite inferior o nada cuando la paralaje es d\u00e9bil, y qu\u00e9 a\u00f1aden una distribuci\u00f3n previa y el punto cero.',
  'inv.seq.galaxies.what-gaia-does-not-see':
    'Una muestra de Gaia son las estrellas que pasaron sus cortes: lo que quita cada corte de NGC 2420, c\u00f3mo cambia de forma el diagrama y c\u00f3mo se mueve la distancia del c\u00famulo.',
  'inv.seq.galaxies.missing-mass':
    'La curva de rotación convertida en masa: la evidencia de la materia oscura, con galaxias reales.',
  'inv.seq.galaxies.bending-light':
    'La gravedad curva la luz: el ángulo de deflexión y lo que hace falta para verlo. La primera de tres sobre lentes.',
  'inv.seq.galaxies.einstein-rings-and-arcs':
    'Una galaxia como lente: anillos y arcos, y una segunda manera de pesar lo que no vemos.',
  'inv.seq.galaxies.a-lens-passing-by':
    'Una sola estrella como lente: el aumento de brillo que delata un planeta solitario o un objeto oscuro.',
  'inv.seq.galaxies.the-beat-of-a-star':
    'Comienzo de la escalera de distancias: una estrella cuya luz late, y cómo leer su período.',
  'inv.seq.galaxies.which-kind-of-variable':
    'No toda variable es una vela estándar: distingue los tipos por la forma de la curva.',
  'inv.seq.galaxies.leavitts-law':
    'Período y luminosidad unidos: la relación que convirtió a las cefeidas en reglas.',
  'inv.seq.galaxies.the-first-rung':
    'Calibra el peldaño con una cefeida cercana y úsalo para llegar a otra galaxia.',
  'inv.seq.galaxies.the-metallicity-term':
    'El peldaño con un segundo mando: cómo el contenido de metales de una cefeida mueve una distancia y cuánta certeza tenemos.',
  'inv.seq.galaxies.standard-candles':
    'Las supernovas como velas estándar: hasta dónde se ve una explosión brillante y uniforme, y lo que dice de la expansión.',
  'inv.seq.galaxies.the-expanding-universe':
    'Las distancias se encuentran con los corrimientos al rojo: la ley de Hubble, la expansión y su ritmo, con galaxias reales.',
  'inv.seq.galaxies.the-shape-of-expansion':
    'Ajusta la historia de la expansión para ver de qué está hecho el universo. La más cuantitativa del grupo.',
  'inv.seq.galaxies.where-galaxies-live':
    'La última vista: las galaxias en el espacio y lo que dice su agrupamiento. Necesita la expansión, no el ajuste.',
  'inv.seq.observing.title': 'Observar y medir',
  'inv.seq.observing.blurb':
    'Cómo aprender algo cierto con un telescopio: qué afirman una medición y su incertidumbre, elegir objetivos, programar una sesión, medir espectros y curvas de luz y preguntar qué deja fuera un sondeo. Usa la profundidad cuantitativa donde la hay. Mejor después de El cielo.',
  'inv.seq.observing.what-is-a-measurement':
    'Empieza aquí: marca una estrella sintética una y otra vez, y lee la media, su error estándar y lo que compran más marcas.',
  'inv.seq.observing.what-does-plus-minus-claim':
    'Cuenta con qué frecuencia un más-menos declarado contiene la verdad, y por qué un instrumento preciso y sesgado se equivoca con seguridad.',
  'inv.seq.observing.when-the-method-must-refuse':
    'Datos que solo fijan un producto de dos parámetros, y un modelo que no describe los datos: qué informa un análisis honesto en lugar de un número.',
  'inv.seq.observing.plan-a-night':
    'Elige objetivos para una noche en un telescopio, con la hora y el lugar del Laboratorio del cielo.',
  'inv.seq.observing.twelve-nights':
    'Una campaña real de doce noches: el clima, la Luna y lo que te cuesta el calendario.',
  'inv.seq.observing.what-a-spectrum-is-made-of':
    'Lee un espectro de forma cuantitativa: dónde están las líneas y qué tan intensas son.',
  'inv.seq.observing.lines-and-motion':
    'Mide un desplazamiento de longitud de onda y conviértelo en velocidad.',
  'inv.seq.observing.what-a-ccd-records':
    'Lo que añade la cámara antes de la medida: imágenes de sesgo, oscuras y de campo plano, un rayo cósmico y una estrella saturada, con imágenes sintéticas de verdad conocida.',
  'inv.seq.observing.signal-noise-and-exposure':
    'Cuánto exponer: el ruido de una medida, qué limita a una estrella brillante y a una débil, y qué cuesta un cielo brillante. Necesita las imágenes de calibración.',
  'inv.seq.observing.a-variable-star-from-frames':
    'Fotometría diferencial de cuarenta imágenes: una estrella de comparación quita la nube, y una estrella de control dice si una variación es real. Necesita las imágenes de calibración.',
  'inv.seq.observing.measuring-the-moon':
    'Una imagen real de la Luna: dale una escala a partir de una longitud conocida y mide una llanura oscura en kilómetros.',
  'inv.seq.observing.how-far-is-that-star':
    'Un desplazamiento, un movimiento y un paralaje a partir de catorce posiciones de una estrella: una distancia con un intervalo.',
  'inv.seq.observing.a-binary-stars-orbit':
    'Las posiciones durante dieciséis años fijan una órbita y la masa del par, y dejan abierto lo demás.',
  'inv.seq.observing.weighing-jupiter':
    'Pesa Júpiter con cuatro lunas: un ritmo de observación que puede medir a Ío, una sinusoide para cada una y la tercera ley de Kepler con una incertidumbre.',
  'inv.seq.observing.which-surface-is-older':
    'Cuál de dos superficies es más antigua: cráteres por área en dos regiones de la Luna y de Marte, un cociente de densidades con su intervalo y lo que supone.',
  'inv.seq.observing.craters-by-size':
    'El gráfico de tamaño y frecuencia de los cráteres con sus barras de error, una pendiente con su intervalo y un recuento que se queda corto. Necesita la primera investigación de cráteres.',
  'inv.seq.observing.what-a-crater-diameter-is-worth':
    'Un círculo en un mapa: el diámetro, los cuatro términos de su incertidumbre y por qué no se da una edad en años. Necesita la primera investigación de cráteres.',
  'inv.seq.observing.what-is-in-this-field':
    'Lo que lista un detector no es lo que hay: una lista de fuentes con dos umbrales, el ancho de las estrellas y la curva de completitud con estrellas añadidas al cuadro.',
  'inv.seq.observing.transit-photometry':
    'Mide profundidad, duración y ruido en una curva de luz: la fotometría de la que depende lo demás.',
  'inv.seq.observing.design-the-schedule':
    'Planea una campaña de observación para un planeta: cuándo mirar y por cuánto tiempo, con las noches que tienes.',
  'inv.seq.observing.who-gets-counted':
    'Comienzo del grupo de efectos de selección: un sondeo cuenta solo lo que puede ver.',
  'inv.seq.observing.why-the-bright-ones-win':
    'El sesgo de brillo, hecho cuantitativo: por qué la muestra no es la población.',
  'inv.seq.observing.two-stars-eclipsing':
    'Qué estrella es más caliente y cuál es menor por dos eclipses, y qué puede y qué no puede fijar un ajuste del par.',
  'inv.seq.observing.weighing-the-stars-for-real':
    'Pesar dos estrellas con su efecto Doppler y un eclipse, y por qué las velocidades solas dan solo un mínimo.',
  'inv.seq.observing.how-fast-does-the-star-spin':
    'Leer el período de rotación de una estrella a partir de sus manchas, y por qué la luz sola puede dejar abierto un segundo período.',
  'inv.seq.observing.flares':
    'Hallar erupciones en la luz de una enana roja, sus duraciones equivalentes y con qué frecuencia ocurre cada tamaño.',
  'inv.seq.observing.why-the-period-is-wrong':
    'Por qué un período con una visita por noche puede salir mal, y cómo decide la cadencia.',
  'inv.seq.observing.deep-or-wide':
    'Qué encuentra más: las mismas noches en exposiciones largas sobre un área pequeña o en cortas sobre una grande.',
  'inv.seq.observing.two-telescopes-one-question':
    'Un objetivo, dos telescopios: por qué el grande tarda aproximadamente 1 entre 65 del tiempo.',
  'inv.seq.observing.propose-an-observation':
    'Diseña un censo para un objetivo declarado, predice qué encuentra y justifica el plan: muchos planes son correctos.',
  'inv.seq.observing.plan-an-exposure':
    'Convierte la ecuación del CCD en un plan: cuánto exponer y qué lo limita.',
  'inv.seq.observing.the-completeness-curve':
    'Pon un número a lo que un sondeo pierde y corrígelo.',
  'inv.seq.observing.what-a-telescope-resolves':
    'Qué hacen la apertura y el aire con un par de estrellas.',
  'inv.seq.observing.why-two-lines-become-one':
    'Por qué un espectrógrafo puede mostrar dos líneas como una, y qué cuesta una escala de longitud de onda.',
  'inv.seq.observing.the-saturated-star':
    'Por qué la estrella más brillante tiene la magnitud equivocada, y qué hacen el desbordamiento y los rayos cósmicos.',
  'inv.seq.observing.counts-to-magnitudes':
    'Por qué una estrella se ve más débil cerca del horizonte, y cómo una noche de patrones da magnitudes.',
  'inv.seq.instruments.title': 'Observación e instrumentos',
  'inv.seq.instruments.blurb':
    'La unidad de observación de principio a fin: el telescopio y lo que resuelve, el detector y las imágenes que hace, la exposición, el cielo detrás de la estrella, las coordenadas y el tiempo, la calibración hasta una magnitud, los espectros, la cadencia y el diseño de sondeos, luego una noche trazada del plan al informe y la cadena entera como un solo cálculo. Primero las investigaciones cortas; las de conexión y la final, al final. Mejor después de El cielo.',
  'inv.seq.instruments.what-a-ccd-records':
    'Imágenes de sesgo, oscuridad y campo plano: lo que hay que quitar a la luz de una estrella antes de que sea una medida.',
  'inv.seq.instruments.what-a-telescope-resolves':
    'Qué puede separar un telescopio: el límite de difracción frente al seeing.',
  'inv.seq.instruments.deep-or-wide':
    'Qué encuentra más: las mismas noches como exposiciones largas en poca área o cortas en mucha.',
  'inv.seq.instruments.two-telescopes-one-question':
    'Un objetivo, dos telescopios: por qué el grande tarda cerca de 1 de cada 65 del tiempo.',
  'inv.seq.instruments.signal-noise-and-exposure':
    'Cuánto exponer para alcanzar una señal a ruido, y por qué cuatro veces la luz no es cuatro veces la calidad.',
  'inv.seq.instruments.plan-an-exposure':
    'Convertir la ecuación del CCD en un plan: cuánto tiempo y qué lo limita.',
  'inv.seq.instruments.which-instrument-for-which-question':
    'Cinco instalaciones de la biblioteca y la propiedad que decide la elección: luz, píxeles, campo o longitud de onda.',
  'inv.seq.instruments.the-sky-background':
    'El cielo como una luz propia: qué cuesta en exposición y cuándo importa la Luna.',
  'inv.seq.instruments.coordinates-and-time':
    'Tiempo sidéreo, ángulo horario y precesión: por qué una posición de catálogo tiene una época.',
  'inv.seq.instruments.the-saturated-star':
    'Por qué la estrella más brillante de la imagen tiene la magnitud equivocada, y dónde es segura una medida.',
  'inv.seq.instruments.why-two-lines-become-one':
    'Por qué un espectrógrafo puede mostrar dos líneas como una, y cómo se calibra una escala de longitudes de onda con un arco.',
  'inv.seq.instruments.counts-to-magnitudes':
    'Por qué una estrella se ve más débil cerca del horizonte, y cómo una noche de patrones da magnitudes.',
  'inv.seq.instruments.why-the-period-is-wrong':
    'Por qué un periodo de una visita por noche puede ser erróneo, y cómo lo decide la cadencia.',
  'inv.seq.instruments.design-the-schedule':
    'Ocho noches en el instrumento real: las horas que eliges deciden la respuesta.',
  'inv.seq.instruments.a-variable-star-from-frames':
    'Fotometría diferencial de cuarenta imágenes: por qué una estrella de comparación quita la nube.',
  'inv.seq.instruments.what-is-in-this-field':
    'Las fuentes que lista un detector, el ancho de las estrellas y lo débil que puede ver una búsqueda.',
  'inv.seq.instruments.a-night-at-the-telescope':
    'Una observación de principio a fin: planificar, exponer, calibrar, medir e informar, con el número que cada estación entrega.',
  'inv.seq.instruments.propose-an-observation':
    'Diseñar un sondeo para un objetivo dado, predecir lo que encuentra y justificar el plan: muchos planes son correctos.',
  'inv.seq.instruments.from-photons-to-a-number':
    'La cadena entera como un cálculo trazado, con la incertidumbre arrastrada en cada paso.',
  'inv.seq.light.spectra-tell-temperature-and-gravity':
    'Cuatro espectros reales: por qué una línea no es un termómetro y qué hace la gravedad a una línea.',
  'inv.seq.light.reading-the-hr-diagram':
    'Las regiones del diagrama, cómo una distancia pone una estrella en él y por qué la secuencia principal es una banda.',
  'inv.seq.light.a-stars-life-in-numbers':
    'Las vidas en la secuencia principal en números, por qué mueren primero las más pesadas y el punto de giro como reloj.',
  'inv.seq.light.two-stars-eclipsing':
    'Un par eclipsante: los radios y los límites de lo que identifica la curva de luz.',
  'inv.seq.light.weighing-the-stars-for-real':
    'Masas y radios a partir de velocidades y eclipses juntos, con sus intervalos.',
  'inv.seq.light.populations-i-and-ii':
    'Estrellas ricas y pobres en metales: lo que hace a una edad la metalicidad supuesta y qué estrellas viejas sobreviven.',
  'inv.seq.light.how-fast-does-the-star-spin':
    'El período de rotación de una estrella a partir de sus manchas, con los alias que engañan.',
  'inv.seq.light.flares':
    'Las erupciones como energía liberada: tasas, duraciones y lo que puede ver un sondeo.',
  'inv.seq.light.when-a-star-explodes':
    'Qué estrellas colapsan, y qué libera un colapso frente a la explosión que vemos.',
  'inv.seq.light.leavitts-law':
    'Las cefeidas: el período da la luminosidad, y con ella una distancia.',
  'inv.seq.light.the-metallicity-term':
    'Un término de contenido de metales en la relación de las cefeidas, y dónde se detiene su calibración.',
  'inv.seq.light.which-kind-of-variable':
    'Distinguir estrellas variables por período, amplitud y forma, conservando la ambigüedad.',
  'inv.seq.depth.core': 'Profundidad básica',
  'inv.seq.depth.quantitative': 'Profundidad cuantitativa',
  'inv.seq.depth.advanced': 'Profundidad avanzada',
  'inv.summary.about': 'unas {h} horas',
  'inv.summary.range': '{l}–{h} horas',
  'inv.summary.work': '{hours} de trabajo',
  'inv.summary.level': 'Todas de nivel {level}.',
  'inv.summary.lessons': {
    one: '{n} investigación',
    other: '{n} investigaciones',
  },
  'inv.summary.steps': { one: '{n} paso', other: '{n} pasos' },
  'inv.summary.complete': '{n} completada',
  'inv.summary.going': '{n} en curso',
  'inv.card.objectives': { one: '{n} objetivo', other: '{n} objetivos' },
  'inv.card.objectivesShow': 'Objetivos de aprendizaje',
  'inv.step.counter': 'Paso {n} de {total}',
  'inv.step.kind.read': 'lectura',
  'inv.step.kind.predict': 'predicción',
  'inv.step.kind.explore': 'exploración',
  'inv.step.kind.measure': 'medida',
  'inv.step.kind.question': 'pregunta',
  'inv.step.kind.ellipse': 'exploración',
  'inv.step.kind.wedges': 'exploración',
  'inv.save.link': 'Ver todo en Mi trabajo',
  'inv.save.saved':
    'Tus respuestas, los valores de los deslizadores y las pistas se guardan en este dispositivo.',
  'inv.save.full':
    'No se guarda: este navegador no tiene espacio para ello (su almacenamiento est\u00e1 lleno o este registro es demasiado grande). Tus respuestas se conservan en esta p\u00e1gina mientras siga abierta.',
  'inv.save.unavailable':
    'No se guarda: este navegador no permite guardar (la navegaci\u00f3n privada suele impedirlo). Tus respuestas se conservan en esta p\u00e1gina mientras siga abierta.',
  'inv.save.preview': 'Vista previa de estudiante: no se guarda nada.',
  'inv.save.authoring':
    'Vista previa de autor\u00eda: no se guarda nada y no se toca el progreso de ning\u00fan estudiante.',
  'inv.save.foreign':
    'Se encontró progreso guardado por una versión más reciente de Gravitas y se ha dejado intacto. Tus respuestas funcionan aquí, pero no se están guardando.',
  'inv.progress.migrated':
    'Se han recuperado {n} respuestas guardadas de un formato anterior, emparejadas por posición. Si esta investigación ha cambiado desde la última vez que la abriste, comprueba que cada respuesta esté en la pregunta que pretendías.',
  'inv.progress.removedSteps':
    'Se guardaron {n} respuestas de pasos que esta investigación ya no tiene (versión anterior).',
  'inv.progress.foreign':
    'Tu progreso guardado de esta investigación lo escribió una versión más reciente de Gravitas y no se ha podido leer. Se ha dejado tal cual en lugar de sobrescribirlo.',
  'inv.backup.downloaded': 'Copia del progreso descargada.',
  'inv.backup.restored': 'Progreso restaurado.',
  'inv.backup.restoredMoved':
    'Progreso restaurado. {moved} respuestas se asociaron a pasos que han cambiado de sitio desde la copia.',
  'inv.backup.restoredPartly':
    'Progreso restaurado. Se omitieron las respuestas de la copia a pasos que esta investigaci\u00f3n no tiene.',
  'inv.backup.restoredUncertain':
    'Se restauraron {applied} respuestas. {n} no se pudieron ubicar porque sus pasos han cambiado desde que se hizo la copia; siguen estando en el archivo que restauraste.',
  'inv.backup.tooLarge':
    'Ese archivo es demasiado grande para ser una copia del progreso.',
  'inv.backup.notJson': 'Ese archivo no se puede leer como JSON.',
  'inv.backup.failed': 'No se pudo leer esa copia de seguridad.',
  'inv.backup.invalid.notAnObject': 'Ese archivo no es una copia del progreso.',
  'inv.backup.invalid.notABackup':
    'Es un archivo JSON, pero no una copia de progreso de Gravitas.',
  'inv.backup.invalid.noVersion':
    'Esa copia no tiene versi\u00f3n y no se puede leer con seguridad.',
  'inv.backup.invalid.tooNew':
    'Esa copia se hizo con una versi\u00f3n de Gravitas m\u00e1s reciente que esta.',
  'inv.backup.invalid.noLesson':
    'Esa copia no indica a qu\u00e9 investigaci\u00f3n pertenece.',
  'inv.backup.invalid.noProgress':
    'Esa copia no contiene ning\u00fan progreso.',
  'inv.backup.invalid.badResponses':
    'Las respuestas de esa copia no tienen un formato legible.',
  'inv.backup.invalid.badVisited':
    'El historial de pasos de esa copia no tiene un formato legible.',
  'inv.backup.invalid.badAttempts':
    'Los recuentos de intentos de esa copia no se pueden leer, así que no se aplicó.',
  'inv.backup.invalid.badStartedAt':
    'La hora de inicio de esa copia no es una fecha legible, así que no se aplicó.',
  'inv.backup.invalid.badPosition':
    'Esa copia no indica de forma legible en qué paso se quedó, así que no se aplicó.',
  'inv.backup.invalid.badSteps':
    'La lista de pasos de esa copia está dañada, así que no se aplicó.',
  'inv.backup.wrongLesson':
    'Esa copia es de \u201c{backup}\u201d y est\u00e1 abierta \u201c{open}\u201d. Abre esa investigaci\u00f3n primero.',
  'inv.backup.confirmReplace':
    '\u00bfReemplazar tus respuestas actuales con la copia? Tienes {n} respuestas registradas y esto no se puede deshacer.',
  'inv.answer.matches': 'Eso coincide.',
  'inv.answer.notYet':
    'Todavía no. Revisa tu razonamiento e inténtalo de nuevo.',
  'inv.answer.oneGood': 'Una buena respuesta:',
  'inv.answer.placeholder': 'Tu valor',
  'inv.answer.placeholderUnit': 'Tu valor en {unit}',
  'inv.answer.converted': '(leído como {value} {target})',
  'inv.answer.blank': 'La casilla está vacía: escribe un número.',
  'inv.answer.notANumber':
    'Eso no es un número que pueda leer. Funcionan los dígitos, un separador decimal y un exponente como 3e5 o 3×10^5.',
  'inv.answer.ambiguous':
    'No puedo saber cuál separador es el decimal. Escríbelo con un solo separador decimal, o usa un espacio entre los millares.',
  'inv.answer.unknownUnit': 'No reconozco la unidad «{unit}».',
  'inv.answer.wrongDimension':
    '«{unit}» es una unidad de {got}, y esta respuesta debería ser una magnitud de {want}.',
  'inv.answer.unitNotAllowed':
    'Este paso no admite «{unit}». Responde en una de estas: {allowed}.',
  'inv.answer.unitExpected':
    'Este paso espera el número en {expected}, así que no puedo usar «{unit}». Conviértelo tú y da el número.',
  'inv.answer.trailingText': 'No sé qué hacer con «{text}» después del número.',
  'inv.dimension.time': 'tiempo',
  'inv.dimension.length': 'longitud',
  'inv.dimension.speed': 'velocidad',
  'inv.dimension.mass': 'masa',
  'inv.dimension.angle': 'ángulo',
  'inv.hint.ask': 'Me vendría bien una pista',
  'inv.hint.reveal': 'Muéstrame cómo se hace',
  'inv.hint.concept': 'Piensa en:',
  'inv.hint.method': 'Cómo abordarlo:',
  'inv.hint.worked': 'Resuelto paso a paso:',
  'inv.explain.open': '¿Qué estoy viendo?',
  'inv.hint.n': 'Pista {n} de {total}:',
  'inv.reflect.note':
    'No se califica. Se guarda con tu trabajo para que lo lean tú y tu profesor.',
  'inv.hint.given': 'Pista mostrada.',
  'inv.hint.revealed': 'Explicación resuelta mostrada.',
  'inv.hint.taken': '{n} pista(s) usada(s)',
  'inv.hint.takenRevealed':
    '{n} pista(s) usada(s), respuesta resuelta mostrada',
  'inv.misconception.radiusForDiameter':
    'Eso es la mitad del valor pedido: comprueba si la pregunta quiere un radio o un diámetro.',
  'inv.misconception.diameterForRadius':
    'Eso es el doble del valor pedido: comprueba si la pregunta quiere un radio o un diámetro.',
  'inv.misconception.peakToPeakForSemiAmplitude':
    'Eso es el rango completo de pico a pico. K es la mitad: la distancia desde el centro de la curva hasta un extremo, no de un extremo al otro.',
  'inv.misconception.semiAmplitudeForPeakToPeak':
    'Eso es la semiamplitud K. El rango de pico a pico es el doble.',
  'inv.misconception.daysForYears':
    'Eso parece el valor en días, y la pregunta pide años.',
  'inv.misconception.yearsForDays':
    'Eso parece el valor en años, y la pregunta pide días.',
  'inv.misconception.radiansForDegrees':
    'Eso parece el ángulo en radianes, y la pregunta pide grados.',
  'inv.formula.needs':
    'Esta respuesta se comprueba con tus propias medidas. Regístralas en los pasos anteriores y se podrá comprobar.',
  'inv.answer.check': 'Comprobar',
  'cr3bp.title': 'Modo de tres cuerpos restringido',
  'cr3bp.close': 'Ocultar la superposicion de tres cuerpos',
  'cr3bp.convention':
    'Unidades: los dos cuerpos estan a distancia uno, su masa total es uno y el sistema de referencia gira con ellos alrededor de su baricentro. El mas pesado esta en \u2212\u03bc y el mas ligero en 1\u2212\u03bc. C = 2\u03a9 \u2212 v\u00b2 con v medida en el sistema giratorio, asi que una C MAYOR significa un trazador MAS LENTO y una region accesible MENOR: el sentido contrario al de cualquier otra energia aqui. (Esta convencion omite el termino \u03bc(1\u2212\u03bc)/2 que anaden algunos textos, lo que situa C\u2084 en 3\u2212\u03bc+\u03bc\u00b2 y no en 3.)',
  'cr3bp.valid':
    'Problema restringido circular de tres cuerpos, \u03bc = {mu}. La zona sombreada es donde la energia de este trazador le prohibe estar.',
  'cr3bp.invalid.title': 'La superposicion esta desactivada:',
  'cr3bp.invalid.bodyCount':
    'esto necesita exactamente dos cuerpos masivos, y el sistema no tiene dos.',
  'cr3bp.invalid.eccentric':
    'los dos cuerpos no estan en orbita circular, asi que los puntos de Lagrange y la region prohibida estarian moviendose y el diagrama no seria de ningun instante concreto.',
  'cr3bp.invalid.eccentricityUnknown':
    'No se pudo determinar la excentricidad del par, así que aquí no hay nada a lo que llamar circular. El silencio sobre una órbita no es prueba de que sea redonda.',
  'cr3bp.invalid.thirdMass':
    'Hay otros cuerpos con masa suficiente para importar. El problema restringido supone que todo salvo los dos cuerpos masivos no ejerce atracción, y su masa combinada supera ese límite.',
  'cr3bp.invalid.unbound':
    'Los dos cuerpos masivos no están en una órbita cerrada uno alrededor del otro, así que no hay un sistema rotante en el que plantear el problema.',
  'cr3bp.invalid.tracerTooHeavy':
    'el tercer cuerpo pesa lo bastante como para mover a los otros dos, asi que no es una particula de prueba y el problema restringido no lo describe.',
  'cr3bp.invalid.extraPotential':
    'algo que no son estos dos cuerpos tira del tercero: hay un halo de materia oscura o MOND en funcionamiento, y los puntos de Lagrange de una ley modificada no son los que se dibujan aqui.',
  'cr3bp.invalid.softenedForces':
    'los cuerpos estan tan juntos que el motor esta limitando la fuerza entre ellos, asi que la ley de corto alcance que se integra no es la del inverso del cuadrado que supone esta imagen.',
  'cr3bp.invalid.noTracer': 'no hay un tercer cuerpo ligero que describir.',
  'cr3bp.noTracer': 'Sin trazador, no hay constante de Jacobi.',
  'cr3bp.jacobi': 'Constante de Jacobi C = {C}',
  'cr3bp.point': 'Punto',
  'cr3bp.reachableHere': 'La energia lo permite',
  'cr3bp.yes': 'si',
  'cr3bp.no': 'no',
  'cr3bp.stableMark': '(estable)',
  'cr3bp.toGate':
    'C tendria que bajar {d} para que se abriera el cuello de {gate}.',
  'cr3bp.regime.separated':
    'Todas las rutas entre los dos cuerpos estan cerradas. El trazador esta confinado en la region donde empezo.',
  'cr3bp.regime.l1Open':
    'El cuello de L1 esta abierto: la energia ya no separa a los dos cuerpos. Que el trazador pase por el es otra cuestion.',
  'cr3bp.regime.l2Open':
    'L1 y L2 estan abiertos, asi que el exterior es alcanzable energeticamente igual que la region del otro cuerpo.',
  'cr3bp.regime.l3Open':
    'Solo quedan dos pequenas islas prohibidas, alrededor de L4 y L5.',
  'cr3bp.regime.unrestricted':
    'Nada en ninguna parte esta energeticamente prohibido para este trazador.',
  'cr3bp.routh.below':
    '\u03bc esta por debajo del valor de Routh, {mu}, asi que L4 y L5 son linealmente estables. Los tres puntos colineales no lo son nunca, con ninguna razon de masas.',
  'cr3bp.routh.above':
    '\u03bc esta por encima del valor de Routh, {mu}, asi que ninguno de los cinco es estable, ni siquiera L4 y L5.',
  'cr3bp.claims.title': 'Tres afirmaciones que no son la misma',
  'cr3bp.claims.accessible':
    'Accesible energeticamente: la constante de Jacobi no prohibe al trazador estar en ese punto. Eso es todo lo que dice el sombreado.',
  'cr3bp.claims.reachable':
    'Que vaya a ir realmente: es otra cuestion, y esta superposicion no puede responderla. Un cuello abierto es un hueco en un muro, no una ruta a traves de el; el trazador puede orbitar para siempre a un lado de una abertura que nunca usa. Solo integrar la trayectoria lo resuelve.',
  'cr3bp.claims.stable':
    'Estable: una tercera cuestion distinta. Significa que un trazador desplazado ligeramente de un equilibrio vuelve en lugar de irse, y aqui solo es cierto de L4 y L5, y solo por debajo de la razon de masas de Routh. Nada en una curva de velocidad cero lo implica.',
  // --- The exoplanet lesson widgets ---------------------------------------------
  'exoW.whoIsActuallyMoving': '¿Quién se mueve de verdad?',
  'exoW.theStarAndThePlanet':
    'La estrella y el planeta giran ambos alrededor del mismo punto. Sube el aumento para ver hacerlo a la estrella.',
  'exoW.planetMass': 'Masa del planeta',
  'exoW.orbitSize': 'Tamaño de la órbita',
  'exoW.stellarWobbleShown': 'Bamboleo estelar mostrado',
  'exoW.jupiterAtJupiterSDistance': 'Júpiter, a la distancia de Júpiter',
  'exoW.theSunReallyDoesThis':
    'El Sol hace esto de verdad. Su órbita de reflejo mide como un radio solar y tarda doce años en completarse.',
  'exoW.anEarth': 'Una Tierra',
  'exoW.starSOwnOrbit': 'Órbita propia de la estrella',
  'exoW.planetSOrbit': 'Órbita del planeta',
  'exoW.planetSOrbitIsBigger': 'La órbita del planeta es mayor en',
  'exoW.bothGoRoundOnceEvery': 'Ambos dan una vuelta cada',
  'exoW.towardUsAwayFromUs': 'Hacia nosotros, lejos de nosotros',
  'exoW.inclination': 'Inclinación',
  'exoW.radialVelocityNow': 'Velocidad radial ahora',
  'exoW.whichWay': 'En qué sentido',
  'exoW.semiAmplitudeK': 'Semiamplitud K',
  'exoW.whatMakesTheWobbleBigger': '¿Qué hace mayor el bamboleo?',
  'exoW.oneThingChangesAtA':
    'Cambia una cosa cada vez. La estrella, el periodo y el ángulo de visión se mantienen quietos.',
  'exoW.aNeptune': 'Un Neptuno',
  'exoW.aHeavyJupiter': 'Un Júpiter pesado',
  'exoW.doubleTheMassAndK': 'Dobla la masa y K',
  'exoW.theSamePlanetTilted': 'El mismo planeta, inclinado',
  'exoW.thePlanetDoesNotChange':
    'El planeta no cambia. Solo cambia nuestro ángulo de visión. Observa qué le pasa a la masa que informa la velocidad radial.',
  'exoW.truePlanetMass': 'Masa real del planeta',
  'exoW.edgeOn90': 'De canto, 90°',
  'exoW.aTransitingSystemIsClose':
    'Un sistema en tránsito está cerca de esto, y por eso su masa es una masa y no un límite inferior.',
  'exoW.faceOn5': 'De frente, 5°',
  'exoW.almostNoRadialVelocitySignal':
    'Casi ninguna señal de velocidad radial. El planeta sigue estando ahí.',
  'exoW.kWeWouldMeasure': 'K que mediríamos',
  'exoW.massRvAloneReports': 'Masa que informa la VR por sí sola',
  'exoW.thatIsTheTrueMass': 'Es decir, la masa real por',
  'exoW.soRadialVelocityGives': 'Así que la velocidad radial da',
  'exoW.theWobbleAcrossTheSky': 'El bamboleo por el cielo',
  'exoW.astrometryMeasuresWhereTheStar':
    'La astrometría mide dónde está la estrella, no con qué rapidez viene hacia nosotros. Aquí nada es una imagen del planeta.',
  'exoW.distance': 'Distancia',
  'exoW.aTextbookRadialVelocityTarget':
    'Un objetivo de manual para la velocidad radial y desesperado para la astrometría: muy cerca de su estrella y a casi cincuenta pársecs.',
  'exoW.sunAndJupiterAt10': 'El Sol y Júpiter a 10 pc',
  'exoW.theSameMethodAWide':
    'El mismo método, una órbita ancha y un sistema cercano: cientos de veces más fácil.',
  'exoW.twiceAsFarAway': 'Al doble de distancia',
  'exoW.theStarSOrbitHas':
    'La órbita de la estrella no ha cambiado en absoluto. Solo ha cambiado el ángulo que subtiende.',
  'exoW.starSReflexOrbit': 'Órbita de reflejo de la estrella',
  'exoW.angularSignature': 'Firma angular',
  'exoW.orbitalPeriod': 'Periodo orbital',
  'exoW.distanceChanges': 'Cambios de distancia',
  'exoW.threeMethodsOneSystem': 'Tres métodos, un sistema',
  'exoW.tiltTheSamePlanetAnd':
    'Inclina el mismo planeta y observa qué medidas sobreviven. Ningún método gana en todas partes.',
  'exoW.transit': 'Tránsito',
  'exoW.radialVelocity': 'Velocidad radial',
  'exoW.astrometry': 'Astrometría',
  'exoW.together': 'Juntas',
  'exoW.whatDoWeActuallyKnow': '¿Qué sabemos en realidad?',
  'exoW.eachRowIsOneObservation':
    'Cada fila es una observación y lo que compra. Las dos últimas filas necesitan las de arriba.',
  'exoW.radiusFromTheTransit': 'Radio, del tránsito',
  'exoW.massFromRadialVelocity': 'Masa, de la velocidad radial',
  'exoW.starSLuminosity': 'Luminosidad de la estrella',
  'exoW.starSTemperature': 'Temperatura de la estrella',
  'exoW.thePlanetThisLessonMeasured':
    'El planeta que midió esta investigación. Grande, ligero y demasiado cerca de su estrella para la zona.',
  'exoW.planetAARockyCandidate': 'Planeta A: un candidato rocoso',
  'exoW.planetBPuffy': 'Planeta B: esponjoso',
  'exoW.planetCRockyTooHot': 'Planeta C: rocoso, demasiado caliente',
  'exoW.aRockyDensityAndFar':
    'Una densidad rocosa, y demasiado cerca de su estrella para la zona. La composición nunca fue toda la pregunta.',
  'exoW.bulkDensity': 'Densidad media',
  'exoW.whichMeans': 'Lo que significa',
  'exoW.starlightReceived': 'Luz estelar recibida',
  'exoW.modeledHabitableZone': 'Zona habitable modelada',
  'exoW.thisPlanetIs': 'Este planeta está',
  'exoW.whatYourScheduleSees': 'Lo que ve tu calendario',
  'exoW.theDashedCurveIsTheTruth':
    'La curva discontinua es el planeta tal como lo conoce la simulación, dibujada aquí para enseñar. Un sondeo real solo tiene los puntos.',
  'exoW.daysBetweenMeasurements': 'Días entre medidas',
  'exoW.numberOfMeasurements': 'Número de medidas',
  'exoW.measurementUncertainty': 'Incertidumbre de medida',
  'exoW.noiseSeed': 'Semilla del ruido',
  'exoW.scheduleAIntensive': 'Calendario A: un ciclo',
  'exoW.scheduleAIntensive.note':
    'Doce medidas repartidas a lo largo de una sola órbita. Cada parte del ciclo se observa una vez.',
  'exoW.scheduleBPatient': 'Calendario B: un ciclo de separación',
  'exoW.scheduleBPatient.note':
    'Las mismas doce medidas a lo largo de once veces el intervalo total, una cada 3,52 días. El planeta completa casi exactamente una órbita entre una y otra.',
  'exoW.aSmallerPlanet': 'Un planeta más pequeño',
  'exoW.aBetterSpectrograph': 'Un espectrógrafo mejor',
  'exoW.aSmallerPlanet.note':
    'Un Neptuno en lugar de un Júpiter, con el calendario bueno. La señal ya es comparable a las barras de error.',
  'exoW.aBetterSpectrograph.note':
    'El mismo Neptuno, medido ocho veces con más precisión. Nada cambió en el planeta ni en el calendario.',
  'exoW.daysAxis': 'Días',
  'exoW.phaseAxis': 'Fase',
  'exoW.overlay.short': 'discontinua: señal ideal',
  'exoW.folded.short': 'plegada con el periodo',
  'exoW.row.whatYouAreLookingAt': 'Los dos paneles',
  'exoW.value.twoPanels':
    'Izquierda: tus medidas frente a la fecha, con la señal ideal superpuesta en discontinua como capa didáctica; esa línea no son datos. Derecha: las mismas medidas plegadas con el periodo verdadero, que es lo que una búsqueda produciría solo si ya conociera el periodo.',
  'exoW.measurementsTaken': 'Medidas',
  'exoW.phaseCoverage': 'Cobertura en fase',
  'exoW.binsOfTheCycle': 'intervalos del ciclo',
  'exoW.scatterOfTheMeasurements': 'Dispersión de las medidas',
  'exoW.scatterExpectedFromNoise': 'Dispersión esperada solo por el ruido',
  'exoW.scatterVsConstantVelocity': 'Frente a una velocidad constante',
  'exoW.needsAnErrorBar': 'hace falta una incertidumbre con la que comparar',
  'exoW.whatThatDoesNotSay': 'Lo que eso no dice',
  'exoW.excessScatterIsNotAPlanet':
    'Una dispersión mayor significa que la velocidad no es constante. No identifica un planeta, ni un periodo, ni una masa.',
  'rvsched.shape': 'Calendario',
  'rvsched.shape.regular': 'Cadencia regular',
  'rvsched.shape.irregular': 'Irregular',
  'rvsched.shape.clustered': 'Agrupado',
  'rvsched.shape.explicit': 'Tiempos indicados',
  'rvsched.epochs': 'Observaciones',
  'rvsched.jitter': 'Dispersion',
  'rvsched.clusters': 'Grupos',
  'rvsched.epochList': 'Tiempos de observacion (dias)',
  'rvsched.gaps': 'Huecos (dias, desde-hasta)',
  'rvsched.problem.unreadable':
    'No se pudieron leer {count} entradas y se ignoraron: {list}.',
  'rvsched.epochList.help':
    'Dias desde el inicio, separados por una coma y un espacio, o uno por linea. Los decimales llevan punto: escribe 0.5, no 0,5.',
  'rvsched.problem.decimalComma':
    'Una coma entre dos digitos puede ser un punto decimal o un separador, y \u00ab0,5 1,5\u00bb significa dos observaciones o cuatro. No se ha leido nada de esta lista. Escribe los decimales con punto y separa los tiempos con una coma y un espacio: 0.5, 1.5. {count} entradas parecen comas decimales.',
  'rvsched.problem.negative':
    '{count} tiempos son anteriores al inicio de la campana y no se pueden observar: {list}.',
  'rvsched.problem.duplicate':
    '{count} tiempos aparecen dos veces; un instante es una sola observacion.',
  'rvsched.problem.tooFew':
    'Un calendario necesita al menos {limit} tiempos y este tiene {count}.',
  'rvsched.problem.overLimit':
    'Se descartaron {count} entradas por encima del limite de {limit}.',
  'rvsched.problem.gapSyntax':
    'Un hueco son dos dias con un guion entre ellos, como 4-9. No se pudieron leer: {list}.',
  'rvsched.problem.gapOrder':
    'Un hueco tiene que acabar despues de empezar: {list}.',
  'rvsched.problem.gapRange':
    'Un hueco no puede pasar del dia {limit}: {list}.',
  'rvsched.problem.unusable':
    'Esta lista no se puede observar tal como esta, y la campana no volvera a una cadencia regular. Corrigela o elige otro calendario.',
  'rvsched.note.willNotRun':
    'No se observara nada hasta que se corrija el calendario de arriba.',
  'rvsched.note.plan':
    '{planned} observaciones en {span} dias. Calendario {id}.',
  'rvsched.note.dropped':
    '{count} cayeron dentro de un hueco y no se observaron.',
  'rvsched.compare': 'Comparar con un segundo calendario',
  'rvsched.compare.shape': 'Segundo calendario',
  'rvsched.compare.waiting':
    'Observando ambos calendarios: {a} y {b} de {planned}. La comparacion aparece cuando ambos terminen.',
  'rvsched.compare.arm':
    '{kind}: {used} de {planned} epocas ajustadas, mejor periodo {period} d, K {k} m/s, mayor arco sin observar {hole}% del ciclo, pico de ventana peor {alias}%.',
  'rvsched.compare.agree':
    'Ambos calendarios dan el mismo periodo, dentro de los {tolerance} d que esta linea de base puede resolver.',
  'rvsched.compare.disagree':
    'Los dos calendarios discrepan en {difference} d: mas de lo que la linea de base puede resolver, asi que la diferencia esta en los tiempos, no en la aritmetica.',
  'rvsched.compare.alias':
    'Esa diferencia coincide con un pico de la ventana del calendario {side} en {period} d: uno de estos ajustes es la misma senal leida a un alias de distancia.',
  'rvsched.compare.uncontrolled':
    'Esto no compara solo el calendario: no se mantuvieron iguales {list}.',
  'rvsched.compare.control.count': 'el numero de observaciones',
  'rvsched.compare.control.baseline': 'la linea de base',
  'rvsched.compare.control.sigma': 'la incertidumbre declarada',
  'rvsched.compare.control.seed': 'la semilla de ruido',
  'rvsched.compare.control.system': 'la estrella',
  'rvsched.compare.control.noiseModel': 'el modelo de ruido',
  'rvsched.compare.lost':
    'El brazo {kind} no ajusto todo lo que planifico: {list}.',
  'rvsched.compare.lost.notReached': '{n} epocas nunca alcanzadas',
  'rvsched.compare.lost.missed': '{n} epocas observadas como perdidas',
  'rvsched.compare.lost.degraded':
    '{n} lecturas degradadas excluidas del ajuste',
  'rvsched.compare.lost.unusable': '{n} lecturas sin un valor utilizable',
  'rvsched.compare.windowMoved':
    'Lo que planifico el calendario {kind} y lo que realmente muestreo no son la misma ventana: pico peor del {planned}% planificado frente al {observed}% observado.',
  'rvsched.compare.range':
    'Ambos brazos se exploraron en el mismo rango, de {min} a {max} dias: el mejor periodo es el mejor ajuste dentro de un rango, y fuera de el no se probo nada.',
  'rvsched.compare.atBound':
    'Al menos uno de estos ajustes queda en el borde del rango de periodos explorado, asi que lo decidio el rango y no las medidas. Alarga la linea de base o amplia el rango antes de interpretar la comparacion.',
  'rvsched.compare.oneDraw':
    'Un solo sorteo de ruido en cada brazo: esto dice lo que hicieron estos dos calendarios en esta campana, no que calendario es mejor.',
  // --- The synthetic observing run's own controls ------------------------------
  'rv.survey.hint':
    'Conserva solo las medidas que un calendario concreto habría producido realmente, cada una con su incertidumbre. Entre ellas no se registra nada.',
  'rv.survey.cadence': 'Cadencia',
  'rv.survey.baseline': 'Intervalo total',
  'rv.survey.sigma': 'Incertidumbre',
  'rv.survey.seed': 'Semilla del ruido',
  'rv.survey.ideal': 'Mostrar la señal ideal (capa didáctica)',
  'rv.survey.restart': 'Reiniciar campaña',
  'rv.survey.restart.hint':
    'Descarta las medidas y empieza el calendario de nuevo',
  'rv.survey.analyze': 'Analizar',
  'rv.survey.analyze.hint':
    'Abre el espacio de análisis sobre estas medidas: ajusta un modelo circular a mano, o busca en un rango acotado de periodos.',
  'rv.survey.idealLabel': 'Señal ideal (capa didáctica, no son datos)',
  'rv.survey.progress': '{taken} de {planned} medidas tomadas.',
  'rv.survey.complete': 'El calendario ha terminado.',
  'rv.survey.waiting': 'Esperando a que avance el reloj de la simulación.',
  'rv.survey.coarse':
    'La simulación va demasiado rápido para esta cadencia: algunas medidas se leyeron entre fotogramas muy separados y sus extremos pueden quedar achatados. Reduce la velocidad y reinicia la campaña.',
  'binarySweep.title': 'Barrer el radio inicial',
  'binarySweep.hint':
    'La misma ejecucion que has hecho a mano, con cinco radios iniciales y todo lo demas fijo. Cada ensayo informa de lo que le paso al planeta, no de un promedio de donde estuvo.',
  'binarySweep.run': 'Ejecutar el barrido',
  'binarySweep.cancel': 'Parar',
  'binarySweep.recheck': 'Repetir con la mitad del paso',
  'binarySweep.recheckRun': 'Comprobarlo',
  'binarySweep.keep': 'Guardar en el cuaderno',
  'binarySweep.running': 'Ensayo {done} de {total}…',
  'binarySweep.done':
    '{n} ensayos, {periods} periodos binarios cada uno, {seconds}s.',
  'binarySweep.refused': 'El barrido no arranco ({reason}).',
  'binarySweep.col.radius': 'Inicio',
  'binarySweep.col.outcome': 'Que paso',
  'binarySweep.col.periods': 'Periodos hechos',
  'binarySweep.col.farthest': 'Mas lejos',
  'binarySweep.col.encounters': 'Pasos cercanos',
  'binarySweep.col.drift': 'Deriva de energia',
  'binarySweep.outcome.survived': 'seguia ahi al final',
  'binarySweep.outcome.ejected': 'salio del sistema',
  'binarySweep.outcome.collided': 'choco con una estrella',
  'binarySweep.outcome.unreliable': 'no fiable',
  'binarySweep.outcome.incomplete': 'ventana sin terminar',
  'binarySweep.outcome.notRun': 'no se ejecuto',
  'binarySweep.short.survived': 'seguia ahi',
  'binarySweep.short.ejected': 'salio',
  'binarySweep.short.collided': 'choco',
  'binarySweep.short.unreliable': 'no fiable',
  'binarySweep.short.incomplete': 'sin terminar',
  'binarySweep.axis': 'Radio inicial, en separaciones binarias',
  'binarySweep.caveat.incomplete':
    '{n} ensayos no completaron la ventana, asi que no establecen nada sobre el planeta en ningun sentido.',
  'binarySweep.caveat.unreliable':
    '{n} ensayos derivaron demasiado en energia como para sacar una conclusion, hiciera lo que hiciera el planeta.',
  'binarySweep.caveat.canceled':
    'Este barrido se detuvo antes de terminar, asi que los valores que no alcanzo faltan, no es que no fueran interesantes.',
  'binarySweep.caveat.window':
    'Cada uno de estos son {periods} periodos binarios. La frontera publicada esta ajustada con diez mil, y un planeta puede girar tranquilo durante cientos antes de que su orbita sea expulsada: "seguia ahi" habla de esta ventana, no del futuro.',
  'binarySweep.recheck.atChange': '{value} - donde cambia el resultado',
  'binarySweep.recheck.agreed':
    'En {value} el paso mas pequeno da la misma respuesta, {outcome}: ese resultado esta resuelto para esta ventana, que no es lo mismo que que el planeta sea estable.',
  'binarySweep.recheck.disagreed':
    'En {value} el paso mas pequeno no coincide ({reason}), asi que ninguna de las dos ejecuciones ha medido esta configuracion.',
  'binarySweep.recheck.reason.outcomeChanged': 'el resultado cambio',
  'binarySweep.recheck.reason.unreliableRun':
    'una de las ejecuciones no es fiable',
  'binarySweep.recheck.reason.notFinished': 'una de las ejecuciones no termino',
  // --- El barrido binario, guardado como prueba --------------------------------
  'nb.binarySweep.title': 'Barrido del radio inicial ({scenario})',
  'nb.binarySweep.trials': 'Ensayos',
  'nb.binarySweep.window': 'Ventana de observacion',
  'nb.binarySweep.periods': 'periodos binarios',
  'nb.binarySweep.windowNote':
    'Cada ensayo se observo este tiempo y no mas. Nada de esto dice lo que pasa despues.',
  'nb.binarySweep.survived': 'Seguia ahi al final',
  'nb.binarySweep.survivedNote':
    'Sobrevivio a la ventana. No "estable": la frontera publicada esta ajustada con diez mil periodos binarios.',
  'nb.binarySweep.ejected': 'Salio del sistema',
  'nb.binarySweep.unusable': 'No establecio nada',
  'nb.binarySweep.unusableNote':
    'Ensayos que no completaron la ventana, o que derivaron demasiado en energia como para concluir nada.',
  'nb.binarySweep.figure': 'Que paso, frente a donde empezo',
  'nb.binarySweep.axisX': 'Radio inicial (separaciones binarias)',
  'nb.binarySweep.axisY': 'Resultado',
  'nb.binarySweep.line':
    '{value} separaciones: {outcome}, tras {done} de {asked} periodos.',
  'nb.binarySweep.evidence': 'Una ejecucion en cada radio inicial:',
  'nb.binarySweep.predicted': 'Predicho antes de ejecutarlo: {prediction}',
  'nb.binarySweep.limit.window':
    'Cada ensayo son {periods} periodos binarios. Un planeta puede girar tranquilo durante cientos antes de que su orbita sea expulsada, asi que sobrevivir aqui habla de esta ventana.',
  'nb.binarySweep.limit.held':
    'Masas {m1} y {m2}, excentricidad {e}, semilla {seed}: un solo sistema, y el radio inicial es lo unico que cambio.',
  'nb.binarySweep.limit.unusable':
    '{n} ensayos no establecieron nada y estan en la figura como tales, no descartados.',
  'nb.binarySweep.limit.canceled':
    'El barrido se detuvo antes de tiempo, asi que los radios que no alcanzo faltan, no es que no fueran interesantes.',
  'nb.binarySweep.limit.resolved':
    'El ensayo en {value} se repitio con la mitad del paso y dio el mismo resultado, asi que ese resultado no es un artefacto del tamano del paso.',
  'nb.binarySweep.limit.unresolved':
    'El ensayo en {value} dio otro resultado con la mitad del paso, asi que ninguna de las dos ejecuciones lo ha medido.',
  'nb.binarySweep.limit.noRecheck':
    'Ningun ensayo se repitio con un paso menor, asi que no se ha demostrado que ninguno de estos resultados sea independiente del tamano del paso.',
  // --- La comparacion y el barrido de asistencia gravitatoria, en el cuaderno
  'nb.assist.unit.speed': 'unidades de velocidad de simulacion',
  'nb.assist.unit.simVelocity': 'unidades de velocidad de simulacion',
  'nb.assist.unit.simUnits': 'unidades de simulacion',
  'nb.assist.predicted': 'Antes de ejecutarlo, predije: {prediction}',
  'nb.assist.incomplete': 'Pasos sin encuentro completo',
  'nb.assist.incompleteNote':
    'Sin lectura de salida no hay un antes y un despues, asi que nada de ese paso es evidencia.',
  'nb.assist.limit.gate':
    'Ambas lecturas se tomaron a {gate} unidades del planeta y se corrigieron a la rapidez en el infinito por igual, asi que las diferencias son lo que esto mide.',
  'nb.assist.limit.held':
    'Solo cambio el parametro de impacto: velocidad de aproximacion {vinf}, integrador y paso, semilla {seed}.',
  'nb.assist.limit.incomplete':
    '{n} paso(s) no produjo un encuentro completo; se informan, no se descartan.',
  'nb.assist.limit.canceled':
    'Se detuvo antes de terminar, asi que no cubre los valores que se le pidieron.',
  'nb.assist.ab.title': 'El mismo sobrevuelo por los dos lados del planeta',
  'nb.assist.ab.gain': 'Cambio de rapidez pasando por detras',
  'nb.assist.ab.loss': 'Cambio de rapidez pasando por delante',
  'nb.assist.ab.deltaV': 'Cambio de velocidad, en cualquiera de los dos lados',
  'nb.assist.ab.deltaVNote':
    'El mismo en ambos lados, porque es la misma rotacion de un vector de la misma longitud. Tambien es el mismo en todo sistema inercial, a diferencia del cambio de rapidez.',
  'nb.assist.ab.relResidual': 'Cambio de rapidez relativa al planeta',
  'nb.assist.ab.relResidualNote':
    'Cero dentro de la precision del integrador, y exactamente cero en el problema de dos cuerpos: el encuentro puede girar la velocidad relativa y no puede alargarla.',
  'nb.assist.ab.recoil': 'El retroceso del planeta',
  'nb.assist.ab.recoilNote':
    'Es {ratio} del propio cambio de velocidad de la nave, frente a una razon de masas de {mass}.',
  'nb.assist.ab.figure': 'Rapidez antes y despues, en los dos sistemas',
  'nb.assist.ab.axisX': '0 = antes del encuentro, 1 = despues',
  'nb.assist.ab.axisY': 'Rapidez (unidades de velocidad de simulacion)',
  'nb.assist.ab.series.gaining.planet': 'por detras: relativa al planeta',
  'nb.assist.ab.series.gaining.inertial': 'por detras: inercial',
  'nb.assist.ab.series.losing.planet': 'por delante: relativa al planeta',
  'nb.assist.ab.series.losing.inertial': 'por delante: inercial',
  'nb.assist.ab.which.gaining': 'por detras',
  'nb.assist.ab.which.losing': 'por delante',
  'nb.assist.ab.evidence':
    'Dos pasos del mismo encuentro, reconstruidos desde la misma configuracion de partida, que solo difieren en el signo del parametro de impacto:',
  'nb.assist.ab.line':
    '  {which} (b = {b}): {outcome}, giro de {turn}\u00b0, cambio de rapidez {change}',
  'nb.assist.ab.limit.notMirrored':
    'La ganancia y la perdida no son del mismo tamano \u2014 la perdida es {ratio} de la ganancia \u2014 y nada exige que lo sean. Los dos pasos cambiaron la VELOCIDAD por igual; la rapidez es la longitud de una suma, y las longitudes no se suman y se restan de forma simetrica.',
  'nb.assist.ab.limit.recoil':
    'La nave tiene masa, asi que el planeta retrocede: \u00abel sistema del planeta\u00bb es un sistema inercial antes del encuentro y otro algo distinto despues. La rapidez relativa se mantiene igualmente \u2014 dos cuerpos, con cualquier razon de masas \u2014 y el conjunto conserva el momento lineal total en todo sistema.',
  'nb.assist.sweep.title': 'Cinco parametros de impacto por el lado que gana',
  'nb.assist.sweep.passes': 'Pasos ejecutados',
  'nb.assist.sweep.passesNote':
    '{n} de ellos produjeron un encuentro completo.',
  'nb.assist.sweep.mostTurned': 'Parametro de impacto que mas giro',
  'nb.assist.sweep.mostGained': 'Parametro de impacto que mas rapidez gano',
  'nb.assist.sweep.sameNote':
    'El mismo paso giro mas y gano mas, en este rango.',
  'nb.assist.sweep.differentNote':
    'El paso que mas gano no es el que mas giro.',
  'nb.assist.sweep.figure':
    'Giro y cambio de rapidez frente al parametro de impacto',
  'nb.assist.sweep.axisX': 'Parámetro de impacto (unidades de simulación)',
  'nb.assist.sweep.axisY': 'Grados, y unidades de velocidad de simulacion',
  'nb.assist.sweep.series.turn': 'desviacion (grados)',
  'nb.assist.sweep.series.gain':
    'cambio de rapidez (unidades de velocidad de simulacion)',
  'nb.assist.sweep.evidence':
    'Un lado del planeta, cinco distancias, todo lo demas fijo:',
  'nb.assist.sweep.line':
    '  b = {b}: {outcome}, giro de {turn}\u00b0, cambio de rapidez {change}',
  'nb.assist.sweep.limit.oneSide':
    'Los cinco pasos son por el lado que gana; el barrido no dice nada del lado que pierde.',
  'nb.assist.sweep.limit.notALaw':
    'Que aqui mas giro diera mas rapidez es un hecho sobre esta geometria, no una regla. La ganancia crece solo mientras el giro lleva la velocidad relativa hacia la direccion en que se mueve el planeta; pasado eso, cae. Aqui el giro optimo es inalcanzable: el paso que lo produciria choca con el planeta.',
  // --- El par del caos y el par del cuello, en el cuaderno -----------------
  'nb.chaosPair.simSeconds': 'segundos simulados',
  'nb.chaosPair.title.binary':
    'El control de dos cuerpos: dos ejecuciones, un empujon',
  'nb.chaosPair.title.triple': 'Tres cuerpos, dos ejecuciones, un empujon',
  'nb.chaosPair.interval': 'Intervalo que cubren las dos ejecuciones',
  'nb.chaosPair.intervalNote':
    'La ejecucion A cubrio {a} y la B {b}; el ajuste usa su solape.',
  'nb.chaosPair.step': 'Paso de integracion medido',
  'nb.chaosPair.stepNote':
    'La media de los {n} pasos que dio realmente el motor, con {integrator}, no el ajuste que se le pidio.',
  'nb.chaosPair.tau': 'Tiempo de e-plegado',
  'nb.chaosPair.tauNote':
    'Ajustado entre {from} y {to} segundos simulados, r\u00b2 {r2}. Fuera de ese intervalo la separacion sigue siendo el empujon, o ha dejado de crecer.',
  'nb.chaosPair.growth': 'Factor de crecimiento total',
  'nb.chaosPair.behavior': 'Que hizo la separacion',
  'nb.chaosPair.behavior.identical':
    'nada: las dos ejecuciones siguieron identicas',
  'nb.chaosPair.behavior.bounded': 'se mantuvo cerca, sin crecer',
  'nb.chaosPair.behavior.linear':
    'crecio en proporcion al tiempo, ajuste recto r\u00b2 {r2}: deriva, no caos',
  'nb.chaosPair.behavior.saturated':
    'crecio y luego paro, al quedarse sin sistema del que separarse mas',
  'nb.chaosPair.behavior.exponential': 'crecio exponencialmente',
  'nb.chaosPair.behavior.insufficient':
    'no se pudo clasificar con esta ejecucion',
  'nb.chaosPair.behavior.none': 'no se midio',
  'nb.chaosPair.controls': 'Controles numericos efectivos',
  'nb.chaosPair.controlsResolved':
    'Sus tiempos de e-plegado abarcan un {spread}%, asi que la respuesta no es una propiedad de la aritmetica.',
  'nb.chaosPair.controlsUnresolved':
    'No cambiaron la aritmetica los suficientes, asi que esta medida no esta resuelta numericamente.',
  'nb.chaosPair.figure': 'Lo separadas que estan las dos ejecuciones',
  'nb.chaosPair.axisX': 'Segundos simulados',
  'nb.chaosPair.axisY': 'Separacion entre las ejecuciones',
  'nb.chaosPair.series.separation': 'separacion',
  'nb.chaosPair.predicted': 'Antes de ejecutarlo, predije: {prediction}',
  'nb.chaosPair.evidence':
    'Dos ejecuciones del mismo sistema desde el mismo inicio capturado, que difieren en {km} km a lo largo de {axis} en {body} y en nada mas.',
  'nb.chaosPair.evidenceNoPerturbation':
    'Dos ejecuciones del mismo sistema desde el mismo inicio capturado, sin nada cambiado entre ellas.',
  'nb.chaosPair.evidenceExponential':
    'La separacion crecio exponencialmente con un tiempo de e-plegado de {tau} segundos simulados, a lo largo de unos {efolds} e-plegados.',
  'nb.chaosPair.evidenceOther': 'La separacion {behavior}.',
  'nb.chaosPair.limit.canceled':
    'Se detuvo antes de terminar, asi que al menos una ejecucion es mas corta de lo que se le pidio.',
  'nb.chaosPair.limit.interval':
    'Las dos ejecuciones no cubren el mismo intervalo, asi que el ajuste abarca menos que cualquiera de ellas.',
  'nb.chaosPair.limit.unresolved':
    'NO RESUELTO numericamente: las repeticiones con otra aritmetica no coinciden, asi que esta tasa pertenece al calculo hasta que lo hagan.',
  'nb.chaosPair.limit.window':
    'La tasa se ajusto entre {from} y {to} segundos simulados y describe ese intervalo, no toda la ejecucion.',
  'nb.chaosPair.limit.estimate':
    'Una perturbacion finita en una ventana finita da una estimacion de la tasa de divergencia, no un exponente de Lyapunov, que es un limite a tiempo infinito.',
  'nb.neckPair.title': 'Una region accesible, dos direcciones',
  'nb.neckPair.constantA': 'Constante de Jacobi, direccion A',
  'nb.neckPair.constantB': 'Constante de Jacobi, direccion B',
  'nb.neckPair.constantNote':
    'Iguales por construccion: C queda fijada por donde esta el trazador y a que rapidez va, y los dos brazos no difieren en ninguna de las dos cosas.',
  'nb.neckPair.speed': 'Rapidez en el sistema rotante, los dos brazos',
  'nb.neckPair.speedNote': 'Lanzados a {a}\u00b0 y a {b}\u00b0.',
  'nb.neckPair.closestA': 'Maxima aproximacion a L1, direccion A',
  'nb.neckPair.closestB': 'Maxima aproximacion a L1, direccion B',
  'nb.neckPair.closestNote':
    'En unidades de la separacion, en el sistema rotante que dibuja la superposicion.',
  'nb.neckPair.figure': 'Los dos caminos, en el sistema rotante',
  'nb.neckPair.axisX': 'x (separaciones, sistema rotante)',
  'nb.neckPair.axisY': 'y (separaciones, sistema rotante)',
  'nb.neckPair.series.a': 'direccion A ({deg}\u00b0)',
  'nb.neckPair.series.b': 'direccion B ({deg}\u00b0)',
  'nb.neckPair.predicted': 'Antes de ejecutarlo, predije: {prediction}',
  'nb.neckPair.evidence':
    'El mismo trazador, el mismo sitio, la misma rapidez en el sistema rotante, lanzado a {a}\u00b0 y a {b}\u00b0, observado {periods} periodos binarios cada uno.',
  'nb.neckPair.crossed': 'El brazo {which} cruzo el cuello de L1 tras {t}.',
  'nb.neckPair.notCrossed':
    'El brazo {which} no cruzo el cuello de L1 durante esta ejecucion.',
  'nb.neckPair.limit.notControlled':
    'El control fallo: los dos brazos no tenian la misma region accesible, asi que sus caminos difieren por un motivo que esta actividad debia excluir.',
  'nb.neckPair.limit.canceled':
    'Se detuvo antes de terminar, asi que al menos un brazo se observo menos que la ventana.',
  'nb.neckPair.limit.short':
    'Al menos un brazo se corto antes. Un brazo que paro pronto no es que no cruzara: no se observo lo suficiente para decirlo.',
  'nb.neckPair.limit.window':
    'Esto abarca {periods} periodos binarios. \u00abNo cruzo durante esta ejecucion\u00bb no es \u00abnunca puede cruzar\u00bb: un cuello abierto solo dice que cruzar no esta prohibido, y una ventana finita no puede decir mas.',
  'nb.neckPair.limit.stability':
    'Nada de esto trata de la estabilidad. Si cualquiera de los dos caminos se quedaria donde esta al recibir un empujon es una pregunta aparte con su propia evidencia.',
  // --- El laboratorio de ondas gravitacionales (js/gwWidgets.js, js/gwLab.js) ---
  'gwW.lab.title': 'Laboratorio de observación de ondas gravitacionales',
  'gwW.lab.note':
    'Un modelo de dos objetos compactos que caen en espiral, y la deformación que registraría un detector. Solo espiral a orden principal: se detiene antes de la fusión, y la lectura dice dónde.',
  'gwW.control.m1': 'Primera masa',
  'gwW.control.m2': 'Segunda masa',
  'gwW.control.distance': 'Distancia',
  'gwW.control.inclination': 'Ángulo de visión',
  'gwW.row.components': 'Qué son los dos objetos',
  'gwW.value.components.bh-bh':
    'Dibujados como dos agujeros negros. Eso no lo decidió el modelo: una espiral de masas puntuales contiene dos masas y ningún material, y las mismas ecuaciones darían esta forma de onda fueran de lo que fueran los objetos. Con estas masas no se conoce otra cosa que pueda ser así de compacta, lo cual es una inferencia astrofísica y no un resultado de este cálculo.',
  'gwW.value.components.ns-ns':
    'Dibujadas como dos estrellas de neutrones. Eso no lo decidió el modelo: contiene dos masas y ningún material. De objetos tan ligeros se infiere que son estrellas de neutrones porque no se conoce ningún agujero negro que se forme tan ligero, lo cual es astrofísica y no algo que produjera este cálculo. Esta forma de onda tampoco tiene en cuenta la deformación de marea, que es real en estrellas de neutrones y es como un análisis de verdad las distingue.',
  'gwW.value.components.bh-ns':
    'Dibujados como un agujero negro y una estrella de neutrones, a partir de las dos masas. El modelo no contiene material y no decidió esto; la identificación es una inferencia astrofísica basada solo en las masas. Un par mixto real también puede desmembrarse antes de fusionarse, y este modelo no representa eso.',
  'gwW.value.components.ns-bh':
    'Dibujados como una estrella de neutrones y un agujero negro, a partir de las dos masas. El modelo no contiene material y no decidió esto; la identificación es una inferencia astrofísica basada solo en las masas. Un par mixto real también puede desmembrarse antes de fusionarse, y este modelo no representa eso.',
  'gwW.row.ringNow': 'El anillo, ahora mismo',
  'gwW.value.ringNow':
    'h₊ = {plus}, h× = {cross}. Son los dos números con los que se dibuja la imagen: el cambio relativo de longitud en las dos direcciones. Ambos son adimensionales.',
  'gwW.row.arms': 'Qué leería una L',
  'gwW.value.arms':
    'A lo largo del brazo horizontal la longitud cambia en una fracción {x}; a lo largo del vertical, {y}. El instrumento mide la DIFERENCIA, {diff}, que en los brazos de cuatro kilómetros de LIGO son {meters} metros. Por eso la forma es una L: dos longitudes comparadas entre sí, no una longitud medida en términos absolutos.',
  'gwW.row.polarization': 'Polarización',
  'gwW.value.polarization.linear':
    'Lineal. Solo está presente la polarización «más», así que el anillo se estira en una dirección, pasa exactamente por un círculo y se comprime en la otra. Esta es la imagen limpia de estiramiento y compresión.',
  'gwW.value.polarization.circular':
    'Circular. Las dos polarizaciones están presentes y son iguales, desfasadas un cuarto de ciclo, así que el anillo es una elipse de forma fija que GIRA. No pasa nunca por un círculo, ni una sola vez. Mirar de frente una órbita circular produce esto.',
  'gwW.value.polarization.elliptical':
    'Elíptica: las dos polarizaciones están presentes pero son desiguales. El anillo oscila entre dos óvalos sin llegar nunca a ser un círculo. Solo una vista de canto da el estiramiento y la compresión limpios.',
  'gwW.control.source': 'Qué está emitiendo',
  'gwW.source.static': 'una masa quieta',
  'gwW.source.pulsing': 'una esfera que pulsa',
  'gwW.source.binary': 'un sistema binario',
  'gwW.control.amplify': 'Amplificar la imagen',
  'gwW.row.amplify': 'Amplificación de la imagen',
  'gwW.value.amplify':
    'La imagen de la deformación está dibujada {n} veces más grande de lo real. Solo afecta a la representación: no cambia nada calculado, y el número real está en la lectura de arriba.',
  'gwW.row.emits': '¿Esto radia?',
  'gwW.value.emits.static':
    'No. Una masa que no se mueve tiene campo gravitatorio y no emite ondas: nada del campo está cambiando, así que nada viaja.',
  'gwW.value.emits.pulsing':
    'No, y este es el caso que sorprende. El campo fuera de cualquier cuerpo con simetría esférica depende solo de su masa total, así que una esfera puede pulsar cuanto quiera y desde fuera no se nota. Es el teorema de Birkhoff, y es exacto, no una aproximación. El criterio no es el movimiento.',
  'gwW.value.emits.binary':
    'Sí. Dos masas que giran una alrededor de la otra cambian la FORMA de la distribución de masa —su cuadrupolo— y un cuadrupolo cambiante es lo que radia. Los anillos son una ilustración de la propagación; la deformación es lo que calcula el modelo.',
  'gwW.row.rings': 'Los anillos',
  'gwW.value.rings':
    'Una cresta por cada ciclo de la onda. Dónde está cada anillo sale del propio historial de emisión del modelo, así que al pausar se quedan quietos y al retroceder se ve el patrón anterior. Su velocidad en pantalla es una decisión de representación, no la velocidad de la luz a escala.',
  'gwW.control.cursor': 'Posición en la señal',
  'gwW.preset.bbh': 'Dos agujeros negros',
  'gwW.preset.bbh.note':
    'Treinta y seis y veintinueve masas solares a 410 megaparsecs: la escala de la primera detección. Toda la espiral por encima de 20 Hz dura menos de un segundo.',
  'gwW.preset.bns': 'Dos estrellas de neutrones',
  'gwW.preset.bns.note':
    'Dos estrellas de 1,4 masas solares a 40 megaparsecs. Desde 20 Hz esta binaria radia más de dos minutos, así que el laboratorio modela los últimos ocho segundos y lo dice.',
  'gwW.preset.nsbh': 'Estrella de neutrones y agujero negro',
  'gwW.preset.nsbh.note':
    'Una estrella de neutrones de 1,4 masas solares con un agujero negro de diez. Todo lo distinto de esta señal viene de las masas: el modelo no tiene mareas, ni disrupción, ni posfusión que añadir.',
  'gwW.action.play': 'Reproducir / pausar',
  'gwW.action.replay': 'Repetir',
  'gwW.action.noise': 'Ruido del detector',
  'gwW.action.reroll': 'Ruido nuevo',
  'gwW.action.pin': 'Fijar como A',
  'gwW.action.unpin': 'Borrar A',
  'gwW.panel.source': 'fuente (esquema)',
  'gwW.panel.strain': 'deformación en el detector',
  'gwW.panel.local': 'unos pocos ciclos, de cerca',
  'gwW.panel.frequency': 'frecuencia de la onda',
  'gwW.panel.ring': 'masas de prueba libres en el detector',
  'gwW.axis.strain': 'h (×10⁻²¹)',
  'gwW.axis.frequency': 'Hz',
  'gwW.axis.merger': 'fusión',
  'gwW.plot.isco': 'aquí se detiene el modelo',
  'gwW.local.span': '{ms} ms de ancho',
  'gwW.overlay.legend':
    'Cada anillo es una cresta, donde estaría ahora tras salir de la fuente. Los de fuera salieron antes, cuando la órbita era más lenta, y por eso están más separados. Distancias comprimidas, amplitud exagerada, propagación ralentizada y reescalada según sube la frecuencia. El centro se omite: una fórmula de campo lejano no lo describe.',
  'gwW.overlay.legendStill':
    'Quietos. Cada anillo es una cresta, donde estaría ahora tras salir de la fuente. Los de fuera salieron antes, cuando la órbita era más lenta, y por eso están más separados. Distancias comprimidas, amplitud exagerada. El centro se omite: una fórmula de campo lejano no lo describe.',
  'gwW.ring.amplified':
    'estiramiento y compresión, transversales al paso de la onda. Amplificado: el efecto real es una parte en 10²¹.',
  'gwW.row.chirpMass': 'Masa de chirrido',
  'gwW.row.now': 'En el cursor',
  'gwW.value.now': '{freq}, {toMerger} antes de la fusión',
  'gwW.row.strainAmplitude': 'Amplitud de la deformación',
  'gwW.value.strainNow':
    '{strain}: dónde está la onda dentro de esa oscilación en este instante, que pasa por cero dos veces por ciclo. La amplitud de arriba es el número que hay que anotar como pico.',
  'gwW.row.strainNow': 'Deformación ahora',
  'gwW.row.separation': 'Separación',
  'gwW.value.separation': '{rs} radios de Schwarzschild',
  'gwW.row.velocity': 'Velocidad orbital',
  'gwW.fidelity.good':
    'v/c = {v}. Bien dentro de donde vale esta aproximación.',
  'gwW.fidelity.fair':
    'v/c = {v}. Los términos que este modelo descarta ya son grandes aquí.',
  'gwW.fidelity.poor':
    'v/c = {v}. Demasiado rápido para esta aproximación: lee la forma, no los números.',
  'gwW.fidelity.unknown': 'v/c no está definida aquí.',
  'gwW.row.window': 'Modelado',
  'gwW.value.windowWhole':
    '{window}, {cycles} ciclos de onda: toda la espiral desde 20 Hz.',
  'gwW.value.windowExcerpt':
    'Los últimos {window} de la espiral, {cycles} ciclos de onda, desde {from}. Toda ella desde 20 Hz sería {full} y {fullCycles} ciclos.',
  'gwW.row.stops': 'Dónde se detiene',
  'gwW.value.stops':
    '{isco}, la órbita circular estable más interna. Este modelo no tiene fusión ni oscilación final, y no se extrapola más allá.',
  'gwW.row.effectiveDistance': 'Distancia',
  'gwW.value.effectiveDistance':
    '{d} Mpc. Un solo detector ve la amplitud de una fuente a {eff} Mpc vista de frente.',
  'gwW.row.noise': 'Ruido',
  'gwW.value.noise':
    'Simulado, a partir de la curva de diseño de Advanced LIGO. Semilla {seed}: no cambia cuando cambias un parámetro.',
  'gwW.row.comparison': 'Frente a A',
  'gwW.value.controlled': 'Cambio una sola cosa: {changed}.',
  'gwW.value.uncontrolled':
    'Cambió más de una cosa: {changed}. Nada de esto puede decir cuál lo hizo.',
  'gwW.value.identical': 'Idéntico a A.',
  'gwW.field.m1': 'primera masa',
  'gwW.field.m2': 'segunda masa',
  'gwW.field.distanceMpc': 'distancia',
  'gwW.field.inclinationDeg': 'ángulo de visión',
  'gwW.row.audio': 'Sonido',
  'gwW.row.playback': 'Reproducción',
  'gwW.value.playback': '{speed} s de señal por segundo en pantalla',
  'gwW.real.title': 'GW150914, tal como se publicó',
  'gwW.real.note':
    'Deformación medida por los dos detectores de LIGO, publicada con el artículo del descubrimiento. La colaboración la filtro en banda de 35 a 350 Hz antes de publicarla; aquí no se le ha hecho nada más.',
  'gwW.control.shift': 'Desplazar Livingston',
  'gwW.control.invert': 'Signo de Livingston',
  'gwW.value.inverted': 'invertido',
  'gwW.value.asPublished': 'como se publicó',
  'gwW.real.preset.published': 'Tal como se publicó',
  'gwW.real.preset.published.note':
    'Ambas trazas exactamente como se publicaron. No se parecen, y ese es el punto de partida, no un problema.',
  'gwW.real.preset.aligned': 'Desplazado e invertido',
  'gwW.real.preset.aligned.note':
    'Livingston adelantado 6,9 ms y con el signo cambiado. Las dos cosas son físicas: la onda cruzó la Tierra, y los brazos de los dos detectores están girados uno respecto al otro.',
  'gwW.real.trace.obsH': 'Hanford, medido',
  'gwW.real.trace.obsL': 'Livingston, medido',
  'gwW.real.trace.recH':
    'Hanford, la onda de relatividad numérica de la colaboración',
  'gwW.real.trace.resH': 'Hanford, medido menos la onda',
  'gwW.real.axis': 'segundos tras GPS 1126259462  ({a}-{b})',
  'gwW.real.row.event': 'Evento',
  'gwW.real.row.source': 'Fuente',
  'gwW.real.row.doi': 'DOI',
  'gwW.real.row.filtering': 'Ya filtrado',
  'gwW.real.value.filtering':
    'Filtrado en banda de 35 a 350 Hz y con muescas en las líneas del instrumento, por la colaboración, antes de publicarse.',
  'gwW.real.row.applied': 'Has aplicado',
  'gwW.real.value.applied': '{shift} ms a Livingston, {sign}',
  'gwW.real.row.measured': 'Mejor coincidencia',
  'gwW.real.value.measured':
    'Las dos trazas encajan mejor con {lag} ms de diferencia y el signo cambiado (correlación {r}).',
  'gwW.real.row.agreement': 'Acuerdo',
  'gwW.real.value.agreement':
    'La medida y la onda correlacionan en {r}, sin desplazamiento entre ellas.',
  'gwW.real.row.residual': 'Lo que queda',
  'gwW.real.value.residual':
    'Ruido. Suena igual de fuerte antes de que llegue la señal que después, y así es como se sabe.',
  'gwW.real.row.license': 'Licencia',
  'gwW.action.listen': 'Escuchar',
  'gwW.row.mapping': 'Lo que estás oyendo',
  'gwW.value.mapping.rate':
    'Reproducido {speed} más rápido de lo que ocurrió, así que toda frecuencia es {speed} más alta: de {low} a {high}. El chirrido mantiene su forma: barre un factor de {sweep}, igual que la señal real.',
  'gwW.value.mapping.shift':
    'Estirado para durar {speed} más y luego desplazado {shift} Hz hacia arriba: de {low} a {high}. El desplazamiento lo hace audible pero aplana el chirrido: ahora barre un factor de {sweep} donde la señal real barre {trueSweep}.',
  'gwW.row.loudness': 'Qué tan fuerte suena',
  'gwW.value.loudness.fixed':
    'Escalado con una referencia fija que no se mueve al cambiar un control, así que el volumen sigue a la deformación: esta señal es el {percent} de esa referencia. Es una razón de amplitudes y no de volumen percibido: reducir la amplitud a la mitad no reduce a la mitad lo fuerte que suena.',
  'gwW.value.loudness.peak':
    'Llevado a escala completa, así que todas las señales suenan igual de fuertes sea cual sea su deformación. Sirve para oír la forma de una onda y no sirve para comparar dos: para eso está el modo de referencia fija.',
  'gwW.row.clipped': 'Recortado',
  'gwW.value.clipped':
    '{n} muestras llegaron a la escala completa y se limitaron. La referencia es fija para poder comparar distancias, y los ajustes más cercanos son más fuertes que ella: la forma es correcta y los picos quedan aplanados.',
  'gwW.row.notSound': 'Lo que no es',
  'gwW.value.notSound':
    'Esto son datos convertidos en sonido. Las ondas gravitacionales no son sonido, y entre la fuente y nosotros no hay nada por lo que el sonido pueda viajar.',
  'gwW.audio.playing': 'Reproduciendo la señal modelada: de {low} a {high}.',
  'gwW.audio.stopped': 'Detenido.',
  'gwW.audio.loading': 'Obteniendo el sonido\u2026',
  'gwW.audio.refused.muted':
    'El sonido está apagado. Enciéndelo con el altavoz de la parte superior y vuelve a pulsar Escuchar.',
  'gwW.audio.refused.unsupported':
    'Este navegador no da salida de audio a la página. Todo en esta investigación puede hacerse desde las gráficas.',
  'gwW.audio.refused.empty': 'No hay nada en esta ventana que reproducir.',
  // --- El panel de sonido (js/ui.js) ---
  'sound.title': 'Sonido',
  'sound.state.long.unsupported':
    'Este navegador no da salida de audio a la página.',
  'sound.state.long.muted': 'Apagado. Nada en esta página puede sonar.',
  'sound.state.long.blocked':
    'Encendido, pero el navegador aún no ha dejado que la página inicie el audio. Pulsa algún botón de la página y vuelve a intentarlo.',
  'sound.state.long.ready':
    'Encendido, y no suena nada. Es lo normal: el sonido está permitido, no iniciado.',
  'sound.state.long.playing': 'Encendido, y ahora mismo suena algo.',
  'sound.permission':
    'Encender el sonido da permiso a la página para producirlo. No significa que algo esté sonando: el simulador está en silencio cuando nada orbita, y el laboratorio solo suena cuando se lo pides.',
  'sound.turnOn': 'Encender el sonido',
  'sound.turnOff': 'Apagar el sonido',
  'sound.row.mode': 'Modo',
  'sound.row.now': 'Ahora mismo',
  'sound.row.volume': 'Volumen',
  'sound.mode.sandbox': 'Sonidos de la simulación',
  'sound.mode.signal': 'Señal de onda gravitacional',
  'sound.now.nothing': 'Nada',
  'sound.now.sandbox': 'Cuerpos en órbita, como tonos',
  'sound.now.signal': 'Una señal de onda gravitacional, {seconds} s',
  'sound.voices.title': 'Qué representan los tonos',
  'sound.voices.reference':
    'Voz m\u00e1s aguda, {label}. Periodo {period}. Todos los intervalos siguientes se miden desde esta.',
  'sound.voices.row':
    '{label}. Periodo {period}, {ratio}\u00d7 el de la voz m\u00e1s aguda, {cents} centavos por debajo.',
  'sound.voices.none':
    'No suena ning\u00fan cuerpo. El sonido est\u00e1 apagado o ning\u00fan cuerpo a la vista est\u00e1 en \u00f3rbita.',
  'sound.voices.note':
    'Estos son los periodos a partir de los cuales se calculan los tonos, no una descripci\u00f3n de los tonos. El audio redondea cada altura a una escala de cinco notas, de modo que dos de estos cuerpos pueden sonar igual aunque sus periodos no lo sean; los n\u00fameros de aqu\u00ed no se redondean.',
  'sound.preview': 'Reproducir un ejemplo',
  'sound.stop': 'Detener',
  'sound.preview.note':
    'El ejemplo es un chirrido modelado de agujeros negros, desplazado hacia arriba para que lo reproduzca el altavoz de un portátil. No es el sonido propio de la simulación, ni una grabación de nada.',
  'sound.lesson.link': 'Escuchar el espacio-tiempo: descubrir una fusión',
  'sound.shortcut': 'Silenciar o activar el sonido',
  // --- Textos de instrumentos sacados de la descarga inicial. Véase en.deferred.js. ---
  'dmW.mondTitle': 'La misma curva, dos explicaciones',
  'dmW.mondNote':
    'El ajuste con halo y MOND, evaluados con los mismos puntos. Cambia entre ellos y ajusta el disco hasta que cada uno coincida. Fíjate en lo que hubo que decirle a cada uno.',
  'dmW.mondModel': 'Explicacion',
  'dmW.mondHaloOption': 'Halo de materia oscura',
  'dmW.mondMondOption': 'MOND',
  'dmW.mondPresetHalo': 'Mejor ajuste con halo',
  'dmW.mondPresetMond': 'Mejor ajuste MOND',
  'dmW.mondPresetHaloNote':
    'La descomposicion que genero esta curva: un disco de 3,3e10 y un halo cuya velocidad plana y radio de nucleo se ajustaron hasta coincidir. Tres numeros ajustados y una coincidencia exacta.',
  'dmW.mondPresetMondNote':
    'MOND con el disco que prefiere: 2,1e10, unas dos terceras partes de las estrellas del ajuste con halo, y ningun halo. Un numero ajustado y una coincidencia dentro de las barras de error.',
  'dmW.mondShowing': 'Mostrando',
  'dmW.mondHaloRow': 'Ajuste con halo',
  'dmW.mondMondRow': 'Ajuste MOND',
  'dmW.mondThreeFitted': '3 numeros ajustados',
  'dmW.mondOneFitted': '1 numero ajustado',
  'dmW.mondPredictedRow': 'Velocidad plana de MOND para este disco',
  'dmW.mondVerdict': 'Que muestra esto',
  'dmW.mondInsideErrors': 'dentro de las barras de error',
  'dmW.mondClose': 'cerca',
  'dmW.mondOff': 'lejos',
  'dmW.mondBothFit':
    'Esta explicación reproduce los puntos. La otra también lo hace, con su propia masa de disco y con un número distinto de parámetros ajustados. La curva por sí sola no decide entre ellas.',
  'dmW.mondKeepAdjusting':
    'Todavia no coincide. Ajusta el disco hasta que esta explicacion reproduzca los puntos, y luego prueba la otra.',
  'dmW.syntheticCurve': 'curva sintética, parámetros de NGC 3198',
  'bhW.acrossTheEventHorizon': 'de lado a lado del horizonte de sucesos',
  'bhW.aMarathon': 'un maratón',
  'bhW.manhattanEndToEnd': 'Manhattan, de punta a punta',
  'bhW.oneBlackHoleDrawnTo': 'Un agujero negro, dibujado a escala',
  'bhW.massOfTheBlackHole': 'Masa del agujero negro',
  'bhW.mass': 'Masa',
  'bhW.schwarzschildRadiusR': 'Radio de Schwarzschild, Rₛ',
  'bhW.rightAcrossTheEventHorizon': 'De lado a lado del horizonte de sucesos',
  'bhW.comparedWithTheLengthOf': 'Comparado con la longitud de Manhattan',
  'bhW.massAgainstHorizonSize': 'La masa frente al tamaño del horizonte',
  'bhW.setAMassPressRecord':
    'Fija una masa, pulsa Registrar y el punto cae en la gráfica. Con tres o cuatro ensayos basta.',
  'bhW.recordThisTrial': '⊕ Registrar este ensayo',
  'bhW.clearTrials': '↺ Borrar ensayos',
  'bhW.captureTrials': 'Capturar estos ensayos',
  'bhW.sliderIsAt': 'El deslizador está en',
  'bhW.squeezingTheSun': 'Comprimiendo el Sol',
  'bhW.radiusOfTheSqueezedSun': 'Radio del Sol comprimido',
  'bhW.theSunToday': 'El Sol hoy',
  'bhW.696000KmAcrossThe':
    '696 000 km de radio. Velocidad de escape 618 km/s, unas dos diezmilésimas de la velocidad de la luz.',
  'bhW.earthSized': 'Del tamaño de la Tierra',
  'bhW.aWholeSolarMassPacked':
    'Una masa solar entera comprimida en una bola del tamaño de la Tierra. Esto es aproximadamente lo que es una enana blanca.',
  'bhW.twiceTheSchwarzschildRadiusThe':
    'El doble del radio de Schwarzschild. La velocidad de escape ya es siete décimas de la velocidad de la luz.',
  'bhW.massUnchangedThroughout': 'Masa, invariable en todo momento',
  'bhW.radiusNow': 'Radio ahora',
  'bhW.escapeSpeedFromTheSurface': 'Velocidad de escape desde la superficie',
  'bhW.asAShareOfThe': 'Como fracción de la velocidad de la luz',
  'bhW.radiusInSchwarzschildRadii': 'Radio, en radios de Schwarzschild',
  'bhW.airAtSeaLevel': 'Aire a nivel del mar',
  'bhW.water': 'Agua',
  'bhW.aWhiteDwarf': 'Una enana blanca',
  'bhW.anAtomicNucleus': 'Un núcleo atómico',
  'bhW.averageDensityOnALadder': 'Densidad media, en una escalera',
  'bhW.horizonRadius': 'Radio del horizonte',
  'bhW.averageDensityOnThisScale': 'Densidad media a esta escala',
  'bhW.comparedWithWater': 'Comparado con el agua',
  'bhW.countingTheZeros': 'Contando los ceros',
  'bhW.multiplyTheMassBy': 'Multiplica la masa por',
  'bhW.startingBlackHole': 'Agujero negro de partida',
  'bhW.afterMultiplying': 'Después de multiplicar',
  'bhW.volumeGained': 'Volumen ganado',
  'bhW.soDensityLost': 'Así que la densidad perdió',
  'bhW.newAverageDensity': 'Nueva densidad media',
  'bhW.volumeInsideIt': 'Volumen en su interior',
  'bhW.averageDensity': 'Densidad media',
  'bhW.theSunSSurface': 'La superficie del Sol',
  'bhW.theMicrowaveBackground': 'El fondo de microondas',
  'bhW.theColdestLabExperiment': 'El experimento de laboratorio más frío',
  'bhW.howColdIsIt': '¿Cómo de frío está?',
  'bhW.sagittariusA': 'Sagitario A*',
  'bhW.hawkingTemperature': 'Temperatura de Hawking',
  'bhW.colderThanTheMicrowaveBackground':
    'Más frío que el fondo de microondas en',
  'bhW.theMicrowaveBackgroundForScale':
    'El fondo de microondas, como referencia',
  'bhW.howLongWillItLast': '¿Cuánto durará?',
  'bhW.evaporationLifetime': 'Vida hasta la evaporación',
  'bhW.zerosInThatNumber': 'Ceros de ese número',
  'bhW.agesOfTheUniverse': 'Edades del universo',
  'bhW.ageOfTheUniverse': 'Edad del universo',
  'bhW.untilTheLastStarsBurn': 'Hasta que se apaguen las últimas estrellas',
  'bhW.thisBlackHoleEvaporates': 'Este agujero negro se evapora',
  'bhW.blackHoleA': 'Agujero negro A',
  'bhW.aboutAsFarAsThe': 'aproximadamente la longitud de Manhattan',
  'bhW.blackHoleB': 'Agujero negro B',
  'bhW.theEarth': 'la Tierra',
  'bhW.aLittleUnderHalfThe': 'algo menos de la mitad del radio de la Tierra',
  'bhW.blackHoleC': 'Agujero negro C',
  'bhW.theSun': 'el Sol',
  'bhW.aboutTwoThirdsOfThe': 'unos dos tercios del radio del Sol',
  'bhW.blackHoleD': 'Agujero negro D',
  'bhW.mercurySOrbit': 'la órbita de Mercurio',
  'bhW.aboutAFifthOfThe':
    'aproximadamente una quinta parte del camino hasta Mercurio',
  'bhW.fourBlackHoles': 'Cuatro agujeros negros',
  'bhW.showing': 'Mostrando',
  'dmW.allInTheMiddle': 'Todo en el centro',
  'dmW.uniformBall': 'Bola uniforme',
  'dmW.exponentialDisc': 'Disco exponencial',
  'dmW.haloMassKeepsGrowing': 'Halo (la masa sigue creciendo)',
  'dmW.whereTheMassIsAnd': 'Dónde está la masa, y la curva que produce',
  'dmW.massDistribution': 'Distribución de masa',
  'dmW.totalMassInside30Kpc': 'Masa total dentro de 30 kpc',
  'dmW.howSpreadOutItIs': 'Cómo de extendida está',
  'dmW.solarSystem': 'Sistema Solar',
  'dmW.spiralDisc': 'Disco espiral',
  'dmW.aRealStellarDiscIt':
    'Un disco estelar real. Sube, alcanza un máximo hacia 2,2 longitudes de escala y después cae. Sigue sin ser plano.',
  'dmW.whatGalaxiesDo': 'Lo que hacen las galaxias',
  'dmW.radiusKpc': 'radio (kpc)',
  'dmW.speedKms': 'velocidad (km/s)',
  'dmW.speedAt30Kpc': 'Velocidad a 30 kpc',
  'dmW.outerSlopeVR': 'Pendiente exterior (v ∝ rⁿ)',
  'dmW.shapeOutThere': 'Forma allí fuera',
  'dmW.massInside30Kpc': 'Masa dentro de 30 kpc',
  'dmW.fallingAllMassInThe': 'Descendente (toda la masa en el centro)',
  'dmW.flatWhatGalaxiesDo': 'Plana (lo que hacen las galaxias)',
  'dmW.aRealGalaxyDiscHalo': 'Una galaxia real: disco + halo',
  'dmW.whatTheSpeedTellsYou': 'Qué te dice la velocidad sobre la masa',
  'dmW.rotationCurve': 'Curva de rotación',
  'dmW.radiusMarker': 'Marcador de radio',
  'dmW.fallingCurve': 'Curva descendente',
  'dmW.dragTheMarkerOutThe':
    'Arrastra el marcador hacia fuera. La velocidad cae y la masa encerrada deja de crecer: todo está ya dentro.',
  'dmW.flatCurve': 'Curva plana',
  'dmW.aRealGalaxy': 'Una galaxia real',
  'dmW.massThatMustBeInside': 'Masa que tiene que haber dentro',
  'dmW.goOutTwiceAsFar': 'Ve el doble de lejos, y la masa encerrada',
  'dmW.ofWhichTheVisibleDisc': 'De la cual el disco visible podría aportar',
  'dmW.starsOnly': 'Solo estrellas',
  'dmW.maximumDisc': 'Disco máximo',
  'dmW.wrongScaleLength': 'Longitud de escala equivocada',
  'dmW.publishedDecomposition': 'Descomposición publicada',
  'dmW.fitARealGalaxy': 'Ajusta NGC 3198 (datos sintéticos)',
  'dmW.discMassTheStarsYou': 'Masa del disco (las estrellas que ves)',
  'dmW.discScaleLength': 'Longitud de escala del disco',
  'dmW.haloStrengthItsFlatSpeed': 'Intensidad del halo (su velocidad plana)',
  'dmW.haloCoreRadius': 'Radio de núcleo del halo',
  'dmW.averageMiss': 'Error medio',
  'dmW.fit': 'Ajuste',
  'dmW.visibleMass': 'Masa visible',
  'dmW.haloMassInside30Kpc': 'Masa del halo dentro de 30 kpc',
  'dmW.darkMassForEveryUnit': 'Masa oscura por cada unidad de masa visible',
  'dmW.whatTheHaloIsHolding': 'Qué está sujetando el halo',
  'dmW.launchRadius': 'Radio de lanzamiento',
  'dmW.darkMatterHalo': 'Halo de materia oscura',
  'dmW.runPause': 'Ejecutar / Pausar',
  'dmW.relaunch': '↺ Relanzar',
  'dmW.haloOn': 'Halo activado',
  'dmW.theStarHoldsItsOrbit':
    'La estrella mantiene su órbita. El disco visible nunca podría hacerlo solo a 20 kpc.',
  'dmW.haloOff': 'Halo desactivado',
  'dmW.halo': 'Halo',
  'dmW.launchSpeed': 'Velocidad de lanzamiento',
  'dmW.speedTheVisibleDiscAlone':
    'Velocidad que el disco visible por sí solo podría sostener',
  'dmW.distanceNow': 'Distancia ahora',
  'dmW.verdict': 'Veredicto',
  'dmW.weighAClusterByHow': 'Pesa un cúmulo por lo rápido que se agita',
  'dmW.measuredLineOfSightSpread': 'Dispersión medida en la línea de visión σ',
  'dmW.clusterRadiusR': 'Radio del cúmulo R',
  'dmW.mpc': 'Mpc',
  'dmW.turnIntoVUsing': 'Convierte σ en ⟨v²⟩ usando',
  'dmW.comaDoneRight': 'Coma, bien hecho',
  'dmW.forgetTheFactorOf3': 'Olvidar el factor 3',
  'dmW.forgetToSquareIt': 'Olvidar elevarlo al cuadrado',
  'dmW.massTheMotionNeeds': 'Masa que exige el movimiento',
  'dmW.massInGalaxies': 'Masa en las galaxias',
  'dmW.plusHotGasBetweenThem': 'Más el gas caliente entre ellas',
  'dmW.neededEverythingYouCanSee': 'Necesaria ÷ todo lo que puedes ver',
  'dmW.warning': 'Advertencia',
  'dmW.everything': 'Todo',
  'dmW.justTheMatter': 'Solo la materia',
  'dmW.justTheOrdinaryMatter': 'Solo la materia ordinaria',
  'dmW.justTheStars': 'Solo las estrellas',
  'dmW.whereTheMassOfThe': 'Dónde está la masa del universo',
  'dmW.zoomInOn': 'Ampliar',
  'dmW.darkEnergy': 'Energía oscura',
  'dmW.darkMatter': 'Materia oscura',
  'dmW.ordinaryMatterAllOfIt': 'Materia ordinaria, toda ella',
  'dmW.stars': 'Estrellas',
  'dmW.darkMatterForEveryUnit':
    'Materia oscura por cada unidad de materia ordinaria',
  'dmW.darkEnergy2': 'energía oscura',
  'dmW.darkMatter2': 'materia oscura',
  'obsW.twelveNightsOnOneStar': 'Doce noches sobre una estrella',
  'obsW.theBarsAreTheNights':
    'Cada fila es una noche de la asignacion. La barra tenue es la noche astronomica; la parte brillante es cuando el objetivo esta ademas por encima del limite de masa de aire. Las marcas son las doce medidas que tomaria tu plan. Debajo esta la ventana espectral de esos doce instantes: una propiedad solo del calendario, sin dato alguno dentro.',
  'obsW.spreadTheTwelveOver': 'Repartir las doce en',
  'obsW.nights': 'noches',
  'obsW.useThisMuchOfEachWindow': 'Usar esta fraccion de cada ventana',
  'obsW.airmassLimit': 'Limite de masa de aire',
  'obsW.twelveNightsInARow': 'Doce noches seguidas',
  'obsW.spreadOutBestMoment': 'Repartidas, el mejor momento',
  'obsW.spreadOutBothEnds': 'Repartidas, ambos extremos',
  'obsW.usableWindowPerNight': 'Ventana utilizable por noche',
  'obsW.theWindowOpensEarlierBy': 'La ventana se adelanta',
  'obsW.baseline': 'Línea base',
  'obsW.powerAtTheSiderealDay': 'Potencia de la ventana en el dia sideral',
  'obsW.strongestAlias': 'Alias mas fuerte',
  'obsW.theEpochList': 'La lista de epocas, para el campo Explicito',
  'obsW.eachRowIsANight':
    'noche  |  noche astronomica, objetivo sobre el limite, y tus doce visitas',
  'obsW.siderealDay': 'dia sideral',
  'obsW.cyclesPerDay': 'ciclos por dia',
  'transitW.howBigAShadow': '¿Cómo de grande es la sombra?',
  'transitW.theSilhouetteOnTheLeft':
    'La silueta de la izquierda está dibujada a escala. La curva de la derecha es el tránsito que produce.',
  'transitW.planetRadius': 'Radio del planeta',
  'transitW.starRadius': 'Radio de la estrella',
  'transitW.earthSun': 'Tierra, Sol',
  'transitW.neptuneSun': 'Neptuno, Sol',
  'transitW.jupiterSun': 'Júpiter, Sol',
  'transitW.earthTrappist1': 'Tierra, TRAPPIST-1',
  'transitW.jupiterRedGiant': 'Júpiter, gigante roja',
  'transitW.radiusRatioRSubP':
    'Cociente de radios R<sub>p</sub> / R<sub>★</sub>',
  'transitW.transitDepthRSubP':
    'Profundidad del tránsito (R<sub>p</sub> / R<sub>★</sub>)²',
  'transitW.sameDepthInSurveyUnits':
    'La misma profundidad en unidades de sondeo',
  'transitW.photometryNeeded': 'Fotometría necesaria',
  'transitW.theAngleYouHappenTo': 'El ángulo en el que resulta que estás',
  'transitW.theChordIsThePath':
    'La cuerda es el camino que recorre el planeta por el disco. Desliza el parámetro de impacto hasta que falle.',
  'transitW.impactParameterB': 'Parámetro de impacto b',
  'transitW.orbitSizeAR': 'Tamaño de la órbita a / R★',
  'transitW.radiusRatioRpR': 'Cociente de radios Rp / R★',
  'transitW.deadCenter': 'Justo el centro',
  'transitW.grazing': 'Rasante',
  'transitW.missedEntirely': 'Fallado por completo',
  'transitW.earthAroundTheSun': 'La Tierra alrededor del Sol',
  'transitW.orbitalInclinationI': 'Inclinación orbital i',
  'transitW.doesItTransit': '¿Transita?',
  'transitW.depthAtMidTransit': 'Profundidad a mitad del tránsito',
  'transitW.durationAsAFractionOf': 'Duración, como fracción de la órbita',
  'transitW.chanceARandomObserverSees':
    'Probabilidad de que un observador al azar lo vea',
  'transitW.carbonMonoxide': 'monóxido de carbono',
  'transitW.carbonDioxide': 'dióxido de carbono',
  'transitW.thePlanetChangesSizeWith':
    'El planeta cambia de tamaño con el color',
  'transitW.wavelength': 'Longitud de onda',
  'transitW.cloudAndHazeCover': 'Cobertura de nubes y bruma',
  'transitW.scaleHeight': 'Altura de escala',
  'transitW.sodium0589M': 'Sodio, 0,589 μm',
  'transitW.water14M': 'Agua, 1,4 μm',
  'transitW.theBandHubbleSInfrared':
    'La banda que la cámara infrarroja del Hubble hizo rutinaria, y el caballo de batalla de la caracterización atmosférica antes del JWST.',
  'transitW.carbonDioxide43M': 'Dióxido de carbono, 4,3 μm',
  'transitW.aCloudyPlanet': 'Un planeta nuboso',
  'transitW.transitDepth': 'Profundidad del tránsito',
  'transitW.depthAboveTheBareRock':
    'Profundidad por encima del continuo de roca desnuda',
  'transitW.apparentPlanetRadius': 'Radio aparente del planeta',
  'transitW.whatIsAbsorbing': 'Qué está absorbiendo',
  'transitW.aStarYouDidNot': 'Una estrella que no sabías que estaba ahí',
  'transitW.companionContrastM': 'Contraste de la compañera Δm',
  'transitW.radiusYouMeasured': 'Radio que mediste',
  'transitW.equalTwinM0': 'Gemela idéntica, Δm = 0',
  'transitW.theLessonSBinaryM': 'La binaria de la investigación, Δm = 0,5',
  'transitW.theCompanionInTheBlended':
    'La compañera del escenario de la binaria mezclada. Aporta el 39 % de la luz y encoge el planeta medido un 22 %.',
  'transitW.roboAoMedianM3': 'Mediana de Robo-AO, Δm = 3',
  'transitW.faintNeighborM6': 'Vecina tenue, Δm = 6',
  'transitW.fluxRatioFSub2': 'Cociente de flujos F<sub>2</sub> / F<sub>1</sub>',
  'transitW.shareOfTheLightFrom': 'Parte de la luz que viene de la vecina',
  'transitW.radiusCorrection1FSub':
    'Corrección del radio √(1 + F<sub>2</sub>/F<sub>1</sub>)',
  'transitW.truePlanetRadius': 'Radio real del planeta',
  'transitW.wasItRocky': '¿Era rocoso?',
  'transitW.whyNobodyNoticed': 'Por qué nadie se dio cuenta',
  'transitW.imageResolution': 'Resolución de la imagen',
  'transitW.fwhm': '″ FWHM',
  'transitW.companionSeparation': 'Separación de la compañera',
  'transitW.ordinarySeeing': 'Seeing corriente',
  'transitW.roboAoPalomar': 'Robo-AO, Palomar',
  'transitW.soarSpeckle41M': 'Moteado de SOAR, 4,1 m',
  'transitW.aHardCase': 'Un caso difícil',
  'transitW.separationInUnitsOfThe': 'Separación, en unidades de la resolución',
  'transitW.howThePairLooks': 'Qué aspecto tiene el par',
  'transitW.lightFromTheCompanion': 'Luz procedente de la compañera',
  'transitW.radiusCorrectionItImplies': 'Corrección de radio que implica',
  'transitW.thisFrameAsAShare':
    'Este encuadre, como fracción de un píxel de TESS',
  'gwW.source.short': 'esquema, no a escala',
  'gwW.ring.short': 'amplificado',
  'gwW.row.overlay': 'El patrón de ondas',
  'gwW.row.ring': 'Las masas de prueba',
  // La evidencia del laboratorio de ondas gravitacionales
  'nb.source.gw-observation': 'Observacion de onda gravitacional',
  'nb.gw.title.model': 'Senal de onda gravitacional modelada',
  'nb.gw.title.data': '{event}, tal como se publico',
  'nb.gw.m1': 'Primera masa',
  'nb.gw.m2': 'Segunda masa',
  'nb.gw.chirpMass': 'Masa de chirrido',
  'nb.gw.detectorFrame': 'marco del detector; no se supone corrimiento al rojo',
  'nb.gw.distance': 'Distancia de luminosidad',
  'nb.gw.inclination': 'Inclinación',
  'nb.gw.effectiveDistance': 'Distancia efectiva',
  'nb.gw.effectiveDistanceNote':
    'lo que un solo detector orientado de forma optima puede acotar a partir de la amplitud',
  'nb.gw.frequency': 'Frecuencia de la onda en el cursor',
  'nb.gw.toMerger': 'Tiempo hasta la coalescencia en el cursor',
  'nb.gw.strain': 'Deformacion en el cursor',
  'nb.gw.peakStrain': 'Deformacion maxima en la ventana modelada',
  'nb.gw.separation': 'Separacion en el cursor',
  'nb.gw.velocity': 'Parametro de velocidad orbital en el cursor',
  'nb.gw.isco': 'Frecuencia en la orbita circular estable mas interna',
  'nb.gw.windowSeconds': 'Duracion de la ventana modelada',
  'nb.gw.cycles': 'Ciclos de onda en la ventana modelada',
  'nb.gw.similarity': 'Similitud',
  'nb.gw.similarityNote':
    'un solapamiento normalizado y pesado por el ruido, de 0 a 1. No es una relacion senal-ruido ni una significancia de deteccion.',
  'nb.gw.evidence.changed':
    'Cambio entre las dos ejecuciones: {changed}. Se mantuvo fijo: {held}.',
  'nb.gw.evidence.identical': 'Las dos ejecuciones fueron identicas.',
  'nb.gw.evidence.prediction': 'Prediccion previa: {prediction}',
  'nb.gw.audioReference': 'Deformación de referencia del audio',
  'nb.gw.audioReferenceNote':
    'la deformación que corresponde a la escala completa; fija para toda la comparación e independiente de los controles',
  'nb.gw.audioFraction': 'Esta señal, como fracción de ella',
  'nb.gw.audioFractionNote':
    'una razón de amplitudes, no una razón de volumen percibido',
  'nb.gw.limit.audioFixed':
    'El sonido se escaló con una referencia fija que no se mueve al mover un control, así que el volumen relativo sigue a la deformación relativa. Es una relación de amplitudes; no es cuánto más fuerte suena algo.',
  'nb.gw.limit.audioPeak':
    'El sonido se llevó a escala completa, así que su volumen no dice nada sobre la deformación. Dos lecturas tomadas así no se pueden comparar de oído.',
  'nb.gw.limit.audioClipped':
    '{n} muestras de audio llegaron a la escala completa y se limitaron, de modo que los picos quedaron aplanados. La deformación dibujada no se ve afectada.',
  'nb.gw.limit.model':
    'Esto es un modelo, no una observacion: una espiral cuasicircular a orden principal de dos masas puntuales, sin espin, sin excentricidad, sin mareas y sin terminos post-newtonianos superiores.',
  'nb.gw.limit.isco':
    'Se detiene en {isco} Hz, la orbita circular estable mas interna. No contiene fusion ni oscilacion final, y no se extrapolo mas alla de ese punto.',
  'nb.gw.limit.excerpt':
    'Solo se modelaron los ultimos {window} s. Toda la espiral desde 20 Hz seria de {full} s.',
  'nb.gw.limit.velocity':
    'En el momento registrado, el parametro de velocidad orbital era {v}. Los terminos que este modelo descarta crecen con su cuadrado, asi que estos numeros son indicativos y no exactos.',
  'nb.gw.limit.response':
    'La respuesta del detector supone la fuente justo encima y con angulo de polarizacion cero, de modo que la deformacion registrada es solo la polarizacion mas.',
  'nb.gw.limit.noise.synthetic':
    'Cualquier ruido mostrado se simulo a partir de la curva de diseno de Advanced LIGO con la semilla {seed}. No es el ruido que tuvo ningun detector.',
  'nb.gw.limit.uncontrolled':
    'Entre las dos ejecuciones cambio mas de una cosa, asi que esta evidencia no puede decir cual produjo la diferencia.',
  'nb.gw.limit.similarity':
    'Una similitud alta es facil de obtener y no es evidencia de una deteccion. Establecerla requeriria un banco de plantillas, una estimacion del fondo y un factor de ensayos, y aqui no hay ninguno.',
  'nb.gw.limit.published':
    'Datos medidos, publicados por la colaboracion: {paper}, doi:{doi}. Reproducidos aqui, no reprocesados.',
  'nb.gw.limit.filtered':
    'La colaboracion filtro estas trazas en banda de 35 a 350 Hz y suprimio las lineas del instrumento antes de publicarlas. Lo que se representa son datos filtrados, no deformacion en bruto.',
  'nb.gw.limit.noise':
    'Estas son medidas reales y contienen ruido. Parte de lo que hay en pantalla es el detector, no la fuente.',
  'nb.gw.figure.title': 'Envolvente de la deformacion en la ventana modelada',
  'nb.gw.figure.x': 'Tiempo hasta la coalescencia (s)',
  'nb.gw.figure.y': 'Deformacion h',
  'nb.gw.figure.model': 'Modelo',
  'nb.gw.figure.measured': 'Medido',
  'gwW.action.capture': 'Guardar en el cuaderno',
  'gwW.row.similarity': 'Similitud con A',
  'gwW.value.similarity': '{value} sobre 1',
  'gwW.value.similarity.none': 'Fija primero una señal como A.',
  'gwW.row.notDetection': 'Lo que eso no es',
  'gwW.value.notDetection':
    'Un solapamiento normalizado, y nada más. No es una relación señal-ruido, ni una probabilidad, ni evidencia de que se haya detectado algo: establecer eso requiere un banco de plantillas, una estimación del fondo y un factor de ensayos, y aquí no hay ninguno.',
  // --- Más textos sacados de la descarga inicial. Véase en.deferred.js. ---
  'export.empty': 'Todavía no hay nada registrado que exportar.',
  'export.failed': 'No se pudo generar ese archivo.',
  'export.done': {
    one: 'Se exportó {n} fila.',
    other: 'Se exportaron {n} filas.',
  },
  'export.truncated':
    'Se exportaron las primeras {n} filas: la grabación no cabía en un solo archivo.',
  'inv.load.failed': 'No se pudo cargar esa investigación. Inténtalo de nuevo.',
  'inv.link.unknown':
    'Ese enlace de investigación no corresponde a ninguna investigación.',
  'activity.error.noActivity':
    'No existe ninguna actividad de clase llamada «{id}». La página de enseñanza indica las que hay.',
  'activity.error.noFormat':
    'Esa actividad no tiene un formato «{id}». Elige uno en la página de enseñanza.',
  'activity.error.notUsable':
    'No se pudo abrir esa actividad: la investigación en la que se basa ha cambiado demasiado. Abre la investigación completa.',
  'welcome.shownAgain': 'Se volverá a mostrar la próxima vez',
  'welcome.showAgain': 'Mostrar esto de nuevo en mi próxima visita',
  'export.viewTable': 'Ver como tabla',
  'export.hideTable': 'Ocultar tabla',
  'export.downloadCsv': 'Descargar CSV',
  'tideP.moonOnEarth': 'la Luna, sobre la Tierra',
  'tideP.sunOnEarth': 'el Sol, sobre la Tierra',
  'tideP.earthOnMoon': 'la Tierra, sobre la Luna',
  'tideP.jupiterOnIo': 'Júpiter, sobre Ío',
  'tideP.starOnHotJupiter':
    'una estrella parecida al Sol, sobre un júpiter caliente a 0,05 UA',
  'tideP.bhOnSunFar': 'un agujero negro de 10 M☉, sobre el Sol a una UA',
  'tideP.bhOnSunNear':
    'el mismo agujero negro, sobre el Sol a tres millones de km',
  'stellar.phase.pre-main-sequence': 'Presecuencia principal',
  'stellar.phase.main-sequence': 'Secuencia principal',
  'stellar.phase.red-giant-branch': 'Rama de las gigantes rojas',
  'stellar.phase.post-main-sequence-expansion':
    'Expansión tras la secuencia principal',
  'stellar.phase.helium-ignition': 'Ignición del helio',
  'stellar.phase.core-helium-burning': 'Combustión de helio en el núcleo',
  'stellar.phase.early-asymptotic-giant-branch':
    'Rama asintótica gigante temprana',
  'stellar.phase.thermally-pulsing-agb':
    'Rama asintótica gigante con pulsos térmicos',
  'stellar.phase.advanced-burning': 'Combustión avanzada',
  'stellar.phase.post-agb-and-cooling': 'Núcleo expuesto, enfriándose',
  'stellar.phase.white-dwarf': 'Enana blanca',
  'stellar.phase.neutron-star': 'Estrella de neutrones',
  'stellar.phase.black-hole': 'Agujero negro',
  'stellar.phase.unknown': 'Sin modelar',
  'stelE.title': 'Una estrella, de principio a fin',
  'stelE.note':
    'Una traza evolutiva publicada, reproducida. La edad manda sobre todo lo demás: temperatura, radio, luminosidad, color, masa actual y fase salen del mismo punto de la misma traza. La nube del principio y el remanente del final son ilustraciones a ambos lados de lo que el modelo cubre de verdad, y las dos lo dicen.',
  'stelE.panel.diagram': 'por dónde ha pasado',
  'stelE.panel.stage': 'la estrella ahora',
  'stelE.axis.hotter': '← más caliente',
  'stelE.control.track': 'Estrella',
  'stelE.control.position': 'A lo largo de su vida',
  'stelE.control.speed': 'Velocidad de reproducción',
  'stelE.preset.mass': '{m} M☉',
  'stelE.action.play': 'Reproducir',
  'stelE.action.pause': 'Pausar',
  'stelE.action.restart': 'Volver al principio',
  'stelE.action.prev': 'Fase anterior',
  'stelE.action.next': 'Fase siguiente',
  'stelE.action.pace': 'Cambiar lo que marca el cursor',
  'stelE.action.interior': 'Esquema del interior',
  'stelE.action.ghost': 'Guardar esta traza para comparar',
  'stelE.action.capture': 'Guardar en el cuaderno',
  'stelE.stage.cloud': 'antes de la traza',
  'stelE.stage.remnant': 'después de la traza',
  'stelE.stage.cloudCaption':
    'Una ilustración. Sin temperatura, sin radio y sin edad: el modelo no describe esto.',
  'stelE.action.size': 'Tamaño real, o ajustar al recuadro',
  'stelE.stage.fitCaption':
    'Ampliada {n} para llenar el recuadro. El tamaño aquí no significa nada; cambia a escala real para ver crecer la estrella.',
  'stelE.row.phaseNote': 'Sobre esta fase',
  'stelE.phaseNote.pre-main-sequence':
    'Brilla antes de fusionar nada. Un objeto en contracción radia la energía gravitatoria que libera al encogerse, y de ahí viene esta luz. Que empiece la fusión no es lo mismo que llegar a la secuencia principal: el deuterio arde antes y brevemente, y la secuencia principal empieza solo cuando la fusión de hidrógeno en el núcleo es lo bastante estable para sostener la estrella por sí sola.',
  'stelE.phaseNote.main-sequence':
    'No es un punto fijo. Una estrella se vuelve más brillante y se hincha despacio a lo largo de su vida en la secuencia principal según se acumula helio en el núcleo; la línea de abajo dice cuánto se ha movido esta.',
  'stelE.phaseNote.red-giant-branch':
    'Lo que se agotó fue el hidrógeno del NÚCLEO, no el hidrógeno de la estrella. Casi todo sigue ahí, en la envoltura, y lo que la estrella quema ahora es una capa de hidrógeno alrededor del núcleo agotado, que es por lo que brilla mucho más que en la secuencia principal.',
  'stelE.phaseNote.post-agb-and-cooling':
    'La envoltura se ha ido, alejándose como una nebulosa planetaria: un nombre puesto antes de que nadie supiera qué eran, y que no tiene nada que ver con planetas. Es gas corriente, iluminado por el núcleo desnudo, y se dispersa mucho antes de que el núcleo termine de enfriarse. Aquí no se modela cuándo se vuelve visible ni durante cuánto tiempo.',
  'stelE.row.drift': 'Se ha movido',
  'stelE.value.drift':
    '{lum} la luminosidad que tenía al llegar, y {teff} en temperatura superficial.',
  'stelE.row.sizeMode': 'La imagen',
  'stelE.value.sizeTrue':
    'Una escala para toda la vida, fijada por lo mayor que llega a ser esta estrella ({peak}). Por eso es un punto durante casi toda ella.',
  'stelE.value.sizeFit':
    'Cada momento ampliado hasta llenar el recuadro, para que el color y la fase se vean. En este modo los tamaños NO son comparables entre momentos.',
  'stelE.stage.caption':
    'Una escala para toda la vida: el {frac} de los {peak} que alcanza en su punto mayor.',
  'stelE.stage.tinyCaption':
    'Dibujada como marcador: a la escala que esta estrella alcanza más tarde ({peak}), ahora no llega a un píxel.',
  'stelE.row.star': 'La estrella',
  'stelE.value.star':
    'Un modelo de {m} M☉, seguido desde antes de ser una estrella',
  'stelE.row.stage': 'Etapa',
  'stelE.value.cloud':
    'Una nube en contracción, dibujada como ilustración. Las trazas incluidas empiezan en un objeto que ya tiene fotosfera, así que nada anterior a ese punto está modelado aquí.',
  'stelE.row.noNumbers': 'Por qué no hay números',
  'stelE.value.noNumbers':
    'Poner una nube a una temperatura y una luminosidad concretas sería inventarlas. La traza cuantitativa empieza cuando el modelo tiene una fotosfera que informar, y ahí se rellena la lectura.',
  'stelE.row.age': 'Edad',
  'stelE.row.phase': 'Fase',
  'stelE.row.teff': 'Temperatura superficial',
  'stelE.row.luminosity': 'Luminosidad',
  'stelE.row.radius': 'Radio',
  'stelE.row.mass': 'Masa',
  'stelE.value.mass':
    '{now} ahora, {born} al nacer: {lost} perdidas por su viento',
  'stelE.row.spectral': 'Tipo espectral',
  'summary.life.cloud':
    'Una investigación muestra esta estrella antes de formarse: en el lienzo hay una nube de gas que se contrae con un centro que se ilumina, y ninguna estrella, porque todavía no la hay.',
  'summary.life.star':
    'Una investigación recorre la vida de esta estrella; el lienzo la muestra a la edad del modelo que indica el panel de lectura.',
  'summary.life.wind':
    'Una investigación recorre la vida de esta estrella. Las capas discontinuas a su alrededor representan material que ha expulsado: alrededor del {pct} por ciento de la masa con la que nació, hasta ahora.',
  'summary.life.explosion':
    'Una investigación ha llevado esta estrella hasta el final. Los anillos en expansión representan una explosión que el modelo de desenlace prevé, y lo que queda en el centro es {kind}.',
  'summary.life.remnant':
    'Una investigación ha llevado esta estrella hasta el final. Lo que queda es {kind}; en este modelo no hubo explosión.',
  'stelE.row.grid': 'Los modelos detrás de esto',
  'stelE.value.grid':
    'MIST v1.2: estrellas individuales, composición solar, sin rotación, sin compañera. Todos los números de aquí se siguen de esas decisiones, y una estrella con otra composición o con compañera no sigue esta traza.',
  'stelE.row.notOnlyMass': 'La masa no lo explica todo',
  'stelE.value.notOnlyMass':
    'En esta rejilla la masa inicial fija el desenlace, porque todo lo demás se mantuvo constante. En el cielo no es así: la composición, la rotación y sobre todo una compañera cercana pueden cambiar lo que deja una estrella de una masa dada. Esta investigación varía una sola cosa, que es lo que la hace legible y lo que la hace incompleta.',
  'stelE.row.whatThisIs': 'Qué estás viendo',
  'stelE.value.whatThisIs.sample':
    'Una fila guardada del modelo publicado: números que calculó MIST y que esta aplicación leyó, no calculados aquí.',
  'stelE.value.whatThisIs.interpolation':
    'Interpolado entre dos filas guardadas del modelo publicado. Las dos filas son salida real; el punto intermedio es esta aplicación trazando una recta entre ellas.',
  'stelE.value.whatThisIs.schematic':
    'Un esquema. No hay ningún modelo detrás de esta imagen: las trazas empiezan en una estrella que ya tiene fotosfera, así que todo lo anterior es una ilustración y no lleva temperatura, luminosidad ni edad.',
  'stelE.value.whatThisIs.prescription':
    'Una prescripción publicada, no una traza. El modelo se detuvo antes de este punto; lo que se muestra es la regla declarada por alguien sobre lo que deja una estrella de esta masa, y la regla se nombra más abajo.',
  'stelE.row.playhead': 'Cursor de reproducción',
  'stelE.value.playheadLinear':
    '{pct} del recorrido de la traza y, como el cursor avanza de forma proporcional, también {pct} de la vida de la estrella.',
  'stelE.value.playheadNotLife':
    '{pct} del recorrido del cursor. Eso NO es el {pct} de la vida de la estrella: este ritmo estira las etapas cortas para que puedas alcanzarlas. Cambia el cursor a «proporcional» para ver las proporciones reales.',
  'stelE.value.paceLinear':
    'Proporcional a la edad: el mismo avance por año, así que la posición es la fracción de vida transcurrida. Todo lo posterior a la secuencia principal queda como una astilla en el extremo derecho, que es la imagen honesta y es inservible para posarse en ella.',
  'stelE.action.freeze': 'Congelar este momento',
  'stelE.freeze.label': 'Entonces: {age}',
  'stelE.row.pace': 'El cursor',
  'stelE.value.paceTime':
    'Marcado por el tiempo, de forma logarítmica. Lo que ha avanzado es lo que ha avanzado la vida, así que casi todo es la secuencia principal.',
  'stelE.value.pacePhase':
    'Marcado por las muestras de la propia traza, de modo que todas las fases son alcanzables. NO es un reloj: movimientos iguales no son tiempos iguales, y la línea de abajo dice cuánto.',
  'stelE.row.thisPhase': 'Esta fase',
  'stelE.value.thisPhase':
    'Dura de verdad {real} —el {life} de la vida de la estrella— y se lleva el {share} de la reproducción.',
  'stelE.row.interior': 'El interior',
  'stelE.value.interior':
    'Un esquema de qué proceso está liberando la energía. Las trazas incluidas son magnitudes de superficie y no llevan ninguna estructura radial, así que los tamaños de estas capas están elegidos para verse y no significan nada.',
  'stelE.row.ghost': 'Comparada con',
  'stelE.value.ghost':
    'La traza de {m} M☉, discontinua. No tiene cursor propio.',
  'stelE.row.endsAs': 'Termina como',
  'stelE.remnant.white-dwarf': 'una enana blanca',
  'stelE.remnant.neutron-star': 'una estrella de neutrones',
  'stelE.remnant.black-hole': 'un agujero negro',
  'stelE.remnant.uncertain': 'una estrella de neutrones o un agujero negro',
  'stelE.remnant.unfinished': 'todavía nada: el modelo se detiene antes',
  'stelE.remnant.white-dwarf.caption':
    'El núcleo desnudo, enfriándose. Tiene fotosfera, así que conserva su sitio en el diagrama.',
  'stelE.remnant.neutron-star.caption':
    'Unos 20 km de diámetro. Sin fotosfera en el sentido habitual, así que no se dibuja en el diagrama.',
  'stelE.remnant.black-hole.caption':
    'Sin superficie y sin temperatura que dibujar. La traza termina y esta ficha toma el relevo.',
  'stelE.remnant.uncertain.caption':
    'Cuál de los dos depende del modelo de explosión. Se muestran ambos como posibles porque las fuentes lo hacen.',
  'stelE.remnant.unfinished.caption':
    'La traza se detiene mientras la estrella todavía fusiona hidrógeno. No hay final que mostrar.',
  'stelE.row.cardIs': 'Qué es esta ficha',
  'stelE.row.howKnown': 'Cómo se sabe esto',
  'stelE.value.fromTrack':
    'De la propia traza: MIST siguió a esta estrella hasta una enana blanca en enfriamiento, así que la masa y la posición son resultados del modelo y no una receta aparte.',
  'stelE.value.fromPrescription':
    'No sale de la traza. Esta se detiene en {phase} con {mass} restantes, y lo que sigue es un resultado publicado citado para una estrella de esta masa: {cite}. Aquí no se ha calculado nada.',
  'stelE.row.remnantMass': 'Lo que queda',
  'stelE.value.remnantRange':
    '{m}, con las fuentes abarcando de {lo} a {hi} M☉',
  'stelE.value.remnantUnknown':
    'Entre {lo} y {hi} M☉, según explote o no la estrella',
  'stelE.row.supernova': '¿Una supernova visible?',
  'stelE.supernova.expected':
    'Se espera. Es el rango de masa que explota con más fiabilidad.',
  'stelE.supernova.uncertain':
    'Depende del modelo. Algunos motores hacen explotar una estrella de esta masa y otros no.',
  'stelE.supernova.unlikely':
    'Probablemente no. A esta masa la vía más probable a un agujero negro es una explosión fallida: la envoltura no sale despedida, cae hacia dentro. Un agujero negro no exige una supernova brillante.',
  'stelE.supernova.none': 'No. Aquí no explota nada.',
  'stelE.row.offDiagram': 'Por qué se detiene la traza',
  'stelE.value.offDiagram':
    'Este remanente no tiene fotosfera, así que no tiene temperatura ni luminosidad que dibujar. La línea del diagrama termina donde termina el modelo, en vez de prolongarse hasta un punto inventado.',
  'stelE.row.transient': 'La explosión dibujada aquí',
  'stelE.value.transient':
    'Una ilustración de un suceso, no un cálculo de él, y se mantiene fuera del diagrama a propósito: el brillo de una supernova es un transitorio que dura semanas y no es la traza fotosférica de la estrella. Lo que tarda en pantalla no guarda relación con lo que dura la explosión, con cuánto tiempo se ve, ni con lo que tardan los restos en dispersarse.',
  'stelE.row.returned': 'Devuelto al espacio',
  'stelE.value.returned':
    '{mass} al final de la traza. Lo que añada una explosión no está en el modelo y no se cuenta aquí.',
  'stelE.row.endNote': 'Con más detalle',
  'stelW.lab.title': 'Laboratorio estelar',
  'stelW.lab.row.boundStar': 'Estrella en la escena',
  'stelW.lab.note':
    'Ocho estrellas modeladas en un diagrama de Hertzsprung-Russell, y un cursor que puedes poner donde quieras. La temperatura crece hacia la izquierda: es un accidente histórico y pilla a todo el mundo una vez.',
  'stelW.panel.hr': 'temperatura y luminosidad',
  'stelW.panel.preview': 'esta estrella',
  'stelW.panel.compare': 'estrellas fijadas',
  'stelW.panel.population': 'una muestra sintética',
  'stelW.panel.counts': 'cuántas de cada, todas y brillantes',
  'stelW.axis.hotter': '← más caliente',
  'stelW.axis.cooler': 'más fría →',
  'stelW.axis.luminosity': 'luminosidad, L☉',
  'stelW.control.track': 'Estrella modelada',
  'stelW.control.age': 'Edad a lo largo de la traza',
  'stelW.control.teff': 'Temperatura',
  'stelW.control.lum': 'Luminosidad',
  'stelW.control.order': 'Ordenar por',
  'stelW.control.size': 'Tamaños',
  'stelW.control.sun': 'Mostrar el Sol',
  'stelW.control.view': 'Mostrando',
  'stelW.control.threshold': 'Corte de brillo',
  'stelW.preset.mass': '{m} M☉',
  'stelW.preset.note.m020':
    'Una enana roja pequeña. Modelada hasta el final de la combustión de hidrógeno en el núcleo, que el modelo sitúa en 1,1 billones de años: una predicción sobre una estrella mucho más joven que su propia vida.',
  'stelW.preset.note.m050':
    'Media masa solar. También modelada solo hasta el final de la combustión de hidrógeno en el núcleo, a los 96 mil millones de años.',
  'stelW.preset.note.m100':
    'Una estrella de masa solar, hasta una enana blanca en enfriamiento. Diez mil millones de años en la secuencia principal y unos mil quinientos millones después.',
  'stelW.preset.note.m200':
    'El doble que el Sol. Una décima parte de la vida en la secuencia principal, y deja una enana blanca más pesada.',
  'stelW.preset.note.m500':
    'Cinco masas solares. Cien millones de años en la secuencia principal, y una enana blanca de 0,89 masas solares al final.',
  'stelW.preset.note.m1000':
    'Diez masas solares. El modelo se detiene al encenderse el carbono, con la estrella convertida en una supergigante roja de 609 radios solares y casi seis décimas de masa solar ya perdidas por su viento.',
  'stelW.preset.note.m2000':
    'Veinte masas solares. Nueve millones de años, seis masas solares perdidas, y el modelo se detiene antes del colapso del núcleo con la estrella midiendo 1.070 radios solares.',
  'stelW.action.mode': 'Cambiar de modo',
  'stelW.action.guides': 'Líneas de radio constante',
  'stelW.action.regions': 'Regiones',
  'stelW.action.pin': 'Fijar esta estrella',
  'stelW.action.unpin': 'Quitar la última',
  'stelW.action.clear': 'Quitar todas',
  'stelW.action.adopt': 'Usar el modelo más cercano',
  'stelW.action.capture': 'Guardar en el cuaderno',
  'stelW.mode.model': 'Una estrella modelada',
  'stelW.mode.free': 'Un punto que elegiste',
  'stelW.row.mode': 'Modo',
  'stelW.row.teff': 'Temperatura superficial',
  'stelW.row.luminosity': 'Luminosidad',
  'stelW.row.radius': 'Radio',
  'stelW.value.radius':
    '{r}, deducido exactamente de la temperatura y la luminosidad',
  'stelW.row.spectral': 'Tipo espectral',
  'stelW.row.class': 'Clase de tamaño',
  'stelW.row.mass': 'Masa',
  'stelW.value.mass': '{now} ahora, {born} al nacer',
  'stelW.row.age': 'Edad',
  'stelW.row.phase': 'Fase',
  'stelW.row.interior': 'Interior (un modelo)',
  'stelW.value.interior.convective':
    'Un politropo con n = 3/2, como una estrella totalmente convectiva: centro {rho} g/cm³ y {temp}',
  'stelW.value.interior.radiative':
    'Un politropo con n = 3 (modelo estándar de Eddington): centro {rho} g/cm³ y {temp}',
  'stelW.value.interior.white-dwarf':
    'La sostienen electrones degenerados: mira la masa y el radio de las enanas blancas',
  'stelW.value.interior.none':
    'Un núcleo denso en una envoltura tenue, que ningún politropo describe',
  'stelW.action.pace': 'Cambiar lo que marca el deslizador de edad',
  'stelW.row.pace': 'El deslizador de edad',
  'stelW.value.paceTime':
    'Marcado por el tiempo, de forma logarítmica. Lo que ha avanzado el mando es lo que ha avanzado la vida de la estrella, así que casi todo su recorrido es la secuencia principal y todo lo posterior queda comprimido en el último tramo.',
  'stelW.value.pacePhase':
    'Marcado por las muestras de la propia traza, de modo que todas las fases son alcanzables. Aquí el mando NO es un reloj: movimientos iguales no son tiempos iguales. La edad que aparece al lado sí es la real.',
  'stelW.row.mainSequence': 'Secuencia principal',
  'stelW.value.mainSequence': '{total} en total, {left} por delante',
  'stelW.value.none': 'nada',
  'stelW.row.trackEnds': 'El modelo se detiene',
  'stelW.value.trackEnds': 'a los {age}, porque {why}',
  'stelW.ends.tams':
    'la estrella llega al final de la combustión de hidrógeno en el núcleo y MESA dejó de seguirla',
  'stelW.ends.carbon-burning':
    'se enciende el carbono, y lo que pasa después no está en este modelo',
  'stelW.ends.wd-cooling':
    'la estrella se ha convertido en una enana blanca en enfriamiento',
  'stelW.row.hypothetical': 'Qué es esto',
  'stelW.value.hypothetical':
    'Una temperatura y una luminosidad que elegiste, y el radio que implican. No una masa, ni una edad, ni una vida: un punto de este diagrama no fija ninguna de esas cosas, y el mismo punto puede ser varias estrellas completamente distintas.',
  'stelW.row.nearby': 'Modelos cercanos',
  'stelW.value.nearbyOne': 'Un modelo pasa cerca: {list}',
  'stelW.value.nearbyMany':
    '{n} modelos pasan cerca, y no son el mismo objeto: {list}{more}. Nada de esto puede decirte cuál es: eso es lo que significa que un punto no fija una masa.',
  'stelW.value.nearbyMore': ', y {n} más',
  'stelW.value.nearbyItem': '{m} M☉, {phase}, a los {age}',
  'stelW.value.nearbyNone':
    'Ningún modelo del conjunto de datos pasa cerca de este punto. Eso no significa que no pueda haber ahí ninguna estrella.',
  'stelW.row.outside': 'Fuera del gráfico',
  'stelW.value.outside':
    'Este punto queda fuera del rango dibujado. Los números siguen valiendo; el marcador está en el borde.',
  'stelW.row.pinned': 'Fijadas',
  'stelW.value.pinned': '{n} de {max}',
  'stelW.row.guides': 'Líneas de radio constante',
  'stelW.value.guides':
    'Rectas en estos ejes, porque log L = 2 log R + 4 log T. Por eso el diagrama separa gigantes de enanas.',
  'stelW.row.regions': 'Regiones',
  'stelW.value.regions':
    'Aproximadas, y sombreadas en vez de delimitadas a propósito. Una estrella no es gigante por cruzar una línea; la región resume donde acaban las estrellas grandes.',
  'stelW.preview.exposure':
    'el color es de la estrella; el brillo en pantalla no',
  'stelW.compare.title': 'Comparar estrellas',
  'stelW.compare.note':
    'Hasta cuatro estrellas fijadas, dibujadas en una escala común o cada una ampliada hasta llenar su recuadro. No son la misma imagen, y el pie dice cuál estás viendo.',
  'stelW.compare.empty':
    'Aún no hay ninguna fijada. Fija una estrella en el laboratorio de arriba.',
  'stelW.compare.anonymous': 'estrella {n}',
  'stelW.value.anonymous':
    'Ocultos en este paso, los {n}. Se te pide que juzgues a ojo primero.',
  'stelW.compare.sun': 'el Sol',
  'stelW.compare.magnified': 'ampliada {n}',
  'stelW.compare.subPixelShort': 'menos de 1 px',
  'stelW.row.subPixel': 'La más pequeña',
  'stelW.row.withheld': 'Los números',
  'stelW.compare.subPixel': 'más pequeña que un píxel aquí',
  'stelW.order.radiusSun': 'radio',
  'stelW.order.teffK': 'temperatura',
  'stelW.order.luminositySun': 'luminosidad',
  'stelW.order.massSun': 'masa',
  'stelW.size.true': 'relativos reales',
  'stelW.size.fit': 'ajustar cada uno',
  'stelW.size.true.long':
    'Tamaños relativos reales en una escala común. Una estrella dibujada como marcador es de verdad demasiado pequeña para verse junto a las otras.',
  'stelW.size.fit.long':
    'Cada estrella ampliada para llenar su propia caja. Los tamaños aquí no son comparables: el aumento está impreso debajo de cada una.',
  'stelW.on': 'sí',
  'stelW.off': 'no',
  'stelW.row.orderedBy': 'Ordenado por',
  'stelW.row.sizeMode': 'Tamaños',
  'stelW.row.star': 'Estrella {n}',
  'stelW.row.namedStar': '{n}. {name}',
  'stelW.row.subset': 'En la ficha',
  'stelW.value.subset': '{n} de las {of} estrellas del lienzo',
  'stelW.control.focus': 'Qué estrella',
  'stelW.focus.none': 'ninguna',
  'stelW.focus.nth': 'la {n}.ª de la fila',
  'stelW.value.star': '{teff}, {lum}, {radius}, {mass}: {ratio} la más pequeña',
  'stelW.value.unknownMass': 'masa desconocida',
  'stelW.orbit.mercury': 'órbita de Mercurio',
  'stelW.orbit.earth': 'órbita de la Tierra',
  'stelW.orbit.mars': 'órbita de Marte',
  'stelW.orbit.jupiter': 'órbita de Júpiter',
  'stelW.pop.title': 'Una población sintética',
  'stelW.pop.note':
    'Unos cientos de estrellas modelo extraídas de una distribución de masas declarada y una historia de formación estelar declarada. No es un sondeo, no está observada, y ninguna de sus estrellas es real.',
  'stelW.pop.row.synthetic': 'Qué es esto',
  'stelW.pop.value.synthetic':
    'Una muestra de un modelo, generada a partir de una semilla. Cada estrella está sobre las mismas trazas que usa el laboratorio.',
  'stelW.pop.row.sample': 'La muestra',
  'stelW.pop.value.sample':
    '{n} estrellas colocadas de {requested} extraídas. {evolved} ya habían dejado la secuencia principal y se descartaron en vez de inventarlas. Semilla {seed}.',
  'stelW.pop.row.imf': 'Masas extraídas de',
  'stelW.pop.value.imf':
    '{ref}, entre 0,2 y 20 masas solares, con una tasa de formación estelar constante durante los últimos diez mil millones de años.',
  'stelW.pop.row.threshold': 'El subconjunto brillante',
  'stelW.pop.value.threshold':
    'Todas las estrellas puestas a {d} pc; quedarse con las que superan {f} de flujo relativo deja {kept} de {total}.',
  'stelW.pop.row.picked': 'La estrella que elegiste',
  'stelW.pop.value.picked': 'Tipo {type}, {teff}, {lum}, {mass}: {cut}',
  'stelW.pop.kept': 'por encima del corte',
  'stelW.pop.cut': 'por debajo del corte, así que ningún sondeo la incluiría',
  'stelW.pop.row.onCanvas': 'En el lienzo',
  'stelW.pop.value.onCanvas':
    '{shown} estrellas, de una submuestra acotada de {subsample} tomada de las {modeled} que las trazas pudieron modelar, de {requested} extraídas. Cuatro números distintos: el lienzo no es la muestra y la muestra no es la población.',
  'stelW.pop.row.type': 'Tipo {type}',
  'stelW.pop.value.type':
    '{all} en la muestra ({allPct}%), {bright} en el subconjunto brillante ({brightPct}%)',
  'stelW.pop.row.limits': 'Qué deja fuera',
  'stelW.pop.value.limits':
    'Las estrellas que han dejado la secuencia principal, el polvo interestelar, las binarias y cualquier composición que no sea solar. Las cuatro cosas importan en un sondeo real y ninguna está aquí.',
  // La evidencia del Laboratorio Estelar
  'nb.source.stellar-lab': 'Laboratorio estelar',
  'nb.source.lesson-reading': 'Lectura de una investigación',
  'nb.reading.note': 'Tal como se imprime: {text}',
  'nb.source.binary-orbit': 'Órbita binaria',
  'nb.source.observatory': 'Medida en el Observatorio',
  'nb.source.inference-fit': 'Ajuste del núcleo de inferencia',
  'nb.source.comparison': 'Modelo frente a datos',
  'nb.source.sweep-analysis': 'Análisis de barrido',
  'nb.source.derived-quantity': 'Cantidad derivada',
  'nb.source.lab3d': 'Medida del laboratorio 3-D',
  'nb.source.mission-lab': 'Resultado del laboratorio de misiones',
  'nb.source.image-marks': 'Marcas sobre una imagen',
  'nb.source.image-calibration': 'Coordenadas celestes de una imagen',
  'nb.source.image-photometry': 'Fotometría de una imagen',
  'nb.source.image-detection': 'Función de dispersión de punto de una imagen',
  'nb.source.image-injection': 'Completitud de una imagen',
  'nb.source.image-sequence': 'Curva de luz a partir de imágenes',
  'nb.source.image-series': 'Movimiento y paralaje de una fuente',
  'nb.source.photometric-calibration': 'Calibración fotométrica de una noche',
  'nb.flag.missionModel':
    'impulsos instantáneos, cónicas empalmadas y masas puntuales: un modelo didáctico de una misión',
  'nb.flag.notOperational':
    'no sirve para el diseño operativo de misiones ni para la navegación',
  'nb.flag.unbound': 'la órbita no está ligada, así que no tiene período',
  'nb.flag.noRadii':
    'un cuerpo no tiene tamaño en este sistema, así que no se puede juzgar un eclipse',
  'nb.flag.osculating':
    'las órbitas se leen en un instante, y una órbita real se desplaza',
  'nb.flag.planetsDoNotInteract':
    'se trata a los planetas como si no se atrajeran entre sí',
  'nb.flag.assumedTeff':
    'la temperatura de la estrella se supuso, no se leyó del sistema',
  'nb.flag.assumedDistance':
    'la distancia al sistema se supuso, no se leyó de él',
  'nb.formula.summary': 'Derivar una cantidad con una fórmula',
  'nb.source.experiment-result': 'Resultado de experimento',
  'nb.source.compute-capsule': 'Ejecución de cuaderno (cápsula de cálculo)',
  'nb.entry.cite': 'El resultado y de dónde viene',
  'nb.cite.source': 'Producido por',
  'nb.cite.digest': 'Resumen de sus datos',
  'nb.cite.engine': 'Huella del motor',
  'nb.cite.envelope': 'Sobre',
  'nb.cite.count': 'Cantidades',
  'nb.cite.countAll': '{n}',
  'nb.cite.countSome':
    '{n} de {total}; el resto está en el origen, que el resumen identifica',
  'nb.cite.cite': 'Citar como',
  'nb.cite.citeValue': 'Gravitas {kind} {id}, resumen de datos {digest}',
  'nb.cite.warnings': 'Lo que no dice (códigos)',
  'nb.stellar.title.comparison': '{n} estrellas comparadas',
  'nb.stellar.title.model': 'Una estrella modelada',
  'nb.stellar.title.point': 'Un punto del diagrama H-R',
  // --- Una órbita binaria medida en la escena principal ----------------------
  'nb.source.horizon-trials': 'Ensayos de horizonte',
  'nb.horizon.title': 'Cómo crece el horizonte de sucesos con la masa',
  'nb.horizon.trial': 'Ensayo {n}, a {mass} M☉',
  'nb.horizon.ratio': 'Razón de radios ÷ razón de masas',
  'nb.horizon.ratioNote':
    'Uno significa que el radio es directamente proporcional a la masa, que es lo que dice 2GM/c² que debe ser.',
  'nb.horizon.evidence':
    'Se eligieron {n} masas y se calculó el radio de Schwarzschild para cada una. Lo que se diseñó aquí es la campaña —qué masas, y cómo se espacian—, no los números, que se siguen solo de la masa.',
  'nb.horizon.limit.analytic':
    'Aquí no se midió nada. Cada radio es 2GM/c² evaluado para una masa elegida.',
  'nb.horizon.limit.drawn':
    'El agujero negro dibujado en el lienzo está a una escala de visualización elegida para que sus órbitas quepan en una ventana. Su tamaño dibujado no es una longitud.',
  'nb.horizon.limit.nonrotating':
    'Se supone un agujero negro sin rotación y sin carga. Los agujeros negros reales suelen rotar, lo que cambia la forma del horizonte.',
  'nb.binary.title': 'Órbita binaria, medida en la escena',
  'nb.binary.separation': 'Separación, de estrella a estrella',
  'nb.binary.arm': 'De {star} al punto de equilibrio',
  'nb.binary.period': 'Periodo orbital',
  'nb.binary.total': 'Masa total del par',
  'nb.binary.split': 'Masa de {star}',
  'nb.binary.timedNote':
    'Cronometrado por el estudiante contra el reloj de la simulación.',
  'nb.binary.modeledNote':
    'Tomado del modelo en vez de cronometrado, así que es una predicción y no una medida.',
  'nb.binary.totalNote':
    'Calculada a partir de la separación y el periodo mediante la forma de Newton de la tercera ley de Kepler. Nadie pesó este par.',
  'nb.binary.evidence':
    'Ambas estrellas giran en torno a su punto de equilibrio común. La separación y la distancia de cada estrella a ese punto se leyeron en la escena principal; la masa total se deduce de la separación y el periodo.',
  'nb.binary.limit.circular':
    'El par se dispuso en órbitas circulares. Una binaria real es excéntrica, y su separación cambia a lo largo de la órbita.',
  'nb.binary.limit.faceOn':
    'La órbita se ve de frente. Una órbita real está inclinada, y la separación que mide un observador es una proyección de la verdadera.',
  'nb.binary.limit.untimed':
    'El periodo de aquí vino del modelo, no de un cronómetro, así que esta entrada registra una predicción en vez de una medición.',
  'nb.stellar.teff': 'Temperatura efectiva',
  'nb.stellar.luminosity': 'Luminosidad bolométrica',
  'nb.stellar.radius': 'Radio fotosférico',
  'nb.stellar.radiusNote':
    'deducido de la temperatura y la luminosidad por la relación de Stefan-Boltzmann, que es exacta',
  'nb.stellar.mass': 'Masa actual',
  'nb.stellar.initialMass': 'Masa inicial',
  'nb.stellar.age': 'Edad',
  'nb.stellar.mainSequence': 'Vida total en la secuencia principal',
  'nb.stellar.pinnedNth': 'estrella {n}',
  'nb.stellar.pinnedRadiusOf': '{name}: radio',
  'nb.stellar.pinnedTeffOf': '{name}: temperatura',
  'nb.stellar.pinnedMassOf': '{name}: masa actual',
  'nb.stellar.limit.fromScene':
    'Las estrellas comparadas son {n} de las {of} que están en el lienzo en este paso, leídas de la escena y no fijadas a mano.',
  'nb.stellar.limit.someHypothetical':
    'No todas las estrellas aquí son modelos. {names} ({n}) son puntos elegidos en el diagrama: su temperatura y su luminosidad son elegidas, su radio se deduce de ambas, y no tienen masa, ni edad, ni tiempo de vida.',
  'nb.stellar.limit.model':
    'Un modelo, no una observación: {grid}. Sin rotación, sin binaridad, sin campos magnéticos y con una sola composición.',
  'nb.stellar.limit.incomplete':
    'La traza no llega al final de la vida de la estrella: {why}.',
  'nb.stellar.limit.hypothetical':
    'Esto es una temperatura y una luminosidad que alguien eligió, y el radio que implican. No tiene masa, ni edad, ni vida, porque un punto de este diagrama no determina ninguna de ellas.',
  'nb.stellar.limit.ambiguous':
    '{n} modelos del conjunto de datos pasan cerca de este punto y no son el mismo objeto. Nada en esta lectura identifica cuál es, si es alguno.',
  'nb.stellar.limit.stage.cloud':
    'Tomada antes de que empiece la traza. La nube en contracción es una ilustración sin temperatura, radio ni edad modelados.',
  'nb.stellar.limit.stage.remnant':
    'Tomada después de que termine la traza. Lo que llegó a ser la estrella se describe abajo en vez de calcularse aquí.',
  'nb.stellar.limit.endpointQuoted':
    'El final no sale de la traza. Es un resultado publicado citado para una estrella de esta masa: {cite}. Nada en Gravitas lo ha calculado.',
  'nb.stellar.limit.fitted':
    'La comparación se dibujó con cada estrella ajustada a su recuadro, así que los tamaños aparentes no son comparables.',
  // --- Words a lesson computes ----------------------------------------------
  'lessonFn.halfRangeMaxMin23': 'Semirrango ½(máx − mín)',
  'lessonFn.halfRangeObservedSoFar26': 'Semirrango observado hasta ahora',
  'lessonFn.keepObserving15': 'Sigue observando…',
  'lessonFn.yourErrorBarForThePeriod129':
    'Tu barra de error del periodo es menor que la dispersión de uno de tus propios tiempos: afirma más de lo que mediste. Ensánchala.',
  'lessonFn.thatErrorBarIsMoreThan140':
    'Esa barra de error es más de la mitad de la masa: no dice casi nada. Mira otra vez la dispersión de tus tiempos y la precisión del panel.',
  'lessonFn.answerWithAOrP19': 'Responde con a o P.',
  'lessonFn.yesTheReadingThatMovesThe118':
    'Sí: la lectura que más mueve la masa es la que la limita, así que mejorar la otra primero cambiaría poco.',
  'lessonFn.lookAgainAtTheTwoChanges96':
    'Mira otra vez los dos cambios de arriba: el mayor corresponde a la lectura que limita la masa.',
  'lessonFn.theseReadingsDoNotFitTogether109':
    'Estas lecturas no encajan: los dos brazos deberían sumar la distancia de estrella a estrella. Vuelve a tomarlas.',
  'lessonFn.theTwoArmsAddUpTo106':
    'Los dos brazos suman la distancia de estrella a estrella, como debe ser. Guarda estas lecturas para el paso de pesar.',
  'lessonFn.countWholeLapsAndTimeAt40':
    'Cuenta vueltas enteras, y cronometra al menos una.',
  'lessonFn.thePeriodOfOneLapIs109':
    'El periodo de una vuelta es la lectura de tu cronómetro dividida entre el número de vueltas. Guárdalo para el paso de pesar.',
  'lessonFn.checkTheOrbitSizeAgainstYour99':
    'Revisa el tamaño de la órbita con tus lecturas: es la distancia de estrella a estrella, los dos brazos juntos.',
  'lessonFn.checkThePeriodAgainstYourStopwatch104':
    'Revisa el periodo con tu cronómetro: una vuelta de la Estrella A, desde la línea de puntos hasta la misma línea otra vez.',
  'lessonFn.theTwoAddUpCorrectlyBut134':
    'Suman bien, pero no en la razón que dan tus lecturas de los brazos. La estrella que se aleja más es más ligera en el mismo factor.',
  'lessonFn.aMassHasToBeA35': 'Una masa tiene que ser un número positivo.',
  'lessonFn.notQuiteTheFormulaIsThe129':
    'No del todo. La fórmula es el tamaño de la órbita al cubo, dividido entre el periodo al cuadrado, con el tamaño en UA y el periodo en años.',
  'lessonFn.threeSolarMassesBetweenTheTwo43':
    'Tres masas solares entre las dos.',
  'lessonFn.takeAtLeastTwoTimingsOne70':
    'Toma al menos dos tiempos: un solo tiempo no puede mostrarte su propia dispersión.',
  'lessonFn.distancesHaveToBePositiveNumbers38':
    'Las distancias tienen que ser números positivos.',
  'lessonFn.closestApproachIsLargerThanFurthest70':
    'El máximo acercamiento es mayor que la distancia máxima: parecen intercambiados.',
  'lessonFn.eccentric9': 'Excéntrico',
  'lessonFn.body4': 'Cuerpo',
  'lessonFn.noOrbitFound14': 'no se encontró órbita',
  'lessonFn.selected8': 'Seleccionado',
  'lessonFn.eccentricityE14': 'Excentricidad e',
  'lessonFn.closestPeriapsis19': 'Mínima (periastro)',
  'lessonFn.furthestApoapsis19': 'Máxima (apoastro)',
  'lessonFn.currentSpeed13': 'Velocidad actual',
  'lessonFn.selectTheEccentricOrbiter28': 'Selecciona el Orbitador Excéntrico',
  'lessonFn.distanceFromStar18': 'Distancia a la estrella',
  'lessonFn.speedNow9': 'Velocidad ahora',
  'lessonFn.speedsHaveToBePositiveRead77':
    'Las velocidades tienen que ser positivas. Lee el valor «Velocidad ahora», que es un módulo.',
  'lessonFn.yourClosestSpeedIsLowerThan181':
    'Tu velocidad «mínima» es menor que tu velocidad «máxima». Eso está al revés para cualquier órbita ligada. Comprueba qué lectura tomaste dónde, usando la distancia para distinguirlas.',
  'lessonFn.selectAPlanet15': 'Selecciona un planeta',
  'lessonFn.atAnExtreme14': '¿En un extremo?',
  'lessonFn.closestReadNow17': 'mínima: lee ahora',
  'lessonFn.furthestReadNow18': 'máxima: lee ahora',
  'lessonFn.inBetween10': 'en medio',
  'lessonFn.closestThisOrbit18': 'Mínima en esta órbita',
  'lessonFn.furthestThisOrbit19': 'Máxima en esta órbita',
  'lessonFn.planet6': 'Planeta',
  'lessonFn.distancesAndPeriodsMustBothBe44':
    'Las distancias y los periodos tienen que ser positivos.',
  'lessonFn.clickAPlanetToMeasureIt28': 'Pulsa un planeta para medirlo',
  'lessonFn.bothValuesMustBePositive29':
    'Ambos valores tienen que ser positivos.',
  'lessonFn.clickAPlanetToReRead28': 'Pulsa un planeta para volver a leerlo',
  'lessonFn.clickAPlanet14': 'Pulsa un planeta',
  'lessonFn.noOrbit8': 'sin órbita',
  'lessonFn.tooHigh8': 'demasiado alto',
  'lessonFn.checkThatAAndPCame45':
    'Comprueba que a y P vinieron del mismo planeta.',
  'lessonFn.theSemiMajorAxisLooksToo112':
    'El semieje mayor parece demasiado grande. Todas las órbitas de aquí están por debajo de 0,07 UA, así que el valor debería empezar por 0,0 algo.',
  'lessonFn.thePeriodLooksTooSmallFor119':
    'El periodo parece demasiado pequeño para estar en días. La lectura da días, y el año más corto de este sistema es de unos 1,5.',
  'lessonFn.thePeriodLooksTooLargeFor79':
    'El periodo parece demasiado grande para estar en días. El año más largo de aquí es de unos 19.',
  'lessonFn.outByMoreThanAFactor97':
    'Se desvía en más de un factor tres, lo que suele significar que a y P se leyeron de planetas distintos.',
  'lessonFn.clickAPlanetToReadIt25': 'Pulsa un planeta para leerlo',
  'lessonFn.notFound9': 'no encontrado',
  'lessonFn.referenceFrame15': 'Sistema de referencia',
  'lessonFn.worldNotSwitchedYet23': 'Mundo, todavía sin cambiar',
  'lessonFn.marsDistanceFromEarth25': 'Marte: distancia a la Tierra',
  'lessonFn.marsDirectionFromEarth26': 'Marte: dirección desde la Tierra',
  'lessonFn.inEachPairTheSecondReading134':
    'En cada par, la segunda lectura debe ser de un día posterior a la primera. Comprueba que la primera lectura de cada par es la más temprana.',
  'lessonFn.noReadingInYourFirstPair188':
    'Ninguna lectura de tu primer par ha bajado: la segunda dirección no es menor que la primera. Sigue avanzando hasta que la dirección haya bajado y toma esa lectura como la segunda del par.',
  'lessonFn.inYourSecondPairTheSecond169':
    'En tu segundo par, la segunda dirección no es mayor que la primera. Sigue avanzando pasado el punto más bajo hasta que la dirección vuelva a subir y toma esa lectura.',
  'lessonFn.yourSecondPairMustComeAfter139':
    'Tu segundo par debe venir después del primero. Toma las dos lecturas del segundo giro en días posteriores a la segunda lectura del primer par.',
  'lessonFn.theFirstTurnIsNotBetween210':
    'El primer giro no está entre los dos días que tomaste. Entre tus dos lecturas la dirección debería dejar de subir y empezar a bajar: comprueba que cada día es el que se mostraba cuando tomaste la dirección que tiene al lado.',
  'lessonFn.theSecondTurnIsNotBetween211':
    'El segundo giro no está entre los dos días que tomaste. Entre tus dos lecturas la dirección debería dejar de bajar y empezar a subir: comprueba que cada día es el que se mostraba cuando tomaste la dirección que tiene al lado.',
  'lessonFn.yourTwoTurnsBelongToDifferent128':
    'Tus dos giros pertenecen a bucles distintos. El segundo giro es el final del bucle que empezó en el primero, así que tómalo poco después.',
  'lessonFn.yourTwoBracketsAreWideTogether235':
    'Tus dos intervalos son anchos: juntos abarcan más de 30 días, así que conoces la duración del bucle con una incertidumbre de más de 15 días. Los dos giros están dentro de ellos, pero retrocede y encierra cada giro de nuevo con las dos lecturas más próximas.',
  'lessonFn.bothTurnsLieBetweenTheirTwo208':
    'Los dos giros quedan entre sus dos días. La duración del bucle es el intervalo entre los dos giros, y su incertidumbre es la mitad de las anchuras de tus dos intervalos, sumadas: estrecha un intervalo y la incertidumbre se reduce.',
  'lessonFn.day3': 'Día',
  'lessonFn.selectMars11': 'Selecciona Marte',
  'lessonFn.world5': 'Mundo',
  'lessonFn.aBody6': 'Un cuerpo',
  'lessonFn.sunDistanceFromEarth24': 'Sol: distancia a la Tierra',
  'lessonFn.sunDirectionFromEarth25': 'Sol: dirección desde la Tierra',
  'lessonFn.completeTransitsRecorded26': 'Tránsitos completos registrados',
  'lessonFn.waitingForACompleteTransit30': 'Esperando un tránsito completo',
  'lessonFn.clock5': 'Reloj',
  'lessonFn.theStarRadiusGoesInSolar93':
    'El radio de la estrella va en radios solares, no en kilómetros ni en júpiteres. HD 209458 es 1,155 R☉.',
  'lessonFn.theDepthIsAFractionNot65':
    'La profundidad es una fracción, no un porcentaje: 1,8 % se introduce como 0,018.',
  'lessonFn.thatIsItAbout138218':
    'Eso es: unos 1,38 radios de Júpiter, o 15,5 radios terrestres. El valor publicado tras una década de tránsitos del Hubble es 1,38 R_Júpiter. Acabas de medir un planeta a 160 años luz observando cómo una estrella se atenuaba levemente.',
  'lessonFn.tooLargeCheckThatYouDivided170':
    'Demasiado grande. Comprueba que dividiste la profundidad entre 1,215 antes de tomar la raíz cuadrada y no después, y que la profundidad es la que mediste y no un porcentaje.',
  'lessonFn.tooSmallTheMostCommonCause121':
    'Demasiado pequeño. La causa más común es leer el fondo de la caída en el hombro de entrada en lugar de en el punto más bajo.',
  'lessonFn.theSecondStampHasToCome78':
    'La segunda marca tiene que ir después de la primera. Intercámbialas, o toma un par nuevo.',
  'lessonFn.atLeastOneOrbitHasTo52':
    'Tiene que pasar al menos una órbita entre dos tránsitos.',
  'lessonFn.countTheGapsBetweenTheTransits65':
    'Cuenta los huecos entre los tránsitos, no los tránsitos en sí.',
  'lessonFn.about35DaysThePublished138':
    'Unos 3,5 días. El periodo publicado de HD 209458 b es de 3,5247 días, conocido con precisión mejor que una décima de segundo tras dos décadas de tránsitos.',
  'lessonFn.thatIsTwiceThePeriodA113':
    'Eso es el doble del periodo: entre tus dos marcas pasó un tránsito que no se contó. Pon 2 en la casilla de órbitas.',
  'lessonFn.thatIsAboutHalfThePeriod166':
    'Eso es aproximadamente la mitad del periodo. Comprueba que ambas marcas se tomaron en el fondo de un tránsito y no una en un tránsito y otra en el eclipse secundario que hay en medio.',
  'lessonFn.expectedSomethingNear35Days131':
    'Se esperaba algo cercano a 3,5 días. Comprueba que el número de órbitas coincide con la diferencia entre los dos números de tránsito de la lectura.',
  'lessonFn.thePeriodGoesInDaysNot102':
    'El periodo va en días, no en años. Tres días y medio, no tres milésimas y media de año.',
  'lessonFn.theMassGoesInSolarMasses58':
    'La masa va en masas solares. HD 209458 tiene 1,148 de ellas.',
  'lessonFn.about0047AuOneEighth372':
    'Unas 0,047 UA: una octava parte de la distancia de Mercurio al Sol, y a unos nueve radios estelares. A 1450 K el lado diurno del planeta está lo bastante caliente para brillar con un rojo apagado por sí mismo. Nada de la teoría de formación planetaria anterior a 1995 ponía allí un gigante gaseoso, y averiguar cómo llegó sigue siendo una discusión activa entre la migración por el disco y la dispersión por otros planetas.',
  'lessonFn.expectedRoughly0047AuCheck84':
    'Se esperaban unas 0,047 UA. Comprueba que el periodo esté en días y la masa en masas solares.',
  'lessonFn.clickABodyInTheSimulation30': 'Pulsa un cuerpo en la simulación',
  'lessonFn.nothingToOrbit16': 'nada que orbitar',
  'lessonFn.distanceFromTheStar22': 'Distancia a la estrella',
  'lessonFn.speed5': 'Velocidad',
  'lessonFn.totalEnergy12': 'Energía total',
  'lessonFn.belowZero10': 'por debajo de cero',
  'lessonFn.aboveZero10': 'por encima de cero',
  'lessonFn.boundOrUnbound16': 'Ligado o no ligado',
  'lessonFn.boundItComesBack20': 'ligado: vuelve',
  'lessonFn.unboundItIsLeaving22': 'no ligado: se marcha',
  'lessonFn.furthestItGets16': 'hasta dónde llega',
  'lessonFn.forThisPracticeRunPut293':
    'Para este ensayo, pon 2 en ambas casillas. Después puedes experimentar con otros números.',
  'lessonFn.222Is8And204':
    '2 × 2 × 2 es 8, y 2 × 2 es 4, y 8 dividido entre 4 es 2. El par pesa <strong>2 masas solares</strong> entre los dos. Nadie fue hasta allí. Nadie pesó nada. Dos medidas de una órbita bastaron.',
  'lessonFn.bothMeasurementsHaveToBePositive46':
    'Ambas medidas tienen que ser números positivos.',
  'lessonFn.youHaveThemTheWrongWay130':
    'Los tienes al revés. La Estrella A es la que se queda cerca del punto de equilibrio, lo que la convierte en la más pesada de las dos.',
  'lessonFn.whatEarthGets15': 'lo que recibe la Tierra',
  'lessonFn.distancesAndStarlightAreBothPositive50':
    'Las distancias y la luz estelar son ambas números positivos.',
  'lessonFn.theseDoNotAllSitOn114':
    'No todos caen sobre la misma relación. Comprueba que cada valor de luz estelar se leyó a la distancia que tiene al lado.',
  'lessonFn.everyOneOfYourReadingsSatisfies123':
    'Todas tus lecturas cumplen luz estelar × distancia × distancia = 1. Ese es el patrón, ya en tus propios números.',
  'lessonFn.thoseMatchNowSayItIn298':
    'Coinciden. Ahora dilo con palabras, y dilo con cuidado: e, f y g están dentro de la zona habitable modelada. Eso es una afirmación sobre sus órbitas y su estrella, y es lo correcto que decir. No es una afirmación de que ninguno de ellos tenga agua, atmósfera, o una superficie que nadie reconocería.',
  'lessonFn.rotationCurve14': 'Curva de rotación',
  'lessonFn.openThePanel14': 'abre el panel',
  'lessonFn.bodiesPlotted14': 'Cuerpos representados',
  'lessonFn.innermost9': 'El más interior',
  'lessonFn.outermost9': 'El más exterior',
  'lessonFn.fittedSlope12': 'Pendiente ajustada',
  'lessonFn.halo4': 'Halo',
  'lessonFn.outermostStar14': 'Estrella más exterior',
  'lessonFn.slope5': 'Pendiente',
  'lessonFn.luna4': 'Luna',
  'lessonFn.bodiesOnScreen16': 'Cuerpos en pantalla',
  'lessonFn.earthAndTheMoon19': 'la Tierra y la Luna',
  'lessonFn.moonSDistanceNow19': 'Distancia de la Luna ahora',
  'lessonFn.measuredAcrossTheModelRadius32': 'Medido sobre el radio del modelo',
  'lessonFn.buildingTheSystem20': 'construyendo el sistema…',
  'lessonFn.realSeparation15': 'Separación real',
  'lessonFn.384400KmOnAverage22': '384 400 km, en promedio',
  'lessonFn.distancesAndTidalStrengthsAreBoth56':
    'Las distancias y las intensidades de marea son ambas números positivos.',
  'lessonFn.theseDoNotAllSitOn185':
    'No todos caen sobre una misma relación. La causa habitual es una intensidad leída a una distancia distinta de la que tiene al lado: comprueba cada fila con la posición del deslizador que la produjo.',
  'lessonFn.massesAndTidalStrengthsAreBoth53':
    'Las masas y las intensidades de marea son ambas números positivos.',
  'lessonFn.stretchMassIsNotComingOut190':
    'Estiramiento ÷ masa no sale igual en todas las filas. Comprueba que el deslizador de distancia se quedó quieto mientras cambiabas la masa: mover ambos a la vez oculta la relación que buscas.',
  'lessonFn.bodiesBeingTracked20': 'Cuerpos seguidos',
  'lessonFn.whatIsSimulated17': 'Qué se simula',
  'lessonFn.newtonianGravityBetweenPointMasses38':
    'Gravedad newtoniana entre masas puntuales',
  'lessonFn.whatIsNot11': 'Qué no',
  'lessonFn.fourFrequenciesFromTheLineMarked126':
    'Cuatro frecuencias, de la línea marcada «Los cinco, 0.05 s antes del final». GW170817 tiene un guion ahí, así que no es una de ellas.',
  'lessonFn.checkGw150914ItReadsAbout5890':
    'Comprueba GW150914: marca unos 58 Hz en la línea «Los cinco, 0.05 s antes del final».',
  'lessonFn.checkGw190412ItReadsAbout6990':
    'Comprueba GW190412: marca unos 69 Hz en la línea «Los cinco, 0.05 s antes del final».',
  'lessonFn.checkGw190521ItReadsAbout5590':
    'Comprueba GW190521: marca unos 55 Hz en la línea «Los cinco, 0.05 s antes del final».',
  'lessonFn.checkGw190814ItReadsAbout10491':
    'Comprueba GW190814: marca unos 104 Hz en la línea «Los cinco, 0.05 s antes del final».',
  'lessonFn.about586955And104257':
    'Unos 58, 69, 55 y 104 Hz. Cuatro parejas, sorprendidas en el mismo momento antes del final de sus chirridos, y no a la misma frecuencia: la más alta casi dobla a la más baja. Las cuatro salieron de la deformación con el mismo procedimiento, y ninguna masa entró en ninguna de ellas.',
  'lessonFn.fluidFlowPressureRadiation31':
    'Flujo de fluidos, presión, radiación',
  // -- Cinco fusiones, comparadas (js/gwEventWidgets.js) ---------------------
  'gwE.title': 'Cinco fusiones, comparadas',
  'gwE.note':
    'Deformación real de un detector LIGO por evento, blanqueada con el ruido propio de ese detector y dibujada como frecuencia frente al tiempo. Más brillo significa más energía que el ruido. Todos los números están en la lectura, y cada uno dice qué clase de número es.',
  'gwE.loading': 'Obteniendo los cinco eventos…',
  'gwE.failed':
    'No se pudieron obtener los eventos. Recarga la página; nada más en esta pantalla los necesita.',
  'gwE.missing': 'no publicado',
  'gwE.axis.time': 'segundos desde el tiempo del catálogo',
  'gwE.axis.freq': 'frecuencia / Hz',
  'gwE.control.event': 'Evento',
  'gwE.control.catalog': 'Valores del catálogo',
  'gwE.control.model': 'Traza del modelo',
  'gwE.shown': 'visibles',
  'gwE.held': 'reservados',
  'gwE.on': 'activada',
  'gwE.off': 'desactivada',
  'gwE.row.state': 'Instrumento',
  'gwE.head.observed': 'Deformación observada',
  'gwE.row.event': 'Evento',
  'gwE.value.event':
    '{id}, detector {det}, tiempo del catálogo GPS {gps} (publicado con 0,1 s)',
  'gwE.row.drawn': 'Qué se dibuja',
  'gwE.value.drawn':
    'la deformación de {det}, blanqueada por Gravitas con el ruido que tenía ese detector en los mismos 32 segundos, de 20 a 400 Hz',
  'gwE.head.measured': 'Medido por Gravitas a partir de la deformación',
  'gwE.row.end': 'Final del chirrido',
  'gwE.value.end': '{s} desde el tiempo del catálogo',
  'gwE.value.noEnd':
    'nada supera el ruido a menos de 0,1 s del tiempo del catálogo, así que no hay un final desde el que medir',
  'gwE.row.slices':
    'Frecuencia más intensa antes del final (— es nada más intenso que el ruido)',
  'gwE.row.noise': 'Ruido del detector a 100 Hz',
  'gwE.value.noise':
    '{asd} de deformación por raíz de hercio, estimado con los datos del propio detector',
  'gwE.row.compare': 'Los cinco, {tau} s antes del final',
  'gwE.head.catalog': 'Valores del catálogo GWOSC (no medidos aquí)',
  'gwE.row.version': 'Procedencia',
  'gwE.value.version': 'valores de {values}; deformación de {strain}',
  'gwE.row.chirp': 'Masa de chirrido, sistema de la fuente',
  'gwE.row.masses': 'Masas de las componentes, sistema de la fuente',
  'gwE.row.distance': 'Distancia de luminosidad',
  'gwE.row.snr': 'Relación señal-ruido de la red',
  'gwE.value.snr':
    '{snr}, del filtro adaptado del catálogo, que este instrumento no ejecuta',
  'gwE.row.held': 'Reservados',
  'gwE.value.held':
    'Los valores del catálogo están reservados hasta que los actives. Decide primero qué te dice la medida.',
  'gwE.head.model': 'Modelo',
  'gwE.row.model': 'Traza de orden más bajo (discontinua)',
  'gwE.value.modelHeld':
    'El modelo necesita la masa de chirrido del catálogo. Activa los valores del catálogo para dibujarlo.',
  'gwE.value.model':
    'para una masa de chirrido en el sistema del detector de {mc} M☉ (masa de chirrido del catálogo × (1 + corrimiento al rojo del catálogo)), terminando {at}: {f1} a 0,1 s y {f2} a 0,05 s. No está ajustada a los datos e ignora la fusión.',
  'gwE.anchor.end': 'en el final medido',
  'gwE.anchor.catalog':
    'en el tiempo del catálogo, porque no se midió ningún final',
  'gwE.row.inBand': 'Modelo: tiempo en banda desde 30 Hz',
  'gwE.value.inBand': '{s} s',
  'gwE.row.source': 'Fuente',
  'gwE.row.limits': 'Qué son cinco eventos',
  'gwE.value.limits':
    'Cinco eventos, elegidos porque sus chirridos son visibles. No son una muestra del catálogo, y nada de esto es una detección, una significación ni una estimación de parámetros.',
  // -- Cuatro espectros observados (js/stellarSpectraWidgets.js) --------------
  'specW.compare.title': 'Cuatro espectros',
  'specW.compare.note':
    'Cuatro estrellas, observadas por SDSS en 2008 y dibujadas sin ajuste de ningún tipo. Las curvas no se dibujan en los colores de sus estrellas —eso responderá la pregunta que se está haciendo—, así que distingue unas de otras por el trazo, la etiqueta o los números de abajo.',
  'specW.identify.title': '¿Qué estrella es esta?',
  'specW.identify.note':
    'Un espectro, identificado solo por una letra, mostrado en un tramo de longitud de onda demasiado estrecho para ver un color. Todo lo que necesitas está en las depresiones.',
  'specW.control.window': 'Longitud de onda mostrada',
  'specW.control.focus': 'Destacar una',
  'specW.control.named': 'Nombres',
  'specW.control.star': 'Estrella',
  'specW.control.reveal': 'Respuesta del archivo',
  'specW.window.full': 'todo, 3.815–9.170 Å',
  'specW.window.cak': 'calcio, 3.860–4.010 Å',
  'specW.window.hbeta': 'hidrógeno β, 4.780–4.950 Å',
  'specW.window.nad': 'sodio, 5.820–5.965 Å',
  'specW.window.tio': 'óxido de titanio, 6.950–7.250 Å',
  'specW.focus.all': 'las cuatro',
  'specW.focus.one': 'estrella {tag}',
  'specW.named.on': 'las clases del archivo',
  'specW.named.off': 'solo letras',
  'specW.reveal.on': 'mostrada',
  'specW.reveal.off': 'reservada',
  'specW.star.nth': 'estrella {tag}',
  'specW.name.class': '{letter} ({sub})',
  'specW.name.tag': 'estrella {tag}',
  'specW.name.idTag': 'estrella {tag}',
  'specW.feature.cak': 'Ca II K',
  'specW.feature.hbeta': 'Hβ',
  'specW.feature.nad': 'Na I D',
  'specW.feature.tio': 'TiO',
  'specW.axis.wavelength': 'longitud de onda / Å',
  'specW.axis.flux': 'flujo, cada uno escalado a su propio máximo aquí',
  'specW.loading': 'Obteniendo los cuatro espectros…',
  'specW.failed':
    'No se pudieron obtener los espectros. Recarga la página; nada más en esta pantalla los necesita.',
  'specW.row.state': 'Instrumento',
  'specW.row.kind': 'Qué son estos',
  'specW.value.kind':
    'Observaciones. Cuatro estrellas reales, medidas por el espectrógrafo de SDSS: no son modelos, ni ajustes, ni espectros sintéticos.',
  'specW.row.window': 'Mostrando',
  'specW.value.window':
    '{name}. Las longitudes de onda se dan en aire, como en las tablas.',
  'specW.row.source': 'Esta',
  'specW.value.source':
    'SDSS placa {plate}, MJD {mjd}, fibra {fiber}, observada el {date}',
  'specW.row.classified': 'Clasificada por SDSS como',
  'specW.value.classified': '{sub} por la tubería, {elodie} por la plantilla',
  'specW.row.answer': 'Clasificación del archivo',
  'specW.value.answer': '{sub} por la tubería, {elodie} por la plantilla',
  'specW.value.held':
    'Reservada hasta que la actives. Decide primero a partir de las características.',
  'specW.value.depth': '{depth} de profundidad, centrada cerca de {at} Å',
  'specW.row.cite': 'Fuente',
  'specW.row.measured': 'Cómo se mide el número de {feature}',
  'specW.value.region':
    'medida en {line} Å, frente a la media de {blue} y {red} Å (en aire)',
  'specW.value.regionHead':
    'medida en {line} Å, frente a {ref} Å justo antes de la cabeza de banda (en aire)',
  'specW.row.limits': 'Qué son cuatro espectros',
  'specW.value.limits':
    'Cuatro ejemplos, uno por letra. No es un atlas, ni un sondeo, ni una muestra representativa de nada: cuatro estrellas que se observaron.',
  'failure.error': 'Algo falló: {message}',
  'failure.worker.physics':
    'El proceso de gravedad se detuvo, así que la gravedad se calcula ahora en el hilo principal. La simulación sigue siendo correcta, pero puede ir más lenta.',
  'assign.roster.help':
    'El código viaja en el enlace a todos los informes, así que un solo código puede cubrir una clase entera; no dice qué estudiante hizo un informe. Para distinguirlos, pídales que escriban su usuario o su número de estudiante donde el informe pide un nombre, o haga un enlace por estudiante.',
  'assign.kit': 'Abrir el kit de distribución',
  'assign.preview': 'Abrir como estudiante',
  'assign.addCourse': 'Añadir a un curso',
  'lessonFn.eachDoublingOfTheTemperatureHalves159':
    'Cada vez que se duplica la temperatura, la longitud de onda del máximo se reduce a la mitad, así que máximo × temperatura es siempre igual: unos 2,9 millones de nm·K. Esa constante es la ley de Wien.',
  'lessonFn.readThePeakWavelengthRowAt100':
    'Lee la fila «Longitud de onda del máximo» a cada temperatura, en nm. Al duplicar la temperatura debería reducirse a la mitad.',
  'lessonFn.theCoolerTheBlackbodyTheLarger163':
    'Cuanto más frío el cuerpo negro, mayor el índice de color. Un color es un termómetro y, a diferencia de la longitud de onda del máximo, solo necesita dos medidas ordinarias de brillo.',
  'lessonFn.setTheBandsToBV94':
    'Pon las bandas en B − V y lee la fila del índice de color. Lo más frío es más rojo, es decir, mayor.',
  'lessonFn.theInTransitMeanSitsBelow154':
    'La media en tránsito queda <em>por debajo</em> de la media fuera de tránsito, así que la profundidad tiene que salir positiva. Comprueba que no has intercambiado los dos tramos.',
  'lessonFn.yourOutOfTransitStretchAverages164':
    'Tu tramo fuera de tránsito promedia parte de una caída: su media está por debajo del nivel que la estrella mantiene entre tránsitos. Muévelo a un tramo plano, lejos de toda caída.',
  'lessonFn.theTwoStretchesHaveAlmostThe174':
    'Los dos tramos tienen casi la misma media, así que no hay profundidad entre ellos. Pon el tramo en tránsito sobre el fondo de una caída y el otro en un tramo plano entre caídas.',
  'lessonFn.yourInTransitStretchIncludesThe232':
    'Tu tramo en tránsito incluye los lados inclinados de la caída, o sale de ella, donde el planeta solo está en parte sobre la estrella. Elige un tramo del fondo, entre los dos lados, y la profundidad será la sombra completa del planeta.',
  'lessonFn.thatIsDeeperThanTheFloor138':
    'Eso es más profundo que el fondo de cualquier caída de esta curva. Comprueba que ambos tramos están en la curva que hay ahora en el gráfico y en las casillas correctas.',
  'lessonFn.twoStretchesOneDepthKeepIt131':
    'Dos tramos, una profundidad. Consérvala: las pantallas siguientes la ponen junto a tu estimación y explican por qué el radio que da no es del todo correcto.',
  'lessonFn.twoStretchesOneDepthForThe89':
    'Dos tramos, una profundidad para el segundo sistema. La pantalla siguiente la pone junto a la primera.',
  'lessonFn.theBlendedDepthHasToBe120':
    'La profundidad mezclada tiene que ser la <em>menos</em> profunda de las dos. Comprueba que ambas profundidades se midieron en las curvas correctas.',
  'lessonFn.theRatioOnlyMeasuresTheCompanion166':
    'El cociente solo mide la compañera si ambas profundidades salen de la misma parte de sus fondos. Toma el medio de cada fondo, mide otra vez y el cociente seguirá.',
  'lessonFn.thatIsTheResultTheBlended270':
    'Ese es el resultado. La curva mezclada por sí sola dice un planeta más pequeño; la corrección lo devuelve al radio que encontraste sin la compañera. La compañera de esta escena es media magnitud más tenue que su estrella, y el contraste que dedujiste debería quedar cerca de eso.',
  'lessonFn.checkTheContrastTheRatioIs116':
    'Comprueba el contraste. El cociente es 1 + F₂/F₁, así que resta uno antes de tomar el logaritmo: Δm = −2,5 log₁₀(cociente − 1).',
  'lessonFn.checkTheRadiusTheCorrectionMultiplies120':
    'Comprueba el radio. La corrección multiplica el radio mezclado por la raíz cuadrada del cociente, no por el cociente mismo.',
  'lessonFn.chooseTheStepCountYouRan79':
    'Elige primero en el menú el número de pasos que ejecutaste: lo correcto depende de él.',
  'lessonFn.velocityVerletImprovedFourTimesWhich323':
    'El Verlet de velocidad mejoró cuatro veces, que es un factor de dos al cuadrado: segundo orden. El Runge-Kutta 4 mejoró unas veintiséis veces, más que las dieciséis que da una ley limpia de cuarto orden: la potencia aparente del cociente de pasos es de unos 4,7, no 4, así que algo más que el término principal de su error sigue notándose con estos pasos.',
  'lessonFn.chooseTheCutoffYouRanFrom75':
    'Elige primero en el menú el umbral que ejecutaste: lo correcto depende de él.',
  'lessonFn.aCutoffOf2MakesOne213':
    'Un umbral de 2 hace que un ensayo deje de contar como ligado, así que 11 de los veinte están ligados en lugar de 12. El borde bajó de 0,255 a 0,233, y la fracción ligada de 0,596 a 0,529, con los mismos veinte planetas.',
  'lessonFn.cutoffs46And10Give411':
    'Los umbrales 4, 6 y 10 dan los mismos números: el borde subió de 0,255 a 0,289, y la fracción ligada de 0,596 a 0,701, con los mismos veinte planetas. La distancia media de ningún ensayo queda entre cuatro y diez de sus distancias iniciales, así que subir el umbral más allá de cuatro no cambia nada más. El cuaderno también advierte de que la transición es ahora un escalón limpio, así que su anchura no significa más que «más nítida que la rejilla».',
  'lessonFn.chooseBothCutoffsFromTheMenus76':
    'Elige primero ambos umbrales de los menús: lo correcto depende de la pareja.',
  'lessonFn.youChoseTheSameCutoffTwice126':
    'Has elegido el mismo umbral dos veces. Elige dos umbrales distintos: un ensayo solo puede cambiar de clase entre dos definiciones de ligado.',
  // -- Black Holes by the Numbers (js/data/investigations/black-holes.js) -----
  'lessonFn.aMassHasToBeA51':
    'Una masa tiene que ser un número positivo de masas solares.',
  'lessonFn.twoOfYourTrialsHaveThe114':
    'Dos de tus ensayos tienen la misma masa, así que son un punto en la gráfica, no dos. Elige tres masas distintas.',
  'lessonFn.yourHeaviestMassIsLessThan139':
    'Tu masa mayor es menos de cuatro veces la menor. Separa más las tres, para que la gráfica pueda distinguir una recta de una curva.',
  'lessonFn.eachOfYourMassesIsDouble149':
    'Cada una de tus masas es el doble de la anterior. Cambia una de ellas por una masa que no sea una duplicación, para que la regla se ponga a prueba con un cociente que no planeaste.',
  'lessonFn.oneOfYourRadiiDoesNot124':
    'Uno de tus radios no corresponde a la masa que tiene al lado. Vuelve a poner el deslizador en esa masa y toma otra vez la lectura de su radio.',
  'lessonFn.threeDifferentMassesWellSpreadEach123':
    'Tres masas distintas, bien repartidas, cada una con su propio radio. Pulsa Capturar estos ensayos para guardar la serie en tu cuaderno.',
  'lessonFn.aFactorIsAPositiveNumber54':
    'Un factor es un número positivo. Toma la lectura otra vez.',
  'lessonFn.yourFourReadingsWereNotAll101':
    'Tus cuatro lecturas no se tomaron todas con una misma masa. Deja el deslizador en 20 M☉ y toma las cuatro otra vez.',
  'lessonFn.theseReadingsAreForAMass96':
    'Estas lecturas son de una masa distinta de 20 M☉. Pon el deslizador en 20 M☉ y toma las cuatro otra vez.',
  'lessonFn.fourReadingsForTwentySolarMasses100':
    'Cuatro lecturas para veinte masas solares frente a diez. La pantalla siguiente las pone junto a tu predicción.',
  'lessonFn.holeOnTheCanvas18': 'Agujero del lienzo',
  'lessonFn.itsSchwarzschildRadius24': 'Su radio de Schwarzschild',
  'lessonFn.horizonRadiusAgainst10M29': 'Radio del horizonte, frente a 10 M☉',
  'lessonFn.averageDensityAgainst10M30': 'Densidad media, frente a 10 M☉',
  'lessonFn.hawkingTemperatureAgainst10M34':
    'Temperatura de Hawking, frente a 10 M☉',
  'lessonFn.evaporationLifetimeAgainst10M35':
    'Vida hasta la evaporación, frente a 10 M☉',
  'lessonFn.countAtLeastOneWholeOrbit31':
    'Cuenta al menos una órbita completa.',
  'lessonFn.countThePeaksOnTheStrain58':
    'Cuenta los picos del gráfico de deformación en el mismo intervalo.',
  'lessonFn.twoPeaksPerOrbitHalfA255':
    'Dos picos por órbita. Media vuelta deja a los dos cuerpos en extremos opuestos de la misma recta, y la onda que calcula este modelo se repite con esa recta y no con ninguno de los cuerpos, así que se repite dos veces por órbita: la frecuencia de la onda es el doble de la frecuencia orbital.',
  'lessonFn.takeTheChirpMassReadingFor43':
    'Toma la lectura de la masa de chirrido de los dos pares.',
  'lessonFn.bothReadingsCameFromNearlyThe181':
    'Las dos lecturas salieron de casi las mismas masas. Este paso trata de dos binarias distintas que comparten una misma masa de chirrido: pon el segundo par en 50 y 21,6 y toma su lectura de nuevo.',
  'lessonFn.theTwoReadingsAgreeWithEach191':
    'Las dos lecturas coinciden entre sí, pero no con la masa de chirrido de estos pares, que es de unos 28,1 M☉. Pon las masas en 36 y 29, lee la masa de chirrido y haz lo mismo para 50 y 21,6.',
  'lessonFn.readTheAmplitudeAtAllThree200':
    'Lee la amplitud a las tres distancias. El panel la da en la línea marcada «Amplitud de la deformación», no en «Deformación ahora», que es el valor instantáneo con signo y pasa por cero dos veces por ciclo.',
  'lessonFn.anAmplitudeCannotBeZeroOr174':
    'Una amplitud no puede ser cero ni negativa. Es la señal de haber leído «Deformación ahora», que es el valor con signo en un instante: usa en su lugar la línea «Amplitud de la deformación».',
  'lessonFn.recordWhereTheModelStopsAt50':
    'Anota también dónde se detiene el modelo a cada distancia.',
  'lessonFn.thoseTwoShouldBeTheSame127':
    'Esos dos deberían ser el mismo número. La frecuencia en la que se detiene el modelo depende de las masas, no de lo lejos que estés.',
  'lessonFn.readThePeakStrainAtBoth36':
    'Lee la deformación máxima en los dos ángulos.',
  'lessonFn.theDistanceLineInTheReadout78':
    'La línea Distancia del panel da la distancia efectiva. Léela a 90°.',
  'lessonFn.bothSpeedsInKmSThe91':
    'Las dos velocidades, en km/s: el disparo más rápido que viste volver y el más lento que no volvió.',
  'lessonFn.theSpeedThatLeftHasTo90':
    'La velocidad del que se fue tiene que ser la mayor de las dos. Revisa qué número fue en cada casilla.',
  'lessonFn.bothOfThoseShotsStillCome147':
    'Esos dos disparos siguen volviendo, así que la línea está más arriba que cualquiera de los dos. Dispara más rápido que tu velocidad mayor y mira la línea «¿Vuelve?».',
  'lessonFn.bothOfThoseShotsLeaveFor146':
    'Esos dos disparos se van para siempre, así que la línea está más abajo que cualquiera de los dos. Dispara más lento que tu velocidad menor y mira la línea «¿Vuelve?».',
  'lessonFn.chooseThreeDifferentDistancesTwoOf93':
    'Elige tres distancias distintas: dos de las tuyas son iguales, así que forman un punto, no dos.',
  'lessonFn.yourRowsAgreeWithEachOther117':
    'Tus filas concuerdan entre sí pero no con el panel. Lee cada luz estelar en el panel a la distancia que tiene al lado.',
  'lessonFn.theseReadingsDoNotBelongTogether183':
    'Estas lecturas no van juntas. La causa habitual es una luz estelar leída a una distancia distinta de la que tiene al lado: comprueba cada fila con la posición del control deslizante que la produjo.',
  'lessonFn.yourDistancesAreTooCloseTogether122':
    'Tus distancias están demasiado juntas para que se vea una curva. Sepáralas de modo que la más lejana sea al menos el doble de la más cercana.',
  'lessonFn.yourReadingsAgreeYourPredictionWas117':
    'Tus lecturas concuerdan. Tu predicción era de unas dos veces la distancia, así que haz que una de tus tres distancias sea el doble de otra.',
  'lessonFn.readRunawayGreenhouseAndMaximumGreenhouse133':
    'Lee «Efecto invernadero desbocado» y «Invernadero máximo» en el panel para el Sol. Cada fila empieza con la cantidad de luz estelar, en Tierras.',
  'lessonFn.chooseTheMDwarf3200K116':
    'Elige la enana M (3200 K) y lee la fila «Efecto invernadero desbocado»: primero la cantidad de luz estelar y luego la distancia.',
  'lessonFn.useThe1Gyr457117':
    'Usa los botones de 1 Gyr, 4,57 Gyr y 8 Gyr y lee «Zona conservadora» cada vez: el primer número es el borde interior.',
  'lessonFn.choose02SolarMassesSet129':
    'Elige 0,2 masas solares, pon la edad en 5 Gyr y Q = 100, y lee «Radio de acoplamiento» y el primer número de «Zona conservadora».',
  'lessonFn.choose05SolarMassesSet130':
    'Elige 0,5 masas solares, pon la edad en 5 Gyr y Q = 100, y lee «Radio de acoplamiento» y el segundo número de «Zona conservadora».',
  'lessonFn.keep05SolarMasses5104':
    'Mantén 0,5 masas solares, 5 Gyr y Q = 100, y lee los dos extremos discontinuos del rango en «Radio de acoplamiento».',
  'lessonFn.anEccentricityIsANumberFrom104':
    'Aquí la excentricidad es un número de 0 a 0,6, y una fracción del año está entre 0 y 100 por ciento.',
  'lessonFn.run1SFractionWasTyped208':
    'La fracción de la ejecución 1 se escribió a mano, no se tomó del panel. Fija la excentricidad, pulsa Tomar la lectura junto a la fracción y conserva el valor que da, para que quede registrada la excentricidad y el semieje con que se leyó.',
  'lessonFn.run2SFractionWasTyped208':
    'La fracción de la ejecución 2 se escribió a mano, no se tomó del panel. Fija la excentricidad, pulsa Tomar la lectura junto a la fracción y conserva el valor que da, para que quede registrada la excentricidad y el semieje con que se leyó.',
  'lessonFn.run1HasAnEccentricityThat144':
    'La ejecución 1 tiene una excentricidad que no es la que marcaba el control cuando tomaste su lectura. Escribe la excentricidad que fijaste, o toma la lectura de nuevo.',
  'lessonFn.run2HasAnEccentricityThat144':
    'La ejecución 2 tiene una excentricidad que no es la que marcaba el control cuando tomaste su lectura. Escribe la excentricidad que fijaste, o toma la lectura de nuevo.',
  'lessonFn.theTwoReadingsWereTakenAt157':
    'Las dos lecturas se tomaron con semiejes mayores distintos. Fija el mismo semieje en las dos ejecuciones y tómalas de nuevo, para que solo difiera el alargamiento de la órbita.',
  'lessonFn.oneOfYourTwoRunsShould125':
    'Una de tus dos ejecuciones debería ser circular, con excentricidad 0, para que el alargamiento de la órbita sea la única diferencia.',
  'lessonFn.yourSecondRunShouldBeEccentric87':
    'Tu segunda ejecución debería ser excéntrica. Sube la excentricidad y toma la lectura ahí.',
  'lessonFn.yourEccentricRunWasInsideThe178':
    'Tu ejecución excéntrica estuvo dentro de la zona tanto tiempo como la circular. Sube la excentricidad hasta que el planeta salga de la zona en algún momento de su año, y toma entonces esa lectura.',
  'lessonFn.twoRunsWithTheSameAverage146':
    'Dos ejecuciones con la misma distancia media y dos fracciones distintas del año dentro de la zona. La pantalla siguiente las pone junto a tu predicción.',
};
