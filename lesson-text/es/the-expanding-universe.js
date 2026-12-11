// El universo en expansión - español, paso a paso con ../the-expanding-universe.js.
export default {
  title: 'El universo en expansión',
  subtitle:
    'La recta de Hubble de 1929, y cómo cambia su pendiente con el alcance que tomes',
  objectives: [
    'Ajustar una recta por el origen a la velocidad frente a la distancia y leer su pendiente como la constante de Hubble',
    'Decir por qué la pendiente del propio Hubble era unas seis veces demasiado grande, y de qué depende una pendiente',
    'Recorrer el alcance de una muestra de supernovas y mostrar que la pendiente cambia con lo lejos que llega la muestra, y decir luego qué alcance citarías para un único número llamado constante de Hubble',
    'Decir qué describe bien una recta, y dónde deja de describir a las supernovas',
  ],
  steps: {
    'a-line-through-the-origin': {
      title: 'Una recta por el origen',
      body: `En 1929 Edwin Hubble representó la velocidad a la que se alejan de nosotros 24 nebulosas frente a sus distancias, y los puntos caían cerca de una recta por el origen: una galaxia al doble de distancia va al doble de velocidad. La pendiente de esa recta, en kilómetros por segundo por cada megapársec, es la <strong>constante de Hubble</strong>, H<sub>0</sub>.
             \n\nEl instrumento se abre con una muestra moderna: las supernovas de tipo Ia <strong>auténticas</strong> del Dark Energy Survey, cada una con una velocidad por su corrimiento al rojo y una distancia por su brillo. La recta cálida es la mejor recta por el origen, y su pendiente está en la lectura. El control <strong>Muestra</strong> contiene también la tabla del propio Hubble, que elegirás cuando un paso lo pida, y <strong>Supernovas hasta</strong> fija hasta dónde llegan las supernovas.`,
    },
    'predict-the-slope': {
      title: 'Qué pendiente tiene',
      body: `La pendiente de la pantalla es la de las supernovas modernas. Las nebulosas del propio Hubble son la otra opción del control Muestra, y sus distancias salieron del brillo de estrellas sueltas. Todavía no cambies el instrumento.`,
      prompt:
        'Comparada con la pendiente de la pantalla, la pendiente del propio Hubble será&hellip;',
      options: [
        'parecida a ella, porque el universo no ha cambiado',
        'la mitad de ella, más o menos',
        'varias veces mayor',
        'cero, porque sus puntos se dispersan demasiado para una recta',
      ],
      hints: [
        'Una pendiente es una velocidad dividida por una distancia. En 1929 las velocidades salían de espectros y las distancias del brillo aparente de estrellas sueltas cuyo brillo verdadero aún no se conocía. ¿Cuál de las dos medidas era la menos segura, y hacia dónde empujaría el cociente?',
      ],
      because:
        'Será varias veces mayor, unas seis. Las velocidades se midieron bien; las distancias no, y una pendiente es velocidad dividida por distancia, así que distancias demasiado pequeñas dan una pendiente demasiado grande. El paso siguiente la lee.',
    },
    'hubbles-slope': {
      title: 'La pendiente de Hubble',
      body: `Elige las <strong>24 nebulosas de Hubble</strong> con el control Muestra. Luego toma de la lectura la <strong>pendiente por el origen</strong> y su <strong>error</strong>.`,
      fields: [{ label: 'Pendiente' }, { label: 'Su error' }],
    },
    'does-it-need-the-origin': {
      title: '¿Tiene que pasar por cero?',
      body: `El instrumento también da la pendiente cuando la recta puede no pasar por el origen: 454 ± 75, frente a 424 ± 42 por él.`,
      prompt: '¿Qué dicen las dos pendientes?',
      options: [
        'Se diferencian en 30, bien dentro de sus errores: los datos no necesitan una recta que no pase por el origen, y basta la más simple',
        'Se diferencian, así que uno de los dos ajustes debe estar mal',
        'La recta libre es mejor porque su pendiente es mayor',
        'Una pendiente con mayor error es la más exacta',
      ],
      misconceptions: [
        {
          say: 'Dos estimaciones de una misma cantidad siempre difieren un poco. Lo que importa es la diferencia frente a los errores: 30 frente a 42 y 75 es una fracción de un error.',
        },
        {
          say: 'Una pendiente mayor no es una mejor. La recta libre tiene más libertad y por tanto más error, y los datos no distinguen las dos.',
        },
      ],
      hints: [
        'Compara la diferencia de las pendientes con los errores, no con las propias pendientes.',
      ],
      because:
        'La diferencia, 30, es menor que cualquiera de los errores. Una recta por el origen es además lo que predice un universo en expansión: a distancia cero la recesión es cero. La recta más simple no pierde nada aquí.',
    },
    'a-modern-sample': {
      title: 'Una muestra moderna',
      body: `Ahora elige las <strong>supernovas del Dark Energy Survey</strong> y pon <strong>Supernovas hasta</strong> en <strong>z ≤ 0,10</strong>. Son supernovas de tipo Ia, cada una con una distancia por su brillo y una velocidad por su corrimiento al rojo. Toma el <strong>número de objetos</strong> y la <strong>pendiente</strong>.`,
      fields: [{ label: 'Objetos en el ajuste' }, { label: 'Pendiente' }],
    },
    'predict-the-trend': {
      title: 'Más lejos',
      body: `Tienes la pendiente de las supernovas hasta z ≤ 0,10. El control <strong>Supernovas hasta</strong> va de z ≤ 0,05 a z ≤ 0,50, donde la luz más lejana ha viajado unos cinco mil millones de años. Todavía no cambies el instrumento.`,
      prompt:
        'Al ensanchar el alcance de z ≤ 0,05 a z ≤ 0,50, la pendiente por el origen&hellip;',
      options: [
        'se quedará más o menos en el mismo valor',
        'subirá de forma continua',
        'bajará de forma continua',
        'subirá y bajará sin tendencia alguna',
      ],
      hints: [
        'Piensa si las supernovas lejanas quedan por encima o por debajo de una prolongación de la recta que forman las cercanas.',
      ],
      because:
        'Baja, y sigue bajando. Las supernovas lejanas quedan por debajo de la recta que forman las cercanas, así que la mejor recta por el origen se inclina hacia abajo a medida que entran en la muestra. El paso siguiente lo recorre.',
    },
    'scan-the-range': {
      title: 'Recorre el alcance',
      body: `Deja la Muestra en las supernovas del Dark Energy Survey. Pon <strong>Supernovas hasta</strong> en un alcance que elijas y toma la pendiente; luego cambia el alcance y tómala otra vez. Hazlo con cinco alcances distintos, y repártelos: uno cerca del extremo bajo del control, uno cerca del alto y tres entre medias. Observa la recta cálida y los puntos a medida que entran los lejanos.`,
      fields: [
        { label: 'Pendiente con el primer alcance' },
        { label: 'Pendiente con el segundo alcance' },
        { label: 'Pendiente con el tercer alcance' },
        { label: 'Pendiente con el cuarto alcance' },
        { label: 'Pendiente con el quinto alcance' },
      ],
    },
    'which-range-to-quote': {
      title: 'Qué alcance da la constante de Hubble',
      body: `Tu recorrido dio una pendiente distinta con cada alcance, y el error junto a cada una es de solo unas décimas. La constante de Hubble es un único número. Mira dónde se mantienen cerca tus lecturas y dónde se separan.`,
      prompt: '¿Cuál citarías como constante de Hubble con estas supernovas?',
      options: [
        'El alcance más lejano, porque tiene más supernovas y por tanto el menor error',
        'El promedio de tus cinco pendientes, porque cada una es una medida de la misma constante',
        'Un alcance cercano, pero no el más cercano de todos: ahí la pendiente cambia poco con el alcance, y cada supernova está lo bastante lejos como para que su propio movimiento por el espacio sea pequeño frente a la expansión',
        'Ninguno: las pendientes no coinciden, así que las supernovas no pueden dar una constante de Hubble',
      ],
      misconceptions: [
        {
          say: 'Un error pequeño dice lo bien que se ajusta la recta a esa muestra, no lo cerca que está la pendiente de la constante. Tu propio recorrido muestra la pendiente bajando muchos de esos errores al crecer el alcance.',
        },
        {
          say: 'Las cinco lecturas no son cinco medidas de una misma cosa: cada una es un ajuste a una muestra de distinto alcance, y las más lejanas arrastran la pendiente hacia abajo. Un promedio mezcla la pendiente cercana con la lejana.',
        },
        {
          say: 'Mira el extremo cercano de tu recorrido: ahí las lecturas coinciden en una fracción de unidad. Es más lejos donde se separan, así que los datos sí dicen algo; lo dicen para un alcance.',
        },
      ],
      hints: [
        'Compara tus lecturas con los dos alcances más bajos. ¿Dónde deja de cambiar mucho la pendiente?',
      ],
      because:
        'Un alcance cercano. En el extremo cercano tus lecturas coinciden de cerca y más lejos bajan: una recta describe el universo cercano, y ahí es donde se define una única constante de Hubble. Las galaxias más cercanas de todas no son mejores, porque el movimiento propio de cada una por el espacio es buena parte de su velocidad, lo que importa por debajo de z de unos 0,02 y aquí se deja fuera.',
    },
    'why-it-changes': {
      title: 'Por qué cambia la pendiente',
      body: `Tu recorrido encontró la pendiente bajando a medida que el alcance llegaba más lejos: unos 66 con los alcances más cercanos y unos 59 hasta z = 0,5. Ambos extremos son de una misma clase de supernova, medidas del mismo modo.`,
      prompt: '¿Qué explicación encaja con lo que viste?',
      options: [
        'Las supernovas lejanas se midieron mal, y el error arrastra la recta hacia abajo',
        'Pasado un pequeño corrimiento al rojo, la velocidad frente a la distancia ya no es una recta, porque la tasa de expansión no era la misma en el pasado; una recta por el origen es ahí la forma equivocada',
        'La constante de Hubble es de verdad 59 para las galaxias lejanas y 66 para las cercanas, a la vez',
        'La luz de las galaxias lejanas se absorbe, lo que baja sus velocidades',
      ],
      misconceptions: [
        {
          say: 'Las barras de error no son mayores para las supernovas lejanas de un modo que importe, y la pendiente bajó muchas veces su error: una forma sistemática, no ruido.',
        },
        {
          say: 'Hay una sola tasa de expansión hoy. Las supernovas lejanas muestran el universo como era, y la tasa de entonces era distinta; una recta tiene una pendiente y no puede seguirlo.',
        },
      ],
      hints: [
        'Una recta por el origen es la forma a corto desplazamiento al rojo. Pregunta qué cambia para la luz que ha viajado mucho tiempo.',
      ],
      because:
        'La relación es una recta solo para corrimientos pequeños, donde la luz ha viajado poco tiempo. Más lejos la distancia depende de cómo cambió la tasa de expansión por el camino, y la recta se curva. La constante de Hubble es la pendiente a distancia cero, que un ajuste a toda la muestra no ve; las investigaciones siguientes preguntan qué dice la propia curvatura.',
    },
    'what-you-worked-out': {
      title: 'Lo que has deducido',
      body: `Las 24 nebulosas de Hubble dan una pendiente de 424 ± 42 kilómetros por segundo por megapársec, seis veces el valor moderno, porque sus distancias eran demasiado pequeñas. Las supernovas modernas hasta z = 0,1 dan 66,33 ± 0,24 en una escala de distancias fijada por su publicación, y hasta z = 0,5 dan 59,35 ± 0,20. Recorriste tú mismo el alcance y viste bajar la pendiente al ensancharlo, y elegiste un alcance cercano para citar: una recta por el origen solo es correcta cerca.
             \n\nNo se hace aquí: la propia escala de distancias, que viene de los peldaños de la escalera de distancias; los errores de las supernovas son solo estadísticos; y el ajuste no tiene en cuenta las velocidades peculiares de las propias supernovas, que importan solo por debajo de z de unos 0,02. La curvatura de la relación es el tema de <em>La forma de la expansión</em>.`,
    },
  },
};

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/the-expanding-universe.js')]),
    () => {}
  );
