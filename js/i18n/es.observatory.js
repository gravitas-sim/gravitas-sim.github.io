// =============================================================================
// /observatory/ en español
// -----------------------------------------------------------------------------
// El catálogo propio del espacio de observación, que solo lee
// js/observatory/i18n.js. Los mensajes que escriben los módulos del espacio
// (por qué un cambio no se puede hacer, qué falla en un archivo importado)
// están en inglés en esos módulos y se muestran marcados como inglés.
// =============================================================================

export const ES_OBSERVATORY = {
  'obs.doc.title': 'Observatorio | Gravitas',
  'obs.main.label': 'Observatorio',
  'obs.title': 'Observatorio',
  'obs.intro':
    'Observaciones reales, y tus propios archivos, como gráfica, tabla e imagen a la vez. Lo que seleccionas en una queda seleccionado en todas; enmascara, anota, pliega, agrupa y convierte; deshaz cualquier cosa; y guarda exactamente lo que hiciste.',
  'obs.catalog': 'Instalar más datos desde el catálogo',

  'obs.open.title': 'Abrir una observación',
  'obs.open.fixture': 'Una observación real',
  'obs.open.button': 'Abrir',
  'obs.opening': 'Abriendo…',
  'obs.opened': 'Abierta: {title}.',
  'obs.openFailed': 'No se pudo abrir: {why}',
  'obs.kind.time-series': 'Series temporales',
  'obs.kind.spectrum': 'Espectros',
  'obs.kind.table': 'Catálogo',
  'obs.kind.image': 'Imagen',
  'obs.fixture.tess-light-curve': 'HD 209458: curva de luz de TESS, sector 56',
  'obs.fixture.sdss-a': 'SDSS DR18: una estrella A',
  'obs.fixture.sdss-g': 'SDSS DR18: una estrella G',
  'obs.fixture.sdss-k': 'SDSS DR18: una estrella K',
  'obs.fixture.sdss-m': 'SDSS DR18: una estrella M',
  'obs.fixture.gwosc-events': 'Cinco eventos de ondas gravitacionales (GWOSC)',
  'obs.fixture.tess-aperture': 'HD 209458: la máscara de apertura de TESS',
  'obs.fixture.tess-frame':
    'HD 209458: un cuadro de TESS, flujo calibrado y su error',
  'obs.fixture.sdo-hmi-sun':
    'El Sol en luz continua de HMI (una imagen, solo para marcar)',
  'obs.fixture.galileo-moon':
    'La Luna vista por Galileo (una imagen, solo para marcar)',
  'obs.fixture.hirise-cerberus-fossae':
    'Marte visto por HiRISE: Cerberus Fossae (una imagen, solo para marcar)',

  'obs.fixture.ngc2420-photometry':
    'NGC 2420: fotometría de SDSS (un cúmulo y su campo)',
  'obs.fixture.ngc2420-segue':
    'NGC 2420: parámetros estelares de SEGUE (velocidad radial, Teff, log g, [Fe/H])',
  'obs.fixture.gaia-ngc2420':
    'NGC 2420: movimientos propios y paralajes de Gaia DR3',
  'obs.fixture.gaia-solar-neighbourhood':
    'El entorno solar: estrellas de Gaia DR3 con velocidades radiales',
  'obs.fixture.milky-way-rotation-curve':
    'La curva de rotación de la Vía Láctea (tres conjuntos de distancia y velocidad del Sol)',
  'obs.fixture.mist-isochrones':
    'Isócronas de MIST en las bandas de SDSS (un modelo, no una observación)',
  'obs.import.file': 'O importa tu propio archivo',
  'obs.import.hint':
    'CSV, texto separado por tabuladores o por punto y coma, o JSON, hasta 5 MB y 200.000 filas; o una imagen FITS, PNG o JPEG de hasta 4.194.304 píxeles. No sale de este dispositivo.',
  'obs.import.imageHelp':
    'Las imágenes son de dos clases. Un cuadro FITS puede ser cuantitativo: sus valores de píxel miden luz, y con la cabecera y lo que declares de él se pueden permitir marcas, fotometría y astrometría. Un PNG o un JPEG es solo para mostrar: sus números son niveles de gris hechos para el ojo, así que puedes marcarlo y medirlo en píxeles, pero la fotometría y la astrometría se rechazan, porque necesitan píxeles que cuenten luz y posiciones ligadas al cielo.',
  'obs.imp.offline':
    'No se pudo cargar el lector de imágenes. Se descarga la primera vez que eliges una imagen, así que necesita la red una vez.',
  'obs.import.title': 'Revisa lo que vas a importar',
  'obs.import.summary':
    '{rows} filas y {columns} columnas, {delimiter}, {header}.',
  'obs.import.delimiter.comma': 'separadas por comas',
  'obs.import.delimiter.tab': 'separadas por tabuladores',
  'obs.import.delimiter.semicolon': 'separadas por punto y coma',
  'obs.import.delimiter.json': 'leídas como JSON',
  'obs.import.withHeader': 'con una fila de encabezado',
  'obs.import.noHeader':
    'sin fila de encabezado, así que las columnas van numeradas',
  'obs.import.previewCaption': 'Las primeras {n} filas, tal como vienen',
  'obs.import.kind': 'Qué tipo de datos son',
  'obs.import.chooseKind': 'Elige…',
  'obs.import.choose': 'Elige…',
  'obs.import.titleLabel': 'Título',
  'obs.import.decimalComma': 'Los números usan coma decimal',
  'obs.import.timeTitle': 'El eje del tiempo',
  'obs.import.timeFormat': 'Cómo cuenta',
  'obs.import.timeScale': 'Escala de tiempo',
  'obs.import.spectralTitle': 'El eje espectral',
  'obs.import.medium': 'Longitudes de onda medidas en',
  'obs.import.frame': 'Sistema de referencia',
  'obs.import.framePlaceholder': 'observado',
  'obs.import.columnsTitle': 'Columnas',
  'obs.import.unitRule':
    'Cada columna de números necesita una unidad. No se supone nada: elige una, elige «sin unidad» para un cociente, o indica que no consta.',
  'obs.import.stats':
    '{numbers} números de {min} a {max}; {missing} faltan, escritos como {tokens}.',
  'obs.import.statsText': 'Texto: {numbers} de {n} valores son números.',
  'obs.import.blank': 'en blanco',
  'obs.import.use': 'Qué es «{column}»',
  'obs.import.unit': 'La unidad de «{column}»',
  'obs.import.of': 'La incertidumbre de',
  'obs.import.chooseUnit': 'Elige una unidad…',
  'obs.import.useSuggestion': 'Usar {unit}, según el encabezado',
  'obs.import.suggestionUsed':
    'La unidad de {column} es ahora la que nombra su encabezado. Compruébala.',
  'obs.import.go': 'Importar',
  'obs.import.cancel': 'Cancelar',
  'obs.import.notYet':
    'Aún no se ha importado: quedan {n} cosas por resolver, listadas arriba.',
  'obs.import.readBackDiffers':
    'Un archivo que guardó esta página. Sus {n} cambios, hechos de nuevo aquí, no dan la observación que contiene: los números que se muestran son los de esta versión.',
  'obs.import.onLine': 'Línea {line}: {message}',
  'obs.import.readBack':
    'Un archivo que guardó esta página, leído entero: sus {n} cambios hechos de nuevo, y se pueden deshacer.',
  'obs.use.ignore': 'Dejar fuera',
  'obs.use.x': 'A lo largo del eje',
  'obs.use.value': 'Un valor',
  'obs.use.uncertainty': 'Una incertidumbre (una sigma)',
  'obs.use.label': 'Texto',
  'obs.timeFormat.JD': 'Fecha juliana (JD)',
  'obs.timeFormat.MJD': 'Fecha juliana modificada (MJD)',
  'obs.timeFormat.BJD': 'Fecha juliana baricéntrica (BJD)',
  'obs.timeFormat.BTJD': 'Fecha baricéntrica de TESS (BTJD = BJD − 2457000)',
  'obs.timeFormat.relative': 'Tiempo desde la primera fila',
  'obs.scale.unknown': 'Desconocida',
  'obs.medium.vacuum': 'el vacío',
  'obs.medium.air': 'el aire',
  'obs.medium.unknown': 'un medio desconocido',
  'obs.frame.rest': 'el sistema en reposo',
  'obs.unit.none': 'Sin unidad (un cociente)',
  'obs.unit.notStated': 'unidad no indicada',
  'obs.dim.ratio': 'Cocientes',
  'obs.dim.time': 'Tiempo',
  'obs.dim.length': 'Longitud y longitud de onda',
  'obs.dim.frequency': 'Frecuencia',
  'obs.dim.flux-per-wavelength': 'Flujo por longitud de onda',
  'obs.dim.flux-per-frequency': 'Flujo por frecuencia',
  'obs.dim.magnitude': 'Magnitud',
  'obs.dim.mass': 'Masa',
  'obs.dim.angle': 'Ángulo',
  'obs.dim.velocity': 'Velocidad',
  'obs.dim.temperature': 'Temperatura',
  'obs.dim.count-rate': 'Tasa de cuentas',
  'obs.dim.count': 'Cuentas',
  'obs.dim.pixel': 'Píxeles',

  'obs.source.origin': 'Qué es',
  'obs.source.credit': 'Créditos',
  'obs.source.object': 'Objeto',
  'obs.source.position': 'AR {ra}°, Dec {dec}° ({frame})',
  'obs.source.facility': 'Observado con',
  'obs.source.license': 'Licencia',
  'obs.source.retrieved': 'Obtenido',
  'obs.source.citations': 'Cita',
  'obs.source.file': 'Archivo',
  'obs.source.fileValue': '{name}, {kb} KB',
  'obs.origin.observed': 'Una observación',
  'obs.origin.model': 'Un modelo',
  'obs.origin.compilation': 'Valores publicados, recopilados',
  'obs.origin.imported': 'Tu archivo',
  'obs.origin.synthetic':
    'Una observación sintética: la hizo un modelo de Gravitas con una configuración y una semilla declaradas, no se observó',
  'obs.synthetic.badge': 'sintética',

  'obs.ix.title': 'Paneles, según para qué sirven',
  'obs.ix.g.look': 'Mirar',
  'obs.ix.g.measure': 'Medir',
  'obs.ix.g.compare': 'Comparar',
  'obs.ix.g.more': 'Traer más',
  'obs.ix.seeing': 'Lo que estás viendo',
  'obs.ix.changes': 'Cambiar lo que miras',
  'obs.ix.marks': 'Marcas y escala',
  'obs.ix.photo': 'Fotometría',
  'obs.ix.detect': 'Fuentes',
  'obs.ix.measure': 'Medir y flujo',
  'obs.ix.inject': 'Completitud',
  'obs.ix.spec': 'Espectrógrafo',
  'obs.ix.cluster': 'Cúmulo',
  'obs.ix.fit': 'Ajustar un modelo',
  'obs.ix.cmp': 'Modelo frente a datos',
  'obs.ix.overlay': 'Catálogos y parpadeo',
  'obs.ix.cal': 'Coordenadas celestes',
  'obs.ix.sky': 'Mapa del cielo',
  'obs.ix.guide': 'Investigaciones guiadas',
  'obs.ix.arc': 'Épocas de Gaia en el CDS',
  'obs.ix.seq': 'De imágenes a una curva de luz',
  'obs.ix.open': 'abierto',
  'obs.ix.closed': 'cerrado',
  'obs.ix.na.image': 'No disponible: necesita una imagen',
  'obs.ix.na.spec': 'No disponible: necesita un espectro',
  'obs.ix.na.cluster': 'No disponible: necesita una tabla con magnitudes g y r',
  'obs.ix.na.fit':
    'No disponible: necesita una tabla, o una razón o velocidad frente al tiempo',
  'obs.ix.na.cmp':
    'No disponible: necesita un flujo o una velocidad frente al tiempo',
  'obs.ix.na.sky': 'No disponible: necesita columnas de AR y Dec',
  'obs.seeing.title': 'Lo que estás viendo',
  'obs.seeing.imported':
    'Es tu archivo. Gravitas no ha comprobado de dónde salen sus números.',
  'obs.seeing.drawnAll': 'Se dibujan las {n} filas que tienen números.',
  'obs.seeing.drawnSome':
    'Se dibujan {drawn} de {n} puntos: el más bajo y el más alto de cada columna de píxeles, lo que conserva cada pico y cada caída. La tabla y los dos archivos guardados tienen los {n}.',
  'obs.seeing.notPlotted':
    '{n} filas no tienen valor en uno de los dos ejes y no se dibujan.',
  'obs.seeing.masked':
    '{n} filas están enmascaradas: se dibujan huecas, quedan fuera de los cálculos y se conservan al guardar.',
  'obs.seeing.missing': '{column}: faltan {n} valores.',
  'obs.seeing.sigma':
    '{column}: las barras son una desviación típica, según los datos.',
  'obs.seeing.interval':
    '{column}: las barras son el intervalo del {level} %, según los datos.',
  'obs.seeing.noUncertainty':
    '{column}: no consta ninguna incertidumbre para estos valores, así que no hay barras. Eso no quiere decir que sean exactos.',
  'obs.seeing.time':
    'El tiempo se cuenta como {format}, en la escala de tiempo {scale}.',
  'obs.seeing.timeUnknown':
    'El tiempo se cuenta como {format}; la escala de tiempo es desconocida.',
  'obs.seeing.spectral': 'Longitudes de onda en {medium}, en {frame}.',

  'obs.note.crop':
    'Recortado por {column}, de {min} a {max}: se conservan {kept} de {of} filas. Notas fuera del intervalo: {droppedAnnotations} eliminadas.',
  'obs.note.mask':
    'Enmascaraste {rows} filas. Las filas enmascaradas se dibujan huecas, quedan fuera de los cálculos y se conservan al guardar.',
  'obs.note.normalize':
    'Se dividió {column}, y su incertidumbre, por la mediana, {median} {unit}: ahora los valores son relativos.',
  'obs.note.fold':
    'Plegado con un período de {period} {unit} desde una época de {epoch}: el eje es ahora la fase, de −0,5 a 0,5.',
  'obs.note.bin':
    'Se promediaron {rows} filas en {bins} intervalos de {width} {unit}. La incertidumbre de cada intervalo combina la de sus puntos; se dejaron fuera {masked} filas enmascaradas.',
  'obs.note.binScatter':
    'Se promediaron {rows} filas en {bins} intervalos de {width} {unit}. Las filas no tienen incertidumbre, así que la de cada intervalo es el error típico de la dispersión de sus puntos, y un intervalo de un solo punto no tiene.',
  'obs.note.deriveSum':
    'Una columna nueva, {name} = {formula}: calculada aquí a partir de sus columnas, no medida.',
  'obs.note.deriveSumError':
    'Una columna nueva, {name} = {formula}, y su incertidumbre, a partir de las suyas en cuadratura: calculada aquí a partir de sus columnas, no medida.',
  'obs.note.deriveSeparation':
    'Una columna nueva, {name}: la distancia de cada fila en el cielo a AR {ra}, Dec {dec}, en minutos de arco, calculada aquí.',
  'obs.note.restFrame':
    'Llevado al sistema en reposo con z = {z}: cada longitud de onda dividida por 1 + z.',

  'obs.axes.x': 'Horizontal',
  'obs.axes.y': 'Vertical',
  'obs.keys':
    'Arrastra sobre la gráfica o la imagen, o haz clic en la tabla, para seleccionar. Con el teclado: las flechas mueven, Mayús con una flecha selecciona, Espacio añade o quita una, Escape borra la selección. Ctrl+Z deshace un cambio.',
  'obs.plot.role': 'gráfica',
  'obs.plot.overlays':
    'Dibujado sobre los puntos, a partir de una medida: {curves}.',
  'obs.plot.label': '{y} frente a {x}, {n} puntos',
  'obs.image.role': 'cuadrícula de píxeles',
  'obs.image.label':
    'La imagen, de {w} por {h} píxeles, con la fila más baja abajo',
  'obs.legend.entry': '{value}, {n} píxeles: {meanings}',
  'obs.legend.source': 'Qué significan los bits: {source}',
  'obs.describe.row': 'Fila {row} de {n}{masked}: {values}.',
  'obs.describe.masked': ', enmascarada',
  'obs.describe.pixel':
    'Columna {x}, fila {y}{masked}: {value}, {meaning}. Ascensión recta {ra}°, declinación {dec}°.',

  'obs.selection.count': '{n} seleccionadas',
  'obs.selection.clear': 'Borrar la selección',
  'obs.selectionCleared':
    'Las filas están numeradas de otra forma, así que se borró la selección.',
  'obs.mask.label': 'Por qué se dejan fuera (opcional)',
  'obs.mask.go': 'Enmascarar la selección',
  'obs.mask.reader': 'Enmascaraste {n} filas: {label}',
  'obs.mask.source': '{n} filas venían enmascaradas: {label}',
  'obs.mask.unlabelled': 'sin motivo indicado',
  'obs.mask.remove': 'Quitar la máscara',
  'obs.note.label': 'Una nota sobre la selección',
  'obs.note.go': 'Añadir la nota',
  'obs.note.show': 'Filas {first} a {last}',
  'obs.note.remove': 'Quitar',
  'obs.marks.title': 'Máscaras y notas',
  'obs.undo': 'Deshacer',
  'obs.redo': 'Rehacer',
  'obs.undid': 'Deshecho: {change}.',
  'obs.redid': 'Rehecho: {change}.',
  'obs.applied': 'Hecho: {change}.',
  'obs.refused': 'Ese cambio no se puede hacer: {why}.',
  'obs.replayFailed':
    'Un cambio guardado no se pudo hacer en esta observación ({why}), así que se dejó fuera.',
  'obs.op.crop': 'recorte',
  'obs.op.mask': 'máscara',
  'obs.op.unmask': 'máscara quitada',
  'obs.op.convert': 'cambio de unidad',
  'obs.op.timeFormat': 'cambio de formato de tiempo',
  'obs.op.normalize': 'división por la mediana',
  'obs.op.fold': 'plegado',
  'obs.op.bin': 'agrupación',
  'obs.op.restFrame': 'paso al sistema en reposo',
  'obs.op.derive': 'columna nueva',
  'obs.derive.name': 'Columna nueva',
  'obs.derive.from': 'A partir de',
  'obs.derive.sign': 'y luego',
  'obs.derive.minus': 'menos',
  'obs.derive.plus': 'más',
  'obs.derive.none': 'sin segunda columna',
  'obs.derive.second': 'la columna',
  'obs.derive.constant': 'y sumar la constante',
  'obs.derive.go': 'Añadir la columna',
  'obs.derive.sepName': 'Columna nueva: distancia a una posición',
  'obs.derive.ra': 'AR de la posición (grados)',
  'obs.derive.dec': 'Dec de la posición (grados)',
  'obs.formula.open': 'Con una fórmula…',
  'obs.derive.sepGo': 'Añadir la distancia',
  'obs.op.annotate': 'nota',
  'obs.op.unannotate': 'nota quitada',

  'obs.changes.title': 'Cambiar lo que estás viendo',
  'obs.changes.hint':
    'Cada cambio se puede deshacer, y el archivo guardado los enumera todos.',
  'obs.crop.min': 'Conservar desde',
  'obs.crop.max': 'hasta',
  'obs.crop.go': 'Recortar',
  'obs.normalize.go': 'Dividir por la mediana',
  'obs.fold.period': 'Período',
  'obs.fold.epoch': 'Época (un instante de mitad de tránsito)',
  'obs.fold.go': 'Plegar',
  'obs.bin.width': 'Anchura del intervalo',
  'obs.bin.go': 'Agrupar',
  'obs.rest.z': 'Corrimiento al rojo z',
  'obs.rest.go': 'Llevar al sistema en reposo',
  'obs.convert.column': 'Convertir',
  'obs.convert.to': 'a',
  'obs.convert.go': 'Convertir',
  'obs.time.to': 'Contar el tiempo como',
  'obs.time.go': 'Cambiar',

  'obs.table.rows': 'Filas {first} a {last} de {n}.',
  'obs.table.row': 'Fila',
  'obs.table.masked': '(enmascarada)',
  'obs.table.missing': 'falta',
  'obs.table.prev': 'Filas anteriores',
  'obs.table.next': 'Filas siguientes',
  'obs.table.run': 'Seleccionar un tramo de filas',
  'obs.table.run.hint':
    'Elige la primera fila del tramo, pulsa este botón y después elige la última fila.',
  'obs.export.json': 'Guardar como JSON (todo, con tus cambios)',
  'obs.export.csv': 'Guardar las filas como CSV',
  'specObs.title':
    'Espectrógrafo: ajustar una línea con el modelo del instrumento',
  'clusterObs.title': 'Cúmulo: ajustar una edad y una distancia',
  'obs.cmp.title': 'Comparar un modelo con los datos',
  'obs.fit.title': 'Ajustar un modelo (diagnóstico)',
  'obs.sky.title': 'Cielo: mapa galáctico y vectores de movimiento propio',
  'obs.arc.title':
    'O busca las épocas de Gaia de una estrella en el CDS (en vivo, opcional)',
  'obs.ms.title': 'Medir, y el flujo',
  'obs.cal.title': 'Coordenadas celestes de la imagen',
  'obs.cal.offline':
    'La herramienta de coordenadas celestes se está cargando. Se descarga al abrirla por primera vez, así que necesita la red esa primera vez.',
  'obs.ph.title': 'Fotometría en la imagen',
  'obs.ov.title': 'Catálogos, parpadeo y comparación',
  'obs.ov.offline':
    'La herramienta de superposición y parpadeo se está cargando. Se descarga al abrirla por primera vez, así que necesita la red esa primera vez.',
  'obs.dt.title': 'Fuentes y ancho de las estrellas',
  'obs.dt.offline':
    'La herramienta de búsqueda de fuentes se está cargando. Se descarga al abrirla por primera vez, así que necesita la red esa primera vez.',
  'obs.inj.title': 'Completitud: lo que el detector no ve',
  'obs.inj.offline':
    'La herramienta de completitud se está cargando. Se descarga al abrirla por primera vez, así que necesita la red esa primera vez.',
  'obs.sq.title': 'De imágenes a una curva de luz',
  'obs.sq.offline':
    'El proceso de imágenes se está cargando. Se descarga al abrirlo por primera vez, así que necesita la red esa primera vez.',
  'obs.ser.title': 'Movimiento y paralaje en el tiempo',
  'obs.ser.offline':
    'La herramienta de movimiento y paralaje se está cargando. Se descarga al abrirla por primera vez, así que necesita la red esa primera vez.',
  'obs.orb.title':
    'Órbita de una estrella binaria y trayectoria de un objeto en movimiento',
  'obs.orb.offline':
    'Las herramientas de órbita y trayectoria se están cargando. Se descargan al abrirlas por primera vez, así que necesitan la red la primera vez.',
  'obs.ph.offline':
    'La herramienta de fotometría se está cargando. Se descarga al abrirla por primera vez, así que necesita la red esa primera vez.',
  'obs.gd.title': 'Investigaciones guiadas',
};
