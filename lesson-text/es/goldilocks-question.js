// =============================================================================
// goldilocks-question - es
// -----------------------------------------------------------------------------
// A shadow of ../goldilocks-question.js carrying only its words. Laid over the English lesson
// by mergeTranslation() in ../i18n.js, so anything absent here keeps its
// English and nothing here can reach the lesson's machinery: no scenario name,
// no seed, no widget id, no numeric answer, no probe.
//
// Arrays line up by index with the English. `null` means "not translated";
// that entry keeps its English.
// =============================================================================

export default {
  series: 'Detección de exoplanetas',
  title: 'La cuestión de Ricitos de Oro',
  subtitle:
    'Mueve un planeta, cambia su estrella y decide qué significa de verdad «habitable»',
  duration: '60-70 min',
  level: 'Astronomía introductoria',
  objectives: [
    'Explicar por qué la luz estelar que llega a un planeta decae rápidamente con la distancia, y usar la regla del doble de lejos, la cuarta parte',
    'Explicar por qué la zona habitable de una estrella tenue está muy cerca y la de una luminosa muy lejos',
    'Definir la zona habitable circunestelar como un rango de distancias orbitales donde el agua líquida superficial podría ser posible bajo condiciones adecuadas',
    'Decir qué fija el borde interior y qué el exterior, y por qué dos definiciones publicadas discrepan',
    'Explicar por qué un planeta en órbita excéntrica recibe cantidades de luz estelar muy distintas a lo largo de su año',
    'Leer el sistema TRAPPIST-1 frente a un modelo de zona habitable y decir dónde cae cada planeta',
    'Explicar por qué estar dentro de la zona habitable no establece que un planeta sea habitable',
  ],
  steps: {
    'what-does-earth-get-from': {
      title: '¿Qué recibe la Tierra del Sol?',
      body: 'La luz del Sol tarda ocho minutos y veinte segundos en llegarnos. Lo que llega es energía, y casi todo lo relativo a la superficie de la Tierra se sigue de cuánta de ella aterriza aquí: la temperatura, el tiempo atmosférico, si el agua está en océanos o en hielo o escapa al espacio por completo.\n\nEsa magnitud tiene nombre. El <strong>flujo estelar</strong>, o insolación, es la energía que llega cada segundo a cada metro cuadrado de un planeta. Para la Tierra son unos 1361 vatios por metro cuadrado, que es aproximadamente la potencia de un pequeño calefactor eléctrico cayendo sobre cada metro cuadrado del lado iluminado.\n\nEsta investigación trata de una sola pregunta: ¿qué decide cuánto de eso recibe un planeta, y qué te permite decir la respuesta sobre el planeta?',
      tip: 'Aquí no hace falta álgebra. Moverás un deslizador, leerás tres números en un panel y verás cómo una gráfica se dibuja sola.',
    },
    'one-earth-of-starlight': {
      title: 'Una Tierra de luz estelar',
      body: 'En lugar de arrastrar vatios por metro cuadrado, esta investigación usa la propia Tierra como regla. La Tierra está a una unidad astronómica del Sol, que son 150 millones de kilómetros, y recibe lo que llamaremos <strong>una Tierra</strong> de luz estelar.\n\nEl panel contiguo muestra exactamente eso: el Sol a la izquierda, un planeta a 1 UA, y una barra para la energía que llega allí. La barra está en la marca etiquetada «lo que recibe la Tierra», porque el planeta está donde está la Tierra.\n\nTodo lo que viene a partir de aquí se mide frente a ese único número.',
      tool: {
        title: 'La Tierra, a una unidad astronómica',
        note: 'Las líneas que se abren en abanico desde la estrella son su luz, saliendo hacia fuera. El planeta intercepta lo que cruza su propio trozo de cielo.',
      },
      tip: 'Una unidad astronómica, 1 UA, es la distancia media de la Tierra al Sol. Es la vara de medir natural para cualquier cosa dentro de un sistema planetario.',
    },
    'move-it-twice-as-far': {
      title: 'Llévalo al doble de distancia',
      body: 'Ahora imagina levantar la Tierra y dejarla a 2 UA, al doble de distancia del Sol de la que está ahora. El Sol no cambia. El planeta no cambia. Solo cambia la distancia.\n\nComprométete con una respuesta antes de tocar nada.',
      prompt: 'Al doble de distancia, cada metro cuadrado del planeta recibe…',
      options: [
        'la misma cantidad de luz estelar',
        'la mitad',
        'la cuarta parte',
        'la octava parte',
      ],
      because:
        'La cuarta parte. La mitad es la respuesta que casi todo el mundo elige de primeras, y merece la pena notar por qué es errónea: la luz no se está repartiendo a lo largo de una línea, se está repartiendo sobre una superficie. Dobla la distancia y esa superficie es cuatro veces mayor. Estás a punto de medirlo en lugar de creértelo.',
    },
    'three-distances-yours': {
      title: 'Tres distancias tuyas',
      body: 'El panel es el Sol con un planeta en un deslizador. Elige tres distancias tuyas, y haz que una sea el doble de otra, para poner a prueba lo que predijiste.\n\nPara cada distancia, pon el deslizador, pulsa <strong>Tomar la lectura</strong> junto a la luz estelar y escribe la distancia que pusiste. El número que hay que leer es el etiquetado <strong>luz estelar que llega a cada metro cuadrado</strong>. Tus puntos caen en la gráfica a medida que los registras.',
      fields: [
        { label: 'Distancia 1', unit: 'UA' },
        { label: 'Luz estelar a la distancia 1', unit: 'Tierras' },
        { label: 'Distancia 2', unit: 'UA' },
        { label: 'Luz estelar a la distancia 2', unit: 'Tierras' },
        { label: 'Distancia 3', unit: 'UA' },
        {
          label: 'Luz estelar a la distancia 3',
          unit: 'Tierras',
        },
      ],
      plot: {
        title: 'Tus tres lecturas',
        xLabel: 'distancia  (UA)',
        yLabel: 'luz estelar  (Tierras)',
        note: 'Distancia en horizontal, luz estelar en vertical. Tres puntos bastan para ver la forma.',
      },
      tool: {
        title: 'Mueve el planeta',
        note: 'El deslizador va de 0,3 a 3 UA en pasos de 0,05; las flechas del teclado lo mueven un paso.',
      },
      tip: 'Sirven tres distancias cualesquiera, siempre que la luz estelar de al lado se leyera a esa distancia y una sea el doble de otra.',
    },
    'what-the-graph-says': {
      title: 'Qué dice la gráfica',
      body: 'Tu predicción y tus tres lecturas están debajo. Mira la curva que forman tus tres puntos y cómo cambia la luz estelar a medida que el planeta se aleja.',
      compare:
        'Busca tus dos distancias en las que una es el doble de la otra, y pon cuánto cayó la luz estelar entre ellas junto a lo que predijiste.',
      prompt:
        'A medida que un planeta se aleja de su estrella, la luz estelar que recibe…',
      options: [
        'cae de manera constante, la misma cantidad por cada UA extra',
        'cae deprisa al principio y luego cada vez más despacio',
        'se mantiene más o menos igual hasta que de pronto se acaba',
        'sube, porque hay más espacio del que recoger',
      ],
      because:
        'Cae deprisa cerca y despacio lejos. Ir de 0,5 UA a 1 UA cuesta tres cuartas partes de la luz estelar. Ir de 2 UA a 2,5 UA, la misma media unidad astronómica, cuesta muy poco. Esa forma es la firma de la relación que estás a punto de ver, y es por lo que la parte interior de cualquier sistema planetario es mucho más sensible a la distancia que la exterior.',
    },
    'the-star-is-not-running': {
      title: 'La estrella no se está quedando sin luz',
      body: 'Aquí está el porqué, y no tiene nada que ver con que la luz se canse por el camino.\n\nUna estrella vierte la misma energía en todas las direcciones. Imagina esa energía cruzando una cáscara imaginaria centrada en la estrella. El panel dibuja una cáscara cada vez. Arrastra la distancia hacia fuera y observa dos cosas a la vez: el trozo de luz sigue teniendo la misma energía, y la cáscara que tiene que cubrir no para de crecer.',
      checklist: [
        'A 1 UA, fíjate en lo grande que es el trozo iluminado.',
        'Muévete a 2 UA. La cáscara tiene el doble de radio. Lee cuántas veces mayor es su área.',
        'Muévete a 3 UA y luego a 4 UA, leyendo el área cada vez. ¿Cómo crece el área con el radio?',
        'Fíjate en la línea inferior del panel: la energía total que cruza la cáscara no cambia nunca.',
      ],
      tool: {
        title: 'Una cáscara cada vez',
      },
      tip: 'La misma regla gobierna lo fuerte que suena un altavoz y lo brillante que se ve una farola. No es exclusiva de la astronomía; es lo que le ocurre a cualquier cosa que se reparte por igual en todas las direcciones.',
    },
    'writing-it-down-then-using': {
      hints: [
        'Usa la regla del paso anterior: la luz de la estrella cae como uno entre la distancia al cuadrado.',
        'Pon la distancia en UA, elévala al cuadrado y toma uno entre el resultado.',
      ],
      feedback: {
        close:
          'Cerca. Eleva la distancia al cuadrado antes de tomar uno entre ella.',
        off: 'La luz de la estrella va como uno entre d al cuadrado, con d en UA: primero el cuadrado y luego la inversa.',
        'wrong-order-of-magnitude':
          'Te pasas en una potencia de diez; comprueba que elevaste la distancia al cuadrado.',
      },
      title: 'Escribirlo, y después usarlo',
      body: 'Las áreas que acabas de leer crecían como el cuadrado del radio. Eso no es una casualidad de las cáscaras, es lo que hace la superficie de una esfera. Dobla el radio y el área sube por cuatro.\n\nLa misma energía, cuatro veces el área, la cuarta parte en cada metro cuadrado. Escrito:\n\n<strong>luz estelar ∝ 1 / d²</strong>\n\no, en su forma completa, F = L / (4πd²), donde L es la luminosidad de la estrella y 4πd² es el área de esa cáscara. No se te pedirá despejarla. Lo que importa es la frase: <strong>al doble de distancia, la cuarta parte</strong>.\n\nAsí que, sin el panel: un planeta está tres veces más lejos de su estrella que la Tierra del Sol.',
      prompt: 'Luz estelar a 3 UA, en Tierras',
      unit: 'Tierras',
      because:
        'Una novena parte, o unas 0,11 Tierras. Tres veces la distancia, nueve veces el área, una novena parte de la energía en cada metro cuadrado. Júpiter está algo más lejos, a 5,2 UA, y recibe alrededor de una veintisieteava parte de lo que recibe la Tierra.',
      tip: 'Esto se llama ley del inverso del cuadrado. «Inverso» porque más distancia significa menos luz estelar, y «del cuadrado» porque es la distancia al cuadrado la que hace el trabajo.',
    },
    'leave-the-planet-change-the': {
      title: 'Deja el planeta, cambia la estrella',
      body: 'Hasta ahora la estrella ha sido el Sol y solo se ha movido el planeta. Ahora dale la vuelta.\n\nPon un planeta a 1 UA, exactamente donde está la Tierra, y cambia el Sol por una enana roja: una estrella pequeña y fría. Las enanas rojas son con diferencia el tipo de estrella más común de la galaxia, y la estrella más cercana al Sol es una.',
      prompt: 'Ese planeta, todavía a 1 UA, recibiría ahora…',
      options: [
        'la misma luz estelar, porque no se ha movido',
        'algo menos',
        'muchísimo menos, porque la estrella emite muchísima menos luz',
        'más, porque las estrellas más frías están más cerca',
      ],
      because:
        'Muchísimo menos. La distancia es solo la mitad de la historia; la otra mitad es cuánta luz produce la estrella para empezar. Una enana roja puede ser menos de una milésima de luminosa que el Sol, y un planeta a 1 UA alrededor de una estaría recibiendo menos de una milésima de lo que recibe la Tierra.',
    },
    'four-stars-one-planet': {
      title: 'Cuatro estrellas, un planeta',
      body: 'El planeta se queda a 1 UA. El deslizador de estrella alterna entre cuatro tipos reales de estrella de la secuencia principal, desde una enana roja tenue hasta una estrella cinco veces más luminosa que el Sol.\n\nVigila el número de la esquina superior derecha del panel mientras las recorres.',
      tool: {
        title: 'El mismo planeta, cuatro estrellas distintas',
        note: 'La luminosidad se da en Soles: 1 es el Sol, 0,0015 es una enana roja tenue. El planeta no se mueve.',
      },
      checklist: [
        'Empieza con el Sol y anota la luz estelar a 1 UA',
        'Cambia a la enana roja tenue sin mover el planeta',
        'Cambia a la enana naranja, y luego a la estrella más brillante',
        'Mira la fila de luminosidad cada vez, y la fila de luz estelar',
      ],
      tip: 'La luminosidad de la enana roja es unas 670 veces menor que la del Sol. Compruébalo con la fila de luminosidad y luego mira la fila de luz estelar.',
    },
    'what-luminosity-does': {
      title: 'Qué hace la luminosidad',
      body: 'Ya has cambiado la estrella cuatro veces sin mover el planeta en absoluto.',
      prompt: 'A una distancia fija, la luz estelar que recibe un planeta…',
      options: [
        'no depende de la estrella, solo de la distancia',
        'es proporcional a la luminosidad de la estrella',
        'depende del tamaño de la estrella pero no de su luminosidad',
        'es la misma para todas las estrellas de la secuencia principal',
      ],
      because:
        'Es proporcional a la luminosidad. Diez veces la luminosidad, diez veces la luz estelar a la misma distancia. Combina eso con lo que descubriste antes y tienes la relación entera: la luz estelar sube con la luminosidad de la estrella y baja con el cuadrado de la distancia.',
    },
    'so-where-would-a-planet': {
      title: 'Entonces, ¿dónde tendría que estar un planeta?',
      body: 'Junta esas dos cosas y surge una pregunta. Un planeta a 1 UA de una estrella tenue recibe muy poca luz. ¿A qué distancia de la estrella tenue tendría que estar para recibir tanto como recibe la Tierra del Sol? ¿Y de una estrella más brillante?\n\nEl panel se abre con el Sol, con un planeta a 1 UA, y ahora dibuja una banda: el rango de distancias en el que la luz estelar está en un intervalo que podría permitir agua líquida en la superficie, dadas condiciones adecuadas en el planeta. Está delimitada por una línea discontinua en el lado caliente y una punteada en el frío, y los números de abajo dan sus bordes interior y exterior para la estrella que se esté mostrando.\n\nCambia la estrella, luego mueve el planeta hasta encontrar la distancia que buscas, y observa la banda además del planeta.',
      tool: {
        title: 'Aparece la banda',
        note: 'La banda sombreada es un rango calculado de distancias orbitales, no una región física del espacio. Allí no hay nada. La escala de distancias cambia con la estrella, así que lee el eje y no los píxeles.',
      },
      checklist: [
        'Elige la enana roja tenue. Acerca el planeta hasta que reciba más o menos una Tierra de luz estelar, y anota la distancia',
        'Elige la estrella más caliente y brillante y aleja el planeta hasta que reciba más o menos una Tierra, y anota esa distancia',
        'En cada estrella, lee dónde empieza y dónde acaba la banda y compáralo con la distancia que encontraste',
        'Coloca el planeta dentro de la banda para cada estrella por turno',
      ],
      tip: 'La banda se calcula solo a partir de la estrella: mover el planeta nunca la mueve. El cálculo cubre solo estrellas de 2600 a 7200 K. Fuera de ese rango no da límites, y se dice así en lugar de adivinar.',
    },
    'dim-stars-close-bands': {
      title: 'Estrellas tenues, bandas cercanas',
      body: 'Has movido el planeta para encontrar dónde está una Tierra de luz estelar en cada estrella, y has visto moverse la banda con la estrella.',
      prompt:
        'Comparada con la del Sol, la banda alrededor de una estrella mucho más tenue está…',
      options: [
        'mucho más cerca de la estrella',
        'en el mismo sitio, ya que depende del planeta',
        'mucho más lejos de la estrella',
        'en el mismo sitio, ya que todas las estrellas son parecidas',
      ],
      because:
        'Mucho más cerca. Una estrella tenue entrega menos luz, así que un planeta tiene que estar más cerca para recibir la misma cantidad, y toda la banda se mueve hacia dentro con él. La relación es una raíz cuadrada: una estrella cien veces más luminosa tiene su banda diez veces más lejos. No necesitas calcular eso, pero es por lo que la banda de la estrella brillante estaba en torno a 2 y 3,5 UA mientras que la de la enana roja estaba a una vigésima de UA.',
    },
    'saying-it-carefully': {
      title: 'Decirlo con cuidado',
      body: 'La banda tiene nombre: la <strong>zona habitable circunestelar</strong>, abreviada normalmente como zona habitable. Merece la pena leer una vez la definición cuidadosa, porque el nombre corto invita a una afirmación mucho más fuerte de la que la idea puede sostener.\n\nLa zona habitable es <em>el rango de distancias orbitales en el que un planeta rocoso con condiciones atmosféricas adecuadas podría potencialmente mantener agua líquida en su superficie.</em>\n\nCada parte de esa frase hace trabajo. <strong>Rango</strong>, no una línea. <strong>Podría potencialmente</strong>, no lo hace. <strong>Con condiciones atmosféricas adecuadas</strong>, que es un supuesto sobre el planeta, no algo que la zona mida.\n\nLa zona se calcula enteramente a partir de la estrella. No sabe absolutamente nada de ningún planeta concreto.',
      tip: 'El agua líquida es el criterio porque es el único requisito que comparten todas las formas de vida que conocemos, y porque no tenemos manera de buscar los requisitos de una vida que no conocemos.',
    },
    'now-put-it-round-the': {
      title: 'Ahora ponla alrededor del Sol real',
      body: 'Basta de diagramas. La simulación que hay detrás de este panel es ahora el Sol con cuatro mundos reales a su alrededor: <strong>Venus</strong> a 0,72 UA, la <strong>Tierra</strong> a 1,00, <strong>Marte</strong> a 1,52 y <strong>Ceres</strong>, el mayor asteroide, a 2,77.\n\nEl anillo verde es la zona habitable, trazada a partir de la luminosidad y la temperatura propias del Sol por el mismo código que han estado usando los paneles. Aquí nada es un boceto. Tómate un momento y mira dónde cae cada mundo.\n\nHaz clic en cada mundo por turno y lee debajo su distancia y la luz estelar que recibe. Los números salen de las mismas funciones con las que se dibuja el anillo, así que el instrumento y la imagen no pueden discrepar.',
      checklist: [
        'Encuentra el borde interior: el círculo naranja discontinuo, etiquetado «efecto invernadero desbocado».',
        'Encuentra el borde exterior: el círculo azul discontinuo, etiquetado «invernadero máximo».',
        'Observa una vuelta completa de los mundos interiores. ¿Cuáles se quedan dentro del anillo y cuáles no entran nunca?',
        'Fíjate en que el anillo no se mueve. Pertenece a la estrella, no a ningún planeta.',
        'Pulsa cada mundo por turno y lee su distancia y su luz estelar más abajo.',
      ],
      tip: 'El anillo es un cálculo, no un objeto. No hay nada físicamente presente a 0,98 UA; esa es simplemente la distancia a la que el modelo dice que empieza un efecto invernadero desbocado para un planeta de este tipo.',
    },
    'reading-the-real-solar-system': {
      title: 'Leer el Sistema Solar real',
      body: 'La zona conservadora alrededor del Sol va de unas 0,98 UA a unas 1,69 UA. Venus está a 0,72, la Tierra a 1,00, Marte a 1,52 y Ceres a 2,77.',
      prompt: '¿Qué mundos de la pantalla están dentro del anillo?',
      options: [
        'Solo la Tierra',
        'La Tierra y Marte',
        'Venus, la Tierra y Marte',
        'Los cuatro',
      ],
      because:
        'La Tierra y Marte. Venus, a 0,72 UA, está más cerca del Sol que el borde interior, recibiendo unas 1,9 Tierras de luz estelar; Ceres, a 2,77 UA, está muy lejos, más allá del borde exterior. Marte, a 1,52 UA, está cómodamente dentro de la zona conservadora. Esto último suele sorprender.',
    },
    'the-mars-problem': {
      title: 'El problema de Marte',
      body: 'Marte está dentro de la zona habitable. Marte no tiene agua líquida en ningún lugar de su superficie y no la ha tenido desde hace algo así como tres mil millones de años. Su atmósfera tiene menos de una centésima de la presión de la Tierra, y su temperatura superficial media ronda los −60 °C.\n\nAsí que o el cálculo está mal, o el cálculo responde a una pregunta más estrecha de lo que sugiere el nombre.',
      prompt:
        'En dos o tres frases: ¿por qué que un Marte seco y helado esté dentro de la zona habitable no es prueba de que la zona se calculara mal?',
      tip: 'Vuelve a la definición cuidadosa de tres pantallas atrás, la que empieza «el rango de distancias orbitales». ¿Qué palabras de ella son sobre la estrella, y cuáles son supuestos sobre el planeta?',
      rubric:
        'Puntuación completa por reconocer que la zona se calcula solo a partir de la estrella y que la definición lleva un supuesto explícito sobre el planeta («un planeta rocoso con condiciones atmosféricas adecuadas»). Marte está en el lugar correcto y falla el supuesto: con alrededor de una décima parte de la masa de la Tierra no pudo retener una atmósfera gruesa, así que la presión superficial es demasiado baja para el agua líquida y apenas hay calentamiento por efecto invernadero. Se valora una respuesta que acierte con la estructura aunque nombre otro mecanismo atmosférico. No se exige la expresión «escape atmosférico». Respuesta errónea frecuente: que Marte esté en realidad fuera de la zona, o que la zona deba recalcularse para cada planeta.',
      because:
        'La zona se calcula solo a partir de la estrella, y la definición supone un planeta rocoso con condiciones atmosféricas adecuadas. Marte está en el lugar correcto y falla el supuesto: es demasiado pequeño para haber retenido una atmósfera gruesa, así que no hay presión ni calentamiento por efecto invernadero suficientes para mantener el agua líquida. La zona dijo «esta distancia podría funcionar para un planeta adecuado». Nunca dijo que Marte lo fuera.',
    },
    'the-two-edges': {
      title: 'Los dos bordes',
      body: '¿Por qué se detiene la zona en cada extremo?\n\n<strong>El borde interior.</strong> Estar más cerca de la estrella significa más energía entrante, lo que significa una superficie más cálida, lo que significa más vapor de agua en el aire. El vapor de agua es a su vez un potente gas de efecto invernadero, así que atrapa más calor, lo que evapora más agua. Pasada cierta cantidad de luz entrante esa retroalimentación se desboca, los océanos acaban en la atmósfera, y la luz ultravioleta rompe el agua de modo que el hidrógeno escapa al espacio. Ese límite se llama <strong>efecto invernadero desbocado</strong>, y fija el borde interior.\n\n<strong>El borde exterior.</strong> Estar más lejos significa menos energía y una superficie más fría. Un planeta puede compensarlo con una atmósfera de dióxido de carbono más gruesa, y por eso el borde exterior no está simplemente donde se congela el agua. Pero el dióxido de carbono tiene un límite: amontona bastante y empieza a reflejar y dispersar más luz solar de la que atrapa. Lo mejor que puede hacer una atmósfera de dióxido de carbono se llama <strong>invernadero máximo</strong>, y eso fija el borde exterior.\n\nNinguno de los dos bordes es una temperatura. Ambos son límites de cuánta luz estelar puede manejar un modelo climático.',
      tool: {
        title: 'Los dos bordes, alrededor del Sol',
        note: 'La línea discontinua es el límite del efecto invernadero desbocado. La línea punteada es el límite del invernadero máximo. La Tierra está marcada como referencia.',
      },
      tip: 'Se cree que Venus pasó por un efecto invernadero desbocado. Está a 0,72 UA, recibe unas 1,9 Tierras de luz estelar, y tiene una superficie lo bastante caliente para fundir plomo bajo una atmósfera noventa veces más pesada que la nuestra.',
    },
    'two-definitions-of-the-same': {
      title: 'Dos definiciones de la misma zona',
      body: 'Las zonas habitables publicadas vienen en dos sabores, y la diferencia no es cuestión de humor.\n\nLa zona <strong>conservadora</strong> usa los dos límites que acabas de conocer, ambos salidos de un modelo climático. La zona <strong>optimista</strong> usa en su lugar dos límites empíricos, tomados de la historia de nuestro propio Sistema Solar: Venus parece no haber tenido agua superficial desde hace al menos mil millones de años, y Marte parece haber tenido algo al principio. Esos dos hechos acotan una banda más ancha.\n\nAlterna entre ellas y observa qué borde se mueve más.',
      tool: {
        title: 'Conservadora y optimista',
        note: 'Se dibujan ambas bandas. La que hayas seleccionado se rellena; la otra queda como contorno para que veas exactamente qué cambió.',
      },
      checklist: [
        'Lee los bordes interior y exterior de la zona conservadora',
        'Cambia a optimista y léelos otra vez',
        'Anota cuál de los dos bordes se movió más',
        'Fíjate en dónde queda la Tierra respecto a cada borde interior',
      ],
      tip: 'El borde interior optimista se llama Venus Reciente y el exterior optimista se llama Marte Temprano. Los nombres son literales: esos dos mundos son la evidencia.',
    },
    'what-actually-changed': {
      title: 'Qué cambió en realidad',
      body: 'Has visto ambas bandas dibujadas en el mismo eje.',
      prompt: 'Pasar de la zona conservadora a la optimista cambia…',
      options: [
        'la estrella, que ahora se supone más brillante',
        'los supuestos sobre qué atmósfera podría tener un planeta, lo que mueve ambos bordes hacia fuera y hacia dentro',
        'nada físico: simplemente dibuja una banda más grande',
        'la escala de distancias del diagrama',
      ],
      because:
        'Los supuestos. Los bordes conservadores salen de un modelo climático que pregunta qué puede sobrevivir un planeta rico en agua; los optimistas salen de preguntar qué descartan nuestros propios vecinos. Ambos son defendibles y ambos están publicados. Cuál uses depende de qué pregunta estés haciendo, y un artículo que cite una zona habitable debería decir a cuál se refiere.',
    },
    'the-wider-definition-on-the': {
      title: 'La definición más amplia, en el Sol real',
      body: 'De vuelta al Sistema Solar en vivo, con un cambio: la zona habitable se dibuja ahora con la definición <strong>optimista</strong>. La estrella no ha cambiado. Los planetas no han cambiado. Solo el supuesto sobre qué cuenta como borde.\n\nEl borde interior ha saltado de 0,98 UA hacia dentro, hasta <strong>0,75 UA</strong>. El borde exterior apenas se ha desplazado, de 1,69 a 1,77 UA.\n\nMira con atención a Venus.\n\nSelecciona Venus y observa la lectura: el borde se movió, el veredicto no. Cambió la definición, no Venus.',
      checklist: [
        'Encuentra el nuevo borde interior y compáralo con dónde orbita Venus, a 0,72 UA.',
        'Comprueba el borde exterior frente a Ceres, a 2,77 UA.',
        'Cuenta cuántos mundos hay ahora dentro del anillo, y compáralo con la cuenta que hiciste con la definición conservadora.',
        'Elige Venus y lee su veredicto: el borde se movió, el veredicto no.',
      ],
      tip: 'El borde interior optimista es el límite de Venus Reciente, y lo fija el propio Venus: el argumento es que Venus no ha tenido agua superficial desde hace al menos mil millones de años, así que allí donde esté Venus ya tiene que ser demasiado cerca. Venus queda por tanto justo más cerca del Sol que su propio límite, por unas 0,03 UA. La definición está casi tocando la evidencia con la que se construyó.',
    },
    'what-the-wider-band-bought': {
      title: 'Qué compró la banda más ancha',
      body: 'Cambiar a la definición optimista movió el borde interior hacia dentro casi un cuarto de unidad astronómica.',
      prompt:
        '¿Cuántos mundos adicionales del Sistema Solar metió eso dentro de la zona?',
      options: [
        'Dos: Venus y Ceres',
        'Uno: Venus',
        'Ninguno',
        'Uno: Marte, que estaba fuera de la zona conservadora',
      ],
      because:
        'Ninguno. Venus, a 0,72 UA, sigue quedando justo más cerca del Sol que el borde interior optimista de 0,75, y Ceres, a 2,77, no está ni cerca del borde exterior de 1,77. Marte ya estaba dentro de la zona conservadora. Así que las dos definiciones publicadas, que discrepan sobre los bordes por un margen amplio, coinciden por completo sobre nuestro propio Sistema Solar: dos mundos en la zona, y uno de ellos es Marte.',
    },
    'venus-by-the-rule-you': {
      hints: [
        'Usa la misma regla, uno entre la distancia al cuadrado, con Venus a su propia distancia del Sol.',
        'Primero eleva la distancia al cuadrado y luego invierte. Un planeta más cercano que la Tierra recibe más luz que ella.',
      ],
      feedback: {
        close: 'Cerca. Eleva la distancia al cuadrado antes de invertirla.',
        off: 'Venus está más cerca del Sol que la Tierra, así que la respuesta debe ser más que la de una Tierra: invierte la distancia al cuadrado.',
      },
      title: 'Venus, con la regla que ya tienes',
      body: 'No necesitas un modelo climático para ver por qué Venus es un caso difícil. Venus orbita a 0,72 UA. Usa la regla de la primera mitad de esta investigación: la luz estelar va como 1 / d². Calcúlalo primero.',
      prompt: 'Luz estelar en Venus, en Tierras',
      unit: 'Tierras',
      because:
        'Unas 1,9 Tierras. Venus recibe casi el doble de luz estelar que la Tierra, que es lo que lo sitúa más cerca del Sol que el límite del efecto invernadero desbocado y fuera de la zona conservadora. Su superficie está a unos 460 °C, bajo una atmósfera noventa veces más pesada que la nuestra. Fíjate en el sentido del argumento: la luz estelar de más pone el proceso en marcha, la atmósfera lo remata.',
    },
    'a-year-on-a-circular': {
      title: 'Un año en una órbita circular',
      body: 'Hasta ahora se ha supuesto calladamente una cosa: que un planeta tiene <em>una</em> distancia a su estrella. La mayoría de los planetas que has conocido en estas investigaciones están en órbitas casi circulares, y para esos es casi cierto.\n\nEl panel muestra un planeta en una órbita perfectamente circular a 1,2 UA. Debajo hay una gráfica de la luz estelar que recibe a lo largo de un año completo, con un marcador que sigue el ritmo del planeta.\n\nObserva la gráfica. Es una línea plana.',
      tool: {
        title: 'Un año circular',
        note: 'El marcador de la gráfica es la posición actual del planeta en su año. En una órbita circular la distancia no cambia nunca, así que la luz estelar tampoco.',
      },
      tip: 'La órbita de la Tierra no es exactamente circular: su excentricidad es 0,017, lo que hace variar la luz estelar alrededor de un siete por ciento a lo largo del año. Eso es poco, y no es lo que causa las estaciones.',
    },
    'now-stretch-the-orbit': {
      title: 'Ahora estira la órbita',
      body: 'Dentro de un momento podrás subir la excentricidad, que estira el círculo hasta convertirlo en una elipse. La estrella se queda en uno de los focos, así que el planeta se acerca mucho por un lado de la órbita y se aleja mucho por el otro.\n\nEl semieje mayor, la media de las distancias mínima y máxima, se mantendrá igual.',
      prompt: 'En una órbita estirada, la luz estelar que recibe el planeta…',
      options: [
        'se mantendrá constante, porque la distancia media no ha cambiado',
        'variará a lo largo del año, y será mayor cuando el planeta esté más cerca',
        'variará a lo largo del año, y será mayor cuando el planeta esté más lejos',
        'caerá a cero durante parte del año',
      ],
      because:
        'Varía, y alcanza su máximo cuando el planeta está más cerca. Como la relación va con el inverso del cuadrado, un estiramiento modesto de la órbita produce un vaivén grande en la luz estelar: en la órbita que estás a punto de ejecutar, el planeta recibe siete veces más en su punto más cercano que en el más lejano.',
    },
    'run-an-eccentric-year': {
      title: 'Ejecuta un año excéntrico',
      body: 'Sube la excentricidad y observa a la vez las dos mitades del panel: el planeta dando vueltas, y el marcador trazando la gráfica de luz estelar de debajo.\n\nFíjate en <em>dónde está el planeta cuando se mueve deprisa</em>. No se mueve a velocidad constante, y nunca lo hizo: esta es la segunda ley de Kepler, y es importante para la pantalla siguiente.',
      tool: {
        title: 'Un año excéntrico',
        note: 'Ejecuta y pausa con los botones de abajo. Las dos distancias, mínima y máxima, y la luz estelar en cada una, están en las filas de debajo.',
      },
      checklist: [
        'Pon la excentricidad en torno a 0,45 y déjalo dar una vuelta completa',
        'Observa cómo el marcador atraviesa a toda velocidad el pico alto de la gráfica',
        'Observa cómo se arrastra por el valle largo y plano',
        'Compara la luz estelar en los puntos más cercano y más lejano de la lectura',
      ],
      tip: 'El pico de la gráfica es estrecho y el valle es ancho. Eso no es una decisión de dibujo: el planeta pasa de verdad la mayor parte de su año en la fría parte exterior de la órbita, y se apresura por la parte caliente.',
    },
    'predict-the-fraction': {
      title: '¿Cuánto tiempo dentro de la zona?',
      body: 'El planeta que acabas de observar se mantiene a 1,2 UA de su estrella de media, que queda bien dentro de la zona habitable, y oscila hacia dentro y hacia fuera en una órbita de excentricidad 0,45. La pantalla siguiente dibuja la zona sobre esa órbita.\n\nComprométete con una respuesta antes de mirar: a lo largo de un año completo, ¿cuánto del tiempo está el planeta dentro de la zona?',
      prompt: 'A lo largo de un año, este planeta está dentro de la zona…',
      options: [
        'todo el año, porque su distancia media está dentro de la zona',
        'más de tres cuartas partes del año',
        'alrededor de la mitad del año',
        'menos de una cuarta parte del año',
      ],
      because:
        'Alrededor de la mitad. La distancia media queda bien dentro de la zona, y eso es lo que engaña: el planeta no se queda cerca de su media. Se aleja más allá del borde exterior y entra más allá del borde interior, y el tiempo que pasa más allá de cada borde se suma. Estás a punto de poner esto junto a dos ejecuciones tuyas.',
    },
    'crossing-the-edges': {
      title: 'Cruzar los bordes',
      body: 'Ahora la zona habitable está dibujada en ambas mitades del panel: como un anillo alrededor de la estrella, y como una banda horizontal en la gráfica. Son la misma información dos veces.\n\nEsta órbita concreta no se queda dentro de ella. Observa cómo el planeta abandona el anillo en un extremo de su año y vuelve en el otro, y observa cómo la línea de la gráfica sale de la banda en el mismo momento.\n\nLa lectura da ahora la fracción del <em>año</em> pasada dentro de la zona.\n\nY en el lienzo hay ahora uno de verdad. <strong>Wanderer</strong> va por una elipse auténtica —1,2 UA de media, excentricidad 0,45— movida por el mismo solucionador de gravedad que todo lo demás en Gravitas, no dibujada a lo largo de un camino. Usa el vigilante de sucesos para detenerla en su máximo acercamiento y otra vez en su punto más lejano, y lee la luz estelar que recibe en cada uno. Esos dos números son todo el sentido de esta pantalla.',
      tool: {
        title: 'Dentro y fuera de la zona',
        note: 'La línea discontinua es el borde interior, la punteada el exterior, tanto en la órbita como en la gráfica.',
      },
      checklist: [
        'Déjalo correr hasta que hayas visto al planeta salir y volver',
        'Pausa mientras el planeta está fuera del anillo',
        'Lee la fracción del año pasada dentro de la zona',
        'Pon la excentricidad en 0,3 y lee esa fracción otra vez',
      ],
      tip: 'La fracción se mide en tiempo, no en distancia recorrida por el bucle. Son números distintos, porque el planeta no cubre tramos iguales de órbita en tiempos iguales.',
    },
    'two-runs-one-orbit': {
      title: 'Dos ejecuciones a una misma distancia media',
      body: 'Ejecuta el panel de la órbita dos veces a la misma distancia media: una en una órbita circular y otra en una órbita excéntrica que elijas tú. Deja el semieje mayor en 1,2 UA.\n\nPara cada ejecución, pon la excentricidad, pulsa <strong>Tomar la lectura</strong> junto a la fracción del año dentro de la zona y escribe la excentricidad que pusiste. No cambia nada más entre las dos ejecuciones.\n\nLas fracciones son las del panel: calcula un año entero de la órbita que pones. El planeta del lienzo no sigue el deslizador y se queda en su propia órbita, con excentricidad 0,45.',
      fields: [
        { label: 'Ejecución 1: excentricidad' },
        {
          label: 'Ejecución 1: fracción del año dentro de la zona',
          unit: '%',
        },
        { label: 'Ejecución 2: excentricidad' },
        {
          label: 'Ejecución 2: fracción del año dentro de la zona',
          unit: '%',
        },
      ],
      tool: {
        title: 'Ejecútalo dos veces',
        note: 'Pon la excentricidad con el deslizador, o con las flechas del teclado un paso cada vez. La fracción del año dentro de la zona está en la lectura bajo la imagen, y es este panel quien la calcula.',
      },
      tip: 'Sirve cualquier órbita excéntrica que salga de la zona en algún momento de su año. Toma cada lectura con la excentricidad donde dices que está.',
    },
    'fraction-of-your-run': {
      title: 'Qué dice tu fracción',
      body: 'Tu predicción y tus dos ejecuciones están debajo. Los dos planetas conservan la misma distancia media a la estrella, bien dentro de la zona.',
      compare:
        'Pon tus dos fracciones junto a lo que predijiste. La distancia media era la misma en las dos ejecuciones, así que di qué cambia y qué no.',
      prompt:
        '¿Qué te dice sobre la superficie del planeta la fracción del año que tu ejecución excéntrica pasó dentro de la zona?',
      options: [
        'Que tiene agua líquida durante esa fracción del año y hielo el resto',
        'Que se congela y se descongela dos veces al año',
        'Menos de lo que sugiere el número: describe la luz estelar que llega, no la temperatura superficial',
        'Nada en absoluto, ya que la zona habitable no es real',
      ],
      misconceptions: [
        {
          say: 'Eso lee la fracción como tiempo con agua líquida. Cuenta el tiempo que la luz estelar está dentro de un rango que dio un modelo climático, y no se pregunta por la superficie.',
        },
      ],
      because:
        'Menos de lo que parece. El giro tentador es que estar dentro de la zona significa ser habitable, y que una fracción del año dentro significa esa fracción del año habitable. La fracción describe la luz estelar entrante frente a los límites de un modelo climático. Una atmósfera y un océano transportan una cantidad enorme de calor y tardan mucho en cambiar de temperatura, así que un planeta no sigue minuto a minuto la luz que le llega, igual que una playa no se enfría en el instante en que pasa una nube. Un planeta que salga brevemente de la zona cada año puede estar perfectamente bien. El número es una señal útil, no un pronóstico.',
    },
    'a-real-system-forty-light': {
      title: 'Un sistema real, a cuarenta años luz',
      body: 'Hora de apuntar todo esto a un objeto real.\n\nTRAPPIST-1 es una estrella muy pequeña y muy fría: alrededor del nueve por ciento de la masa del Sol, apenas mayor que Júpiter, con una temperatura superficial de 2566 K frente a los 5772 del Sol. Su luminosidad medida es de 0,000553 Soles. Tiene siete planetas rocosos conocidos.\n\nYa tienes la regla que une la luminosidad de una estrella con el lugar de su zona. Úsala antes de que la pantalla siguiente te muestre la zona.',
      prompt:
        'Comparada con la del Sol, la zona habitable de TRAPPIST-1 debería estar…',
      options: [
        'mucho más lejos, porque las estrellas frías necesitan más espacio',
        'más o menos en el mismo sitio, cerca de 1 UA',
        'mucho más cerca, porque la estrella es muy tenue',
        'es imposible de definir para una estrella tan pequeña',
      ],
      because:
        'Mucho más cerca. Lo dedujiste hace dos secciones: la banda sigue la raíz cuadrada de la luminosidad. Una estrella mil ochocientas veces más tenue tiene su banda unas cuarenta veces más cerca, lo que la sitúa a unas pocas centésimas de unidad astronómica.',
    },
    'all-seven-planets': {
      title: 'Los siete planetas',
      body: 'Aquí está el sistema real, con la zona habitable del mismo modelo, a partir de la luminosidad de TRAPPIST-1.\n\nLee los dos bordes como una estimación. La calculadora de la zona solo admite estrellas de 2600 a 7200 K, y TRAPPIST-1 está a 2566 K, por debajo de ese rango. Un panel que da los límites de una estrella (la versión cuantitativa tiene uno) la rechaza. Este panel no: mantiene el ajuste en 2600 K, la temperatura más baja que cubre, y dibuja lo que eso da. Para cualquier estrella fuera del rango, da la zona como una estimación y dilo, o di que la calculadora no la cubre.\n\nLa estimación es más laxa que ese único ajuste. La luminosidad de la estrella tiene su propia incertidumbre, y la zona descansa además en supuestos sobre el albedo y la atmósfera del planeta. Los bordes se imprimen con tres cifras significativas porque es lo que calcula la calculadora, no porque se conozca la estrella con esa precisión.\n\nEl eje de distancias está comprimido. Lee los números, no los píxeles.\n\nEl segundo panel pone el Sistema Solar en el mismo eje. Todo el sistema de siete planetas cabría cómodamente dentro de la órbita de Mercurio.',
      tool: {
        title: 'TRAPPIST-1',
        note: 'Cada planeta está listado debajo con la luz estelar que recibe y dónde cae respecto a la zona modelada.',
      },
      checklist: [
        'Encuentra los planetas b y c, los más cercanos a la estrella, y lee su luz estelar',
        'Encuentra e, f y g y lee la suya',
        'Lee dónde empieza y dónde acaba la zona en UA, como una estimación',
        'Cambia la definición de zona a optimista y comprueba si algo cambia de categoría',
        'Compara la escala con la órbita de Mercurio en el panel inferior',
      ],
      tip: 'TRAPPIST-1b recibe unas cuatro veces lo que recibe la Tierra, y TRAPPIST-1h alrededor de una séptima parte. Los siete planetas abarcan todo ese rango dentro de seis centésimas de unidad astronómica.',
    },
    'watch-it-run': {
      title: 'Míralo correr',
      body: 'El diagrama era un diagrama. Esto es la simulación, con los siete planetas en sus órbitas reales y la zona habitable dibujada a la misma escala que todo lo demás.\n\nLa vista está unas treinta veces más ampliada que en los pasos del Sistema Solar, porque todo el sistema se extiende hasta seis centésimas de unidad astronómica. TRAPPIST-1b completa una órbita en día y medio; h tarda diecinueve días.\n\nHay una advertencia impresa en el propio anillo. TRAPPIST-1, a 2566 K, es más fría que el rango de temperaturas que cubre el ajuste publicado, así que el modelo se evalúa en su propio límite inferior en lugar de extrapolarse más allá de sus datos. Esa es una decisión de modelado, y la etiqueta lo dice en lugar de dar el número como si fuera una medida.',
      checklist: [
        'Encuentra el anillo verde y mira qué parte del sistema abarca.',
        'Observa cómo los planetas interiores corren y los exteriores se arrastran. b da unas doce vueltas por cada vuelta de h.',
        'Pulsa cualquier planeta para abrir su ficha y leer su periodo orbital en días.',
        'Fíjate en la nota del anillo que dice que la estrella es más fría de lo que cubre el modelo.',
      ],
      tip: 'Los periodos orbitales de aquí no están escritos a mano. Salen del mismo solucionador gravitatorio que todos los demás escenarios, a partir de los semiejes mayores medidos y de la masa estelar medida. Si coinciden con los valores publicados, eso es la simulación coincidiendo con las observaciones.',
    },
    'take-the-readings-yourself': {
      title: 'Toma tú mismo las lecturas',
      body: 'En lugar de que te digan qué planetas caen dónde, léelo en el instrumento. El panel se abre con la definición optimista de la zona. Ponlo en la conservadora, la definición que han significado los bordes hasta ahora, antes de leer nada.\n\nRecorre la lista de debajo de la imagen y anota la luz estelar que recibe cada uno de los tres planetas centrales, en Tierras. Después anota dónde empieza y dónde acaba la zona. Esos dos son una estimación, porque el ajuste se mantiene en 2600 K, la estrella más fría que cubre, y porque la luminosidad y los supuestos climáticos que hay detrás son inciertos.',
      fields: [
        { label: 'TRAPPIST-1e recibe', unit: 'Tierras' },
        { label: 'TRAPPIST-1f recibe', unit: 'Tierras' },
        { label: 'TRAPPIST-1g recibe', unit: 'Tierras' },
        { label: 'Borde interior de la zona', unit: 'UA' },
        { label: 'Borde exterior de la zona', unit: 'UA' },
      ],
      tool: {
        title: 'Lee aquí los valores',
        note: 'Cada planeta está listado bajo la imagen con su distancia, la luz estelar que recibe y dónde cae respecto a la zona modelada.',
      },
      tip: 'Los tres planetas dentro de la zona reciben entre un cuarto y dos tercios de lo que recibe la Tierra. Los tres están más cerca de su estrella que Mercurio del Sol.',
    },
    'the-question-the-name-invites': {
      title: 'La pregunta que invita el nombre',
      body: 'Así que: un planeta rocoso, del tamaño adecuado, orbitando dentro de la zona habitable de su estrella.',
      prompt:
        '¿Se ha demostrado que este planeta tiene agua líquida en su superficie?',
      options: [
        'Sí: eso es lo que significa la zona habitable',
        'Sí, siempre que el planeta sea rocoso y de tamaño aproximadamente terrestre',
        'No: la zona se calcula solo a partir de la estrella y no dice nada del planeta',
        'No, pero solo porque todavía no podemos ver el planeta lo bastante bien',
      ],
      because:
        'No, y la razón no es que nuestros telescopios sean demasiado pequeños. La zona habitable se calcula a partir de la luminosidad y la temperatura de una estrella. Nada de ese cálculo sabe si el planeta tiene atmósfera, si tiene agua para empezar, de qué está hecho, o qué está haciendo su superficie. Estar dentro de la zona significa que el planeta recibe una cantidad de energía que sería compatible con agua líquida superficial si además resultaran ser ciertas muchas otras cosas.',
    },
    'three-planets-that-all-look': {
      title: 'Tres planetas que parecen prometedores',
      body: 'Para ver cuánto margen deja eso, considera tres planetas que reciben todos cerca de una Tierra de luz estelar y están todos dentro de la zona habitable de su estrella.\n\nEn el único número al que esta investigación ha dedicado tanto tiempo, son idénticos. Mira qué más se sabe de cada uno.\n\nComo referencia de nuestro propio sistema: Venus y la Tierra son casi del mismo tamaño y reciben luz estelar dentro de un factor dos la una de la otra, y sus superficies difieren en más de cuatrocientos grados. Marte recibe 0,43 Tierras y tiene una superficie que estaría mucho más caliente con una atmósfera más gruesa que la fina que tiene. La distancia importa enormemente, y no es lo único que importa.',
      tool: {
        title: 'Tres candidatos',
        note: 'Los tres reciben luz estelar parecida y los tres están dentro de la zona modelada. Todo lo demás sobre ellos difiere.',
      },
      checklist: [
        'Mira el Planeta A: qué se sabe y qué no',
        'Mira el Planeta B',
        'Mira el Planeta C, y su tamaño comparado con la Tierra',
        'Decide en cuál gastarías tiempo de telescopio antes de seguir leyendo',
      ],
      tip: 'Un planeta mayor de unos 1,6 radios terrestres no suele ser roca desnuda: tiende a haber conservado una envoltura gruesa de hidrógeno, lo que significa que no hay superficie en el sentido que nos interesa.',
    },
    'which-one-would-you-observe': {
      title: '¿Cuál observarías a continuación?',
      body: 'El tiempo de telescopio es el recurso más escaso de la astronomía. Puedes tener un espectro de uno de estos tres.\n\nLa pregunta no es cuál tiene vida. Es cuál es el más prometedor para estudiarlo.',
      prompt:
        '¿Qué planeta es el objetivo de seguimiento más sólido con esta evidencia?',
      options: [
        'El Planeta A: rocoso y del tamaño de la Tierra, sin atmósfera detectada',
        'El Planeta B: rocoso, algo mayor que la Tierra, con atmósfera detectada pero aún no caracterizada',
        'El Planeta C: 1,6 radios terrestres con una atmósfera extendida, alrededor de una estrella que emite fulguraciones con frecuencia',
        'Ninguno: sin una medida de temperatura no hay nada que elegir entre ellos',
      ],
      because:
        'El Planeta B. Es el único de los tres que es a la vez lo bastante pequeño para ser plausiblemente rocoso y del que se sabe que tiene atmósfera, y su estrella no está arrancándole activamente esa atmósfera. Esa combinación es de lo que un espectro podría decir algo de verdad. El Planeta A todavía podría tener una atmósfera demasiado fina para haberse detectado, y el Planeta C es lo bastante grande como para ser probablemente un mundo pequeño rico en gas y no uno rocoso. Nada de esto establece que B sea habitable. Establece que B es adonde debería apuntar la próxima observación.',
    },
    'one-more-and-then-you': {
      title: 'Uno más, y ya has terminado',
      body: 'Se anuncia un nuevo descubrimiento. Un planeta rocoso, de tamaño próximo al de la Tierra, orbitando dentro de la zona habitable conservadora de su estrella y recibiendo 0,9 Tierras de luz estelar. Su estrella emite fulguraciones a menudo. Todavía no se ha medido ninguna atmósfera.\n\nUn titular lo llama una segunda Tierra.',
      prompt: '¿Qué puede concluirse honestamente de lo que se sabe?',
      options: [
        'Que el planeta es habitable',
        'Que el planeta probablemente tiene agua líquida, dados su tamaño y su posición',
        'Que recibe una cantidad de luz estelar compatible con agua líquida superficial bajo condiciones adecuadas, lo que lo hace digno de estudiarse más',
        'Nada, porque la estrella emite fulguraciones',
      ],
      because:
        'La tercera. Es un objeto genuinamente interesante y el descubrimiento merece genuinamente la pena, y todo lo que va más allá de «digno de estudiarse más» carece de apoyo. Las fulguraciones son una preocupación real sobre si sobrevive una atmósfera, pero no descartan por sí solas el planeta, y una única atmósfera sin medir es exactamente el hueco para el que sirve la próxima observación. La zona habitable hizo aquí su trabajo: les dijo a los astrónomos adónde apuntar.',
    },
    'what-you-worked-out': {
      title: 'Lo que has deducido',
      body: 'Partiendo de un planeta y una estrella, encontraste tú mismo todo esto:\n\n<strong>Más lejos → menos luz estelar.</strong> Al doble de distancia, la cuarta parte, porque la luz se reparte sobre una esfera cuya área crece como el cuadrado de la distancia.\n\n<strong>Estrella más luminosa → zona habitable más lejos. Estrella menos luminosa → zona habitable más cerca.</strong> Una estrella cien veces más brillante tiene su zona diez veces más lejos.\n\n<strong>Órbita excéntrica → la luz estelar cambia a lo largo del año</strong>, y el planeta pasa la mayor parte de ese año en la fría parte exterior de su órbita y no en la caliente parte interior.\n\n<strong>Estar dentro de la zona habitable no es lo mismo que ser habitable</strong>, y no se parece ni de lejos a estar habitado. La zona se calcula solo a partir de la estrella.\n\nLo que deja a la zona habitable haciendo algo genuinamente valioso, solo que no lo que sugiere su nombre. Hay miles de millones de planetas en la galaxia y un puñado de telescopios capaces de tomar sus espectros. La zona habitable es cómo decides cuáles mirar primero.\n\nEs un sitio excelente para empezar a buscar. No es la respuesta a si un mundo es habitable.',
      tip: 'La expresión «zona de Ricitos de Oro» es más antigua que la ciencia y ha hecho verdadero daño a cómo se entiende la idea. Todos los artículos profesionales usan «zona habitable circunestelar», y todos ellos se refieren a la definición cuidadosa que leíste antes.',
    },
  },
};

// The computing catalogue translates the sentences with the student's numbers in them;
// the catalogues of this lesson's modules translate the rest.
export const messages = () =>
  Promise.all([
    import('../../../i18n/computingMessagesEs.js'),
    import('../../../i18n/messageSpeech.js').then(m =>
      m.speech([
        () => import('../messages/depth/goldilocks-question.js'),
        () => import('../messages/goldilocks-question.js'),
      ])
    ),
  ]).then(
    ([computing, checks]) => ({
      speak: lesson => checks.speak(computing.speak(lesson)),
    }),
    () => {}
  );
