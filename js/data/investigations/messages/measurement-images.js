// Spanish for what the checks of js/data/investigations/measurement-images.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  '1b9pq95':
    'La estrella se desplazó {0} mas en {1} años: {2} segundos de arco por año si todo fuera movimiento. El resultado lleva su etiqueta: un desplazamiento bajo un supuesto de movimiento fijo, no un paralaje, así que no hay en él ninguna distancia.',
  cex09p:
    'Elige el desplazamiento entre dos épocas con {0} épocas y lee después «Tamaño del desplazamiento» y «Velocidad si todo fuera movimiento».',
  wijwbt:
    'Un chi cuadrado de {0} con {1} grados de libertad: cada posición se aparta de la recta en unas ocho de sus propias barras de error, mientras que una recta que describiera la estrella se apartaría en una, más o menos. La herramienta dice que los residuos no son coherentes con los errores, y la recta se rechaza como descripción.',
  '1eqgi27':
    'Elige el movimiento propio con {0} épocas y lee después «Chi cuadrado del ajuste» y «Grados de libertad».',
  '1oow1og':
    'Un paralaje de {0} ± {1} mas es una distancia de unos {2} pársecs, y los residuos ya son coherentes con los errores (chi cuadrado {3} con {4} grados de libertad). Un modelo con el lazo describe la estrella; uno sin él no la describía.',
  es6c4u:
    'Elige paralaje y movimiento con {0} épocas y lee después «Paralaje, relativo», su incertidumbre y «Distancia, {1} sobre el paralaje».',
  '1smu97a':
    'Ocho épocas dan {0} ± {1} mas, frente a {2} ± {3} con las catorce: casi el mismo paralaje con una barra más ancha. Siete épocas cubren {4} de un año y se rechazan; ocho cubren {5} años. Un rechazo es un resultado, no un fallo.',
  '9r5re4':
    'El panel dio también un paralaje con un recuento menor. Baja «Épocas usadas» de una en una y anota el recuento más bajo con el que todavía da un número.',
  '119jxfi':
    'El panel no da ningún paralaje con ese recuento. Sube «Épocas usadas» hasta que cambie el estado y anota el primer recuento que da un número.',
  b9a041:
    'Lee «Paralaje, relativo» con el recuento que anotaste, con paralaje y movimiento ajustados.',
  '1ibzygy':
    'Un chi cuadrado de {0} con {1} grados de libertad: cada posición se aparta del círculo en unas dieciséis de sus propias barras de error. El panel rechaza el ajuste y no da ninguna órbita.',
  '1tvx17k':
    'Pon «Modelo de órbita» en circular con {0} épocas y lee después el chi cuadrado en el rechazo del panel.',
  '1oiarpa':
    'El período se mantiene en {0}, {1} y {2} años mientras su incertidumbre baja de {3} a {4} y a {5}: más órbita no mueve el período, lo estrecha. Doce épocas cubren {6} de un período, el primer recuento que cubre más de uno; con menos de ocho épocas el panel no da ninguna órbita.',
  '1wwrcxr':
    'Elige la órbita elíptica, pon «Épocas usadas» en {0}, {1} y {2} por turno, y toma «Período» e «Incertidumbre del período» con cada recuento.',
  ljcqgr:
    'Las dos estrellas juntas pesan unas {0} masas solares, entre {1} y {2} al {3} por ciento. El intervalo es asimétrico y ancho, porque la masa va como el cubo de la distancia y el paralaje se conoce con un {4} por ciento de incertidumbre.',
  '1je0ydy':
    'Pon «Paralaje» en {0} mas y toma de nuevo «Paralaje usado» y «Suma de masas».',
  '4c59m6':
    'Usa la órbita elíptica con {0} épocas y el paralaje en {1} mas, y toma el semieje mayor, el período, el paralaje y la suma de masas.',
  '1ce5xs0':
    'Treinta fuentes y ninguna con marca. Que sean todas las estrellas es algo que la lista no puede decir: contiene lo que sobresalió del ruido y no dice nada de lo que no sobresalió. Aquí se conoce la verdad y el paso siguiente la mira; en un cuadro real nunca se conoce.',
  '644gar':
    'Pon «Umbral» en {0} σ y lee «Fuentes listadas» y «Fuentes con una marca».',
  '1ive01x':
    'Cuarenta y cuatro fuentes, siete de ellas ruido. El umbral compró siete estrellas más, {0} de las {1} que figuran ahora en la lista, y costó siete lugares que son solo ruido que lo cruzó. A {2} sigmas la lista tiene {3} fuentes y {4} son ruido.',
  '1xmr5qh':
    'Pon «Umbral» en {0} σ, cambia «Estrellas colocadas» a mostradas y toma después «Fuentes listadas» y «Fuentes que no son una estrella colocada».',
  r6t3w4:
    'Seis estrellas dan un ancho de {0} ± {1} píxeles, y un modelo gaussiano y uno de Moffat coinciden en él. Es el ancho de las estrellas en este cuadro y en ningún otro: otra noche u otro enfoque darían uno distinto.',
  mw70r7:
    'Pon «Umbral» en {0} σ con la verdad oculta y lee «Estrellas usadas para el ancho» y «Ancho de las estrellas».',
  cczgn2:
    'Se hallaron todas las {0} más brillantes, y {1} de {2} en el intervalo de magnitud de {3} a {4}: el {5} por ciento, con un intervalo del {6} por ciento de {7} a {8}. Una proporción sobre unas pocas decenas de estrellas añadidas es una fracción medida, y lleva la incertidumbre binomial de esas pocas.',
  '17e2x3y':
    'Usa el umbral de {0} σ y el ancho de {1} px, y lee las proporciones de los dos intervalos («Magnitud {2} a {3}» y «Magnitud {4} a {5}»).',
  ywszsk:
    'La mitad se halla en la magnitud {0} (los extremos del intervalo cruzan en {1} y {2}) y nueve de cada diez en {3}. El detector pasa de hallar casi siempre una estrella a dejar escapar una de cada dos en menos de media magnitud.',
  '1a9eodx':
    'Usa el umbral de {0} σ y el ancho de {1} px, y lee «Magnitud con el {2} por ciento hallado» y «Magnitud con el {3} por ciento hallado».',
};
