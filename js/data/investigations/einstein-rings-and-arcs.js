// =============================================================================
// Einstein Rings and Arcs
// -----------------------------------------------------------------------------
// Content only, no imports (see bending-light.js for the conventions). The
// instrument is the lensing family's "lens-plane" tool (js/lensingWidgets.js
// over js/kernels/lensing): a point mass or a singular isothermal sphere, a
// source twice as far as the lens, the images the lens makes of it. The numbers
// a student reads are checked against that model by
// tests/lensingInvestigations.test.js.
//
// The panel is the subject, so the canvas is quiet. Each step opens the
// instrument away from the state it asks for, and a step that names its own
// setting folds away the presets that would set it. The two image positions of
// the inversion step are synthetic: made from this instrument so that a
// solution exists, not an observed lens.
// =============================================================================

const LP = (values = {}, more = {}) => ({ id: 'lens-plane', values, ...more });
const GALAXY = { kind: 0, logM: 11, logD: 6, y: 0, size: 0.1 };
const OWN = { presets: false };
const WAS = (to, en, es) => ({ to, release: '3.1', was: { en, es } });

/** The synthetic observation of the inversion step: two images, one on each side of the lens. */
const TARGET = { outer: 1.6, inner: 0.4, tolerance: 0.1 };
/** What is wrong with one set of image readings: a sentence from a fixed list, so each can be translated. */
const ISSUES = {
  shape:
    'One of your lenses puts the two images at the wrong distances from each other, relative to one another. How lopsided the pair is depends on how far off to one side the source is: change the source offset.',
  small:
    'One of your lenses has the right proportions but is too small. The size of the pattern is set by the Einstein radius, which depends on the mass and the distance.',
  large:
    'One of your lenses has the right proportions but is too big. The size of the pattern is set by the Einstein radius, which depends on the mass and the distance.',
};

/** Why a set of readings cannot come from one lens: a sentence from a fixed list, so each can be translated. */
const CHECKS = {
  positive:
    'An image cannot be at zero or a negative distance from the lens. Take the positions again from the instrument.',
  magnification:
    'A lens makes two images that are together at least as bright as the source alone, so a total magnification cannot be negative or below 1. Take it again from the instrument.',
  mixed:
    'The three readings of one lens must come from one setting of the instrument, and some of yours were taken at different settings. Take all three again without changing a control in between.',
  mismatch:
    'One of your lenses has a total magnification that does not match the positions of its two images: for a given kind of lens, where the two images are fixes how bright they are together. Take the three readings together, at one setting, without editing them.',
  rounded:
    'One of your lenses has a total magnification that does not match the positions of its two images, and some of its numbers look rounded to two figures. Use the three figures the instrument prints, or take the readings with “Take reading”.',
};

/** Half a unit in the last figure the instrument prints (three significant figures). */
const ulp = x =>
  x === 0 ? 0 : 0.5005 * 10 ** (Math.floor(Math.log10(Math.abs(x))) - 2);

/** The total magnification of a point mass (0) or an isothermal sphere (1) with the source y Einstein radii off. */
const TOTAL = [y => (y * y + 2) / (y * Math.sqrt(y * y + 4)), y => 2 / y];

/**
 * The source offsets (in Einstein radii) that put two images at these distances from a point mass
 * or an isothermal sphere, once the readings are taken as rounded to what the instrument prints;
 * null when that kind of lens cannot make the pair. Each kind has one offset for a given pair
 * (the two images fix the Einstein radius and the offset together).
 */
function offsets(kind, outer, inner) {
  const y = (a, b) => (kind ? (a - b) / (a + b) : (a - b) / Math.sqrt(a * b));
  const lo = Math.max(y(outer - ulp(outer), inner + ulp(inner)), 1e-9);
  const hi = Math.min(
    y(outer + ulp(outer), inner - ulp(inner)),
    kind ? 1 : Infinity
  );
  return lo <= hi ? [lo, hi] : null;
}

/**
 * The kinds of lens (0 a point mass, 1 an isothermal sphere) one set of three readings can come
 * from. The total magnification must be the one the lens model gives for the images' positions,
 * within what the instrument prints; when the readings were taken from the instrument, the settings
 * they were taken at (`state`) must also be that kind of lens at an offset that makes the positions.
 */
function kindsOf(outer, inner, total, state) {
  return [0, 1].filter(kind => {
    if (state && (state.kind >= 0.5 ? 1 : 0) !== kind) return false;
    const range = offsets(kind, outer, inner);
    if (!range) return false;
    if (state) {
      if (state.y < range[0] - 1e-9 || state.y > range[1] + 1e-9) return false;
      return Math.abs(total - TOTAL[kind](state.y)) <= ulp(total);
    }
    return (
      total + ulp(total) >= TOTAL[kind](range[1]) &&
      total - ulp(total) <= TOTAL[kind](range[0])
    );
  });
}

/** Whether two instrument states are different lenses (the source radius does not matter here). */
const differ = (a, b) =>
  a.kind >= 0.5 !== b.kind >= 0.5 ||
  ['logM', 'logD', 'y'].some(k => Math.abs(a[k] - b[k]) > 1e-6);

/** What is wrong with one set of image readings, or '' when it reproduces the target. */
function issueOf(outer, inner) {
  const near = (x, want) => Math.abs(x - want) <= want * TARGET.tolerance;
  if (near(outer, TARGET.outer) && near(inner, TARGET.inner)) return '';
  const scale = (outer + inner) / (TARGET.outer + TARGET.inner);
  const shape = outer / inner / (TARGET.outer / TARGET.inner);
  return ISSUES[
    Math.abs(shape - 1) > 0.15 ? 'shape' : scale < 1 ? 'small' : 'large'
  ];
}

const EINSTEIN_RINGS_AND_ARCS = {
  id: 'einstein-rings-and-arcs',
  thumbnail: 'images/investigations/einstein-rings-and-arcs.webp',
  title: 'Einstein Rings and Arcs',
  subtitle:
    'The geometry of strong lensing, and a ring as a way to weigh a lens',
  duration: '25-40 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 24, section: null },
  courseLevel: 'majors',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'algebra',
  prerequisites: ['bending-light'],
  tags: ['galaxies', 'gravity'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'move-the-source': WAS(
      'find-the-lens',
      'Read the outer image and total magnification of a point lens with the source off to one side.',
      'Leer la imagen exterior y la amplificación total de una lente puntual con la fuente a un lado.'
    ),
    'mass-by-hand': WAS(
      'weigh-your-own-ring',
      'Work out the mass inside a 1.0-arcsecond ring at 1 Gpc.',
      'Calcular la masa dentro de un anillo de 1,0 segundos de arco a 1 Gpc.'
    ),
  },
  objectives: [
    'Say what an Einstein ring is and when a lens makes one',
    'Measure the Einstein radius of a star and of a galaxy, and see why the galaxy’s is about 600 times larger',
    'Use the size of a ring to find the mass inside it',
    'Find the two images of an off-axis source and their magnifications, for a point mass and for a galaxy',
    'Say why most lensed galaxies are seen as arcs rather than rings',
  ],
  steps: [
    {
      sid: 'a-lens-makes-a-ring',
      type: 'read',
      title: 'A ring made of a lens',
      body: `If a source lies exactly behind a lens, light can reach us all the way around it. We see a <strong>ring</strong>, with an angular radius called the <strong>Einstein radius</strong>: θ<sub>E</sub> = √(4GM ÷ c² × D<sub>ls</sub> ÷ (D<sub>l</sub>D<sub>s</sub>)), where D<sub>l</sub>, D<sub>s</sub> and D<sub>ls</sub> are the distances to the lens, to the source and between them. \n\nThe question for this investigation is how big the ring of a star and of a galaxy are, whether a ring can weigh a lens, and what an image of a lens tells you about it. The instrument draws the sky around a lens in units of the Einstein radius (the dashed ring). The orange disk is the source and the blue shapes are its images. It is a <strong>model</strong>: one thin lens, a source at twice its distance, ordinary Euclidean distances and no cosmology.`,
      // Only the mass: the rows that print the ring's radius are what a-galaxy-ring asks the student to take.
      tool: LP(GALAXY, { rows: ['mass', 'count'] }),
    },
    {
      sid: 'predict-the-ring',
      type: 'predict',
      reveal: 'a-star-ring',
      title: 'How big is the ring of a star?',
      body: `The lens is a star of one solar mass, 4 kiloparsecs away, with the source at 8. In the instrument the source is off to one side, so there is no ring to see, and the rows that give the ring’s radius are hidden. Think about the ring the same star would make if the source were exactly behind it. Do not change the instrument yet.`,
      prompt: 'The ring’s angular radius is about&hellip;',
      options: [
        'a milliarcsecond',
        'an arcsecond',
        'a degree',
        'a microarcsecond',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'too-big',
          option: 2,
          say: 'A degree is twice the width of the Moon. One star’s mass is a tiny amount of mass, and it is thousands of parsecs away: ask whether it could turn light through an angle that large.',
        },
      ],
      hints: [
        'Compare with angles you know: the Moon is about half a degree across, and a telescope on the ground picks out detail of about an arcsecond.',
      ],
      because:
        'About a milliarcsecond. The Einstein radius of a star at kiloparsec distances is far smaller than conventional imaging, seeing-limited or with a single telescope, can resolve, which is why stars make a microlensing event instead of a visible ring; only interferometry has resolved it, splitting the two images of one event (the VLTI’s GRAVITY instrument measured an Einstein radius of 1.87 ± 0.03 milliarcseconds, Dong et al. 2019).',
      tool: LP(
        { kind: 0, logM: 0, logD: Math.log10(4), y: 1.5, size: 0.1 },
        { rows: ['mass', 'count', 'outer', 'inner'] }
      ),
    },
    {
      sid: 'a-star-ring',
      type: 'measure',
      title: 'The ring of a star',
      body: `Make the same lens: one solar mass, 4 kiloparsecs away, with the source straight behind it (offset 0). Take the Einstein radius in milliarcseconds.`,
      fields: [
        {
          id: 'theta',
          label: 'Einstein radius',
          unit: 'mas',
          want: '1.01',
          source: { tool: 'thetaMas' },
          misconceptions: [
            {
              id: 'arcsec-row',
              factor: 0.001,
              say: 'That is the radius in arcseconds. This step asks for the row in milliarcseconds, a thousand times larger.',
            },
          ],
        },
      ],
      tool: LP(
        { kind: 0, logM: 2, logD: 1.3, y: 0.5, size: 0.1 },
        { ...OWN, rows: ['mass', 'thetaMas', 'thetaArcsec', 'radius'] }
      ),
      validate: v => {
        if (!Number.isFinite(v.theta)) return null;
        if (Math.abs(v.theta - 1.01) <= 0.03) {
          return {
            level: 'ok',
            message:
              'About a milliarcsecond: at 4 kiloparsecs that is only 4 astronomical units. Conventional imaging cannot resolve the ring, so a star usually acts as a lens by changing brightness.',
          };
        }
        return {
          level: 'error',
          message:
            'Check the settings the step names, then take the reading again.',
        };
      },
    },
    {
      sid: 'a-galaxy-ring',
      type: 'measure',
      title: 'The ring of a galaxy',
      body: `Now a galaxy: <strong>10<sup>11</sup></strong> solar masses inside the ring, <strong>1 gigaparsec</strong> away, source straight behind (offset 0). Take the Einstein radius in arcseconds and its size at the lens in kiloparsecs. At a gigaparsec the true distances depend on the expansion of the universe and this instrument uses plain Euclidean ones, so the size at the lens is a rough figure.`,
      fields: [
        {
          id: 'theta',
          label: 'Einstein radius',
          unit: 'arcsec',
          want: '0.64',
          source: { tool: 'thetaArcsec' },
        },
        {
          id: 'radius',
          label: 'Radius at the lens',
          unit: 'kpc',
          want: '3.1',
          source: { tool: 'radius' },
        },
      ],
      tool: LP(
        { kind: 0, logM: 12, logD: 5, y: 0.5, size: 0.1 },
        { ...OWN, rows: ['mass', 'thetaMas', 'thetaArcsec', 'radius'] }
      ),
      validate: v => {
        if (![v.theta, v.radius].every(Number.isFinite)) return null;
        if (
          Math.abs(v.theta - 0.638) <= 0.015 &&
          Math.abs(v.radius - 3.09) <= 0.1
        ) {
          return {
            level: 'ok',
            message:
              'A ring of two thirds of an arcsecond, 3 kiloparsecs in radius (6 across) at the lens, is well within what the Hubble Space Telescope resolves. A galaxy is a hundred billion times the mass of the star, and its ring is six hundred times larger on the sky.',
          };
        }
        return {
          level: 'error',
          message:
            'Check the settings the step names, then take the reading again.',
        };
      },
    },
    {
      sid: 'weigh-the-lens',
      type: 'measure',
      title: 'Weigh a galaxy with its ring',
      body: `A ring is seen around a galaxy 1 gigaparsec away, and measures <strong>1.0 arcsecond</strong> in radius (an example for the model, not a measured lens). Change the mass until the instrument's Einstein radius is 1.0 arcsecond, keeping the distance at 1 Gpc and the offset at 0, then take the mass. The mass is inside the ring, whatever the lens is made of: stars, gas or dark matter.`,
      fields: [
        {
          id: 'mass',
          label: 'Mass inside the ring',
          unit: '10^11 solar masses',
          want: '2.46',
          source: { tool: 'mass' },
          misconceptions: [
            {
              id: 'the-radius',
              factor: 0.4,
              say: 'That is the radius of the ring in arcseconds, not the mass. Take the “Mass inside the Einstein radius” row once the ring reads 1.0 arcsecond.',
            },
            {
              id: 'in-proportion',
              factor: 0.64,
              say: 'That scales the mass in proportion to the ring. Try it in the instrument: how does the ring change when you raise the mass by a given factor?',
            },
          ],
        },
      ],
      tool: LP(GALAXY, {
        ...OWN,
        rows: ['mass', 'thetaArcsec', 'radius'],
      }),
      validate: v => {
        if (!Number.isFinite(v.mass)) return null;
        if (Math.abs(v.mass - 2.46) <= 0.3) {
          return {
            level: 'ok',
            message:
              'About 2.5 × 10¹¹ solar masses. The ring grows as the square root of the mass, so a ring 1.6 times larger (1.0 against 0.64) holds 2.5 times the mass. A ring is a scale in the sky for a mass, measured without knowing what makes it up.',
          };
        }
        return {
          level: 'error',
          message:
            'Check the settings the step names, then take the reading again.',
        };
      },
    },
    {
      sid: 'find-the-lens',
      type: 'measure',
      title: 'Which lens made these images?',
      body: `A source behind a lens shows two images, one at <strong>1.6 arcseconds</strong> from the lens and one at <strong>0.4 arcseconds</strong> on the opposite side (an example made from this instrument, not an observed lens). Which lens made them? Reproduce the two positions twice, once with a point mass and once with an isothermal sphere, in either order. You choose the mass, the distance and the source offset; the source radius does not matter. Take the three readings for each lens.`,
      fields: [
        {
          id: 'a_out',
          label: 'First lens: outer image',
          unit: 'arcsec',
          source: { tool: 'outerArcsec' },
        },
        {
          id: 'a_in',
          label: 'First lens: inner image',
          unit: 'arcsec',
          source: { tool: 'innerArcsec' },
        },
        {
          id: 'a_mu',
          label: 'First lens: total magnification',
          unit: '',
          source: { tool: 'total' },
        },
        {
          id: 'b_out',
          label: 'Second lens: outer image',
          unit: 'arcsec',
          source: { tool: 'outerArcsec' },
        },
        {
          id: 'b_in',
          label: 'Second lens: inner image',
          unit: 'arcsec',
          source: { tool: 'innerArcsec' },
        },
        {
          id: 'b_mu',
          label: 'Second lens: total magnification',
          unit: '',
          source: { tool: 'total' },
        },
      ],
      tool: LP(
        { kind: 0, logM: 11, logD: 6, y: 0.5, size: 0.1 },
        {
          ...OWN,
          rows: [
            'mass',
            'thetaArcsec',
            'outer',
            'inner',
            'outerArcsec',
            'innerArcsec',
            'muOuter',
            'muInner',
            'total',
          ],
        }
      ),
      validate: (v, _ctx, how) => {
        const all = ['a_out', 'a_in', 'a_mu', 'b_out', 'b_in', 'b_mu'];
        if (!all.every(k => Number.isFinite(v[k]))) return null;
        const sets = ['a', 'b'].map(p => ({
          out: v[`${p}_out`],
          inn: v[`${p}_in`],
          mu: v[`${p}_mu`],
          // The instrument's settings behind each reading taken from it; a typed number has none.
          states: ['out', 'in', 'mu'].flatMap(k => {
            const s = how?.[`${p}_${k}`]?.s;
            return s ? [s] : [];
          }),
        }));
        if (sets.some(s => !(s.out > 0) || !(s.inn > 0)))
          return { level: 'error', message: CHECKS.positive };
        if (sets.some(s => s.mu + ulp(s.mu) < 1))
          return { level: 'error', message: CHECKS.magnification };
        if (sets.some(s => s.states.some(x => differ(x, s.states[0]))))
          return { level: 'error', message: CHECKS.mixed };
        const kinds = sets.map(s => kindsOf(s.out, s.inn, s.mu, s.states[0]));
        const bad = kinds.findIndex(k => !k.length);
        if (bad >= 0) {
          // Typed numbers cut to two figures cannot be told from a wrong magnification: say what to do.
          const s = sets[bad];
          const two = x => {
            const k = 10 ** (1 - Math.floor(Math.log10(Math.abs(x))));
            return Math.round(x * k) / k === x;
          };
          const rounded = s.states.length < 3 && [s.out, s.inn, s.mu].some(two);
          return {
            level: 'error',
            message: rounded ? CHECKS.rounded : CHECKS.mismatch,
          };
        }
        const [ka, kb] = kinds;
        if (ka.length === 1 && kb.length === 1 && ka[0] === kb[0]) {
          return {
            level: 'error',
            message:
              ka[0] === 1
                ? 'Both sets were taken with an isothermal sphere. Take the second set with the other kind of lens, a point mass.'
                : 'Both sets were taken with a point mass. Take the second set with the other kind of lens, an isothermal sphere.',
          };
        }
        const issue = issueOf(v.a_out, v.a_in) || issueOf(v.b_out, v.b_in);
        if (issue) return { level: 'error', message: issue };
        return {
          level: 'ok',
          message:
            'Both lenses reproduce the two positions, within a tenth of each, with different masses and source offsets: compare the other numbers you took.',
        };
      },
    },
    {
      sid: 'tell-the-lenses-apart',
      type: 'question',
      kind: 'choice',
      title: 'Telling the lenses apart',
      body: `Your two lenses put the images at the same two places. Look at the other numbers you took for each: the total magnification, and, in the instrument, the magnification of each image.`,
      prompt: 'What observation could tell the two kinds of lens apart?',
      options: [
        'How bright the two images are compared with each other, which the two kinds make different',
        'Measuring the two positions more precisely',
        'The color of the images, which the lens changes',
        'None: two lenses that make the same two positions cannot be told apart',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'more-precise',
          option: 1,
          say: 'You have just matched the same two positions with two different lenses. A more precise pair would again be matched by a slightly different mass and offset for each kind, so look for something the positions do not carry.',
        },
        {
          id: 'color',
          option: 2,
          say: 'A lens bends all colors by the same amount, so the images of one source have the same color whatever the lens. Look at the magnification rows instead.',
        },
        {
          id: 'cannot',
          option: 3,
          say: 'The two lenses you set do not give the same total magnification, or the same ratio between the two images. Those are observations too.',
        },
      ],
      hints: [
        'Compare the magnification rows of your two lenses: do they agree, as the positions do?',
      ],
      because:
        'The positions can be matched by both kinds, with a different mass and a different source offset each. The brightness cannot: for a point mass the outer image is much brighter than the inner one, and for an isothermal sphere the two are closer in brightness. So the relative brightness of the two images, or their total brightness against the source seen alone, separates the two kinds, where the positions alone do not.',
      tool: LP(
        { kind: 0, logM: 11, logD: 6, y: 0.5, size: 0.1 },
        {
          rows: [
            'mass',
            'outerArcsec',
            'innerArcsec',
            'muOuter',
            'muInner',
            'total',
          ],
        }
      ),
    },
    {
      sid: 'an-isothermal-galaxy',
      type: 'measure',
      title: 'A galaxy is not a point',
      body: `A real galaxy has its mass spread out. Make a singular isothermal sphere with the same ring as the galaxy you weighed: 10<sup>11</sup> solar masses, 1 gigaparsec away, with the source half an Einstein radius off to one side (offset 0.5). Take the outer image and the total magnification. Switch the kind of lens back and forth to see how the same ring makes different images.`,
      fields: [
        {
          id: 'outer',
          label: 'Outer image',
          unit: '',
          want: '1.5',
          source: { tool: 'outer' },
        },
        {
          id: 'total',
          label: 'Total magnification',
          unit: '',
          want: '4',
          source: { tool: 'total' },
        },
      ],
      tool: LP(
        { kind: 0, logM: 11, logD: 6, y: 0.3, size: 0.1 },
        {
          ...OWN,
          rows: [
            'mass',
            'thetaArcsec',
            'outer',
            'inner',
            'muOuter',
            'muInner',
            'total',
          ],
        }
      ),
      validate: v => {
        if (![v.outer, v.total].every(Number.isFinite)) return null;
        if (Math.abs(v.outer - 1.5) <= 0.03 && Math.abs(v.total - 4) <= 0.1) {
          return {
            level: 'ok',
            message:
              'The same ring, a different galaxy, different images: 1.5 and 0.5 Einstein radii, and a total magnification of 4. For this lens the total is 2 ÷ offset. Which lens it is changes what a given picture means, so a ring alone does not say how the mass is arranged.',
          };
        }
        return {
          level: 'error',
          message:
            'Check the settings the step names, then take the reading again.',
        };
      },
    },
    {
      sid: 'why-arcs',
      type: 'question',
      kind: 'choice',
      title: 'Arcs, not rings',
      body: `The point mass is the simplest lens, and it is the one you started with. Real lensed arcs mostly come from extended lenses such as galaxies, so use the isothermal sphere of the last step. Set the offset to <strong>0.3</strong> and the source radius to <strong>0.2</strong>: the source is a disk and not a point. Compare the images with the ring you get at offset 0.`,
      prompt: 'Why are most lensed galaxies seen as arcs and not as rings?',
      options: [
        'The source is rarely exactly behind the lens, and an extended source is stretched into an arc along the ring',
        'Lenses can only make arcs',
        'Rings only form for stars, not for galaxies',
        'The ring is there, but it is too faint to see',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'only-arcs',
          option: 1,
          say: 'Set the offset to 0 in the instrument: the images join into a ring. A perfect alignment is rare but it happens.',
        },
      ],
      hints: [
        'Set the offset to 0 and then back to 0.3 and watch the blue shapes.',
      ],
      because:
        'A ring needs the source exactly behind the lens, which is rare. Off the axis the images are two separated arcs, each a stretched copy of the source, longer the larger the source and the nearer the alignment. A galaxy lens makes them in the same way as the point lens, with different magnifications.',
      tool: LP({ ...GALAXY, kind: 1, y: 0, size: 0.2 }),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `You asked how big a lens’s ring is, whether a ring can weigh a lens, and what images tell you about it. A ring has angular radius θ<sub>E</sub>: about a milliarcsecond for a star and an arcsecond for a galaxy, and its size gives the mass inside, for any lens. Off the axis the ring splits into two images, and a point mass and a spread-out galaxy can make the same two positions: the brightness of the images tells them apart. Most lensed galaxies are arcs because exact alignment is rare. A star’s ring is too small to see with ordinary imaging, but the total brightness of its images can be watched as the lens moves: the next investigation.`,
      tool: LP(GALAXY),
    },
  ],
};

export default EINSTEIN_RINGS_AND_ARCS;
