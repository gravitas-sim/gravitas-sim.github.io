// Errantes en el cielo, más a fondo: palabras en español, paso a paso con ../wanderers-on-the-sky.js.
export default {
  steps: {
    'jupiter-loop-gap': {
      title: 'Cada cuánto vuelve el lazo',
      body: 'La Tierra gana una vuelta a un planeta más lento una vez por <em>periodo sinódico</em> S, y un lazo vuelve una vez por S, con 1/S = 1/P<sub>Tierra</sub> − 1/P<sub>planeta</sub>. Con Júpiter seleccionado, halla el día en el centro de su primer lazo y el día en el centro del siguiente (el control de fecha llega hasta el día 800), y toma los días que hay entre ellos. El segundo lazo de Marte cae más allá del control, así que para Marte usa la regla: su periodo orbital es 686,98 días y el de la Tierra 365,256.',
      fields: [
        { label: 'Día en el centro del primer lazo de Júpiter' },
        { label: 'Día en el centro del siguiente lazo de Júpiter' },
        { label: 'Días entre los dos centros de lazo' },
        {
          label:
            'El periodo sinódico de Marte a partir de los dos periodos (días)',
        },
      ],
    },
    'westward-rate': {
      title: 'La velocidad del lazo',
      body: 'En la oposición la Tierra (29,78&nbsp;km/s) adelanta a Marte (24,07&nbsp;km/s) en una línea que pasa por el Sol, a 0,524&nbsp;ua (7,84×10⁷&nbsp;km) en órbitas circulares. La línea de visión gira a la velocidad relativa dividida entre la distancia.',
      prompt:
        'La tasa hacia el oeste de Marte en la oposición en órbitas circulares, como magnitud en grados por día',
      hints: [
        'Velocidad relativa ÷ distancia da radianes por segundo; pásalo a grados por día.',
      ],
      worked:
        '(29,78 − 24,07) km/s ÷ 7,84×10⁷ km = 7,3×10⁻⁸ rad/s = 0,36° por día. El instrumento da 0,40° por día en esta oposición, porque las órbitas no son circulares.',
      feedback: {
        close:
          'Casi. Velocidad relativa ÷ distancia, y luego radianes a grados y segundos a días.',
        'wrong-order-of-magnitude':
          'Un planeta se mueve menos de un grado al día contra las estrellas.',
        off: 'Tasa = (v Tierra − v Marte) ÷ distancia, en rad por segundo; ×86.400 s y ×57,30 para grados por día.',
      },
    },
  },
};
