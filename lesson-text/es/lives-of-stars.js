// =============================================================================
// lives-of-stars - es
// -----------------------------------------------------------------------------
// A shadow of ../lives-of-stars.js carrying only its words. Laid over the
// English lesson by mergeTranslation() in ../i18n.js, so anything absent here
// keeps its English and nothing here can reach the lesson's machinery: no
// scenario name, no seed, no widget id, no numeric answer, no probe.
//
// Arrays line up by index with the English. `null` means "not translated";
// that entry keeps its English. Units and bare numerals are left out, because
// they are notation rather than language.
// =============================================================================

export default {
  title: 'Vidas de las estrellas',
  duration: '80-100 min',
  subtitle: 'De las nubes a los restos cósmicos, por ocho trazas publicadas',
  level: 'Astronomía introductoria',
  objectives: [
    'Seguir una estrella por el diagrama H-R desde antes de formarse hasta después de apagarse',
    'Decir qué alimenta una estrella en cada etapa y qué significa que una etapa termine',
    'Explicar por qué dejar la secuencia principal significa el hidrógeno del núcleo y no todo el hidrógeno',
    'Comparar lo que duran las fases de verdad con lo que les concede una animación',
    'Explicar por qué las estrellas más pesadas terminan de otro modo que el Sol, y por qué no todas terminan igual entre sí',
    'Decir por qué un agujero negro no tiene sitio en este diagrama',
    'Nombrar una limitación de los modelos sobre los que se apoya toda la investigación',
    'Decir que la vida en la secuencia principal no es una sola potencia de la masa, y cómo las estrellas que dejan la secuencia principal en un cúmulo dan su edad',
  ],
  steps: {
    'three-futures': {
      stage: {
        stars: [{ name: '0,2 M☉' }, { name: '1 M☉' }, { name: '20 M☉' }],
      },
      title: 'Tres estrellas, tres futuros',
      body: 'En el escenario: una enana roja de una quinta parte de masa solar, una estrella como el Sol y una estrella de veinte masas solares. Las tres están ahora en su secuencia principal, fusionando hidrógeno en el núcleo.\n\nLas tres se detendrán. Comprométete con lo que crees que pasa y con cuál llega antes. No se espera que aciertes; un paso cerca del final te pide que vuelvas a mirar tu respuesta.',
      prompt: '¿Cuál de estas tres cambia más deprisa, y cómo termina?',
      options: [
        'La enana roja, porque lo pequeño se consume rápido. Se apaga.',
        'El Sol, porque está en medio. Explota.',
        'La de 20 M☉, porque es la que pierde energía más deprisa de las tres. Su núcleo colapsa.',
        'Las tres tardan más o menos lo mismo. Una estrella es una estrella.',
      ],
      because:
        'La más pesada, con muchísima diferencia: su secuencia principal dura 8,7 millones de años frente a los 9.900 millones del Sol y al billón y pico de la enana roja. «Pierde energía más deprisa» es la razón correcta: es unas cuarenta mil veces más luminosa que el Sol, y la luz es combustible que se va. Las respuestas sobre las otras dos son las dos imágenes equivocadas más comunes y las dos se corrigen más adelante: la enana roja no se consume rápido, apenas cambia, y el Sol no explota.',
      tip: 'Si has hecho «Un universo de estrellas» este escenario te resultará familiar. Si no, los pasos siguientes repasan todo lo que esta investigación necesita de aquella.',
    },
    'the-cloud': {
      stage: { stars: [{ name: 'La estrella' }] },
      title: 'Antes de la estrella',
      body: 'Todas las estrellas de aquí empiezan en el mismo sitio: una nube de gas, fría y tenue y mucho mayor que nada de lo que llegarán a ser.\n\nLo que la hace colapsar es su propia gravedad. Nada la empuja; cada parte de ella tira de todas las demás, y en cuanto una región es lo bastante densa para que su propia gravedad venza a la presión que la sostiene, cae hacia dentro y sigue cayendo.\n\nEl panel lo muestra como una ilustración, y la lectura se niega a ponerle números. Lee por qué.',
      checklist: [
        'Mira el panel «la estrella ahora»: una nube que se contrae hacia un centro que se ilumina',
        'Lee el pie que hay debajo',
        'Lee las dos filas de la lista: «Etapa» y «Por qué no hay números»',
        'Fíjate en que el diagrama de la izquierda está vacío: todavía no se dibuja nada',
      ],
      tip: 'El diagrama está vacío a propósito. Una nube no tiene fotosfera, así que no tiene temperatura superficial ni luminosidad, y colocarla en algún punto de estos ejes sería inventarse las dos.',
    },
    'predict-protostar-power': {
      stage: { stars: [{ name: 'La estrella' }] },
      title: '¿Con qué funciona?',
      body: 'El primer punto que el modelo describe de verdad es una estrella joven de camino a la secuencia principal. Cuando tiene superficie, tiene un sitio en el diagrama.\n\nBrilla. Antes de pulsar <strong>Fase siguiente</strong> para llegar a ese punto y mirar la lectura, comprométete con el porqué.',
      prompt: 'Una estrella de la presecuencia principal brilla porque…',
      options: [
        'ha empezado a fusionar hidrógeno en el núcleo, solo que más despacio',
        'sigue contrayéndose y libera energía gravitatoria al encogerse',
        'refleja la luz de la nube que la rodea',
        'está caliente desde el Big Bang',
      ],
      because:
        'Está cayendo sobre sí misma, y algo que cae libera energía. La primera muestra del modelo enseña cuánta: cincuenta y seis veces la emisión del Sol, desde una superficie a 4.100 K y con un radio quince veces el solar, y todavía no hace lo que hace el Sol. La mitad de la energía gravitatoria que libera una nube de gas en contracción la calienta y la otra mitad se radia, y esa mitad radiada es lo que estás viendo. Todavía no hay fusión sostenida de hidrógeno. Esto importa más allá de la contabilidad: una estrella que brilla no es necesariamente una estrella que fusiona, y que empiece la fusión no es lo mismo que llegar a la secuencia principal.',
      tip: 'Cuando te hayas comprometido, la fila «Sobre esta fase» de la lectura tiene la versión completa, incluido lo que hace el deuterio antes de que arranque el hidrógeno.',
    },
    'contraction-luminosity': {
      stage: { stars: [{ name: 'La estrella' }] },
      title: 'Encogerse, y brillar mientras lo hace',
      body: 'Mueve el cursor por la etapa de presecuencia principal y observa el radio. Usa el deslizador de edad o las flechas del teclado: aquí nada exige esperar a una animación.\n\nAnota el radio cerca del principio de la etapa y cerca del final, y la edad en cada caso.',
      fields: [
        { label: 'Radio al principio' },
        { label: 'Radio cerca del final' },
        { label: 'Edad en la segunda lectura' },
      ],
      tip: 'Esta etapa dura unos 42 millones de años para una estrella de masa solar: una fracción de un uno por ciento de su vida, y la lectura lo dice en la fila «Esta fase».',
    },
    'the-pms-track': {
      stage: { stars: [{ name: 'La estrella' }] },
      title: '¿Hacia dónde por el diagrama?',
      body: 'Sigue el marcador por la etapa de presecuencia principal y mira adónde va en el diagrama. La línea gris tenue es la traza completa; la línea brillante es por donde ha pasado la estrella hasta ahora.\n\nRecuerda los ejes: más caliente a la izquierda, más luminoso hacia arriba.',
      prompt:
        'A lo largo de la presecuencia principal, un modelo de masa solar se mueve…',
      options: [
        'hacia arriba y a la derecha, más brillante y más frío',
        'hacia abajo y luego a la izquierda: más débil al encogerse, y luego más caliente según se calienta el núcleo',
        'recto hacia abajo por el diagrama, a temperatura constante',
        'a ninguna parte: se queda en un punto hasta que empieza la fusión',
      ],
      because:
        'Primero abajo y luego a la izquierda. Encogerse a temperatura superficial aproximadamente constante la hace más débil, porque hay menos superficie; después, según se calienta el interior, la temperatura superficial sube y se mueve a la izquierda. La forma de ese camino es un resultado real del modelo y no un adorno, y es uno de los sitios donde el diagrama trabaja: dos magnitudes que puedes medir desde lejos trazan lo que ocurre dentro de algo que no puedes ver.',
      tip: 'Una confusión frecuente que conviene zanjar ya: este diagrama no es un mapa de dónde están las estrellas en el espacio. Es una gráfica de dos propiedades. Dos estrellas juntas en él pueden no estar cerca en absoluto.',
    },
    'compare-two-moments': {
      stage: { stars: [{ name: 'La estrella' }] },
      title: 'Dos momentos de una vida',
      body: 'Toda la vida del Sol es una sola traza, desde la nube hasta la enana blanca, y tú eliges qué dos momentos de ella comparar.\n\nMueve el deslizador <strong>A lo largo de su vida</strong> hasta el primer momento que elijas; su valor se lee como la edad de la estrella. Pulsa <strong>Congelar este momento</strong>: una copia de la estrella se queda en el lienzo, etiquetada con su edad. Después mueve el deslizador a tu segundo momento. La copia congelada conserva el primero y la estrella viva es el segundo. Haz clic en cada estrella del lienzo para leer su ficha.\n\nAnota la edad, la luminosidad, el radio y la temperatura superficial en cada momento. Dos momentos muy próximos muestran poco, así que la decisión es qué dos muestran el cambio que quieres afirmar.',
      fields: [
        { label: 'Primer momento (copia congelada): edad' },
        { label: 'Primer momento: luminosidad' },
        { label: 'Primer momento: radio' },
        { label: 'Primer momento: temperatura superficial' },
        { label: 'Segundo momento (estrella viva): edad' },
        { label: 'Segundo momento: luminosidad' },
        { label: 'Segundo momento: radio' },
        { label: 'Segundo momento: temperatura superficial' },
        { label: 'Luminosidad, segundo entre primero' },
        { label: 'Radio, segundo entre primero' },
      ],
      tip: 'La copia congelada es un registro: nada vuelve a escribir en ella y conserva la edad a la que se congeló. Si las dos fichas dicen lo mismo, el deslizador sigue donde congelaste.',
    },
    'compare-young-and-old': {
      stage: {
        stars: [
          { name: 'Joven (0,46 Gyr)' },
          { name: 'Al dejar la secuencia principal (9,9 Gyr)' },
        ],
      },
      title: 'Entonces y ahora, lado a lado',
      body: 'En el escenario de comparación hay dos versiones de la misma estrella: el modelo de masa solar a los 0,46 Gyr, y el mismo modelo al final de su secuencia principal.\n\nLee los dos radios y guarda la comparación en el cuaderno. Este es el cambio más pequeño de toda la investigación y aun así es una estrella casi tres cuartas partes más grande.',
      fields: [{ label: 'Radio a los 0,46 Gyr' }, { label: 'Radio al final' }],
      tip: 'Las dos son la misma estrella, y las dos están en el lienzo: haz clic en cualquiera para leerla.',
    },
    'predict-what-runs-out': {
      stage: { stars: [{ name: 'La estrella' }] },
      title: '¿Qué se agota exactamente?',
      body: 'La secuencia principal termina. Algo se ha consumido.\n\nPiensa dónde ocurre la fusión antes de responder. El Sol es hidrógeno en un 71 por ciento de su masa, y la fusión solo ocurre donde hace suficiente calor y suficiente densidad.',
      prompt:
        'Cuando una estrella deja la secuencia principal, ¿qué se ha agotado?',
      options: [
        'Todo el hidrógeno de la estrella',
        'El hidrógeno del núcleo, donde hacía suficiente calor para fusionarlo',
        'La gravedad de la estrella',
        'Su helio, que llevaba fusionando desde el principio',
      ],
      because:
        'Solo el hidrógeno del núcleo, un pequeño porcentaje de la masa de la estrella. Casi todo el hidrógeno sigue ahí, en la envoltura, donde nunca ha hecho suficiente calor para fusionarlo y de donde no baja mezclado hasta el núcleo. Por eso pasa lo que pasa después: una capa de ese hidrógeno, justo fuera del núcleo agotado, ya está lo bastante caliente para arder, y la estrella no se apaga. Se vuelve muchísimo más brillante. Este es el malentendido más común sobre la evolución estelar y los cuatro pasos siguientes van de él.',
      tip: 'Una estrella no tiene forma de remover hidrógeno fresco hasta su núcleo; una como el Sol, al menos. La de 0,2 masas solares del paso 20 sí, y por eso su vida es tan distinta.',
    },
    'the-interior': {
      stage: { stars: [{ name: 'La estrella' }] },
      title: 'Qué está ardiendo ahora',
      body: 'Activa el <strong>esquema del interior</strong> y avanza desde el final de la secuencia principal.\n\nTen cuidado con lo que es esta imagen. Las trazas incluidas son magnitudes de superficie: una temperatura, una luminosidad, una masa. No contienen ninguna estructura radial, así que los tamaños de las capas que ves están elegidos para verse y no significan nada. Lo que la imagen sí lleva es qué proceso libera la energía, y eso la fase de la traza sí lo determina.',
      checklist: [
        'Pulsa «Esquema del interior» para activarlo',
        'En la secuencia principal: un núcleo lleno, quemando hidrógeno',
        'Pulsa «Fase siguiente» para llegar a la rama de las gigantes rojas',
        'Ahora: un anillo fuera del núcleo, y un núcleo que ya no es la fuente de energía',
        'Lee la fila «El interior» de la lista, que dice lo que la imagen no es',
        'Vuelve a apagar el esquema y fíjate en que no cambia nada más',
      ],
      tip: 'El núcleo no ha dejado de importar: se contrae y se calienta, y eso es lo que pone la capa de alrededor lo bastante caliente para arder. Solo ha dejado de ser de donde sale la energía.',
    },
    'core-in-envelope-out': {
      stage: { stars: [{ name: 'La estrella' }] },
      title: 'El núcleo se encoge, la estrella se hincha',
      body: 'Las dos cosas que pasan a la vez son la parte más difícil de sostener en la cabeza de toda esta historia, y son opuestas: el núcleo se contrae y la envoltura se expande enormemente.\n\nSigue la rama de las gigantes rojas desde su inicio hasta su punta y anota la estrella en los dos extremos. Usa <strong>Fase siguiente</strong> para encontrar los límites.',
      fields: [
        { label: 'Radio al inicio de la rama' },
        { label: 'Radio en la punta' },
        { label: 'Temperatura superficial en la punta' },
      ],
      tip: 'La rama empieza donde acaba la secuencia principal y acaba donde se enciende el helio, y Fase anterior y Fase siguiente caen en esos límites.',
    },
    'predict-direction': {
      stage: { stars: [{ name: 'La estrella' }] },
      title: '¿Hacia dónde va?',
      body: 'Anotaste el radio y la temperatura superficial al inicio y en la punta de la rama de las gigantes rojas. Esos dos números ya dicen algo de dónde está la estrella en el diagrama.\n\nDeduce hacia dónde se mueve la estrella al dejar la secuencia principal, y comprométete antes de avanzar el cursor para ver el marcador.',
      prompt: 'Al dejar la secuencia principal, la estrella se mueve…',
      options: [
        'arriba y a la izquierda: más brillante y más caliente',
        'arriba y a la derecha: más brillante y más fría',
        'abajo y a la derecha: más débil y más fría',
        'por la secuencia principal hasta una posición más baja',
      ],
      because:
        'Arriba y a la derecha, y la línea brillante del diagrama la muestra haciendo exactamente eso: más fría en la superficie, que es hacia la derecha, y mucho más luminosa en total, que es hacia arriba. Su superficie está más fría porque está repartida sobre cien veces el radio, diez mil veces el área; cada metro cuadrado radia menos, y hay tantos más que el total sube en un factor de mil. «Arriba y a la derecha» es una combinación que la secuencia principal no contiene nunca, y por eso la región de las gigantes está en otro sitio del diagrama en vez de ser una prolongación de la banda. Y fíjate en lo que no hace: no baja deslizándose por la secuencia principal. Eso no lo hace nada.',
      tip: 'Estás viendo al diagrama ganarse el sueldo. Dos números medibles, y el camino que trazan te dice que la estrella ha dejado de quemar hidrógeno en su núcleo.',
    },
    'measure-the-giant': {
      stage: { stars: [{ name: 'La estrella' }] },
      title: 'La gigante, medida',
      body: 'Sitúate en la punta de la rama de las gigantes rojas —lo más grande y lo más fría que llega a estar esta estrella en esta rama— y anota las tres propiedades juntas, más su masa.\n\nGuárdalo en el cuaderno: el paso 13 lo compara con lo que mediste en el paso 7.',
      fields: [
        { label: 'Temperatura superficial' },
        { label: 'Luminosidad' },
        { label: 'Radio' },
        { label: 'Masa ahora' },
      ],
      tip: 'Dos mil cuatrocientas veces la emisión del Sol desde una superficie a la mitad de su temperatura. Solo el área puede hacer eso.',
    },
    'true-size-then-and-now': {
      stage: { stars: [{ name: 'La estrella' }] },
      title: 'A escala, y junto a sí misma',
      body: 'Sitúa el cursor en la secuencia principal y pulsa <strong>Congelar este momento</strong>. Una copia de la estrella tal como está ahora se queda en el lienzo, etiquetada con la edad a la que se tomó, y ahí se detiene para siempre: nada de lo que venga después la cambiará.\n\nAhora avanza hasta la punta de la rama de las gigantes rojas. La copia congelada sigue teniendo el tamaño que tenía; la estrella viva a su lado, no. Las dos están en el lienzo, a la misma escala, a la vez.\n\nEl panel de la estrella hace lo mismo en miniatura. En <strong>tamaño real</strong> toda la vida se dibuja a una sola escala, fijada por lo más grande que llega a ser esta estrella, y por eso es una mota durante casi toda su vida: es una mota comparada con lo que llega a ser.',
      checklist: [
        'Sitúate en la secuencia principal y pulsa «Congelar este momento»',
        'Mira la etiqueta de la copia congelada: lleva la edad a la que se tomó',
        'Lleva el cursor hasta la punta de la rama de las gigantes rojas',
        'Compara las dos en el lienzo y pulsa cada una para leer su ficha',
        'Pon el panel de la estrella en tamaño real y observa el mismo contraste en el panel',
        'Cambia a «ajustar al recuadro» y lee el pie: ahora dice que el tamaño no significa nada',
      ],
      tip: 'La copia congelada es un registro, no una segunda estrella. Nada vuelve a escribir en ella: el cursor gobierna el papel del que se copió, y la copia tiene el suyo propio.',
    },
    'helium-and-the-loop': {
      stage: { stars: [{ name: 'La estrella' }] },
      title: 'Después de que se encienda el helio',
      body: 'Pulsa <strong>Fase siguiente</strong> más allá de la punta. El helio se enciende en el núcleo, y después la estrella lo quema durante un tiempo.\n\nMira lo que hace el marcador.',
      prompt: 'Después de que se encienda el helio, la estrella del modelo…',
      options: [
        'continúa suavemente hacia valores mayores y más fríos',
        'cae bruscamente en luminosidad y vuelve hacia valores más calientes, y luego sale de nuevo',
        'vuelve exactamente a donde estaba en la secuencia principal',
        'deja de cambiar hasta que muere',
      ],
      misconceptions: [
        {
          say: 'El modelo no sigue sin más. El encendido del helio cambia lo que sostiene el núcleo, y una estrella sostenida de otra manera se sitúa en otro sitio del diagrama. Mira adónde va el marcador después de la punta.',
        },
      ],
      because:
        'Cae y se mueve a la izquierda, y luego vuelve a subir por la rama asintótica de las gigantes. El núcleo se sostiene ahora quemando helio en vez de contrayéndose, y una estrella sostenida de otra manera se sitúa en otro sitio. Este paso existe porque «y luego se hace cada vez más grande y más roja hasta que muere» es una historia más ordenada que la verdad, y esta investigación sigue la secuencia real de cada traza en vez de enderezarla. Masas distintas hacen cosas distintas aquí; el modelo de 5 masas solares se desvía más a la izquierda que este.',
      tip: 'La propia etapa de encendido del helio dura menos de dos millones de años: la fila «Esta fase» de la lectura la sitúa en torno al 0,02 por ciento de la vida de la estrella.',
    },
    'the-agb-and-the-wind': {
      stage: { stars: [{ name: 'La estrella' }] },
      title: 'Perdiéndose a sí misma',
      body: 'Avanza por la rama asintótica de las gigantes. La estrella se hincha otra vez, y esta vez pasa algo más: está expulsando sus capas exteriores.\n\nObserva la fila <strong>Masa</strong>. Anota lo que le queda al final de la etapa de pulsos térmicos y con lo que empezó.',
      fields: [
        { label: 'Masa al nacer' },
        { label: 'Masa al final de la AGB' },
        { label: 'Perdida' },
      ],
      tip: 'Las capas dibujadas alrededor de la estrella en el panel son ese material perdido, con semilla fija para que estén en el mismo sitio en cada ejecución. Son una ilustración de una cantidad que el modelo sí registra, no una simulación de un viento.',
    },
    'not-a-supernova': {
      stage: { stars: [{ name: 'La estrella' }] },
      title: '¿Eso es una explosión?',
      body: 'Acaba de desprenderse media estrella. Suena violento.\n\nComprométete antes de seguir leyendo.',
      prompt:
        'Una estrella de masa solar que se desprende de la mitad de su masa al final de su vida es…',
      options: [
        'una supernova: así es como explotan las estrellas como el Sol',
        'un viento lento a lo largo de cientos de miles de años, sin ninguna explosión',
        'una colisión con otra estrella',
        'la estrella colapsando hacia dentro, no hacia fuera',
      ],
      because:
        'Un viento. Fuerte para una estrella, lentísimo para una explosión: el material se va a lo largo de cientos de miles de años a decenas de kilómetros por segundo, no a las decenas de miles que alcanza una supernova. No detona nada y no colapsa nada. La lectura de esta traza lo dice donde nombra el final: «¿Una supernova visible? No. Aquí no explota nada.» El Sol no va a explotar, y las estrellas en las que algo sí lo hace vienen más adelante en esta investigación. Una supernova necesita un núcleo lo bastante masivo para colapsar. El del Sol acabará en torno a 0,54 masas solares, y la degeneración de los electrones sostiene eso indefinidamente.',
      tip: 'La masa es la cantidad en la que pensar: cuánta ha perdido la estrella y cuánta conserva.',
    },
    'planetary-nebula': {
      stage: { stars: [{ name: 'La estrella' }] },
      title: 'Una nebulosa planetaria, que no está hecha de planetas',
      body: 'La envoltura se ha ido. Lo que queda en medio es el núcleo desnudo —muy caliente, porque era el interior de una estrella— y el gas de alrededor brilla porque ese núcleo lo ilumina.\n\nEl nombre es un accidente histórico. Observadores del siglo XVIII vieron discos pequeños, redondos y verdosos en sus telescopios, pensaron que parecían planetas, y el nombre se quedó. No hay planetas de por medio ni los hubo nunca.\n\nDos cosas que este modelo no te dice. Cuándo se hace visible la nebulosa no es el instante en que se fue la envoltura: el gas tiene que ser ionizado por la estrella central, cosa que ocurre según esa estrella se calienta a lo largo de miles de años. Y cuánto dura —unas decenas de miles de años antes de dispersarse— tampoco está en estas trazas. Se sigue a la estrella; al gas no.',
      tip: 'El núcleo desnudo cruza el diagrama casi en horizontal en esta etapa: su luminosidad apenas cambia mientras su temperatura superficial sube de unos 5.000 K a casi 100.000 K.',
    },
    'white-dwarf-cooling': {
      stage: { stars: [{ name: 'La estrella' }] },
      title: 'La brasa',
      body: 'Ve hasta el final de la traza. Lo que queda es una enana blanca: el núcleo desnudo, que ya no fusiona nada, enfriándose.\n\nAnótalo. Y piensa en la última fila que estás a punto de leer: sigue emitiendo más luz que el Sol, y no hay fusión en ninguna parte de ella.',
      fields: [
        { label: 'Temperatura superficial' },
        { label: 'Luminosidad' },
        { label: 'Radio' },
      ],
      tip: 'Una enana blanca no es una estrella normal pequeña. Nada la sostiene contra la gravedad salvo la resistencia de sus propios electrones a que los aprieten más, y eso no se agota.',
    },
    'how-long-was-each-part': {
      stage: { stars: [{ name: 'La estrella' }] },
      title: 'Cuánto duró de verdad cada parte',
      body: 'El cursor ha dedicado más o menos el mismo tiempo de pantalla a cada etapa. La estrella no.\n\nLa fila <strong>Esta fase</strong> de la lectura da la duración real de la etapa en la que estés y la porción de la reproducción que se lleva. Visita dos etapas y compara.',
      fields: [
        { label: 'La secuencia principal dura' },
        { label: 'La rama de las gigantes rojas dura' },
        { label: 'La AGB de pulsos térmicos dura' },
      ],
      tip: 'Pulsa «Cambiar lo que marca el cursor» para pasar al ritmo del tiempo y mira cómo todo lo posterior a la secuencia principal se reduce al último tramo. Los dos relojes son honestos sobre cosas distintas.',
    },
    'predict-the-red-dwarf': {
      stage: { stars: [{ name: 'La estrella' }] },
      title: 'La estrella que no hace nada de esto',
      body: 'El modelo de 0,2 masas solares está en el escenario, al principio de su traza.\n\nHan pasado 13.800 millones de años desde que empezó el Universo. Predice qué aspecto tiene esta estrella a la edad actual del Sol, y después a la edad del Universo.',
      prompt: 'Una estrella de 0,2 M☉, entre 4.600 y 13.800 millones de años…',
      options: [
        'se convierte en una gigante roja, como hará el Sol, solo que antes',
        'apenas ha cambiado: un pequeño porcentaje en luminosidad',
        'ya ha muerto y ha dejado una enana blanca',
        'se ha consumido y se ha apagado',
      ],
      because:
        'No pasa casi nada. Entre 4.600 y 13.800 millones de años su luminosidad va de 0,00478 a 0,00496 solares —menos de un cuatro por ciento— y su radio de 0,221 a 0,224 radios solares. Es totalmente convectiva, así que puede remover hidrógeno fresco hasta su núcleo en vez de quedarse con el que ya hay, y quema lo que tiene extraordinariamente despacio. Su secuencia principal dura 1,1 billones de años. Las dos respuestas equivocadas de aquí son las dos formas en que se suele enseñar a pensar en las estrellas pequeñas, y las dos les dan el futuro del Sol.',
      tip: 'Pulsa «Fase siguiente» y fíjate en que no hay adónde ir: esta traza tiene una presecuencia principal y una secuencia principal, y ahí se acaba.',
    },
    'the-same-age': {
      stage: {
        stars: [{ name: '0,2 M☉ a 4,6 Gyr' }, { name: '1 M☉ a 4,6 Gyr' }],
      },
      title: 'La misma edad, dos estrellas',
      body: 'Una comparación controlada, y conviene tener claro de qué tipo: esta es <em>la misma edad</em>, no la misma fracción de una vida. Las dos estrellas tienen 4.600 millones de años. Una va por la mitad de su secuencia principal y la otra ha hecho cuatro milésimas de la suya.\n\nAnota las dos y la razón entre sus luminosidades.',
      fields: [
        { label: 'Estrella tipo Sol, luminosidad a 4,6 Gyr' },
        { label: 'Estrella de 0,2 M☉, luminosidad a 4,6 Gyr' },
        { label: 'Cuántas veces más brillante es la tipo Sol' },
      ],
      tip: 'Comparar a la misma edad y comparar a la misma fracción de una vida son experimentos distintos y responden a preguntas distintas. La comparación que diseñas cerca del final te pide elegir uno a propósito.',
    },
    'predict-massive-lifetime': {
      stage: { stars: [{ name: 'La estrella' }] },
      title: 'Veinte masas solares',
      body: 'Ahora el otro extremo. El modelo de 20 masas solares está en el escenario, al principio de su traza. En su secuencia principal está en unas 43.000 luminosidades solares, a 35.000 K.\n\nTiene veinte veces el combustible del Sol. Predice cuánto dura su secuencia principal.',
      prompt:
        'La vida en la secuencia principal de una estrella de 20 M☉ es de unos…',
      options: [
        '200.000 millones de años: veinte veces la del Sol',
        '10.000 millones de años: más o menos como la del Sol',
        '9 millones de años',
        '9.000 años',
      ],
      because:
        'Nueve millones de años: alrededor de una milésima de la del Sol. Veinte veces el combustible y cuarenta mil veces el ritmo de gastarlo. Esta es la consecuencia más útil de lo pronunciada que es la relación entre masa y luminosidad, y es la razón de que las estrellas masivas de cualquier región de una galaxia sean siempre las jóvenes: una estrella así no puede ser vieja, porque nada tan brillante dura. La lectura lo da como 8,65 Myr en la fila «Esta fase» mientras estás en la secuencia principal.',
      tip: 'Comprométete antes de mover el cursor: la fila «Esta fase» de la lectura da una duración para la fase en la que estés.',
    },
    'massive-versus-sun': {
      stage: { stars: [{ name: 'La estrella' }] },
      title: 'Lo que eso cuesta',
      body: 'Pon los dos números uno al lado del otro: cuánta más luz, y cuánto menos tiempo.\n\nLee la luminosidad de la secuencia principal de cada estrella y la duración de la secuencia principal en la fila «Esta fase».',
      fields: [
        { label: 'Tipo Sol, luminosidad' },
        { label: '20 M☉, luminosidad' },
        { label: 'Tipo Sol, secuencia principal' },
        { label: '20 M☉, secuencia principal' },
      ],
      tip: 'Puedes guardar la traza tipo Sol con «Guardar esta traza para comparar» y luego cambiar de estrella: la línea discontinua se queda en el diagrama detrás de la nueva.',
    },
    'supergiant-and-burning': {
      stage: { stars: [{ name: 'La estrella' }] },
      title: 'Una supergigante, y qué arde dentro',
      body: 'Sigue al modelo de 20 masas solares más allá de su secuencia principal con el esquema del interior activado. Se expande hasta más de mil radios solares —cinco veces el radio de la órbita de la Tierra— mientras pierde casi seis masas solares por su viento.\n\nEl esquema cambia cuando cambia la fuente de energía. Recuerda lo que es: una imagen de qué proceso está funcionando, no una estructura.',
      checklist: [
        'Activa el esquema del interior',
        'Recorre: secuencia principal, expansión, encendido del helio, combustión de helio en el núcleo',
        'Mira cómo la fila Radio pasa de 1.000 radios solares',
        'Mira cómo la fila Masa baja de 20 hacia 14',
        'Llega a «Combustión avanzada», la última fase que tiene este modelo',
        'Lee lo que dice la lectura sobre dónde se detiene la traza',
      ],
      tip: 'Seis masas solares perdidas por un viento: más que la masa entera de la mayoría de las estrellas. Las estrellas masivas devuelven casi todo lo que son al espacio antes de hacer nada dramático.',
    },
    'why-iron-stops-it': {
      rubric:
        'Para la nota completa hace falta el vínculo entre la fusión y el sostén. Una estrella se sostiene por presión, y esa presión la mantiene la energía liberada en el núcleo; cuando se agotó el hidrógeno del núcleo, la estrella pudo contraerse, calentarse y empezar a quemar otra cosa, así que el sostén se restableció. El hierro es donde eso deja de funcionar, porque fusionar hierro absorbe energía en vez de liberarla: contraerse ya no compra una fuente de energía nueva, y no queda nada que detenga la contracción. Da crédito a una respuesta que llegue a «la fusión del hierro no libera energía, así que no hay una fuente nueva que restablezca la presión». NO des crédito a «la estrella se queda sin combustible», que es la respuesta para una enana blanca y aquí es falsa: un núcleo de hierro está rodeado de material sin quemar de sobra. No des crédito a una respuesta que trate el hierro simplemente como el último elemento que existe.',
      stage: { stars: [{ name: 'La estrella' }] },
      title: 'Por qué no puede seguir',
      body: 'Una estrella masiva quema hidrógeno hasta helio, helio hasta carbono y oxígeno y —más allá de donde se detienen estas trazas— carbono hasta cosas más pesadas, en capas, cada etapa más rápida que la anterior.\n\nLa secuencia termina en el hierro. Todo lo anterior al hierro libera energía al fusionarse; el hierro no. Fusionar hierro consume energía en vez de darla.\n\nLa estrella se ha estado sosteniendo contra su propia gravedad con la energía liberada en su núcleo.',
      prompt:
        'En dos o tres frases: ¿por qué un núcleo de hierro acaba con la estrella, cuando un núcleo de helio no lo hizo?',
      tip: 'Estas trazas se detienen en el encendido del carbono, antes de que pase nada de eso. Todo lo que va del carbono en adelante se describe aquí con palabras y no está en el modelo: la lectura dice dónde se detuvo y con cuánta masa.',
    },
    'predict-core-and-envelope': {
      stage: { stars: [{ name: 'La estrella' }] },
      title: 'Dos destinos distintos en una estrella',
      body: 'Al final de su traza, el núcleo de una estrella de 10 masas solares está a punto de colapsar. Las capas exteriores —casi toda la masa de la estrella— están muy lejos y todavía no hacen nada.\n\nPredice qué le pasa a cada una.',
      prompt: 'Cuando el núcleo colapsa, el núcleo y la envoltura…',
      options: [
        'colapsan juntos hacia el remanente',
        'salen despedidos los dos y no queda nada',
        'el núcleo colapsa en un remanente compacto y la envoltura puede salir despedida',
        'la envoltura colapsa primero y aplasta el núcleo',
      ],
      because:
        'Se separan. El núcleo colapsa en cosa de un segundo hasta algo de unas decenas de kilómetros; si la envoltura sale despedida es una pregunta aparte con una respuesta aparte, y no siempre es que sí. Donde la explosión tiene éxito, los restos y el remanente son dos objetos distintos con dos destinos distintos: los restos enriquecen el medio interestelar, el remanente se queda. Donde falla, la envoltura vuelve a caer y no hay ninguna supernova brillante. La estrella de neutrones y el agujero negro, en los pasos siguientes, son esos dos casos.',
      tip: 'Esta es una predicción sobre la receta de final del modelo, no sobre la traza: la traza ya se ha detenido aquí, y la lectura lo dice.',
    },
    'the-neutron-star': {
      stage: { stars: [{ name: 'La estrella' }] },
      title: 'Una estrella de neutrones, y cómo lo sabemos',
      body: 'Lleva el modelo de 10 masas solares hasta el final. La traza se detiene en el encendido del carbono con 9,4 masas solares restantes; lo que pasa después no está en ella.\n\nLa lectura te dice de dónde sale la respuesta en su lugar. Anota lo que dice y fíjate en lo cuidadosamente que está redactado.',
      fields: [
        { label: 'Masa del remanente' },
        { label: 'Masa cuando se detuvo la traza' },
      ],
      tip: 'Los anillos que se expanden en el panel son una ilustración de un suceso, no un cálculo de él, y se mantienen fuera del diagrama a propósito: el brillo de una supernova es un transitorio que dura semanas y no es la luminosidad fotosférica de la estrella.',
    },
    'neutron-star-scale': {
      stage: { stars: [{ name: 'La estrella' }] },
      title: 'Qué pequeña, y por qué quizá nunca la veas',
      body: 'La enana blanca que mediste en el paso 18 tenía unas dos veces el radio de la Tierra y contenía 0,54 masas solares. Esta estrella de neutrones contiene unas 1,4 masas solares en unos veinte kilómetros de diámetro.\n\nSe dice a menudo que las estrellas de neutrones son púlsares. Piensa qué exige esa afirmación.',
      prompt: 'Una estrella de neutrones se observa como púlsar cuando…',
      options: [
        'siempre: toda estrella de neutrones es un púlsar',
        'gira, tiene un campo magnético fuerte y su haz da la casualidad de que nos barre',
        'está lo bastante cerca para verla',
        'todavía está dentro de su resto de supernova',
      ],
      misconceptions: [
        {
          say: 'No toda estrella de neutrones se observa como púlsar. Un púlsar es una estrella de neutrones cuyo haz da la casualidad de barrernos, así que la geometría tiene que acompañar, y las más viejas dejan de pulsar del todo.',
        },
      ],
      because:
        'Tres condiciones, y la última es suerte. Un púlsar es una estrella de neutrones cuyo haz da la casualidad de apuntarnos una vez por rotación; si la geometría no acompaña no vemos los pulsos por cerca que esté. Muchas estrellas de neutrones no se observan como púlsares, y las más viejas se frenan y dejan de producir pulsos detectables al margen de la geometría. Nada de esto está modelado en este laboratorio: el final que hay aquí es una masa y un tipo, y llamarlo púlsar sería añadir una afirmación que el modelo no hace.',
      tip: 'Veinte kilómetros para 1,4 masas solares son unos pocos miles de millones de toneladas en una cucharadita. No tiene fotosfera en el sentido habitual, y por eso no tiene sitio en el diagrama.',
    },
    'the-black-hole': {
      stage: { stars: [{ name: 'La estrella' }] },
      compare:
        'La secuencia principal de la estrella de 20 M☉ dura alrededor de una milésima de la del Sol porque es unas cuarenta mil veces más luminosa: la luz es combustible que se va. La enana roja no se consume rápido, apenas cambia en todo el tiempo transcurrido, y el Sol no explota.',
      title: 'Y una que probablemente no explota',
      body: 'Cambia al modelo de 40 masas solares y llévalo hasta el final.\n\nLee con atención toda la sección del final. Contiene tres reconocimientos que el caso de la estrella de neutrones no necesitaba, y son el motivo de este paso.',
      fields: [
        { label: 'Masa cuando se detuvo la traza' },
        { label: 'Masa mínima del remanente según las fuentes' },
        { label: 'Máxima' },
      ],
      tip: 'Mira el diagrama: la línea brillante se detiene donde se detiene el modelo y no la continúa nada. Un agujero negro no tiene fotosfera, así que no tiene temperatura ni luminosidad que dibujar, y ponerlo en log(0) o en un punto inventado sería mentir sobre lo que se sabe.',
    },
    'read-the-descriptions': {
      stage: { stars: [{ name: 'La estrella' }] },
      title: '¿Qué es esta?',
      body: 'Cuatro descripciones. Sin nombres, sin masas.\n\n<strong>A.</strong> 3.300 K en la superficie, 1.100 luminosidades solares, 100 radios solares.\n\n<strong>B.</strong> 48.000 K, 1,6 luminosidades solares, 0,018 radios solares.\n\n<strong>C.</strong> 3.300 K, 0,007 luminosidades solares, 0,24 radios solares.\n\n<strong>D.</strong> 4.600 K, 0,5 luminosidades solares, 1,1 radios solares.\n\nPon cualquiera de ellas en el diagrama con el cursor libre y usa <strong>Usar el modelo más cercano</strong> para ver qué pasa cerca.',
      prompt: '¿Cuál de las cuatro es la más difícil de precisar?',
      options: [
        'A: cinco de los modelos incluidos pasan cerca, en cuatro etapas distintas y dos masas distintas',
        'B: caliente y débil podría ser muchas cosas',
        'C: pequeña, fría y débil es la más vaga de las cuatro',
        'D: no hay nada del paquete ni remotamente cerca',
      ],
      because:
        'La A, y no por poco. Cinco modelos pasan cerca de ese punto: una estrella de masa solar en la rama de las gigantes rojas, la misma en el encendido del helio, la misma en la rama asintótica temprana, la misma durante sus pulsos térmicos, y una estrella de dos masas solares en SUS pulsos térmicos. Cuatro etapas y dos masas, y todas dan los mismos tres números. La B es lo contrario: pasa cerca un solo modelo, porque nada salvo una enana blanca es tan caliente y tan débil a la vez, y la temperatura y la luminosidad juntas la obligan a ser diminuta. La D también es inequívoca dentro de este paquete: una estrella de masa solar todavía en contracción, de unos 15 millones de años. La C es el caso intermedio interesante: la masa queda fijada en 0,2 masas solares porque no vive nada más ahí, pero la ETAPA no: podría estar en la secuencia principal o todavía contrayéndose hacia ella, y los números no las separan. «No hay información suficiente» es una respuesta real, y una investigación que nunca la da enseña el hábito equivocado.',
      tip: 'Por eso las regiones del diagrama están sombreadas en vez de delimitadas, y por eso el laboratorio enumera todos los modelos cercanos en vez de elegir uno. Una estrella no es gigante por cruzar una línea.',
    },
    'design-a-comparison': {
      stage: { stars: [{ name: 'La estrella' }] },
      title: 'Tu propia comparación',
      body: 'Elige dos de los ocho modelos y compáralos, pero elige a propósito <em>qué tipo</em> de comparación estás haciendo.\n\n<strong>La misma edad</strong> pregunta qué aspecto tienen ahora dos estrellas nacidas a la vez. <strong>La misma fracción de vida</strong> pregunta qué aspecto tienen dos estrellas en la misma etapa. Son preguntas distintas y dan respuestas distintas; el paso 21 era del primer tipo.\n\nPredice primero, mide después y guarda la comparación.',
      fields: [
        { label: 'Primera estrella, masa' },
        { label: 'Segunda estrella, masa' },
        { label: 'Primera estrella, luminosidad medida' },
        { label: 'Segunda estrella, luminosidad' },
      ],
      tip: 'Usa «Guardar esta traza para comparar» para dejar el camino de la primera estrella en el diagrama como línea discontinua mientras miras la segunda.',
    },
    'the-lifecycle-argument': {
      rubric:
        'Califica por las conexiones y por la limitación, no por la cobertura. Busca: la masa fija la luminosidad, y de forma muy pronunciada, y por tanto fija el tiempo de vida, porque la vida es combustible dividido por el ritmo de gasto; dejar la secuencia principal es agotar el hidrógeno del núcleo y no es el final de la estrella; lo que ocurre después depende de la masa, con una enana blanca para el caso solar, una estrella de neutrones para diez masas solares y un agujero negro para cuarenta; y la enana roja no hace nada de esto en ninguna escala de tiempo transcurrida hasta ahora. Busca dos lecturas del propio estudiante citadas por su nombre (la estrella, el momento y la cantidad; por ejemplo la duración de la secuencia principal de la estrella de 20 M☉, una luminosidad o un radio en un momento que eligió en el paso de los dos momentos, o el radio de una gigante), con los números que anotó; un número copiado del texto y no de su trabajo no cuenta como una. Una buena respuesta contrapone los 1,14 billones a los 8,65 millones de años de vida, o el cambio del radio de una misma estrella a lo largo de su vida.\n\nPara la limitación, acepta cualquiera de estas: las trazas son de estrellas individuales sin compañera, así que no hay transferencia de masa ni fusiones; se detienen antes del colapso del núcleo, así que todo remanente más allá de una enana blanca es una prescripción citada y no un resultado calculado; son de una sola composición y sin rotación; el desenlace a cuarenta masas solares es un rango que abarca un factor de tres; el tiempo de vida de 1,1 billones de años es inverificable en principio. NO aceptes «la animación no está a escala en el tiempo» por sí sola: eso es una propiedad de la presentación, que la investigación declara repetidamente, y no de los modelos.\n\nDa crédito tanto a quien revise su predicción del paso 1 como a quien la defienda, siempre que la defensa se apoye en lo que midió.',
      stage: {
        stars: [{ name: '0,2 M☉' }, { name: '1 M☉' }, { name: '20 M☉' }],
      },
      title: 'De vuelta a las tres estrellas',
      body: 'En el paso 1 se te mostraron una enana roja, una estrella tipo Sol y una de veinte masas solares y se te preguntó cuál cambia más deprisa y cómo termina cada una. Tu respuesta está guardada y nada la ha sobrescrito.\n\nAhora has seguido a las tres, más un modelo de cuarenta masas solares que termina como agujero negro. Escribe el relato que darías ahora.\n\nDos requisitos. Cita dos lecturas que guardaste o anotaste, por su nombre: la estrella, el momento y la cantidad. Y nombra una limitación de los modelos sobre los que se apoya toda esta investigación; hay varias y las lecturas te las han ido contando.',
      prompt:
        'Explica qué determina cómo vive una estrella y cómo termina, citando por su nombre al menos dos de tus propias lecturas, y nombra una cosa que estos modelos no te dicen.',
      tip: 'Tu cuaderno tiene cada medida con el modelo del que salió, la etapa en la que se tomó y —cuando un final se citó en vez de calcularse— el artículo del que se citó.',
    },
    'what-you-followed': {
      stage: {
        stars: [{ name: '0,2 M☉' }, { name: '1 M☉' }, { name: '20 M☉' }],
      },
      title: 'Lo que has seguido',
      body: '<strong>La masa fija la luminosidad, y la luminosidad fija la vida.</strong> La vida es combustible dividido por el ritmo al que se gasta, y como el ritmo sube mucho más deprisa que la reserva, la estrella más pesada que seguiste vivió una cienmilésima de lo que vive la más ligera. Una enana roja apenas ha empezado.\n\n<strong>Salir de la secuencia principal es que se acabe el hidrógeno del núcleo, no el hidrógeno.</strong> Cuando ocurre, la mayor parte del hidrógeno de la estrella sigue ahí; simplemente no está donde está la fusión. Por eso empieza la etapa siguiente en lugar de terminar la estrella.\n\n<strong>Lo que queda depende de la masa con la que empezó</strong>: una enana blanca para una estrella como el Sol, una estrella de neutrones más arriba, un agujero negro más arriba todavía. Las fronteras no son nítidas, y a cuarenta masas solares la propia respuesta del modelo abarca un factor tres.\n\n<strong>Un agujero negro no tiene sitio en este diagrama.</strong> Los ejes son temperatura superficial y luminosidad, y no tiene ninguna de las dos. Eso no es un hueco del gráfico: es de lo que trata el gráfico.\n\n<strong>Y esto son modelos.</strong> Estrellas solas, una composición, sin rotación, sin compañera a la que quitar masa o darle masa. Las trazas se detienen antes del colapso del núcleo, así que todo remanente más allá de una enana blanca es una prescripción citada de un artículo y no algo que esta investigación haya calculado. Los indicadores lo dijeron cada vez, y esa es la costumbre que merece la pena conservar.',
      tip: 'Una traza que se detiene no es una estrella que se detiene. Es un modelo que llega al final de lo que fue construido para decir, que es otra cosa y merece distinguirse.',
    },
  },
};

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m =>
      m.speech([
        () => import('../messages/lives-of-stars.js'),
        () => import('../messages/stellar-sequence.js'),
      ]),
    () => {}
  );
