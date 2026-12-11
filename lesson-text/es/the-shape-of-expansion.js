// La forma de la expansión - español, paso a paso con ../the-shape-of-expansion.js.
export default {
  title: 'La forma de la expansión',
  subtitle:
    'Hallar la densidad de materia de 1.829 supernovas, y lo que el ajuste puede y no puede decir',
  objectives: [
    'Decir de qué depende la curva del módulo de distancia frente al corrimiento al rojo, y predecir dónde queda un universo solo de materia frente a las supernovas',
    'Hallar la densidad de materia que mejor ajusta, y un intervalo para ella, con lecturas de chi cuadrado que tomas en valores propios, y compararlas con el ajuste del instrumento',
    'Decir por qué un ajuste con solo errores estadísticos da un intervalo demasiado estrecho',
    'Decir qué pueden determinar las supernovas, y qué no',
  ],
  steps: {
    'a-curve-through-the-diagram': {
      title: 'Una curva por el diagrama',
      body: `La curva cálida es un modelo: un universo plano de materia, con densidad Ω<sub>m</sub> como fracción de la densidad crítica, y una <strong>constante cosmológica</strong> que completa el resto. Su forma es la historia de la expansión. El modelo no tiene posición vertical libre: el instrumento lo desplaza con el único desfase que mejor ajusta, porque las supernovas solas no fijan la escala.
             \n\nLa segunda imagen resta un <strong>universo vacío y sin frenado</strong> de cada punto y de la curva, de modo que una recta plana en cero es lo que darían ni deceleración ni aceleración. Una supernova por encima de la recta es más débil de lo que dice ese universo, y una por debajo es más brillante. Los datos son las supernovas <strong>auténticas</strong> del Dark Energy Survey, con solo errores estadísticos.
             \n\nEn esta investigación hallarás qué densidad ajusta mejor probando valores tú mismo. El instrumento mantiene su propia respuesta fuera de la vista hasta que lo hayas hecho.`,
    },
    'predict-matter-only': {
      title: 'Un universo solo de materia',
      body: `Un universo solo de materia tiene Ω<sub>m</sub> = 1, y con solo materia la gravedad frena la expansión. En la imagen de residuos, una supernova por encima de la recta es más débil de lo que dice un universo vacío y una por debajo es más brillante. Por ahora la curva está en Ω<sub>m</sub> = 0,3. Todavía no la fijes en 1.`,
      prompt: 'La curva solo de materia quedará&hellip;',
      options: [
        'justo por las supernovas, porque la materia es todo lo que hay',
        'por debajo de las supernovas: las reales son más débiles de lo que predice un universo que frena',
        'por encima de las supernovas: las reales son más brillantes de lo que predice',
        'sobre la recta en cero, igual que el universo vacío',
      ],
      hints: [
        'Decide primero si un universo que frena da distancias más largas o más cortas que uno vacío, y luego qué hace eso con lo brillante que parece una supernova.',
      ],
      because:
        'La curva queda por debajo de las supernovas. La deceleración acorta las distancias, así que un universo solo de materia predice supernovas más brillantes que las reales, que son más débiles. El paso siguiente pone cifra a lo mal que ajusta.',
    },
    'matter-only-fit': {
      title: 'Lo mal que ajusta solo la materia',
      body: `Pon <strong>Densidad de materia, Ωm (plano)</strong> en <strong>1</strong> y mira dónde queda la curva frente a las supernovas. Luego toma el <strong>chi cuadrado de la curva elegida</strong>. No tendrás con qué compararlo hasta que hayas hallado el mejor ajuste, dos pasos más adelante; guárdalo.`,
      fields: [{ label: 'Chi cuadrado de la curva con Ωm = 1' }],
    },
    'scan-for-the-best-fit': {
      title: 'Halla la mejor densidad de materia',
      body: `Halla con tus propias lecturas la densidad con la que la curva ajusta mejor. Pon <strong>Densidad de materia, Ωm (plano)</strong> en un valor de tu elección, toma el <strong>chi cuadrado de la curva elegida</strong>, y hazlo en cinco valores, uno por uno. Un chi cuadrado menor es un ajuste mejor. Elige dónde mirar: sabrás que has pasado el mejor valor cuando las lecturas a ambos lados de tu más baja sean más altas. Deja los otros dos controles donde están. El instrumento no muestra su propio mejor ajuste en este paso.
             \n\nLuego da <strong>tu mejor Ωm</strong> y el intervalo de Ωm en el que el chi cuadrado se mantiene a menos de 1 de tu más bajo, hasta donde tus lecturas te dejen decirlo.`,
      fields: [
        { label: 'Chi cuadrado, primera lectura' },
        { label: 'Chi cuadrado, segunda lectura' },
        { label: 'Chi cuadrado, tercera lectura' },
        { label: 'Chi cuadrado, cuarta lectura' },
        { label: 'Chi cuadrado, quinta lectura' },
        { label: 'Tu mejor Ωm' },
        { label: 'Ωm más bajo a menos de 1 de tu chi cuadrado más bajo' },
        { label: 'Ωm más alto a menos de 1 de tu chi cuadrado más bajo' },
      ],
    },
    'compare-with-the-printed-fit': {
      title: 'Tu mejor valor frente al del instrumento',
      body: `El instrumento muestra ahora su propio ajuste, con un intervalo del 68 %. Toma la <strong>densidad de materia de mejor ajuste</strong> que muestra, y escribe a su lado tu mejor valor del paso anterior.`,
      fields: [
        { label: 'Ωm de mejor ajuste, mostrado por el instrumento' },
        { label: 'Tu mejor Ωm, de tu recorrido' },
      ],
    },
    'the-usual-value': {
      title: 'Frente a 0,30',
      body: `Muchos libros usan Ω<sub>m</sub> = 0,3. Fíjalo en <strong>0,30</strong> y toma cuánto está el <strong>chi cuadrado de la curva</strong> <strong>por encima del mejor ajuste</strong>.`,
      fields: [{ label: 'Por encima del mejor ajuste' }],
    },
    'what-the-interval-leaves-out': {
      title: '¿Está descartado 0,30?',
      body: `Por los errores del instrumento, Ω<sub>m</sub> = 0,30 está a 5,6 desviaciones típicas del mejor ajuste. El análisis publicado de esta muestra, con el presupuesto completo de errores del sondeo, da 0,352 ± 0,017 (DES Collaboration 2024).`,
      prompt: '¿Qué explica un intervalo más estrecho que el publicado?',
      options: [
        'Los errores del instrumento son solo los estadísticos de las supernovas; los errores que comparten todas, como la calibración, las correcciones y la selección del sondeo, quedan fuera y ensanchan el intervalo verdadero',
        'El valor publicado es sencillamente erróneo',
        'Una muestra mayor da siempre un intervalo más ancho',
        'El intervalo es la dispersión de los puntos, que es grande',
      ],
      misconceptions: [
        {
          say: 'El intervalo publicado responde una pregunta más difícil, con errores que este ajuste deja fuera. Es más ancho porque es más honesto, no porque sea otra medición.',
        },
        {
          say: 'Más datos estrechan el intervalo estadístico. No pueden estrechar la parte del error que todos los puntos comparten.',
        },
      ],
      hints: [
        'Pregunta qué errores mueven todas las supernovas a la vez, y si un ajuste a la dispersión de los puntos puede verlos.',
      ],
      because:
        'El intervalo sale de los errores propios de los puntos, que bajan con el número de supernovas. Los errores comunes a todas no bajan y no están en la tabla que lee el instrumento. El valor publicado, 0,352 ± 0,017, está a menos de 0,01 de este ajuste, y su intervalo es unas 1,5 veces más ancho.',
    },
    'predict-the-best-density-with-a-shift': {
      title: '¿Mueve la calibración la mejor densidad?',
      body: `El control <strong>Error en la magnitud absoluta de las supernovas</strong> representa cualquier cambio de calibración: desplaza todas las supernovas la misma cantidad. Has hallado la densidad de materia que mejor ajusta con él en cero. Supón que lo desplazas 0,15 magnitudes y buscas otra vez la mejor densidad. Todavía no lo cambies.`,
      prompt: 'El Ωm con el que el chi cuadrado es más bajo será&hellip;',
      options: [
        'menor que antes, porque ahora las supernovas parecen más débiles',
        'mayor que antes, porque ahora las supernovas parecen más débiles',
        'el mismo que antes',
        'no estará definido, porque la curva ya no ajusta',
      ],
      hints: [
        'El ajuste ya tiene un desfase vertical libre. Pregunta qué hace un desplazamiento común a todas las supernovas con una curva que puede subir o bajar libremente.',
      ],
      because:
        'El mejor Ωm es el mismo. Un desplazamiento común a todas las supernovas es un desfase vertical de todos los módulos, y el ajuste ya resuelve un desfase vertical libre, así que el segundo se absorbe y la forma de la curva es lo que decide. El paso siguiente vuelve a buscar el chi cuadrado más bajo, con el desplazamiento puesto.',
    },
    'scan-at-a-shift': {
      title: 'Busca la mejor densidad con el desplazamiento puesto',
      body: `Pon <strong>Error en la magnitud absoluta de las supernovas</strong> en un desplazamiento de tu elección, a al menos 0,05 magnitudes de cero, y déjalo ahí. Toma el <strong>chi cuadrado de la curva elegida</strong> en tres valores de <strong>Densidad de materia, Ωm (plano)</strong> de tu elección: uno en el mejor que hallaste, uno por debajo y uno por encima. Compáralos con las lecturas que tomaste en tu recorrido en los mismos valores.`,
      fields: [
        { label: 'Chi cuadrado, primer valor de Ωm' },
        { label: 'Chi cuadrado, segundo valor de Ωm' },
        { label: 'Chi cuadrado, tercer valor de Ωm' },
      ],
    },
    'why-the-minimum-stays': {
      title: 'Por qué se quedó la mejor densidad',
      body: `Con el desplazamiento puesto, el chi cuadrado en cada Ωm fue el que leíste sin desplazamiento, y el más bajo estuvo en el mismo sitio. La constante de Hubble que implica el instrumento sí cambió: está en la lectura.`,
      prompt: '¿Por qué no movió el desplazamiento el mejor Ωm?',
      options: [
        'Un desplazamiento común a todas las supernovas es un desfase vertical de todos los módulos, y el ajuste resuelve un desfase vertical libre, así que lo absorbe; solo un cambio en la forma de la curva puede mover el mejor Ωm',
        'El desplazamiento era demasiado pequeño: uno mayor movería el mejor Ωm',
        'Ωm y la calibración son la misma magnitud, así que un desplazamiento de una ya es un desplazamiento de la otra',
        'El instrumento no aplicó el desplazamiento al chi cuadrado',
      ],
      misconceptions: [
        {
          say: 'Cualquier desplazamiento común a todas las supernovas se absorbe, pequeño o grande, dentro del intervalo que ofrece el control. Prueba con uno mayor y vuelve a leer el chi cuadrado en tus tres valores.',
        },
        {
          say: 'Son cosas distintas: Ωm cambia la forma de la curva y la calibración solo cambia su posición vertical. Por eso una mueve el chi cuadrado y la otra no.',
        },
        {
          say: 'El desplazamiento se aplicó: la constante de Hubble que implica el instrumento se movió con él. Lo que el chi cuadrado no puede ver es un desplazamiento para el que el ajuste ya tiene un desfase libre.',
        },
      ],
      hints: [
        'Pregunta qué puede hacer un desfase vertical, igual para todas las supernovas, con la forma de la curva.',
      ],
      because:
        'Las supernovas fijan la forma de la curva, que es Ωm, y la forma no cambia cuando todos los módulos se mueven juntos. El desfase libre del ajuste absorbe el desplazamiento, así que el chi cuadrado y el mejor Ωm se quedan donde están y solo se mueve la constante de Hubble que implica el desplazamiento. Qué mueve un desplazamiento, y cuánto, es trabajo de Candelas estándar.',
    },
    'what-you-worked-out': {
      title: 'Lo que has deducido',
      body: `Predijiste dónde caería la materia sola frente a las supernovas, y pusiste cifra a lo mal que ajusta. Luego hallaste con tus propias lecturas la densidad que mejor ajusta, y el ajuste del instrumento, Ω<sub>m</sub> = 0,361 (0,349 a 0,372), es con el que comparar el tuyo: el resto, en este modelo, una constante cosmológica. Las supernovas son más débiles de lo que predice un universo que frena, así que la expansión se ha ido acelerando. Un desplazamiento de la calibración, que también probaste, no movió la mejor densidad: lo que las supernovas no pueden dar es la escala, H<sub>0</sub>, que cualquier desfase oculta.
             \n\nSe supone aquí: un universo plano, una densidad constante de energía oscura (w = −1), sin radiación y sin curvatura del modelo salvo el universo vacío de la imagen de residuos, y solo errores estadísticos. Otra suposición, por ejemplo un universo curvo, desplaza la densidad y da otro intervalo; los datos solos no eligen entre ellas sin otras medidas.`,
    },
  },
};

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/the-shape-of-expansion.js')]),
    () => {}
  );
