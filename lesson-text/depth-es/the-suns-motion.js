// El movimiento del Sol, más a fondo: las palabras en español, paso a paso con ../the-suns-motion.js.
export default {
  steps: {
    'size-your-error-bar': {
      title: 'Comprueba la incertidumbre con tus muestras',
      decides:
        'Si la razón de las dos incertidumbres que tomaste coincide con la que predicen la dispersión y los recuentos de las estrellas, y qué concluir de la incertidumbre cuando no coincide.',
      body: 'La incertidumbre de la U del Sol en cada una de tus muestras es la dispersión de las estrellas dividida entre la raíz cuadrada de cuántas estrellas hay. Si la dispersión fuera la misma en las dos muestras, la razón de tus dos incertidumbres sería la raíz cuadrada de la razón de tus dos recuentos de estrellas.',
      prompt:
        'Usa los recuentos y las incertidumbres que tomaste. Calcula la raíz cuadrada de tu recuento mayor entre el menor, y la razón de tus dos incertidumbres. Di si coinciden y, si no, qué dice la fila σ_U sobre el porqué.',
    },
    'report-sentence': {
      title: 'La frase que cambia',
      decides:
        'Respecto de qué sistema informar la rapidez del Sol, y qué palabras de la frase del informe tienen que cambiar cuando cambia el sistema.',
      body: 'A 100&nbsp;pc, lee la <strong>rapidez</strong> del Sol en el sistema de Strömberg y en el de Schönrich. U y W son iguales en los dos; solo V es diferente.',
      prompt:
        'Escribe la frase de un informe que da la rapidez del Sol. Di qué palabras tendrían que cambiar si cambiaras de sistema, y cuáles no.',
    },
    'what-would-settle-it': {
      title: '¿Qué lo resolvería?',
      decides:
        'Qué muestra podría separar las dos correcciones publicadas, y por qué no pueden una muestra menor ni un promedio.',
      body: 'La corrección de Strömberg trata el retraso como fijado solo por la dispersión. Schönrich y sus colegas hallaron que depende también de la metalicidad. Ajustar el retraso por intervalos de color de esta muestra es la prueba obvia. Pero la incertidumbre de una media baja solo como la raíz cuadrada de cuántas estrellas hay, y 1.570 estrellas repartidas en intervalos de color dejan pocas en cada uno: las barras de error de un ajuste así son anchas.',
      prompt: '¿Qué permitiría a una muestra decidir entre los dos valores?',
      options: [
        'Muchas más estrellas con velocidad radial y metalicidad medida, separadas por ambas, para ajustar el retraso frente a cada una',
        'Usar solo las 25 estrellas más cercanas, donde no hay retraso',
        'Promediar los dos valores publicados',
        'Una mejor corrección del punto cero del paralaje',
      ],
      misconceptions: [
        {
          say: 'Un promedio no es una medición: sería un tercer valor sin argumento detrás.',
        },
      ],
      hints: [
        '¿Qué necesitarías para ver la dependencia de la metalicidad por separado de la dispersión?',
      ],
      because:
        'Más estrellas con metalicidad, separadas por ambas. Las dos correcciones difieren en de qué depende el retraso, así que solo una muestra lo bastante grande para separar las dependencias puede elegir. Hasta entonces el valor es un supuesto, que se declara con el resultado.',
    },
  },
};
