// El disco que gira, más a fondo: las palabras en español, paso a paso con ../the-rotating-disk.js.
export default {
  steps: {
    'mass-at-two-radii': {
      title: 'La masa dentro de dos radios',
      decides:
        'En qué dos radios leer la rapidez circular, y con qué precisión leerla de los puntos trazados.',
      body: 'La gravedad debe aportar el movimiento circular, así que la masa dentro de un radio es M = v² r ÷ G. En unidades de kiloparsecs, km/s y masas solares, G = 4,30 × 10<sup>−6</sup>. Elige tú dos radios, el segundo bastante más allá del primero y ambos donde haya puntos, y lee de la gráfica la rapidez circular medida en cada uno. La página calcula la masa dentro de cada uno, en 10<sup>10</sup> masas solares. Supone que la masa es esférica, lo que un disco no es: tómalo como una estimación.',
      fields: [
        { label: 'Radio interior que elegiste' },
        { label: 'Rapidez circular ahí, leída de los puntos' },
        { label: 'Radio exterior que elegiste' },
        { label: 'Rapidez circular ahí, leída de los puntos' },
        {
          label:
            'Masa dentro del radio interior, en 10¹⁰ masas solares, calculada por la página',
        },
        {
          label:
            'Masa dentro del radio exterior, en 10¹⁰ masas solares, calculada por la página',
        },
      ],
    },
    'should-it-still-grow': {
      title: '¿Debería seguir creciendo la masa?',
      decides:
        'Si la masa interior debería seguir creciendo donde la rapidez se mantiene plana, y qué dice eso de dónde está la masa.',
      body: 'Tienes la masa dentro de dos radios. La rapidez medida en tu radio exterior es casi la misma que en el interior.',
      prompt:
        'Si la rapidez circular se mantiene plana más allá de tu radio exterior, ¿qué pasa con la masa dentro de radios mayores?',
      options: [
        'Sigue creciendo en proporción al radio, así que hay masa más allá de tu radio exterior',
        'Deja de crecer: toda la masa está dentro de tu radio exterior',
        'Disminuye, porque la rapidez ha dejado de subir',
        'Nada: la masa depende solo de la rapidez',
      ],
      misconceptions: [
        {
          say: 'En M = v² r ÷ G, una v plana deja que M crezca con r. Una masa que dejara de crecer haría caer la rapidez con el radio, como ocurre en el Sistema Solar.',
        },
      ],
      hints: [
        'En M = v² r ÷ G, ¿qué le pasa a M cuando r se duplica y v sigue igual?',
      ],
      because:
        'Sigue creciendo en proporción al radio. Con v constante, M = v² r ÷ G sube con r, así que una curva plana hasta el último punto pide masa en cada radio que alcanza: el halo. La estimación trata la masa como esférica, lo que un disco no es, así que léela como una señal, no como un total.',
    },
    'halo-share-two-disks': {
      title: 'La parte del halo con dos discos',
      decides:
        'Qué disco ligero probar, con qué cuidado reajustar el halo a su alrededor, y si el ajuste es lo bastante bueno para que la parte del halo signifique algo.',
      body: 'Las rapideces de componentes distintos se suman en cuadratura, así que la parte de la fuerza de un componente es su rapidez al cuadrado sobre la rapidez total al cuadrado. Pon <strong>Parámetros del modelo</strong> en <strong>mejor ajuste, con halo</strong> y toma la parte del halo en v² a 8,3 kpc. Ese ajuste fija el disco en su cota. Ahora pon <strong>Parámetros del modelo</strong> en <strong>desde mis deslizadores</strong>, elige un disco más ligero con <strong>Masa del disco</strong> y mueve <strong>Rapidez del halo, lejos</strong>, <strong>Radio del núcleo del halo</strong> y <strong>Longitud de escala del disco</strong> hasta que el χ² reducido sea lo más bajo que logres. Toma el χ² reducido y la parte del halo.',
      fields: [
        { label: 'Parte del halo en v² a 8,3 kpc, mejor ajuste con halo' },
        { label: 'χ² reducido de tu modelo con disco más ligero' },
        {
          label:
            'Parte del halo en v² a 8,3 kpc, tu modelo con disco más ligero',
        },
      ],
    },
    'halo-share-range': {
      title: 'Qué rango informar',
      decides:
        'Qué rango de partes del halo informar, y si el rango viene del supuesto sobre el disco o de los datos.',
      body: 'Ahora tienes la parte de la fuerza que corresponde al halo en el Sol bajo dos supuestos sobre el disco.',
      prompt:
        '¿Qué rango de la parte del halo informarías para el Sol, de qué es un rango, y qué lo estrecharía?',
    },
    'why-bound-the-disk': {
      title: 'Por qué se acota el disco',
      decides:
        'Si acotar el disco mantiene honesta la comparación o inclina el resultado hacia un halo.',
      body: 'Los ajustes acotan el disco en 8 × 10<sup>10</sup> masas solares. Sin una cota, un disco puede hacerse tan masivo que ajuste la curva sin halo, y el ajuste no diría nada sobre un halo.',
      prompt: '¿Por qué acotar el disco es honesto y no un dedo en la balanza?',
      options: [
        'La cota viene de estimaciones independientes de la masa estelar de la Galaxia, así que el ajuste pregunta si bastan las estrellas que contamos',
        'Hace que el ajuste con halo se vea mejor',
        'Un disco no puede tener una masa mayor que 8 × 10¹⁰ en ninguna galaxia',
        'Los datos prohíben un disco más pesado',
      ],
      misconceptions: [
        {
          say: 'La cota se aplica también al ajuste solo con estrellas, y es lo que hace fallar ese ajuste. Se fija antes del ajuste, a partir de las estrellas que podemos contar.',
        },
      ],
      hints: ['¿Qué pregunta debe responder la comparación?'],
      because:
        'La pregunta es si bastan las estrellas y el gas que podemos contar. Un disco sin cota respondería otra pregunta (¿podría algún disco hacerlo?) y la respuesta no informaría. La cota declara la pregunta; otra cota es otro supuesto, declarado.',
    },
  },
};
