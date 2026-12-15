// =============================================================================
// binary-star-planets - es
// -----------------------------------------------------------------------------
// A shadow of ../binary-star-planets.js carrying only its words. Laid over the
// English lesson by mergeTranslation() in ../i18n.js, so anything absent here
// keeps its English and nothing here can reach the lesson's machinery: no
// scenario name, no seed, no widget id, no numeric answer, no probe.
//
// Arrays line up by index with the English. `null` means "not translated";
// that entry keeps its English.
//
// One deliberate choice throughout. The English is careful never to call a
// configuration stable, and Spanish has to be careful in the same place:
// "sobrevivió a esta integración" everywhere, never "estable". The e2e suite
// checks both languages for the word.
// =============================================================================

export default {
  title: 'Planetas en estrellas binarias',
  subtitle: 'Qué sobrevive alrededor de dos estrellas, y cómo lo sabrías',
  duration: '40-50 min',
  level: 'Astronomía introductoria',
  objectives: [
    'Predecir qué órbitas planetarias en una binaria sobreviven a una integración, tanto para un planeta alrededor de una estrella como alrededor de las dos',
    'Distinguir un resultado físico —expulsión, colisión, supervivencia— de un fallo numérico de la integración que lo produjo',
    'Demostrar que repetir una ejecución con la mitad del paso, y no conservar la energía, es la prueba que zanja un resultado',
    'Decir qué puede y qué no puede establecer una integración finita sobre el destino a largo plazo de una órbita',
    'Usar una frontera de estabilidad empírica publicada dentro de sus supuestos y su rango declarados, y decir qué es lo que no cubre',
  ],
  steps: {
    'two-suns': {
      title: 'Dos soles',
      body: `Bastante más de la mitad de las estrellas parecidas al Sol de la
             galaxia tienen al menos una compañera. Los planetas de esos
             sistemas no son una curiosidad: son el caso normal, y lo que hay
             que explicar es la soledad del Sol.
             \n\nEn pantalla hay dos estrellas —una masa solar y media masa
             solar— separadas diez AU en una órbita de excentricidad 0,4, así
             que oscilan entre seis y catorce AU la una de la otra cada
             veintiséis años. La pequeña estela azul es un planeta de una masa
             terrestre girando alrededor de la más pesada a 1,5 AU.
             \n\nLa pregunta de los próximos cuarenta minutos es la evidente:
             <strong>¿dónde puede estar aquí un planeta y quedarse?</strong>`,
      tip: 'Alfa Centauri A y B son una versión real de esto: 1,13 y 0,97 masas solares, separadas 23,5 AU, excentricidad 0,52.',
    },
    'nothing-here-is-random': {
      title: 'Aquí no hay nada al azar',
      body: `El escenario que está al lado de este en la galería —"Sistema
             estelar binario"— construye sus estrellas con un generador de
             números aleatorios. Está muy bien para mirarlo y no sirve para
             experimentar, porque dos cargas suyas son dos sistemas distintos y
             cualquier diferencia entre ellas no significa nada.
             \n\nEste laboratorio es lo contrario. Cada número está escrito:
             \n\n<strong>Estrella A</strong> 1,0 masas solares ·
             <strong>Estrella B</strong> 0,5 masas solares ·
             <strong>separación</strong> 10 AU ·
             <strong>excentricidad</strong> 0,4 ·
             <strong>ambos ángulos iniciales</strong> cero, en el periastro
             \n\nAsí que cuando cambies dónde empieza el planeta y lo vuelvas a
             ejecutar, el radio inicial del planeta será lo único que ha
             cambiado. Eso es lo que convierte esto en un experimento y no en
             una anécdota.`,
      tip: 'Carga el escenario dos veces y los tres cuerpos caen en posiciones y velocidades idénticas, hasta el último bit. Aquí nada lleva semilla, porque aquí nada se muestrea.',
    },
    'before-you-run-anything': {
      title: 'Antes de ejecutar nada',
      body: `Las estrellas están separadas diez AU de media y llegan a estar a
             seis AU la una de la otra en su máximo acercamiento. Un planeta que
             gire alrededor de la Estrella A tiene que vivir dentro de eso.
             \n\nComprométete ahora con un número. Vas a medir contra él durante
             el resto de la investigación.`,
      prompt:
        '¿A qué distancia de la Estrella A crees que puede estar un planeta y sobrevivir, como fracción de la separación de 10 AU?',
      options: [
        'Casi toda ella: en cualquier punto dentro de unas 0,9 separaciones',
        'Más o menos la mitad',
        'Algo así como una quinta parte',
        'Solo muy cerca: un pequeño porcentaje',
      ],
      because: `Alrededor de una quinta parte, y para este par resulta ser algo
                menos. La zona estable es mucho más pequeña que el espacio que
                parece disponible, que es la primera sorpresa de esta investigación y
                no la última.`,
    },
    'what-survived-will-mean': {
      title: 'Lo que va a significar "sobrevivió"',
      body: `Una cuestión de vocabulario antes de medir nada, porque decide lo
             que te está permitido decir al final.
             \n\nCada ejecución de esta investigación tiene una duración declarada:
             veinte periodos binarios, o cuarenta. Cuando el planeta sigue en
             órbita al terminar, el panel dirá que <strong>sobrevivió a esta
             integración</strong>. Nunca dirá que la órbita es estable, y tú
             tampoco deberías.
             \n\nLa diferencia no es puntillosa. En estos sistemas la
             inestabilidad suele ser lenta: una resonancia empuja un poco la
             excentricidad del planeta en cada pasada, los empujones se
             acumulan, y un planeta que giró tranquilo trescientos periodos se
             marcha en el trescientos uno. Veinte periodos no pueden ver eso. El
             estudio con el que compararás más adelante integró diez mil.`,
      tip: 'Esto es un hábito general más que un hecho sobre binarias. "La simulación no explotó en el tiempo que la ejecuté" es una afirmación mucho más débil que "esto es estable", y se confunden con facilidad.',
    },
    'run-the-default': {
      title: 'Ejecútalo tal como está',
      body: `Abre <strong>Ejecución en binaria</strong> en la lista de
             Herramientas de la derecha. Viene con la configuración que hay en
             pantalla: el planeta empezando a 0,15 de la separación binaria
             —1,5 AU— y veinte periodos binarios que integrar, que son algo más
             de quinientos años y alrededor de medio minuto de observación.
             \n\nPulsa <strong>Ejecutar</strong> y mira. El planeta da unas seis
             vueltas por segundo, así que lo que puedes ver no es una órbita
             concreta sino la banda que ocupa. Fíjate en si esa banda mantiene
             su forma.`,
      checklist: [
        'Observa la banda de la estela: ¿sigue siendo un anillo, o empieza a respirar cuando las estrellas pasan cerca?',
        'Lee "Integrado" mientras sube: cuenta periodos binarios, no años',
        'Vigila la fila "Órbita actual del planeta": el semieje mayor y la excentricidad',
        'Vigila "Excentricidad máxima alcanzada" mientras avanza la ejecución',
        'Anota la deriva de energía; querrás la comparación más adelante',
        'Déjalo terminar y lee la frase del final del panel',
      ],
      tip: 'Baja la velocidad con los controles de reproducción si quieres ver una órbita concreta en lugar de la banda.',
    },
    'what-the-quiet-run-did': {
      title: 'Qué hizo la ejecución tranquila',
      body: `Con la ejecución terminada, lee cuatro números del panel.`,
      fields: [
        {
          label: 'Periodos binarios integrados',
          unit: '',
          hint: 'periodos',
        },
        {
          label: 'Distancia máxima, en separaciones binarias',
          unit: 'a',
          hint: 'separaciones',
        },
        {
          label: 'Encuentros cercanos con la Estrella B',
          unit: '',
          hint: 'nº',
        },
        {
          label: 'Deriva de energía, en por ciento',
          unit: '%',
          hint: 'por ciento',
        },
      ],
    },
    'why-so-quiet': {
      title: '¿Por qué fue tan tranquilo?',
      body: `Vuelve a mirar las cuatro lecturas que tomaste de la ejecución
             (cuántos periodos completó, hasta dónde llegó el planeta, cuántos
             encuentros cercanos tuvo con la Estrella B y la deriva de energía)
             y la fila <strong>Más cerca de la otra estrella</strong> del
             panel.`,
      prompt:
        'El planeta a 1,5 AU apenas nota a la estrella compañera. La mejor razón es:',
      options: [
        'La Estrella B tiene solo la mitad de masa que la Estrella A',
        'El planeta está lo bastante cerca de la Estrella A como para que su tirón domine en todos los puntos de la órbita',
        'El planeta es demasiado ligero para verse afectado',
        'La Estrella B nunca se acerca a la órbita del planeta',
      ],
      because: `La cercanía, no la masa. El planeta se mantuvo dentro de unas
                0,62 separaciones del baricentro y nunca llegó a un cuarto de
                separación de la Estrella B. A 1,5 AU de una estrella de 1,0 masas
                solares el planeta siente un tirón unas dieciocho veces mayor que
                el de una estrella de 0,5 masas solares en su máximo
                acercamiento, a 4,5 AU. La compañera es una perturbación y no una
                competidora, y una perturbación así de pequeña se promedia casi
                del todo.
                \n\nCasi. Vuelve a mirar la fila de excentricidad máxima de esa
                ejecución: empieza cerca de cero y termina alrededor de 0,17, y
                sube de forma sostenida en vez de oscilar. La órbita que
                "sobrevivió sin problemas" estuvo siendo bombeada todo el rato,
                despacio, y veinte periodos no bastan ni de lejos para ver dónde
                acaba. Acuérdate de esto cuando más adelante salga la palabra
                "estable".`,
    },
    'move-it-out': {
      title: 'Aléjalo',
      body: `Ahora duplica el radio inicial del planeta, hasta 0,30 de la
             separación —3 AU—. Eso sigue siendo menos de la mitad de lo más
             cerca que llegan a estar las dos estrellas, así que el planeta no
             está en absoluto cerca de ninguna de ellas al empezar.`,
      prompt:
        'A 0,30 separaciones, a lo largo de veinte periodos binarios, esperas:',
      options: [
        'Más o menos lo de antes: un anillo algo más ancho y algo más tembloroso',
        'Un anillo que respira visiblemente pero se queda donde está',
        'Que el planeta se marche',
        'Que el planeta caiga en una de las estrellas',
      ],
      because: `Se marcha, y no tarda mucho en hacerlo. Duplicar el radio de 0,15
                a 0,30 es la diferencia entre una órbita imperturbada y ninguna
                órbita en absoluto.`,
    },
    'run-it-at-030': {
      title: 'Ejecútalo a 0,30',
      body: `Pon <strong>Inicio del planeta</strong> en <strong>0,30</strong> y
             pulsa Ejecutar. El mundo se reconstruye desde cero —las mismas dos
             estrellas, los mismos ángulos iniciales, el planeta en otro sitio—
             así que este es el mismo experimento con una cosa cambiada.`,
      checklist: [
        'Observa si el anillo mantiene su forma mientras avanza la ejecución',
        'Observa la cifra de "Distancia máxima" mientras avanza la ejecución',
        'Lee cómo terminó la ejecución, y cuándo',
      ],
      tip: 'Una ejecución puede terminar antes de los veinte periodos, cuando el panel ha visto lo bastante como para dar un resultado: integrar más no diría nada.',
    },
    'when-did-it-leave': {
      title: '¿Cuándo se marchó?',
      body: `Lee la ejecución en el panel.`,
      fields: [
        {
          label: 'Periodos binarios completados antes de marcharse',
          unit: '',
          hint: 'periodos',
        },
        {
          label: 'Encuentros cercanos con la Estrella B',
          unit: '',
          hint: 'nº',
        },
      ],
    },
    'ejected-means-what': {
      title: '¿Qué significa aquí "expulsado"?',
      body: `El panel ha llamado a eso una expulsión. Tiene dos condiciones para
             usar la palabra y necesita las dos: el planeta debe tener energía
             positiva respecto de <em>ambas</em> estrellas, y debe estar a más de
             diez separaciones binarias.`,
      prompt: '¿Por qué no basta con la energía positiva?',
      options: [
        'Porque la energía no se conserva lo bastante bien como para fiarse',
        'Porque un planeta puede estar desligado un rato durante un encuentro y volver después',
        'Porque la masa del planeta es demasiado pequeña para que la energía signifique algo',
        'Porque el baricentro se mueve, así que la energía se mide en el sistema de referencia equivocado',
      ],
      because: `Una pasada cercana le da energía al planeta y luego le quita
                parte. Durante el encuentro el planeta puede estar formalmente
                desligado un tiempo y acabar en una órbita ancha pero ligada.
                Exigir también la distancia hace que "expulsado" describa algo
                que de verdad se ha ido.`,
    },
    'work-out-the-boundary': {
      title: 'Alguien lo ha hecho bien',
      body: `Tienes dos puntos: 0,15 sobrevive, 0,30 no. La frontera está en
             algún sitio entre medias, y encontrarla con precisión llevaría
             bastante más de cuarenta minutos.
             \n\nEn 1999 Matthew Holman y Paul Wiegert lo hicieron bien.
             Integraron partículas de prueba en binarias sobre una malla de
             razones de masas y excentricidades, diez mil periodos binarios cada
             una, y ajustaron una fórmula a dónde caía la transición:
             \n\n<strong>a_c / a_b = 0,464 − 0,380 μ − 0,631 e + 0,586 μe
             + 0,150 e² − 0,198 μe²</strong>
             \n\ndonde <strong>μ</strong> es la parte de la masa total que
             corresponde a la compañera —0,5 / 1,5 = 0,333 aquí— y
             <strong>e</strong> es la excentricidad de la binaria, 0,4. El panel
             imprime el resultado para la configuración que hayas ejecutado, y
             junto a él los supuestos que hay detrás. Calcúlalo tú primero.`,
      prompt: 'Semieje mayor crítico, en unidades de la separación binaria',
      unit: '',
      hints: {
        concept: `Seis términos, y los dos que más pesan son los dos negativos
                  grandes: una compañera más pesada y una binaria más excéntrica
                  tiran cada una de la frontera hacia dentro.`,
        method: `Recórrelos en orden: 0,464, −0,1266, −0,2524, +0,0781, +0,0240,
                 −0,0106. Súmalos.`,
      },
      worked: `0,464 − 0,1266 − 0,2524 + 0,0781 + 0,0240 − 0,0106 = 0,177. En una
               binaria de 10 AU eso son 1,77 AU, así que el planeta que ejecutaste
               a 1,5 AU estaba dentro y el de 3 AU estaba muy fuera, que es lo que
               pasó.`,
      because: `Unas 0,177 separaciones, o 1,77 AU para estas estrellas. Tus dos
                ejecuciones caen a uno y otro lado, que es el ajuste y la
                simulación de acuerdo: el único sitio de esta investigación donde lo
                están sin discusión.`,
      tip: 'Holman, M. J. y Wiegert, P. A. 1999, The Astronomical Journal, 117, 621: "Long-Term Stability of Planets in Binary Systems".',
    },
    'what-the-fit-assumes': {
      title: 'Lo que el ajuste supone',
      body: `El panel enumera los supuestos que hay detrás de esa fórmula. Uno de
             ellos importa más que los demás a quien quiera usarla en un sistema
             real.`,
      prompt:
        'Los planetas de Holman y Wiegert eran partículas de prueba sin masa, en órbitas coplanarias, prógradas e inicialmente circulares. ¿Cuál de estas situaciones dejaría más claramente a un sistema real fuera del ajuste?',
      options: [
        'Un planeta de una masa terrestre en lugar de exactamente cero',
        'Un planeta en una órbita inclinada cuarenta grados respecto del plano de la binaria',
        'Una binaria con una razón de masas de 0,4 en lugar de 0,333',
        'Un planeta observado solo durante cincuenta periodos binarios',
      ],
      because: `La inclinación. El ajuste es bidimensional, y un planeta a
                cuarenta grados del plano es otro problema: uno donde el
                mecanismo de Kozai-Lidov puede cambiar inclinación por
                excentricidad y desestabilizar órbitas que el ajuste plano
                considera seguras. Las otras tres están dentro de su alcance o
                al margen: una masa terrestre es una millonésima de la estrella,
                μ = 0,4 está de sobra dentro del rango ajustado, y cuánto tiempo
                miraste no es una propiedad del sistema.`,
      tip: 'Vale la pena probar antes de seguir: ejecuta 0,18, que queda a menos de 0,02 separaciones de la línea publicada, donde el panel se niega a decir de qué lado estás. Después ejecuta 0,20, justo más allá de esa banda, donde sí lo dice.',
    },
    'predict-the-sweep': {
      title: 'Cinco radios de una vez',
      body: 'Has ejecutado dos configuraciones a mano y has leido cuatro numeros del panel cada vez. Hacerlo tres veces mas no te va a ensenar nada que no te ensenaran las dos primeras, asi que lo hara el panel.\n\nAbre <strong>Barrer el radio inicial</strong> al final del panel de Ejecucion Planeta Binario. Ejecuta el mismo experimento de veinte periodos en <strong>0,12, 0,15, 0,18, 0,22 y 0,30</strong> separaciones, con las masas, la excentricidad, la semilla, el integrador y el paso exactamente como estan ahora. Lo unico que cambia entre ensayos es donde empieza el planeta.\n\nLa frontera publicada esta en 0,177. Comprometete antes de ejecutarlo.',
      prompt: '¿Cual de estas cosas esperas que muestren los cinco ensayos?',
      options: [
        'Supervivencia por debajo de 0,177 y expulsion por encima, de forma nitida',
        'Supervivencia en los radios pequenos y expulsion en los grandes, con el cambio en algun punto cercano a 0,177 pero no necesariamente en el',
        'Expulsion en todos los radios, porque la binaria es excentrica',
        'Supervivencia en todos los radios, porque veinte periodos no son muchos',
      ],
      because:
        'La segunda. El ajuste describe donde suele estar la transicion en una rejilla de sistemas, no un muro en este. El propio articulo informa de islas de inestabilidad dentro de la linea y de islas de estabilidad fuera, y veinte periodos son pocos para que una inestabilidad lenta haya terminado de ocurrir. Lo que cabe esperar es un cambio de resultado cerca de 0,177, sin garantia de donde exactamente.',
      tip: 'Una prediccion escrita es lo que convierte el resultado en prueba y no en demostracion.',
    },
    'run-the-sweep': {
      title: 'Ejecuta el barrido',
      body: 'Pulsa <strong>Ejecutar el barrido</strong> y dejalo. Cinco ensayos de veinte periodos binarios tardan entre <strong>cuatro y siete minutos</strong> segun la maquina, mas o menos lo que te habrian costado a mano las cinco ejecuciones, menos escribir y copiar.\n\nFijate en lo que informa mientras avanza. Cada ensayo termina con un <em>resultado</em>, no con una puntuacion: seguia ahi al final, salio del sistema, choco con una estrella, o no establecio nada. Eso ultimo es un resultado de verdad, y por eso la tabla tiene una columna de periodos hechos frente a periodos pedidos.',
      tip: 'Parar esta ahi si lo necesitas. Un barrido detenido conserva los ensayos que termino y dice que radios no alcanzo, en vez de presentar cuatro puntos como cinco.',
    },
    'read-the-sweep': {
      title: 'Lee los cinco ensayos',
      body: 'Lee esto de la tabla. Todos los ensayos corrieron los mismos veinte periodos, asi que los resultados son comparables entre si y con las dos ejecuciones que hiciste a mano.',
      fields: [
        { label: 'Ensayos que seguian ahi al final' },
        { label: 'Mayor radio inicial que sobrevivio' },
        { label: 'Menor radio inicial que no' },
      ],
    },
    'what-the-sweep-shows': {
      title: 'Que sostienen cinco puntos',
      body: 'El grafico coloca cada ensayo en su propio radio inicial, en la fila de lo que le paso. No traza ninguna linea entre ellos, y eso es deliberado.',
      prompt: '¿Por que no unirlos?',
      options: [
        'Porque cinco puntos no bastan para ajustar una curva',
        'Porque una linea afirmaria que todo lo que hay entre dos radios probados se comporta como sus vecinos, que es justo lo que el articulo niega',
        'Porque los resultados son palabras y no numeros',
        'Porque los ensayos se ejecutaron en orden aleatorio',
      ],
      because:
        'Una linea entre 0,22 y 0,30 diria que todo lo intermedio sobrevive hasta cierto cruce y es expulsado despues. Holman y Wiegert encontraron islas de ambas cosas a los dos lados de su linea ajustada: la transicion no es nitida ni monotona en el radio. Cinco muestras de un sistema asi son cinco hechos sobre cinco radios.\n\nPara probar más radios y más semillas, abre el <strong>Laboratorio de planeta en binaria</strong> en la página Experimentos, /experiments/?lab=binary-planet-lab. Pregunta: ¿Hasta qué distancia de la estrella A puede empezar un planeta y seguir con ella?',
      tip: 'La tercera opcion no es la razon: un resultado es una categoria, y las categorias se grafican perfectamente. Lo que no admiten es interpolacion.',
    },
    'resolve-the-edge': {
      title: '¿El borde es real o es la aritmetica?',
      body: 'Elige el ensayo donde cambia el resultado — el selector lo marca — y pulsa <strong>Comprobarlo</strong>. Eso repite ese unico radio con <strong>la mitad del paso</strong>, con todo lo demas identico, y compara los dos resultados.\n\nEs la misma prueba que hiciste a mano a 0,25 separaciones, aplicada al unico valor del barrido donde importa. Una configuracion cuyo destino cambia al reducir el paso a la mitad no ha sido medida con ninguno de los dos pasos.',
      tip: 'Repite un ensayo y no todo el barrido, y ese es el punto: la comprobacion va donde la respuesta esta en duda.',
    },
    'is-it-resolved': {
      title: 'Que zanja la comprobacion',
      body: 'Supon que los dos pasos coinciden: el planeta es expulsado a ese radio tanto con el paso del barrido como con la mitad.',
      prompt: '¿Que ha quedado establecido?',
      options: [
        'Que el planeta es inestable a ese radio',
        'Que la expulsion no es un artefacto del tamano del paso, en estos veinte periodos',
        'Que la frontera publicada es incorrecta',
        'Que el barrido tambien es fiable en todos los demas radios',
      ],
      because:
        'La segunda, y solo la segunda. Que dos tamanos de paso coincidan descarta la aritmetica como causa de lo que viste. No dice nada de lo que pasa despues del periodo veinte, nada de los radios que no comprobaste y nada del ajuste publicado, que se construyo con diez mil periodos en una rejilla de sistemas y no con veinte en este.',
      tip: 'El panel dice lo mismo con sus propias palabras bajo la tabla, y la entrada del cuaderno lo lleva a todo lo que exportes.',
    },
    'a-harder-question': {
      title: 'Una pregunta más difícil que "qué pasó"',
      body: `Todo lo anterior se ha creído a la simulación. Es hora de dejar de
             hacerlo.
             \n\nEl integrador hace avanzar los tres cuerpos a pasos. Entre dos
             pasos no sabe qué ha pasado; supone que las fuerzas eran las que
             había al principio. Eso está bien cuando nada cambia mucho y está
             muy mal durante una pasada cercana, cuando la fuerza sobre el planeta
             puede duplicarse y reducirse a la mitad dentro de un solo paso.
             \n\nUna pasada cercana mal resuelta le da al planeta una cantidad
             equivocada de energía. El planeta se marcha entonces, o no, por
             razones que no tienen nada que ver con la binaria. <strong>Las dos
             cosas parecen física desde fuera.</strong>`,
      tip: 'El panel muestra el paso con el que realmente integró, que no siempre es el que pediste: si la máquina va justa, el bucle de dibujado da pasos más grandes para no quedarse atrás.',
    },
    'energy-drift-as-a-screen': {
      title: 'La primera comprobación, y sus límites',
      body: `La guarda evidente es la energía. Los tres cuerpos forman un sistema
             cerrado, así que su energía total no puede cambiar; si el número que
             informa la simulación se ha movido, la aritmética ha fallado en
             alguna parte. El panel filtra por esto, y por encima de una décima
             de por ciento se niega directamente a informar de un resultado: no
             dice que el planeta fue expulsado, porque no lo sabe.
             \n\nPruébalo. Pon el planeta en <strong>0,50</strong> separaciones,
             lo que lo sitúa casi encima de la Estrella B, y ejecuta. Lee lo que
             informa el panel y lo que te pide, haz lo que dice, y sigue
             haciéndolo, con dos o tres reducciones como máximo, hasta que el panel
             esté dispuesto a contarte algo.`,
      checklist: [
        'Ejecuta 0,50 con el paso por defecto de 1,0 y lee la deriva y lo que dice el panel sobre el resultado',
        'Ya que estás, mira la excentricidad del planeta',
        'Fíjate en si el panel dice qué le pasó al planeta',
        'Si se niega, pulsa "Repetir con la mitad del paso" y lee otra vez la deriva y el resultado',
        'Sigue pulsándolo, dos o tres reducciones en total, anotando cada vez el paso, la deriva y lo que dice el panel. Detente cuando informe de un resultado, y no bajes nunca de un paso de 0,1: si aún se niega ahí, detente y dilo',
      ],
      tip: 'Compruébate en esta misma ejecución, no más tarde: el panel da un resultado solo cuando la deriva está por debajo de su filtro, así que tu última línea de notas debería mostrar una deriva por debajo del 0,1% junto a un resultado dado. Si paraste en un paso de 0,1 con la deriva todavía por encima del filtro, ese es tu resultado, y es legítimo anotarlo. Una décima de por ciento no es una constante natural. Se midió: en estas configuraciones, toda ejecución que derivó más que eso dio un resultado que cambiaba al reducir el paso a la mitad. De las cuatro cosas que le pueden pasar al planeta aquí, dos se parecen de lejos y las distingue el panel, no el ojo.',
    },
    'the-case-that-matters': {
      title: 'Ahora el caso que importa',
      body: `Pon el planeta en <strong>0,25</strong> separaciones, deja el paso en
             <strong>1,0</strong> y ejecuta los veinte periodos completos.
             \n\nMira este con atención: la banda de la estela y el contador
             de encuentros. Anota el resultado, el número de encuentros y la
             deriva de energía.
             \n\nDespués pulsa <strong>Repetir con la mitad del paso</strong>.
             Dos veces.`,
      checklist: [
        'Ejecuta 0,25 separaciones con un paso de 1,0: anota el resultado, los encuentros y la deriva',
        'Reduce el paso a 0,5: anota las mismas tres cosas',
        'Redúcelo otra vez, a un paso de 0,25: anota las mismas tres cosas',
        'Compara los tres registros y decide cuál de ellos, si alguno, pondrías en un artículo',
      ],
      tip: 'Cada reducción a la mitad duplica el tiempo real, así que la última ejecución es la que más tarda; déjala terminar.',
    },
    'the-drift-was-tiny': {
      title: 'Tres ejecuciones de la misma configuración',
      body: `Anota lo que dijeron las tres ejecuciones. La gracia del ejercicio
             está en el desacuerdo, así que anótalo aunque —sobre todo si—
             parezca un error.`,
      fields: [
        {
          label: 'Deriva de energía con paso 1,0, en por ciento',
          unit: '%',
          hint: 'por ciento',
        },
        {
          label: 'Deriva de energía con paso 0,25, en por ciento',
          unit: '%',
          hint: 'por ciento',
        },
        {
          label: 'Cuántas de las tres ejecuciones coincidieron en el resultado',
          unit: '',
          want: 'de 3',
        },
      ],
    },
    'which-answer-is-right': {
      title: '¿Cuál de las respuestas es la buena?',
      body: `Con paso 1,0 el planeta sobrevivió veinte periodos, con decenas de
             encuentros cercanos por el camino. Con paso 0,25 fue expulsado. La
             deriva de energía estuvo por debajo de dos partes en un millón en las
             dos.`,
      prompt:
        'Lo honesto que se puede informar a partir de estas ejecuciones es:',
      options: [
        'Que el planeta sobrevive, ya que la ejecución que sobrevivió conservó la energía igual de bien',
        'Que el planeta es expulsado, ya que el paso más fino siempre es más preciso',
        'Que esta configuración no está resuelta con ninguno de los dos pasos, así que ninguna ejecución establece un resultado',
        'Que la simulación está rota y hay que descartar las ejecuciones',
      ],
      misconceptions: [
        {
          say: 'Un paso más fino es más exacto, pero una respuesta que cambia sigue moviéndose. Habría que saber que la ejecución convergió antes de fiarse de ella, y nada aquí lo dice.',
        },
      ],
      because: `Ninguna de las dos ejecuciones establece nada por sí sola. El paso
                más fino es más preciso y eso es una razón para preferirlo, no
                para fiarse de él: lo que te dice una respuesta que cambia es que
                la respuesta todavía se está moviendo, y que la próxima reducción
                podría moverla otra vez. Lo que puedes afirmar es algo sobre la
                configuración —que su destino a veinte periodos no lo zanja una
                integración con estos pasos— y eso es un resultado de verdad, no
                un fracaso.
                \n\nLa ejecución de 0,50 fue otra clase de resultado sin zanjar,
                y el filtro de energía la detectó. Con un paso de 1,0 la deriva
                fue de alrededor del 0,2%, por encima del filtro, y la
                excentricidad del planeta salió por encima de 100, que no es una
                órbita sino una explosión. Reducir una vez dejó la deriva en
                alrededor del 0,17% y el resultado seguía rechazado. Con un paso
                de 0,25 la deriva fue del 0,0023% y el panel informó de un
                resultado: el planeta chocó con una estrella, a una centésima de
                periodo binario. Una sola reducción no bastó porque un
                acercamiento mal resuelto no se arregla haciéndolo un poco mejor:
                o el paso resuelve la pasada o no la resuelve. El caso de 0,25
                separaciones es el que el filtro no puede detectar: la deriva es
                mínima con los dos pasos y la respuesta cambia igualmente.`,
    },
    'convergence-is-the-test': {
      title: 'La convergencia es la prueba',
      body: `Así que la regla que de verdad se aplica, y no es la de la energía:
             \n\n<strong>Un resultado cuenta cuando reducir el paso a la mitad lo
             deja igual.</strong>
             \n\nLa conservación de la energía es un filtro. Caza los desastres, y
             la ejecución de 0,50 que hiciste antes es un desastre que cazó. No
             puede cazar esto, porque la energía es un solo número y un encuentro
             de tres cuerpos mal resuelto puede salir mal de maneras que no
             aparecen en él.
             \n\nFíjate en lo que la convergencia <em>no</em> exige. Dos
             ejecuciones de un sistema caótico con pasos distintos divergen en
             posición casi de inmediato, y no coincidirán en cuándo se marchó el
             planeta ni adónde fue. Eso es lo esperable. Tienen que coincidir en
             <em>si</em> se marchó.`,
      tip: 'Esto es práctica habitual más que algo propio de las binarias. Un resultado de N cuerpos publicado lleva un estudio de convergencia, y quien lo revisa lo pide si no lo encuentra.',
    },
    'report-it': {
      title: 'Escribe la frase',
      body: `Imagina que tuvieras que entregarle estas tres ejecuciones a otra
             persona.`,
      prompt:
        'En dos o tres frases, escribe qué informarías sobre un planeta a 0,25 separaciones binarias en este sistema, incluyendo qué hiciste para averiguarlo y qué sigues sin saber.',
      because: `Una buena respuesta nombra la configuración, dice qué se ejecutó y
                con qué pasos, informa de que el resultado cambió entre ellos y se
                queda sin dictar veredicto sobre el planeta. Algo así: "A 0,25
                separaciones, integrado durante 20 periodos binarios, el planeta
                sobrevivió con un paso de 1,0 y fue expulsado con un paso de 0,25,
                con la energía conservada mejor que 2e-6 en ambos casos. El
                resultado no ha convergido, así que esta integración no determina el destino
                del planeta; la ejecución a 0,30 separaciones, expulsada con todos
                los pasos probados, sí."`,
      rubric: `Cuatro cosas puntúan, y la cuarta es la que vale la pena discutir
               con una clase.
               \n\n(1) Se nombra la configuración: 0,25 separaciones binarias,
               en esta binaria, integrada durante 20 periodos binarios.
               \n(2) Se declara el método: la misma configuración ejecutada con
               más de un paso de integración.
               \n(3) Se informa del desacuerdo en lugar de resolverlo: el planeta
               sobrevivió con el paso grueso y fue expulsado con el fino.
               \n(4) No se dictamina nada sobre el destino del planeta.
               \n\nLa puntuación completa exige las cuatro. Lo que más se falla
               es (4): el alumnado redacta la ejecución de paso fino como si fuera
               la respuesta, con el argumento razonable de que un paso más pequeño
               es más preciso. Lo es, y eso sigue sin ser lo mismo que haber
               convergido: la siguiente reducción a la mitad podría moverlo otra
               vez. Vale la pena sacarlo en clase: quien informa "expulsado,
               porque el paso fino es mejor" ha entendido la numérica y ha sacado
               la conclusión equivocada de ella, que es un error más interesante
               que no saber.
               \n\nQuien informa de que la simulación está rota no ha visto que
               un resultado no convergido es un resultado. Señálale la ejecución
               de 0,30, que coincidió con todos los pasos probados, y pregúntale
               qué tiene de distinto.`,
      tip: 'Decir lo que no sabes no es una debilidad en un resultado. Es la mayor parte de lo que lo hace utilizable por otra persona.',
    },
    'around-both': {
      title: 'Alrededor de las dos a la vez',
      body: `El otro sitio donde puede vivir un planeta en una binaria es fuera de
             las dos estrellas, girando alrededor del par como si fuera un solo
             objeto. Se llaman planetas circumbinarios y existen: Kepler-16b,
             encontrado en 2011, orbita un par de 0,69 y 0,20 masas solares cada
             229 días.
             \n\nEn pantalla están las mismas dos estrellas, con el planeta
             desplazado a 40 AU: cuatro veces su separación. Todo lo demás es
             idéntico.
             \n\nDesde lo bastante lejos, las dos estrellas empiezan a parecer un
             solo objeto de 1,5 masas solares y el planeta tiene una órbita
             kepleriana normal. La cuestión es cuánto es "lo bastante lejos".`,
      tip: 'Kepler-16b tarda unos 229 días en rodear un par que se orbita en 41. Está lo bastante lejos para verlas como una sola estrella, y justo lo bastante.',
    },
    'which-way-round': {
      title: '¿Hacia dónde está el peligro?',
      body: `Para un planeta alrededor de una estrella, la regla era "cerca es
             seguro, lejos es peligroso". Piensa qué le pasa a un planeta
             circumbinario según lo acercas al par.`,
      prompt: 'Para un planeta que orbita a las dos estrellas, esperarías:',
      options: [
        'La misma regla: cerca del par es seguro, lejos es peligroso',
        'Lo contrario: lejos es seguro, y hay una distancia mínima por debajo de la cual falla',
        'Ninguna frontera, ya que el planeta está fuera de ambas estrellas',
        'Una frontera que depende de la masa del planeta y no de su distancia',
      ],
      because: `Lo contrario, y la razón es la aproximación. Desde lejos el par
                parece una sola masa y el planeta tiene una órbita kepleriana
                limpia. Acércalo y el planeta empieza a distinguir las dos
                estrellas por separado —el tirón que siente cambia según ellas
                giran— y ese tirón cambiante bombea su órbita. Aquí la frontera
                es un suelo y no un techo.`,
    },
    'run-the-circumbinary': {
      title: 'Cuatro separaciones, y luego dos',
      body: `Cuarenta periodos binarios esta vez, porque un planeta circumbinario
             es lento: a 40 AU tarda unos ocho periodos binarios en dar
             una vuelta, así que cuarenta periodos son solo cinco órbitas del
             planeta. Conviene recordarlo al leer el resultado.
             \n\nEjecútalo tal como está, a <strong>4,0</strong> separaciones, y
             mira el anillo. Después reduce a la mitad el radio inicial, hasta
             <strong>2,0</strong> —20 AU, todavía el doble de lejos de lo que las
             estrellas están entre sí, y más lejos de lo que ninguna de las dos
             llega nunca— y ejecútalo otra vez.`,
      checklist: [
        'A 4,0: mira cómo las dos estrellas giran dentro de la órbita del planeta, y lee la distancia máxima',
        'A 4,0: mira la excentricidad máxima alcanzada mientras avanza la ejecución',
        'A 2,0: mira el anillo y la fila de excentricidad mientras avanza la ejecución, y anota la excentricidad cada vez que se completa un periodo binario',
        'A 2,0: lee el número de encuentros al terminar',
        'A 2,0: lee cómo terminó, y cuándo',
      ],
      tip: 'Mira juntos el número de encuentros y la fila de excentricidad: miden dos cosas distintas de lo que le pasa al planeta.',
    },
    'no-encounter-at-all': {
      title: 'Se marchó sin tocar nada',
      body: `Lee la ejecución.`,
      fields: [
        {
          label: 'Periodos binarios antes de marcharse',
          unit: '',
          hint: 'periodos',
        },
        {
          label: 'Encuentros cercanos',
          unit: '',
          hint: 'nº',
        },
        {
          label: 'Deriva de energía, en por ciento',
          unit: '%',
          hint: 'por ciento',
        },
      ],
    },
    'how-without-a-pass': {
      title: '¿Cómo, sin ninguna pasada cercana?',
      body: `Al planeta a 0,30 separaciones de la primera mitad lo lanzó fuera un
             único encuentro cercano. Este nunca estuvo a menos de dos
             separaciones de una estrella y se marchó con la misma rotundidad.`,
      prompt: '¿Qué lo empujó fuera?',
      options: [
        'Una fuga lenta de energía del integrador',
        'El tirón que siente cambia según giran las estrellas, y a esta distancia esos cambios se suman en lugar de promediarse',
        'El tirón gravitatorio de dos estrellas es más fuerte que el de una',
        'El planeta nunca estuvo realmente ligado',
      ],
      because: `Forzamiento resonante. A 2,0 separaciones el periodo orbital del
                planeta está cerca de un múltiplo entero pequeño del de la
                binaria, así que el tirón que recibe no es aleatorio: llega casi
                en la misma fase de su órbita cada vez y los pequeños empujones se
                acumulan. La fila de excentricidad lo muestra: supera 0,25 en el
                primer periodo binario y 1 en el segundo, y pasado 1 una órbita
                no se cierra. A 4,0 esa misma fila se asienta en torno a 0,06 y
                deja de subir, así que el par que bombeó la órbita interior deja
                en paz a la exterior, y nada se acerca a nada en ninguno de los
                dos radios: es una forma de perder un planeta distinta de la
                pasada cercana de la primera mitad. La deriva de energía de siete
                partes en un millón descarta la primera opción, que es justo para
                lo que el panel la muestra.`,
    },
    'circumbinary-boundary': {
      title: 'La frontera circumbinaria',
      body: `El mismo artículo da una segunda fórmula, para planetas alrededor de
             las dos estrellas:
             \n\n<strong>a_c / a_b = 1,60 + 5,10 e − 2,22 e² + 4,12 μ − 4,27 eμ
             − 5,09 μ² + 4,61 e²μ²</strong>
             \n\nEl panel ya la ha calculado para este sistema. Léela de ahí, o
             pon tú mismo μ = 0,333 y e = 0,4.`,
      prompt: 'Semieje mayor crítico, en unidades de la separación binaria',
      unit: '',
      hints: {
        concept: `Esta es un suelo y no un techo: el planeta tiene que empezar
                  <em>fuera</em> de a_c, no dentro.`,
        method: `1,60 + 2,04 − 0,355 + 1,373 − 0,569 − 0,566 + 0,082.`,
      },
      worked: `1,60 + 5,10(0,4) − 2,22(0,16) + 4,12(0,333) − 4,27(0,4)(0,333)
               − 5,09(0,111) + 4,61(0,16)(0,111) = 3,61 separaciones, o 36 AU.
               Así que el superviviente que ejecutaste a 4,0 estaba fuera y el de
               2,0 muy dentro, que es lo que pasó.`,
      because: `Unas 3,6 separaciones: 36 AU para estas estrellas. Fíjate en lo
                mucho más grande que es la zona excluida que en el caso
                circunestelar: un planeta circumbinario tiene que mantenerse a más
                de tres separaciones y media de las estrellas.`,
      misconceptions: [
        {
          say: `Esa es la frontera circunestelar de antes en la investigación. El caso
                circumbinario tiene su propia fórmula, con coeficientes bastante
                distintos, y además es un suelo y no un techo.`,
        },
      ],
    },
    'sweep-the-circumbinary': {
      title: 'Opcional: el mismo barrido, aquí fuera',
      body: `<strong>Opcional, y tarda entre ocho y doce minutos.</strong> Sáltatelo
             si la sesión es corta; nada de lo que viene después depende de
             ello.
             \n\nEl barrido también funciona aquí fuera, con su propio rango y
             su propia ventana: <strong>2,0, 2,5, 3,0, 3,5 y 4,0</strong>
             separaciones, cuarenta periodos binarios cada uno, porque un
             planeta circumbinario es lento y veinte periodos de la pareja son
             solo tres o cuatro órbitas suyas.
             \n\nLa frontera publicada para esta configuración es 3,61. Predice
             qué harán los cinco antes de pulsar, como hiciste dentro.`,
      tip: 'Ventana más larga, mismo argumento: un resultado habla de la ventana en la que se observó, y cuarenta periodos aquí fuera es una mirada más corta que veinte ahí dentro.',
    },
    'where-the-fit-disagrees': {
      title: 'Dos radios dentro de la frontera publicada',
      body: `El ajuste sitúa la frontera en 3,61 separaciones, así que
             <strong>3,0</strong> y <strong>2,5</strong> quedan los dos dentro
             de ella.
             \n\nEjecuta los dos, los cuarenta periodos completos. Lee el
             resultado y la <strong>distancia máxima</strong> de cada uno.`,
      checklist: [
        'Ejecuta 3,0 durante cuarenta periodos: resultado, distancia máxima y excentricidad máxima alcanzada',
        'Ejecuta 2,5 durante cuarenta periodos: las mismas tres cosas',
        'Compara las tres con la ejecución de 4,0 que hiciste antes',
        'Opcional: pon dos de ellas una al lado de la otra en el banco A/B, registrando la distancia al primario, y lee la diferencia sobre un mismo eje temporal',
      ],
      tip: 'Lee primero el resultado, y luego hasta dónde llegó cada planeta.',
    },
    'who-is-wrong': {
      title: 'Entonces, ¿quién se equivoca?',
      body: `Los dos planetas sobrevivieron cuarenta periodos binarios, y el
             ajuste dice que los dos deberían haberse desestabilizado. Pero el que
             empieza a 4,0 nunca pasó de 4,0, mientras que el de 3,0 llegó a 14
             separaciones y el de 2,5 a 25, y volvieron.`,
      prompt: 'La mejor lectura de esto es:',
      options: [
        'El ajuste publicado está mal para esta razón de masas',
        'La simulación está mal, ya que el ajuste viene de un artículo revisado por pares',
        'Cuarenta periodos binarios son muy pocos para poner a prueba una frontera calibrada a diez mil, y las enormes excursiones muestran que los planetas ya van camino de salir',
        'Los planetas circumbinarios son más estables de lo que sugiere el ajuste',
      ],
      because: `La duración de la ejecución. Holman y Wiegert llamaban estable a
                una partícula que duraba diez mil periodos binarios; tú has
                ejecutado cuarenta, que son cuatro milésimas de eso. Un planeta
                lanzado a veinticinco separaciones y de vuelta no se ha asentado en
                nada: lo están bombeando, y el bombeo no ha terminado. "Sobrevivió
                a esta integración" y "es estable" son afirmaciones distintas, y
                esta es la pantalla donde la diferencia muerde.`,
    },
    'the-strongest-claim': {
      title: 'La afirmación más fuerte',
      body: `Un colega te pregunta qué has averiguado sobre el planeta a 0,15
             separaciones.`,
      prompt: 'La afirmación más fuerte que respalda tu trabajo es:',
      options: [
        'Un planeta puede orbitar de forma estable a 1,5 AU en esta binaria',
        'Un planeta lanzado a 1,5 AU en órbita circular se mantuvo en ella veinte periodos binarios en esta integración, y un ajuste publicado calibrado a diez mil periodos sitúa la frontera más lejos, en 1,77 AU',
        'Los planetas suelen ser estables dentro de aproximadamente una quinta parte de una separación binaria',
        'Nada, porque veinte periodos son demasiado pocos para establecer nada',
      ],
      because: `La larga, y es larga por algo: nombra la configuración, la
                condición inicial, la duración de la integración y la evidencia
                externa, y deja al lector en condiciones de comprobar cualquiera de
                ellas. La primera afirma más de lo que una ejecución de veinte
                periodos puede respaldar. La tercera generaliza a partir de una
                razón de masas y una excentricidad. La cuarta tira un resultado de
                verdad: una ejecución convergida, con la energía bien conservada y
                de acuerdo con la literatura, vale algo, aunque no lo valga todo.`,
      tip: 'Ninguno de los límites anteriores hace inútil el ejercicio. Lo convierten en un modelo, que es lo que es toda simulación, y saber qué partes del tuyo aguantan el peso es la diferencia entre usar uno y que te use a ti.',
    },
    'what-you-can-say': {
      title: 'Lo que puedes decir, y lo que el modelo deja fuera',
      body: `Has medido bastante:
             \n\n· Un planeta a 0,15 separaciones alrededor de una estrella
             sobrevivió veinte periodos binarios sin problemas, y el ajuste
             publicado coincide en que debería.
             \n· Un planeta a 0,30 fue expulsado antes de tres periodos, con todos
             los pasos probados.
             \n· Un planeta a 0,25 separaciones dio respuestas distintas con
             pasos distintos, así que su destino no lo determinan estas
             ejecuciones.
             \n· Un planeta circumbinario a 4,0 mantuvo su órbita cuarenta
             periodos; uno a 2,0 fue empujado fuera en tres, sin acercarse nunca a
             una estrella.
             \n· Dos configuraciones que el ajuste llama inestables sobrevivieron
             cuarenta periodos, mientras eran lanzadas visiblemente casi fuera del
             sistema.
             \n\nCada una de esas cosas es una afirmación sobre una integración
             finita de una configuración concreta. Ninguna es una afirmación sobre
             estabilidad, y las dos últimas son una buena demostración de por qué
             vale la pena mantener la distinción.
             \n\nTres límites del propio modelo, antes de que lleves nada de esto a
             un sistema real.
             \n\n<strong>Es plano.</strong> Todo lo de aquí —la simulación y el
             ajuste— es bidimensional. Las órbitas reales están inclinadas, y una
             órbita inclinada en una binaria puede cambiar su inclinación por
             excentricidad, lo que desestabiliza órbitas perfectamente seguras en
             el plano.
             \n\n<strong>El planeta es una partícula de prueba.</strong> Una masa
             terrestre frente a una masa solar. Un Júpiter perturbaría a las
             estrellas de vuelta, y un sistema con varios planetas es otro problema
             distinto.
             \n\n<strong>Las estrellas son puntos.</strong> Sin mareas, sin
             radiación, sin pérdida de masa. Una "colisión" aquí significa que el
             planeta pasó a menos de unas 0,06 AU del centro de una estrella,
             porque las estrellas se dibujan diez veces más grandes de lo real y la
             simulación colisiona con lo que dibuja.`,
      tip: 'La distancia entre "mi integración dice X" y "la naturaleza hace X" es donde vive la mayor parte del trabajo en astrofísica computacional.',
    },
  },
};

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/binary-star-planets.js')]),
    () => {}
  );
