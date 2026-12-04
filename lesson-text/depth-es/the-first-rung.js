// El primer peldaño, más a fondo: las palabras en español, paso a paso con ../the-first-rung.js.
export default {
  steps: {
    'the-clouds-distance': {
      title: 'La distancia de la Nube',
      body: 'El módulo de distancia es μ = 5 log₁₀(d ÷ 10 pc), así que d = 10<sup>(μ+5)/5</sup> pársecs, que son 10<sup>(μ−25)/5</sup> megapársecs. El módulo propio de la Gran Nube de Magallanes, el ancla del deslizamiento, es un valor publicado, 18,477 (Pietrzyński y otros, 2019). Calcula su distancia, en kilopársecs.',
      prompt: 'La distancia de la Gran Nube de Magallanes, en kilopársecs',
      hints: [
        '(18,477 − 25) ÷ 5 = −1,3046. Luego 10 elevado a eso, en megapársecs, y mil kilopársecs por megapársec.',
      ],
      worked:
        '(18,477 − 25) ÷ 5 = −1,3046, y 10^−1,3046 = 0,0496 megapársecs, o 49,6 kilopársecs: unos 160.000 años luz. Cada magnitud de módulo es un factor 10^0,2 = 1,58 en distancia, así que el deslizamiento de 10,9 magnitudes hasta NGC 4258 es un factor 153.',
      feedback: {
        close:
          'Casi. Resta 25 antes de dividir entre 5, y luego pasa a kilopársecs.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: con μ en magnitudes, 10 elevado a (μ − 25) ÷ 5 da megapársecs, y un megapársec son mil kilopársecs.',
        off: '1000 × 10^((18,477 − 25) ÷ 5).',
      },
    },
    'the-budget-in-quadrature': {
      title: 'El presupuesto en cuadratura',
      body: 'Los errores independientes se suman como la raíz cuadrada de la suma de sus cuadrados. Toma los cuatro términos de NGC 4258: 0,043, 0,0048, 0,00015 y 0,026 magnitudes. Súmalos en cuadratura.',
      prompt: 'El error total, en magnitudes',
      hints: [
        '0,043² = 0,00185; 0,026² = 0,00068; los otros dos son 0,00002 y nada.',
      ],
      worked:
        '0,00185 + 0,00002 + 0,00000 + 0,00068 = 0,00255, cuya raíz cuadrada es 0,0505, los 0,051 del instrumento. Sumar los cuatro sin más daría 0,074, demasiado: los errores independientes se cancelan en parte.',
      feedback: {
        close:
          'Casi. Eleva cada término al cuadrado, suma y toma la raíz cuadrada.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: el total es algo más que el término mayor, 0,043.',
        off: 'raíz(0,043² + 0,0048² + 0,00015² + 0,026²).',
      },
    },
    'from-the-rung-to-the-hubble-constant': {
      title: 'Del peldaño a la constante de Hubble',
      body: 'Un error de distancia es una fracción de la distancia: Δd ÷ d = (ln 10 ÷ 5) Δμ = 0,4605 Δμ. Una constante de Hubble es una velocidad sobre una distancia, así que una escala de distancias equivocada en una fracción lo está en la misma fracción en la constante. Supón que las supernovas calibradas con NGC 4258 dan H<sub>0</sub> = 70 km/s/Mpc, y que el único error es el de este peldaño, 0,051 magnitudes en el módulo. <em>Candelas estándar</em> muestra la misma aritmética con las supernovas.',
      prompt: 'El error que este peldaño transmite a H₀, en km/s/Mpc',
      hints: ['70 × 0,4605 × 0,051.'],
      worked:
        '0,4605 × 0,051 = 0,0235, un 2,35 por ciento de la distancia, y 70 × 0,0235 = 1,64 km/s/Mpc: una constante de Hubble de 70 ± 1,6 por este solo peldaño, antes de cualquier error de supernovas. Promediar muchas galaxias no lo reduciría mucho, porque la distancia de la Nube que contiene la comparten todas las galaxias.',
      feedback: {
        close:
          'Casi. Multiplica 70 por el error fraccionario de la distancia, 0,4605 por 0,051.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: un dos por ciento de un número cercano a setenta es poco más de uno.',
        off: '70 × (0,4605 × 0,051).',
      },
    },
    'predict-ten-hosts': {
      title: 'Diez galaxias',
      body: 'Supón que diez galaxias como NGC 4258 se calibraran con la misma Nube de Magallanes, cada una con los cuatro términos de error del presupuesto, y tomaras la media de sus diez módulos de distancia. Todavía no cambies el instrumento.',
      prompt: 'Comparado con una galaxia, el error de la media&hellip;',
      options: [
        'será uno sobre la raíz cuadrada de diez de él: todos los términos bajan así',
        'bajará, pero menos que eso, porque algunos términos son iguales para todas las galaxias',
        'bajará a una décima de él',
        'no bajará nada: más galaxias no pueden ayudar',
      ],
      misconceptions: [
        {
          say: 'Dividir cada término entre √10 trata el error de cada galaxia como independiente de las demás. Dos de los cuatro términos no lo son: cada uno viene de un número que comparten las diez galaxias, y un error compartido es igual en la media que en cada galaxia.',
        },
        {
          say: 'Promediar diez errores independientes los divide entre la raíz cuadrada de diez, unos 3,2, no entre diez, y solo a los términos independientes.',
        },
      ],
      hints: [
        'Para cada término del presupuesto, pregunta si es distinto en cada galaxia o igual para todas.',
      ],
      because:
        'Baja, pero menos que uno sobre √10: solo se promedian a la baja los términos que difieren de una galaxia a otra. El paso siguiente le pone número.',
    },
    'the-ten-host-mean': {
      title: 'El error de la media de diez galaxias',
      body: 'Toma diez galaxias como NGC 4258, calibradas todas con la misma Nube, con los cuatro términos de NGC 4258: 0,043, 0,0048, 0,00015 y 0,026 magnitudes. Calcula el error de la media de sus diez módulos de distancia.',
      prompt: 'El error del módulo medio de diez galaxias, en magnitudes',
      misconceptions: [
        {
          say: 'Eso es el error total de una galaxia dividido entre √10, como si todos los términos fueran independientes de una galaxia a otra. La calibración y la distancia de la Nube son iguales para las diez, así que no se promedian a la baja.',
        },
      ],
      hints: [
        'Diez galaxias independientes dividen un término entre √10 solo si el término difiere de una galaxia a otra. Luego suma los términos en cuadratura.',
      ],
      worked:
        'La dispersión propia de la galaxia es independiente de una galaxia a otra: 0,043 ÷ √10 = 0,0136. La calibración (0,0048) y la distancia de la Nube (0,026) son compartidas, y el término de la pendiente es despreciable: raíz(0,0136² + 0,0048² + 0,026²) = raíz(0,000185 + 0,000023 + 0,000676) = 0,0297 magnitudes. Diez galaxias bajan el error de 0,051 a 0,030, no a 0,016: los términos compartidos no se promedian. Por eso la distancia del anclaje es el error limitante de toda la escalera, y por eso esa distancia es el número más estudiado de ella.',
      feedback: {
        close:
          'Casi. Divide entre √10 solo los términos que difieren de una galaxia a otra, y suma en cuadratura.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: la respuesta queda entre los 0,026 de la Nube y los 0,051 de una sola galaxia.',
        off: 'raíz((0,043 ÷ √10)² + 0,0048² + 0,026²).',
      },
    },
  },
};
