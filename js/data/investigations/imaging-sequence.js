// =============================================================================
// Why We Cannot See Earth From Here, and Architectures (Prompt 230 Part A)
// -----------------------------------------------------------------------------
// Two investigations at three depths, in one module that also carries their Spanish words and their
// deeper steps: this is the one closure file the prompt adds
// (D-R10-230-05), because the shared sequence files sit at their line ceilings. The per-lesson
// path every loader builds from an id is a one-line re-export of a named export here, and the
// instructor modules read INSTRUCTOR from imaging-guides.js (moved there when this file reached its
// line ceiling, and kept out of the lesson route). No imports: every number a step states is recomputed in
// tests/imagingLessons.test.js from the instrument (js/directImagingWidgets.js over js/directImagingField.js
// and the kernel js/kernels/imaging/). Every step carries a `sid`, an opaque stable id that
// student progress is keyed by.
//
// The four instruments are teaching examples: their inner working angles and contrast floors are
// not the specifications of any real instrument, and the lessons say so. The imaged planets are
// the NASA Exoplanet Archive rows of js/data/imagedPlanets.js; the contrast of a planet that
// shines by its own heat is drawn as a blackbody at the temperature the archive tabulates, and
// no contrast number of a paper is typed. Subtraction, throughput and orbits are Part B.
// =============================================================================

const near = (x, target, tolerance) =>
  Number.isFinite(x) && Math.abs(x - target) <= tolerance;

/** The contrast panel: planet 0 Earth, 1 Jupiter, 2 young giant, 3 hot Jupiter; distance in parsecs; instrument 0 to 3; phase angle in degrees; band 0 the instrument's own wavelength, 1 ten micrometres; plot 1 shown. */
const CONTRAST = (values = {}) => ({
  id: 'imaging-contrast',
  values: {
    system: 0,
    distance: 10,
    telescope: 3,
    phase: 90,
    band: 0,
    plots: 1,
    ...values,
  },
});
/** The architectures panel: view 0 orbit against mass, 1 angle against mass; instrument 0 to 3; the distance the Solar System is seen from. */
const ARCH = (values = {}) => ({
  id: 'imaging-architectures',
  values: { view: 0, telescope: 3, distance: 10, ...values },
});

export const WHY_NOT_EARTH = {
  id: 'why-we-cannot-see-earth',
  thumbnail: 'images/investigations/why-we-cannot-see-earth.webp',
  title: 'Why We Cannot See Earth From Here',
  subtitle:
    'Two separate problems stand between a telescope and a planet, an angle and a contrast: see why a planet like Earth at ten parsecs is out of reach, and why λ/D is not a coronagraph’s inner working angle',
  duration: '6-10 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 21, section: null },
  courseLevel: 'majors',
  mathematics: 'algebra',
  prerequisites: ['transit-photometry'],
  tags: ['exoplanets', 'observing'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'the-angle': {
      to: 'separation-by-telescope',
      release: '3.1',
      was: {
        en: 'Be told that Earth is 5.3 λ/D from its star for the 6 m telescope, and choose which problem is the main obstacle: the angle, the contrast or the telescope’s size.',
        es: 'Se decía que la Tierra está a 5,3 λ/D de su estrella con el telescopio de 6 m, y había que elegir cuál es el obstáculo principal: el ángulo, el contraste o el tamaño del telescopio.',
      },
    },
    'two-numbers': {
      to: 'verdict-and-its-floor',
      release: '3.1',
      was: {
        en: 'Be told that Earth is 2.1 λ/D from its star for the 2.4 m telescope and that the example inner working angle is 3 λ/D, and choose what the panel says about the two angles.',
        es: 'Se decía que la Tierra está a 2,1 λ/D de su estrella con el telescopio de 2,4 m y que el ángulo de trabajo interno del ejemplo es 3 λ/D, y había que elegir lo que dice el panel sobre los dos ángulos.',
      },
    },
  },
  depths: ['core', 'quantitative', 'advanced'],
  objectives: [
    'Say that seeing a planet needs two things, a separation on the sky and a brightness against its star, and compute each for a planet at a distance',
    'Say what λ/D is, and that a coronagraph’s inner working angle is a separate, instrument-specific number that λ/D does not give',
    'Read a verdict of not observable with this instrument and say which of the two problems caused it',
    'Say why a young giant planet can be imaged and an Earth-like planet cannot, and what the panel assumes about each',
  ],
  steps: [
    {
      sid: 'two-problems',
      type: 'read',
      title: 'Two problems, not one',
      body: `A planet next to its star is hard to see for two different reasons. It has to be far enough from the star
             on the sky to be told apart from the star&rsquo;s light: that is an <strong>angle</strong>. And it has to
             be bright enough against the star&rsquo;s glare: that is a <strong>contrast</strong>, the planet&rsquo;s
             light divided by the star&rsquo;s.\n\nYou will predict Earth&rsquo;s angle at ten parsecs, then change one
             setting of a panel at a time, a telescope and then a wavelength, and read how the angle and the contrast
             respond. The four instruments in the panel are <strong>teaching examples</strong>: their working angles
             and contrast floors are not the specifications of any real instrument.`,
    },
    {
      sid: 'how-far-apart',
      type: 'predict',
      reveal: 'separation-by-telescope',
      title: 'How far from its star is Earth?',
      body: `An observer ten parsecs away looks at the Sun, and Earth is at its greatest separation from it, a quarter
             of an orbit from either side of the Sun. One astronomical unit seen from one parsec is one arcsecond.`,
      prompt: 'How far from the Sun, on the sky, is Earth?',
      options: [
        'About 0.0001 arcsecond',
        'About 0.1 arcsecond',
        'About 10 arcseconds',
        'About a degree',
      ],
      answer: 1,
      hints: [
        'One AU at one parsec is one arcsecond. What happens to an angle when the distance grows tenfold?',
      ],
      because:
        'About 0.1 arcsecond. One AU seen from one parsec subtends one arcsecond, by the definition of the parsec, and the angle falls in proportion to the distance, so at ten parsecs it is a tenth of an arcsecond.',
    },
    {
      sid: 'read-the-separation',
      type: 'measure',
      title: 'Earth’s separation, read from the panel',
      body: `The panel shows Earth, 10 parsecs away. Set the Phase angle to 90 degrees, Earth&rsquo;s greatest separation
             from the Sun, then take the separation from the Separation line.`,
      fields: [
        {
          id: 'arc',
          label: 'Earth’s separation from its star',
          unit: 'arcsec',
          decimals: 3,
          source: { tool: 'separation' },
        },
      ],
      validate: (v, _ctx, got = {}) => {
        if (!Number.isFinite(v.arc)) return null;
        const s = got.arc?.s;
        if (s && (s.system !== 0 || s.phase !== 90 || s.distance !== 10)) {
          return {
            level: 'warn',
            message:
              'The reading was taken with other settings. Choose Earth, 10 parsecs and a phase angle of 90 degrees, and take it again.',
          };
        }
        if (near(v.arc, 0.1, 0.005)) {
          return {
            level: 'ok',
            message:
              'About 0.100 arcsecond: one AU at ten parsecs. Your prediction is shown beside it below.',
          };
        }
        return {
          level: 'error',
          message:
            'Take the separation of Earth, at 10 parsecs and a phase angle of 90 degrees, from the Separation line.',
        };
      },
      tool: CONTRAST({ phase: 45, telescope: 0 }),
    },
    {
      sid: 'predict-the-ratio',
      type: 'predict',
      reveal: 'verdict-and-its-floor',
      title: 'A bigger telescope, the same Earth',
      body: `The telescope blurs a point of light on a scale called λ/D, the wavelength over the diameter of
             the mirror, which the panel gives in arcseconds. Earth stays 0.1 arcsecond from its star. You will change
             the telescope from a 2.4 m instrument to a 6 m instrument, both at 0.55 micrometres, and leave everything
             else alone.`,
      prompt:
        'Measured in units of λ/D, how does Earth’s separation from its star change from the 2.4 m to the 6 m telescope?',
      options: [
        'About 2.5 times more λ/D',
        'About 2.5 times fewer λ/D',
        'The same number of λ/D',
        'About 6 times more λ/D',
      ],
      answer: 0,
      hints: [
        'A bigger mirror blurs a point less. Does λ/D get larger or smaller, and what does that do to the number of them that fit in 0.1 arcsecond?',
      ],
      because:
        'About 2.5 times more λ/D. The diffraction scale falls in proportion to the diameter, 6 m over 2.4 m is 2.5, and the same 0.1 arcsecond holds that many more of them.',
      misconceptions: [
        {
          id: 'smaller-scale-fewer',
          option: 1,
          say: 'A smaller λ/D is a finer ruler: the same 0.1 arcsecond measures more of its units, not fewer.',
        },
      ],
    },
    {
      sid: 'separation-by-telescope',
      type: 'measure',
      title: 'One setting at a time: the telescope',
      body: `Keep the planet Earth, the distance 10 parsecs, the Phase angle 90 degrees and the Wavelength the
             instrument&rsquo;s own. Change only the Instrument: choose the 2.4 m, visible, and take Earth&rsquo;s
             separation in λ/D and the inner working angle from the Diffraction scale and Inner working angle
             lines. Then choose the 6 m, visible, and take both again.`,
      hints: [
        'The separation in λ/D is given in the Diffraction scale line. Take each reading after choosing the instrument, not before.',
      ],
      fields: [
        {
          id: 'k24',
          label: 'Earth’s separation, 2.4 m instrument (in λ/D)',
          unit: '',
          decimals: 1,
          source: { tool: 'scale' },
        },
        {
          id: 'iwa24',
          label: 'Inner working angle, 2.4 m instrument (in λ/D)',
          unit: '',
          decimals: 0,
          source: { tool: 'iwa' },
        },
        {
          id: 'k6',
          label: 'Earth’s separation, 6 m instrument (in λ/D)',
          unit: '',
          decimals: 1,
          source: { tool: 'scale' },
        },
        {
          id: 'iwa6',
          label: 'Inner working angle, 6 m instrument (in λ/D)',
          unit: '',
          decimals: 0,
          source: { tool: 'iwa' },
        },
        {
          id: 'ratio',
          label: 'The 6 m separation over the 2.4 m separation',
          unit: '',
          decimals: 1,
          compute: v => v.k6 / v.k24,
        },
      ],
      validate: (v, _ctx, got = {}) => {
        if (![v.k24, v.k6, v.iwa24, v.iwa6].every(Number.isFinite)) return null;
        const at = (id, key) => got[id]?.s?.[key];
        const wrong = (id, tel) =>
          Number.isFinite(at(id, 'telescope')) &&
          (at(id, 'telescope') !== tel ||
            at(id, 'band') !== 0 ||
            at(id, 'system') !== 0 ||
            at(id, 'phase') !== 90 ||
            at(id, 'distance') !== 10);
        if (wrong('k24', 1) || wrong('iwa24', 1)) {
          return {
            level: 'warn',
            message:
              'A 2.4 m reading was taken with another instrument or setting. Choose the 2.4 m, visible, keep the other settings as they were, and take it again.',
          };
        }
        if (wrong('k6', 3) || wrong('iwa6', 3)) {
          return {
            level: 'warn',
            message:
              'A 6 m reading was taken with another instrument or setting. Choose the 6 m, visible, keep the other settings as they were, and take it again.',
          };
        }
        if (v.k24 > v.k6) {
          return {
            level: 'error',
            message:
              'The 6 m reading should be the larger one. Check which instrument was chosen when each was taken.',
          };
        }
        if (
          near(v.k24, 2.1, 0.15) &&
          near(v.k6, 5.3, 0.15) &&
          near(v.iwa24, 3, 0.01) &&
          near(v.iwa6, 3, 0.01)
        ) {
          return {
            level: 'ok',
            message:
              'The same 0.1 arcsecond is more of the 6 m telescope’s smaller λ/D. The inner working angle did not move: it belongs to the instrument, not to λ/D.',
          };
        }
        return {
          level: 'error',
          message:
            'Take the separation in λ/D from the Diffraction scale line and the inner working angle from its own line, once for each instrument.',
        };
      },
      evidence: [{ step: 'read-the-separation', field: 'arc' }],
      tool: CONTRAST({ telescope: 0 }),
    },
    {
      sid: 'verdict-and-its-floor',
      type: 'question',
      kind: 'choice',
      title: 'Two angles, kept apart',
      body: `The inner working angle and the contrast floor of each instrument are chosen for this teaching panel, not
             cited from any mission, so the verdict the panel prints follows from them. Set the Instrument to the
             2.4 m, visible, and read the verdict line with your two readings beside it.`,
      prompt:
        'What does the panel say, and which of your readings accounts for it?',
      options: [
        'Observable: Earth is farther from its star than λ/D, the telescope’s limit',
        'Not observable with this instrument: Earth is inside its inner working angle, which belongs to the instrument and is a separate number from λ/D',
        'Not observable: the telescope is smaller than the diffraction limit',
        'The panel cannot say',
      ],
      answer: 1,
      hints: [
        'Compare your 2.4 m separation with your 2.4 m inner working angle, both in λ/D.',
      ],
      because:
        'Not observable with this instrument. λ/D is the diffraction scale of the telescope. A coronagraph’s inner working angle is where that instrument’s suppression of the star’s light starts to work: it is set by the mask and the wavefront control, it differs between instruments, and it is stated for the instrument rather than derived from λ/D. Earth’s separation is below the example’s inner working angle for the 2.4 m, and above it for the 6 m.',
      misconceptions: [
        {
          id: 'iwa-is-diffraction',
          option: 0,
          say: 'λ/D is the scale on which a telescope blurs a point of light. A coronagraph removes starlight inside its own inner working angle, which is a different quantity: it is usually a few times λ/D, and the number belongs to the instrument.',
        },
      ],
      evidence: [
        { step: 'separation-by-telescope', field: 'k24' },
        { step: 'separation-by-telescope', field: 'k6' },
      ],
      tool: CONTRAST(),
    },
    {
      sid: 'predict-the-band',
      type: 'predict',
      reveal: 'the-infrared',
      title: 'Change the wavelength, keep the telescope',
      body: `Earth also shines by its own heat, and a planet at about 254 kelvin radiates most near 11 micrometres.
             You will keep the 6 m telescope and move the Wavelength from the instrument&rsquo;s own 0.55 micrometres
             to 10 micrometres, changing nothing else.`,
      prompt:
        'Which describes what happens to Earth’s separation in λ/D (the angle) and to how faint it is against its star (the contrast)?',
      options: [
        'Both problems get easier',
        'The angle gets worse and the contrast gets easier',
        'The angle gets easier and the contrast gets worse',
        'Neither changes',
      ],
      answer: 1,
      hints: [
        'The blur scale λ/D grows with the wavelength. And a planet’s own heat peaks at a long wavelength, not at the star’s visible peak.',
      ],
      because:
        'The angle gets worse and the contrast gets easier. The diffraction scale grows in proportion to the wavelength, so Earth covers fewer of them, while at 10 micrometres the planet’s own heat is bright against the star, which is much fainter there.',
    },
    {
      sid: 'the-infrared',
      type: 'question',
      kind: 'choice',
      title: 'Go to the infrared',
      body: `Set the Instrument to the 6 m, visible, and set the Wavelength to 10 micrometres. Read the separation in
             λ/D and the contrast line, and look at the plot, where the thermal curve and the reflected one are drawn.`,
      prompt: 'What does moving from 0.55 to 10 micrometres do?',
      options: [
        'It makes both problems easier',
        'It eases the contrast to about twelve million times fainter, and makes the angle worse: λ/D grows to 0.34 arcsecond and Earth is 0.3 λ/D from its star',
        'It changes neither',
        'It makes the contrast worse and the angle better',
      ],
      answer: 1,
      hints: [
        'Read both lines again at 10 micrometres: the contrast, and the separation in λ/D.',
      ],
      because:
        'It trades one problem for the other. At 10 micrometres the planet’s own heat makes it only about twelve million times fainter than its star instead of eight and a half billion, but λ/D is 18 times larger, 0.34 arcsecond, so Earth sits at 0.3 λ/D, well inside any working angle. Choosing a wavelength is choosing which problem to have.',
      tool: CONTRAST({ telescope: 1 }),
    },
    {
      sid: 'what-it-would-take',
      type: 'read',
      title: 'What it would take',
      body: `Of the four examples only the 6 m visible-light instrument sees Earth at all, and that is true by
             construction: its contrast floor of 10⁻¹⁰ was chosen just below Earth&rsquo;s own 1.2 × 10⁻¹⁰, so the
             verdict follows from the floor. It is a thought experiment about what a telescope would have to do, not
             a statement about any mission. For the 6 m telescope the angle is not the obstacle (Earth is 5.3 λ/D out)
             and the contrast is: about 1.2 × 10⁻¹⁰ of the star&rsquo;s light. Seeing an Earth-like planet needs both
             a working angle under 0.1 arcsecond at a given wavelength and a suppression of the star&rsquo;s light that
             reaches the planet&rsquo;s contrast.\n\nThe panel does not model the suppression itself: no coronagraph,
             no speckle noise, no exposure time. What it states is a necessary condition. You have now answered the
             question this investigation began with: two separate problems, and changing a telescope or a wavelength moves them
             in opposite directions.`,
      tool: CONTRAST(),
    },
  ],
};

export const WHY_NOT_EARTH_DEEPER = {
  id: 'why-we-cannot-see-earth',
  steps: [
    {
      sid: 'read-the-contrast',
      decides:
        'which settings to put the panel in (the planet, the phase angle and the instrument) before taking the reflected contrast, so that the reading is Earth’s at quadrature',
      after: 'the-infrared',
      depth: 'quantitative',
      type: 'measure',
      title: 'Earth’s contrast',
      body: `Set the Planet to Earth, the Phase angle to 90 degrees and the Instrument to the 6 m, visible. Then take
             the reflected contrast from the Contrast line: the reflected light as a fraction of the star&rsquo;s,
             here as a multiple of 10⁻¹⁰.`,
      fields: [
        {
          id: 'a',
          label: 'Reflected contrast, in units of 10⁻¹⁰',
          unit: '',
          want: '1.18',
          source: { tool: 'contrast' },
        },
      ],
      validate: (v, _ctx, got = {}) => {
        if (!Number.isFinite(v.a)) return null;
        const s = got.a?.s;
        if (s && (s.system !== 0 || s.phase !== 90 || s.telescope !== 3)) {
          return {
            level: 'warn',
            message:
              'The reading was taken with other settings. Choose Earth, a phase angle of 90 degrees and the 6 m, visible, instrument, and take it again.',
          };
        }
        if (near(v.a, 1.18, 0.05)) {
          return {
            level: 'ok',
            message:
              'About 1.2 × 10⁻¹⁰. It is the geometric albedo times the square of the planet’s radius over its orbit, times the phase function: 0.2 × (6378 km over 1 AU)² × 0.32 at 90 degrees.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose Earth, 10 parsecs, a phase angle of 90 degrees and the 6 m instrument, and read the reflected value in the contrast line: 1.18 × 10⁻¹⁰.',
        };
      },
      tool: CONTRAST({ phase: 45, telescope: 0 }),
    },
    {
      sid: 'phase-trade',
      decides:
        'which phase angles to compare, and where along the sweep to look when both the separation and the brightness matter',
      after: 'read-the-contrast',
      depth: 'quantitative',
      type: 'question',
      kind: 'choice',
      title: 'The best phase is not the best place',
      body: `Sweep the Phase angle from 0 to 180 degrees in its steps, changing nothing else, and at each step note the
             Separation and the reflected value in the Contrast line. Decide where along the sweep you would want to
             look, then say what you found.`,
      prompt:
        'Where is Earth brightest, and where is it farthest from its star?',
      options: [
        'Brightest and farthest at the same phase angle',
        'Brightest at phase angle 0, where it is behind its star and the separation is zero; farthest at 90 degrees, where it is about 3.1 times fainter',
        'Brightest at 90 degrees and farthest at 0',
        'Neither depends on the phase angle',
      ],
      answer: 1,
      hints: [
        'Read the separation and the reflected contrast at 0 and at 90 degrees.',
      ],
      because:
        'Brightest at phase angle 0, farthest at 90 degrees. At phase angle 0 the planet is fully lit and 3.7 × 10⁻¹⁰ of the star’s light, but it is behind the star and its separation is zero; at 90 degrees it is as far from the star as it gets, 0.100 arcsecond, and the Lambert phase function has fallen to 1/π, so it is about 3.1 times fainter. An observer takes a compromise between the two.',
      tool: CONTRAST({ phase: 135 }),
    },
    {
      sid: 'young-giant-angle',
      decides:
        'which planet and which instrument to choose, and so which separation in diffraction scales to read',
      after: 'phase-trade',
      depth: 'quantitative',
      type: 'measure',
      title: 'A planet that can be seen',
      body: `Choose the young giant, 10 parsecs, a phase angle of 90 degrees and the 8 m near-infrared instrument. The
             young giant is a stand-in 30 AU from a cool star. Read how many diffraction scales λ/D it is from its
             star.`,
      fields: [
        {
          id: 'a',
          label: 'Separation in λ/D',
          unit: '',
          want: '70.5',
        },
      ],
      validate: v => {
        if (!Number.isFinite(v.a)) return null;
        if (near(v.a, 70.5, 1)) {
          return {
            level: 'ok',
            message:
              'About 70 λ/D: 3.0 arcseconds on the sky over λ/D of 0.043 arcsecond. At that distance from its star even a modest working angle leaves it outside, and at 1.65 micrometres its own heat puts it at about 7 × 10⁻⁴ of the star’s light.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose the young giant, 10 parsecs, 90 degrees and the 8 m near-infrared instrument and read the separation in λ/D in the diffraction-scale line: 70.5.',
        };
      },
      tool: CONTRAST({ system: 2, telescope: 2 }),
    },
    {
      sid: 'own-heat',
      decides:
        'which of the panel’s assumptions about the giant’s temperature to name, and what to say a blackbody leaves out',
      after: 'young-giant-angle',
      depth: 'advanced',
      type: 'question',
      kind: 'short',
      title: 'Its own heat',
      body: `Read the temperature line for the young giant. Starlight alone would heat it to only 25 kelvin, because it
             is 30 AU from a cool star, but the panel draws it at 1500 kelvin, the temperature stated for it. The
             contrast is a blackbody at that temperature.`,
      prompt:
        'Say why a young giant can be imaged while an Earth-like planet cannot, say what the panel assumes about the giant’s temperature, and say what a blackbody at 1500 kelvin leaves out.',
      rubric:
        'Credit for saying that the giant is bright because it radiates its own stored heat (about 1500 K against 25 K from starlight) so its contrast, about 10⁻⁶ to 10⁻³ depending on wavelength, is far larger than the reflected 10⁻¹⁰ of an Earth, and that at 30 AU it is also far from its star in angle; for saying that the panel takes the temperature as stated and draws a blackbody, not a computed spectrum; and for naming something a blackbody leaves out (molecular absorption bands, clouds, the evolution of the temperature with age, a temperature that is not one number). Do not mark the length.',
      rubricCriteria: [
        {
          name: 'Explains the giant against Earth',
          kind: 'correctness',
          levels: [
            {
              label: 'Full',
              points: 2,
              text: 'Says the giant shines by its own heat, which makes its contrast millions of times larger than Earth’s reflected light, and that its wide orbit helps in angle.',
            },
            {
              label: 'Not yet',
              points: 0,
              text: 'Says it is bigger or closer, or gives no reason.',
            },
          ],
        },
        {
          name: 'States the assumption',
          kind: 'reasoning',
          levels: [
            {
              label: 'Full',
              points: 2,
              text: 'Says the temperature is stated, not derived from starlight, and the contrast is a blackbody at it.',
            },
            {
              label: 'Not yet',
              points: 0,
              text: 'Treats the 1500 K as computed, or does not mention it.',
            },
          ],
        },
        {
          name: 'Names what a blackbody leaves out',
          kind: 'uncertainty',
          levels: [
            {
              label: 'Full',
              points: 1,
              text: 'Names one of absorption bands, clouds, the planet’s age and cooling, or a temperature that varies.',
            },
            {
              label: 'Not yet',
              points: 0,
              text: 'Names nothing.',
            },
          ],
        },
      ],
      tool: CONTRAST({ system: 2, telescope: 2 }),
    },
  ],
};

export const ARCHITECTURES = {
  id: 'architectures',
  thumbnail: 'images/investigations/architectures.webp',
  title: 'Architectures',
  subtitle:
    'The planets we have imaged and the planets of the Solar System on one log diagram: see what direct imaging can find, and why that is not a picture of the planets that exist',
  duration: '6-10 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 21, section: null },
  courseLevel: 'majors',
  mathematics: 'algebra',
  prerequisites: ['why-we-cannot-see-earth'],
  tags: ['exoplanets', 'observing'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'the-median-planet': {
      to: 'read-the-median-planet',
      release: '3.1',
      was: {
        en: 'Read the line on the imaged planets and choose which median planet it describes: about 170 AU out and about 12 Jupiter masses.',
        es: 'Leer la línea de los planetas con imagen directa y elegir qué planeta mediano describe: a unos 170 UA y con unas 12 masas de Júpiter.',
      },
    },
    'median-orbit-and-mass': {
      to: null,
      release: '3.1',
      was: {
        en: 'Read the medians of the imaged planets that have an axis and a mass: the semi-major axis in AU and the mass in Jupiter masses. The reading now comes at the start, where it meets the prediction.',
        es: 'Leer las medianas de los planetas con imagen directa que tienen semieje y masa: el semieje mayor en UA y la masa en masas de Júpiter. La lectura ahora llega al principio, donde se encuentra con la predicción.',
      },
    },
  },
  depths: ['core', 'quantitative', 'advanced'],
  objectives: [
    'Read a log-log diagram of semi-major axis against mass and place the Solar System’s planets and the imaged planets on it',
    'Say what the imaged planets have in common and why the sample is selected by what an instrument can see',
    'Compute from a panel how many planets lie outside an example instrument’s inner working angle',
    'Say what the diagram does not show about the planets that exist, and name what a population claim would need',
  ],
  steps: [
    {
      sid: 'where-do-they-sit',
      type: 'predict',
      reveal: 'why-so-wide',
      title: 'Where will they sit?',
      body: `Planets that have been photographed directly, rather than inferred from a star&rsquo;s wobble or dimming,
             are listed in the NASA Exoplanet Archive. You will compare them with our own system on a diagram of
             how far each orbits and how massive it is, and then ask what that comparison can and cannot say about
             the planets that exist.\n\nThe Solar System&rsquo;s planets run from Mercury, a few tenths of an
             astronomical unit from the Sun, to Neptune at 30 AU, and from Earth, at about a third of a percent of a
             Jupiter mass, to Jupiter itself. No diagram is on screen yet.`,
      prompt: 'Compared with them, where do most of the imaged planets sit?',
      options: [
        'Close in, like Mercury and Venus',
        'Among the Solar System’s planets, between Earth and Jupiter',
        'Mostly farther out than Neptune and heavier than Jupiter',
        'Mostly lighter than Earth',
      ],
      answer: 2,
      hints: [
        'Think about what a telescope can separate from a star’s glare, and what is bright enough to see.',
      ],
      because:
        'Mostly farther out than Neptune and heavier than Jupiter: 70 of the 94 imaged planets with an axis and a mass lie beyond Neptune’s 30 AU, and 93 are heavier than Jupiter. They sit up and to the right of the Solar System.',
    },
    {
      sid: 'two-kinds-of-system',
      type: 'read',
      title: 'Us and the imaged planets',
      body: `The diagram puts the eight planets of the Solar System and the planets of the NASA Exoplanet Archive that
             were found by direct imaging on one log scale: how far each orbits, and how massive it is. A log scale
             gives the same room to a factor of ten wherever it is, so Mercury and a planet at 500 AU can share the
             page.\n\nThe imaged planets are listed as the archive has them: a distance from the Sun, a semi-major
             axis and, for most, a mass. The line on the imaged planets gives the median of each.`,
      tool: ARCH(),
    },
    {
      sid: 'read-the-median-planet',
      type: 'measure',
      prepared: true,
      title: 'The typical imaged planet',
      body: `This step is a reading of a prepared table: the medians of the imaged planets do not change with any
             control, so nothing here is for you to set. Take the median semi-major axis and the median mass from the
             lines on the imaged planets, so that your prediction can sit beside them in the next step.`,
      fields: [
        {
          id: 'axis',
          label: 'Median semi-major axis of the imaged planets',
          unit: 'AU',
          decimals: 0,
          source: { tool: 'imagedAxis' },
        },
        {
          id: 'mass',
          label: 'Median mass of the imaged planets',
          unit: 'M_Jup',
          decimals: 1,
          source: { tool: 'imagedMass' },
        },
      ],
      validate: v => {
        if (![v.axis, v.mass].every(Number.isFinite)) return null;
        if (near(v.axis, 170, 3) && near(v.mass, 12.3, 0.3)) {
          return {
            level: 'ok',
            message:
              'About 170 AU and 12 Jupiter masses: a planet far wider than Neptune and more massive than Jupiter, near the boundary between planets and brown dwarfs. Nothing like it is in the Solar System. Your prediction is shown beside it below.',
          };
        }
        return {
          level: 'error',
          message:
            'Take the median semi-major axis and the median mass from the line on the imaged planets.',
        };
      },
      tool: ARCH(),
    },
    {
      sid: 'why-so-wide',
      type: 'question',
      kind: 'choice',
      title: 'Why are they all wide and heavy?',
      body: `Set the Plot to angle and mass. The green line is the example instrument&rsquo;s inner working angle.
             The imaged planets are placed at the angle their axis and their distance give.`,
      prompt:
        'Why does the imaged sample look so different from the Solar System?',
      options: [
        'Planets form that way around other stars',
        'The sample is selected by what an instrument can see: a planet has to be far enough from its star and bright enough, which favors wide, massive, young planets',
        'The Solar System’s planets are not planets',
        'The archive lists only unusual stars',
      ],
      answer: 1,
      hints: [
        'Which two things must a planet satisfy to be imaged? The panel names them in Why We Cannot See Earth From Here.',
      ],
      because:
        'The sample is selected by what an instrument can see. A planet has to be outside the working angle and above the contrast floor, which favors planets that are far from their star and that shine brightly by their own heat: massive and young. The imaged planets are the ones that can be imaged. They say little about the planets that exist.',
      misconceptions: [
        {
          id: 'sample-is-population',
          option: 0,
          say: 'A sample is what a method finds. A method that can only find wide, massive planets finds only those, whatever else is there. To say how common planets like Jupiter or Earth are, a survey must count the stars it searched and the planets it could have found.',
        },
      ],
      evidence: [
        { step: 'read-the-median-planet', field: 'axis' },
        { step: 'read-the-median-planet', field: 'mass' },
      ],
      tool: ARCH(),
    },
    {
      sid: 'our-system-from-afar',
      type: 'question',
      kind: 'choice',
      title: 'Our system, seen from ten parsecs',
      body: `Set the Instrument to the 2.4 m visible-light example, with the Plot on angle and mass, seen from 10
             parsecs. Its inner working angle is 0.142 arcsecond. The panel says how many of the Solar System&rsquo;s
             planets lie outside it. Separation is all it judges here, not contrast.`,
      prompt: 'How many of the eight planets lie outside the working angle?',
      options: ['All eight', 'Five of the eight', 'Two of the eight', 'None'],
      answer: 1,
      hints: [
        'Read the last line of the panel: the example working angle and the count.',
      ],
      because:
        'Five of the eight. Mercury, Venus and Earth are at 0.039, 0.072 and 0.100 arcsecond, inside 0.142; Mars and the four giants are outside. Even with an angle that large, the three inner planets could not be separated from the star, and contrast has not been judged yet.',
      tool: ARCH(),
    },
    {
      sid: 'what-the-diagram-says',
      type: 'read',
      title: 'What the diagram says',
      body: `The imaged planets are wide, massive and young, because those are the ones a telescope can pick out of
             the star&rsquo;s glare. The Solar System is not unusual for being different from them; they are different
             because of how they were found. A statement about how common planets are needs a survey that counts the
             stars it searched and the planets it could have seen, with a rate and its uncertainty.\n\nThe next
             investigations take the planets one method at a time. This one drew the planets of one method.`,
      tool: ARCH({ view: 1 }),
    },
  ],
};

export const ARCHITECTURES_DEEPER = {
  id: 'architectures',
  steps: [
    {
      sid: 'count-the-seen',
      decides:
        'which instrument and which plot to set, and so which working angle the count is made against',
      after: 'our-system-from-afar',
      depth: 'quantitative',
      type: 'measure',
      title: 'How many are outside?',
      body: `Choose the angle-and-mass plot and the 0.25 m visible-light example. Its inner working angle is 1.36
             arcseconds. Read how many of the imaged planets with a distance lie outside it.`,
      fields: [
        {
          id: 'a',
          label: 'Imaged planets outside the working angle',
          unit: '',
          want: '49',
          source: { tool: 'window' },
        },
      ],
      validate: (v, _ctx, got = {}) => {
        if (!Number.isFinite(v.a)) return null;
        const s = got.a?.s;
        if (s && (s.telescope !== 0 || s.view !== 1)) {
          return {
            level: 'warn',
            message:
              'The reading was taken with other settings. Choose the angle-and-mass plot and the 0.25 m instrument, and take it again.',
          };
        }
        if (near(v.a, 49, 0.5)) {
          return {
            level: 'ok',
            message:
              '49 of 88 with a distance. A small telescope with a wide working angle sees only the widest half of them, and only 2 of the 8 Solar System planets at 10 parsecs.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose the 0.25 m visible-light instrument and read the last line: 49 of the 88 imaged planets with a distance lie outside 1.36 arcseconds.',
        };
      },
      tool: ARCH({ view: 1, telescope: 3 }),
    },
    {
      sid: 'is-ours-unusual',
      decides:
        'which part of the claim to test against the angle plot at ten parsecs, and which numbers a survey would have to report',
      after: 'count-the-seen',
      depth: 'advanced',
      type: 'question',
      kind: 'short',
      title: 'Is the Solar System unusual?',
      body: `Someone reads the diagram and says: the Solar System has no planet at 170 AU and 12 Jupiter masses, so it is
             unusual. Read the source line: the table is the archive&rsquo;s list of planets found by imaging, with the
             per-planet references not retrieved.`,
      prompt:
        'Say what the claim assumes, say why the diagram cannot support it, and say what a survey would have to report before it could.',
      rubric:
        'Credit for saying that the claim treats the imaged sample as a sample of all planetary systems when it is selected by what the instruments could see (outside a working angle, above a contrast floor, young and massive); for noting that the same instruments could not have imaged a planet of the Solar System, which is what the angle plot at 10 parsecs shows; and for saying that a population claim needs the number of stars searched, the planets that could have been found, the detection probability across orbit and mass, and a rate with its uncertainty. Do not mark the length.',
      rubricCriteria: [
        {
          name: 'Identifies the selection',
          kind: 'correctness',
          levels: [
            {
              label: 'Full',
              points: 2,
              text: 'Says the imaged sample is selected by angle, contrast and youth, and that the Solar System’s planets would not be imaged by the same instruments.',
            },
            {
              label: 'Not yet',
              points: 0,
              text: 'Accepts the sample as typical, or says it is wrong without a reason.',
            },
          ],
        },
        {
          name: 'Uses the panel',
          kind: 'reasoning',
          levels: [
            {
              label: 'Full',
              points: 2,
              text: 'Cites the angle at which the Solar System’s planets lie at ten parsecs or the count outside a working angle.',
            },
            {
              label: 'Not yet',
              points: 0,
              text: 'Makes the argument without a number from the panel.',
            },
          ],
        },
        {
          name: 'Says what a survey needs',
          kind: 'uncertainty',
          levels: [
            {
              label: 'Full',
              points: 1,
              text: 'Names the stars searched, the detection probability and a rate with its uncertainty.',
            },
            {
              label: 'Not yet',
              points: 0,
              text: 'Names none of them.',
            },
          ],
        },
      ],
      tool: ARCH({ view: 1 }),
    },
  ],
};

// ---- Spanish ----------------------------------------------------------------------------------

/** The Spanish shadow of why-we-cannot-see-earth: the core steps in order, nothing else (the loaders align by index). */
export const WHY_NOT_EARTH_ES = {
  title: 'Por qué no podemos ver la Tierra desde aquí',
  subtitle:
    'Dos problemas distintos separan a un telescopio de un planeta, un ángulo y un contraste: mira por qué un planeta como la Tierra a diez pársecs está fuera de alcance, y por qué λ/D no es el ángulo de trabajo interno de un coronógrafo',
  objectives: [
    'Decir que ver un planeta exige dos cosas, una separación en el cielo y un brillo frente a su estrella, y calcular cada una para un planeta a cierta distancia',
    'Decir qué es λ/D, y que el ángulo de trabajo interno de un coronógrafo es un número aparte, propio del instrumento, que λ/D no da',
    'Leer un veredicto de no observable con este instrumento y decir cuál de los dos problemas lo causó',
    'Decir por qué un gigante joven se puede fotografiar y un planeta como la Tierra no, y qué supone el panel de cada uno',
  ],
  steps: [
    {
      title: 'Dos problemas, no uno',
      body: 'Un planeta junto a su estrella es difícil de ver por dos razones distintas. Tiene que estar lo bastante lejos de la estrella en el cielo para distinguirse de su luz: eso es un <strong>ángulo</strong>. Y tiene que ser lo bastante brillante frente al resplandor de la estrella: eso es un <strong>contraste</strong>, la luz del planeta dividida entre la de la estrella.\n\nPredecirás el ángulo de la Tierra a diez pársecs, y luego cambiarás un ajuste del panel cada vez, primero un telescopio y después una longitud de onda, y leerás cómo responden el ángulo y el contraste. Los cuatro instrumentos del panel son <strong>ejemplos didácticos</strong>: sus ángulos de trabajo y sus pisos de contraste no son las especificaciones de ningún instrumento real.',
    },
    {
      title: '¿A qué distancia de su estrella está la Tierra?',
      body: 'Un observador a diez pársecs mira al Sol, y la Tierra está en su mayor separación de él, un cuarto de órbita a cada lado del Sol. Una unidad astronómica vista desde un pársec es un segundo de arco.',
      prompt: '¿A qué distancia del Sol, en el cielo, está la Tierra?',
      options: [
        'Unos 0,0001 segundos de arco',
        'Unos 0,1 segundos de arco',
        'Unos 10 segundos de arco',
        'Aproximadamente un grado',
      ],
      hints: [
        'Una UA a un pársec es un segundo de arco. ¿Qué le pasa a un ángulo cuando la distancia se multiplica por diez?',
      ],
      because:
        'Unos 0,1 segundos de arco. Una UA vista desde un pársec subtiende un segundo de arco, por la definición del pársec, y el ángulo cae en proporción a la distancia, así que a diez pársecs es una décima de segundo de arco.',
    },
    {
      title: 'La separación de la Tierra, leída en el panel',
      body: 'El panel muestra a la Tierra, a 10 pársecs. Pon el Ángulo de fase en 90 grados, la mayor separación de la Tierra respecto del Sol, y toma la separación de la línea Separación.',
      fields: [{ label: 'Separación de la Tierra respecto de su estrella' }],
    },
    {
      title: 'Un telescopio mayor, la misma Tierra',
      body: 'El telescopio difumina un punto de luz en una escala llamada λ/D, la longitud de onda dividida entre el diámetro del espejo, que el panel da en segundos de arco. La Tierra sigue a 0,1 segundos de arco de su estrella. Cambiarás el telescopio de un instrumento de 2,4 m a uno de 6 m, ambos a 0,55 micrómetros, y dejarás todo lo demás igual.',
      prompt:
        'Medida en unidades de λ/D, ¿cómo cambia la separación de la Tierra respecto de su estrella del telescopio de 2,4 m al de 6 m?',
      options: [
        'Unas 2,5 veces más λ/D',
        'Unas 2,5 veces menos λ/D',
        'El mismo número de λ/D',
        'Unas 6 veces más λ/D',
      ],
      hints: [
        'Un espejo mayor difumina menos un punto. ¿λ/D se hace mayor o menor, y qué efecto tiene eso en cuántas caben en 0,1 segundos de arco?',
      ],
      because:
        'Unas 2,5 veces más λ/D. La escala de difracción cae en proporción al diámetro, 6 m entre 2,4 m es 2,5, y los mismos 0,1 segundos de arco contienen tantas más.',
      misconceptions: [
        {
          say: 'Un λ/D menor es una regla más fina: los mismos 0,1 segundos de arco miden más de sus unidades, no menos.',
        },
      ],
    },
    {
      title: 'Un ajuste cada vez: el telescopio',
      body: 'Mantén el planeta Tierra, la distancia en 10 pársecs, el Ángulo de fase en 90 grados y la Longitud de onda la del instrumento. Cambia solo el Instrumento: elige el de 2,4 m, visible, y toma la separación de la Tierra en λ/D y el ángulo de trabajo interno de las líneas Escala de difracción y Ángulo de trabajo interno. Luego elige el de 6 m, visible, y toma otra vez las dos.',
      hints: [
        'La separación en λ/D la da la línea Escala de difracción. Toma cada lectura después de elegir el instrumento, no antes.',
      ],
      fields: [
        { label: 'Separación de la Tierra, instrumento de 2,4 m (en λ/D)' },
        { label: 'Ángulo de trabajo interno, instrumento de 2,4 m (en λ/D)' },
        { label: 'Separación de la Tierra, instrumento de 6 m (en λ/D)' },
        { label: 'Ángulo de trabajo interno, instrumento de 6 m (en λ/D)' },
        { label: 'La separación con 6 m entre la separación con 2,4 m' },
      ],
    },
    {
      title: 'Dos ángulos, por separado',
      body: 'El ángulo de trabajo interno y el piso de contraste de cada instrumento se eligen para este panel didáctico, no se citan de ninguna misión, así que el veredicto que imprime el panel se sigue de ellos. Pon el Instrumento en el de 2,4 m, visible, y lee la línea del veredicto con tus dos lecturas al lado.',
      prompt: '¿Qué dice el panel, y cuál de tus lecturas lo explica?',
      options: [
        'Observable: la Tierra está más lejos de su estrella que λ/D, el límite del telescopio',
        'No observable con este instrumento: la Tierra está dentro de su ángulo de trabajo interno, que es del instrumento y un número aparte de λ/D',
        'No observable: el telescopio es menor que el límite de difracción',
        'El panel no puede decirlo',
      ],
      hints: [
        'Compara tu separación con 2,4 m con tu ángulo de trabajo interno con 2,4 m, ambos en λ/D.',
      ],
      because:
        'No observable con este instrumento. λ/D es la escala de difracción del telescopio. El ángulo de trabajo interno de un coronógrafo es donde la supresión de la luz de la estrella de ese instrumento empieza a funcionar: lo fijan la máscara y el control del frente de onda, difiere entre instrumentos y se declara para el instrumento en lugar de derivarse de λ/D. La separación de la Tierra queda por debajo del ángulo de trabajo interno del ejemplo con 2,4 m, y por encima con 6 m.',
      misconceptions: [
        {
          say: 'λ/D es la escala en la que un telescopio difumina un punto de luz. Un coronógrafo elimina luz estelar dentro de su propio ángulo de trabajo interno, que es otra cantidad: suele ser unas veces λ/D, y el número es del instrumento.',
        },
      ],
    },
    {
      title: 'Cambia la longitud de onda, conserva el telescopio',
      body: 'La Tierra también brilla con su propio calor, y un planeta a unos 254 kelvin irradia más cerca de 11 micrómetros. Conservarás el telescopio de 6 m y moverás la Longitud de onda de los 0,55 micrómetros del instrumento a 10 micrómetros, sin cambiar nada más.',
      prompt:
        '¿Qué describe lo que pasa con la separación de la Tierra en λ/D (el ángulo) y con lo débil que es frente a su estrella (el contraste)?',
      options: [
        'Los dos problemas se hacen más fáciles',
        'El ángulo empeora y el contraste mejora',
        'El ángulo mejora y el contraste empeora',
        'Ninguno cambia',
      ],
      hints: [
        'La escala de difuminado λ/D crece con la longitud de onda. Y el calor propio de un planeta alcanza su máximo en una longitud de onda larga, no en el máximo visible de la estrella.',
      ],
      because:
        'El ángulo empeora y el contraste mejora. La escala de difracción crece en proporción a la longitud de onda, así que la Tierra abarca menos de ellas, mientras que a 10 micrómetros el calor propio del planeta es brillante frente a la estrella, que allí es mucho más débil.',
    },
    {
      title: 'Pasemos al infrarrojo',
      body: 'Pon el Instrumento en el de 6 m, visible, y la Longitud de onda en 10 micrómetros. Lee la separación en λ/D y la línea de contraste, y mira el gráfico, donde se dibujan la curva térmica y la reflejada.',
      prompt: '¿Qué hace pasar de 0,55 a 10 micrómetros?',
      options: [
        'Hace más fáciles los dos problemas',
        'Alivia el contraste a unos doce millones de veces más débil, y empeora el ángulo: λ/D crece a 0,34 segundos de arco y la Tierra está a 0,3 λ/D de su estrella',
        'No cambia ninguno',
        'Empeora el contraste y mejora el ángulo',
      ],
      hints: [
        'Lee otra vez las dos líneas a 10 micrómetros: el contraste, y la separación en λ/D.',
      ],
      because:
        'Cambia un problema por el otro. A 10 micrómetros el calor propio del planeta lo hace solo unos doce millones de veces más débil que su estrella en lugar de unos 8500 millones, pero λ/D es 18 veces mayor, 0,34 segundos de arco, así que la Tierra queda a 0,3 λ/D, muy dentro de cualquier ángulo de trabajo. Elegir una longitud de onda es elegir qué problema tener.',
    },
    {
      title: 'Lo que haría falta',
      body: 'De los cuatro ejemplos solo el instrumento de 6 m en luz visible ve la Tierra, y eso es cierto por construcción: su piso de contraste de 10⁻¹⁰ se eligió justo por debajo de los 1,2 × 10⁻¹⁰ de la Tierra, así que el veredicto se sigue del piso. Es un experimento mental sobre lo que tendría que hacer un telescopio, no una afirmación sobre ninguna misión. Con el telescopio de 6 m el ángulo no es el obstáculo (la Tierra está a 5,3 λ/D) y el contraste sí: unos 1,2 × 10⁻¹⁰ de la luz de la estrella. Ver un planeta como la Tierra exige un ángulo de trabajo menor de 0,1 segundos de arco a cierta longitud de onda y una supresión de la luz de la estrella que llegue al contraste del planeta.\n\nEl panel no modela la supresión en sí: ni coronógrafo, ni ruido de motas, ni tiempo de exposición. Lo que enuncia es una condición necesaria. Ya has respondido la pregunta con la que empezó esta investigación: dos problemas distintos, y cambiar un telescopio o una longitud de onda los mueve en direcciones opuestas.',
    },
  ],
};

export const WHY_NOT_EARTH_DEEPER_ES = {
  steps: [
    {
      decides:
        'qué ajustes poner en el panel (el planeta, el ángulo de fase y el instrumento) antes de tomar el contraste reflejado, de modo que la lectura sea la de la Tierra en cuadratura',
      title: 'El contraste de la Tierra',
      body: 'Pon el Planeta en la Tierra, el Ángulo de fase en 90 grados y el Instrumento en el de 6 m, visible. Luego toma el contraste reflejado de la línea Contraste: la luz reflejada como fracción de la de la estrella, aquí como múltiplo de 10⁻¹⁰.',
      fields: [{ label: 'Contraste reflejado, en unidades de 10⁻¹⁰' }],
    },
    {
      decides:
        'qué ángulos de fase comparar, y dónde mirar a lo largo del recorrido cuando importan a la vez la separación y el brillo',
      title: 'La mejor fase no es el mejor lugar',
      body: 'Recorre el Ángulo de fase de 0 a 180 grados en sus pasos, sin cambiar nada más, y en cada paso anota la Separación y el valor reflejado de la línea Contraste. Decide dónde a lo largo del recorrido querrías mirar, y di qué encontraste.',
      prompt:
        '¿Dónde es más brillante la Tierra, y dónde está más lejos de su estrella?',
      options: [
        'Más brillante y más lejos con el mismo ángulo de fase',
        'Más brillante con ángulo de fase 0, donde está detrás de su estrella y la separación es cero; más lejos a 90 grados, donde es unas 3,1 veces más débil',
        'Más brillante a 90 grados y más lejos a 0',
        'Ninguna depende del ángulo de fase',
      ],
      hints: ['Lee la separación y el contraste reflejado a 0 y a 90 grados.'],
      because:
        'Más brillante con ángulo de fase 0, más lejos a 90 grados. Con ángulo de fase 0 el planeta está totalmente iluminado y es 3,7 × 10⁻¹⁰ de la luz de la estrella, pero está detrás de la estrella y su separación es cero; a 90 grados está tan lejos de la estrella como puede estar, 0,100 segundos de arco, y la función de fase de Lambert ha caído a 1/π, así que es unas 3,1 veces más débil. Un observador toma un compromiso entre ambos.',
    },
    {
      decides:
        'qué planeta y qué instrumento elegir, y por tanto qué separación en escalas de difracción leer',
      title: 'Un planeta que se puede ver',
      body: 'Elige el gigante joven, 10 pársecs, un ángulo de fase de 90 grados y el instrumento de 8 m en infrarrojo cercano. El gigante joven es un sustituto a 30 UA de una estrella fría. Lee a cuántas escalas de difracción λ/D está de su estrella.',
      fields: [{ label: 'Separación en λ/D' }],
    },
    {
      decides:
        'cuáles de los supuestos del panel sobre la temperatura del gigante nombrar, y qué decir que deja fuera un cuerpo negro',
      title: 'Su propio calor',
      body: 'Lee la línea de temperatura del gigante joven. La luz de la estrella sola lo calentaría solo a 25 kelvin, porque está a 30 UA de una estrella fría, pero el panel lo dibuja a 1500 kelvin, la temperatura indicada para él. El contraste es un cuerpo negro a esa temperatura.',
      prompt:
        'Di por qué un gigante joven se puede fotografiar y un planeta como la Tierra no, di qué supone el panel sobre la temperatura del gigante y di qué deja fuera un cuerpo negro a 1500 kelvin.',
      rubric:
        'Crédito por decir que el gigante es brillante porque irradia su calor almacenado (unos 1500 K frente a 25 K de la luz estelar), así que su contraste, de unos 10⁻⁶ a 10⁻³ según la longitud de onda, es mucho mayor que los 10⁻¹⁰ reflejados de una Tierra, y que a 30 UA además está lejos de su estrella en ángulo; por decir que el panel toma la temperatura como indicada y dibuja un cuerpo negro, no un espectro calculado; y por nombrar algo que un cuerpo negro deja fuera (bandas de absorción molecular, nubes, la evolución de la temperatura con la edad, una temperatura que no es un solo número). No califiques la longitud.',
      rubricCriteria: [
        {
          name: 'Explica el gigante frente a la Tierra',
          levels: [
            {
              label: 'Completo',
              text: 'Dice que el gigante brilla con su propio calor, lo que hace su contraste millones de veces mayor que la luz reflejada de la Tierra, y que su órbita amplia ayuda en el ángulo.',
            },
            {
              label: 'Aún no',
              text: 'Dice que es mayor o más cercano, o no da ninguna razón.',
            },
          ],
        },
        {
          name: 'Declara el supuesto',
          levels: [
            {
              label: 'Completo',
              text: 'Dice que la temperatura es indicada, no derivada de la luz de la estrella, y que el contraste es un cuerpo negro a ella.',
            },
            {
              label: 'Aún no',
              text: 'Trata los 1500 K como calculados, o no los menciona.',
            },
          ],
        },
        {
          name: 'Nombra lo que deja fuera un cuerpo negro',
          levels: [
            {
              label: 'Completo',
              text: 'Nombra una entre bandas de absorción, nubes, la edad y el enfriamiento del planeta, o una temperatura que varía.',
            },
            { label: 'Aún no', text: 'No nombra nada.' },
          ],
        },
      ],
    },
  ],
};

export const ARCHITECTURES_ES = {
  title: 'Arquitecturas',
  subtitle:
    'Los planetas con imagen directa y los planetas del sistema solar en un diagrama logarítmico: mira qué puede encontrar la imagen directa, y por qué eso no es un retrato de los planetas que existen',
  objectives: [
    'Leer un diagrama logarítmico de semieje mayor contra masa y colocar en él los planetas del sistema solar y los planetas con imagen directa',
    'Decir qué tienen en común los planetas con imagen directa y por qué la muestra está seleccionada por lo que un instrumento puede ver',
    'Calcular con un panel cuántos planetas quedan fuera del ángulo de trabajo interno de un instrumento de ejemplo',
    'Decir qué no muestra el diagrama sobre los planetas que existen, y nombrar lo que haría falta para una afirmación sobre poblaciones',
  ],
  steps: [
    {
      title: '¿Dónde se colocarán?',
      body: 'Los planetas fotografiados directamente, en lugar de inferidos por el bamboleo o el oscurecimiento de una estrella, están en el Archivo de Exoplanetas de la NASA. Los compararás con nuestro propio sistema en un diagrama de a qué distancia orbita cada uno y cuánta masa tiene, y luego preguntarás qué puede decir y qué no puede decir esa comparación sobre los planetas que existen.\n\nLos planetas del sistema solar van de Mercurio, a unas décimas de unidad astronómica del Sol, a Neptuno a 30 UA, y de la Tierra, con cerca de un tercio de uno por ciento de la masa de Júpiter, a Júpiter mismo. Todavía no hay ningún diagrama en pantalla.',
      prompt:
        'Comparados con ellos, ¿dónde se colocan la mayoría de los planetas con imagen directa?',
      options: [
        'Cerca, como Mercurio y Venus',
        'Entre los planetas del sistema solar, entre la Tierra y Júpiter',
        'En su mayoría más lejos que Neptuno y más pesados que Júpiter',
        'En su mayoría más ligeros que la Tierra',
      ],
      hints: [
        'Piensa en lo que un telescopio puede separar del resplandor de una estrella, y en lo que es lo bastante brillante para verse.',
      ],
      because:
        'En su mayoría más lejos que Neptuno y más pesados que Júpiter: 70 de los 94 planetas con imagen directa que tienen semieje y masa están más allá de los 30 UA de Neptuno, y 93 son más pesados que Júpiter. Quedan arriba y a la derecha del sistema solar.',
    },
    {
      title: 'Nosotros y los planetas con imagen directa',
      body: 'El diagrama pone los ocho planetas del sistema solar y los planetas del Archivo de Exoplanetas de la NASA que se hallaron por imagen directa en una escala logarítmica: a qué distancia orbita cada uno y cuánta masa tiene. Una escala logarítmica da el mismo espacio a un factor de diez donde sea, así que Mercurio y un planeta a 500 UA pueden compartir la página.\n\nLos planetas con imagen directa se listan como los tiene el archivo: una distancia al Sol, un semieje mayor y, para la mayoría, una masa. La línea de los planetas con imagen directa da la mediana de cada uno.',
    },
    {
      title: 'El planeta típico con imagen directa',
      body: 'Este paso es una lectura, tomada del panel con su fuente anotada, para que tu predicción quede al lado. Toma el semieje mayor mediano y la masa mediana de los planetas con imagen directa de la línea de los planetas con imagen directa.',
      fields: [
        { label: 'Semieje mayor mediano de los planetas con imagen directa' },
        { label: 'Masa mediana de los planetas con imagen directa' },
      ],
    },
    {
      title: '¿Por qué todos son lejanos y pesados?',
      body: 'Pon el Gráfico en ángulo y masa. La línea verde es el ángulo de trabajo interno del instrumento de ejemplo. Los planetas con imagen directa se colocan en el ángulo que dan su semieje y su distancia.',
      prompt:
        '¿Por qué la muestra con imagen directa es tan distinta del sistema solar?',
      options: [
        'Los planetas se forman así alrededor de otras estrellas',
        'La muestra está seleccionada por lo que un instrumento puede ver: un planeta tiene que estar lo bastante lejos de su estrella y ser lo bastante brillante, lo que favorece planetas lejanos, masivos y jóvenes',
        'Los planetas del sistema solar no son planetas',
        'El archivo lista solo estrellas poco comunes',
      ],
      hints: [
        '¿Qué dos cosas debe cumplir un planeta para fotografiarse? El panel las nombra en Por qué no podemos ver la Tierra desde aquí.',
      ],
      because:
        'La muestra está seleccionada por lo que un instrumento puede ver. Un planeta tiene que estar fuera del ángulo de trabajo y por encima del piso de contraste, lo que favorece planetas lejanos de su estrella y que brillan con su propio calor: masivos y jóvenes. Los planetas con imagen directa son los que se pueden fotografiar. Dicen poco sobre los planetas que existen.',
      misconceptions: [
        {
          say: 'Una muestra es lo que encuentra un método. Un método que solo puede hallar planetas lejanos y masivos solo halla esos, haya lo que haya. Para decir cuán comunes son planetas como Júpiter o la Tierra, un sondeo debe contar las estrellas que buscó y los planetas que podría haber hallado.',
        },
      ],
    },
    {
      title: 'Nuestro sistema, visto desde diez pársecs',
      body: 'Pon el Instrumento en el ejemplo de 2,4 m en luz visible, con el Gráfico en ángulo y masa, visto desde 10 pársecs. Su ángulo de trabajo interno es 0,142 segundos de arco. El panel dice cuántos de los planetas del sistema solar quedan fuera. Aquí solo juzga la separación, no el contraste.',
      prompt:
        '¿Cuántos de los ocho planetas quedan fuera del ángulo de trabajo?',
      options: ['Los ocho', 'Cinco de los ocho', 'Dos de los ocho', 'Ninguno'],
      hints: [
        'Lee la última línea del panel: el ángulo de trabajo de ejemplo y la cuenta.',
      ],
      because:
        'Cinco de los ocho. Mercurio, Venus y la Tierra están a 0,039, 0,072 y 0,100 segundos de arco, dentro de 0,142; Marte y los cuatro gigantes están fuera. Incluso con un ángulo tan grande, los tres planetas interiores no podrían separarse de la estrella, y el contraste aún no se ha juzgado.',
    },
    {
      title: 'Lo que dice el diagrama',
      body: 'Los planetas con imagen directa son lejanos, masivos y jóvenes, porque esos son los que un telescopio puede distinguir del resplandor de la estrella. El sistema solar no es raro por ser distinto de ellos; ellos son distintos por cómo se hallaron. Una afirmación sobre cuán comunes son los planetas necesita un sondeo que cuente las estrellas que buscó y los planetas que podría haber visto, con una tasa y su incertidumbre.\n\nLas próximas investigaciones toman los planetas de un método a la vez. Esta dibujó los planetas de un método.',
    },
  ],
};

export const ARCHITECTURES_DEEPER_ES = {
  steps: [
    {
      decides:
        'qué instrumento y qué gráfico poner, y por tanto frente a qué ángulo de trabajo se hace la cuenta',
      title: '¿Cuántos quedan fuera?',
      body: 'Elige el gráfico de ángulo y masa y el ejemplo de 0,25 m en luz visible. Su ángulo de trabajo interno es 1,36 segundos de arco. Lee cuántos de los planetas con imagen directa que tienen distancia quedan fuera.',
      fields: [
        { label: 'Planetas con imagen directa fuera del ángulo de trabajo' },
      ],
    },
    {
      decides:
        'qué parte de la afirmación contrastar con el gráfico de ángulo a diez pársecs, y qué números tendría que informar un sondeo',
      title: '¿Es raro el sistema solar?',
      body: 'Alguien lee el diagrama y dice: el sistema solar no tiene ningún planeta a 170 UA y 12 masas de Júpiter, así que es raro. Lee la línea de la fuente: la tabla es la lista del archivo de planetas hallados por imagen directa, sin las referencias de cada planeta.',
      prompt:
        'Di qué supone la afirmación, di por qué el diagrama no puede sostenerla y di qué tendría que informar un sondeo antes de poder hacerlo.',
      rubric:
        'Crédito por decir que la afirmación trata la muestra con imagen directa como una muestra de todos los sistemas planetarios cuando está seleccionada por lo que los instrumentos podían ver (fuera de un ángulo de trabajo, por encima de un piso de contraste, jóvenes y masivos); por señalar que los mismos instrumentos no habrían podido fotografiar un planeta del sistema solar, que es lo que muestra el gráfico de ángulo a 10 pársecs; y por decir que una afirmación sobre poblaciones necesita el número de estrellas buscadas, los planetas que podrían haberse hallado, la probabilidad de detección según órbita y masa, y una tasa con su incertidumbre. No califiques la longitud.',
      rubricCriteria: [
        {
          name: 'Identifica la selección',
          levels: [
            {
              label: 'Completo',
              text: 'Dice que la muestra con imagen directa está seleccionada por ángulo, contraste y juventud, y que los planetas del sistema solar no se fotografiarían con los mismos instrumentos.',
            },
            {
              label: 'Aún no',
              text: 'Acepta la muestra como típica, o dice que está mal sin una razón.',
            },
          ],
        },
        {
          name: 'Usa el panel',
          levels: [
            {
              label: 'Completo',
              text: 'Cita el ángulo al que están los planetas del sistema solar a diez pársecs o la cuenta fuera de un ángulo de trabajo.',
            },
            {
              label: 'Aún no',
              text: 'Hace el argumento sin un número del panel.',
            },
          ],
        },
        {
          name: 'Dice qué necesita un sondeo',
          levels: [
            {
              label: 'Completo',
              text: 'Nombra las estrellas buscadas, la probabilidad de detección y una tasa con su incertidumbre.',
            },
            { label: 'Aún no', text: 'No nombra ninguna.' },
          ],
        },
      ],
    },
  ],
};

/** The Spanish shadows by lesson id (what instructorLocale.js spreads). */
export const SHADOWS = {
  'why-we-cannot-see-earth': WHY_NOT_EARTH_ES,
  architectures: ARCHITECTURES_ES,
};

/** The deeper steps by lesson id (what js/investigations/depth*.js read). */
export const DEPTH = {
  'why-we-cannot-see-earth': WHY_NOT_EARTH_DEEPER,
  architectures: ARCHITECTURES_DEEPER,
};
export const DEPTH_ES = {
  'why-we-cannot-see-earth': WHY_NOT_EARTH_DEEPER_ES,
  architectures: ARCHITECTURES_DEEPER_ES,
};

/** The lessons, in catalog order (what js/data/investigations.js spreads). */
export default [WHY_NOT_EARTH, ARCHITECTURES];
