// Dentro de una estrella, más a fondo: las palabras en español, paso a paso con ../inside-a-star.js.
export default {
  steps: {
    'the-estimate-by-hand': {
      title: 'La temperatura a mano',
      body: 'Toma un gas de peso molecular medio μ = 0,6 sostenido contra el peso de una estrella de masa <em>M</em> y radio <em>R</em>. Igualar la energía térmica por partícula, kT, a la energía gravitatoria por partícula, GMμm<sub>u</sub> ÷ R, da una escala de temperatura T ≈ GMμm<sub>u</sub> ÷ (kR). Para el Sol, GM = 1,3275 × 10<sup>20</sup> m³/s², m<sub>u</sub> = 1,6605 × 10<sup>−27</sup> kg, k = 1,3806 × 10<sup>−23</sup> J/K y R = 6,957 × 10<sup>8</sup> m.\n\nCompara primero la dependencia de esta escala con <em>M</em> y <em>R</em> con la ley que enunciaste en el paso anterior: ¿tiene los mismos exponentes? Luego calcula su valor para el Sol y ponlo junto a la temperatura que leíste en el instrumento.',
      prompt: 'La escala de temperatura del Sol, en millones de kelvin',
      hints: [
        'La escala es una razón entre una energía por partícula, debida a la gravedad, y la constante de Boltzmann. ¿Cuál de M y R va en el numerador y cuál en el denominador?',
        'Escribe T = G M μ m_u ÷ (k R) con los valores del Sol y conserva las unidades: metros, kilogramos, segundos y kelvin.',
        'Multiplica las tres cantidades del numerador, multiplica k y R en el denominador, divide y expresa el resultado en millones de kelvin.',
      ],
      worked:
        '1,3275 × 10²⁰ × 0,6 × 1,6605 × 10⁻²⁷ = 1,3226 × 10⁻⁷, y k R = 9,605 × 10⁻¹⁵, así que T = 1,377 × 10⁷ K: 13,8 millones de kelvin. Su dependencia de M ÷ R es la ley que dieron tus lecturas, que es lo que necesita una comprobación de la ley. El politropo da 11,8, un 15 por ciento menos: la diferencia es un factor de forma, porque una estrella real no es uniforme, y el modelo lo lleva donde la estimación no.',
      feedback: {
        close: 'Casi. Comprueba el peso molecular y la conversión de unidades.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: la escala es del orden de 10⁷ kelvin.',
        off: 'T = G M μ m_u ÷ (k R), y luego divide entre un millón.',
      },
    },
    'the-central-pressure': {
      title: 'La presión central en unidades naturales',
      body: 'Las dimensiones dicen que la presión central de cualquier estrella es un número por GM² ÷ R⁴. Para el Sol, GM² ÷ R⁴ es 1,127 × 10<sup>15</sup> Pa. Pon el instrumento en el Sol y lee la presión central (se da en pascales); luego divide. Este paso es aritmética: el coeficiente es un número que aporta el modelo, no una ley que pruebes.',
      prompt: 'Presión central ÷ (GM² ÷ R⁴) para n = 3',
      hints: [
        '¿Con qué escala la presión central? Las dimensiones dicen que es un número por G, M² y 1 ÷ R⁴.',
        'El instrumento lista la presión central del Sol modelo en pascales: busca esa fila.',
        'Divide la fila entre la unidad natural que da el paso.',
      ],
      worked:
        '1,2456 × 10¹⁶ ÷ 1,127 × 10¹⁵ = 11,05. El número es 1 ÷ (4π (n + 1) θ′₁²) para el politropo, que es 11,05 para n = 3, 0,119 para n = 0 y crece con n a medida que la estrella se condensa.',
      feedback: {
        close: 'Casi. Comprueba los exponentes al dividir.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: la presión es unas diez veces GM² ÷ R⁴.',
        off: 'Divide la presión central entre 1,127 × 10¹⁵ Pa.',
      },
    },
  },
};
