// El cielo que gira, más a fondo: las palabras en español, paso a paso con ../the-turning-sky.js.
export default {
  steps: {
    'shift-against-the-year': {
      title: 'Tu adelanto frente al año',
      body: 'En un año de 365,2422 días la Tierra da 366,2422 vueltas respecto de las estrellas: una vuelta más que el número de amaneceres. Un día solar tiene 1.440 minutos, y la vuelta extra se reparte entre todos los días del año. Calcula cuánto más corto es el día sidéreo y compáralo con el adelanto que mediste. Cada hora de salida que da el instrumento está redondeada a una décima de minuto.',
      fields: [
        { label: 'El adelanto que mediste (minutos por noche)' },
        { label: 'Lo que da la duración del año (minutos por noche)' },
        { label: 'Los dos difieren en (minutos por noche)' },
      ],
    },
    'sort-the-stars': {
      title: 'Qué estrellas no se ponen',
      body: 'Pon la latitud en 60° y recorre con el control Estrella las ocho estrellas, leyendo la fila «¿Sale y se pone aquí?» de cada una. Ordénalas y halla después qué decide el orden.',
      fields: [
        { label: 'Estrellas siempre sobre el horizonte' },
        { label: 'Estrellas que salen y se ponen' },
        { label: 'Estrellas que nunca salen' },
        {
          label:
            'Declinación por encima de la cual una estrella no se pone desde la latitud 60°',
        },
      ],
    },
  },
};
