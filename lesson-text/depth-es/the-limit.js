// El límite, más a fondo: las palabras en español, paso a paso con ../the-limit.js.
export default {
  steps: {
    'the-mean-density-by-hand': {
      title: 'La densidad media a mano',
      body: 'La enana típica tiene una masa de 0,597 masas solares (1 masa solar = 1,989 × 10<sup>30</sup> kg) y un radio de 8.864 km. La densidad media es la masa ÷ (4/3 π R³); este paso es aritmética con dos lecturas que ya tienes. Dala en unidades de 10<sup>5</sup> g/cm³ (1 g/cm³ son 1.000 kg/m³); el instrumento indica el mismo número.',
      prompt:
        'La densidad media de la enana blanca típica, en unidades de 10⁵ g/cm³',
      hints: [
        'Masa: 1,188 × 10³⁰ kg. Volumen: 4,19 × (8,864 × 10⁶ m)³ = 2,92 × 10²¹ m³.',
      ],
      worked:
        '1,188 × 10³⁰ ÷ 2,918 × 10²¹ = 4,07 × 10⁸ kg/m³, que son 4,07 × 10⁵ g/cm³: unas 290.000 veces la densidad media del Sol, 1,41 g/cm³. Una cucharadita pesaría unas dos toneladas.',
      feedback: {
        close: 'Casi. Comprueba el cubo del radio y la conversión de unidades.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: convierte el radio a metros antes de elevar al cubo, y los kg/m³ a g/cm³ al final.',
        off: 'ρ = M ÷ (4/3 π R³) con R en metros, y luego divide entre 1.000 y entre 10⁵.',
      },
    },
    'the-ninety-nine-percent-density': {
      title: 'La menor densidad que llega a un uno por ciento',
      body: 'La masa sube hacia el límite pero nunca lo alcanza, así que “alcanzarlo” necesita un umbral. Halla la <strong>menor</strong> densidad central, en los pasos del deslizador de una décima de potencia de diez, a la que la masa del modelo es al menos el 99 por ciento de la masa límite para dos nucleones por electrón. Usa la fila <em>Masa dividida por el límite</em>. Escribe la potencia de diez de la densidad en la que te quedaste y la fracción que leíste allí.',
      fields: [
        { label: 'Densidad central, log₁₀ de g/cm³' },
        { label: 'Masa dividida por el límite' },
      ],
    },
  },
};
