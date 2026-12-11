// Spanish for what the checks of js/data/investigations/twelve-nights.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // That is not the window at airmass 2. Check the airmass slider is at 2.0 and read the first row of the readout.
  x9f0hu:
    'Esa no es la ventana con masa de aire {0}. Comprueba que el deslizador de masa de aire está en {1} y lee la primera fila de la lectura.',
  // Close, but check the second readout row. The number you want is a few minutes, not a few hours.
  bh1pg7:
    'Casi, pero revisa la segunda fila de la lectura. El número que buscas son unos pocos minutos, no unas pocas horas.',
  // Five hours a night, and the window walks 3.9 minutes earlier each time. Both numbers are about to matter more than they look.
  '1n91yq4':
    'Cinco horas por noche, y la ventana se adelanta {0} minutos cada vez. Los dos números van a importar más de lo que parece.',
  // The best-moment plan should be very close to 1. Check the window-use slider is at 0 and the span at 20.
  '1o60dj2':
    'El plan del mejor momento debería quedar muy cerca de {0}. Comprueba que el deslizador de uso de la ventana está en {1} y «Repartir las doce en» en {2}.',
  // The second number should be the smaller of the two. Set the window-use slider to 1 and read it again.
  oism6i:
    'El segundo número debería ser el menor de los dos. Pon el deslizador de uso de la ventana en {0} y léelo otra vez.',
  // From essentially 1 down to about 0.7. Worth holding on to: 0.7 is a large improvement and it is still a very big peak.
  '117scjs':
    'De esencialmente {0} a unos {1}. Conviene tenerlo presente: {2} es una gran mejora y aun así es un pico muy grande.',
  // Both arms found the planet, which happens: at a window power of 1 the alias and the truth fit equally well, so a favourable noise draw can hand you the right answer. Change the seed to twelve-2 and run the best-moment plan again — it will not survive three seeds.
  '1o5vp6l':
    'Las dos campañas hallaron el planeta, lo que a veces pasa: con una potencia de ventana de {0} el alias y la verdad ajustan igual de bien, así que un sorteo de ruido favorable puede darte la respuesta correcta. Cambia la semilla a twelve-{1} y ejecuta otra vez el plan del mejor momento — no sobrevivirá a tres semillas.',
  // The both-ends plan misses about one time in five, so this is a real outcome rather than a mistake — but check the epoch list you pasted came from the window-use-1 preset before you accept it. Then try seed twelve-2.
  '1t2wy6r':
    'El plan de los dos extremos falla más o menos una vez de cada cinco, así que este es un resultado real y no un error — pero comprueba que la lista de épocas que pegaste venía del ajuste predefinido de uso de ventana {0} antes de aceptarlo. Luego prueba la semilla twelve-{1}.',
  // That is an alias, not a planet: 0.78 and 1.39 days are 3.5247 days reflected about the sidereal frequency. The star never did anything with that period. Your schedule did.
  '1e45w8b':
    'Eso es un alias, no un planeta: {0} y {1} días son {2} días reflejados respecto de la frecuencia sideral. La estrella nunca hizo nada con ese periodo. Lo hizo tu calendario.',
  // Recorded. Compare what you got against 3.5247 d and against its aliases at 1.391 d and 0.777 d, and say which of the three your first run actually found.
  crpn7b:
    'Anotado. Compara lo que obtuviste con {0} d y con sus alias en {1} d y {2} d, y di cuál de los tres encontró en realidad tu primera ejecución.',
};
