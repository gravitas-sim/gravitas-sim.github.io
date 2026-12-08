// Escalar la secuencia principal, más a fondo: las palabras en español, paso a paso con ../scaling-the-main-sequence.js.
export default {
  steps: {
    'the-ratio-by-hand': {
      title: 'Duplicar la masa, según los modelos',
      body: 'La escala dice que L ∝ M³, así que duplicar la masa multiplica la luminosidad por 2³ = 8. Elige el modelo de 20 masas solares y lee su luminosidad, luego el de 40 masas solares, y divide la segunda entre la primera.\n\nNinguna estrella puede brillar sin límite. El <strong>límite de Eddington</strong> es la luminosidad a la que el empuje de la luz sobre los electrones libres equilibra la gravedad; crece solo en proporción a la masa, y las estrellas más masivas se acercan a él.',
      prompt:
        'Luminosidad del modelo de 40 M☉ ÷ luminosidad del modelo de 20 M☉',
      hints: [
        '¿Qué fila del instrumento da la luminosidad de un modelo? Elige un modelo y búscala.',
        'Léela para el modelo de 20 masas solares, luego para el de 40 masas solares, y divide la mayor entre la menor.',
      ],
      worked:
        '226.595 ÷ 42.855 = 5,29, no 8: entre 20 y 40 masas solares la luminosidad crece más despacio que M³. La presión de radiación es grande en estas estrellas, y una estrella cerca de su límite de Eddington tiene una luminosidad que solo crece como M.',
      feedback: {
        close: 'Casi. Divide la luminosidad mayor entre la menor.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: un factor dos en la masa da aquí un factor de pocas unidades en la luminosidad.',
        off: 'Lee la luminosidad de cada modelo de 20 y 40 masas solares y divide la segunda entre la primera.',
      },
    },
    'where-the-exponent-bends': {
      title: 'Dónde se curva el exponente',
      body: 'Una ley de potencias por dos puntos tiene exponente log(L₂ ÷ L₁) ÷ log(M₂ ÷ M₁). Entre masas vecinas de los modelos ese <strong>exponente efectivo</strong> no es el mismo en todas partes.\n\nElige <strong>tres masas</strong> de los ocho modelos, en orden creciente, y lee la luminosidad de cada modelo. Calcula el exponente efectivo entre la primera y la segunda y entre la segunda y la tercera, y escribe el cambio de la primera a la segunda. Elige tus tres masas para que ese cambio sea lo mayor posible.',
      fields: [
        { label: 'Primera masa' },
        { label: 'Segunda masa' },
        { label: 'Tercera masa' },
        { label: 'Luminosidad en la primera masa' },
        { label: 'Luminosidad en la segunda masa' },
        { label: 'Luminosidad en la tercera masa' },
        { label: 'Cambio del exponente, segundo intervalo menos primero' },
      ],
    },
  },
};
