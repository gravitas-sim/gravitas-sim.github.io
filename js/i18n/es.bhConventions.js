// Qué es cada parte de la imagen de un agujero negro: modelada, dibujada a una
// escala indicada o ilustración. En español. Las registra
// js/blackHole/conventions.js, que se carga con el dibujo del agujero negro y
// no al arrancar.
export const ES_BHCONVENTIONS = {
  'bhConv.title': 'Qué está modelado en esta imagen',
  'bhConv.intro':
    'Cada parte de esta imagen es una de tres cosas: modelada (la simulación la calcula), dibujada a una escala indicada o ilustración.',
  'bhConv.status.scale': 'dibujada a una escala indicada',
  'bhConv.status.modeled': 'modelado',
  'bhConv.status.illustration': 'ilustración',
  'bhConv.tag.scaleCompressed': 'escala comprimida',
  'bhConv.tag.scaleTrue': 'a escala',
  'bhConv.tag.modeled': 'forma modelada',
  'bhConv.tag.illustration': 'ilustración',
  'bhConv.row.horizon.label': 'Tamaño del horizonte',
  'bhConv.row.horizon.text':
    'Se dibuja con el radio del modelo en el que corre la simulación, {base} x (M / 1 masa solar)^0,3 unidades del mundo, y no con 2GM/c^2. El tamaño dibujado está comprimido para que el agujero se vea junto a un planeta. El radio de Schwarzschild de la tabla de arriba se calcula a partir de la masa.',
  'bhConv.row.disk.label': 'Tamaño del disco',
  'bhConv.row.disk.compressed':
    'En pantalla: disco comprimido. Se dibuja de {inner} a {outer} radios dibujados, una razón de {ratio}. El borde interior físico del disco de un agujero sin rotación está a {isco} radios de Schwarzschild y la razón entre borde exterior e interior que cita el modelo es {model}, así que este dibujo está comprimido.',
  'bhConv.row.disk.toScale':
    'En pantalla: disco a escala. Su borde interior está a {inner} radios del horizonte, la última órbita estable de un agujero sin rotación, y el exterior a {outer}. Es un dibujo de esa órbita, no un cálculo de la materia de esta escena.',
  'bhConv.row.disk.tooSmall':
    'En pantalla: disco comprimido. El disco a escala solo se muestra cuando el horizonte dibujado mide al menos {px} px de radio, y este es menor. El disco se dibuja de {inner} a {outer} radios dibujados, lo que está comprimido.',
  'bhConv.row.brightSide.label': 'Lado brillante',
  'bhConv.row.brightSide.text':
    'Un peso Doppler acotado. Su forma, la parte de la rotación circular en la línea de visión, está modelada; su tamaño es una constante de visualización (de {low} a {high} veces), no un factor Doppler medido.',
  'bhConv.row.look.label': 'Colores, inclinación, sentido de giro y chorros',
  'bhConv.row.look.text':
    'Decisiones de dibujo. No se calculan a partir de la masa y ninguna de ellas puede mover un cuerpo.',
  'bhConv.row.displacement.label': 'Estrellas detrás del agujero',
  'bhConv.row.displacement.text':
    'Las estrellas del fondo se desplazan alrededor de cada agujero negro, estrella de neutrones y enana blanca, en un disco de tamaño fijo en pantalla (al menos {floor} px para un agujero negro) y de intensidad fija. Es un efecto de dibujo, no una desviación de la luz calculada.',
  'bhConv.row.flow.label': 'Flujo en el disco',
  'bhConv.row.flow.text':
    'De forma kepleriana, más rápido por dentro, y avanza con el tiempo simulado, así que al pausar se detiene. La velocidad no es una velocidad orbital medida.',
  'bhConv.row.tint.label': 'Cambio de color de los cuerpos cercanos',
  'bhConv.row.tint.text':
    'Los cuerpos cambian de color a menos de {reach} radios del modelo de un agujero, para destacar y no por temperatura: no se calcula ningún calentamiento ni corrimiento al rojo. El cambio es total en el centro y se desvanece de forma continua hasta cero a {reach} radios. No cambia el movimiento, y el ajuste Cambio de color cerca de agujeros negros lo desactiva.',
  'bhConv.row.notShown.label': 'No se muestra',
  'bhConv.row.notShown.text':
    'No se dibujan ni se calculan la lente gravitacional, el corrimiento al rojo ni la dilatación del tiempo. No se añade nada relativista a la imagen.',
  'bhConv.caption.notShown':
    'No se muestra lente gravitacional, corrimiento al rojo ni dilatación del tiempo',
  'bhConv.lowTier':
    'Nivel de calidad bajo: el desplazamiento de estrellas alrededor de los objetos compactos y la superposición de ondas están apagados, y el disco del agujero negro se dibuja de forma sencilla, para mantener la fluidez',
  'bhConv.summary.short':
    'Los agujeros negros de aquí se dibujan con convenciones: el horizonte y el disco tienen el tamaño comprimido, el lado brillante es un modelo acotado, y los colores, los chorros y el desplazamiento de estrellas son ilustración. No se muestra nada relativista. Selecciona un agujero negro para ver la lista completa',
  'bhConv.summary.row': '{label} ({status}): {text}',
};
