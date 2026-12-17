// =============================================================================
// Las palabras de la lista de cuerpos y de la comparación de cuerpos fijados
// -----------------------------------------------------------------------------
// Se leen directamente de este archivo por js/bodiesPanel.js y js/pinCompare.js
// al abrir la lista o al fijar un segundo cuerpo; no se registran en el
// catálogo. Ver ./en.bodies.js.
// =============================================================================

export const ES_BODIES = {
  'bodies.search': 'Buscar cuerpos',
  'bodies.list': 'Cuerpos de esta escena, agrupados por tipo',
  'bodies.hint':
    'Las flechas arriba y abajo recorren la lista y Intro selecciona. O selecciona el cuerpo siguiente y Mayús y O el anterior.',
  'bodies.prev': 'Cuerpo anterior',
  'bodies.next': 'Cuerpo siguiente',
  'bodies.selected': 'seleccionado',
  'bodies.count.one': '1 cuerpo',
  'bodies.count.other': '{total} cuerpos',
  'bodies.count.capped':
    'Los {shown} cuerpos más pesados de {total}. Busque para encontrar el resto.',
  'bodies.count.matched': 'Coinciden {shown} de {total} cuerpos.',
  'bodies.count.matchedCapped':
    'Los {shown} más pesados de {matched} coincidencias ({total} cuerpos en total).',
  'bodies.noMatch': 'Ningún cuerpo coincide con esa búsqueda.',
  'bodies.empty': 'No hay cuerpos en esta escena.',
  'bodies.group.BlackHole': 'Agujeros negros',
  'bodies.group.Star': 'Estrellas',
  'bodies.group.NeutronStar': 'Estrellas de neutrones',
  'bodies.group.WhiteDwarf': 'Enanas blancas',
  'bodies.group.GasGiant': 'Gigantes gaseosos',
  'bodies.group.Planet': 'Planetas',
  'bodies.group.Asteroid': 'Asteroides',
  'bodies.group.Comet': 'Cometas',
  'compare.title': 'Comparar',
  'compare.quantity': 'Magnitud',
  'compare.caption':
    'Los cuerpos fijados lado a lado, con los números que el inspector muestra para cada uno.',
  'table.hint':
    'Una tabla de los cuerpos y sus números, en las unidades de la pantalla, para leer un mundo que no se mueve. Se reconstruye al pulsar Actualizar tabla y cuando el mundo se detiene, nunca mientras corre, y es un registro de ese momento, no una pantalla en vivo. Pulsa un nombre para seleccionar ese cuerpo; abre Órbita en una fila para leer su órbita con palabras.',
  'table.search': 'Buscar en la tabla',
  'table.tools': 'Controles de la tabla',
  'table.refresh': 'Actualizar tabla',
  'table.region': 'Tabla de la escena, con desplazamiento',
  'table.caption':
    'Cuerpos de esta escena con su tipo, masa, distancia a su primario y rapidez. La tabla es una instantánea del momento en que se construyó y no sustituye a ver la escena.',
  'table.col.name': 'Nombre',
  'table.col.kind': 'Tipo',
  'table.col.mass': 'Masa',
  'table.col.distance': 'Distancia al primario',
  'table.col.speed': 'Rapidez',
  'table.col.orbit': 'Órbita',
  'table.orbit.summary': 'Órbita con palabras',
  'table.noPrimary': 'sin primario',
  'table.select': 'Seleccionar {name}',
  'table.count.all': '{total} cuerpos.',
  'table.count.some':
    'Se muestran {shown} de {matched} cuerpos que coinciden ({total} en total).',
  'table.builtAt': 'Construida a las {time} ({reason}).',
  'table.reason.open': 'al abrirla',
  'table.reason.refresh': 'al actualizar',
  'table.reason.pause': 'al detenerse el mundo',
  'table.reason.search': 'para esta búsqueda',
  'table.refreshed': 'Tabla actualizada: {shown} de {total} cuerpos.',
  'table.lesson':
    'La tabla de la escena está desactivada dentro de una investigación, que retiene algunas respuestas. Cierra la investigación para usarla.',
  'describe.button': 'Describir esta órbita',
  'describe.none': 'Selecciona primero un cuerpo y luego describe su órbita.',
  'orbit.elements':
    'Elementos respecto a su primario, del modelo de dos cuerpos: {rows}.',
  'orbit.apsides':
    'Punto más cercano (periapsis) {peri} y punto más lejano (apoapsis) {apo} de {primary}.',
  'orbit.foci':
    'La elipse tiene dos focos separados {d}: uno en {primary} y otro vacío.',
  'orbit.noApsides':
    'Sin periapsis, apoapsis ni focos: este cuerpo no tiene una elipse ligada respecto a un primario.',
  'orbit.barycenter.pair':
    'El baricentro de {body} y {primary} está a {d} de {body}.',
  'orbit.barycenter.noPair':
    'No hay baricentro de pareja: nada tira de este cuerpo.',
  'orbit.barycenter.system':
    'El baricentro de los {n} cuerpos del sistema está a {d} de {body}.',
  'actions.title': 'Acciones, sus teclas y controles de una sola pulsación',
  'actions.caption':
    'Cada acción de la simulación libre, la tecla que la hace y un botón que hace lo mismo. Las teclas - e = para la velocidad y Mayús con una flecha conservan su significado.',
  'actions.col.action': 'Acción',
  'actions.col.key': 'Tecla',
  'actions.col.press': 'Una pulsación',
  'actions.press': 'Hacerlo',
  'actions.unavailable': 'Ese control no está disponible ahora.',
  'actions.need.body': 'Selecciona primero un cuerpo.',
  'actions.need.paused': 'Pausa primero la simulación y luego avanza un paso.',
  'actions.need.tool':
    'Activa primero la regla, el transportador o el cronómetro.',
  'actions.name.run': 'Ejecutar',
  'actions.name.pause': 'Pausar',
  'actions.name.step': 'Avanzar un paso, en pausa',
  'actions.name.speed': 'Más rápido',
  'actions.name.select': 'Seleccionar un cuerpo de la lista de cuerpos',
  'actions.name.next': 'Cuerpo siguiente',
  'actions.name.previous': 'Cuerpo anterior',
  'actions.name.follow': 'Seguir el cuerpo seleccionado',
  'actions.name.frame': 'Siguiente sistema de referencia',
  'actions.name.view': 'Siguiente vista de superposiciones',
  'actions.name.add': 'Añadir un cuerpo',
  'actions.name.orbit': 'Poner este cuerpo en órbita',
  'actions.name.edit': 'Editar el cuerpo seleccionado',
  'actions.name.undo': 'Deshacer',
  'actions.name.redo': 'Rehacer',
  'actions.name.restart': 'Reiniciar el escenario',
  'actions.name.share': 'Compartir un enlace',
  'actions.name.keep': 'Guardar la lectura en pantalla',
  'announce.step': 'Avanzó a {time}.',
  'announce.merge': 'Fusión: {a} y {b} se convirtieron en {result}.',
  'announce.merge.many': '{n} fusiones.',
  'announce.event.periapsis': 'Detenido en el periapsis de {body}.',
  'announce.event.apoapsis': 'Detenido en el apoapsis de {body}.',
  'announce.event.separationInward':
    'Detenido cuando {body} cruzó hacia dentro la separación elegida.',
  'announce.event.separationOutward':
    'Detenido cuando {body} cruzó hacia fuera la separación elegida.',
  'announce.event.transit':
    'Detenido en el punto medio de un tránsito de {body}.',
  'announce.event.rvMinimum':
    'Detenido en la velocidad radial más negativa de {body}.',
  'announce.event.rvMaximum':
    'Detenido en la velocidad radial más positiva de {body}.',
};
