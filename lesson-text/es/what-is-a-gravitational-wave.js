// =============================================================================
// what-is-a-gravitational-wave - es
// -----------------------------------------------------------------------------
// A shadow of ../what-is-a-gravitational-wave.js carrying only its words. Laid
// over the English lesson by mergeTranslation() in ../i18n.js, so anything
// absent here keeps its English and nothing here can reach the lesson's
// machinery: no scenario name, no seed, no widget id, no numeric answer, no
// probe.
//
// Arrays line up by index with the English. `null` means "not translated";
// that entry keeps its English.
// =============================================================================

export default {
  title: '¿Qué es una onda gravitacional?',
  subtitle:
    'Una primera mirada a qué se mueve, qué viaja y qué siente un detector',
  series: 'Ondas gravitacionales',
  duration: '30-40 min',
  level: 'Principiante, sin conocimientos previos de física',
  objectives: [
    'Decir en qué se diferencia una onda gravitacional de la luz, del sonido y de la gravedad que ya está ahí',
    'Decir qué tiene que estar haciendo una fuente: cambiar, y no ser igual en todas las direcciones',
    'Describir el estiramiento y la compresión que produce una onda al pasar, perpendiculares a su avance',
    'Conectar una órbita con una señal que se repite, y una órbita que se encoge con una señal que sube',
    'Explicar con palabras corrientes cómo un observatorio mide un cambio de longitud',
    'Distinguir una ilustración, un modelo y una observación en la misma pantalla',
  ],
  steps: {
    'travel-without-shining': {
      title: 'Algo puede viajar sin brillar',
      body: 'Hay dos objetos en el lienzo, girando uno alrededor del otro. Están en pausa y no emiten nada de luz: ni brillo, ni color, nada que un telescopio pudiera fotografiar.\n\nComprométete con una respuesta antes de seguir. No se espera que sepas esta.',
      prompt:
        'Si estos dos objetos no emiten nada de luz, ¿podríamos aun así averiguar que se mueven?',
      options: [
        'No: sin luz no hay nada que detectar',
        'Sí: toda masa curva el espacio, y una masa en movimiento puede mandar esa curvatura hacia fuera como una perturbación que viaja',
        'Sí: los oiríamos, porque el sonido viaja por el espacio',
        'Solo si algo cercano los iluminara',
      ],
      because:
        'Sí, y por la segunda vía. La masa curva el espacio a su alrededor, y cuando la masa se mueve de la manera adecuada esa curvatura no se queda quieta: una onda en ella viaja hacia fuera, a la velocidad de la luz, llevando energía. Esa onda es una onda gravitacional, y de eso trata el resto de la investigación. Las dos respuestas equivocadas que conviene nombrar: no hay sonido, porque el sonido necesita aire y no lo hay entre aquí y allí, y no hace falta que nada ilumine el par, porque lo que sale de él no es luz. Guarda la respuesta que diste; «Cuenta la historia» te la vuelve a preguntar.',
      tip: 'Los dos discos son un dibujo de dónde dice el modelo que están los objetos. No son una fotografía, y nada en esta investigación lo es.',
    },
    'meet-the-two-objects': {
      title: 'Conoce a los dos objetos',
      body: 'Antes de seguir, conócelos bien.\n\nHaz clic en cada uno en el lienzo, o usa <strong>Objetos de esta actividad</strong> debajo de la lectura, que hace lo mismo desde el teclado. La ficha que se abre da su masa, en unidades de la del Sol.\n\nLo que estás mirando es una <strong>ilustración</strong>. Las posiciones salen de un cálculo, y la distancia entre los dos está a escala; los discos en sí son marcadores de tamaño fijo, no imágenes de nada. No hay ninguna fotografía de un par de agujeros negros, y nunca la habrá de esta clase.',
      checklist: [
        'Selecciona el primer objeto y lee su masa en la ficha',
        'Selecciona el segundo y lee la suya',
        'Fíjate en que las dos fichas dicen lo mismo: una masa y una posición',
        'Di en voz alta cuál es más pesado, y aproximadamente por cuánto',
      ],
      tip: 'La separación en pantalla se mide en radios de Schwarzschild de las dos masas juntas —una unidad honesta— y se irá encogiendo a lo largo de la investigación. El tamaño de cada disco no es la medida de nada.',
    },
    'gravity-is-already-here': {
      stage: { gwSource: { name: 'La fuente' } },
      title: 'La gravedad ya está aquí',
      body: 'Una sola masa, quieta, ya curva el espacio a su alrededor. Esa curvatura es la razón de que las cosas caigan, y está ahí mire alguien o no.\n\nLa palabra importante es <em>quieta</em>. Nada de esa curvatura cambia. No viaja. No llega. No hay ninguna onda, porque no hay nada ondulando.\n\nEl panel de al lado sigue dibujando la binaria del laboratorio. En esta pantalla, la fuente es la del lienzo.',
      prompt:
        'Una sola masa que nunca se mueve. ¿Qué le llega a un observador lejano?',
      options: [
        'Una atracción constante, que no cambia, y ninguna onda que viaje',
        'Un chorro de ondas gravitacionales, extendiéndose hacia fuera para siempre',
        'Nada en absoluto, porque la gravedad necesita movimiento',
        'Una onda, pero solo si el observador se mueve',
      ],
      because:
        'Una atracción constante, y nada más. Esta es la distinción sobre la que gira toda la investigación: un <em>campo</em> gravitacional es lo que ya hay alrededor de cualquier masa, y una <em>onda</em> gravitacional es un cambio en él que viaja. Una estrella quieta tiene lo primero y no produce nada de lo segundo. Qué hace falta para producir lo segundo es el tema del paso siguiente.',
      tip: 'Compáralo con una lámpara: la luz que ya hay en la habitación no es una emisión de radio. Las dos son electromagnéticas, y solo una es una señal que va a alguna parte.',
      hints: [
        'Un campo y una onda son distintos: uno siempre está ahí, la otra es un cambio que viaja.',
        '¿Cambia algo en esta masa?',
      ],
      misconceptions: [
        {
          say: 'Una masa en reposo crea un campo, no una onda: una onda necesita que el campo cambie.',
        },
        { say: 'Una masa quieta sí atrae. Lo que le falta es una onda.' },
      ],
    },
    'a-sphere-that-breathes': {
      stage: { gwSource: { name: 'La fuente' } },
      title: 'Ahora haz que se mueva',
      body: `La misma masa, y ahora está haciendo algo: en el lienzo es una
             esfera que pulsa. Pulsa <strong>Reproducir / pausar</strong>. Todo
             el cuerpo se hincha y se encoge, una y otra vez, manteniéndose
             exactamente esférico todo el tiempo. El panel sigue dibujando la
             binaria del laboratorio; en esta pantalla, mira el lienzo.
             \n\nEsto es muchísimo movimiento. Antes de mirar qué sale de
             ahí, comprométete con lo que esperas.`,
      prompt: 'Una estrella perfectamente esférica que pulsa. ¿Qué radia?',
      options: [
        'Nada: el campo fuera de una esfera depende solo de su masa, y esa no está cambiando',
        'Ondas gravitacionales, porque se mueve y las masas en movimiento radian',
        'Ondas gravitacionales, pero más débiles que las de un binario de la misma masa',
        'Una onda constante cuya intensidad depende de la rapidez del pulso',
      ],
      because:
        'Nada en absoluto, y esta es la pantalla que rompe la regla con la que llega casi todo el mundo. «Las masas en movimiento producen ondas gravitacionales» no es la regla. El campo fuera de <em>cualquier</em> cuerpo con simetría esférica depende de su masa total y de nada más: ni de su tamaño, ni de la rapidez con que ese tamaño cambia. Así que una esfera puede pulsar tan violentamente como quieras y el exterior no puede notarlo. Ese resultado es el teorema de Birkhoff, y en relatividad general es exacto, no una aproximación. Lo que tiene que cambiar no es la posición de la masa sino la <em>forma</em> de su distribución.',
      tip: 'Observa el lienzo mientras pulsa, y busca cualquier cosa que salga de él.',
    },
    'change-the-shape': {
      stage: { gwSource: { name: 'La fuente' } },
      title: 'Cambia la forma, en vez del tamaño',
      body: `Ahora pon <strong>Qué está emitiendo</strong> en <em>un sistema
             binario</em>. La misma masa total, en el mismo sitio, pero ahora
             la masa está en dos grumos que giran uno alrededor del otro, así
             que la <em>forma</em> de la distribución cambia según giran.
             \n\nEsa es la diferencia. Mira los anillos.`,
      checklist: [
        'Pon «Qué está emitiendo» en «un sistema binario»',
        'Pulsa Reproducir y mira cómo salen anillos del par',
        'Vuelve a ponerlo en «una esfera que pulsa»: dejan de salir anillos y los antiguos se alejan',
        'Vuelve a ponerlo en «un sistema binario»',
      ],
      tip: 'Los anillos son una ilustración de la propagación, no el cálculo de una onda. Lo que sí es real en ellos es que sale una cresta por cada ciclo y sigue viajando; su velocidad en pantalla es una decisión de representación, y la lectura lo dice.',
    },
    'what-has-to-change': {
      title: '¿Qué tiene que cambiar?',
      body: 'Las tres pantallas anteriores pusieron tres fuentes en el lienzo. Aquí están de nuevo como objetos corrientes y no como posiciones de un control:\n\n<strong>A.</strong> Una bola pesada, quieta.\n\n<strong>B.</strong> Una bola pesada que se hincha y se encoge —más grande, más pequeña, más grande— manteniéndose una esfera perfecta todo el tiempo.\n\n<strong>C.</strong> Dos bolas pesadas girando una alrededor de la otra.\n\nUna de las tres emite ondas gravitacionales. Responde a partir de lo que viste, y di la regla para ti antes de comprometerte.',
      prompt: '¿Cuál produce una onda gravitacional que viaja?',
      options: [
        'A, porque tiene la masa más concentrada',
        'B, porque se mueve y la masa en movimiento produce ondas',
        'C, porque la disposición de su masa cambia de forma vista desde fuera',
        'Las tres, porque las tres tienen masa',
      ],
      because:
        'Solo C. B es la respuesta equivocada interesante y merece la pena detenerse en ella: la bola se mueve de verdad, cada parte de ella acelerando hacia dentro y hacia fuera, y aun así no emite nada. Una esfera perfecta se ve igual desde fuera por mucho que pulse, así que desde lejos nada de ella cambia y no hay nada que mandar. Así que «la masa en movimiento produce ondas» no es la regla. La regla es que la masa tiene que estar dispuesta de forma <em>desigual</em> y que esa disposición tiene que ir <em>cambiando</em>, que es exactamente lo que hacen dos objetos girando uno alrededor del otro. La misma regla cubre un caso que no has visto: una estrella perfectamente redonda que gira sobre su eje tampoco emite nada, y un bulto en un lado sí la haría emitir.',
      tip: 'Para cada una, pregúntate qué podría notar cambiar un observador lejano.',
    },
    'watch-the-pair': {
      title: 'Observa el par',
      body: 'Déjalo correr. Pulsa <strong>Reproducir / pausar</strong> y observa a los dos objetos dar vueltas en el lienzo.\n\nFíjate en lo que le pasa a la <em>disposición</em>, no a cada objeto. En un momento el par está alineado de izquierda a derecha; un cuarto de vuelta después está alineado de arriba abajo. La masa tiene otra forma vista desde aquí fuera, y no deja de tener otra forma, una y otra vez.\n\nEsa es la fuente. Todo lo demás en esta investigación es una consecuencia de ello.',
      checklist: [
        'Pulsa Reproducir / pausar y observa varias órbitas completas',
        'Pausa cuando los dos objetos estén uno al lado del otro',
        'Avanza paso a paso hasta que estén uno encima del otro',
        'Di qué es lo mismo en esos dos momentos y qué es distinto',
      ],
      tip: 'El movimiento es un modelo, no una simulación de estos dos cuerpos atrayéndose: las posiciones salen de una fórmula publicada de cómo un par así cae en espiral. El panel lo dice debajo de la imagen.',
    },
    'the-pattern-repeats': {
      title: 'El patrón se repite',
      body: 'Pausa y recorre la órbita poco a poco con el cabezal.\n\nEmpieza con el par alineado de izquierda a derecha. Sigue hasta que la <em>línea que une los dos objetos</em> apunte igual que al principio. No hasta que cada objeto vuelva a donde empezó: hasta que vuelva la línea.',
      prompt:
        'Partiendo de lado a lado, ¿cuánta órbita hasta que la línea que une a la pareja vuelve a apuntar igual?',
      options: [
        'Un cuarto de órbita',
        'Media órbita',
        'Una órbita completa',
        'Dos órbitas completas',
      ],
      because:
        'Media órbita. A mitad de camino el par vuelve a estar alineado de izquierda a derecha, con los dos objetos en extremos opuestos. Dos objetos idénticos se verían exactamente igual que al principio. Estos dos no son idénticos (36 y 29 veces la masa del Sol), así que el más pesado está ahora al otro lado, y la disposición completa tarda una órbita entera en volver. La onda que calcula este modelo no sigue ese detalle: sigue cuán alargada está la masa y a lo largo de qué línea, y eso se repite cada media órbita sean cuales sean las dos masas. Así que la onda se repite dos veces por órbita, y su frecuencia es el <em>doble</em> de la frecuencia orbital: «Cuenta el ritmo» te lo hace contar en este par desigual. Los pares reales de masas muy distintas añaden tonos extra débiles que este modelo deja fuera.',
      tip: 'Usa el cabezal en pasos pequeños. La lectura da la fase orbital, así que puedes comprobar tu respuesta con un número en vez de a ojo.',
      hints: [
        'Mira la línea que une los dos objetos, no a cada objeto por separado.',
        'Cuenta cada cuánto apunta igual esa línea, no cada cuánto vuelve cada objeto.',
      ],
      misconceptions: [
        {
          say: 'Un cuarto de vuelta lleva al par de estar alineado de lado a lado a estar alineado de arriba abajo: una línea distinta, no la misma.',
        },
        {
          say: 'Una órbita completa devuelve cada objeto a donde empezó. La línea que une a la pareja vuelve antes.',
        },
      ],
    },
    'follow-a-disturbance-outward': {
      title: 'Sigue una perturbación hacia fuera',
      body: 'Los anillos que ahora se dibujan alrededor del par son un <strong>esquema</strong> de la perturbación que sale de él. Cada anillo marca dónde estaría una cresta de la onda.\n\nElige un anillo y síguelo hacia fuera mientras avanza el cabezal. Fíjate en que los anillos de más afuera están más separados: salieron cuando la órbita era más ancha y más lenta.\n\nDos cosas sobre el dibujo, las dos deliberadas. La perturbación real viaja a la <strong>velocidad de la luz</strong>: la pantalla la ralentiza enormemente, o no se vería nada. Y los anillos marcan una cresta, no son una imagen de materia saliendo. No se está expulsando nada del par.',
      checklist: [
        'Sigue un anillo desde el par hasta el borde de la imagen',
        'Fíjate en que los anillos más externos son los más separados',
        'Di por qué: salieron antes, cuando la órbita era más lenta',
        'Di qué no son los anillos: ni materia, ni luz, ni una velocidad a escala',
      ],
      tip: 'Los anillos son el mínimo honesto aquí. Una imagen de la distorsión real del espacio a esta escala sería un campo liso sin ninguna estructura visible, porque el efecto es de una parte en 10²¹.',
    },
    'freely-floating-markers': {
      title: 'Conoce unos marcadores que flotan libres',
      body: 'El anillo de puntos del panel es un experimento mental: un círculo de objetos pequeños, flotando libres, muy lejos de la fuente, sin nada que los sujete y sin nada que los empuje.\n\nUna cosa sobre cómo está dibujado importa más de lo que parece. Estás viendo ese anillo <strong>de frente a la onda</strong>, mirando hacia atrás a lo largo de la dirección en la que la onda viaja. No es la órbita vista desde arriba, y los puntos no son los dos objetos. Están en otro sitio completamente distinto, allí donde ha llegado la onda.\n\nObserva qué les hace la onda.',
      tip: 'El efecto está dibujado enormemente más grande de lo que es. «Se estira en una dirección» te da un control para bajar la exageración y ver cuál sería su tamaño real.',
    },
    'stretch-one-way': {
      title: 'Se estira en una dirección',
      body: 'Pausa y mueve el cabezal despacio hasta que el anillo de marcadores esté lo más ancho posible de <strong>izquierda a derecha</strong>.\n\nAhora mira la otra dirección.',
      prompt:
        'En el momento en que los marcadores están más separados en horizontal, ¿qué ha pasado en vertical?',
      options: [
        'También están más separados en vertical: todo ha crecido',
        'Están más juntos en vertical',
        'La separación vertical no ha cambiado',
        'Se han desplazado todos hacia un lado juntos',
      ],
      because:
        'Más juntos. Eso es lo característico que hace una onda gravitacional, y por eso el anillo se convierte en un óvalo y no en un círculo más grande: estira en una dirección y comprime en la perpendicular, las dos cosas a la vez. Nada ha crecido en conjunto. Y las dos direcciones son perpendiculares a la dirección en la que viaja la onda, y por eso se llama onda <em>transversal</em>.',
      tip: 'Mueve el cabezal en pasos pequeños y mira el anillo, no la gráfica. El óvalo se ve mejor en su punto más extremo.',
      hints: [
        'La onda estira el espacio en una dirección. ¿Qué hace en ángulo recto a ella?',
        'El anillo se vuelve un óvalo, no un círculo más grande.',
      ],
      misconceptions: [
        {
          say: 'El anillo no es más grande en conjunto. Mira la separación de arriba abajo en el momento más ancho y compárala con el círculo del que partiste.',
        },
        {
          say: 'Vuelve a mirar la separación de arriba abajo cuando el anillo está más ancho de lado a lado: también ha cambiado, en el mismo momento.',
        },
        {
          say: 'Los marcadores no viajan con la onda. Lo que cambia es la distancia entre ellos.',
        },
      ],
    },
    'now-swap': {
      title: 'Ahora al revés',
      body: 'Desde donde estás, avanza aproximadamente <strong>medio ciclo de onda</strong>, más o menos hasta el siguiente punto en que la gráfica pasa por su mínimo.\n\nEl óvalo se da la vuelta: lo que estaba estirado ahora está comprimido, y lo que estaba comprimido ahora está estirado. Luego vuelve. Esa alternancia, una y otra vez, es todo lo que llega.',
      fields: [
        {
          label:
            'En tu primera parada, ¿en qué dirección era más ancho el anillo? (1 = a lo ancho, 2 = de arriba abajo)',
        },
        {
          label:
            'Medio ciclo después, ¿en cuál? (1 = a lo ancho, 2 = de arriba abajo)',
        },
      ],
      tip: 'No hace falta ser preciso con el medio ciclo. Cualquier punto en que el óvalo se haya dado la vuelta claramente sirve.',
    },
    'markers-not-carried-away': {
      title: 'Los marcadores no se los lleva la onda',
      body: 'Lo natural a estas alturas es pensar que la onda empuja los marcadores hacia fuera, que se los lleva consigo como una ola del mar se lleva un corcho.\n\nNo es así. Sigue a un solo marcador durante un ciclo completo y mira dónde acaba. Se mueve un poco y vuelve. La onda ha pasado; el marcador no se ha ido a ninguna parte.\n\nLo que viaja es la perturbación. Lo que cambia es la <em>distancia entre</em> las cosas. Esa distinción es lo que hace posible un detector, y es la última idea que necesitas para que uno tenga sentido.',
      checklist: [
        'Elige un marcador y no le quites el ojo de encima',
        'Recorre un ciclo entero y míralo volver a donde empezó',
        'Ahora mira dos marcadores en lados opuestos y fíjate en cómo cambia el hueco entre ellos',
        'Di con tus palabras qué viaja y qué solo oscila',
      ],
      tip: 'Un corcho en una ola hace lo mismo, y este es el único sitio donde la analogía con el agua ayuda en vez de estorbar: el corcho sube y baja y se queda, y la ola sigue.',
    },
    'why-drawn-so-large': {
      title: '¿Por qué está el efecto dibujado tan grande?',
      body: 'Porque si no, no habría nada en la pantalla.\n\nEl anillo que has estado mirando está dibujado con el efecto exagerado por un factor enorme. El cambio real en la distancia entre dos marcadores, para una onda como esta, es de aproximadamente <strong>una parte en 10²¹</strong>.\n\nEse número es difícil de sentir, así que aquí está de otra manera. Si los dos marcadores estuvieran tan separados como la Tierra del Sol, la onda cambiaría esa distancia en torno al ancho de un átomo. Al tamaño de esta imagen, el efecto real movería un marcador mucho menos que el ancho de un píxel, menos que el ancho de un átomo de tu pantalla.\n\nTodo lo que has visto hasta ahora es una <strong>ilustración</strong>. Los pasos siguientes tratan de lo que sí se mide.',
      tip: 'Por eso las ondas gravitacionales se predijeron en 1916 y se detectaron por primera vez en 2015. Nadie dudaba de las cuentas; el problema era construir algo capaz de ver una parte en 10²¹.',
    },
    'measure-a-change-in-length': {
      title: 'Mide un cambio de longitud',
      fields: [
        {
          want: '0,0001',
          label:
            'Práctica: una barra de 10 m que se estira 1 mm tiene una deformación de…',
        },
        { label: 'Amplitud de deformación, de la lectura' },
      ],
      body: 'Aquí está el único vocabulario que necesita esta investigación.\n\nCuando pasa una onda, una longitud <em>L</em> cambia en una cantidad pequeña. El número útil no es el cambio sino la <strong>fracción</strong>: cuánto cambió dividido entre cuánto medía. Esa fracción se llama <strong>deformación</strong> (strain).\n\nEmpieza con números que puedas sostener. Un brazo de 4 kilómetros que cambia 4 milímetros tiene una deformación de 0,004 entre 4000, o sea 0,000001: una parte en un millón.\n\nAhora la de verdad. <strong>Amplitud de la deformación</strong> en la lectura es la altura de la oscilación en el cabezal. Lleva el cabezal a donde la traza es más alta y pulsa <strong>Tomar la lectura</strong> junto al segundo campo.',
      tip: 'La deformación es una fracción, así que no tiene unidades: una deformación de 10⁻²¹ significa lo mismo tanto si la longitud es un metro como si es un año luz.',
    },
    'can-space-carry-a-sound': {
      title: '¿Puede el espacio llevar un sonido?',
      body: 'Puede que hayas oído una onda gravitacional reproducida como sonido. Esta investigación puede ponerte una: pulsa <strong>Escuchar</strong> si tienes sonido, y mira el marcador cruzar la gráfica si no. Aquí nada necesita sonido, y nada en esta investigación se califica por oír algo.\n\nMerece la pena ser exactos sobre qué pasa cuando lo pulsas. La aplicación coge la señal cambiante y la convierte en un sonido para ti. Es una traducción, hecha aquí, en tu máquina.\n\nUn micrófono junto a los dos objetos no oiría <strong>nada</strong>. El sonido es una onda en un material —aire, agua, roca— y no hay material entre aquí y allí. Lo que llega es un cambio de distancia, no un cambio de presión. «Oír la fusión de dos agujeros negros» es una manera de hablar.',
      tip: 'El panel imprime exactamente lo que hizo para volverla audible: cuánto la aceleró y cuánto desplazó eso el tono. Una traducción que esconde lo que hizo no es una que puedas comprobar.',
    },
    'slower-pair-faster-pair': {
      title: 'Un par lento y un par rápido',
      body: 'Dos objetos girando uno alrededor del otro muy separados dan vueltas despacio. Los mismos dos objetos girando más cerca dan vueltas más deprisa, por la misma razón por la que Mercurio le da la vuelta al Sol más rápido que Neptuno.\n\nLas masas se quedarán exactamente igual. Solo cambiará la separación.',
      prompt:
        'Un par más cercano, con las mismas dos masas, emite una onda que…',
      options: [
        'tiene una frecuencia más alta, porque el patrón se repite más a menudo',
        'tiene una frecuencia más baja, porque los objetos tienen menos recorrido',
        'tiene la misma frecuencia, porque las masas no han cambiado',
        'no tiene frecuencia, porque la frecuencia es una propiedad de la luz',
      ],
      because:
        'Más alta. La onda se repite cuando se repite la disposición, así que un par que completa su órbita más a menudo emite crestas más a menudo. La regla que hay que llevarse es que la frecuencia de la onda sigue a la frecuencia <em>orbital</em>, y para un par como este es exactamente el doble. Nada de las masas cambió, que es justo el sentido de mantenerlas fijas.',
      tip: 'Puedes comprobarlo tú mismo dentro de poco. Al principio de la señal el par está ancho y lento; al final, esos mismos dos objetos están cerca y rápidos.',
    },
    'count-the-rhythm': {
      title: 'Cuenta el ritmo',
      fields: [
        { label: 'Órbitas completas que contaste' },
        { label: 'Picos de onda en ese mismo tramo' },
        { label: 'Picos por órbita' },
      ],
      body: 'Ahora cuéntalo, despacio.\n\nDeja el cabezal al principio de la señal, donde todo va sin prisa. Mira los dos objetos en el lienzo y cuenta <strong>una órbita completa</strong>, hasta que el par vuelva a estar como empezó, con cada objeto donde estaba.\n\nEn ese mismo tramo, cuenta los picos de la gráfica.\n\nLuego guarda los dos números en tu cuaderno.',
      tip: 'Cuenta al principio de la señal, donde el ritmo es más lento. El cabezal se puede mover con las flechas del teclado una vez tiene el foco, que es más fácil que arrastrarlo.',
    },
    'why-an-orbit-shrinks': {
      title: '¿Por qué puede encogerse una órbita?',
      body: 'Probablemente hayas notado que el par no se queda quieto. La separación se encoge según avanza la señal, y la frecuencia sube con ella.\n\nLa razón es la propia onda. Emitir ondas gravitacionales cuesta <strong>energía</strong>, y el único sitio de donde puede salir esa energía es la órbita. Una órbita con menos energía es una órbita más pequeña. Una órbita más pequeña es más rápida. Una más rápida radia todavía más.\n\nAsí que se desboca, despacio al principio y muy deprisa después, que es la forma que llevas viendo todo el rato.\n\nUna advertencia sobre esta aplicación. En otras partes de Gravitas los agujeros negros caen en espiral porque la simulación encoge su órbita por un factor pequeño en cada paso: una ilustración, elegida para que se vea bien. Eso <em>no</em> es lo que pasa en esta pantalla. El movimiento de aquí sale de la misma fórmula publicada que la gráfica de al lado.',
      tip: 'La energía no se va a ninguna parte. Sale como ondas gravitacionales, y un detector a cuatrocientos megapársecs recoge una parte minúscula de ella.',
    },
    'the-chirp': {
      rubric:
        'Da crédito a una respuesta en la que la frecuencia sube a medida que los dos objetos se acercan y giran más deprisa, y que ligue esa subida a la órbita que se encoge en vez de tratarla como una propiedad que la señal simplemente tiene. Una buena respuesta puede añadir que además se hace más intensa hacia el final. No exijas la palabra «amplitud» ni ninguna mención a la pérdida de energía: eso era la pantalla anterior y esta trata de describir lo que se oye y se ve. No des crédito a «se acelera porque tira más fuerte» sin mencionar la separación. Vigila también el exceso: un chirrido ascendente dice que dos objetos compactos estaban espiralando juntos y no dice de qué estaban hechos, a lo que vuelve «Otros pares compactos».',
      title: 'El chirrido',
      body: 'Deja el cabezal cerca del <strong>principio</strong> y lee tres cosas en la lectura: la separación, la velocidad orbital y la frecuencia.\n\nAhora déjalo cerca del <strong>final</strong> y lee las mismas tres.\n\nSi tienes sonido, pulsa <strong>Escuchar</strong> y óyelo pasar entero. Si no, mira el marcador: los picos se apiñan exactamente igual.',
      prompt:
        'En dos o tres frases, y sin usar ninguna ecuación, di qué es un «chirrido» y por qué esta señal lo es.',
      tip: 'El chirrido de un pájaro es una nota que sube en una fracción de segundo, y de ahí viene el nombre. Es una descripción del sonido, no una afirmación sobre lo que lo produjo.',
    },
    'where-the-calculation-stops': {
      title: 'Dónde se detiene nuestro cálculo',
      body: 'Lleva el cabezal hasta el final del todo.\n\nLa gráfica se para. No se desvanece, y no muestra a los dos objetos fusionándose: simplemente termina, y la lectura dice dónde y por qué.\n\nEse final es un <strong>límite del cálculo</strong>, no algo que le ocurra a la binaria. La fórmula que hay detrás de esta gráfica supone dos objetos en una órbita circular que se encoge despacio, y cerca del final ese supuesto deja de ser cierto. Acertar con los últimos momentos requiere un cálculo de otro tipo por completo, en un superordenador, y a la disciplina le costó unos cuarenta años conseguirlo.',
      prompt: 'Que la gráfica termine donde termina significa que…',
      options: [
        'los dos objetos dejaron de moverse en ese momento',
        'el modelo se apagó ahí, porque más allá no sería fiable',
        'la onda dejó de emitirse',
        'el detector dejó de registrar',
      ],
      because:
        'El modelo se apagó. En ese instante no ocurre nada físico; el cálculo simplemente deja de ser de fiar, así que se detiene. En esta gráfica no hay fusión ni timbre posterior, y el último ciclo que ves no es el último ciclo que tuvo la binaria. Un modelo que dice dónde se detiene es más útil que uno que sigue sin más, y es la razón honesta de que la imagen acabe de golpe en vez de con suavidad.',
      tip: 'La lectura da la frecuencia a la que se detiene. Para este par son unos 68 Hz, y el suceso real se siguió hasta unos 250 Hz, con instrumentos y cálculos muy por encima de los que usa esta investigación.',
      hints: [
        '¿Muestra el gráfico lo que ocurrió, o hasta dónde se puede confiar en un modelo?',
        'Piensa qué decidió dónde dejar de dibujar.',
      ],
      misconceptions: [
        {
          say: 'Nada en la lectura dice que los objetos se detengan. Lee la línea que dice dónde termina la gráfica, y por qué.',
        },
        {
          say: 'La binaria no deja de emitir ahí. Pregúntate qué decidió dónde termina el dibujo.',
        },
        {
          say: 'En esta gráfica no hay ningún detector registrando: es un modelo, y la lectura dice por qué el modelo termina donde termina.',
        },
      ],
    },
    'different-compact-pairs': {
      title: 'Otros pares compactos',
      body: 'Los agujeros negros no son lo único que hace esto. Dos estrellas de neutrones también pueden caer en espiral la una hacia la otra, y también una de cada.\n\nLos dos objetos del lienzo son ahora un par de estrellas de neutrones, de aproximadamente 1,4 masas solares cada una. Selecciónalas, mira la ficha y compara la señal con la que venías viendo.\n\nUna advertencia sobre hasta dónde llega esto. El modelo detrás de estas gráficas trata a los dos objetos como puntos con una masa y nada más. No puede decirte de qué están hechos, y no dice nada de lo que ocurre cuando dos estrellas de neutrones se tocan de verdad, que es una física rica y violenta que esta investigación no intenta.\n\nEn esta pantalla están abiertos los dos controles de masa y también el de distancia. Míralos los tres cuando pulses un preajuste: cada uno pone su par a una distancia distinta, así que la altura de la traza no es una comparación justa entre ellos. La pantalla siguiente cambia la distancia sola, que es la manera de ver qué hace.',
      checklist: [
        'Selecciona cada estrella de neutrones y lee su masa en la ficha',
        'Compara la frecuencia al principio con la del par de agujeros negros que tenías antes',
        'Fíjate en que la señal de las estrellas de neutrones dura mucho más en la banda',
        'Di qué puede decirte aquí el modelo y qué no',
      ],
      tip: 'Los objetos más ligeros tardan mucho más en caer en espiral, así que su señal se queda en el alcance de un detector durante minutos en vez de una fracción de segundo. Esa diferencia es real, y es de las pocas cosas que el modelo simple sí acierta.',
    },
    'the-same-source-farther-away': {
      title: 'La misma fuente, más lejos',
      fields: [
        {
          label: 'Amplitud de deformación a 400 Mpc',
          misconceptions: [
            {
              say: 'Esa lectura se tomó a una distancia menor de la que pide este campo. Pon Distancia en el valor de la etiqueta y toma la lectura otra vez.',
            },
            {
              say: 'Esa lectura se tomó a una distancia mayor de la que pide este campo. Pon Distancia en el valor de la etiqueta y toma la lectura otra vez.',
            },
          ],
        },
        {
          label: 'Amplitud de deformación a 800 Mpc',
          misconceptions: [
            {
              say: 'Esa lectura se tomó a una distancia menor de la que pide este campo. Pon Distancia en el valor de la etiqueta y toma la lectura otra vez.',
            },
            {
              say: 'Esa lectura se tomó a una distancia mayor de la que pide este campo. Pon Distancia en el valor de la etiqueta y toma la lectura otra vez.',
            },
          ],
        },
        {
          label: 'Amplitud de deformación a 1600 Mpc',
          misconceptions: [
            {
              say: 'Esa lectura se tomó a una distancia menor de la que pide este campo. Pon Distancia en el valor de la etiqueta y toma la lectura otra vez.',
            },
            {
              say: 'Esa lectura se tomó a una distancia mayor de la que pide este campo. Pon Distancia en el valor de la etiqueta y toma la lectura otra vez.',
            },
          ],
        },
      ],
      body: 'Volvemos a los agujeros negros, y un solo cambio controlado.\n\nEl control <strong>Distancia</strong> aleja la misma fuente. No cambia nada de los dos objetos: las mismas masas, la misma órbita, todo igual. Solo lo lejos que está.\n\nLa escala de la gráfica está fija en este paso, y el volumen también, para que lo que veas y oigas sea una comparación y no un ajuste. Pon la distancia y pulsa <strong>Tomar la lectura</strong> junto a su campo, para tres distancias. Deja el cabezal donde está entre lecturas: la amplitud también cambia a lo largo de la señal.',
      tip: 'El modelo pone la fuente a una distancia dada y escala la amplitud como uno partido por esa distancia. No modela el estiramiento de la onda por la expansión del Universo, que importa para las fuentes más lejanas y aquí se deja fuera.',
    },
    'an-observatory-measures-a-difference': {
      title: 'Un observatorio mide una diferencia',
      body: `Ahora el instrumento. Un observatorio como LIGO es una
             <strong>L</strong>: dos brazos largos en ángulo recto, de cuatro
             kilómetros cada uno, con luz rebotando por los dos.
             \n\nYa sabes por qué esa forma. Una onda que pasa estira una
             dirección mientras comprime la perpendicular, así que alarga un
             brazo y acorta el otro en el mismo instante. El instrumento no
             mide una longitud: mide la <em>diferencia</em> entre dos
             longitudes, que es mucho más fácil de hacer bien.
             \n\nLos dos brazos están dibujados sobre el anillo de marcadores
             en el recuadro <strong>Anillo de marcadores</strong>. Mueve el
             cursor <strong>Dónde en la señal</strong> y míralos: uno se alarga
             mientras el otro se acorta. La lectura da los dos como números, y
             da la diferencia, que es lo que el instrumento registra.`,
      checklist: [
        'Mueve «Dónde en la señal» y mira cómo los dos brazos cambian en sentidos opuestos',
        'Lee «Qué leería una L» y fíjate en que las dos fracciones tienen signos opuestos',
        'Lee la diferencia, y la cifra en metros para cuatro kilómetros que va al lado',
        'Di por qué una L es la forma adecuada para el instrumento',
      ],
      tip: 'Cuatro kilómetros cambiando en una diezmilésima del ancho de un protón. El número de la lectura es el real; la imagen de al lado está amplificada, y dice cuánto.',
    },
    'what-two-observatories-recorded': {
      title: 'Lo que registraron dos observatorios',
      body: `Este panel muestra otra cosa: no un modelo, sino un registro. El
             14 de septiembre de 2015 dos observatorios separados por tres mil
             kilómetros registraron lo mismo con siete milisegundos de
             diferencia, y eso es lo que está dibujado.
             \n\nNo se te pide que lo analices. Míralo y fíjate en que tiene
             la forma que llevas toda la investigación aprendiendo a esperar: una
             oscilación que se acelera y crece. Ese es el asunto. El modelo que
             has estado usando es lo bastante simple para una primera investigación,
             y la cosa real se le parece.
             \n\nLos controles del propio panel te dejan desplazar en el
             tiempo la traza de un detector e invertir su signo, que es lo que
             hace falta para superponer las dos.`,
      checklist: [
        'Encuentra dónde se acelera la oscilación',
        'Fíjate en lo ruidosa que es al lado del modelo limpio',
        'Di cuál de los tres tipos de imagen era el modelo y cuál es esto',
      ],
      tip: 'La colaboración filtró estas trazas en la banda de 35 a 350 Hz y eliminó las líneas del instrumento antes de publicarlas, y el panel lo dice. Aquí no se les hace nada más: ni blanqueo, ni suavizado. Incluso una medida llega habiendo sido tratada, y ese tratamiento es parte de lo que estás viendo.',
    },
    'design-one-small-experiment': {
      title: 'Diseña un experimento pequeño',
      fields: [
        {
          label:
            'Qué control cambiaste (1 = una masa, 2 = distancia, 3 = ángulo de visión)',
        },
        { label: 'Tu lectura en la posición A' },
        { label: 'Tu lectura en la posición B' },
        { label: 'Cuánto cambió, B ÷ A' },
      ],
      body: 'Te toca. Elige <strong>una</strong> cosa que cambiar, y no cambies nada más.\n\nLos controles disponibles son las dos masas, la distancia y el ángulo de visión. Elige uno. Escribe qué crees que pasará antes de tocarlo, luego toma una lectura con el control en la posición A y otra en la B, y guarda las dos.\n\nUna sola variable. Ese es todo el método, y es la razón por la que alguien se cree la respuesta después.',
      tip: 'Si arrastrar un deslizador te resulta difícil, usa los botones de preajuste: ponen los controles en configuraciones con nombre, y comparar dos preajustes es un experimento perfectamente válido siempre que digas qué única cosa cambia.',
    },
    'tell-the-story': {
      rubric:
        'Una respuesta completa tiene la cadena: dos objetos en órbita son una distribución de masa desigual que no deja de cambiar; eso envía una perturbación hacia fuera a la velocidad de la luz; la perturbación estira y comprime distancias perpendicularmente a su avance; un instrumento en forma de L mide la diferencia entre dos brazos y así lo nota. Da crédito a una respuesta que tenga cuatro de esos cinco eslabones. Busca, y premia, cualquier mención a que el efecto es minúsculo o a la diferencia entre un dibujo y una medida: las dos son la mitad más difícil de esta investigación. No exijas ningún vocabulario técnico: «la separación entre las cosas cambia» es una respuesta completa al tercer eslabón. Que revisen la pregunta inicial importa más que acertar: quien diga «dije que no, y me equivocaba porque solo estaba pensando en la luz» ha entendido la investigación.',
      title: 'Cuenta la historia',
      body: 'Último paso. Júntalo todo con tus palabras.\n\nTienes un par de objetos girando uno alrededor del otro, algo que sale de ellos y viaja hacia fuera, y un instrumento muy lejos cuyos dos brazos cambian de longitud en cantidades distintas.\n\nVuelve un momento a la pregunta inicial. Te preguntaron si podríamos averiguar que dos objetos oscuros se mueven. Mira qué respondiste.',
      prompt:
        'En cuatro o cinco frases, explica cómo el movimiento de dos objetos acaba siendo una medida en un instrumento en la Tierra. Luego di si tu primera respuesta sigue en pie y qué le cambiarías.',
    },
    'what-you-worked-out': {
      title: 'Lo que has establecido',
      body: '<strong>Una onda gravitacional es un cambio de distancia, no algo que llega.</strong> No te cae nada encima. La separación entre cosas que no se tocan se hace brevemente mayor en una dirección y menor en la perpendicular, y ya está.\n\n<strong>Una fuente tiene que estar cambiando, y tiene que ser asimétrica.</strong> Una masa quieta no radia nada. Una masa que late hacia dentro y hacia fuera tampoco radia nada, por violentamente que lo haga, porque se ve igual desde cualquier dirección. Dos objetos girando uno alrededor del otro no están quietos ni son simétricos, y por eso el binario fue el que funcionó y los otros dos no.\n\n<strong>El estiramiento y la compresión son transversales.</strong> Los dos son perpendiculares al sentido en que viaja la onda, y por eso un anillo de masas de prueba se vuelve un óvalo y no un círculo más grande. No ha crecido nada.\n\n<strong>Una órbita que se encoge produce una señal que sube</strong>, al doble de la frecuencia orbital: más cerca y más rápido significa más agudo y más fuerte, y eso es lo que hace que la señal que has representado sea un chirrido y no un zumbido.\n\n<strong>Un instrumento en forma de L mide una diferencia.</strong> Dos brazos perpendiculares responden de forma opuesta a la misma onda, así que comparar uno con otro convierte un cambio de longitud mucho menor que un protón en algo que se puede registrar.',
      tip: 'A continuación: <strong>Escuchar el espaciotiempo</strong> lleva el mismo instrumento mucho más lejos: qué revela una señal sobre la fuente que la produjo, cómo se compara un modelo con datos reales, y por qué una señal que parece correcta todavía no es una detección.',
    },
  },
};

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m =>
      m.speech([() => import('../messages/what-is-a-gravitational-wave.js')]),
    () => {}
  );
