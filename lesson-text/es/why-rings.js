// ¿Por qué hay anillos? (Prompt 204, segunda parte) - español, paso a paso con ../why-rings.js.
export default {
  title: '¿Por qué hay anillos?',
  subtitle:
    'Dónde se deshace una luna y dónde el tirón de una luna deja una marca en un anillo',
  objectives: [
    'Decir qué es el límite de Roche y por qué hay dos para un mismo par de cuerpos',
    'Hallar el límite de Roche rígido y el fluido de un par a partir de sus densidades, y decir si una órbita queda dentro, entre o fuera de ellos',
    'Hallar dónde cae la resonancia de una luna en un anillo y compararla con un hueco observado',
    'Decir qué muestran los escenarios y qué dejan fuera',
  ],
  steps: {
    'rings-and-limits': {
      title: '¿Por qué hay anillos, y tan cerca?',
      body: 'Todos los planetas gigantes tienen anillos, y los anillos están cerca del planeta, donde el tirón del planeta sobre un cuerpo cambia más de un lado al otro del cuerpo. Esa diferencia es la <strong>marea</strong>. Un cuerpo que solo su propia gravedad mantiene unido se deshace donde la marea que lo atraviesa supera esa gravedad. Esta investigación halla dónde ocurre eso y qué más muestra un anillo.',
    },
    'sl9-limits': {
      title: 'Shoemaker-Levy 9 en Júpiter',
      body: 'En julio de 1992 el cometa Shoemaker-Levy 9 pasó a 1,3 radios de Júpiter del centro del planeta y se rompió en pedazos. Con el par en <strong>SL9, Júpiter</strong> (Shoemaker-Levy 9 y Júpiter), lee el <strong>límite rígido</strong> y el <strong>límite fluido</strong>, en radios de Júpiter (R).',
      fields: [
        { label: 'Límite rígido (radios del planeta)' },
        { label: 'Límite fluido (radios del planeta)' },
      ],
    },
    'phobos-predict': {
      title: 'Fobos y los límites',
      body: 'Fobos, la mayor de las lunas de Marte, orbita a 9 376 km del centro de Marte. Marte mide 3 389,5 km de radio y Fobos es una roca suelta, con cerca de la mitad de la densidad de Marte.',
      prompt: 'La órbita de Fobos queda&hellip;',
      options: [
        'dentro del límite rígido, donde debió haberse deshecho',
        'entre el límite rígido y el fluido',
        'fuera de ambos límites, donde nada se estira',
      ],
      hints: [
        'Fobos orbita a 2,8 radios de Marte. Cuanto menos denso es un satélite, más lejos de su planeta se deshace.',
      ],
      because:
        'Los dos límites con las densidades de Marte y de Fobos son 5 466 km (rígido) y 10 585 km (fluido) desde el centro de Marte; Fobos, a 9 376 km, queda entre ambos, así que solo un cuerpo unido por la gravedad sola se desharía.',
    },
    'phobos-where': {
      title: 'Dónde queda la órbita de Fobos',
      body: 'Pon el par en <strong>Fobos, Marte</strong> y lee los dos límites en kilómetros desde el centro de Marte.',
      fields: [{ label: 'Límite rígido' }, { label: 'Límite fluido' }],
    },
    'a-pass-with-a-prediction': {
      title: 'Un cúmulo suelto en un paso cercano',
      body: 'La escena está en pausa. Es un modelo a escala con gravedad newtoniana y nada más: un planeta y un cúmulo suelto de 60 partículas que pasará junto a él en una órbita cuyo punto más cercano está a 1,3 radios planetarios del centro del planeta. En relación con su planeta, el cúmulo es casi tan denso como lo era Shoemaker-Levy 9, así que la herramienta junto a la escena, con el par en <strong>SL9, Júpiter</strong>, da sus límites rígido y fluido en radios planetarios. Las longitudes de la escena y su constante gravitatoria son propias, no las que usa después la escena del anillo, y no están en kilómetros, así que una distancia de aquí no se puede comparar con una de allí.',
      prompt: 'En este paso el cúmulo&hellip;',
      options: [
        'se mantendrá unido: su propia gravedad lo sostiene, como sostiene a cualquier cúmulo redondo',
        'se estirará en una larga corriente de partículas que siguen en órbita alrededor del planeta',
        'se romperá en partículas sueltas lanzadas en todas direcciones',
        'caerá al planeta y desaparecerá',
      ],
      misconceptions: [
        {
          say: 'La gravedad propia de un cúmulo lo sostiene solo mientras el tirón del planeta es casi el mismo a lo largo de él. Pon el punto más cercano, 1,3 radios planetarios, junto al límite rígido y al fluido de la herramienta.',
        },
        {
          say: 'Todas las partículas están ligadas al planeta y se mueven en órbitas casi iguales. La marea estira el cúmulo a lo largo de esa órbita; no arroja las partículas fuera.',
        },
      ],
      hints: [
        'Pon 1,3 radios planetarios junto al límite rígido y al fluido de la herramienta.',
      ],
      because:
        'Una corriente. En la ejecución registrada para esta investigación el cúmulo se estiró hasta unas dieciséis veces su longitud inicial, y su centro no pasó a más de unos 2,5 radios planetarios del planeta, y en algunas ejecuciones más cerca, según el paso que da el motor. Su punto más cercano queda dentro de los dos límites, así que un cúmulo que solo su propia gravedad mantiene unido se deshace.',
    },
    'the-clump-after-the-pass': {
      title: 'Lo que mostró el paso',
      body: 'Pulsa <strong>Reanudar</strong> en la barra de tiempo (o la barra espaciadora). La ejecución se detiene sola cuando una partícula del cúmulo está en su punto más cercano al planeta. Mira el cúmulo ahí, pulsa <strong>Reanudar</strong> otra vez y míralo alejarse del planeta. El cúmulo es un enjambre suavizado de partículas, no una roca.',
      prompt: '¿Qué muestra esta ejecución?',
      options: [
        'Un cometa real que se rompe: las partículas son sus fragmentos',
        'Lo que hace la gravedad sola con un cúmulo suelto en un paso cercano; no dice nada de lo resistente que era un cometa real',
        'Que todo lo que pasa dentro del límite rígido se estira, sea cual sea su material',
        'Que las colisiones entre las partículas rompen el cúmulo',
      ],
      misconceptions: [
        {
          say: 'El cúmulo es un enjambre suavizado, no una roca: es una imagen de la marea, no de los fragmentos del cometa.',
        },
        {
          say: 'Los límites son para un cuerpo que solo su propia gravedad mantiene unido. Una roca sólida tiene resistencia, y la ejecución no dice nada de eso.',
        },
        {
          say: 'Las partículas son mucho más pequeñas que los espacios entre ellas y aquí no chocan. El tirón del planeta solo estira el cúmulo.',
        },
      ],
      because:
        'El planeta tira del lado cercano del cúmulo con más fuerza que del lado lejano, y la diferencia lo estira. La ejecución muestra esa marea, por la sola gravedad, y nada sobre la resistencia de un cometa real. El punto más cercano de la órbita está a 1,3 radios planetarios; lo que el paso del motor hace con el centro del cúmulo es un intervalo, entre 1,3 y unos 2,5 radios planetarios, así que lo que hay que buscar es la corriente y no sus cifras exactas.',
    },
    'where-the-gap-falls': {
      title: 'Dónde cae la resonancia 2:1 de Mimas',
      body: 'La división de Cassini es un hueco en los anillos de Saturno. Una partícula del anillo que da dos vueltas por cada órbita de Mimas recibe el tirón de Mimas en el mismo punto de cada órbita. Con la luna en <strong>Mimas</strong>, p = 2 y q = 1, lee el <strong>radio de la resonancia 2:1</strong> en kilómetros y a qué distancia, en por ciento, queda del rasgo más cercano de los anillos.',
      fields: [
        { label: 'Radio de la resonancia 2:1' },
        { label: 'Respecto del rasgo más cercano' },
      ],
    },
    'a-ring-with-a-prediction': {
      title: 'Una luna y un anillo',
      body: 'La escena está en pausa. Es un modelo a escala: un planeta con la masa de Saturno, 200 partículas de anillo y dos lunas, una cuya resonancia 2:1 cae dentro del anillo y una luna pastora dentro de él. Las dos lunas pesan mucho más que Mimas y Pan, para que veinte órbitas puedan mostrar algo. Las partículas nunca chocan. Las longitudes de la escena y su constante gravitatoria son propias, no las de la escena del paso y no están en kilómetros.',
      prompt:
        'Tras unas veinte órbitas de la luna resonante, el anillo en la resonancia&hellip;',
      options: [
        'tendrá un hueco claro y vacío',
        'será más delgado ahí que a cada lado, sin un hueco claro',
        'no habrá cambiado: una resonancia no hace nada a un anillo',
        'estará dispersado, con partículas lanzadas fuera del anillo',
      ],
      misconceptions: [
        {
          say: 'Una resonancia tira de una partícula en el mismo punto de cada órbita, pero un hueco necesita más. En este modelo las partículas nunca chocan, y un hueco real lo hace una resonancia que actúa sobre un anillo que sí choca.',
        },
        {
          say: 'El anillo sí responde: las partículas en la resonancia reciben el tirón en el mismo punto de cada órbita y sus órbitas cambian. El cambio es pequeño, no nulo.',
        },
      ],
      hints: [
        'Piensa en una partícula que recibe un tirón en el mismo punto de cada órbita, y en lo que las partículas de aquí nunca hacen.',
      ],
      because:
        'Más delgado, sin un hueco claro. En la ejecución registrada para esta investigación el tramo en la resonancia tenía 19 partículas donde los tramos vecinos tienen 24 o 25, el mismo anillo sin luna se quedó como estaba, y no se abrió ni un hueco claro ni un carril claro. Las partículas nunca chocan, y un hueco real lo hace una resonancia que actúa sobre un anillo que sí choca.',
    },
    'the-ring-after-the-run': {
      title: 'Lo que mostró la ejecución del anillo',
      body: 'Pulsa <strong>Reanudar</strong> en la barra de tiempo (o la barra espaciadora) y deja que la luna resonante dé unas veinte vueltas; luego pulsa <strong>Pausar</strong> en el mismo sitio. La escena no cuenta partículas, así que lo que tienes es la imagen: mira el anillo donde cae la resonancia, más o menos a mitad del anillo, y los tramos a cada lado. Un tramo delgado es difícil de distinguir a simple vista de uno vacío.',
      prompt: '¿Qué muestra esta ejecución?',
      options: [
        'La luna abrió un hueco en la resonancia, como Mimas en la división de Cassini',
        'El anillo es más delgado en la resonancia y no se ha abierto un hueco claro; la ejecución no reproduce la división de Cassini, y sus partículas nunca chocan, algo de lo que depende un hueco real',
        'El anillo no ha cambiado, así que una resonancia no tiene efecto en un anillo',
        'La resonancia cae en un lugar equivocado, ya que ahí no se abrió ningún hueco',
      ],
      misconceptions: [
        {
          say: 'Mira otra vez el tramo donde cae la resonancia: la ejecución lo adelgaza y no lo vacía, y el carril junto a la luna pastora tampoco queda despejado.',
        },
        {
          say: 'El anillo sí responde en la resonancia: el tramo ahí tiene menos partículas que los tramos a cada lado. El cambio es pequeño, no nulo.',
        },
        {
          say: 'Dónde cae la resonancia lo fija solo la distancia de la luna, la fórmula que usaste en el paso anterior. Que no se abriera un hueco ahí dice lo que el modelo deja fuera, no que el lugar sea erróneo.',
        },
      ],
      because:
        'La ejecución muestra un adelgazamiento en la resonancia, ningún hueco claro y ningún carril claro junto a la luna pastora, en un anillo cuyas partículas nunca chocan. No muestra que un hueco real no pueda abrirse, solo que este modelo no lo hace.',
    },
    'what-rings-tell': {
      title: 'Lo que has deducido',
      body: 'Dentro del límite de Roche un cuerpo que solo la gravedad mantiene unido se deshace, y el límite está al doble de distancia para un cuerpo que puede deformarse que para uno que no. La resonancia de una luna cae en un radio que fija solo su distancia, y la resonancia 2:1 de Mimas queda a menos de 0,6 por ciento del borde de la división de Cassini. Qué abre el hueco, y cuán vacío queda, depende de la masa de la luna y de cómo disipa el anillo, cosa que los instrumentos de aquí dejan fuera.',
    },
  },
};

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m => m.speech([() => import('../messages/why-rings.js')]),
    () => {}
  );
