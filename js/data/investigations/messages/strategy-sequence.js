// Spanish for what the checks of js/data/investigations/strategy-sequence.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  ml7ily:
    '{0} días, y una preferencia de {1}: los datos no favorecen en absoluto al período verdadero. El alias es la frecuencia verdadera, {2} ciclos por día, menos una separación entre visitas, {3} ciclos por día: {4} ciclos por día, un período de {5} días. El panel llama a esto ambiguo.',
  '13ypv71':
    'Usa la cadencia «nocturna, hora fija», el período verdadero de {0} días, y lee la fila de alias que está cerca de {1} días: su período ({2}) y su preferencia en chi cuadrado ({3}).',
  kfo6r7:
    'Sesenta noches y una señal a ruido de {0} dejan, las dos, el alias más fuerte en el {1} por ciento del pico verdadero: los datos todavía no pueden distinguirlos. Tres visitas por noche, con las mismas cuarenta noches y el mismo ruido, lo bajan a unos dos tercios y los datos prefieren la verdad por unos {2}, muy por encima del {3} que cuenta como claro. El panel llama a eso resuelto. No cambió nada de la estrella ni del telescopio: solo cuándo mirabas.',
  q6sy5u:
    'Las dos primeras lecturas están bien: ninguno de los dos cambios mueve el alias. Para la tercera, pon la cadencia en «tres por noche» (cuarenta noches, una señal a ruido de {0}) y lee la primera fila de alias: cerca del {1} por ciento y una preferencia cercana a {2}.',
  '94wq3i':
    'Mantén la cadencia «nocturna, hora fija» y un período de {0} días para las dos primeras lecturas: cambia solo las noches, luego solo la señal a ruido, y lee cada vez la fila del alias más fuerte.',
  uk1uwa:
    'El alias está en el {0} por ciento y los datos prefieren la verdad por {1}: resuelto, con una visita por noche. Repartir la hora del reloj no cuesta tiempo de telescopio, solo un poco de planificación.',
  '19twz1l':
    'Usa la cadencia «nocturna, hora varía», {0} días, cuarenta noches: cerca del {1} por ciento y una preferencia cercana a {2}.',
  rwm8j6:
    'Tres de las cinco: tres visitas por noche, una hora del reloj variable y horas al azar. Las dos que fallan son el peine exacto y las dos temporadas, cuyo alias sigue en el {0} por ciento (una preferencia de {1}, por debajo de {2}).',
  '5h30yu':
    'Prueba por turno las cadencias de {0} a {1} y cuenta los veredictos que dicen resuelto: el peine y las dos temporadas son ambiguos.',
  nl588k:
    '{0} días, más o menos {1}: el lóbulo correcto, y la incertidumbre es una pequeña fracción de la distancia al alias más cercano (a {2} días). La verdad, {3}, está a {4} errores estándar, lo que un intervalo honesto admite más o menos una vez de cada diez.',
  wsvqx9:
    'Elige «tres por noche» y activa la serie: el panel da un período cercano a {0} días con una incertidumbre cercana a {1}.',
  s85qka:
    '{0} días y un ancho de {1} ciclos por día: la ventana puede separar frecuencias a {2} de distancia, y no más finas. El alias de un período de {3} días está a {4} ciclos por día de distancia, cuarenta veces más que ese ancho: muy fuera del pico, no una copia difuminada de él.',
  '10zaq5m':
    'Con cuarenta noches y una visita por noche, la fila Épocas dice {0} días; su inverso es {1} ciclos por día.',
  '5254ou':
    'A {0} días las cuarenta visitas llenan {1} de {2} casillas y dejan un hueco de {3} ciclos; con un período de un día (casi la separación entre visitas) caen todas dentro de {4} de ciclo, en {5} casillas, y {6} del ciclo no se ve nunca. Un período cercano a la separación entre visitas se observa en una sola fase: la cadencia que es regular en el tiempo se queda mirando unas pocas fases.',
  '815krj':
    'Con la cadencia {0}, cuarenta noches, lee la fila Cobertura de fase en {1} días ({2} casillas, {3}) y en {4} días ({5} casillas, {6}).',
  '1hjkn7e':
    '{0} horas pedidas ({1} visitas de {2} minutos) y {3} ejecutadas: seis de las catorce noches se perdieron, {4} horas. El mismo plan, otro sorteo, otra pérdida: fija la semilla y dilo.',
  tucyne:
    'Usa el panel tal como está (sorteo {0}): {1} visitas de {2} segundos son {3} horas; {4} noches observadas dejan {5} visitas, {6} horas.',
  '3olzq4':
    'Tres visitas por noche mantienen una preferencia de {0} aun después de que el tiempo se haya llevado seis noches; una visita por noche en el centro de la ventana es ambigua haga lo que haga el tiempo, porque el centro de la ventana se desplaza exactamente un día sidéreo cada noche.',
  '134imum':
    'Panel del plan con la serie activada: tres visitas por noche dan una preferencia cercana a {0}; una visita por noche da {1}.',
  '1wj6f0':
    '{0} días, y una preferencia de cero: el mismo peine de antes. Una visita por noche, a la misma hora, no puede distinguir {1} días de {2} días sea cual sea el ruido, y sesenta noches no lo cambiarían. Los calendarios que comparaste lo rompen con sus horas.',
  '1vp58ci':
    'Panel de estrategia: cadencia «nocturna, hora fija», período {0}, {1} noches; lee la fila de alias cerca de {2} días.',
  ztf7et:
    'Cerca del {0} por ciento y una preferencia cercana a {1}: resuelto. Los tiempos irregulares dentro de una noche hacen lo que hacen las noches irregulares en la investigación: ningún alias puede ser tan alto como la verdad. También cuesta tres visitas en lugar de una, un coste que el panel del plan cuenta en horas.',
  '1p8vn39':
    'Panel de estrategia: cadencia «tres por noche», período {0}, {1} noches; lee la primera fila de alias.',
  '11sswaj':
    'El periodo es correcto, pero una incertidumbre nunca es cero: tómala del número que sigue al ± en la misma fila.',
  '1298hx':
    'El periodo es correcto, pero la incertidumbre no es la de la fila: tómala del número que sigue al ± en la misma fila, en días.',
};
