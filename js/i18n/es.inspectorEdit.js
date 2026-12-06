// The inspector's body editor (js/inspectorEdit.js), in Spanish: the form's labels,
// the refusals that name a limit, what a change of kind and an unfelt mass say,
// and what Apply and a delete announce. Registered with the inspector card.
export const ES_INSPECTOREDIT = {
  'edit.open': 'Editar',
  'edit.close': 'Cerrar el editor',
  'edit.title': 'Editar este cuerpo',
  'edit.legend.state': 'Masa, posición y velocidad',
  'edit.legend.orbit': 'O fijar la órbita alrededor de {primary}',
  'edit.legend.orbitNone':
    'Órbita (ningún cuerpo atrae a este, así que no hay órbita que fijar)',
  'edit.field.massLabel': 'Masa',
  'edit.field.mass': 'Masa',
  'edit.field.x': 'Posición x',
  'edit.field.y': 'Posición y',
  'edit.field.vx': 'Velocidad x',
  'edit.field.vy': 'Velocidad y',
  'edit.field.a': 'Semieje mayor',
  'edit.field.e': 'Excentricidad',
  'edit.field.bearing': 'Dirección desde el primario',
  'edit.field.sense': 'Sentido de la órbita',
  'edit.sense.ccw': 'Antihorario',
  'edit.sense.cw': 'Horario',
  'edit.fill': 'Rellenar posición y velocidad desde la órbita',
  'edit.hint':
    'Escribe un número, con su unidad si quieres. La masa va de {min} a {max} {unit}. Nada cambia hasta que elijas Aplicar; Escape lo descarta.',
  'edit.apply': 'Aplicar',
  'edit.cancel': 'Cancelar',
  'edit.invalid': 'Hay valores que corregir ({count}).',
  'edit.error.blank': 'Escribe un número.',
  'edit.error.number': 'Esto no es un número.',
  'edit.error.unit': 'Este campo usa {unit}.',
  'edit.error.range': 'Debe estar entre -{limit} y {limit} {unit}.',
  'edit.error.massRange': 'La masa debe estar entre {min} y {max} {unit}.',
  'edit.error.type': 'Este cuerpo no se puede editar.',
  'edit.turn.Star': 'Esto convertirá la estrella en un agujero negro.',
  'edit.turn.NeutronStar':
    'Esto convertirá la estrella de neutrones en un agujero negro.',
  'edit.turn.WhiteDwarf':
    'Esto convertirá la enana blanca en una estrella de neutrones.',
  'edit.turn.Planet': 'Esto convertirá el planeta en un gigante gaseoso.',
  'edit.turn.GasGiant': 'Esto convertirá el gigante gaseoso en una estrella.',
  'edit.turn.Asteroid': 'Esto convertirá el asteroide en un planeta.',
  'edit.turn.Comet': 'Esto convertirá el cometa en un asteroide.',
  'edit.turnMasses':
    'Ahora {now}; escrito {typed}, por encima del límite de {limit} para este tipo de cuerpo.',
  'edit.noPull':
    'Los demás cuerpos no sienten esta masa mientras la gravedad mutua está desactivada.',
  'edit.noPullComet':
    'Los demás cuerpos no sienten esta masa: un cometa nunca atrae a otros cuerpos.',
  'edit.preview':
    'Si se aplica: órbita alrededor de {primary}, semieje mayor {a} UA, excentricidad {e}.',
  'edit.noOrbit':
    'Si se aplica: no se dibuja una órbita de dos cuerpos para este estado.',
  'edit.primaryMoving':
    '{primary} se mueve a {speed} km/s, así que una órbita fijada a su alrededor suma su velocidad.',
  'edit.ifApplied': 'si se aplica',
  'edit.noPrimary':
    'Ningún cuerpo atrae a este, así que no hay órbita que fijar.',
  'edit.elementsBad':
    'El semieje mayor debe ser mayor que 0, la excentricidad de 0 hasta menos de 1, y la dirección un número de grados.',
  'edit.elements.input': 'Estos elementos no dan una órbita.',
  'edit.elements.none':
    '{primary} no atrae a este cuerpo en esta escena, así que no hay órbita a su alrededor. El ajuste de gravedad mutua decide si atraen los planetas y los asteroides.',
  'edit.elements.softened':
    'Esa órbita entra en la longitud de suavizado, donde la atracción no es inversa al cuadrado, así que no se ofrece.',
  'edit.elements.mond':
    'La gravedad modificada (MOND) está activada, así que no se ofrece una órbita de inversa del cuadrado.',
  'edit.elementsFilled':
    'Posición y velocidad rellenadas para la órbita alrededor de {primary}. Elige Aplicar para hacer el cambio.',
  'edit.applied':
    '{name} cambió. Las lecturas de deriva vuelven a empezar desde este estado. Deshacer lo restaura.',
  'edit.appliedKind':
    '{name} ahora es {to}; antes era {from}. Las lecturas de deriva vuelven a empezar desde este estado. Deshacer lo restaura.',
  'edit.deleted': '{name} eliminado. Deshacer lo trae de vuelta.',
  'edit.summary.label': 'Resumen del cuerpo seleccionado',
  'edit.summary.speed': 'Rapidez',
  'edit.summary.more': 'Todas las propiedades',
  'edit.section': 'Editar este cuerpo',
};
