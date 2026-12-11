// =============================================================================
// Why Rings? (Prompt 204 part 2)
// -----------------------------------------------------------------------------
// Content only, no imports: the tide instruments (js/tidesWidgets.js) and the two
// scenarios declared in js/world/build.js ('Roche Pass', 'Ring Gap'). Every number
// a step states is recomputed in tests/tidesLessons.test.js from the kernel in
// js/kernels/tides/ and the committed record of the two scenarios
// (tests/fixtures/tides/display-record.json). The ring scenario's resonance and
// lane legs did not pass their committed bounds, and the lesson says what the run
// shows and no more. Every step carries a `sid`, an opaque stable id that student
// progress is keyed by: reword a step, move it, translate it, never change its sid.
// The lesson has a file of its own so that the shared satellite file stays inside
// its line ceiling.
// =============================================================================

const near = (x, target, tolerance) =>
  Number.isFinite(x) && Math.abs(x - target) <= tolerance;
// `start` is where the instrument opens when its check is somewhere else.
const RO = (values = {}, hide = [], start) => ({
  id: 'tides-roche',
  values,
  hide,
  ...(start && { start }),
});
const RS = (values = {}, hide = []) => ({
  id: 'tides-resonance',
  values,
  hide,
});
const WAS = (to, en, es) => ({ to, release: '3.1', was: { en, es } });

const WHY_RINGS = {
  id: 'why-rings',
  thumbnail: 'images/investigations/why-rings.webp',
  sizes: true,
  title: 'Why Rings?',
  subtitle:
    'Where a moon falls apart, and where a moon’s pull leaves a mark in a ring',
  duration: '15-25 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 12, section: '12.5' },
  courseLevel: 'survey',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'algebra',
  prerequisites: [],
  tags: ['solar-system'],
  lock: { placement: true, inspector: true },
  // The instruments carry the formulas, so the canvas is quiet except in the two steps that run a scenario.
  canvas: 'quiet',
  retired: {
    'a-pass-inside-the-limit': WAS(
      'a-pass-with-a-prediction',
      'Watch a clump of 60 particles pass 1.3 planet radii from a planet, and see it drawn out into a stream.',
      'Mirar cómo un cúmulo de 60 partículas pasa a 1,3 radios planetarios de un planeta y se estira en una corriente.'
    ),
    'a-ring-with-a-resonance': WAS(
      'a-ring-with-a-prediction',
      'Read what the ring scenario shows, and does not: the ring thins at the resonance and opens no gap.',
      'Leer qué muestra el escenario del anillo y qué no: el anillo se adelgaza en la resonancia y no abre ningún hueco.'
    ),
  },
  objectives: [
    'Say what the Roche limit is, and why there are two of them for one pair of bodies',
    'Find the rigid and the fluid Roche limit of a pair from their densities, and say whether a given orbit lies inside, between or outside them',
    'Find where a moon’s resonance falls in a ring, and compare it with a gap that is observed',
    'Say what the scenarios show and what they leave out',
  ],
  steps: [
    {
      sid: 'rings-and-limits',
      canvas: 'quiet',
      type: 'read',
      title: 'Why rings, and why so close?',
      body: `Every giant planet has rings, and the rings lie close to the planet, where
             the planet&rsquo;s pull on a body changes most from one side of the body to the
             other. That difference is the <strong>tide</strong>. A body held together only by
             its own gravity comes apart where the tide across it beats that gravity. This
             investigation finds where that is, and what else a ring shows.`,
      tool: RO({ system: 1 }),
    },
    {
      sid: 'sl9-limits',
      type: 'measure',
      title: 'Shoemaker-Levy 9 at Jupiter',
      body: `In July 1992 comet Shoemaker-Levy 9 passed 1.3 Jupiter radii from the
             center of Jupiter and broke into pieces. With the pair set to
             <strong>SL9, Jupiter</strong> (Shoemaker-Levy 9 and Jupiter), read the <strong>rigid limit</strong>
             and the <strong>fluid limit</strong>, in Jupiter radii (R).`,
      fields: [
        {
          id: 'rigid',
          label: 'Rigid limit (planet radii)',
          unit: '',
          want: '1.64',
        },
        {
          id: 'fluid',
          label: 'Fluid limit (planet radii)',
          unit: '',
          want: '3.18',
        },
      ],
      validate: v => {
        if (![v.rigid, v.fluid].every(Number.isFinite)) return null;
        if (near(v.rigid, 1.64, 0.03) && near(v.fluid, 3.18, 0.04)) {
          return {
            level: 'ok',
            message:
              'The rigid limit is 1.64 Jupiter radii and the fluid limit 3.18. The comet’s closest point was 1.3 Jupiter radii from the center of Jupiter. Set that beside the two limits.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose the pair “SL9, Jupiter”, then read “Rigid limit” and “Fluid limit” in planet radii (R).',
        };
      },
      // The limits are what is read; the regime row would name the comet's pass, so the instrument opens away from it.
      tool: RO({ system: 1, own: 1 }, [], { system: 1, own: 0, radii: 6 }),
    },
    {
      sid: 'phobos-predict',
      type: 'predict',
      reveal: 'phobos-where',
      title: 'Phobos and the limits',
      body: `Phobos, the larger moon of Mars, orbits 9,376 km from the center of Mars.
             Mars is 3,389.5 km in radius and Phobos is a loose rock, about half as dense
             as Mars.`,
      prompt: 'Phobos’s orbit lies&hellip;',
      options: [
        'inside the rigid limit, where it should have been torn apart',
        'between the rigid and the fluid limit',
        'outside both limits, where nothing is stretched at all',
      ],
      answer: 1,
      hints: [
        'Phobos orbits at 2.8 Mars radii. The less dense a satellite is, the farther out from its planet it comes apart.',
      ],
      because:
        'The two limits for Mars’s and Phobos’s densities are 5,466 km (rigid) and 10,585 km (fluid) from the center of Mars; Phobos at 9,376 km lies between them, so only a body held together by gravity alone would be pulled apart.',
      // The instrument opens on the pair just read: Phobos's own readout names the regime it is in.
      tool: RO({ system: 0 }, [], { system: 1, own: 0, radii: 6 }),
    },
    {
      sid: 'phobos-where',
      type: 'measure',
      title: 'Where Phobos’s orbit lies',
      body: `Set the pair to <strong>Phobos, Mars</strong> and read the two limits in
             kilometers from the center of Mars.`,
      fields: [
        { id: 'rigid', label: 'Rigid limit', unit: 'km', want: '5466' },
        { id: 'fluid', label: 'Fluid limit', unit: 'km', want: '10585' },
      ],
      validate: v => {
        if (![v.rigid, v.fluid].every(Number.isFinite)) return null;
        if (near(v.rigid, 5466, 60) && near(v.fluid, 10585, 100)) {
          return {
            level: 'ok',
            message:
              '5,466 km and 10,585 km. Phobos at 9,376 km is between them: a fluid body there would be pulled apart, and a body with any strength need not be. Phobos survives because it has strength of its own: it orbits closer to Mars than the fluid limit and farther out than the rigid limit. Its orbit is also slowly shrinking.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose the pair “Phobos, Mars” with the distance on “the real one”, then read “Rigid limit” and “Fluid limit” in kilometers.',
        };
      },
      tool: RO({ system: 0, own: 1 }),
    },
    {
      sid: 'a-pass-with-a-prediction',
      canvas: 'scene',
      type: 'predict',
      reveal: 'the-clump-after-the-pass',
      title: 'A loose clump on a close pass',
      time: { speed: 0.4, paused: true },
      setup: { scenario: 'Roche Pass', seed: 'roche-pass', paused: true },
      body: `The scene is paused. It is a scale model with Newtonian gravity and nothing else: a
             planet, and a loose clump of 60 particles that will swing past it on an orbit whose
             closest point is 1.3 planet radii from the planet&rsquo;s center. Relative to its
             planet the clump is about as dense as Shoemaker-Levy 9 was, so the tool beside the
             scene, set to <strong>SL9, Jupiter</strong>, gives its rigid and fluid limits in planet
             radii. The scene&rsquo;s lengths and its gravitational constant are its own, not the
             ones the ring scene uses later and not kilometers, so a distance here cannot be set
             beside one there.`,
      prompt: 'On this pass the clump will&hellip;',
      options: [
        'stay together: its own gravity holds it, as it holds any round clump',
        'be drawn out into a long stream of particles that stay in orbit round the planet',
        'break up into separate particles thrown off in all directions',
        'fall into the planet and vanish',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'gravity-holds-it',
          option: 0,
          say: 'A clump’s own gravity holds it only while the planet’s pull is nearly the same across it. Set the closest point, 1.3 planet radii, beside the rigid and the fluid limit in the tool.',
        },
        {
          id: 'thrown-off',
          option: 2,
          say: 'Every particle is bound to the planet and moves on nearly the same orbit. The tide stretches the clump along that orbit; it does not throw the particles out.',
        },
      ],
      hints: [
        'Set 1.3 planet radii beside the rigid and the fluid limit in the tool.',
      ],
      because:
        'A stream. In the run recorded for this investigation the clump was drawn out to about sixteen times its starting length, and the middle of it passed no farther than about 2.5 planet radii from the planet, nearer in some runs, depending on the step the engine takes. Its closest point lies inside both limits, so a clump held together only by its own gravity comes apart.',
      // The readout names the regime of the distance it is set to; it opens at a distance outside both limits, not at the pass.
      tool: RO({ system: 1, own: 1 }, [], { system: 1, own: 0, radii: 6 }),
    },
    {
      sid: 'the-clump-after-the-pass',
      type: 'question',
      kind: 'choice',
      title: 'What the pass showed',
      time: { speed: 0.4, paused: false },
      // The scene stops itself at the clump's closest point, so the shape there is what is looked at.
      pauseAt: {
        kind: 'periapsis',
        body: 'Rubble 1',
        primary: 'Planet',
        auto: true,
      },
      body: `Press <strong>Play</strong> in the timeline bar (or the space bar). The run stops by itself
             when one particle of the clump is at its closest to the planet. Look at the clump
             there, press <strong>Play</strong> again and watch it leave the planet. The clump is a softened swarm of particles, not
             a rock.`,
      prompt: 'What does this run show?',
      options: [
        'A real comet breaking up: the particles are its fragments',
        'What gravity alone does to a loose clump on a close pass; it says nothing about how strong a real comet was',
        'That anything that passes inside the rigid limit is drawn out, whatever it is made of',
        'That collisions between the particles tear the clump apart',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'real-fragments',
          option: 0,
          say: 'The clump is a softened swarm, not a rock: it is a picture of the tide, not of the comet’s fragments.',
        },
        {
          id: 'any-body',
          option: 2,
          say: 'The limits are for a body held together only by its own gravity. A solid rock has strength, and the run says nothing about that.',
        },
        {
          id: 'collisions',
          option: 3,
          say: 'The particles are far smaller than the spaces between them and do not collide here. The planet’s pull alone stretches the clump.',
        },
      ],
      because:
        'The planet pulls the near side of the clump harder than the far side, and the difference draws it out. The run shows that tide, from gravity alone, and nothing about the strength of a real comet. The orbit’s closest point is 1.3 planet radii; what the engine’s step makes of the middle of the clump is a range, between 1.3 and about 2.5 planet radii out, so the stream is what to look for and its exact figures are not.',
    },
    {
      sid: 'where-the-gap-falls',
      canvas: 'quiet',
      type: 'measure',
      title: 'Where Mimas’s 2:1 resonance falls',
      body: `The Cassini Division is a gap in Saturn&rsquo;s rings. A ring particle that goes
             round twice for every orbit of Mimas is pulled by Mimas at the same point of each
             orbit. With the moon set to <strong>Mimas</strong>, p = 2 and q = 1, read the
             <strong>radius of the 2:1 resonance</strong> in kilometers and how far it is
             from the nearest feature of the rings, in percent.`,
      fields: [
        {
          id: 'radius',
          label: 'Radius of the 2:1 resonance',
          unit: 'km',
          want: '116883',
        },
        {
          id: 'offset',
          label: 'From the nearest feature',
          unit: '%',
          want: '0.59',
        },
      ],
      validate: v => {
        if (![v.radius, v.offset].every(Number.isFinite)) return null;
        if (
          near(v.radius, 116883, 400) &&
          near(Math.abs(v.offset), 0.59, 0.1)
        ) {
          return {
            level: 'ok',
            message:
              '116,883 km, 0.59 percent inside the outer edge of the B ring, where the Cassini Division begins. A point-mass orbit does not know Saturn’s oblateness, which shifts the true radius by about as much, so the agreement is as good as the model can give.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose Mimas, p = 2 and q = 1, then read “Radius of the 2:1 resonance” and “From that feature”; the offset is a percentage, either sign.',
        };
      },
      tool: RS({ moon: 0, p: 2, q: 1 }),
    },
    {
      sid: 'a-ring-with-a-prediction',
      canvas: 'scene',
      type: 'predict',
      reveal: 'the-ring-after-the-run',
      title: 'A moon and a ring',
      time: { speed: 4, paused: true },
      setup: { scenario: 'Ring Gap', seed: 'ring-gap', paused: true },
      body: `The scene is paused. It is a scale model: a Saturn-mass planet, 200 ring particles
             and two moons, one whose 2:1 resonance falls inside the ring and a shepherd moon
             inside it. Both moons are far heavier than Mimas and Pan, so that twenty orbits can
             show something. The particles never collide. The scene&rsquo;s lengths and its
             gravitational constant are its own, not those of the pass scene and not kilometers.`,
      prompt:
        'After about twenty orbits of the resonant moon, the ring at the resonance will&hellip;',
      options: [
        'have a clear, empty gap',
        'be thinner there than on either side, with no clear gap',
        'be unchanged: a resonance does nothing to a ring',
        'be scattered, with particles thrown out of the ring',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'gap-opens',
          option: 0,
          say: 'A resonance pulls a particle at the same point of every orbit, but a gap needs more than that. In this model the particles never collide, and a real gap is made by a resonance acting on a ring that does.',
        },
        {
          id: 'nothing-happens',
          option: 2,
          say: 'The ring does respond: particles at the resonance are pulled at the same point of each orbit, and their orbits change. The change is small, not zero.',
        },
      ],
      hints: [
        'Think about a particle pulled at the same point of every orbit, and about what the particles here never do.',
      ],
      because:
        'Thinner, with no clear gap. In the run recorded for this investigation the stretch at the resonance held 19 particles where the neighbouring stretches hold 24 or 25, the same ring with no moon stayed as it was, and neither a clear gap nor a clear lane opened. The particles never collide, and a real gap is made by a resonance acting on a ring that does.',
    },
    {
      sid: 'the-ring-after-the-run',
      type: 'question',
      kind: 'choice',
      title: 'What the ring run showed',
      time: { speed: 4, paused: false },
      body: `Press <strong>Play</strong> in the timeline bar (or the space bar) and let the resonant
             moon go round about twenty times, then press <strong>Pause</strong> in the same place. The scene counts no particles, so what you have is the
             picture: look at the ring where the resonance falls, about halfway across
             the ring, and at the stretches either side. A thin stretch is
             hard to tell from an empty one by eye.`,
      prompt: 'What does this run show?',
      options: [
        'The moon cleared a gap at the resonance, as Mimas does at the Cassini Division',
        'The ring is thinner at the resonance and no clear gap has opened; the run does not reproduce the Cassini Division, and its particles never collide, which a real gap depends on',
        'The ring is unchanged, so a resonance has no effect on a ring',
        'The resonance falls in the wrong place, since no gap opened there',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'gap-cleared',
          option: 0,
          say: 'Look again at the stretch where the resonance falls: the run thins it and does not empty it, and the lane beside the shepherd moon is not clear either.',
        },
        {
          id: 'no-effect',
          option: 2,
          say: 'The ring does respond at the resonance: the stretch there holds fewer particles than the stretches either side. The change is small, not zero.',
        },
        {
          id: 'wrong-place',
          option: 3,
          say: 'Where the resonance falls is fixed by the moon’s distance alone, the formula you used in the step before. That no gap opened there says what the model leaves out, not that the place is wrong.',
        },
      ],
      because:
        'The run shows a thinning at the resonance, no clear gap and no clear lane at the shepherd moon, in a ring whose particles never collide. It does not show that a real gap cannot open, only that this model does not make one.',
    },
    {
      sid: 'what-rings-tell',
      canvas: 'quiet',
      type: 'read',
      title: 'What you worked out',
      body: `Inside the Roche limit a body held only by gravity comes apart, and the limit
             is twice as far for a body that can deform as for one that cannot. A moon&rsquo;s
             resonance falls at a radius set by its distance alone, and the 2:1 resonance of
             Mimas lies within 0.6 percent of the edge of the Cassini Division. What opens the
             gap, and how empty it is, depends on the moon&rsquo;s mass and on how the ring
             dissipates, which the instruments here leave out.`,
      tool: RS({ moon: 0, p: 2, q: 1 }),
    },
  ],
};

export default WHY_RINGS;
