// Spanish for what the checks of js/data/investigations/why-venus-is-hot.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // Sunlight alone gives Earth 254 K, about −19 °C. The surface is 288 K: 34 K warmer. That 34 K is the greenhouse warming this simple model leaves for the atmosphere to explain.
  '11hkhzm':
    'La luz del Sol sola da a la Tierra {0} K, unos {1} °C. La superficie está a {2} K: {3} K más caliente. Esos {4} K son el calentamiento por efecto invernadero que este modelo sencillo deja para que lo explique la atmósfera.',
  // Choose Earth, leave the albedo as the planet’s own and the night-side heat at 1, then read “Equilibrium temperature” and “Measured minus equilibrium”.
  e1rht2:
    'Elige la Tierra, deja el albedo en el propio del planeta y el calor llevado al lado nocturno en {0}, y luego lee «Temperatura de equilibrio» y «Medida menos de equilibrio».',
  // Venus’s equilibrium temperature is 229 K, cooler than Earth’s, and its surface is 737 K: 508 K above what sunlight alone gives. The planet that absorbs less sunlight is by far the hotter at the surface.
  '4mawkc':
    'La temperatura de equilibrio de Venus es {0} K, más fría que la de la Tierra, y su superficie está a {1} K: {2} K por encima de lo que da la luz del Sol sola. El planeta que absorbe menos luz solar es, con mucho, el más caliente en la superficie.',
  // Choose Venus with its own albedo, then read “Equilibrium temperature” and “Measured minus equilibrium”.
  '1qx1tr0':
    'Elige Venus con su propio albedo y luego lee «Temperatura de equilibrio» y «Medida menos de equilibrio».',
  // Mars is within a fraction of a kelvin of its equilibrium temperature, as a very thin atmosphere would allow. Jupiter’s 1 bar level is 55 K above its equilibrium temperature, but Jupiter has no surface and radiates internal heat the model leaves out, so that gap is not a greenhouse measurement.
  '1bzcgzd':
    'Marte está a una fracción de kelvin de su temperatura de equilibrio, como permitiría una atmósfera muy fina. El nivel de {0} bar de Júpiter está {1} K por encima de su temperatura de equilibrio, pero Júpiter no tiene superficie y emite calor interno que el modelo deja fuera, así que esa diferencia no es una medida del efecto invernadero.',
  // Choose Mars (2) and then Jupiter (3), each with its own albedo, and read “Measured minus equilibrium”.
  '11g6wu0':
    'Elige Marte ({0}) y luego Júpiter ({1}), cada uno con su propio albedo, y lee «Medida menos de equilibrio».',
  // At most 272 K, about 2^(1/4) × 229 K. Venus’s surface is 737 K, so no one-layer atmosphere reaches it, whatever its emissivity: the model has no solution there, and the instrument says so. That refusal is the result.
  '1jhuui7':
    'Como máximo {0} K, unas {1}^({2}/{3}) × {4} K. La superficie de Venus está a {5} K, así que ninguna atmósfera de una capa llega a ella, sea cual sea su emisividad: el modelo no tiene solución ahí, y el instrumento lo dice. Esa negativa es el resultado.',
  // That is not the most one layer can give: the emissivity can still go up, and the ground temperature with it. Raise it as far as it goes and read the ground temperature again.
  '10kij5h':
    'Ese no es el máximo que puede dar una capa: la emisividad todavía puede subir, y con ella la temperatura del suelo. Súbela hasta donde llegue y vuelve a leer la temperatura del suelo.',
  // Choose Venus (0), raise the emissivity of the layer as far as it goes, then read “Ground temperature, one layer”.
  '1ix1gun':
    'Elige Venus ({0}), sube la emisividad de la capa hasta donde llegue y luego lee «Temperatura del suelo, una capa».',
  // The depth you entered is not the one the slider was at when you took the ground temperature. Enter the optical depth you read the temperature at.
  '1ep5sv4':
    'La profundidad que introdujiste no es la que tenía el deslizador cuando tomaste la temperatura del suelo. Introduce la profundidad óptica a la que leíste la temperatura.',
  // The gray model matches Venus’s 737 K at an optical depth near 140, and any depth inside a few kelvin of it does too. The atmosphere is about 140 optical depths thick, opaque to infrared at almost every level, and the ground temperature climbs more and more slowly with depth. It is one number fitted to one measurement, and it says nothing about what the atmosphere is made of.
  '1r1ku69':
    'El modelo gris coincide con los {0} K de Venus a una profundidad óptica cercana a {1}, y cualquier profundidad a pocos kelvin de ella también. La atmósfera tiene unas {2} profundidades ópticas de espesor, opaca al infrarrojo en casi todos los niveles, y la temperatura del suelo sube cada vez más despacio con la profundidad. Es un solo número ajustado a una sola medida, y no dice nada sobre de qué está hecha la atmósfera.',
  // A ground temperature near 400 K is still far short of 737 K. The climb slows as the depth grows, which can look like a plateau, but the ground keeps warming: go further along the slider.
  '1c6id06':
    'Una temperatura del suelo cercana a {0} K sigue estando muy lejos de {1} K. La subida se frena al crecer la profundidad, lo que puede parecer una meseta, pero el suelo sigue calentándose: avanza más por el deslizador.',
  // Choose Venus (0) and move “Optical depth (gray model)” until “Ground temperature, gray model” reads the measured 737 K, then take that reading.
  '1ybora5':
    'Elige Venus ({0}) y mueve «Profundidad óptica (modelo gris)» hasta que «Temperatura del suelo, modelo gris» marque los {1} K medidos; luego toma esa lectura.',
};
