// Qué registra un CCD, más a fondo: las palabras en español, paso a paso con ../what-a-ccd-records.js.
export default {
  steps: {
    'the-bias-in-electrons': {
      title: 'El desfase en electrones',
      body: `El convertidor da cuentas, y cada cuenta representa un número de electrones, la <strong>ganancia</strong> que leíste en el campo plano. Multiplicar una cuenta por la ganancia da electrones. Usa el nivel del sesgo maestro que leíste en el paso del sesgo.`,
      prompt: 'El nivel del sesgo, en electrones',
      hints: [
        'El nivel del sesgo en cuentas por la ganancia en electrones por cuenta.',
      ],
      worked:
        '500,4 × 1,516 = 759 electrones. El desfase es grande frente al ruido de lectura de 8 electrones, y ese es su sentido: una cuenta de 500 deja sitio para que el ruido vaya a un lado o al otro sin llegar a cero.',
      feedback: {
        close: 'Casi. Multiplica las cuentas por la ganancia.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: una ganancia cercana a 1,5 convierte cientos de cuentas en cientos de electrones.',
        off: 'cuentas × ganancia.',
      },
    },
    'dark-matches-read': {
      title: 'Cuándo importa la corriente oscura',
      body: `La corriente oscura de un píxel también añade ruido: los electrones que reúne en un tiempo t tienen una varianza igual a su número, 0,1 × t. El ruido de lectura añade una varianza que es su cuadrado, una vez por lectura. Usa un ruido de lectura de 8,05 electrones y una corriente oscura de 0,100 electrones por segundo.`,
      prompt:
        'La exposición en que la varianza de la corriente oscura iguala la del ruido de lectura, en segundos',
      hints: [
        'La varianza de la corriente oscura es su tasa por t. Iguálala a la varianza del ruido de lectura y despeja t.',
      ],
      worked:
        '8,05² = 64,8 y 64,8 ÷ 0,100 = 648 segundos. Por debajo de unos once minutos el ruido de lectura pesa más que el ruido de la corriente oscura en un píxel normal, así que en una exposición corta la oscura importa como un desfase que restar, no como ruido.',
      feedback: {
        close:
          'Casi. Divide el cuadrado del ruido de lectura entre la corriente oscura.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: el cuadrado del ruido de lectura es de unos 65 electrones al cuadrado, y la corriente oscura hace una décima de electrón por segundo.',
        off: 'ruido de lectura al cuadrado ÷ corriente oscura.',
      },
    },
    'the-flats-correction': {
      title: 'Cuán grande es la corrección',
      body: `Usa las dos lecturas de la estrella B que tomaste en el paso de su calibración: la luz en bruto y la luz tras el campo plano.`,
      prompt:
        'El factor por el que el campo plano multiplicó la luz de la estrella B',
      hints: ['La luz calibrada dividida entre la luz en bruto.'],
      worked:
        '54.083 ÷ 47.296 = 1,14: el campo plano elevó la luz de la estrella B un 14 por ciento, deshaciendo el 12 por ciento que leía de menos. Sus píxeles estaban a cerca del 87 por ciento del promedio, y 1 ÷ 0,875 = 1,14.',
      feedback: {
        close: 'Casi. Divide la luz calibrada entre la luz en bruto.',
        'wrong-order-of-magnitude':
          'Un factor cercano a uno: aquí el campo plano cambia una estrella en decenas por ciento, no en órdenes de magnitud.',
        off: 'calibrada ÷ en bruto.',
      },
    },
    'what-an-error-bar-cannot-see': {
      title: 'Lo que una barra de error no ve',
      body: `La tabla da la luz de la estrella D con una barra de error de cerca de mil electrones, e imprime la verdad al lado. La barra de error cuenta ruido de fotones y ruido de lectura.`,
      prompt:
        '¿Qué es lo único de la estrella D que su barra de error no puede ver?',
      options: [
        'La carga que nunca se registró porque sus píxeles estaban llenos: una pérdida igual cada vez, que la estadística del ruido no cuenta',
        'El ruido aleatorio: es demasiado pequeño para aparecer en una barra',
        'Nada: una barra de error suficientemente larga incluye todos los errores',
        'La atenuación de la esquina: la barra de error ya incluye el campo plano',
      ],
      misconceptions: [
        {
          say: 'La barra es el ruido, y es pequeña porque la estrella D es brillante. El problema no es la dispersión sino una luz que falta cada vez.',
        },
        {
          say: 'Una barra solo se alarga con algo que dispersa. Una pérdida igual en cada imagen no dispersa, así que repetir la medida encoge la barra y deja la pérdida.',
        },
        {
          say: 'El campo plano se divide antes de calcular la barra, y la estrella D sigue mal después. La luz que falta está en los píxeles, no en la sensibilidad.',
        },
      ],
      hints: [
        'Toma diez veces la misma imagen: ¿qué cambiaría, la dispersión o la luz que falta?',
      ],
      because:
        'Una barra de error describe dispersión: lo que repetir la medida promediaría. Un píxel en el pozo completo pierde la misma luz cada vez, así que la barra sigue pequeña y la estrella sigue baja, y ninguna estadística lo señala. Solo lo hacen los valores de los píxeles en el pozo completo.',
    },
  },
};
