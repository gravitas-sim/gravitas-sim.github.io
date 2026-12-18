// Las tres investigaciones de medición con imágenes - español, paso a paso con ../measurement-sequence.js (D-R10-67).
// Salieron de measurement-sequence.js para que ese archivo no pase de su límite de líneas; los archivos es/<id>.js las reexportan desde aquí.
// Sin lectura por una persona que lea español con fluidez; los mensajes que calculan los validadores están en español, en ../messages/measurement-images.js y ../messages/depth/measurement-images.js, y la lección los carga.

export const HOW_FAR_IS_THAT_STAR = {
  title: '¿A qué distancia está esa estrella?',
  subtitle:
    'Un desplazamiento, un movimiento y un paralaje a partir de catorce posiciones de una estrella',
  objectives: [
    'Decir por qué un desplazamiento entre dos posiciones no es una distancia, y qué supone un desplazamiento entre dos épocas',
    'Decir por qué un movimiento propio recto no puede describir una estrella con paralaje, y leer el chi cuadrado que lo dice',
    'Leer un paralaje y una distancia con un intervalo a partir de una serie bien muestreada, y decir qué afirma el intervalo',
    'Decir qué deja fuera un paralaje relativo, y por qué se rechazan muy pocas épocas',
  ],
  steps: {
    'fourteen-positions': {
      title: 'Una estrella, catorce fechas',
      body: 'Se ha medido la posición de una estrella en el cielo en catorce fechas durante casi dos años. Los datos son <strong>sintéticos</strong>: se puso una estrella a una distancia y con un movimiento que elegimos, vista desde la órbita real de la Tierra, y a cada posición se le dio un error aleatorio de 4 milisegundos de arco (mas). La verdad queda oculta hasta el final.\n\nDos cosas mueven una estrella en el cielo. Su propio movimiento por el espacio, su <strong>movimiento propio</strong>, es constante. El movimiento de la Tierra alrededor del Sol hace que una estrella cercana trace un pequeño lazo una vez al año, su <strong>paralaje</strong>, y cuanto más cerca está la estrella, mayor es el lazo. Un paralaje de p segundos de arco es una distancia de 1/p pársecs.',
    },
    'predict-the-shift': {
      title: '¿Da un desplazamiento una distancia?',
      body: 'Toma la primera y la última de las catorce posiciones. Difieren: la estrella se ha movido.',
      prompt: 'Ese desplazamiento entre dos posiciones&hellip;',
      options: [
        'da la distancia: cuanto mayor el desplazamiento, más cerca la estrella',
        'no distingue el movimiento propio de la estrella de un paralaje, así que no da ninguna distancia',
        'da la distancia si las dos posiciones distan un año',
        'es cero, porque las estrellas no se mueven',
      ],
      hints: [
        '¿Qué más, además de la distancia, mueve una estrella entre dos fechas?',
      ],
      because:
        'No los distingue. Entre dos fechas la estrella se ha movido por su propio movimiento y por una parte distinta de su lazo anual, y un par de posiciones no puede decir cuánto es de cada cosa. La herramienta etiqueta un resultado así como un desplazamiento bajo un supuesto de movimiento fijo, y no da paralaje ni distancia para él.',
    },
    'the-shift': {
      title: 'El desplazamiento, de la primera a la última',
      body: 'Pon <strong>Qué ajustar</strong> en el desplazamiento entre dos épocas y usa las 14 épocas, de modo que el desplazamiento vaya de la primera posición a la última. Lee el tamaño del desplazamiento y la velocidad que sería si todo fuera movimiento.',
      fields: [
        { label: 'Tamaño del desplazamiento' },
        {
          label:
            'Velocidad si todo fuera movimiento, en segundos de arco por año',
        },
      ],
    },
    'predict-a-straight-line': {
      title: '¿Describe una recta la trayectoria?',
      body: 'Ahora ajusta las catorce posiciones solo con un movimiento propio: una recta a velocidad constante, sin paralaje.',
      prompt: 'Una recta&hellip;',
      options: [
        'describirá la trayectoria, porque las estrellas se mueven en línea recta',
        'no la describirá, porque el lazo anual queda fuera de cualquier recta',
        'la describirá si los errores se hacen suficientemente grandes',
        'la describirá, porque el lazo es menor que los errores',
      ],
      hints: [
        'Enseguida la ajustas tú. En el panel, las filas que empiezan con «Chi cuadrado» y «Residuos» dicen cuán bien un modelo describe las posiciones.',
      ],
      because:
        'No. El lazo es unas quince veces el error de 4 mas de una posición, así que cada posición fuera de la recta lo está por mucho. Un modelo que no puede hacer un lazo no puede describir una estrella que lo hace.',
    },
    'a-straight-line-fails': {
      title: 'La recta, juzgada',
      body: 'Pon <strong>Qué ajustar</strong> en el movimiento propio, con 14 épocas. Lee el chi cuadrado del ajuste y sus grados de libertad: 28 números (14 posiciones en dos coordenadas) menos los cuatro que tiene la recta.',
      fields: [
        { label: 'Chi cuadrado del ajuste' },
        { label: 'Grados de libertad' },
      ],
    },
    'the-parallax': {
      title: 'Paralaje y movimiento juntos',
      body: 'Pon <strong>Qué ajustar</strong> en paralaje y movimiento, con 14 épocas. Lee el paralaje, su incertidumbre y la distancia.',
      fields: [
        { label: 'Paralaje, relativo' },
        { label: 'Incertidumbre del paralaje' },
        { label: 'Distancia, 1 sobre el paralaje' },
      ],
    },
    'what-the-interval-says': {
      title: 'Lo que dice el intervalo',
      body: 'Lee en el panel la distancia, con su intervalo del 68 por ciento y su intervalo del 95 por ciento, y el paralaje con su incertidumbre.',
      prompt: '¿Qué frase respalda el resultado?',
      options: [
        'La estrella está a la distancia que da el panel, exactamente',
        'Si las estrellas de referencia no tienen paralaje propio, la distancia es más o menos el medio del intervalo del 68 por ciento, y repetir la medición daría un intervalo que contiene la distancia verdadera unas dos veces de cada tres',
        'La estrella está seguramente dentro del intervalo del 68 por ciento',
        'La estrella está a la distancia que da el panel, más o menos la incertidumbre del paralaje en pársecs',
      ],
      misconceptions: [
        {
          say: 'Uno sobre el paralaje es el medio de un intervalo y no una distancia exacta: con un error en el paralaje, la distancia tiene uno también, y ni siquiera es simétrico. Compara cuánto se extiende el intervalo a cada lado de la distancia.',
        },
        {
          say: 'Un intervalo del 68 por ciento es una afirmación sobre repeticiones: una de cada tres lo fallaría. «Seguramente» es una afirmación que ningún intervalo hace.',
        },
        {
          say: 'La incertidumbre del paralaje está en milisegundos de arco. El intervalo propio de la distancia sale de uno sobre los extremos del del paralaje, y no es el mismo número en pársecs.',
        },
      ],
      hints: [
        'Mira en el panel la línea que dice respecto de qué es relativo el paralaje, y qué promete un intervalo sobre las repeticiones.',
      ],
      because:
        'El intervalo es una afirmación sobre repeticiones de la medición, como en ¿Qué afirma el ±?, y sobre el marco: el paralaje es relativo a las estrellas de referencia, así que la distancia nunca es menor que la verdadera si ellas tienen un paralaje propio.',
    },
    'fewest-epochs': {
      title: 'Las menos épocas que dan un paralaje',
      body: 'Deja <strong>Qué ajustar</strong> en paralaje y movimiento. El instrumento se abre con solo unas pocas épocas. Sube <strong>Épocas usadas</strong> de una en una y mira el estado del panel después de cada una. Halla las menos épocas con las que el panel da un paralaje, y lee ese paralaje ahí.',
      fields: [
        { label: 'Menos épocas que dan un paralaje' },
        { label: 'Paralaje, relativo, con ese número' },
      ],
      hints: [
        '¿Dónde dice el panel si un paralaje está restringido? Mira las primeras líneas bajo «Tiempo cubierto».',
      ],
    },
    'say-what-relative-means': {
      rubric:
        'Crédito completo por decir que un paralaje necesita cobertura de cerca de un año porque es la parte del movimiento que se repite cada año y hay que distinguirla del movimiento propio constante, y que un paralaje relativo se mide frente a estrellas de referencia que tienen paralaje propio, así que es menor que el absoluto en su paralaje medio y la distancia que sale es demasiado grande. No dar crédito por decir que la distancia es exacta, ni que relativo significa aproximado.',
      title: 'Por qué un año, y qué significa relativo',
      body: 'Dos cosas limitaron esta distancia más allá de su intervalo: cuántas épocas había, y el marco en que se mide el paralaje.',
      prompt:
        'En dos o tres frases: ¿por qué un paralaje necesita épocas que cubran cerca de un año, y qué dice «relativo» del paralaje que lees?',
    },
    'what-you-worked-out': {
      title: 'Lo que has deducido',
      body: 'Un desplazamiento entre dos posiciones mezcla el movimiento propio de una estrella con un paralaje y no da distancia. Un movimiento propio recto ajustado a una estrella con paralaje lo rechaza su propio chi cuadrado, aquí 1576 con 24 grados de libertad. Con el lazo en el modelo, catorce épocas dieron 60,3 &plusmn; 1,5 mas, unos 16,6 pársecs, con un intervalo. Hallaste que la herramienta no da paralaje con menos de ocho épocas, que es la respuesta correcta, y que ocho dan una barra más ancha. El paralaje es relativo a las estrellas de referencia, así que la distancia nunca es menor que la verdadera. Los datos eran sintéticos; la estrella se hizo a 16,67 pársecs, un paralaje de 60 mas, y el intervalo lo contiene.',
    },
  },
};

export const A_BINARY_STARS_ORBIT = {
  title: 'La órbita de una estrella binaria',
  subtitle:
    'Posiciones durante dieciséis años, la órbita que fijan y la masa del par',
  objectives: [
    'Decir por qué la trayectoria de una compañera en el cielo es una elipse incluso para una órbita circular, y por qué se rechaza un modelo circular para una órbita excéntrica',
    'Leer una órbita a partir de posiciones en el tiempo, con su periodo, tamaño y excentricidad y sus incertidumbres',
    'Convertir el tamaño de la órbita y un paralaje en unidades astronómicas, y el periodo y el tamaño en una suma de masas por la tercera ley de Kepler',
    'Decir qué fijan las posiciones de una binaria y qué dejan abierto: la masa de cada estrella, el nodo y la distancia que hay tras la suma',
  ],
  steps: {
    'twelve-positions': {
      title: 'Una compañera, doce fechas',
      body: 'Una estrella binaria son dos estrellas que giran una alrededor de otra. Aquí se ha medido la posición de la más tenue, respecto de la más brillante, en doce fechas durante dieciséis años, cada una con un error de 15 milisegundos de arco. Los datos son <strong>sintéticos</strong>: una binaria de elementos que elegimos, vista en ángulo, con errores aleatorios. La verdad queda oculta hasta el final.\n\nLa trayectoria en el cielo es la órbita vista en ángulo. Su tamaño en segundos de arco, a, y su periodo, P, es lo que fijan las posiciones. La tercera ley de Kepler da entonces la masa del par, M = a³/P² en masas solares cuando a está en unidades astronómicas y P en años, y a en unidades astronómicas necesita la distancia: un paralaje de p segundos de arco hace a (ua) = a (segundos de arco)/p. Las posiciones solas fijan solo la <em>suma</em> de las dos masas.',
    },
    'predict-the-circle': {
      title: '¿Ajustará una órbita circular?',
      body: 'Una órbita circular, vista en ángulo, también dibuja una elipse en el cielo. Vas a ajustar las doce posiciones con una órbita circular, con el ángulo que mejor le convenga, y el ajuste dará un chi cuadrado: cuántas veces sus propias barras de error fallan las posiciones el modelo, al cuadrado y sumadas.',
      prompt: 'La órbita circular&hellip;',
      options: [
        'ajustará: un chi cuadrado cercano a sus grados de libertad, porque un círculo inclinado es una elipse en el cielo',
        'no ajustará: un chi cuadrado muy superior a sus grados de libertad, porque la órbita tras esta elipse es excéntrica',
        'ajustará mal solo porque doce posiciones son muy pocas para cualquier modelo',
        'ajustará mejor que cualquier otro modelo, con un chi cuadrado muy inferior a sus grados de libertad',
      ],
      misconceptions: [
        {
          say: 'Una inclinación convierte un círculo en una elipse, pero fija la forma de la elipse: sus dos ejes guardan la proporción que da el ángulo, y su centro es la estrella. Una órbita excéntrica tiene la estrella descentrada. Lo que prueba el chi cuadrado es si esta trayectoria la tiene.',
        },
        {
          say: 'Doce posiciones bastan para ajustar un círculo: tiene menos parámetros de los que las posiciones pueden fijar. Un mal ajuste habla del modelo, no del número de posiciones.',
        },
        {
          say: 'Un chi cuadrado muy inferior a sus grados de libertad significaría que los errores están sobrestimados, y ningún modelo llega ahí por ser de la forma equivocada.',
        },
      ],
      hints: [
        'Tu predicción queda retenida hasta que hayas leído el ajuste. ¿Qué dice de un modelo un chi cuadrado cercano a los grados de libertad?',
      ],
      because:
        'No ajustará. Un círculo visto en ángulo es una elipse con la estrella en su centro; la órbita verdadera es excéntrica, y la estrella está descentrada. El chi cuadrado lo dice, y los dos pasos siguientes lo muestran.',
    },
    'a-circle-tried': {
      title: 'Una órbita circular, probada',
      body: 'Pon <strong>Modelo de órbita</strong> en circular, con las doce épocas. Lee el chi cuadrado que da el panel para el ajuste circular.',
      fields: [{ label: 'Chi cuadrado del ajuste circular' }],
      hints: [
        '¿Dónde dice el panel qué está restringido, y por qué? Mira la línea que empieza con «Por qué».',
      ],
    },
    'what-the-refusal-says': {
      title: 'Lo que dice el rechazo sobre la órbita',
      compare:
        'Pon tu predicción junto al chi cuadrado que leíste: un modelo que describe las posiciones deja un chi cuadrado cercano a sus grados de libertad, y el círculo dejó uno muy superior.',
      body: 'El panel rechazó el ajuste circular y no dio periodo para él.',
      prompt: '¿Qué dice el rechazo sobre esta binaria?',
      options: [
        'Su órbita es circular, pero el ángulo con que se ve no es el que probó el ajuste',
        'Su órbita no es circular: las posiciones fallan cualquier círculo por muchas veces sus errores, así que la órbita es excéntrica',
        'Las posiciones tienen demasiado ruido para ajustar cualquier órbita',
        'Un círculo ajusta, y la herramienta solo avisa de que el ajuste es malo',
      ],
      misconceptions: [
        {
          say: 'El ajuste probó todos los ángulos, y el ángulo es uno de sus parámetros libres. El chi cuadrado es lo que queda tras el mejor ángulo.',
        },
        {
          say: 'El mismo ruido deja que una órbita elíptica ajuste con un chi cuadrado cercano a sus grados de libertad. Los errores no son demasiado grandes para una órbita: este modelo es el equivocado.',
        },
        {
          say: 'Un aviso no deshace un número. La herramienta no da órbita de un modelo que los datos rechazan.',
        },
      ],
      hints: [
        '¿Dónde dice el panel qué está restringido? Compara el chi cuadrado con los grados de libertad que da la línea.',
      ],
      because:
        'Se rechaza el modelo circular. Su chi cuadrado es muy superior a sus grados de libertad, así que las posiciones lo fallan por muchas veces sus propias barras de error. La órbita es excéntrica, y los datos lo dicen.',
    },
    'the-orbit-at-three-counts': {
      title: 'La órbita con 8, 10 y 12 épocas',
      body: 'El instrumento se abre con el modelo circular y unas pocas épocas. Elige el modelo de órbita que permiten las posiciones. Luego pon <strong>Épocas usadas</strong> en 8, en 10 y en 12, y con cada una toma el periodo y su incertidumbre. El panel no da órbita con algunos números de épocas ni con algunos modelos: esa es su respuesta ahí.',
      fields: [
        { label: 'Periodo, 8 épocas' },
        { label: 'Incertidumbre del periodo, 8 épocas' },
        { label: 'Periodo, 10 épocas' },
        { label: 'Incertidumbre del periodo, 10 épocas' },
        { label: 'Periodo, 12 épocas' },
        { label: 'Incertidumbre del periodo, 12 épocas' },
      ],
      hints: [
        '¿Dónde dice el panel qué está restringido? Si una línea empieza con un rechazo, cambia el modelo o el número de épocas.',
      ],
    },
    'which-count-to-trust': {
      rubric:
        'Crédito completo por elegir un número de épocas y dar una razón a partir de los tres periodos y sus incertidumbres: el periodo casi no se mueve entre 8, 10 y 12 épocas (14,15, 14,18 y 14,13 años) mientras su incertidumbre baja (0,16, 0,09 y 0,06), y doce épocas cubren más de un periodo (1,16) donde ocho cubren 0,74. Se da crédito a quien elige 12 por esas razones, o dice que los tres dan el mismo periodo pero 12 tiene la barra menor. No dar crédito por una elección sin razón, ni por elegir 8 porque es lo menos que acepta la herramienta, ni por decir que el periodo cambia mucho.',
      title: '¿Con qué número de épocas te fiarías?',
      body: 'Tomaste el periodo con tres números de épocas.',
      prompt:
        'En dos o tres frases: ¿con qué número te fiarías para el periodo, y qué hay en tus tres lecturas que sea la razón?',
    },
    'from-arcseconds-to-au': {
      title: 'La órbita en unidades astronómicas',
      body: 'El paralaje de la binaria, relativo a sus estrellas de referencia, es de 100 mas: 0,100 segundos de arco. Convierte en unidades astronómicas el semieje mayor que leíste de la órbita ajustada con doce épocas.',
      prompt: 'El semieje mayor',
      hints: [
        'a en ua es a en segundos de arco dividido entre el paralaje en segundos de arco.',
      ],
      worked:
        '0,908 ÷ 0,100 = 9,08 ua. A 10 pársecs un segundo de arco son 10 ua, así que los 0,908 segundos de arco de la órbita son 9,08 ua, algo más que la distancia del Sol a Saturno.',
      feedback: {
        close:
          'Casi. Divide el ángulo entre el paralaje, ambos en segundos de arco.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: divide entre 0,100 segundos de arco, no entre 100.',
        off: 'a (segundos de arco) ÷ paralaje (segundos de arco).',
      },
    },
    'the-mass-of-the-pair': {
      title: 'La masa del par',
      body: 'Usa la órbita elíptica con 12 épocas y pon <strong>Paralaje</strong> en 100 mas, el paralaje de la binaria relativo a sus estrellas de referencia. Toma el semieje mayor, el periodo y el paralaje que usó el panel, y luego la suma de masas. Su intervalo del 68 por ciento lleva juntas la incertidumbre de la órbita y la del paralaje, 4 mas: lee cuán ancho es junto a la suma de masas.',
      fields: [
        { label: 'Semieje mayor' },
        { label: 'Periodo' },
        { label: 'Paralaje usado' },
        { label: 'Suma de masas' },
      ],
      hints: [
        '¿Dónde dice el panel qué está restringido y qué supone? Mira las líneas bajo la suma de masas.',
      ],
    },
    'say-what-the-sum-needs': {
      rubric:
        'Crédito completo por decir que las posiciones fijan solo la suma de las dos masas, no cada una (hace falta el movimiento de las estrellas alrededor de su centro común, o velocidades radiales, para repartirla), y que la suma depende de la distancia al cubo, así que el paralaje y su marco (relativo, de modo que la distancia y la suma salen altas) pasan a la masa. No dar crédito por decir que la suma es exacta o que el intervalo es solo el de la órbita.',
      title: 'Lo que necesita la suma',
      body: 'La suma de masas salió de una órbita y un paralaje, cada uno con una incertidumbre.',
      prompt:
        'En dos o tres frases: ¿qué no dicen las posiciones sobre las masas, y qué dato de entrada de la suma es el más peligroso de equivocar?',
    },
    'what-you-worked-out': {
      title: 'Lo que has deducido',
      body: 'Doce posiciones durante dieciséis años fijaron una órbita: un periodo de 14,13 &plusmn; 0,06 años, un semieje mayor de 0,908 segundos de arco y una excentricidad de 0,44. Un círculo se rechazó de plano, y con menos de ocho épocas la herramienta no dio nada. Con un paralaje de 100 mas la órbita mide 9,08 ua de ancho y el par pesa unas 3,8 masas solares, entre 3,3 y 4,2 al 68 por ciento. Las posiciones fijan solo la suma, y la suma es el cubo de la distancia: el paralaje es el eslabón más débil. Los datos eran sintéticos, hechos con un periodo de 14,2 años, una excentricidad de 0,45, un semieje mayor de 0,9 segundos de arco y un paralaje de 100 mas, y el ajuste los contiene.',
    },
  },
};

export const WHAT_IS_IN_THIS_FIELD = {
  title: '¿Qué hay en este campo?',
  subtitle:
    'Las fuentes que lista un detector, el ancho de las estrellas y la curva que dice cuán débil puede ver una búsqueda',
  objectives: [
    'Decir que una lista de fuentes es lo que sobresale del ruido con un umbral, no lo que hay, y qué compra y qué cuesta bajar el umbral',
    'Leer el ancho de las estrellas de un cuadro con su incertidumbre, y decir por qué las estrellas que se añaden para probar una búsqueda deben tener ese ancho',
    'Leer una curva de completitud: la proporción de estrellas añadidas que se halla por magnitud, y las magnitudes al 50 y al 90 por ciento con un intervalo',
    'Decir de qué es respuesta una curva de completitud, de una búsqueda de un cuadro, y de qué no lo es',
  ],
  steps: {
    'a-field-of-stars': {
      title: 'Un cuadro, y todavía ninguna lista',
      body: 'Abajo hay un cuadro de un campo de estrellas: cuarenta estrellas, de brillantes a tenues, sobre un cielo con ruido. Un detector aún no lo ha mirado. Aquí se le piden tres cosas: qué fuentes sobresalen del ruido, qué ancho tienen las estrellas y, la que dice cuánto fiarse de las otras dos, cuán tenue habría sido la estrella que hallaría.\n\nEl cuadro es <strong>sintético</strong>: las estrellas se colocaron a partir de una tabla, y esa verdad queda oculta hasta que un paso la activa. Un cuadro real nunca la ofrece. Las magnitudes aquí son <em>instrumentales</em>: menos 2,5 por el logaritmo de los electrones por segundo, así que un número menor es una estrella más brillante, y no hay punto cero.',
    },
    'predict-the-list': {
      title: '¿Qué contendrá la lista?',
      body: 'El detector resta el cielo, suaviza el cuadro y lista cada lugar que sobresale cuatro sigmas del ruido.',
      prompt:
        'Comparada con las estrellas que se colocaron, la lista contendrá&hellip;',
      options: [
        'todas las estrellas, y nada más',
        'las estrellas más brillantes, con las más tenues sin hallar',
        'las estrellas más brillantes, y varios lugares que son solo ruido',
        'tantas fuentes como estrellas hay, sean las que sean',
      ],
      hints: ['¿Cómo se ve una estrella tenue junto al ruido del cielo?'],
      because:
        'Las estrellas más brillantes, con las más tenues sin hallar: una estrella cuya luz se reparte entre unos pocos píxeles de ruido de cielo puede no sobresalir de él. Los pasos siguientes muestran qué hace un umbral distinto.',
    },
    'how-many-sources': {
      title: '¿Cuántas fuentes?',
      body: 'Pon el <strong>Umbral</strong> en 4 sigmas. Lee cuántas fuentes lista el detector y cuántas llevan una marca.',
      fields: [
        { label: 'Fuentes listadas' },
        { label: 'Fuentes con una marca' },
      ],
    },
    'predict-the-noise': {
      title: '¿Cuántas de las fuentes nuevas son ruido?',
      body: 'Baja el umbral de 4 a 2,5 sigmas y la lista crece en 14 fuentes. Una lista no dice cuáles de sus entradas son estrellas. En el paso siguiente activarás las estrellas colocadas y contarás. Estima antes cuántas de las 14 fuentes nuevas no son una estrella colocada: lugares donde solo el ruido cruzó el umbral. La estimación queda sin marcar hasta el paso posterior al siguiente.',
      prompt: 'Fuentes nuevas que son solo ruido',
    },
    'count-the-noise': {
      title: 'Un umbral más bajo, y las estrellas colocadas',
      body: 'Pon el <strong>Umbral</strong> en 2,5 sigmas y activa <strong>Estrellas colocadas</strong> en mostradas. Toma cuántas fuentes se listan y cuántas de ellas no son una estrella colocada.',
      fields: [
        { label: 'Fuentes listadas' },
        { label: 'Fuentes que no son una estrella colocada' },
      ],
    },
    'what-a-list-cannot-say': {
      title: 'Lo que una lista no puede decir de sí misma',
      compare:
        'Pon tu estimación junto al recuento de fuentes que son solo ruido: con la verdad activada podías distinguirlas, y la lista sola no podía.',
      body: 'A 2,5 sigmas contaste las entradas que son solo ruido. Vuelve a ocultar las estrellas colocadas.',
      prompt:
        'Mirando solo la lista, como con un cuadro real, ¿qué entradas son ruido?',
      options: [
        'Las entradas más tenues, porque el ruido es siempre más tenue que una estrella',
        'La lista no lo dice: el ruido que cruza el umbral parece una estrella tenue, y solo una verdad que un cuadro real no ofrece podría distinguirlos',
        'Las entradas con marca, porque una marca señala ruido',
        'Ninguna: un detector solo lista estrellas',
      ],
      misconceptions: [
        {
          say: 'Algunas entradas tenues son estrellas y otras ruido: una estrella tenue y una joroba de ruido pueden parecerse en el umbral. Mira las entradas más tenues con las estrellas colocadas mostradas.',
        },
        {
          say: 'Una marca dice que una entrada está apiñada, junto al borde, saturada o es nítida. No dice si la entrada es una estrella. Compara las entradas con marca con las estrellas colocadas.',
        },
        {
          say: 'Un detector lista lo que sobresale del ruido con su umbral, y el recuento que tomaste dice que algunas de esas entradas no son estrellas.',
        },
      ],
      hints: [
        '¿Qué control del instrumento marca la diferencia entre tu recuento y la lista por sí sola?',
      ],
      because:
        'La lista no lo dice. Contiene lo que sobresalió del ruido con el umbral, y una joroba de ruido que lo cruza parece una estrella tenue. Pudiste contar el ruido solo porque el cuadro es sintético y la verdad se puede activar.',
    },
    'the-width': {
      title: 'El ancho de las estrellas',
      body: 'Vuelve a poner el <strong>Umbral</strong> en 4 sigmas y la verdad en oculta. El detector toma las estrellas más brillantes que son redondas y no tienen marca, ajusta una gaussiana a cada una y las combina. Lee cuántas estrellas usó y el ancho (FWHM) con su incertidumbre.',
      fields: [
        { label: 'Estrellas usadas para el ancho' },
        { label: 'Ancho de las estrellas' },
        { label: 'Su incertidumbre' },
      ],
    },
    'why-the-width': {
      title: 'Para qué sirve el ancho',
      body: 'El instrumento siguiente añade estrellas de brillo elegido a una copia de este cuadro y hace que el detector vuelva a mirar. Pide el ancho de las estrellas que añade.',
      prompt: '¿Por qué usar el ancho que se acaba de medir?',
      options: [
        'Las estrellas añadidas deben parecerse a las reales, o se prueba el detector con otra clase de estrella',
        'El ancho fija cuán brillantes son las estrellas añadidas',
        'Una estrella más ancha es siempre más fácil de hallar para un detector',
        'La herramienta rechaza cualquier ancho que no sea el medido',
      ],
      misconceptions: [
        {
          say: 'El ancho dice cuánto se reparte la luz de una estrella entre los píxeles, no cuánta luz tiene. El brillo de las estrellas añadidas es otro ajuste: sus magnitudes.',
        },
        {
          say: 'Una estrella más ancha reparte la misma luz en más píxeles, así que cada uno es más tenue frente al mismo ruido, y es más difícil de hallar.',
        },
        {
          say: 'El instrumento acepta otros anchos: tiene el control Ancho de las estrellas añadidas. Un ancho que no es el propio del cuadro da una curva que describe otra clase de estrella.',
        },
      ],
      hints: ['¿Qué se está probando: el detector, con qué estrellas?'],
      because:
        'Una curva de completitud dice cuán probable es que este detector halle estrellas como las añadidas. Si son más estrechas o más anchas que las propias del cuadro, la curva trata de estrellas que el cuadro no tiene.',
    },
    'one-magnitude': {
      title: 'Estrellas añadidas, halladas y perdidas',
      body: 'Se añadieron doce ensayos de veinte estrellas cada uno en lugares al azar, entre la magnitud menos 3,4 y menos 1,6, y el detector miró cada vez. Pon el <strong>Ancho de las estrellas añadidas</strong> en el ancho que mediste, con el umbral en 4 sigmas, y lee la proporción hallada en el intervalo más brillante (menos 3,4 a menos 3,1) y en el que va de menos 2,5 a menos 2,2.',
      fields: [
        { label: 'Halladas, magnitud −3,4 a −3,1' },
        { label: 'Halladas, magnitud −2,5 a −2,2' },
      ],
    },
    'the-curve': {
      title: 'La curva',
      body: 'Las proporciones, intervalo a intervalo, son la curva de completitud de esta búsqueda de este cuadro. Pon el <strong>Umbral</strong> en 4 sigmas y el ancho en el que mediste, y lee la magnitud a la que se halla la mitad de las estrellas añadidas, y aquella a la que se hallan nueve de cada diez.',
      fields: [
        { label: 'Magnitud con el 50 por ciento hallado' },
        { label: 'Magnitud con el 90 por ciento hallado' },
      ],
    },
    'how-faint': {
      title: '¿Cuán tenue puede ver?',
      body: 'Leíste dónde la curva cruza el 50 y el 90 por ciento. Alguien te pide un solo número.',
      prompt: '¿Cuán tenue puede ver este detector?',
      options: [
        'Hasta una magnitud límite: nunca se halla nada más tenue',
        'No hay un límite único: la proporción hallada baja de casi todas a casi ninguna a lo largo de un intervalo de magnitudes, y dónde poner un límite depende de cuán seguro quieras estar',
        'Tan tenue como la fuente más tenue de su lista',
        'Hasta la magnitud en que el umbral es de 4 sigmas, una propiedad fija del telescopio',
      ],
      misconceptions: [
        {
          say: 'Mira los intervalos más tenues que la magnitud del 50 por ciento: todavía se halla alguna estrella añadida. Un límite es una elección de cuán seguro ser, no una pared.',
        },
        {
          say: 'La fuente más tenue listada es la más tenue que casualmente cruzó el umbral, con la mayoría de sus vecinas sin hallar. Una lista no recuerda lo que perdió; las estrellas añadidas lo aportan.',
        },
        {
          say: 'El umbral es un ajuste de la búsqueda, no una propiedad del telescopio. El control Umbral del instrumento lo cambia, y la curva lo sigue.',
        },
      ],
      hints: [
        'Mira las proporciones, intervalo a intervalo, y no un solo número.',
      ],
      because:
        'Depende de cuán seguro quieras estar. La curva da la respuesta completa: la magnitud de nueve de cada diez, la de la mitad y la de unos pocos por ciento. «Cuán tenue» sin una proporción no es una medición, y una fuente tenue listada tampoco es una respuesta.',
    },
    'what-you-worked-out': {
      title: 'Lo que has deducido',
      body: 'A cuatro sigmas el detector listó 30 fuentes y no marcó ninguna. A 2,5 sigmas listó 44, y contaste las entradas que eran solo ruido activando la verdad, algo que ninguna lista puede hacer de sí misma. Estrellas del ancho que mediste, añadidas en lugares al azar, se hallaron nueve de cada diez veces en una magnitud y la mitad de las veces en otra más tenue: la curva de completitud es como una búsqueda responde a «cuán tenue». Pertenece a este cuadro, este ancho y este umbral. El cuadro era sintético: cuarenta estrellas de una tabla, un cielo de 90 electrones por píxel y 8 de ruido de lectura, y un ancho de 3,0 píxeles, que la medición recuperó.',
    },
  },
};

/** By lesson id: what es/measurement-sequence.js adds to the map instructorLocale.js registers. */
export default {
  'how-far-is-that-star': HOW_FAR_IS_THAT_STAR,
  'a-binary-stars-orbit': A_BINARY_STARS_ORBIT,
  'what-is-in-this-field': WHAT_IS_IN_THIS_FIELD,
};
