// La ley de Leavitt, más a fondo: las palabras en español, paso a paso con ../leavitts-law.js.
export default {
  steps: {
    'your-miss-in-distance': {
      title: 'Tu error en distancia',
      body: 'Supón que mides una cefeida de una galaxia lejana y usas la relación para hallar su módulo de distancia, y la estrella queda fuera de la recta en el error que diste en el paso anterior. Un cambio Δμ en el módulo cambia la distancia en la fracción (ln 10 ÷ 5) Δμ, o 0,4605 Δμ. Escribe de nuevo tu error y da el error en distancia que costaría, en porcentaje.',
      fields: [
        { label: 'Tu error, en magnitudes' },
        { label: 'El error fraccionario en distancia que cuesta, en porcentaje' },
      ],
    },
    'many-stars': {
      title: 'Lo que compran 339 estrellas',
      body: 'El punto cero de un ajuste se conoce aproximadamente con la dispersión dividida por √N para N estrellas independientes. Calcúlalo para 339 estrellas con una dispersión de 0,0894 magnitudes, y compáralo con el error que da el instrumento para la magnitud a los 10 días.',
      prompt: 'El error del punto cero, en magnitudes',
      hints: ['√339 = 18,4.'],
      worked:
        '0,0894 ÷ 18,4 = 0,0049 magnitudes, la cifra que indica el instrumento. La dispersión propia de la calibración apenas importa con 339 estrellas; lo que queda son las 0,026 magnitudes de la distancia de la nube, porque ningún número de cefeidas puede reducirlas.',
      feedback: {
        close:
          'Casi. Divide la dispersión entre la raíz cuadrada del número de estrellas.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: la respuesta es mucho menor que la dispersión, pero no una milésima de ella.',
        off: '0,0894 ÷ √339.',
      },
    },
  },
};
