// Anillos y arcos de Einstein, más a fondo: las palabras en español, paso a paso con ../einstein-rings-and-arcs.js.
export default {
  steps: {
    'weigh-your-own-ring': {
      title: 'Lo que cuesta el supuesto euclídeo',
      body: 'La masa dentro de un anillo es M = θ<sub>E</sub>² c² D<sub>l</sub>D<sub>s</sub> ÷ (4G D<sub>ls</sub>), así que depende de las distancias solo mediante D<sub>l</sub>D<sub>s</sub> ÷ D<sub>ls</sub>. El instrumento pone la fuente exactamente al doble de la distancia de la lente, con distancias euclídeas. Arriba está la masa que hallaste con tu propio anillo. Supón que la distancia de la lente y el anillo son los mismos pero la fuente está en realidad <strong>2,4</strong> veces más lejos que la lente (D<sub>s</sub> = 2,4 D<sub>l</sub>, así que D<sub>ls</sub> = 1,4 D<sub>l</sub>). Calcula la masa que significaría entonces el mismo anillo.',
      fields: [
        {
          label:
            'La masa que hallaste, con la fuente al doble de la distancia de la lente',
        },
        {
          label: 'La masa para una fuente a 2,4 veces la distancia de la lente',
          hint: 'el mismo anillo, la misma distancia de la lente',
        },
      ],
    },
    'the-speed-spread': {
      title: 'La dispersión de velocidades de una lente',
      body: 'Una galaxia isoterma tiene un radio de Einstein θ<sub>E</sub> = 4π (σ ÷ c)² D<sub>ls</sub> ÷ D<sub>s</sub>, donde σ es la dispersión de velocidades unidimensional de sus estrellas. Toma θ<sub>E</sub> = 1,0 segundos de arco y D<sub>ls</sub> ÷ D<sub>s</sub> = 0,5, como en el instrumento. La velocidad de la luz es 299.792 km/s.',
      prompt:
        'La dispersión de velocidades que hace un anillo de un segundo de arco',
      hints: [
        'σ = c √(θ_E D_s ÷ (4π D_ls)), con θ_E en radianes y D_s ÷ D_ls = 2.',
      ],
      worked:
        'σ = 299.792 × √(4,848 × 10⁻⁶ × 2 ÷ (4π)) = 299.792 × 8,78 × 10⁻⁴ = 263 km/s: una dispersión de velocidades típica de una galaxia elíptica masiva, y por eso esas galaxias son las lentes comunes. El instrumento indica la dispersión de velocidades para su propio anillo en los pasos que siguen a este.',
      feedback: {
        close: 'Casi. El cociente D_s ÷ D_ls es 2, y θ_E está en radianes.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: la dispersión de velocidades de una galaxia es de unos cientos de kilómetros por segundo.',
        off: 'σ = c √(θ_E ÷ (4π × 0,5)), con θ_E = 4,848 × 10⁻⁶.',
      },
    },
  },
};
