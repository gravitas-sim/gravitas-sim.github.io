// La luz que se curva - español, paso a paso con ../bending-light.js.
export default {
  title: 'La luz que se curva',
  subtitle:
    'Cuánto desvía una masa un rayo de luz, y los 1,75 segundos de arco del Sol',
  objectives: [
    'Decir de qué depende la desviación de un rayo de luz: la masa de la lente y lo cerca que pasa el rayo',
    'Medir la desviación en el limbo del Sol, unos 1,75 segundos de arco, y decir con qué se comparó en 1919',
    'Escalar la desviación con la masa y el máximo acercamiento, y decir en qué sentido va cada uno',
    'Decir qué supone la fórmula de campo débil y hallar un caso en que no es fiable',
  ],
  steps: {
    'a-mass-turns-light': {
      title: 'Una masa desvía un rayo de luz',
      body: `La relatividad general dice que la masa curva el espacio, y un rayo de luz sigue la curva: al pasar junto a una masa, se desvía hacia ella. La pregunta de esta investigación es cuánto, y de qué depende la respuesta. \n\nEl instrumento modela un rayo de luz que pasa junto a una masa puntual. Dibuja la desviación frente al máximo acercamiento en ejes logarítmicos: la línea gris es el Sol, la de color es la masa que elijas y el punto es el rayo. Predecirás cómo cambia la desviación al mover el rayo o al cambiar la masa, y luego la medirás, y terminarás buscando dónde deja de ser cierto el modelo.`,
    },
    'the-suns-limb': {
      title: 'Luz que roza el Sol',
      body: `Un rayo que apenas roza el Sol pasa a un radio solar de su centro. Pon la masa de la lente en <strong>1</strong> masa solar y el máximo acercamiento en <strong>1</strong> radio solar, y toma la desviación que da el instrumento, en segundos de arco. Es el caso con el que se comparan los demás pasos.`,
      fields: [
        {
          label: 'Desviación',
          misconceptions: [
            {
              say: 'Esa es la fila de debajo, la mitad que el instrumento indica para una partícula newtoniana. Toma la fila de la desviación del propio rayo.',
            },
          ],
        },
      ],
    },
    'predict-the-far-ray': {
      title: 'Un rayo cien veces más lejos',
      body: `El punto muestra el rayo que roza el Sol. Imagina ahora un rayo que pasa junto al Sol a 100 radios solares. Aquí las líneas y los controles están ocultos, para que te comprometas antes de poder ver la respuesta.`,
      prompt: 'La desviación del rayo más lejano será&hellip;',
      options: [
        'cien veces menor',
        'diez veces menor',
        'la misma, porque es el mismo Sol',
        'cien veces mayor',
      ],
      misconceptions: [
        {
          say: 'El mismo Sol, pero otro rayo: el instrumento dibuja la desviación frente al máximo acercamiento, así que la distancia importa. Piensa en cómo cambia la atracción al alejarte de una masa.',
        },
      ],
      hints: [
        'Piensa en la atracción de una masa sobre un rayo que pasa: ¿más fuerte o más débil cuando el rayo está más lejos?',
      ],
      because:
        'Cien veces menor. La desviación es inversamente proporcional al máximo acercamiento, así que cien veces la distancia da 1/100 del ángulo. El paso siguiente la mide.',
    },
    'the-far-ray': {
      title: 'Mide el rayo lejano',
      body: `Deja la masa en 1 masa solar y lleva el rayo hasta <strong>100</strong> radios solares. Toma la desviación. Las líneas han vuelto, así que puedes ver dónde queda el punto sobre la línea del Sol.`,
      fields: [
        {
          label: 'Desviación',
          misconceptions: [
            {
              say: 'Eso es diez veces demasiado pequeño para un rayo a 100 radios solares. Revisa el máximo acercamiento que pusiste: cada paso de 0,5 en el control es un factor de unos tres.',
            },
            {
              say: 'Ese es el valor en el limbo. Lleva primero el máximo acercamiento a 100 radios solares y luego toma la lectura.',
            },
          ],
        },
      ],
    },
    'predict-ten-times-the-mass': {
      title: 'Una estrella diez veces más masiva',
      body: `Ahora deja el rayo en el limbo del Sol, a un radio solar, y cambia el Sol por una estrella de <strong>diez</strong> masas solares. Aquí los controles están ocultos, para que te comprometas antes de poder fijar la masa y leer la respuesta.`,
      prompt: 'La desviación del rayo será&hellip;',
      options: [
        'diez veces mayor',
        'unas tres veces mayor',
        'la misma, porque el rayo pasa a la misma distancia',
        'diez veces menor',
      ],
      misconceptions: [
        {
          say: 'Los dos últimos pasos cambiaron la distancia. Este cambia la lente: una estrella más pesada atrae más al rayo a la misma distancia, así que pregunta cuánto más.',
        },
        {
          say: 'Una raíz cuadrada aparece en algunos resultados de lentes (el radio de Einstein), pero este modelo desvía el rayo en una cantidad que es un múltiplo directo de la masa. Mídelo para ver cuál es.',
        },
      ],
      hints: [
        'Compara la estrella más pesada con el Sol: ¿cuántas masas solares tiran del rayo?',
      ],
      because:
        'Diez veces mayor: la desviación es proporcional a la masa. Los pasos siguientes la miden y luego la ponen junto a lo que hallaste para la distancia.',
    },
    'ten-times-the-mass': {
      title: 'Diez veces la masa',
      body: `Ve a una estrella de <strong>10</strong> masas solares con el rayo en el limbo, a <strong>1</strong> radio solar. Toma la desviación y el radio de Schwarzschild, 2GM/c², el tamaño que tendría una masa así como agujero negro.`,
      fields: [{ label: 'Desviación' }, { label: 'Radio de Schwarzschild' }],
    },
    'what-the-bending-depends-on': {
      title: 'De qué depende la desviación',
      compare:
        'Diez veces la masa a la misma distancia desvió el rayo diez veces más, y cien veces la distancia con la misma masa lo desvió cien veces menos. Juntas, esa es la regla del modelo, 4GM ÷ (c²b).',
      body: `Tus dos comparaciones encajan en una sola regla. Para un rayo que pasa junto a una masa puntual <em>M</em> con un máximo acercamiento <em>b</em>, muy fuera del radio de Schwarzschild de la propia masa, el ángulo es <strong>4GM ÷ (c²b)</strong>: en proporción a la masa e inversamente al máximo acercamiento. Una partícula de materia que se moviera a la velocidad de la luz, con la gravedad de Newton, se desviaría la mitad. El instrumento la indica en su fila newtoniana. \n\nLo que fijaste fueron la masa y el máximo acercamiento. Lo que observaste y tomaste fue la desviación. Lo que añade la regla es una inferencia: vale en los ajustes que no probaste.`,
    },
    'what-1919-showed': {
      title: 'Lo que decidió el eclipse de 1919',
      body: `Para un rayo que roza el Sol, el instrumento da la desviación que tomaste al principio y, debajo, la mitad newtoniana. Dos expediciones fotografiaron estrellas cerca del Sol durante el eclipse del 29 de mayo de 1919, y Dyson, Eddington y Davidson (1920) publicaron 1,98 ± 0,12 segundos de arco con el telescopio de 4 pulgadas en Sobral y 1,61 ± 0,30 en Príncipe, donde cada ± es un error probable (un error al azar es igual de probable que sea mayor o menor). Las nubes estropearon las placas de Príncipe, así que ese resultado pesa mucho menos; una tercera serie, la del telescopio astrográfico de Sobral, salió desenfocada, dio 0,93 y se le concedió poco peso. Pon los dos resultados junto a tu lectura y su mitad newtoniana.`,
      prompt: '¿Qué afirmación apoyan las mediciones?',
      options: [
        'La desviación está cerca del valor que tomaste, y la mitad newtoniana queda descartada',
        'La desviación está cerca de la mitad newtoniana, como dijo Newton',
        'No hay desviación: las estrellas no se movieron',
        'Los dos sitios discrepan tanto que no se puede decir nada',
      ],
      misconceptions: [
        {
          say: 'Los dos resultados están lejos de la mitad newtoniana: el de Sobral está a unos nueve errores probables por encima y el de Príncipe a unos dos y medio. Rodean el valor que tomaste.',
        },
        {
          say: 'La gravedad de Newton también desvía la luz, la mitad, así que “ninguna desviación” no era lo que decía ninguna de las dos teorías. El valor de Newton no es cero, y ninguna medición está cerca de cero.',
        },
      ],
      hints: [
        'Compara cada resultado con tu lectura y con su mitad newtoniana, en unidades del error probable del propio resultado.',
      ],
      because:
        'Los resultados que se conservaron favorecen la relatividad general, el valor completo, frente a la mitad newtoniana: el de Sobral por unos nueve errores probables, y es el que aporta la mayor parte de la evidencia, y el de Príncipe por unos dos y medio, que por sí solo sería menos decisivo. El resultado fue noticia porque podía haber salido al revés.',
    },
    'where-the-formula-fails': {
      title: '¿A qué distancia pasa el rayo?',
      body: `Carga “Un agujero negro de 100 millones de Soles”. Toma a cuántos radios de Schwarzschild del centro pasa el rayo. La fórmula supone que el rayo pasa muy fuera del radio de Schwarzschild, y el instrumento dice en su gráfica y en su nota dónde deja de ser así.`,
      fields: [{ label: 'Máximo acercamiento en radios de Schwarzschild' }],
    },
    'trust-the-formula': {
      title: '¿Te fías de la fórmula aquí?',
      body: `La fórmula del instrumento, 4GM ÷ (c²b), da un ángulo grande para este rayo: con el límite de campo débil oculto, lee la fila de la desviación. Decide qué pensar de ella.`,
      prompt: '¿Qué puedes decir de la desviación que da aquí la fórmula?',
      options: [
        'Que no hay que fiarse: el rayo pasa a menos de diez radios de Schwarzschild, donde falla el supuesto de la fórmula y la relatividad general da otra respuesta',
        'Que hay que fiarse: es la misma fórmula que coincidió con el eclipse de 1919',
        'Que hay que fiarse, pero solo con un factor dos de margen',
        'Que es exacta, porque un agujero negro es una masa puntual',
      ],
      misconceptions: [
        {
          say: 'La fórmula coincidió en 1919 porque el limbo del Sol está a cientos de miles de radios de Schwarzschild. Una fórmula puede ser correcta en un régimen y errónea en otro: mira la razón que anotaste.',
        },
        {
          say: 'La fórmula supone un campo débil además de una masa puntual. Un agujero negro es una masa puntual, pero aquí el rayo pasa cerca de él, donde el campo es fuerte.',
        },
      ],
      hints: [
        'Compara la razón que anotaste con el límite que el instrumento marca en su gráfica.',
      ],
      because:
        'El rayo pasa a unos 2,4 radios de Schwarzschild, dentro de los diez que el instrumento marca como límite de campo débil. La fórmula sigue dando un número, pero está fuera del rango para el que se deduce, así que el número no es la desviación: un rayo real tan cerca se desvía otra cantidad, mayor, o es capturado. El modelo lo dice en su última fila.',
    },
    'what-you-worked-out': {
      title: 'Lo que has deducido',
      body: `Preguntaste de qué depende la desviación de un rayo. Predijiste y mediste dos dependencias: cien veces la distancia da una centésima de la desviación, y diez veces la masa da diez veces. Juntas son la regla del modelo, 4GM ÷ (c²b): 1,75 segundos de arco en el limbo del Sol, el doble del valor newtoniano, que el eclipse de 1919 favoreció.\n\nLa regla es de campo débil, y el instrumento marca diez radios de Schwarzschild como su límite: viste que para un rayo en el borde de un agujero negro no es fiable. Cuando lente, fuente y observador se alinean, una desviación así hace anillos, y la investigación siguiente los hace.`,
    },
  },
};
