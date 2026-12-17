// =============================================================================
// From Photons to a Number: the English lesson and its deeper step
// -----------------------------------------------------------------------------
// Moved whole out of observing-sequence.js, which sits at its line ceiling; the
// text is unchanged. observing-sequence.js imports and re-exports both, and keeps
// the Spanish shadows and the lesson lists. The helpers below are the ones the
// lesson uses, written as they are there.
// =============================================================================

const near = (x, target, tolerance) =>
  Number.isFinite(x) && Math.abs(x - target) <= tolerance;

/** The exposure planner: Las Cumbres 1.0 m in V, a 22nd-magnitude star, a signal-to-noise of 20, one exposure. */
const EXP = (values = {}) => ({
  id: 'exposure-planner',
  values: {
    setup: 1,
    kind: 0,
    mag: 22,
    aperture: 1.5,
    patch: 3,
    exposures: 1,
    target: 20,
    airmass: 1,
    moon: 0,
    ...values,
  },
});
/** The calibration panel on its clear night. */
const CAL = (values = {}) => ({
  id: 'photometric-calibration',
  values: { night: 0, airmass: 1.1, ...values },
});
/** The exposure planner as the night uses it: a 19th-magnitude star on the 1.0 m telescope at airmass 1.1. */
const NIGHT_EXP = (values = {}) =>
  EXP({ setup: 1, mag: 19, target: 50, exposures: 1, airmass: 1.1, ...values });

// -----------------------------------------------------------------------------
// 5. From photons to a number
// -----------------------------------------------------------------------------
export const FROM_PHOTONS_TO_A_NUMBER = {
  id: 'from-photons-to-a-number',
  thumbnail: 'images/investigations/from-photons-to-a-number.webp',
  title: 'From Photons to a Number',
  subtitle:
    'The whole chain as one traced calculation: electrons, noise, signal-to-noise, magnitude, calibration, and the uncertainty carried at each step',
  duration: '12-18 min',
  level: 'Majors and upper-level astronomy',
  audience: 'intro',
  textbook: { chapter: 6, section: null },
  courseLevel: 'upper',
  mathematics: 'algebra',
  prerequisites: ['a-night-at-the-telescope'],
  tags: ['observing'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  depths: ['core', 'quantitative'],
  retired: {
    'the-counts': {
      to: null,
      release: '3.1',
      was: {
        en: 'Type the electrons the star puts in the aperture (5101) and their noise (103) from the planner’s predicted row; the instrument forms the signal-to-noise.',
        es: 'Escribe los electrones que la estrella pone en la abertura (5101) y su ruido (103) de la fila predicha del planificador; el instrumento forma la señal a ruido.',
      },
    },
    'a-flat-field-floor': {
      to: 'sweep-the-goal',
      release: '3.1',
      was: {
        en: 'Add a 1 percent flat-field floor (0.0109 magnitude) to the photon term and the calibration in quadrature: about 0.0258 magnitude.',
        es: 'Suma un suelo de aplanado del 1 por ciento (0,0109 magnitudes) al término de fotones y a la calibración en cuadratura: cerca de 0,0258 magnitudes.',
      },
    },
    'where-the-floor-wins': {
      to: 'sweep-the-goal',
      release: '3.1',
      was: {
        en: 'Give the signal-to-noise at which the photon term equals a floor of 1 percent: 100.',
        es: 'Da la señal a ruido a la que el término de fotones iguala un suelo del 1 por ciento: 100.',
      },
    },
  },
  objectives: [
    'Trace a magnitude through the arithmetic of a measurement: electrons, noise, signal-to-noise, magnitude uncertainty, instrumental magnitude and calibrated magnitude',
    'Carry an uncertainty through each step and combine independent ones in quadrature',
    'Say how long it takes to halve the uncertainty, and why it is not always four times',
    'Find where a systematic floor (flat-field error) overtakes photon noise',
  ],
  steps: [
    {
      sid: 'a-number-from-photons',
      type: 'read',
      title: 'One number, traced',
      body: `The previous investigation, <em>A Night at the Telescope</em>, ran the stations of a
             night and left the arithmetic to the instruments. This one writes out the arithmetic
             of the last four as a single trace: the <strong>electrons</strong> the
             star puts in its aperture, the <strong>noise</strong> on them, the
             <strong>signal-to-noise</strong> and the magnitude uncertainty it implies, the
             star’s <strong>magnitude</strong> from its rate, and the <strong>calibration</strong>
             added in quadrature.
             \n\nThe exposure planner gives the electrons and the noise for a magnitude-19 star
             on the Las Cumbres 1.0 m telescope at an airmass of 1.1, a signal-to-noise of 50
             and one exposure. Every frame is synthetic; the planner’s zero point is a
             throughput model with a supplied throughput of 0.5, a teaching value, not the
             telescope’s.`,
      tool: NIGHT_EXP(),
    },
    {
      sid: 'the-magnitude-uncertainty',
      type: 'question',
      kind: 'numeric',
      title: 'Step 2: the uncertainty of a magnitude',
      body: `The row <strong>Predicted for the frame’s own aperture</strong> in the planner gives the
             star’s electrons, their noise and the signal-to-noise. A fractional uncertainty in
             the flux δF ÷ F is an uncertainty in the magnitude of 2.5 ÷ ln 10 = 1.0857 times
             that. The fractional uncertainty is the inverse of the signal-to-noise.`,
      prompt:
        'What is the one-sigma uncertainty of the instrumental magnitude, from the planner’s predicted signal-to-noise, in magnitudes?',
      unit: 'mag',
      answer: 0.02195,
      tolerance: 0.0008,
      hints: ['1.0857 divided by the signal-to-noise.'],
      worked:
        '1.0857 ÷ 49.45 = 0.02195 magnitude. A rule to carry in the head: a signal-to-noise of 100 is 0.011 magnitude, of 20 is 0.054.',
      feedback: {
        close: 'Close. 1.0857 ÷ the signal-to-noise.',
        'wrong-order-of-magnitude': 'A couple of hundredths of a magnitude.',
        off: '1.0857 ÷ 49.45.',
      },
      tool: NIGHT_EXP(),
    },
    {
      sid: 'the-rate-to-a-magnitude',
      type: 'question',
      kind: 'numeric',
      title: 'Step 3: from electrons to a magnitude',
      body: `The exposure was 59.3 seconds, so the star delivered 5101 ÷ 59.3 = 86.0 electrons
             a second. A star of magnitude 0 gives, in this setup, <strong>3.50 × 10⁹</strong>
             electrons a second at the zenith (the 1.0 m aperture through V with the supplied
             throughput). The observed magnitude is −2.5 log₁₀ of the ratio. At an airmass of
             1.1 the air has dimmed the star by 0.2 × 0.1 = 0.02 magnitude, which is taken back
             off.`,
      prompt: 'What magnitude does the trace give the star?',
      unit: 'mag',
      answer: 19.0,
      tolerance: 0.03,
      hints: [
        'The observed magnitude is −2.5 log₁₀ of the rate over the zero point.',
        'Then take back the extinction the air added.',
      ],
      worked:
        '−2.5 log₁₀(86.0 ÷ 3.50×10⁹) = 19.02 observed; minus 0.02 for the air is 19.00 above the atmosphere: the magnitude the plan started from. The trace closes the loop: the counts hold the magnitude, to the uncertainty of the previous step.',
      feedback: {
        close: 'Close. Remember the 0.02 magnitude the air added.',
        'wrong-order-of-magnitude':
          'A faint star: a magnitude 0 star gives a billion electrons a second, and this one gives about a hundred.',
        off: '−2.5 log₁₀(rate ÷ zero point), minus the extinction.',
      },
      tool: NIGHT_EXP(),
    },
    {
      sid: 'the-calibration-term',
      type: 'measure',
      title: 'Step 4: what the calibration adds',
      body: `The calibration panel’s synthetic night leaves a calibrated target good to some
             small uncertainty (it is a different instrument from the planner’s; only the size of
             the uncertainty a night of fourteen standards leaves carries over). Read the
             <strong>zero point at airmass 1</strong> with its uncertainty, and the
             uncertainty of the calibrated <strong>target star</strong>.`,
      fields: [
        {
          id: 'sigz',
          label: 'Zero point uncertainty',
          unit: 'mag',
          want: '0.003',
        },
        {
          id: 'sigt',
          label: 'Calibrated target uncertainty',
          unit: 'mag',
          want: '0.008',
        },
      ],
      validate: v => {
        if (![v.sigz, v.sigt].every(Number.isFinite)) return null;
        if (near(v.sigz, 0.003, 0.0012) && near(v.sigt, 0.008, 0.0015)) {
          return {
            level: 'ok',
            message:
              'The zero point is known to 0.003 magnitude and the calibrated target to 0.008: the target’s figure includes the extinction, the color term and the standards’ own scatter. The trace uses the larger, 0.008.',
          };
        }
        return {
          level: 'error',
          message:
            'On the clear night read the “±” after “Zero point at airmass 1” and after the calibrated magnitude in “Target star”.',
        };
      },
      tool: CAL(),
    },
    {
      sid: 'adding-in-quadrature',
      type: 'question',
      kind: 'numeric',
      title: 'Step 5: the total',
      body: `Two independent uncertainties: the star’s photon term from step 2 and the
             calibration’s from step 4.`,
      prompt:
        'What is the total one-sigma uncertainty of the calibrated magnitude?',
      unit: 'mag',
      answer: 0.0234,
      tolerance: 0.0012,
      hints: ['The square root of the sum of the squares.'],
      worked:
        '√(0.02195² + 0.008²) = √(0.000482 + 0.000064) = 0.0234 magnitude, from the planner’s predicted signal-to-noise of 49.45 unrounded: the night investigation’s report for the same star gives the same value. The report: V = 19.00 ± 0.02 (the second decimal is the last the uncertainty supports).',
      feedback: {
        close: 'Close. Square, add, root.',
        'wrong-order-of-magnitude': 'About two hundredths of a magnitude.',
        off: '√(0.02195² + 0.008²).',
      },
      tool: NIGHT_EXP(),
    },
    {
      sid: 'which-term-wins',
      type: 'question',
      kind: 'choice',
      title: 'Where the uncertainty comes from',
      body: `The trace carried two terms and a total of 0.0234 magnitude.`,
      prompt: 'Which statement does the trace support?',
      options: [
        'The star’s photon noise supplies about 88 percent of the variance, so more light improves the number most',
        'The calibration supplies most of the variance, so better standards improve it most',
        'The two contribute equally',
        'The uncertainty is dominated by the atmosphere’s extinction',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'calibration',
          option: 1,
          say: 'The calibration’s variance is 0.000064 against the star’s 0.000482: 12 percent of the total.',
        },
        {
          id: 'extinction',
          option: 3,
          say: 'The extinction is inside the calibration’s 0.008, which is the smaller term.',
        },
      ],
      hints: ['Compare the two variances, not the two uncertainties.'],
      because:
        'Variances add: 0.000482 of 0.000546 is 88 percent, from the star. Reading the shares off the variances, not the uncertainties, is the quick way to see which term to attack.',
      tool: NIGHT_EXP(),
    },
    {
      sid: 'halve-it',
      type: 'measure',
      title: 'Halving the uncertainty',
      body: `Twice the signal-to-noise halves the photon term. Press <strong>Take reading</strong>
             for the total exposure at a target signal-to-noise of <strong>50</strong> and at
             <strong>100</strong> (the rest unchanged); the instrument divides.`,
      fields: [
        {
          id: 't50',
          label: 'Total exposure, signal-to-noise 50',
          unit: 's',
          want: '59.3',
          source: { tool: 'exposure' },
        },
        {
          id: 't100',
          label: 'Total exposure, signal-to-noise 100',
          unit: 's',
          want: '191',
          source: { tool: 'exposure' },
        },
        {
          id: 'ratio',
          label: 'Times longer',
          unit: '',
          compute: v => v.t100 / v.t50,
          decimals: 2,
        },
      ],
      validate: v => {
        if (![v.t50, v.t100].every(Number.isFinite)) return null;
        if (near(v.t50, 59.3, 1.2) && near(v.t100, 191.4, 4)) {
          return {
            level: 'ok',
            message:
              '3.2 times longer, not 4. Where the star’s photons dominate the signal-to-noise grows as the square root of the time, so doubling it costs 4; but part of the noise is read noise, which does not grow with time, so each extra second buys a little more than the square root says.',
          };
        }
        return {
          level: 'error',
          message:
            'Keep the facility, brightness 19, one exposure and airmass 1.1; set the target to 50, then to 100, and take “Total exposure”.',
        };
      },
      tool: NIGHT_EXP({ target: 100 }),
    },
    {
      sid: 'the-number-you-would-report',
      type: 'question',
      kind: 'short',
      reflect: true,
      title: 'The number you would report',
      body: `The trace ends with a magnitude and an uncertainty: 19.00 ± 0.02.`,
      prompt:
        'Write the result as a sentence for a report: the number with its uncertainty, the band, what it is calibrated to, and one thing it assumes.',
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `A magnitude-19 star gave 5101 electrons with a noise of 103: a signal-to-noise of
             49.5, which is 0.022 magnitude. Its rate, 86 electrons a second, gave 19.02
             magnitudes observed and 19.00 above the atmosphere. The calibration added 0.008,
             in quadrature: a total of 0.023 magnitude, 88 percent of the variance from the
             star’s photons. Halving the uncertainty cost 3.2 times the exposure, not 4,
             because part of the noise is the camera’s.
             \n\nThe trace is a prediction under stated assumptions. The planner’s zero point is
             a supplied throughput and the calibration’s instrument is its own: the chain
             shows the arithmetic, not a real telescope. It leaves out flat-field error,
             crowding and the changing sky.`,
      tool: NIGHT_EXP(),
    },
  ],
};

export const FROM_PHOTONS_TO_A_NUMBER_DEEPER = {
  id: 'from-photons-to-a-number',
  steps: [
    {
      sid: 'sweep-the-goal',
      after: 'which-term-wins',
      depth: 'quantitative',
      type: 'measure',
      title: 'Where to stop raising the goal',
      body: `The photon term falls as the goal rises, and a flat field is never perfect: part
             of the error stays whatever the exposure. Raise the <strong>target
             signal-to-noise</strong> in steps and watch the planner’s <strong>Warnings</strong>
             row and its <strong>total exposure</strong>. Press <strong>Take reading</strong> for
             the exposure at a goal of 50. Then find the lowest goal at which the Warnings row
             names flat fielding, type it, and take the exposure there.
             \n\nThe decision is where to stop: a goal beyond that point costs exposure and, the
             warning says, buys little the planner can promise.`,
      fields: [
        {
          id: 't50',
          label: 'Total exposure, goal 50',
          unit: 's',
          want: '59.3',
          source: { tool: 'exposure' },
        },
        {
          id: 'floor',
          label: 'Lowest goal with the flat-field warning',
          unit: '',
        },
        {
          id: 'tfloor',
          label: 'Total exposure at that goal',
          unit: 's',
          source: { tool: 'exposure' },
        },
        {
          id: 'cost',
          label: 'Times longer than for goal 50',
          unit: '',
          compute: v => v.tfloor / v.t50,
          decimals: 1,
        },
      ],
      validate: v => {
        if (![v.t50, v.floor, v.tfloor].every(Number.isFinite)) return null;
        if (!near(v.t50, 59.3, 1.2))
          return {
            level: 'error',
            message:
              'Keep the Las Cumbres 1.0 m in V, brightness 19, one exposure and an airmass of 1.1, set the goal to 50 and take “Total exposure”.',
          };
        if (v.floor < 105 - 2 || v.floor > 105 + 2)
          return {
            level: 'error',
            message:
              'Step the goal up one notch at a time and read the Warnings row after each: the lowest goal at which it names flat fielding is the one to type, and the exposure to take is the one at that goal.',
          };
        if (!near(v.tfloor, 209.1, 6))
          return {
            level: 'error',
            message:
              'Take the total exposure at the goal you typed: set the planner to that goal first.',
          };
        return {
          level: 'ok',
          message:
            'The warning begins just above a goal of 100, where the star’s photon term, one over the signal-to-noise, falls to the 1 percent a flat field delivers. Beyond it the exposure keeps growing while the floor does not shrink: that is where to stop.',
        };
      },
      tool: { ...NIGHT_EXP({ target: 20 }) },
    },
  ],
};

// Spanish shadows: aligned by index with the English steps above.

export const FROM_PHOTONS_TO_A_NUMBER_ES = {
  title: 'De fotones a un número',
  subtitle:
    'La cadena entera como un solo cálculo trazado: electrones, ruido, señal a ruido, magnitud, calibración y la incertidumbre que se arrastra en cada paso',
  objectives: [
    'Trazar una magnitud por la aritmética de una medida: electrones, ruido, señal a ruido, incertidumbre de la magnitud, magnitud instrumental y magnitud calibrada',
    'Arrastrar una incertidumbre por cada paso y combinar las independientes en cuadratura',
    'Decir cuánto cuesta reducir a la mitad la incertidumbre, y por qué no siempre son cuatro veces',
    'Hallar dónde un suelo sistemático (error de aplanado) supera al ruido de fotones',
  ],
  steps: [
    {
      title: 'Un número, trazado',
      body: 'La investigación anterior, <em>Una noche en el telescopio</em>, recorrió las estaciones de una noche y dejó la aritmética a los instrumentos. Esta escribe la aritmética de las cuatro últimas como una sola traza: los <strong>electrones</strong> que la estrella pone en su abertura, el <strong>ruido</strong> sobre ellos, la <strong>señal a ruido</strong> y la incertidumbre de la magnitud que implica, la <strong>magnitud</strong> de la estrella a partir de su tasa y la <strong>calibración</strong> sumada en cuadratura.\n\nEl planificador de exposición da los electrones y el ruido de una estrella de magnitud 19 en el telescopio de 1,0 m de Las Cumbres con una masa de aire de 1,1, una señal a ruido de 50 y una exposición. Todas las imágenes son sintéticas; el punto cero del planificador es un modelo de rendimiento con un rendimiento aportado de 0,5, un valor didáctico, no el del telescopio.',
    },
    {
      title: 'Paso 2: la incertidumbre de una magnitud',
      body: 'La fila <strong>Predicho para la abertura de la propia imagen</strong> del planificador da los electrones de la estrella, su ruido y la señal a ruido. Una incertidumbre fraccionaria del flujo δF ÷ F es una incertidumbre en la magnitud de 2,5 ÷ ln 10 = 1,0857 veces eso. La incertidumbre fraccionaria es la inversa de la señal a ruido.',
      prompt:
        '¿Cuál es la incertidumbre de una sigma de la magnitud instrumental, con la señal a ruido predicha del planificador, en magnitudes?',
      hints: ['1,0857 dividido entre la señal a ruido.'],
      worked:
        '1,0857 ÷ 49,45 = 0,02195 magnitudes. Una regla para llevar en la cabeza: una señal a ruido de 100 son 0,011 magnitudes, y de 20 son 0,054.',
      feedback: {
        close: 'Cerca. 1,0857 ÷ la señal a ruido.',
        'wrong-order-of-magnitude': 'Un par de centésimas de magnitud.',
        off: '1,0857 ÷ 49,45.',
      },
    },
    {
      title: 'Paso 3: de electrones a una magnitud',
      body: 'La exposición fue de 59,3 segundos, así que la estrella entregó 5101 ÷ 59,3 = 86,0 electrones por segundo. Una estrella de magnitud 0 da, en esta configuración, <strong>3,50 × 10⁹</strong> electrones por segundo en el cenit (la abertura de 1,0 m a través de V con el rendimiento aportado). La magnitud observada es −2,5 log₁₀ del cociente. Con una masa de aire de 1,1 el aire ha atenuado la estrella 0,2 × 0,1 = 0,02 magnitudes, que se restituyen.',
      prompt: '¿Qué magnitud da la traza para la estrella?',
      hints: [
        'La magnitud observada es −2,5 log₁₀ de la tasa entre el punto cero.',
        'Luego devuelve la extinción que añadió el aire.',
      ],
      worked:
        '−2,5 log₁₀(86,0 ÷ 3,50×10⁹) = 19,02 observada; menos 0,02 del aire son 19,00 por encima de la atmósfera: la magnitud con la que empezó el plan. La traza cierra el círculo: las cuentas contienen la magnitud, con la incertidumbre del paso anterior.',
      feedback: {
        close: 'Cerca. Recuerda las 0,02 magnitudes que añadió el aire.',
        'wrong-order-of-magnitude':
          'Una estrella débil: una estrella de magnitud 0 da mil millones de electrones por segundo, y esta da unos cien.',
        off: '−2,5 log₁₀(tasa ÷ punto cero), menos la extinción.',
      },
    },
    {
      title: 'Paso 4: lo que añade la calibración',
      body: 'La noche sintética del panel de calibración deja un objetivo calibrado con cierta incertidumbre pequeña (es un instrumento distinto del del planificador; solo pasa el tamaño de la incertidumbre que deja una noche de catorce patrones). Lee el <strong>punto cero a masa de aire 1</strong> con su incertidumbre, y la incertidumbre de la <strong>estrella objetivo</strong> calibrada.',
      fields: [
        { label: 'Incertidumbre del punto cero' },
        { label: 'Incertidumbre del objetivo calibrado' },
      ],
    },
    {
      title: 'Paso 5: el total',
      body: 'Dos incertidumbres independientes: el término de fotones de la estrella del paso 2 y el de la calibración del paso 4.',
      prompt:
        '¿Cuál es la incertidumbre total de una sigma de la magnitud calibrada?',
      hints: ['La raíz cuadrada de la suma de los cuadrados.'],
      worked:
        '√(0,02195² + 0,008²) = √(0,000482 + 0,000064) = 0,0234 magnitudes, con los 49,45 predichos por el planificador sin redondear: el informe de la noche para la misma estrella da el mismo valor. El informe: V = 19,00 ± 0,02 (el segundo decimal es el último que sostiene la incertidumbre).',
      feedback: {
        close: 'Cerca. Eleva al cuadrado, suma, raíz.',
        'wrong-order-of-magnitude': 'Unas dos centésimas de magnitud.',
        off: '√(0,02195² + 0,008²).',
      },
    },
    {
      title: 'De dónde viene la incertidumbre',
      body: 'La traza llevó dos términos y un total de 0,0234 magnitudes.',
      prompt: '¿Qué afirmación respalda la traza?',
      options: [
        'El ruido de fotones de la estrella aporta cerca del 88 por ciento de la varianza, así que más luz mejora más el número',
        'La calibración aporta la mayor parte de la varianza, así que mejores patrones lo mejoran más',
        'Los dos aportan por igual',
        'La incertidumbre está dominada por la extinción de la atmósfera',
      ],
      misconceptions: [
        {
          say: 'La varianza de la calibración es 0,000064 frente a 0,000482 de la estrella: el 12 por ciento del total.',
        },
        {
          say: 'La extinción está dentro de los 0,008 de la calibración, que es el término menor.',
        },
      ],
      hints: ['Compara las dos varianzas, no las dos incertidumbres.'],
      because:
        'Las varianzas se suman: 0,000482 de 0,000546 es el 88 por ciento, de la estrella. Leer las proporciones en las varianzas, no en las incertidumbres, es la forma rápida de ver qué término atacar.',
    },
    {
      title: 'Reducir a la mitad la incertidumbre',
      body: 'El doble de señal a ruido reduce a la mitad el término de fotones. Pulsa <strong>Tomar la lectura</strong> para la exposición total con una señal a ruido objetivo de <strong>50</strong> y de <strong>100</strong> (lo demás sin cambiar); el instrumento divide.',
      fields: [
        { label: 'Exposición total, señal a ruido 50' },
        { label: 'Exposición total, señal a ruido 100' },
        { label: 'Veces mayor' },
      ],
    },
    {
      title: 'El número que informarías',
      body: 'La traza termina con una magnitud y una incertidumbre: 19,00 ± 0,02.',
      prompt:
        'Escribe el resultado como una frase de informe: el número con su incertidumbre, la banda, a qué está calibrado y una cosa que supone.',
    },
    {
      title: 'Lo que averiguaste',
      body: 'Una estrella de magnitud 19 dio 5101 electrones con un ruido de 103: una señal a ruido de 49,5, que son 0,022 magnitudes. Su tasa, 86 electrones por segundo, dio 19,02 magnitudes observadas y 19,00 por encima de la atmósfera. La calibración añadió 0,008, en cuadratura: un total de 0,023 magnitudes, el 88 por ciento de la varianza de los fotones de la estrella. Reducir a la mitad la incertidumbre costó 3,2 veces la exposición, no 4, porque parte del ruido es de la cámara.\n\nLa traza es una predicción con suposiciones declaradas. El punto cero del planificador es un rendimiento aportado y el instrumento de la calibración es propio: la cadena muestra la aritmética, no un telescopio real. Deja fuera el error de aplanado, el amontonamiento y el cielo cambiante.',
    },
  ],
};

export const FROM_PHOTONS_TO_A_NUMBER_DEEPER_ES = {
  steps: [
    {
      title: 'Dónde dejar de subir la meta',
      body: 'El término de fotones baja al subir la meta, y un aplanado nunca es perfecto: parte del error queda sea cual sea la exposición. Sube la <strong>señal a ruido objetivo</strong> por pasos y observa la fila <strong>Avisos</strong> del planificador y su <strong>exposición total</strong>. Pulsa <strong>Tomar la lectura</strong> para la exposición con una meta de 50. Luego encuentra la meta más baja con la que la fila Avisos nombra el aplanado, escríbela y toma la exposición ahí.\n\nLa decisión es dónde parar: una meta más allá de ese punto cuesta exposición y, dice el aviso, compra poco que el planificador pueda prometer.',
      fields: [
        { label: 'Exposición total, meta 50' },
        { label: 'La meta más baja con el aviso de aplanado' },
        { label: 'Exposición total con esa meta' },
        { label: 'Veces mayor que para la meta 50' },
      ],
    },
  ],
};
