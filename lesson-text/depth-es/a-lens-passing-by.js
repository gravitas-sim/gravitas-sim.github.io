// Una lente que pasa, más a fondo: las palabras en español, paso a paso con ../a-lens-passing-by.js.
export default {
  steps: {
    'two-masses-one-crossing-time': {
      title: 'Dos masas, un tiempo de cruce',
      body: 'Deja fijas la distancia, la velocidad y el máximo acercamiento, y cambia solo la masa. Pasa dos masas que difieran en un factor dos como mínimo, toma el tiempo de cruce de cada una y usa tus dos lecturas para decir cómo depende el tiempo de cruce de la masa: escribe la potencia <em>n</em> en t<sub>E</sub> ∝ M<sup><em>n</em></sup>.',
      fields: [
        { label: 'Tiempo de cruce, primera masa' },
        { label: 'Tiempo de cruce, segunda masa' },
        {
          label: 'La potencia n en tE ∝ M^n',
          hint: 'a partir de tus dos lecturas',
          misconceptions: [
            {
              say: 'Una potencia de 1 doblaría el tiempo de cruce al doblar la masa. Revisa tus dos lecturas: ¿en qué factor cambió el tiempo cuando la masa cambió en un factor dado?',
            },
            {
              say: 'Una potencia negativa haría que una lente más pesada cruzara más deprisa. Compara tus dos lecturas: ¿qué lente tardó más?',
            },
          ],
        },
      ],
    },
    'the-peak-by-hand': {
      title: 'El máximo a mano',
      body: 'La amplificación de una lente puntual es A(u) = (u² + 2) ÷ (u √(u² + 4)). Toma u = 0,5, un paso a medio radio de Einstein.',
      prompt: 'La amplificación con u = 0,5',
      hints: ['u² + 2 = 2,25 y u² + 4 = 4,25.'],
      worked:
        'A = 2,25 ÷ (0,5 × √4,25) = 2,25 ÷ (0,5 × 2,062) = 2,18. A un radio de Einstein sería 1,34 y a una décima es 10; el mismo número es la suma de las dos imágenes de una lente puntual con desplazamiento 0,5 en el plano de la lente.',
      feedback: {
        close: 'Casi. √4,25 es 2,062.',
        off: 'A = (0,25 + 2) ÷ (0,5 × √(0,25 + 4)).',
      },
    },
    'read-both-fits': {
      title: 'Dos ajustes al suceso sintético',
      body: 'Los puntos grises son otra vez el suceso sintético: una curva modelo con un 2 por ciento de ruido, hecha para esta investigación, así que la verdad existe aunque no se te dice. El instrumento lo ajusta dos veces con el ajustador del núcleo de inferencia. En un ajuste la mezcla se fija en ninguna, lo que supone que toda la luz es de la fuente; en el otro es libre. Toma el tiempo de cruce y el chi cuadrado por punto de cada uno.',
      fields: [
        { label: 'Mezcla libre: tiempo de cruce' },
        { label: 'Mezcla libre: chi cuadrado por punto' },
        { label: 'Sin mezcla: tiempo de cruce' },
        { label: 'Sin mezcla: chi cuadrado por punto' },
      ],
    },
    'which-fit-to-believe': {
      title: '¿Qué ajuste crees?',
      body: 'Tienes delante los dos ajustes, con el tiempo de cruce, su barra de error y el chi cuadrado por punto de cada uno. Decide qué tiempo de cruce comunicarías, y por qué.',
      prompt: '¿Qué ajuste crees?',
      options: [
        'El ajuste con mezcla libre: su chi cuadrado por punto es cercano a 1, así que describe los datos dentro del ruido, y su barra de error mayor admite la mezcla desconocida',
        'El ajuste sin mezcla: su barra de error es mucho menor, así que es el más preciso y el más fiable',
        'Cualquiera: los dos son ajustes a los mismos puntos, así que son igual de buenos',
        'Ninguno: una sola curva de luz no puede dar un tiempo de cruce',
      ],
      misconceptions: [
        {
          say: 'Una barra de error pequeña dice con qué firmeza fija el ruido la respuesta si el supuesto es correcto. Compara los dos chi cuadrados que tomaste: un ajuste que no describe los datos dentro del ruido tiene una barra de error que cubre solo el ruido, no el supuesto que hay detrás.',
        },
        {
          say: 'Los dos ajustes describen los mismos puntos de forma desigual: compara los chi cuadrados que tomaste, y lo que cada ajuste supone sobre la otra luz del píxel.',
        },
        {
          say: 'El tiempo de cruce es justo lo que una curva de luz sí fija. Lo que una sola curva deja abierto es la masa, la distancia y la velocidad por separado.',
        },
      ],
      hints: [
        'Compara los dos chi cuadrados con el valor 1 que significa que un ajuste coincide con los datos dentro del ruido.',
      ],
      because:
        'El ajuste sin mezcla supone que toda la luz es de la fuente. Halla un suceso más corto con una barra de error mucho menor, pero su chi cuadrado por punto es de unos 2, así que no describe los datos dentro del ruido: su pequeña barra de error cubre solo el ruido y no el supuesto equivocado. El ajuste libre describe los datos dentro del ruido y su barra de error mayor es la honesta.',
    },
    'the-truth-of-the-event': {
      title: 'De qué estaba hecho el suceso',
      body: 'El suceso sintético se hizo con un tiempo de cruce de <strong>25 días</strong>, un máximo acercamiento de 0,15 radios de Einstein y una parte de la fuente de 0,6. El ajuste libre dio 25,17 ± 0,65 días, que recupera el tiempo de cruce dentro de su barra de error. El ajuste sin mezcla dio 17,408 ± 0,064 días: unos ocho días de menos, una respuesta equivocada y segura de sí cuya pequeña barra de error cubre solo el ruido. Un suceso real no tiene una respuesta con la que comprobar, y por eso importan el chi cuadrado y el supuesto. Esto fue una curva modelo con ruido sintético, así que muestra cómo se comporta el ajuste cuando se conoce la verdad, no un resultado sobre ninguna estrella real.',
    },
    'what-would-settle-the-blend': {
      title: '¿Qué resolvería la mezcla?',
      body: 'Un suceso real no tiene una verdad con la que comparar. Piensa qué observación adicional diría cuánta de la luz del píxel es de la fuente.',
      prompt: '¿Qué observación adicional resolvería la mezcla, y por qué?',
      options: [
        'Una imagen suficientemente nítida para separar la fuente de sus vecinas, porque mide directamente la parte de la luz que es de la fuente',
        'La misma curva de luz desde otro telescopio con el mismo píxel mezclado, porque más datos siempre resuelven un supuesto',
        'Un ajuste con una barra de error menor, porque una barra de error pequeña significa que el supuesto es correcto',
        'Esperar al suceso siguiente, porque la mezcla cambia de un suceso a otro',
      ],
      misconceptions: [
        {
          say: 'Un segundo telescopio con el mismo píxel concurrido ve la misma luz mezclada, así que repite la misma ambigüedad. Hace falta una medida que separe la fuente de sus vecinas.',
        },
        {
          say: 'Una barra de error mide el ruido, no el supuesto. Viste un ajuste con una barra de error muy pequeña y una respuesta equivocada.',
        },
      ],
      hints: [
        'La mezcla es una afirmación sobre qué luz es de la fuente. ¿Qué observación mira la luz de la fuente por sí sola?',
      ],
      because:
        'La mezcla es cuánta de la luz base es de la fuente. Una curva sola no puede separarla del máximo acercamiento, pero una imagen con resolución suficiente para distinguir la fuente de sus vecinas mide directamente la luz de la fuente, lo que fija la mezcla y deja que el ajuste halle el tiempo de cruce.',
    },
  },
};
