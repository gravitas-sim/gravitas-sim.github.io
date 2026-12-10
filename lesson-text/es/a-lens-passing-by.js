// Una lente que pasa - español, paso a paso con ../a-lens-passing-by.js.
export default {
  title: 'Una lente que pasa',
  subtitle:
    'Curvas de luz de microlente, y lo que una sola curva no puede decirte',
  objectives: [
    'Decir por qué una estrella se aviva y se apaga cuando una lente pasa por delante, y leer el máximo y la duración del suceso',
    'Hallar el tiempo de cruce a partir de una masa, una distancia y una velocidad',
    'Decir por qué una curva de luz fija el tiempo de cruce pero no la masa, la distancia y la velocidad por separado',
    'Decir qué hacen a una curva de luz la mezcla de luz y el tamaño finito de la fuente',
    'Decir qué puede y qué no puede recuperar el ajuste de un suceso de aspecto real',
  ],
  steps: {
    'a-star-brightens': {
      title: 'Una estrella se aviva y se apaga',
      body: `Cuando una lente pasa casi por delante de una estrella, las dos imágenes están demasiado juntas para resolverse (a un milisegundo de arco), pero juntas llevan más luz que la estrella sola. La estrella se <strong>aviva</strong> y vuelve a apagarse cuando la lente sigue su camino, durante días o semanas.
             \n\nLa pregunta de esta investigación es qué puede decirte una sola curva de luz sobre la lente que la hizo. El instrumento dibuja la curva: el flujo sobre su nivel base tranquilo frente al tiempo. Depende de lo cerca que sea el paso (<em>u</em><sub>0</sub>, en radios de Einstein) y del <strong>tiempo de cruce</strong> t<sub>E</sub> que tarda la lente en recorrer un radio de Einstein, que a su vez depende de la masa, la distancia y la velocidad de la lente. Predecirás un máximo, lo leerás, hallarás lentes que hacen la misma curva y decidirás hasta dónde fiarte de un ajuste. Es un <strong>modelo</strong>: una lente puntual que se mueve en línea recta junto a una estrella.`,
    },
    'predict-the-peak': {
      title: '¿Cuánto brilla?',
      body: `La curva que ves es la de una lente que pasa junto a la estrella a 0,5 radios de Einstein, y las filas que dan el máximo están ocultas. Piensa ahora en un paso a <strong>0,1</strong> radios de Einstein, cinco veces más cerca. Todavía no cambies el instrumento.`,
      prompt: 'En el máximo acercamiento la estrella será unas&hellip;',
      options: [
        'diez veces más brillante',
        'dos veces más brillante',
        'cien veces más brillante',
        'solo unos pocos por ciento más brillante',
      ],
      misconceptions: [
        {
          say: 'La curva en pantalla ya llega a unas dos veces para un paso a 0,5. Un paso cinco veces más cercano tiene que hacer más que eso.',
        },
        {
          say: 'Un brillo cien veces mayor necesitaría un paso mucho más cercano que 0,1. Compara a qué distancia de la estrella pasa cada uno, en radios de Einstein.',
        },
      ],
      hints: [
        'Lee la altura de la curva en pantalla para el paso a 0,5 y pregúntate si un paso más cercano aviva más o menos la estrella.',
      ],
      because:
        'Unas diez veces. La amplificación de una lente puntual es (u² + 2) ÷ (u √(u² + 4)), que para u pequeño es casi 1 ÷ u: un paso a 0,1 radios de Einstein da 10.',
    },
    'the-peak': {
      title: 'El máximo',
      body: `Pon el máximo acercamiento en <strong>0,1</strong> radios de Einstein, dejando la masa, la distancia y la velocidad, y toma el flujo máximo sobre el nivel base.`,
      fields: [
        {
          label: 'Flujo máximo sobre el nivel base',
          misconceptions: [
            {
              say: 'Ese es el máximo del paso a 0,5 del que partiste. Pon primero el máximo acercamiento en 0,1 y luego toma el máximo.',
            },
          ],
        },
      ],
    },
    'how-long': {
      title: 'Cuánto dura',
      body: `Carga “Un suceso típico del bulbo”: una lente de 0,3 masas solares, a 6 kiloparsecs, que se mueve a 200 km/s a través de la línea de visión, delante de una estrella a 8 kiloparsecs. Toma el tiempo de cruce y cuánto tiempo la estrella brilla más de 1,34 veces su nivel base.`,
      fields: [
        { label: 'Tiempo de cruce tE' },
        { label: 'Más brillante que 1,34' },
      ],
    },
    'a-faster-lens': {
      title: 'El doble de velocidad',
      body: `Parte del suceso típico y sube la velocidad transversal de la lente a <strong>400 km/s</strong>, sin cambiar nada más. Toma el tiempo de cruce.`,
      fields: [{ label: 'Tiempo de cruce tE' }],
    },
    'three-lenses-one-curve': {
      title: 'Tres lentes, una curva',
      body: `Los puntos grises son un suceso sintético: una curva modelo con un 2 por ciento de ruido, hecha para esta investigación, así que la verdad existe aunque no se te dice. Halla una lente cuya curva coincida con los puntos. El instrumento puntúa tu curva frente a ellos como <em>chi cuadrado por punto</em>: cerca de 1 significa que el modelo coincide con los datos dentro del ruido. Cuenta una lente como que reproduce el suceso cuando esto sea <strong>1,3 o menos</strong>. Toma la puntuación de esa lente. Luego halla una segunda y una tercera lente, de masas distintas, que reproduzcan los mismos puntos, y toma sus puntuaciones. El máximo acercamiento y la parte de la luz que es de la fuente también te toca hallarlos a ti.`,
      fields: [
        { label: 'Primera lente: chi cuadrado por punto' },
        { label: 'Segunda lente: chi cuadrado por punto' },
        { label: 'Tercera lente: chi cuadrado por punto' },
      ],
    },
    'can-the-curve-weigh-the-lens': {
      title: '¿Puede la curva de luz pesar la lente?',
      body: `Acabas de poner tres lentes de masa distinta que hacen la misma curva. Úsalo.`,
      prompt: '¿Qué fija la forma de una curva de luz de microlente?',
      options: [
        'Solo el tiempo de cruce: una combinación de masa, distancia y velocidad, no cada una por separado',
        'La masa de la lente, sea cual sea su distancia',
        'La distancia a la lente, sea cual sea su masa',
        'La velocidad de la lente, y por tanto su masa',
      ],
      misconceptions: [
        {
          say: 'La curva depende de la masa solo mediante el tiempo de cruce, que depende también de la distancia y de la velocidad. Tus tres lentes tenían tres masas distintas e hicieron la misma curva.',
        },
      ],
      hints: ['¿Qué tenían en común tus tres lentes?'],
      because:
        'El tiempo de cruce y (con la distancia del paso y la mezcla) nada más. La forma depende de t_E = θ_E D_l ÷ v, un número para tres incógnitas, así que masa, distancia y velocidad son degeneradas. Romperlo requiere algo más: la luz de la lente, un paralaje desde un segundo observador o el tamaño finito de la fuente.',
    },
    'blended-light': {
      title: 'Luz de otras estrellas',
      body: `En un campo concurrido otras estrellas caen en el mismo píxel. Con el suceso típico (máximo acercamiento 0,1), pon “Parte de la luz que es de la fuente” en <strong>0,5</strong>: solo la mitad de la luz base es de la fuente. Toma el flujo máximo sobre el nivel base.`,
      fields: [{ label: 'Flujo máximo sobre el nivel base' }],
    },
    'when-the-star-has-a-size': {
      title: 'Cuando una estrella no es un punto',
      body: `Una estrella real tiene un radio, medido aquí en radios de Einstein. Pon el máximo acercamiento en <strong>0,05</strong> y deja el radio de la fuente en 0: una fuente puntual. Ahora sube el radio de la fuente paso a paso y mira el máximo. Decide a qué radio dejarías de llamar a la curva la de una fuente puntual, y anota ese radio y el máximo ahí.`,
      fields: [
        {
          label:
            'Radio de la fuente donde deja de parecer un punto (radios de Einstein)',
          hint: 'tu decisión',
        },
        { label: 'Flujo máximo sobre el nivel base ahí' },
      ],
    },
    'what-you-worked-out': {
      title: 'Lo que has deducido',
      body: `Preguntaste qué puede decirte una sola curva de luz sobre la lente. Una lente que pasa por delante de una estrella la aviva en (u² + 2) ÷ (u √(u² + 4)), 10 para un paso a una décima del radio de Einstein, durante un tiempo de cruce de semanas para una lente de masa estelar. Viste que tres lentes de masa distinta coinciden con los mismos puntos, así que la curva fija ese tiempo pero no la masa, la distancia y la velocidad que lo hicieron. La luz mezclada baja el máximo, y el tamaño de una estrella lo cambia cuando su radio es una fracción apreciable del máximo acercamiento. Los puntos eran sintéticos y las curvas un modelo. En la profundidad avanzada los ajustas y decides qué ajuste creer.`,
    },
  },
};
