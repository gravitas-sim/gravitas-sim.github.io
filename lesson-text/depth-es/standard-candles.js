// Candelas estándar, más a fondo: las palabras en español, paso a paso con ../standard-candles.js.
export default {
  steps: {
    'the-distance-factor': {
      title: 'El factor de distancia',
      body: `Tu recorrido halló cuánto cambia la constante de Hubble por cada 0,1 magnitudes de desplazamiento. Compruébalo desde la definición. Un error de módulo de distancia Δμ multiplica toda distancia por 10<sup>Δμ/5</sup>. Si cada supernova es 0,1 magnitudes más débil de lo supuesto, cada una está más lejos en ese factor.`,
      prompt: 'El aumento de toda distancia, en porcentaje',
      hints: ['10 elevado a 0,1 ÷ 5 = 0,02.'],
      worked:
        '10^0,02 = 1,0471: toda distancia es un 4,71 por ciento mayor. Cinco magnitudes son un factor cien en brillo y diez en distancia, así que una décima de magnitud es 10^(0,1/5). La constante de Hubble es una velocidad sobre una distancia, así que baja a 1 ÷ 1,0471 = 0,955 de su valor: una bajada del 4,5 por ciento, el número que halló tu recorrido. Es algo menos que el 4,71 por ciento en que subieron las distancias, porque una es una razón y la otra su inversa.',
      feedback: {
        close: 'Casi. Eleva 10 a Δμ ÷ 5, luego resta 1 y multiplica por 100.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: una décima de magnitud son unos pocos por ciento en distancia.',
        off: '(10^(0,1 ÷ 5) − 1) × 100.',
      },
    },
    'the-calibration-for-one-percent': {
      title: 'La calibración para un uno por ciento',
      body: `Supón que quieres la constante de Hubble a un 1 por ciento. Un cambio fraccionario f en una distancia es un cambio de 5 log<sub>10</sub>(1 + f) magnitudes. Tu recorrido halló cerca de un 4,5 por ciento por cada décima de magnitud; el logaritmo debería coincidir con eso.`,
      prompt:
        'El mayor error de calibración que mantiene H₀ dentro de un 1 por ciento, en magnitudes',
      hints: ['5 × log₁₀(1,01); log₁₀(1,01) es unos 0,00432.'],
      worked:
        '5 × 0,004321 = 0,0216 magnitudes. Tu recorrido dice lo mismo: un 4,5 por ciento por 0,1 magnitudes es un 1 por ciento por unas 0,022. Un uno por ciento en H₀ pide unas centésimas de magnitud en cada peldaño, que es más o menos el error de una buena distancia por cefeidas: la razón de que la escalera de distancias sea lo difícil.',
      feedback: {
        close: 'Casi. Multiplica por 5 el log₁₀ de 1,01.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: son un par de centésimas de magnitud.',
        off: '5 × log₁₀(1,01).',
      },
    },
    'a-five-percent-gap': {
      title: 'Una diferencia del cinco por ciento',
      body: `Dos maneras de hallar la constante de Hubble discrepan un 5 por ciento. Si toda la discrepancia fuera una diferencia en la calibración de las supernovas, ¿cuántas magnitudes sería? Tu recorrido da una primera estimación: cerca de un 4,5 por ciento por cada décima de magnitud.`,
      prompt:
        'La diferencia de calibración que da una brecha del 5 por ciento, en magnitudes',
      hints: ['5 × log₁₀(1,05).'],
      worked:
        '5 × 0,02119 = 0,106 magnitudes, algo menos que las 0,11 que da la constante de tu recorrido, porque la relación es una potencia y no una recta. Una brecha del cinco por ciento es una décima de magnitud, así que un pequeño error de calibración común a todas las supernovas es un sospechoso natural; y no se distingue de otra constante de Hubble con solo las supernovas.',
      feedback: {
        close: 'Casi. 5 × log₁₀(1,05).',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: es una décima de magnitud.',
        off: '5 × log₁₀(1 + 0,05).',
      },
    },
  },
};
