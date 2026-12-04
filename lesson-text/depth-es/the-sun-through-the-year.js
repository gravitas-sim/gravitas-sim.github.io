// El Sol a lo largo del año, más a fondo: palabras en español, paso a paso con ../the-sun-through-the-year.js.
export default {
  steps: {
    'daily-sunlight': {
      title: 'Luz solar sobre un metro cuadrado',
      body: 'La luz solar media diaria en lo alto de la atmósfera sobre un metro cuadrado horizontal es S₀/π × (1/R²) × (H senφ senδ + cosφ cosδ sen&nbsp;H), donde S₀ es la constante solar del Sol del núcleo de radiación, 1.361&nbsp;W/m², R la distancia en ua y H el semiarco del día. El instrumento la evalúa. A latitud 40°, léela en los dos solsticios.',
      fields: [
        { label: 'Solsticio de junio' },
        { label: 'Solsticio de diciembre' },
        { label: 'Junio dividido entre diciembre' },
      ],
    },
    'distance-alone': {
      title: 'Lo que hace la distancia por sí sola',
      body: 'Pon la inclinación en 0, para que el Sol se quede en el ecuador celeste y la altura del Sol y la duración del día ya no cambien a lo largo del año. Elige una fecha de enero y una de julio, y toma la luz solar media diaria en cada una. Lo que quede de diferencia es la distancia.',
      fields: [
        { label: 'Luz solar media diaria, una fecha de enero (W/m²)' },
        { label: 'Luz solar media diaria, una fecha de julio (W/m²)' },
        { label: 'Enero más fuerte que julio en' },
      ],
    },
    'polar-summer': {
      title: 'Una latitud alta supera al ecuador en pleno verano',
      body: 'En el solsticio de junio, ¿qué latitud recibe más luz solar a lo largo del día, 0° o 65°? Elige antes de leer en el instrumento la luz solar media diaria en cada latitud.',
      prompt: '¿Cuál recibe más luz solar a lo largo del día?',
      options: [
        'la latitud 65°, donde el Sol está bajo pero arriba durante 22 horas',
        'el ecuador, donde el Sol está alto al mediodía',
        'son iguales',
        'ninguna: no hay luz solar en lo alto de la atmósfera',
      ],
      hints: [
        'Compara los dos números de la lectura, y las duraciones del día.',
      ],
      because:
        'La latitud 65° recibe unos 478 W/m² frente a los 385 del ecuador: el Sol está arriba 22 horas, y eso pesa más que la menor altura. En todo el año el ecuador sigue recibiendo más, porque el invierno polar no tiene ninguna.',
    },
  },
};
