// =============================================================================
// Getting There From Here
// -----------------------------------------------------------------------------
// A Hohmann transfer, planned by hand and then flown, in eighteen screens.
//
// The lesson exists because the answer is counter-intuitive twice over. To go
// somewhere further out you speed up, and the speeding up happens where you
// are rather than where you are going. And having arrived, you have to speed
// up again or you fall straight back - which is the half everybody forgets,
// and the half that decides whether a spacecraft stays where it was sent.
//
// It is set in the Orbital Transfer Lab because a Hohmann transfer only has an
// exact answer between circular coplanar orbits about a single dominant mass.
// That scenario is one star, one spacecraft, one station, and nothing else, so
// the number a student works out with a pencil is the number the engine
// produces - to a part in a thousand, checked in e2e/maneuver.spec.js. Run the
// same lesson in the Solar System and the arithmetic would still be right and
// the measurement would not match it, which teaches the wrong thing at the
// point where a student is least able to tell which half is wrong.
//
// Numbers in this file were measured through the engine, not derived and
// hoped for. The inner orbit is 1 AU at 29.787 km/s - Earth's actual orbital
// speed, which is not a coincidence but is a nice check on the unit scale.
// =============================================================================

/** One star, one spacecraft on a circular orbit, one station further out. */
const LAB = {
  scenario: 'Orbital Transfer Lab',
  seed: 'transfer',
  paused: false,
  // The lesson's pacing is its own: the scenario opens at 5 (revision 2), the
  // lesson was written for 60, one transfer in about half a second of play.
  settings: { sim_speed: 60 },
};

/**
 * The three bodies a transfer is flown between, bound by exact name.
 *
 * A burn is planned on the spacecraft and judged by whether it arrives at the
 * station. Both are named here, so selecting the thing a burn will be applied
 * to is a chip rather than a hunt for the right dot.
 */
const TRANSFER = {
  sun: { name: 'Sol' },
  spacecraft: { name: 'Spacecraft' },
  station: { name: 'Target Station' },
};

/**
 * Where the spacecraft is and how fast, against where it is trying to get to.
 *
 * A burn is judged by an arrival, and until now the two numbers that decide
 * that - the height the arc reaches and the speed there - had to be read off
 * the inspector while the thing was moving. This reports them beside the
 * station's own orbit, so "did the burn work" is a comparison a reader can
 * make rather than a claim the lesson makes for them.
 */
const transferRows = ctx => {
  const craft = ctx.role('spacecraft');
  const station = ctx.role('station');
  if (!craft) return [{ label: 'Spacecraft', value: 'not on the canvas' }];
  const el = ctx.elements(craft);
  const target = station ? ctx.elements(station) : null;
  const rows = [
    {
      label: 'Spacecraft, distance from the star',
      value: ctx.distance(el?.r ?? NaN),
    },
    { label: 'Its speed now', value: ctx.speed(el?.v ?? NaN) },
  ];
  if (el?.bound) {
    rows.push(
      { label: 'Top of its current arc', value: ctx.distance(el.apoapsis) },
      { label: 'Bottom of it', value: ctx.distance(el.periapsis) }
    );
  }
  if (target) {
    rows.push({
      label: 'The station orbits at',
      value: ctx.distance(target.r),
      emphasis: true,
    });
  }
  return rows;
};

const WAS = (to, en, es) => ({ to, release: '3.1', was: { en, es } });

const HOHMANN_TRANSFER = {
  id: 'hohmann-transfer',
  thumbnail: 'images/scenarios/orbital-transfer-lab.webp',
  title: 'Getting There From Here',
  subtitle: 'Two burns, a long coast, and the arithmetic that decides both',
  duration: '25-30 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 3, section: '3.5' },
  courseLevel: 'majors',
  mathematics: 'algebra',
  prerequisites: ['orbital-energy'],
  // Subject tags, for the browser's filters. A fixed vocabulary
  // shared across the catalog rather than free text, so a filter can offer
  // the whole set without a second list to keep in step.
  tags: ['spaceflight', 'orbits'],
  lock: { placement: true },
  // The two calculations that were given their speeds are now worked from the
  // student's own readings; the answers they ask for have not changed, but the
  // evidence behind them has.
  retired: {
    'second-burn-size': WAS(
      'second-burn-from-readings',
      'Work out the second burn from two speeds the screen gave: the circular speed of the station’s orbit and the speed the spacecraft arrives with.',
      'Calcular el segundo impulso a partir de dos velocidades que daba la pantalla: la velocidad circular de la órbita de la estación y la velocidad con que llega la nave.'
    ),
    'total-cost': WAS(
      'what-the-transfer-cost',
      'Add the two burns to get the total Δv of the transfer.',
      'Sumar los dos impulsos para obtener la Δv total de la transferencia.'
    ),
  },
  objectives: [
    'Predict which way a burn moves an orbit, and where the change appears',
    'Distinguish a radial burn from a transverse one by what each conserves',
    'Compute both burns of a Hohmann transfer from the vis-viva equation',
    'Compute the transfer time as half the period of the transfer ellipse',
    'Explain why the second burn is necessary and what happens without it',
    'State the conditions under which the closed-form answer is the right one',
  ],
  steps: [
    // --- Part 1: what a burn does ---------------------------------------------
    {
      sid: 'the-problem',
      bind: TRANSFER,
      type: 'read',
      title: 'A spacecraft, a station, and no fuel to waste',
      time: { speed: 60, paused: true },
      setup: LAB,
      body: `A spacecraft is on a circular orbit one astronomical unit from a
             sunlike star, going round once a year at just under thirty
             kilometers a second. A station sits on another circular orbit two
             and a half times further out, in the same plane, going round every
             four years.
             \n\nYou have to get from one to the other, and the fuel you have is
             the fuel you brought. The question is not <em>can</em> you — it is
             what is the cheapest way, and how long does it take.
             \n\nNothing else is in this system. No other planets, no belt, no
             moon. That is deliberate, and by the end of the investigation you will
             know exactly which of your answers depended on it.`,
      tip: 'Select the Spacecraft and look at the inspector: the ▲ button beside the pin opens the maneuver planner.',
    },
    {
      sid: 'predict-point-at-it',
      bind: TRANSFER,
      type: 'predict',
      reveal: 'measure-the-orbits',
      title: 'Point at it and push?',
      body: `The station is directly outward from the star, further out than you
             are. The obvious thing is to point away from the star and push.
             \n\nCommit to an answer before trying it.`,
      prompt: 'Pushing straight outward, away from the star, would…',
      options: [
        'move the spacecraft steadily outward until it reaches the station',
        'raise the far side of the orbit and leave the near side where it is',
        'make the orbit lopsided without making it bigger by much',
        'do nothing, because thrust away from the star cannot change an orbit',
      ],
      answer: 2,
      misconceptions: [
        {
          id: 'aimAtTheTarget',
          option: 0,
          say: 'Pointing at the target is the instinct, but an orbit is not a straight line to a place. A push straight away from the star leaves the sideways motion as it was, and the sideways motion is what holds the orbit up.',
        },
      ],
      because:
        'It makes the orbit lopsided without making it much bigger. A radial push exerts no torque about the star, so the angular momentum is unchanged — but it does add energy, and where an orbit turns around depends on both. At fixed angular momentum, adding energy raises the far side and lowers the near side by almost as much: you get eccentricity rather than size. A transverse push of the same size raises the far side far more, because it adds energy along the direction you are already moving, which is where a given Δv buys the most of it, and it raises the angular momentum at the same time. Beware the shortcut that angular momentum alone decides how far out an orbit reaches — a radial burn does raise the apoapsis, just inefficiently, and it leaves the angular momentum exactly where it was.',
    },
    {
      sid: 'try-radial',
      bind: TRANSFER,
      type: 'explore',
      title: 'Try it',
      body: `Open the maneuver planner on the <strong>Spacecraft</strong> and
             put a radial Δv of <strong>0.5</strong> into the box. Do not apply
             it yet — read the preview.
             \n\nThe periapsis falls, the apoapsis rises, and the specific
             angular momentum does not move at all. That last row is the whole
             answer to the last screen.`,
      checklist: [
        'Enter a radial Δv of 0.5 and read the preview table',
        'Check that the specific angular momentum is unchanged',
        'Set it back to 0 without applying',
      ],
      tip: 'The planner previews without changing anything. Nothing happens to the world until you press Apply burn.',
    },
    {
      sid: 'transverse-is-the-lever',
      bind: TRANSFER,
      type: 'read',
      title: 'The lever is sideways',
      body: `A <strong>transverse</strong> burn — along the direction of travel,
             perpendicular to the line from the star — is the one that changes
             the size of the orbit. Both kinds of burn add energy, and the size
             of an orbit is set by its energy alone; what makes the transverse
             one the lever is that it spends the Δv along the direction you are
             already moving, which is where it buys the most energy, and that it
             raises the angular momentum at the same time so the extra energy
             goes into a rounder, larger orbit rather than into eccentricity.
             \n\nWhich part of the orbit changes is the thing to watch for when
             you make the first burn: compare the planner's table before and
             after, and see where the change appears.`,
    },
    {
      sid: 'measure-the-orbits',
      bind: TRANSFER,
      type: 'measure',
      title: 'Measure what you are starting with',
      body: `Select the <strong>Spacecraft</strong>, then the
             <strong>Target Station</strong>, and read their orbital speeds
             from the inspector.`,
      fields: [
        { id: 'v1', label: 'Spacecraft speed', unit: 'km/s' },
        { id: 'v2', label: 'Station speed', unit: 'km/s' },
      ],
      tip: 'The inspector reports speed in km/s when the unit toggle is set to physical units.',
    },
    {
      sid: 'why-slower-further-out',
      bind: TRANSFER,
      type: 'question',
      kind: 'choice',
      title: 'The station is slower',
      body: `The spacecraft, closer in, is moving at about 29.8 km/s. The
             station, two and a half times further out, is moving at about
             18.8 km/s.`,
      prompt: 'The body further from the star moves more slowly because…',
      options: [
        'it has further to travel, so it takes longer',
        'gravity is weaker there, so a slower speed is enough to stay in orbit',
        'it started more slowly and nothing has changed it',
        'it is losing energy to the star',
      ],
      answer: 1,
      because:
        'Circular orbital speed is sqrt(GM/r): it falls as the radius grows. Weaker gravity needs less centripetal acceleration to balance it, and less acceleration at a larger radius means a slower speed. The further orbit is slower *and* longer, which is why its period grows faster than its radius.',
    },

    // --- Part 2: the first burn ------------------------------------------------
    {
      sid: 'the-transfer-ellipse',
      bind: TRANSFER,
      type: 'read',
      title: 'The cheapest path is an ellipse that touches both',
      body: `Here is the idea, and it is due to Walter Hohmann, who published it
             in 1925 — a decade before anybody had a rocket that could leave the
             ground.
             \n\nBurn once, here, to put yourself on an <strong>ellipse</strong>
             whose closest point is your current orbit and whose furthest point
             just touches the station's orbit. Coast to the far end. Burn again
             to circularize.
             \n\nTwo burns, one coast. For orbits that are not too far apart it
             is the cheapest transfer there is, and the reason is that every
             other route spends fuel changing something that did not need
             changing.`,
    },
    {
      sid: 'transfer-semi-major',
      bind: TRANSFER,
      type: 'question',
      kind: 'numeric',
      title: 'How big is that ellipse?',
      body: `The semi-major axis of an ellipse is half the longest distance
             across it. This ellipse reaches from 1 AU on one side of the star
             to 2.5 AU on the other.`,
      prompt: 'The semi-major axis of the transfer ellipse, in AU',
      answer: 1.75,
      unit: 'AU',
      tolerance: 0.02,
      expect: {
        dimension: 'length',
        unit: 'AU',
        accept: ['au', 'km'],
      },
      hints: [
        'The longest distance across the ellipse runs from one orbit, through the star, to the other.',
        'That distance is 1 AU + 2.5 AU. The semi-major axis is half of it.',
      ],
      worked:
        'The major axis spans r₁ + r₂ = 1 + 2.5 = 3.5 AU, so a = 3.5 / 2 = 1.75 AU.',
      feedback: {
        close:
          'Close. Add the two distances at the ends of the ellipse and halve the sum.',
        'wrong-unit': 'That looks like kilometers. The question wants AU.',
        'wrong-order-of-magnitude':
          'A power of ten out; both ends of the ellipse are within a few AU of the star.',
        off: 'The long axis runs from one orbit, through the star, to the other. The semi-major axis is half of it.',
      },
    },
    {
      sid: 'vis-viva-departure',
      bind: TRANSFER,
      type: 'question',
      kind: 'numeric',
      title: 'How fast do you have to be going?',
      body: `The vis-viva equation gives the speed anywhere on any orbit:
             \n\n<strong>v² = GM (2/r − 1/a)</strong>
             \n\nOn this transfer ellipse, at the moment of departure, r is 1 AU
             and a is 1.75 AU. A circular orbit at 1 AU here runs at
             <strong>29.787 km/s</strong>, which is the same equation with
             a = r.`,
      prompt: 'Your speed at the start of the transfer ellipse, in km/s',
      answer: 35.6,
      unit: 'km/s',
      tolerance: 0.4,
      expect: {
        dimension: 'speed',
        unit: 'km/s',
        accept: ['km/s', 'm/s'],
      },
      hints: [
        'You can work in units of the circular speed: v/v_circ = sqrt(2 − r/a).',
        'With r = 1 and a = 1.75, that ratio is sqrt(2 − 0.5714) = sqrt(1.4286) = 1.1952.',
      ],
      worked:
        'v = v_circ × sqrt(2 − r/a) = 29.787 × sqrt(2 − 1/1.75) = 29.787 × 1.1952 = 35.60 km/s.',
      feedback: {
        close:
          'Close. Check the square root, and which distance is r (where you are now) and which is a (the ellipse’s semi-major axis).',
        'wrong-order-of-magnitude':
          'A power of ten out: km/s and m/s differ by a thousand.',
        off: 'Check which distance goes where: r is where you are now, a is the transfer ellipse’s semi-major axis.',
      },
    },
    {
      sid: 'first-burn-size',
      bind: TRANSFER,
      type: 'question',
      kind: 'numeric',
      title: 'So how big is the first burn?',
      body: `You are going 29.787 km/s and you need to be going 35.60 km/s, in
             the same direction.`,
      prompt: 'The first burn, in km/s',
      answer: 5.815,
      unit: 'km/s',
      tolerance: 0.15,
      expect: {
        dimension: 'speed',
        unit: 'km/s',
        accept: ['km/s', 'm/s'],
      },
      hints: [
        'Both speeds are in the same direction, so this is a subtraction rather than anything vectorial.',
      ],
      worked: 'Δv₁ = 35.60 − 29.787 = 5.81 km/s.',
      feedback: {
        close:
          'Close. The burn is a difference of two speeds in the same direction; check the subtraction.',
        'wrong-sign':
          'The burn speeds you up, so it is a positive change: take the later speed minus the earlier one.',
        'wrong-order-of-magnitude':
          'A power of ten out; compare it with the speeds you were given.',
        off: 'Subtract the circular speed you start with from the speed the transfer needs, both in km/s.',
      },
    },
    {
      sid: 'apply-the-first-burn',
      bind: TRANSFER,
      // "Put your answer into the transverse box" - the answer worked out
      // there.
      requires: ['first-burn-size'],
      type: 'explore',
      title: 'Make it',
      body: `In the planner, set the radial Δv back to <strong>0</strong> and
             put your own answer from the last calculation into the
             <strong>transverse</strong> box. The planner works in simulation
             units, not km/s: one simulation velocity unit is 6.661 km/s, and
             a hundred simulation length units are one astronomical unit. Convert
             your answer before you type it.
             \n\nRead the preview before you press anything. The table gives the
             apoapsis the orbit would have after the burn. Decide for yourself
             when it matches the station's orbit, which you saw when you
             measured the station, and press <strong>Apply burn</strong> only when
             it does. A burn that does not match sends the spacecraft to the
             wrong height, and you will see it in the trail.`,
      checklist: [
        'Set radial back to 0 and convert your first burn into simulation units',
        'Read the previewed apoapsis, convert it to AU and compare it with the station’s orbit',
        'Press Apply burn only when they match, and watch the trail climb away from the inner orbit',
      ],
      tip: 'If a burn is wrong or comes at the wrong moment, Undo puts the world back exactly as it was — the whole world, not just the velocity.',
    },
    {
      sid: 'where-the-change-appeared',
      bind: TRANSFER,
      // It compares the orbit before and after that burn.
      requires: ['apply-the-first-burn'],
      type: 'question',
      kind: 'choice',
      title: 'Where did the orbit change?',
      body: `Compare the periapsis and apoapsis in the planner before and after
             the burn.`,
      prompt: 'The burn changed…',
      options: [
        'both ends of the orbit by the same amount',
        'the near side only, leaving the far side where it was',
        'the far side only, leaving the near side where it was',
        'neither end — only the shape',
      ],
      answer: 2,
      misconceptions: [
        {
          id: 'burnLiftsHere',
          option: 1,
          say: 'The spacecraft is still where it burned. Look at the near end in your before and after readings: did it move?',
        },
        {
          id: 'bothEndsMove',
          option: 0,
          say: 'Compare each end of the orbit in the before and after columns separately. Only one of them changed.',
        },
      ],
      because:
        'You burned at 1 AU and you are still at 1 AU, so the new orbit passes through 1 AU: that point is now its periapsis, unchanged. The energy you added went entirely into how far the orbit reaches on the opposite side, which climbed from 1 AU to 2.5 AU. Push here, change there.',
    },

    // --- Part 3: the coast ------------------------------------------------------
    {
      sid: 'transfer-time',
      bind: TRANSFER,
      type: 'question',
      kind: 'numeric',
      title: 'How long is the coast?',
      body: `You are on half of an ellipse: from its closest point to its
             furthest. Kepler's third law gives the period of a whole orbit from
             its semi-major axis, and at 1 AU about this star a full orbit takes
             exactly one year.
             \n\n<strong>T = 1 year × a^(3/2)</strong>, with a in AU.`,
      prompt: 'The coast from the first burn to the station’s orbit, in days',
      answer: 422.7,
      unit: 'days',
      tolerance: 12,
      expect: {
        dimension: 'time',
        unit: 'days',
        accept: ['days', 'years', 'hours'],
      },
      hints: [
        'Work out the period of the whole transfer ellipse first, then take half of it.',
        'a = 1.75, so a^(3/2) = 2.315. The full ellipse takes 2.315 years.',
      ],
      worked:
        'T = 1.75^1.5 = 2.315 years for the whole ellipse. Half of it is 1.157 years, or 423 days.',
      feedback: {
        close:
          'Close. The coast is half an orbit: check that you halved the period.',
        'wrong-unit': 'That looks like years. The question wants days.',
        'wrong-order-of-magnitude':
          'A power of ten out. Get the period from a in AU and years, then convert.',
        off: 'Kepler’s third law gives the whole period of the transfer ellipse from its semi-major axis; the coast is half of it.',
      },
    },
    {
      sid: 'predict-do-nothing',
      bind: TRANSFER,
      type: 'predict',
      reveal: 'read-the-arc',
      title: 'What if you do nothing?',
      body: `The first burn is made and the spacecraft is climbing. In about
             fourteen months it reaches the top of the arc, at the station's
             orbital radius, and the station is going round there at its own
             speed.
             \n\nSuppose you burn no further. Commit to an answer now: it stays
             unmarked until you have coasted up there and read the orbit.`,
      prompt: 'With no second burn, the spacecraft would…',
      options: [
        'stay at 2.5 AU, since it has arrived',
        'fall back inward and return to 1 AU',
        'drift slowly outward, since it is moving away from the star',
        'follow the station round at the station’s speed',
      ],
      answer: 1,
      because:
        'The transfer ellipse is a closed orbit and the spacecraft is at its apoapsis, not at rest. Its periapsis is still at 1 AU, so it falls back and returns to exactly where it started, once every 2.3 years, for ever. Arriving somewhere and staying there are different achievements.',
    },
    {
      sid: 'watch-the-coast',
      bind: TRANSFER,
      // There is no transfer ellipse to coast along until that burn is made.
      requires: ['apply-the-first-burn'],
      type: 'explore',
      title: 'Coast',
      body: `Let it run. The spacecraft climbs away from the star, slowing the
             whole way, and about fourteen months later it reaches the top of
             the arc at 2.5 AU.
             \n\nUse the speed control if you would rather not wait in real
             time. Watch the speed readout in the inspector fall as it climbs,
             and read what it has fallen to when it arrives at the station's
             orbit.`,
      // Arrival is the top of the transfer ellipse - an apoapsis - and it
      // happens once, fourteen simulated months in. Reading a speed there by
      // watching for it means either sitting through the coast or missing it,
      // so the run is stopped at the point instead.
      pauseAt: { kind: 'apoapsis', body: 'Spacecraft', primary: 'Sol' },
      allowInspector: true,
      probe: transferRows,
      checklist: [
        'Arm the event watch below, so the run stops at the top of the arc',
        'Watch the spacecraft climb, and the speed fall as it climbs',
        'Read the speed and the distance where it stopped',
        'Check the distance against the station’s orbit at 2.5 AU',
      ],
    },

    {
      sid: 'read-the-arc',
      bind: TRANSFER,
      // The claim under test is about the bottom of the arc, and the bottom
      // of the arc is a number the inspector already prints. Writing it down
      // is what turns "it falls back" from something the lesson asserts into
      // something the reader has measured.
      requires: ['watch-the-coast'],
      type: 'measure',
      title: 'Read the arc you are on',
      body: `The run has stopped at the top of the arc. The readout below gives
             the top and the bottom of the orbit the spacecraft is currently
             on, and its speed right now. Write all three down.
             \n\nThe bottom of the arc is the part that answers the question
             you just committed to. The speed is the one you will need again
             when you plan the second burn, and the spacecraft will not move
             until you tell it to.`,
      probe: transferRows,
      allowInspector: true,
      fields: [
        { id: 'top', label: 'Top of the current arc', unit: 'AU' },
        { id: 'bottom', label: 'Bottom of it', unit: 'AU' },
        { id: 'vStop', label: 'Its speed here', unit: 'km/s' },
      ],
      validate: v => {
        if (Number.isFinite(v.vStop) && (v.vStop < 12 || v.vStop > 17)) {
          return {
            level: 'warn',
            message:
              'That is not the speed at the top of the arc. Read “Its speed now” in the readout while the run is stopped, in km/s.',
          };
        }
        if (!Number.isFinite(v.top) || !Number.isFinite(v.bottom)) {
          return {
            level: 'warn',
            message:
              'Both numbers, in AU. The readout gives them as “top of its current arc” and “bottom of it”.',
          };
        }
        if (Math.abs(v.top - 2.5) > 0.15) {
          return {
            level: 'error',
            message:
              'The top of the arc should be the station’s orbit, 2.5 AU, to within about 0.15. If the run has not reached the top yet, let it finish and read it again.',
          };
        }
        if (Math.abs(v.bottom - 1) > 0.15) {
          return {
            level: 'error',
            message:
              'The bottom should still be 1 AU, to within about 0.15. Nothing has changed it since the first burn — check you are reading the bottom row and not the current distance.',
          };
        }
        return {
          level: 'ok',
          message:
            'The bottom is still 1 AU — where you started. The transfer ellipse is a closed orbit and the spacecraft is at the far end of it, not at rest.',
        };
      },
      tip: 'One burn buys you a visit. Staying is a second purchase.',
    },

    // --- Part 4: the second burn ------------------------------------------------
    {
      sid: 'second-burn-from-readings',
      bind: TRANSFER,
      // Both speeds are the student's own readings: the spacecraft's from the
      // stop that reading the arc leaves it at, the station's from measuring
      // the orbits.
      requires: ['measure-the-orbits', 'read-the-arc'],
      type: 'question',
      kind: 'numeric',
      title: 'The burn everybody forgets',
      body: `To stay at the station's distance you have to be on the circular
             orbit there, which means going at the circular speed of that
             orbit. The spacecraft has not moved since the run stopped at the
             top of its arc: select it and read its speed in the inspector.
             \n\nThe circular speed at the station's distance is one you
             measured already, when you read the station's speed.`,
      prompt: 'The second burn, in km/s',
      answer: 4.598,
      unit: 'km/s',
      tolerance: 0.15,
      expect: {
        dimension: 'speed',
        unit: 'km/s',
        accept: ['km/s', 'm/s'],
      },
      hints: [
        'Your speed at the top of the arc is on the last measuring screen, and in the inspector for the Spacecraft.',
        'Your reading of the Station’s speed, from the first measuring screen, is the speed of the orbit you want.',
      ],
      worked: 'Δv₂ = 18.840 − 14.242 = 4.60 km/s.',
      feedback: {
        close:
          'Close. Compare the speed you arrive with and the speed of the target orbit, along the same direction.',
        'wrong-sign':
          'Both burns speed you up here: take the larger speed minus the smaller.',
        'wrong-order-of-magnitude':
          'A power of ten out; compare it with the two speeds you read.',
        off: 'Subtract your arrival speed on the transfer ellipse from the circular speed of the outer orbit.',
      },
    },
    {
      sid: 'apply-the-second-burn',
      bind: TRANSFER,
      // The second burn is made at apoapsis, which is where that coast ends.
      requires: ['watch-the-coast', 'second-burn-from-readings'],
      type: 'explore',
      title: 'Circularize',
      body: `When the spacecraft is at the top of its arc — apoapsis, where the
             planner shows the distance no longer growing — apply your own
             second burn as a transverse Δv. Convert it to simulation units
             first, at 6.661 km/s to each unit, as you did for the first burn.
             \n\nWatch the eccentricity in the planner's preview fall to nearly
             zero. That is the maneuver finished: the orbit is now the
             station's orbit.`,
      checklist: [
        'Wait until the spacecraft is at the top of its arc',
        'Convert your second burn and preview it as a transverse Δv; check the eccentricity goes to nearly zero',
        'Apply it',
      ],
      tip: 'Timing matters: the same burn made anywhere else on the ellipse gives a different orbit, because a burn changes the far side and the far side depends on where you are. The next screens let you see that.',
    },
    {
      sid: 'predict-the-late-burn',
      bind: TRANSFER,
      // The planner applies a burn at the moment the clock stands, so the same
      // burn made later is a real alternative, not a thought experiment.
      requires: ['apply-the-second-burn'],
      type: 'predict',
      reveal: 'read-the-late-burn',
      title: 'The same burn, made late',
      body: `You made the second burn at the top of the arc. Suppose the same
             burn, the same size, had been made late: after the spacecraft had
             passed the top and was falling back, a quarter of the transfer
             orbit later. A quarter of the whole transfer orbit is half the
             coast you worked out earlier.
             \n\nCommit to an answer before trying it.`,
      prompt:
        'With the same burn made that late, the far side of the new orbit would be…',
      options: [
        'at the station’s orbit, the same as before, because the burn is the same size',
        'short of the station’s orbit, because a late burn cannot reach as far',
        'beyond the station’s orbit, because the spacecraft is moving faster by then',
        'nowhere: the spacecraft would leave the system',
      ],
      answer: 2,
      misconceptions: [
        {
          id: 'sameBurnSameOrbit',
          option: 0,
          say: 'A burn is a change in speed, and what a change in speed does depends on the speed and the place it is made. Here the spacecraft is not where it was.',
        },
        {
          id: 'lateIsShort',
          option: 1,
          say: 'Late does not mean weaker. Look at what has happened to the spacecraft’s speed and distance since the top of the arc.',
        },
      ],
      because:
        'It lands beyond the station’s orbit. Past the top the spacecraft is falling back, closer to the star and faster, and part of its velocity points inward. The same sideways push adds more energy at that speed, so the far side of the new orbit reaches further than the one you aimed for. The size of a burn means nothing without the moment it is made: the right burn at the wrong time is a wrong burn.',
    },
    {
      sid: 'back-to-the-top',
      bind: TRANSFER,
      requires: ['predict-the-late-burn', 'apply-the-second-burn'],
      type: 'explore',
      title: 'Go back to the top of the arc',
      body: `In the planner, press <strong>Undo last burn</strong>. That puts the
             whole world back to the moment before your second burn, with the
             spacecraft at the top of its arc, still on the transfer ellipse,
             and the burn gone from the planner's log.
             \n\nThen go on to the next screen. The screen after this one
             works from the world you have just restored.`,
      checklist: [
        'Press Undo last burn in the planner',
        'Check the burn log no longer shows your second burn',
      ],
      tip: 'Undo restores the clock as well as the spacecraft, so the moment you are back at is exactly the moment you burned.',
    },
    {
      sid: 'fly-the-late-burn',
      bind: TRANSFER,
      // The prediction is collected before the run, so the run is an
      // experiment and not a demonstration.
      requires: ['back-to-the-top'],
      type: 'explore',
      title: 'Make it late',
      body: `The spacecraft is at the top of its arc again. Let the clock run for
             a quarter of the transfer orbit — half of the coast you worked out
             — and stop it there. The planner applies a burn at the moment the
             clock stands, wherever the spacecraft is.
             \n\nPut in the same transverse burn as before, in simulation
             units, read the previewed far side, and press
             <strong>Apply burn</strong>.`,
      probe: transferRows,
      allowInspector: true,
      checklist: [
        'Note the clock, then run it on by half of your coast time, and pause',
        'Enter the same transverse burn and read the previewed far side',
        'Apply it, and read the top and bottom of the new arc in the readout',
      ],
      tip: 'Slow the clock down as you come to the time you want. A few days either way changes the miss but not the point.',
    },
    {
      sid: 'read-the-late-burn',
      bind: TRANSFER,
      requires: ['fly-the-late-burn'],
      type: 'measure',
      title: 'Where did it land?',
      body: `The readout gives the top and the bottom of the orbit the late burn
             put the spacecraft on. Write both down, and compare the top with
             the station's orbit.`,
      probe: transferRows,
      allowInspector: true,
      fields: [
        {
          id: 'lateTop',
          label: 'Top of the arc after the late burn',
          unit: 'AU',
        },
        { id: 'lateBottom', label: 'Bottom of it', unit: 'AU' },
      ],
      validate: v => {
        if (!Number.isFinite(v.lateTop) || !Number.isFinite(v.lateBottom)) {
          return {
            level: 'warn',
            message:
              'Both numbers, in AU: the top and the bottom of the arc the spacecraft is on now.',
          };
        }
        if (Math.abs(v.lateTop - 2.5) < 0.15) {
          return {
            level: 'warn',
            message:
              'That is the station’s orbit, which is where the burn at the top of the arc put you. Undo, run on to a quarter of the transfer orbit, and make the burn then.',
          };
        }
        if (v.lateTop < v.lateBottom) {
          return {
            level: 'warn',
            message:
              'The top should be the larger of the two. Check which row is which in the readout.',
          };
        }
        return {
          level: 'ok',
          message:
            'The far side is not at the station’s orbit. The burn was the size you worked out, and it was made at the wrong moment.',
        };
      },
    },
    {
      sid: 'explain-the-late-burn',
      bind: TRANSFER,
      requires: ['read-the-late-burn'],
      type: 'question',
      kind: 'short',
      title: 'Why it missed',
      body: `You made the burn you had worked out, to the size, and the orbit
             did not reach the station. The readings you took are in front of
             you.`,
      prompt:
        'In two or three sentences, say where the late burn put the far side of the orbit, and explain with the spacecraft’s distance and speed why a burn of the right size made at the wrong moment misses.',
      rubric:
        'Names where the far side landed (beyond the station\u2019s orbit) from the student\u2019s own reading, not from the investigation. Explains that the burn was made after the top of the arc, when the spacecraft was closer to the star and moving faster; the same speed change then adds more orbital energy and lifts the far side higher than intended. Credit for saying that the size of a burn does not settle the orbit without the place and moment it is made, and that a burn at the top of the arc is where the arithmetic of the transfer holds. Do not require the energy formula.',
    },
    {
      sid: 'what-the-transfer-cost',
      bind: TRANSFER,
      // The two burns the student has worked out.
      requires: ['first-burn-size', 'second-burn-from-readings'],
      type: 'question',
      kind: 'numeric',
      title: 'What did it cost?',
      body: `The engine fired twice and was off for the whole of the coast
             between. The fuel you brought pays for the firing, not for the
             coasting.`,
      prompt: 'The total Δv for the transfer, in km/s',
      answer: 10.41,
      unit: 'km/s',
      tolerance: 0.3,
      expect: {
        dimension: 'speed',
        unit: 'km/s',
        accept: ['km/s', 'm/s'],
      },
      hints: [
        'Your two burn sizes are the answers you gave on the first-burn and second-burn screens.',
        'Count only the moments the engine fires; the coast between them costs nothing.',
      ],
      worked: 'Δv = 5.81 + 4.60 = 10.41 km/s.',
      feedback: {
        close: 'Close. Check that each burn is counted once, as a size.',
        'wrong-order-of-magnitude':
          'A power of ten out; the total should be about the size of the burns you found.',
        off: 'The cost is the speed change of every burn the engine made. Check which burns those are.',
      },
    },
    {
      sid: 'both-burns-forward',
      bind: TRANSFER,
      type: 'question',
      kind: 'choice',
      title: 'Both burns were accelerations',
      body: `Both burns sped the spacecraft up, and the spacecraft ended up
             moving more slowly than it started — 18.8 km/s against 29.8.`,
      prompt: 'That is possible because…',
      options: [
        'the second burn was really a brake, despite the arithmetic',
        'speed and orbital energy are different things, and the burns added energy while the climb spent speed',
        'the star slowed it down between the burns',
        'the arithmetic is an approximation and the real answer differs',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'secondIsABrake',
          option: 0,
          say: 'The second burn you worked out was a positive change in speed. It was an acceleration; the spacecraft was still too slow for the orbit it wanted.',
        },
        {
          id: 'starSlowedIt',
          option: 2,
          say: 'The star pulls all the way through the climb, but that pull is the cost of height. It is not a burn, and it changes speed for energy rather than taking energy away.',
        },
      ],
      because:
        'Both burns added orbital energy, and a larger orbit has more energy. But most of that energy is potential: climbing from 1 AU to 2.5 AU costs a great deal of speed and buys height. The spacecraft ends up higher, richer in total energy, and slower. Going further out means going more slowly once you get there — and speeding up twice to manage it.',
    },
    {
      sid: 'say-why-sideways',
      bind: TRANSFER,
      // The lesson is arithmetic from step 8 onward and closes on two
      // multiple choices. Nothing asked the reader to say, in their own
      // words, why the burn that works is the one nobody expects.
      requires: ['read-the-arc'],
      type: 'question',
      kind: 'short',
      title: 'Why the burn that works points sideways',
      body: `You pushed straight outward and got nowhere useful. You pushed
             along the direction of travel and the far side of the orbit rose
             to meet the station.`,
      prompt:
        'In two or three sentences, explain why a burn along the direction of travel raises the opposite side of the orbit, and why arriving at the station\u2019s radius is not the same as staying there.',
      rubric:
        'A burn changes the orbit\u2019s energy most efficiently when it is along the velocity, because the work done is force times velocity; adding energy raises the semi-major axis, and since the burn point stays on the new orbit it becomes the low point, so the rise appears half an orbit later on the far side. Pushing radially rotates the orbit and changes its shape without adding much energy. Arriving is not staying because the transfer ellipse is a closed orbit: at the top of the arc the spacecraft is at apoapsis with its periapsis still at the starting radius \u2014 which is what you measured \u2014 so without the second burn it falls straight back. Credit for connecting the second burn to matching the station\u2019s circular speed rather than to \u201cstopping\u201d.',
    },
    {
      sid: 'when-this-is-true',
      bind: TRANSFER,
      type: 'read',
      title: 'What this answer depended on',
      body: `Every number you computed was right, to a part in a thousand,
             because of how this system was built: two <strong>circular</strong>
             orbits in the <strong>same plane</strong> about a
             <strong>single</strong> dominant mass, with nothing else in the
             system.
             \n\nTake any of those away and the closed form stops being the
             answer. Real transfers to Mars are planned against an eccentric,
             slightly inclined target, and the arithmetic here is where those
             calculations start rather than where they finish. The planner's own
             preview says the same thing about itself: it shows the two-body
             orbit, and in a system where a third mass matters the real path
             leaves the prediction.
             \n\nOne more thing this investigation quietly ignored: the station has to
             be <em>there</em> when you arrive. Getting the timing right is a
             separate problem with its own arithmetic, and it is why launches to
             Mars happen in a few weeks every twenty-six months rather than
             whenever anyone feels like it.`,
      tip: 'A Hohmann transfer stops being the cheapest option when the outer orbit is more than about 11.9 times the inner one. Past that, a three-burn bi-elliptic transfer costs less — and takes far longer.',
    },
  ],
};

export default HOHMANN_TRANSFER;
