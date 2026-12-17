// =============================================================================
// What Is It Made Of? and the upper depth of Finding Planets by Their Tug (Prompt 227)
// -----------------------------------------------------------------------------
// One module, the one closure file the prompt adds (D-R10-227-05), carrying the new lesson, its
// Spanish words, the upper-depth steps of the tug lesson, their Spanish words and the instructor
// content. The per-lesson path every loader builds from an id is a one-line re-export of a named
// export here. No imports: every number a step states is recomputed in tests/jointLessons.test.js
// from the instrument (js/jointWidgets.js over js/jointField.js and the joint kernel
// js/inference/jointPlanet.js). Every step carries a `sid`.
//
// The system is synthetic and says so. What the lessons teach: a planet's radius, mass and density
// are only as good as its star's radius and mass, how much of each uncertainty is the star's, what a
// star that does not fit the transit does to the planet, and what a bulk density can and cannot say.
// =============================================================================

const near = (x, target, tolerance) =>
  Number.isFinite(x) && Math.abs(x - target) <= tolerance;

/** The joint-fit panel: stellar mass and radius uncertainty by step index (4 is 5 percent, 3 is 3.5, 5 is 8), correlation, stated mass and radius. */
const JOINT = (values = {}) => ({
  id: 'joint-fit',
  values: {
    massPct: 4,
    radiusPct: 3,
    correlation: 0.5,
    starMass: 1.1,
    starRadius: 1.15,
    ...values,
  },
});

/** A step this lesson no longer has under its old id, and the step that took its place. */
const gone = (to, en, es) => ({ to, release: '3.1', was: { en, es } });

/** The mass-radius diagram: the same uncertainty steps, the data-alone box (1 shown) and the constant-density lines (1 shown). */
const MR = (values = {}) => ({
  id: 'mass-radius',
  values: { massPct: 4, radiusPct: 3, alone: 0, lines: 1, ...values },
});

export const WHAT_IS_IT_MADE_OF = {
  id: 'what-is-it-made-of',
  thumbnail: 'images/investigations/what-is-it-made-of.webp',
  title: 'What Is It Made Of?',
  subtitle:
    'A planet’s density is only as good as its star: see how much of the uncertainty is the star’s, and what a density can and cannot say',
  duration: '6-10 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 21, section: null },
  courseLevel: 'majors',
  mathematics: 'algebra',
  prerequisites: ['radial-velocity'],
  tags: ['exoplanets', 'stars'],
  lock: { placement: true, inspector: true },
  depths: ['core', 'quantitative'],
  canvas: 'quiet',
  retired: {
    'a-bigger-star': gone(
      'move-the-star',
      'Set the stated stellar radius to 1.30 solar radii and read the planet’s radius and density: about 0.25 g/cm³ and 1.50 Jupiter radii, which of four options.',
      'Pon el radio estelar declarado en 1,30 radios solares y lee el radio y la densidad del planeta: unos 0,25 g/cm³ y 1,50 radios de Júpiter, entre cuatro opciones.'
    ),
    'a-star-that-does-not-fit': gone(
      'match-the-stars-density',
      'Set the stated stellar radius to 1.60 solar radii and read how far the stated star is from the transit, in sigma, and the planet’s density around that star.',
      'Pon el radio estelar declarado en 1,60 radios solares y lee a cuántas sigmas está la estrella declarada del tránsito, y la densidad del planeta alrededor de esa estrella.'
    ),
    'what-the-density-says': gone(
      'what-this-density-needs',
      'Read the line What the density says and say what the bulk density of 0.36 g/cm³ can tell you about what the planet is made of, which of four options.',
      'Lee la línea Lo que dice la densidad y di qué puede decir sobre de qué está hecho el planeta la densidad media de 0,36 g/cm³, entre cuatro opciones.'
    ),
  },
  objectives: [
    'Say why a planet’s radius, mass and density each depend on the star’s radius and mass, and how',
    'Read how much of each uncertainty is the star’s and how much is the data’s',
    'Move the stated radius of the star and say what happens to the planet’s radius and density',
    'Say what a bulk density can say about composition and what it cannot',
  ],
  steps: [
    {
      sid: 'a-radius-and-a-mass',
      type: 'read',
      title: 'A radius and a mass',
      body: `A transit gives the planet&rsquo;s radius <em>as a fraction of the star&rsquo;s</em>. The star&rsquo;s wobble gives
             the planet&rsquo;s mass <em>for a star of the mass you say</em>. Put them together and you have a density, and a density
             says something about what the planet is made of. But the star&rsquo;s radius and mass were not measured here: they are
             stated, with an uncertainty, and the panel carries that uncertainty into every number. This planet is synthetic: a
             light curve of four transits and thirty velocities from two instruments, fitted together.`,
      tool: JOINT(),
    },
    {
      sid: 'bigger-star-prediction',
      type: 'predict',
      reveal: 'move-the-star',
      title: 'If the star is bigger',
      body: `The panel states the star at 1.15 solar radii. Suppose the star is really 13 percent larger, 1.30 solar radii,
             and nothing else changes: the transit and the velocities are the same.`,
      prompt: 'What happens to the planet’s radius and density?',
      options: [
        'Neither changes: the transit measured them',
        'The radius is 13 percent larger and the density falls by nearly a third',
        'The radius is 13 percent larger and the density is unchanged, because mass and volume grow together',
        'The radius is 13 percent smaller',
      ],
      answer: 1,
      hints: [
        'The transit measures the radius ratio. The radius is that ratio times the star’s radius.',
        'The mass comes from the velocities and the star’s mass, not the star’s radius. The density is the mass over the volume, and volume goes as the radius cubed.',
      ],
      because:
        'The radius is the radius ratio times the star’s radius, so a star 13 percent larger gives a planet 13 percent larger. The mass does not depend on the star’s radius, so it stays, in a volume 1.13 cubed or 1.44 times as large, and the density falls to 0.69 of what it was: nearly a third lower.',
      tool: JOINT(),
    },
    {
      sid: 'move-the-star',
      type: 'measure',
      title: 'Move the star',
      decides:
        'How far to move the stated stellar radius, and which of the planet’s numbers to take once it has moved.',
      body: `The panel opens with the star stated at 1.15 solar radii. Move the <strong>stated stellar radius</strong> to
             the larger star of your prediction, 1.30 solar radii, and nothing else. Then take the planet&rsquo;s
             <strong>radius</strong> and its <strong>density</strong> from the panel. The transit and the velocities have not
             changed.`,
      fields: [
        {
          id: 'radius',
          label: 'The planet’s radius at the star you set',
          unit: 'RJup',
          source: { tool: 'radius' },
        },
        {
          id: 'rho',
          label: 'The planet’s density at the star you set',
          unit: 'g/cm3',
          source: { tool: 'density' },
        },
      ],
      validate: (v, _ctx, got = {}) => {
        if (![v.radius, v.rho].every(Number.isFinite)) return null;
        // The readings were taken at the star the step names, where the panel recorded where.
        const at = id =>
          got[id]?.s === undefined || near(got[id].s.starRadius, 1.3, 0.011);
        if (!at('radius') || !at('rho')) {
          return {
            level: 'error',
            message:
              'Set the stated stellar radius to 1.30 solar radii, then take the radius and the density again.',
          };
        }
        if (near(v.radius, 1.5, 0.015) && near(v.rho, 0.252, 0.006)) {
          return {
            level: 'ok',
            message:
              'You moved the star and the planet moved with it: the radius is now about 1.50 Jupiter radii (it was 1.33) and the density about 0.25 g/cm³ (it was 0.36). The planet did not change; what was said of its star did.',
          };
        }
        return {
          level: 'error',
          message:
            'These readings are not those of a star stated at 1.30 solar radii with everything else as it opened. Set the stated stellar radius, leave the other controls, and take the radius and the density from the panel.',
        };
      },
      tool: JOINT(),
    },
    {
      sid: 'whose-uncertainty',
      type: 'question',
      kind: 'choice',
      title: 'Whose uncertainty is it?',
      body: `Set the stated stellar radius back to 1.15. Read the mass row: the data alone give a small uncertainty, the star adds
             its own, and the panel says what share of the variance is the star&rsquo;s.`,
      prompt: 'Which part of the mass’s uncertainty is the larger?',
      options: [
        'The data’s: the velocities are the weak link',
        'The star’s: its mass, stated to 5 percent, holds most of the variance',
        'They are about equal',
        'The star adds nothing to the mass: only the radius needs the star',
      ],
      answer: 1,
      hints: [
        'Compare the two numbers in the row: what the data alone give, and what the star adds.',
      ],
      because:
        'The star’s. The data alone fix the mass to about 0.009 Jupiter masses, and a star mass stated to 5 percent adds 0.023, so the star holds about 87 percent of the variance. The mass needs the star’s mass: it is proportional to its two thirds power.',
      misconceptions: [
        {
          id: 'only-radius',
          option: 3,
          say: 'The mass needs the star’s mass: the velocities fix how fast the star moves, and the planet that moves it that fast depends on how heavy the star is.',
        },
      ],
      tool: JOINT(),
    },
    {
      sid: 'where-on-the-diagram',
      type: 'question',
      kind: 'choice',
      title: 'On the diagram',
      body: `The second panel puts the planet on a diagram of radius against mass, both as logarithms, with the planets of the
             Solar System and lines of constant density.`,
      prompt: 'Which line of constant density is the planet closest to?',
      options: ['0.3 g/cm³', '1 g/cm³', '5.5 g/cm³', '12 g/cm³'],
      answer: 0,
      hints: ['The density row gives the number. Find the nearest line.'],
      because:
        'The planet’s bulk density is 0.36 g/cm³, nearest the 0.3 line, well below Saturn’s. It is light for its size: a big planet of little mass.',
      tool: MR(),
    },
    {
      sid: 'what-this-density-needs',
      type: 'question',
      kind: 'choice',
      title: 'What the density says',
      body: `Read the line <em>What the density says</em>.`,
      prompt:
        'What does this planet’s bulk density say about what it is made of?',
      options: [
        'That it is nothing but hydrogen and helium',
        'That it needs a large envelope of hydrogen and helium, because water ice and rock are denser than this; how much heavy material is inside, the density cannot say',
        'That it is mostly water ice',
        'Nothing at all',
      ],
      answer: 1,
      hints: [
        'The line gives the density of water ice before any squeezing. Compare it with the planet’s density in the density row.',
      ],
      because:
        'Water ice is about 0.92 g/cm³ before any squeezing, and a planet’s weight squeezes it denser; this planet is 0.365, so it is not ice, and rock is denser still. It needs a large envelope of hydrogen and helium. How much heavy material is inside, the density cannot say: it gives a class, not a recipe.',
      misconceptions: [
        {
          id: 'only-gas',
          option: 0,
          say: 'The density says hydrogen and helium make up most of the volume, not that nothing else is there: a heavy core under a bigger envelope gives the same average density.',
        },
        {
          id: 'ice',
          option: 2,
          say: 'Water ice is about 0.92 g/cm³ before any squeezing and this planet is 0.365: ice cannot be this light. Near 1.3, as Jupiter and Uranus are, water and hydrogen and helium can give the same density; here they cannot.',
        },
      ],
      tool: MR(),
    },
    {
      sid: 'what-you-can-now-say',
      type: 'read',
      title: 'What you can now say',
      body: `A planet&rsquo;s radius, mass and density are each measured <em>against its star</em>, and the star&rsquo;s mass and radius are
             stated, not fitted, with an uncertainty that goes into every one of them. The star holds most of the mass&rsquo;s
             uncertainty here and about half the radius&rsquo;s and the density&rsquo;s. A star stated wrongly moves the planet, and the
             transit&rsquo;s own measure of the star&rsquo;s density can say so. A bulk density below 1.8 g/cm³ is volatile-rich,
             which is a hint of what a planet is made of and not the answer.`,
      tool: MR(),
    },
  ],
};

export const WHAT_IS_IT_MADE_OF_DEEPER = {
  id: 'what-is-it-made-of',
  steps: [
    {
      sid: 'the-stars-share-of-density',
      after: 'what-this-density-needs',
      depth: 'quantitative',
      type: 'measure',
      title: 'The star’s share of the density',
      body: `Set <strong>both</strong> stellar uncertainties to 8 percent (and the stated star back to 1.10 and 1.15). Read the
             density row: its uncertainty, and the share of its variance that is the star&rsquo;s.`,
      fields: [
        {
          id: 'a',
          label: 'Uncertainty of the density (plus or minus)',
          unit: 'g/cm3',
          want: '0.088',
        },
        {
          id: 'b',
          label: 'Share of the density’s variance that is the star’s',
          unit: 'percent',
          want: '82',
        },
      ],
      validate: v => {
        if (![v.a, v.b].every(Number.isFinite)) return null;
        if (near(v.a, 0.088, 0.006) && near(v.b, 82, 3)) {
          return {
            level: 'ok',
            message:
              'With the star stated to 8 percent the density is good to plus or minus 0.088 g/cm³, and the star holds 82 percent of that; with the star taken as exact it would be 0.037, which is what the data alone give and what a fit that leaves the star out would report.',
          };
        }
        return {
          level: 'error',
          message:
            'Set both stellar uncertainties to 8 percent, then read the density row for its plus or minus and the star’s share of its variance.',
        };
      },
      tool: JOINT({ massPct: 3, radiusPct: 2 }),
    },
    {
      sid: 'match-the-stars-density',
      after: 'the-stars-share-of-density',
      depth: 'quantitative',
      type: 'measure',
      title: 'Move the star until it fits',
      decides:
        'Which stated radius to settle on: the transit measures the star’s density with an uncertainty, so a range of stars agrees with it, and you choose where in the range to stop.',
      body: `The transit measures the star&rsquo;s density too, from the orbit&rsquo;s period and size. The panel is prepared
             with the star stated at 1.60 solar radii, a star that does not fit. Move the <strong>stated stellar radius</strong>
             until the row <em>Does the star fit the transit?</em> says the stated star and the transit differ by less than 1
             sigma, and leave the other controls. Enter the radius you settled on, and take the planet&rsquo;s
             <strong>density</strong> around that star.`,
      fields: [
        {
          id: 'rad',
          label: 'The stated stellar radius you settled on',
          unit: 'R☉',
        },
        {
          id: 'rho',
          label: 'The planet’s density around that star',
          unit: 'g/cm3',
          source: { tool: 'density' },
        },
      ],
      validate: (v, _ctx, got = {}) => {
        if (![v.rad, v.rho].every(Number.isFinite)) return null;
        // Within 1 sigma of the transit's star density, for the stated mass of 1.10: radii from about 1.05 to 1.20.
        if (v.rad < 1.05 - 0.005 || v.rad > 1.2 + 0.005) {
          return {
            level: 'error',
            message:
              'At that radius the stated star is still 1 sigma or more from the transit. Move the stated stellar radius until the row says the difference is less than 1, and enter the radius you stopped at.',
          };
        }
        // The density taken is the one at that radius (the mass does not move with the star's radius).
        const want = 0.365 * (1.15 / v.rad) ** 3;
        const at =
          got.rho?.s === undefined || near(got.rho.s.starRadius, v.rad, 0.011);
        if (!at || !near(v.rho, want, 0.012)) {
          return {
            level: 'error',
            message:
              'Take the density with the stated radius left where you entered it: the planet’s density depends on the star it is measured around.',
          };
        }
        return {
          level: 'ok',
          message:
            'With the star stated near what the transit says, the planet’s density is about 0.3 to 0.5 g/cm³, not the 0.135 of a star at 1.60. The transit gives a range of stars that fit, so the density has a range too: it is only as good as the star you can defend.',
        };
      },
      tool: JOINT({ starRadius: 1.6 }),
    },
    {
      sid: 'which-was-wrong',
      after: 'match-the-stars-density',
      depth: 'quantitative',
      type: 'question',
      kind: 'choice',
      title: 'Which was wrong?',
      decides:
        'Which of the stated star and the transit’s own measure to doubt when they disagree, and what that choice assumes.',
      body: `At 1.60 solar radii the stated star differed from the transit by more than the 3 sigma at which the panel flags
             it. The transit&rsquo;s measure of the star&rsquo;s density assumes a circular orbit, as the panel does.`,
      prompt:
        'What does a stated star that disagrees with the transit by more than 3 sigma say?',
      options: [
        'The stated star and the transit cannot both be right, and the stated radius is the first one to doubt: it is an input, and the transit’s measure comes from the data (unless the orbit is not circular)',
        'The transit is wrong, because a stated star comes from a catalog',
        'Nothing: a star’s radius is an input and cannot be wrong',
        'The planet is wrong: its density has to be that of the stated star',
      ],
      answer: 0,
      hints: [
        'One of the two numbers comes from the data in the panel, and one was written in. Which assumption does the comparison also rest on?',
      ],
      because:
        'The stated star and the transit disagree, so at least one is off. The transit measures the star’s density from the orbit’s size and period, with an uncertainty, so a stated star far from it is the first suspect; an eccentric orbit would move the transit’s value too, and the panel assumes a circular one. The planet follows whichever star it is measured around.',
      misconceptions: [
        {
          id: 'catalog',
          option: 1,
          say: 'A catalog value can be wrong too, and a transit’s star density is measured from the data in hand; neither is exempt, but the transit’s has the planet’s own orbit behind it.',
        },
        {
          id: 'input',
          option: 2,
          say: 'A stated value is an input, which is why it can be wrong: the transit’s measure of the star’s density is a check on it.',
        },
      ],
      tool: JOINT({ starRadius: 1.6 }),
    },
  ],
};

export const WHAT_IS_IT_MADE_OF_ES = {
  title: '¿De qué está hecho?',
  subtitle:
    'La densidad de un planeta vale lo que valga su estrella: mira cuánto de la incertidumbre es de la estrella, y qué puede y qué no puede decir una densidad',
  objectives: [
    'Decir por qué el radio, la masa y la densidad de un planeta dependen del radio y la masa de la estrella, y cómo',
    'Leer cuánto de cada incertidumbre es de la estrella y cuánto de los datos',
    'Mover el radio declarado de la estrella y decir qué le pasa al radio y a la densidad del planeta',
    'Decir qué puede decir una densidad media sobre la composición y qué no',
  ],
  steps: [
    {
      title: 'Un radio y una masa',
      body: `Un tránsito da el radio del planeta <em>como fracción del de la estrella</em>. El bamboleo de la estrella da la masa del planeta
             <em>para una estrella de la masa que digas</em>. Junta ambos y tienes una densidad, y una densidad dice algo de qué está hecho el
             planeta. Pero el radio y la masa de la estrella no se midieron aquí: se declaran, con una incertidumbre, y el panel lleva esa
             incertidumbre a cada número. Este planeta es sintético: una curva de luz de cuatro tránsitos y treinta velocidades de dos
             instrumentos, ajustadas juntas.`,
    },
    {
      title: 'Si la estrella es mayor',
      body: `El panel declara la estrella con 1,15 radios solares. Supón que en realidad es un 13 por ciento mayor, 1,30 radios solares, y
             nada más cambia: el tránsito y las velocidades son los mismos.`,
      prompt: '¿Qué pasa con el radio y la densidad del planeta?',
      options: [
        'Ninguno cambia: lo midió el tránsito',
        'El radio es un 13 por ciento mayor y la densidad baja casi un tercio',
        'El radio es un 13 por ciento mayor y la densidad no cambia, porque masa y volumen crecen juntos',
        'El radio es un 13 por ciento menor',
      ],
      hints: [
        'El tránsito mide el cociente de radios. El radio es ese cociente por el radio de la estrella.',
        'La masa sale de las velocidades y de la masa de la estrella, no de su radio. La densidad es la masa entre el volumen, y el volumen va con el cubo del radio.',
      ],
      because:
        'El radio es el cociente de radios por el radio de la estrella, así que una estrella un 13 por ciento mayor da un planeta un 13 por ciento mayor. La masa no depende del radio de la estrella, así que se queda, en un volumen 1,13 al cubo o 1,44 veces mayor, y la densidad baja a 0,69 de la que era: casi un tercio menos.',
    },
    {
      title: 'Mueve la estrella',
      body: `El panel se abre con la estrella declarada en 1,15 radios solares. Mueve el <strong>radio estelar declarado</strong> a la estrella
             mayor de tu predicción, 1,30 radios solares, y nada más. Luego toma del panel el <strong>radio</strong> y la <strong>densidad</strong>
             del planeta. El tránsito y las velocidades no han cambiado.`,
      fields: [
        { label: 'El radio del planeta con la estrella que fijaste' },
        { label: 'La densidad del planeta con la estrella que fijaste' },
      ],
    },
    {
      title: '¿De quién es la incertidumbre?',
      body: `Vuelve a poner el radio estelar declarado en 1,15. Lee la fila de la masa: los datos solos dan una incertidumbre pequeña, la estrella
             añade la suya, y el panel dice qué parte de la varianza es de la estrella.`,
      prompt: '¿Qué parte de la incertidumbre de la masa es mayor?',
      options: [
        'La de los datos: las velocidades son el eslabón débil',
        'La de la estrella: su masa, declarada al 5 por ciento, tiene la mayor parte de la varianza',
        'Son casi iguales',
        'La estrella no añade nada a la masa: solo el radio necesita la estrella',
      ],
      hints: [
        'Compara los dos números de la fila: lo que dan los datos solos y lo que añade la estrella.',
      ],
      because:
        'La de la estrella. Los datos solos fijan la masa en unas 0,009 masas de Júpiter, y una masa estelar declarada al 5 por ciento añade 0,023, así que la estrella tiene cerca del 87 por ciento de la varianza. La masa necesita la masa de la estrella: es proporcional a su potencia dos tercios.',
      misconceptions: [
        {
          say: 'La masa necesita la masa de la estrella: las velocidades fijan lo deprisa que se mueve la estrella, y el planeta que la mueve así de deprisa depende de lo pesada que sea la estrella.',
        },
      ],
    },
    {
      title: 'En el diagrama',
      body: `El segundo panel pone el planeta en un diagrama de radio contra masa, ambos en logaritmos, con los planetas del Sistema Solar y líneas de densidad constante.`,
      prompt: '¿A qué línea de densidad constante está más cerca el planeta?',
      options: ['0,3 g/cm³', '1 g/cm³', '5,5 g/cm³', '12 g/cm³'],
      hints: [
        'La fila de la densidad da el número. Busca la línea más cercana.',
      ],
      because:
        'La densidad media del planeta es 0,36 g/cm³, la más cercana a la línea de 0,3, muy por debajo de la de Saturno. Es ligero para su tamaño: un planeta grande de poca masa.',
    },
    {
      title: 'Lo que dice la densidad',
      body: `Lee la línea <em>Lo que dice la densidad</em>.`,
      prompt:
        '¿Qué dice la densidad media de este planeta sobre de qué está hecho?',
      options: [
        'Que no es más que hidrógeno y helio',
        'Que necesita una gran envoltura de hidrógeno y helio, porque el hielo de agua y la roca son más densos que esto; cuánto material pesado hay dentro, la densidad no lo dice',
        'Que es sobre todo hielo de agua',
        'Nada en absoluto',
      ],
      hints: [
        'La línea da la densidad del hielo de agua antes de comprimirlo. Compárala con la densidad del planeta en la fila de la densidad.',
      ],
      because:
        'El hielo de agua tiene unos 0,92 g/cm³ antes de comprimirlo, y el peso de un planeta lo comprime aún más; este planeta tiene 0,365, así que no es hielo, y la roca es aún más densa. Necesita una gran envoltura de hidrógeno y helio. Cuánto material pesado hay dentro, la densidad no lo dice: da una clase, no una receta.',
      misconceptions: [
        {
          say: 'La densidad dice que el hidrógeno y el helio son casi todo el volumen, no que no haya nada más: un núcleo pesado bajo una envoltura mayor da la misma densidad media.',
        },
        {
          say: 'El hielo de agua tiene unos 0,92 g/cm³ antes de comprimirlo y este planeta tiene 0,365: el hielo no puede ser tan ligero. Cerca de 1,3, como Júpiter y Urano, el agua y el hidrógeno y el helio pueden dar la misma densidad; aquí no.',
        },
      ],
    },
    {
      title: 'Lo que ya puedes decir',
      body: `El radio, la masa y la densidad de un planeta se miden cada uno <em>frente a su estrella</em>, y la masa y el radio de la estrella se
             declaran, no se ajustan, con una incertidumbre que entra en cada uno de ellos. Aquí la estrella tiene la mayor parte de la incertidumbre
             de la masa y cerca de la mitad de la del radio y la de la densidad. Una estrella mal declarada mueve al planeta, y la medida que el
             propio tránsito hace de la densidad de la estrella puede decirlo. Una densidad media por debajo de 1,8 g/cm³ es rica en
             volátiles, que es una pista de qué está hecho un planeta y no la respuesta.`,
    },
  ],
};

export const WHAT_IS_IT_MADE_OF_DEEPER_ES = {
  id: 'what-is-it-made-of',
  steps: [
    {
      title: 'La parte de la estrella en la densidad',
      body: `Pon <strong>ambas</strong> incertidumbres estelares en 8 por ciento (y la estrella declarada otra vez en 1,10 y 1,15). Lee la fila de la
             densidad: su incertidumbre, y la parte de su varianza que es de la estrella.`,
      fields: [
        { label: 'Incertidumbre de la densidad (más o menos)' },
        { label: 'Parte de la varianza de la densidad que es de la estrella' },
      ],
    },
    {
      title: 'Mueve la estrella hasta que encaje',
      body: `El tránsito mide también la densidad de la estrella, a partir del periodo y el tamaño de la órbita. El panel viene preparado con la estrella
             declarada en 1,60 radios solares, una estrella que no encaja. Mueve el <strong>radio estelar declarado</strong> hasta que la fila
             <em>¿Encaja la estrella con el tránsito?</em> diga que la estrella declarada y el tránsito difieren en menos de 1 sigma, y deja los demás
             controles. Escribe el radio en el que te quedaste y toma la <strong>densidad</strong> del planeta alrededor de esa estrella.`,
      fields: [
        { label: 'El radio estelar declarado en el que te quedaste' },
        { label: 'La densidad del planeta alrededor de esa estrella' },
      ],
    },
    {
      title: '¿Cuál estaba mal?',
      body: `Con 1,60 radios solares la estrella declarada difería del tránsito en más de las 3 sigmas con las que el panel lo señala. La medida que el
             tránsito hace de la densidad de la estrella supone una órbita circular, como el panel.`,
      prompt:
        '¿Qué dice una estrella declarada que discrepa del tránsito en más de 3 sigmas?',
      options: [
        'Que la estrella declarada y el tránsito no pueden estar ambos en lo cierto, y el radio declarado es el primero de quien dudar: es un dato de entrada, y la medida del tránsito sale de los datos (salvo que la órbita no sea circular)',
        'Que el tránsito está mal, porque una estrella declarada viene de un catálogo',
        'Nada: el radio de una estrella es un dato de entrada y no puede estar mal',
        'Que el planeta está mal: su densidad tiene que ser la de la estrella declarada',
      ],
      hints: [
        'Uno de los dos números sale de los datos del panel y el otro se escribió. ¿En qué supuesto se apoya también la comparación?',
      ],
      because:
        'La estrella declarada y el tránsito discrepan, así que al menos uno falla. El tránsito mide la densidad de la estrella a partir del tamaño y el periodo de la órbita, con una incertidumbre, así que una estrella declarada muy lejos de ella es la primera sospechosa; una órbita excéntrica movería también el valor del tránsito, y el panel supone una circular. El planeta sigue a la estrella alrededor de la cual se mide.',
      misconceptions: [
        {
          say: 'Un valor de catálogo también puede estar mal, y la densidad de la estrella que da un tránsito se mide con los datos que se tienen; ninguno está exento, pero el del tránsito tiene detrás la órbita del propio planeta.',
        },
        {
          say: 'Un valor declarado es un dato de entrada, y por eso puede estar mal: la medida que el tránsito hace de la densidad de la estrella es una comprobación.',
        },
      ],
    },
  ],
};

// ---- the upper depth of Finding Planets by Their Tug --------------------------------------------

export const RADIAL_VELOCITY_DEEPER = {
  id: 'radial-velocity',
  steps: [
    {
      sid: 'the-star-in-the-density',
      after: 'density-from-your-mass',
      depth: 'advanced',
      type: 'read',
      title: 'The star in the density',
      body: `The 0.33 g/cm³ you just read took the star as given. It was not: the radius is the transit&rsquo;s radius ratio times the
             star&rsquo;s radius, the mass needs the star&rsquo;s mass, and the density needs both. The panel below fits a transit and
             thirty velocities together for a synthetic hot Jupiter of about this size, with one period and one epoch for both, and
             carries the star&rsquo;s stated uncertainty into the planet (<em>What Is It Made Of?</em> takes this panel further). Two more things the fit does that your reading did not: it
             lets the orbit be eccentric (the velocities then fix <em>e</em> and the transit&rsquo;s duration moves with it), and it
             lets the velocities scatter more than their error bars say, the <em>jitter</em>.`,
      tool: JOINT(),
    },
    {
      sid: 'whose-share-is-the-mass',
      after: 'the-star-in-the-density',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'The star’s share',
      body: `Read the mass row of the panel: what the data alone give, what the star adds, and the share.`,
      prompt: 'How much of the planet’s mass variance is the star’s?',
      options: [
        'About 10 percent: the star is well known',
        'About half',
        'About 87 percent: the star’s mass, stated to 5 percent, dominates',
        'None: the velocities fix the mass',
      ],
      answer: 2,
      hints: ['The panel prints the share as a percentage in the mass row.'],
      because:
        'About 87 percent. The velocities fix the amplitude to under 2 percent; the mass goes as the star’s mass to the two thirds, and a star mass stated to 5 percent adds more than the data do.',
      tool: JOINT(),
    },
    {
      sid: 'jitter-and-the-model',
      after: 'whose-share-is-the-mass',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'More scatter than the errors say',
      body: `The fit found a jitter of 2.3 m/s against velocity errors of 3.0 m/s, which is small. Suppose it had found 15 m/s.`,
      prompt: 'What would that say?',
      options: [
        'That the instrument is broken',
        'That the velocities scatter far more than their errors say, so one planet on one orbit may not describe them (a second planet, or the star’s own activity) and the mass from the amplitude is less sure than its interval',
        'That the planet is more massive',
        'Nothing: jitter is always present',
      ],
      answer: 1,
      hints: [
        'The jitter is whatever scatter is left once the one-planet orbit is taken out.',
      ],
      because:
        'The model of one planet explains the velocities only down to that scatter; a large one says something is not in the model, and the panel flags a jitter larger than the errors. The mass is conditional on the one-planet model.',
      tool: JOINT(),
    },
    {
      sid: 'a-star-that-does-not-fit-tug',
      after: 'jitter-and-the-model',
      depth: 'advanced',
      type: 'measure',
      title: 'A star that does not fit',
      body: `The transit measures the star&rsquo;s density from the orbit. Set the stated stellar radius to 1.60 solar radii. Read how far
             the stated star&rsquo;s density is from the transit&rsquo;s, in sigma, and the planet&rsquo;s density around that star.`,
      fields: [
        {
          id: 'a',
          label: 'Disagreement of the stated star with the transit',
          unit: '',
          want: '3.2',
        },
        {
          id: 'b',
          label: 'Density of the planet around that star',
          unit: 'g/cm3',
          want: '0.135',
        },
      ],
      validate: v => {
        if (![v.a, v.b].every(Number.isFinite)) return null;
        if (near(Math.abs(v.a), 3.2, 0.3) && near(v.b, 0.135, 0.012)) {
          return {
            level: 'ok',
            message:
              'A star of 1.60 solar radii is 3.2 sigma from the transit’s, past the 3 at which the panel flags it, and the planet around it would be 0.135 g/cm³. A planet’s density is only as good as that star.',
          };
        }
        return {
          level: 'error',
          message:
            'Set the stated radius to 1.60: the stated star is 3.2 sigma from the transit and the planet’s density around it is 0.135 g/cm³.',
        };
      },
      tool: JOINT({ starRadius: 1.6 }),
    },
  ],
};

export const RADIAL_VELOCITY_DEEPER_ES = {
  id: 'radial-velocity',
  steps: [
    {
      title: 'La estrella en la densidad',
      body: `Los 0,33 g/cm³ que acabas de leer tomaron la estrella como dada. No lo era: el radio es el cociente de radios del tránsito por el radio de la
             estrella, la masa necesita la masa de la estrella, y la densidad necesita ambas. El panel de abajo ajusta juntos un tránsito y treinta
             velocidades de un Júpiter caliente sintético de este tamaño, con un periodo y una época para ambos, y lleva la incertidumbre declarada
             de la estrella al planeta (<em>¿De qué está hecho?</em> lleva este panel más lejos). Dos cosas más que hace el ajuste y tu lectura no: deja la órbita ser excéntrica (las velocidades fijan entonces
             <em>e</em> y la duración del tránsito se mueve con ella), y deja que las velocidades se dispersen más de lo que dicen sus barras de
             error, la <em>fluctuación</em>.`,
    },
    {
      title: 'La parte de la estrella',
      body: `Lee la fila de la masa del panel: lo que dan los datos solos, lo que añade la estrella y la parte.`,
      prompt:
        '¿Cuánto de la varianza de la masa del planeta es de la estrella?',
      options: [
        'Cerca del 10 por ciento: la estrella es bien conocida',
        'Cerca de la mitad',
        'Cerca del 87 por ciento: la masa de la estrella, declarada al 5 por ciento, domina',
        'Nada: las velocidades fijan la masa',
      ],
      hints: [
        'El panel imprime la parte como porcentaje en la fila de la masa.',
      ],
      because:
        'Cerca del 87 por ciento. Las velocidades fijan la amplitud a menos del 2 por ciento; la masa va con la masa de la estrella a la dos tercios, y una masa estelar declarada al 5 por ciento añade más que los datos.',
    },
    {
      title: 'Más dispersión de la que dicen los errores',
      body: `El ajuste encontró una fluctuación de 2,3 m/s frente a errores de 3,0 m/s en las velocidades, que es poco. Supón que hubiera encontrado 15 m/s.`,
      prompt: '¿Qué diría eso?',
      options: [
        'Que el instrumento está roto',
        'Que las velocidades se dispersan mucho más de lo que dicen sus errores, así que un planeta en una órbita puede no describirlas (un segundo planeta, o la actividad de la estrella) y la masa a partir de la amplitud es menos segura que su intervalo',
        'Que el planeta es más masivo',
        'Nada: la fluctuación siempre está presente',
      ],
      hints: [
        'La fluctuación es la dispersión que queda al quitar la órbita de un planeta.',
      ],
      because:
        'El modelo de un planeta explica las velocidades solo hasta esa dispersión; una grande dice que algo no está en el modelo, y el panel avisa de una fluctuación mayor que los errores. La masa depende del modelo de un planeta.',
    },
    {
      title: 'Una estrella que no encaja',
      body: `El tránsito mide la densidad de la estrella a partir de la órbita. Pon el radio estelar declarado en 1,60 radios solares. Lee a cuántas sigmas
             está la densidad de la estrella declarada de la del tránsito, y la densidad del planeta alrededor de esa estrella.`,
      fields: [
        { label: 'Desacuerdo de la estrella declarada con el tránsito' },
        { label: 'Densidad del planeta alrededor de esa estrella' },
      ],
    },
  ],
};

// ---- instructor content -------------------------------------------------------------------------------

const CONTENT = {
  'what-is-it-made-of': {
    topic:
      'A planet’s radius, mass and density from a transit and velocities fitted together, with the star’s stated mass and radius inside every uncertainty: how much of each uncertainty is the star’s, what a mis-stated star does to the planet, a star whose density disagrees with the transit’s, and what a bulk density can and cannot say about composition.',
    difficulty:
      'Introductory (the radius is a ratio times the star’s radius, the mass needs the star’s mass, the density needs both; the star’s share of the uncertainty; a density below 1.8 g/cm³ is volatile-rich, a density as low as this planet’s needs hydrogen and helium, and none says how much heavy material is inside); majors (read the star’s share of the density at 8 percent stated uncertainty, and a star 3.2 sigma from the transit).',
    placement:
      'After Finding Planets by Their Tug, whose last steps combine a transit radius and a velocity mass into a density; before a unit on planetary interiors or on occurrence. It pairs with the upper depth of that investigation, which carries the same panel.',
    overview:
      'Students predict what a bigger star does to the planet’s radius and density, try it in the panel, read whose uncertainty the mass is, place the planet on a diagram of radius against mass with lines of constant density, and learn what a low bulk density can and cannot tell. The quantitative steps read the star’s share of the density and a stated star that does not fit the transit.',
    priorKnowledge: [
      'A transit gives a radius ratio and a radial velocity amplitude gives a mass for a stated star (Finding Planets by Their Tug)',
      'That density is mass over volume and volume goes as the cube of the radius',
      'What an uncertainty is, and that independent ones add as squares',
    ],
    keyConcepts: [
      {
        heading: 'A planet is measured against its star',
        body: 'The radius is the radius ratio times the star’s radius; the mass is fixed by the velocity amplitude and the star’s mass, to the two thirds power; the density needs both. A star stated wrongly moves the planet.',
      },
      {
        heading: 'The star’s share of an uncertainty',
        body: 'With the star’s mass stated to 5 percent and its radius to 3.5 percent the star holds about 87 percent of the mass variance, 52 percent of the radius variance and 46 percent of the density variance of the synthetic planet; a fit that leaves the star out reports an interval that is too narrow, and the ensemble in the panel says by how much.',
      },
      {
        heading: 'A density is a hint, not a composition',
        body: 'Below 1.8 g/cm³ is volatile-rich by convention. Water ice is about 0.92 g/cm³ before any squeezing, so a density of 0.365 needs a large envelope of hydrogen and helium; near 1.3 g/cm³, where Jupiter and Uranus are, density cannot tell hydrogen and helium from water ice. No composition curve is drawn: none was supplied.',
      },
    ],
    features: [
      {
        name: 'Held prediction',
        text: 'The first prediction is held: the panel shows nothing that answers it until the step that settles it, so the student commits to a direction first.',
      },
      {
        name: 'The joint-fit and mass-radius panels (joint-fit, mass-radius)',
        text: 'A stored joint fit of a synthetic hot Jupiter (a light curve of four transits, thirty velocities from two instruments, one period and one epoch) with the star’s mass and radius as stated inputs, their uncertainty and correlation, the planet’s mass, radius and density with the fit’s and the star’s parts and the share, the star’s density from the transit against the stated star, and the radius–mass diagram through the plot component.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: read the density’s uncertainty and the star’s share at 8 percent, and a stated star 3.2 sigma from the transit.',
      },
    ],
    misconceptions: [
      {
        claim:
          'A fit that includes the star’s uncertainty has made the planet’s mass better known.',
        response:
          'Including it makes the interval honest, not smaller: the star’s share of the mass variance is about 87 percent, and no more data of the planet’s own can reduce it.',
      },
      {
        claim:
          'The transit measures the planet’s radius, so the star does not matter.',
        response:
          'The transit measures a ratio. The radius is that ratio times the star’s radius, so a star 13 percent larger makes the planet 13 percent larger and a third less dense.',
      },
      {
        claim: 'The velocities give the planet’s mass directly.',
        response:
          'They give how fast the star moves. The planet that moves it so depends on how heavy the star is, as the two thirds power of its mass.',
      },
      {
        claim: 'A low density means nothing but hydrogen and helium.',
        response:
          'At 0.365 g/cm³ water ice and rock are ruled out as the bulk, so hydrogen and helium dominate; how much heavy material is inside, a density alone cannot say.',
      },
    ],
    teachingNotes: [
      'Ask for the prediction in the student’s own words before the panel is touched; the held answer is revealed at the step that tests it, and a wrong prediction is the point.',
      'The system is synthetic: the oracle’s data (tools/joint-inference-oracle/oracle.py) for a planet of 0.7 Jupiter masses and a radius ratio of 0.12 around a 1.10 solar-mass, 1.15 solar-radius star, fitted with the joint model; the panel does not refit, it re-derives the planet from the stored covariance and the star that is stated.',
      'The star’s mass and radius are inputs with a stated uncertainty, correlation and source, never fitted; a planet quantity is not reported when the star’s uncertainty it needs was not stated (JOINT_INFERENCE.md).',
      'The ensemble the panel quotes (a hundred systems whose stars were drawn from their stated uncertainty) is the validation leg C of tests/fixtures/joint-inference; the stated bound was crossed or held as that file says, and failed legs stay labeled.',
    ],
    discussion: [
      'A catalog star changes its radius in a later release. Which of this planet’s published numbers must change, and which need not?',
      'If a catalog gave the star’s radius to 1 percent and its mass to 10 percent, which of the planet’s quantities would be sharpest?',
      'The transit measures the star’s density. What would it mean if the stated star’s density were far from it?',
    ],
    extensions: [
      'Raise the correlation between the star’s mass and radius from 0 to 0.5 and say which of the planet’s three uncertainties moves, and why the other two cannot.',
      'Set the stellar uncertainties to 0 and say what the panel’s numbers are then, and why the fit does not report them.',
    ],
    assessment:
      'Core: the prediction, the student’s own move of the star (the radius about 1.50 Jupiter radii and the density about 0.25 g/cm³, taken from the panel at a stated radius of 1.30), and the three choices (the star holds most of the mass variance; the nearest line is 0.3 g/cm³; this density needs hydrogen and helium, and does not say how much heavy material is inside). Quantitative: the density’s uncertainty at 8 percent (0.088 within 0.006) and the star’s share (82 percent within 3); a stated radius between 1.05 and 1.20 where the star agrees with the transit, with the density taken there; and which of the stated star and the transit to doubt.',
    modelNotes:
      'js/inference/jointPlanet.js, js/inference/jointModel.js, js/jointField.js, js/jointWidgets.js, JOINT_INFERENCE.md. The thresholds are tests/fixtures/joint-inference/thresholds.json, committed before the model; the oracle is tools/joint-inference-oracle/oracle.py (numpy, scipy, batman).',
  },
};

const FLOW = {
  'what-is-it-made-of': [
    {
      from: 'a-radius-and-a-mass',
      to: 'bigger-star-prediction',
      text: 'A radius and a mass both depend on the star, and the prediction of what a star stated 13 percent too large does to the planet.',
    },
    {
      from: 'move-the-star',
      to: 'move-the-star',
      text: 'The test in the panel: the student moves the star, and the planet is 13 percent larger and nearly a third less dense, and nothing about the data changed.',
    },
    {
      from: 'whose-uncertainty',
      to: 'where-on-the-diagram',
      text: 'The star holds most of the mass’s uncertainty, and the planet’s point on the radius–mass diagram sits near the 0.3 g/cm³ line.',
    },
    {
      from: 'what-this-density-needs',
      to: 'what-you-can-now-say',
      text: 'A density this low needs a large envelope of hydrogen and helium and does not give how much heavy material is inside, and the summary of what the joint fit can and cannot say.',
    },
  ],
};

const EXPECTATIONS = {
  'what-is-it-made-of': {
    'move-the-star':
      'With the stated radius at 1.30 solar radii the planet’s radius reads about 1.50 Jupiter radii and its density about 0.25 g/cm³, down from 0.36.',
    'whose-uncertainty':
      'The star holds about 87 percent of the mass variance (the data alone give plus or minus 0.009 Jupiter masses, the star adds 0.023).',
    'match-the-stars-density':
      'The student’s decision: any stated stellar radius from about 1.05 to 1.20 solar radii, the range within 1 sigma of the transit’s star density at the stated mass of 1.10. No single radius is the answer. The planet’s density must be the one at the radius entered, within 0.012 of 0.365 × (1.15 ÷ radius)³ g/cm³.',
  },
};

const BANDS = {
  'what-is-it-made-of': { core: 'short', quantitative: 'short' },
};

/** The guides, flows, expectations and time bands of the lesson above. */
export const INSTRUCTOR = {
  content: CONTENT,
  flow: FLOW,
  expectations: EXPECTATIONS,
  bands: BANDS,
};

/** The Spanish shadows by lesson id (what instructorLocale.js spreads). */
export const SHADOWS = { 'what-is-it-made-of': WHAT_IS_IT_MADE_OF_ES };

/** The deeper steps by lesson id (what js/investigations/depth*.js read). */
export const DEPTH = {
  'what-is-it-made-of': WHAT_IS_IT_MADE_OF_DEEPER,
  'radial-velocity': RADIAL_VELOCITY_DEEPER,
};
export const DEPTH_ES = {
  'what-is-it-made-of': WHAT_IS_IT_MADE_OF_DEEPER_ES,
  'radial-velocity': RADIAL_VELOCITY_DEEPER_ES,
};

/** The lessons, in catalog order (what js/data/investigations.js spreads). */
export default [WHAT_IS_IT_MADE_OF];
