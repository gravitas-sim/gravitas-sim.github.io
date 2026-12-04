// The words a lesson link needs before its first step is on screen (the lesson panel's own words and its assignment and failure notices): inv, assign, failure. Split from the deferred catalog so that a lesson's first screen does not download the other namespaces; ./es.rest.js holds those and ./es.deferred.js is the two together.
export const ES_OPENING = {
  // --- Tareas para clase --- shown from lazy chunks (the builder, the link bridge, a lesson panel with an assignment open), never a first visit; ensureDeferredMessages() registers them.
  'assign.title': 'Crear una actividad',
  'assign.hint':
    'Elige los pasos que quieres asignar. Los pasos que construyen el mundo del que trata otro paso se añaden solos, y se indican donde corresponden.',
  'assign.close': 'Cerrar',
  'assign.name': 'Nombre de la actividad',
  'assign.intro': 'Instrucciones para el alumnado (opcional)',
  'assign.roster': 'Código de clase o de lista (opcional)',
  'assign.selectAll': 'Seleccionar todo',
  'assign.selectNone': 'Limpiar',
  'assign.count':
    '{chosen} elegidos, {included} incluidos, de {total} de la investigación',
  'assign.build': 'Crear el enlace',
  'assign.print': 'Instrucciones imprimibles',
  'assign.download': 'Guardar como archivo',
  'assign.link': 'Enlace de la actividad',
  'assign.link.ok': 'Son {n} caracteres, un tamaño cómodo.',
  'assign.link.long':
    'Este enlace tiene {n} caracteres, por encima de los {limit} que los clientes de correo y las plataformas de curso transportan con fiabilidad. Con menos pasos sería más corto; un enlace truncado falla en el lado del alumnado, donde nadie puede arreglarlo.',
  'assign.added.setup':
    'Anadido: construye el mundo {scenario} del que trata \u201c{step}\u201d.',
  'assign.added.requires':
    'Anadido: \u201c{step}\u201d usa lo que produce este paso.',
  'assign.added.summary':
    'Se anadieron {n} paso(s) porque los que elegiste tratan sobre los mundos que estos construyen.',
  'assign.subtitle':
    '{n} pasos de {lesson} ({total} en la investigación completa)',
  'assign.print.steps': '{n} pasos',
  'assign.print.open': 'Abre la actividad en esta dirección:',
  'assign.print.id': 'Actividad {id}, emitida el {date}.',
  'assign.print.roster': 'Código de clase: {code}',
  'assign.depth': 'Profundidad',
  'assign.error.nothingSelected': 'Elige al menos un paso.',
  'assign.error.noLesson': 'No se pudo leer esa investigación.',
  'assign.error.unknownSteps':
    'Esta actividad nombra pasos que la investigación no tiene.',
  'assign.error.tooManySteps': 'Una actividad admite como máximo {max} pasos.',
  'assign.error.titleTooLong': 'Ese nombre es demasiado largo.',
  'assign.error.introTooLong': 'Esas instrucciones son demasiado largas.',
  'assign.error.notAnObject': 'Ese enlace no contiene una actividad.',
  'assign.error.wrongKind': 'Ese enlace no es un enlace de actividad.',
  'assign.error.badVersion': 'Ese enlace de actividad está mal formado.',
  'assign.error.newerVersion':
    'Esa actividad se creó con una versión más nueva de Gravitas. Recarga la página e inténtalo de nuevo.',
  'assign.error.badLesson': 'Esa actividad no nombra ninguna investigación.',
  'assign.error.badId': 'Esa actividad no tiene un identificador utilizable.',
  'assign.error.noSteps': 'Esa actividad no contiene ningún paso.',
  'assign.error.badStepId':
    'Esa actividad nombra un paso en un formato que no podemos usar.',
  'assign.error.duplicateSteps': 'Esa actividad lista el mismo paso dos veces.',
  'assign.error.fingerprintMismatch':
    'Ese enlace de actividad está incompleto.',
  'assign.error.badText': 'Ese enlace de actividad está mal formado.',
  'assign.error.unexpectedField':
    'Ese archivo lleva un campo \u201c{field}\u201d, que una actividad nunca tiene. No lo creó esta herramienta y no se ha abierto.',
  'assign.error.notJson': 'Ese archivo no es una actividad.',
  'assign.error.tooLarge':
    'Ese enlace contiene más de lo que un enlace puede llevar, así que no se abrió. Pide la actividad como archivo.',
  'assign.error.corrupt':
    'Ese enlace parece incompleto. Algunos clientes de correo parten los enlaces largos en varias lineas.',
  'assign.error.noStepsLeft':
    'Ninguno de los pasos de esta actividad sigue en la investigación. Probablemente se creó con una versión anterior.',
  'assign.notice.changed':
    'Se han reescrito {n} paso(s) desde que se asigno esto. Esos empiezan en blanco en lugar de mostrar una respuesta a una pregunta que ya no se hace.',
  'assign.notice.missing':
    'Ya no hay {n} paso(s) en la investigación y se han dejado fuera.',
  'assign.notice.unpinned':
    'Esta actividad se creó antes de que las investigaciones vinieran en paquetes con versión. Se abre con {current}, y cualquier paso reescrito desde entonces aparece en blanco.',
  'assign.notice.major':
    'Esta actividad se creó con {pinned}; este Gravitas tiene {current}, una nueva versión principal. Sus pasos pueden haberse reescrito, y los que lo fueron aparecen en blanco.',
  'assign.notice.moved':
    'Esta actividad se creó con {pinned}, del que este Gravitas ya no toma la investigación. Se abre con la investigación tal como es ahora.',
  'assign.error.badPackage': 'Ese enlace de actividad nombra mal su paquete.',

  // --- The investigations panel ------------------------------------------------
  'inv.stage.scale.display':
    'Escala comprimida: todas las estrellas se ven y el orden por tamaño es correcto, pero las proporciones en pantalla no son las del modelo.',
  'inv.stage.scale.true':
    'Escala real: los tamaños ya están en proporción, y las estrellas más pequeñas quedan por debajo de lo que el lienzo puede dibujar. Selecciónalas en la lista.',
  'inv.stage.nothingSelected':
    'Selecciona antes una estrella, en el lienzo o en la lista.',
  'inv.objects.many':
    '{count} objetos en el lienzo. Haz clic en uno para seleccionarlo; la lista vuelve cuando un paso nombra unos pocos.',
  'inv.objects.empty': 'Nada en esta actividad nombra un objeto.',
  'inv.tool.loading': 'Cargando este instrumento…',
  'inv.tool.failed':
    'No se pudo cargar este instrumento. Compruebe la conexión e inténtelo de nuevo.',
  'inv.tool.retry': 'Intentar de nuevo',
  'inv.tool.reloadNeeded':
    'Este instrumento sigue sin poder cargarse. Vuelva a cargar la página para intentarlo de nuevo; sus respuestas se conservan.',
  'inv.tool.reload': 'Volver a cargar la página',
  'inv.tool.start': 'Devolver el instrumento a su posición inicial',
  'inv.tool.pickable':
    'Un diagrama al que puedes apuntar. Haz clic o arrastra para mover el cursor; las flechas también lo mueven, y los deslizadores de abajo hacen lo mismo con números.',
  'inv.error.scenario': 'No se pudo cargar el escenario de este paso.',
  'inv.plot.placeholder': 'Los valores que introduzcas aparecen aquí',
  'inv.plot.title': 'Tus medidas',
  'inv.import.default': 'Usar el objeto seleccionado',
  'inv.import.needObject':
    'Selecciona primero un objeto con una órbita medible.',
  'inv.import.duplicate': 'Ese ya lo has registrado.',
  'inv.import.full':
    'Todas las filas están llenas. Vacía una para importar de nuevo.',
  'inv.take.default': 'Tomar la lectura',
  'inv.take.name': 'Tomar la lectura: {what}',
  'inv.take.predict': 'Haz primero tu predicción.',
  'inv.take.none': '{what} no se muestra, así que no hay nada que leer.',
  'inv.take.done': 'Lectura tomada: {what}, {value}.',
  'inv.take.from': 'Tomado de {what}.',
  'inv.take.typed': 'Escrito por ti.',
  'inv.run.go': 'Ejecutar {run}',
  'inv.run.change': 'Cambiar {param}',
  'inv.run.running': 'Ejecutando {run}. La escena vuelve después.',
  'inv.run.done': 'Ejecución {run} terminada: {readings}.',
  'inv.run.canceled': 'Ejecución cancelada. La escena está como estaba.',
  'inv.run.failed': 'La ejecución no terminó. Inténtalo de nuevo.',
  'inv.run.none': 'No hay escena que ejecutar. Vuelve un paso y regresa.',
  'inv.run.same': 'Cambia {param} antes de la siguiente ejecución.',
  'inv.run.all': 'Ya están todas. Bórralas para empezar.',
  'inv.run.clear': 'Borrar ejecuciones',
  'inv.run.cancel': 'Cancelar ejecución',
  'inv.run.empty': 'Aún no hay ejecuciones.',
  'inv.run.caption': 'Ejecuciones: {param}, y lo que leyó cada una',
  'inv.run.col': 'Ejecución',
  'inv.span.for': 'Intervalo para: {what}',
  'inv.span.title': 'Lectura de un intervalo',
  'inv.span.from': 'Desde',
  'inv.span.to': 'Hasta',
  'inv.span.step': 'Las flechas mueven un límite {step}.',
  'inv.span.pick': 'Elige los dos límites.',
  'inv.span.few': 'Hay menos de dos puntos entre los límites.',
  'inv.span.result':
    '{n} puntos, de {lo} a {hi}: media {mean}, error estándar {se}.',
  'inv.span.clip': 'Los límites se ajustaron a los datos.',
  'inv.span.note':
    'El error estándar es la dispersión de estos puntos dividida por la raíz de su número.',
  'inv.span.take': 'Tomar la lectura del intervalo',
  'inv.span.done':
    'Lectura tomada: {what}, media {mean}, {n} puntos, error estándar {se}.',
  'inv.slip.again': 'Puede intentarlo de nuevo.',
  'inv.action.finish': 'Terminar',
  'inv.action.next': 'Siguiente',
  'inv.probe.unavailable': 'Lectura no disponible',
  // The object list's chips: a role is the author's handle for a body; none here falls back to its key.
  'inv.role.star': 'estrella',
  'inv.role.planet': 'planeta',
  'inv.role.earth': 'Tierra',
  'inv.role.sun': 'Sol',
  'inv.role.mars': 'Marte',
  'inv.role.spacecraft': 'nave',
  'inv.role.starA': 'estrella A',
  'inv.role.starB': 'estrella B',
  'inv.role.io': 'Ío',
  'inv.role.europa': 'Europa',
  'inv.role.ganymede': 'Ganimedes',
  'inv.role.callisto': 'Calisto',
  'inv.role.circular': 'orbitador circular',
  'inv.role.eccentric': 'orbitador excéntrico',
  'inv.role.moon': 'Luna',
  'inv.role.alpha': 'alfa',
  'inv.role.beta': 'beta',
  'inv.role.gamma': 'gamma',
  'inv.role.station': 'estación',
  'inv.role.primary': 'primaria',
  'inv.role.secondary': 'secundaria',
  'inv.role.tracer': 'trazador',
  'inv.role.e': 'planeta e',
  'inv.role.f': 'planeta f',
  'inv.role.g': 'planeta g',
  'inv.role.mercury': 'Mercurio',
  'inv.role.jupiter': 'Júpiter',
  'inv.role.bulge': 'bulbo',
  'inv.role.inner': 'interior',
  'inv.role.middle': 'medio',
  'inv.role.outer': 'exterior',
  'inv.role.venus': 'Venus',
  'inv.role.ceres': 'Ceres',
  'inv.role.neptune': 'Neptuno',
  'inv.role.saturn': 'Saturno',
  'inv.role.dwarf': 'enana',
  'inv.role.giant': 'gigante',
  'inv.role.cursor': 'cursor',
  'inv.role.m020': '0,2 M☉',
  'inv.role.m050': '0,5 M☉',
  'inv.role.m100': '1 M☉',
  'inv.role.m200': '2 M☉',
  'inv.role.m500': '5 M☉',
  'inv.role.m1000': '10 M☉',
  'inv.role.m2000': '20 M☉',
  'inv.role.m4000': '40 M☉',
  'inv.role.a': 'A',
  'inv.role.b': 'B',
  'inv.role.visitor': 'visitante',
  'inv.role.hole': 'agujero negro',
  'inv.role.light': 'más ligera',
  'inv.role.heavy': 'más pesada',
  'inv.role.one': 'una',
  'inv.role.two': 'dos',
  'inv.role.three': 'tres',
  'inv.role.supergiant': 'supergigante',
  'inv.role.main': 'secuencia principal',
  'inv.role.wd': 'enana blanca',
  'inv.role.young': 'joven',
  'inv.role.old': 'vieja',
  'inv.answer.correct': 'Correcto.',
  'inv.evidenceFrom.engine':
    'Aqu\u00ed tu evidencia viene del motor de simulaci\u00f3n: los n\u00fameros se miden sobre cuerpos que integr\u00f3.',
  'inv.evidenceFrom.model':
    'Aqu\u00ed tu evidencia viene de un modelo especializado calculado en un panel, no del motor de simulaci\u00f3n.',
  'inv.evidenceFrom.data':
    'Aqu\u00ed tu evidencia viene de observaciones publicadas, reducidas y mostradas tal como las difundieron sus autores.',
  'inv.evidenceFrom.illustration':
    'Aqu\u00ed tu evidencia viene de un diagrama dibujado para explicar una relaci\u00f3n, no de una medici\u00f3n.',
  'inv.evidenceFrom.computation':
    'Aqu\u00ed tu evidencia viene de un cuaderno de Python que ejecutaste en la p\u00e1gina de c\u00e1lculo, sobre un archivo que escribi\u00f3 Gravitas: los n\u00fameros vienen del cuaderno, no de la simulaci\u00f3n.',
  'inv.answer.saysNothing':
    'Eso parece vac\u00edo. Escribe una o dos frases: qu\u00e9 mediste y c\u00f3mo se compara con lo que predijiste.',
  'inv.answer.recorded': 'Registrado.',
  'inv.answer.model': 'Respuesta modelo mostrada.',
  'inv.plot.point': 'Punto',
  'inv.plot.tableCaption': '{title}: los puntos representados, en números',
  'inv.plot.canvasLabel':
    '{title}: un diagrama de dispersión de {n} puntos. Los mismos puntos están en la tabla de abajo.',
  'inv.predict.held':
    'Tu respuesta queda registrada. No se corrige hasta que llegues a «{title}», para que la decida el experimento y no la clave de respuestas.',
  'inv.predict.youSaid': 'Predijiste: {choice}',
  'inv.predict.right': 'Eso es lo que ocurrió.',
  'inv.predict.wrong': 'Lo que ocurrió en su lugar: {answer}',
  'inv.announce.started': 'Investigación iniciada: {title}',
  'inv.report.building': 'Generando…',
  'inv.report.failed': 'No se pudo generar el informe.',
  'inv.report.download': 'Descargar informe de laboratorio (PDF)',
  'inv.report.downloadHtml': 'Descargar informe de laboratorio (página web)',
  'inv.finish.title': 'Terminado',
  'inv.finish.close': 'Cerrar sin descargar',
  'inv.finish.summary':
    'Has abierto <strong>{visited} de {steps}</strong> pasos y has respondido <strong>{answered} de {graded}</strong> preguntas.',
  'inv.finish.note':
    'Solo necesitas un informe si vas a entregar esto para una calificación. Si estás aquí por tu propio interés, puedes cerrar el panel: tu progreso se guarda de todos modos.',
  'inv.finish.name': 'Tu nombre, tal como debe aparecer en el informe',
  'inv.finish.namePh': 'p. ej., Ada Lovelace',
  'inv.finish.nameErr':
    'Escribe un nombre para que el informe se te pueda atribuir.',
  'inv.finish.back': 'Seguir trabajando',
  'inv.finish.fine':
    'El informe enumera cada pregunta, tus respuestas y cuáles de las comprobadas automáticamente coincidieron. También incluye enlaces que vuelven a abrir exactamente las simulaciones que usaste.',
  'inv.finish.progress': 'Descargar un archivo de progreso',
  'inv.token.show': 'Mostrar el código de entrega',
  'inv.token.label': 'Código de entrega. Pégalo donde te lo pida tu profesor.',
  'inv.token.copy': 'Copiar',
  'inv.token.copied': 'Código de entrega copiado.',
  'inv.token.noCopy': 'No se pudo copiar. Selecciona el texto y cópialo tú.',
  'inv.token.save': 'Descargar como archivo de texto',
  'inv.token.failed':
    'No se pudo generar el código de entrega. El informe en PDF sigue incluyendo todas las respuestas.',
  'inv.field.choose': 'Elige…',
  'inv.field.auto': 'calculado automáticamente',
  'inv.model.compare': 'Comparar con una respuesta modelo',
  'inv.model.writeFirst': 'Escribe primero tu propia respuesta.',
  'inv.answer.change': 'Cambiar respuesta',
  'inv.answer.changed':
    'Respuesta borrada. Tu primera respuesta sigue registrada.',
  'inv.wedge.readout':
    'Cada porción es el <strong>{share} %</strong> del área de la órbita, y el planeta tarda <strong>{time}</strong> en recorrer cada una.',
  'inv.import.added': 'Añadido: {value}.',
  'inv.depth.deeper': 'Profundizar',
  'inv.depth.shallower': 'Menos pasos',
  'inv.answer.needsUncertainty':
    'Da tu valor y su incertidumbre, por ejemplo 8,1 ± 0,2.',
  'inv.progress.steps': '{done} de {total} pasos',
  'inv.card.loading': 'Cargando…',
  'inv.card.review': 'Repasar la investigación',
  'inv.card.start': 'Empezar la investigación',
  'inv.card.resume': 'Continuar en el paso {n}',
  'inv.card.complete': 'Completada',
  'inv.card.seen': '{done} de {total} pasos vistos',
  'inv.card.report': 'Informe de laboratorio',
  'inv.card.series': '{label}, investigación {index} de {of}',
  'failure.corrupt.title': 'No se pueden leer los datos guardados',
  'failure.corrupt.body':
    'No se ha modificado. Consérvalos, exporta una copia o descártalos una vez exportados.',
  'failure.corrupt.keep': 'Conservar',
  'failure.corrupt.export': 'Exportar una copia',
  'failure.corrupt.discard': 'Descartar',
  'inv.filter.search.placeholder': 'Buscar por título, tema o materia',
  'inv.filter.query': 'Búsqueda',
  'inv.filter.subject': 'Materia',
  'inv.filter.subject.any': 'Cualquier materia',
  'inv.filter.subject.option': '{subject} ({n})',
  'inv.filter.length': 'Tiempo necesario',
  'inv.filter.length.any': 'Cualquier duración',
  'inv.filter.length.demo': 'Demostración (25 min o menos)',
  'inv.filter.length.period': 'Una clase (hasta 50 min)',
  'inv.filter.length.long': 'Más de una clase (50 min o más)',
  'inv.filter.calculation': 'Cálculo',
  'inv.filter.calculation.any': 'Cualquier cantidad de cálculo',
  'inv.filter.calculation.none': 'Sin números que calcular',
  'inv.filter.calculation.some': 'Unos pocos números que calcular',
  'inv.filter.calculation.lots': 'Varios números que calcular',
  'inv.filter.progress': 'Progreso',
  'inv.filter.progress.any': 'Cualquier progreso',
  'inv.filter.progress.new': 'Sin empezar',
  'inv.filter.progress.going': 'En curso',
  'inv.filter.progress.done': 'Terminadas',
  'inv.filter.clear': 'Quitar filtros',
  'inv.filter.count': {
    one: '{n} de {total} investigaciones coincide',
    other: '{n} de {total} investigaciones coinciden',
  },
  'inv.tag.chaos': 'Caos',
  'inv.tag.compact-objects': 'Objetos compactos',
  'inv.tag.exoplanets': 'Exoplanetas',
  'inv.tag.galaxies': 'Galaxias',
  'inv.tag.gravity': 'Gravedad',
  'inv.tag.habitability': 'Habitabilidad',
  'inv.tag.observing': 'Observación',
  'inv.tag.orbits': 'Órbitas',
  'inv.tag.resonance': 'Resonancia',
  'inv.tag.solar-system': 'El sistema solar',
  'inv.tag.spaceflight': 'Vuelo espacial',
  'inv.tag.stellar-evolution': 'Evolución estelar',
  'inv.tag.waves': 'Ondas gravitacionales',
  'inv.tag.stars': 'Estrellas',
  'inv.empty.search': 'Nada coincide con «{query}».',
  'inv.empty.filters': 'Ninguna investigación cumple todo eso a la vez.',
  'inv.empty.relax': {
    one: 'Ignorar {filter}: {n} investigación',
    other: 'Ignorar {filter}: {n} investigaciones',
  },
  // --- Los recorridos ---------------------------------------------------------
  'inv.seq.heading': 'Recorridos',
  'inv.seq.intro':
    'Cada investigación se sostiene sola, pero algunas se apoyan en otras. Estos son órdenes que funcionan, con lo que cada paso da por hecho.',
  'inv.seq.all': 'Todas las investigaciones',
  'inv.seq.needs': 'Da por hecho que ya hiciste: {lessons}.',
  'inv.seq.needs.none': 'No da nada por hecho. Empieza aquí.',
  'inv.seq.fit.demo': 'Cabe en una demostración',
  'inv.seq.fit.period': 'Cabe en una clase',
  'inv.seq.fit.long': 'Más larga que una clase',
  'inv.seq.assign':
    'Recorta una actividad más corta de esta investigación con el generador de actividades',
  'inv.seq.sky.title': 'El cielo',
  'inv.seq.sky.blurb':
    'Dónde están las cosas en el cielo y por qué se mueven: el giro de las estrellas, el año del Sol, las fases de la Luna y los eclipses, los lazos de los planetas, y luego planificar una noche en un telescopio. La primera secuencia para un curso introductorio; cada una dura de 10 a 20 minutos.',
  'inv.seq.sky.the-turning-sky':
    'Empieza aquí: coordenadas, tiempo sidéreo y los cuatro minutos.',
  'inv.seq.sky.the-sun-through-the-year':
    'La altura del Sol y la duración del día a lo largo del año, y las estaciones.',
  'inv.seq.sky.phases-and-eclipses':
    'Las fases de la Luna y por qué los eclipses son raros.',
  'inv.seq.sky.wanderers-on-the-sky':
    'Los lazos de los planetas, desde el cielo y desde arriba; va con Por qué Marte va hacia atrás.',
  'inv.seq.sky.plan-a-night':
    'Ponlo a trabajar: elige objetivos para una noche en un telescopio.',

  'inv.seq.gravity.title': 'Gravedad y órbitas',
  'inv.seq.gravity.blurb':
    'De la forma de una órbita a moverse entre dos, y luego un tercer cuerpo, los agujeros negros y las ondas gravitacionales. Empieza con las leyes de Kepler: todo lo demás vuelve a ellas.',
  'inv.seq.gravity.keplers-laws':
    'Las tres leyes, medidas en lugar de recitadas. Todo lo que viene después remite a la elipse y a la relación período–tamaño que encuentras aquí.',
  'inv.seq.gravity.retrograde-motion':
    'La ley de los períodos de Kepler aplicada a un enigma: por qué Marte parece hacer un lazo. Un cambio de marco, no de física.',
  'inv.seq.gravity.power-law-gravity':
    '¿Cómo serían las órbitas si la gravedad decayera de otra manera? Muestra qué partes de las leyes de Kepler dependen del inverso del cuadrado.',
  'inv.seq.gravity.orbital-energy':
    'Por qué una órbita más rápida es más baja. La contabilidad de energía de aquí es lo que hace que un impulso de transferencia tenga sentido en vez de parecer al revés.',
  'inv.seq.gravity.tides':
    'Una gravedad que cambia a lo largo de un cuerpo: por qué los océanos suben dos veces al día y por qué las lunas acaban mirando a su planeta.',
  'inv.seq.gravity.hohmann-transfer':
    'La forma más barata de pasar entre dos órbitas circulares, planificada y volada. Corta como para hacerla en demostración una vez asentado el argumento energético.',
  'inv.seq.gravity.gravity-assist':
    'La otra forma de cambiar de órbita: tomar prestado de un planeta en vez de gastar combustible. Acompaña a la investigación de transferencia más que continuarla.',
  'inv.seq.gravity.lagrange-points':
    'Los puntos de equilibrio del problema restringido y el marco giratorio donde viven. Ese marco es en lo que se apoya la siguiente investigación.',
  'inv.seq.gravity.when-orbits-lock':
    'La introducción más suave a un tercer cuerpo: pequeños tirones repetidos que se suman. Solo necesita el modelo de dos cuerpos.',
  'inv.seq.gravity.butterfly-effect':
    'Dependencia sensible, medida con una separación que ves crecer. Mucho más convincente después de haber visto una órbita que se queda donde está.',
  'inv.seq.gravity.black-holes':
    'La energía orbital llevada al límite: ¿cuánto se puede acercar algo en órbita y qué significa escapar cuando nada escapa?',
  'inv.seq.gravity.what-is-a-gravitational-wave':
    'No supone física previa y no hay nada que leer antes. Qué tiene que estar moviéndose, qué viaja, qué se estira y cómo lo nota un instrumento.',
  'inv.seq.gravity.listening-to-spacetime':
    'El mismo instrumento llevado mucho más lejos: medir una fuente a partir de su señal, y comparar un modelo con lo que dos detectores registraron de verdad. Mucho más fácil si has hecho la primera, pero no depende de ella.',
  'inv.seq.light.title': 'Luz y estrellas',
  'inv.seq.light.blurb':
    'Lo que lleva la luz de las estrellas: color y temperatura, líneas espectrales y movimiento, y luego qué son las estrellas, cómo se pesan, cómo funcionan por dentro y cómo terminan. Las trece primeras son el camino, y las tres primeras duran de 15 a 25 minutos; las doce de «En profundidad» van más lejos: espectros y gravedad, el diagrama HR, las vidas de las estrellas en números, masas y radios, poblaciones, rotación y erupciones, explosiones y las variables que miden distancias. Cada investigación dice lo que deja fuera.',
  'inv.seq.light.color-and-temperature':
    'Empieza aquí: por qué una estrella caliente es azul y una fría roja, y cómo leer una temperatura en un color.',
  'inv.seq.light.what-a-spectrum-is-made-of':
    'Un espectro dividido en sus tipos: continuo, de emisión y de absorción, y lo que cada uno dice del gas.',
  'inv.seq.light.lines-and-motion':
    'Las mismas líneas, desplazadas: la velocidad en la línea de visión a partir del efecto Doppler.',
  'inv.seq.light.a-universe-of-stars':
    'Brillo, distancia y luminosidad juntos: el diagrama de Hertzsprung–Russell, hecho con estrellas reales. No hace falta otra investigación antes.',
  'inv.seq.light.weighing-stars':
    'Órbitas de binarias convertidas en masas: la única forma directa de pesar una estrella.',
  'inv.seq.light.scaling-the-main-sequence':
    'Por qué las estrellas más masivas brillan tanto más: las leyes de escala que salen del equilibrio interior de una estrella.',
  'inv.seq.light.inside-a-star':
    'El equilibrio que sostiene una estrella y lo que cambia cuando se rompe. Necesita antes Las vidas de las estrellas.',
  'inv.seq.light.lives-of-stars':
    'Sigue estrellas de distintas masas del nacimiento a la muerte y lee sus edades en el diagrama.',
  'inv.seq.light.the-limit':
    'Donde acaba la muerte de una estrella: el límite de masa de una enana blanca y lo que hay más allá.',
  'inv.seq.light.two-clusters-two-ages':
    'Ajusta una edad y una distancia a dos cúmulos sintéticos, y mira cuánto se mueve la edad al cambiar la metalicidad supuesta.',
  'inv.seq.light.how-old-is-this-white-dwarf':
    'Lee cuánto tiempo lleva enfriándose una enana blanca y mantén el error de la ley de enfriamiento aparte de la incertidumbre de la medida. Necesita antes El límite.',
  'inv.seq.light.from-star-to-remnant':
    'De la masa con que nace una estrella a lo que deja: una enana blanca, una estrella de neutrones o un agujero negro, con las probabilidades. Necesita antes El límite y Las vidas de las estrellas.',
  'inv.seq.light.cluster-membership':
    'Datos reales de un cúmulo real: qué estrellas pertenecen a él, según sus movimientos. Usa el diagrama y la idea de población.',
  'inv.seq.planets.title': 'Planetas y exoplanetas',
  'inv.seq.planets.blurb':
    'Los dos métodos que han encontrado casi todos los planetas conocidos, usados juntos en una estrella desconocida, y luego si algún lugar es habitable y qué hacen dos estrellas a un planeta. Investigaciones largas: planea dos sesiones o deja parte para casa. Mejor después de Gravedad y órbitas.',
  'inv.seq.planets.transit-photometry':
    'Profundidad, duración y ruido, a partir de una curva de luz que mides tú. El vocabulario que usa el resto del recorrido.',
  'inv.seq.planets.radial-velocity':
    'La otra mitad del cuadro: lo que hace la estrella. El tránsito da el tamaño, esto da la masa, y ninguno por separado da una densidad.',
  'inv.seq.planets.detect-this-planet':
    'Un sistema desconocido con los dos instrumentos y sin solucionario. Vale la pena solo cuando ambos métodos resultan familiares.',
  'inv.seq.planets.design-the-schedule':
    'El mismo argumento en el instrumento real, donde la campaña dura minutos y no se puede rebobinar. Haz antes la versión analítica; esta te pide planificar tú la observación.',
  'inv.seq.planets.goldilocks-question':
    'Qué dice y qué no dice una detección sobre si algún sitio es habitable. Necesita la investigación de tránsitos; la de velocidad radial ayuda.',
  'inv.seq.planets.extending-an-experiment':
    'Un experimento de veinte planetas ampliado en Python a una poblaci\u00f3n, con lo que cubre su intervalo y lo que no. Necesita la p\u00e1gina de c\u00e1lculo y conexi\u00f3n.',
  'inv.seq.planets.refitting-a-transit':
    'El modelo de tr\u00e1nsito del panel de ajuste, ajustado de nuevo por otro camino en Python, y qu\u00e9 cambia el camino. Necesita la p\u00e1gina de c\u00e1lculo y conexi\u00f3n.',
  'inv.seq.planets.what-is-it-made-of':
    'El radio, la masa y la densidad de un planeta con la incertidumbre declarada de la estrella dentro: cuánto de cada uno es de la estrella, qué hace una estrella mal declarada y qué puede y qué no puede decir una densidad.',
  'inv.seq.planets.how-many-earths':
    'Un sondeo lista los planetas que podía ver. ¿Cuántos podía haber visto, en qué se convierte una cuenta de lo encontrado para ser una tasa y qué dice una casilla sin ninguno, o una que el sondeo apenas podía ver?',
  'inv.seq.planets.what-kinds-of-planets-exist':
    'Planetas ordenados por densidad media en un diagrama masa-radio, y la cuadrícula de tamaños y periodos de un sondeo leída frente a lo que podía ver: qué dice y qué no dice una densidad, en qué convierten una tasa unos pocos listados y por qué un diagrama no puede decir si un planeta conserva una atmósfera.',
  'inv.seq.planets.the-transit-that-was-a-star':
    'Cuatro candidatos cuyas caídas eran una estrella: qué significan las profundidades alternas, por qué un par igual supera dos pruebas, cómo una imagen diferencia rechaza una mezcla y por qué una demasiado cercana la supera, y qué hace una vecina al radio de un planeta real.',
  'inv.seq.planets.planning-a-transit-campaign':
    'Un planeta con una efeméride conocida, un telescopio y dos semanas de noches: qué tránsitos caben enteros en la ventana, qué deja el tiempo y por qué una cadencia de búsqueda de periodo y un objetivo que está arriba demasiado poco hacen fracasar una campaña.',
  'inv.seq.planets.one-planet-every-method':
    'Un planeta sintético por el tránsito, la curva de velocidades, el ajuste conjunto y la lista de comprobación: una densidad con la parte de su incertidumbre que es de la estrella, un candidato que superó las pruebas pero no se validó y qué debe llevar un informe por cada registro.',
  'inv.seq.planets.planet-or-not':
    'Ocho candidatos sint\u00e9ticos verificados con profundidades impares y pares, una b\u00fasqueda de segundo eclipse y una prueba del centroide, y lo que no significa una lista aprobada. Algunos no se pueden decidir.',
  'inv.seq.planets.why-we-cannot-see-earth':
    'Dos problemas distintos, un ángulo y un contraste: dónde está la Tierra en el cielo a diez pársecs, cuánto más débil que su estrella es, y por qué λ/D no es el ángulo de trabajo interno de un coronógrafo.',
  'inv.seq.planets.architectures':
    'Los planetas hallados por imagen directa y los planetas del sistema solar en un diagrama logarítmico: qué puede encontrar la imagen directa, y por qué la muestra de un método no es una población.',
  'inv.seq.planets.two-periodograms':
    'Un periodograma de Lomb-Scargle y uno de m\u00ednimos cuadrados de caja de una curva de luz, y qu\u00e9 puede afirmar un per\u00edodo de un periodograma. Necesita la p\u00e1gina de c\u00e1lculo y conexi\u00f3n.',
  'inv.seq.planets.sampling-a-posterior':
    'La posterior de un tr\u00e1nsito muestreada en Python, con las comprobaciones de convergencia que deciden cu\u00e1ndo puede citarse su intervalo. Necesita la p\u00e1gina de c\u00e1lculo y conexi\u00f3n.',
  'inv.seq.planets.the-clock-that-drifts':
    'Mide cuándo transita un planeta y lee la onda que un segundo planeta escribe en los instantes. Necesita antes la fotometría de tránsitos.',
  'inv.seq.gravity.integrators-in-practice':
    'Cuatro integradores comparados por la energ\u00eda que pierden en un sistema real, en Python. Necesita la p\u00e1gina de c\u00e1lculo y conexi\u00f3n.',
  'inv.seq.planets.why-venus-is-hot':
    'Por qué un planeta puede estar más caliente de lo que la luz solar sola lo deja: la Tierra y Venus.',
  'inv.seq.planets.two-greenhouse-models':
    'Dos modelos de efecto invernadero para un planeta, y por qué sus números libres difieren.',
  'inv.seq.planets.the-turning-sun':
    'Catorce días de imágenes del Sol: dónde está una mancha, con qué rapidez gira un grupo visto desde la Tierra y respecto de las estrellas, y qué pueden y qué no pueden mostrar dos grupos.',
  'inv.seq.planets.the-suns-power':
    'Un flujo medido en la Tierra llevado a una unidad astronómica, la luminosidad y la temperatura del Sol, y lo que deja fuera el intervalo de una media.',
  'inv.seq.planets.the-gaps-in-the-belt':
    'Un catálogo real de 8 886 asteroides numerados: cuán profundos son los huecos en las resonancias de Júpiter frente a una línea base suave, con un intervalo, y dónde dice el método que no puede distinguir.',
  'inv.seq.planets.how-fast-does-it-spin':
    'Una curva de luz sintética: el periodo de rotación a partir del periodograma, la amplitud y la cota que da de la forma, y qué oculta un punto por noche.',
  'inv.seq.planets.how-hot-is-the-day-side': 'Eclipse y calor del lado diurno.',
  'inv.seq.planets.phases-and-albedo': 'Una curva de fase y un albedo.',
  'inv.seq.planets.why-rings':
    'Por qué los anillos están dentro del límite de Roche de un planeta, y qué despeja en uno la resonancia de una luna.',
  'inv.seq.planets.tides-that-move-the-moon':
    'La marea de la Luna sobre la Tierra empuja a la Luna hacia fuera y alarga el día, hasta que el modelo se corre hacia atrás.',
  'inv.seq.planets.ios-fire':
    'La marea de Júpiter flexiona a Ío: el calor de una órbita, y por qué la fórmula da una cota.',
  'inv.seq.planets.binary-star-planets':
    'Estabilidad, resonancia y caos a la vez, decidiendo dónde puede sobrevivir un planeta alrededor de dos estrellas.',
  'inv.seq.solar.title': 'Planetas y el Sol',
  'inv.seq.solar.blurb':
    'El sistema solar como unidad: su escala, luego los mundos y sus atmósferas, los cráteres, las lunas, los anillos y las mareas, los cuerpos pequeños, los cometas y el Sol, y después las mismas investigaciones en las profundidades de especialidad y superior. Investigaciones cortas; las de curso general van primero. Aún no están aquí, con los motivos en el paquete de curso: cómo se comparan los mundos por dentro, marcar una superficie de Marte, el clima espacial y el ciclo de manchas solares, y las edades absolutas de los cráteres. Mejor tras Gravedad y órbitas.',
  'inv.seq.solar.the-scale-of-the-solar-system':
    'Distancias verdaderas, tiempo de la luz y una maqueta: los tamaños y los espacios entre ellos.',
  'inv.seq.solar.why-venus-is-hot':
    'Lo que da la luz del Sol a un planeta solo, y el hueco que cierra un efecto invernadero.',
  'inv.seq.solar.which-surface-is-older':
    'Contar cráteres para ordenar superficies por edad, sin calendario.',
  'inv.seq.solar.moons-of-the-giants':
    'Tres lunas que llevan el paso, y qué puede y qué no puede probar un casi 2.',
  'inv.seq.solar.why-rings':
    'Por qué un anillo y no una luna: el límite de Roche y las resonancias en un anillo.',
  'inv.seq.solar.tides-that-move-the-moon':
    'Cómo las mareas empujan a una luna hacia fuera, y qué le cuesta eso al giro del planeta.',
  'inv.seq.solar.ios-fire':
    'De dónde viene el calor de Ío, acotado por lo que nadie sabe de su interior.',
  'inv.seq.solar.the-gaps-in-the-belt':
    'Un catálogo real de asteroides: dónde no están, y por qué.',
  'inv.seq.solar.how-fast-does-it-spin':
    'Un periodo de rotación y una cota de la forma a partir de una curva de luz sintética.',
  'inv.seq.solar.comets-and-the-sun':
    'Los dos extremos de la órbita de un cometa, su calor en cada uno y hacia dónde apunta la cola.',
  'inv.seq.solar.the-turning-sun':
    'Una tasa de rotación a partir de una mancha, y una corrección por el propio movimiento de la Tierra.',
  'inv.seq.solar.the-suns-power':
    'La potencia del Sol a partir de un flujo medido en la Tierra.',
  'inv.seq.solar.goldilocks-question':
    'Por qué una zona habitable tiene bordes, y qué los mueve.',
  'inv.seq.solar.craters-by-size':
    'La distribución de tamaños de cráteres y lo que dice de una superficie. Requiere ¿Qué superficie es más antigua?',
  'inv.seq.solar.how-hot-is-the-day-side':
    'La profundidad del eclipse como calor, en la profundidad de especialidad. Requiere Por qué Venus es tan caliente.',
  'inv.seq.solar.weighing-jupiter':
    'La tercera ley de Kepler con cuatro lunas: la masa de un planeta a partir de sus satélites.',
  'inv.seq.solar.two-greenhouse-models':
    'Dos modelos de efecto invernadero y qué deja fuera cada uno, en la profundidad superior. Requiere Por qué Venus es tan caliente.',
  'inv.seq.solar.what-a-crater-diameter-is-worth':
    'Lo que dice y lo que no dice el diámetro de un cráter, en la profundidad superior. Requiere ¿Qué superficie es más antigua?',
  'inv.seq.solar.when-orbits-lock':
    'El argumento de Laplace librando durante años: qué prueba una resonancia. Larga.',
  'inv.seq.galaxies.title': 'Galaxias y el universo',
  'inv.seq.galaxies.blurb':
    'Nuestro lugar en la Vía Láctea, la masa que no vemos, la luz curvada por la gravedad, la escalera de distancias desde las estrellas variables y el universo en expansión. Investigaciones cortas en tres grupos. Mejor después de Gravedad y órbitas y de Luz y estrellas.',
  'inv.seq.galaxies.the-suns-motion':
    'Empieza aquí: el movimiento del propio Sol por la Galaxia, a partir de las estrellas que lo rodean.',
  'inv.seq.galaxies.the-rotating-disk':
    'Cómo gira todo el disco y por qué la curva de rotación no es la que predice la materia visible.',
  'inv.seq.galaxies.how-far-and-how-sure':
    'Lo que respalda una paralaje de Gaia: una verosimilitud de la distancia, su intervalo, un l\u00edmite inferior o nada cuando la paralaje es d\u00e9bil, y qu\u00e9 a\u00f1aden una distribuci\u00f3n previa y el punto cero.',
  'inv.seq.galaxies.what-gaia-does-not-see':
    'Una muestra de Gaia son las estrellas que pasaron sus cortes: lo que quita cada corte de NGC 2420, c\u00f3mo cambia de forma el diagrama y c\u00f3mo se mueve la distancia del c\u00famulo.',
  'inv.seq.galaxies.missing-mass':
    'La curva de rotación convertida en masa: la evidencia de la materia oscura, con galaxias reales.',
  'inv.seq.galaxies.bending-light':
    'La gravedad curva la luz: el ángulo de deflexión y lo que hace falta para verlo. La primera de tres sobre lentes.',
  'inv.seq.galaxies.einstein-rings-and-arcs':
    'Una galaxia como lente: anillos y arcos, y una segunda manera de pesar lo que no vemos.',
  'inv.seq.galaxies.a-lens-passing-by':
    'Una sola estrella como lente: el aumento de brillo que delata un planeta solitario o un objeto oscuro.',
  'inv.seq.galaxies.the-beat-of-a-star':
    'Comienzo de la escalera de distancias: una estrella cuya luz late, y cómo leer su período.',
  'inv.seq.galaxies.which-kind-of-variable':
    'No toda variable es una vela estándar: distingue los tipos por la forma de la curva.',
  'inv.seq.galaxies.leavitts-law':
    'Período y luminosidad unidos: la relación que convirtió a las cefeidas en reglas.',
  'inv.seq.galaxies.the-first-rung':
    'Calibra el peldaño con una cefeida cercana y úsalo para llegar a otra galaxia.',
  'inv.seq.galaxies.the-metallicity-term':
    'El peldaño con un segundo mando: cómo el contenido de metales de una cefeida mueve una distancia y cuánta certeza tenemos.',
  'inv.seq.galaxies.standard-candles':
    'Las supernovas como velas estándar: hasta dónde se ve una explosión brillante y uniforme, y lo que dice de la expansión.',
  'inv.seq.galaxies.the-expanding-universe':
    'Las distancias se encuentran con los corrimientos al rojo: la ley de Hubble, la expansión y su ritmo, con galaxias reales.',
  'inv.seq.galaxies.the-shape-of-expansion':
    'Ajusta la historia de la expansión para ver de qué está hecho el universo. La más cuantitativa del grupo.',
  'inv.seq.galaxies.where-galaxies-live':
    'La última vista: las galaxias en el espacio y lo que dice su agrupamiento. Necesita la expansión, no el ajuste.',
  'inv.seq.observing.title': 'Observar y medir',
  'inv.seq.observing.blurb':
    'Cómo aprender algo cierto con un telescopio: qué afirman una medición y su incertidumbre, elegir objetivos, programar una sesión, medir espectros y curvas de luz y preguntar qué deja fuera un sondeo. Usa la profundidad cuantitativa donde la hay. Mejor después de El cielo.',
  'inv.seq.observing.what-is-a-measurement':
    'Empieza aquí: marca una estrella sintética una y otra vez, y lee la media, su error estándar y lo que compran más marcas.',
  'inv.seq.observing.what-does-plus-minus-claim':
    'Cuenta con qué frecuencia un más-menos declarado contiene la verdad, y por qué un instrumento preciso y sesgado se equivoca con seguridad.',
  'inv.seq.observing.when-the-method-must-refuse':
    'Datos que solo fijan un producto de dos parámetros, y un modelo que no describe los datos: qué informa un análisis honesto en lugar de un número.',
  'inv.seq.observing.plan-a-night':
    'Elige objetivos para una noche en un telescopio, con la hora y el lugar del Laboratorio del cielo.',
  'inv.seq.observing.twelve-nights':
    'Una campaña real de doce noches: el clima, la Luna y lo que te cuesta el calendario.',
  'inv.seq.observing.what-a-spectrum-is-made-of':
    'Lee un espectro de forma cuantitativa: dónde están las líneas y qué tan intensas son.',
  'inv.seq.observing.lines-and-motion':
    'Mide un desplazamiento de longitud de onda y conviértelo en velocidad.',
  'inv.seq.observing.what-a-ccd-records':
    'Lo que añade la cámara antes de la medida: imágenes de sesgo, oscuras y de campo plano, un rayo cósmico y una estrella saturada, con imágenes sintéticas de verdad conocida.',
  'inv.seq.observing.signal-noise-and-exposure':
    'Cuánto exponer: el ruido de una medida, qué limita a una estrella brillante y a una débil, y qué cuesta un cielo brillante. Necesita las imágenes de calibración.',
  'inv.seq.observing.a-variable-star-from-frames':
    'Fotometría diferencial de cuarenta imágenes: una estrella de comparación quita la nube, y una estrella de control dice si una variación es real. Necesita las imágenes de calibración.',
  'inv.seq.observing.measuring-the-moon':
    'Una imagen real de la Luna: dale una escala a partir de una longitud conocida y mide una llanura oscura en kilómetros.',
  'inv.seq.observing.how-far-is-that-star':
    'Un desplazamiento, un movimiento y un paralaje a partir de catorce posiciones de una estrella: una distancia con un intervalo.',
  'inv.seq.observing.a-binary-stars-orbit':
    'Las posiciones durante dieciséis años fijan una órbita y la masa del par, y dejan abierto lo demás.',
  'inv.seq.observing.weighing-jupiter':
    'Pesa Júpiter con cuatro lunas: un ritmo de observación que puede medir a Ío, una sinusoide para cada una y la tercera ley de Kepler con una incertidumbre.',
  'inv.seq.observing.which-surface-is-older':
    'Cuál de dos superficies es más antigua: cráteres por área en dos regiones de la Luna y de Marte, un cociente de densidades con su intervalo y lo que supone.',
  'inv.seq.observing.craters-by-size':
    'El gráfico de tamaño y frecuencia de los cráteres con sus barras de error, una pendiente con su intervalo y un recuento que se queda corto. Necesita la primera investigación de cráteres.',
  'inv.seq.observing.what-a-crater-diameter-is-worth':
    'Un círculo en un mapa: el diámetro, los cuatro términos de su incertidumbre y por qué no se da una edad en años. Necesita la primera investigación de cráteres.',
  'inv.seq.observing.what-is-in-this-field':
    'Lo que lista un detector no es lo que hay: una lista de fuentes con dos umbrales, el ancho de las estrellas y la curva de completitud con estrellas añadidas al cuadro.',
  'inv.seq.observing.transit-photometry':
    'Mide profundidad, duración y ruido en una curva de luz: la fotometría de la que depende lo demás.',
  'inv.seq.observing.design-the-schedule':
    'Planea una campaña de observación para un planeta: cuándo mirar y por cuánto tiempo, con las noches que tienes.',
  'inv.seq.observing.who-gets-counted':
    'Comienzo del grupo de efectos de selección: un sondeo cuenta solo lo que puede ver.',
  'inv.seq.observing.why-the-bright-ones-win':
    'El sesgo de brillo, hecho cuantitativo: por qué la muestra no es la población.',
  'inv.seq.observing.two-stars-eclipsing':
    'Qué estrella es más caliente y cuál es menor por dos eclipses, y qué puede y qué no puede fijar un ajuste del par.',
  'inv.seq.observing.weighing-the-stars-for-real':
    'Pesar dos estrellas con su efecto Doppler y un eclipse, y por qué las velocidades solas dan solo un mínimo.',
  'inv.seq.observing.how-fast-does-the-star-spin':
    'Leer el período de rotación de una estrella a partir de sus manchas, y por qué la luz sola puede dejar abierto un segundo período.',
  'inv.seq.observing.flares':
    'Hallar erupciones en la luz de una enana roja, sus duraciones equivalentes y con qué frecuencia ocurre cada tamaño.',
  'inv.seq.observing.why-the-period-is-wrong':
    'Por qué un período con una visita por noche puede salir mal, y cómo decide la cadencia.',
  'inv.seq.observing.deep-or-wide':
    'Qué encuentra más: las mismas noches en exposiciones largas sobre un área pequeña o en cortas sobre una grande.',
  'inv.seq.observing.two-telescopes-one-question':
    'Un objetivo, dos telescopios: por qué el grande tarda aproximadamente 1 entre 65 del tiempo.',
  'inv.seq.observing.propose-an-observation':
    'Diseña un censo para un objetivo declarado, predice qué encuentra y justifica el plan: muchos planes son correctos.',
  'inv.seq.observing.plan-an-exposure':
    'Convierte la ecuación del CCD en un plan: cuánto exponer y qué lo limita.',
  'inv.seq.observing.the-completeness-curve':
    'Pon un número a lo que un sondeo pierde y corrígelo.',
  'inv.seq.observing.what-a-telescope-resolves':
    'Qué hacen la apertura y el aire con un par de estrellas.',
  'inv.seq.observing.why-two-lines-become-one':
    'Por qué un espectrógrafo puede mostrar dos líneas como una, y qué cuesta una escala de longitud de onda.',
  'inv.seq.observing.the-saturated-star':
    'Por qué la estrella más brillante tiene la magnitud equivocada, y qué hacen el desbordamiento y los rayos cósmicos.',
  'inv.seq.observing.counts-to-magnitudes':
    'Por qué una estrella se ve más débil cerca del horizonte, y cómo una noche de patrones da magnitudes.',
  'inv.seq.instruments.title': 'Observación e instrumentos',
  'inv.seq.instruments.blurb':
    'La unidad de observación de principio a fin: el telescopio y lo que resuelve, el detector y las imágenes que hace, la exposición, el cielo detrás de la estrella, las coordenadas y el tiempo, la calibración hasta una magnitud, los espectros, la cadencia y el diseño de sondeos, luego una noche trazada del plan al informe y la cadena entera como un solo cálculo. Primero las investigaciones cortas; las de conexión y la final, al final. Mejor después de El cielo.',
  'inv.seq.instruments.what-a-ccd-records':
    'Imágenes de sesgo, oscuridad y campo plano: lo que hay que quitar a la luz de una estrella antes de que sea una medida.',
  'inv.seq.instruments.what-a-telescope-resolves':
    'Qué puede separar un telescopio: el límite de difracción frente al seeing.',
  'inv.seq.instruments.deep-or-wide':
    'Qué encuentra más: las mismas noches como exposiciones largas en poca área o cortas en mucha.',
  'inv.seq.instruments.two-telescopes-one-question':
    'Un objetivo, dos telescopios: por qué el grande tarda cerca de 1 de cada 65 del tiempo.',
  'inv.seq.instruments.signal-noise-and-exposure':
    'Cuánto exponer para alcanzar una señal a ruido, y por qué cuatro veces la luz no es cuatro veces la calidad.',
  'inv.seq.instruments.plan-an-exposure':
    'Convertir la ecuación del CCD en un plan: cuánto tiempo y qué lo limita.',
  'inv.seq.instruments.which-instrument-for-which-question':
    'Cinco instalaciones de la biblioteca y la propiedad que decide la elección: luz, píxeles, campo o longitud de onda.',
  'inv.seq.instruments.the-sky-background':
    'El cielo como una luz propia: qué cuesta en exposición y cuándo importa la Luna.',
  'inv.seq.instruments.coordinates-and-time':
    'Tiempo sidéreo, ángulo horario y precesión: por qué una posición de catálogo tiene una época.',
  'inv.seq.instruments.the-saturated-star':
    'Por qué la estrella más brillante de la imagen tiene la magnitud equivocada, y dónde es segura una medida.',
  'inv.seq.instruments.why-two-lines-become-one':
    'Por qué un espectrógrafo puede mostrar dos líneas como una, y cómo se calibra una escala de longitudes de onda con un arco.',
  'inv.seq.instruments.counts-to-magnitudes':
    'Por qué una estrella se ve más débil cerca del horizonte, y cómo una noche de patrones da magnitudes.',
  'inv.seq.instruments.why-the-period-is-wrong':
    'Por qué un periodo de una visita por noche puede ser erróneo, y cómo lo decide la cadencia.',
  'inv.seq.instruments.design-the-schedule':
    'Ocho noches en el instrumento real: las horas que eliges deciden la respuesta.',
  'inv.seq.instruments.a-variable-star-from-frames':
    'Fotometría diferencial de cuarenta imágenes: por qué una estrella de comparación quita la nube.',
  'inv.seq.instruments.what-is-in-this-field':
    'Las fuentes que lista un detector, el ancho de las estrellas y lo débil que puede ver una búsqueda.',
  'inv.seq.instruments.a-night-at-the-telescope':
    'Una observación de principio a fin: planificar, exponer, calibrar, medir e informar, con el número que cada estación entrega.',
  'inv.seq.instruments.propose-an-observation':
    'Diseñar un sondeo para un objetivo dado, predecir lo que encuentra y justificar el plan: muchos planes son correctos.',
  'inv.seq.instruments.from-photons-to-a-number':
    'La cadena entera como un cálculo trazado, con la incertidumbre arrastrada en cada paso.',
  'inv.seq.light.spectra-tell-temperature-and-gravity':
    'Cuatro espectros reales: por qué una línea no es un termómetro y qué hace la gravedad a una línea.',
  'inv.seq.light.reading-the-hr-diagram':
    'Las regiones del diagrama, cómo una distancia pone una estrella en él y por qué la secuencia principal es una banda.',
  'inv.seq.light.a-stars-life-in-numbers':
    'Las vidas en la secuencia principal en números, por qué mueren primero las más pesadas y el punto de giro como reloj.',
  'inv.seq.light.two-stars-eclipsing':
    'Un par eclipsante: los radios y los límites de lo que identifica la curva de luz.',
  'inv.seq.light.weighing-the-stars-for-real':
    'Masas y radios a partir de velocidades y eclipses juntos, con sus intervalos.',
  'inv.seq.light.populations-i-and-ii':
    'Estrellas ricas y pobres en metales: lo que hace a una edad la metalicidad supuesta y qué estrellas viejas sobreviven.',
  'inv.seq.light.how-fast-does-the-star-spin':
    'El período de rotación de una estrella a partir de sus manchas, con los alias que engañan.',
  'inv.seq.light.flares':
    'Las erupciones como energía liberada: tasas, duraciones y lo que puede ver un sondeo.',
  'inv.seq.light.when-a-star-explodes':
    'Qué estrellas colapsan, y qué libera un colapso frente a la explosión que vemos.',
  'inv.seq.light.leavitts-law':
    'Las cefeidas: el período da la luminosidad, y con ella una distancia.',
  'inv.seq.light.the-metallicity-term':
    'Un término de contenido de metales en la relación de las cefeidas, y dónde se detiene su calibración.',
  'inv.seq.light.which-kind-of-variable':
    'Distinguir estrellas variables por período, amplitud y forma, conservando la ambigüedad.',
  'inv.seq.depth.core': 'Profundidad básica',
  'inv.seq.depth.quantitative': 'Profundidad cuantitativa',
  'inv.seq.depth.advanced': 'Profundidad avanzada',
  'inv.summary.about': 'unas {h} horas',
  'inv.summary.range': '{l}–{h} horas',
  'inv.summary.work': '{hours} de trabajo',
  'inv.summary.level': 'Todas de nivel {level}.',
  'inv.summary.lessons': {
    one: '{n} investigación',
    other: '{n} investigaciones',
  },
  'inv.summary.steps': { one: '{n} paso', other: '{n} pasos' },
  'inv.summary.complete': '{n} completada',
  'inv.summary.going': '{n} en curso',
  'inv.card.objectives': { one: '{n} objetivo', other: '{n} objetivos' },
  'inv.card.objectivesShow': 'Objetivos de aprendizaje',
  'inv.step.counter': 'Paso {n} de {total}',
  'inv.step.kind.read': 'lectura',
  'inv.step.kind.predict': 'predicción',
  'inv.step.kind.explore': 'exploración',
  'inv.step.kind.measure': 'medida',
  'inv.step.kind.question': 'pregunta',
  'inv.step.kind.ellipse': 'exploración',
  'inv.step.kind.wedges': 'exploración',
  'inv.save.link': 'Ver todo en Mi trabajo',
  'inv.save.saved':
    'Tus respuestas, los valores de los deslizadores y las pistas se guardan en este dispositivo.',
  'inv.save.full':
    'No se guarda: este navegador no tiene espacio para ello (su almacenamiento est\u00e1 lleno o este registro es demasiado grande). Tus respuestas se conservan en esta p\u00e1gina mientras siga abierta.',
  'inv.save.unavailable':
    'No se guarda: este navegador no permite guardar (la navegaci\u00f3n privada suele impedirlo). Tus respuestas se conservan en esta p\u00e1gina mientras siga abierta.',
  'inv.save.preview': 'Vista previa de estudiante: no se guarda nada.',
  'inv.save.authoring':
    'Vista previa de autor\u00eda: no se guarda nada y no se toca el progreso de ning\u00fan estudiante.',
  'inv.save.foreign':
    'Se encontró progreso guardado por una versión más reciente de Gravitas y se ha dejado intacto. Tus respuestas funcionan aquí, pero no se están guardando.',
  'inv.progress.migrated':
    'Se han recuperado {n} respuestas guardadas de un formato anterior, emparejadas por posición. Si esta investigación ha cambiado desde la última vez que la abriste, comprueba que cada respuesta esté en la pregunta que pretendías.',
  'inv.progress.removedSteps':
    'Se guardaron {n} respuestas de pasos que esta investigación ya no tiene (versión anterior).',
  'inv.progress.foreign':
    'Tu progreso guardado de esta investigación lo escribió una versión más reciente de Gravitas y no se ha podido leer. Se ha dejado tal cual en lugar de sobrescribirlo.',
  'inv.backup.downloaded': 'Copia del progreso descargada.',
  'inv.backup.restored': 'Progreso restaurado.',
  'inv.backup.restoredMoved':
    'Progreso restaurado. {moved} respuestas se asociaron a pasos que han cambiado de sitio desde la copia.',
  'inv.backup.restoredPartly':
    'Progreso restaurado. Se omitieron las respuestas de la copia a pasos que esta investigaci\u00f3n no tiene.',
  'inv.backup.restoredUncertain':
    'Se restauraron {applied} respuestas. {n} no se pudieron ubicar porque sus pasos han cambiado desde que se hizo la copia; siguen estando en el archivo que restauraste.',
  'inv.backup.tooLarge':
    'Ese archivo es demasiado grande para ser una copia del progreso.',
  'inv.backup.notJson': 'Ese archivo no se puede leer como JSON.',
  'inv.backup.failed': 'No se pudo leer esa copia de seguridad.',
  'inv.backup.invalid.notAnObject': 'Ese archivo no es una copia del progreso.',
  'inv.backup.invalid.notABackup':
    'Es un archivo JSON, pero no una copia de progreso de Gravitas.',
  'inv.backup.invalid.noVersion':
    'Esa copia no tiene versi\u00f3n y no se puede leer con seguridad.',
  'inv.backup.invalid.tooNew':
    'Esa copia se hizo con una versi\u00f3n de Gravitas m\u00e1s reciente que esta.',
  'inv.backup.invalid.noLesson':
    'Esa copia no indica a qu\u00e9 investigaci\u00f3n pertenece.',
  'inv.backup.invalid.noProgress':
    'Esa copia no contiene ning\u00fan progreso.',
  'inv.backup.invalid.badResponses':
    'Las respuestas de esa copia no tienen un formato legible.',
  'inv.backup.invalid.badVisited':
    'El historial de pasos de esa copia no tiene un formato legible.',
  'inv.backup.invalid.badAttempts':
    'Los recuentos de intentos de esa copia no se pueden leer, así que no se aplicó.',
  'inv.backup.invalid.badStartedAt':
    'La hora de inicio de esa copia no es una fecha legible, así que no se aplicó.',
  'inv.backup.invalid.badPosition':
    'Esa copia no indica de forma legible en qué paso se quedó, así que no se aplicó.',
  'inv.backup.invalid.badSteps':
    'La lista de pasos de esa copia está dañada, así que no se aplicó.',
  'inv.backup.wrongLesson':
    'Esa copia es de \u201c{backup}\u201d y est\u00e1 abierta \u201c{open}\u201d. Abre esa investigaci\u00f3n primero.',
  'inv.backup.confirmReplace':
    '\u00bfReemplazar tus respuestas actuales con la copia? Tienes {n} respuestas registradas y esto no se puede deshacer.',
  'inv.answer.matches': 'Eso coincide.',
  'inv.answer.notYet':
    'Todavía no. Revisa tu razonamiento e inténtalo de nuevo.',
  'inv.answer.oneGood': 'Una buena respuesta:',
  'inv.answer.placeholder': 'Tu valor',
  'inv.answer.placeholderUnit': 'Tu valor en {unit}',
  'inv.answer.converted': '(leído como {value} {target})',
  'inv.answer.blank': 'La casilla está vacía: escribe un número.',
  'inv.answer.notANumber':
    'Eso no es un número que pueda leer. Funcionan los dígitos, un separador decimal y un exponente como 3e5 o 3×10^5.',
  'inv.answer.ambiguous':
    'No puedo saber cuál separador es el decimal. Escríbelo con un solo separador decimal, o usa un espacio entre los millares.',
  'inv.answer.unknownUnit': 'No reconozco la unidad «{unit}».',
  'inv.answer.wrongDimension':
    '«{unit}» es una unidad de {got}, y esta respuesta debería ser una magnitud de {want}.',
  'inv.answer.unitNotAllowed':
    'Este paso no admite «{unit}». Responde en una de estas: {allowed}.',
  'inv.answer.unitExpected':
    'Este paso espera el número en {expected}, así que no puedo usar «{unit}». Conviértelo tú y da el número.',
  'inv.answer.trailingText': 'No sé qué hacer con «{text}» después del número.',
  'inv.dimension.time': 'tiempo',
  'inv.dimension.length': 'longitud',
  'inv.dimension.speed': 'velocidad',
  'inv.dimension.mass': 'masa',
  'inv.dimension.angle': 'ángulo',
  'inv.hint.ask': 'Me vendría bien una pista',
  'inv.hint.reveal': 'Muéstrame cómo se hace',
  'inv.hint.concept': 'Piensa en:',
  'inv.hint.method': 'Cómo abordarlo:',
  'inv.hint.worked': 'Resuelto paso a paso:',
  'inv.explain.open': '¿Qué estoy viendo?',
  'inv.hint.n': 'Pista {n} de {total}:',
  'inv.reflect.note':
    'No se califica. Se guarda con tu trabajo para que lo lean tú y tu profesor.',
  'inv.hint.given': 'Pista mostrada.',
  'inv.hint.revealed': 'Explicación resuelta mostrada.',
  'inv.hint.taken': '{n} pista(s) usada(s)',
  'inv.hint.takenRevealed':
    '{n} pista(s) usada(s), respuesta resuelta mostrada',
  'inv.misconception.radiusForDiameter':
    'Eso es la mitad del valor pedido: comprueba si la pregunta quiere un radio o un diámetro.',
  'inv.misconception.diameterForRadius':
    'Eso es el doble del valor pedido: comprueba si la pregunta quiere un radio o un diámetro.',
  'inv.misconception.peakToPeakForSemiAmplitude':
    'Eso es el rango completo de pico a pico. K es la mitad: la distancia desde el centro de la curva hasta un extremo, no de un extremo al otro.',
  'inv.misconception.semiAmplitudeForPeakToPeak':
    'Eso es la semiamplitud K. El rango de pico a pico es el doble.',
  'inv.misconception.daysForYears':
    'Eso parece el valor en días, y la pregunta pide años.',
  'inv.misconception.yearsForDays':
    'Eso parece el valor en años, y la pregunta pide días.',
  'inv.misconception.radiansForDegrees':
    'Eso parece el ángulo en radianes, y la pregunta pide grados.',
  'inv.formula.needs':
    'Esta respuesta se comprueba con tus propias medidas. Regístralas en los pasos anteriores y se podrá comprobar.',
  'inv.answer.check': 'Comprobar',
  'inv.load.failed': 'No se pudo cargar esa investigación. Inténtalo de nuevo.',
  'inv.link.unknown':
    'Ese enlace de investigación no corresponde a ninguna investigación.',
  'failure.error': 'Algo falló: {message}',
  'failure.worker.physics':
    'El proceso de gravedad se detuvo, así que la gravedad se calcula ahora en el hilo principal. La simulación sigue siendo correcta, pero puede ir más lenta.',
  'assign.roster.help':
    'El código viaja en el enlace a todos los informes, así que un solo código puede cubrir una clase entera; no dice qué estudiante hizo un informe. Para distinguirlos, pídales que escriban su usuario o su número de estudiante donde el informe pide un nombre, o haga un enlace por estudiante.',
  'assign.kit': 'Abrir el kit de distribución',
  'assign.preview': 'Abrir como estudiante',
  'assign.addCourse': 'Añadir a un curso',
  // --- Lo que dice una lección sobre el mundo que guarda, y la copia que se puede explorar ---

  'inv.world.kept':
    'Tu mundo se conserva. Vuelve cuando cierres la investigación.',
  'inv.world.empty':
    'Tu lienzo está vacío, así que no hay nada que devolver al cerrar la investigación.',
  'inv.world.failed':
    'No se pudo conservar tu mundo, así que no volverá al cerrar la investigación.',
  'inv.explore.button': 'Explorar esta escena libremente',
  'inv.explore.hint':
    'Juega con una copia de esta escena. Tus respuestas y tu progreso no se tocan.',
  'inv.explore.withheld':
    'La exploración libre espera: esta escena mostraría la respuesta que el paso aún reserva.',
  'inv.explore.bar': 'Explorando una copia de {scene} de {lesson}',
  'inv.explore.label': 'Explorando una copia de una escena de la investigación',
  'inv.explore.back': 'Volver a la investigación',
  'inv.explore.backHint':
    'Reabre la investigación en este paso con la escena exactamente como estaba.',
  'inv.explore.keep': 'Conservar este mundo',
  'inv.explore.keepHint':
    'Haz de este mundo tu espacio de juego. La investigación conserva su lugar.',
  'inv.explore.kept':
    'Este mundo es ahora tu espacio de juego. La investigación sigue donde la dejaste.',
  'inv.explore.returned':
    'De vuelta en la investigación. La escena está como la dejaste.',
  'inv.explore.failed':
    'No se pudo copiar la escena, así que la investigación sigue abierta.',
  'inv.explore.backFailed':
    'No se pudo reabrir la investigación. La copia sigue aquí.',
};

export default ES_OPENING;
