// La investigación de Júpiter (Prompt 193) - español, paso a paso con ../satellite-sequence.js (D-R10-74).
// Sin lectura por una persona que lea español con fluidez; los mensajes que calculan los validadores están en español, en ../messages/satellite-sequence.js y ../messages/depth/satellite-sequence.js, y la lección los carga.

// La investigación de Júpiter (Prompt 193): paso a paso con el inglés.
export const WEIGHING_JUPITER = {
  title: 'Pesar Júpiter con sus lunas',
  subtitle:
    'Cuatro lunas, un ritmo de observación que puede medirlas y la tercera ley de Kepler',
  objectives: [
    'Identificar las cuatro lunas galileanas noche tras noche, con las efemérides como comprobación, y leer a qué distancia de Júpiter está cada una',
    'Hallar el periodo y el radio de órbita de una luna a partir de una sinusoide ajustada a sus distancias en el tiempo',
    'Decir por qué una imagen por noche no puede dar el periodo de Ío, y qué muestreo sí puede',
    'Convertir un periodo y un radio en la masa de Júpiter con la tercera ley de Kepler, y decir qué incluye la incertidumbre',
  ],
  steps: {
    'a-sequence-of-frames': {
      title: 'Júpiter y cuatro puntos de luz',
      body: 'Con unos prismáticos, Júpiter tiene cuatro pequeñas compañeras en línea: Ío, Europa, Ganímedes y Calisto, las lunas que vio Galileo en enero de 1610. Esta investigación las mide. Las imágenes de aquí son <strong>sintéticas</strong>: no se observó ninguna imagen de Júpiter para esta investigación. Cada una se hizo con las posiciones reales de las lunas en las noches del 20 de noviembre al 30 de diciembre de 2025 (JPL Horizons, efemérides de satélites JUP365), y luego se le dio el disco de Júpiter, el brillo de las lunas, desenfoque atmosférico y ruido del detector. Para una imagen real de las lunas, mira la página de lunas de Júpiter de la NASA, science.nasa.gov/jupiter/moons.\n\nEl este está a la derecha y el ecuador de Júpiter es horizontal. Hay 51 imágenes: tres noches largas de imágenes horarias, del 5 al 7 de diciembre, y una imagen por noche, a las 08:00 UT, en las demás. Activa la superposición para ver dónde sitúan las efemérides cada luna: es la comprobación de quién es quién.',
    },
    'which-moon-is-farthest': {
      title: '¿Quién es quién?',
      body: 'La imagen 13 es la noche del 4 de diciembre. Cuatro lunas están en línea, con la superposición activa: I, E, G y C.',
      prompt: 'En la imagen 13, ¿qué luna está más lejos de Júpiter?',
      options: ['Ío', 'Europa', 'Ganímedes', 'Calisto'],
      misconceptions: [
        {
          say: 'Ganímedes es la más brillante y la mayor, pero el brillo no dice a qué distancia está. Lee la distancia de cada luna a Júpiter en la lectura.',
        },
      ],
      hints: [
        'La lectura da la distancia de cada luna al este o al oeste de Júpiter.',
      ],
      because:
        'Calisto, a 26,3 radios de Júpiter al este. La superposición y las posiciones medidas coinciden: cuanto más lejos orbita una luna, más lejos puede estar de Júpiter, y Calisto es la más externa.',
    },
    'how-fast-does-ganymede-move': {
      title: '¿Cuánto se mueve una luna en dos horas?',
      body: 'Las imágenes 14 a 34 son horarias, en tres noches. Pon la imagen en <strong>14</strong> (06:00 UT del 5 de diciembre) y lee a qué distancia de Júpiter está Ganímedes, en radios de Júpiter. Luego pon la imagen en <strong>16</strong>, dos horas después, y léela otra vez. Escribe la primera distancia y cuánto se movió en las dos horas.',
      fields: [
        { label: 'Distancia de Ganímedes a Júpiter en la imagen 14' },
        { label: 'Cuánto se movió entre la imagen 14 y la imagen 16' },
      ],
    },
    'io-period-and-radius': {
      title: 'El periodo de Ío y su distancia',
      body: 'Cada imagen da una distancia medida para cada luna. El instrumento las ha reunido: la distancia de Ío a Júpiter frente al tiempo, con la sinusoide que mejor se ajusta. Deja el muestreo en <strong>1</strong>, la secuencia diseñada, y lee el <strong>periodo</strong> de Ío en días y su <strong>amplitud</strong> en radios de Júpiter. La amplitud es la mayor distancia de Ío a Júpiter, que para una órbita circular vista de canto es el radio de la órbita.',
      fields: [
        { label: 'Periodo de Ío' },
        { label: 'Radio de la órbita de Ío' },
      ],
    },
    'once-a-night': {
      title: '¿Y si tuvieras una imagen por noche?',
      body: 'La mayoría de quienes observan Júpiter toman una imagen por noche, a la misma hora. Ío da la vuelta en 1,77 días. Toma solo las 30 imágenes de una por noche y pide el periodo de Ío.',
      prompt:
        'El periodo hallado para Ío con imágenes de una por noche sería&hellip;',
      options: [
        'unos 1,77 días, el verdadero',
        'unos 0,9 días, la mitad del verdadero',
        'unos 2,3 días',
        'ningún periodo: los puntos se dispersarían',
      ],
      hints: [
        'Calcula qué fracción de su órbita completa Ío entre la imagen de una noche y la de la siguiente. ¿Qué movimiento parecen darle solo las imágenes?',
      ],
      because:
        'Unos 2,3 días. Una imagen cada día ve la luna a 0,565 vueltas al día como si diera 1 − 0,565 = 0,435 vueltas al día, un periodo de 2,30 días, y nada en las imágenes dice cuál es el correcto. El paso siguiente lo muestra.',
    },
    'try-once-a-night': {
      title: 'Ío con una imagen por noche',
      body: 'Pon el muestreo en <strong>0</strong>: una vez por noche, con los periodos buscados mayores de 2 días. Lee el periodo de Ío.',
      fields: [{ label: 'Periodo de Ío con imágenes de una por noche' }],
    },
    'what-once-a-night-gave': {
      title: 'Lo que dio una imagen por noche',
      compare:
        'Pon el periodo que leíste con las imágenes de una por noche junto al que predijiste, y junto a los 1,77 días de las imágenes horarias.',
      body: 'Entre la imagen de una noche y la de la siguiente, Ío da 0,565 de una órbita. Imágenes separadas un día no pueden distinguir eso de que Ío gire en sentido contrario 1 &minus; 0,565 = 0,435 de una órbita al día, que es un periodo de 2,30 días, el que halló el ajuste. El ajuste es limpio, y un ajuste limpio no comprueba que el periodo sea el de Ío: nada en estas imágenes dice cuál es el correcto. Europa, Ganímedes y Calisto tardan más de dos días en dar la vuelta, así que el mismo muestreo acierta con sus periodos. Solo las imágenes horarias, que ven moverse a Ío dentro de una noche, distinguen el alias de la luna.',
    },
    'what-you-worked-out': {
      title: 'Lo que has deducido',
      body: 'Identificaste las lunas con las efemérides como comprobación, viste a Ganímedes moverse 0,9 radios de Júpiter en dos horas y ajustaste Ío: 1,77 días a 5,9 radios de Júpiter. Y viste por qué importa el ritmo de observación: muestreado una vez por noche, Ío da una respuesta limpia, 2,3 días, que es falsa. Las noches horarias son lo que hace medible a Ío. Las imágenes eran sintéticas, hechas con las posiciones reales de las lunas; una noche real añadiría nubes, deriva y píxeles malos. Los pasos más profundos pesan Júpiter con estos periodos y radios.',
    },
  },
};

export const TIDES_THAT_MOVE_THE_MOON = {
  title: 'Mareas que mueven la Luna',
  question:
    '¿Por qué se aleja la Luna de la Tierra, y explica la misma marea todo el pasado de la Luna?',
  medium: { name: 'el modelo de marea' },
  subtitle:
    'El alejamiento de la Luna, el día que se alarga y el modelo que falla al correrlo hacia atrás',
  objectives: [
    'Decir por qué la Luna se aleja y el día se alarga, como un solo proceso',
    'Hallar la Q con la que un modelo de marea da el alejamiento medido de la Luna, y comparar el día que da',
    'Correr el modelo hacia delante y hacia atrás y hallar dónde se detiene',
    'Decir qué supone el modelo y qué dice de él su fallo hacia atrás',
  ],
  steps: {
    'the-bulge-ahead': {
      title: 'Un abultamiento que va por delante',
      body: '¿Por qué se aleja la Luna de la Tierra, y explica la misma marea todo el pasado de la Luna? Ajustarás el único número libre del modelo de marea al alejamiento medido de la Luna y lo correrás mil millones de años en cada sentido.\n\nLa Luna levanta un abultamiento en la Tierra, y como la Tierra gira más rápido de lo que la Luna orbita, el abultamiento se adelanta un poco a la línea hacia la Luna. Tira de la Luna hacia delante, así que la Luna gana energía y se aleja, y la Luna tira de él hacia atrás, así que el giro de la Tierra se frena. La tabla de abajo es la forma cerrada del modelo, no una simulación.',
    },
    'match-the-recession': {
      title: 'Elige la Q que ajusta a la Luna',
      body: 'La telemetría láser lunar, luz que rebota en los espejos que las tripulaciones Apolo dejaron en la Luna, mide que la Luna se aleja 3,82 &plusmn; 0,07 cm por año. El modelo tiene un solo número que puedes elegir, <em>Q</em>, cuán poca energía pierde la marea. Deja k2 en 0,30 y el tiempo en 0, y cambia <em>Q</em> hasta que la fila <strong>Alejamiento de la Luna ahora</strong> quede lo más cerca posible de esa medida. Anota la <em>Q</em> que elegiste, y toma el <strong>alargamiento del día</strong> que da esa misma <em>Q</em>, en milisegundos por siglo.',
      fields: [
        { label: 'La Q que coincide con el alejamiento medido', want: '12' },
        { label: 'El alargamiento del día (ms por siglo)', want: '2,05' },
      ],
    },
    'forward-predict': {
      title: 'Dentro de mil millones de años',
      body: 'La Luna está hoy a unos 60 radios terrestres. Usa el modelo que acabas de ajustar al alejamiento medido.',
      prompt: 'Dentro de mil millones de años la Luna estará a unos&hellip;',
      options: [
        '60 radios terrestres: casi no se mueve',
        '65 radios terrestres',
        '80 radios terrestres',
        '100 radios terrestres',
      ],
      hints: [
        'Parte del ritmo que ajustaste y pregúntate de qué depende ese ritmo además de Q.',
      ],
      because:
        'El modelo pone a la Luna a 414,6 mil km dentro de mil millones de años, unos 65 radios terrestres: el ritmo de 3,75 cm por año baja al alejarse la Luna, así que gana menos que los 37 500 km de un ritmo constante.',
    },
    'forward-one-billion': {
      title: 'Mil millones de años adelante',
      body: 'Deja k2 en 0,30 y <em>Q</em> en el valor que hallaste. Pon el tiempo en <strong>1</strong> mil millones de años y lee la distancia de la Luna en miles de km y la duración del día en horas.',
      fields: [
        { label: 'La distancia de la Luna (miles de km)', want: '414,6' },
        { label: 'El día', want: '29,5' },
      ],
    },
    'the-model-run-backward': {
      title: 'Córrelo hacia atrás',
      body: 'Corre hacia atrás el mismo modelo. Pon el tiempo en <strong>&minus;2</strong> mil millones de años. El modelo no puede ir tan atrás. Lee hace cuántos miles de millones de años la órbita habría llegado a la superficie de la Tierra.',
      fields: [
        { label: 'Contacto, hace miles de millones de años', want: '1,58' },
      ],
    },
    'what-the-model-leaves-out': {
      title: 'Lo que has deducido',
      body: 'Corrido hacia atrás, el modelo que coincide con el presente pone a la Luna en contacto con la Tierra dentro de la edad del sistema solar, y eso no ocurrió. Así que <em>Q</em> no fue constante: en una historia real cambió con los océanos y los continentes, que fijan cuánta energía pierde la marea. Un [[parameter|parámetro]] que ajusta el presente no es una ley.',
    },
  },
};

export const IOS_FIRE = {
  title: 'El fuego de Ío',
  question:
    '¿De dónde viene el calor de Ío, y qué nos dice sobre el interior de Ío?',
  medium: { name: 'el instrumento de calentamiento de marea' },
  subtitle:
    'El calentamiento de marea como energía por órbita, acotado por lo que nadie sabe del interior de Ío',
  picture: 'Júpiter y sus cuatro lunas grandes, Ío la más interior',
  objectives: [
    'Decir de dónde viene el calor de Ío y por qué necesita una órbita que no es del todo circular',
    'Predecir, y luego medir, cómo cambia el calentamiento cuando solo cambia la excentricidad',
    'Hallar dos interiores, un k2 y una Q, que den el calor de Ío',
    'Decir por qué la respuesta es una cota y no una predicción',
  ],
  steps: {
    'a-moon-that-melts': {
      title: 'El cuerpo más volcánico que conocemos',
      body: '¿De dónde viene el calor de Ío, y qué nos dice sobre el interior de Ío? Lo medirás en el instrumento de calentamiento de marea, tras predecirlo, y buscarás interiores que den ese calor.\n\nÍo es el cuerpo con más actividad volcánica del sistema solar, y el Sol no lo calienta. Júpiter levanta una marea en Ío, y como la órbita de Ío no es del todo circular la marea sube y baja una vez por órbita. La imagen de fondo de esta actividad es Júpiter con Ío, la más interior de sus cuatro lunas grandes, detenida.',
    },
    'double-predict': {
      title: 'Una órbita más excéntrica',
      body: 'La órbita de Ío se aparta de un círculo con una excentricidad de 0,0041, poca cosa. Imagina la misma luna, con el mismo interior, en una órbita que se aparta el doble.',
      prompt:
        'Si se duplicara la excentricidad de Ío, el calentamiento sería&hellip;',
      options: [
        'el doble',
        'cuatro veces mayor',
        'ocho veces mayor',
        'el mismo',
      ],
      hints: [
        'Piensa qué cambia la excentricidad en la marea de Ío antes de elegir.',
      ],
      because:
        'El calentamiento va como <em>e</em> al cuadrado, así que duplicar la excentricidad da cuatro veces el calor: la subida y bajada del abultamiento es proporcional a <em>e</em>, y también el rozamiento en ella, sean cuales sean k2 y <em>Q</em>.',
    },
    'heating-at-two-eccentricities': {
      title: 'El calentamiento con la excentricidad de Ío, y con el doble',
      body: 'Cambia una sola cosa y deja el resto: deja k2 y <em>Q</em> donde se abre el instrumento y mueve solo la <strong>[[eccentricity|Excentricidad]]</strong>. Ponla en el valor de Ío, 0,0041, y toma el <strong>Calentamiento</strong>. Luego ponla en el doble de ese valor y toma otra vez el Calentamiento. Cada lectura está en unidades de 10<sup>13</sup> W.',
      fields: [
        {
          label: 'Calentamiento con la excentricidad de Ío (10¹³ W)',
          want: '1,99',
        },
        {
          label: 'Calentamiento con el doble de esa excentricidad (10¹³ W)',
          want: '7,96',
        },
      ],
    },
    'what-doubling-did': {
      title: 'Tu predicción y tus lecturas',
      body: 'El calentamiento va como el cuadrado de la excentricidad: la subida y bajada del abultamiento es proporcional a <em>e</em> y el rozamiento en ella lo es otra vez, así que duplicar <em>e</em> multiplica el calor por cuatro, sean cuales sean k2 y <em>Q</em>. Tu predicción y tus dos lecturas están debajo.',
      compare:
        'Divide tu segunda lectura entre la primera: ese es el factor en que cambió el calentamiento al duplicar la excentricidad.',
    },
    'find-the-interiors': {
      title: 'Interiores que dan el calor',
      body: 'Ío irradia cerca de 1 &times; 10<sup>14</sup> W, y se observa entre las dos líneas trazadas en 0,6 y 1,6 &times; 10<sup>14</sup> W. Deja la excentricidad en 0,0041, la de Ío, y busca con k2 y <em>Q</em> un par que meta la fila <strong>Calentamiento</strong> dentro de ese intervalo observado, y anótalo. Luego halla un segundo par que también lo haga, con un k2 que difiera al menos en 0,2.',
      fields: [
        { label: 'Primer par: k2', want: '0,5' },
        { label: 'Primer par: Q', want: '30' },
        { label: 'Segundo par: k2', want: '1,0' },
        { label: 'Segundo par: Q', want: '60' },
      ],
    },
    'two-interiors-one-heat': {
      rubric:
        'Crédito completo por decir que el calentamiento depende de k2 y Q solo por su cociente, así que muchos pares distintos dan un calor dentro del intervalo observado; que el calor observado fija por tanto ese cociente solo dentro de un intervalo y no identifica el interior; y que una fórmula cuyas dos incógnitas se pueden elegir para ajustar la observación da una cota, un resultado compatible con el calor y no una predicción de él, mientras k2 o Q no se conozcan por otro camino. Crédito parcial por una o dos.',
      title: 'Dos interiores, una observación',
      body: 'Has hallado dos interiores, con k2 y <em>Q</em> distintos, cuyo calentamiento queda dentro del intervalo observado.',
      prompt:
        'En dos o tres frases: ¿por qué dos interiores distintos pueden dar los dos un calor dentro del intervalo observado, y qué significa eso para llamar predicción a la respuesta de la fórmula?',
      hints: [
        'Compara los dos pares que anotaste: ¿en qué se diferencian, y qué cumplen los dos?',
      ],
    },
    'what-heat-is': {
      title: 'Lo que has deducido',
      body: 'La órbita de Ío se habría vuelto circular hace mucho, y el calentamiento se habría detenido, si Europa y Ganímedes no siguieran tirando de ella en una [[resonance|resonancia]]. El calor fija solo k2 dividido entre <em>Q</em>, así que cualquier interior con el mismo cociente lo cumple: la fórmula da una cota, no una predicción. Lo que deja fuera es el propio interior, donde una capa parcialmente fundida cambia cómo se flexiona Ío. Una medida que dependa solo de k2 separaría las posibilidades, y los pasos más profundos preguntan cuál.',
    },
  },
};

// Los huecos del cinturón: paso a paso con el inglés (Prompt 198, parte 3).
export const THE_GAPS_IN_THE_BELT = {
  title: 'Los huecos del cinturón',
  subtitle:
    'Un histograma de 8 886 asteroides numerados, una línea base suave ajustada fuera de las ventanas de resonancia, y la profundidad de cada hueco con un intervalo',
  objectives: [
    'Decir de qué es un recuento el histograma de un catálogo de asteroides numerados, y de qué no lo es',
    'Medir la profundidad de un hueco contra una línea base suave ajustada fuera de las ventanas de resonancia, con un intervalo bootstrap',
    'Decir por qué un hueco es un vaciamiento y no un vacío, y por qué dos huecos tienen profundidades distintas',
    'Decir cuándo una ventana no se puede medir, y que otra ventana, otro corte u otra línea base es otra medición',
  ],
  steps: {
    'a-catalog-of-whats-found': {
      title: 'Un catálogo de lo que se encontró',
      body: 'El <strong>JPL Small-Body Database</strong> enumera todos los planetas menores que se han descubierto y han recibido un número. Esta investigación usa los 8 886 objetos numerados con magnitud absoluta <strong>H menor que 13</strong>, los grandes (consultado el 27 de octubre de 2026; crédito JPL, sin su aval). La figura los cuenta por <strong>semieje mayor</strong> a, el tamaño de la órbita, de 2,0 a 3,5 UA: el cinturón principal. Las líneas de trazos marcan las <strong>resonancias</strong> con Júpiter, donde un asteroide da un número entero de vueltas al Sol por cada número entero de vueltas de Júpiter: 4:1, 3:1, 5:2, 7:3 y 2:1. En cada una, el tirón de Júpiter vuelve al mismo punto de la órbita vuelta tras vuelta, y por eso son los lugares donde buscar un hueco; qué tan hondo es un hueco, si lo hay, es lo que mides. Es un catálogo de lo que se <em>encontró</em>, no de lo que hay; el paso siguiente pregunta qué te permite decir eso.',
    },
    'what-is-counted': {
      title: '¿Qué muestra el histograma?',
      body: 'Cada barra es un recuento de objetos del catálogo. El catálogo guarda los objetos que se encontraron y se numeraron, y el corte en H menor que 13 conserva los grandes. Su propia nota dice que, para el cinturón principal, el corte es más brillante que el límite de completitud de los descubrimientos, así que los huecos se ven con poco sesgo de descubrimiento, y que el cinturón exterior y los troyanos están menos completos que el interior con la misma H.',
      prompt: '¿Qué puedes decir a partir de la figura?',
      options: [
        'Dónde están los objetos grandes que se encontraron; describe el cinturón en la medida en que los objetos grandes se encuentran todos, lo que la nota dice que ocurre en el cinturón principal',
        'Cuántos asteroides hay y cómo se reparten',
        'Las órbitas de todos los asteroides de todos los tamaños',
        'Nada: un catálogo de descubrimientos no dice nada del cielo',
      ],
      misconceptions: [
        {
          say: 'El catálogo es un recuento de objetos encontrados y numerados, no de objetos que existen. Es un recuento de los grandes, y faltan los débiles.',
        },
        {
          say: 'El corte conserva solo los cuerpos brillantes (grandes); no dice nada de los pequeños, mucho más numerosos y en su mayoría no encontrados.',
        },
        {
          say: 'Una muestra seleccionada sigue siendo evidencia, de lo que selecciona. Lo que debes hacer es decir cuál es la selección, como hace la nota del catálogo.',
        },
      ],
      hints: [
        'Pregúntate qué tuvo que ocurrir para que un objeto estuviera en el catálogo.',
      ],
      because:
        'Es un histograma de lo que se encontró con H menor que 13, y describe el cinturón principal en la medida en que los cuerpos grandes se encuentran todos. Por eso esta investigación mide los huecos, que una selección casi completa en los cuerpos grandes muestra con poco sesgo de descubrimiento, y no cuenta cuerpos.',
    },
    'depletion-predict': {
      title: '¿Qué tan vacío está el hueco 3:1?',
      body: 'Se ajusta una curva suave a los recuentos fuera de cada ventana sombreada y se lleva a través de ellas: dice cuántos objetos grandes tendría una banda de 0,05 UA de ancho en la resonancia 3:1 si el cinturón fuera suave allí.',
      prompt:
        'De ese número, el catálogo encuentra en la ventana 3:1 cerca de&hellip;',
      options: [
        'uno de cada ocho, un vaciamiento cercano al 88 por ciento',
        'la mitad, un vaciamiento cercano al 50 por ciento',
        'nueve de cada diez, un vaciamiento cercano al 10 por ciento',
        'todo: un hueco solo se ve en una figura, no en los recuentos',
      ],
      hints: [
        'El hueco se ve claramente en las barras; pregúntate cuánto bajan, no si bajan.',
      ],
      because:
        'Cerca de uno de cada ocho, un vaciamiento cercano al 88 por ciento. Los dos pasos siguientes cuentan la ventana y le ponen un intervalo al vaciamiento.',
    },
    'count-the-gap': {
      title: 'Cuenta la ventana 3:1',
      body: 'La banda sombreada es la ventana 3:1, 0,025 UA a cada lado de a = 2,5013 UA. Lee cuántos objetos del catálogo <strong>hay</strong> en la ventana y cuántos <strong>espera</strong> allí la curva suave.',
      fields: [
        { label: 'Encontrados en la ventana' },
        { label: 'Esperados según la línea base' },
      ],
    },
    depletion: {
      title: 'El vaciamiento, y cuán seguro es',
      compare:
        'Pon tu estimación junto a tus dos recuentos: la fracción de lo esperado que contiene la ventana es lo encontrado entre lo esperado, y el vaciamiento que lees a continuación es uno menos esa fracción.',
      body: 'El <strong>vaciamiento</strong> es uno menos lo encontrado entre lo esperado. El intervalo sale de remuestrear 400 veces las filas del catálogo y reajustar la línea base cada vez, así que dice cuánto se movería la profundidad con otra muestra del mismo tipo de cinturón. Lee el vaciamiento y los dos extremos de su intervalo del 95 por ciento, en por ciento.',
      fields: [
        { label: 'El vaciamiento (por ciento)' },
        { label: 'Extremo bajo del intervalo del 95 por ciento (por ciento)' },
        { label: 'Extremo alto del intervalo del 95 por ciento (por ciento)' },
      ],
    },
    'not-empty': {
      title: '¿Está vacío el hueco?',
      body: 'La ventana 3:1 aún contiene 26 objetos del catálogo.',
      prompt: '¿Qué debería decirse?',
      options: [
        'Es un adelgazamiento, no un agujero: la ventana está muy vaciada y se encuentran algunos cuerpos en ella',
        'No es un hueco en absoluto: un hueco no contendría nada',
        'Los 26 deben ser errores del catálogo',
        'Júpiter barrió la ventana, así que esos 26 no son asteroides de verdad',
      ],
      misconceptions: [
        {
          say: 'Un hueco en un histograma es un vaciamiento frente a lo que dicen los vecinos que cabe esperar. Nada en los datos pide cero; lo que muestran es uno de cada ocho.',
        },
        {
          say: 'Los objetos están numerados, con órbitas de muchas observaciones. Llamar errores a los incómodos es una manera de hacer que una medición salga como querías.',
        },
        {
          say: 'Son asteroides, encontrados con un semieje mayor dentro de la ventana. Por qué hay algunos cuerpos allí es una pregunta para cálculos de órbitas, que un histograma no puede responder.',
        },
      ],
      hints: ['¿Qué número muestra el instrumento para el vaciamiento?'],
      because:
        'Un vaciamiento del 88 por ciento con un intervalo del 83 al 92 por ciento: un adelgazamiento fuerte, no un vacío. El recuento de un hueco es una medición con un número, y el número no es cero.',
    },
    'the-second-gap': {
      title: 'Un hueco menos profundo: 5:2',
      body: 'Elige la ventana 5:2, en a = 2,8246 UA. Lee cuántos objetos contiene y cuán vaciada está.',
      fields: [
        { label: 'Encontrados en la ventana' },
        { label: 'El vaciamiento (por ciento)' },
      ],
    },
    'what-you-worked-out': {
      title: 'Lo que has deducido',
      body: 'Un histograma de los 8 886 asteroides numerados con H menor que 13 muestra los huecos en las resonancias de Júpiter. Una curva suave ajustada fuera de las ventanas dice cuántos objetos tendría cada ventana, y el vaciamiento es cuánto cae el recuento por debajo de ella: 88,0 por ciento en 3:1 (intervalo de 82,9 a 92,4) y 63,3 en 5:2 (de 56,5 a 70,0). Un hueco es un vaciamiento, no un vacío, y el catálogo es lo que se encontró, no lo que hay. Los pasos más profundos cambian la ventana, el corte y la línea base, encuentran dos ventanas que el método no puede medir, y dicen qué dice y qué no dice un vaciamiento sobre Júpiter.',
    },
  },
};

// ¿Qué tan rápido gira?: paso a paso con el inglés (Prompt 198, parte 3).
export const HOW_FAST_DOES_IT_SPIN = {
  title: '¿Qué tan rápido gira?',
  subtitle:
    'Una curva de luz sintética, el periodo de rotación a partir de su periodograma, la amplitud, y lo que la amplitud acota de la forma',
  objectives: [
    'Leer el periodo de rotación de un asteroide en el pico más fuerte de un periodograma, y decir de qué es un piso su error',
    'Convertir la amplitud de una curva de luz en una cota inferior de la razón de ejes, y decir por qué solo es una cota',
    'Decir qué puede ocultar el muestreo: un alias, una parte del giro nunca observada o un periodo que no está',
    'Decir que los datos de aquí son sintéticos, y qué significa comprobar un método contra una verdad conocida',
  ],
  steps: {
    'a-flickering-point': {
      title: 'Un punto de luz que parpadea',
      body: 'Un asteroide es un punto de luz que se hace más brillante y más débil al girar, porque un cuerpo irregular nos muestra un área distinta al rotar. Los datos de aquí son <strong>sintéticos</strong>: un elipsoide que gira, simulado para esta investigación con ruido, en cinco noches de 40 medidas cada una en una noche de 7 horas. No es la curva de luz de un asteroide real (la medida que el proyecto buscó no estaba disponible), y su periodo y su forma verdaderos quedan ocultos hasta que los pidas. Arriba: las medidas contra el tiempo. En medio: cuán bien explica cada periodo de rotación de prueba las medidas (un <strong>periodograma</strong>). Abajo: las medidas plegadas con un periodo, que el panel dibuja cuando hayas hecho la predicción que viene a continuación.',
    },
    'two-maxima-predict': {
      title: 'Del periodo de la luz al de la rotación',
      body: 'El panel de en medio es el periodograma: su pico más fuerte dice cada cuánto se repite la luz, cerca de cada tres horas. El panel de abajo pliega las medidas con un periodo cuando hayas hecho tu predicción.',
      prompt: 'El periodo de rotación del asteroide será de unas&hellip;',
      options: [
        'el doble del periodo de la luz, unas 6 horas',
        'lo mismo que el periodo de la luz, unas 3 horas',
        'la mitad, unas 1,5 horas',
        'cuatro veces, unas 12 horas',
      ],
      hints: [
        'Imagina el cuerpo dando una sola vuelta y cuenta cuántas veces en esa vuelta la luz llega a un máximo.',
      ],
      because:
        'El doble del periodo de la luz. Un cuerpo alargado nos muestra su lado largo dos veces en cada vuelta, una por cada extremo, así que la luz se repite dos veces por vuelta y caben dos máximos en cada una. Es la regla de los dos máximos, y vale para un cuerpo que es más o menos un elipsoide; el paso siguiente lee el número, y los pasos más profundos vuelven a lo que la regla supone.',
    },
    'rotation-period': {
      title: 'El periodo',
      body: 'Lee el periodo de la luz en el pico más fuerte del periodograma, y el periodo de rotación que da el instrumento a partir de él con la regla de los dos máximos.',
      fields: [
        { label: 'El periodo de la luz en el pico más fuerte (horas)' },
        { label: 'El periodo de rotación (horas)' },
      ],
    },
    'amplitude-and-bound': {
      title: 'Cuánto varía, y qué acota eso',
      body: 'La curva plegada sube y baja una <strong>amplitud</strong>, en magnitudes. Una razón de brillo de 10<sup>0,4 &times; amplitud</sup> es lo mínimo en que el eje largo puede superar al medio: la cota de <strong>a/b</strong>. Lee la amplitud y la cota.',
      fields: [{ label: 'La amplitud (mag)' }, { label: 'a/b es al menos' }],
    },
    'ask-for-the-truth': {
      title: 'Compáralo con la verdad',
      body: 'Activa &ldquo;Mostrar la verdad&rdquo;. El periodo de rotación, la razón de ejes y el aspecto de la simulación aparecen debajo de tus medidas: es lo único que da una curva sintética y que un asteroide real nunca da.',
      prompt: '¿Cómo se comparan las medidas y la verdad?',
      options: [
        'El periodo coincide con una diferencia de 0,001 h (6,199 frente a 6,2), y la cota, 1,36, queda por debajo del a/b verdadero de 1,5, como debe ocurrir con una cota inferior',
        'Coinciden exactamente: el instrumento devuelve la verdad',
        'El periodo es correcto pero la cota está mal, pues debería ser 1,5',
        'No se pueden comparar: la verdad es inventada',
      ],
      misconceptions: [
        {
          say: 'El periodo difiere de la verdad en 0,001 h y la cota no es 1,5. Una medida está cerca de la verdad, no es igual a ella.',
        },
        {
          say: 'Una cota que fuera igual a a/b sería una medida de a/b. Solo es igual cuando el cuerpo se ve exactamente desde su ecuador, y este se ve con un aspecto de 70 grados.',
        },
        {
          say: 'Una verdad inventada es justo lo que permite comprobar un método: conoces la respuesta. Lo que no puede es sustituir a un asteroide real, cuya verdad nunca se muestra.',
        },
      ],
      hints: ['¿Debe una cota inferior ser igual a lo que acota?'],
      because:
        'El periodo de la simulación es 6,2 h y su razón de ejes a/b 1,5, vista a 70 grados del eje de giro, con una amplitud de 0,335 mag. El periodo medido está a menos de 0,001 h y la cota 1,36 queda por debajo de 1,5: ambos como deben. La verdad de un asteroide real nunca se muestra, y por eso un método hay que comprobarlo así primero.',
    },
    'what-you-worked-out': {
      title: 'Lo que has deducido',
      body: 'La luz de un cuerpo que gira se repite dos veces por vuelta, así que el periodo de rotación es el doble del pico más fuerte: 6,199 h aquí, de cinco noches, con un error que es un piso. La amplitud, 0,333 mag, acota la razón de ejes por debajo, a/b de al menos 1,36, y la verdad de la simulación, 1,5, queda por encima, como exige una cota. Todo es sintético. Los pasos más profundos acortan la serie, redondean el cuerpo, muestrean una vez por noche y encuentran los casos en que el instrumento dice que no puede distinguir.',
    },
  },
};

export default {
  'weighing-jupiter': WEIGHING_JUPITER,
  'tides-that-move-the-moon': TIDES_THAT_MOVE_THE_MOON,
  'ios-fire': IOS_FIRE,
  'the-gaps-in-the-belt': THE_GAPS_IN_THE_BELT,
  'how-fast-does-it-spin': HOW_FAST_DOES_IT_SPIN,
};
