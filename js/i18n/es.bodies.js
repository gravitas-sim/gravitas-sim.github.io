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
};
