// Spanish for what the checks of js/data/investigations/planets-sequence.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  '9qsmfa':
    'Ío {0} días, Europa {1} y Ganímedes {2}, cada uno con una incertidumbre de unas pocas partes en diez mil de día. Son los periodos que muestran las imágenes, vistos desde la Tierra, y algo más cortos que las órbitas verdaderas de las lunas porque el propio Júpiter avanza.',
  fjlwle:
    'Elige cada luna por turno ({0}, {1}, {2}) con el muestreo diseñado ({3}), y luego toma su periodo.',
  '7rg3et':
    '{0} y {1}: cada uno dentro de aproximadamente medio por ciento de {2}, y no igual a él. Un cociente de números enteros pequeños es un indicio de que dos órbitas podrían estar enlazadas; un desajuste tan pequeño es también lo que mostrarían por casualidad muchos pares sin relación, así que el cociente no puede decidir.',
  '1cwulr':
    'Divide los periodos de la lista, con tres decimales: el de Europa entre el de Ío, y el de Ganímedes entre el de Europa. Si los periodos parecen mal, vuelve atrás y toma Ío, Europa y Ganímedes con el Muestreo en {0}.',
  '1dy7y3e':
    'El periodo de Ío da {0} días con el muestreo de una vez por noche, y su incertidumbre parece tan pequeña como siempre. Una luna que da una vuelta en menos de dos días no se puede seguir con imágenes separadas un día: el ajuste cae en un alias. La combinación queda entonces lejos de cero por el muestreo, no por las lunas. Pon el Muestreo en {1} y vuelve a tomar las seis lecturas.',
  k8ouuy:
    'Tu combinación es de {0} grados por día, con una incertidumbre de {1}, frente a movimientos de {2}, {3} y {4} grados por día. Los cuatro decimales de cada periodo importan: redondeados a tres darían {5}.',
  outgfa:
    'Una lectura se tomó con otra luna seleccionada: Ío es {0}, Europa {1}, Ganímedes {2}. Toma el periodo y su incertidumbre de Ío, Europa y Ganímedes por turno (Luna {3}, {4}, {5}), todos con el mismo muestreo.',
  '1l45yp3':
    'Toma el periodo y su incertidumbre de Ío, Europa y Ganímedes por turno (Luna {0}, {1}, {2}), todos con el mismo muestreo.',
  '1xiy8a2':
    '{0} días, y un cociente de {1}: no el {2} de la cadena, ni {3}/{4}. Calisto no está enlazada con las otras tres, y la misma aritmética que sostiene la cadena de tres lo dice.',
  kf3l8w:
    'Elige la Luna {0} con el muestreo diseñado, y luego toma su periodo.',
  ejctwe:
    'La Tierra {0} UA, Júpiter {1} y Neptuno {2}. Neptuno está treinta veces más lejos del Sol que la Tierra, y por eso ninguna vista única muestra a la vez los planetas interiores y los exteriores a un tamaño útil.',
  y7jktp:
    'Cada casilla toma la distancia del planeta que nombra. Selecciona ese planeta y pulsa Tomar la lectura; si Neptuno no está en pantalla, aleja la vista.',
  izw2n9:
    '{0} horas. La misma aritmética da para la Tierra {1} minutos y para Júpiter {2} minutos; una orden por radio a una nave en Neptuno y su respuesta tardarían más de ocho horas.',
  '1b842uo':
    'El tiempo de la luz es la distancia en unidades astronómicas por {0} segundos, dividido entre {1} segundos por hora.',
  '2l9vm6': 'Una canica tiene un tamaño mayor que cero.',
  pnsekk:
    'Neptuno queda a {0} metros del Sol, {1} kilómetros, en una maqueta cuya Tierra mide {2} centímetros de ancho. Son las mismas {3} Tierras sea cual sea la canica: si la reduces a la mitad, cada distancia se reduce a la mitad. El Sol mide {4} Tierras de ancho y está a {5} Tierras de la Tierra, así que una maqueta con planetas visibles no puede ser pequeña.',
  '1ouv8hu':
    'Esa es la distancia en kilómetros: esta casilla está en metros. Multiplica por {0}.',
  '1656bnn':
    'Multiplica la longitud de una unidad astronómica en tu maqueta por la distancia de Neptuno en unidades astronómicas.',
  '1ei690b':
    '{0} UA y {1} UA: los dos extremos de la órbita, con un cociente de {2} entre ellos. Un cometa pasa la mayor parte del tiempo cerca del extremo lejano.',
  '193wvqc':
    'Selecciona un cometa y toma las dos distancias de él: «Mínima distancia al Sol» y «Máxima distancia al Sol».',
  k2x3fn:
    'La temperatura es {0} K dividido entre la raíz cuadrada de la distancia en unidades astronómicas: usa la aproximación mínima para la primera casilla y la distancia máxima para la segunda.',
  qrrfoo:
    '{0} K en la aproximación mínima y {1} K en el extremo lejano: un factor de {2}, la raíz cuadrada del cociente de las distancias. El hielo de agua pasa a gas con facilidad a partir de unos {3} K, que un núcleo desnudo alcanza a unas {4} UA, donde el sandbox empieza a dibujar colas. El extremo cercano de este cometa está por encima, así que puede echar cola allí.',
  iwt9tt:
    '{0} K en la aproximación mínima y {1} K en el extremo lejano: un factor de {2}, la raíz cuadrada del cociente de las distancias. El hielo de agua pasa a gas con facilidad a partir de unos {3} K, que un núcleo desnudo alcanza a unas {4} UA, donde el sandbox empieza a dibujar colas. El extremo cercano de este cometa está por debajo, así que según esta estimación se queda helado en los dos extremos.',
  gpwsxh:
    'Divide {0} K entre la raíz cuadrada de {1}, la aproximación mínima real en unidades astronómicas.',
  '1ftuncx':
    'Unos {0} K, frente a unos {1} K a las {2} UA del sandbox: la estimación no puede valer tan cerca, porque el núcleo pierde su hielo, y luego a sí mismo, mucho antes de poder calentarse tanto. El ISON real no sobrevivió a su paso.',
};
