// Spanish for what the checks of js/data/investigations/keplers-laws.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // Your two distances do not belong to the same orbit as the Eccentric Orbiter’s. Select it in the object list and take both readings again.
  '1lyimcr':
    'Tus dos distancias no son de la misma órbita que la del Orbitador Excéntrico. Selecciónalo en la lista de objetos y toma de nuevo las dos lecturas.',
  // The panel’s separation agrees with what your two distances say. The star is as far from the near end of the orbit as the empty focus is from the far end, so the foci are the difference of the two distances apart, and the center of the ellipse lies halfway between them.
  '1boi704':
    'La separación del panel coincide con lo que dicen tus dos distancias. La estrella está tan lejos del extremo cercano de la órbita como el foco vacío del extremo lejano, así que los focos distan entre sí la diferencia de las dos distancias, y el centro de la elipse queda a medio camino entre ellos.',
  // The separation you read from the panel and the one your two distances say (# AU) do not agree. Check which two points are chosen, and that both distances were taken from the Eccentric Orbiter.
  ygxmqp:
    'La separación que leíste en el panel y la que dicen tus dos distancias ({0} UA) no coinciden. Comprueba qué dos puntos están elegidos y que las dos distancias se tomaron del Orbitador Excéntrico.',
  // The distance you recorded at closest approach is not smaller than the one at the far point, so the two readings are swapped or both came from the same end. The tool stops at whichever event it was armed for - check that the second arm was apoapsis.
  '1mzlr3w':
    'La distancia que anotaste en el máximo acercamiento no es menor que la del punto más lejano, así que las dos lecturas están intercambiadas o ambas vienen del mismo extremo. La herramienta se detiene en el evento para el que estaba armada: comprueba que la segunda vez la armaste para el apoastro.',
  // Your two distances imply an eccentricity of #, but this orbit's is #. Both have to come from the paused state at each event, measured from the star.
  nj8c83:
    'Tus dos distancias implican una excentricidad de {0}, pero la de esta órbita es {1}. Las dos tienen que salir del estado en pausa en cada evento, medidas desde la estrella.',
  // Your ratio of # matches (1+<em>e</em>)/(1−<em>e</em>) = # for this orbit's eccentricity of #. That relation falls straight out of angular momentum being conserved.
  '1rkygkf':
    'Tu cociente de {0} coincide con ({1}+<em>e</em>)/({2}−<em>e</em>) = {3} para la excentricidad de esta órbita, {4}. Esa relación sale directamente de la conservación del momento angular.',
  // A ratio of # is close to 1, which would mean the planet barely changes speed, but this orbit has <em>e</em> = #, so the ratio should be near #. You have probably caught it twice at similar distances. Pause when "Distance from star" is at its smallest, then again at its largest.
  '1dhv6n0':
    'Un cociente de {0} está cerca de {1}, lo que significaría que el planeta apenas cambia de velocidad, pero esta órbita tiene <em>e</em> = {2}, así que el cociente debería estar cerca de {3}. Probablemente lo has captado dos veces a distancias parecidas. Pausa cuando «Distancia a la estrella» sea la menor y otra vez cuando sea la mayor.',
  // Your ratio is #, but for <em>e</em> = # it should be about (1+<em>e</em>)/(1−<em>e</em>) = #. Double-check both readings: pausing a little before or after the true extreme is the usual cause.
  mv7alz:
    'Tu cociente es {0}, pero para <em>e</em> = {1} debería ser de unos ({2}+<em>e</em>)/({3}−<em>e</em>) = {4}. Revisa las dos lecturas: pausar un poco antes o después del extremo exacto es la causa habitual.',
  // Your <em>P</em>²/<em>a</em>³ values range from # to #. For planets around the same star they should all be close to each other, and Mercury (row #) is the one that disagrees. Check whether its period was read in days rather than years, or its distance from another planet.
  xybv96:
    'Tus valores de <em>P</em>²/<em>a</em>³ van de {0} a {1}. En planetas que giran alrededor de la misma estrella deberían ser todos parecidos, y Mercurio (fila {2}) es el planeta que no concuerda. Comprueba si su periodo se leyó en días en vez de en años, o si su distancia es la de otro planeta.',
  // Your <em>P</em>²/<em>a</em>³ values range from # to #. For planets around the same star they should all be close to each other, and Venus (row #) is the one that disagrees. Check whether its period was read in days rather than years, or its distance from another planet.
  '1r7szv6':
    'Tus valores de <em>P</em>²/<em>a</em>³ van de {0} a {1}. En planetas que giran alrededor de la misma estrella deberían ser todos parecidos, y Venus (fila {2}) es el planeta que no concuerda. Comprueba si su periodo se leyó en días en vez de en años, o si su distancia es la de otro planeta.',
  // Your <em>P</em>²/<em>a</em>³ values range from # to #. For planets around the same star they should all be close to each other, and Earth (row #) is the one that disagrees. Check whether its period was read in days rather than years, or its distance from another planet.
  qok7gx:
    'Tus valores de <em>P</em>²/<em>a</em>³ van de {0} a {1}. En planetas que giran alrededor de la misma estrella deberían ser todos parecidos, y la Tierra (fila {2}) es el planeta que no concuerda. Comprueba si su periodo se leyó en días en vez de en años, o si su distancia es la de otro planeta.',
  // Your <em>P</em>²/<em>a</em>³ values range from # to #. For planets around the same star they should all be close to each other, and Mars (row #) is the one that disagrees. Check whether its period was read in days rather than years, or its distance from another planet.
  p68o94:
    'Tus valores de <em>P</em>²/<em>a</em>³ van de {0} a {1}. En planetas que giran alrededor de la misma estrella deberían ser todos parecidos, y Marte (fila {2}) es el planeta que no concuerda. Comprueba si su periodo se leyó en días en vez de en años, o si su distancia es la de otro planeta.',
  // Your <em>P</em>²/<em>a</em>³ values range from # to #. For planets around the same star they should all be close to each other, and Jupiter (row #) is the one that disagrees. Check whether its period was read in days rather than years, or its distance from another planet.
  '1wgdjva':
    'Tus valores de <em>P</em>²/<em>a</em>³ van de {0} a {1}. En planetas que giran alrededor de la misma estrella deberían ser todos parecidos, y Júpiter (fila {2}) es el planeta que no concuerda. Comprueba si su periodo se leyó en días en vez de en años, o si su distancia es la de otro planeta.',
  // Your <em>P</em>²/<em>a</em>³ values range from # to #. For planets around the same star they should all be close to each other, and Saturn (row #) is the one that disagrees. Check whether its period was read in days rather than years, or its distance from another planet.
  '17izxvy':
    'Tus valores de <em>P</em>²/<em>a</em>³ van de {0} a {1}. En planetas que giran alrededor de la misma estrella deberían ser todos parecidos, y Saturno (fila {2}) es el planeta que no concuerda. Comprueba si su periodo se leyó en días en vez de en años, o si su distancia es la de otro planeta.',
  // Your <em>P</em>²/<em>a</em>³ values range from # to #. For planets around the same star they should all be close to each other, and Uranus (row #) is the one that disagrees. Check whether its period was read in days rather than years, or its distance from another planet.
  '16yo4iv':
    'Tus valores de <em>P</em>²/<em>a</em>³ van de {0} a {1}. En planetas que giran alrededor de la misma estrella deberían ser todos parecidos, y Urano (fila {2}) es el planeta que no concuerda. Comprueba si su periodo se leyó en días en vez de en años, o si su distancia es la de otro planeta.',
  // Your <em>P</em>²/<em>a</em>³ values range from # to #. For planets around the same star they should all be close to each other, and Neptune (row #) is the one that disagrees. Check whether its period was read in days rather than years, or its distance from another planet.
  t6npqi:
    'Tus valores de <em>P</em>²/<em>a</em>³ van de {0} a {1}. En planetas que giran alrededor de la misma estrella deberían ser todos parecidos, y Neptuno (fila {2}) es el planeta que no concuerda. Comprueba si su periodo se leyó en días en vez de en años, o si su distancia es la de otro planeta.',
  // Your planets span only a factor of # in distance. A narrow range cannot tell a power law from a straight line: add a planet much nearer or much farther than the others.
  trco6a:
    'Tus planetas abarcan solo un factor de {0} en distancia. Un rango estrecho no distingue una ley de potencias de una recta: añade un planeta mucho más cercano o mucho más lejano que los demás.',
  // All # of your <em>P</em>²/<em>a</em>³ values agree to within #%, across a factor of # in distance. That constancy across planets of wildly different sizes is Kepler's third law.
  rd85xb:
    'Los {0} valores de <em>P</em>²/<em>a</em>³ que obtuviste coinciden con un margen del {1}%, en un factor de {2} en distancia. Esa constancia entre planetas de tamaños muy distintos es la tercera ley de Kepler.',
  // # planets so far. Add more, spread out: at least five are needed before the pattern can be told from a straight line.
  '1ctk2rd':
    'De momento, {0} planetas. Añade más, bien repartidos: hacen falta al menos cinco para distinguir el patrón de una recta.',
  // <em>P</em>² ÷ <em>a</em>³ = #, which is 1 within your reading error. The star here is exactly one solar mass, and in years and AU that makes the constant exactly 1, so this is the check working, not a coincidence.
  '1aj6qk5':
    '<em>P</em>² ÷ <em>a</em>³ = {0}, que es {1} dentro de tu error de lectura. La estrella de aquí es exactamente de una masa solar, y en años y UA eso hace que la constante sea exactamente {2}, así que esto es la comprobación funcionando, no una coincidencia.',
  // <em>P</em>² ÷ <em>a</em>³ comes out as #, which is far from 1. That size of error almost always means a unit slip: a period entered in days instead of years, or a distance in simulation units rather than AU. Check the readout labels.
  '14phlqr':
    '<em>P</em>² ÷ <em>a</em>³ sale {0}, que está muy lejos de {1}. Un error de ese tamaño casi siempre indica un desliz de unidades: un periodo escrito en días en vez de años, o una distancia en unidades de simulación en lugar de UA. Revisa las etiquetas de la lectura.',
  // <em>P</em>² ÷ <em>a</em>³ = #, where it should be close to 1 for a one-solar-mass star. Re-read a and P for the same planet and check you have not mixed rows.
  '1fv1962':
    '<em>P</em>² ÷ <em>a</em>³ = {0}, y debería estar cerca de {1} para una estrella de una masa solar. Vuelve a leer a y P del mismo planeta y comprueba que no has mezclado filas.',
  // That is outside the range of the planets in this view. Pick a distance between about 0.3 and 25 AU, in a gap between two planets you measured.
  '2j3nhn':
    'Eso queda fuera del rango de los planetas de esta vista. Elige una distancia entre unas {0} y {1} UA, en un hueco entre dos planetas que mediste.',
  // That is almost exactly Mercury's distance, so its period would just be Mercury's. Pick a distance in a gap between two planets.
  '17dm4p6':
    'Eso es casi exactamente la distancia de Mercurio, así que su periodo sería justo el de Mercurio. Elige una distancia en un hueco entre dos planetas.',
  // That is almost exactly Venus's distance, so its period would just be Venus's. Pick a distance in a gap between two planets.
  di4g5e:
    'Eso es casi exactamente la distancia de Venus, así que su periodo sería justo el de Venus. Elige una distancia en un hueco entre dos planetas.',
  // That is almost exactly Earth's distance, so its period would just be Earth's. Pick a distance in a gap between two planets.
  '3zxfg2':
    'Eso es casi exactamente la distancia de la Tierra, así que su periodo sería justo el de la Tierra. Elige una distancia en un hueco entre dos planetas.',
  // That is almost exactly Mars's distance, so its period would just be Mars's. Pick a distance in a gap between two planets.
  w9fqrw:
    'Eso es casi exactamente la distancia de Marte, así que su periodo sería justo el de Marte. Elige una distancia en un hueco entre dos planetas.',
  // That is almost exactly Jupiter's distance, so its period would just be Jupiter's. Pick a distance in a gap between two planets.
  e2b1my:
    'Eso es casi exactamente la distancia de Júpiter, así que su periodo sería justo el de Júpiter. Elige una distancia en un hueco entre dos planetas.',
  // That is almost exactly Saturn's distance, so its period would just be Saturn's. Pick a distance in a gap between two planets.
  qk4k20:
    'Eso es casi exactamente la distancia de Saturno, así que su periodo sería justo el de Saturno. Elige una distancia en un hueco entre dos planetas.',
  // That is almost exactly Uranus's distance, so its period would just be Uranus's. Pick a distance in a gap between two planets.
  '1k6opjm':
    'Eso es casi exactamente la distancia de Urano, así que su periodo sería justo el de Urano. Elige una distancia en un hueco entre dos planetas.',
  // That is almost exactly Neptune's distance, so its period would just be Neptune's. Pick a distance in a gap between two planets.
  '19k16sm':
    'Eso es casi exactamente la distancia de Neptuno, así que su periodo sería justo el de Neptuno. Elige una distancia en un hueco entre dos planetas.',
  // That distance is in a gap, so the prediction has to come from the pattern in your plot rather than from one planet.
  g3z5st:
    'Esa distancia está en un hueco, así que la predicción tiene que salir del patrón de tu gráfica y no de un solo planeta.',
  // The period does not belong to the planet whose distance you took. Select one planet and take both readings from it.
  '4egxea':
    'El periodo no pertenece al planeta cuya distancia tomaste. Selecciona un planeta y toma las dos lecturas de él.',
  // Mercury is the planet whose orbit is nearest the one you chose, and it is not the one you took. Select Mercury and take both readings again.
  u9v46q:
    'Mercurio es el planeta cuya órbita está más cerca de la que elegiste, y no es el que tomaste. Selecciona Mercurio y toma de nuevo las dos lecturas.',
  // Venus is the planet whose orbit is nearest the one you chose, and it is not the one you took. Select Venus and take both readings again.
  hgpfbm:
    'Venus es el planeta cuya órbita está más cerca de la que elegiste, y no es el que tomaste. Selecciona Venus y toma de nuevo las dos lecturas.',
  // Earth is the planet whose orbit is nearest the one you chose, and it is not the one you took. Select Earth and take both readings again.
  '1pyd0yg':
    'La Tierra es el planeta cuya órbita está más cerca de la que elegiste, y no es el que tomaste. Selecciona la Tierra y toma de nuevo las dos lecturas.',
  // Mars is the planet whose orbit is nearest the one you chose, and it is not the one you took. Select Mars and take both readings again.
  if2oi2:
    'Marte es el planeta cuya órbita está más cerca de la que elegiste, y no es el que tomaste. Selecciona Marte y toma de nuevo las dos lecturas.',
  // Jupiter is the planet whose orbit is nearest the one you chose, and it is not the one you took. Select Jupiter and take both readings again.
  '1eole5i':
    'Júpiter es el planeta cuya órbita está más cerca de la que elegiste, y no es el que tomaste. Selecciona Júpiter y toma de nuevo las dos lecturas.',
  // Saturn is the planet whose orbit is nearest the one you chose, and it is not the one you took. Select Saturn and take both readings again.
  '1o1fbtq':
    'Saturno es el planeta cuya órbita está más cerca de la que elegiste, y no es el que tomaste. Selecciona Saturno y toma de nuevo las dos lecturas.',
  // Uranus is the planet whose orbit is nearest the one you chose, and it is not the one you took. Select Uranus and take both readings again.
  fsy8ua:
    'Urano es el planeta cuya órbita está más cerca de la que elegiste, y no es el que tomaste. Selecciona Urano y toma de nuevo las dos lecturas.',
  // Neptune is the planet whose orbit is nearest the one you chose, and it is not the one you took. Select Neptune and take both readings again.
  '1m4fhvq':
    'Neptuno es el planeta cuya órbita está más cerca de la que elegiste, y no es el que tomaste. Selecciona Neptuno y toma de nuevo las dos lecturas.',
  // That planet is more than twice as far from the star as your orbit, or less than half. The law still scales, but a nearer planet is a closer check on the estimate. Select a nearer one and take both readings again.
  '1jdk7nd':
    'Ese planeta está a más del doble de distancia de la estrella que tu órbita, o a menos de la mitad. La ley sigue escalando, pero un planeta más cercano comprueba mejor la estimación. Selecciona uno más cercano y toma de nuevo las dos lecturas.',
  // That agrees with scaling the nearest planet’s period by the law. The law gives the same number whichever planet you scale from, which is what your table showed. Compare it with your estimate.
  '1mozi0g':
    'Eso coincide con escalar el periodo del planeta más cercano con la ley. La ley da el mismo número desde cualquier planeta, que es lo que mostró tu tabla. Compáralo con tu estimación.',
  // That is the distance cubed, which is the square of the period. The law says P² = a³, so the period is the square root of that.
  '1vph0xh':
    'Eso es la distancia al cubo, que es el cuadrado del periodo. La ley dice que P² = a³, así que el periodo es la raíz cuadrada de eso.',
  // That is the square root of the distance. Cube the distance first, then take the square root of the result.
  '1av45nz':
    'Eso es la raíz cuadrada de la distancia. Primero eleva la distancia al cubo y luego saca la raíz cuadrada del resultado.',
  // That scales the period in proportion to the distance. The law says the period grows faster than the distance: as its power three halves.
  '1say3zy':
    'Eso escala el periodo en proporción a la distancia. La ley dice que el periodo crece más deprisa que la distancia: como la distancia elevada a tres medios.',
  // That does not agree with scaling the nearest planet’s period by the law. Check the power the distance is raised to, and the units: the period is in years.
  '1idgvvm':
    'Eso no coincide con escalar el periodo del planeta más cercano con la ley. Revisa la potencia a la que elevas la distancia y las unidades: el periodo está en años.',
  // # solar masses. That is TRAPPIST-1: the published value is 0.0898, one of the smallest stars known and barely above the limit for hydrogen fusion. You have weighed a star forty light years away from two numbers read off its planets. Try a different planet and you should get the same answer, because they all orbit the same mass.
  mm8o2p:
    '{0} masas solares. Esa es TRAPPIST-{1}: el valor publicado es {2}, una de las estrellas más pequeñas que se conocen y apenas por encima del límite para la fusión del hidrógeno. Has pesado una estrella a cuarenta años luz a partir de dos números leídos en sus planetas. Prueba con otro planeta y deberías obtener la misma respuesta, porque todos orbitan la misma masa.',
  // That works out to # solar masses, which is <strong>too high</strong>. Check that a and P came from the same planet.
  '10fco35':
    'Eso da {0} masas solares, que es <strong>demasiado alto</strong>. Comprueba que a y P vengan del mismo planeta.',
  // That works out to # solar masses, which is <strong>too high</strong>. The semi-major axis looks too large. Every orbit here is under 0.07 AU, so the value should start 0.0 something.
  '1fwl15u':
    'Eso da {0} masas solares, que es <strong>demasiado alto</strong>. El semieje mayor parece demasiado grande. Todas las órbitas de aquí son menores de {1} UA, así que el valor debería empezar por {2} algo.',
  // That works out to # solar masses, which is <strong>too high</strong>. The period looks too small for days. The readout gives days, and the shortest year in this system is about 1.5 of them.
  auhpri:
    'Eso da {0} masas solares, que es <strong>demasiado alto</strong>. El periodo parece demasiado pequeño para estar en días. La lectura da días, y el año más corto de este sistema dura unos {1} días.',
  // That works out to # solar masses, which is <strong>too high</strong>. The period looks too large for days. The longest year here is about 19 of them.
  lfnmx7:
    'Eso da {0} masas solares, que es <strong>demasiado alto</strong>. El periodo parece demasiado grande para estar en días. El año más largo de aquí dura unos {1} días.',
  // That works out to # solar masses, which is <strong>too high</strong>. Out by more than a factor of three, which usually means a and P were read from different planets.
  dgl8k0:
    'Eso da {0} masas solares, que es <strong>demasiado alto</strong>. Falla por más de un factor de tres, lo que suele significar que a y P se leyeron en planetas distintos.',
  // That works out to # solar masses, which is <strong>too low</strong>. Check that a and P came from the same planet.
  '1r09c51':
    'Eso da {0} masas solares, que es <strong>demasiado bajo</strong>. Comprueba que a y P vengan del mismo planeta.',
  // That works out to # solar masses, which is <strong>too low</strong>. The semi-major axis looks too large. Every orbit here is under 0.07 AU, so the value should start 0.0 something.
  euks7y:
    'Eso da {0} masas solares, que es <strong>demasiado bajo</strong>. El semieje mayor parece demasiado grande. Todas las órbitas de aquí son menores de {1} UA, así que el valor debería empezar por {2} algo.',
  // That works out to # solar masses, which is <strong>too low</strong>. The period looks too small for days. The readout gives days, and the shortest year in this system is about 1.5 of them.
  a0ikw2:
    'Eso da {0} masas solares, que es <strong>demasiado bajo</strong>. El periodo parece demasiado pequeño para estar en días. La lectura da días, y el año más corto de este sistema dura unos {1} días.',
  // That works out to # solar masses, which is <strong>too low</strong>. The period looks too large for days. The longest year here is about 19 of them.
  '1p3hjfj':
    'Eso da {0} masas solares, que es <strong>demasiado bajo</strong>. El periodo parece demasiado grande para estar en días. El año más largo de aquí dura unos {1} días.',
  // That works out to # solar masses, which is <strong>too low</strong>. Out by more than a factor of three, which usually means a and P were read from different planets.
  '1lon38':
    'Eso da {0} masas solares, que es <strong>demasiado bajo</strong>. Falla por más de un factor de tres, lo que suele significar que a y P se leyeron en planetas distintos.',
};
