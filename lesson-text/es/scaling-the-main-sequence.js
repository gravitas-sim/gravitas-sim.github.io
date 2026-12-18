// Escalar la secuencia principal - español, paso a paso con ../scaling-the-main-sequence.js.
export default {
  title: 'Escalar la secuencia principal',
  subtitle:
    'Lo que predice un argumento de escala y lo que dicen los modelos MIST',
  objectives: [
    'Decir qué supone la homología y qué puede y qué no puede predecir',
    'Leer un exponente de un argumento de escala y de un ajuste log-log a estrellas modelo, y compararlos',
    'Decir qué opacidad y qué fuente de energía fijan el exponente en cada intervalo de masa',
    'Usar los residuos para decir dónde deja de funcionar una ley de escala, y por qué',
  ],
  steps: {
    'stars-as-scaled-copies': {
      title: 'Estrellas como copias a escala',
      body: `Supón que toda estrella de la secuencia principal es la misma forma a otro tamaño. Entonces, al mismo radio fraccionario, la densidad escala como M ÷ R³, la presión como M² ÷ R⁴ y, para un gas ideal, la temperatura como M ÷ R. Añade cómo se escapa la radiación (una <strong>opacidad</strong> κ ∝ ρ<sup>a</sup>T<sup>−b</sup>) y cómo se produce la energía (una tasa ∝ ρ<sup>λ</sup>T<sup>ν</sup>) y las dos deben coincidir en la luminosidad: eso fija cómo cambian L y R con M. Esto es la <strong>homología</strong>: el supuesto de que las estrellas de distinta masa son la misma forma a distinto tamaño, de modo que un solo argumento de escala las cubre a todas. Predice <em>exponentes</em>, no constantes.
             \n\nEl instrumento compara la predicción (líneas) con las estrellas de edad cero de los modelos MIST (puntos, ocho masas de 0,2 a 40 veces el Sol). Ambos son modelos: uno es un argumento de escala, el otro un cálculo completo de evolución estelar. Los modelos se dibujan cuando hayas hecho la predicción que viene a continuación.`,
    },
    'predict-the-slope': {
      title: '¿Seguirán los modelos la escala?',
      body: `Para estrellas donde los electrones libres dispersan la luz (la <strong>dispersión por electrones</strong>: una opacidad que no depende de la densidad ni de la temperatura) el argumento de escala da un exponente definido para la luminosidad frente a la masa. Los modelos MIST entre 2 y 40 masas solares son una comprobación independiente. Todavía no leas el instrumento.`,
      prompt:
        'De 2 a 40 masas solares el exponente ajustado a los modelos será&hellip;',
      options: [
        'cercano al exponente que da la escala, con una diferencia de un diez por ciento',
        'mucho más empinado que el que da la escala',
        'mucho menos empinado que el que da la escala',
        'que no es una ley de potencias en absoluto',
      ],
      hints: [
        'Un argumento de escala es tosco, pero no está tremendamente equivocado.',
        'Pregúntate a qué distancia puede quedar un argumento de una línea de un cálculo estelar detallado, y cuál de las cuatro respuestas es la modesta.',
      ],
      because:
        'Dentro de un diez por ciento: la escala da 3 y el ajuste de 2 a 40 masas solares da 3,16, un cinco por ciento por encima. La dispersión de 0,14 dex en torno a la recta es lo que la escala no capta. El paso siguiente lee ambas cosas.',
    },
    'the-prediction': {
      title: 'Estrellas masivas: dispersión de electrones y ciclo CNO',
      body: `El instrumento empieza con luminosidad frente a masa con dispersión de electrones y ciclo CNO. Lee el exponente que predice la escala, el exponente ajustado a los modelos de 2 a 40 masas solares y la dispersión de esos modelos en torno al exponente predicho (en dex, factores de diez).`,
      fields: [
        { label: 'Exponente predicho' },
        { label: 'Exponente ajustado, 2 a 40 M☉' },
        { label: 'Dispersión, 2 a 40 M☉' },
      ],
    },
    'low-mass-stars': {
      title:
        'Estrellas de poca masa: opacidad de Kramers y cadena protón-protón',
      body: `Carga “Luminosidad de las estrellas de poca masa”. Para estrellas de unas 0,5 a 2 masas solares la opacidad es la <strong>opacidad de Kramers</strong>: la luz la absorben átomos e iones en lugar de ser dispersada por electrones libres, y la absorción cae con fuerza al calentarse el gas (κ ∝ ρT<sup>−3,5</sup>). El hidrógeno arde por la cadena protón-protón. Lee el exponente que predice la escala y el exponente ajustado a los modelos de 0,5 a 2 masas solares.`,
      fields: [
        { label: 'Exponente predicho' },
        { label: 'Exponente ajustado, 0,5 a 2 M☉' },
      ],
    },
    'predict-the-wrong-pairing': {
      title: '¿Qué ley equivocada ajusta peor?',
      body: `Hay dos maneras de usar una ley donde no corresponde. Una es la <strong>ley de poca masa</strong> (opacidad de Kramers con la cadena protón-protón) sobre los modelos de 2 a 40 masas solares. La otra es la <strong>ley de las estrellas masivas</strong> (dispersión por electrones con el ciclo CNO) sobre los modelos de 0,5 a 2 masas solares. El instrumento da cuánto se dispersan los modelos en torno a una ley, en dex (factores de diez): 1 dex significa que un modelo típico queda a un factor diez de la recta. Todavía no cambies nada.`,
      prompt: 'El peor de los dos desajustes será&hellip;',
      options: [
        'la ley de poca masa sobre estrellas masivas, con un error de más de un factor diez en la luminosidad',
        'la ley de poca masa sobre estrellas masivas, pero con un error de menos de un factor diez',
        'la ley de las estrellas masivas sobre estrellas de poca masa, con un error de más de un factor diez',
        'ninguno: los dos desajustes son más o menos igual de malos',
      ],
      hints: [
        'Las dos leyes predicen exponentes distintos. ¿Qué par de exponentes está más separado: el de la ley de poca masa frente al ajuste de las masivas, o el de la ley de las masivas frente al ajuste de poca masa?',
      ],
      because:
        'Es peor la ley de poca masa sobre estrellas masivas: sus modelos se dispersan 1,05 dex en torno a ella, un factor 11, mientras que la ley de las masivas sobre las de poca masa se equivoca en 0,35 dex, un factor 2,3. La ley de poca masa es la más empinada de las dos, y se lleva sobre un intervalo de masa 20 veces más ancho.',
    },
    'the-wrong-law-both-ways': {
      title: 'Cada ley sobre las estrellas equivocadas',
      body: `Deja la magnitud en la luminosidad. Primero pon la opacidad en <strong>Kramers</strong> y la fuente de energía en la <strong>cadena protón-protón</strong>, la ley de poca masa, y lee la dispersión de los modelos de 2 a 40 masas solares en torno a ella. Luego pon la dispersión por electrones y el ciclo CNO, la ley de las masivas, y lee la dispersión de los modelos de 0,5 a 2 masas solares.`,
      fields: [
        { label: 'Dispersión de 2 a 40 M☉ en torno a la ley de poca masa' },
        {
          label: 'Dispersión de 0,5 a 2 M☉ en torno a la ley de las masivas',
        },
      ],
    },
    'the-wrong-pairing-and-the-scatter': {
      title: 'Tu predicción y las dos dispersiones',
      body: `Debajo están tu predicción y las dos dispersiones que leíste.`,
      compare:
        'Pon tu predicción junto a las dos dispersiones: la ley de poca masa sobre estrellas masivas se equivoca en un factor de unos once, la ley de las masivas sobre estrellas de poca masa en unos dos y un tercio.',
    },
    'why-no-single-exponent': {
      title: 'Por qué no hay un solo exponente',
      body: `El exponente ajustado es 4,4 de 0,5 a 2 masas solares y 3,2 de 2 a 40, y una sola recta por los ocho modelos deja residuos de hasta 0,36 dex.`,
      prompt: '¿Qué afirmación lo explica mejor?',
      options: [
        'Las estrellas de poca y de mucha masa están hechas de materiales distintos',
        'Procesos distintos dominan la opacidad y la fuente de energía en intervalos de masa distintos, así que el exponente cambia',
        'Los modelos MIST fallan en un extremo',
        'La luminosidad no depende de la masa',
      ],
      misconceptions: [
        {
          say: 'Todos los modelos parten de la misma composición. Lo que cambia con la masa es la temperatura central, que decide qué opacidad y qué reacciones dominan.',
        },
      ],
      hints: [
        'Compara las leyes que dieron poca dispersión en los dos intervalos: no son las mismas.',
      ],
      because:
        'Un centro más caliente (más masa) desplaza la opacidad de Kramers hacia la dispersión de electrones y la fuente de energía de la cadena protón-protón hacia el ciclo CNO, así que el exponente baja de unos 4,4 hacia 3 y menos. La escala vale dentro de un intervalo donde domina una ley y falla al cruzar el cambio.',
    },
    'predict-the-lightest-star': {
      title: 'Lleva la recta de poca masa a una estrella más ligera',
      body: `La recta de poca masa se ajustó a los modelos de 0,5 a 2 masas solares. El modelo más ligero, de 0,2 masas solares, quedó fuera de todos los ajustes hasta ahora. Usa el exponente que ajustaste para estrellas de poca masa para bajar la recta desde el modelo de 0,5 masas solares hasta 0,2, y estima la luminosidad allí.
             \n\nComprométete con un número. Queda sin marcar hasta que hayas leído el modelo.`,
      prompt:
        'La luminosidad de la estrella de 0,2 masas solares según la recta será de unas',
    },
    'read-the-lightest-star': {
      title: 'La estrella que dejaron fuera los ajustes',
      body: `Mantén la luminosidad, la opacidad de Kramers y la cadena protón-protón. Elige el modelo de 0,5 masas solares y lee su luminosidad, luego el de 0,2 masas solares y lee su luminosidad. La recta por el punto de 0,5 masas solares con tu exponente ajustado predice una luminosidad en 0,2; escribe el <strong>residuo</strong>, el logaritmo de la luminosidad del modelo dividida por la de la recta, en dex. Un residuo positivo significa que el modelo es más brillante que la recta.`,
      fields: [
        { label: 'Tu exponente ajustado, 0,5 a 2 M☉' },
        { label: 'Luminosidad del modelo de 0,5 M☉' },
        { label: 'Luminosidad del modelo de 0,2 M☉' },
        { label: 'Residuo en 0,2 M☉' },
      ],
    },
    'the-lightest-star-compared': {
      title: 'Tu estimación y el modelo',
      body: `Debajo están tu estimación y la luminosidad del modelo de 0,2 masas solares.`,
      compare:
        'Pon tu estimación junto al modelo, y di qué te cuenta el residuo sobre dónde deja de funcionar la ley de escala.',
    },
    'radius-scaling': {
      title: 'El radio es más difícil',
      body: `Carga “Radio de las estrellas masivas”. Lee el exponente que predice la escala para el radio y el exponente ajustado a los modelos de 2 a 40 masas solares.`,
      fields: [
        { label: 'Exponente predicho' },
        { label: 'Exponente ajustado, 2 a 40 M☉' },
      ],
    },
    lifetimes: {
      title: 'Las vidas se siguen',
      body: `Una estrella quema una parte fija de su combustible, así que su vida es su combustible dividido por su luminosidad: escala como M ÷ L, una potencia menos que la de la luminosidad. Carga “Vidas” y lee el exponente que predice la escala y el exponente ajustado a los modelos de 2 a 40 masas solares.`,
      fields: [
        { label: 'Exponente predicho' },
        { label: 'Exponente ajustado, 2 a 40 M☉' },
      ],
    },
    'the-suns-clock': {
      title: 'El reloj del Sol, de dos maneras',
      body: `Elige el modelo de 1 masa solar. El instrumento da su vida en la secuencia principal según el cálculo MIST y una escala de tiempo nuclear sencilla: el 0,7 por ciento de la masa se convierte en energía, se quema una décima parte de la masa de la estrella y la estrella brilla con la luminosidad del modelo. Lee ambas.`,
      fields: [
        { label: 'Vida en la secuencia principal (MIST)' },
        { label: 'Escala de tiempo nuclear' },
      ],
    },
    'what-you-worked-out': {
      title: 'Lo que has deducido',
      body: `Si las estrellas son copias a escala, las ecuaciones de estructura más una opacidad y una fuente de energía fijan exponentes: L ∝ M³ para estrellas masivas, más empinado para las de poca masa, y una vida que cae como M ÷ L. Frente a los modelos MIST de edad cero, el exponente de luminosidad de las masivas acierta en un cinco por ciento con 0,14 dex de dispersión; a poca masa la escala es una unidad demasiado empinada, y por debajo de media masa solar los modelos son mucho más brillantes que la recta de poca masa; el radio es más difícil que la luminosidad. Los residuos dicen dónde se rompen los supuestos: donde la opacidad y las reacciones cambian con la masa y donde la convección fija la estructura. La escala dice qué esperar; las estrellas modelo dicen hasta dónde fiarse.`,
    },
  },
};

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m =>
      m.speech([
        () => import('../messages/depth/scaling-the-main-sequence.js'),
        () => import('../messages/scaling-the-main-sequence.js'),
      ]),
    () => {}
  );
