// =============================================================================
// The words for typed placement and for the tables behind the plots, in Spanish
// -----------------------------------------------------------------------------
// Split out of ./es.deferred.js for the reason ./es.activities.js was split
// out of the teaching catalog: the deferred catalog is embedded in four
// separate bundles - the application's lazy chunks, the instructor portal and
// the validation worker among them - so a string added there is downloaded four
// times by somebody who needs it once, and by three readers who cannot reach
// the feature at all.
//
// These fifty-odd strings cost 5.7 KB of source and 16 KB across those bundles,
// which was the whole of a deferred-budget overrun. Here they are imported by
// js/precisePlacement.js and js/seriesTable.js, both of which are loaded on
// demand, and registered for the one locale in use rather than both.
// =============================================================================

export const ES_PLACEMENT = {
  'place.precise.field.x': 'Posici\u00f3n X ({unit})',
  'place.precise.field.y': 'Posici\u00f3n Y ({unit})',
  'place.precise.field.vx': 'Velocidad X ({unit})',
  'place.precise.field.vy': 'Velocidad Y ({unit})',
  'place.precise.field.mass': 'Masa ({unit})',
  'place.precise.unit.length': 'unidades de longitud de simulaci\u00f3n',
  'place.precise.unit.speed': 'unidades de longitud por unidad de tiempo',
  'place.precise.mass.suns': 'masas solares',
  'place.precise.mass.earths': 'masas terrestres',
  'place.precise.mass.jupiters': 'masas de J\u00fapiter',
  'place.precise.mass.ceres': 'masas de Ceres',
  'place.precise.mass.halleys': 'masas de Halley',
  'place.precise.limitHint':
    'Entre \u2212{limit} y {limit}. D\u00e9jalo en blanco para cero.',
  'place.precise.massHint':
    'Entre {min} y {max}. D\u00e9jalo en blanco para usar la masa elegida para este tipo (se muestra al armar la colocaci\u00f3n; el valor t\u00edpico es {placeholder}).',
  'place.precise.auHint':
    'Esa posici\u00f3n es {x} UA, {y} UA desde el origen.',
  'place.precise.error.number': 'Introduce un n\u00famero.',
  'place.precise.error.range': 'Debe estar entre \u2212{limit} y {limit}.',
  'place.precise.error.massRange': 'Debe estar entre {min} y {max}.',
  'place.precise.error.type': '{type} no es un tipo que se pueda colocar.',
  'place.precise.error.failed':
    'No se pudo crear el cuerpo. Revisa los valores e int\u00e9ntalo de nuevo.',
  'place.precise.invalid':
    '{count} campo necesita atenci\u00f3n. El foco se ha movido al primero.',
  'place.precise.placed':
    '{type} a\u00f1adido en {x}, {y}. El formulario sigue abierto; a\u00f1ade otro o elige Listo.',
  'place.precise.placedShort': 'A\u00f1adido {type} en {x}, {y}.',
  'series.table.all': '{name}: las {rows} filas, como tabla.',
  'series.table.sampled':
    '{name}: {shown} de {rows} filas, una de cada {stride}. Descarga el CSV para todas.',
  'series.table.empty': '{name}: a\u00fan no hay nada grabado.',
  'series.unit.days': 'd\u00edas',
  'series.unit.au': 'UA',
  'series.unit.kms': 'km/s',
  'series.unit.ms': 'm/s',
  'series.unit.solar': 'masas solares',
  'series.unit.deg': 'grados',
  'series.unit.relative': 'relativo',
  'series.unit.pc': 'p\u00e1rsecs',
  'series.unit.mas': 'milisegundos de arco',
  'series.column.t_days': 'Tiempo',
  'series.column.flux_relative': 'Brillo',
  'series.column.in_transit': 'En tr\u00e1nsito',
  'series.column.transit_number': 'N\u00famero de tr\u00e1nsito',
  'series.column.rv_ms': 'Velocidad radial',
  'series.column.rv_err_ms': 'Incertidumbre',
  'series.column.r_au': 'Radio',
  'series.column.v_kms': 'Velocidad orbital',
  'series.column.v_tangential_kms': 'Velocidad tangencial',
  'series.column.mass_solar': 'Masa',
  'series.column.name': 'Nombre',
  'place.mass.label': 'Masa',
  'place.mass.random': 'Masa aleatoria',
  'place.mass.reason.random':
    'Un sorteo con semilla dentro del rango de este tipo. El siguiente se muestra antes de colocarlo.',
  'place.mass.reason.chosen': 'Tu valor. T\u00edpico: {typical}.',
  'place.mass.reason.Star': 'El Sol, la estrella de referencia habitual.',
  'place.mass.reason.Planet': 'La Tierra, el planeta de referencia.',
  'place.mass.reason.GasGiant': 'J\u00fapiter, el gigante de referencia.',
  'place.mass.reason.Asteroid': 'Ceres, el mayor de los asteroides.',
  'place.mass.reason.Comet':
    'Un cometa t\u00edpico es mucho m\u00e1s ligero que el Halley: 0,01 de \u00e9l.',
  'place.mass.reason.WhiteDwarf':
    'Cerca de 0,6 masas solares, donde est\u00e1n casi todas las enanas blancas.',
  'place.mass.reason.NeutronStar':
    'Cerca de 1,4 masas solares, la estrella de neutrones habitual.',
  'place.mass.reason.BlackHole':
    'Un agujero de masa estelar de 10 masas solares.',
  'place.mass.invalid':
    'Escribe una masa entre {min} y {max}. La masa no cambi\u00f3.',
  'place.mass.set': 'Masa de {type} fijada en {mass}.',
  'place.mass.randomOn': 'Masa aleatoria activada. La siguiente es {mass}.',
  'place.mass.randomOff': 'Masa aleatoria desactivada. La masa es {mass}.',
  'place.snap.shift':
    'Colocado en una \u00f3rbita circular alrededor de {primary}.',
  'place.preview.line': 'Pr\u00f3ximos {time} con la gravedad actual.',
  'place.preview.rule':
    'Atraen: {sources}. Los dem\u00e1s cuerpos tambi\u00e9n se mueven.',
  'place.preview.cut': 'Horizonte m\u00e1s corto: esta escena es grande.',
  'place.preview.src.core': 'agujeros negros, estrellas, galaxias',
  'place.preview.src.giants':
    'gigantes, estrellas de neutrones, enanas blancas',
  'place.preview.src.minor': 'planetas, asteroides',
  'place.preview.snap': 'Circular alrededor de {primary}',
  'place.preview.label.halo': 'Aproximada: el halo tambi\u00e9n atrae.',
  'place.preview.label.perturbed':
    '\u00d3rbita de dos cuerpos alrededor de {primary}; los dem\u00e1s cuerpos la perturbar\u00e1n.',
  'place.helper.title': 'Poner este cuerpo en \u00f3rbita',
  'place.helper.intro':
    'Coloca un cuerpo en \u00f3rbita alrededor del cuerpo que elijas. La trayectoria dibujada en el lienzo es el movimiento del propio motor.',
  'place.helper.primary': 'Orbitar alrededor de',
  'place.helper.type': 'Tipo de objeto',
  'place.helper.size':
    'Tama\u00f1o de la \u00f3rbita, semieje mayor ({unit}); en un c\u00edrculo, su radio',
  'place.helper.e': 'Excentricidad (0 es un c\u00edrculo)',
  'place.helper.direction': 'Sentido',
  'place.helper.ccw': 'Antihorario',
  'place.helper.cw': 'Horario',
  'place.helper.point': 'Colocar el cuerpo en',
  'place.helper.periapsis': 'El punto m\u00e1s cercano (periapsis)',
  'place.helper.apoapsis': 'El punto m\u00e1s lejano (apoapsis)',
  'place.helper.bearing': 'Rumbo, grados desde la direcci\u00f3n derecha',
  'place.helper.place': 'Colocar el cuerpo',
  'place.helper.precise': 'Colocaci\u00f3n precisa\u2026',
  'place.helper.close': 'Listo',
  'place.helper.none':
    '{primary} no atrae a un {type} en el modelo de gravedad de esta escena. El ajuste de Gravedad mutua decide si los planetas y los asteroides atraen; el asistente no lo cambia.',
  'place.helper.softened':
    'El punto m\u00e1s cercano, a {periapsis} de {primary}, est\u00e1 dentro de la longitud de suavizado ({softening}), donde la atracci\u00f3n crece con la distancia. Una \u00f3rbita de dos cuerpos no lo describe. Elige una \u00f3rbita mayor.',
  'place.helper.mond':
    'Esta escena usa MOND, donde la atracci\u00f3n no es de cuadrado inverso. Una \u00f3rbita de dos cuerpos no la describe.',
  'place.helper.input':
    'Escribe un tama\u00f1o mayor que cero y una excentricidad de al menos 0 y menor que 1.',
  'place.helper.class.mutual':
    'Cada uno atrae al otro: la \u00f3rbita usa G(M+m).',
  'place.helper.class.oneway':
    'Aqu\u00ed solo atrae {primary}: la \u00f3rbita usa G M.',
  'place.helper.speed':
    'Velocidad {speed} respecto de {primary}. Periodo {period}.',
  'place.helper.placed':
    'Se coloc\u00f3 un {type} de {mass} en \u00f3rbita alrededor de {primary}.',
  'place.helper.noPrimary':
    'Todav\u00eda no hay nada que orbitar. A\u00f1ade antes una estrella o un agujero negro.',
  'place.helper.field.a': 'tama\u00f1o',
  'place.helper.field.e': 'excentricidad',
  'place.helper.field.bearing': 'rumbo',
  'place.helper.badNumber':
    'Escribe un n\u00famero en: {fields}. No se puede colocar nada hasta corregirlo.',
  'place.helper.perturber':
    'La mayor otra atracci\u00f3n aqu\u00ed es la de {by}.',
};
