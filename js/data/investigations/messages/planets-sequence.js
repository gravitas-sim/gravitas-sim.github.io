// Spanish for what the checks of js/data/investigations/planets-sequence.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // Io 1.7682 days, Europa 3.5480 and Ganymede 7.1413, each with an uncertainty of a few parts in ten thousand of a day. These are the periods the frames show, from Earth, and a little shorter than the moons’ true orbits because Jupiter itself moves along.
  '9qsmfa':
    'Ío {0} días, Europa {1} y Ganímedes {2}, cada uno con una incertidumbre de unas pocas partes en diez mil de día. Son los periodos que muestran las imágenes, vistos desde la Tierra, y algo más cortos que las órbitas verdaderas de las lunas porque el propio Júpiter avanza.',
  // Choose each moon in turn (1, 2, 3) with the designed sampling (1), then take its period.
  fjlwle:
    'Elige cada luna por turno ({0}, {1}, {2}) con el muestreo diseñado ({3}), y luego toma su periodo.',
  // 2.007 and 2.013: each within about a half of one percent of 2, and not equal to it. A ratio of small whole numbers is a hint that two orbits might be locked together; a mismatch this small is also what many unrelated pairs would show by accident, so the ratio cannot decide.
  '7rg3et':
    '{0} y {1}: cada uno dentro de aproximadamente medio por ciento de {2}, y no igual a él. Un cociente de números enteros pequeños es un indicio de que dos órbitas podrían estar enlazadas; un desajuste tan pequeño es también lo que mostrarían por casualidad muchos pares sin relación, así que el cociente no puede decidir.',
  // Divide the periods listed, to three decimals: Europa’s by Io’s, and Ganymede’s by Europa’s. If the periods look wrong, go back and take Io, Europa and Ganymede with Sampling at 1.
  '1cwulr':
    'Divide los periodos de la lista, con tres decimales: el de Europa entre el de Ío, y el de Ganímedes entre el de Europa. Si los periodos parecen mal, vuelve atrás y toma Ío, Europa y Ganímedes con el Muestreo en {0}.',
  // Io’s period reads 2.30 days with the once-a-night sampling, and its uncertainty looks as small as ever. A moon that goes round in under two days cannot be followed by frames a day apart: the fit lands on an alias. The combination is then far from zero because of the sampling, not the moons. Set Sampling to 1 and take the six readings again.
  '1dy7y3e':
    'El periodo de Ío da {0} días con el muestreo de una vez por noche, y su incertidumbre parece tan pequeña como siempre. Una luna que da una vuelta en menos de dos días no se puede seguir con imágenes separadas un día: el ajuste cae en un alias. La combinación queda entonces lejos de cero por el muestreo, no por las lunas. Pon el Muestreo en {1} y vuelve a tomar las seis lecturas.',
  // Your combination is # degrees a day, with an uncertainty of #, against motions of 204, 101 and 50 degrees a day. The four decimals of each period matter: rounded to three they would give 0.05.
  k8ouuy:
    'Tu combinación es de {0} grados por día, con una incertidumbre de {1}, frente a movimientos de {2}, {3} y {4} grados por día. Los cuatro decimales de cada periodo importan: redondeados a tres darían {5}.',
  // A reading was taken with another moon selected: Io is 1, Europa 2, Ganymede 3. Take the period and its uncertainty for Io, Europa and Ganymede in turn (Moon 1, 2, 3), all with the same sampling.
  outgfa:
    'Una lectura se tomó con otra luna seleccionada: Ío es {0}, Europa {1}, Ganímedes {2}. Toma el periodo y su incertidumbre de Ío, Europa y Ganímedes por turno (Luna {3}, {4}, {5}), todos con el mismo muestreo.',
  // Take the period and its uncertainty for Io, Europa and Ganymede in turn (Moon 1, 2, 3), all with the same sampling.
  '1l45yp3':
    'Toma el periodo y su incertidumbre de Ío, Europa y Ganímedes por turno (Luna {0}, {1}, {2}), todos con el mismo muestreo.',
  // 16.62 days, and a ratio of 2.33: not the 2 of the chain, nor 5/2. Callisto is not locked to the other three, and the same arithmetic that supports the chain of three says so.
  '1xiy8a2':
    '{0} días, y un cociente de {1}: no el {2} de la cadena, ni {3}/{4}. Calisto no está enlazada con las otras tres, y la misma aritmética que sostiene la cadena de tres lo dice.',
  // Choose moon 4 with the designed sampling, then take its period.
  kf3l8w:
    'Elige la Luna {0} con el muestreo diseñado, y luego toma su periodo.',
  // Earth 1.00 AU, Jupiter 5.20 and Neptune 30.07. Neptune is thirty times as far from the Sun as the Earth is, which is why no single view shows the inner and the outer planets at a useful size at once.
  ejctwe:
    'La Tierra {0} UA, Júpiter {1} y Neptuno {2}. Neptuno está treinta veces más lejos del Sol que la Tierra, y por eso ninguna vista única muestra a la vez los planetas interiores y los exteriores a un tamaño útil.',
  // Each box takes the distance of the planet it names. Select that planet and press Take reading; if Neptune is not on the screen, zoom out.
  y7jktp:
    'Cada casilla toma la distancia del planeta que nombra. Selecciona ese planeta y pulsa Tomar la lectura; si Neptuno no está en pantalla, aleja la vista.',
  // 4.17 hours. The same arithmetic gives Earth 8.3 minutes and Jupiter 43 minutes; a radio command to a spacecraft at Neptune and its reply would take more than eight hours.
  izw2n9:
    '{0} horas. La misma aritmética da para la Tierra {1} minutos y para Júpiter {2} minutos; una orden por radio a una nave en Neptuno y su respuesta tardarían más de ocho horas.',
  // The light time is the distance in astronomical units times 499 seconds, divided by 3,600 seconds an hour.
  '1b842uo':
    'El tiempo de la luz es la distancia en unidades astronómicas por {0} segundos, dividido entre {1} segundos por hora.',
  // A marble has a size above zero.
  '2l9vm6': 'Una canica tiene un tamaño mayor que cero.',
  // Neptune falls # meters from the Sun, # kilometers, in a model whose Earth is # centimeters across. That is the same 353,000 Earths whatever the marble: halve it and every distance halves. The Sun is 109 Earths across, 11,741 Earths from the Earth, so a model with visible planets cannot be small.
  pnsekk:
    'Neptuno queda a {0} metros del Sol, {1} kilómetros, en una maqueta cuya Tierra mide {2} centímetros de ancho. Son las mismas {3} Tierras sea cual sea la canica: si la reduces a la mitad, cada distancia se reduce a la mitad. El Sol mide {4} Tierras de ancho y está a {5} Tierras de la Tierra, así que una maqueta con planetas visibles no puede ser pequeña.',
  // That is the distance in kilometers: this box is in meters. Multiply by 1,000.
  '1ouv8hu':
    'Esa es la distancia en kilómetros: esta casilla está en metros. Multiplica por {0}.',
  // Multiply the length of one astronomical unit in your model by Neptune’s distance in astronomical units.
  '1656bnn':
    'Multiplica la longitud de una unidad astronómica en tu maqueta por la distancia de Neptuno en unidades astronómicas.',
  // # AU and # AU: the orbit’s two ends, a ratio of # between them. A comet spends most of its time near the far end.
  '1ei690b':
    '{0} UA y {1} UA: los dos extremos de la órbita, con un cociente de {2} entre ellos. Un cometa pasa la mayor parte del tiempo cerca del extremo lejano.',
  // Select one comet and take both distances from it: “Closest approach to the Sun” and “Furthest distance from the Sun”.
  '193wvqc':
    'Selecciona un cometa y toma las dos distancias de él: «Mínima distancia al Sol» y «Máxima distancia al Sol».',
  // The temperature is 275.5 K divided by the square root of the distance in astronomical units: use the closest approach for the first box and the furthest distance for the second.
  k2x3fn:
    'La temperatura es {0} K dividido entre la raíz cuadrada de la distancia en unidades astronómicas: usa la aproximación mínima para la primera casilla y la distancia máxima para la segunda.',
  // # K at closest approach and # K at the far end: a factor of #, the square root of the ratio of distances. Water ice turns to gas readily from about 160 K, which a bare nucleus reaches at about 3 AU, where the sandbox starts to draw tails. This comet’s near end is above it, so it can grow a tail there.
  qrrfoo:
    '{0} K en la aproximación mínima y {1} K en el extremo lejano: un factor de {2}, la raíz cuadrada del cociente de las distancias. El hielo de agua pasa a gas con facilidad a partir de unos {3} K, que un núcleo desnudo alcanza a unas {4} UA, donde el sandbox empieza a dibujar colas. El extremo cercano de este cometa está por encima, así que puede echar cola allí.',
  // # K at closest approach and # K at the far end: a factor of #, the square root of the ratio of distances. Water ice turns to gas readily from about 160 K, which a bare nucleus reaches at about 3 AU, where the sandbox starts to draw tails. This comet’s near end is below it, so by this estimate it stays frozen at both ends.
  iwt9tt:
    '{0} K en la aproximación mínima y {1} K en el extremo lejano: un factor de {2}, la raíz cuadrada del cociente de las distancias. El hielo de agua pasa a gas con facilidad a partir de unos {3} K, que un núcleo desnudo alcanza a unas {4} UA, donde el sandbox empieza a dibujar colas. El extremo cercano de este cometa está por debajo, así que según esta estimación se queda helado en los dos extremos.',
  // Divide 275.5 K by the square root of 0.012, the real closest approach in astronomical units.
  gpwsxh:
    'Divide {0} K entre la raíz cuadrada de {1}, la aproximación mínima real en unidades astronómicas.',
  // About 2,500 K, against about 620 K at the sandbox’s 0.2 AU: the estimate cannot hold that close, because the nucleus loses its ice, and then itself, long before it could warm that far. The real ISON did not survive its pass.
  '1ftuncx':
    'Unos {0} K, frente a unos {1} K a las {2} UA del sandbox: la estimación no puede valer tan cerca, porque el núcleo pierde su hielo, y luego a sí mismo, mucho antes de poder calentarse tanto. El ISON real no sobrevivió a su paso.',
};
