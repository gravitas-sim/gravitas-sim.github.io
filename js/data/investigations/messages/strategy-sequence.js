// Spanish for what the checks of js/data/investigations/strategy-sequence.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // 4.04 days, and a preference of 0: the data favour the true period by nothing at all. The alias is the true frequency, 1.25 cycles a day, less one visit-spacing, 1.0027 cycles a day: 0.2473 cycles a day, a period of 4.044 days. The panel calls this ambiguous.
  ml7ily:
    '{0} días, y una preferencia de {1}: los datos no favorecen en absoluto al período verdadero. El alias es la frecuencia verdadera, {2} ciclos por día, menos una separación entre visitas, {3} ciclos por día: {4} ciclos por día, un período de {5} días. El panel llama a esto ambiguo.',
  // Use the cadence “nightly, same time”, the true period 0.8 days, and read the alias row that is near 4 days: its period (4.04) and its chi-square preference (0).
  '13ypv71':
    'Usa la cadencia «nocturna, hora fija», el período verdadero de {0} días, y lee la fila de alias que está cerca de {1} días: su período ({2}) y su preferencia en chi cuadrado ({3}).',
  // Sixty nights and a signal to noise of 10 both leave the strongest alias at 100 percent of the true peak: the data still cannot tell them apart. Three visits a night, with the same forty nights and the same noise, bring it down to about two thirds and the data prefer the truth by about 490, far above the 9 that counts as clear. The panel calls that resolved. Nothing about the star or the telescope changed: only when you looked.
  kfo6r7:
    'Sesenta noches y una señal a ruido de {0} dejan, las dos, el alias más fuerte en el {1} por ciento del pico verdadero: los datos todavía no pueden distinguirlos. Tres visitas por noche, con las mismas cuarenta noches y el mismo ruido, lo bajan a unos dos tercios y los datos prefieren la verdad por unos {2}, muy por encima del {3} que cuenta como claro. El panel llama a eso resuelto. No cambió nada de la estrella ni del telescopio: solo cuándo mirabas.',
  // The first two readings are right: neither change moves the alias. For the third, set the cadence to “three a night” (forty nights, a signal to noise of 5) and read the first alias row: about 67 percent and a preference near 490.
  q6sy5u:
    'Las dos primeras lecturas están bien: ninguno de los dos cambios mueve el alias. Para la tercera, pon la cadencia en «tres por noche» (cuarenta noches, una señal a ruido de {0}) y lee la primera fila de alias: cerca del {1} por ciento y una preferencia cercana a {2}.',
  // Keep the cadence “nightly, same time” and a period of 0.8 days for the first two readings: change only the nights, then only the signal to noise, and read the strongest alias row each time.
  '94wq3i':
    'Mantén la cadencia «nocturna, hora fija» y un período de {0} días para las dos primeras lecturas: cambia solo las noches, luego solo la señal a ruido, y lee cada vez la fila del alias más fuerte.',
  // The alias stands at 77 percent and the data prefer the truth by 116: resolved, with one visit a night. Scattering the clock time costs no telescope time, only a little planning.
  uk1uwa:
    'El alias está en el {0} por ciento y los datos prefieren la verdad por {1}: resuelto, con una visita por noche. Repartir la hora del reloj no cuesta tiempo de telescopio, solo un poco de planificación.',
  // Use the cadence “nightly, time varies”, 0.8 days, forty nights: about 77 percent and a preference near 116.
  '19twz1l':
    'Usa la cadencia «nocturna, hora varía», {0} días, cuarenta noches: cerca del {1} por ciento y una preferencia cercana a {2}.',
  // Three of the five: three visits a night, a varying clock time and random times. The two that fail are the exact comb and the two seasons, whose alias still stands at 99 percent (a preference of 6.5, below 9).
  rwm8j6:
    'Tres de las cinco: tres visitas por noche, una hora del reloj variable y horas al azar. Las dos que fallan son el peine exacto y las dos temporadas, cuyo alias sigue en el {0} por ciento (una preferencia de {1}, por debajo de {2}).',
  // Try cadences 0 to 4 in turn and count the verdicts that say resolved: the comb and the two seasons are ambiguous.
  '5h30yu':
    'Prueba por turno las cadencias de {0} a {1} y cuenta los veredictos que dicen resuelto: el peine y las dos temporadas son ambiguos.',
  // 0.8004 days, give or take 0.0002: the right lobe, and the uncertainty is a small fraction of the gap to the nearest alias (3.2 days away). The truth, 0.8, is 1.6 standard errors off, which an honest interval allows about one time in ten.
  nl588k:
    '{0} días, más o menos {1}: el lóbulo correcto, y la incertidumbre es una pequeña fracción de la distancia al alias más cercano (a {2} días). La verdad, {3}, está a {4} errores estándar, lo que un intervalo honesto admite más o menos una vez de cada diez.',
  // Set “three a night” and switch the series on: the panel reports a period near 0.8004 days with an uncertainty near 0.0002.
  wsvqx9:
    'Elige «tres por noche» y activa la serie: el panel da un período cercano a {0} días con una incertidumbre cercana a {1}.',
  // 38.9 days and a width of 0.0257 cycles a day: the window can separate frequencies 0.03 apart, and no finer. The alias of a 0.8-day period is 1.0 cycles a day away, forty times wider than that: far outside the peak, not a smeared copy of it.
  s85qka:
    '{0} días y un ancho de {1} ciclos por día: la ventana puede separar frecuencias a {2} de distancia, y no más finas. El alias de un período de {3} días está a {4} ciclos por día de distancia, cuarenta veces más que ese ancho: muy fuera del pico, no una copia difuminada de él.',
  // With forty nights and one visit a night the Epochs row says 38.9 days; its inverse is 0.0257 cycles a day.
  '10zaq5m':
    'Con cuarenta noches y una visita por noche, la fila Épocas dice {0} días; su inverso es {1} ciclos por día.',
  // At 0.8 days the forty visits fill 13 of 20 bins and leave a 0.14-cycle gap; at a period of one day (nearly the visit spacing) they all land within 0.11 of a cycle, 4 bins, with 0.89 of the cycle never seen. A period close to the visit spacing is watched at one phase: the cadence that is regular in time stares at a few phases.
  '5254ou':
    'A {0} días las cuarenta visitas llenan {1} de {2} casillas y dejan un hueco de {3} ciclos; con un período de un día (casi la separación entre visitas) caen todas dentro de {4} de ciclo, en {5} casillas, y {6} del ciclo no se ve nunca. Un período cercano a la separación entre visitas se observa en una sola fase: la cadencia que es regular en el tiempo se queda mirando unas pocas fases.',
  // With cadence 0, forty nights, read the Phase coverage row at 0.8 days (13 bins, 0.137) and at 1.0 days (4 bins, 0.894).
  '815krj':
    'Con la cadencia {0}, cuarenta noches, lee la fila Cobertura de fase en {1} días ({2} casillas, {3}) y en {4} días ({5} casillas, {6}).',
  // 4.2 hours asked for (42 visits of 6 minutes) and 2.4 executed: six of the fourteen nights were lost, 1.8 hours. Same plan, another draw, another loss: seed it and say so.
  '1hjkn7e':
    '{0} horas pedidas ({1} visitas de {2} minutos) y {3} ejecutadas: seis de las catorce noches se perdieron, {4} horas. El mismo plan, otro sorteo, otra pérdida: fija la semilla y dilo.',
  // Use the panel as set (draw 3): 42 visits of 360 seconds are 4.2 hours; 8 nights observed leave 24 visits, 2.4 hours.
  tucyne:
    'Usa el panel tal como está (sorteo {0}): {1} visitas de {2} segundos son {3} horas; {4} noches observadas dejan {5} visitas, {6} horas.',
  // Three visits a night keep a preference of 30 even after the weather has taken six nights; one visit a night at the centre of the window is ambiguous whatever the weather does, because the window centre drifts exactly one sidereal day a night.
  '3olzq4':
    'Tres visitas por noche mantienen una preferencia de {0} aun después de que el tiempo se haya llevado seis noches; una visita por noche en el centro de la ventana es ambigua haga lo que haga el tiempo, porque el centro de la ventana se desplaza exactamente un día sidéreo cada noche.',
  // Plan panel with the series on: three visits a night give a preference near 30; one visit a night gives 0.
  '134imum':
    'Panel del plan con la serie activada: tres visitas por noche dan una preferencia cercana a {0}; una visita por noche da {1}.',
  // 1.395 days, and a preference of zero: the same comb as before. One visit a night, same time, cannot tell 3.5 days from 1.4 days whatever the noise, and sixty nights would not change it. The schedules you compared break it by their times.
  '1wj6f0':
    '{0} días, y una preferencia de cero: el mismo peine de antes. Una visita por noche, a la misma hora, no puede distinguir {1} días de {2} días sea cual sea el ruido, y sesenta noches no lo cambiarían. Los calendarios que comparaste lo rompen con sus horas.',
  // Strategy panel: cadence “nightly, same time”, period 3.5, 24 nights; read the alias row near 1.4 days.
  '1vp58ci':
    'Panel de estrategia: cadencia «nocturna, hora fija», período {0}, {1} noches; lee la fila de alias cerca de {2} días.',
  // About 69 percent and a preference near 280: resolved. Irregular times inside a night do what irregular nights do in the investigation: no alias can be as high as the truth. It also costs three visits instead of one, a cost the plan panel counts in hours.
  ztf7et:
    'Cerca del {0} por ciento y una preferencia cercana a {1}: resuelto. Los tiempos irregulares dentro de una noche hacen lo que hacen las noches irregulares en la investigación: ningún alias puede ser tan alto como la verdad. También cuesta tres visitas en lugar de una, un coste que el panel del plan cuenta en horas.',
  // Strategy panel: cadence “three a night”, period 3.5, 24 nights; read the first alias row.
  '1p8vn39':
    'Panel de estrategia: cadencia «tres por noche», período {0}, {1} noches; lee la primera fila de alias.',
};
