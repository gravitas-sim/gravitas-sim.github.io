// Señal, ruido y exposición, más a fondo: las palabras en español, paso a paso con ../signal-noise-and-exposure.js.
export default {
  steps: {
    'only-the-stars-photons': {
      title: 'La medida ideal',
      body: `Si los fotones de la propia estrella fueran el único ruido, el ruido sería la raíz cuadrada de los electrones de la estrella. La estrella dio 33.631 electrones en la abertura.`,
      prompt: 'La señal a ruido con solo el ruido de la propia estrella',
      hints: ['La señal sobre su propia raíz cuadrada es su raíz cuadrada.'],
      worked:
        'La raíz cuadrada de 33.631 es 183. La medida llegó a 152,5, así que el cielo, la corriente oscura y el ruido de lectura costaron cerca de una sexta parte de la calidad.',
      feedback: {
        close: 'Casi. Toma la raíz cuadrada de los electrones de la estrella.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: la raíz cuadrada de decenas de miles es un par de cientos.',
        off: 'La raíz cuadrada de los electrones de la estrella.',
      },
    },
    'the-read-noise-role-bright': {
      title: 'El ruido de lectura, una estrella brillante',
      body: `En V = 15 y 60 segundos, pon el término del ruido de lectura junto a los otros tres de la tabla. El ruido de lectura se paga una vez en cada píxel de la abertura, sea cual sea la exposición.`,
      prompt: '¿Qué papel tiene el ruido de lectura en esta medida?',
      options: [
        'Es el término mayor: leer los píxeles limita la medida',
        'Es una parte pequeña del ruido al cuadrado: los fotones de la propia estrella son la mayor parte',
        'Es todo el ruido: los fotones de la estrella no añaden ninguno',
        'No es nada: un CCD lee sin ruido',
      ],
      misconceptions: [
        {
          say: 'Compara su cuadrado con el término de la propia estrella en la tabla: el de la estrella es mayor. El ruido de lectura limita una medida solo cuando la estrella y el cielo dan pocos electrones.',
        },
        {
          say: 'La tabla tiene un término para él: 8 electrones en cada píxel de la abertura, cada vez que se lee.',
        },
      ],
      hints: [
        'Compara el ruido de lectura al cuadrado con los electrones de la estrella, el primer término del ruido al cuadrado.',
      ],
      because:
        'El ruido de lectura es aquí una parte pequeña del ruido al cuadrado, así que la señal a ruido salió algo por debajo del límite de los fotones de la propia estrella, y cuatro veces la exposición dio algo más del doble de calidad, no exactamente el doble: el ruido de lectura, pagado una vez, importa algo menos en una imagen más larga.',
    },
    'the-read-noise-role-faint': {
      title: 'El ruido de lectura, una estrella débil',
      body: `En V = 19 y 10 segundos, pon el término del ruido de lectura junto a los otros tres de la tabla.`,
      prompt: '¿Qué hace el ruido de lectura a esta medida?',
      options: [
        'Es una parte pequeña del ruido: los fotones de la estrella dominan, como en la estrella brillante',
        'Es el término mayor: la cámara, y no el cielo ni la estrella, fija la señal a ruido',
        'Es la misma parte que en la estrella brillante, porque la cámara es la misma',
        'Se cancela en la razón de señal a ruido',
      ],
      misconceptions: [
        {
          say: 'La cámara es la misma, pero el ruido de lectura es una parte de un total, y el total es mucho menor para una estrella débil en una exposición corta. Compara los términos de la tabla.',
        },
      ],
      hints: [
        'La estrella da aquí solo unos pocos electrones por segundo. ¿Qué término es el mayor en la tabla?',
      ],
      because:
        'El ruido de lectura se paga por píxel y por imagen, dé lo que dé la estrella, así que para una estrella débil en una exposición corta es el término mayor. Una estrella débil en una exposición corta está limitada por la cámara, no por el cielo ni por la estrella.',
    },
    'what-the-moon-costs': {
      title: 'Lo que cuesta la Luna',
      body: `Lee la exposición que alcanza una señal a ruido de 100 para esta estrella en un sitio oscuro (la primera elección de cielo) y bajo una Luna brillante, 89,4 segundos.`,
      prompt:
        'Cuántas veces más larga es la exposición bajo la Luna que en el sitio oscuro',
      hints: [
        'Elige «un sitio oscuro», lee la exposición para el objetivo, y divide 89,4 entre ella.',
      ],
      worked:
        '89,4 ÷ 29,3 = 3,05: la Luna triplica la exposición. La misma estrella da la misma señal; los fotones extra del cielo añaden ruido, y la única manera de recomprar la calidad perdida es el tiempo.',
      feedback: {
        close:
          'Casi. Divide la exposición de la Luna entre la del sitio oscuro.',
        'wrong-order-of-magnitude':
          'Un factor pequeño, unos pocos como mucho: las dos exposiciones son de decenas de segundos.',
        off: 'exposición con Luna ÷ exposición en sitio oscuro.',
      },
    },
    'which-pairs-are-read-limited': {
      title: 'Cuáles de estos están limitados por la lectura',
      body: `Toma una abertura de 3 píxeles en un sitio oscuro y cuatro pares de magnitud de una estrella y exposición: V = 15 durante 60 s, V = 17 durante 10 s, V = 19 durante 10 s y V = 19 durante 300 s. Una medida está limitada por la lectura cuando el ruido de lectura al cuadrado es el mayor de los cuatro términos. Todavía no pongas ninguno de ellos en el instrumento.`,
      prompt: '¿Cuáles de los cuatro pares están limitados por la lectura?',
      options: [
        'Las dos estrellas más débiles: V = 19 durante 10 s y V = 19 durante 300 s',
        'Las dos exposiciones de 10 s: V = 17 y V = 19',
        'Solo V = 19 durante 10 s, la estrella más débil en la exposición más corta',
        'Las dos estrellas más brillantes: V = 15 durante 60 s y V = 17 durante 10 s',
      ],
      hints: [
        'Pregúntate de cada par si la estrella y el cielo dan muchos electrones en esa exposición, o pocos.',
      ],
      because:
        'Las dos exposiciones de 10 s. En diez segundos una estrella y el cielo oscuro dan tan pocos electrones que el ruido de lectura fijo de cada píxel es el término mayor, por débil que sea la estrella. En 300 s la estrella más débil ha recogido tanto cielo que el cielo es el término mayor, y la más brillante en un minuto está limitada por sus propios fotones. Débil solo no es limitada por la lectura, y corta solo tampoco: hacen falta pocos electrones, y por tanto las dos cosas.',
    },
    'test-the-pairs': {
      title: 'Prueba tres pares',
      body: `Elige <strong>tres</strong> de los pares, o cualquier otra magnitud y exposición que quieras probar, manteniendo una abertura de 3 píxeles en un sitio oscuro. Para cada uno, ponlo en el instrumento y toma la <strong>parte del ruido al cuadrado que es de lectura</strong>. Elige pares que puedan mostrar dónde cambia la respuesta.`,
      fields: [
        { label: 'Parte de lectura, primer par' },
        { label: 'Parte de lectura, segundo par' },
        { label: 'Parte de lectura, tercer par' },
      ],
    },
    'what-sets-the-regime': {
      title: 'Qué lo decidió',
      compare:
        'Pon tu predicción junto a tus tres partes. El ruido de lectura es el término mayor donde la estrella y el cielo dan pocos electrones, una estrella débil en una exposición corta, y una parte pequeña donde cualquiera de los dos da muchos.',
      body: `Has medido la parte del ruido de lectura en tres pares.`,
      prompt: '¿Qué decidió si un par estaba limitado por la lectura?',
      options: [
        'Solo la magnitud de la estrella: las estrellas débiles siempre están limitadas por la lectura',
        'Solo la exposición: las exposiciones cortas siempre están limitadas por la lectura',
        'Si la estrella y el cielo dan tan pocos electrones en la abertura que el ruido de lectura, pagado en cada píxel, es el término mayor',
        'Nada: el ruido de lectura es la misma parte de toda medida',
      ],
      misconceptions: [
        {
          say: 'Una estrella de V = 19 es débil en las dos exposiciones, y sin embargo una larga está limitada por el cielo. Compara tus pares: la magnitud de la estrella es solo una de las dos cosas que fijan los electrones.',
        },
        {
          say: 'Una estrella brillante da muchos electrones incluso en una exposición corta. Compara tus pares: la exposición es solo una de las dos cosas que fijan los electrones.',
        },
      ],
      hints: [
        'Mira cuáles de tus pares tuvieron una parte grande y cuáles una pequeña, y en qué se diferencian los dos grupos.',
      ],
      because:
        'El ruido de lectura al cuadrado es un precio fijo por cada píxel de cada imagen; el ruido al cuadrado de la estrella y del cielo crece con sus electrones. Donde estos son pocos, el ruido de lectura es el mayor: la cámara limita la medida, y más tiempo rinde más que la ley de la raíz cuadrada. Donde el cielo o la estrella dan muchos, ese término es el mayor: la medida está limitada por el cielo o por los fotones, el régimen de la ley de la raíz cuadrada, donde una exposición más larga rinde solo la raíz del tiempo.',
    },
    'gain-against-the-law': {
      title: 'El instrumento frente a la ley de la raíz cuadrada',
      body: `En el paso de la estrella más débil, cuatro veces la exposición llegó cerca de 0,96 magnitudes más débil. Una ley pura de raíz cuadrada, con los fotones de la propia estrella como único ruido, promete 0,75 magnitudes, 2,5 veces el logaritmo decimal de 2.`,
      prompt: '¿Por qué ganó el instrumento más de lo que promete la ley?',
      options: [
        'La estrella del instrumento se hizo más brillante con la exposición',
        'En el límite débil el ruido de lectura es una parte grande, y se paga una vez: una imagen más larga gana más deprisa que la ley de la raíz cuadrada, que vale donde el mayor es un término que crece con el tiempo',
        'La ley de la raíz cuadrada es falsa para toda estrella',
        'El instrumento redondea la magnitud hacia arriba',
      ],
      misconceptions: [
        {
          say: 'La tasa de la estrella es la misma en las dos exposiciones; solo cambia el tiempo.',
        },
      ],
      hints: [
        '¿Cuál de los cuatro términos no crece con la exposición, y importa en el límite débil?',
      ],
      because:
        'La estrella más débil con señal a ruido 5 está en parte limitada por la lectura, así que su ruido crece más despacio que la raíz cuadrada del tiempo y la ganancia supera 0,75. La ley de la raíz cuadrada es la ley del régimen limitado por el cielo y por los fotones; una exposición limitada por la lectura gana más.',
    },
    'read-noise-crossover': {
      title: 'Donde el cielo releva a la cámara',
      body: `Tus pares mostraron que el ruido de lectura deja de ser el término mayor al crecer la exposición. El ruido de lectura al cuadrado se paga una vez por exposición; el ruido al cuadrado del cielo y de la corriente oscura crece con la exposición. En un sitio oscuro el cielo da 1,41 electrones por segundo en cada píxel y la corriente oscura 0,10; el ruido de lectura es de 8 electrones. Esto comprueba el cruce que tus pares acotaron, para una estrella tan débil que sus propios electrones son pocos.`,
      prompt:
        'La exposición en que el ruido al cuadrado del cielo y de la oscuridad en un píxel iguala al ruido de lectura al cuadrado, en segundos',
      hints: ['Iguala (1,41 + 0,10) × t a 8² y despeja t.'],
      worked:
        '64 ÷ (1,408 + 0,100) = 42,4 segundos. Por debajo, el ruido de lectura de la cámara es el término mayor y una exposición más larga rinde más que la raíz cuadrada; por encima lo es el cielo y manda la ley de la raíz cuadrada. Una exposición de 10 segundos de la estrella débil estaba muy dentro del régimen limitado por la lectura; una de 300 segundos está muy fuera de él.',
      feedback: {
        close:
          'Casi. Divide el ruido de lectura al cuadrado entre los electrones por segundo que dan juntos el cielo y la oscuridad en un píxel.',
        'wrong-order-of-magnitude':
          'Decenas de segundos: 64 dividido entre cerca de 1,5.',
        off: '8² ÷ (1,41 + 0,10).',
      },
    },
  },
};
