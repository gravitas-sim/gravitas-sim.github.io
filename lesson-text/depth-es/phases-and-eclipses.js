// Fases y eclipses, más a fondo: palabras en español, paso a paso con ../phases-and-eclipses.js.
export default {
  steps: {
    'two-eclipse-seasons': {
      title: 'El intervalo entre dos temporadas de eclipses',
      body: 'La línea de los nodos gira hacia el oeste, una vuelta en 18,6 años, así que el Sol encuentra un nodo algo antes de cada año: el año de los eclipses es E = 346,62 días, y la mitad son 173,31 días. Usa las temporadas de marzo y de septiembre de 2025 de la tabla. Para la de marzo toma el día del mes a medio camino entre sus dos eclipses posibles, y lo mismo para septiembre. Luego cuenta los días entre los dos puntos medios (del 21 de marzo al 21 de septiembre hay 184 días) y cuántos días de ancho tiene la temporada de marzo, de su primer eclipse posible al segundo.',
      fields: [
        { label: 'Mitad de la temporada de marzo (día de marzo)' },
        { label: 'Mitad de la temporada de septiembre (día de septiembre)' },
        { label: 'Ancho de la temporada de marzo (días)' },
        { label: 'Días entre los dos puntos medios' },
        { label: 'Ese intervalo menos medio año de eclipses (días)' },
      ],
    },
    saros: {
      title: 'Una coincidencia de meses',
      body: 'Un mes sinódico, de luna nueva a luna nueva, dura 29,530589&nbsp;días. Un mes dracónico, de nodo a nodo, dura 27,212221&nbsp;días. Tras 223 meses sinódicos la Luna ha completado también casi exactamente 242 meses dracónicos: el saros, tras el cual se repite un eclipse. Este paso es aritmética con los números dados: muestra por qué el saros son 223 y 242 meses, y no lee el instrumento.',
      prompt: '¿En cuántos días difieren 223 meses sinódicos y 242 dracónicos?',
      hints: [
        'Multiplica cada mes por su cantidad y resta.',
        'Los dos totales rondan los 6.585 días.',
      ],
      worked:
        '223 × 29,530589 = 6.585,321 d; 242 × 27,212221 = 6.585,357 d: una diferencia de 0,036 d, menos de una hora.',
      feedback: {
        close: 'Casi. Calcula los dos totales y resta.',
        'wrong-order-of-magnitude':
          'Los dos totales coinciden con menos de una hora de diferencia.',
        off: 'Diferencia = 242 × 27,212221 − 223 × 29,530589.',
      },
    },
  },
};
