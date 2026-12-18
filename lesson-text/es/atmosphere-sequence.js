// Las investigaciones de atmósfera (Prompt 200) - español, paso a paso con ../atmosphere-sequence.js (D-R10-81).
// Sin lectura por una persona que lea español con fluidez; los mensajes que calculan los validadores están en español, en ../messages/atmosphere-sequence.js y ../messages/depth/atmosphere-sequence.js, y la lección los carga.

// Por qué Venus es caliente: paso a paso con el inglés.
export const WHY_VENUS_IS_HOT = {
  title: 'Por qué Venus es caliente',
  subtitle:
    'Qué da la luz del Sol por sí sola a un planeta, la diferencia que deja y qué la cierra',
  objectives: [
    'Decir qué es la temperatura de equilibrio de un planeta y qué no es',
    'Hallar la diferencia entre la temperatura de equilibrio de un planeta y la temperatura medida en su superficie, y leerla como un efecto invernadero solo donde lo es',
    'Ver que Venus, con la temperatura de equilibrio más baja, tiene la superficie más caliente',
    'Hallar por tanteo el único número que necesita una atmósfera gris para dar a Venus su temperatura superficial, y por qué una capa no puede',
  ],
  steps: {
    'two-temperatures': {
      title: 'Dos temperaturas para un planeta',
      body: 'La superficie de Venus está a 737 K, unos 464 &deg;C, más caliente que la de Mercurio, que está mucho más cerca del Sol. Esta investigación pregunta qué daría la luz del Sol por sí sola a cada planeta y qué queda de más.\n\nLa <strong>temperatura de equilibrio</strong> es la de un cuerpo negro que irradia exactamente la luz solar que el planeta absorbe. Depende de la distancia al Sol y del <strong>albedo de Bond</strong>, la fracción de la luz solar que un planeta refleja. No es la temperatura del suelo: es lo que el planeta irradiaría al espacio si la luz del Sol fuera todo lo que hay. Usa el instrumento para compararla con la temperatura medida en la superficie. Los modelos de aquí dejan fuera la convección, las nubes y cualquier calor interior del planeta, y el instrumento lo dice.',
    },
    'earth-sunlight-alone': {
      title: 'La Tierra: solo la luz solar',
      body: 'Empieza por casa. Con el planeta en <strong>Tierra</strong> y su propio albedo, lee la <strong>temperatura de equilibrio</strong> de la Tierra y la diferencia <strong>medida menos de equilibrio</strong>.',
      fields: [
        { label: 'Temperatura de equilibrio de la Tierra' },
        { label: 'Temperatura medida en la superficie menos de equilibrio' },
      ],
    },
    'venus-predict': {
      title: 'Venus: ¿más cerca, así que más caliente?',
      body: 'Venus está más cerca del Sol que la Tierra, así que llega más luz solar a lo alto de su atmósfera. Sus nubes son brillantes y reflejan al espacio buena parte de esa luz.',
      prompt:
        'La temperatura de equilibrio de Venus, solo con la luz solar, sería&hellip;',
      options: [
        'más alta que la de la Tierra, porque Venus está más cerca del Sol',
        'más o menos igual que la de la Tierra',
        'más baja que la de la Tierra, porque sus nubes reflejan mucha luz solar',
        'tan caliente como la superficie de Venus',
      ],
      hints: [
        'Lo que fija la temperatura es la luz solar que absorbe un planeta, no la que le llega. ¿Qué planeta se queda con la parte mayor?',
      ],
      because:
        'Venus absorbe solo una cuarta parte aproximada de la luz solar que le llega, y eso fija su temperatura de equilibrio por debajo de la de la Tierra, aunque esté más cerca del Sol. Los dos pasos siguientes la leen en el instrumento y la ponen junto a tu elección.',
    },
    'venus-sunlight-alone': {
      title: 'Venus: solo la luz solar',
      body: 'Pon el planeta en <strong>Venus</strong> y lee su temperatura de equilibrio, y la diferencia entre la temperatura medida en la superficie y ella.',
      fields: [
        { label: 'Temperatura de equilibrio de Venus' },
        { label: 'Temperatura medida en la superficie menos de equilibrio' },
      ],
    },
    'venus-prediction-compared': {
      title: 'Tu elección y el número que leíste',
      body: 'Debajo están tu elección y la temperatura de equilibrio que leíste para Venus.',
      compare:
        'Pon tu elección junto a la temperatura que leíste, y junto a la de la Tierra de dos pasos atrás: la luz solar sola da a Venus menos que a la Tierra.',
    },
    'what-the-gap-says': {
      title: '¿Qué dice la diferencia?',
      body: 'La superficie de Venus está 508 K más caliente de lo que puede dejarla la luz solar sola.',
      prompt: '¿Cuál es la lectura más razonable de esa diferencia?',
      options: [
        'La atmósfera retiene calor: la superficie está más caliente que la temperatura que el planeta irradia al espacio',
        'Venus tiene una fuente de calor interna mucho mayor que la luz solar que absorbe',
        'El albedo de Venus debe de estar mal, porque un planeta más caliente reflejaría menos',
        'La luz solar en Venus es mucho más fuerte de lo que usa el modelo',
      ],
      misconceptions: [
        {
          say: 'Venus no tiene una fuente de calor interna de ese tamaño. El calor del interior de un planeta es una fracción pequeña de la luz solar que absorbe, salvo en los planetas gigantes.',
        },
        {
          say: 'Incluso con el albedo de la Tierra, la temperatura de equilibrio de Venus sería de unos 299 K, muy lejos de 737 K. La diferencia es demasiado grande para ser un error de albedo.',
        },
      ],
      hints: [
        'Compara la temperatura que el planeta irradia al espacio con la temperatura de su suelo.',
      ],
      because:
        'El planeta en conjunto irradia lo que absorbe, a 229 K, desde lo alto de la atmósfera. El suelo está mucho más caliente porque una atmósfera espesa que absorbe radiación infrarroja deja escapar menos al espacio de lo que irradia el suelo, así que este debe estar más caliente para que el planeta emita lo que absorbe: un efecto invernadero.',
    },
    'six-bodies': {
      title: '¿La diferencia es siempre un efecto invernadero?',
      body: 'Recorre los demás cuerpos. Lee la diferencia de <strong>Marte</strong> (una atmósfera fina de dióxido de carbono) y la de <strong>Júpiter</strong>. Júpiter no tiene superficie: su fila compara el modelo con la temperatura del nivel de 1 bar, y Júpiter además emite calor propio.',
      fields: [
        { label: 'Marte: medida menos de equilibrio' },
        { label: 'Júpiter: medida (1 bar) menos de equilibrio' },
      ],
    },
    'the-one-layer-ceiling': {
      title: 'Lo máximo que puede hacer una capa por Venus',
      body: 'El efecto invernadero más sencillo es <strong>una capa</strong> que deja pasar la luz solar y absorbe una fracción del infrarrojo, la <em>emisividad</em>. Con el planeta en <strong>Venus</strong>, sube la emisividad y observa la temperatura del suelo que da el modelo de una capa. Luego lee la <strong>temperatura del suelo más alta que una capa puede dar a Venus</strong> y compárala con los 737 K medidos en la superficie.',
      fields: [
        {
          label:
            'La temperatura del suelo más alta que una capa puede dar a Venus',
        },
      ],
    },
    'would-more-layers-help': {
      title: '¿Ayudarían más capas?',
      body: 'Una capa no puede llevar el suelo de Venus ni cerca de su temperatura medida. Supón que Venus tuviera una segunda capa del mismo tipo sobre la primera, y una tercera sobre esa.',
      prompt: '¿Calentaría más el suelo una pila de capas del mismo tipo?',
      options: [
        'Sí: cada capa añadida devuelve más infrarrojo hacia abajo, así que el suelo sigue calentándose al añadir capas',
        'No: el techo que hallaste es lo máximo que puede hacer cualquier atmósfera por Venus',
        'No: las capas de arriba son más frías, así que no pueden calentar lo que hay debajo',
        'Depende del planeta: una pila ayudaría a la Tierra pero nunca a Venus',
      ],
      misconceptions: [
        {
          say: 'El techo es de una capa, no de las atmósferas. Una segunda capa absorbe lo que la primera deja pasar y devuelve una parte hacia abajo, así que también se calientan las capas de debajo.',
        },
        {
          say: 'Una capa más fría también irradia, y lo hace hacia abajo además de hacia arriba. Lo que una capa devuelve hacia abajo calienta lo que tiene debajo, sea cual sea su propia temperatura.',
        },
      ],
      hints: [
        '¿Qué pasa con el infrarrojo que atraviesa la primera capa? ¿Hacia dónde envía la segunda lo que absorbe?',
      ],
      because:
        'Sí. El techo es una propiedad de una capa: una sola lámina no puede calentar el suelo más allá de 2^(1/4) veces la temperatura de equilibrio. Cada capa añadida devuelve más infrarrojo a lo que tiene debajo, así que el suelo sigue calentándose. Una atmósfera gris es el límite de muchas capas finas, y el paso siguiente halla qué espesor necesita para Venus.',
    },
    'find-the-depth-for-venus': {
      title: 'Halla la profundidad óptica de Venus',
      body: 'Una <strong>atmósfera gris</strong> es otro modelo: la opacidad es la misma en todas las longitudes de onda y la atmósfera tiene una <strong>profundidad óptica</strong>, una medida de lo opaca que es toda la columna. Una columna lo bastante gruesa puede calentar el suelo sin límite. Con el planeta en <strong>Venus</strong>, mueve la profundidad óptica hasta que la temperatura del suelo del modelo gris coincida con la temperatura medida en la superficie, 737 K. Observa con qué pendiente sube la temperatura del suelo. Cuando coincida, toma la temperatura del suelo e introduce la profundidad óptica en la que te detuviste.',
      fields: [
        { label: 'La profundidad óptica en la que me detuve' },
        { label: 'Temperatura del suelo, modelo gris, a esa profundidad' },
      ],
    },
    'what-you-worked-out': {
      title: 'Lo que has deducido',
      body: 'La luz solar sola da a la Tierra 254 K y a Venus 229 K, y las superficies están a 288 K y 737 K: diferencias de 34 K y 508 K. Venus refleja la mayor parte de su luz solar, así que tiene la temperatura de equilibrio más fría y la superficie más caliente. La diferencia de Marte es una fracción de kelvin, y la de Júpiter no es en absoluto una diferencia de efecto invernadero. Una sola capa absorbente no puede dar a Venus más de 272 K; una atmósfera gris con una profundidad óptica de unos 142 sí puede. Son modelos de enseñanza: dejan fuera la convección, las nubes y la dependencia con la longitud de onda de la opacidad real, y el único número ajustado para Venus no es una medida de su atmósfera. El instrumento muestra ahora, en dos filas, la emisividad y la profundidad óptica que dan la temperatura medida, para que las pongas junto a las que hallaste.',
    },
  },
};

// Dos modelos de efecto invernadero: paso a paso con el inglés.
export const TWO_GREENHOUSE_MODELS = {
  title: 'Dos modelos de efecto invernadero',
  subtitle:
    'Una sola capa y una atmósfera gris, los mismos planetas y por qué los números difieren',
  objectives: [
    'Ajustar la temperatura superficial de la Tierra con una emisividad de una capa y con una profundidad óptica gris, y decir por qué los dos números difieren',
    'Decir qué significa el número libre de cada modelo y qué deja fuera cada uno',
    'Ver qué modelo puede alcanzar la temperatura superficial de Venus y cuál no',
    'Leer el perfil de temperatura de una atmósfera gris y el error de la aproximación de Eddington',
  ],
  steps: {
    'two-models': {
      title: 'Dos maneras de modelar un efecto invernadero',
      body: 'Los dos modelos parten del mismo planeta: la luz solar llega, el planeta está en equilibrio de energía y la temperatura de equilibrio es aquella a la que irradia. Difieren en cómo la atmósfera absorbe el calor del suelo.\n\nEl modelo de <strong>una capa</strong> es una sola lámina con una <em>emisividad</em> entre 0 y 1. El modelo <strong>gris</strong> es una columna con una <em>profundidad óptica</em> de arriba abajo y la misma opacidad en todas las longitudes de onda, resuelto aquí con la aproximación de Eddington. Cada uno tiene un número libre y ninguno es el otro con otro nombre. Ajustarás los dos a la Tierra, Marte y Venus.',
    },
    'earth-numbers-predict': {
      title: '¿Coincidirán los dos números?',
      body: 'Ajustarás cada modelo a la temperatura superficial medida de la Tierra, 288 K: la emisividad de una capa en el primero, la profundidad óptica de una columna gris en el segundo. No toques aún el instrumento.',
      prompt: 'Los dos números que dan a la Tierra 288 K serán&hellip;',
      options: [
        'el mismo número, pues es un planeta a una temperatura',
        'números distintos, pues una emisividad y una profundidad óptica son magnitudes distintas',
        'iguales, pero solo si la atmósfera es fina',
        'imposibles de hallar: ningún modelo puede dar a la Tierra 288 K',
      ],
      hints: [
        'Piensa en el intervalo que puede tomar cada número. ¿Hay algo que obligue a que una emisividad y una profundidad óptica sean iguales?',
      ],
      because:
        'Números distintos. Una emisividad es la parte del infrarrojo que absorbe una lámina y no puede pasar de 1; una profundidad óptica fija lo opaca que es toda una columna y no tiene límite superior. Los dos pueden reproducir 288 K y no tienen por qué coincidir. Los pasos siguientes los hallan, y el que sigue los pone junto a tu elección.',
    },
    'find-earths-emissivity': {
      title: 'La Tierra en el modelo de una capa',
      body: 'Pon el planeta en <strong>Tierra</strong>. Mueve la <strong>emisividad</strong> hasta que la temperatura del suelo de una capa coincida con la temperatura superficial medida de la Tierra, 288 K. Toma la temperatura del suelo e introduce la emisividad en la que te detuviste.',
      fields: [
        { label: 'La emisividad en la que me detuve' },
        { label: 'Temperatura del suelo, una capa, a esa emisividad' },
      ],
    },
    'find-earths-depth': {
      title: 'La Tierra en el modelo gris',
      body: 'Ahora el modelo gris. Con el planeta aún en <strong>Tierra</strong>, mueve la <strong>profundidad óptica</strong> hasta que la temperatura del suelo gris coincida con 288 K. Toma la temperatura del suelo e introduce la profundidad óptica en la que te detuviste.',
      fields: [
        { label: 'La profundidad óptica en la que me detuve' },
        { label: 'Temperatura del suelo, modelo gris, a esa profundidad' },
      ],
    },
    'earth-numbers-compared': {
      title: 'Tu elección y tus dos números',
      body: 'Debajo están tu elección y la emisividad y la profundidad óptica en las que te detuviste.',
      compare:
        'Pon tu elección junto a tu pareja de números: dos modelos ajustados a una temperatura dan dos números distintos para un planeta.',
    },
    'same-planet-different-numbers': {
      title: 'El mismo planeta, números distintos',
      body: 'Tus dos números, la emisividad en un modelo y la profundidad óptica en el otro, dan los dos a la Tierra su 288 K medido.',
      prompt: '¿Por qué son distintos los dos números?',
      options: [
        'Son magnitudes distintas: una emisividad es la parte que absorbe una lámina, y una profundidad óptica fija lo opaca que es toda una columna, capa a capa',
        'Uno de los dos modelos está sencillamente mal para la Tierra y su número debe ignorarse',
        'La emisividad debe ser siempre igual a la profundidad óptica si los modelos son correctos',
        'La profundidad óptica cuenta las nubes y la emisividad no',
      ],
      misconceptions: [
        {
          say: 'Una emisividad no puede pasar de 1, y una profundidad óptica puede ser mucho mayor que 1. No son la misma magnitud, y los modelos coinciden en una temperatura del suelo, no en lo que dicen de la atmósfera.',
        },
      ],
      hints: ['¿Cuál es el valor más grande que puede tomar cada número?'],
      because:
        'Los dos reproducen 288 K, y los dos se ajustan a la única medida. Lo que afirman de la atmósfera es distinto, y ninguno se ha medido: un número ajustado a una temperatura superficial no es una observación de la atmósfera.',
    },
    'venus-both': {
      title: 'Venus en los dos modelos',
      body: 'La superficie de Venus está a 737 K y su temperatura de equilibrio es 229 K.',
      prompt: '¿Qué modelo puede dar la temperatura superficial de Venus?',
      options: [
        'los dos, cada uno con una emisividad o profundidad óptica adecuada',
        'solo el modelo gris, con una profundidad óptica grande',
        'solo el modelo de una capa, con una emisividad cercana a 1',
        'ninguno: la luz solar sola no puede',
      ],
      hints: [
        '¿Cuál de los dos números tiene un valor máximo posible y cuál puede seguir creciendo? ¿Qué le hace eso a la temperatura del suelo?',
      ],
      because:
        'Solo el modelo gris. Una capa no puede pasar de 2^(1/4) = 1,19 veces la temperatura de equilibrio, 272 K para Venus, mientras que la temperatura del suelo de una atmósfera gris sigue subiendo con su profundidad óptica.',
    },
    'venus-the-two-limits': {
      title: 'Venus: cada modelo en su límite',
      body: 'Pon el planeta en <strong>Venus</strong>. Empuja cada deslizador hasta donde llegue, la emisividad en el modelo de una capa y la profundidad óptica en el gris, y lee la temperatura del suelo que da cada uno al final de su deslizador. Luego pon las dos junto a los 737 K medidos de Venus. Por qué Venus es caliente busca la profundidad gris de Venus y halla la que coincide; aquí la pregunta es qué modelo puede alcanzarla.',
      fields: [
        {
          label: 'Temperatura del suelo, una capa, con la emisividad al máximo',
        },
        {
          label:
            'Temperatura del suelo, modelo gris, con la profundidad al máximo',
        },
      ],
    },
    'what-you-worked-out': {
      title: 'Lo que has deducido',
      body: 'La Tierra necesita una emisividad en el modelo de una capa y una profundidad óptica en el modelo gris: dos números para un planeta, porque son dos magnitudes distintas. Venus no tiene solución en el modelo de una capa, cuyo suelo no puede pasar de 1,19 veces la temperatura de equilibrio, y necesita una atmósfera gris muy profunda. Cada número se ajusta a una sola temperatura superficial; ninguno es una medida de la atmósfera. Los pasos más profundos miran Marte, el perfil dentro de una atmósfera gris y dónde la opacidad gris deja de ser una buena descripción.',
    },
  },
};

// El Sol que gira (Prompt 194, parte 2): paso a paso con el inglés.
export const THE_TURNING_SUN = {
  title: 'El Sol que gira',
  subtitle:
    'Catorce días de imágenes, un grupo de manchas seguido a través del disco y la rotación del Sol a partir de él',
  objectives: [
    'Leer la latitud y la longitud de una mancha en una imagen del Sol, con la incertidumbre de colocarla, y decir por qué una cerca del borde se lee peor',
    'Seguir un grupo de manchas durante días hasta una velocidad y un periodo de rotación, y corregirlo por el movimiento propio de la Tierra',
    'Decir qué es una mancha solar y por qué las manchas a distintas latitudes giran a distinta velocidad',
    'Decir qué pueden y qué no pueden mostrar dos grupos sobre cómo gira el Sol, y por qué dos latitudes no pueden fijar tres coeficientes',
  ],
  steps: {
    'fourteen-days': {
      title: 'Catorce imágenes del Sol',
      body: 'El 4 de mayo de 2024 el Sol mostraba un puñado de <strong>manchas</strong> oscuras. Durante los trece días siguientes cruzaron su cara. Las imágenes de aquí son una por día, a las 12:00 UT, del Observatorio de Dinámica Solar (crédito SDO/NASA y el equipo científico de HMI). Son <strong>imágenes de vista previa</strong>, hechas para mirarlas: su fuente dice que no son para análisis científico, así que lo que leas de ellas es una lectura didáctica con una incertidumbre, no astrometría. Los dos círculos, G1 y G3, son dos grupos marcados por el autor con una regla declarada; nadie más ha marcado estas imágenes.\n\nLas imágenes son catorce, del 4 al 17 de mayo. La serie de irradiancia que usa El poder del Sol tiene trece filas: seis días medidos (del 4 al 9 de mayo) y siete filas rellenadas. Los recuentos de regiones numeradas de NOAA no se obtuvieron, así que nada de aquí es un recuento de regiones.\n\nPon el día en 1 y luego en 5 y observa G1, una mancha pequeña cerca del centro del disco.',
    },
    'which-way': {
      title: '¿Hacia dónde van las manchas?',
      body: 'En estas imágenes el norte está arriba y el este a la izquierda. Avanza el día de 1 a 6 y sigue a G1.',
      prompt: 'A través de la cara, las manchas se mueven&hellip;',
      options: [
        'desde el borde izquierdo hacia el derecho, de este a oeste',
        'desde el borde derecho hacia el izquierdo, de oeste a este',
        'hacia arriba, hacia el polo norte',
        'nada: una mancha se queda donde está y la cara del Sol solo se ilumina',
      ],
      misconceptions: [
        {
          say: 'Una mancha está en un lugar fijo del Sol, y se mueve por la imagen porque el Sol gira: avanza el día y mira dónde está G1 en cada uno.',
        },
      ],
      hints: ['Mira la posición horizontal de G1 el día 1 y el día 5.'],
      because:
        'Desde la izquierda, el este, hacia la derecha, el oeste. El Sol gira en el mismo sentido en que los planetas lo rodean, así que las manchas entran por el borde este y salen por el oeste.',
    },
    'read-a-position': {
      title: '¿Dónde está G1 en el Sol?',
      body: 'Una imagen muestra el Sol plano; lo que quieres es dónde está una mancha en la esfera. El instrumento hace la geometría, a partir de la inclinación del polo del Sol hacia nosotros y la longitud de Carrington del meridiano central, ambas de JPL Horizons. La cruz empieza sobre G1 el día 1. Lee su <strong>latitud</strong> y su <strong>longitud desde el meridiano central</strong>, en grados. El este es negativo.',
      fields: [
        { label: 'Latitud de G1 el día 1' },
        { label: 'Longitud de G1 desde el meridiano central el día 1' },
      ],
    },
    'how-far-in-three-days': {
      title: '¿Cuánto gira en tres días?',
      body: 'Pon el día en <strong>4</strong> y lee la longitud de G1 en la fila de la <strong>marca del autor</strong>. Luego calcula cuánto gira cada día, del día 1 al día 4.',
      fields: [
        { label: 'Longitud de G1 el día 4' },
        { label: 'Cuánto giró cada día, del día 1 al día 4 (grados por día)' },
      ],
    },
    'track-the-group': {
      title: 'El seguimiento completo',
      body: 'Elige <strong>G1</strong> con el primer día 1 y el último día 9. El segundo instrumento toma todas las marcas de G1 que no están demasiado cerca del borde (seis días) y ajusta una recta a la longitud frente al tiempo. Lee la <strong>velocidad sinódica</strong>, la velocidad vista desde la Tierra, con su incertidumbre, y el <strong>periodo sinódico</strong>: lo que tarda una vuelta de 360 grados a esa velocidad.',
      fields: [
        { label: 'Velocidad sinódica de G1 (grados por día)' },
        { label: 'El periodo sinódico' },
      ],
    },
    'longer-or-shorter': {
      title: 'El periodo propio del Sol',
      body: 'Tus 27,3 días son el tiempo desde que una mancha nos mira hasta que la misma mancha vuelve a mirarnos.',
      prompt:
        'El periodo de rotación propio del Sol, respecto de las estrellas, será&hellip;',
      options: [
        'menor que 27,3 días: la Tierra ha avanzado, así que la mancha tiene que girar algo más de una vuelta para volver a mirarnos',
        'mayor que 27,3 días: el movimiento de la Tierra arrastra la mancha hacia atrás',
        'el mismo: la Tierra está demasiado lejos para importar',
      ],
      hints: [
        '¿Se queda quieto el lugar desde el que miras mientras la mancha gira?',
      ],
      because:
        'Menor. Mientras la mancha giraba, la Tierra se movió alrededor del Sol en el mismo sentido, así que la mancha tiene que girar 360 grados más el ángulo que ha recorrido la Tierra mientras tanto antes de volver a mirarnos. Los 27,3 días se midieron desde un lugar en movimiento. El paso siguiente quita el movimiento de la Tierra de la velocidad.',
    },
    'the-sidereal-period': {
      title: 'Respecto de las estrellas',
      body: 'Suma el movimiento propio de la Tierra, unos 0,96 grados al día a lo largo del ecuador del Sol, a la velocidad sinódica. Lee la <strong>velocidad sideral</strong> y el <strong>periodo sideral</strong>.',
      fields: [
        { label: 'Velocidad sideral de G1 (grados por día)' },
        { label: 'El periodo sideral' },
      ],
    },
    'what-is-a-spot': {
      title: '¿Qué es una mancha solar?',
      body: 'Has seguido una durante una semana. Se quedó a una latitud, y por eso pudiste seguirla, y giró con el Sol.',
      prompt: 'Una mancha solar es&hellip;',
      options: [
        'una zona de la superficie del Sol más fría que su entorno, y por eso más oscura, donde campos magnéticos intensos retienen el calor',
        'un agujero en la superficie del Sol por el que vemos un interior oscuro',
        'una nube de gas frío delante del Sol',
        'un planeta que pasa por delante del Sol',
      ],
      misconceptions: [
        {
          say: 'No hay agujero: una mancha es parte de la superficie. Solo parece oscura junto a la superficie más caliente que la rodea, como un carbón parece oscuro junto a una llama. Sigue brillando.',
        },
        {
          say: 'Una nube o un planeta no se quedarían a una latitud girando con el Sol durante una semana: G1 lo hizo. Una mancha pertenece al Sol.',
        },
      ],
      hints: ['¿Qué dice que se quede a una latitud y gire con el Sol?'],
      because:
        'Una zona más fría donde campos magnéticos intensos retienen el calor de abajo. Es oscura solo por contraste y pertenece al Sol, así que seguirla es seguir el giro del propio Sol.',
    },
    'what-you-worked-out': {
      title: 'Lo que has deducido',
      body: 'Has leído el lugar de una mancha en el Sol a partir de una imagen plana, con una incertidumbre, has seguido a G1 durante seis días hasta 13,17 &plusmn; 0,06 grados al día vista desde la Tierra, y lo has corregido por el movimiento de la Tierra hasta 14,13 &plusmn; 0,06 respecto de las estrellas, un periodo de 25,5 días. Una mancha es una zona más fría de la superficie y pertenece a ella. Dos límites que conviene recordar: las imágenes son de vista previa, así que estas son lecturas didácticas y no astrometría, y G1 es un grupo pequeño, así que esto es una sola latitud. Los pasos más profundos siguen a un segundo grupo a otra latitud y preguntan qué pueden y qué no pueden mostrar dos grupos.',
    },
  },
};

// El poder del Sol (Prompt 194, parte 2): paso a paso con el inglés.
export const THE_SUNS_POWER = {
  title: 'El poder del Sol',
  subtitle:
    'Un flujo medido en la Tierra, llevado a una unidad astronómica, y la luminosidad y la temperatura del Sol a partir de él',
  objectives: [
    'Llevar un flujo medido en la Tierra a una unidad astronómica con la distancia Tierra–Sol, y decir por qué hay que hacer la corrección',
    'Convertir un flujo a una unidad astronómica en la luminosidad y la temperatura efectiva del Sol, y compararlas con el Sol de la investigación Color y temperatura',
    'Decir qué incluye y qué no incluye el intervalo de una media de valores diarios',
    'Decir qué haría a una media contar como medidas de cero las filas de relleno de un archivo, y por qué son datos que faltan',
  ],
  steps: {
    'a-flux-above-the-air': {
      title: 'Luz solar medida sobre el aire',
      body: 'El instrumento <strong>TSIS-1 TIM</strong> mide la irradiancia total del Sol, toda la luz solar por un metro cuadrado de cara al Sol, sobre la atmósfera. Los valores diarios de aquí son de LASP (crédito LASP/equipo TSIS-1 TIM): los seis días medidos del 4 al 9 de mayo de 2024, los seis primeros de las catorce imágenes de El Sol que gira. El archivo tiene trece filas en total; el instrumento cubre los seis días medidos, y las otras siete filas aparecen más adelante. Los recuentos de regiones de NOAA de estos días no se obtuvieron. El instrumento da la irradiancia <strong>en la Tierra</strong>, y la Tierra no siempre está a la misma distancia del Sol.',
    },
    'flux-at-one-au': {
      title: 'Llévalo a una unidad astronómica',
      body: 'La luz solar se reparte sobre una esfera, así que el flujo cae con el cuadrado de la distancia. El 4 de mayo la Tierra estaba a 1,00844 UA del Sol. Lee el flujo en la Tierra y el flujo llevado a <strong>1 UA</strong>: el flujo por la distancia en UA, al cuadrado.',
      fields: [
        { label: 'El flujo en la Tierra el 4 de mayo (W/m²)' },
        { label: 'El flujo a 1 UA (W/m²)' },
      ],
    },
    'power-predict': {
      title: '¿Cuánta potencia en total?',
      body: 'Tomaste el flujo a 1 UA: la potencia por cada metro cuadrado de una esfera alrededor del Sol, tan lejos de él como la Tierra. El Sol envía esa potencia por cada metro cuadrado de la esfera, en todas las direcciones.',
      prompt: 'La potencia total del Sol, su luminosidad, será de unos&hellip;',
      options: [
        '4 × 10²⁶ W',
        '4 × 10²⁰ W',
        '4 × 10³² W',
        '1361 W, igual que el flujo',
      ],
      hints: [
        'El flujo es la potencia por un metro cuadrado. ¿Cuántos metros cuadrados tiene la esfera entera?',
      ],
      because:
        'Unos 4 × 10²⁶ W, 400 billones de billones de vatios: 1361 W por metro cuadrado por 2,8 × 10²³ metros cuadrados. El paso siguiente lo lee en el instrumento con todos los días medidos.',
    },
    luminosity: {
      title: 'La luminosidad y la temperatura del Sol',
      body: 'Usa los seis días, con la corrección activada. El instrumento lleva cada uno a 1 UA, toma la media y multiplica por el área de la esfera. La temperatura es la que necesitaría una superficie negra del tamaño del Sol para irradiar esa potencia. Lee la <strong>luminosidad</strong> en unidades de 10<sup>26</sup> W y la <strong>temperatura efectiva</strong>.',
      fields: [
        { label: 'La luminosidad del Sol (× 10²⁶ W)' },
        { label: 'La temperatura efectiva' },
      ],
    },
    'forget-the-au': {
      title: '¿Y si se omite la corrección?',
      compare:
        'Pon tu predicción de la potencia del Sol junto a la luminosidad que leíste: el flujo por cada metro cuadrado a 1 UA, por los 2,8 × 10²³ metros cuadrados de una esfera de radio 1 UA, es la potencia total del Sol.',
      body: 'Desactiva la corrección y lee otra vez la luminosidad. La Tierra estaba entre 1,0084 y 1,0096 UA del Sol esos días.',
      prompt: '¿Por qué sale más baja, y cuánto?',
      options: [
        'La Tierra estaba algo más lejos de 1 UA, así que cada flujo es menor que a 1 UA: un 1,8 por ciento demasiado baja',
        'El Sol emitió un 1,8 por ciento menos de potencia esos días que cualquier otro',
        'Omitirla no cambia nada: un flujo es un flujo',
        'La Tierra estaba más cerca de 1 UA, así que el flujo es mayor y la luminosidad demasiado alta',
      ],
      misconceptions: [
        {
          say: 'La corrección es por dónde estaba la Tierra, no por lo que hizo el Sol. A 1 UA los seis días difieren en menos de un 0,1 por ciento; el resto del 1,8 por ciento es la distancia.',
        },
        {
          say: 'Un flujo cae con el cuadrado de la distancia, así que depende de dónde se midió. Dos flujos solo son comparables a una misma distancia.',
        },
      ],
      hints: [
        '¿La distancia de la Tierra esos días es mayor o menor que 1 UA?',
      ],
      because:
        'La Tierra estaba entre un 0,8 y un 1 por ciento más lejos que 1 UA, así que cada flujo es de un 1,7 a un 1,9 por ciento menor que a 1 UA. Omitir la corrección da una luminosidad un 1,8 por ciento demasiado baja y una temperatura de 5746 K en vez de 5772 K.',
    },
    'what-you-worked-out': {
      title: 'Lo que has deducido',
      body: 'Un flujo medido en la Tierra se lleva a 1 UA con la distancia, y seis días dan 1361,2 W/m<sup>2</sup> a 1 UA. Multiplicado por el área de una esfera es una luminosidad de 3,828 &times; 10<sup>26</sup> W, y una superficie del tamaño del Sol tendría que estar a 5772 K para irradiarla. La corrección importa: omitirla da una luminosidad un 1,8 por ciento demasiado baja. La serie tiene trece filas: los seis días medidos que se usan aquí y siete filas rellenadas que no son medidas del Sol. Los pasos más profundos miran qué muestran los seis días, cuán segura es la media y qué deja fuera.',
    },
  },
};

// ¿Qué tan caliente está el lado diurno?: paso a paso con el inglés (Prompt 202).
export const HOW_HOT_IS_THE_DAY_SIDE = {
  title: '¿Qué tan caliente está el lado diurno?',
  subtitle:
    'Una profundidad de eclipse, un cuerpo negro y lo que deja fuera una temperatura de brillo',
  objectives: [
    'Decir qué mide la profundidad de un eclipse secundario y por qué es una parte de la luz y no una temperatura',
    'Convertir la profundidad de un eclipse en una banda en una temperatura de brillo y decir qué supone esa temperatura',
    'Ver por qué cuatro profundidades con ruido dan cuatro temperaturas dispersas y un solo ajuste de cuerpo negro',
    'Ver por qué la conversión se niega cuando la luz reflejada podría importar, y qué puede y qué no puede decir una banda que marca menos',
  ],
  steps: {
    'a-planet-behind-its-star': {
      title: 'Un planeta detrás de su estrella',
      body: 'Cuando un planeta pasa detrás de su estrella, la luz baja en la parte que le corresponde al planeta. Esa bajada es la <strong>profundidad del eclipse secundario</strong>. Un júpiter caliente está tan cerca de su estrella que esa parte es de unos pocos miles de partes por millón (ppm). El modelo trata al planeta como un cuerpo negro uniforme a una sola temperatura y halla la profundidad en una banda como la radiancia del planeta entre la de la estrella, por el cuadrado de la razón de radios. Al revés, una profundidad da una <strong>temperatura de brillo</strong>: la temperatura del cuerpo negro que daría esa profundidad en esa banda.\n\nLas profundidades de esta investigación son <strong>sintéticas</strong>: generadas con el modelo y con ruido, con la temperatura verdadera anotada en un manifiesto que puedes leer al final. No se comparó ninguna tabla publicada.',
    },
    'one-band': {
      title: 'El planeta X: una banda',
      body: 'El planeta X tiene una razón de radios de 0,12 y una estrella a 6000 K. Con la luz reflejada en <strong>suponer que no hay</strong>, lee la <strong>temperatura de brillo</strong> de la <strong>banda C</strong>.',
      fields: [{ label: 'Temperatura de brillo, banda C' }],
    },
    'four-bands': {
      title: 'Cuatro bandas, cuatro temperaturas',
      body: 'El planeta X es un solo planeta a una sola temperatura. Con la luz reflejada todavía en <strong>suponer que no hay</strong>, lee la temperatura de brillo de cada una de las cuatro bandas y anota la <strong>más alta</strong> y la <strong>más baja</strong>.',
      fields: [
        { label: 'La más alta de las cuatro' },
        { label: 'La más baja de las cuatro' },
      ],
    },
    'why-the-scatter': {
      title: '¿Por qué no coinciden las cuatro?',
      body: 'Las cuatro temperaturas de brillo que leíste para el planeta X no eran iguales.',
      prompt: '¿Cuál es la lectura más razonable de esa dispersión?',
      options: [
        'El lado diurno tiene de verdad cuatro temperaturas distintas, una por banda',
        'Cada profundidad tiene ruido, así que las cuatro lecturas se dispersan alrededor de un solo valor',
        'Las bandas tienen anchuras distintas, así que deben dar temperaturas distintas',
        'El modelo ha fallado y hay que tirar sus números',
      ],
      misconceptions: [
        {
          say: 'Aquí el planeta es un solo cuerpo negro, por construcción: la dispersión es ruido. Un planeta real podría tener temperaturas distintas en bandas distintas, pero no se notaría por una dispersión de este tamaño.',
        },
        {
          say: 'Un cuerpo negro da la misma temperatura en una banda ancha que en una estrecha; el modelo ya integra sobre cada banda.',
        },
      ],
      hints: [
        'Cada profundidad se da con un ruido de 40 ppm. ¿Qué tan grande es frente a las profundidades?',
      ],
      because:
        'Una profundidad de unos cientos a unos miles de ppm con 40 ppm de ruido da una temperatura incierta en decenas de kelvin, así que cuatro lecturas de un cuerpo negro se dispersan en esa medida. Los pasos siguientes preguntan si una sola temperatura ajusta las cuatro.',
    },
    'one-blackbody-predict': {
      title: '¿Ajustará un cuerpo negro las cuatro?',
      body: 'Vas a mover una curva de cuerpo negro hasta que pase lo más cerca posible de las cuatro profundidades del planeta X. El instrumento da un chi cuadrado para la curva: cuánto se alejan las profundidades de ella, en unidades de su ruido.',
      prompt:
        '¿Qué tan bien ajustará la mejor temperatura única las cuatro profundidades?',
      options: [
        'Mal: cuatro profundidades que no coinciden no pueden estar en una curva, y el chi cuadrado será de cientos',
        'Bien: una temperatura pasa por las cuatro con un margen de más o menos su ruido, y el chi cuadrado será pequeño',
        'Bien, pero solo si a cada banda se le da una temperatura propia',
        'No se puede decir hasta mover la curva',
      ],
      hints: [
        'Las cuatro temperaturas difieren tanto como lo permite su ruido. ¿Qué dice eso de una curva que pase por las cuatro?',
      ],
      because:
        'Bien. Las cuatro profundidades difieren más o menos lo que su ruido, así que una temperatura pasa por las cuatro dentro de él. El paso siguiente halla esa temperatura a mano, y el que sigue pone tu elección junto a tu propio chi cuadrado.',
    },
    'match-by-hand': {
      title: 'Ajusta a mano las cuatro profundidades',
      body: 'Mueve <strong>Mi temperatura de cuerpo negro</strong> hasta que la curva pase por los cuatro puntos, y sigue hasta que moverla en cualquier sentido haga mayor el chi cuadrado. El instrumento da un <strong>chi cuadrado</strong>: cuánto se alejan las cuatro profundidades de tu curva, en unidades de su ruido. Es de 4 o menos cuando un modelo ajusta bien cuatro profundidades. Toma el chi cuadrado y anota la temperatura en la que te detuviste.',
      fields: [
        { label: 'La temperatura en la que me detuve' },
        { label: 'Su chi cuadrado' },
      ],
    },
    'one-blackbody-compared': {
      title: 'Tu elección y tu chi cuadrado',
      body: 'Abajo están tu elección y la temperatura y el chi cuadrado en los que te detuviste.',
      compare:
        'Pon tu elección junto a tu propio chi cuadrado: una sola temperatura ajusta las cuatro bandas del planeta X tan bien como lo permite el ruido, que es la vara con la que se mide al planeta Y.',
    },
    'reflected-light': {
      title: '¿Y si parte de esa luz es reflejada?',
      body: 'Un planeta a 8 radios de su estrella también refleja luz estelar, como máximo cerca de 0,3 de la que le llega. Pon <strong>Luz reflejada</strong> en <strong>tenerla en cuenta</strong> y cuenta cuántas de las cuatro bandas convierte aún el modelo en temperatura.',
      fields: [{ label: 'Bandas convertidas en temperatura' }],
    },
    'planet-y-first-look': {
      title: 'El planeta Y: el planeta X con un cambio',
      body: 'El planeta Y es el planeta X con un solo cambio. Tiene la misma estrella y la misma razón de radios. Pon el planeta en <strong>Planeta Y</strong> y la luz reflejada de nuevo en <strong>suponer que no hay</strong>. Toma la temperatura de brillo de cada una de las cuatro bandas y mira qué banda marca menos.',
      fields: [
        { label: 'Banda A' },
        { label: 'Banda B' },
        { label: 'Banda C' },
        { label: 'Banda D' },
      ],
    },
    'planet-y-cause': {
      title: '¿Qué podría hacer que una banda marque menos?',
      body: 'Una banda del planeta Y marca muy por debajo de las otras tres, y las otras tres no se han movido respecto al planeta X.',
      prompt: '¿Qué podría hacer que una sola banda marque menos?',
      options: [
        'La luz de esa banda viene de un lugar más frío que la luz de las otras tres',
        'Esa banda tiene otra anchura, así que un cuerpo negro le da otra temperatura',
        'Es ruido: 40 ppm de ruido pueden mover una banda tanto como esto',
        'El planeta está más frío en todas partes, y esa banda es la única que lo muestra',
      ],
      misconceptions: [
        {
          say: 'Un cuerpo negro da la misma temperatura en una banda ancha que en una estrecha; el modelo ya integra sobre cada banda, y el planeta X tenía las mismas bandas.',
        },
        {
          say: 'El ruido movió las cuatro bandas del planeta X unos 100 K en total. Una caída de este tamaño en una banda, con las otras tres sin cambio, no es eso.',
        },
        {
          say: 'Un planeta más frío en todas partes bajaría todas las bandas. Aquí tres bandas coinciden con el planeta X y solo una se mueve.',
        },
      ],
      hints: [
        'Compara las tres bandas que no se movieron con la que sí. ¿Qué cambiaría una y dejaría las otras?',
      ],
      because:
        'El planeta Y es el planeta X con una piel más fría que es opaca en la banda C y transparente en las otras tres. Donde la piel es opaca, la banda muestra la temperatura de la piel, 2^(&minus;1/4) de la del planeta; en las bandas transparentes se ve el planeta. Eso es lo que incluye el modelo y lo que ponen a prueba los pasos siguientes.',
    },
    'what-a-dip-says': {
      title: '¿Qué dice la caída?',
      body: 'La banda C del planeta Y marca menos que las otras tres.',
      prompt: '¿Cuál es la lectura más razonable?',
      options: [
        'El lado diurno está más frío en todas partes, así que todas las bandas deberían bajar juntas',
        'Esa banda ve una capa más fría y más alta, que una sola piel isoterma puede reproducir; los datos no dicen qué absorbente es, ni que la piel sea la única causa',
        'La banda muestra que el planeta tiene una atmósfera de un gas en particular',
        'Un cuerpo negro no puede bajar, así que la profundidad de esa banda debe ser un error',
      ],
      misconceptions: [
        {
          say: 'Las otras tres bandas coinciden con el planeta X. Solo una banda baja, que es lo que haría una capa que absorbe en esa banda.',
        },
        {
          say: 'Una profundidad en una banda es coherente con un absorbente en esa banda bajo los supuestos del modelo. No dice cuál es, y otras causas podrían dar la misma caída.',
        },
        {
          say: 'Un planeta visto a través de una capa más fría sí se ve más frío en la banda donde la capa es opaca. El modelo lo incluye: una banda solo puede ser una caída, nunca un aumento.',
        },
      ],
      hints: ['Compara las tres bandas que no se movieron con la que sí.'],
      because:
        'El modelo pone una piel isoterma sobre el planeta. Donde la piel es opaca, la banda muestra la temperatura más baja de la piel. Eso reproduce la caída, y otras cosas también podrían; los datos son una profundidad en una banda y no dicen nada de qué es el absorbente.',
    },
    'what-you-worked-out': {
      title: 'Lo que has deducido',
      body: 'La profundidad de un eclipse es una parte de la luz, unos pocos miles de ppm para un júpiter caliente. En una banda se convierte en una temperatura de brillo, la temperatura de un cuerpo negro que da esa profundidad, solo si dices que la luz reflejada es pequeña: a 8 radios planetarios el instrumento no convierte sin eso. Cuatro profundidades con ruido se dispersan unos 100 K alrededor de un cuerpo negro a 2090 K. Una banda que marca menos es coherente con una capa más fría en esa banda bajo un modelo de una piel; no nombra el absorbente. Las profundidades eran sintéticas, generadas de un planeta a 2100 K con un ruido anotado, y no se comparó ninguna tabla publicada.',
    },
  },
};

// Fases y albedo: paso a paso con el inglés (Prompt 202).
export const PHASES_AND_ALBEDO = {
  title: 'Fases y albedo',
  subtitle:
    'La curva de fase de un planeta, una esfera de Lambert y el albedo que da',
  objectives: [
    'Decir por qué la luz que refleja un planeta sigue su fase, como la de la Luna',
    'Leer un albedo geométrico en una curva de fase y convertirlo en el albedo de Bond de una esfera de Lambert',
    'Hallar el albedo que ajusta a mano y por chi cuadrado',
    'Ver una curva que una esfera de Lambert no describe y decir por qué el modelo no da albedo para ella',
  ],
  steps: {
    'reflected-light-has-phases': {
      title: 'Luz que sigue la fase',
      body: 'Un planeta brilla por luz estelar reflejada, así que lo que vemos cambia con su fase, como la de la Luna en Fases y eclipses. Con <strong>ángulo de fase 0</strong> el planeta está lleno, detrás de su estrella; a 90 grados está iluminado a medias; a 180 grados es nuevo. Para una <strong>esfera de Lambert</strong>, que dispersa la luz por igual en todas las direcciones, la curva tiene una sola forma, y su altura es el <strong>albedo geométrico</strong>.\n\nLas curvas de aquí son <strong>sintéticas</strong>: generadas con un modelo y con ruido, con la verdad anotada en un manifiesto. No se comparó ninguna tabla publicada.',
    },
    'match-by-hand': {
      title: 'Ajusta la curva a mano',
      body: 'Pon el planeta en <strong>Planeta P</strong> y mueve <strong>Mi albedo geométrico</strong> hasta que la curva pase por los puntos. Sigue hasta que moverlo en cualquier sentido haga mayor el chi cuadrado: tú decides cuándo más movimiento ya no ayuda. El instrumento da un chi cuadrado para tu albedo; para 24 puntos es cercano a 23 cuando un modelo ajusta. Toma el chi cuadrado y anota el albedo en el que te detuviste.',
      fields: [
        { label: 'El albedo en el que me detuve' },
        { label: 'Su chi cuadrado' },
      ],
    },
    'full-phase-albedo': {
      title: 'El planeta P: el albedo que ajusta',
      body: 'El planeta P está a 10 radios planetarios de su estrella. El instrumento ajusta una esfera de Lambert a sus 24 puntos. Lee el <strong>albedo geométrico que ajusta</strong> y el <strong>albedo de Bond</strong> de esa esfera, y pon el primero junto al albedo que hallaste a mano.',
      fields: [
        { label: 'Albedo geométrico de la esfera de Lambert que ajusta' },
        { label: 'Albedo de Bond de esa esfera' },
      ],
    },
    'why-three-halves': {
      title: '¿Por qué es mayor el albedo de Bond?',
      body: 'El albedo de Bond que da el instrumento para el planeta P no es el mismo número que el albedo geométrico que hallaste a mano.',
      prompt: '¿Por qué son distintos?',
      options: [
        'El albedo geométrico es el brillo a fase llena frente a un disco blanco plano; el de Bond cuenta la luz enviada en todas las direcciones, y una esfera de Lambert envía 3/2 de lo que sugiere su brillo a fase llena',
        'El albedo de Bond incluye el calor propio del planeta',
        'Los dos números son la misma cantidad medida dos veces, y la diferencia es ruido',
        'El albedo de Bond es siempre el doble del geométrico',
      ],
      misconceptions: [
        {
          say: 'Ningún albedo incluye el calor propio del planeta: los dos son fracciones de la luz estelar reflejada.',
        },
        {
          say: 'Son cantidades distintas: una es el brillo a fase llena, la otra la parte de toda la luz reflejada en todas las direcciones.',
        },
        {
          say: 'El factor es 3/2 para una esfera de Lambert y otro número para otro tipo de esfera: viene de la función de fase.',
        },
      ],
      hints: [
        'La integral de fase es la integral de la curva de fase sobre todos los ángulos; para una esfera de Lambert es 3/2.',
      ],
      because:
        'El albedo de Bond es el albedo geométrico por la integral de fase, 3/2 para una esfera de Lambert. Descansa en el supuesto de que la superficie dispersa como una de ellas.',
    },
    'planet-q-predict': {
      title: 'El planeta Q se ve igual',
      body: 'El planeta Q está a la misma distancia y su curva sube y baja casi igual. Su ruido es el mismo que el del planeta P.',
      prompt: '¿Describirá una esfera de Lambert la curva del planeta Q?',
      options: [
        'Sí: cualquier curva que sube hacia la fase llena es una esfera de Lambert',
        'Sí, con otro albedo',
        'No: la forma es algo distinta de la de una esfera de Lambert, y los puntos con este ruido bastan para mostrarlo',
        'No se puede decir: un ajuste nunca dice que un modelo esté mal',
      ],
      hints: [
        'Piensa en el chi cuadrado que alcanzaste para el planeta P y en lo que te decía de un modelo que ajusta. ¿Qué daría un modelo que no ajusta?',
      ],
      because:
        'La forma de la curva del planeta Q es la de otro tipo de esfera, y los puntos son lo bastante precisos para mostrarlo. El paso siguiente la ajusta a mano, y el que sigue pone tu elección junto a tu propio chi cuadrado más bajo.',
    },
    'planet-q-best-fit': {
      title: 'El planeta Q: lo mejor que puedes hacer',
      body: 'Pon el planeta en <strong>Planeta Q</strong> y mueve <strong>Mi albedo geométrico</strong> hasta el chi cuadrado más bajo que alcances. Sigue hasta que moverlo en cualquier sentido haga mayor el chi cuadrado. Toma el chi cuadrado y anota el albedo en el que te detuviste.',
      fields: [
        { label: 'El albedo en el que me detuve' },
        { label: 'Su chi cuadrado' },
      ],
    },
    'planet-q-compared': {
      title: 'Tu elección y tu chi cuadrado más bajo',
      body: 'Abajo están tu elección y el albedo y el chi cuadrado en los que te detuviste. El instrumento ajusta el planeta Q de la misma manera y lee 82 para 23 grados de libertad, muy por encima de los 41,7 que una esfera de Lambert verdadera no pasa 99 veces de cada 100, así que no da albedo: un número sería solo el albedo de una esfera de Lambert, y este planeta no lo es. La curva se generó con una esfera de Lommel-Seeliger, que está en el manifiesto.',
      compare:
        'Pon tu elección junto a tu propio chi cuadrado más bajo: una curva de forma casi igual puede fallar en puntos precisos, y la negativa del instrumento es el mismo hallazgo al que llegaste a mano.',
    },
    'what-you-worked-out': {
      title: 'Lo que has deducido',
      body: 'La luz reflejada sigue la fase. Una esfera de Lambert da una curva de una sola forma cuya altura es el albedo geométrico, 0,35 para el planeta P, y el albedo de Bond es 3/2 de él, 0,52. Hallaste el albedo moviéndolo hasta que el chi cuadrado dejó de bajar. El albedo que se obtiene es el de una esfera de Lambert: donde una curva no es lambertiana, como la del planeta Q, ningún albedo baja el chi cuadrado, y el modelo no da albedo y lo dice. Los dos planetas eran sintéticos, con la verdad anotada, y no se comparó ninguna tabla publicada.',
    },
  },
};

export default {
  'why-venus-is-hot': WHY_VENUS_IS_HOT,
  'two-greenhouse-models': TWO_GREENHOUSE_MODELS,
  'the-turning-sun': THE_TURNING_SUN,
  'the-suns-power': THE_SUNS_POWER,
  'how-hot-is-the-day-side': HOW_HOT_IS_THE_DAY_SIDE,
  'phases-and-albedo': PHASES_AND_ALBEDO,
};
