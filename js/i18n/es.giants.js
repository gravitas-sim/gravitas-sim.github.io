// Lo que dicen las filas de Aspecto de un planeta gigante sobre su color, su
// sombra y sus anillos, y lo que dicen las filas de una estrella, una enana blanca
// y una estrella de neutrones, en español. Las registran js/bodyDraw.js y
// js/bodyDrawSky.js, que los dibujan.
export const ES_GIANTS = {
  'inspector.light.nightSide':
    'El lado en sombra mira en sentido opuesto a esa estrella (modelado).',
  'inspector.light.classColor':
    'Su color viene de su clase de masa: ilustración.',
  'inspector.light.drawnAsGiant':
    'Se dibuja como un planeta gigante; el modelo lo trata como una estrella y el panel lo cuenta como tal.',
  'inspector.light.ringExtent':
    'Bordes de los anillos a {inner} y {outer} radios planetarios, como los fija el escenario (modelado).',
  'inspector.light.ringShadow':
    'La sombra de los anillos cae en sentido opuesto a esa estrella y se dibuja con los radios dibujados: un dibujo de una sombra, no un cálculo de ella (esquemático).',
  'inspector.light.ringTilt':
    'La inclinación, el achatamiento y las bandas de los anillos son ilustración: no se modela ningún eje de giro y los anillos no tienen masa.',
  'inspector.sky.colorEst':
    'El color sigue su temperatura, {teff} K, estimada a partir de su masa (modelado).',
  'inspector.sky.colorStored':
    'El color sigue su temperatura guardada, {teff} K (modelado).',
  'inspector.sky.colorSet':
    'El color lo fija el escenario y no sale de su temperatura, {teff} K: ilustración.',
  'inspector.sky.glow':
    'El brillo del resplandor es un valor fijo, no la luminosidad de la estrella (esquemático).',
  'inspector.sky.noLimb':
    'No se dibuja oscurecimiento del limbo, manchas ni granulación; el borde suave del disco es un dibujo fijo.',
  'inspector.sky.order':
    'El tamaño dibujado sigue el orden estrella, enana blanca, estrella de neutrones: un orden, no una escala (esquemático).',
  'inspector.sky.wdColor':
    'El color sigue su temperatura, {teff} K, en cuatro franjas (modelado).',
  'inspector.sky.wdShape':
    'Un disco brillante con un halo fino y sin anillo la distingue de una estrella: ilustración.',
  'inspector.sky.nsShape':
    'Un disco pequeño dentro de un anillo cian la distingue de una estrella; el anillo es un dibujo del campo magnético, no una medida: ilustración.',
  'inspector.sky.status': 'Púlsar: {status}.',
  'inspector.sky.beam':
    'Dos haces giran con el tiempo simulado y el periodo de giro guardado de esta estrella, {period} s (ángulo modelado). Los giros reales se muestran {stretch} veces más lentos (esquemático). En pausa, los haces se quedan quietos.',
  'inspector.sky.beamFast':
    'Gira demasiado rápido para seguirla a esta velocidad: se dibuja un doble cono fijo.',
  'inspector.sky.beamStill':
    'El movimiento reducido está activado: los haces se quedan en su ángulo inicial guardado.',
  'inspector.sky.rule':
    'Qué estrellas de neutrones cuentan como púlsares es una regla esquemática: una intensidad de campo guardada de {min} o más, o un púlsar que el escenario nombra. El campo es un valor sin unidades, no un modelo de emisión.',
  'inspector.pulsar.declared.yes':
    'Sí: un púlsar con nombre, declarado por el escenario',
  'inspector.pulsar.rule.yes':
    'Sí: su campo guardado, {field}, es al menos {min} (regla esquemática)',
  'inspector.pulsar.rule.no':
    'No: su campo guardado, {field}, es menor que {min} (regla esquemática)',
  'inspector.pulsar.stored.yes':
    'Sí, como se guardó al crear o guardar este mundo',
  'inspector.pulsar.stored.no':
    'No, como se guardó al crear o guardar este mundo',
};
