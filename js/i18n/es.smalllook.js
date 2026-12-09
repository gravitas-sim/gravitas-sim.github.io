// Lo que dicen en español las filas de Apariencia de un cometa y un asteroide, y
// las líneas de la descripción del lienzo sobre los restos y las partículas de
// efectos: qué está modelado y qué es ilustración. Se descarga bajo demanda
// (loadSmallLook en js/smallLook.js), de modo que nadie paga por ellas al
// arrancar.
export const ES_SMALLLOOK = {
  'inspector.small.comet':
    'La coma y las colas se modelan a partir de la luz de la estrella: aparecen cuando el flujo que recibe de la estrella dominante supera una novena parte del flujo que recibe la Tierra, y alcanzan su brillo máximo con el flujo de la Tierra. La cola de iones apunta en sentido contrario a la estrella; la cola de polvo se curva con la velocidad del cometa (modelado).',
  'inspector.small.cometNoStar':
    'En este momento: ninguna estrella lo calienta, así que no hay coma ni cola.',
  'inspector.small.cometCold':
    'En este momento: a {au} UA de {star}, con {flux} veces el flujo de la Tierra, por debajo del umbral: sin coma ni cola.',
  'inspector.small.cometTail':
    'En este momento: a {au} UA de {star}, con {flux} veces el flujo de la Tierra, actividad {activity}: se dibuja una cola de unos {px} px en pantalla.',
  'inspector.small.cometShort':
    'En este momento: a {au} UA de {star}, con {flux} veces el flujo de la Tierra, actividad {activity}: está caliente, pero con este zoom la cola mediría menos de {min} px en pantalla, así que se dibuja un trazo corto en sentido contrario a la estrella.',
  'inspector.small.tailLength':
    'La longitud de la cola es ilustración: una longitud aleatoria guardada, limitada a {cap} px en pantalla y nunca menor de {floor} radios del núcleo. La cola se dibuja cuando su longitud en pantalla es de al menos {min} px.',
  'inspector.small.asteroid':
    'La forma del asteroide es ilustración: un contorno generado con semilla al acercarse y una marca de cinco lados a escala del sistema. Ninguna forma aquí es medida.',
  'inspector.small.debris':
    'El tamaño de los restos se modela a partir de la masa: el radio dibujado crece con la raíz cúbica del número de fragmentos, solo una regla de dibujo; el radio del modelo y de colisión sigue siendo el de un fragmento. Un racimo de puntos marca los restos a escala del sistema: ilustración.',
  'inspector.small.cometPlain':
    'En este momento: a {au} UA de {star}, con {flux} veces el flujo de la Tierra, actividad {activity}: está caliente, pero con este zoom el núcleo mide menos de {min} px de radio en pantalla, así que el nivel bajo dibuja un punto liso, sin coma ni cola.',
  'inspector.small.tailLengthLow':
    'La longitud de la cola es ilustración: una longitud aleatoria guardada, limitada a {cap} px en pantalla y nunca menor de {floor} radios del núcleo. En el nivel bajo se dibuja una cola siempre que el cometa esté caliente y su núcleo tenga al menos {min} px de radio en pantalla.',
  'inspector.small.asteroidLow':
    'La forma del asteroide es ilustración: en el nivel bajo todo asteroide se dibuja como un punto redondo liso. Ninguna forma aquí es medida.',
  'inspector.small.debrisLow':
    'En el nivel bajo los restos se dibujan como un solo punto liso del tamaño de un fragmento, sea cual sea el número de fragmentos que contienen: el dibujo no muestra su masa. El radio del modelo y de colisión es el de un fragmento.',
  'inspector.small.bursts':
    '{n} partículas de explosión son efectos, no cuerpos. Sus colores son ilustración.',
  'inspector.small.tracers':
    '{n} trazadores del disco: su color sigue la temperatura y el factor Doppler (modelado).',
};
