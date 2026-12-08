// La lista de superposiciones, las vistas y los anillos de Roche y de Hill, en
// español (js/overlayRegistry.js, js/overlayList.js, js/overlayRings.js).
export const ES_OVERLAYVIEWS = {
  'overlay.title': 'Superposiciones',
  'overlay.views': 'Vistas',
  'overlay.views.label':
    'Elige una vista: un conjunto de superposiciones que se activan juntas',
  'overlay.view.quiet': 'Tranquila',
  'overlay.view.explore': 'Explorar',
  'overlay.view.measure': 'Medir',
  'overlay.view.forces': 'Fuerzas',
  'overlay.view.orbits': 'Órbitas',
  'overlay.view.custom': 'Personalizada',
  'overlay.view.current': 'Vista: {name}',
  'overlay.view.said': 'Vista: {name}.',
  'drawing.label':
    'Elegir cómo se dibujan los cuerpos: automático, esquemático o detallado',
  'drawing.style.auto': 'Auto',
  'drawing.style.schematic': 'Esquemático',
  'drawing.style.rich': 'Detallado',
  'drawing.name.auto': 'automático',
  'drawing.name.schematic': 'esquemático',
  'drawing.name.rich': 'detallado',
  'drawing.why.choice': 'tu elección',
  'drawing.why.auto': 'automático',
  'drawing.why.pin': 'fijado por esta investigación',
  'drawing.why.device': 'limitado por el ajuste de calidad de este dispositivo',
  'drawing.now': 'Dibujo: {name}, {why}.',
  'drawing.after': 'Tu elección, {name}, vuelve al cerrar la investigación.',
  'drawing.said': 'Dibujo: {name}, {why}.',
  'overlay.list.label': 'Todas las superposiciones, con su estado',
  'overlay.whatIs': '¿Qué es esto?',
  'overlay.whatIs.label': '¿Qué es esto? {name}',
  'overlay.where': 'Detalle: {place}',
  'overlay.perBody': 'Se dibuja para el cuerpo seleccionado.',
  'overlay.state.on': 'Activada',
  'overlay.state.off': 'Desactivada',
  'overlay.state.unavailable': 'No disponible: {why}',
  'overlay.why.unknown': 'no está en esta versión',
  'overlay.why.select': 'selecciona primero un cuerpo',
  'overlay.why.star': 'selecciona una estrella',
  'overlay.why.inspector': 'abre el inspector del cuerpo seleccionado',
  'overlay.why.lagrange': 'solo en el laboratorio de puntos de Lagrange',

  'overlay.name.names': 'Nombres de los cuerpos',
  'overlay.name.trails': 'Estelas',
  'overlay.name.scale_bar': 'Barra de escala',
  'overlay.name.clock': 'Tiempo transcurrido',
  'overlay.name.ruler': 'Regla',
  'overlay.name.protractor': 'Transportador',
  'overlay.name.stopwatch': 'Cronómetro',
  'overlay.name.velocity': 'Flechas de velocidad',
  'overlay.name.acceleration': 'Flechas de aceleración',
  'overlay.name.potential_well': 'Pozo de potencial',
  'overlay.name.orbit_geometry': 'Geometría de la órbita',
  'overlay.name.habitable_zone': 'Zona habitable',
  'overlay.name.swept_area': 'Áreas barridas',
  'overlay.name.barycenter': 'Marca del baricentro',
  'overlay.name.lagrange': 'Puntos de Lagrange',
  'overlay.name.roche': 'Límites de Roche',
  'overlay.name.hill': 'Esfera de Hill',
  'overlay.name.grid': 'Cuadrícula',

  'overlay.meaning.names':
    'El nombre de cada cuerpo, o su masa si no tiene nombre. En una escena muy poblada solo se nombran el cuerpo seleccionado y los más pesados.',
  'overlay.meaning.trails':
    'El camino que cada cuerpo acaba de recorrer. Una estela abarca un lapso indicado de tiempo simulado, no un número de pasos.',
  'overlay.meaning.scale_bar':
    'Una línea de longitud conocida en UA o km con el zoom actual. Los tamaños de los cuerpos no se dibujan a esta escala.',
  'overlay.meaning.clock':
    'Cuánto tiempo simulado ha pasado desde que se preparó la escena, no el tiempo de tu reloj.',
  'overlay.meaning.ruler':
    'Una línea que arrastras entre dos puntos; lee la distancia entre ellos en las unidades que elegiste.',
  'overlay.meaning.protractor':
    'Dos brazos que arrastras desde un vértice; lee el ángulo entre ellos, de 0 a 180 grados.',
  'overlay.meaning.stopwatch':
    'Mide el reloj de la simulación, no el tuyo. Puede engancharse a los acercamientos máximos del cuerpo seleccionado para medir una órbita.',
  'overlay.meaning.velocity':
    'Una flecha desde el cuerpo seleccionado que muestra hacia dónde se mueve y a qué rapidez. Más larga es más rápida, con una sola escala para toda la escena.',
  'overlay.meaning.acceleration':
    'Una flecha desde el cuerpo seleccionado que muestra la atracción que siente ahora, con la parte de cada fuente. La velocidad no es fuerza: pueden apuntar en direcciones distintas.',
  'overlay.meaning.potential_well':
    'Un sombreado del campo gravitatorio en el que están los cuerpos: más hondo donde la atracción es mayor. Se dibuja debajo de todo lo demás.',
  'overlay.meaning.orbit_geometry':
    'La elipse que seguiría el cuerpo seleccionado alrededor de su primario si solo este tirara de él, con sus puntos más cercano y más lejano y sus focos. Las demás atracciones desvían de ella la trayectoria real.',
  'overlay.meaning.habitable_zone':
    'Para una estrella: el intervalo de distancias donde un planeta rocoso con atmósfera adecuada podría tener agua líquida. Dónde buscar, no un hallazgo de que algo sea habitable.',
  'overlay.meaning.swept_area':
    'Sectores de igual tiempo de la órbita del cuerpo seleccionado, para comparar las áreas que barre. Se prepara en el inspector.',
  'overlay.meaning.barycenter':
    'La posición media ponderada por la masa de los cuerpos que elijas. Allí no hay nada; es donde el sistema se equilibra.',
  'overlay.meaning.lagrange':
    'Los cinco puntos donde un cuerpo pequeño puede mantener su posición respecto de dos grandes. Se dibujan en el laboratorio de puntos de Lagrange.',
  'overlay.meaning.roche':
    'Anillos alrededor del primario en el límite de Roche del cuerpo seleccionado: un cuerpo rígido de ese tamaño y densidad se desharía dentro del anillo menor, uno fluido dentro del mayor. Supone un primario puntual y dos cuerpos, y necesita el radio real del cuerpo.',
  'overlay.meaning.hill':
    'Un anillo alrededor del cuerpo seleccionado en su radio de Hill, la distancia dentro de la cual su propia atracción gana a la de su primario. Supone un primario puntual y dos cuerpos, a la separación actual.',
  'overlay.meaning.grid':
    'Líneas a un número redondo de UA, con etiqueta, dibujadas debajo de los cuerpos. El espaciado sigue los pasos de la barra de escala al acercar o alejar.',

  'overlay.where.settings': 'Ajustes, Visuales',
  'overlay.where.rail': 'Barra, Herramientas',
  'overlay.where.inspector': 'Inspector, filas de superposición',
  'overlay.where.readout': 'Barra, Vista',
  'overlay.where.lab': 'El laboratorio de puntos de Lagrange',
  'overlay.where.list': 'Esta lista',

  'overlay.ring.rigid': 'Límite de Roche, cuerpo rígido',
  'overlay.ring.fluid': 'Límite de Roche, cuerpo fluido',
  'overlay.ring.hill': 'Esfera de Hill',
  'overlay.ring.drawn': '{name}: {value}',
  'overlay.ring.softened':
    '{name}: {value}. Valor de masa puntual; este modelo suaviza la gravedad dentro de {length}, así que aquí no pasa nada especial a este radio.',
  'overlay.ring.mond':
    '{name}: no se dibuja. Con MOND no vale el valor de masa puntual.',
  'overlay.ring.noPrimary':
    '{name}: no se dibuja. Este cuerpo no tiene primario.',
  'overlay.ring.noRadius':
    '{name}: no se dibuja. Este cuerpo solo tiene un radio del modelo, no uno físico.',
  'overlay.ring.unavailable': '{name}: no disponible para este par.',
  'overlay.ring.label.rigid':
    'Límite de Roche, cuerpo rígido (primario puntual, dos cuerpos)',
  'overlay.ring.label.fluid':
    'Límite de Roche, cuerpo fluido (primario puntual, dos cuerpos)',
  'overlay.ring.label.hill': 'Esfera de Hill (primario puntual, dos cuerpos)',
};
