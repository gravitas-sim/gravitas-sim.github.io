export const THE_SATURATED_STAR_ES = {
  title: 'La estrella saturada',
  subtitle:
    'Qué hace una estrella muy brillante a su propia medida, qué hacen el desbordamiento de carga y los rayos cósmicos a sus vecinas y dónde es segura una medida',
  objectives: [
    'Predecir qué da la medida de una estrella muy brillante, hallar la exposición con la que la herramienta la rechaza y decir por qué',
    'Decir qué hace a un catálogo el error de magnitud de un flujo recortado',
    'Decir qué hace el desbordamiento de carga a las estrellas de la columna de una estrella saturada y por qué un píxel marcado se rechaza en vez de repararse a mano',
    'Decir qué hace la traza de un rayo cósmico a las estrellas que cruza y qué hace un observador al respecto',
  ],
  steps: {
    'a-bright-star': {
      title: 'La estrella más brillante de la imagen',
      body: 'Un CCD registra la luz acumulando electrones en cada píxel, y un píxel solo puede guardar cierto número: la <strong>capacidad máxima</strong>, 50&nbsp;000 electrones aquí. La imagen muestra una estrella muy brillante, <strong>S</strong>, entre otras más débiles. La herramienta de fotometría mide cada estrella y, cuando no puede fiarse de un número, lo <em>rechaza</em> y dice por qué: una estrella que rechaza se dibuja en naranja. Con la exposición con la que se abre, S se mide como las demás.\n\nLa imagen es <strong>sintética</strong>: la hizo un modelo, y los brillos de las estrellas y los electrones que pusieron en la imagen se conocen exactamente. Nadie la observó.',
    },
    'bright-star-predict': {
      title: '¿Cuál habría sido el número?',
      body: 'Con 5 segundos la herramienta mide S. Una exposición más larga deja que cada píxel reúna más electrones, y con 60 segundos la herramienta rechaza S. Supón que no lo hubiera hecho: sumaría la luz en un círculo alrededor de la estrella, como en todas las demás. Todavía no cambies la exposición.',
      prompt:
        'Sumado de todos modos con 60 segundos, el flujo de S sería&hellip;',
      options: [
        'casi el flujo verdadero, porque una estrella brillante es fácil de medir',
        'mucho menor, porque los píxeles más brillantes no pueden guardar más que la capacidad máxima',
        'mayor, porque la luz de más se derrama dentro del círculo',
        'imposible de decir sin más observaciones',
      ],
      hints: [
        'Un píxel es un cubo para electrones. ¿Qué hace una exposición más larga al cubo del centro de la estrella, donde la luz es más intensa?',
      ],
      because:
        'Mucho menor: los píxeles centrales guardan 50&nbsp;000 electrones cada uno y el resto de su luz no se registra.',
    },
    'refusal-exposure': {
      title: '¿Cuándo rechaza la herramienta a S?',
      body: 'Sube la <strong>Exposición</strong> un paso cada vez y mira la fila <em>Estrella S</em>. Detente en la exposición más corta con la que la herramienta rechaza S en vez de medirla, y toma ahí la fila <em>Exposición</em>. Después sigue hasta 60 segundos y lee qué habría sido la suma recortada.',
      fields: [{ label: 'Exposición más corta con la que se rechaza S' }],
    },
    'what-the-error-does': {
      title: 'Lo que el error hace a un catálogo',
      body: 'La fila <em>Estrella S</em> dice que la suma recortada sería cerca del 30 por ciento del flujo verdadero con 60 segundos, y la fila <em>Error de magnitud</em> lo convierte en magnitudes: cerca de 1,3 demasiado débil.',
      prompt:
        'Si esa suma recortada se catalogara, ¿qué haría una distancia calculada a partir del brillo de la estrella?',
      options: [
        'Saldría demasiado grande: la estrella parece más débil de lo que es, así que parece más lejana',
        'Saldría demasiado pequeña: una estrella demasiado débil parece más cercana',
        'Seguiría bien: el error de magnitud se cancela en una distancia',
        'Solo estaría mal si el color de la estrella también lo estuviera',
      ],
      misconceptions: [
        {
          say: 'Dalo la vuelta: para una estrella de potencia conocida, parecer más débil significa más distancia, no menos.',
        },
        {
          say: 'Nada en una distancia cancela un flujo equivocado. El error entra tal cual, un factor de tres en el flujo.',
        },
      ],
      hints: [
        '¿Qué parece más lejana, una vela que se ve débil o una que se ve brillante?',
      ],
      because:
        'Una distancia a partir del brillo supone que toda la luz que llegó se registró. Una estrella saturada registra menos, así que parece más débil, y la distancia sale demasiado grande; el color también sale mal, pero no es lo único que lo hace.',
    },
    'why-too-faint': {
      title: '¿Por qué demasiado débil?',
      body: 'La estrella es lo más brillante de la imagen, y la suma recortada se queda corta frente a su flujo verdadero.',
      prompt: '¿Por qué una estrella demasiado brillante sale demasiado débil?',
      options: [
        'Un píxel guarda como máximo la capacidad máxima, así que la luz de más no se registra y la suma se queda corta',
        'El telescopio no puede recoger tanta luz, así que la estrella llega atenuada',
        'La estrella es tan brillante que el ruido la oculta',
        'La herramienta resta demasiado cielo alrededor de una estrella brillante',
      ],
      misconceptions: [
        {
          say: 'La luz llegó: el modelo puso 5 millones de electrones en la imagen. Fueron los píxeles los que no pudieron guardarla.',
        },
        {
          say: 'El ruido de una estrella brillante es pequeño frente a su señal. El problema no es el ruido sino un límite duro a lo que guarda cada píxel.',
        },
        {
          say: 'El nivel del cielo es el mismo alrededor de cada estrella. El déficit está en los píxeles de la propia estrella.',
        },
      ],
      hints: [
        '¿Cuál es el mayor número de electrones que puede guardar un píxel?',
      ],
      because:
        'Cada píxel se satura en la capacidad máxima; la luz que llega cuando un píxel está lleno se pierde (o, como muestra el paso de la estela, se derrama a lo largo de la columna), y una suma de lo registrado se queda corta.',
    },
    'trail-predict': {
      title: 'Adónde va la carga de más',
      body: 'Activa el <strong>desbordamiento de carga</strong>. En un CCD la carga que un píxel lleno no puede guardar puede derramarse a lo largo de su columna hacia los píxeles de arriba y de abajo. <strong>N1</strong> y <strong>N2</strong> son estrellas débiles en la columna de S; <strong>C</strong> es una estrella débil en otro sitio. La imagen marca ahora los píxeles que recibieron carga derramada (magenta).',
      prompt: '¿Cuáles de las tres estrellas débiles rechazará la herramienta?',
      options: [
        'Ninguna: son débiles y están lejos de S',
        'N1 y N2, las de la columna de S',
        'Solo C',
        'Las tres',
      ],
      hints: [
        'La carga derramada viaja a lo largo de una columna, no a través de la imagen.',
      ],
      because:
        'N1 y N2: la carga se derrama hacia arriba y hacia abajo por la columna de S hasta agotarse, y una estela que atraviesa el círculo de una estrella se marca y se rechaza.',
    },
    trail: {
      title: 'La estela',
      body: 'Con el desbordamiento activado, cuenta cuántas de las estrellas débiles <strong>N1, N2 y C</strong> rechaza la herramienta, y lee en la fila <em>Desbordamiento</em> cuántos píxeles recibieron carga de píxeles saturados.',
      fields: [
        { label: 'Estrellas débiles rechazadas (de N1, N2, C)' },
        { label: 'Píxeles que recibieron carga desbordada' },
      ],
    },
    'a-ray': {
      title: 'Un rayo por el círculo',
      body: 'Ahora desactiva el desbordamiento y activa las <strong>trazas de rayos cósmicos</strong>, con S atenuada para que no esté saturada. Un rayo cósmico es una partícula cargada que cruza el detector y deja una traza de carga (cian). La herramienta rechaza las estrellas cuyo círculo cruza una traza.',
      prompt:
        'Una estrella débil que necesitas se rechaza porque una traza la cruza. ¿Qué hace un observador?',
      options: [
        'Tomar más exposiciones y combinarlas, de modo que ningún píxel reciba un impacto en más de una imagen',
        'Medirla de todos modos y restar el flujo de una traza típica',
        'Restar la mediana de toda la imagen',
        'Nada: un rayo cósmico es demasiado pequeño para importar',
      ],
      misconceptions: [
        {
          say: 'Una traza deposita una cantidad distinta en cada caso, fijada por el ángulo con que cruza. El número marcado está mal en una cantidad que nadie conoce; sin marcar, está mal en más de cinco veces su propio error en el modelo.',
        },
        {
          say: 'La mediana de una imagen es el cielo. No dice nada de la carga que una traza dejó en unos pocos píxeles.',
        },
        {
          say: 'Una traza pone unos mil electrones en cada píxel que cruza; una estrella débil puede tener menos que eso en su píxel más brillante.',
        },
      ],
      hints: ['Una traza cae en píxeles distintos en exposiciones distintas.'],
      because:
        'Combina varias exposiciones con un rechazo (una mediana o una media recortada): una traza está en una imagen en un lugar que las otras no tienen, y la combinación la elimina.',
    },
    'what-an-observer-does': {
      title: 'Qué hace un observador',
      body: `Lo que viste se reduce a una idea: <strong>un indicador de calidad es una
             negativa, y la negativa es la respuesta segura</strong>. Una estrella saturada
             se evita con una exposición más corta o con la estrella desenfocada, y se mide
             donde no se satura. Una estrella cruzada por un rayo cósmico se recupera
             combinando varias exposiciones con rechazo. Y un píxel marcado nunca se
             corrige a mano: se sustituye por una imagen mejor. Las imágenes son sintéticas
             y los efectos son modelos declarados, no un detector medido.`,
    },
  },
};

export const THE_SATURATED_STAR_DEEPER_ES = {
  steps: {
    'the-response': {
      title: 'Una respuesta que se curva antes de parar',
      body: 'Activa la <strong>no linealidad</strong>. Un detector real no registra los electrones linealmente hasta la capacidad máxima: la respuesta se curva cerca de ella. El modelo es aquí una curva declarada: lineal hasta un codo en 0,8 de la capacidad máxima y después una caída tipo tanh, de modo que un píxel lleno lee algo menos de 50&nbsp;000. El gráfico bajo la imagen muestra el máximo de cada estrella, registrado frente a la carga recogida. La línea vertical discontinua es el <strong>límite lineal</strong>, donde la respuesta está 1 por ciento por debajo de la recta.\n\nLa curva es <strong>una elección del modelo</strong>, no una medida de ningún detector. En uno real se mide, exponiéndolo a una luz uniforme y representando la salida frente a la exposición.',
    },
    'limit-before-full': {
      title: 'El límite viene antes del pozo completo',
      body: 'Con la no linealidad activada, la fila <em>Límite lineal</em> da la carga con la que la respuesta está 1 por ciento por debajo de la recta, y lo que lee un píxel lleno. La herramienta rechaza todo píxel por encima de ese límite. Un píxel de una estrella guarda 46&nbsp;000 electrones, por debajo de la capacidad máxima.',
      prompt: '¿Debería una medida de esa estrella usar el píxel?',
      options: [
        'No: está por encima del límite lineal, donde la cuenta se queda corta frente a la carga reunida, así que la línea que no hay que pasar es el límite y no la capacidad máxima',
        'Sí: está por debajo de la capacidad máxima, así que no está saturado',
        'Sí: el modelo corrige la curva, así que todo píxel por debajo de la capacidad máxima es exacto',
        'No: todo píxel con más de unos pocos miles de electrones se rechaza',
      ],
      misconceptions: [
        {
          say: 'El píxel no está lleno, pero la respuesta ya se ha curvado: por encima del límite la cuenta se queda corta en más de 1 por ciento frente a la carga. Lee el límite en la fila frente a la capacidad máxima.',
        },
        {
          say: 'La curva es aquí un modelo declarado, y la herramienta no aplica ninguna corrección; rechaza el píxel. La curva de un detector real habría que medirla antes.',
        },
        {
          say: 'El límite es una parte grande de la capacidad, no unos pocos miles de electrones. Compara los dos números de la fila Límite lineal.',
        },
      ],
      hints: [
        'Compara 46&nbsp;000 con los dos números de la fila Límite lineal: ¿cuál de ellos supera?',
      ],
      because:
        'La cuenta solo es fiable hasta el límite lineal, algo por debajo de la capacidad máxima. Un píxel entre el límite y la capacidad no está lleno, pero ya no lee lo que reunió, así que la herramienta lo rechaza.',
    },
    'brightest-measured': {
      title: '¿Cuánto puede brillar S y seguir midiéndose?',
      body: 'Con la no linealidad activada, sube la magnitud de S desde 12 (más brillante es más bajo). Halla la magnitud <strong>más brillante</strong>, con el medio punto de magnitud del control, con la que la herramienta todavía mide S en vez de rechazarla.',
      fields: [{ label: 'Magnitud más brillante aún medida' }],
    },
    'safe-exposure': {
      title: 'Elige una exposición para S',
      body: 'La estrella S es ahora de V = 11 y la no linealidad está activada. Vas a tomar una exposición de ella, y una mala elección te cuesta la estrella. Elige la <strong>Exposición</strong> más larga con la que la herramienta todavía mide S. Después compruébala donde la luz más cae sobre un solo píxel: pon la anchura del perfil en <strong>1,2</strong> píxeles, que lo submuestrea, y lee otra vez la fila <em>Estrella S</em>. Si ahora la herramienta rechaza S, tu exposición era demasiado larga para el lugar que puede ocupar en un píxel; elige de nuevo. Da la exposición que usarías.',
      fields: [{ label: 'La exposición que usarías para S' }],
    },
    'can-you-correct-it': {
      title: '¿Podría corregirse?',
      body: 'Aquí se conoce la curva, así que podría deshacerse: un píxel que lee 46&nbsp;000 electrones dice cuántos se recogieron. La herramienta rechaza en su lugar.',
      prompt:
        '¿Por qué rechazar es lo más seguro por defecto en un detector real?',
      options: [
        'La curva de un detector real hay que medirla, difiere de un píxel a otro y de una noche a otra, y un píxel lleno ha perdido toda su información',
        'Una corrección es imposible en principio: ninguna función puede invertirse',
        'La corrección cambia el ruido, así que ninguna estrella puede corregirse',
        'Las correcciones solo se permiten en las estrellas más brillantes',
      ],
      misconceptions: [
        {
          say: 'Una curva monótona puede invertirse cuando se conoce (el núcleo lo hace, y la comprobación muestra que recupera los electrones). La dificultad está en conocerla en un detector real.',
        },
        {
          say: 'El ruido crece donde la curva es plana, pero eso limita una corrección en vez de prohibirla; el problema mayor es conocer la curva y la meseta.',
        },
      ],
      hints: [
        '¿Podrías aplicar la corrección a un píxel lleno? ¿Qué lee, llegue la luz que llegue?',
      ],
      because:
        'La corrección necesita una curva medida, y falla en un píxel lleno, que lee la misma meseta llegue lo que llegue. Los observadores mantienen las estrellas por debajo del límite lineal y miden la curva (la curva de transferencia de fotones) antes de fiarse de una corrección.',
    },
    undersampled: {
      title: 'Una estrella más estrecha que dos píxeles',
      body: 'Fija la anchura del perfil en <strong>1,2 píxeles</strong>. Un perfil necesita una anchura de unos 2 píxeles para estar muestreado: más estrecho está <em>submuestreado</em>, y los píxeles ya no siguen su forma. El modelo ya integra el perfil sobre cada píxel cuadrado, así que los píxeles son exactos; lo que cambia es que dónde está la estrella <em>dentro</em> de su píxel decide ahora cuánta luz cae en el píxel más brillante. La fila <em>Muestreo</em> da el intervalo.',
    },
    'phase-predict': {
      title: 'Dos estrellas, un brillo',
      body: 'Dos estrellas entregan exactamente el mismo número de electrones. Una está en el centro de un píxel y la otra en su esquina. El perfil mide 1,2 píxeles de ancho.',
      prompt: 'Los píxeles más brillantes de las dos estrellas guardan&hellip;',
      options: [
        'la misma carga: las estrellas son igual de brillantes',
        'cargas que difieren en un factor de unos dos, así que una podría saturarse y la otra no',
        'cargas que difieren en unos pocos por ciento',
        'la misma carga solo si las estrellas están por encima del límite lineal',
      ],
      hints: [
        'En el centro la estrella cae en un píxel; en la esquina la comparten cuatro.',
      ],
      because:
        'Un factor de unos dos: el píxel del máximo guarda el 45 por ciento de la luz en el centro y el 24 en la esquina.',
    },
    'peak-share-by-phase': {
      title: 'El píxel del máximo, según la fase',
      body: 'Lee la fila <em>Muestreo</em> con una anchura de <strong>1,2</strong> píxeles y luego de <strong>2,8</strong>. Cada vez da la parte menor y la mayor de la luz de una estrella que guarda el píxel más brillante, según dónde esté la estrella dentro de su píxel.',
      prompt:
        '¿Qué afirmación apoyan las dos lecturas sobre lo bien que el píxel más brillante mide una estrella?',
      options: [
        'Con 1,2 píxeles guarda partes muy distintas para estrellas del mismo brillo, así que mide mal cuánta luz tiene una estrella; con 2,8 es una medida mucho más estable',
        'Es igual de buena medida con las dos anchuras, porque la parte es siempre cerca de una décima',
        'Es mejor medida con 1,2 píxeles, porque hay más luz en él',
        'No dice nada con ninguna de las dos: un píxel nunca guarda una parte de la luz de una estrella',
      ],
      misconceptions: [
        {
          say: 'Una décima es la parte con 2,8 píxeles. Con 1,2 la fila Muestreo da un intervalo que abarca un factor de cerca de dos.',
        },
        {
          say: 'La parte es mayor con 1,2, pero oscila con el lugar de la estrella en el píxel. Una medida que se mueve para la misma estrella no es mejor.',
        },
      ],
      hints: [
        'Compara lo ancho que es el intervalo entre la parte menor y la mayor con cada anchura, no lo grandes que son las partes.',
      ],
      because:
        'Lo que importa es el intervalo: con 1,2 píxeles el píxel del máximo guarda de cerca de una cuarta parte a casi la mitad de la luz solo por la fase, mientras que con 2,8 guarda del 9 al 11 por ciento. Dos estrellas iguales pueden diferir en un factor de dos en su píxel más brillante, así que que una estrella se sature depende de su lugar además de su brillo.',
    },
    'what-undersampling-costs': {
      title: 'Lo que cuesta el submuestreo',
      body: 'La fotometría suma el flujo en una apertura de radio 1,5 FWHM. La última cifra de la fila <em>Muestreo</em> es cuánto varía ese flujo, en porcentaje, al moverse la estrella dentro de su píxel; compárala, con 1,2 y con 2,8 píxeles, con cuánto varía la parte del píxel del máximo.',
      prompt:
        'Para una estrella que hay que medir, ¿qué coste del submuestreo importa más?',
      options: [
        'El píxel del máximo: que se sature depende del lugar de la estrella en el píxel, así que el límite lineal hay que aplicarlo a la parte mayor',
        'El flujo total: una estrella submuestreada tiene siempre el flujo equivocado',
        'Nada: toda imagen submuestreada es tan buena como una bien muestreada',
        'El cielo: el submuestreo cambia el nivel del cielo',
      ],
      misconceptions: [
        {
          say: 'El flujo total en una apertura proporcional varía aquí una fracción de por ciento; el submuestreo deja casi intacta la suma y distorsiona cómo se reparte entre píxeles.',
        },
        {
          say: 'Cuesta el significado del píxel del máximo, la precisión del centroide y la forma del perfil; la fotometría sobrevive porque la apertura suma la luz que comparten los píxeles.',
        },
      ],
      hints: [
        'Pon la anchura en 1,2 y luego en 2,8 y compara cuánto varía la parte del máximo con cuánto varía el flujo de la apertura.',
      ],
      because:
        'La suma sobrevive; el píxel del máximo no. Una estrella que es segura en la esquina de un píxel puede saturarse en su centro, así que la exposición segura la fija la parte mayor, como en el paso en que elegiste una exposición para S.',
    },
  },
};
