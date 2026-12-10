export const HOW_FAR_AND_HOW_SURE_ES = {
  title: '¿A qué distancia y con cuánta seguridad?',
  subtitle:
    'Una paralaje mide uno entre la distancia, con un error: dibuja la verosimilitud, mira cuándo da una distancia y cuándo solo un límite, y qué hacen una distribución previa y un punto cero',
  objectives: [
    'Convertir una paralaje y su error en una distancia con un intervalo, y decir por qué el intervalo no es simétrico',
    'Decir cuándo una paralaje respalda una distancia y cuándo solo un límite inferior o nada, con la paralaje corregida sobre su error',
    'Decir qué significa una paralaje negativa y por qué se conserva en vez de tirarse',
    'Decir qué añade una distribución previa, qué supone sobre la muestra y qué hace el punto cero a una distancia',
  ],
  steps: {
    'a-parallax-is-not-a-distance': {
      title: 'Una paralaje no es una distancia',
      body: `Mientras la Tierra gira alrededor del Sol, una estrella cercana parece desplazarse contra las estrellas del fondo. La mitad de ese desplazamiento es su <strong>paralaje</strong>, y en milisegundos de arco es uno dividido entre la distancia en kiloparsecs.\n\nPero Gaia mide la paralaje, no la distancia, y la mide con un <strong>error</strong>. Lo que se conoce es entonces una verosimilitud: cuánto concuerda cada distancia posible con el número medido. El panel dibuja esa verosimilitud para una paralaje y un error que fijas tú (son datos de entrada, no una estrella de Gaia). Prueba los dos controles y mira qué hace cada uno con la curva.`,
    },
    'commit-to-a-distance': {
      title: 'Compromete una distancia',
      body: `La paralaje de una estrella se mide como 0,40 mas, con un error de 0,05 mas. Antes de poner el panel en esos números, di dónde debería alcanzar su máximo la verosimilitud de su distancia. El panel está abierto en otra estrella, y la respuesta queda retenida hasta que te comprometas.`,
      prompt: '¿Dónde alcanza su máximo la verosimilitud de la distancia?',
      options: [
        'En 0,4 kpc, la paralaje leída como distancia',
        'En 8 kpc, la paralaje dividida entre su error',
        'En 2,5 kpc, uno dividido entre la paralaje',
        'En 0,05 kpc, el error leído como distancia',
      ],
      hints: [
        'Una estrella a 1 kpc tiene una paralaje de 1 mas. ¿Qué distancia tiene una paralaje de 0,4 mas?',
      ],
      because:
        'En 2,5 kpc. Una paralaje es la inversa de una distancia, así que la distancia que mejor concuerda con 0,40 mas es uno dividido entre 0,40. El error no mueve el máximo; fija lo ancha que es la verosimilitud.',
    },
    'read-the-distance': {
      title: 'Lee la distancia y su intervalo',
      body: `Pon el panel en una paralaje de 0,40 mas y un error de 0,05 mas, sin distribución previa y sin punto cero. Lee la distancia según la verosimilitud y los dos extremos de su intervalo del 68 por ciento.`,
      fields: [
        { label: 'Distancia, el máximo de la verosimilitud' },
        { label: 'Extremo inferior del intervalo' },
        { label: 'Extremo superior del intervalo' },
      ],
    },
    'why-the-interval-leans': {
      title: 'Un intervalo que se inclina',
      body: `El intervalo va de 2,22 a 2,86 kpc alrededor de 2,5: llega 0,28 kpc por debajo y 0,36 por encima. El error de la paralaje es del mismo tamaño a ambos lados.`,
      prompt: '¿Por qué el intervalo es más largo en el lado lejano?',
      options: [
        'Gaia mide peor las estrellas débiles y lejanas',
        'El error de la distancia es 1 dividido entre el error de la paralaje, así que es igual a ambos lados',
        'Pasos iguales en paralaje son pasos desiguales en distancia: una paralaje menor es una distancia mayor',
        'El panel está sesgado hacia las distancias grandes',
      ],
      hints: [
        'Calcula la distancia con una paralaje 0,05 por encima y 0,05 por debajo de 0,40. ¿Son iguales los dos pasos desde 2,5?',
      ],
      because:
        'La paralaje es simétrica y la distancia no. Una paralaje de 0,35 mas son 2,86 kpc, un paso de 0,36 desde 2,5; una de 0,45 mas son 2,22 kpc, un paso de 0,28. Como la distancia va como uno entre la paralaje, un error del mismo tamaño a ambos lados es un paso más largo del lado de la paralaje menor.',
      misconceptions: [
        {
          say: 'El error es el mismo, 0,05 mas, a ambos lados. La inclinación es una propiedad de uno dividido entre la paralaje, no de lo bien que Gaia vio la estrella.',
        },
      ],
    },
    'try-the-controls': {
      title: 'Empeora la paralaje',
      body: `Sube el error de la paralaje y mira la verosimilitud. Luego prueba los botones «Señal baja» y «Paralaje negativa». Fíjate dónde tiene un máximo la verosimilitud, si cae a nada en el lado lejano y qué dicen las líneas de la derecha que respalda una paralaje.`,
      checklist: [
        'La verosimilitud se ensancha al subir el error, y su máximo sigue en uno dividido entre la paralaje',
        'Con «Señal baja», mira el lado lejano de la verosimilitud y qué dicen las líneas de la derecha sobre el intervalo',
        'Con «Paralaje negativa», mira si el panel da una distancia',
      ],
    },
    'when-it-is-too-faint': {
      title: 'Una paralaje tan grande como su error',
      body: `Pulsa «Señal baja»: una paralaje de 0,10 mas con un error de 0,10 mas, una paralaje corregida igual a su error. El panel dice qué respalda esto.`,
      prompt: '¿Qué se puede decir de la distancia de esta estrella?',
      options: [
        'Está a 10 kpc, con una incertidumbre',
        'Está al menos a unos 5 kpc, y los datos no dan un extremo superior',
        'Está a 0,1 kpc',
        'Nada en absoluto: una paralaje tan pequeña no es un dato',
      ],
      hints: [
        'Lee el intervalo: empieza en un extremo inferior y dice que no tiene extremo lejano.',
      ],
      because:
        'El extremo inferior del intervalo del 68 por ciento es 5 kpc y la verosimilitud no cae a distancias grandes, así que la paralaje respalda un límite inferior, no una distancia medida. Uno dividido entre 0,10 son 10 kpc, el máximo de la verosimilitud, pero la curva es tan ancha que cualquier distancia mayor encaja casi igual de bien.',
      misconceptions: [
        {
          say: 'Uno dividido entre la paralaje es donde la verosimilitud alcanza su máximo, no una distancia con una incertidumbre: la curva está abierta por el lado lejano, así que los datos no pueden decir que la estrella no esté más lejos.',
        },
        {
          say: 'La paralaje sí dice algo: la estrella probablemente no está más cerca que el extremo inferior. Una medición con un error grande es una prueba débil, no la ausencia de prueba.',
        },
      ],
    },
    'a-negative-parallax': {
      title: 'Una paralaje negativa',
      body: `Pulsa «Paralaje negativa»: una paralaje medida de −0,10 mas con un error de 0,05 mas. Un catálogo puede contener un número así, porque una medición con ruido puede salir por debajo de cero para una estrella lejana.`,
      prompt: '¿Qué da el panel para esta estrella, y por qué?',
      options: [
        'Una distancia de −10 kpc, que un estudiante debe ignorar',
        'Una distancia de cero: la estrella está en el Sol',
        'La estrella se rechaza por mala medición',
        'Una verosimilitud y ninguna distancia: la paralaje corregida no es positiva, así que uno dividido entre ella no es una distancia',
      ],
      hints: ['Lee la línea que dice qué respalda la paralaje.'],
      because:
        'Una verosimilitud y ninguna distancia. Uno dividido entre un número negativo no es una distancia, así que el panel dibuja la verosimilitud y dice que no hay nada que dar. La estrella no es mala: su medición dice solo que está lejos, o que el ruido fue en contra. Tirar las paralajes negativas recortaría la mitad ruidosa de una muestra y sesgaría lo que queda.',
      misconceptions: [
        {
          say: 'No existe una distancia negativa. El panel no la inventa: dibuja la verosimilitud y dice que no hay distancia.',
        },
        {
          say: 'Una paralaje negativa es una medición honesta con ruido. Rechazarla tira la información de que la estrella es débil en paralaje, y sesga la muestra.',
        },
      ],
    },
    'what-you-worked-out': {
      title: 'Lo que averiguaste',
      body: `Una paralaje es uno sobre una distancia, medida con un error. Lo que respalda es una verosimilitud: un máximo en uno dividido entre la paralaje corregida, un intervalo que se inclina hacia el lado lejano, un límite inferior cuando la paralaje no es mayor que su error, y nada más que la verosimilitud cuando no es positiva. Una distancia puntual necesita una paralaje corregida de al menos cinco veces su error. Aquí no se corrigió nada más allá de los números que fijaste.`,
    },
  },
};

export const HOW_FAR_AND_HOW_SURE_DEEPER_ES = {
  steps: {
    'the-relative-error': {
      title: 'El error de la distancia',
      body: `Para la paralaje de 0,40 mas con un error de 0,05 mas, el panel dice que la paralaje corregida es un número de veces su error. El error relativo de la distancia es igual al error relativo de la paralaje. Dalo en porcentaje.`,
      fields: [{ label: 'Error de la paralaje como parte de la paralaje' }],
    },
    'find-the-error-that-ends-the-distance': {
      title: 'Empeora la estrella',
      body: `Una distancia puntual necesita una paralaje corregida de al menos cinco veces su error: una elección declarada, no una ley. El panel se abre en una paralaje de 0,40 mas con un error pequeño. Sube el error paso a paso (el deslizador avanza de 0,01 en 0,01 mas) hasta que ya no darías una distancia para esta estrella, y lee en cada paso qué dice el panel que respalda. Anota el mayor error con el que aún respalda una distancia puntual.`,
      fields: [{ label: 'Mayor error que aún respalda una distancia puntual' }],
    },
    'an-interval-with-no-far-end': {
      title: 'Un intervalo sin extremo lejano',
      body: `Pulsa «Señal baja» (0,10 mas, error 0,10 mas) y lee el extremo inferior del intervalo del 68 por ciento. Luego sube la paralaje a 0,15 mas y lee ambos extremos.`,
      fields: [
        { label: 'Extremo inferior con 0,10 mas' },
        { label: 'Extremo superior con 0,15 mas' },
      ],
    },
    'from-parallax-to-speed': {
      title: 'De una paralaje a una velocidad',
      body: `El movimiento propio de una estrella es de 5 mas/año. A una distancia, ese ángulo por año es una velocidad a través del cielo: 4,74 km/s por cada mas/año a 1 kpc. Pon la paralaje en 0,40 mas con un error de 0,05 mas y el movimiento propio en 5,0 mas/año, y lee la velocidad tangencial y su intervalo.`,
      fields: [
        { label: 'Velocidad tangencial' },
        { label: 'Extremo inferior del intervalo' },
        { label: 'Extremo superior del intervalo' },
      ],
    },
    'why-one-over-p-is-biased': {
      title: 'Promediar uno entre la paralaje',
      body: `La validación sorteó muchas paralajes con ruido de estrellas a una misma distancia verdadera y promedió uno entre cada una. Con una paralaje cinco veces su error la media salió 1,043 veces la distancia verdadera; con diez veces, 1,010; con veinte, 1,003. La mediana de uno entre la paralaje, con veinte veces, fue 1,00007 de la distancia verdadera.`,
      prompt: '¿Qué dice esto?',
      options: [
        'Las paralajes de Gaia están sesgadas al alza',
        'Uno entre la paralaje nunca es un buen estimador de la distancia',
        'El sesgo es el punto cero',
        'La media de uno entre una paralaje con ruido está sesgada al alza, en una proporción que baja al crecer la paralaje frente a su error, y la mediana, donde se comprobó, no',
      ],
      hints: [
        '¿Cuál de las dos, la media o la mediana, se quedó cerca de 1,000 con veinte veces? ¿Qué hace la proporción al subir el cociente?',
      ],
      because:
        'El sesgo está en el promedio de uno entre p, no en p. Una p con ruido a veces sale pequeña, y uno entre una p pequeña es una distancia enorme; el promedio sube por esas, un 4,3 por ciento con un cociente de cinco y un 0,25 por ciento con veinte. La mediana no sube: uno entre la paralaje conserva el orden, así que la mediana de uno entre p es uno entre la mediana de p, como muestra la mediana con veinte veces (1,00007). Es una propiedad de la inversión, así que se declara y se muestra, y no se aplica ninguna corrección general a ninguna muestra.',
      misconceptions: [
        {
          say: 'Las paralajes aquí se sortearon sin ningún sesgo. El sesgo viene de tomar uno entre un número con ruido.',
        },
        {
          say: 'El punto cero es un desfase de la medición y es otro asunto (más adelante). Este sesgo está ahí sin punto cero alguno.',
        },
      ],
    },
    'justify-a-report': {
      title: 'Informa una distancia',
      body: `Un catálogo lista una estrella con una paralaje de 0,10 mas y un error de 0,10 mas, y un estudiante escribe «la estrella está a 10 kpc».`,
      prompt:
        'Di qué falla en esa frase, y escribe qué respalda en cambio la paralaje, con números del panel.',
      rubric:
        'Crédito por decir que 10 kpc es uno entre la paralaje, el máximo de una verosimilitud muy ancha, y no una distancia medida; por el extremo inferior de unos 5 kpc y el extremo lejano que falta; y por dar la paralaje corregida sobre su error (1) frente al umbral (5). No se da crédito a una respuesta que solo diga que el error es grande.',
      rubricCriteria: [
        {
          name: 'Dice qué falla en el número único',
          levels: [
            {
              label: 'Completo',
              text: 'Dice que 10 kpc es solo donde la verosimilitud alcanza su máximo, la curva está abierta por el lado lejano y la paralaje respalda un límite inferior.',
            },
            {
              label: 'En parte',
              text: 'Dice que el error es grande o el número incierto, sin decir por qué el lado lejano está abierto.',
            },
            {
              label: 'Aún no',
              text: 'Acepta 10 kpc, o lo sustituye por otra distancia única.',
            },
          ],
        },
        {
          name: 'Escribe lo que se respalda',
          levels: [
            {
              label: 'Completo',
              text: 'Escribe que la estrella probablemente está al menos a 5 kpc, sin extremo superior con estos datos.',
            },
            { label: 'Aún no', text: 'No escribe ningún límite.' },
          ],
        },
        {
          name: 'Usa los números del panel',
          levels: [
            {
              label: 'Completo',
              text: 'Da la paralaje corregida sobre su error (1) y la compara con el umbral de 5.',
            },
            { label: 'Aún no', text: 'No da ningún número del panel.' },
          ],
        },
        {
          name: 'Responde lo que se pide',
          levels: [
            { label: 'Completo', text: 'Atiende las dos partes.' },
            { label: 'Aún no', text: 'Atiende una parte.' },
          ],
        },
      ],
    },
    'add-a-prior': {
      title: 'Añade una distribución previa',
      body: `Pulsa «Señal baja» y activa la distribución previa, con una longitud de escala de 1 kpc. La previa dice cómo se reparten las estrellas a lo largo de la línea de visión: aquí una densidad espacial que decrece como exp(−r ÷ L). Lee la mediana de la posterior y su intervalo del 68 por ciento.`,
      fields: [
        { label: 'Mediana posterior' },
        { label: 'Extremo inferior' },
        { label: 'Extremo superior' },
      ],
    },
    'double-the-scale-length': {
      title: 'Cambia lo que dice la previa',
      body: `Ahora cambia la longitud de escala de 1 a 2 kpc y vuelve a leer el intervalo: su extremo superior pasa de 6,93 a 10,81 kpc. La validación midió lo mismo: con una paralaje corregida igual a su error, duplicar la longitud de escala movió el extremo superior en un factor de 1,56.`,
      prompt:
        '¿Qué significa esto para una estrella con una paralaje tan débil?',
      options: [
        'La respuesta es de la paralaje, y la previa solo adorna',
        'La previa debe elegirse para dar el intervalo más corto',
        'La respuesta es tanto de la previa como de la paralaje: se mueve cuando se mueve la escala de la previa',
        'La longitud de escala de 1 kpc es correcta y la de 2 kpc es errónea',
      ],
      hints: ['¿Qué cambió entre las dos lecturas: los datos o la previa?'],
      because:
        'Los datos no cambiaron; cambió la previa, y el intervalo se movió en más de la mitad. Cuando la paralaje es débil la posterior es sobre todo la previa, por eso el panel dice dominada por la previa. Elegir la longitud de escala para obtener un intervalo ordenado metería la respuesta a mano, y no se sabe que ninguna de las dos sea la correcta para esta estrella.',
      misconceptions: [
        {
          say: 'Compara los dos intervalos: el extremo superior pasó de 6,93 a 10,81 kpc con los datos sin cambiar. Aquí la previa no es un adorno.',
        },
      ],
    },
    'when-the-data-win': {
      title: 'Cuando ganan los datos',
      body: `Pulsa «Bien medida» (0,40 mas, error 0,02 mas, una paralaje corregida veinte veces su error) y activa la distribución previa. Cambia la longitud de escala entre 1 y 2 kpc y mira la mediana.`,
      prompt: '¿Qué le pasa a la mediana posterior?',
      options: [
        'Casi no se mueve: la verosimilitud es estrecha y la previa es casi plana a lo ancho',
        'Se mueve en la mitad, como con la paralaje débil',
        'Se mueve al máximo de la previa',
        'La previa se ignora y el intervalo no cambia ni en la última cifra',
      ],
      hints: [
        'Compara la anchura de la verosimilitud con la escala en que cambia la previa.',
      ],
      because:
        'La mediana pasa de 2,509 a 2,517 kpc, un tercio de uno por ciento. Una verosimilitud estrecha cae donde la previa es casi plana, así que cualquier longitud de escala razonable da casi la misma respuesta. Una previa importa en proporción a lo poco que dice la paralaje, por eso una distancia puntual necesita cinco veces el error.',
    },
    'what-the-prior-assumes': {
      title: 'Qué supone la previa',
      body: `La previa se declara junto a la verosimilitud: las estrellas muestreadas tienen una densidad espacial que decrece como exp(−r ÷ L), y la muestra es completa en las distancias dibujadas. Un estudiante la aplica a estrellas elegidas porque su paralaje sobre error supera 5. En la validación, una previa con la escala equivocada (1 kpc para estrellas que en realidad decrecen en 3) dio intervalos del 68 por ciento que cubrieron entre el 22 y el 42 por ciento de las estrellas (registrado sin aprobado ni suspenso).`,
      prompt: '¿Qué falla al aplicar la previa a esa muestra?',
      options: [
        'Nada: una previa siempre es mejor que ninguna',
        'La previa solo vale para estrellas más brillantes que una magnitud',
        'Daría los intervalos correctos pero las medianas erróneas',
        'Un corte en la paralaje reduce la muestra según la distancia, así que la muestra no es completa y la previa declarada no es la de la muestra',
      ],
      hints: [
        '¿Qué estrellas quita primero un corte en paralaje sobre error, las cercanas o las lejanas?',
      ],
      because:
        'Un corte en paralaje sobre error quita primero las estrellas lejanas, así que la muestra no es la población que describe la previa, y el nivel declarado del intervalo ya no es lo que cubre. La validación mostró lo que cuesta una escala equivocada: intervalos del 68 por ciento que cubrieron del 22 al 42 por ciento. Un corte cambia la previa; el panel lo dice, y no puede repararlo.',
      misconceptions: [
        {
          say: 'Una previa que no describe la muestra mueve la respuesta hacia algo falso. En la validación, intervalos pensados para cubrir el 68 por ciento cubrieron hasta solo el 22 por ciento.',
        },
      ],
    },
    'the-zero-point': {
      title: 'El punto cero',
      body: `Las paralajes de Gaia tienen un pequeño desfase, el <strong>punto cero</strong>, que depende de la magnitud, el color y la posición en el cielo de una estrella; es negativo, así que la paralaje del catálogo es demasiado pequeña. Pulsa «Bien medida», pon el desfase del punto cero en −0,040 mas (un valor cercano al que necesitan las estrellas de NGC 2420, más abajo) y lee la nueva distancia.`,
      fields: [{ label: 'Distancia con el punto cero' }],
    },
    'the-cluster-and-the-zero-point': {
      title: 'Un cúmulo, con y sin',
      body: `Este paso usa un segundo panel: contiene las 993 estrellas de Gaia del cúmulo abierto NGC 2420 y convierte la paralaje media de sus miembros (estrellas cuyo movimiento propio por sí solo las pone en el cúmulo con probabilidad 0,9 o más) en una distancia. Lee la línea «Distancia del cúmulo» con «Punto cero por estrella» activado, luego desactívalo y vuelve a leer la línea.`,
      fields: [
        { label: 'Distancia con el punto cero' },
        { label: 'Distancia sin él' },
      ],
    },
    'what-the-interval-leaves-out': {
      title: 'Di qué es la distancia',
      body: `La distancia corregida del cúmulo es 2,324 kpc con un intervalo estadístico de 2,316 a 2,332 kpc. Ese intervalo no tiene suelo sistemático. La comprobación de la distancia con la de un catálogo publicado basado en Gaia no se ejecutó: la tabla que necesita, Hunt y Reffert 2023, no pudo obtenerse. Los valores de la literatura en la validación van de 2,48 kpc (fotometría, convertida de un módulo de distancia) a 2,59 (Gaia DR2); una paralaje de DR3 tal como se imprimió, sin punto cero, da 2,78 kpc.`,
      prompt:
        'Escribe la frase que pondrías en un informe para esta distancia, con sus etiquetas, y di qué no se ha hecho.',
      rubric:
        'Crédito por 2,324 kpc con el intervalo estadístico de 2,316 a 2,332 rotulado como solo estadístico y sin suelo sistemático; por decir que aquí no se conoce la incertidumbre del propio punto cero; por decir que la distancia no se ha validado con la de un catálogo publicado (no se ejecutó) y queda por debajo de los valores de la literatura listados; y por no llamarlo concordancia. No se da crédito a una frase que dé 2,324 kpc como la distancia del cúmulo sin etiqueta.',
      rubricCriteria: [
        {
          name: 'Da el valor con sus etiquetas',
          levels: [
            {
              label: 'Completo',
              text: 'Da 2,324 kpc, el intervalo de 2,316 a 2,332 kpc como solo estadístico, y ningún suelo sistemático.',
            },
            {
              label: 'En parte',
              text: 'Da el valor y el intervalo sin decir qué deja fuera el intervalo.',
            },
            { label: 'Aún no', text: 'Da el valor sin etiqueta.' },
          ],
        },
        {
          name: 'Dice qué no se ha hecho',
          levels: [
            {
              label: 'Completo',
              text: 'Dice que la distancia no está validada con un catálogo publicado y que la comprobación no se ejecutó.',
            },
            { label: 'Aún no', text: 'Afirma concordancia con la literatura.' },
          ],
        },
        {
          name: 'La sitúa entre los otros valores',
          levels: [
            {
              label: 'Completo',
              text: 'Dice que queda por debajo de toda distancia de las fuentes listadas, incluido el extremo inferior de la paralaje de DR3 impresa (2,38 kpc), y no lo llama concordancia.',
            },
            { label: 'Aún no', text: 'No la compara.' },
          ],
        },
        {
          name: 'Escribe una frase para un informe',
          levels: [
            {
              label: 'Completo',
              text: 'Escribe una frase que podría valer por sí sola.',
            },
            { label: 'Aún no', text: 'Lista puntos sin una frase.' },
          ],
        },
      ],
    },
  },
};

export const WHAT_GAIA_DOES_NOT_SEE_ES = {
  title: 'Lo que Gaia no ve',
  subtitle:
    'Los cortes de magnitud, paralaje sobre error y RUWE deciden qué estrellas contiene una muestra de Gaia: mira cómo cambian el diagrama color-magnitud y la distancia del cúmulo al quitar estrellas',
  objectives: [
    'Decir que una muestra de un catálogo son las estrellas que pasaron sus cortes, y leer lo que cada corte quita de las estrellas de NGC 2420',
    'Decir qué parte de un diagrama color-magnitud quitan un límite de magnitud y un corte de paralaje sobre error',
    'Decir que un corte en la paralaje mueve la distancia tomada de las estrellas que quedan, y que el intervalo no contiene ese movimiento',
    'Decir qué hace un corte a los supuestos de una previa, y qué no son los cortes del panel: la selección real de Gaia',
  ],
  steps: {
    'a-sample-is-what-passed': {
      title: 'Una muestra es lo que pasó sus cortes',
      body: `Ningún catálogo contiene todas las estrellas. NGC 2420 es un cúmulo abierto viejo, y el paquete contiene 993 estrellas de Gaia en su campo: estrellas más brillantes que G = 17,5 cuya solución astrométrica fue lo bastante buena (RUWE menor que 1,4; esa consulta descartó otras 55 antes de que vieras nada). Luego cada estudio añade cortes propios, y las estrellas que quedan son la muestra.\n\nEl panel te deja añadir tres cortes: un límite de magnitud, un mínimo de paralaje sobre su error y un límite de RUWE. El diagrama muestra las estrellas conservadas (miembros en azul, otras en gris) y las quitadas (naranja); las líneas de la derecha dicen qué quitó cada corte y qué queda.`,
    },
    'commit-to-a-cut': {
      title: 'Compromete un corte',
      body: `El panel está abierto sin ningún corte. Piensa en un límite de magnitud de G menor que 16, un corte que conserva solo las estrellas más brillantes que la magnitud 16. Antes de mover un deslizador, di cuánto del paquete quita. Puedes fijar el límite después para comprobarlo.`,
      prompt: '¿Cuánto del paquete quita G menor que 16, más o menos?',
      options: [
        'Una décima parte',
        'La mitad',
        'Nueve décimas partes',
        'Nada: toda estrella del paquete es más brillante que 17,5',
      ],
      hints: [
        'El paquete va de G de unos 9 a 17,5, y el número de estrellas crece mucho hacia el extremo débil.',
      ],
      because:
        'La mitad: 526 de 993. Las estrellas aumentan en número hacia las magnitudes más débiles, así que un corte en 16 quita la mitad débil del paquete aunque esté 1,5 magnitudes por encima del límite con el que se hizo.',
    },
    'read-what-is-left': {
      title: 'Lee lo que queda',
      body: `Aprieta el límite de magnitud a G menor que 15. Lee cuántas estrellas quita el corte del paquete y cuántas quedan.`,
      fields: [
        { label: 'Estrellas quitadas por el corte' },
        { label: 'Estrellas que quedan' },
      ],
    },
    'which-stars-go': {
      title: 'Qué estrellas se van',
      body: `Mira el diagrama con G menor que 15. Los puntos naranja son las estrellas que quitó el corte.`,
      prompt: '¿Qué parte del diagrama del cúmulo quita un límite de magnitud?',
      options: [
        'Las gigantes rojas, que son raras',
        'Una banda de colores, sea cual sea la magnitud',
        'El extremo débil de la secuencia principal: las estrellas de menor masa, que son numerosas',
        'Estrellas al azar por todo el diagrama',
      ],
      hints: [
        'En este diagrama lo más brillante está arriba. ¿Dónde están las estrellas quitadas?',
      ],
      because:
        'El extremo débil de la secuencia principal. Un límite de magnitud es una línea horizontal a través del diagrama, así que quita todo lo que queda debajo: las estrellas de menor masa, que son las más numerosas. Lo que queda es el desvío, las gigantes y la parte alta de la secuencia principal. El diagrama de una muestra recortada es otro diagrama.',
      misconceptions: [
        {
          say: 'Las gigantes son brillantes: un límite en el extremo débil no puede quitarlas primero. Mira dónde están los puntos naranja.',
        },
      ],
    },
    'will-the-distance-move': {
      title: '¿Se moverá la distancia?',
      body: `Añade ahora otro tipo de corte: conserva solo las estrellas cuya paralaje es al menos diez veces su error. La distancia del cúmulo se toma de la paralaje media de las estrellas que quedan. Antes de mover el deslizador, di qué pasa con esa distancia.`,
      prompt: '¿Qué hace el corte con la distancia del cúmulo?',
      options: [
        'Sube: el corte conserva las estrellas más cercanas',
        'Baja',
        'Se queda igual: las estrellas son más precisas pero el cúmulo es el mismo',
        'El panel ya no puede dar una distancia',
      ],
      hints: [
        'El corte mira la paralaje medida de cada estrella y su error. ¿Qué estrellas con un error grande pueden aún pasarlo?',
      ],
      because:
        'Baja, de 2,324 a 2,299 kpc. El corte es sobre la paralaje medida sobre su error, así que una estrella débil con un error grande solo pasa si su paralaje salió alta; una media de esas es una paralaje mayor, que es una distancia menor. Las estrellas son más precisas, pero la muestra ya no es un sorteo parejo del cúmulo.',
      misconceptions: [
        {
          say: 'El cúmulo es el mismo, pero la muestra no: el corte usa la propia paralaje medida para elegir estrellas, y eso mueve la media.',
        },
      ],
    },
    'the-distance-before-and-after': {
      title: 'La distancia antes y después del corte',
      body: `Sin ningún corte, lee la línea «Distancia del cúmulo»: su distancia y los dos extremos de su intervalo. Luego pon «Paralaje sobre error: conservar al menos» en 10 y vuelve a leer la línea. Anota la distancia sin corte y el extremo inferior de su intervalo, y luego la distancia con el corte y el extremo superior de su intervalo.`,
      fields: [
        { label: 'Distancia sin corte' },
        { label: 'Extremo inferior del intervalo sin corte' },
        { label: 'Distancia con el corte' },
        { label: 'Extremo superior del intervalo con el corte' },
      ],
    },
    'the-distance-moves': {
      title: 'La distancia se mueve',
      body: `Mira tus dos lecturas: la distancia del cúmulo con todos los cortes desactivados y con paralaje sobre error de al menos 10, cada una con su intervalo estadístico. Compara el desplazamiento entre ellas con los intervalos.`,
      prompt: '¿Qué dicen los dos intervalos?',
      options: [
        'El corte no importó: las dos distancias concuerdan',
        'La segunda distancia es mejor porque las estrellas son más precisas',
        'La primera distancia es errónea y la segunda es correcta',
        'Los dos intervalos no se solapan: el corte movió la distancia más de lo que permite la estadística, así que un corte cambia la respuesta, no solo el número de estrellas',
      ],
      hints: [
        'Compara el extremo superior del segundo intervalo con el inferior del primero.',
      ],
      because:
        'No se solapan, 2,308 frente a 2,316, y el movimiento es de 0,025 kpc, tres veces la semianchura del primer intervalo. Conservar estrellas por su paralaje sobre error medidos favorece a las estrellas cuya paralaje salió alta, así que la distancia baja. La muestra más limpia no es la mejor: es otra, y los intervalos del panel no contienen el movimiento.',
      misconceptions: [
        {
          say: 'Ninguna distancia es errónea: cada una pertenece a una muestra distinta. Juzga el desplazamiento por los intervalos, no por cuál muestra parece más limpia.',
        },
        {
          say: 'Cada estrella es más precisa, pero la muestra se eligió con la propia paralaje, lo que empuja la media en un sentido. Una respuesta precisa a una pregunta sesgada sigue sesgada.',
        },
        {
          say: 'Compara el extremo superior de un intervalo con el inferior del otro, con tus dos lecturas: ¿se tocan?',
        },
      ],
    },
    'not-gaias-selection': {
      title: 'Lo que no son los cortes del panel',
      body: `Los cortes del panel son los tres que llevan las filas de una tabla de Gaia: una magnitud, una paralaje sobre error y el RUWE. Se aplican aquí a un paquete que ya tenía dos cortes propios.`,
      prompt: '¿Qué no te dicen estos cortes?',
      options: [
        'Qué tan completo es el propio Gaia: qué probabilidad tenía una estrella de cierta magnitud, color y posición de ser observada y medida',
        'Qué estrellas estaban en el paquete',
        'Cuántas estrellas quita un corte',
        'Cómo queda el diagrama tras un corte',
      ],
      hints: ['¿Cuál de estas cuatro te dice directamente el panel?'],
      because:
        'La completitud del propio Gaia. El panel cuenta lo que sus tres cortes quitan de las estrellas del paquete; no es un modelo de cómo selecciona Gaia las estrellas (aglomeración, patrón de barrido, la magnitud a la que el catálogo se vuelve ralo). Las estrellas del paquete son solo las que Gaia midió, y estudiar lo que Gaia no vio necesita esa selección, que aquí no está construida.',
    },
    'what-you-worked-out': {
      title: 'Lo que averiguaste',
      body: `Una muestra son las estrellas que pasaron sus cortes. Un límite de magnitud quita el extremo débil del diagrama; un corte en paralaje sobre error quita también sobre todo estrellas débiles, pero además las de paralaje medida baja, así que la distancia tomada de lo que queda se mueve más que su estadística. Los cortes de aquí son tres que llevan las filas de una tabla, no un modelo de la completitud propia de Gaia.`,
    },
  },
};

export const WHAT_GAIA_DOES_NOT_SEE_DEEPER_ES = {
  steps: {
    'cuts-overlap': {
      title: 'Los cortes se solapan',
      body: `Activa los tres cortes: G menor que 16, paralaje sobre error de al menos 5 y RUWE menor que 1,1. El panel dice qué quita cada uno por sí solo y qué quita de las estrellas que dejaron los cortes anteriores. Lee los dos números del corte de paralaje sobre error.`,
      fields: [
        { label: 'Quitadas solo por paralaje sobre error' },
        { label: 'Quitadas tras el límite de magnitud' },
      ],
    },
    'which-way-it-pushes': {
      title: 'En qué sentido empuja un corte',
      body: `Lee la línea «Paralaje media de los miembros» con todos los cortes desactivados y otra vez con paralaje sobre error de al menos 10, y compara las dos medias.`,
      prompt: '¿Por qué cambia la paralaje media al añadir el corte?',
      options: [
        'Las estrellas débiles están más lejos',
        'Las estrellas más brillantes tienen paralajes mayores',
        'El punto cero se aplicó dos veces',
        'El corte conserva las estrellas cuya paralaje medida salió alta respecto de su error, y descarta algunas cuya paralaje salió baja',
      ],
      hints: [
        'Los miembros comparten una paralaje verdadera. Un corte en la paralaje medida sobre su error trata distinto una medición baja y una alta.',
      ],
      because:
        'Una estrella con un error grande solo puede pasar el corte si su paralaje medida es alta; una cuya medición salió baja lo suspende. Las estrellas que quedan en el extremo débil son las altas, así que su media queda por encima de la paralaje verdadera del cúmulo. Los miembros están a una distancia, así que ni el brillo ni la distancia lo explican, y el punto cero se aplica una vez, por estrella.',
      misconceptions: [
        {
          say: 'El brillo de una estrella no hace mayor ni menor su paralaje: los miembros comparten una paralaje verdadera, y un corte no puede acercar ni alejar el cúmulo. Cambia qué mediciones se conservan.',
        },
        {
          say: 'Estas estrellas son miembros de un cúmulo, a una distancia con una paralaje verdadera. El brillo de una estrella no cambia su distancia.',
        },
      ],
    },
    'the-zero-point-under-cuts': {
      title: 'El punto cero depende de las estrellas que se conservan',
      body: `El punto cero es función de la magnitud, el color y la latitud de una estrella, así que su media sobre las estrellas conservadas depende de cuáles sean. Lee el punto cero medio con todos los cortes desactivados, luego conserva solo las estrellas con paralaje sobre error de al menos 10 y léelo otra vez. Anota la segunda lectura.`,
      fields: [{ label: 'Punto cero medio de las estrellas usadas' }],
    },
    'the-velocity-scatter': {
      title: 'Velocidades a la distancia del cúmulo',
      body: `Cambia la imagen a velocidades. A la distancia del cúmulo el movimiento propio de cada miembro es una velocidad a través del cielo, 4,74 km/s por mas/año a 1 kpc. Con todos los cortes desactivados, lee la dispersión de las velocidades de los miembros según la ascensión recta. Incluye los errores de medida, así que es un límite superior de la rapidez con que se mueven las estrellas entre sí.`,
      fields: [{ label: 'Dispersión según la ascensión recta' }],
    },
    'answer-a-colleague': {
      title: 'El consejo de un colega',
      body: `Un colega dice: «usa solo las estrellas con paralaje sobre error de al menos 10, las limpias, para la distancia del cúmulo».`,
      prompt:
        'Responde en pocas frases, con los números del panel: ¿qué le hace ese corte a la distancia, y por qué?',
      rubric:
        'Crédito por los números (2,324 kpc sin corte y 2,299 con el corte; intervalos de 2,316 a 2,332 y de 2,291 a 2,308 que no se solapan); por decir que seleccionar por la paralaje medida sobre su error conserva mediciones altas y por tanto baja la distancia; y por decir que una muestra más precisa no es una muestra mejor. No se da crédito a una respuesta que diga que el corte quita ruido y por tanto mejora la respuesta.',
      rubricCriteria: [
        {
          name: 'Dice qué hace el corte a la distancia',
          levels: [
            {
              label: 'Completo',
              text: 'Dice que la distancia baja de 2,324 a 2,299 kpc y que los dos intervalos no se solapan.',
            },
            {
              label: 'En parte',
              text: 'Dice que la distancia cambia, sin los números.',
            },
            { label: 'Aún no', text: 'Dice que no cambia o que mejora.' },
          ],
        },
        {
          name: 'Da la razón',
          levels: [
            {
              label: 'Completo',
              text: 'Dice que el corte es en la paralaje medida, así que conserva mediciones altas, y que una muestra precisa puede seguir sesgada.',
            },
            {
              label: 'Aún no',
              text: 'No da razón, o dice solo que se quita ruido.',
            },
          ],
        },
        {
          name: 'Usa bien los intervalos',
          levels: [
            {
              label: 'Completo',
              text: 'Dice que los intervalos estadísticos no contienen el movimiento, y que sigue sin haber suelo sistemático.',
            },
            {
              label: 'Aún no',
              text: 'Trata los intervalos como toda la incertidumbre.',
            },
          ],
        },
        {
          name: 'Responde al colega',
          levels: [
            { label: 'Completo', text: 'Contesta al consejo en pocas frases.' },
            { label: 'Aún no', text: 'No contesta.' },
          ],
        },
      ],
    },
    'far-stars-need-to-be-bright': {
      title: 'Las estrellas lejanas deben ser brillantes',
      body: `Un límite de magnitud deja pasar una estrella por su brillo aparente. En la validación, una muestra sintética de estrellas idénticas repartidas uniformemente en el espacio y recortadas en un límite de magnitud dio recuentos cuyo logaritmo crece con el límite con una pendiente de 0,600 por magnitud, el valor euclídeo de 0,6.`,
      prompt:
        '¿Qué le hace un límite de magnitud a las estrellas a gran distancia?',
      options: [
        'Nada: la distancia y el brillo no están relacionados',
        'Conserva solo las estrellas más cercanas de todo tipo',
        'Conserva solo las intrínsecamente brillantes: una estrella débil pasa solo si está cerca, así que la muestra no es completa en distancia',
        'Hace que toda estrella de la muestra tenga el mismo brillo',
      ],
      hints: [
        'Una estrella al doble de distancia parece cuatro veces más débil. ¿Qué estrellas pueden seguir pasando un límite fijo al doble de distancia?',
      ],
      because:
        'Solo las luminosas. A mayor distancia una estrella de cierta luminosidad es más débil, así que pasada cierta distancia solo pasan el límite las estrellas bastante brillantes y la muestra se vuelve rala por distancia y luminosidad a la vez. Una previa que supone que la muestra es completa en un intervalo de distancias, como la de la primera investigación, no la describe.',
    },
    'the-diagram-changes-shape': {
      title: 'El diagrama cambia de forma',
      body: `Pulsa «Solo estrellas brillantes» (G menor que 15). El diagrama conserva el desvío, las gigantes y la parte alta de la secuencia principal. Un estudiante cuenta estrellas por intervalos de magnitud en este diagrama para hallar la función de luminosidad del cúmulo.`,
      prompt: '¿Qué falla en eso?',
      options: [
        'Los recuentos terminan en el límite: la secuencia principal débil la quitó un corte, no falta en el cúmulo, así que la función queda truncada',
        'Nada: las estrellas que quedan son una muestra justa del cúmulo',
        'Las gigantes se cuentan dos veces',
        'No se permite contar en un diagrama color-magnitud',
      ],
      hints: [
        '¿Dónde queda la banda naranja de estrellas quitadas en el diagrama?',
      ],
      because:
        'El extremo débil falta por el corte: se han ido 755 de 993 estrellas. Una función de luminosidad sacada de este diagrama cae a cero en el límite y no dice nada de estrellas más débiles. La forma de un diagrama es una propiedad de la muestra y de su selección tanto como del cúmulo.',
    },
    'what-the-pack-already-cut': {
      title: 'Un corte hecho antes de ver los datos',
      body: `La consulta del propio paquete tenía 1.048 estrellas más brillantes que G = 17,5 en el campo y conservó las 993 con RUWE menor que 1,4: ya había descartado 55. Esta investigación no muestra esas 55 estrellas, solo las cifras citadas aquí. El deslizador de RUWE del panel empieza en 1,4, así que ahí no hace nada; llevarlo a 1,1 quita 168 más.`,
      prompt: '¿Qué te dice eso de una muestra de un catálogo?',
      options: [
        'El paquete no es de Gaia',
        'RUWE no es un corte de verdad',
        'El corte de RUWE en 1,1 del panel es el primero que se hace a estas estrellas',
        'Los cortes se acumulan: algunos se hicieron antes de empezar un estudio, y las estrellas que quitaron no pueden verse ni contarse aquí',
      ],
      hints: [
        '¿De qué corte es resultado el 55, y podrías deshacerlo en el panel?',
      ],
      because:
        'El primer corte se hizo al construir el paquete. Un estudio trabaja con estrellas que ya pasaron varios cortes, y el panel puede añadir cortes pero nunca quitar uno: las 55 con RUWE de 1,4 o más no están en la tabla. Decir qué es una muestra supone enumerar todos los cortes, incluidos los hechos antes de que los datos llegaran a ti.',
    },
    'a-pack-that-gives-no-distance': {
      title: 'Un paquete que no da distancia',
      body: `Gravitas tiene una segunda muestra de Gaia, estrellas cercanas al Sol con velocidades radiales, pero sus paralajes están redondeadas a 0,02 mas. Ni esa muestra de 1.570 estrellas ni la comprobación sintética de su redondeo se muestran en esta investigación; las cifras se citan. En esa comprobación, el 80 por ciento de las estrellas se redondeó en más de una décima de su error de paralaje (el mayor redondeo fue 0,00999 mas). El panel no la usa.`,
      prompt: '¿Por qué no se toma ninguna distancia de ella?',
      options: [
        'Sus estrellas están demasiado cerca para la paralaje',
        'El redondeo es un error de medida que el error del catálogo no contiene, y para la mayoría de sus estrellas es una parte visible del error',
        'Las velocidades radiales no pueden combinarse con paralajes',
        'Sus estrellas son demasiado brillantes para Gaia',
      ],
      hints: [
        '¿Qué le hace redondear a 0,02 mas a un error de paralaje de 0,01 mas?',
      ],
      because:
        'El redondeo es un error de hasta 0,01 mas del que el error de paralaje citado no sabe nada. Para el 80 por ciento de esas estrellas supera una décima del error, así que una distancia tomada del valor redondeado llevaría un error que el intervalo no podría declarar. El paquete del cúmulo es preciso; este es para velocidades.',
    },
    'say-what-the-sample-is': {
      title: 'Di qué es la muestra',
      body: `Escribe la frase de métodos para una distancia a NGC 2420 tomada de estrellas con paralaje sobre error de al menos 10: qué son las estrellas y cada corte que pasaron, el punto cero y qué incluye y qué no incluye el intervalo.`,
      prompt:
        'Escribe la frase, con los cortes, el número de estrellas, la distancia y sus etiquetas.',
      rubric:
        'Crédito por nombrar los cortes propios del paquete (G menor que 17,5, RUWE menor que 1,4, 55 descartadas) y el corte añadido (paralaje sobre error de al menos 10, quedan 480 de 993 estrellas); por la distancia 2,299 kpc con un intervalo estadístico de 2,291 a 2,308 rotulado como solo estadístico y sin suelo sistemático; por decir que el punto cero se aplicó por estrella con su propia incertidumbre desconocida aquí; y por decir que la distancia no está validada con la de un catálogo publicado. No se da crédito a una frase sin cortes.',
      rubricCriteria: [
        {
          name: 'Enumera todos los cortes',
          levels: [
            {
              label: 'Completo',
              text: 'Nombra los cortes del paquete (G menor que 17,5, RUWE menor que 1,4) y el añadido (paralaje sobre error de al menos 10).',
            },
            {
              label: 'Aún no',
              text: 'Nombra solo el corte añadido, o ninguno.',
            },
          ],
        },
        {
          name: 'Da la distancia con sus etiquetas',
          levels: [
            {
              label: 'Completo',
              text: 'Da 2,299 kpc, de 2,291 a 2,308 como solo estadístico, sin suelo sistemático.',
            },
            { label: 'En parte', text: 'Da el valor sin las etiquetas.' },
            { label: 'Aún no', text: 'No da ningún valor.' },
          ],
        },
        {
          name: 'Dice qué no se hizo',
          levels: [
            {
              label: 'Completo',
              text: 'Dice que la distancia no se ha comprobado con la de un catálogo publicado, y que no se conoce la incertidumbre del punto cero.',
            },
            { label: 'Aún no', text: 'No dice nada de validación.' },
          ],
        },
        {
          name: 'Dice qué hizo el corte',
          levels: [
            {
              label: 'Completo',
              text: 'Dice que el corte movió la distancia desde 2,324 kpc más que el intervalo estadístico.',
            },
            { label: 'Aún no', text: 'No lo dice.' },
          ],
        },
      ],
    },
  },
};
