export const WHICH_INSTRUMENT_FOR_WHICH_QUESTION_ES = {
  title: '¿Qué instrumento para qué pregunta?',
  subtitle:
    'Cinco instalaciones de la biblioteca de instrumentos, la misma estrella débil y lo que decide la elección: luz, muestreo, campo y longitud de onda',
  objectives: [
    'Comparar instalaciones por lo que declara la biblioteca de instrumentos (área colectora, escala de píxel, campo, longitud de onda) y por la exposición que cada una necesita para una estrella',
    'Decir qué propiedad de un instrumento decide qué pregunta puede responder: la luz para las fuentes débiles, el muestreo para las imágenes nítidas, el campo para los objetos grandes y la longitud de onda para la física',
    'Decir por qué el instrumento más rápido para una estrella no siempre es el adecuado',
    'Elegir un instrumento para una pregunta dada y justificarlo con los números de la biblioteca',
  ],
  steps: {
    'a-question-first': {
      title: 'Primero una pregunta, después un instrumento',
      body: 'La <strong>biblioteca de instrumentos</strong> de Gravitas contiene cinco instalaciones, cada valor con su cita en un artículo o en la página de la instalación y cada valor que falta dejado sin rellenar: dos telescopios pequeños de Las Cumbres, Rubin, la cámara de TESS y el Green Bank Telescope. Un telescopio no es bueno ni malo: es bueno para una pregunta. Esta investigación plantea una pregunta a todos ellos, una estrella débil, y luego otras tres que la misma tabla responde de otra manera.\n\nEl <strong>planificador de exposición</strong> junto al texto lee la biblioteca: el área colectora, la escala de píxel, el ruido de lectura, el cielo y el seeing de un sitio. Todas las imágenes son sintéticas. La parte de la luz que entrega el sistema y la corriente oscura son valores didácticos que el planificador marca como aportados, porque la biblioteca no los declara.',
    },
    'the-same-star-three-ways': {
      title: 'Una estrella, tres instalaciones',
      body: 'Una estrella de magnitud <strong>22</strong>, una señal a ruido de <strong>20</strong>, una exposición, vista en el cenit. Elige cada instalación por turno (<strong>Las Cumbres 0,35 m, V</strong>, <strong>Las Cumbres 1,0 m, V</strong> y <strong>Rubin, r</strong>) y pulsa <strong>Tomar la lectura</strong> junto a la <strong>exposición total</strong> que pide cada una. La banda de Rubin es r y la de las otras V; la estrella tiene el mismo brillo en cada una.',
      fields: [
        { label: 'Las Cumbres 0,35 m' },
        { label: 'Las Cumbres 1,0 m' },
        { label: 'Rubin' },
      ],
    },
    'how-much-longer': {
      title: 'Por qué el telescopio pequeño necesita tanto más',
      feedback: {
        close: 'Cerca. Divide la exposición del telescopio de 0,35 m entre la del de 1,0 m.',
        'wrong-order-of-magnitude': 'Un factor de decenas, no de centenas ni de unos pocos: las dos exposiciones están entre cientos y miles de segundos.',
        off: 'exposición del telescopio de 0,35 m ÷ exposición del telescopio de 1,0 m.',
      },
      body: 'El telescopio de 1,0 m recoge 0,785 metros cuadrados de luz; el de 0,35 m, con su obstrucción central, 0,066: 11,9 veces menos. Divide la exposición que necesita el pequeño entre la que pide el mayor.',
      prompt:
        '¿Cuántas veces más tiempo necesita el telescopio de 0,35 m que el de 1,0 m para esta estrella?',
      hints: [
        'Divide la primera exposición que leíste entre la segunda.',
        'Es más que el 11,9 de las áreas colectoras. Elige cada telescopio por turno y compara las filas «De la biblioteca de instrumentos» del planificador: ¿qué datos de entrada difieren?',
      ],
      worked:
        '12 070,7 ÷ 602,2 = 20,0. El 11,9 del área colectora es el primer factor; el resto (cerca de 1,7) viene de las otras filas: el sitio del telescopio pequeño tiene un seeing de 1,3 segundos de arco frente a 0,9, así que su abertura contiene más cielo para la misma estrella, compensado en parte por un cielo algo más oscuro (22,1 frente a 22,0 magnitudes por segundo de arco cuadrado) y un ruido de lectura menor (3,3 frente a 7,75 electrones), y su corriente oscura es mayor. El planificador no separa los repartos: una exposición limitada por el cielo crece como el cielo en la abertura dividido entre la luz de la estrella, y el seeing es el mayor de esos datos.',
    },
    'what-the-time-leaves-out': {
      title: '¿Es el más rápido el instrumento adecuado?',
      body: 'Rubin necesita 15 segundos para una estrella que el telescopio de 1,0 m tarda diez minutos en medir. Un estudiante concluye que Rubin debería usarse para toda estrella débil.',
      prompt: '¿Qué es lo mejor que se puede decir de esa conclusión?',
      options: [
        'Es correcta: el telescopio más rápido es el mejor para toda pregunta',
        'El tiempo es un coste. La pregunta también necesita el campo, los píxeles, la longitud de onda y una forma de apuntar el instrumento donde y cuando la pregunta lo pida, y la biblioteca no dice nada de lo último',
        'Es errónea porque un telescopio mayor es menos exacto',
        'Es correcta para las estrellas débiles y para nada más, porque solo las estrellas débiles están limitadas por la luz',
      ],
      misconceptions: [
        {
          say: 'El tiempo hasta una señal a ruido responde a una pregunta: cuánto tardo en recoger suficiente luz. Una pregunta sobre una galaxia de 40 minutos de arco o sobre una línea de 21 centímetros tiene otra propiedad decisiva.',
        },
        {
          say: 'El tamaño fija cuánta luz se recoge, no lo exacta que es una medida; una medida exacta sigue necesitando muestreo, calibración y un instrumento estable.',
        },
        {
          say: 'La luz decide para las fuentes débiles y no para las grandes, las brillantes ni otras longitudes de onda: los tres pasos siguientes muestran cada caso.',
        },
      ],
      hints: [
        'Mira las filas que da la biblioteca además del área colectora: escala de píxel, campo, rango de longitudes de onda.',
      ],
      because:
        'El tiempo de exposición es un coste entre varios. La biblioteca también contiene la escala de píxel, el campo de visión y el rango de longitudes de onda; que un observador pueda apuntar el instrumento a un objetivo elegido en una noche elegida (un sondeo sigue su propio calendario) es un dato que la biblioteca no contiene y la comparación omite.',
    },
    'pixels-across-the-seeing': {
      title: '¿Los píxeles muestrean el desenfoque?',
      body: 'Elige <strong>Las Cumbres 0,35 m, V</strong>. La fila «De la biblioteca de instrumentos» del planificador da la <strong>escala de píxel</strong> y el <strong>seeing</strong> de su sitio, ambos en segundos de arco. Escríbelos y el instrumento divide: el número de píxeles a través del desenfoque (su anchura a media altura). Una regla común pide al menos dos.',
      fields: [
        { label: 'Escala de píxel' },
        { label: 'Seeing (FWHM)' },
        { label: 'Píxeles a través de la FWHM' },
      ],
    },
    'the-field': {
      title: 'Cuánto cielo contiene una imagen',
      feedback: {
        close: 'Cerca. Divide el área mayor entre la menor.',
        'wrong-order-of-magnitude': 'Cerca de diez, no cien ni uno: los dos campos se diferencian en un factor de unos doce.',
        off: 'campo de la cámara de 0,35 m en grados cuadrados ÷ campo de la cámara de 1,0 m.',
      },
      body: 'La cámara del telescopio de 0,35 m ve un campo de 1,9 por 1,2 grados (2,28 grados cuadrados). La cámara del telescopio de 1,0 m ve 26,5 minutos de arco por lado (26,5 ÷ 60 = 0,442 grados; 0,195 grados cuadrados).',
      prompt:
        '¿Cuántas imágenes de la cámara de 1,0 m hacen falta para cubrir el campo de una imagen de la cámara de 0,35 m?',
      hints: ['Divide las dos áreas en grados cuadrados.'],
      worked:
        '2,28 ÷ 0,195 = 11,7: unos doce apuntados del telescopio mayor para cubrir lo que el pequeño ve de una vez. Eso es lo que vale el campo, y por eso el telescopio mayor no es simplemente mejor.',
    },
    'a-big-galaxy': {
      title: 'Una galaxia de cuarenta minutos de arco',
      body: 'Un estudiante quiere una sola imagen de una galaxia de 40 minutos de arco. Cada opción da el campo que declara la biblioteca de instrumentos para la cámara.',
      prompt: '¿Cuál de estas no puede contener la galaxia en una imagen?',
      options: [
        'Las Cumbres 0,35 m: 114 por 72 minutos de arco',
        'Las Cumbres 1,0 m: 26,5 por 26,5 minutos de arco',
        'Rubin: 9,6 grados cuadrados',
        'Una cámara de TESS: 24 por 24 grados',
      ],
      misconceptions: [
        {
          say: 'Un espejo mayor no implica un campo menor: el de Rubin es el más ancho de los tres telescopios de tierra, porque su óptica se diseñó para un campo amplio.',
        },
        {
          say: 'El telescopio de 0,35 m tiene el campo más ancho de los dos de Las Cumbres: su cámara es un sensor grande detrás de un telescopio corto y luminoso.',
        },
      ],
      hints: ['Compara 40 minutos de arco con el lado menor de cada campo.'],
      because:
        'La cámara de 1,0 m solo abarca 26,5 minutos de arco por lado, así que la galaxia necesitaría un mosaico. Las demás la contienen, y la elección entre ellas es entonces cuestión de resolución y de luz, no de campo: los píxeles de TESS son de 21 segundos de arco y mostrarían la galaxia como una mancha.',
    },
    'the-wrong-wavelength': {
      title: 'La línea de 21 centímetros',
      body: 'Un estudiante quiere cartografiar el hidrógeno neutro de una galaxia cercana, que radia a una longitud de onda de 21 centímetros.',
      prompt: '¿Qué instalación de la biblioteca puede hacer esta observación?',
      options: [
        'Rubin, porque es la mayor',
        'Cualquiera de los telescopios ópticos, con una exposición suficientemente larga',
        'El Green Bank Telescope: su receptor cubre de 1,15 a 1,73 GHz y su haz a 1420 MHz es de 9,1 minutos de arco',
        'TESS, porque está por encima de la atmósfera',
      ],
      misconceptions: [
        {
          say: 'Un detector óptico no responde a las ondas de radio con ninguna exposición: la longitud de onda es un límite duro, no un coste.',
        },
        {
          say: 'La cámara de Rubin registra las bandas ópticas y del infrarrojo cercano de u a y. El tamaño de un espejo no mueve la longitud de onda que puede detectar.',
        },
      ],
      hints: [
        'Compara 21 centímetros con el rango de longitudes de onda que cubre la fila de cada instrumento en la biblioteca.',
      ],
      because:
        'Solo el receptor de Green Bank cubre la frecuencia de la línea. La comparación ya no trata del tiempo, y ese es el punto: antes de planificar una exposición, la longitud de onda decide si un instrumento es candidato. El haz de 9,1 minutos de arco es también la resolución angular del mapa.',
    },
    'a-faint-star': {
      title: 'Pregunta 1: una estrella débil',
      body: 'Una estrella de magnitud <strong>25</strong> en la banda r se va a medir con una señal a ruido de <strong>20</strong> en una exposición. Usa el planificador para probar instalaciones antes de elegir: pon el brillo en 25, una exposición y un objetivo de 20, y lee qué dice cada instalación.',
      prompt:
        '¿Con qué instrumento empezarías, y qué propiedad decide la elección?',
      options: [
        'Las Cumbres 1,0 m: sus píxeles muestrean bien el desenfoque',
        'Rubin: recoge más luz que las demás instalaciones que pueden planificar esta estrella',
        'La cámara de TESS: tiene el campo más ancho',
        'El Green Bank Telescope: es el plato más grande',
      ],
      misconceptions: [
        {
          say: 'Un buen muestreo no aporta luz. Pon el planificador en el telescopio de 1,0 m: dice que el objetivo no se alcanza, e informa de la señal a ruido que alcanzarían cuatro horas.',
        },
        {
          say: 'Un campo ancho ayuda a una pregunta sobre una región grande, no sobre una estrella débil, y los píxeles de 21 segundos de arco y la pequeña abertura de TESS son las herramientas equivocadas para la magnitud 25.',
        },
        {
          say: 'Un plato grande recoge ondas de radio; no puede detectar una estrella óptica. La longitud de onda lo descarta antes de que importe el tamaño.',
        },
      ],
      hints: [
        'Pon el planificador en cada telescopio de Las Cumbres y en Rubin por turno, y lee la fila «Resultado».',
      ],
      because:
        'Rubin: la estrella necesita 2794 segundos, menos de 47 minutos, y el telescopio de 1,0 m no alcanza el objetivo dentro del límite de cuatro horas. Para una estrella débil la propiedad que decide es la luz que recoge la abertura; las otras son propiedades de otras preguntas.',
    },
    'a-large-field': {
      title: 'Pregunta 2: un campo grande',
      body: 'Hay que medir toda estrella hasta la magnitud 24 en una región del cielo de 3 grados de ancho, con el menor número posible de imágenes.',
      prompt:
        '¿Con qué instrumento empezarías, y qué propiedad decide la elección?',
      options: [
        'Las Cumbres 0,35 m: su campo de 114 por 72 minutos de arco es grande para un telescopio pequeño',
        'Las Cumbres 1,0 m: sus píxeles muestrean bien el desenfoque',
        'Rubin: su campo de 9,6 grados cuadrados contiene la región en una imagen, y alcanza las estrellas débiles',
        'La cámara de TESS: su campo de 24 por 24 grados es el más ancho, así que basta una imagen',
      ],
      misconceptions: [
        {
          say: 'Un campo de 114 por 72 minutos de arco tiene menos de 2 grados en su lado mayor: la región necesita varias imágenes, y el telescopio es demasiado pequeño para la magnitud 24.',
        },
        {
          say: 'La cámara de 1,0 m abarca 26,5 minutos de arco por lado, así que la región necesitaría decenas de imágenes: el muestreo no es la propiedad que decide un campo grande.',
        },
        {
          say: 'Su campo contendría la región, pero un píxel mide 21 segundos de arco y la abertura es pequeña: las estrellas débiles se pierden y las demás se mezclan. El campo es solo una de las dos propiedades que pide esta pregunta.',
        },
      ],
      hints: [
        'Deciden dos propiedades. ¿Qué instrumentos contienen la región en una imagen o dos, y cuáles de ellos alcanzan la magnitud 24?',
      ],
      because:
        'Rubin: un círculo de unos 3,5 grados contiene la región, y su abertura alcanza las estrellas. Esta pregunta la deciden el campo y la luz juntos; cualquiera de los dos solo te llevaría a la instalación equivocada.',
    },
    'a-wavelength-no-row-covers': {
      title: 'Pregunta 3: una longitud de onda',
      body: 'Un estudiante quiere medir cuánto brilla una estrella a una longitud de onda de <strong>3 milímetros</strong> (una frecuencia de unos 100 GHz). La fila de la biblioteca para el Green Bank Telescope lista su receptor de banda L, de 1,15 a 1,73 GHz.',
      prompt:
        '¿Con qué instrumento de la biblioteca empezarías, y qué propiedad decide la elección?',
      options: [
        'Rubin: alcanza las estrellas más débiles',
        'El Green Bank Telescope: es el radiotelescopio de la biblioteca, así que cualquier longitud de onda de radio está a su alcance',
        'La cámara de TESS: observa desde encima de la atmósfera',
        'Ninguno: ninguna fila de la biblioteca cubre esa longitud de onda, y la longitud de onda descarta todos los instrumentos antes de planificar ninguna exposición',
      ],
      misconceptions: [
        {
          say: 'Un receptor cubre una banda de frecuencias, no toda la radio: la fila de la biblioteca para este telescopio termina en 1,73 GHz, muy por debajo de 100 GHz.',
        },
        {
          say: 'Rubin registra las bandas ópticas y del infrarrojo cercano, que tienen una longitud de onda unas mil veces menor. La debilidad es una propiedad de otra pregunta.',
        },
        {
          say: 'Estar encima de la atmósfera ayuda en las bandas que el aire bloquea, pero la cámara de TESS registra de 600 a 1000 nanómetros; no llega a los milímetros.',
        },
      ],
      hints: [
        'Compara 3 milímetros, como frecuencia, con el rango de longitudes de onda o de frecuencias de la fila de cada instalación.',
      ],
      because:
        'Ninguna fila de la biblioteca la cubre, así que la biblioteca no puede responder la pregunta, y un observador miraría más allá de ella. La biblioteca tiene un receptor del Green Bank Telescope, no todos los suyos: son unas pocas instalaciones con cita, no los instrumentos del cielo.',
    },
    'what-you-worked-out': {
      title: 'Lo que averiguaste',
      body: 'Para una estrella de magnitud 22 con una señal a ruido de 20, las tres instalaciones de tierra necesitaron 12 070, 602 y 15 segundos: la luz que recoge cada una fija la mayor parte, y el seeing de su sitio el resto. Pero un tiempo es la respuesta a una sola pregunta. Una galaxia de 40 minutos de arco es la pregunta del campo, y la cámara de 1,0 m no la contiene; una línea de 21 centímetros es la de la longitud de onda, y solo el radiotelescopio puede tomarla; y los píxeles del telescopio de 0,35 m, 1,8 a través de un desenfoque de 1,3 segundos de arco, son los del muestreo.\n\nLa biblioteca son unas pocas instalaciones con cita, no los instrumentos del cielo, y la comparación omite lo que ninguna tabla tiene: quién puede apuntar el instrumento, cuándo y a qué coste.',
    },
  },
};

export const WHICH_INSTRUMENT_FOR_WHICH_QUESTION_DEEPER_ES = {
  steps: {
    'survey-speed-from-your-runs': {
      title: 'Luz por campo',
      feedback: {
        close: 'Cerca. Divide cada campo entre la exposición que tomaste para él, y luego divide la tasa de Rubin entre la del telescopio de 1,0 m.',
        'wrong-order-of-magnitude': 'Miles, no decenas: el cociente de las exposiciones y el cociente de los campos se multiplican.',
        off: '(campo de Rubin ÷ su exposición) ÷ (campo del de 1,0 m ÷ su exposición).',
      },
      body: 'Para muchos apuntados, lo que importa es cuánto cielo sondea un telescopio en el tiempo que gasta: el campo que ve de una vez, dividido entre la exposición que necesita un campo. Usa las exposiciones que tomaste para el telescopio de 1,0 m y para Rubin en <em>Una estrella, tres instalaciones</em>. Los campos son los de la biblioteca: Rubin 9,6 grados cuadrados, el telescopio de 1,0 m 0,195.\n\n<em>¿Profundo o ancho?</em> lleva la misma idea a la elección entre un sondeo profundo y uno ancho.',
      prompt:
        '¿Cuántas veces más deprisa sondea el cielo Rubin que el telescopio de 1,0 m, a la misma profundidad?',
      hints: [
        'Calcula, para cada telescopio, los grados cuadrados cubiertos por segundo de exposición.',
        'Divide la tasa de Rubin entre la del telescopio de 1,0 m.',
      ],
      worked:
        '(9,6 ÷ 15,25) ÷ (0,195 ÷ 602,2) = 0,630 ÷ 0,000324 = 1944. Para una estrella Rubin es unas 40 veces más rápido (15 segundos frente a 602); para un campo es unas 2000 veces más rápido, porque además ve 49 veces más cielo de una vez. Solo con el cociente de áreas saldría 2079: las exposiciones que tomaste llevan también el seeing de los sitios, y por eso el número es tuyo y no de la tabla.',
    },
    'one-star-or-a-field': {
      title: '¿Una estrella o un campo entero?',
      body: 'Para una estrella, la exposición de Rubin comparada con la del telescopio de 1,0 m da un cociente. Para un campo entero, tu último paso dio uno mucho mayor.',
      prompt: '¿Por qué son tan distintos los dos cocientes?',
      options: [
        'Porque el segundo es un error',
        'Porque una estrella usa una fracción del campo de Rubin y un sondeo lo llena entero: el campo mayor no vale nada para una sola estrella y lo vale todo para un millón',
        'Porque Rubin tiene mejores píxeles',
        'Porque el cielo es más brillante en un campo amplio',
      ],
      misconceptions: [
        {
          say: 'Los píxeles de Rubin son más finos (0,2 segundos de arco frente a 0,389), lo que ayuda al muestreo pero no es lo que separa los dos cocientes; el campo sí.',
        },
      ],
      hints: ['Uno de los dos números incluye el campo y el otro no.'],
      because:
        'Una estrella ilumina una parte pequeña de cualquier imagen, así que solo ayuda el área colectora; un sondeo de una región usa cada píxel del campo. Una pregunta sobre un objeto y una sobre una población son preguntas distintas, y el mismo instrumento puede ser cien veces mejor para una que para la otra.',
    },
  },
};

export const THE_SKY_BACKGROUND_ES = {
  title: 'El fondo de cielo',
  subtitle:
    'El cielo es una luz propia: lo brillante que es dentro de la abertura de una estrella, lo que cuesta un cielo más brillante en exposición y cuándo importa la Luna',
  objectives: [
    'Convertir un brillo de cielo en magnitudes por segundo de arco cuadrado en el cielo dentro de la abertura de una estrella, y compararlo con la estrella',
    'Decir cómo crece la exposición para una señal a ruido fija con un cielo más brillante, y por qué una exposición limitada por el cielo crece como la luz del cielo y no como su raíz cuadrada',
    'Decir cuándo importa la Luna (fuentes débiles) y cuándo apenas (brillantes), y leer las horas que está sobre el horizonte en un plan de noche',
    'Decir qué sabe la biblioteca del cielo (sitios oscuros, banda por banda) y qué no (una ciudad, la luz cambiante de la Luna)',
  ],
  steps: {
    'the-brightest-thing': {
      title: 'Lo más brillante de la imagen',
      body: 'Entre las estrellas el cielo no es negro. El aire brilla, la luz de la Luna dispersada y la luz de las ciudades se suman, y lo que suman se mide como un <strong>brillo superficial</strong>: magnitudes por segundo de arco cuadrado. Una estrella débil hay que medirla encima de ese cielo, y los fotones del propio cielo son el ruido.\n\nEl <strong>planificador de exposición</strong> lee el sitio de Rubin en la biblioteca de instrumentos: en la banda r el cielo es de <strong>21,2</strong> magnitudes por segundo de arco cuadrado y el seeing de <strong>0,65</strong> segundos de arco. Todas las imágenes son sintéticas. La biblioteca contiene solo sitios oscuros; no tiene ninguna ciudad, así que nada de aquí trata de un sitio real con contaminación lumínica.',
    },
    'sky-against-the-star': {
      title: 'El cielo frente a la estrella',
      feedback: {
        close: 'Cerca. Eleva 10 a 0,4 veces la diferencia entre la estrella y el cielo de todo el círculo.',
        'wrong-order-of-magnitude': 'Cerca de dieciséis, no cien ni tres.',
        off: '10^(0,4 × (magnitud de la estrella − magnitud del cielo en la abertura)); el cielo en la abertura es el brillo superficial menos 2,5 × log₁₀(área).',
      },
      body: 'El planificador mide una estrella en un círculo cuyo radio es el control <strong>Radio de la apertura</strong> por el seeing. Lee el brillo del cielo (magnitudes por segundo de arco cuadrado) y el seeing en la fila «De la biblioteca de instrumentos», y el radio de la apertura en el control. La estrella es de magnitud 23.\n\nUna magnitud por segundo de arco cuadrado es el brillo de un segundo de arco cuadrado; el círculo entero contiene más.',
      prompt:
        '¿Cuántas veces más luz da el cielo dentro de la abertura que la estrella?',
      hints: [
        'Halla el área del círculo en segundos de arco cuadrados y di cuánto más brillante es el círculo entero que un segundo de arco cuadrado.',
        'Una diferencia de m magnitudes es un cociente de luz de 10 elevado a 0,4 m.',
      ],
      worked:
        'El círculo tiene radio 1,5 × 0,65 = 0,975 segundos de arco, un área de 2,99 segundos de arco cuadrados, así que el cielo en él es 21,2 − 2,5 log₁₀(2,99) = 20,01 magnitudes. Frente a la estrella, 10^(0,4 × (23 − 20,01)) = 15,7. La estrella es una decimosexta parte de la luz de su propia abertura; su señal es un pequeño bulto sobre el cielo, y el ruido del cielo es lo que la exposición debe vencer.',
    },
    'the-best-aperture': {
      title: 'Elige la abertura',
      body: 'Con <strong>Rubin, r</strong>, una magnitud de <strong>23</strong>, un objetivo de <strong>20</strong> y <strong>2</strong> exposiciones, el plan depende del círculo que mide la fotometría: uno ancho contiene más cielo, uno estrecho pierde parte de la estrella.\n\nPulsa <strong>Tomar la lectura</strong> junto a la exposición total con el radio de apertura con que se abre. Luego prueba otros valores de <strong>Radio de la apertura</strong>, que va de 0,5 a 2,5 veces el seeing en pasos de 0,25, y elige el radio que necesita la menor exposición. Escribe ese radio y toma la exposición con él.',
      fields: [
        { label: 'Exposición total con el radio de apertura inicial' },
        { label: 'El radio que elegiste (veces el seeing)' },
        { label: 'Exposición total con ese radio' },
      ],
    },
    'predict-the-moon': {
      title: 'Un cielo más brillante',
      body: 'Una Luna brillante hace el cielo más brillante. Supón que el cielo fuera <strong>2 magnitudes</strong> más brillante. Todavía no muevas el control.',
      prompt:
        'La exposición para la misma estrella y la misma señal a ruido será&hellip;',
      options: [
        'La misma: la estrella no ha cambiado',
        'Unas 2,5 veces mayor, porque 2 magnitudes son un factor de 2,5',
        'Algo menos que el factor en que creció la luz del cielo: casi tanto como el cielo, no tan poco como su raíz cuadrada',
        'Unas 2,5 veces mayor, porque el ruido crece como la raíz cuadrada del cielo',
      ],
      hints: [
        'Di qué le pasa a la señal de la estrella, y qué al ruido, cuando se duplica la exposición.',
      ],
      because:
        'Unas 5,6 veces mayor, algo menos que las 6,3 veces más luz de cielo. La señal crece como el tiempo y el ruido como su raíz cuadrada, así que para conservar el cociente el tiempo debe crecer como la luz del cielo; los fotones de la propia estrella y el ruido de lectura no crecen, y esa es la pequeña diferencia.',
    },
    'two-magnitudes-brighter': {
      title: 'Dos magnitudes de Luna',
      body: 'Toma la exposición total con el cielo oscuro, luego pon <strong>Cielo más brillante en</strong> en <strong>2</strong> magnitudes y toma la nueva exposición total. El instrumento divide la segunda entre la primera. Compara el resultado con el factor que elegiste.',
      fields: [
        { label: 'Exposición total, cielo oscuro' },
        { label: 'Exposición total, cielo 2 mag más brillante' },
        { label: 'Veces mayor' },
      ],
    },
    'three-magnitudes-brighter': {
      title: 'Tres magnitudes',
      feedback: {
        close: 'Cerca. Exposición total nueva ÷ 79,8.',
        'wrong-order-of-magnitude': 'Más de diez veces, menos de cien.',
        off: 'exposición con el cielo 3 magnitudes más brillante ÷ exposición con el cielo oscuro.',
      },
      body: 'Pon <strong>Cielo más brillante en</strong> en <strong>3</strong>, el cielo de un lugar 16 veces más brillante que un sitio oscuro, y lee la exposición total.',
      prompt:
        '¿Cuántas veces mayor es la exposición que con el cielo oscuro (79,8 segundos)?',
      hints: ['Divide la nueva exposición total entre 79,8.'],
      worked:
        '1105 ÷ 79,8 = 13,8, para 15,8 veces la luz del cielo. Cada magnitud de cielo cuesta unas 2,5 veces la exposición: la estrella es la misma, el plan es de 18 minutos en vez de 80 segundos.',
    },
    'time-follows-the-sky': {
      title: 'Por qué la exposición sigue la luz del cielo',
      body: 'Un estudiante dice: «El ruido solo crece como la raíz cuadrada de los fotones del cielo, así que un cielo 16 veces más brillante debería costar solo 4 veces la exposición».',
      prompt: '¿Qué tiene de erróneo?',
      options: [
        'Nada: la exposición crece como la raíz cuadrada del cielo',
        'El ruido sí crece como la raíz cuadrada, pero la señal crece solo como el tiempo, así que para conservar la señal a ruido la exposición debe crecer como la propia luz del cielo',
        'La luz del cielo crece como el cuadrado de la magnitud',
        'El detector se satura a cuatro veces la exposición',
      ],
      misconceptions: [
        {
          say: 'La raíz cuadrada está en el ruido. La señal a ruido es la señal entre el ruido, y la señal crece como el tiempo, así que el tiempo necesario va como el ruido al cuadrado, que es la luz del cielo.',
        },
      ],
      hints: [
        'Escribe la señal a ruido como los electrones de la estrella entre la raíz de los del cielo: ¿cómo depende cada uno de la exposición t?',
      ],
      because:
        'Señal ∝ t y ruido ∝ √(cielo · t), así que la señal a ruido ∝ √t · (estrella ÷ √cielo), y la exposición para un valor fijo ∝ la luz del cielo. Los 13,8 medidos frente a 15,8 son los fotones de la propia estrella y el ruido de lectura, que no escalan con el cielo.',
    },
    'predict-the-moon-cost': {
      title: '¿Qué estrella paga la Luna?',
      body: 'En el telescopio de 1,0 m, una Luna brillante hace el cielo <strong>3 magnitudes</strong> más brillante. Hay que medir dos estrellas con la misma señal a ruido de 20: una débil (magnitud 20) y una brillante (magnitud 17). Todavía no pongas nada.',
      prompt: 'La Luna alargará la exposición…',
      options: [
        'De la estrella débil mucho más que de la brillante',
        'De la estrella brillante mucho más que de la débil, porque es más brillante',
        'De las dos estrellas en el mismo factor, porque el cielo es el mismo para ambas',
        'De ninguna de las dos: la Luna cambia el cielo, no las estrellas',
      ],
      hints: [
        'En cada exposición, compara la luz de la propia estrella con la luz del cielo en el mismo círculo.',
      ],
      because:
        'De la estrella débil. La señal de una estrella débil es un pequeño bulto sobre el cielo, así que su ruido es el del cielo y un cielo más brillante le cuesta casi por entero; el ruido de una estrella brillante es sobre todo su propia luz, así que el cielo es un término pequeño aunque sea mucho más brillante.',
    },
    'the-moon-on-two-stars': {
      title: 'Cuando la Luna no importa',
      body: 'Elige <strong>Las Cumbres 1,0 m, V</strong>, una exposición, un objetivo de <strong>20</strong>. Para una estrella de magnitud <strong>20</strong> y para una de magnitud <strong>17</strong>, toma la exposición total con el cielo oscuro y con el cielo <strong>3 magnitudes</strong> más brillante. El instrumento divide cada pareja. Pon tu elección junto a los dos cocientes.',
      fields: [
        { label: 'Magnitud 20, cielo oscuro' },
        { label: 'Magnitud 20, cielo 3 mag más brillante' },
        { label: 'Magnitud 17, cielo oscuro' },
        { label: 'Magnitud 17, cielo 3 mag más brillante' },
        { label: 'Estrella débil: veces mayor' },
        { label: 'Estrella brillante: veces mayor' },
      ],
    },
    'sky-in-g-and-i': {
      title: 'El cielo es más brillante en el rojo',
      feedback: {
        close: 'Cerca. El cielo más brillante tiene la magnitud más pequeña.',
        'wrong-order-of-magnitude': 'Un factor de unos cinco.',
        off: '10 elevado a 0,4 veces la diferencia de las dos magnitudes.',
      },
      body: 'El brillo propio del aire es más intenso a longitudes de onda mayores. Elige <strong>Rubin, g</strong> y luego <strong>Rubin, i</strong>, y lee el brillo del cielo, en magnitudes por segundo de arco cuadrado, en la fila «De la biblioteca de instrumentos» de cada una.',
      prompt:
        '¿Cuántas veces más luz da un segundo de arco cuadrado de cielo en i que en g?',
      hints: [
        'El cielo más brillante tiene la magnitud menor. Convierte la diferencia de las dos lecturas en un cociente de luz.',
      ],
      worked:
        'La biblioteca declara 22,26 en g y 20,48 en i (el modelo de cielo oscuro del diseño de referencia): 10^(0,4 × (22,26 − 20,48)) = 10^0,712 = 5,15. La misma estrella cuesta más exposición en i que en g no solo porque los filtros difieran, sino porque el cielo detrás es cinco veces más brillante.',
    },
    'a-sky-the-library-does-not-have': {
      title: 'Un cielo que la biblioteca no tiene',
      body: 'La biblioteca contiene tres sitios oscuros y ninguna ciudad. El control «cielo más brillante en» es un desplazamiento de ejercicio, no una medida: la luz real de una Luna depende de su fase, de su altura y de lo lejos que esté del objetivo, y nada de eso está modelado.',
      prompt:
        'Si el cielo de tu campus fuera tres magnitudes más brillante que el de un sitio oscuro, ¿qué cambiarías en un plan de observación y qué tendrías que medir primero?',
    },
    'what-you-worked-out': {
      title: 'Lo que averiguaste',
      body: 'En el cielo oscuro de Rubin (21,2 magnitudes por segundo de arco cuadrado) el cielo dentro de la abertura de una estrella es tan brillante como una estrella de magnitud 20, dieciséis veces una de magnitud 23. Un plan para ella tardó 80 segundos, y estrechar la abertura a 0,75 veces el seeing lo bajó a 35. Un cielo 2 magnitudes más brillante costó 5,6 veces la exposición y uno 3 magnitudes más brillante 13,8 veces, porque la exposición sigue la luz del cielo y no su raíz cuadrada. Una estrella brillante apenas lo nota (1,2 veces); una débil paga entero (4,7 veces). Y el cielo es cinco veces más brillante en i que en g.\n\nLos números son un modelo: sitios oscuros, un desplazamiento declarado para un cielo más brillante, sin geometría de la luz de la Luna. Una noche real añade la fase y la posición de la Luna, las nubes y el crepúsculo, y un observador mide el cielo en la propia imagen en vez de fiarse de una tabla.',
    },
  },
};

export const THE_SKY_BACKGROUND_DEEPER_ES = {
  steps: {
    'choose-the-night': {
      title: 'Elegir la noche',
      body: 'Un programa de fuentes débiles necesita 8 horas de oscuridad astronómica sin la Luna sobre el horizonte, en un sitio a 30° de latitud norte en enero de 2025. El planificador de noche muestra las horas de oscuridad y las horas en que la Luna está sobre el horizonte dentro de ella. Pon <strong>Fecha (mediodía UT)</strong> en 2025-01-13, 2025-01-21 y 2025-01-29 por turno, y lee <strong>Oscuridad astronómica</strong> y <strong>Horas con la Luna en el cielo durante la oscuridad</strong> para cada una.',
      prompt: '¿Qué noche da al programa sus 8 horas, y por qué?',
      options: [
        '13 de enero (Luna llena): la Luna ilumina toda la noche, y más luz es mejor para las fuentes débiles',
        '21 de enero (cerca de media Luna iluminada): la Luna está sobre el horizonte parte de la oscuridad, y el programa solo necesita el resto',
        '29 de enero (Luna nueva): la Luna no está sobre el horizonte en ningún momento de la oscuridad, así que el cielo es lo más oscuro posible durante toda ella',
        'Cualquiera: la Luna cambia el cielo, no la estrella, así que la exposición es la misma',
      ],
      misconceptions: [
        {
          say: 'La luz de la Luna es cielo, y el cielo es el ruido de una fuente débil: una Luna llena es la peor noche para ella, no la mejor.',
        },
        {
          say: 'Resta las horas con la Luna sobre el horizonte de las horas de oscuridad: lo que queda es menos de 8, así que al programa le falta tiempo.',
        },
        {
          say: 'La estrella no cambia, pero el cielo detrás sí, y los pasos anteriores mostraron que la exposición de una estrella débil crece con la luz del cielo.',
        },
      ],
      hints: [
        'Para cada noche, resta las horas con la Luna sobre el horizonte de las horas de oscuridad.',
      ],
      because:
        '29 de enero: ninguna hora de Luna en 10,5 horas de oscuridad. El 21 de enero la Luna está sobre el horizonte unas 5 de 10,7 horas, lo que deja menos de 6 sin ella, y el 13 de enero lo está toda la oscuridad (10,8 de 10,8 horas). Un programa de estrellas brillantes podría usar la Luna llena, que los pasos anteriores mostraron que le cuesta poco.',
    },
  },
};

export const COORDINATES_AND_TIME_ES = {
  title: 'Coordenadas y tiempo en profundidad',
  subtitle:
    'El tiempo sidéreo y el ángulo horario, el minuto en que una estrella cruza el meridiano y lo que la precesión hace a una posición de catálogo',
  objectives: [
    'Decir por qué el cielo se adelanta al reloj 3 minutos y 56 segundos al día, y medirlo con los cruces del meridiano de una estrella',
    'Hallar la hora en que una estrella cruza el meridiano a partir del tiempo sidéreo a medianoche y la ascensión recta de la estrella, y el ángulo horario a cualquier hora del reloj',
    'Decir por qué una posición de catálogo lleva una época, y hallar el cambio que la precesión causa en una posición en 25 años en ascensión recta y en declinación',
    'Decir qué hace una posición de catálogo sin corregir a dónde apunta un telescopio, en segundos de arco y en píxeles',
  ],
  steps: {
    'two-clocks': {
      title: 'Dos relojes',
      body: 'Un día del reloj es el tiempo que tarda el Sol en volver al mismo lugar del cielo. Las estrellas vuelven antes, porque en ese tiempo la Tierra también se ha movido un grado a lo largo de su órbita: un <strong>día sidéreo</strong> es el tiempo que tardan las estrellas en volver, <strong>23 horas 56 minutos 4,09 segundos</strong> de tiempo del reloj. Los observatorios llevan los dos. El <strong>tiempo sidéreo</strong> de un lugar es la ascensión recta que está ahora en su meridiano.\n\nEl panel del <strong>cielo que gira</strong> de la investigación de nivel básico <em>El cielo que gira</em> da, para una estrella y una noche, el tiempo sidéreo a la medianoche que cierra la fecha, y cuándo la estrella sale, cruza el meridiano y se pone. Cada número se calcula con el núcleo del Laboratorio del Cielo, un modelo del cielo y no una observación.',
    },
    'earlier-each-night': {
      title: 'Medir la ganancia en el cielo',
      body: 'Elige <strong>Sirio</strong> a 40° de latitud. Pulsa <strong>Tomar la lectura</strong> junto a cada campo mientras la fila <strong>Cruza el meridiano</strong> del panel muestra el cruce la primera noche (<strong>0</strong> noches desde el 01-01-2025) y treinta noches después. El instrumento divide la diferencia entre 30.',
      fields: [
        { label: 'Cruce, noche 0' },
        { label: 'Cruce, noche 30' },
        { label: 'Antes cada noche' },
      ],
    },
    'the-short-day': {
      title: 'Un día que es corto',
      body: 'La ganancia que mediste es el día sidéreo asomando en el cielo. Un día solar son 24 horas, 86 400 segundos; un día sidéreo son 23 horas 56 minutos 4,09 segundos, 86 164,09 segundos, es decir 235,9 segundos más corto, o 3 minutos 55,9 segundos. Una estrella que cruza el meridiano a una hora del reloj lo cruza 3 minutos 56 segundos antes la noche siguiente, y el panel lo halló solo con el cielo.',
    },
    'compute-the-crossing': {
      title: '¿Cuándo cruza? Calcúlalo',
      body: 'Una estrella cruza el meridiano cuando el tiempo sidéreo es igual a su ascensión recta, y el tiempo sidéreo avanza 1,0027379 horas por cada hora del reloj. Así que la estrella cruza, en horas del reloj, a la diferencia de las dos dividida entre 1,0027379 de la medianoche que cierra la fecha: antes de la medianoche cuando la ascensión recta es la menor. La medianoche es 720 minutos tras el mediodía.\n\nElige una <strong>estrella</strong> y un número de <strong>noches</strong> en el panel. Pulsa <strong>Tomar la lectura</strong> para el tiempo sidéreo a medianoche y para la ascensión recta de la estrella, calcula tú el cruce y escríbelo, en minutos tras el mediodía. El panel imprime un cruce propio en otra fila; este paso trata del tuyo.',
      fields: [
        { label: 'Tiempo sidéreo a medianoche' },
        { label: 'Ascensión recta de la estrella' },
        { label: 'Tu cruce, minutos tras el mediodía' },
      ],
    },
    'the-gap-to-the-panel': {
      title: 'Tu cruce frente al del panel',
      body: 'Conserva la misma estrella y la misma noche. Pulsa <strong>Tomar la lectura</strong> para la fila <strong>Cruza el meridiano</strong> del panel y escribe el cruce que calculaste en el paso anterior. El instrumento resta.',
      fields: [
        { label: 'El cruce del panel' },
        { label: 'Tu cruce' },
        { label: 'El panel es más tardío en' },
      ],
    },
    'why-later': {
      title: 'Por qué el panel es más tardío',
      body: 'El catálogo da la ascensión recta de cada estrella para una referencia fija, el ecuador y el equinoccio del año 2000 (J2000,0). Tu cruce usó ese número. El cruce del panel es más tardío que el tuyo en la diferencia que hallaste: para Sirio, 1,1 minutos.',
      prompt: '¿Cuál es la razón principal?',
      options: [
        'El reloj del panel va lento',
        'El eje de la Tierra experimenta precesión: el ecuador y el equinoccio a los que se refiere el catálogo (J2000,0) se han movido, así que la ascensión recta de la fecha de la estrella es mayor en cerca de un minuto de tiempo',
        'Sirio se mueve por el espacio tan deprisa que su ascensión recta crece un minuto en 25 años',
        'La refracción eleva la estrella y por eso cruza más tarde',
      ],
      misconceptions: [
        {
          say: 'El movimiento propio de Sirio cambia su posición unos 1,3 segundos de arco al año, cerca de un segundo de tiempo en 25 años: el minuto es precesión, que mueve a todas las estrellas.',
        },
        {
          say: 'La refracción cambia la altura aparente de una estrella, no la hora a la que está en el meridiano: una estrella en el meridiano no tiene refracción en acimut.',
        },
      ],
      hints: [
        'Las coordenadas del catálogo tienen una época. ¿Qué hace el eje de la Tierra a lo largo de 25 años?',
      ],
      because:
        'Precesión: el eje de la Tierra traza un cono en 25 800 años, moviendo el equinoccio a lo largo del ecuador 50 segundos de arco al año, así que toda ascensión recta crece, unos 3 segundos de tiempo al año cerca del ecuador. En 25 años es un minuto: el panel usa el lugar de la estrella para la noche, el número del catálogo es de 2000.',
    },
    'in-your-words': {
      title: 'Con tus palabras',
      body: 'Has encontrado lo mismo de dos maneras: una estrella llega 3 minutos 56 segundos antes cada noche, y el tiempo sidéreo a medianoche sube unos 3,9 minutos de reloj cada día.',
      prompt:
        'Explica, como a un amigo, por qué las estrellas salen antes cada noche, y qué le dice a un observador el tiempo sidéreo de un lugar.',
    },
    'what-you-worked-out': {
      title: 'Lo que averiguaste',
      body: 'Un día sidéreo es 235,9 segundos más corto que un día solar, lo que el panel mostró como 3,93 minutos antes cada noche para Sirio. Con el tiempo sidéreo a medianoche y la ascensión recta de una estrella que elegiste, calculaste el minuto en que cruza el meridiano, y hallaste que el cruce del panel es más tardío en cerca de un minuto porque una posición de catálogo lleva una época: la ascensión recta de la fecha se ha movido desde 2000. El modelo de apuntado de un telescopio hace esta aritmética para cada objetivo.\n\nEl panel es un modelo del cielo, calculado con el núcleo del Laboratorio del Cielo. Usa el lugar aparente de la estrella, con precesión, nutación y aberración; esta investigación separó la primera, la mayor, y dejó las otras para una mirada más profunda.',
    },
  },
};

export const COORDINATES_AND_TIME_DEEPER_ES = {
  steps: {
    'will-it-be-on-the-frame': {
      title: '¿Seguirá la estrella en la imagen?',
      body: 'Se apunta un telescopio a Sirio con su posición de catálogo J2000,0 y sin corrección de precesión. La cámara del telescopio de 1,0 m ve un campo de 26,5 minutos de arco de ancho, y la fecha del panel es 25 años después de J2000,0. Todavía no lo calcules.',
      prompt:
        'Apuntada a la posición de catálogo, tras 25 años la estrella estará…',
      options: [
        'Cerca del centro de la imagen: el desplazamiento es de unos segundos de arco',
        'En la imagen, pero hacia su borde',
        'Fuera de la imagen por completo',
        'Imposible de decir sin el movimiento propio de la estrella',
      ],
      misconceptions: [
        {
          say: 'Un desplazamiento de unos segundos de arco serían unos pocos píxeles, y la precesión no es tan pequeña: mueve toda ascensión recta un minuto de tiempo en un cuarto de siglo.',
        },
        {
          say: 'El movimiento propio de Sirio es de unos 1,3 segundos de arco al año y es una parte pequeña de esto; la precesión mueve a todas las estrellas, en una cantidad fijada por dónde están en el cielo.',
        },
      ],
      hints: [
        'Compara el ancho de la imagen con lo que se ha movido la ascensión recta de catálogo en 25 años, que el minuto que hallaste ya mide.',
      ],
      because:
        'La estrella ha salido de la imagen. En 25 años la ascensión recta de Sirio se ha movido cerca de 67 segundos de tiempo, que son 16 minutos de arco en el cielo a esta declinación: más de la mitad de los 26,5 minutos de arco de la imagen, así que la posición de catálogo apunta a un lugar donde la estrella ya no está. Los modelos de apuntado siempre aplican la precesión.',
    },
    'years-to-half-the-frame': {
      title:
        '¿Cuánto hasta que la posición de catálogo se desvíe media imagen?',
      body: 'A primer orden, la precesión cambia una posición cada año <em>m</em> + <em>n</em> sen α tan δ segundos de tiempo en ascensión recta, con <em>m</em> = 3,075 s y <em>n</em> = 1,336 s, y 20,04 cos α segundos de arco en declinación. Sirio está en α = 101,29° (6,752 h) y δ = −16,72°. Un segundo de tiempo en ascensión recta son 15 segundos de arco en el ecuador, y 15 cos δ en el cielo a esta declinación.\n\nEl campo de la cámara mide 26,5 minutos de arco de ancho. Un telescopio apuntado con la posición de catálogo pierde la estrella cuando está a más de la mitad de eso del centro.',
      prompt:
        '¿Tras cuántos años la posición de catálogo se desvía media imagen (13,25 minutos de arco)?',
      misconceptions: [
        {
          say: 'Un segundo de tiempo en ascensión recta son 15 segundos de arco en el ecuador, pero en el cielo son 15 cos δ: las líneas de ascensión recta se juntan al alejarse del ecuador.',
        },
        {
          say: 'El cambio en ascensión recta está en segundos de tiempo y la imagen en minutos de arco; convierte uno en el otro (un segundo de tiempo son 15 segundos de arco) antes de dividir.',
        },
      ],
      hints: [
        'Convierte cada cambio anual en segundos de arco en el cielo, suma los dos como los lados de un triángulo rectángulo, y divide la media imagen, en segundos de arco, entre eso.',
      ],
      worked:
        'Ascensión recta: 3,075 + 1,336 × 0,9806 × (−0,3008) = 2,681 s al año, × 15 × cos(−16,72°) = 38,5 segundos de arco en el cielo. Declinación: 20,04 × (−0,196) = −3,9 segundos de arco. Juntos, 38,7 segundos de arco al año, así que 795 segundos de arco (13,25 minutos de arco) tardan 20,5 años. La precesión rigurosa del núcleo da 38,8 segundos de arco al año, lo mismo a la precisión de la respuesta. La fecha del panel está 25 años después: la estrella ya está fuera de la imagen.',
      feedback: {
        close:
          'Cerca. La media imagen en segundos de arco entre el cambio anual en el cielo.',
        'wrong-order-of-magnitude': 'Decenas de años, no unos pocos ni miles.',
        off: 'La media imagen en segundos de arco dividida entre el cambio anual en el cielo, con las dos partes del cambio.',
      },
    },
  },
};

export const A_NIGHT_AT_THE_TELESCOPE_ES = {
  title: 'Una noche en el telescopio, de principio a fin',
  subtitle:
    'Planificar, exponer, calibrar, medir e informar una estrella con un plan preparado: cinco estaciones, cada una con el número que entrega a la siguiente',
  objectives: [
    'Seguir una observación por sus cinco estaciones (plan, exposición, calibración, medida e informe) y nombrar lo que cada una entrega a la siguiente',
    'Leer las horas utilizables y la mejor masa de aire de un plan de noche, y decir qué supone un plan sobre el tiempo',
    'Elegir un objetivo y una meta de señal a ruido, planificar la exposición, calibrar con estrellas patrón, comprobar una imagen sintética con la predicción y combinar las incertidumbres en cuadratura',
    'Decir qué término de la incertidumbre final es el mayor y qué mejoraría más el número',
  ],
  steps: {
    'five-stations': {
      title: 'Cinco estaciones',
      body: '¿Puedes llevar una estrella de un plan a una magnitud que puedas informar, y decir lo buena que es? Una observación es una cadena. Un <strong>plan</strong> dice cuándo un objetivo está alto y a oscuras; una <strong>exposición</strong> es lo bastante larga para alcanzar una señal a ruido; una <strong>calibración</strong> convierte cuentas en una magnitud; una <strong>medida</strong> lee las cuentas de la imagen; y un <strong>informe</strong> da el número con aquello a lo que es bueno. Cada estación es un instrumento que ya conoces, y cada una entrega a la siguiente un número.\n\nLas primeras estaciones usan una noche preparada: el 29-01-2025 (Luna nueva), desde un sitio a 30° de latitud norte, con una estrella de magnitud 19 en el telescopio de 1,0 m de Las Cumbres. Después eliges tu propio objetivo y tu meta de señal a ruido y los llevas hasta el informe. Cada imagen y cada noche de estrellas patrón es <strong>sintética</strong>, y los valores de la instalación son los de la biblioteca de instrumentos; nadie ha observado esto. La primera estación es el planificador de noche.',
    },
    'station-when': {
      title: 'Estación 1: ¿cuándo está alta?',
      body: 'El planificador usa <strong>Régulo</strong> en lugar de la posición del campo. Lee las <strong>horas de oscuridad astronómica</strong> de esa noche y, para Régulo, las <strong>horas utilizables</strong> (por debajo de una masa de aire de 2, a oscuras) y la <strong>mejor masa de aire</strong> que alcanza.',
      fields: [
        { label: 'Horas de oscuridad astronómica' },
        { label: 'Régulo, horas utilizables' },
        { label: 'Régulo, mejor masa de aire' },
      ],
    },
    'station-weather': {
      title: 'Un plan supone noches despejadas',
      feedback: {
        close: 'Cerca. (previstas − ejecutadas) ÷ previstas, en porcentaje.',
        'wrong-order-of-magnitude': 'Decenas por ciento, no unos pocos ni todas.',
        off: 'visitas perdidas ÷ visitas previstas, × 100.',
      },
      body: 'Un plan para una noche no dice nada de las nubes. El <strong>planificador de estrategia</strong> de las investigaciones de estrategia de observación reparte tres visitas por noche en una quincena y saca el tiempo de una cadena declarada (el 60 por ciento de las noches despejadas, con persistencia). Lee su fila <strong>Visitas</strong>: cuántas visitas se ejecutaron de cuántas planificadas.',
      prompt:
        '¿Qué parte de las visitas planificadas se llevó el tiempo, en por ciento?',
      hints: [
        'Visitas perdidas = planificadas − ejecutadas; divide entre las planificadas.',
      ],
      worked:
        '(42 − 24) ÷ 42 = 42,9 por ciento. El planificador saca noches enteras perdidas de una cadena de tiempo con semilla; la fracción real en un sitio real es una estadística climática que la biblioteca no contiene, así que el número es un ejemplo sobre planes, no un pronóstico.',
    },
    'predict-the-limit': {
      title: 'Estación 2: ¿qué limita la exposición?',
      body: 'La estrella preparada es de magnitud 19 y el cielo oscuro del telescopio de 1,0 m es de 22 magnitudes por segundo de arco cuadrado. Queremos una señal a ruido de 50 en una exposición con una masa de aire de 1,1. Todavía no leas el planificador.',
      prompt: 'El mayor término del presupuesto de ruido será&hellip;',
      options: [
        'Los fotones de la propia estrella',
        'Los fotones del cielo en la abertura',
        'La corriente oscura',
        'El ruido de lectura de la cámara',
      ],
      hints: [
        'Pon el brillo de la estrella junto al del cielo, repartido en los segundos de arco cuadrados que contiene la abertura de la estrella, y pregunta cuál manda más luz a la abertura.',
      ],
      because:
        'Los fotones de la propia estrella, el 49 por ciento, con el ruido de lectura el 28 y el cielo el 23. Una estrella tan brillante contra un cielo oscuro está limitada por sí misma, no por el cielo como las más débiles.',
    },
    'station-expose': {
      title: 'Estación 2: ¿cuánto exponer la estrella preparada?',
      body: 'Usa el <strong>planificador de exposición</strong>: Las Cumbres 1,0 m en V, un brillo de <strong>19</strong>, una señal a ruido objetivo de <strong>50</strong>, una exposición y una masa de aire de <strong>1,1</strong> (la del plan). Pulsa <strong>Tomar la lectura</strong> para la <strong>exposición total</strong> y para el por ciento del ruido al cuadrado que viene de los <strong>fotones del objetivo</strong>.',
      fields: [
        { label: 'Exposición total' },
        { label: 'Parte de los fotones del objetivo' },
      ],
    },
    'choose-and-expose': {
      title: 'Otra vez la estación 2: elige tu objetivo y tu meta',
      body: 'Ahora la observación es tuya. En el <strong>planificador de exposición</strong> elige un telescopio de <strong>Las Cumbres</strong> en <strong>V</strong> (las estrellas patrón de la estación siguiente están en V), un <strong>brillo</strong> entre 15 y 21 para tu objetivo y una <strong>señal a ruido objetivo</strong> entre 20 y 100 como tu meta, con una exposición y una masa de aire de 1,1. Los objetivos débiles y las metas altas cuestan tiempo de exposición; si el plan no se alcanza en el límite el planificador lo dice y no muestra exposición.\n\nEscribe el brillo y la meta que elegiste y pulsa <strong>Tomar la lectura</strong> para la <strong>exposición total</strong> que pide.',
      fields: [
        { label: 'El brillo de tu objetivo' },
        { label: 'Tu meta de señal a ruido', unit: '×' },
        { label: 'Exposición total de tu plan' },
      ],
    },
    'station-calibrate': {
      title: 'Estación 3: ¿cuánto vale una cuenta?',
      body: 'El panel de <strong>calibración</strong> es una noche sintética de estrellas patrón cuyas magnitudes se conocen: ajusta el punto cero, la extinción del aire y un término de color a ellas, y dice qué deja sin saber la noche sobre un objetivo. Lee el <strong>punto cero a masa de aire 1</strong>, la <strong>extinción</strong> y la incertidumbre de una sigma de la <strong>magnitud calibrada de la estrella objetivo</strong>. El instrumento del panel es uno sintético propio; lo que pasa a la cadena es el tamaño de la incertidumbre que deja una noche de catorce patrones.',
      fields: [
        { label: 'Punto cero a masa de aire 1' },
        { label: 'Extinción del aire, k' },
        { label: 'Incertidumbre del objetivo calibrado' },
      ],
    },
    'predict-the-measure': {
      title: 'Lo que medirá tu imagen',
      body: 'Con el planificador viene una imagen sintética de exactamente tu plan, y la fotometría de abertura medirá su señal a ruido. El planificador no se muestra en este paso: estima primero.\n\nDa un intervalo en el que apostarías que cae el valor medido, dada tu meta.',
      unit: '×',
      prompt: 'La señal a ruido medida en tu imagen estará entre',
    },
    'take-your-frame': {
      title: 'Estaciones 4 y 5: tu imagen y tu número',
      body: 'Pon el planificador otra vez en tu plan: el mismo telescopio de Las Cumbres en V, brillo, meta, una exposición y una masa de aire de 1,1. Pulsa <strong>Tomar la lectura</strong> para la señal a ruido <strong>predicha</strong> para la abertura de la imagen y la <strong>medida</strong>. Escribe tu meta y la incertidumbre de la calibración que leíste en la estación 3. El instrumento convierte la señal a ruido predicha en la incertidumbre de fotones de la estrella en magnitudes (1,0857 ÷ la señal a ruido) y suma la calibración en cuadratura, la raíz de la suma de los cuadrados.',
      fields: [
        { label: 'Tu meta de señal a ruido', unit: '×' },
        { label: 'Señal a ruido predicha', unit: '×' },
        { label: 'Señal a ruido medida', unit: '×' },
        { label: 'Incertidumbre de la calibración (estación 3)' },
        { label: 'La incertidumbre de fotones de la estrella' },
        { label: 'Incertidumbre total de una sigma del informe' },
      ],
    },
    'which-term-dominates': {
      title: '¿Qué mejoraría más tu número?',
      body: 'Tu informe combina el término de fotones de la estrella y el de la calibración. Sus valores y tu total están junto a este paso, con el intervalo que diste para la señal a ruido medida.',
      compare:
        'Pon tu intervalo junto al valor medido: ¿cayó dentro?, y, si la imagen falló respecto de la predicción, ¿hacia qué lado?',
      prompt: '¿Qué cambio mejoraría más la incertidumbre final?',
      options: [
        'Calibrar mejor: reducir a la mitad el término de la calibración',
        'Recoger más luz de la estrella: una exposición más larga o un telescopio mayor',
        'Usar un filtro distinto',
        'Nada: esto es lo mejor que da la fotometría',
      ],
      misconceptions: [
        {
          say: 'Reducir a la mitad el término de la calibración baja el total solo una pequeña fracción cuando el término de fotones de la estrella es el mayor: en una suma en cuadratura el término mayor es casi todo.',
        },
        {
          say: 'La fotometría llega a 0,01 magnitudes y menos para estrellas brillantes; un suelo del aplanado ronda el uno por ciento, y la investigación siguiente, De fotones a un número, encuentra dónde toma el mando.',
        },
      ],
      hints: ['En una suma de cuadrados domina el término mayor.'],
      because:
        'Para metas de hasta 100 el término de fotones de la estrella es el mayor, así que más luz es lo que ayuda: doblar la señal a ruido lo reduce a la mitad. La calibración ya es pequeña y mejorarla más cambia poco hasta que se reduzca el ruido de fotones.',
    },
    'what-could-go-wrong': {
      title: 'Qué podría salir mal',
      body: 'La cadena dio un número, y cada estación supuso algo: una noche despejada, una calibración válida toda la noche, una imagen sin defectos.',
      prompt:
        'Nombra una suposición de una estación que podría fallar en una noche real, di qué verías si fallara y qué harías.',
    },
    'what-you-worked-out': {
      title: 'Lo que averiguaste',
      body: 'La estación 1 halló 8,1 horas utilizables con una masa de aire de 1,05 en una noche de Luna nueva, y el planificador de estrategia mostró que un plan de varias noches pierde el 43 por ciento de sus visitas con una cadena de tiempo declarada. La estación 2 pidió 59 segundos para una señal a ruido de 50 en la estrella preparada, limitada por sus propios fotones, y luego la exposición para el objetivo y la meta que elegiste. La estación 3 calibró con patrones a 0,008 magnitudes. Las estaciones 4 y 5 tomaron una imagen de tu plan, comprobaron que su señal a ruido predicha cerraba en tu meta y combinaron el término de fotones de la estrella con la calibración en cuadratura en una incertidumbre para tu informe. El término mayor, los fotones de la estrella, es el que hay que mejorar.\n\nCada imagen y noche de aquí es sintética y los valores de la instalación son los de la biblioteca; la cadena es una predicción con suposiciones declaradas, y deja fuera el error de aplanado y de resta de cielo, el amontonamiento, las nubes y una atmósfera cambiante. Para la estrella preparada la misma aritmética da 0,0234 magnitudes con los 49,45 predichos por el planificador; la siguiente investigación, <em>De fotones a un número</em>, la traza y encuentra dónde toma el mando un suelo de aplanado.',
    },
  },
};

export const A_NIGHT_AT_THE_TELESCOPE_DEEPER_ES = {
  steps: {
    'a-moonlit-night': {
      title: 'El mismo plan con una Luna brillante',
      feedback: {
        close: 'Cerca. La nueva exposición total ÷ 59,3.',
        'wrong-order-of-magnitude': 'Cerca de dos, no seis ni uno.',
        off: 'exposición con el cielo más brillante ÷ 59,3.',
      },
      body: 'Supón que la Luna estuviera sobre el horizonte y hiciera el cielo <strong>2 magnitudes</strong> más brillante (pon <strong>Cielo más brillante en</strong> en 2: un desplazamiento de ejercicio, no un modelo de luz lunar). Lee la nueva exposición total.',
      prompt:
        '¿Cuántas veces mayor es la exposición que con el cielo oscuro (59,3 segundos)?',
      hints: ['Divide la nueva exposición total entre 59,3.'],
      worked:
        '123,3 ÷ 59,3 = 2,08. El cielo es 6,3 veces más brillante pero la exposición solo se duplica, porque la mitad del ruido eran los fotones de la propia estrella, que el cielo no toca: para un objetivo brillante la Luna cuesta poco, para uno débil (la investigación del fondo de cielo) es toda la exposición.',
    },
    'two-exposures': {
      title: 'Dividir la exposición',
      feedback: {
        close: 'Cerca. Divide el nuevo total entre 59,3.',
        'wrong-order-of-magnitude': 'Un poco más de uno, no dos.',
        off: 'exposición de dos fotogramas ÷ exposición de uno.',
      },
      body: 'Devuelve el cielo a oscuro y pon el número de <strong>exposiciones</strong> en 2 (un telescopio puede no poder tomar una sola imagen larga). Lee el total.',
      prompt:
        '¿Cuántas veces mayor es el total que con una exposición (59,3 segundos)?',
      hints: ['Divide el total de dos exposiciones entre 59,3.'],
      worked:
        '70,5 ÷ 59,3 = 1,19. Cada imagen paga una vez el ruido de lectura de la cámara, así que dos imágenes llevan el doble de ruido de lectura, y los fotones de la estrella y del cielo se recogen igual se divida como se divida el tiempo.',
    },
  },
};

export const FROM_PHOTONS_TO_A_NUMBER_ES = {
  title: 'De fotones a un número',
  subtitle:
    'La cadena entera como un solo cálculo trazado: electrones, ruido, señal a ruido, magnitud, calibración y la incertidumbre que se arrastra en cada paso',
  objectives: [
    'Trazar una magnitud por la aritmética de una medida: electrones, ruido, señal a ruido, incertidumbre de la magnitud, magnitud instrumental y magnitud calibrada',
    'Arrastrar una incertidumbre por cada paso y combinar las independientes en cuadratura',
    'Decir cuánto cuesta reducir a la mitad la incertidumbre, y por qué no siempre son cuatro veces',
    'Hallar dónde un suelo sistemático (error de aplanado) supera al ruido de fotones',
  ],
  steps: {
    'a-number-from-photons': {
      title: 'Un número, trazado',
      body: 'La investigación anterior, <em>Una noche en el telescopio</em>, recorrió las estaciones de una noche y dejó la aritmética a los instrumentos. Esta escribe la aritmética de las cuatro últimas como una sola traza: los <strong>electrones</strong> que la estrella pone en su abertura, el <strong>ruido</strong> sobre ellos, la <strong>señal a ruido</strong> y la incertidumbre de la magnitud que implica, la <strong>magnitud</strong> de la estrella a partir de su tasa y la <strong>calibración</strong> sumada en cuadratura.\n\nEl planificador de exposición da los electrones y el ruido de una estrella de magnitud 19 en el telescopio de 1,0 m de Las Cumbres con una masa de aire de 1,1, una señal a ruido de 50 y una exposición. Todas las imágenes son sintéticas; el punto cero del planificador es un modelo de rendimiento con un rendimiento aportado de 0,5, un valor didáctico, no el del telescopio.',
    },
    'the-magnitude-uncertainty': {
      title: 'Paso 2: la incertidumbre de una magnitud',
      feedback: {
        close: 'Cerca. 1,0857 ÷ la señal a ruido.',
        'wrong-order-of-magnitude': 'Un par de centésimas de magnitud.',
        off: '1,0857 ÷ 49,45.',
      },
      body: 'La fila <strong>Predicho para la abertura de la propia imagen</strong> del planificador da los electrones de la estrella, su ruido y la señal a ruido. Una incertidumbre fraccionaria del flujo δF ÷ F es una incertidumbre en la magnitud de 2,5 ÷ ln 10 = 1,0857 veces eso. La incertidumbre fraccionaria es la inversa de la señal a ruido.',
      prompt:
        '¿Cuál es la incertidumbre de una sigma de la magnitud instrumental, con la señal a ruido predicha del planificador, en magnitudes?',
      hints: ['1,0857 dividido entre la señal a ruido.'],
      worked:
        '1,0857 ÷ 49,45 = 0,02195 magnitudes. Una regla para llevar en la cabeza: una señal a ruido de 100 son 0,011 magnitudes, y de 20 son 0,054.',
    },
    'the-rate-to-a-magnitude': {
      title: 'Paso 3: de electrones a una magnitud',
      feedback: {
        close: 'Cerca. Recuerda las 0,02 magnitudes que añadió el aire.',
        'wrong-order-of-magnitude': 'Una estrella débil: una estrella de magnitud 0 da mil millones de electrones por segundo, y esta da unos cien.',
        off: '−2,5 log₁₀(tasa ÷ punto cero), menos la extinción.',
      },
      body: 'La exposición fue de 59,3 segundos, así que la estrella entregó 5101 ÷ 59,3 = 86,0 electrones por segundo. Una estrella de magnitud 0 da, en esta configuración, <strong>3,50 × 10⁹</strong> electrones por segundo en el cenit (la abertura de 1,0 m a través de V con el rendimiento aportado). La magnitud observada es −2,5 log₁₀ del cociente. Con una masa de aire de 1,1 el aire ha atenuado la estrella 0,2 × 0,1 = 0,02 magnitudes, que se restituyen.',
      prompt: '¿Qué magnitud da la traza para la estrella?',
      hints: [
        'La magnitud observada es −2,5 log₁₀ de la tasa entre el punto cero.',
        'Luego devuelve la extinción que añadió el aire.',
      ],
      worked:
        '−2,5 log₁₀(86,0 ÷ 3,50×10⁹) = 19,02 observada; menos 0,02 del aire son 19,00 por encima de la atmósfera: la magnitud con la que empezó el plan. La traza cierra el círculo: las cuentas contienen la magnitud, con la incertidumbre del paso anterior.',
    },
    'the-calibration-term': {
      title: 'Paso 4: lo que añade la calibración',
      body: 'La noche sintética del panel de calibración deja un objetivo calibrado con cierta incertidumbre pequeña (es un instrumento distinto del del planificador; solo pasa el tamaño de la incertidumbre que deja una noche de catorce patrones). Lee el <strong>punto cero a masa de aire 1</strong> con su incertidumbre, y la incertidumbre de la <strong>estrella objetivo</strong> calibrada.',
      fields: [
        { label: 'Incertidumbre del punto cero' },
        { label: 'Incertidumbre del objetivo calibrado' },
      ],
    },
    'adding-in-quadrature': {
      title: 'Paso 5: el total',
      feedback: {
        close: 'Cerca. Eleva al cuadrado, suma, saca la raíz.',
        'wrong-order-of-magnitude': 'Unas dos centésimas de magnitud.',
        off: '√(0,02195² + 0,008²).',
      },
      body: 'Dos incertidumbres independientes: el término de fotones de la estrella del paso 2 y el de la calibración del paso 4.',
      prompt:
        '¿Cuál es la incertidumbre total de una sigma de la magnitud calibrada?',
      hints: ['La raíz cuadrada de la suma de los cuadrados.'],
      worked:
        '√(0,02195² + 0,008²) = √(0,000482 + 0,000064) = 0,0234 magnitudes, con los 49,45 predichos por el planificador sin redondear: el informe de la noche para la misma estrella da el mismo valor. El informe: V = 19,00 ± 0,02 (el segundo decimal es el último que sostiene la incertidumbre).',
    },
    'which-term-wins': {
      title: 'De dónde viene la incertidumbre',
      body: 'La traza llevó dos términos y un total de 0,0234 magnitudes.',
      prompt: '¿Qué afirmación respalda la traza?',
      options: [
        'El ruido de fotones de la estrella aporta cerca del 88 por ciento de la varianza, así que más luz mejora más el número',
        'La calibración aporta la mayor parte de la varianza, así que mejores patrones lo mejoran más',
        'Los dos aportan por igual',
        'La incertidumbre está dominada por la extinción de la atmósfera',
      ],
      misconceptions: [
        {
          say: 'La varianza de la calibración es 0,000064 frente a 0,000482 de la estrella: el 12 por ciento del total.',
        },
        {
          say: 'La extinción está dentro de los 0,008 de la calibración, que es el término menor.',
        },
      ],
      hints: ['Compara las dos varianzas, no las dos incertidumbres.'],
      because:
        'Las varianzas se suman: 0,000482 de 0,000546 es el 88 por ciento, de la estrella. Leer las proporciones en las varianzas, no en las incertidumbres, es la forma rápida de ver qué término atacar.',
    },
    'halve-it': {
      title: 'Reducir a la mitad la incertidumbre',
      body: 'El doble de señal a ruido reduce a la mitad el término de fotones. Pulsa <strong>Tomar la lectura</strong> para la exposición total con una señal a ruido objetivo de <strong>50</strong> y de <strong>100</strong> (lo demás sin cambiar); el instrumento divide.',
      fields: [
        { label: 'Exposición total, señal a ruido 50' },
        { label: 'Exposición total, señal a ruido 100' },
        { label: 'Veces mayor' },
      ],
    },
    'the-number-you-would-report': {
      title: 'El número que informarías',
      body: 'La traza termina con una magnitud y una incertidumbre: 19,00 ± 0,02.',
      prompt:
        'Escribe el resultado como una frase de informe: el número con su incertidumbre, la banda, a qué está calibrado y una cosa que supone.',
    },
    'what-you-worked-out': {
      title: 'Lo que averiguaste',
      body: 'Una estrella de magnitud 19 dio 5101 electrones con un ruido de 103: una señal a ruido de 49,5, que son 0,022 magnitudes. Su tasa, 86 electrones por segundo, dio 19,02 magnitudes observadas y 19,00 por encima de la atmósfera. La calibración añadió 0,008, en cuadratura: un total de 0,023 magnitudes, el 88 por ciento de la varianza de los fotones de la estrella. Reducir a la mitad la incertidumbre costó 3,2 veces la exposición, no 4, porque parte del ruido es de la cámara.\n\nLa traza es una predicción con suposiciones declaradas. El punto cero del planificador es un rendimiento aportado y el instrumento de la calibración es propio: la cadena muestra la aritmética, no un telescopio real. Deja fuera el error de aplanado, el amontonamiento y el cielo cambiante.',
    },
  },
};

export const FROM_PHOTONS_TO_A_NUMBER_DEEPER_ES = {
  steps: {
    'sweep-the-goal': {
      title: 'Dónde dejar de subir la meta',
      body: 'El término de fotones baja al subir la meta, y un aplanado nunca es perfecto: parte del error queda sea cual sea la exposición. Sube la <strong>señal a ruido objetivo</strong> por pasos y observa la fila <strong>Avisos</strong> del planificador y su <strong>exposición total</strong>. Pulsa <strong>Tomar la lectura</strong> para la exposición con una meta de 50. Luego encuentra la meta más baja con la que la fila Avisos nombra el aplanado, escríbela y toma la exposición ahí.\n\nLa decisión es dónde parar: una meta más allá de ese punto cuesta exposición y, dice el aviso, compra poco que el planificador pueda prometer.',
      fields: [
        { label: 'Exposición total, meta 50' },
        { label: 'La meta más baja con el aviso de aplanado' },
        { label: 'Exposición total con esa meta' },
        { label: 'Veces mayor que para la meta 50' },
      ],
    },
  },
};
