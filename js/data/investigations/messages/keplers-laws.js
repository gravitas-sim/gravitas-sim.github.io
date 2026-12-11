// Spanish for what the checks of js/data/investigations/keplers-laws.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  '1lyimcr':
    'Tus dos distancias no son de la misma órbita que la del Orbitador Excéntrico. Selecciónalo en la lista de objetos y toma de nuevo las dos lecturas.',
  '1boi704':
    'La separación del panel coincide con lo que dicen tus dos distancias. La estrella está tan lejos del extremo cercano de la órbita como el foco vacío del extremo lejano, así que los focos distan entre sí la diferencia de las dos distancias, y el centro de la elipse queda a medio camino entre ellos.',
  ygxmqp:
    'La separación que leíste en el panel y la que dicen tus dos distancias ({0} UA) no coinciden. Comprueba qué dos puntos están elegidos y que las dos distancias se tomaron del Orbitador Excéntrico.',
  '1mzlr3w':
    'La distancia que anotaste en el máximo acercamiento no es menor que la del punto más lejano, así que las dos lecturas están intercambiadas o ambas vienen del mismo extremo. La herramienta se detiene en el evento para el que estaba armada: comprueba que la segunda vez la armaste para el apoastro.',
  nj8c83:
    'Tus dos distancias implican una excentricidad de {0}, pero la de esta órbita es {1}. Las dos tienen que salir del estado en pausa en cada evento, medidas desde la estrella.',
  '1rkygkf':
    'Tu cociente de {0} coincide con ({1}+<em>e</em>)/({2}−<em>e</em>) = {3} para la excentricidad de esta órbita, {4}. Esa relación sale directamente de la conservación del momento angular.',
  '1dhv6n0':
    'Un cociente de {0} está cerca de {1}, lo que significaría que el planeta apenas cambia de velocidad, pero esta órbita tiene <em>e</em> = {2}, así que el cociente debería estar cerca de {3}. Probablemente lo has captado dos veces a distancias parecidas. Pausa cuando «Distancia a la estrella» sea la menor y otra vez cuando sea la mayor.',
  mv7alz:
    'Tu cociente es {0}, pero para <em>e</em> = {1} debería ser de unos ({2}+<em>e</em>)/({3}−<em>e</em>) = {4}. Revisa las dos lecturas: pausar un poco antes o después del extremo exacto es la causa habitual.',
  xybv96:
    'Tus valores de <em>P</em>²/<em>a</em>³ van de {0} a {1}. En planetas que giran alrededor de la misma estrella deberían ser todos parecidos, y Mercurio (fila {2}) es el planeta que no concuerda. Comprueba si su periodo se leyó en días en vez de en años, o si su distancia es la de otro planeta.',
  '1r7szv6':
    'Tus valores de <em>P</em>²/<em>a</em>³ van de {0} a {1}. En planetas que giran alrededor de la misma estrella deberían ser todos parecidos, y Venus (fila {2}) es el planeta que no concuerda. Comprueba si su periodo se leyó en días en vez de en años, o si su distancia es la de otro planeta.',
  qok7gx:
    'Tus valores de <em>P</em>²/<em>a</em>³ van de {0} a {1}. En planetas que giran alrededor de la misma estrella deberían ser todos parecidos, y la Tierra (fila {2}) es el planeta que no concuerda. Comprueba si su periodo se leyó en días en vez de en años, o si su distancia es la de otro planeta.',
  p68o94:
    'Tus valores de <em>P</em>²/<em>a</em>³ van de {0} a {1}. En planetas que giran alrededor de la misma estrella deberían ser todos parecidos, y Marte (fila {2}) es el planeta que no concuerda. Comprueba si su periodo se leyó en días en vez de en años, o si su distancia es la de otro planeta.',
  '1wgdjva':
    'Tus valores de <em>P</em>²/<em>a</em>³ van de {0} a {1}. En planetas que giran alrededor de la misma estrella deberían ser todos parecidos, y Júpiter (fila {2}) es el planeta que no concuerda. Comprueba si su periodo se leyó en días en vez de en años, o si su distancia es la de otro planeta.',
  '17izxvy':
    'Tus valores de <em>P</em>²/<em>a</em>³ van de {0} a {1}. En planetas que giran alrededor de la misma estrella deberían ser todos parecidos, y Saturno (fila {2}) es el planeta que no concuerda. Comprueba si su periodo se leyó en días en vez de en años, o si su distancia es la de otro planeta.',
  '16yo4iv':
    'Tus valores de <em>P</em>²/<em>a</em>³ van de {0} a {1}. En planetas que giran alrededor de la misma estrella deberían ser todos parecidos, y Urano (fila {2}) es el planeta que no concuerda. Comprueba si su periodo se leyó en días en vez de en años, o si su distancia es la de otro planeta.',
  t6npqi:
    'Tus valores de <em>P</em>²/<em>a</em>³ van de {0} a {1}. En planetas que giran alrededor de la misma estrella deberían ser todos parecidos, y Neptuno (fila {2}) es el planeta que no concuerda. Comprueba si su periodo se leyó en días en vez de en años, o si su distancia es la de otro planeta.',
  trco6a:
    'Tus planetas abarcan solo un factor de {0} en distancia. Un rango estrecho no distingue una ley de potencias de una recta: añade un planeta mucho más cercano o mucho más lejano que los demás.',
  rd85xb:
    'Los {0} valores de <em>P</em>²/<em>a</em>³ que obtuviste coinciden con un margen del {1}%, en un factor de {2} en distancia. Esa constancia entre planetas de tamaños muy distintos es la tercera ley de Kepler.',
  '1ctk2rd':
    'De momento, {0} planetas. Añade más, bien repartidos: hacen falta al menos cinco para distinguir el patrón de una recta.',
  '1aj6qk5':
    '<em>P</em>² ÷ <em>a</em>³ = {0}, que es {1} dentro de tu error de lectura. La estrella de aquí es exactamente de una masa solar, y en años y UA eso hace que la constante sea exactamente {2}, así que esto es la comprobación funcionando, no una coincidencia.',
  '14phlqr':
    '<em>P</em>² ÷ <em>a</em>³ sale {0}, que está muy lejos de {1}. Un error de ese tamaño casi siempre indica un desliz de unidades: un periodo escrito en días en vez de años, o una distancia en unidades de simulación en lugar de UA. Revisa las etiquetas de la lectura.',
  '1fv1962':
    '<em>P</em>² ÷ <em>a</em>³ = {0}, y debería estar cerca de {1} para una estrella de una masa solar. Vuelve a leer a y P del mismo planeta y comprueba que no has mezclado filas.',
  '2j3nhn':
    'Eso queda fuera del rango de los planetas de esta vista. Elige una distancia entre unas {0} y {1} UA, en un hueco entre dos planetas que mediste.',
  '17dm4p6':
    'Eso es casi exactamente la distancia de Mercurio, así que su periodo sería justo el de Mercurio. Elige una distancia en un hueco entre dos planetas.',
  di4g5e:
    'Eso es casi exactamente la distancia de Venus, así que su periodo sería justo el de Venus. Elige una distancia en un hueco entre dos planetas.',
  '3zxfg2':
    'Eso es casi exactamente la distancia de la Tierra, así que su periodo sería justo el de la Tierra. Elige una distancia en un hueco entre dos planetas.',
  w9fqrw:
    'Eso es casi exactamente la distancia de Marte, así que su periodo sería justo el de Marte. Elige una distancia en un hueco entre dos planetas.',
  e2b1my:
    'Eso es casi exactamente la distancia de Júpiter, así que su periodo sería justo el de Júpiter. Elige una distancia en un hueco entre dos planetas.',
  qk4k20:
    'Eso es casi exactamente la distancia de Saturno, así que su periodo sería justo el de Saturno. Elige una distancia en un hueco entre dos planetas.',
  '1k6opjm':
    'Eso es casi exactamente la distancia de Urano, así que su periodo sería justo el de Urano. Elige una distancia en un hueco entre dos planetas.',
  '19k16sm':
    'Eso es casi exactamente la distancia de Neptuno, así que su periodo sería justo el de Neptuno. Elige una distancia en un hueco entre dos planetas.',
  g3z5st:
    'Esa distancia está en un hueco, así que la predicción tiene que salir del patrón de tu gráfica y no de un solo planeta.',
  '4egxea':
    'El periodo no pertenece al planeta cuya distancia tomaste. Selecciona un planeta y toma las dos lecturas de él.',
  u9v46q:
    'Mercurio es el planeta cuya órbita está más cerca de la que elegiste, y no es el que tomaste. Selecciona Mercurio y toma de nuevo las dos lecturas.',
  hgpfbm:
    'Venus es el planeta cuya órbita está más cerca de la que elegiste, y no es el que tomaste. Selecciona Venus y toma de nuevo las dos lecturas.',
  '1pyd0yg':
    'La Tierra es el planeta cuya órbita está más cerca de la que elegiste, y no es el que tomaste. Selecciona la Tierra y toma de nuevo las dos lecturas.',
  if2oi2:
    'Marte es el planeta cuya órbita está más cerca de la que elegiste, y no es el que tomaste. Selecciona Marte y toma de nuevo las dos lecturas.',
  '1eole5i':
    'Júpiter es el planeta cuya órbita está más cerca de la que elegiste, y no es el que tomaste. Selecciona Júpiter y toma de nuevo las dos lecturas.',
  '1o1fbtq':
    'Saturno es el planeta cuya órbita está más cerca de la que elegiste, y no es el que tomaste. Selecciona Saturno y toma de nuevo las dos lecturas.',
  fsy8ua:
    'Urano es el planeta cuya órbita está más cerca de la que elegiste, y no es el que tomaste. Selecciona Urano y toma de nuevo las dos lecturas.',
  '1m4fhvq':
    'Neptuno es el planeta cuya órbita está más cerca de la que elegiste, y no es el que tomaste. Selecciona Neptuno y toma de nuevo las dos lecturas.',
  '1jdk7nd':
    'Ese planeta está a más del doble de distancia de la estrella que tu órbita, o a menos de la mitad. La ley sigue escalando, pero un planeta más cercano comprueba mejor la estimación. Selecciona uno más cercano y toma de nuevo las dos lecturas.',
  '1mozi0g':
    'Eso coincide con escalar el periodo del planeta más cercano con la ley. La ley da el mismo número desde cualquier planeta, que es lo que mostró tu tabla. Compáralo con tu estimación.',
  '1vph0xh':
    'Eso es la distancia al cubo, que es el cuadrado del periodo. La ley dice que P² = a³, así que el periodo es la raíz cuadrada de eso.',
  '1av45nz':
    'Eso es la raíz cuadrada de la distancia. Primero eleva la distancia al cubo y luego saca la raíz cuadrada del resultado.',
  '1say3zy':
    'Eso escala el periodo en proporción a la distancia. La ley dice que el periodo crece más deprisa que la distancia: como la distancia elevada a tres medios.',
  '1idgvvm':
    'Eso no coincide con escalar el periodo del planeta más cercano con la ley. Revisa la potencia a la que elevas la distancia y las unidades: el periodo está en años.',
  mm8o2p:
    '{0} masas solares. Esa es TRAPPIST-{1}: el valor publicado es {2}, una de las estrellas más pequeñas que se conocen y apenas por encima del límite para la fusión del hidrógeno. Has pesado una estrella a cuarenta años luz a partir de dos números leídos en sus planetas. Prueba con otro planeta y deberías obtener la misma respuesta, porque todos orbitan la misma masa.',
  '10fco35':
    'Eso da {0} masas solares, que es <strong>demasiado alto</strong>. Comprueba que a y P vengan del mismo planeta.',
  '1fwl15u':
    'Eso da {0} masas solares, que es <strong>demasiado alto</strong>. El semieje mayor parece demasiado grande. Todas las órbitas de aquí son menores de {1} UA, así que el valor debería empezar por {2} algo.',
  auhpri:
    'Eso da {0} masas solares, que es <strong>demasiado alto</strong>. El periodo parece demasiado pequeño para estar en días. La lectura da días, y el año más corto de este sistema dura unos {1} días.',
  lfnmx7:
    'Eso da {0} masas solares, que es <strong>demasiado alto</strong>. El periodo parece demasiado grande para estar en días. El año más largo de aquí dura unos {1} días.',
  dgl8k0:
    'Eso da {0} masas solares, que es <strong>demasiado alto</strong>. Falla por más de un factor de tres, lo que suele significar que a y P se leyeron en planetas distintos.',
  '1r09c51':
    'Eso da {0} masas solares, que es <strong>demasiado bajo</strong>. Comprueba que a y P vengan del mismo planeta.',
  euks7y:
    'Eso da {0} masas solares, que es <strong>demasiado bajo</strong>. El semieje mayor parece demasiado grande. Todas las órbitas de aquí son menores de {1} UA, así que el valor debería empezar por {2} algo.',
  a0ikw2:
    'Eso da {0} masas solares, que es <strong>demasiado bajo</strong>. El periodo parece demasiado pequeño para estar en días. La lectura da días, y el año más corto de este sistema dura unos {1} días.',
  '1p3hjfj':
    'Eso da {0} masas solares, que es <strong>demasiado bajo</strong>. El periodo parece demasiado grande para estar en días. El año más largo de aquí dura unos {1} días.',
  '1lon38':
    'Eso da {0} masas solares, que es <strong>demasiado bajo</strong>. Falla por más de un factor de tres, lo que suele significar que a y P se leyeron en planetas distintos.',
};
