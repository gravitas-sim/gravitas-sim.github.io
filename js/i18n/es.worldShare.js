// =============================================================================
// Las palabras de lo que lleva un enlace o un mundo guardado, en español
// -----------------------------------------------------------------------------
// Las lee js/worldShare.js, que se carga al abrir el diálogo de compartir o un
// mundo guardado, de modo que ninguna primera visita las descarga.
// =============================================================================

export const ES_WORLDSHARE = {
  'worldShare.kind.pinned': 'Fijado',
  'worldShare.kind.pinned.note':
    'Enlace más largo. Los objetos, los ajustes y el reloj, en pausa en este instante.',
  'worldShare.kind.pinned.hint':
    'Los objetos donde están, todos los ajustes físicos y el reloj, abierto en pausa en este instante. No se regenera nada, así que ninguna corrección posterior del escenario puede cambiarlo.',
  'worldShare.time': 'Incluir el tiempo',
  'worldShare.time.hint':
    'Abrir con el reloj en la lectura que marca ahora. Una configuración inicial siempre abre en el tiempo 0.',
  'worldShare.time.seeded':
    'Una configuración inicial siempre abre en el tiempo 0.',

  'worldShare.carries': 'Este enlace lleva',
  'worldShare.scenario': 'El escenario: {scenario}.',
  'worldShare.scenario.none':
    'Sin escenario: un mundo construido a mano o con el constructor de sistemas.',
  'worldShare.scenario.revision':
    'El escenario: {scenario}, revisión {revision}.',
  'worldShare.scenario.earlier':
    'El escenario: {scenario}, como era en la revisión {revision}. Desde entonces se corrigió (ahora va por la revisión {now}); este enlace sigue abriendo el anterior.',
  'worldShare.scenario.pinnedOffer':
    'Para enviar estos objetos tal cual, pase lo que pase con el escenario más adelante, elige Fijado.',
  'worldShare.seed':
    'La semilla {seed}, que reconstruye cada posición, velocidad y masa iniciales.',
  'worldShare.bodies':
    '{n} objetos, cada uno con su posición, velocidad y masa con 12 cifras significativas.',
  'worldShare.bodies.none': 'Un mundo sin objetos.',
  'worldShare.settings':
    'Los ajustes físicos con los que se construyó el mundo, escritos completos, para que una corrección posterior del escenario no los cambie.',
  'worldShare.settings.changed':
    '{n} ajustes cambiados desde que se construyó.',
  'worldShare.view': 'El zoom y la posición de la vista.',
  'worldShare.clock': 'La lectura del reloj: {time}.',
  'worldShare.paused': 'Se abre en pausa.',
  'worldShare.frame': 'El sistema de referencia: {frame}.',
  'worldShare.frame.world': 'el del mundo',
  'worldShare.frame.barycenter': 'el baricentro',
  'worldShare.frame.object': 'un objeto',
  'worldShare.observer':
    'El ángulo de observación, la estrella y la distancia que fijaste.',
  'worldShare.tools': 'Qué herramientas de medida están sacadas.',
  'worldShare.not':
    'No lleva: las estelas, el historial, el objeto seleccionado, los paneles abiertos{tools} ni Deshacer.',
  'worldShare.not.tools': ', las herramientas de medida',
  'worldShare.long':
    'Este mundo es demasiado largo para un enlace que el correo y las herramientas de curso mantengan entero. Usa Guardar en archivo: lleva el mismo mundo sin límite de longitud.',

  'worldShare.file.save': 'Guardar en archivo',
  'worldShare.file.save.hint':
    'Descarga este mundo como archivo: los objetos, los ajustes, la vista y el escenario, la semilla y el reloj de los que viene. Vuelve a abrirlo aquí, en este navegador o en otro.',
  'worldShare.file.open': 'Abrir un archivo guardado',
  'worldShare.file.open.hint': 'Abre un mundo que guardaste en un archivo.',
  'worldShare.file.saved': 'Guardado {name}.',
  'worldShare.file.failed': 'No se pudo guardar el archivo.',
  'worldShare.file.bad': 'Ese archivo no es un mundo guardado de Gravitas.',
  'worldShare.file.big':
    'Ese archivo es demasiado grande para ser un mundo guardado.',

  'worldShare.saved.opened':
    'Abierto un mundo guardado: {scenario}, semilla {seed}, {n} objetos, reloj {time}. Lleva los objetos, los ajustes y la vista.',
  'worldShare.saved.old':
    'Abierto un mundo guardado antes de que los guardados nombraran su escenario: {n} objetos, los ajustes y la vista. No se registraron su escenario, su semilla ni su reloj.',
  'worldShare.saved.noScenario': 'un mundo sin escenario',
  'worldShare.saved.revision': '{scenario} (revisión {revision})',
  'worldShare.saved.not':
    ' No lleva estelas, historial, selección, paneles, herramientas ni Deshacer.',
  'worldShare.saved.newer':
    'Este mundo guardado lo hizo una versión más nueva de Gravitas, así que esta versión no lo abrirá. Recarga la página para actualizar. El archivo no ha cambiado: ábrelo en la versión nueva y usa Compartir o Guardar en archivo allí para enviarlo.',
};
