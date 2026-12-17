export const FROM_PHOTONS_TO_A_NUMBER_ES = {
  title: 'De fotones a un número',
  subtitle:
    'La cadena entera como un solo cálculo trazado: electrones, ruido, señal a ruido, magnitud, calibración y la incertidumbre que se arrastra en cada paso',
  objectives: [
    'Trazar una magnitud por la aritmética de una medida: electrones, ruido, señal a ruido, incertidumbre de la magnitud, magnitud instrumental y magnitud calibrada',
    'Arrastrar una incertidumbre por cada paso y combinar las independientes en cuadratura',
    'Decir cuánto cuesta reducir a la mitad la incertidumbre, y por qué no siempre son cuatro veces',
    'Hallar dónde un suelo sistemático (error de aplanado) supera al ruido de fotones',
  ],
  steps: {
    'a-number-from-photons': {
      title: 'Un número, trazado',
      body: 'La investigación anterior, <em>Una noche en el telescopio</em>, recorrió las estaciones de una noche y dejó la aritmética a los instrumentos. Esta escribe la aritmética de las cuatro últimas como una sola traza: los <strong>electrones</strong> que la estrella pone en su abertura, el <strong>ruido</strong> sobre ellos, la <strong>señal a ruido</strong> y la incertidumbre de la magnitud que implica, la <strong>magnitud</strong> de la estrella a partir de su tasa y la <strong>calibración</strong> sumada en cuadratura.\n\nEl planificador de exposición da los electrones y el ruido de una estrella de magnitud 19 en el telescopio de 1,0 m de Las Cumbres con una masa de aire de 1,1, una señal a ruido de 50 y una exposición. Todas las imágenes son sintéticas; el punto cero del planificador es un modelo de rendimiento con un rendimiento aportado de 0,5, un valor didáctico, no el del telescopio.',
    },
    'the-magnitude-uncertainty': {
      title: 'Paso 2: la incertidumbre de una magnitud',
      body: 'La fila <strong>Predicho para la abertura de la propia imagen</strong> del planificador da los electrones de la estrella, su ruido y la señal a ruido. Una incertidumbre fraccionaria del flujo δF ÷ F es una incertidumbre en la magnitud de 2,5 ÷ ln 10 = 1,0857 veces eso. La incertidumbre fraccionaria es la inversa de la señal a ruido.',
      prompt:
        '¿Cuál es la incertidumbre de una sigma de la magnitud instrumental, con la señal a ruido predicha del planificador, en magnitudes?',
      hints: ['1,0857 dividido entre la señal a ruido.'],
      worked:
        '1,0857 ÷ 49,45 = 0,02195 magnitudes. Una regla para llevar en la cabeza: una señal a ruido de 100 son 0,011 magnitudes, y de 20 son 0,054.',
      feedback: {
        close: 'Cerca. 1,0857 ÷ la señal a ruido.',
        'wrong-order-of-magnitude': 'Un par de centésimas de magnitud.',
        off: '1,0857 ÷ 49,45.',
      },
    },
    'the-rate-to-a-magnitude': {
      title: 'Paso 3: de electrones a una magnitud',
      body: 'La exposición fue de 59,3 segundos, así que la estrella entregó 5101 ÷ 59,3 = 86,0 electrones por segundo. Una estrella de magnitud 0 da, en esta configuración, <strong>3,50 × 10⁹</strong> electrones por segundo en el cenit (la abertura de 1,0 m a través de V con el rendimiento aportado). La magnitud observada es −2,5 log₁₀ del cociente. Con una masa de aire de 1,1 el aire ha atenuado la estrella 0,2 × 0,1 = 0,02 magnitudes, que se restituyen.',
      prompt: '¿Qué magnitud da la traza para la estrella?',
      hints: [
        'La magnitud observada es −2,5 log₁₀ de la tasa entre el punto cero.',
        'Luego devuelve la extinción que añadió el aire.',
      ],
      worked:
        '−2,5 log₁₀(86,0 ÷ 3,50×10⁹) = 19,02 observada; menos 0,02 del aire son 19,00 por encima de la atmósfera: la magnitud con la que empezó el plan. La traza cierra el círculo: las cuentas contienen la magnitud, con la incertidumbre del paso anterior.',
      feedback: {
        close: 'Cerca. Recuerda las 0,02 magnitudes que añadió el aire.',
        'wrong-order-of-magnitude':
          'Una estrella débil: una estrella de magnitud 0 da mil millones de electrones por segundo, y esta da unos cien.',
        off: '−2,5 log₁₀(tasa ÷ punto cero), menos la extinción.',
      },
    },
    'the-calibration-term': {
      title: 'Paso 4: lo que añade la calibración',
      body: 'La noche sintética del panel de calibración deja un objetivo calibrado con cierta incertidumbre pequeña (es un instrumento distinto del del planificador; solo pasa el tamaño de la incertidumbre que deja una noche de catorce patrones). Lee el <strong>punto cero a masa de aire 1</strong> con su incertidumbre, y la incertidumbre de la <strong>estrella objetivo</strong> calibrada.',
      fields: [
        { label: 'Incertidumbre del punto cero' },
        { label: 'Incertidumbre del objetivo calibrado' },
      ],
    },
    'adding-in-quadrature': {
      title: 'Paso 5: el total',
      body: 'Dos incertidumbres independientes: el término de fotones de la estrella del paso 2 y el de la calibración del paso 4.',
      prompt:
        '¿Cuál es la incertidumbre total de una sigma de la magnitud calibrada?',
      hints: ['La raíz cuadrada de la suma de los cuadrados.'],
      worked:
        '√(0,02195² + 0,008²) = √(0,000482 + 0,000064) = 0,0234 magnitudes, con los 49,45 predichos por el planificador sin redondear: el informe de la noche para la misma estrella da el mismo valor. El informe: V = 19,00 ± 0,02 (el segundo decimal es el último que sostiene la incertidumbre).',
      feedback: {
        close: 'Cerca. Eleva al cuadrado, suma, raíz.',
        'wrong-order-of-magnitude': 'Unas dos centésimas de magnitud.',
        off: '√(0,02195² + 0,008²).',
      },
    },
    'which-term-wins': {
      title: 'De dónde viene la incertidumbre',
      body: 'La traza llevó dos términos y un total de 0,0234 magnitudes.',
      prompt: '¿Qué afirmación respalda la traza?',
      options: [
        'El ruido de fotones de la estrella aporta cerca del 88 por ciento de la varianza, así que más luz mejora más el número',
        'La calibración aporta la mayor parte de la varianza, así que mejores patrones lo mejoran más',
        'Los dos aportan por igual',
        'La incertidumbre está dominada por la extinción de la atmósfera',
      ],
      misconceptions: [
        {
          say: 'La varianza de la calibración es 0,000064 frente a 0,000482 de la estrella: el 12 por ciento del total.',
        },
        {
          say: 'La extinción está dentro de los 0,008 de la calibración, que es el término menor.',
        },
      ],
      hints: ['Compara las dos varianzas, no las dos incertidumbres.'],
      because:
        'Las varianzas se suman: 0,000482 de 0,000546 es el 88 por ciento, de la estrella. Leer las proporciones en las varianzas, no en las incertidumbres, es la forma rápida de ver qué término atacar.',
    },
    'halve-it': {
      title: 'Reducir a la mitad la incertidumbre',
      body: 'El doble de señal a ruido reduce a la mitad el término de fotones. Pulsa <strong>Tomar la lectura</strong> para la exposición total con una señal a ruido objetivo de <strong>50</strong> y de <strong>100</strong> (lo demás sin cambiar); el instrumento divide.',
      fields: [
        { label: 'Exposición total, señal a ruido 50' },
        { label: 'Exposición total, señal a ruido 100' },
        { label: 'Veces mayor' },
      ],
    },
    'the-number-you-would-report': {
      title: 'El número que informarías',
      body: 'La traza termina con una magnitud y una incertidumbre: 19,00 ± 0,02.',
      prompt:
        'Escribe el resultado como una frase de informe: el número con su incertidumbre, la banda, a qué está calibrado y una cosa que supone.',
    },
    'what-you-worked-out': {
      title: 'Lo que averiguaste',
      body: 'Una estrella de magnitud 19 dio 5101 electrones con un ruido de 103: una señal a ruido de 49,5, que son 0,022 magnitudes. Su tasa, 86 electrones por segundo, dio 19,02 magnitudes observadas y 19,00 por encima de la atmósfera. La calibración añadió 0,008, en cuadratura: un total de 0,023 magnitudes, el 88 por ciento de la varianza de los fotones de la estrella. Reducir a la mitad la incertidumbre costó 3,2 veces la exposición, no 4, porque parte del ruido es de la cámara.\n\nLa traza es una predicción con suposiciones declaradas. El punto cero del planificador es un rendimiento aportado y el instrumento de la calibración es propio: la cadena muestra la aritmética, no un telescopio real. Deja fuera el error de aplanado, el amontonamiento y el cielo cambiante.',
    },
  },
};

export const FROM_PHOTONS_TO_A_NUMBER_DEEPER_ES = {
  steps: {
    'sweep-the-goal': {
      title: 'Dónde dejar de subir la meta',
      body: 'El término de fotones baja al subir la meta, y un aplanado nunca es perfecto: parte del error queda sea cual sea la exposición. Sube la <strong>señal a ruido objetivo</strong> por pasos y observa la fila <strong>Avisos</strong> del planificador y su <strong>exposición total</strong>. Pulsa <strong>Tomar la lectura</strong> para la exposición con una meta de 50. Luego encuentra la meta más baja con la que la fila Avisos nombra el aplanado, escríbela y toma la exposición ahí.\n\nLa decisión es dónde parar: una meta más allá de ese punto cuesta exposición y, dice el aviso, compra poco que el planificador pueda prometer.',
      fields: [
        { label: 'Exposición total, meta 50' },
        { label: 'La meta más baja con el aviso de aplanado' },
        { label: 'Exposición total con esa meta' },
        { label: 'Veces mayor que para la meta 50' },
      ],
    },
  },
};
