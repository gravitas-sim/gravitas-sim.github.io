// =============================================================================
// hohmann-transfer - es
// -----------------------------------------------------------------------------
// A shadow of ../hohmann-transfer.js carrying only its words. Laid over the
// English lesson by mergeTranslation() in ../i18n.js, so anything absent here
// keeps its English and nothing here can reach the lesson's machinery: no
// scenario name, no seed, no numeric answer, no unit token.
//
// `expect` is deliberately absent. Its `unit` and `accept` entries are tokens
// the answer parser matches against, not prose, and a translated copy of them
// would stop the parser recognising what a student typed.
//
// Arrays line up by index with the English. `null` means "not translated";
// that entry keeps its English.
// =============================================================================

export default {
  title: 'Llegar hasta allí desde aquí',
  subtitle: 'Dos impulsos, una larga travesía y la aritmética que decide ambos',
  duration: '25-30 min',
  level: 'Astronomía introductoria',
  objectives: [
    'Predecir en qué sentido mueve una órbita un impulso, y dónde aparece el cambio',
    'Distinguir un impulso radial de uno transversal por lo que conserva cada uno',
    'Calcular los dos impulsos de una transferencia de Hohmann con la ecuación vis-viva',
    'Calcular el tiempo de travesía como la mitad del periodo de la elipse de transferencia',
    'Explicar por qué el segundo impulso es necesario y qué pasa sin él',
    'Enunciar en qué condiciones la solución cerrada es la respuesta correcta',
  ],
  steps: {
    'the-problem': {
      title: 'Una nave, una estación y nada de combustible que desperdiciar',
      body: `Una nave está en órbita circular a una unidad astronómica de una
             estrella de tipo solar, dando una vuelta al año a algo menos de
             treinta kilómetros por segundo. Una estación está en otra órbita
             circular dos veces y media más lejos, en el mismo plano, dando una
             vuelta cada cuatro años.
             \n\nTienes que ir de una a otra, y el combustible que tienes es el
             que llevas. La pregunta no es si <em>puedes</em>, sino cuál es la
             forma más barata y cuánto tarda.
             \n\nNo hay nada más en este sistema. Ni otros planetas, ni cinturón,
             ni lunas. Es deliberado, y al final de la investigación sabrás
             exactamente cuál de tus respuestas dependía de ello.`,
      tip: 'Selecciona la nave y mira el inspector: el botón ▲ junto al alfiler abre el planificador de maniobras.',
    },
    'predict-point-at-it': {
      title: '¿Apuntar y empujar?',
      body: `La estación está justo hacia fuera desde la estrella, más lejos que
             tú. Lo evidente es apuntar en dirección contraria a la estrella y
             empujar.
             \n\nComprométete con una respuesta antes de probarlo.`,
      prompt: 'Empujar directamente hacia fuera, alejándose de la estrella…',
      options: [
        'movería la nave hacia fuera de forma sostenida hasta alcanzar la estación',
        'elevaría el lado lejano de la órbita y dejaría el cercano donde está',
        'deformaría la órbita sin agrandarla apenas',
        'no haría nada, porque un empuje en dirección contraria a la estrella no puede cambiar una órbita',
      ],
      misconceptions: [
        {
          say: 'Apuntar al objetivo es el instinto, pero una órbita no es una línea recta hasta un lugar. Un empuje directamente hacia fuera deja el movimiento lateral como estaba, y el movimiento lateral es lo que sostiene la órbita.',
        },
      ],
      because:
        'Deja la órbita desigual sin agrandarla apenas. Un empuje radial no ejerce par respecto de la estrella, así que el momento angular no cambia, pero sí añade energía, y dónde da la vuelta una órbita depende de las dos cosas. Con el momento angular fijo, añadir energía sube el lado lejano y baja el cercano casi otro tanto: obtienes excentricidad, no tamaño. Un empuje transversal del mismo tamaño sube mucho más el lado lejano, porque gasta el Δv en la dirección en la que ya te mueves, que es donde más energía compra, y de paso aumenta el momento angular. Cuidado con el atajo de que el momento angular por sí solo decide hasta dónde llega una órbita: un impulso radial sí sube el apoastro, solo que de forma ineficiente, y deja el momento angular exactamente donde estaba.',
    },
    'try-radial': {
      title: 'Pruébalo',
      body: `Abre el planificador de maniobras sobre la <strong>nave</strong> y
             pon una Δv radial de <strong>0,5</strong> en la casilla. No la
             apliques todavía: lee la previsión.
             \n\nEl periastro baja, el apoastro sube y el momento angular
             específico no se mueve en absoluto. Esa última fila es toda la
             respuesta a la pantalla anterior.`,
      checklist: [
        'Introduce una Δv radial de 0,5 y lee la tabla de previsión',
        'Comprueba que el momento angular específico no cambia',
        'Vuelve a ponerla a 0 sin aplicar',
      ],
      tip: 'El planificador hace la previsión sin cambiar nada. No le pasa nada al mundo hasta que pulsas Aplicar impulso.',
    },
    'transverse-is-the-lever': {
      title: 'La palanca va de lado',
      body: `Un impulso <strong>transversal</strong> —en el sentido del
             movimiento, perpendicular a la línea que va a la estrella— es el
             que cambia el tamaño de la órbita. Los dos tipos de impulso añaden
             energía, y el tamaño de una órbita lo fija su energía sola; lo que
             convierte al transversal en la palanca es que gasta el Δv en la
             dirección en la que ya te mueves, que es donde más energía compra,
             y que a la vez aumenta el momento angular, de modo que esa energía
             de más va a una órbita mayor y más redonda en lugar de a
             excentricidad.
             \n\nQué parte de la órbita cambia es lo que hay que vigilar cuando
             hagas el primer impulso: compara la tabla del planificador antes y
             después, y mira dónde aparece el cambio.`,
    },
    'measure-the-orbits': {
      title: 'Mide con qué empiezas',
      body: `Selecciona la <strong>nave</strong>, luego la <strong>estación
             objetivo</strong>, y lee sus velocidades orbitales en el
             inspector.`,
      fields: [
        { label: 'Velocidad de la nave' },
        { label: 'Velocidad de la estación' },
      ],
      tip: 'El inspector da la velocidad en km/s cuando el selector de unidades está en unidades físicas.',
    },
    'why-slower-further-out': {
      title: 'La estación va más despacio',
      body: `La nave, más cerca, va a unos 29,8 km/s. La estación, dos veces y
             media más lejos, va a unos 18,8 km/s.`,
      prompt:
        'El cuerpo más alejado de la estrella se mueve más despacio porque…',
      options: [
        'tiene más camino que recorrer, así que tarda más',
        'allí la gravedad es más débil y basta con una velocidad menor para mantenerse en órbita',
        'empezó más despacio y nada lo ha cambiado',
        'está perdiendo energía a favor de la estrella',
      ],
      because:
        'La velocidad orbital circular es sqrt(GM/r): disminuye al crecer el radio. Una gravedad más débil necesita menos aceleración centrípeta para equilibrarse, y menos aceleración a mayor radio significa menos velocidad. La órbita exterior es más lenta *y* más larga, y por eso su periodo crece más deprisa que su radio.',
    },
    'the-transfer-ellipse': {
      title: 'El camino más barato es una elipse que toca las dos',
      body: `Esta es la idea, y se debe a Walter Hohmann, que la publicó en 1925,
             una década antes de que nadie tuviera un cohete capaz de despegar.
             \n\nHaz un impulso aquí para ponerte en una <strong>elipse</strong>
             cuyo punto más cercano sea tu órbita actual y cuyo punto más lejano
             roce justo la órbita de la estación. Déjate llevar hasta el extremo
             opuesto. Haz otro impulso para circularizar.
             \n\nDos impulsos, una travesía. Para órbitas que no estén demasiado
             separadas es la transferencia más barata que existe, y la razón es
             que cualquier otra ruta gasta combustible en cambiar algo que no
             hacía falta cambiar.`,
    },
    'transfer-semi-major': {
      title: '¿Cómo de grande es esa elipse?',
      body: `El semieje mayor de una elipse es la mitad de su dimensión más
             larga. Esta elipse va desde 1 UA a un lado de la estrella hasta
             2,5 UA al otro.`,
      prompt: 'El semieje mayor de la elipse de transferencia, en UA',
      hints: [
        'La dimensión más larga va de una órbita, pasando por la estrella, hasta la otra.',
        'Esa distancia es 1 UA + 2,5 UA. El semieje mayor es la mitad.',
      ],
      worked:
        'El eje mayor abarca r₁ + r₂ = 1 + 2,5 = 3,5 UA, así que a = 3,5 / 2 = 1,75 UA.',
      feedback: {
        close:
          'Cerca. Suma las dos distancias de los extremos de la elipse y divide la suma entre dos.',
        'wrong-unit': 'Eso parece kilómetros. La pregunta pide UA.',
        'wrong-order-of-magnitude':
          'Te pasas en una potencia de diez; ambos extremos de la elipse están a pocas UA de la estrella.',
        off: 'El eje largo va de una órbita, pasando por la estrella, hasta la otra. El semieje mayor es su mitad.',
      },
    },
    'vis-viva-departure': {
      title: '¿A qué velocidad tienes que ir?',
      body: `La ecuación vis-viva da la velocidad en cualquier punto de
             cualquier órbita:
             \n\n<strong>v² = GM (2/r − 1/a)</strong>
             \n\nEn esta elipse de transferencia, en el momento de la partida,
             r vale 1 UA y a vale 1,75 UA. Una órbita circular a 1 UA aquí va a
             <strong>29,787 km/s</strong>, que es la misma ecuación con a = r.`,
      prompt:
        'Tu velocidad al principio de la elipse de transferencia, en km/s',
      hints: [
        'Puedes trabajar en unidades de la velocidad circular: v/v_circ = sqrt(2 − r/a).',
        'Con r = 1 y a = 1,75, esa razón es sqrt(2 − 0,5714) = sqrt(1,4286) = 1,1952.',
      ],
      worked:
        'v = v_circ × sqrt(2 − r/a) = 29,787 × sqrt(2 − 1/1,75) = 29,787 × 1,1952 = 35,60 km/s.',
      feedback: {
        close:
          'Cerca. Revisa la raíz cuadrada y cuál distancia es r (donde estás ahora) y cuál es a (el semieje mayor de la elipse).',
        'wrong-order-of-magnitude':
          'Te pasas en una potencia de diez: km/s y m/s difieren en mil.',
        off: 'Revisa qué distancia va dónde: r es donde estás ahora y a es el semieje mayor de la elipse de transferencia.',
      },
    },
    'first-burn-size': {
      title: 'Entonces, ¿de cuánto es el primer impulso?',
      body: `Vas a 29,787 km/s y necesitas ir a 35,60 km/s, en la misma
             dirección.`,
      prompt: 'El primer impulso, en km/s',
      hints: [
        'Las dos velocidades van en la misma dirección, así que esto es una resta y no algo vectorial.',
      ],
      worked: 'Δv₁ = 35,60 − 29,787 = 5,81 km/s.',
      feedback: {
        close:
          'Cerca. El impulso es la diferencia de dos velocidades en la misma dirección; revisa la resta.',
        'wrong-sign':
          'El impulso te acelera, así que es un cambio positivo: resta la velocidad anterior a la posterior.',
        'wrong-order-of-magnitude':
          'Te pasas en una potencia de diez; compáralo con las velocidades que te dieron.',
        off: 'Resta la velocidad circular de partida a la que necesita la transferencia, ambas en km/s.',
      },
    },
    'apply-the-first-burn': {
      title: 'Hazlo',
      body: `En el planificador, vuelve a poner la Δv radial a
             <strong>0</strong> y mete en la casilla <strong>transversal</strong>
             tu propia respuesta del último cálculo. El planificador trabaja en
             unidades de simulación, no en km/s: una unidad de velocidad de
             simulación son 6,661 km/s, y cien unidades de longitud de
             simulación son una unidad astronómica. Convierte tu respuesta antes
             de teclearla.
             \n\nLee la previsión antes de pulsar nada. La tabla da el apoastro
             que tendría la órbita después del impulso. Decide tú cuándo
             coincide con la órbita de la estación, que viste al medirla, y
             pulsa <strong>Aplicar impulso</strong> solo cuando coincida. Un impulso que
             no coincide manda la nave a una altura equivocada, y lo verás en la
             estela.`,
      checklist: [
        'Vuelve a poner la radial a 0 y convierte tu primer impulso a unidades de simulación',
        'Lee el apoastro previsto, conviértelo a UA y compáralo con la órbita de la estación',
        'Pulsa Aplicar impulso solo cuando coincidan, y mira cómo la estela se aleja de la órbita interior',
      ],
      tip: 'Si un impulso es erróneo o llega en mal momento, Deshacer devuelve el mundo exactamente a como estaba: el mundo entero, no solo la velocidad.',
    },
    'where-the-change-appeared': {
      title: '¿Dónde cambió la órbita?',
      body: `Compara el periastro y el apoastro del planificador antes y después
             del impulso.`,
      prompt: 'El impulso cambió…',
      options: [
        'los dos extremos de la órbita en la misma medida',
        'solo el lado cercano, dejando el lejano donde estaba',
        'solo el lado lejano, dejando el cercano donde estaba',
        'ningún extremo: solo la forma',
      ],
      misconceptions: [
        {
          say: 'La nave sigue donde hizo el impulso. Mira el extremo cercano en tus lecturas de antes y después: ¿se movió?',
        },
        {
          say: 'Compara cada extremo de la órbita por separado en las columnas de antes y después. Solo uno de ellos cambió.',
        },
      ],
      because:
        'Hiciste el impulso a 1 UA y sigues a 1 UA, así que la órbita nueva pasa por 1 UA: ese punto es ahora su periastro, sin cambios. Toda la energía que añadiste fue a parar a lo lejos que llega la órbita por el lado opuesto, que subió de 1 UA a 2,5 UA. Empujas aquí, cambias allí.',
    },
    'transfer-time': {
      title: '¿Cuánto dura la travesía?',
      body: `Estás en media elipse: de su punto más cercano al más lejano. La
             tercera ley de Kepler da el periodo de una órbita completa a partir
             de su semieje mayor, y a 1 UA de esta estrella una órbita completa
             dura exactamente un año.
             \n\n<strong>T = 1 año × a^(3/2)</strong>, con a en UA.`,
      prompt:
        'La travesía desde el primer impulso hasta la órbita de la estación, en días',
      hints: [
        'Calcula primero el periodo de la elipse de transferencia completa y luego toma la mitad.',
        'a = 1,75, así que a^(3/2) = 2,315. La elipse completa dura 2,315 años.',
      ],
      worked:
        'T = 1,75^1,5 = 2,315 años para la elipse completa. La mitad son 1,157 años, o 423 días.',
      feedback: {
        close:
          'Cerca. La travesía es media órbita: comprueba que dividiste el periodo entre dos.',
        'wrong-unit': 'Eso parece años. La pregunta pide días.',
        'wrong-order-of-magnitude':
          'Te pasas en una potencia de diez. Obtén el periodo con a en UA y años, y luego convierte.',
        off: 'La tercera ley de Kepler da el periodo completo de la elipse de transferencia a partir de su semieje mayor; la travesía es la mitad.',
      },
    },
    'predict-do-nothing': {
      title: '¿Y si no haces nada?',
      body: `El primer impulso está hecho y la nave sube. En unos catorce
             meses llegará a lo alto del arco, al radio orbital de la estación,
             y la estación da vueltas allí a su propia velocidad.
             \n\nSupón que no haces ningún impulso más. Comprométete a una
             respuesta ahora: queda sin corregir hasta que hayas subido hasta
             allí y hayas leído la órbita.`,
      prompt: 'Sin segundo impulso, la nave…',
      options: [
        'se quedaría a 2,5 UA, ya que ha llegado',
        'caería de vuelta hacia dentro y volvería a 1 UA',
        'se alejaría poco a poco, ya que se mueve alejándose de la estrella',
        'seguiría a la estación a la velocidad de la estación',
      ],
      because:
        'La elipse de transferencia es una órbita cerrada y la nave está en su apoastro, no en reposo. Su periastro sigue a 1 UA, así que cae de vuelta y regresa exactamente a donde empezó, una vez cada 2,3 años, para siempre. Llegar a un sitio y quedarse en él son logros distintos.',
    },
    'watch-the-coast': {
      title: 'La travesía',
      body: `Déjalo correr. La nave se aleja de la estrella, frenando todo el
             camino, y unos catorce meses después llega a lo alto del arco, a
             2,5 UA.
             \n\nUsa el control de velocidad si prefieres no esperar en tiempo
             real. Mira cómo cae la lectura de velocidad en el inspector según
             sube, y lee a cuánto ha caído cuando llega a la órbita de la
             estación.`,
      checklist: [
        'Activa la vigilancia de eventos de abajo, para que la simulación se detenga en lo alto del arco',
        'Mira cómo la nave sube y cómo cae la velocidad según sube',
        'Lee la velocidad y la distancia a las que se detuvo',
        'Compara la distancia con la órbita de la estación, a 2,5 UA',
      ],
    },
    'read-the-arc': {
      title: 'Lee el arco en el que estás',
      body: `La simulación se ha detenido en lo alto del arco. La lectura de
             abajo da lo alto y lo bajo de la órbita en la que va la nave
             ahora mismo, y su velocidad en este instante. Anota las tres.
             \n\nLo bajo del arco es la parte que responde a la pregunta a la
             que acabas de comprometerte. La velocidad es la que necesitarás de
             nuevo al planificar el segundo impulso, y la nave no se moverá
             hasta que se lo digas.`,
      fields: [
        { label: 'Lo alto del arco actual' },
        { label: 'Lo bajo de él' },
        { label: 'Su velocidad aquí' },
      ],
      tip: 'Un impulso te compra una visita. Quedarte es una segunda compra.',
    },
    'second-burn-from-readings': {
      title: 'El impulso que todo el mundo olvida',
      body: `Para quedarte a la distancia de la estación tienes que estar en la
             órbita circular de allí, lo que significa ir a la velocidad
             circular de esa órbita. La nave no se ha movido desde que la
             simulación se detuvo en lo alto de su arco: selecciónala y lee su
             velocidad en el inspector.
             \n\nLa velocidad circular a la distancia de la estación es una que
             ya mediste, cuando leíste la velocidad de la estación.`,
      prompt: 'El segundo impulso, en km/s',
      hints: [
        'Tu velocidad en lo alto del arco está en la última pantalla de medida, y en el inspector de la nave.',
        'Tu lectura de la velocidad de la estación, de la primera pantalla de medida, es la velocidad de la órbita que quieres.',
      ],
      worked: 'Δv₂ = 18,840 − 14,242 = 4,60 km/s.',
      feedback: {
        close:
          'Cerca. Compara la velocidad con que llegas y la de la órbita de destino, en la misma dirección.',
        'wrong-sign':
          'Aquí ambos impulsos te aceleran: resta la velocidad menor a la mayor.',
        'wrong-order-of-magnitude':
          'Te pasas en una potencia de diez; compáralo con las dos velocidades que leíste.',
        off: 'Resta tu velocidad de llegada en la elipse de transferencia a la velocidad circular de la órbita exterior.',
      },
    },
    'apply-the-second-burn': {
      title: 'Circularizar',
      body: `Cuando la nave esté en lo alto de su arco —el apoastro, donde el
             planificador muestra que la distancia ya no crece— aplica tu propio
             segundo impulso como una Δv transversal. Conviértelo antes a
             unidades de simulación, a 6,661 km/s cada unidad, como hiciste con
             el primer impulso.
             \n\nMira cómo la excentricidad en la previsión del planificador cae
             casi a cero. Ahí termina la maniobra: la órbita es ya la órbita de
             la estación.`,
      checklist: [
        'Espera a que la nave esté en lo alto de su arco',
        'Convierte tu segundo impulso y previsualízalo como una Δv transversal; comprueba que la excentricidad va casi a cero',
        'Aplícalo',
      ],
      tip: 'El momento importa: el mismo impulso hecho en cualquier otro punto de la elipse da otra órbita, porque un impulso cambia el lado opuesto y el lado opuesto depende de dónde estés. Las pantallas siguientes te dejan verlo.',
    },
    'predict-the-late-burn': {
      title: 'El mismo impulso, hecho tarde',
      body: `Hiciste el segundo impulso en lo alto del arco. Supón que el mismo
             impulso, del mismo tamaño, se hubiera hecho tarde: cuando la nave
             ya hubiera pasado lo alto y estuviera cayendo de vuelta, un cuarto
             de la órbita de transferencia después. Un cuarto de la órbita de
             transferencia completa es la mitad de la travesía que calculaste
             antes.
             \n\nComprométete con una respuesta antes de probarlo.`,
      prompt:
        'Con el mismo impulso hecho tan tarde, el lado lejano de la órbita nueva estaría…',
      options: [
        'en la órbita de la estación, igual que antes, porque el impulso es del mismo tamaño',
        'antes de la órbita de la estación, porque un impulso tardío no puede llegar tan lejos',
        'más allá de la órbita de la estación, porque para entonces la nave se mueve más deprisa',
        'en ninguna parte: la nave saldría del sistema',
      ],
      misconceptions: [
        {
          say: 'Un impulso es un cambio de velocidad, y lo que hace un cambio de velocidad depende de la velocidad y del lugar donde se hace. Aquí la nave no está donde estaba.',
        },
        {
          say: 'Tarde no significa más débil. Mira qué ha pasado con la velocidad y la distancia de la nave desde lo alto del arco.',
        },
      ],
      because:
        'Cae más allá de la órbita de la estación. Pasado lo alto, la nave cae de vuelta, más cerca de la estrella y más deprisa, y parte de su velocidad apunta hacia dentro. El mismo empuje lateral añade más energía a esa velocidad, así que el lado lejano de la órbita nueva llega más lejos que el que buscabas. El tamaño de un impulso no significa nada sin el momento en que se hace: el impulso correcto en el momento equivocado es un impulso equivocado.',
    },
    'back-to-the-top': {
      title: 'Vuelve a lo alto del arco',
      body: `En el planificador, pulsa <strong>Deshacer el último impulso</strong>.
             Eso devuelve el mundo entero al momento anterior a tu segundo
             impulso, con la nave en lo alto de su arco, todavía en la elipse
             de transferencia, y el impulso fuera del registro del
             planificador.
             \n\nLuego pasa a la pantalla siguiente. La pantalla que viene
             después de esta trabaja con el mundo que acabas de restaurar.`,
      checklist: [
        'Pulsa Deshacer el último impulso en el planificador',
        'Comprueba que el registro de impulsos ya no muestra tu segundo impulso',
      ],
      tip: 'Deshacer restaura el reloj además de la nave, así que el momento al que vuelves es exactamente el momento en que hiciste el impulso.',
    },
    'fly-the-late-burn': {
      title: 'Hazlo tarde',
      body: `La nave está otra vez en lo alto de su arco. Deja correr el reloj un
             cuarto de la órbita de transferencia —la mitad de la travesía que
             calculaste— y páralo ahí. El planificador aplica un impulso en el
             momento en que está el reloj, esté donde esté la nave.
             \n\nPon el mismo impulso transversal de antes, en unidades de
             simulación, lee el lado lejano previsto y pulsa
             <strong>Aplicar impulso</strong>.`,
      checklist: [
        'Anota el reloj, déjalo correr la mitad de tu tiempo de travesía y páralo',
        'Introduce el mismo impulso transversal y lee el lado lejano previsto',
        'Aplícalo y lee lo alto y lo bajo del arco nuevo en la lectura',
      ],
      tip: 'Frena el reloj al acercarte al momento que quieres. Unos días de más o de menos cambian el fallo, pero no lo esencial.',
    },
    'read-the-late-burn': {
      title: '¿Dónde cayó?',
      body: `La lectura da lo alto y lo bajo de la órbita en la que el impulso
             tardío dejó a la nave. Anota las dos y compara lo alto con la
             órbita de la estación.`,
      fields: [
        { label: 'Lo alto del arco tras el impulso tardío' },
        { label: 'Lo bajo de él' },
      ],
    },
    'explain-the-late-burn': {
      title: 'Por qué falló',
      body: `Hiciste el impulso que habías calculado, del tamaño exacto, y la
             órbita no llegó a la estación. Las lecturas que tomaste están
             delante de ti.`,
      prompt:
        'En dos o tres frases, di dónde dejó el impulso tardío el lado lejano de la órbita, y explica con la distancia y la velocidad de la nave por qué un impulso del tamaño correcto hecho en el momento equivocado falla.',
      rubric:
        'Nombra dónde cayó el lado lejano (más allá de la órbita de la estación) a partir de la lectura del propio estudiante, no de la investigación. Explica que el impulso se hizo después de lo alto del arco, cuando la nave estaba más cerca de la estrella y se movía más deprisa; el mismo cambio de velocidad añade entonces más energía orbital y eleva el lado lejano más de lo previsto. Se valora decir que el tamaño de un impulso no fija la órbita sin el lugar y el momento en que se hace, y que un impulso en lo alto del arco es donde vale la aritmética de la transferencia. No se exige la fórmula de la energía.',
    },
    'what-the-transfer-cost': {
      title: '¿Cuánto costó?',
      body: `El motor se encendió dos veces y estuvo apagado durante toda la
             travesía entre medias. El combustible que llevaste paga el
             encendido, no la travesía.`,
      prompt: 'La Δv total de la transferencia, en km/s',
      hints: [
        'Los tamaños de tus dos impulsos son las respuestas que diste en las pantallas del primer y del segundo impulso.',
        'Cuenta solo los momentos en que el motor se enciende; la travesía entre ellos no cuesta nada.',
      ],
      worked: 'Δv = 5,81 + 4,60 = 10,41 km/s.',
      feedback: {
        close:
          'Cerca. Comprueba que cuentas cada impulso una vez, como tamaño.',
        'wrong-order-of-magnitude':
          'Te pasas en una potencia de diez; el total debe ser de un tamaño parecido al de los impulsos que hallaste.',
        off: 'El coste es el cambio de velocidad de cada impulso que hizo el motor. Comprueba cuáles son.',
      },
    },
    'both-burns-forward': {
      title: 'Los dos impulsos fueron aceleraciones',
      body: `Los dos impulsos aceleraron la nave, y la nave acabó moviéndose más
             despacio que al principio: 18,8 km/s frente a 29,8.`,
      prompt: 'Eso es posible porque…',
      options: [
        'el segundo impulso era en realidad un frenado, pese a la aritmética',
        'la velocidad y la energía orbital son cosas distintas, y los impulsos añadieron energía mientras que la subida gastó velocidad',
        'la estrella la frenó entre los dos impulsos',
        'la aritmética es una aproximación y la respuesta real es otra',
      ],
      misconceptions: [
        {
          say: 'El segundo impulso que calculaste era un cambio positivo de velocidad. Era una aceleración; la nave seguía demasiado lenta para la órbita que quería.',
        },
        {
          say: 'La estrella tira durante toda la subida, pero ese tirón es el coste de la altura. No es un impulso, y cambia velocidad por energía en lugar de quitar energía.',
        },
      ],
      because:
        'Los dos impulsos añadieron energía orbital, y una órbita mayor tiene más energía. Pero casi toda esa energía es potencial: subir de 1 UA a 2,5 UA cuesta muchísima velocidad y compra altura. La nave acaba más arriba, con más energía total, y más despacio. Alejarse significa ir más despacio una vez allí, y acelerar dos veces para conseguirlo.',
    },
    'say-why-sideways': {
      title: 'Por qu\u00e9 el impulso que funciona apunta de lado',
      body: `Empujaste hacia fuera en l\u00ednea recta y no llegaste a nada \u00fatil.
             Empujaste en la direcci\u00f3n del movimiento y el lado opuesto de la
             \u00f3rbita subi\u00f3 hasta la estaci\u00f3n.`,
      prompt:
        'En dos o tres frases, explica por qu\u00e9 un impulso en la direcci\u00f3n del movimiento eleva el lado opuesto de la \u00f3rbita, y por qu\u00e9 llegar al radio de la estaci\u00f3n no es lo mismo que quedarse all\u00ed.',
      rubric:
        'Un impulso cambia la energ\u00eda de la \u00f3rbita con la m\u00e1xima eficacia cuando va a lo largo de la velocidad, porque el trabajo es fuerza por velocidad; a\u00f1adir energ\u00eda eleva el semieje mayor, y como el punto del impulso sigue en la nueva \u00f3rbita se convierte en su punto bajo, as\u00ed que la subida aparece media \u00f3rbita despu\u00e9s en el lado opuesto. Llegar no es quedarse porque la elipse de transferencia es una \u00f3rbita cerrada: en lo alto del arco la nave est\u00e1 en el apoastro con su periastro todav\u00eda en el radio de partida \u2014 que es lo que mediste \u2014 as\u00ed que sin el segundo impulso cae de vuelta.',
    },
    'when-this-is-true': {
      title: 'De qué dependía esta respuesta',
      body: `Todos los números que calculaste eran correctos, con un error de una
             parte entre mil, por cómo está construido este sistema: dos órbitas
             <strong>circulares</strong> en el <strong>mismo plano</strong>
             alrededor de una <strong>única</strong> masa dominante, y nada más
             en el sistema.
             \n\nQuita cualquiera de esas condiciones y la solución cerrada deja
             de ser la respuesta. Las transferencias reales a Marte se planifican
             contra un objetivo excéntrico y algo inclinado, y la aritmética de
             aquí es donde empiezan esos cálculos, no donde terminan. La propia
             previsión del planificador dice lo mismo de sí misma: muestra la
             órbita de dos cuerpos, y en un sistema donde una tercera masa cuenta
             la trayectoria real se aparta de la predicción.
             \n\nUna cosa más que esta investigación ha pasado por alto: la estación
             tiene que <em>estar allí</em> cuando llegues. Acertar con el momento
             es un problema aparte con su propia aritmética, y es la razón de que
             los lanzamientos a Marte ocurran unas pocas semanas cada veintiséis
             meses y no cuando a alguien le apetezca.`,
      tip: 'Una transferencia de Hohmann deja de ser la opción más barata cuando la órbita exterior supera unas 11,9 veces la interior. A partir de ahí, una transferencia bielíptica de tres impulsos cuesta menos, y tarda muchísimo más.',
    },
  },
};

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/hohmann-transfer.js')]),
    () => {}
  );
