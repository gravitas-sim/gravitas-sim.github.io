// =============================================================================
// Spanish
// -----------------------------------------------------------------------------
// Overrides against js/i18n/en.js. An id that is absent here falls back to the
// English catalog, which is why this file may be partial without producing a
// blank or a half-sentence anywhere.
//
// The investigations are absent from the English catalog as well, so they are
// not a gap here: they are English by design, and locale.coverage.es says so to
// anybody who selects this language.
//
// Conventions
// -----------------------------------------------------------------------------
//   Neutral, pan-regional Spanish. No voseo, no regionalisms; "computadora" and
//   "ordenador" are both avoided by rewriting rather than by choosing a side.
//   Second person is "usted"-neutral: instructions are written impersonally
//   ("Pulse" is avoided in favour of infinitives and noun phrases) so the
//   interface does not have to pick a register for a mixed audience.
//
//   Astronomical terms follow the usage of the Spanish-language astronomy
//   press: "agujero negro", "enana blanca", "estrella de neutrones",
//   "cinturón de Kuiper", "zona habitable", "curva de luz", "velocidad radial".
//
//   Units keep their international symbols (AU stays AU, M☉ stays M☉): those are
//   read by astronomers in every language and translating them would make the
//   readouts disagree with every textbook a student owns.
// =============================================================================

export const ES = {
  // --- Locale and the language picker ---------------------------------------
  'locale.coverage.es': 'Interfaz e investigaciones en español.',
  'locale.coverage.complete': 'Traducción completa.',

  // --- Presentation: embed ---------------------------------------------------
  'embed.figure.title': 'Simulación de Gravitas: {scenario}',
  'embed.figure.titleGeneric': 'Simulación interactiva de Gravitas',
  'embed.action.reset': 'Restablecer la figura',
  'embed.action.reset.hint': 'Restablecer la figura',
  'embed.action.openFull': 'Abrir en Gravitas',
  'embed.action.openFull.hint':
    'Abrir esta simulación a tamaño completo en una pestaña nueva, con todos los controles',

  // --- Presentation: the share dialog's embed half ---------------------------
  'share.action.buildFigure': 'Crear una figura',
  'share.action.buildFigure.hint':
    'Elige cómo se abre y cómo se ve la figura, y cópiala',
  'share.action.copyEmbed': 'Copiar código de inserción',
  'share.action.copyEmbed.hint':
    'Copiar un iframe que muestra exactamente esta simulación, listo para pegar en una página de Canvas, Blackboard o Moodle',
  'share.embed.copied': 'Código de inserción copiado',
  'share.embed.copyFailed': 'Pulsar Ctrl/Cmd + C para copiar el código',
  'share.embed.note':
    'Pegar en el editor HTML de una página del curso. La figura sigue siendo interactiva.',

  // --- Presentation: lecture -------------------------------------------------
  'lecture.lectureBar.label': 'Presentación',
  'lecture.action.enter': 'Modo presentación',
  'lecture.action.enter.hint':
    'Ocupar toda la pantalla para proyectar: texto y controles más grandes, tema Luz de día, puntero de foco y flechas para recorrer una secuencia de enlaces preparada. Escape sale.',
  'lecture.action.exit': 'Salir del modo presentación',
  'lecture.action.exit.hint': 'Volver a la interfaz normal (Escape)',
  'lecture.action.spotlight': 'Foco',
  'lecture.action.spotlight.hint':
    'Atenuar todo salvo un círculo alrededor del puntero, para dirigir la atención sobre una simulación proyectada',
  'lecture.action.next': 'Siguiente',
  'lecture.action.next.hint':
    'Ir al siguiente estado preparado (flecha derecha)',
  'lecture.action.previous': 'Anterior',
  'lecture.action.previous.hint': 'Ir al estado anterior (flecha izquierda)',
  'lecture.action.sequence': 'Secuencia',
  'lecture.action.sequence.hint':
    'Preparar o cargar una lista ordenada de enlaces',
  'lecture.sequence.heading': 'Secuencia de la clase',
  'lecture.sequence.intro':
    'Pegar enlaces de Gravitas, uno por línea, en el orden en que se presentarán. Las flechas los recorren sin salir del modo presentación.',
  'lecture.sequence.load': 'Cargar secuencia',
  'lecture.sequence.placeholder': 'https://gravitas-sim.online/#\u2026',
  'lecture.sequence.clear': 'Vaciar',
  'lecture.sequence.empty': 'No hay ninguna secuencia cargada',
  'lecture.sequence.loaded': {
    one: '{n} estado cargado',
    other: '{n} estados cargados',
  },
  'lecture.sequence.rejected': {
    one: '{n} línea no era un enlace de Gravitas',
    other: '{n} líneas no eran enlaces de Gravitas',
  },
  'lecture.sequence.position': 'Paso {n} de {total}',
  'lecture.sequence.atStart': 'Ya está en el primer estado',
  'lecture.sequence.atEnd': 'Ya está en el último estado',
  'lecture.sequence.failed': 'No se pudo abrir ese estado',

  // --- Application chrome ----------------------------------------------------
  'chrome.readout.label': 'Lectura de la simulación',
  'chrome.mobileMenuToggle.hint': 'Mostrar los controles de la simulación',
  'chrome.mobileMenuToggle.label': 'Abrir el menú de controles',
  'chrome.tutorial.hint':
    'Abrir la visita guiada por los controles de la simulación. Arrastrar el panel para moverlo.',
  'chrome.text1': 'Ir a los controles',
  'chrome.text2': 'Gravitas: laboratorio interactivo de astrofísica',

  // --- Footer ----------------------------------------------------------------
  'footer.attribution.hint': 'Carl Ziegler: autor de Gravitas',
  'footer.attribution.hint.2':
    'Contra qué se ha comprobado el motor físico: 517 verificaciones con error medido, tolerancia declarada y una razón para cada tolerancia. Se ejecuta en directo en el navegador.',
  'footer.attribution.hint.3':
    'Consultar o contribuir al código fuente en GitHub',
  'footer.attribution': 'Validado',

  // --- Rail: scenario --------------------------------------------------------
  'rail.railScenario.hint': 'Mostrar u ocultar los controles de escenario',
  'rail.loadScenario.hint':
    'Explorar los escenarios incluidos por imagen, concepto o palabra clave: desde el sistema solar hasta la fusión de agujeros negros GW150914.',
  'rail.investigations.hint':
    'Investigaciones guiadas que recorren un concepto paso a paso, con preguntas y un informe de laboratorio opcional que se puede entregar',
  'rail.settings.hint':
    'Abrir el panel completo de ajustes: número de objetos, gravedad, aspecto visual y rendimiento. Los cambios estructurales reinician la simulación; el resto se aplica en directo.',
  'rail.refreshScenario.hint':
    'Reconstruir este escenario con la misma semilla, es decir, el mismo mundo: los cuerpos añadidos o cambiados desaparecen y los ajustes vuelven a los del escenario. La cámara vuelve a su vista, el reloj a cero y la simulación corre. Deshacer recupera lo que tenías.',
  'rail.resetAll.hint':
    'Devolver todos los ajustes a sus valores por defecto y cargar Agujeros negros binarios con una semilla nueva, con su vista, el reloj a cero y la simulación en marcha. Deshacer recupera lo que tenías.',
  'rail.cleanSim.hint':
    'Quitar todos los cuerpos para dejar espacio vacío, sin reconstruir. Los ajustes y la semilla se conservan; el reloj y la grabación vuelven a empezar en cero, la cámara y la velocidad vuelven a 1\u00d7 y la simulación corre. Deshacer recupera los cuerpos.',

  // --- Rail: state -----------------------------------------------------------
  'rail.railState.hint': 'Mostrar u ocultar los controles de estado',
  'rail.save.hint':
    'Guardar en este navegador los objetos, los ajustes y la vista actuales. Hay una sola ranura: al guardar de nuevo se sobrescribe.',
  'rail.load.hint':
    'Restaurar la última simulación guardada en este navegador.',
  'rail.undo.hint':
    'Deshacer la última colocación, eliminación, cambio de masa o cambio de mundo (Z)',
  'rail.share.hint':
    'Crear un enlace que vuelva a abrir esta misma simulación: para repartirlo como actividad, o para devolver lo que se ha construido (K)',
  'rail.exportData.hint':
    'Descargar la simulación registrada en CSV: posiciones, velocidades y energías a lo largo del tiempo, y la curva de luz si está activa. Se abren en Excel o en el cuaderno de Python que acompaña al programa (E)',

  // --- Rail: tools -----------------------------------------------------------
  'rail.railTools.hint': 'Mostrar u ocultar las herramientas',
  'rail.unitToggle.hint':
    'Alternar entre unidades físicas y unidades de simulación (U)',
  'rail.referenceFrameSelect.hint':
    'Reexpresar todas las posiciones, y todas las trazas, en el sistema de referencia del baricentro, del cuerpo seleccionado, o del cuerpo seleccionado y su primario (quieto o girando con ellos). A diferencia del modo de seguimiento, esto vuelve a dibujar las trayectorias, de modo que el sistema solar visto desde la Tierra muestra a Marte describiendo un bucle hacia atrás.',
  'rail.toggleRuler.hint':
    'Tender una regla sobre la escena. Arrastrar cualquiera de sus extremos hasta aquello cuya distancia se quiera medir; la lectura se da en AU y en kilómetros, y está anclada al mundo, de modo que desplazar y ampliar la vista mueven la regla junto con lo que mide en lugar de cambiar lo que indica.',
  'rail.toggleProtractor.hint':
    'Medir un ángulo. Arrastrar el asa central hasta el vértice y las dos exteriores en las direcciones entre las que se quiere el ángulo: una velocidad y la línea hacia la estrella, por ejemplo, que en una órbita excéntrica solo forman noventa grados en el periastro y en el apoastro.',
  'rail.toggleStopwatch.hint':
    'Medir tiempos en tiempo de simulación, de modo que al pausar se detiene el cronómetro y la velocidad de simulación no altera lo medido. Con un cuerpo seleccionado se puede enganchar a sus pasos por el periastro y leer su periodo directamente.',
  'rail.stopwatchMark.hint': 'Empezar a contar desde ahora',
  'rail.stopwatchStop.hint': 'Congelar la lectura actual',
  'rail.stopwatchLatch.hint':
    'Engancharse a la órbita del cuerpo seleccionado, de modo que cada vuelta sea una órbita: medida desde la máxima aproximación donde la órbita la tiene, y como una vuelta completa donde es casi circular',
  'rail.stopwatchReset.hint': 'Volver a cero',
  'rail.record.hint':
    'Grabar un clip de la simulación en marcha: un MP4 si el navegador puede codificarlo, un WebM si no. El nombre del escenario, la barra de escala y el reloj simulado se graban en cada fotograma, de modo que el clip se documenta a sí mismo en una diapositiva. La grabación se detiene sola a los 3 minutos o a los 80 MB, lo que llegue antes.',
  'rail.record.stop.hint': 'Detener la grabación y guardar el clip',
  'rail.screenshot.hint':
    'Capturar la pantalla (o pulsar P). La barra de escala, el tiempo de simulación transcurrido y las herramientas de medida que estén desplegadas se dibujan sobre el propio lienzo, de modo que la imagen documenta su escala y su reloj.',
  'rail.toggle3DView.hint':
    'Abrir una vista tridimensional del pozo gravitatorio: una malla elástica que se hunde alrededor de cada masa. Arrastrar para orbitar, rueda para ampliar.',
  'rail.toggleLightCurve.hint':
    'Abrir el panel de fotometría de tránsitos: una gráfica en directo de brillo frente a tiempo de la luz estelar que llega a un observador. Arrastrar el asa del observador sobre la simulación, o usar el control de ángulo, cambia la dirección de observación: los planetas que cruzan por delante de la estrella excavan caídas en la curva, tal como se detectan los exoplanetas reales.',
  'rail.toggleRadialVelocity.hint':
    'Abrir el panel de velocidad radial: el movimiento de la estrella hacia nosotros y en sentido contrario, medido como lo mide un espectrógrafo. Un planeta arrastra a su estrella alrededor del centro de masas común, y el tamaño de ese bamboleo es lo que revela la masa del planeta.',
  'rail.toggleRotationCurve.hint':
    'Abrir el panel de curva de rotación: velocidad orbital frente a distancia al centro, un punto por cuerpo, dibujada junto a las velocidades que produciría la masa visible por sí sola. Al activar el halo de materia oscura se ve cómo una curva descendente se aplana.',
  'rail.toggleAstrometry.hint':
    'Abrir el panel de astrometría: la diminuta elipse que la estrella traza en el cielo mientras su planeta la hace girar alrededor del centro de masas común. Donde la velocidad radial falla, en una órbita vista de frente, la astrometría funciona mejor.',
  'rail.slowDown.hint': 'Reducir la velocidad en 0,5×',
  'rail.speedUp.hint': 'Aumentar la velocidad en 0,5×',
  'rail.resetView.hint':
    'Centrar la cámara en los cuerpos y ajustar el zoom para que quepan. Los cuerpos, los ajustes, la semilla, el reloj y la pausa no cambian.',
  'rail.shortcuts.hint': 'Atajos de teclado (?)',

  // --- Rail: learn -----------------------------------------------------------
  'rail.objectType.hint':
    'Elige qué añadir y luego haz clic en el lienzo para colocarlo',
  'rail.mainControls.label': 'Controles de la simulación',
  'rail.railToolsBody.label': 'Herramientas de medida',
  'rail.slowDown.label': 'Reducir la velocidad',
  'rail.speedUp.label': 'Aumentar la velocidad',
  'rail.objectType.label': 'Elegir un objeto para añadir',
  'rail.precisePlace': 'Colocaci\u00f3n precisa',
  'place.precise.title': 'Colocaci\u00f3n precisa',
  'place.precise.intro':
    'A\u00f1ade un cuerpo introduciendo su estado. Es la misma colocaci\u00f3n que realiza el lienzo; un cuerpo a\u00f1adido aqu\u00ed es id\u00e9ntico a uno colocado con un clic, y el bot\u00f3n de deshacer lo elimina igual.',
  'place.precise.field.type': 'Tipo de objeto',
  'place.precise.submit': 'A\u00f1adir cuerpo',
  'place.precise.close': 'Listo',
  'rail.orbitHelper': 'Poner este cuerpo en \u00f3rbita',
  'rail.orbitHelper.hint':
    'Colocar un cuerpo en \u00f3rbita alrededor de un cuerpo que elijas, circular o con excentricidad',
  'rail.precisePlace.hint':
    'A\u00f1adir un cuerpo escribiendo su posici\u00f3n, velocidad y masa',
  'rail.systemBuilder': 'Constructor de sistemas orbitales',
  'rail.systemBuilder.hint':
    'Construir un sistema completo a partir de elementos orbitales, con su centro de masas en reposo',

  // --- Rail: labels ----------------------------------------------------------
  // The emoji stay: they are part of the button's shape rather than of its
  // wording, and a reader scanning the rail finds them before the text.
  'rail.railScenario': 'Escenario',
  'rail.loadScenario': 'Cargar escenario',
  'rail.investigations': 'Investigaciones',
  'rail.settings': 'Ajustes',
  'rail.refreshScenario': 'Reiniciar escenario',
  'rail.resetAll': 'Restablecer ajustes y escenario',
  'rail.cleanSim': 'Quitar todos los cuerpos',
  'rail.railState': 'Estado',
  'rail.save': 'Guardar estado',
  'rail.load': 'Cargar estado',
  'rail.undo': 'Deshacer',
  'rail.share': 'Compartir enlace',
  'rail.exportData': 'Exportar datos',
  'rail.railTools': 'Herramientas',
  'rail.railBodies': 'Cuerpos',
  'rail.unitToggle': 'Unidades físicas',
  'rail.railToolsBody': 'Sistema',
  'rail.referenceFrameSelect': 'Mundo',
  'rail.referenceFrameSelect.2': 'Baricentro del sistema',
  'rail.referenceFrameSelect.3': 'Centrado en el cuerpo seleccionado',
  'rail.toggleRuler': 'Regla',
  'rail.toggleProtractor': 'Transportador',
  'rail.toggleStopwatch': 'Cronómetro',
  'rail.stopwatchMark': 'Marcar',
  'rail.stopwatchStop': '■ Parar',
  'rail.stopwatchLatch': '⌖ Periastro',
  'rail.stopwatchReset': '↺ Reiniciar',
  'rail.screenshot': 'Captura',
  'rail.record': 'Grabar clip',
  'rail.record.stop': 'Parar grab.',
  'capture.caption.sandbox': 'Simulación libre de Gravitas',
  'capture.record.saved': 'Clip guardado: {s}, {mb} MB',
  'capture.record.cappedSize':
    'Clip guardado al alcanzar el límite de 80 MB: {mb} MB. Graba tramos más cortos para una secuencia más larga.',
  'capture.record.cappedTime':
    'Clip guardado al alcanzar el límite de 3 minutos: {mb} MB.',
  'capture.record.failed': 'La grabación no produjo vídeo. No se guardó nada.',
  'capture.record.unsupported':
    'Este navegador no puede grabar el lienzo. Safari y los navegadores antiguos carecen del grabador WebM; Chrome, Edge y Firefox lo tienen.',
  'rail.toggle3DView': 'Vista espaciotemporal',
  'rail.toggleLightCurve': 'Curva de luz',
  'rail.toggleRadialVelocity': 'Velocidad radial',
  'rail.toggleRotationCurve': 'Curva de rotación',
  // --- Instrumento de divergencia ---------------------------------------------
  // --- Los instrumentos de resonancia (js/resonanceWidgets.js) ---------------
  // --- Banco de experimentos A/B ---------------------------------------------
  'rail.toggleExperiments': 'Banco A/B',
  'rail.toggleExperiments.hint':
    'Abrir el banco de experimentos A/B: captura un estado inicial, graba una ejecución de referencia, vuelve exactamente a ese inicio, cambia una variable y graba una segunda ejecución, y compara ambas sobre el mismo eje de tiempo simulado.',
  'failure.load': 'No se pudo cargar. Comprueba tu conexión.',
  'failure.loading': 'Cargando…',
  'failure.retry': 'Reintentar',
  'failure.reload':
    'Sigue sin cargar. Recarga la página; tu trabajo se conserva.',
  'rail.toggleNotebook': 'Cuaderno de pruebas',
  'rail.toggleNotebook.hint':
    'Abrir el cuaderno de pruebas: las mediciones que has guardado desde los instrumentos, el espacio de análisis y el banco, cada una congelada con las condiciones en que se tomó y con espacio para tu afirmación, tus pruebas y las limitaciones que veas.',
  'rail.toggleAstrometry': 'Astrometría',
  'rail.slowDown': 'Lento',
  'rail.speedUp': 'Rápido',
  'rail.resetView': 'Ajustar vista a los cuerpos',
  'rail.shortcuts': 'Atajos',
  'rail.objectType.choose': 'Añadir objeto',
  'rail.objectType.placing': 'Haz clic para colocar · Esc',
  'rail.objectType.stop': 'Dejar de añadir',
  'rail.objectType.armedHint':
    '{type}: haz clic o arrastra en el lienzo para colocar uno, o pulsa Escape para cancelar',

  // --- Readout ---------------------------------------------------------------
  'readout.overlayMinimize.hint': 'Minimizar',
  'readout.aboutScenario': 'Acerca de este escenario',
  'readout.closeMobileInstructions.hint':
    'Descartar estas instrucciones táctiles',
  'readout.mobileInstructions': 'Controles táctiles',
  'readout.mobileInstructions.2': 'Arrastrar:',
  'readout.mobileInstructions.3': 'Pellizcar:',
  'readout.mobileInstructions.4': 'Tocar un objeto:',
  'readout.mobileInstructions.5': 'Mantener pulsado y arrastrar:',
  'readout.mobileInstructions.6': 'Tocar dos veces:',
  'readout.closeMobileInstructions': 'Entendido',

  // --- Guided tour -----------------------------------------------------------
  'tour.tutorialClose.hint': 'Cerrar la visita (Esc)',
  'tour.tutorialPrev.hint': 'Volver al paso anterior (flecha izquierda)',
  'tour.tutorialNext.hint': 'Pasar al siguiente paso (flecha derecha)',
  'tour.tutorialPopup.label': 'Visita guiada',
  'tour.tutorialClose.label': 'Cerrar la visita',
  'tour.tutorialPopup': 'Visita guiada',
  'tour.tutorialPrev': 'Atrás',
  'tour.tutorialNext': 'Siguiente',

  // --- Transport bar ---------------------------------------------------------
  'transport.timelinePlay.hint': 'Pausar (espacio)',
  'transport.timelineStepBack.hint': 'Retroceder un fotograma (,)',
  'transport.timelineStepFwd.hint': 'Avanzar (.)',
  'transport.timelineScrubber.hint':
    'Arrastra para mirar atrás. Las estelas empiezan de nuevo; las partículas y las ondas no se graban.',
  'transport.timelineLive.hint': 'Volver al directo (L)',
  'transport.timelineBar.label': 'Reproducción y línea de tiempo',
  'transport.timelinePlay.playLabel': 'Reanudar la simulación',
  'transport.timelinePlay.playHint': 'Reanudar (espacio)',
  'transport.timelinePlay.label': 'Pausar la simulación',
  'transport.timelineStepBack.label': 'Retroceder un fotograma',
  'transport.timelineStepFwd.label': 'Avanzar un paso',
  'transport.timelineScrubber.label':
    'Recorrer el historial grabado de la simulación',
  'transport.timelineLive': '● DIRECTO',
  'transport.stepSize': '1 paso = {size}',
  'transport.replay': 'Repetir',
  'transport.rewind': 'Retroceder hasta aquí',
  'transport.rewind.hint': 'Descarta el historial posterior.',
  'transport.scrubAt': '{behind} antes del directo, fotograma {n} de {total}',
  'transport.scrubLive': 'En directo',

  // --- Front door ------------------------------------------------------------
  'welcome.welcomeClose.hint': 'Cerrar y entrar en la simulación libre',
  'welcome.welcomeClose.label': 'Cerrar y entrar en la simulación libre',

  // --- Settings: dialog chrome -----------------------------------------------
  'settings.settingsCloseChip.hint':
    'Cerrar los ajustes sin aplicar los cambios',
  'settings.settingsApply.hint':
    'Aplicar estos ajustes. Cambiar el número de objetos, la disposición o el escenario reconstruye la simulación; todo lo demás surte efecto de inmediato.',
  'settings.settingsReset.hint':
    'Devolver todos los ajustes de este panel a su valor por defecto (no se aplica hasta pulsar Aplicar).',
  'settings.settingsCancel.hint': 'Descartar estos cambios y cerrar el panel.',
  'settings.demoMode.hint':
    'Iniciar el modo demostración: recorre los escenarios automáticamente',
  'settings.bhMassesCloseChip.hint': 'Cerrar sin cambiar las masas',
  'settings.bhMassesDone.hint': 'Confirmar estas masas y cerrar',
  'settings.settingsCloseChip.label': 'Cerrar',
  'settings.bhMassesCloseChip.label': 'Cerrar',
  'settings.settingsPanel': 'Ajustes de la simulación',
  'settings.settingsApply': 'Aplicar y reiniciar',
  'settings.settingsReset': 'Valores por defecto',
  'settings.settingsCancel': 'Cancelar',
  'settings.demoMode': 'Modo demostración',
  'settings.demoMode.stop': 'Detener demostración',
  'settings.bhMassesDone': 'Hecho',
  'settings.toggle.on': 'Sí',
  'settings.bhMass.item': 'Agujero negro n.º {n}:',
  'settings.toggle.off': 'No',
  'settings.info.about': 'Información sobre {label}',

  // --- Settings: sections ----------------------------------------------------
  'settings.section.simulation': 'Simulación',
  'settings.section.accuracy': 'Precisión numérica',
  'readout.conservation.title': 'Comprobación de conservación',
  'readout.drift.energyChange': 'Cambio de energía',
  'readout.drift.angularChange': 'Cambio del momento angular',
  'readout.drift.since': 'Referencia tomada en',
  'readout.conservation.what': '¿Qué significa esto?',
  'readout.conservation.explain':
    'Estos valores muestran cuánto han cambiado la energía y el momento angular del sistema seguido desde la medición de referencia. En un sistema aislado, sin colisiones ni pérdidas de energía impuestas, los cambios pueden ayudar a revelar el error numérico. En otros escenarios, también pueden reflejar cambios incorporados en el modelo.',
  'readout.conservation.doThis':
    'Para distinguir ambas cosas en un sistema cerrado, repite el mismo experimento desde las mismas condiciones iniciales con un paso de integración menor, usando la comprobación de fiabilidad numérica del banco de experimentos, y compara el resultado en el mismo intervalo simulado. Si el cambio disminuye al reducir el paso, era numérico.',
  'readout.conservation.notSpeed':
    'Cambiar la velocidad de reproducción no equivale necesariamente a cambiar el paso de integración: la comprobación de fiabilidad reduce el paso a la mitad, que no es lo mismo que hacer correr la simulación más despacio.',
  'readout.conservation.closed':
    'En este escenario nada elimina energía ni momento angular por construcción, así que un cambio aquí es numérico.',
  'readout.conservation.illConditioned':
    'El total de referencia era casi cero en comparación con las magnitudes que lo componen, así que un porcentaje resultaría engañoso. Se muestra el cambio en sí, en unidades de simulación.',
  'settings.section.performance': 'Rendimiento',
  'settings.section.visuals': 'Aspecto visual',
  'settings.section.black-holes': 'Agujeros negros',
  'settings.section.compact-objects': 'Objetos compactos',
  'settings.section.objects': 'Objetos',
  'settings.section.ui-control': 'Interfaz y control',
  'settings.section.educational': 'Didáctico',
  'settings.level.label': 'Nivel del curso',
  'settings.level.introductory': 'Introductorio',
  'settings.level.majors': 'Especialidad',
  'settings.level.advanced': 'Avanzado',
  'settings.section.advanced': 'Avanzado',
  'settings.section.reset': 'Restablecer',
  'settings.section.resetNamed':
    'Devolver los ajustes de {section} a su valor por defecto',
  'settings.section.resetDone':
    'Ajustes de {section} devueltos a su valor por defecto; se aplican al pulsar «Aplicar y reiniciar».',
  'settings.button.indivBhMasses': 'Masas individuales de los agujeros negros',

  // --- Settings: labels ------------------------------------------------------
  'settings.label.gravitationalConstant': 'Constante gravitatoria',
  'settings.label.mutualGravity': 'Gravedad mutua (todos)',
  'settings.label.simSpeed': 'Velocidad de simulación',
  'settings.label.simSize': 'Tamaño de la simulación',
  'settings.label.placement': 'Disposición',
  'settings.label.integrator': 'Integrador',
  'settings.label.showConservationDiagnostics': 'Lectura de conservación',
  'settings.label.useBarnesHut': 'Gravedad aproximada (Barnes-Hut)',
  'settings.label.barnesHutTheta': 'Precisión de Barnes-Hut (theta)',
  'settings.label.adaptiveDetail': 'Detalle adaptativo',
  'settings.label.trailColorMode': 'Color de las trazas',
  'settings.label.showObjectLensing': 'Lente gravitatoria',
  'settings.label.lensingQuality': 'Calidad de la lente',
  'settings.label.diskDoppler': 'Efecto Doppler en el disco de acreción',
  'settings.label.numBlackHoles': 'Número de agujeros negros',
  // --- Gravedad galactica: el halo, MOND, y cuidado con ambos ----------------
  // --- dm-mond: la misma curva, dos explicaciones ----------------------------
  // --- La visita guiada ------------------------------------------------------
  'tutorial.stepCount': 'Paso {n} de {total}',
  'tutorial.next': 'Siguiente',
  'tutorial.finish': 'Terminar',

  'tutorial.welcome.title': 'Bienvenido a Gravitas',
  'tutorial.welcome.body':
    'Un laboratorio de gravedad y un conjunto de instrumentos para medirla. Los cuerpos que colocas y los escenarios que cargas se integran en tiempo real a partir de la ley de gravitación de Newton: ahí nada va sobre raíles ni está animado de antemano, y si dos estrellas se fusionan es porque sus órbitas las juntaron de verdad. Unas pocas pantallas de las investigaciones, en cambio, colocan un cuerpo donde dice un modelo publicado — por ejemplo una estrella recorriendo una traza evolutiva — y lo indican en la propia pantalla.',
  'tutorial.welcome.tip':
    'Esta visita tiene dieciséis pasos y dura unos tres minutos. Usa ← y → para avanzar, o Escape para salir en cualquier momento.',

  'tutorial.choose.title': 'Elige qué añadir',
  'tutorial.choose.body':
    'Este botón abre la lista de los ocho tipos de objeto que puedes colocar: estrella, planeta rocoso, gigante gaseoso, asteroide, cometa, enana blanca, estrella de neutrones y agujero negro. Cada uno tiene su rango de masas y su comportamiento. Elegir uno <strong>arma</strong> el lienzo: el botón se ilumina y el cursor pasa a ser una cruz.',
  'tutorial.choose.tip':
    'No se coloca nada hasta que lo armas, y eso es lo que evita que un clic mal calculado en el cielo vacío añada una estrella que no querías. Pulsa Escape, o el botón de nuevo, para desarmarlo.',

  'tutorial.place.title': 'Colócalo arrastrando',
  'tutorial.place.body':
    'Con un tipo elegido, pulsa en espacio vacío y arrastra antes de soltar. La dirección y la longitud del arrastre fijan la velocidad de lanzamiento: un arrastre corto deja el objeto casi en reposo y uno largo lo lanza lejos. Una línea discontinua previsualiza la trayectoria.',
  'tutorial.place.tip':
    'Mantén Mayúsculas mientras arrastras para ajustar a una órbita circular alrededor de la masa dominante más cercana. En pantalla táctil, mantén pulsado primero: un arrastre simple desplaza la vista.',

  'tutorial.inspect.title': 'Inspecciona cualquier cosa',
  'tutorial.inspect.body':
    'Haz clic en cualquier objeto para abrir su inspector: masa, radio, temperatura, elementos orbitales y composición, todo calculado a partir de su estado real y no consultado en una tabla. El deslizador de masa está vivo: lleva una estrella por encima de unas 20 masas solares y colapsará en un agujero negro delante de ti.',
  'tutorial.inspect.tip':
    'La pestaña de Energía representa la energía cinética, potencial y total frente al tiempo. Un total plano indica una órbita estable; uno que deriva indica que la órbita decae, que el cuerpo escapa o que el paso de tiempo es demasiado grueso.',

  'tutorial.transport.title': 'Pausa, avanza y acelera',
  'tutorial.transport.body':
    'La barra inferior controla el tiempo. Pausa para estudiar una configuración, avanza fotograma a fotograma durante un encuentro cercano, o corre rápido para ver evolucionar un sistema a lo largo de miles de órbitas.',
  'tutorial.transport.tip':
    'La barra espaciadora pausa y reanuda. Las teclas coma y punto avanzan un solo fotograma en pausa, que es la única manera de ver qué ocurre realmente durante una colisión.',

  'tutorial.rewind.title': 'Rebobina lo que acaba de pasar',
  'tutorial.rewind.body':
    'La misma barra graba el historial mientras la simulación corre. Arrastra el cursor hacia atrás para volver a ver una fusión o una asistencia gravitatoria que te perdiste, y luego vuelve al presente y continúa donde estabas.',
  'tutorial.rewind.tip':
    'Pulsa L para volver al presente. Rebobinar no deshace nada: es una reproducción de lo ocurrido, no una rama alternativa.',

  'tutorial.scenario.title': 'Empieza desde un sistema real',
  'tutorial.scenario.body':
    'Cincuenta y tres escenarios, desde el Sistema Solar y TRAPPIST-1 hasta GW150914, la primera fusión de agujeros negros detectada por LIGO. Varios son modelos a escala y lo indican en su ficha. Busca por nombre o filtra por concepto.',
  'tutorial.scenario.tip':
    'Reiniciar escenario lo reconstruye desde su inicio si un experimento se te va de las manos. Cada escenario se construye a partir de una semilla, así que la misma semilla da el mismo mundo.',

  'tutorial.investigations.title': 'Investigaciones guiadas',
  'tutorial.investigations.body':
    'Investigaciones estructuradas que usan la simulación como evidencia y no como ilustración. Mides algo, predices qué se sigue y se te dice si la predicción se cumplió. Cubren las leyes de Kepler, las mareas, los agujeros negros, los tránsitos de exoplanetas, el caos, la resonancia orbital y el caso de la materia oscura.',
  'tutorial.investigations.tip':
    'Cada una termina con un informe que puedes exportar en PDF, con tus propias medidas y respuestas. El progreso se guarda si cierras la investigación y vuelves.',

  'tutorial.measure.title': 'Mídelo tú mismo',
  'tutorial.measure.body':
    'Una regla, un transportador y un cronómetro que se engancha a un cuerpo y mide su órbita. Se dibujan sobre el propio lienzo, así que una captura lleva consigo su escala y su reloj.',
  'tutorial.measure.tip':
    'La barra de escala y el tiempo simulado transcurrido se graban en cada captura y en cada clip, que es lo que hace que una imagen tomada aquí sirva como figura.',

  'tutorial.instruments.title': 'Los instrumentos',
  'tutorial.instruments.body':
    'Cinco paneles de análisis que observan la simulación en marcha: una curva de luz de tránsito, una traza de velocidad radial, un diagrama de bamboleo astrométrico, una curva de rotación y una vista tridimensional. Miden los cuerpos que realmente están ahí: ninguno es una animación enlatada.',
  'tutorial.instruments.tip':
    'La curva de luz, la velocidad radial y la astrometría juntas son como se ha encontrado todo exoplaneta del que hayas oído hablar. Abre los tres sobre el mismo sistema y compara qué ve cada uno.',

  'tutorial.rotation.title': 'Curvas de rotación y dos explicaciones',
  'tutorial.rotation.body':
    'El panel de curva de rotación representa en vivo la velocidad orbital frente al radio para cada cuerpo, frente a lo que predice la masa visible por sí sola. En los escenarios de galaxia puedes elegir qué ley gobierna las afueras: solo materia visible, materia visible más un halo de materia oscura, o MOND. Son mutuamente excluyentes, y el panel indica qué parámetros se ajustaron y cuáles son fijos.',
  'tutorial.rotation.tip':
    'Tanto el halo como MOND pueden hacerse coincidir con la misma curva. Ese es el sentido de la comparación, y la investigación dice con claridad que ajustar una curva de rotación no establece cuál explicación es correcta.',

  'tutorial.bench.title': 'Compara dos ejecuciones como es debido',
  'tutorial.bench.body':
    'El banco de experimentos captura un estado inicial, lo ejecuta, vuelve exactamente a ese estado, te deja cambiar una sola cosa y lo ejecuta otra vez. Después compara ambas y te avisa si se movió más de una variable entre ellas.',
  'tutorial.bench.tip':
    'Esta es la diferencia entre un experimento y una demostración. Ambas ejecuciones se pueden exportar, y una comparación se puede compartir como enlace que reproduce el montaje.',

  'tutorial.units.title': 'Unidades y temas',
  'tutorial.units.body':
    'Cambia entre unidades físicas —unidades astronómicas, masas solares, kilómetros por segundo, años— y las unidades de simulación con las que trabaja el integrador. Hay cuatro temas, entre ellos Observatorio, que usa tonos rojos para conservar la visión nocturna, y Luz de día para salas iluminadas.',
  'tutorial.units.tip':
    'Algunos escenarios son modelos a escala y no la cosa real, y cuando eso importa el panel indica a través de qué escala física está leyendo.',

  'tutorial.settings.title': 'Todo lo demás',
  'tutorial.settings.body':
    'Sesenta y tres ajustes: la constante gravitatoria, el integrador, el número de objetos, los patrones de colocación, los estilos de estela, los efectos visuales y las opciones de rendimiento. Los cambios estructurales reconstruyen la simulación; el resto se aplican al momento.',
  'tutorial.settings.tip':
    'El buscador en la parte superior del panel filtra por nombre, así no tienes que recordar en cuál de las nueve secciones vive un ajuste.',

  'tutorial.share.title': 'Llévatelo contigo',
  'tutorial.share.body':
    'Comparte un enlace que reproduce exactamente lo que hay en tu pantalla: el escenario, los ajustes, la cámara y la semilla. O haz una captura, graba un clip, o exporta en CSV los números que hay detrás de cualquier instrumento.',
  'tutorial.share.tip':
    'Un enlace compartido puede abrirse en modo incrustado para una diapositiva o una página de curso, y el modo conferencia reduce la interfaz para proyectarla.',

  'tutorial.done.title': 'Ya está',
  'tutorial.done.body':
    'Pulsa <kbd>?</kbd> en cualquier momento para ver la lista completa de atajos de teclado, o vuelve a abrir esta visita desde el botón <strong>?</strong> de la esquina. Nada de lo que hagas aquí puede romper nada: Reiniciar deja el escenario como venía. Si una palabra no te suena, el <a href="/glossary/">glosario</a> define cada término.',
  'tutorial.done.tip':
    'Un buen primer experimento: carga el Sistema Solar, abre la curva de rotación y comprueba que cae exactamente como dice Kepler. Después carga Rotación de la Vía Láctea y comprueba que no.',
  'rotation.mode.label': 'Gravedad en las afueras',
  'rotation.mode.newtonian': 'Solo visible',
  'rotation.mode.newtonian.hint':
    'Gravedad newtoniana solo de la materia visible. Es la prediccion que la curva plana contradice.',
  'rotation.mode.halo': 'Halo',
  'rotation.mode.halo.hint':
    'Gravedad newtoniana mas un halo de materia oscura. Dos parámetros, ajustados a esta galaxia.',
  'rotation.mode.mond': 'MOND',
  'rotation.mode.mond.hint':
    'La ley de Milgrom aplicada a la materia visible. Aquí no se ajusta ningun parámetro a esta galaxia.',
  'rotation.mond.hint':
    'La ley de Milgrom aplicada a la materia visible. Aquí no se ajusta ningun parámetro a esta galaxia.',
  'rotation.mond.unavailable':
    'MOND se aplica a galaxias. Este escenario no declara una escala galactica, así que no se ofrece aquí.',
  'rotation.mond.limits': 'Lo que MOND no explica',
  'rotation.mond.predicted': 'MOND predice (a partir de la masa visible)',
  'rotation.mond.predicted.hint':
    'En unidades de simulacion, con el valor fisico que implica la escala galactica declarada de este escenario al lado.',
  'rotation.param.fitted': 'Ajustado',
  'rotation.param.fixed': 'Fijo',
  'rotation.param.haloTwo':
    'dos parámetros por galaxia: la velocidad plana y el radio del nucleo, ambos ajustados hasta que la curva coincide.',
  'rotation.param.mondNone':
    'aquí no se ajusta ningun parámetro. a₀ es una constante de la ley propuesta, la misma para todas las galaxias.',
  'rotation.param.newtonNone':
    'no se ajusta nada. La curva es la que implica la masa visible.',
  'caveat.mond':
    'MOND esta en la ley de fuerzas, así que la gravedad no es newtoniana y la contabilidad habitual de conservacion no se aplica.',
  // --- Lo que MOND no consigue. Citado por la pagina del modelo y la leccion.
  'mond.limitation.clusters':
    'Cumulos de galaxias. MOND reduce la masa faltante en los cumulos pero no la elimina: queda un factor residual de unas dos veces, así que los cumulos siguen necesitando materia no vista de algun tipo.',
  'mond.limitation.bullet':
    'El Cumulo Bala. Tras una colision la masa deducida por lentes esta desplazada del gas visible, que es el aspecto de una componente oscura sin colisiones y es dificil para una teoria en la que la gravedad sigue a la materia visible.',
  'mond.limitation.cmb':
    'El fondo cosmico de microondas. Las alturas relativas de los picos acusticos se ajustan bien con materia oscura fria y MOND no las reproduce sin anadir de todos modos una componente oscura.',
  'mond.limitation.relativistic':
    'No es una teoria relativista. Existen completaciones relativistas (TeVeS y sus sucesoras) pero son mas complicadas que la relatividad general y varias han quedado descartadas por la velocidad de las ondas gravitacionales.',
  'mond.limitation.interpolation':
    'La funcion de interpolacion se elige, no se deduce. La teoria fija solo los dos limites; la forma de la transicion entre ellos se pone a mano.',
  'mond.limitation.external':
    'El efecto de campo externo. En MOND un sistema se ve afectado por el campo gravitatorio en el que esta inmerso incluso cuando ese campo es uniforme, lo que rompe el principio de equivalencia fuerte y dificulta enunciar predicciones aisladas.',
  'settings.label.qualityTier': 'Calidad',
  'settings.option.qualityTier.auto': 'Automática',
  'settings.option.qualityTier.full': 'Completa',
  'settings.option.qualityTier.low': 'Baja',
  'settings.filter.label': 'Buscar ajustes',
  'settings.filter.placeholder': 'Buscar ajustes',
  'settings.filter.hint':
    'Muestra solo los ajustes cuyo nombre coincide con lo que escribes.',
  'settings.filter.empty': 'Ningún ajuste coincide.',
  'settings.label.bhMass': 'Masa por defecto (M☉)',
  'settings.label.useIndividualBhMasses': 'Masas individuales',
  'settings.label.bhBehavior': 'Comportamiento',
  'settings.label.orbitDecayRate': 'Tasa de decaimiento orbital',
  'settings.label.numNeutronStars': 'Número de estrellas de neutrones',
  'settings.label.numWhiteDwarfs': 'Número de enanas blancas',
  'settings.label.numStars': 'Número de estrellas',
  'settings.label.numPlanets': 'Número de planetas',
  'settings.label.numGasGiants': 'Número de gigantes gaseosos',
  'settings.label.enableAsteroids': 'Activar asteroides',
  'settings.label.numAsteroids': 'Número de asteroides',
  'settings.label.numComets': 'Número de cometas',
  'settings.label.initVelocity': 'Velocidad inicial',
  'settings.label.velocityStddev': 'Dispersión de la velocidad',
  'settings.label.showTrails': 'Mostrar trazas',
  'settings.label.trailStyle': 'Estilo de traza',
  'settings.label.trailLength': 'Longitud de la traza',
  'settings.label.showVelocityVectors': 'Mostrar vectores de velocidad',
  'settings.label.showAccelerationVectors': 'Mostrar vectores de aceleración',
  'settings.label.showPotentialWell': 'Mostrar el pozo de potencial',
  'settings.label.showScaleBar': 'Mostrar la barra de escala',
  'settings.label.bodyLabels': 'Etiquetas de los cuerpos',
  'settings.option.bodyLabels.all': 'Todos',
  'settings.option.bodyLabels.names': 'Solo nombres',
  'settings.option.bodyLabels.masses': 'Solo masas',
  'settings.option.bodyLabels.bound':
    'El seleccionado y los de la investigación',
  'settings.option.bodyLabels.none': 'Ninguno',
  'settings.label.showElapsedTime': 'Mostrar el tiempo transcurrido',
  // No longer in the Settings panel (it drew no glow), but a scenario pack can
  // still carry it, and the Studio names it by this label.
  'settings.label.showBhGlow': 'Mostrar el halo del agujero negro',
  'settings.label.showAccretionDisk': 'Mostrar el disco de acreción',
  'settings.label.realisticDiskPhysics': 'Física realista del disco',
  'settings.label.showBhJets': 'Mostrar los chorros relativistas',
  'settings.label.starDensity': 'Densidad del campo de estrellas',
  'settings.label.showAmbientLighting': 'Iluminación ambiental',
  'settings.label.dynamicObjectProperties': 'Color cerca de agujeros negros',
  'settings.label.planetBaseColor': 'Color de las trazas de los planetas',
  'settings.label.interactiveAdd': 'Añadir objetos con el ratón',
  'settings.label.followMode': 'Modo de seguimiento',
  'settings.label.showDynamicOverlays': 'Mostrar las capas de datos',
  'settings.label.showGravitationalWaves': 'Mostrar ondas gravitatorias',
  'settings.label.habitableZoneOptimism': 'Modelo de zona habitable',

  // --- Settings: option values -----------------------------------------------
  // Only the label is translated; the value stored in the settings, and
  // therefore in every share link, stays the English token.
  'settings.option.simSize.small': 'Pequeña',
  'settings.option.simSize.medium': 'Mediana',
  'settings.option.simSize.large': 'Grande',
  'settings.option.simSize.huge': 'Enorme',
  'settings.option.placement.circular': 'Circular',
  'settings.option.placement.multi-ring': 'Anillos múltiples',
  'settings.option.placement.random': 'Aleatoria',
  'settings.option.placement.grid': 'Cuadrícula',
  'settings.option.placement.empty': 'Vacía',
  'settings.option.trailColorMode.type': 'Por tipo',
  'settings.option.trailColorMode.speed': 'Por velocidad',
  'settings.option.lensingQuality.off': 'desactivada',
  'settings.option.lensingQuality.low': 'baja',
  'settings.option.lensingQuality.medium': 'media',
  'settings.option.lensingQuality.high': 'alta',
  'settings.option.bhBehavior.static': 'Estático',
  'settings.option.bhBehavior.orbiting': 'En órbita',
  'settings.option.inputObjectType.planet': 'Planeta',
  'settings.option.inputObjectType.star': 'Estrella',
  'settings.option.inputObjectType.asteroid': 'Asteroide',
  'settings.option.inputObjectType.comet': 'Cometa',
  'settings.option.inputObjectType.gasgiant': 'Gigante gaseoso',
  'settings.option.inputObjectType.neutronstar': 'Estrella de neutrones',
  'settings.option.inputObjectType.whitedwarf': 'Enana blanca',
  'settings.option.trailStyle.cloud': 'Nube',
  'settings.option.trailStyle.simple': 'Simple',
  'settings.option.trailStyle.glow': 'Resplandor',
  'settings.option.followMode.none': 'Ninguno',
  'settings.option.followMode.blackhole': 'Agujero negro',
  'settings.option.followMode.planet': 'Planeta',
  'settings.option.followMode.gasgiant': 'Gigante gaseoso',
  'settings.option.followMode.star': 'Estrella',
  'settings.option.followMode.asteroid': 'Asteroide',
  'settings.option.followMode.comet': 'Cometa',
  'settings.option.followMode.neutronstar': 'Estrella de neutrones',
  'settings.option.followMode.whitedwarf': 'Enana blanca',

  // --- Object inspector ------------------------------------------------------
  'inspector.inspectorPin.hint': 'Fijar una copia para comparar',
  'inspector.inspectorDelete.hint': 'Eliminar este objeto',
  'inspector.inspectorClose.hint': 'Cerrar (Esc)',
  'inspector.inspectorPin.label':
    'Fijar una copia de este objeto para comparar',
  'inspector.inspectorDelete.label': 'Eliminar este objeto',
  'inspector.inspectorClose.label': 'Cerrar el inspector',
  'inspector.objectInspector.label': 'Vistas del inspector',
  'inspector.pinnedInspectors.label': 'Objetos fijados',
  'inspector.inspectorTitle': 'Objeto',
  'inspector.inspectorTabDetails': 'Detalles',
  'inspector.inspectorTabEnergy': 'Energía',

  // Row headings. The units beside them are symbols and stay as they are: AU,
  // M☉ and km/s are read the same way in every language, and translating them
  // would put the readout at odds with every textbook a student owns.
  'inspector.stat.averageDensity': 'Densidad media',
  'inspector.stat.chandrasekharLimit': 'Límite de Chandrasekhar',
  'inspector.stat.density': 'Densidad',
  'inspector.stat.escapeVelocity': 'Velocidad de escape',
  'inspector.stat.escapeVelocityAtRs': 'Velocidad de escape en Rs',
  'inspector.stat.hawkingLifetime': 'Vida de Hawking',
  'inspector.stat.hawkingTemperature': 'Temperatura de Hawking',
  'inspector.stat.iscoPeriod': 'Periodo en la ISCO',
  'inspector.stat.lifespan.hypothetical': 'este modelo no la fija',
  'inspector.stat.lifespan': 'Vida estimada',
  'inspector.stat.luminosity': 'Luminosidad',
  'inspector.stat.mass': 'Masa',
  'inspector.stat.orbitalPeriod': 'Periodo orbital',
  'inspector.stat.position': 'Posición',
  'inspector.stat.pulsar': 'Púlsar',
  'inspector.stat.rings': 'Sistema de anillos',
  'inspector.rings.visible': 'Visible',
  'inspector.tip.radius':
    'El radio del modelo, con el que funciona la simulación: lo usan las colisiones y las fusiones, y también la duración y la forma de un tránsito, aunque su profundidad sale de los radios reales. El radio del modelo de un agujero negro fija además lo cerca que puede pasar un cuerpo antes de empezar a desgarrarse; la simulación no calcula ningún límite de Roche. En un cuerpo generado se deduce de la masa, así que no siempre es medido. No es el tamaño dibujado: cada tipo de cuerpo se amplía con un factor distinto. Lee los radios aquí, nunca del dibujo.',
  'inspector.tip.rings':
    'Este cuerpo se dibuja con un sistema de anillos. Los anillos son ilustrativos: aproximadamente una cuarta parte de los gigantes gaseosos generados los reciben por variedad visual, y un escenario puede activarlos o desactivarlos deliberadamente. No tienen masa ni gravedad, y no afectan a las colisiones, a la profundidad del tránsito ni a ninguna medición.',
  'inspector.stat.radius': 'Radio',
  // El bloque «Aspecto» de un planeta, una luna o un gigante, y la descripción
  // del lienzo para el cuerpo elegido: qué se modela y qué es ilustración.
  'inspector.light.title': 'Aspecto',
  'inspector.light.litBy':
    'La luz viene de {star}, la estrella que más luz le envía (modelado).',
  'inspector.light.none':
    'No hay ninguna estrella en esta escena: el sombreado es ilustración.',
  'inspector.light.above':
    'Mitades de día y de noche vistas desde encima de la órbita (modelado).',
  'inspector.light.phase': 'Fase vista desde {observer} (modelado).',
  'inspector.light.markings':
    'Marcas de la superficie, cuando se ve grande en pantalla: ilustración.',
  'inspector.light.bands':
    'Bandas y achatamiento, cuando se ve grande en pantalla: ilustración.',
  'inspector.light.locked':
    'Una misma cara mira siempre hacia {primary}, y las marcas la siguen (modelado).',
  'inspector.light.earth': 'Océano, tierra y nubes: ilustración.',
  'inspector.light.moon': 'Mares y patrón de cráteres: ilustración.',
  'inspector.light.defaultColor':
    'Su color es uno por defecto para este tipo de mundo: ilustración.',
  'inspector.light.noSpin': 'No se dibuja ninguna rotación.',
  // El bloque «Aspecto y entorno» del agujero negro. Todo lo que contiene es
  // una decisión de dibujo; las filas de arriba se calculan a partir de la masa.
  'inspector.bh.appearance': 'Aspecto y entorno',
  'inspector.bh.appearanceNote':
    'Cómo se dibuja este agujero negro. Nada de esto cambia el objeto: la masa, el radio de Schwarzschild y todo lo demás de arriba se calculan solo a partir de la masa, y nada de aquí puede mover un cuerpo ni alterar una órbita.',
  'inspector.bh.environment': 'Entorno',
  'inspector.bh.env.quiescent': 'En reposo: nada luminoso',
  'inspector.bh.env.accreting': 'Acretando: con disco',
  'inspector.bh.env.jet': 'Acretando con chorros',
  'inspector.bh.inclination': 'Inclinación del disco',
  'inspector.bh.explain': 'Explicar esta vista',
  'inspector.bh.scaleNote':
    'El tamaño dibujado está comprimido para que un agujero negro se vea junto a un planeta, y el disco y los chorros también se dibujan a escala comprimida. Un horizonte real con esta masa sería mucho menor que el punto de la pantalla, y los chorros mucho más largos. Los colores son ilustrativos: no se modela ninguna temperatura ni banda de observación.',
  'inspector.bh.label.horizon': 'Horizonte de sucesos',
  'inspector.bh.label.disk': 'Disco de acreción',
  'inspector.bh.label.approaching': 'Lado que se acerca',
  'inspector.bh.label.jet': 'Chorro',
  'inspector.stat.schwarzschildRadius': 'Radio de Schwarzschild',
  'inspector.stat.spectralType': 'Tipo espectral',
  'inspector.stat.speed': 'Rapidez',
  'inspector.stat.surfaceGravity': 'Gravedad superficial',
  'inspector.stat.surfaceTemperature': 'Temperatura superficial',
  'inspector.stat.tailLength': 'Longitud de la cola',
  'inspector.stat.type': 'Tipo',
  'inspector.stat.velocity': 'Velocidad',

  // --- Scenario card and sonification ----------------------------------------
  'scenarioCard.notice.mergingDisabled':
    'La fusión de objetos está desactivada',
  'scenarioCard.notice.mergingDisabledLong':
    'La fusión de objetos está desactivada en este escenario',
  'settings.tooltip.generic': 'Este ajuste controla {label}.',

  'readout.toggle.show': 'Mostrar el panel',
  'readout.toggle.hide': 'Ocultar',
  'readout.toggle.show.hint':
    'Mostrar el panel de la simulación: recuento de objetos, ampliación, velocidad y controles',
  'readout.toggle.hide.hint': 'Plegar el panel de la simulación',
  'readout.toggle.show.label': 'Mostrar el panel de la simulación',
  'settings.option.integrator.symplectic-euler': 'Euler simpléctico',
  'settings.option.integrator.velocity-verlet': 'Verlet de velocidades',
  'settings.option.integrator.rk4': 'RK4',

  // --- Canvas instrumentation ------------------------------------------------
  'instrument.stopwatch': 'cronómetro',
  'instrument.stopwatch.latched': 'cronómetro \u00b7 periastro de {body}',
  'instrument.stopwatch.body': 'el cuerpo',
  'instrument.stopwatch.waiting': 'esperando al periastro',
  'instrument.stopwatch.idle': 'pulsar Marcar para empezar',
  'instrument.stopwatch.state.running': 'en marcha',
  'instrument.stopwatch.state.paused': 'en pausa',
  'instrument.stopwatch.state.stopped': 'detenido',
  'instrument.stopwatch.state.idle': 'inactivo',
  'instrument.stopwatch.mean': {
    one: 'media de {n} vuelta',
    other: 'media de {n} vueltas',
  },
  'vector.velocity': 'velocidad',
  'vector.acceleration': 'aceleración',
  'vector.acceleration.total': 'aceleración total',
  'vector.source': 'de {body}',
  'vector.scale.velocity': 'Flecha de velocidad: 1 cm = {value}',
  'vector.scale.acceleration': 'Flecha de aceleración: 1 cm = {value}',
  'vector.limit.floor': 'con su longitud mínima',
  'vector.limit.ceiling': 'acortada para que quepa',
  'vector.trails': 'Trazas: los últimos {span}',

  // --- Readout counts and status ---------------------------------------------
  'readout.count.planets': 'Planetas',
  'readout.count.gasGiants': 'Gigantes gaseosos',
  'readout.count.asteroids': 'Asteroides',
  'readout.count.comets': 'Cometas',
  'readout.count.stars': 'Estrellas',
  'readout.count.neutronStars': 'Estrellas de neutrones',
  'readout.count.whiteDwarfs': 'Enanas blancas',
  'readout.count.blackHoles': 'Agujeros negros',
  'readout.count.particles': 'Partículas',
  'readout.count.debris': 'Restos',
  'readout.count.galaxies': 'Galaxias',
  'readout.zoom': 'Ampliación',
  'readout.speed': 'Velocidad',
  'readout.status.paused': 'En pausa',
  'readout.status.running': 'En marcha',

  // --- Why a configuration cannot conserve anything --------------------------
  'caveat.staticBlackHole': 'un agujero negro estático atrae sin ser atraído',
  'caveat.oneWayGravity':
    'la gravedad es unidireccional: solo algunos cuerpos son fuentes',
  'caveat.halo': 'el halo es un campo de fondo fijo',
  'caveat.orbitDecay': 'las órbitas de los agujeros negros están amortiguadas',
  'caveat.merging': 'las fusiones y colisiones están activadas',
  'caveat.tidalDisruption':
    'la disrupción de marea cerca de un agujero negro quita masa a los cuerpos',

  // --- Canvas overlay labels -------------------------------------------------
  'overlay.stableOrbit': 'Órbita estable',
  'overlay.equalAreas': 'Segunda ley de Kepler: áreas iguales',

  // --- Scenario gallery ------------------------------------------------------
  'gallery.closeScenarioList.hint': 'Cerrar la galería de escenarios',
  'gallery.scenarioListCloseChip.hint': 'Cerrar la galería de escenarios',
  'gallery.scenarioSearch.hint':
    'Filtrar por nombre, descripción o concepto. Probar con «neutrones», «fusión», «mareas» o «kepler». Intro carga el primer resultado.',
  'gallery.scenarioListCloseChip.label': 'Cerrar',
  'gallery.scenarioSearch.label': 'Buscar escenarios',
  'gallery.scenarioSearch.placeholder':
    'Buscar escenarios, objetos o conceptos…',
  'gallery.scenarioBrowserTitle': 'Explorar escenarios',
  'gallery.scenarioConceptsLabel': 'Explorar por concepto',
  'gallery.scenarioSearchEmpty': 'Todos',
  'gallery.subtitle':
    '{n} sistemas por explorar. Buscar por nombre o concepto, o recorrer los temas del currículo que aparecen debajo.',
  'gallery.chip.all': 'Todos',
  'gallery.results.all': { one: '{n} escenario', other: '{n} escenarios' },
  'gallery.results.concept': {
    one: '{n} escenario en {concept}',
    other: '{n} escenarios en {concept}',
  },
  'gallery.results.search': {
    one: '{n} escenario que coincide con «{query}»',
    other: '{n} escenarios que coinciden con «{query}»',
  },
  'gallery.results.searchInConcept': {
    one: '{n} escenario en {concept} que coincide con «{query}»',
    other: '{n} escenarios en {concept} que coinciden con «{query}»',
  },

  // --- Sharing ---------------------------------------------------------------
  'share.shareClose.hint': 'Cerrar sin copiar',
  'share.shareCloseChip.hint': 'Cerrar sin copiar',
  'share.shareKindSeeded.hint':
    'El escenario, su semilla y los ajustes que se hayan cambiado. Lo bastante corto para pegarlo en cualquier sitio, y reconstruye siempre el mismo sistema inicial.',
  'share.shareKindFull.hint':
    'La posición, la velocidad y la masa de cada objeto, escritas una a una. Conviene cuando la simulación ya ha corrido, o después de colocar objetos a mano.',
  'share.shareCopy.hint': 'Copiar el enlace al portapapeles',
  'share.shareSeed.hint':
    'El número a partir del cual se generó este sistema. Escribir uno y pulsar Intro lo reconstruye: dando la misma semilla a toda la clase, todo el mundo ve el mismo sistema.',
  'share.shareReroll.hint': 'Reconstruir este escenario con una semilla nueva',
  'share.shareCloseChip.label': 'Cerrar',
  'share.shareContent.label': 'Qué lleva el enlace',
  'share.shareTitle': 'Compartir esta simulación',
  'share.shareContent':
    'Quien abra este enlace llegará exactamente a este sistema: sin cuenta, sin configuración y sin nada guardado en un servidor.',
  'share.shareKindSeeded': 'Configuración inicial',
  'share.shareKindSeeded.2':
    'Enlace corto. Reconstruye este sistema a partir de su semilla.',
  'share.shareKindFull': 'Estado exacto actual',
  'share.shareKindFull.2':
    'Enlace más largo. Lleva cada objeto donde se encuentra.',
  'share.shareContent.2': 'Abrir con la misma ampliación y posición',
  'share.shareContent.3': 'Enlace para compartir',
  'share.shareCopy': 'Copiar',
  'share.shareStale': 'Estado exacto actual',
  'share.shareWarning':
    'Este enlace es lo bastante largo como para que algunos clientes de correo y plataformas docentes lo partan en varias líneas. Conviene compartir la configuración inicial cuando sea posible, o adjuntar el enlace como archivo.',
  'share.shareSeedRow': 'Semilla',
  'share.shareReroll': 'Nueva',
  'share.shareContent.4':
    'La semilla decide cada detalle aleatorio de este escenario. Repartiendo la misma semilla, todo el mundo obtiene el mismo sistema para medir.',
  'share.mine.name': 'Nombre en Mi trabajo',
  'share.mine.save': 'Guardar en Mi trabajo',
  'share.mine.saved': 'Guardado en Mi trabajo',
  'share.mine.failed':
    'Este navegador no lo guardó. Libera espacio o descarga una copia desde Mi trabajo.',
  'share.link.copied': 'Enlace copiado',
  'share.link.copyFailed': 'Pulsar Ctrl/Cmd + C para copiar el enlace',
  'dm.realGalaxyNote':
    'Una curva parecida a la de una espiral, calculada con parámetros inventados y no medida. Compara la línea naranja, que es toda la masa que puedes ver, con la verde, que las estrellas tendrían que obedecer.',
  'share.link.failed': 'No se pudo abrir ese enlace.',
  'share.link.tooLarge':
    'Esto es demasiado grande para un enlace. Guárdalo como archivo.',
  'share.link.notPlainData': 'Ese enlace contiene datos que Gravitas no leerá.',
  'share.link.opened': {
    one: 'Se abrió una simulación compartida: {scenario}, {n} objeto.',
    other: 'Se abrió una simulación compartida: {scenario}, {n} objetos.',
  },

  // --- Data export -----------------------------------------------------------
  'export.dataExportClose.hint': 'Cerrar',
  'export.dataExportTitle': 'Exportar datos',
  'export.dataExportContent':
    'Todo lo que la simulación ha registrado, en CSV. Se abre en una hoja de cálculo o se lee directamente con pandas.',
  'export.dataExportScope': 'Qué objetos',
  'export.dataExportSelectedLabel': 'Solo el objeto seleccionado',
  'export.dataExportScope.2': 'Todos los objetos',
  'export.dataExportContent.2':
    'Las columnas llevan sus unidades en el nombre: distancias en AU, tiempos en días, velocidades en km/s y energías en julios. Las posiciones se registran diez veces por segundo de tiempo real, y el historial guarda los últimos cientos de fotogramas.',
  'export.dataExportNotebook': 'Abrir en Colab el cuaderno que lo acompaña',

  // --- Themes ----------------------------------------------------------------
  'theme.midnight.label': 'Medianoche',
  'theme.midnight.hint': 'Por defecto. Casi negro, mucho contraste.',
  'theme.deep.label': 'Espacio profundo',
  'theme.deep.hint': 'Azul más suave, superficies elevadas.',
  'theme.observatory.label': 'Observatorio',
  'theme.observatory.hint': 'Tonos rojos: conserva la visión nocturna.',
  'theme.daylight.label': 'Luz de día',
  'theme.daylight.hint': 'Interfaz clara para salas iluminadas.',

  // --- Transient messages ----------------------------------------------------
  'toast.undo.nothing': 'No hay nada que deshacer',
  'rail.redo': 'Rehacer',
  'rail.redo.hint': 'Rehacer lo que Deshacer quitó (Mayús+Z)',
  'rail.newRandom': 'Nueva versión aleatoria',
  'rail.newRandom.hint':
    'Reconstruir este escenario con una semilla nueva, es decir, otro mundo del mismo tipo: los cuerpos añadidos o cambiados desaparecen y los ajustes vuelven a los del escenario. La cámara vuelve a su vista, el reloj a cero y la simulación corre. Deshacer recupera lo que tenías.',
  'rail.opened': 'Volver a como se abrió',
  'rail.opened.hint':
    'Volver al mundo tal como estaba al abrir esta página: cuerpos, ajustes, semilla, cámara, reloj y pausa. Las estelas, la grabación y los paneles abiertos no vuelven. Deshacer recupera lo que tenías.',
  'shortcut.redo': 'Rehacer',
  'toast.timeline.live': 'De vuelta al directo',
  'toast.view.reset': 'Vista restablecida',
  'toast.units.showing': 'Mostrando {units}',
  'toast.theme.changed': 'Tema: {theme}',
  'toast.speed.changed': 'Velocidad {speed}×',
  'toast.placement.armed':
    'Arrastrar para apuntar · soltar para colocar {object}',

  // --- Scenario concept tags -------------------------------------------------
  'tag.orbits-kepler.label': 'Órbitas y Kepler',
  'tag.orbits-kepler.description':
    'Movimiento orbital, las tres leyes de Kepler, la energía orbital y las formas que adoptan las trayectorias.',
  'tag.solar-system.label': 'Sistema solar',
  'tag.solar-system.description':
    'Nuestros propios planetas, lunas, asteroides y cometas, a sus distancias relativas reales.',
  'tag.exoplanets.label': 'Exoplanetas',
  'tag.exoplanets.description':
    'Planetas alrededor de otras estrellas: arquitecturas, sistemas compactos y cómo se comparan con el nuestro.',
  'tag.detection.label': 'Métodos de detección',
  'tag.detection.description':
    'Cómo se encuentran realmente los planetas: fotometría de tránsitos, curvas de luz y lo que puede confundirlas.',
  'tag.habitability.label': 'Habitabilidad',
  'tag.habitability.description':
    'La zona habitable circunestelar, la luz estelar recibida y lo que estar dentro de una zona establece y no establece.',
  'tag.binary-systems.label': 'Sistemas binarios',
  'tag.binary-systems.description':
    'Dos o más cuerpos orbitando un centro de masas común, y la dinámica que se sigue de ello.',
  'tag.tides.label': 'Mareas y disrupción',
  'tag.tides.description':
    'Gravedad diferencial: cuerpos estirados, despojados o desgarrados por un paso cercano.',
  'tag.chaos.label': 'Caos y encuentros',
  'tag.chaos.description':
    'Pasos cercanos, asistencias gravitatorias, expulsiones y sistemas cuyo desenlace depende con extrema sensibilidad de dónde partieron.',
  'tag.resonance.label': 'Resonancia orbital',
  'tag.resonance.description':
    'Cuerpos cuyos periodos se enganchan en una razón de números enteros pequeños, y el ángulo librante que demuestra que el enganche es real.',
  'tag.stellar-evolution.label': 'Evolución estelar',
  'tag.stellar-evolution.description':
    'Lo que dejan atrás las estrellas: enanas blancas, estrellas de neutrones, remanentes y los entornos que los producen.',
  'tag.compact-objects.label': 'Objetos compactos',
  'tag.compact-objects.description':
    'Agujeros negros, estrellas de neutrones y enanas blancas, y cómo se comporta la gravedad cerca de ellos.',
  'tag.relativity.label': 'Relatividad y ondas gravitatorias',
  'tag.relativity.description':
    'Binarias compactas en espiral y sucesos de fusión, en el sentido curricular: el motor de cálculo subyacente sigue siendo newtoniano.',
  'tag.galaxies-clusters.label': 'Galaxias y cúmulos',
  'tag.galaxies-clusters.description':
    'Sistemas de muchos cuerpos a las mayores escalas que Gravitas modela: dinámica de cúmulos, centros galácticos y encuentros entre ellos.',
  'tag.dark-matter.label': 'Materia oscura',
  'tag.dark-matter.description':
    'Las dos medidas que la encontraron: curvas de rotación que se mantienen planas cuando deberían caer, y cúmulos cuyos miembros se mueven demasiado deprisa para la masa que brilla.',

  // --- Scenario catalog ----------------------------------------------------
  // Proper names of missions, instruments and cataloged objects are left as
  // they are: TRAPPIST-1, HD 209458 b and GW150914 are the names a student will
  // meet in every paper and every press release in any language.
  'scenario.solar-system.title': 'Sistema solar',
  'scenario.solar-system.summary':
    'Una simulación de nuestro sistema solar con los planetas reales y sus masas, distancias orbitales, diámetros y colores correctos. Incluye Mercurio, Venus, la Tierra, Marte, Júpiter, Saturno, Urano y Neptuno con sus propiedades reales, además de asteroides auténticos (Ceres, Vesta, Palas) y cometas célebres (Halley, Hale-Bopp, Hyakutake) con sus periodos orbitales y características verdaderas; Halley se acerca al Sol en el primer minuto, e ISON y Lovejoy se mantienen a 0,2 UA.',
  'scenario.retrograde-mars.title':
    'Marte retrógrado: el bucle que exigió epiciclos',
  'scenario.retrograde-mars.summary':
    'El Sol, la Tierra y Marte a sus distancias y periodos reales, y nada más. Vistos desde fuera, ambos planetas giran alrededor del Sol en el mismo sentido y nunca retroceden. Al cambiar el sistema de referencia a la Tierra, en Herramientas, Marte deja de describir un círculo y dibuja un bucle que se repliega sobre sí mismo. La física no cambia; solo el sistema de referencia. Ese bucle es la observación que Ptolomeo reprodujo con epiciclos, y aquí se enciende y se apaga con un control.',
  'scenario.earth-moon-system.title': 'Sistema Tierra-Luna',
  'scenario.earth-moon-system.summary':
    'La Tierra y la Luna con sus masas reales (0,0123 de la terrestre), sus diámetros y una órbita circular, pero no con su distancia real: la Luna se dibuja a 2,9 radios terrestres donde la verdad es 60, y la constante gravitatoria se aumenta para cargar esa exageración, así que las distancias son las de un esquema. Sirve para ver una órbita y una marea, no la escala real.',
  'scenario.trappist-1-system.title': 'Sistema TRAPPIST-1',
  'scenario.trappist-1-system.summary':
    'Un sistema planetario compacto con siete mundos del tamaño de la Tierra alrededor de una enana roja fría situada a solo 40 años luz. Todos los planetas se apiñan cerca de su diminuto sol, y varios caen en la zona habitable. Aquí solo tira de ellos la estrella, así que las órbitas se mantienen tal como se construyeron; los planetas reales también tiran unos de otros, y así se pesaron sus masas.',
  'scenario.three-body-sensitivity-lab.title':
    'Laboratorio de sensibilidad de tres cuerpos: el mismo inicio, dos veces',
  'scenario.three-body-sensitivity-lab.summary':
    'Tres estrellas de seis masas solares en los vértices de un triángulo equilátero, girando rígidamente en torno a su centro común. Es una solución exacta del problema de los tres cuerpos, hallada por Lagrange en 1772, y con masas iguales es inestable: el triángulo aguanta unas vueltas y se deshace. Está hecho para un solo experimento: ejecútalo dos veces desde inicios que difieren en mil quinientos kilómetros, y observa cuánto duran juntas.',
  'scenario.galilean-resonance.title':
    'Resonancia galileana: el bloqueo de Laplace',
  'scenario.galilean-resonance.summary':
    'Ío, Europa y Ganímedes en la cadena 4:2:1 que Laplace explicó en 1805, con Calisto fuera como contraste. Los periodos no son exactamente 4:2:1 — Europa tarda un 0,36 % más que dos años de Ío — y ese casi acierto es la cuestión: lo que los une es el argumento de Laplace, que se queda cerca de 180 grados, así que las tres nunca coinciden en conjunción. Calisto queda a un 0,03 % de 7:3 con Ganímedes y no resuena con nada. Modelo a escala, 100 veces mayor.',
  'scenario.broken-laplace-resonance.title':
    'Resonancia de Laplace rota: un uno por ciento fuera',
  'scenario.broken-laplace-resonance.summary':
    'Las mismas cuatro lunas con un solo número cambiado: Europa parte un uno por ciento más lejos de Júpiter. Eso es cien veces más de lo que la resonancia puede sostener, y el bloqueo falla: el argumento de Laplace deja de oscilar en torno a 180 grados y empieza a dar vueltas completas, una cada cuarenta y seis órbitas de Ío. Ejecútalo junto a Resonancia galileana y la diferencia entre un sistema bloqueado y otro que solo tiene periodos convenientes aparece en pantalla en menos de un minuto.',
  'scenario.pluto-and-neptune.title':
    'Plutón y Neptuno: la resonancia 3:2 que protege',
  'scenario.pluto-and-neptune.summary':
    'La órbita de Plutón cruza la de Neptuno, y jamás se han acercado. La resonancia 3:2 es la razón: Plutón da dos vueltas por cada tres años neptunianos, y el argumento resonante libra en torno a 180 grados en vez de circular, así que toda conjunción ocurre cerca del afelio de Plutón. Un tercer cuerpo, el Errante No Ligado, recorre una órbita un 4 % más ancha, fuera de la resonancia; su nombre engaña: está ligado al Sol. Escala real; un segundo son unos 270 años.',
  'scenario.jupiter-trojans.title':
    'Troyanos de Júpiter: la resonancia coorbital 1:1',
  'scenario.jupiter-trojans.summary':
    'Dos de los cinco puntos de Lagrange son lugares donde un cuerpo puede quedarse quieto respecto a Júpiter para siempre, y miles de asteroides lo hacen. Una sonda colocada exactamente en L4 no se mueve en el marco rotante de Júpiter; el troyano 617 Patroclo rodea L5 una vez cada doce años y medio jovianos. Una tercera parte a un grado de L3 —equilibrio también, e inestable— y se marcha. La cuarta recorre una órbita corriente más ancha y no resuena con nada.',
  'scenario.binary-pair.title':
    'Par binario: dos estrellas, un punto de equilibrio',
  'scenario.binary-pair.summary':
    'Dos estrellas de dos masas solares cada una, separadas por cuatro AU, que dan una vuelta a su centro de masas común cada cuatro años. Ninguna está quieta y ninguna orbita a la otra: ambas giran alrededor del mismo punto situado entre ellas. Al observar las trazas, el punto de equilibrio se delata solo.',
  'scenario.interstellar-visitor.title': 'Visitante interestelar: 1I/‘Oumuamua',
  'scenario.interstellar-visitor.summary':
    'El primer objeto que se vio atravesar el sistema solar procedente de otro lugar, en su órbita medida: perihelio dentro de la de Mercurio, excentricidad 1,20 y 87,7 km/s en la máxima aproximación. La Tierra aparece como referencia de escala. Al seleccionar al visitante, lo que importa es el signo de su energía total: es positiva, y ahí está toda la historia. No está ligado al Sol, nunca iba a quedarse y no volverá.',
  'scenario.transit-lab.title': 'Laboratorio de tránsitos: HD 209458 b',
  'scenario.transit-lab.summary':
    'El primer exoplaneta sorprendido cruzando por delante de su estrella, hallado en 1999 gracias a las velocidades radiales. Un júpiter caliente en una órbita de 3,5 días, construido con su tamaño relativo real: la estrella mide 1,155 radios solares y el planeta 1,38 radios de Júpiter, una razón del 12,3 % que fija la profundidad y la duración de la caída; el planeta se dibuja menor. Al abrir el panel de curva de luz se ve repetirse la caída del 1,8 %.',
  'scenario.spiral-galaxy.title': 'Galaxia espiral: lo que esperábamos',
  'scenario.spiral-galaxy.summary':
    'Un bulbo galáctico con noventa estrellas orbitándolo, cada una lanzada exactamente a la velocidad que le corresponde según la masa visible. Esto es la predicción, no la observación: con la masa concentrada en el centro, la velocidad orbital decae como la inversa de la raíz cuadrada del radio, como en el sistema solar. En el panel de curva de rotación se lee la pendiente. Después conviene cargar Rotación de la Vía Láctea y volver a leerla. Es un modelo a escala: una unidad es 1/30 kpc.',
  'scenario.milky-way-rotation.title':
    'Rotación de la Vía Láctea: lo que de verdad vemos',
  'scenario.milky-way-rotation.summary':
    'El mismo disco, con todas las estrellas moviéndose a la misma velocidad por lejos que estén. Eso es lo que miden los telescopios en las galaxias espirales reales, y es demasiado rápido para que las estrellas visibles puedan retenerlas: este escenario arranca con un halo de materia oscura activado, porque sin él el disco no sobrevive. Al abrir el panel de curva de rotación y desactivar el halo se ve cómo se deshace. Es un modelo a escala: una unidad es 1/30 kpc.',
  'scenario.coma-cluster.title': 'Cúmulo de Coma: Zwicky, 1933',
  'scenario.coma-cluster.summary':
    '24 miembros enjambrando en un cúmulo ligado, en órbitas al azar, como el cúmulo de Coma que midió Zwicky. Sumando la luz y los movimientos, encontró que la segunda respuesta era cientos de veces mayor. Al seleccionar una galaxia se lee su velocidad, y se puede rehacer su cálculo. Es un modelo a escala que llega a 87 kpc del centro: al inicio da unas dieciocho veces la masa visible, no los cientos de Zwicky.',
  'scenario.exoplanet-characterization-lab.title':
    'Laboratorio de caracterización de exoplanetas',
  'scenario.exoplanet-characterization-lab.summary':
    'HD 209458 otra vez, pero con la estrella libre de moverse. En el laboratorio de tránsitos está fijada para centrar la curva de luz; aquí ambos cuerpos orbitan su centro de masas común, que es lo que necesitan los instrumentos de velocidad radial y astrometría para medir algo. La estrella rodea un punto a 27 millonésimas de AU, a 84 metros por segundo: demasiado poco para verlo y de sobra para detectarlo. Abre Velocidad radial y observa el bamboleo que descubrió el planeta.',
  'scenario.blended-binary.title': 'Binaria mezclada: una compañera oculta',
  'scenario.blended-binary.summary':
    'La misma estrella y el mismo planeta que en el laboratorio de tránsitos, con una segunda estrella medio magnitud más débil situada a 300 AU: demasiado cerca en el cielo para que un telescopio de sondeo las separe, y muy dentro de una misma apertura fotométrica. Su luz rellena parte de la caída, así que el tránsito se mide menos profundo y el planeta parece más pequeño. Corregir este efecto es para lo que sirven los sondeos de imagen de alta resolución.',
  'scenario.lagrange-point-lab.title':
    'Laboratorio de puntos de Lagrange: dos estrellas, una órbita circular, una particula de prueba',
  'scenario.lagrange-point-lab.summary':
    'Una estrella de tipo solar y una compañera de tres centésimas de su masa, en una órbita exactamente circular de ocho unidades astronómicas, con un trazador tan ligero que ninguna de las dos lo nota. Este es el problema restringido circular de los tres cuerpos: el sistema más simple con puntos de Lagrange, regiones prohibidas y una constante de Jacobi conservada, y la única disposición en que todo eso es exacto.',
  'scenario.orbital-transfer-lab.title':
    'Laboratorio de transferencia orbital: una estrella, una nave, un destino',
  'scenario.orbital-transfer-lab.summary':
    'Una nave en órbita circular a 1 UA y una estacion en órbita circular a 2,5 UA, alrededor de una unica estrella de tipo solar y sin nada mas en el sistema. Que sean circulares y coplanarias es lo que hace que la transferencia entre ellas tenga solucion exacta, así que una maniobra calculada a mano se puede comprobar con la aritmetica y no solo mirar.',
  'scenario.gravity-assist-lab.title':
    'Laboratorio de asistencia gravitatoria: un planeta, una nave y nada más',
  'scenario.gravity-assist-lab.summary':
    'Un planeta errante de cinco masas de Júpiter a la deriva por el espacio vacío, y una nave de una millonésima de su masa que cruza su camino. Sin estrella, y eso es lo importante: sin nada más el planeta se mueve en línea recta y su sistema de referencia es exactamente inercial, así que el hecho más raro de una asistencia gravitatoria puede enunciarse de forma exacta. La nave se marcha a la misma velocidad respecto del planeta con la que llegó, y a otra muy distinta respecto de todo lo demás.',
  'scenario.gravity-assist-heliocentric.title':
    'Asistencia gravitatoria: el mismo sobrevuelo, con un Sol al que robarle',
  'scenario.gravity-assist-heliocentric.summary':
    'El mismo planeta, ahora en órbita circular a cinco AU de una estrella, y una nave que se encuentra con él. De aquí sale la energía: la nave se marcha más rápido alrededor de la estrella de lo que llegó, y la órbita del planeta pierde, sin que se note, la energía que ganó la nave. Aquí todo es aproximado -el planeta acelera, así que su sistema no es inercial y el encuentro solo es localmente de dos cuerpos- y el panel informa de cuánto lo es.',
  'scenario.binary-planet-lab.title':
    'Laboratorio de planeta en binaria: un planeta alrededor de una de las estrellas',
  'scenario.binary-planet-lab.summary':
    'Dos estrellas de una y media masa solar, separadas diez AU en una órbita de excentricidad 0,4, y un planeta de una masa terrestre girando alrededor de la más pesada a 1,5 AU. Nada aquí es aleatorio: cada masa, distancia y ángulo inicial está escrito, así que dos ejecuciones solo difieren donde tú las hagas diferir. Aleja el planeta y hay una distancia a partir de la cual deja de volver. Averiguar dónde, y cuánto de esa respuesta es física y no paso de integración, es el experimento.',
  'scenario.circumbinary-planet-lab.title':
    'Laboratorio circumbinario: un planeta alrededor de las dos estrellas',
  'scenario.circumbinary-planet-lab.summary':
    'Las mismas dos estrellas, con el planeta fuera de ambas a 40 AU, orbitando al par como si fuera un solo objeto. Hay planetas reales que lo hacen -Kepler-16b es el famoso- pero solo lo bastante lejos como para que las dos estrellas empiecen a parecer una. Acércalo y la aproximación falla: el tirón cambiante de una binaria que aún distingue empuja su órbita hacia fuera durante decenas de periodos binarios hasta que se marcha. Aquí la frontera es un suelo, no un techo.',
  'scenario.black-hole-lab.title':
    'Laboratorio de agujeros negros: diez masas solares y cuatro cuerpos alrededor',
  'scenario.black-hole-lab.summary':
    'Un único agujero negro de masa estelar con cuatro cuerpos en órbitas circulares estables a su alrededor. Nada está cayendo dentro. La gravedad lejos de un agujero negro es la de cualquier otro sitio, y un objeto con movimiento transversal lo rodea igual que rodearía a una estrella de la misma masa. Al seleccionar el agujero negro se leen su radio de Schwarzschild, su densidad media a esa escala, su temperatura de Hawking y cuánto le queda de vida. El agujero dibujado es solo una marca, unas 800 000 veces su horizonte: el horizonte se lee en los datos, no en la imagen.',
  'scenario.habitable-zone-lab.title':
    'Laboratorio de zona habitable: el sistema solar interior, con la zona dibujada',
  'scenario.habitable-zone-lab.summary':
    'El Sol con Venus, la Tierra, Marte y Ceres en sus órbitas reales, y la zona habitable circunestelar dibujada alrededor de la estrella según una prescripción publicada. En la definición conservadora, que va de 0,98 a 1,69 UA, Venus queda del lado del Sol respecto de la zona, la Tierra y Marte quedan dentro y Ceres más allá; solo uno de los cuatro tiene hoy agua líquida en su superficie. Cambiando el ajuste Modelo de zona habitable se ve la franja optimista, de 0,75 a 1,77 UA, que ensancha la zona por ambos bordes.',
  'scenario.keplers-2nd-law.title': 'Segunda ley de Kepler: áreas iguales',
  'scenario.keplers-2nd-law.summary':
    'Un planeta en órbita casi circular y otro en órbita excéntrica alrededor de una estrella central. La visualización del barrido de áreas se activa automáticamente para el cuerpo excéntrico: conviene observar cómo las cuñas cambian de forma pero conservan la misma área, lo que explica por qué los objetos se mueven más deprisa en el periastro que en el apoastro.',
  'scenario.gw150914.title':
    'GW150914: la primera fusión detectada en ondas gravitatorias',
  'scenario.gw150914.summary':
    'Simula la histórica fusión de dos agujeros negros masivos (36 y 29 M☉) detectada por LIGO en 2015. Se los ve caer en espiral el uno hacia el otro y fundirse en un único agujero negro más masivo. El modelo dibuja una sola ondulación gravitatoria, en el momento de la fusión; la espiral previa no emite ninguna.',

  'scenario.binary-bh.title': 'Agujeros negros binarios',
  'scenario.binary-bh.summary':
    'Dos agujeros negros de masa estelar (15 y 10 M☉) trabados en órbita mutua, con 42 cuerpos menores a su alrededor. Se los ve caer en espiral y acabar fundiéndose en un único agujero negro más masivo; el modelo dibuja una sola ondulación gravitatoria, en el momento de la fusión. No se dibuja ningún chorro.',
  'scenario.triple-bh-system.title': 'Agujero negro triple',
  'scenario.triple-bh-system.summary':
    'Una danza de tres cuerpos entre agujeros negros masivos (20, 15 y 10 M☉) en una disposición orbital compleja, entre 60 cuerpos menores. En las 3000 unidades de tiempo que se comprobaron ninguno sale expulsado ni se fusiona: un sistema caótico puede mantenerse unido mucho tiempo antes de romperse. Ilustra la naturaleza caótica de los sistemas gravitatorios de muchos cuerpos.',
  'scenario.supermassive-bh.title': 'Núcleo supermasivo',
  'scenario.supermassive-bh.summary':
    'Un enorme agujero negro (80 M☉, un sustituto a escala reducida de los millones de masas solares de un núcleo galáctico real) domina un denso enjambre de 50 planetas, 5 gigantes gaseosos y 100 asteroides, y desgarra a algunos en restos de marea. Espectaculares discos de acreción, como en torno a los agujeros negros supermasivos reales.',
  'scenario.star-cluster.title': 'Cúmulo estelar denso',
  'scenario.star-cluster.summary':
    'Un cúmulo ligado de cuerpos pequeños que hacen de estrellas, con ocho enanas blancas y dos estrellas de neutrones. Donde se agolpan se fusionan, y quedan pocos en t = 2000.',
  'scenario.kuiper-belt.title': 'Cinturón de Kuiper',
  'scenario.kuiper-belt.summary':
    'Un esquema del cinturón de Kuiper, no un modelo a escala. Ocho planetas enanos y grandes objetos reales (Plutón, Eris, Haumea, Makemake, Quaoar, Sedna, Orcus, Varuna) tienen sus masas publicadas y su orden real desde el Sol, pero giran a entre 2,0 y 3,4 UA en lugar de 39 a 507, así que el año de Plutón dura aquí 3,3 años frente a 248. Una docena de cuerpos menores llevan nombre (Ixión, Huya, 2002 AW197 y otros).',
  'scenario.ring-gap.title': 'Hueco en el anillo: una luna y un anillo',
  'scenario.ring-gap.summary':
    'Un planeta con la masa de Saturno, un anillo de 200 partículas, una luna resonante cuya resonancia 2:1 cae dentro del anillo y una luna pastora dentro de él. Es un modelo a escala: las longitudes están estiradas y G carga la exageración, y las dos lunas pesan mucho más que Mimas y Pan. El anillo se adelgaza en la resonancia, la pastora no abre un carril claro y el anillo no se vacía, porque sus partículas no chocan.',
  'scenario.roche-pass.title': 'Paso de Roche: un cúmulo dentro del límite',
  'scenario.roche-pass.summary':
    'Un planeta y un cúmulo suelto de 60 partículas en una órbita cuyo punto más cercano está a 1,3 radios del centro del planeta, dentro del límite de Roche rígido y del fluido para la densidad del cúmulo, como estuvo Shoemaker-Levy 9 junto a Júpiter. Es un modelo a escala con gravedad newtoniana solamente: el cúmulo es un enjambre suavizado, así que el paso lo estira en un chorro y además se afloja despacio por sí solo.',
  'scenario.sagittarius-a.title': 'Sagitario A*',
  'scenario.sagittarius-a.summary':
    'El agujero negro central de la Vía Láctea (4000 M☉ por sus 4,3 millones reales, longitudes a escala 0,098) con estrellas S, objetos compactos y restos. S2 conserva su periodo real de 16 años y su excentricidad de 0,88 (Gillessen et al. 2017).',
  'scenario.binary-star-system.title': 'Estrellas binarias',
  'scenario.binary-star-system.summary':
    'Dos soles de 1,2 y 0,8 masas solares a 1,2 UA, con cinco planetas, dos gigantes gaseosos y 20 asteroides alrededor. Solo atraen los soles. Los planetas empiezan a más de 2,4 veces su separación, la distancia estable mínima (Holman y Wiegert, 1999). Alfa Centauri A y B son un par unas 20 veces más abierto.',
  'scenario.slingshot.title': 'Asistencia gravitatoria',
  'scenario.slingshot.summary':
    'Un agujero negro masivo (60 M☉) con una compañera menor (3 M☉) que lo orbita. Los planetas cercanos a su trayectoria son engullidos o lanzados a nuevas órbitas, más rápidos por un momento al pasar.',
  'scenario.rogue-encounter.title': 'Encuentro con un intruso',
  'scenario.rogue-encounter.summary':
    'Un agujero negro errante (30 M☉) atraviesa un sistema planetario estable con 12 planetas, 4 gigantes gaseosos y asteroides. Se ve cómo engulle algunos planetas y expulsa otros del sistema mientras el intruso siembra el caos.',
  'scenario.neutron-star-collision.title': 'Fusión de estrellas de neutrones',
  'scenario.neutron-star-collision.summary':
    'Dos estrellas de neutrones (1,4 M☉ cada una) parten en una órbita ligada y se fusionan en su primer paso cercano, con una onda gravitatoria y un destello de kilonova. El modelo no produce estallido de rayos gamma ni elementos pesados. Inspirado en GW170817, de LIGO.',
  'scenario.pulsar-system.title': 'Púlsar con planetas',
  'scenario.pulsar-system.summary':
    'Una estrella de neutrones marcada como púlsar y llamada PSR B1257+12, con tres planetas que llevan el nombre de los primeros exoplanetas confirmados, hallados alrededor de ese púlsar. Hace las veces de ese sistema, no de sus mediciones: los tres planetas orbitan a unos 2,1 UA con 0,17 a 0,68 masas terrestres (los reales están a 0,19, 0,36 y 0,46 UA), y la estrella gira una vez cada 0,2 a 1,6 segundos, lo bastante despacio para verla, y no cada 6,2 milisegundos.',
  'scenario.white-dwarf-binary.title': 'Binaria de enanas blancas',
  'scenario.white-dwarf-binary.summary':
    'Dos enanas blancas (de 0,5 a 1,1 M☉ cada una, al azar) parten en una órbita ligada y se fusionan en su primer paso. Antes no se traspasa masa, y una fusión sobre 1,4 M☉ deja una estrella de neutrones, no una supernova. Un disco de restos las rodea.',
  'scenario.stellar-graveyard.title': 'Cementerio estelar',
  'scenario.stellar-graveyard.summary':
    'Tres agujeros negros fijos con 5 estrellas de neutrones, 8 enanas blancas, planetas y asteroides a su alrededor. Los agujeros se tragan casi todo: en 10 a 20 s de juego han desaparecido nueve de cada diez cuerpos y no queda ningún planeta.',
  'scenario.galactic-center.title': 'Centro galáctico',
  'scenario.galactic-center.summary':
    'El mismo agujero de 4000 M☉ a escala reducida que Sagitario A*, pero alimentándose: un núcleo activo con un chorro, rodeado de estrellas, remanentes estelares y restos.',
  'scenario.supernova-remnant.title': 'Remanente de supernova',
  'scenario.supernova-remnant.summary':
    'Las consecuencias explosivas de la muerte de una estrella masiva: una estrella de neutrones rodeada de restos a gran velocidad, planetas golpeados por la onda de choque y gigantes gaseosos desbaratados. Permite experimentar el entorno violento y energético que deja tras de sí la muerte estelar.',
  'scenario.compact-object-zoo.title': 'Zoo de objetos compactos',
  'scenario.compact-object-zoo.summary':
    'Una colección variada de objetos compactos: varios agujeros negros, estrellas de neutrones y enanas blancas de distintas masas interaccionando en un entorno denso. Ideal para estudiar los distintos finales estelares y sus interacciones.',
  'scenario.millisecond-pulsar.title': 'Púlsar de milisegundos',
  'scenario.millisecond-pulsar.summary':
    'Un púlsar reciclado: una estrella de neutrones con una compañera enana blanca y 27 cuerpos de restos planetarios. Los púlsares reciclados reales son acelerados por la acreción hasta períodos de milisegundos y figuran entre los relojes más precisos del universo; este gira una vez cada 0,2 a 1,6 segundos, lo bastante despacio para verlo, y la mayoría de los restos alrededor del par no permanece ligada.',
  'scenario.tidal-disruption-event.title': 'Disrupción por marea',
  'scenario.tidal-disruption-event.summary':
    'Una estrella en órbita de caída se precipita hacia un agujero negro de 2000 M☉, de masa intermedia y no supermasivo. Sus mareas le arrancan parte de la masa: conserva cerca del 80 % y sigue su camino dejando una corriente de restos.',

  'scenario.intermediate-mass-bh.title': 'Agujero negro de masa intermedia',
  'scenario.intermediate-mass-bh.summary':
    'Un raro agujero negro de masa intermedia (400 M☉) entre estrellas que lo orbitan. Tiene el 70 % de la masa, mucho más que el 1 % de un cúmulo real. Une los agujeros negros estelares y los supermasivos.',
  'scenario.galactic-collision.title': 'Colisión galáctica',
  'scenario.galactic-collision.summary':
    'Dos agujeros negros masivos (1200 y 1000 M☉ en este modelo a escala) con centenares de estrellas que representan núcleos galácticos en colisión, con el primer agujero rodeado al comienzo por más del doble de cuerpos que el segundo. Permite ver formarse corrientes de marea y, al final, fusionarse los dos agujeros negros.',
  'scenario.micro-bh-swarm.title': 'Enjambre de microagujeros negros',
  'scenario.micro-bh-swarm.summary':
    'Un enjambre de 12 agujeros negros hipotéticos de 0,6 a 1,8 M☉, más ligeros que cualquiera que deje una estrella al colapsar, con planetas y gigantes gaseosos en órbitas caóticas. Los agujeros interaccionan y se fusionan.',
  'scenario.exoplanet-lab.title': 'Laboratorio de exoplanetas',
  'scenario.exoplanet-lab.summary':
    'Una colección variada de más de 120 exoplanetas y gigantes gaseosos, con 300 asteroides, en torno a un púlsar con dos enanas blancas entre ellos. Aquí no hay ninguna estrella corriente; los planetas se atraen entre sí.',
  'scenario.quasar-cannon.title': 'Cañón de cuásar',
  'scenario.quasar-cannon.summary':
    'Un agujero negro de mil millones de M☉ se alimenta de un cúmulo estelar denso: las estrellas parten a 0,7 de la velocidad circular y caen por elipses, la mitad en un minuto de juego y todas en tres. El chorro se dibuja, no lo impulsa la caída. Modelo newtoniano a escala: las velocidades cercanas a 0,3 c son solo aproximadas.',
  'scenario.the-pinwheel-galaxy-core.title':
    'Núcleo de la galaxia del Molinete',
  'scenario.the-pinwheel-galaxy-core.summary':
    'Dos agujeros negros fijos de 100 000 M☉ en un disco estelar; las estrellas caen sobre ellos. Es un modelo a escala: a menos de 960 unidades de longitud de un agujero, las órbitas duran menos de 200 pasos de tiempo y se desvían o se quiebran.',
  'scenario.star-frisbee.title': 'Disco estelar volador',
  'scenario.star-frisbee.summary':
    'Un disco de 30 estrellas y 27 cuerpos menores en torno a un agujero de 10 M☉. Pesa más que el agujero y colapsa en segundos.',
  'scenario.kessler-cascade.title': 'Cascada de Kessler',
  'scenario.kessler-cascade.summary':
    '300 microestrellas orbitan un agujero negro de 500 M☉, chocando y fusionándose hasta que quedan pocas.',
  'scenario.alien-dyson-swarm-collapse.title':
    'Colapso de un enjambre de Dyson alienígena',
  'scenario.alien-dyson-swarm-collapse.summary':
    'Un enjambre de Dyson modelo: 150 satélites (0,001 M☉, valor provisional) orbitan un agujero de 2000 M☉; cerca de la mitad cae de inmediato.',
  'scenario.tidal-arm-tango.title': 'Tango de brazos de marea',
  'scenario.tidal-arm-tango.summary':
    'Dos agujeros negros fijos de 1 000 000 M☉ lanzan estrellas en brazos de marea. Es un modelo a escala: a menos de 1900 unidades de longitud de un agujero, las órbitas duran menos de 200 pasos de tiempo y se desvían o se quiebran.',
  'scenario.hungry-hungry-holes.title': 'Agujeros hambrientos',
  'scenario.hungry-hungry-holes.summary':
    'Cuatro agujeros negros en los vértices de un cuadrado, tirando de las estrellas de un cúmulo central compartido.',
  'scenario.slingshot-gauntlet.title': 'Circuito de asistencias gravitatorias',
  'scenario.slingshot-gauntlet.summary':
    'Una estrella veloz disparada entre cinco agujeros negros fijos: cada uno curva su trayectoria, ninguno la acelera.',
  'scenario.black-hole-billiards.title': 'Billar de agujeros negros',
  'scenario.black-hole-billiards.summary':
    'Pequeños agujeros negros orbitan uno supermasivo, se perturban entre sí y se fusionan con él en 40 s de juego.',
  'scenario.stellar-nursery.title': 'Guardería estelar',
  'scenario.stellar-nursery.summary':
    'Estrellas jóvenes en torno a un protoagujero negro. Las que se tocan se fusionan, y casi todas lo han hecho en t = 600.',

  // --- Readout header, rail sub-headings ------------------------------------
  'readout.elapsed': 'Transcurrido',
  'readout.count.empty': 'Todavía no hay nada en la simulación',
  'readout.integrator': 'Integrador',
  'readout.drift.energy': 'Deriva de energía',
  'readout.drift.angular': 'Deriva del momento angular',
  'rail.sub.measure': 'Medir',
  'rail.sub.instruments': 'Instrumentos',
  'rail.sub.instruments.label': 'Paneles de análisis',
  'rail.sub.view': 'Vista',
  'rail.sub.share': 'Capturar',

  // --- The lesson engine's own chrome ---------------------------------------
  // --- Shortcuts, panels and the rest of the interface -----------------------
  'shortcut.pause': 'Pausar / reanudar',
  'shortcut.stepBack': 'Retroceder un fotograma grabado',
  'shortcut.stepForward': 'Avanzar un fotograma grabado',
  'shortcut.live': 'Volver al directo',
  'shortcut.pan': 'Desplazar la vista',
  'shortcut.zoom': 'Acercar y alejar',
  'shortcut.resetView': 'Centrar la vista a 1\u00d7',
  'shortcut.investigations': 'Abrir las investigaciones guiadas',
  'shortcut.share': 'Compartir un enlace a esta simulación',
  'shortcut.export': 'Exportar los datos grabados en CSV',
  'shortcut.theme': 'Cambiar de tema',
  'shortcut.units': 'Alternar unidades físicas / de simulación',
  'shortcut.trails': 'Alternar estelas',
  'shortcut.bodyLabels':
    'Rotar las etiquetas: todas, nombres, masas, seleccionado e investigación, ninguna',
  'shortcut.nextBody': 'Seleccionar el cuerpo siguiente',
  'shortcut.prevBody': 'Seleccionar el cuerpo anterior',
  'shortcut.undo': 'Deshacer',
  'shortcut.inspect': 'Inspeccionar un objeto',
  'shortcut.place': 'Colocar un objeto con velocidad',
  'shortcut.placeKeyboard': 'Apuntar una colocación con el teclado',
  'place.keyboard.notArmed':
    'Elige primero un tipo de objeto, en Añadir dentro de los controles.',
  'place.keyboard.started':
    'Colocando un {type}. Las flechas apuntan, Enter coloca, Escape cancela. Manten Shift para apuntar mas rapido o Alt para apuntar con precision.',
  'place.keyboard.placed': 'Se coloco un {type} de {mass} a velocidad {speed}.',
  'place.keyboard.canceled': 'Colocacion cancelada. No se anadio nada.',
  'shortcut.snap': 'Ajustar a una órbita circular',
  'shortcut.lecture': 'Modo presentación (proyección)',
  'shortcut.pauseAtEvent': 'Pausar en un evento',
  'shortcut.showList': 'Mostrar esta lista',
  'shortcut.explainHere': 'Explicar el panel donde estás',
  'shortcut.closePanel': 'Cerrar el panel abierto',
  'chart.autoRefresh':
    'Actualización automática activa: pulsa para actualizar ahora',
  'chart.refresh': 'Actualizar los datos del gráfico',
  'overlay.habitableZone': 'Zona habitable',
  'overlay.referenceFrame': 'Sistema de referencia',
  'overlay.equalAreaSweep': 'Barrido de áreas iguales',
  'tip.dismiss': 'Descartar este consejo',
  'state.saved': 'Estado de la simulación guardado',
  'state.saveFailed': 'No se pudo guardar el estado de la simulación',
  'state.none': 'No hay ningún estado guardado',
  'state.loaded': 'Estado de la simulación cargado',
  'state.loadFailed': 'No se pudo cargar el estado guardado',
  'inv.browser.activities':
    '¿Con poco tiempo? Las actividades de clase son formatos de enseñanza preparados —una demostración de cinco minutos, una actividad de veinte, una práctica completa— recortados de estas mismas investigaciones.',
  'inv.browser.activities.link': 'Ver las actividades de clase',
  'canvas.sizeDisclosure':
    'Tamaños de los cuerpos no a escala: detalles en Tamaños',
  'canvas.reducedPopulation':
    'Población reducida en este dispositivo: {n} de {total} cuerpos',
  'canvas.crowdTrails':
    'Estelas: el cuerpo seleccionado y los {n} más masivos de {total} cuerpos',
  'canvas.sizeDisclosure.detail':
    'Las distancias se dibujan a una sola escala, la que muestra la barra de escala. Los tamaños de los cuerpos no siguen una misma escala: cada tipo de cuerpo se dibuja con su propio factor, casi siempre mayor que el real y en algunas escenas menor, así que ni un tamaño ni la proporción entre dos tamaños se pueden leer en el lienzo. El botón Tamaños de la lectura dice cuánto, y el inspector da cada radio.',
  'capture.screenshotFailed': 'No se pudo guardar la captura',
  'chart.notReady': 'El gráfico aún no está listo',
  'chart.exportFailed': 'No se pudo exportar el gráfico',
  'easter.colorsRandomized': 'Colores aleatorios: mira el panel de ajustes',
  'placement.place': 'Haz clic o arrastra para colocar',
  'placement.cancel': 'Esc para cancelar',
  'placement.added': 'Objeto añadido: {type}',
  'objectName.star': 'Estrella',
  'objectName.planet': 'Planeta rocoso',
  'objectName.gasGiant': 'Gigante gaseoso',
  'objectName.asteroid': 'Asteroide',
  'objectName.comet': 'Cometa',
  'objectName.whiteDwarf': 'Enana blanca',
  'objectName.neutronStar': 'Estrella de neutrones',
  'objectName.blackHole': 'Agujero negro',
  'objectType.rockyPlanets': 'Añadir planetas rocosos',
  'objectType.gasGiants': 'Añadir gigantes gaseosos',
  'objectType.asteroids': 'Añadir asteroides',
  'objectType.comets': 'Añadir cometas',
  'objectType.whiteDwarfs': 'Añadir enanas blancas',
  'objectType.neutronStars': 'Añadir estrellas de neutrones',
  'objectType.blackHoles': 'Añadir agujeros negros',
  'stopwatch.needBody':
    'Selecciona primero un cuerpo y después ancla el cronómetro a él',
  'hz.recentVenus': 'Venus Reciente',
  'hz.runaway': 'Efecto invernadero desbocado',
  'hz.maximum': 'Invernadero máximo',
  'hz.earlyMars': 'Marte Temprano',
  'rv.keepObserving': 'Sigue observando…',
  'rv.halfRange': 'Semirrango ½(máx − mín)',
  'rv.halfRangeSoFar': 'Semirrango observado hasta ahora',
  'rv.halfRange.hint':
    'La mitad del rango de las muestras, ½(máx − mín). Se ha visto que la curva gira en ambos extremos, lo cual no es lo mismo que haber observado un ciclo completo. Con un solo planeta esto equivale a la semiamplitud K sea cual sea la excentricidad — la excentricidad cambia la forma de la curva, no cuánto recorre —, pero el número puede quedarse corto si nunca se muestrearon los extremos verdaderos, y el ruido lo empuja hacia arriba. Con dos planetas se obtiene una superposición cuyo rango no es la K de ninguno de los dos, y la actividad estelar o una deriva a largo plazo añaden variación que no es orbital en absoluto.',
  'rv.halfRangeSoFar.hint':
    'La mitad del rango de las muestras tomadas hasta ahora, y una cota inferior del rango de la curva observada. Todavía no se ha visto girar la curva en ambos extremos, así que los máximos pueden estar aún por llegar y esto es provisional.',
  'observing.session.newTarget':
    'Se inició una grabación nueva: el instrumento apunta ahora a {name}. Las muestras anteriores eran de otra estrella y no forman parte de esta curva.',
  'observing.session.newGeometry':
    'Se inició una grabación nueva: el observador se movió. Las muestras anteriores se tomaron desde otra dirección y no van con estas.',
  'observing.session.newWorld':
    'Se inició una grabación nueva: la simulación se reconstruyó. Las muestras anteriores eran de una estrella del mundo previo, que puede haber reutilizado el mismo identificador.',
  'observing.session.newUnits':
    'Se inició una grabación nueva: cambió la constante gravitatoria, así que las muestras anteriores se convirtieron con otra escala y no pueden representarse junto a estas.',
  'observing.session.newConfig':
    'Se inició una grabación nueva: cambió el calendario de observación. Las medidas anteriores pertenecen al programa previo.',
  'observing.session.maneuver':
    'Una maniobra cambio la órbita de este cuerpo, así que las mediciones anteriores describen una trayectoria en la que ya no esta. La grabacion ha vuelto a empezar.',
  'observing.session.rewound':
    'Rebobinado al día {time}. Se descartaron {n} muestras posteriores a ese punto: describían un futuro al que esta ejecución no ha llegado.',
  'observing.session.unnamedStar': 'esta estrella',
  'rv.starHeldFixed':
    'Este escenario mantiene su estrella fija, así que no hay bamboleo que medir. Es una simplificación del escenario, no un hecho sobre los planetas. Carga el Laboratorio de Caracterización de Exoplanetas para ver una estrella que se mueve.',
  'astrometry.starHeldFixed':
    'Este escenario mantiene su estrella fija, así que no traza ningún camino en el cielo. Es una simplificación del escenario, no un hecho sobre los planetas. Carga el Laboratorio de Caracterización de Exoplanetas para ver una estrella que se mueve.',
  'rv.crossingZero': 'Cruzando el cero',
  'rv.movingAway': 'ALEJÁNDOSE DE NOSOTROS',
  'rv.movingToward': 'ACERCÁNDOSE A NOSOTROS',

  // --- Pausar en un evento ----------------------------------------------------
  'rail.togglePauseAtEvent': 'Pausar en evento',
  // --- El panel de ejecución en binaria ----------------------------------------
  // --- El panel de asistencia gravitatoria -------------------------------------
  // --- El espacio de análisis de velocidad radial -------------------------------

  'rail.togglePauseAtEvent.hint':
    'Abre Pausar en evento: detiene la simulación en el momento en que ocurre algo elegido — el siguiente periastro o apoastro de un cuerpo respecto a su primario, un cruce de una separación indicada, o el siguiente punto medio de tránsito. El evento se localiza a partir de los pasos de integración, no de los fotogramas, así que el panel puede decirte con qué precisión lo encontró.',
  'pauseEvent.close.hint': 'Ocultar el panel de pausar en evento',
  'pauseEvent.kind': 'Evento',
  'pauseEvent.kind.periapsis': 'Siguiente periastro',
  'pauseEvent.kind.apoapsis': 'Siguiente apoastro',
  'pauseEvent.kind.separationInward': 'Cruce hacia dentro por…',
  'pauseEvent.kind.separationOutward': 'Cruce hacia fuera por…',
  'pauseEvent.kind.transit': 'Siguiente punto medio de tránsito',
  'pauseEvent.kind.rvMinimum': 'Velocidad radial en su valor más negativo',
  'pauseEvent.kind.rvMaximum': 'Velocidad radial en su valor más positivo',
  'pauseEvent.body': 'Cuerpo',
  'pauseEvent.primary': 'Alrededor de',
  'pauseEvent.separation': 'Separación',
  'pauseEvent.arm': 'Activar',
  'pauseEvent.disarm': 'Desactivar',
  'pauseEvent.armed': 'Vigilando. La simulación se detendrá en el evento.',
  'pauseEvent.fired': 'Detenida en el evento.',
  'pauseEvent.status.idle': 'Sin activar',
  'pauseEvent.status.armed': 'Vigilando',
  'pauseEvent.status.fired': 'Detenida en el evento',
  'pauseEvent.eventTime': 'Evento en',
  'pauseEvent.precision': 'Localizado con un margen de',
  'pauseEvent.overshoot': 'Pausada después de él por',
  'pauseEvent.exact': 'exacto',
  'pauseEvent.marker': '{kind} en {time} d',
  'pauseEvent.note': 'Tu nota',
  'pauseEvent.note.placeholder': '¿Qué has observado?',
  'pauseEvent.hint':
    'Los eventos se localizan a partir de los pasos de integración, así que la precisión de arriba es el intervalo al que se acotó el evento. La simulación se detiene justo después del evento en lugar de rebobinar hasta él, lo que dejaría a las grabaciones y a la línea de tiempo describiendo un momento que nunca existió.',
  'pauseEvent.refused.circular':
    'Esta órbita es circular (e = {e}), así que no tiene periastro ni apoastro donde detenerse: la separación es la misma en todo el recorrido. Prueba con un cruce de una separación indicada.',
  'pauseEvent.refused.unbound':
    'Esta órbita no está ligada, así que no hay apoastro: el cuerpo se marcha y no volverá.',
  'pauseEvent.refused.outsideOrbit':
    'Esta órbita nunca alcanza esa separación. Va entre {min} y {max} UA.',
  'pauseEvent.refused.badSeparation':
    'Introduce una separación mayor que cero.',
  'pauseEvent.refused.noTarget':
    'Elige un cuerpo y algo alrededor de lo que orbite.',
  'pauseEvent.refused.samePrimary':
    'Un cuerpo no puede orbitarse a sí mismo. Elige otro primario.',
  'pauseEvent.refused.noOrbit':
    'Estos dos no están en una órbita que esto pueda medir.',
  'pauseEvent.refused.targetGone':
    'Se dejó de vigilar: el cuerpo ya no está en la simulación.',
  'pauseEvent.refused.unknown': 'No se puede vigilar ese evento.',

  // --- La campaña de observación sintética ------------------------------------
  'rv.survey.enable': 'Campaña de observación sintética',
  'rv.survey.velocityLabel': 'Velocidad radial',
  'rv.survey.measurementsLabel': 'Medidas',
  'astrometry.keepObserving': 'Sigue observando…',
  'lightCurve.relativeBrightness': 'Brillo relativo',
  'rail.barycenterMarker.failed':
    'Marcador del baricentro no disponible sin conexión.',
  'frame.barycenter': 'Baricentro',
  'frame.object': 'Objeto seleccionado',
  'frame.ended':
    'El sistema de referencia terminó: el cuerpo al que estaba ligado ya no existe. Se muestra el sistema del mundo.',
  'chrome.canvas.label': 'Simulación gravitatoria',
  'summary.scenario': 'Escenario: {name}.',
  'summary.scenario.custom': 'Un sistema construido por ti.',
  'summary.running': 'En marcha.',
  'summary.paused': 'En pausa.',
  'summary.empty': 'La vista está vacía.',
  'summary.contains': '{total} cuerpos: {list}.',
  'summary.listSeparator': ', ',
  'summary.count.stars': {
    one: '{n} estrella',
    other: '{n} estrellas',
  },
  'summary.count.planets': {
    one: '{n} planeta',
    other: '{n} planetas',
  },
  'summary.count.gasGiants': {
    one: '{n} gigante gaseoso',
    other: '{n} gigantes gaseosos',
  },
  'summary.count.moons': {
    one: '{n} luna',
    other: '{n} lunas',
  },
  'summary.count.asteroids': {
    one: '{n} asteroide',
    other: '{n} asteroides',
  },
  'summary.count.comets': {
    one: '{n} cometa',
    other: '{n} cometas',
  },
  'summary.count.neutronStars': {
    one: '{n} estrella de neutrones',
    other: '{n} estrellas de neutrones',
  },
  'summary.count.whiteDwarfs': {
    one: '{n} enana blanca',
    other: '{n} enanas blancas',
  },
  'summary.count.blackHoles': {
    one: '{n} agujero negro',
    other: '{n} agujeros negros',
  },
  'summary.count.galaxies': {
    one: '{n} galaxia',
    other: '{n} galaxias',
  },
  'summary.labels': 'Etiquetas en el lienzo: {list}.',
  'summary.selected': '{name} está seleccionado.',
  'summary.noSelection': 'No hay nada seleccionado.',
  'summary.unnamedBody': 'un cuerpo sin nombre',
  'summary.readoutPointer':
    'Las medidas están en la región de lectura de la simulación.',
  'summary.announce.scenario': '{name} cargado.',
  'summary.announce.selected': '{name}, {kind}, seleccionado.',
  'view3d.close.label': 'Cerrar la vista del espacio-tiempo',
  'tutorial.welcome': 'Bienvenido a Gravitas',
  'tutorial.place': 'Coloca un objeto arrastrando',
  'tutorial.choose': 'Elige qué estás colocando',
  'tutorial.inspect': 'Inspecciona lo que sea',
  'tutorial.rewind': 'Rebobina lo que acaba de pasar',
  'tutorial.scenario': 'Empieza desde un sistema real',
  'tutorial.settings': 'Unidades, temas y lo demás',
  'tutorial.done': 'Ya está',

  // --- The front door --------------------------------------------------------

  // --- Lesson instruments ----------------------------------------------------
  // Los rótulos, títulos de ejes y nombres de ajustes de los instrumentos
  // incrustados en las lecciones.
  // --- ¿Puedes detectar este planeta? ----------------------------------------
  // --- El presupuesto de ruido de un tránsito ----------------------------------
  'energyChart.kineticEnergy': 'Energía cinética',
  'energyChart.potentialEnergy': 'Energía potencial',
  'energyChart.totalEnergy': 'Energía total',

  // --- Tidal comparison table ------------------------------------------------

  // --- Lesson panel chrome ---------------------------------------------------
  'inv.action.back': 'Atrás',
  'inv.action.back.hint': 'Paso anterior (Mayús + flecha izquierda)',
  'reset.scene': 'Restablecer la escena',
  'reset.done': 'Escena restablecida.',
  'reset.scene.hint':
    'Reconstruye la escena de este paso. Tus respuestas no cambian.',
  'reset.scene.none':
    'Restablecer la escena no está disponible en este paso: no tiene escena ni instrumento que reconstruir.',
  'reset.leave': 'Salir de la escena de esta investigación: {what}',
  'reset.leave.hint': 'Sale de la escena de esta investigación. {what}',
  'saved.scene.leave':
    'La escena que preparaste no se guarda. Cuando vuelvas, se reconstruye desde el inicio de este paso.',
  'saved.scene.back':
    'La escena se reconstruye desde el inicio de este paso. La escena que preparaste la última vez no se conserva.',
  'inv.body.label': 'Paso de la investigación',
  'inv.backup.summary': 'Copia del progreso',
  'inv.backup.download': 'Descargar una copia de tus respuestas',
  'inv.backup.download.hint':
    'Guarda una copia de tus respuestas en un archivo tuyo. El informe PDF sigue siendo lo que se entrega.',
  'inv.backup.restore': 'Restaurar una copia de tus respuestas',
  'inv.backup.restore.hint':
    'Carga respuestas desde un archivo que guardaste antes.',
  'inv.probe.title': 'Lectura en vivo',
  'inv.stage.fit': 'Encuadrar la comparación',
  'inv.stage.follow': 'Ir a la seleccionada',
  'inv.stage.scale': 'Escala real',
  'inv.objects.title': 'Objetos de esta actividad',
  'inv.objects.label':
    'Objetos de esta actividad: selecciona uno para inspeccionarlo',
  'objectType.stars': 'Añadir estrellas',

  // --- Answer feedback -------------------------------------------------------
  // --- El generador de tareas para clase --------------------------------------

  // These two are on a static button in index.html, translated by the boot
  // sweep, so they cannot wait for the planner's own chunk to arrive.
  'burn.open.label': 'Planificar un impulso',
  'burn.open.hint':
    'Planifica un impulso para este cuerpo: fija una \u0394v radial y transversal, mira la orbita que produciria y aplicala solo si es lo que quieres.',
  'sound.button.label': 'Ajustes de sonido',
  'sound.button.hint': 'Ajustes de sonido',
  'sound.button.labeled': 'Ajustes de sonido: {state}',
  'sound.state.unsupported': 'audio no disponible',
  'sound.state.muted': 'apagado',
  'sound.state.blocked': 'bloqueado por el navegador',
  'sound.state.ready': 'encendido, nada sonando',
  'sound.state.playing': 'sonando',
  // ---------------------------------------------------------------------------
  // La descripcion estelar compartida
  // ---------------------------------------------------------------------------
  'inspector.estimated': '(estimado)',
  'inspector.stat.phase': 'Fase evolutiva',
  'inspector.stat.age': 'Edad',
  'inspector.star.describedFromMass':
    'Una estrella de tipo {type}. Todo lo de esta ficha salvo la masa se estimó a partir de esa masa suponiendo que la estrella está en la secuencia principal, porque nada le ha dicho otra cosa a la simulación.',
  'inspector.star.describedFromModel':
    'Un {class} de tipo {type}. Su temperatura y su luminosidad vienen de un modelo o de un catálogo en vez de estimarse de la masa, y el radio se deduce de ambas.',
  // Las clases de luminosidad. Vease en.js.
  'stellar.class.supergiant': 'supergigante',
  'stellar.class.giant': 'gigante',
  'stellar.class.subgiant': 'subgigante',
  'stellar.class.dwarf': 'estrella de secuencia principal',
  'stellar.class.degenerate': 'remanente degenerado',
  'stellar.class.unknown': 'estrella',

  // The update badge (eager: index.html carries it) and the offline signal.
  'update.ready': 'Hay una versión nueva',
  'update.apply': 'Recargar',
  'update.apply.hint':
    'Recarga para terminar de actualizar. Se conserva tu punto en la investigación.',
  'update.dismiss.label': 'Ahora no',
  'update.dismiss.hint': 'Mantener la versión actual por ahora',
  'offline.ready': 'Ya se puede abrir Gravitas sin conexión.',
  // The two sentences of the black hole conventions that a scene with holes needs
  // before anything is selected (js/bodyDraw.js); the rest are in ./es.bhConventions.js.
  'bhConv.lowTier':
    'Nivel de calidad bajo: el desplazamiento de estrellas alrededor de los objetos compactos y la superposición de ondas están apagados, y el disco del agujero negro se dibuja de forma sencilla, para mantener la fluidez',
  'bhConv.summary.short':
    'Los agujeros negros de aquí se dibujan con convenciones: el horizonte y el disco tienen el tamaño comprimido, el lado brillante es un modelo acotado, y los colores, los chorros y el desplazamiento de estrellas son ilustración. No se muestra nada relativista. Selecciona un agujero negro para ver la lista completa',
};
