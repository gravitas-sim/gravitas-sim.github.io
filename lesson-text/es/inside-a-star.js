// Dentro de una estrella - español, paso a paso con ../inside-a-star.js.
export default {
  title: 'Dentro de una estrella',
  subtitle:
    'Equilibrio hidrostático, un politropo y por qué el centro es caliente',
  objectives: [
    'Decir qué sostiene a una estrella y escribir el equilibrio que fija su estructura',
    'Leer la densidad y la temperatura centrales de una estrella modelada como politropo y decir cuán concentrada está',
    'Explicar por qué el centro de una estrella es caliente solo por su peso, y cómo escala la temperatura con la masa y el radio',
    'Decir qué deja fuera un politropo y qué estrellas reales describe',
  ],
  steps: {
    'weight-and-pressure': {
      title: 'Peso y presión',
      body: `Una estrella es una bola de gas que no se desploma ni estalla, así que a cada profundidad la presión que empuja hacia fuera debe equilibrar el peso del gas que hay encima. Ese equilibrio es el <strong>equilibrio hidrostático</strong>: <strong>dP/dr = −G m ρ ÷ r²</strong>, donde <em>m</em> es la masa dentro del radio <em>r</em> y ρ la densidad allí.
             \n\nLa ecuación sola no da una estrella: necesita una regla de cómo depende la presión de la densidad. Un <strong>politropo</strong> toma <em>P = K ρ<sup>1 + 1/n</sup></em>, y el equilibrio tiene entonces una única solución para cada <em>n</em>, la ecuación de Lane-Emden. El instrumento la dibuja, del centro a la izquierda a la superficie a la derecha. Es un <strong>modelo</strong>: una forma sin ninguna fuente de energía.`,
    },
    'predict-the-center': {
      title: '¿Cuán denso es el centro?',
      body: `La densidad media del Sol es 1,4 gramos por centímetro cúbico, algo más que el agua. El instrumento muestra el Sol como un politropo con <em>n</em> = 3, que pone más masa hacia el centro. Todavía no leas el instrumento.`,
      prompt: 'La densidad en el centro será&hellip;',
      options: [
        'casi la misma, 1,4 g/cm³',
        'unas cinco veces la media, 7 g/cm³',
        'unas cincuenta veces la media, 70 g/cm³',
        'unas cinco mil veces la media, 7.000 g/cm³',
      ],
      hints: [
        'El agua es 1 g/cm³ y el plomo 11 g/cm³: un gas comprimido por el peso de toda una estrella es mucho más denso que ambos.',
      ],
      because:
        'Unas cincuenta veces la media. El politropo n = 3 tiene una densidad central de unas cincuenta veces la media, varias veces la del plomo. El paso siguiente la lee.',
    },
    'the-suns-center': {
      title: 'El centro del Sol, como politropo',
      body: `Con <em>n</em> = 3, una masa solar y un radio solar, lee la <strong>densidad central</strong> y la <strong>temperatura central</strong>. El instrumento da la temperatura en kelvin y otra vez en millones de kelvin, la unidad que se pide aquí.
             \n\nPulsa <strong>Tomar la lectura</strong> junto a un campo para copiar la fila en él, o escribe tú el número.`,
      fields: [
        { label: 'Densidad central' },
        { label: 'Temperatura central, millones de K' },
      ],
    },
    'half-the-mass': {
      title: 'Dónde está la masa',
      body: `Con <em>n</em> = 3, una masa solar y un radio solar, el punto de la curva gris marca el radio que contiene la mitad de la masa de la estrella. Léelo, como fracción del radio de la estrella, y lee cuántas veces es más denso el centro que la media.`,
      fields: [
        { label: 'Radio que contiene la mitad de la masa' },
        { label: 'Densidad central ÷ densidad media' },
      ],
    },
    'predict-the-center-temperature': {
      title: '¿Qué centro es más caliente?',
      body: `Has leído el centro del Sol. Otras dos estrellas se modelan igual (<em>n</em> = 3) y cada una difiere del Sol en una sola cosa: una tiene <strong>el doble de masa en el mismo radio</strong>, la otra tiene <strong>la misma masa comprimida a la mitad del radio</strong>. Todavía no muevas el instrumento.`,
      prompt: 'Comparados con el centro del Sol, los dos centros serán&hellip;',
      options: [
        'la estrella con el doble de masa es la más caliente, y reducir el radio a la mitad cambia la temperatura mucho menos',
        'la estrella comprimida a la mitad del radio es la más caliente, y duplicar la masa cambia la temperatura mucho menos',
        'igual de calientes, ambos unas dos veces el del Sol',
        'igual de calientes, ambos unas cuatro veces el del Sol',
      ],
      hints: [
        'Pregúntate qué hace cada cambio al peso que presiona el centro, y qué hace a lo lejos que está ese peso del centro.',
      ],
      because:
        'Igual de calientes, unas dos veces el del Sol: los dos centros marcan lo mismo. Más masa significa más peso que sostener, y un radio menor acerca ese peso al centro, y la temperatura responde a los dos en la misma proporción. El paso siguiente te deja mover uno cada vez y verlo por ti mismo.',
    },
    'choose-the-settings': {
      title: 'Cuatro ajustes a tu elección',
      body: `Mantén <em>n</em> = 3 y elige <strong>cuatro ajustes</strong> de la masa y el radio. Cada ajuste debe diferir del anterior en <strong>uno solo</strong> de los dos: mueve la masa y deja el radio, o mueve el radio y deja la masa. Mueve los dos en algún punto de tus cuatro, y reparte cada uno en un factor de dos o más.
             \n\nPara cada ajuste, escribe la masa y el radio que pusiste y pulsa <strong>Tomar la lectura</strong> junto a la temperatura para copiar la fila <em>Temperatura central, en millones de kelvin</em>.`,
      fields: [
        { label: 'Masa 1' },
        { label: 'Radio 1' },
        { label: 'Temperatura central 1, millones de K' },
        { label: 'Masa 2' },
        { label: 'Radio 2' },
        { label: 'Temperatura central 2, millones de K' },
        { label: 'Masa 3' },
        { label: 'Radio 3' },
        { label: 'Temperatura central 3, millones de K' },
        { label: 'Masa 4' },
        { label: 'Radio 4' },
        { label: 'Temperatura central 4, millones de K' },
      ],
    },
    'state-the-law': {
      title: 'Cómo sigue la temperatura del centro a la masa y al radio',
      body: `Mira las filas donde solo se movió la masa, y luego las filas donde solo se movió el radio. Si la temperatura central sigue <em>T</em> ∝ <em>M</em><sup><em>a</em></sup><em>R</em><sup><em>b</em></sup>, ¿cuáles son los dos exponentes <em>a</em> y <em>b</em>? Toma cada uno de tus propios pares de lecturas: el exponente es el logaritmo de la razón de las temperaturas dividido por el logaritmo de la razón de las masas (o de los radios).`,
      fields: [
        { label: 'Exponente de la masa, a' },
        { label: 'Exponente del radio, b' },
      ],
    },
    'what-you-predicted-and-found': {
      title: 'Tu predicción y tus cuatro lecturas',
      body: `Debajo están tu predicción y las cuatro temperaturas que leíste.`,
      compare:
        'Pon tu predicción junto a las lecturas: la estrella con el doble de masa y la estrella con la mitad del radio siguen la misma ley, T ∝ M ÷ R, así que cada una duplica la temperatura.',
    },
    'why-the-center-is-hot': {
      title: 'Por qué el centro es caliente',
      body: `Nada en el modelo produce energía, y aun así tus cuatro lecturas siguen una ley de la masa y el radio. La temperatura sale del equilibrio entre peso y presión, para un gas de iones y electrones cuya presión es ρkT ÷ (μm). Di qué te dice esa ley sobre de dónde viene el calor del centro.`,
      prompt: '¿Qué afirmación explica el centro caliente?',
      options: [
        'El centro es caliente porque la fusión nuclear lo calienta',
        'Hay que sostener el peso de las capas de encima, así que la presión allí es enorme, y para un gas denso tanta presión significa una temperatura muy alta',
        'El calor fluye hacia dentro desde la superficie, más fría, y se acumula',
        'El centro es caliente porque está lejos del frío del espacio',
      ],
      misconceptions: [
        {
          say: 'La fusión necesita el calor, no al revés: empieza solo porque el centro ya está así de caliente. Aquí el modelo no tiene fusión y la temperatura es la misma.',
        },
      ],
      hints: [
        '¿Qué cambiaste en cada uno de tus cuatro ajustes, y cambiaste alguna vez algo que produzca energía?',
        'El modelo no tiene fuente de energía. ¿Qué queda que pueda fijar la temperatura?',
      ],
      because:
        'El peso fija la presión (millones de veces la atmosférica en el centro del Sol), y la ley de los gases fija qué temperatura necesita un gas de esa densidad para suministrarla. La fusión es posible porque el centro es caliente, y repone la energía que la estrella radia, pero no fija la estructura.',
    },
    'a-red-dwarf': {
      title: 'Una enana roja tiene otra forma',
      body: `El instrumento se ha puesto por ti en una enana roja como <em>n</em> = 3/2: 0,2 masas solares en 0,22 radios solares. Una estrella convectiva de arriba abajo está menos condensada en el centro. Lee la temperatura central (en millones de kelvin) y cuántas veces es más denso el centro que la media.`,
      fields: [
        { label: 'Temperatura central, millones de K' },
        { label: 'Densidad central ÷ densidad media' },
      ],
    },
    'no-concentration': {
      title: 'El límite sin concentración',
      body: `El instrumento se ha puesto por ti en una bola uniforme, <em>n</em> = 0: la misma densidad en todo su interior. Lee la densidad central dividida por la densidad media y el radio que contiene la mitad de la masa. Una bola uniforme tiene la mitad de su masa dentro del radio cuyo volumen es la mitad del de la estrella.`,
      fields: [
        { label: 'Densidad central ÷ densidad media' },
        { label: 'Radio que contiene la mitad de la masa' },
      ],
    },
    'what-you-worked-out': {
      title: 'Lo que has deducido',
      body: `Una estrella se sostiene por la presión contra su propio peso, y un politropo es la forma que toma ese equilibrio cuando la presión sigue a la densidad como una potencia. Para el Sol esa forma tiene un centro unas cincuenta veces más denso que la media y de unos doce millones de kelvin, que sale solo del peso y, en las lecturas que tomaste, crece como la masa entre el radio. El modelo deja fuera de dónde viene la energía, cómo sale (opacidad y convección) y la presión de radiación que importa por encima de unas diez masas solares, así que describe formas, no estrellas. La investigación siguiente pregunta hasta dónde llega una escala simple de esas ideas en toda la secuencia principal.`,
    },
  },
};

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/inside-a-star.js')]),
    () => {}
  );
