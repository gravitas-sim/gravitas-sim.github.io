// Anillos y arcos de Einstein - español, paso a paso con ../einstein-rings-and-arcs.js.
export default {
  title: 'Anillos y arcos de Einstein',
  subtitle:
    'La geometría de la lente fuerte, y un anillo como manera de pesar una lente',
  objectives: [
    'Decir qué es un anillo de Einstein y cuándo lo hace una lente',
    'Medir el radio de Einstein de una estrella y de una galaxia, y ver por qué el de la galaxia es unas 600 veces mayor',
    'Usar el tamaño de un anillo para hallar la masa que hay dentro',
    'Hallar las dos imágenes de una fuente descentrada y sus amplificaciones, para una masa puntual y para una galaxia',
    'Decir por qué la mayoría de las galaxias con lente se ven como arcos y no como anillos',
  ],
  steps: {
    'a-lens-makes-a-ring': {
      title: 'Un anillo hecho con una lente',
      body: `Si una fuente está exactamente detrás de una lente, la luz puede llegar hasta nosotros rodeándola por completo. Vemos un <strong>anillo</strong>, con un radio angular llamado <strong>radio de Einstein</strong>: θ<sub>E</sub> = √(4GM ÷ c² × D<sub>ls</sub> ÷ (D<sub>l</sub>D<sub>s</sub>)), donde D<sub>l</sub>, D<sub>s</sub> y D<sub>ls</sub> son las distancias a la lente, a la fuente y entre ambas. \n\nLa pregunta de esta investigación es qué tamaño tienen los anillos de una estrella y de una galaxia, si un anillo puede pesar una lente, y qué dice de ella una imagen. El instrumento dibuja el cielo alrededor de una lente en unidades del radio de Einstein (el anillo de trazos). El disco naranja es la fuente y las formas azules son sus imágenes. Es un <strong>modelo</strong>: una lente delgada, una fuente al doble de su distancia, distancias euclídeas corrientes y sin cosmología.`,
    },
    'predict-the-ring': {
      title: '¿Qué tamaño tiene el anillo de una estrella?',
      body: `La lente es una estrella de una masa solar, a 4 kiloparsecs, con la fuente a 8. En el instrumento la fuente está a un lado, así que no hay anillo que ver, y las filas que dan el radio del anillo están ocultas. Piensa en el anillo que haría la misma estrella si la fuente estuviera exactamente detrás. Todavía no cambies el instrumento.`,
      prompt: 'El radio angular del anillo es de unos&hellip;',
      options: [
        'un milisegundo de arco',
        'un segundo de arco',
        'un grado',
        'un microsegundo de arco',
      ],
      misconceptions: [
        {
          say: 'Un grado es el doble del ancho de la Luna. La masa de una estrella es muy poca, y está a miles de parsecs: pregúntate si podría desviar la luz un ángulo tan grande.',
        },
      ],
      hints: [
        'Compara con ángulos que conoces: la Luna mide medio grado, y un telescopio en tierra distingue detalles de un segundo de arco.',
      ],
      because:
        'Alrededor de un milisegundo de arco. El radio de Einstein de una estrella a distancias de kiloparsecs es mucho menor de lo que resuelve la imagen convencional, limitada por la turbulencia o con un solo telescopio, y por eso las estrellas hacen un suceso de microlente en vez de un anillo visible; solo la interferometría lo ha resuelto, separando las dos imágenes de un suceso (el instrumento GRAVITY del VLTI midió un radio de Einstein de 1,87 ± 0,03 milisegundos de arco, Dong et al. 2019).',
    },
    'a-star-ring': {
      title: 'El anillo de una estrella',
      body: `Haz la misma lente: una masa solar, a 4 kiloparsecs, con la fuente justo detrás (desplazamiento 0). Toma el radio de Einstein en milisegundos de arco.`,
      fields: [
        {
          label: 'Radio de Einstein',
          misconceptions: [
            {
              say: 'Ese es el radio en segundos de arco. Este paso pide la fila en milisegundos de arco, mil veces mayor.',
            },
          ],
        },
      ],
    },
    'a-galaxy-ring': {
      title: 'El anillo de una galaxia',
      body: `Ahora una galaxia: <strong>10<sup>11</sup></strong> masas solares dentro del anillo, a <strong>1 gigaparsec</strong>, con la fuente justo detrás (desplazamiento 0). Toma el radio de Einstein en segundos de arco y su tamaño en la lente en kiloparsecs. A un gigaparsec las distancias verdaderas dependen de la expansión del universo y este instrumento usa distancias euclídeas corrientes, así que el tamaño en la lente es una cifra aproximada.`,
      fields: [
        { label: 'Radio de Einstein' },
        { label: 'Radio en la lente' },
      ],
    },
    'weigh-the-lens': {
      title: 'Pesa una galaxia con su anillo',
      body: `Se ve un anillo alrededor de una galaxia a 1 gigaparsec, y mide <strong>1,0 segundos de arco</strong> de radio (un ejemplo para el modelo, no una lente medida). Cambia la masa hasta que el radio de Einstein del instrumento sea 1,0 segundos de arco, dejando la distancia en 1 Gpc y el desplazamiento en 0, y toma la masa. La masa está dentro del anillo, sea lo que sea de lo que esté hecha la lente: estrellas, gas o materia oscura.`,
      fields: [
        {
          label: 'Masa dentro del anillo',
          misconceptions: [
            {
              say: 'Ese es el radio del anillo en segundos de arco, no la masa. Toma la fila “Masa dentro del radio de Einstein” cuando el anillo marque 1,0 segundos de arco.',
            },
            {
              say: 'Eso escala la masa en proporción al anillo. Pruébalo en el instrumento: ¿cómo cambia el anillo cuando subes la masa en un factor dado?',
            },
          ],
        },
      ],
    },
    'find-the-lens': {
      title: '¿Qué lente hizo estas imágenes?',
      body: `Una fuente detrás de una lente muestra dos imágenes, una a <strong>1,6 segundos de arco</strong> de la lente y otra a <strong>0,4 segundos de arco</strong> del lado opuesto (un ejemplo hecho con este instrumento, no una lente observada). ¿Qué lente las hizo? Reproduce las dos posiciones dos veces, una con una masa puntual y otra con una esfera isoterma, en el orden que quieras. Tú eliges la masa, la distancia y el desplazamiento de la fuente; el radio de la fuente no importa. Toma las tres lecturas de cada lente.`,
      fields: [
        { label: 'Primera lente: imagen exterior' },
        { label: 'Primera lente: imagen interior' },
        { label: 'Primera lente: amplificación total' },
        { label: 'Segunda lente: imagen exterior' },
        { label: 'Segunda lente: imagen interior' },
        { label: 'Segunda lente: amplificación total' },
      ],
    },
    'tell-the-lenses-apart': {
      title: 'Distinguir las lentes',
      body: `Tus dos lentes ponen las imágenes en los mismos dos lugares. Mira los demás números que tomaste de cada una: la amplificación total y, en el instrumento, la amplificación de cada imagen.`,
      prompt: '¿Qué observación podría distinguir los dos tipos de lente?',
      options: [
        'Cuánto brillan las dos imágenes una respecto de la otra, que los dos tipos hacen distinto',
        'Medir las dos posiciones con más precisión',
        'El color de las imágenes, que la lente cambia',
        'Ninguna: dos lentes que hacen las mismas dos posiciones no se pueden distinguir',
      ],
      misconceptions: [
        {
          say: 'Acabas de reproducir las mismas dos posiciones con dos lentes distintas. Un par más preciso lo reproduciría de nuevo, para cada tipo, una masa y un desplazamiento algo distintos: busca algo que las posiciones no lleven.',
        },
        {
          say: 'Una lente desvía todos los colores en la misma cantidad, así que las imágenes de una fuente tienen el mismo color sea cual sea la lente. Mira mejor las filas de amplificación.',
        },
        {
          say: 'Las dos lentes que pusiste no dan la misma amplificación total, ni la misma razón entre las dos imágenes. Eso también son observaciones.',
        },
      ],
      hints: [
        'Compara las filas de amplificación de tus dos lentes: ¿coinciden, como las posiciones?',
      ],
      because:
        'Las posiciones las pueden reproducir los dos tipos, con distinta masa y distinto desplazamiento de la fuente cada uno. El brillo no: para una masa puntual la imagen exterior es mucho más brillante que la interior, y para una esfera isoterma las dos se parecen más. Así, el brillo relativo de las dos imágenes, o su brillo total frente a la fuente vista sola, separa los dos tipos, donde las posiciones solas no.',
    },
    'an-isothermal-galaxy': {
      title: 'Una galaxia no es un punto',
      body: `Una galaxia real tiene la masa repartida. Haz una esfera isoterma singular con el mismo anillo que la galaxia que pesaste: 10<sup>11</sup> masas solares, a 1 gigaparsec, con la fuente medio radio de Einstein a un lado (desplazamiento 0,5). Toma la imagen exterior y la amplificación total. Cambia el tipo de lente de uno a otro para ver cómo el mismo anillo hace imágenes distintas.`,
      fields: [{ label: 'Imagen exterior' }, { label: 'Amplificación total' }],
    },
    'why-arcs': {
      title: 'Arcos, no anillos',
      body: `La masa puntual es la lente más simple, y es con la que empezaste. Los arcos reales casi siempre vienen de lentes extensas como las galaxias, así que usa la esfera isoterma del paso anterior. Pon el desplazamiento en <strong>0,3</strong> y el radio de la fuente en <strong>0,2</strong>: la fuente es un disco y no un punto. Compara las imágenes con el anillo que obtienes con desplazamiento 0.`,
      prompt:
        '¿Por qué la mayoría de las galaxias con lente se ven como arcos y no como anillos?',
      options: [
        'La fuente rara vez está exactamente detrás de la lente, y una fuente extensa se estira en un arco a lo largo del anillo',
        'Las lentes solo pueden hacer arcos',
        'Los anillos solo se forman con estrellas, no con galaxias',
        'El anillo está ahí, pero es demasiado débil para verlo',
      ],
      misconceptions: [
        {
          say: 'Pon el desplazamiento en 0 en el instrumento: las imágenes se unen en un anillo. Una alineación perfecta es rara, pero ocurre.',
        },
      ],
      hints: [
        'Pon el desplazamiento en 0 y luego otra vez en 0,3 y mira las formas azules.',
      ],
      because:
        'Un anillo necesita que la fuente esté exactamente detrás de la lente, lo cual es raro. Fuera del eje las imágenes son dos arcos separados, cada uno una copia estirada de la fuente, más largos cuanto mayor es la fuente y más cerca la alineación. Una lente de galaxia los hace igual que la lente puntual, con otras amplificaciones.',
    },
    'what-you-worked-out': {
      title: 'Lo que has deducido',
      body: `Preguntaste qué tamaño tiene el anillo de una lente, si un anillo puede pesar una lente, y qué dicen las imágenes de ella. Un anillo tiene radio angular θ<sub>E</sub>: alrededor de un milisegundo de arco para una estrella y un segundo de arco para una galaxia, y su tamaño da la masa que hay dentro, para cualquier lente. Fuera del eje el anillo se parte en dos imágenes, y una masa puntual y una galaxia repartida pueden hacer las mismas dos posiciones: el brillo de las imágenes las distingue. La mayoría de las galaxias con lente son arcos porque la alineación exacta es rara. El anillo de una estrella es demasiado pequeño para verse con imágenes convencionales, pero el brillo total de sus imágenes se puede vigilar mientras la lente se mueve: la investigación siguiente.`,
    },
  },
};
