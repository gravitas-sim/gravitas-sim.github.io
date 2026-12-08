// =============================================================================
// Two Stars Eclipsing (Prompt 217)
// -----------------------------------------------------------------------------
// One investigation at three depths, in one module that also carries its Spanish
// words, its deeper steps and its instructor content: this is the one closure file
// the prompt adds (D-R10-217-02), because the shared sequence files sit at their
// line ceilings. The per-lesson path every loader builds from an id is a one-line
// re-export of a named export here, and the instructor modules read INSTRUCTOR. No
// imports: every number a step states is recomputed in tests/binariesLessons.test.js
// from the instruments (js/eclipseWidgets.js over js/eclipseField.js, the kernel
// js/inference/binaries.js and the inference core). Every step carries a `sid`, an
// opaque stable id that student progress is keyed by.
//
// The panel opens neutral: two stars of the same size and the same surface
// brightness, seen exactly edge on. The student moves one slider at a time and
// reads what the two eclipses do. The canvas is quiet: the stars a stage would
// draw do not follow the sliders, and an eclipse seen edge on has nothing to show.
//
// Every data set is synthetic and says so, with its truth stated in the panel. The
// model is two spheres on a Kepler orbit and nothing else (BINARIES.md).
// =============================================================================

const near = (x, target, tolerance) =>
  Number.isFinite(x) && Math.abs(x - target) <= tolerance;

/** The curve panel as it opens: equal stars, equal surface brightness, edge on. */
const OPEN = {
  rsum: 0.19,
  k: 1,
  inc: 90,
  J: 1,
  ecosw: 0,
  esinw: 0,
  data: 0,
};
const CURVE = (values = {}, more = {}) => ({
  id: 'eclipse-curve',
  values: { ...OPEN, ...values },
  ...more,
});
/** The fit panel on a data set (0 the unequal pair, 1 the eccentric pair, 2 the grazing pair, 3 the spotted pair). */
const FIT = (values = {}) => ({
  id: 'eclipse-fit',
  values: { dataset: 0, profile: 0, truth: 0, ...values },
});
const ECC = {
  rsum: 0.14,
  k: 0.8,
  inc: 88,
  J: 0.7,
  ecosw: 0.14,
  esinw: 0.1,
  data: 2,
};

/** The step this lesson replaced, with its successor and what it asked, in both languages. */
const WAS = (to, en, es) => ({ to, release: '3.1', was: { en, es } });

/** A slider the student's two runs were taken at: the controls at the moment a reading was taken, by field. */
const ranAt = (got, fields) => fields.map(f => got[f]?.s);
/** Whether every control but the named ones sits where the panel opened, in the readings' own record. */
const heldAt = (states, moved) =>
  states.every(
    s =>
      !s ||
      Object.entries(OPEN).every(
        ([c, x]) =>
          moved.includes(c) || !Number.isFinite(s[c]) || near(s[c], x, 1e-6)
      )
  );

/** The six readings of the brightness step, as the evidence a later step sets beside them. */
const BRIGHTNESS_RUNS = ['j1', 'p1', 's1', 'j2', 'p2', 's2'].map(field => ({
  step: 'set-the-brightness-ratio',
  field,
}));

/** The six readings of the radius-ratio step, as the evidence a later step sets beside a prediction. */
const RADIUS_RUNS = ['k1', 'p1', 's1', 'k2', 'p2', 's2'].map(field => ({
  step: 'which-dip-is-flat',
  field,
}));

export const TWO_STARS_ECLIPSING = {
  id: 'two-stars-eclipsing',
  thumbnail: 'images/investigations/two-stars-eclipsing.webp',
  title: 'Two Stars Eclipsing',
  subtitle:
    'Set the brightness, the sizes and the tilt of two eclipsing stars and see which eclipse is deeper, which is flat and when they vanish, then fit the stars’ sizes as fractions of their orbit and see what a fit can and cannot fix',
  duration: '18-30 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 18, section: null },
  courseLevel: 'survey',
  mathematics: 'algebra',
  prerequisites: [],
  tags: ['observing', 'stars'],
  lock: { placement: true, inspector: true },
  depths: ['core', 'quantitative', 'advanced'],
  canvas: 'quiet',
  retired: {
    'the-two-depths': WAS(
      'set-the-brightness-ratio',
      'In the panel with the settings it opens with, read the depth of the primary and of the secondary eclipse, in percent of the light of the pair.',
      'En el panel con los valores con que se abre, leer la profundidad del eclipse primario y del secundario, en porcentaje de la luz del par.'
    ),
    'the-flat-bottom': WAS(
      'which-dip-is-flat',
      'Say what the flat bottom of the secondary eclipse tells you, from a choice of four answers.',
      'Decir qué indica el fondo plano del eclipse secundario, entre cuatro respuestas.'
    ),
  },
  objectives: [
    'Set the surface brightness of two stars and say which eclipse is deeper: the one that hides the hotter star',
    'Set the radius ratio and say which eclipse has the flat bottom: the one that hides the smaller star',
    'Read the depths of the two eclipses and say what the secondary’s phase says about the orbit',
    'Say why eclipses give radii as fractions of the orbit and not masses',
    'Say that a fit returns a number whether or not the data fix it, and read the panel’s statement of which parameters they do not',
  ],
  steps: [
    {
      sid: 'two-stars-one-orbit',
      canvas: 'quiet',
      type: 'read',
      title: 'Two stars, one orbit',
      body: `Two stars circle each other every <strong>3.2 days</strong>, seen from so
             nearly the side that each passes in front of the other once an orbit. The
             curve is the light of both against the orbit&rsquo;s phase. At the
             <strong>primary eclipse</strong> star 2 is in front and star 1 is partly
             hidden; half an orbit later star 1 is in front of star 2, the
             <strong>secondary eclipse</strong>. The panel reads off the depth, the
             duration and the shape of the bottom of each.
             \n\nThe stars are a model: two spheres, each darker at its edge, and nothing
             else. Their sizes are in units of the orbit, because a light curve measures
             how long a star takes to cross the other, which is a fraction of the
             orbit.
             \n\nThe panel opens with two stars of the same size and the same surface
             brightness, seen exactly edge on. You will move one slider at a time and
             read what the two eclipses do.`,
      tool: CURVE(),
    },
    {
      sid: 'which-eclipse-is-deeper',
      type: 'predict',
      reveal: 'what-the-deeper-dip-says',
      title: 'Which eclipse is deeper?',
      body: `The two stars are the same size, so in each eclipse the same area of one
             disk lies behind the other. The slider <strong>J</strong>, the surface
             brightness of star 2 over that of star 1, is what will make the two stars
             differ. Do not move it yet.`,
      prompt:
        'The deeper eclipse is the one in which the star hidden is&hellip;',
      options: [
        'The one with the higher surface brightness, the hotter star, because each square arcsecond hidden costs more light',
        'The larger star, because a larger star hides more light',
        'The cooler star, because it is easier to hide',
        'Neither: the two eclipses are always equally deep',
      ],
      answer: 0,
      hints: [
        'Both eclipses hide about the same area of one disk behind the other. What differs is how bright that piece of disk is.',
      ],
      because:
        'The area that overlaps is the same in both eclipses when the orbit is circular, so the light lost is that area times the surface brightness of the star being hidden. The deeper eclipse hides the star with the higher surface brightness: the hotter one. Size decides how much of a star is hidden, not how deep the eclipse is. The next step lets you set the brightness and see it.',
      tool: CURVE(),
    },
    {
      sid: 'set-the-brightness-ratio',
      type: 'measure',
      title: 'Set the surface brightness twice',
      body: `Move <strong>J</strong> and leave every other slider where it opened. Do
             it twice: once with J <strong>below 1</strong>, so that star 2 is the
             cooler, and once with J <strong>above 1</strong>, so that star 2 is the
             hotter.
             \n\nFor each run enter the J you set, press <strong>Take reading</strong>
             beside the depth of the primary eclipse and of the secondary eclipse, and
             say which of the two eclipses is the deeper.`,
      fields: [
        { id: 'j1', label: 'Run 1: the J you set', unit: '', want: '0.5' },
        {
          id: 'p1',
          label: 'Run 1: depth of the primary eclipse, percent',
          unit: '',
          want: '67.4',
          source: { tool: 'primary' },
        },
        {
          id: 's1',
          label: 'Run 1: depth of the secondary eclipse, percent',
          unit: '',
          want: '32.6',
          source: { tool: 'secondary' },
        },
        {
          id: 'd1',
          label:
            'Run 1: the deeper eclipse, 1 for the primary and 2 for the secondary',
          unit: '',
          options: [1, 2],
          want: '1',
        },
        { id: 'j2', label: 'Run 2: the J you set', unit: '', want: '1.5' },
        {
          id: 'p2',
          label: 'Run 2: depth of the primary eclipse, percent',
          unit: '',
          want: '40.8',
          source: { tool: 'primary' },
        },
        {
          id: 's2',
          label: 'Run 2: depth of the secondary eclipse, percent',
          unit: '',
          want: '59.2',
          source: { tool: 'secondary' },
        },
        {
          id: 'd2',
          label:
            'Run 2: the deeper eclipse, 1 for the primary and 2 for the secondary',
          unit: '',
          options: [1, 2],
          want: '2',
        },
      ],
      validate: (v, _ctx, got = {}) => {
        const runs = [1, 2]
          .map(i => ({
            i,
            j: v[`j${i}`],
            p: v[`p${i}`],
            s: v[`s${i}`],
            d: v[`d${i}`],
          }))
          .filter(r => [r.j, r.p, r.s, r.d].every(Number.isFinite));
        if (runs.length < 2) return null;
        if (runs.some(r => r.j < 0.05 || r.j > 2)) {
          return {
            level: 'error',
            message: 'J is a number from 0.05 to 2 on this slider.',
          };
        }
        const untaken = runs.find(
          r => !got[`p${r.i}`]?.s || !got[`s${r.i}`]?.s
        );
        if (untaken) {
          return {
            level: 'warn',
            message: `Run ${untaken.i}'s depths were typed, not taken from the panel. Set J, press Take reading beside each depth, and keep what it gives, so that the J they were read at is on record.`,
          };
        }
        const off = runs.find(r =>
          ranAt(got, [`p${r.i}`, `s${r.i}`]).some(
            s => Number.isFinite(s.J) && Math.abs(s.J - r.j) > 0.011
          )
        );
        if (off) {
          return {
            level: 'warn',
            message: `Run ${off.i} has a J that is not where the slider was when you took its depths. Type the J you set, or take the depths again.`,
          };
        }
        if (
          !heldAt(
            runs.flatMap(r => ranAt(got, [`p${r.i}`, `s${r.i}`])),
            ['J']
          )
        ) {
          return {
            level: 'warn',
            message:
              'Another slider was moved when a depth was taken. Put every slider but J back where the panel opened, and take the depths again: only J may differ between the runs.',
          };
        }
        const wrong = runs.find(r => r.d !== (r.p >= r.s ? 1 : 2));
        if (wrong) {
          return {
            level: 'error',
            message: `In run ${wrong.i} the other eclipse is the deeper by your own readings. Compare the two depths you took, and name the one with the larger depth.`,
          };
        }
        if (runs.some(r => Math.abs(r.j - 1) < 0.1)) {
          return {
            level: 'warn',
            message:
              'A J that close to 1 gives two eclipses that differ only by the small difference in the two stars’ limb darkening. Set it clearly below 1 in one run and clearly above 1 in the other.',
          };
        }
        if (runs[0].j < 1 === runs[1].j < 1) {
          return {
            level: 'warn',
            message:
              'Both runs have J on the same side of 1. Set one run below 1 and the other above 1, so that each star is the hotter once.',
          };
        }
        return {
          level: 'ok',
          message:
            'With J below 1 the primary was the deeper eclipse, and with J above 1 the secondary was. The two stars are the same size and nothing but J changed, so the deeper eclipse is the one that hides the hotter star: star 1 behind star 2 in the primary, star 2 behind star 1 in the secondary.',
        };
      },
      tool: CURVE(),
    },
    {
      sid: 'what-the-deeper-dip-says',
      type: 'question',
      kind: 'choice',
      title: 'What the deeper eclipse says',
      evidence: BRIGHTNESS_RUNS,
      compare:
        'Set your two runs side by side: which eclipse was the deeper when J was below 1, and which when it was above 1, with the two stars the same size both times.',
      body: `Your two runs are below. The two stars were the same size in both, and
             J was the only slider you moved.`,
      prompt: 'What decides which eclipse is the deeper?',
      options: [
        'Which star is hidden: the deeper eclipse hides the star with the higher surface brightness, the hotter one',
        'Which star is in front: the star in front always makes the deeper eclipse',
        'The order of the eclipses: the primary is always the deeper one',
        'The tilt of the orbit',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'front',
          option: 1,
          say: 'The star in front is a different star in the two eclipses, and in your runs the deeper eclipse changed sides when J crossed 1 although the stars kept their order. What changed is which star was brighter per area, and so which was hidden at the deeper one.',
        },
        {
          id: 'primary',
          option: 2,
          say: 'The primary is the deeper one only while star 1 is the hotter. Your run with J above 1 had the secondary the deeper.',
        },
        {
          id: 'tilt',
          option: 3,
          say: 'You did not move the tilt, and the eclipses changed. The tilt changes how much of a star is hidden, in both eclipses together, not which one is the deeper.',
        },
      ],
      hints: [
        'Only J changed between your runs. What does J say about the two stars?',
      ],
      because:
        'The overlap of the two disks is the same in both eclipses on a circular orbit, so the light lost is that area times the surface brightness of the star hidden. Moving J moved which star was the brighter per area, and the deeper eclipse moved with it: it is the one that hides the hotter star. Which star is hotter is something a light curve can say; how much hotter is in the depths, and they are the next thing the panel can fix.',
      tool: CURVE(),
    },
    {
      sid: 'predict-the-flat-dip',
      type: 'predict',
      reveal: 'why-a-dip-is-flat',
      title: 'Which eclipse is flat?',
      body: `Now the stars will differ in size. Star 2 will be the <strong>smaller</strong>
             one, and it is also the <strong>cooler</strong>, because J is below 1. One
             of the two eclipses will have a flat bottom: the light stops falling and
             stays at one level for a while. Do not move the sliders yet.`,
      prompt: 'The eclipse with the flat bottom will be&hellip;',
      options: [
        'the deeper one, because a flat bottom is a full eclipse',
        'the shallower one, because the star that is wholly hidden is the smaller, and here the smaller star is the cooler',
        'neither: a flat bottom needs the orbit to be tilted away from edge on',
        'the primary, whichever star is smaller',
      ],
      answer: 1,
      hints: [
        'A flat bottom means a whole star is hidden for a while. Which of the two stars can hide behind the other completely?',
      ],
      because:
        'The shallower one. The smaller star is the one that goes wholly behind the larger and gives the flat bottom, and here it is also the cooler, so the eclipse that hides it hides the dimmer light per area: it is the shallower of the two. The next steps swap which star is the smaller and see which eclipse is flat each time.',
      tool: CURVE({ J: 0.55 }),
    },
    {
      sid: 'which-dip-is-flat',
      type: 'measure',
      title: 'Set the radius ratio twice',
      body: `Keep J where it opens, with star 2 the cooler, and move <strong>k</strong>,
             the radius of star 2 over that of star 1, and nothing else. Do it twice:
             once with k <strong>below 1</strong>, so that star 2 is the smaller, and
             once with k <strong>above 1</strong>, so that star 2 is the larger.
             \n\nFor each run enter the k you set, press <strong>Take reading</strong>
             beside the depth of each eclipse, and say which eclipse has the flat bottom:
             the readout says whether each bottom is flat or curved.`,
      fields: [
        { id: 'k1', label: 'Run 1: the k you set', unit: '', want: '0.75' },
        {
          id: 'p1',
          label: 'Run 1: depth of the primary eclipse, percent',
          unit: '',
          want: '48.5',
          source: { tool: 'primary' },
        },
        {
          id: 's1',
          label: 'Run 1: depth of the secondary eclipse, percent',
          unit: '',
          want: '23.0',
          source: { tool: 'secondary' },
        },
        {
          id: 'f1',
          label:
            'Run 1: the eclipse with the flat bottom, 1 for the primary and 2 for the secondary',
          unit: '',
          options: [1, 2],
          want: '2',
        },
        { id: 'k2', label: 'Run 2: the k you set', unit: '', want: '1.5' },
        {
          id: 'p2',
          label: 'Run 2: depth of the primary eclipse, percent',
          unit: '',
          want: '45.5',
          source: { tool: 'primary' },
        },
        {
          id: 's2',
          label: 'Run 2: depth of the secondary eclipse, percent',
          unit: '',
          want: '28.2',
          source: { tool: 'secondary' },
        },
        {
          id: 'f2',
          label:
            'Run 2: the eclipse with the flat bottom, 1 for the primary and 2 for the secondary',
          unit: '',
          options: [1, 2],
          want: '1',
        },
      ],
      validate: (v, _ctx, got = {}) => {
        const runs = [1, 2]
          .map(i => ({
            i,
            k: v[`k${i}`],
            p: v[`p${i}`],
            s: v[`s${i}`],
            f: v[`f${i}`],
          }))
          .filter(r => [r.k, r.p, r.s, r.f].every(Number.isFinite));
        if (runs.length < 2) return null;
        if (runs.some(r => r.k < 0.3 || r.k > 3)) {
          return {
            level: 'error',
            message: 'k is a number from 0.3 to 3 on this slider.',
          };
        }
        const untaken = runs.find(
          r => !got[`p${r.i}`]?.s || !got[`s${r.i}`]?.s
        );
        if (untaken) {
          return {
            level: 'warn',
            message: `Run ${untaken.i}'s depths were typed, not taken from the panel. Set k, press Take reading beside each depth, and keep what it gives, so that the k they were read at is on record.`,
          };
        }
        const off = runs.find(r =>
          ranAt(got, [`p${r.i}`, `s${r.i}`]).some(
            s => Number.isFinite(s.k) && Math.abs(s.k - r.k) > 0.026
          )
        );
        if (off) {
          return {
            level: 'warn',
            message: `Run ${off.i} has a k that is not where the slider was when you took its depths. Type the k you set, or take the depths again.`,
          };
        }
        const states = runs.flatMap(r => ranAt(got, [`p${r.i}`, `s${r.i}`]));
        if (!heldAt(states, ['k', 'J'])) {
          return {
            level: 'warn',
            message:
              'Another slider besides k was moved when a depth was taken. Put it back to where the panel opened, and take the depths again.',
          };
        }
        const js = states.map(s => s?.J).filter(Number.isFinite);
        if (js.some(j => Math.abs(j - js[0]) > 0.011)) {
          return {
            level: 'warn',
            message:
              'J was not the same in all your readings. Hold J at one value for both runs, so that only the sizes differ.',
          };
        }
        if (js.some(j => j >= 0.95)) {
          return {
            level: 'warn',
            message:
              'Keep J below 1, so that star 2 is the cooler in both runs: reset it to where this step opened.',
          };
        }
        if (runs.some(r => Math.abs(r.k - 1) < 0.1)) {
          return {
            level: 'warn',
            message:
              'A k that close to 1 gives two stars nearly the same size and no flat bottom. Set it clearly below 1 in one run and clearly above 1 in the other.',
          };
        }
        if (runs[0].k < 1 === runs[1].k < 1) {
          return {
            level: 'warn',
            message:
              'Both runs have k on the same side of 1. Set one run below 1 and the other above 1, so that each star is the smaller once.',
          };
        }
        const wrong = runs.find(r => r.f !== (r.k < 1 ? 2 : 1));
        if (wrong) {
          return {
            level: 'error',
            message: `In run ${wrong.i} the other eclipse has the flat bottom. The flat bottom is the eclipse in which the smaller star is hidden: with k ${wrong.k < 1 ? 'below' : 'above'} 1, say which star is the smaller and in which eclipse it goes behind the other, then look at the row of that eclipse in the readout.`,
          };
        }
        return {
          level: 'ok',
          message:
            'With k below 1 the secondary was the flat one, and with k above 1 the primary was. The flat bottom is the eclipse that hides the smaller star, whichever star that is. With star 2 the cooler, the flat one was the shallower eclipse when star 2 was the smaller and the deeper one when it was the larger: the depth follows the temperature, the flat bottom follows the size.',
        };
      },
      tool: CURVE({ J: 0.55 }),
    },
    {
      sid: 'why-a-dip-is-flat',
      type: 'question',
      kind: 'choice',
      title: 'A flat bottom',
      evidence: RADIUS_RUNS,
      compare:
        'Set your prediction beside your two runs: in which run was the flat eclipse the shallower, and in which the deeper, with star 2 the cooler both times.',
      body: `In your run with star 2 the smaller, the secondary eclipse had a flat
             bottom: the light stopped falling and stayed at one level for a while. The
             primary&rsquo;s bottom curved.`,
      prompt: 'What does the flat bottom say?',
      options: [
        'The smaller star went wholly behind the larger one, so for a while the same light is hidden',
        'The cooler star is not pulsating at that moment',
        'The orbit is eccentric',
        'The larger star is the one in front',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'pulse',
          option: 1,
          say: 'Nothing here varies by itself: the model has two steady stars. The shape of the bottom is geometry.',
        },
        {
          id: 'ecc',
          option: 2,
          say: 'Eccentricity moves the secondary away from half an orbit; it does not flatten a bottom.',
        },
        {
          id: 'front',
          option: 3,
          say: 'When the larger star is in front the smaller is hidden: that is the flat one. When the smaller is in front it crosses the larger one’s disk, and the bottom curves because the larger star is darker at its edge.',
        },
      ],
      hints: [
        'While the smaller star is entirely behind the larger one, is any more or any less of it hidden?',
      ],
      because:
        'A total eclipse has a flat bottom: the smaller star is entirely hidden for a stretch, and the light lost is all of its light, a constant. The other eclipse is a transit of the smaller star across the larger one: the bottom curves because the star it crosses is brighter in the middle than at its edge. Flat bottom: the star hidden is the smaller, which is why in your two runs the flat bottom changed eclipse when k crossed 1.',
      tool: CURVE({ k: 0.75, J: 0.55 }),
    },
    {
      sid: 'half-an-orbit',
      type: 'question',
      kind: 'choice',
      title: 'Half an orbit apart',
      body: `The panel puts the secondary eclipse at phase <strong>0.5000</strong>: exactly
             half an orbit after the primary.`,
      prompt: 'What does that say about the orbit?',
      options: [
        'It is circular, or so nearly that the timing cannot tell the difference: an eccentric orbit moves the secondary off half an orbit',
        'It is eccentric, because the eclipses are not simultaneous',
        'The two stars have equal masses',
        'The inclination is exactly 90 degrees',
      ],
      answer: 0,
      hints: [
        'On a circular orbit the star spends the same time on each side. What happens to that if the orbit is a stretched oval?',
      ],
      because:
        'On a circular orbit the second eclipse comes exactly half an orbit after the first. On an eccentric one the stars move fast near their closest and slowly near their farthest, so the two eclipses are not half an orbit apart unless the long axis points at us or across. How far the secondary is from half an orbit measures a combination of the eccentricity and the direction of the long axis: e cos w. The deeper steps use it.',
      tool: CURVE(),
    },
    {
      sid: 'what-eclipses-leave-out',
      type: 'read',
      title: 'What the eclipses do not say',
      body: `From the eclipses alone you have which star is hotter, which is smaller, how
             big each is compared with the orbit, how tilted the orbit is and, from the
             secondary&rsquo;s phase, something about its shape. You do not have a
             <strong>mass</strong>, and you do not have a size in kilometers: the orbit
             itself has no scale in a light curve. Those need the stars&rsquo; speeds,
             which come from their spectra. The deeper steps fit the model to data,
             and say what it can and cannot fix.`,
      tool: CURVE(),
    },
  ],
};

export const TWO_STARS_ECLIPSING_DEEPER = {
  id: 'two-stars-eclipsing',
  steps: [
    {
      sid: 'find-the-tilt-limit',
      after: 'half-an-orbit',
      depth: 'quantitative',
      decides:
        'The inclination below which the eclipses vanish, worked out from the radii sum before the slider moves, and where to stop the hunt: the lowest inclination at which an eclipse is still there.',
      type: 'measure',
      title: 'How far can the orbit tilt?',
      body: `A tilted orbit brings the two stars out of line, and past some
             inclination they no longer overlap on the sky: there is no eclipse at
             all. The sum of the radii is on its slider and is not going to change.
             \n\nBefore you move the inclination, work out the angle below which the
             two eclipses vanish and enter it. This step is arithmetic on one number
             from the panel. Then lower the <strong>inclination</strong> from
             90&deg; until the primary eclipse is gone, and enter the lowest setting
             at which it still has a depth. Press <strong>Take reading</strong>
             beside its depth there.`,
      fields: [
        {
          id: 'guess',
          label:
            'Your prediction: the inclination at which the eclipses vanish, degrees',
          unit: '',
          want: '79.0',
        },
        {
          id: 'found',
          label:
            'The lowest inclination at which the primary eclipse still has a depth, degrees',
          unit: '',
          want: '79.1',
        },
        {
          id: 'depth',
          label: 'Depth of the primary eclipse there, percent',
          unit: '',
          want: '0.01',
          source: { tool: 'primary' },
        },
      ],
      validate: (v, _ctx, got = {}) => {
        if (![v.guess, v.found].every(Number.isFinite)) return null;
        if (v.guess <= 0 || v.guess > 90 || v.found <= 0 || v.found > 90) {
          return {
            level: 'error',
            message: 'An inclination is an angle in degrees, up to 90.',
          };
        }
        const at = got.depth?.s?.inc;
        if (Number.isFinite(at) && Math.abs(at - v.found) > 0.15) {
          return {
            level: 'warn',
            message:
              'The depth you took was read at a different inclination from the one you entered. Set the inclination you found and take the depth there.',
          };
        }
        if (v.found > 79.5) {
          return {
            level: 'warn',
            message:
              'The primary eclipse is still deeper than a hundredth of a percent at that setting. Keep lowering the inclination a tenth of a degree at a time, and stop at the lowest setting that still shows a depth.',
          };
        }
        if (v.found < 78.8) {
          return {
            level: 'warn',
            message:
              'The primary eclipse was already gone before that setting. Raise the inclination a tenth of a degree at a time and stop at the lowest setting that still shows a depth.',
          };
        }
        if (!near(v.guess, 79.05, 0.6)) {
          return {
            level: 'warn',
            message:
              'Your hunt and your prediction do not agree. The slider found where the eclipses end; work out again the inclination at which the distance between the stars’ centers on the sky equals the sum of their radii, and compare.',
          };
        }
        return {
          level: 'ok',
          message:
            'The prediction and the hunt agree: the eclipses end where the discs just touch, where the cosine of the inclination equals the sum of the radii, 0.19, which is 79.05 degrees. Every eclipse of this system is inside the last eleven degrees of tilt, and an eclipsing pair is therefore always seen nearly edge on.',
        };
      },
      tool: CURVE(),
    },
    {
      sid: 'fit-the-pair',
      after: 'find-the-tilt-limit',
      depth: 'quantitative',
      decides:
        'Which data set the fit is run on: the unequal pair, with its radii and the uncertainty of the second read from the fit.',
      type: 'measure',
      title: 'Fit the pair',
      body: `The panel fits the model to a synthetic light curve of an unequal pair
             (<em>the unequal pair</em>, 686 points, noise 0.04 percent). Read the
             fractional radii of the two stars, R1/a and R2/a, and the uncertainty of
             R2/a, in units of 0.0001.`,
      fields: [
        { id: 'a', label: 'R1/a', want: '0.1085' },
        { id: 'b', label: 'R2/a', want: '0.0814' },
        {
          id: 'u',
          label: 'Uncertainty of R2/a (in units of 1e-4)',
          want: '1.6',
        },
      ],
      validate: v => {
        if (![v.a, v.b, v.u].every(Number.isFinite)) return null;
        if (
          near(v.a, 0.1085, 0.0004) &&
          near(v.b, 0.0814, 0.0004) &&
          near(v.u, 1.6, 0.5)
        ) {
          return {
            level: 'ok',
            message:
              'R1/a = 0.1085 and R2/a = 0.0814, the second known to about 0.00016, 0.2 percent. These are the values the model that made the data was given (0.1086 and 0.0814): the data fix them, and the uncertainty says how well.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose the data set “the unequal pair” and read R1/a (0.1085), R2/a (0.0814) and the uncertainty of R2/a in units of 0.0001 (about 1.6).',
        };
      },
      tool: FIT(),
    },
    {
      sid: 'why-fractions',
      after: 'fit-the-pair',
      depth: 'quantitative',
      decides:
        'What a light curve measures: the student decides whether a timing can give a size in kilometers.',
      type: 'question',
      kind: 'choice',
      title: 'Why fractions of the orbit',
      body: `The fit gives R1/a = 0.1085 and R2/a = 0.0814, not radii in kilometers.`,
      prompt: 'Why can the light curve not give kilometers?',
      options: [
        'The curve records how long each star takes to cross the other as a fraction of the period, which fixes sizes relative to the orbit; the orbit’s own size needs the stars’ speeds',
        'The telescope is not big enough to measure kilometers',
        'The limb darkening hides the size',
        'Kilometres need the distance to the stars, and the model has none',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'aperture',
          option: 1,
          say: 'The same curve from any size of telescope has the same fractions. Sizes in kilometers are missing from the light, not from the instrument.',
        },
        {
          id: 'distance',
          option: 3,
          say: 'A distance would turn an apparent size into a size, but an eclipsing binary’s stars are never resolved. Their sizes come from timing, and timing needs a speed to become a length.',
        },
      ],
      hints: [
        'A star crossing the other for a time t at a speed v covers a distance v t. What does the light curve measure, t or v?',
      ],
      because:
        'The light curve gives times: how long the eclipse lasts and how long the orbit takes. A duration over a period is a length over a circumference, so sizes come out as fractions of the orbit. The orbit’s size in kilometers is the stars’ speeds times the period, and the speeds come from the Doppler shifts of their spectra. With those, a fraction becomes a radius and, with Kepler’s third law, the masses follow. That is the next investigation of this kind.',
      tool: FIT(),
    },
    {
      sid: 'the-residual-test',
      after: 'why-fractions',
      depth: 'quantitative',
      decides:
        'Whether the fit of the spotted pair can be trusted: the student reads the two statistics the test is made of.',
      type: 'measure',
      title: 'The residual test',
      body: `Choose <em>the spotted pair</em>: the same stars, but their light also
             rises and falls by 0.3 percent as dark patches turn into view, which the
             model does not have. Read the reduced chi-square and the correlated-noise
             factor the fit reports.`,
      fields: [
        { id: 'c', label: 'Reduced chi-square', want: '25.6' },
        { id: 'b', label: 'Correlated-noise factor', want: '1.80' },
      ],
      validate: v => {
        if (![v.c, v.b].every(Number.isFinite)) return null;
        if (near(v.c, 25.6, 1.5) && near(v.b, 1.8, 0.1)) {
          return {
            level: 'ok',
            message:
              'A reduced chi-square near 26 and a factor of 1.8: the scatter is far above the error bars and is correlated in time. The panel says the residual test failed. The unequal pair gave 1.15 and about 1.04.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose “the spotted pair” and read the reduced chi-square (about 25.6) and the correlated-noise factor (about 1.80).',
        };
      },
      tool: FIT({ dataset: 3 }),
    },
    {
      sid: 'what-the-spots-did',
      after: 'the-residual-test',
      depth: 'quantitative',
      decides:
        'Whether to report the radii of a fit that failed its residual test, and with what precision.',
      type: 'question',
      kind: 'choice',
      title: 'What the failed test means',
      body: `The fit to the spotted pair returns radii close to the truth, k = 0.758
             against 0.750, with an uncertainty of about 0.013. The residual test failed.`,
      prompt: 'What should you conclude?',
      options: [
        'The model is missing something in the light curve, so the quoted uncertainties are not the whole story and the radii should not be reported as measured to that precision',
        'The radii are right because they are close to the truth',
        'The fit failed, so the numbers are meaningless',
        'The data have too few points',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'close',
          option: 1,
          say: 'You know the truth here only because a model made the data. With a real star you do not, and the test is the only way to learn that the stated uncertainty cannot be trusted.',
        },
        {
          id: 'meaningless',
          option: 2,
          say: 'The numbers are a fit to the part of the curve the model describes, and they are not nonsense. What fails is the claim that the error bars say how far they are from the truth.',
        },
      ],
      hints: [
        'The error bars assume the scatter is only noise. What if part of it is a signal the model has no way to draw?',
      ],
      because:
        'The uncertainty of a fit is correct only if the model describes the data and the scatter is noise. A reduced chi-square of 26 says the scatter is 5 times what the error bars say, and a correlated-noise factor of 1.8 says it varies slowly in time, as a spot does. The fit still scales its error bars up by the square root of the reduced chi-square, but it cannot tell you what it is missing. Check the residuals before quoting the radii.',
      tool: FIT({ dataset: 3 }),
    },
  ].concat([
    {
      sid: 'the-secondary-phase',
      after: 'what-the-spots-did',
      depth: 'advanced',
      decides:
        'How eccentric the orbit looks: the student turns the secondary’s phase into e cos w by the formula given and compares it with the fit.',
      type: 'measure',
      title: 'e cos w from the secondary',
      body: `Now an eccentric pair (<em>the eccentric pair</em>, switched on, with the
             model set to the values it was made with). Read the phase of the secondary
             eclipse, then compute e cos w from it to first order:
             <strong>(pi/2) (phase &minus; 0.5)</strong>.`,
      fields: [
        { id: 'p', label: 'Phase of the secondary', want: '0.5893' },
        { id: 'e', label: 'e cos w, first order', want: '0.1402' },
      ],
      validate: v => {
        if (![v.p, v.e].every(Number.isFinite)) return null;
        if (near(v.p, 0.5893, 0.0006) && near(v.e, 0.1402, 0.0008)) {
          return {
            level: 'ok',
            message:
              'The secondary falls at phase 0.5893 and the first-order e cos w is 0.1402. The fit’s own value is 0.14004 with an uncertainty of 0.00002: the formula is good to about one part in 700 here, because the correction is of order e squared. Timing is the best-measured thing in a light curve, and e cos w is timing.',
          };
        }
        return {
          level: 'error',
          message:
            'Set the sliders to R sum 0.14, k 0.80, inclination 88, J 0.70, e cos w 0.14, e sin w 0.10 and switch on “the eccentric pair”: the secondary is at phase 0.5893.',
        };
      },
      tool: CURVE(ECC),
    },
    {
      sid: 'why-esinw-is-weaker',
      after: 'the-secondary-phase',
      depth: 'advanced',
      decides:
        'Which of two quantities the light curve fixes well, and why the other is weaker.',
      type: 'question',
      kind: 'choice',
      title: 'Why e sin w is weaker',
      body: `The fit of the eccentric pair gives e cos w = 0.14004 &plusmn; 0.00002 and
             e sin w = 0.0988 &plusmn; 0.0007: the second is about forty times less certain.`,
      prompt: 'Why?',
      options: [
        'e cos w comes from the timing of the secondary, which is measured very precisely; e sin w only from the difference between the two eclipses’ durations, a small difference of two quantities that each carry their own error',
        'e sin w is physically smaller than e cos w',
        'The model has no e sin w term',
        'e sin w needs a spectrum',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'smaller',
          option: 1,
          say: 'Here e sin w is 0.10 and e cos w is 0.14: similar. The difference is in how well the light curve measures them, not in their size.',
        },
        {
          id: 'spectrum',
          option: 3,
          say: 'A velocity curve does constrain e sin w well, which is why a joint fit helps. But the light curve alone does give it, weakly, from the durations.',
        },
      ],
      hints: [
        'Which is easier to measure to one part in ten thousand: the time of a minimum, or the length of an eclipse?',
      ],
      because:
        'The secondary’s time depends on e cos w to first order and is a time of a sharp minimum, measured to a few parts in a hundred thousand of the orbit. e sin w enters through the ratio of the two durations, 1 + 2 e sin w to first order, and each duration is a width, known to a fraction of a percent at best, with limb darkening, k and the inclination all moving it. So e sin w is weaker, and anything the model leaves out (a third body, a wrong limb darkening) moves it as much as the data do.',
      tool: FIT({ dataset: 1 }),
    },
    {
      sid: 'the-grazing-fit',
      after: 'why-esinw-is-weaker',
      depth: 'advanced',
      decides:
        'Whether a number the fit returns is a measurement: the student reads the radius ratio and its profile beside the panel’s verdict.',
      type: 'measure',
      title: 'A grazing eclipse',
      body: `Choose <em>the grazing pair</em> and switch on <em>profile of the radius
             ratio</em>. In this system the stars barely overlap on the sky: the eclipse is
             a thin lens of light. Read the radius ratio the fit returns and the
             lower end of its profile interval, and see what the panel says.`,
      fields: [
        { id: 'k', label: 'Radius ratio from the fit', want: '0.162' },
        { id: 'l', label: 'Profile interval, lower end', want: '0.129' },
      ],
      validate: v => {
        if (![v.k, v.l].every(Number.isFinite)) return null;
        if (near(v.k, 0.162, 0.01) && near(v.l, 0.129, 0.01)) {
          return {
            level: 'ok',
            message:
              'The fit returns k = 0.162, far from the 0.9 that made the data, and the profile is open on the upper side: a radius ratio from about 0.13 up to 0.4 and beyond fits within one unit of chi-square. The panel says k is not constrained. The number is not a measurement.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose “the grazing pair”, switch the profile on, and read the radius ratio (0.162) and the lower end of its profile interval (0.129).',
        };
      },
      tool: FIT({ dataset: 2, profile: 1 }),
    },
    {
      sid: 'what-would-help',
      after: 'the-grazing-fit',
      depth: 'advanced',
      decides:
        'Which further measurement would break the degeneracy, and whether to report a number the data do not fix.',
      type: 'question',
      kind: 'choice',
      title: 'What would fix the radius ratio',
      body: `The grazing eclipse leaves the radius ratio open: a larger k with a different
             inclination and sum of radii draws nearly the same thin lens of light.`,
      prompt: 'What would help?',
      options: [
        'An independent measure of the light ratio, from spectra or from the eclipse in a second colour, which ties k down',
        'More points of the same light curve at the same precision',
        'Reporting k with a larger error bar',
        'Choosing the fit that gives the radius ratio nearest 1',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'more',
          option: 1,
          say: 'More points sharpen the valley without breaking it: the stretched direction remains. A direction the light curve does not constrain stays open however many points it has.',
        },
        {
          id: 'bar',
          option: 2,
          say: 'A larger bar on a number that is not a measurement still misleads. Reporting the interval, which is open, or the combinations the data do fix, is the honest form.',
        },
        {
          id: 'one',
          option: 3,
          say: 'Choosing the value you expect uses a prior and calls it a result.',
        },
      ],
      hints: [
        'The data fix one combination of k, the sum of the radii and the inclination, not all three. What fixes another?',
      ],
      because:
        'In a grazing eclipse only part of the smaller star’s disk crosses the larger one, and the shape of the dip depends on the overlap, which many sets of radii and tilts reproduce. A light ratio from the spectra fixes k times the surface brightness ratio, and so ties down k; so does the same eclipse in a second band, which changes the limb darkening and the surface brightness ratio separately. Without one, report what the data fix and say that k is not constrained.',
      tool: FIT({ dataset: 2, profile: 1 }),
    },
  ]),
};

export const TWO_STARS_ECLIPSING_ES = {
  title: 'Dos estrellas que se eclipsan',
  subtitle:
    'Fija el brillo, los tamaños y la inclinación de dos estrellas que se eclipsan y mira qué eclipse es más profundo, cuál es plano y cuándo desaparecen; luego ajusta el tamaño de las estrellas como fracciones de su órbita y mira qué puede y qué no puede fijar un ajuste',
  objectives: [
    'Fijar el brillo superficial de dos estrellas y decir qué eclipse es más profundo: el que oculta la estrella más caliente',
    'Fijar la razón de radios y decir qué eclipse tiene el fondo plano: el que oculta la estrella menor',
    'Leer las profundidades de los dos eclipses y decir qué dice la fase del secundario sobre la órbita',
    'Decir por qué los eclipses dan radios como fracciones de la órbita y no masas',
    'Decir que un ajuste devuelve un número aunque los datos no lo fijen, y leer en el panel qué parámetros no fijan',
  ],
  steps: [
    {
      title: 'Dos estrellas, una órbita',
      body: 'Dos estrellas giran una en torno a la otra cada <strong>3,2 días</strong>, vistas tan de canto que cada una pasa delante de la otra una vez por órbita. La curva es la luz de ambas frente a la fase de la órbita. En el <strong>eclipse primario</strong> la estrella 2 está delante y la 1 queda en parte oculta; media órbita después la estrella 1 está delante de la 2, el <strong>eclipse secundario</strong>. El panel lee la profundidad, la duración y la forma del fondo de cada uno.\n\nLas estrellas son un modelo: dos esferas, cada una más oscura en el borde, y nada más. Sus tamaños están en unidades de la órbita, porque una curva de luz mide cuánto tarda una estrella en cruzar a la otra, que es una fracción de la órbita.\n\nEl panel se abre con dos estrellas del mismo tamaño y el mismo brillo superficial, vistas exactamente de canto. Moverás un deslizador cada vez y leerás lo que hacen los dos eclipses.',
    },
    {
      title: '¿Qué eclipse es más profundo?',
      body: 'Las dos estrellas son del mismo tamaño, así que en cada eclipse queda detrás del otro la misma área de un disco. El deslizador <strong>J</strong>, el brillo superficial de la estrella 2 entre el de la estrella 1, es lo que hará que las dos estrellas se distingan. Todavía no lo muevas.',
      prompt:
        'El eclipse más profundo es aquel en que la estrella oculta es&hellip;',
      options: [
        'La de mayor brillo superficial, la más caliente, porque cada segundo de arco cuadrado oculto cuesta más luz',
        'La mayor, porque una estrella mayor oculta más luz',
        'La más fría, porque es más fácil de ocultar',
        'Ninguna: los dos eclipses son siempre igual de profundos',
      ],
      hints: [
        'Los dos eclipses ocultan casi la misma área de un disco tras el otro. Lo que cambia es cuánto brilla ese trozo del disco.',
      ],
      because:
        'El área que se solapa es la misma en los dos eclipses cuando la órbita es circular, así que la luz perdida es esa área por el brillo superficial de la estrella oculta. El eclipse más profundo oculta la estrella de mayor brillo superficial: la más caliente. El tamaño decide cuánto de una estrella se oculta, no cuán profundo es el eclipse. El paso siguiente te deja fijar el brillo y verlo.',
    },
    {
      title: 'Fija dos veces el brillo superficial',
      body: 'Mueve <strong>J</strong> y deja todos los demás deslizadores donde se abrieron. Hazlo dos veces: una con J <strong>menor que 1</strong>, para que la estrella 2 sea la más fría, y otra con J <strong>mayor que 1</strong>, para que la estrella 2 sea la más caliente.\n\nPara cada ejecución escribe la J que fijaste, pulsa <strong>Tomar la lectura</strong> junto a la profundidad del eclipse primario y del secundario, y di cuál de los dos eclipses es el más profundo.',
      fields: [
        { label: 'Ejecución 1: la J que fijaste' },
        { label: 'Ejecución 1: profundidad del eclipse primario, por ciento' },
        {
          label: 'Ejecución 1: profundidad del eclipse secundario, por ciento',
        },
        {
          label:
            'Ejecución 1: el eclipse más profundo, 1 el primario y 2 el secundario',
        },
        { label: 'Ejecución 2: la J que fijaste' },
        { label: 'Ejecución 2: profundidad del eclipse primario, por ciento' },
        {
          label: 'Ejecución 2: profundidad del eclipse secundario, por ciento',
        },
        {
          label:
            'Ejecución 2: el eclipse más profundo, 1 el primario y 2 el secundario',
        },
      ],
    },
    {
      title: 'Qué dice el eclipse más profundo',
      compare:
        'Pon tus dos ejecuciones una junto a otra: qué eclipse fue el más profundo con J menor que 1 y cuál con J mayor que 1, con las dos estrellas del mismo tamaño las dos veces.',
      body: 'Tus dos ejecuciones están debajo. Las dos estrellas eran del mismo tamaño en ambas, y J fue el único deslizador que moviste.',
      prompt: '¿Qué decide cuál eclipse es el más profundo?',
      options: [
        'Qué estrella se oculta: el eclipse más profundo oculta la estrella de mayor brillo superficial, la más caliente',
        'Qué estrella está delante: la estrella que está delante hace siempre el eclipse más profundo',
        'El orden de los eclipses: el primario es siempre el más profundo',
        'La inclinación de la órbita',
      ],
      misconceptions: [
        {
          say: 'La estrella que está delante es otra distinta en los dos eclipses, y en tus ejecuciones el eclipse más profundo cambió de lado cuando J cruzó 1 aunque las estrellas mantuvieron su orden. Lo que cambió fue qué estrella brillaba más por área, y por tanto cuál se ocultaba en el más profundo.',
        },
        {
          say: 'El primario es el más profundo solo mientras la estrella 1 sea la más caliente. Tu ejecución con J mayor que 1 tuvo el secundario como el más profundo.',
        },
        {
          say: 'No moviste la inclinación, y los eclipses cambiaron. La inclinación cambia cuánto se oculta de una estrella, en los dos eclipses a la vez, no cuál es el más profundo.',
        },
      ],
      hints: [
        'Solo cambió J entre tus ejecuciones. ¿Qué dice J de las dos estrellas?',
      ],
      because:
        'El solape de los dos discos es el mismo en los dos eclipses en una órbita circular, así que la luz perdida es esa área por el brillo superficial de la estrella oculta. Mover J movió cuál estrella brillaba más por área, y el eclipse más profundo se movió con ella: es el que oculta la estrella más caliente. Cuál estrella es más caliente lo puede decir una curva de luz; cuánto más, está en las profundidades, y son lo siguiente que el panel puede fijar.',
    },
    {
      title: '¿Qué eclipse es plano?',
      body: 'Ahora las estrellas diferirán en tamaño. La estrella 2 será la <strong>menor</strong>, y es también la <strong>más fría</strong>, porque J es menor que 1. Uno de los dos eclipses tendrá el fondo plano: la luz deja de bajar y se queda en un nivel durante un rato. Todavía no muevas los deslizadores.',
      prompt: 'El eclipse con el fondo plano será&hellip;',
      options: [
        'el más profundo, porque un fondo plano es un eclipse total',
        'el menos profundo, porque la estrella que se oculta por completo es la menor, y aquí la menor es la más fría',
        'ninguno: un fondo plano necesita que la órbita esté inclinada respecto de verla de canto',
        'el primario, sea cual sea la estrella menor',
      ],
      hints: [
        'Un fondo plano significa que una estrella entera queda oculta un rato. ¿Cuál de las dos estrellas puede esconderse por completo detrás de la otra?',
      ],
      because:
        'El menos profundo. La estrella menor es la que pasa por completo detrás de la mayor y da el fondo plano, y aquí es también la más fría, así que el eclipse que la oculta oculta la luz más débil por área: es el menos profundo de los dos. Los pasos siguientes intercambian cuál estrella es la menor y miran qué eclipse es plano cada vez.',
    },
    {
      title: 'Fija dos veces la razón de radios',
      body: 'Deja J donde se abre, con la estrella 2 la más fría, y mueve <strong>k</strong>, el radio de la estrella 2 entre el de la estrella 1, y nada más. Hazlo dos veces: una con k <strong>menor que 1</strong>, para que la estrella 2 sea la menor, y otra con k <strong>mayor que 1</strong>, para que la estrella 2 sea la mayor.\n\nPara cada ejecución escribe la k que fijaste, pulsa <strong>Tomar la lectura</strong> junto a la profundidad de cada eclipse, y di qué eclipse tiene el fondo plano: la lectura dice si cada fondo es plano o curvo.',
      fields: [
        { label: 'Ejecución 1: la k que fijaste' },
        { label: 'Ejecución 1: profundidad del eclipse primario, por ciento' },
        {
          label: 'Ejecución 1: profundidad del eclipse secundario, por ciento',
        },
        {
          label:
            'Ejecución 1: el eclipse con el fondo plano, 1 el primario y 2 el secundario',
        },
        { label: 'Ejecución 2: la k que fijaste' },
        { label: 'Ejecución 2: profundidad del eclipse primario, por ciento' },
        {
          label: 'Ejecución 2: profundidad del eclipse secundario, por ciento',
        },
        {
          label:
            'Ejecución 2: el eclipse con el fondo plano, 1 el primario y 2 el secundario',
        },
      ],
    },
    {
      title: 'Un fondo plano',
      compare:
        'Pon tu predicción junto a tus dos ejecuciones: en cuál fue el eclipse plano el menos profundo, y en cuál el más profundo, con la estrella 2 la más fría las dos veces.',
      body: 'En tu ejecución con la estrella 2 la menor, el eclipse secundario tuvo el fondo <strong>plano</strong>: la luz dejó de bajar y se quedó en un nivel durante un rato. El fondo del primario <strong>se curvaba</strong>.',
      prompt: '¿Qué dice el fondo plano?',
      options: [
        'La estrella menor pasó por completo detrás de la mayor, así que durante un rato se oculta la misma luz',
        'La estrella más fría no está pulsando en ese momento',
        'La órbita es excéntrica',
        'La estrella mayor es la que está delante',
      ],
      misconceptions: [
        {
          say: 'Aquí nada varía por sí solo: el modelo tiene dos estrellas estables. La forma del fondo es geometría.',
        },
        {
          say: 'La excentricidad aparta el secundario de media órbita; no aplana un fondo.',
        },
        {
          say: 'Cuando la mayor está delante se oculta la menor: ese es el plano. Cuando la menor está delante cruza el disco de la mayor, y el fondo se curva porque la mayor es más oscura en el borde.',
        },
      ],
      hints: [
        'Mientras la estrella menor está entera detrás de la mayor, ¿se oculta más o menos de ella?',
      ],
      because:
        'Un eclipse total tiene el fondo plano: la estrella menor queda oculta entera durante un tramo, y la luz perdida es toda la suya, una constante. El otro eclipse es un tránsito de la menor sobre la mayor: el fondo se curva porque la estrella que cruza es más brillante en el centro que en el borde. Fondo plano: la estrella oculta es la menor, por eso en tus dos ejecuciones el fondo plano cambió de eclipse cuando k cruzó 1.',
    },
    {
      title: 'A media órbita',
      body: 'El panel pone el eclipse secundario en la fase <strong>0,5000</strong>: exactamente media órbita después del primario.',
      prompt: '¿Qué dice eso de la órbita?',
      options: [
        'Es circular, o tanto que el momento no distingue la diferencia: una órbita excéntrica aparta el secundario de media órbita',
        'Es excéntrica, porque los eclipses no son simultáneos',
        'Las dos estrellas tienen masas iguales',
        'La inclinación es exactamente de 90 grados',
      ],
      hints: [
        'En una órbita circular la estrella pasa el mismo tiempo a cada lado. ¿Qué cambia si la órbita es un óvalo alargado?',
      ],
      because:
        'En una órbita circular el segundo eclipse llega exactamente media órbita después del primero. En una excéntrica las estrellas van rápido cerca de su máximo acercamiento y despacio cerca de su máxima separación, así que los dos eclipses no distan media órbita salvo que el eje mayor apunte hacia nosotros o de lado. Cuánto se aparta el secundario de media órbita mide una combinación de la excentricidad y la dirección del eje mayor: e cos w. Los pasos más profundos la usan.',
    },
    {
      title: 'Lo que los eclipses no dicen',
      body: 'Solo con los eclipses tienes qué estrella es más caliente, cuál es menor, qué tamaño tiene cada una frente a la órbita, cuánto está inclinada la órbita y, por la fase del secundario, algo de su forma. No tienes una <strong>masa</strong>, ni un tamaño en kilómetros: la órbita misma no tiene escala en una curva de luz. Eso necesita las velocidades de las estrellas, que salen de sus espectros. Los pasos más profundos ajustan el modelo a datos y dicen qué puede y qué no puede fijar.',
    },
  ],
};

export const TWO_STARS_ECLIPSING_DEEPER_ES = {
  steps: [
    {
      title: '¿Hasta cuánto puede inclinarse la órbita?',
      body: 'Una órbita inclinada saca a las dos estrellas de la línea, y pasada cierta inclinación ya no se solapan en el cielo: no hay eclipse alguno. La suma de los radios está en su deslizador y no va a cambiar.\n\nAntes de mover la inclinación, calcula el ángulo por debajo del cual desaparecen los dos eclipses y escríbelo. Este paso es aritmética con un número del panel. Luego baja la <strong>inclinación</strong> desde 90&deg; hasta que el eclipse primario desaparezca, y escribe el ajuste más bajo en el que aún tiene profundidad. Pulsa <strong>Tomar la lectura</strong> junto a su profundidad allí.',
      fields: [
        {
          label:
            'Tu predicción: la inclinación a la que desaparecen los eclipses, grados',
        },
        {
          label:
            'La inclinación más baja a la que el eclipse primario aún tiene profundidad, grados',
        },
        { label: 'Profundidad del eclipse primario allí, por ciento' },
      ],
    },
    {
      title: 'Ajusta el par',
      body: 'El panel ajusta el modelo a una curva de luz sintética de un par desigual (<em>la pareja desigual</em>, 686 puntos, ruido del 0,04 por ciento). Lee los radios fraccionarios de las dos estrellas, R1/a y R2/a, y la incertidumbre de R2/a, en unidades de 0,0001.',
      fields: [
        { label: 'R1/a' },
        { label: 'R2/a' },
        { label: 'Incertidumbre de R2/a (en unidades de 1e-4)' },
      ],
    },
    {
      title: 'Por qué fracciones de la órbita',
      body: 'El ajuste da R1/a = 0,1085 y R2/a = 0,0814, no radios en kilómetros.',
      prompt: '¿Por qué no puede dar kilómetros la curva de luz?',
      options: [
        'La curva registra cuánto tarda cada estrella en cruzar a la otra como fracción del período, lo que fija tamaños relativos a la órbita; el tamaño de la órbita necesita las velocidades de las estrellas',
        'El telescopio no es lo bastante grande para medir kilómetros',
        'El oscurecimiento del limbo oculta el tamaño',
        'Los kilómetros necesitan la distancia a las estrellas, y el modelo no la tiene',
      ],
      misconceptions: [
        {
          say: 'La misma curva de un telescopio de cualquier tamaño tiene las mismas fracciones. Los tamaños en kilómetros faltan en la luz, no en el instrumento.',
        },
        {
          say: 'Una distancia convertiría un tamaño aparente en un tamaño, pero las estrellas de una binaria eclipsante nunca se resuelven. Sus tamaños salen de tiempos, y un tiempo necesita una velocidad para convertirse en longitud.',
        },
      ],
      hints: [
        'Una estrella que cruza a la otra durante un tiempo t a una velocidad v recorre una distancia v t. ¿Qué mide la curva de luz, t o v?',
      ],
      because:
        'La curva de luz da tiempos: cuánto dura el eclipse y cuánto dura la órbita. Una duración sobre un período es una longitud sobre una circunferencia, así que los tamaños salen como fracciones de la órbita. El tamaño de la órbita en kilómetros es la velocidad de las estrellas por el período, y las velocidades salen de los desplazamientos Doppler de sus espectros. Con ellas una fracción se vuelve un radio y, con la tercera ley de Kepler, salen las masas. Eso es la siguiente investigación de este tipo.',
    },
    {
      title: 'La prueba de residuos',
      body: 'Elige <em>la pareja con manchas</em>: las mismas estrellas, pero su luz además sube y baja un 0,3 por ciento al girar a la vista zonas oscuras, algo que el modelo no tiene. Lee el chi cuadrado reducido y el factor de ruido correlacionado que da el ajuste.',
      fields: [
        { label: 'Chi cuadrado reducido' },
        { label: 'Factor de ruido correlacionado' },
      ],
    },
    {
      title: 'Qué significa la prueba no superada',
      body: 'El ajuste de la pareja con manchas da radios cercanos a la verdad, k = 0,758 frente a 0,750, con una incertidumbre de unos 0,013. La prueba de residuos no se superó.',
      prompt: '¿Qué debes concluir?',
      options: [
        'Al modelo le falta algo en la curva de luz, así que las incertidumbres citadas no cuentan toda la historia y los radios no deben darse como medidos con esa precisión',
        'Los radios son correctos porque se acercan a la verdad',
        'El ajuste falló, así que los números no significan nada',
        'Los datos tienen pocos puntos',
      ],
      misconceptions: [
        {
          say: 'Aquí sabes la verdad solo porque un modelo hizo los datos. Con una estrella real no la sabes, y la prueba es la única forma de saber que no se puede confiar en la incertidumbre indicada.',
        },
        {
          say: 'Los números son un ajuste a la parte de la curva que el modelo describe, y no son absurdos. Lo que falla es la afirmación de que las barras de error dicen cuánto se apartan de la verdad.',
        },
      ],
      hints: [
        'Las barras de error suponen que la dispersión es solo ruido. ¿Y si parte de ella es una señal que el modelo no sabe dibujar?',
      ],
      because:
        'La incertidumbre de un ajuste es correcta solo si el modelo describe los datos y la dispersión es ruido. Un chi cuadrado reducido de 26 dice que la dispersión es 5 veces lo que dicen las barras de error, y un factor de ruido correlacionado de 1,8 dice que varía despacio en el tiempo, como una mancha. El ajuste aun así escala sus barras por la raíz cuadrada del chi cuadrado reducido, pero no puede decirte qué le falta. Revisa los residuos antes de dar los radios.',
    },
    {
      title: 'e cos w a partir del secundario',
      body: 'Ahora un par excéntrico (<em>la pareja excéntrica</em>, activada, con el modelo puesto en los valores con que se hizo). Lee la fase del eclipse secundario y calcula e cos w a partir de ella a primer orden: <strong>(pi/2) (fase &minus; 0,5)</strong>.',
      fields: [
        { label: 'Fase del secundario' },
        { label: 'e cos w, primer orden' },
      ],
    },
    {
      title: 'Por qué e sen w es más débil',
      body: 'El ajuste del par excéntrico da e cos w = 0,14004 &plusmn; 0,00002 y e sen w = 0,0988 &plusmn; 0,0007: la segunda es unas cuarenta veces más incierta.',
      prompt: '¿Por qué?',
      options: [
        'e cos w sale del momento del secundario, que se mide con mucha precisión; e sen w solo de la diferencia entre las duraciones de los dos eclipses, una diferencia pequeña de dos cantidades que llevan cada una su error',
        'e sen w es físicamente menor que e cos w',
        'El modelo no tiene término e sen w',
        'e sen w necesita un espectro',
      ],
      misconceptions: [
        {
          say: 'Aquí e sen w vale 0,10 y e cos w 0,14: parecidas. La diferencia está en lo bien que la curva de luz las mide, no en su tamaño.',
        },
        {
          say: 'Una curva de velocidades sí restringe bien e sen w, y por eso ayuda un ajuste conjunto. Pero la curva de luz sola la da, débilmente, por las duraciones.',
        },
      ],
      hints: [
        '¿Qué es más fácil de medir a una parte en diez mil: el momento de un mínimo o la duración de un eclipse?',
      ],
      because:
        'El momento del secundario depende de e cos w a primer orden y es el momento de un mínimo agudo, medido a unas partes en cien mil de la órbita. e sen w entra por el cociente de las dos duraciones, 1 + 2 e sen w a primer orden, y cada duración es un ancho, conocido a una fracción de por ciento en el mejor caso, con el oscurecimiento del limbo, k y la inclinación moviéndolo. Así que e sen w es más débil, y cualquier cosa que el modelo omita (un tercer cuerpo, un oscurecimiento del limbo erróneo) la mueve tanto como los datos.',
    },
    {
      title: 'Un eclipse rasante',
      body: 'Elige <em>la pareja rasante</em> y activa <em>perfil del cociente de radios</em>. En este sistema las estrellas apenas se solapan en el cielo: el eclipse es una lente fina de luz. Lee el cociente de radios que devuelve el ajuste y el extremo inferior de su intervalo de perfil, y mira qué dice el panel.',
      fields: [
        { label: 'Cociente de radios del ajuste' },
        { label: 'Intervalo de perfil, extremo inferior' },
      ],
    },
    {
      title: 'Qué fijaría el cociente de radios',
      body: 'El eclipse rasante deja abierto el cociente de radios: una k mayor con otra inclinación y otra suma de radios dibuja casi la misma lente fina de luz.',
      prompt: '¿Qué ayudaría?',
      options: [
        'Una medida independiente del cociente de luz, de los espectros o del eclipse en un segundo color, que sujeta k',
        'Más puntos de la misma curva de luz con la misma precisión',
        'Dar k con una barra de error mayor',
        'Elegir el ajuste que da el cociente de radios más cercano a 1',
      ],
      misconceptions: [
        {
          say: 'Más puntos afilan el valle sin romperlo: la dirección alargada sigue ahí. Una dirección que la curva de luz no restringe sigue abierta por más puntos que tenga.',
        },
        {
          say: 'Una barra mayor sobre un número que no es una medida sigue engañando. Dar el intervalo, que está abierto, o las combinaciones que los datos sí fijan, es la forma honesta.',
        },
        {
          say: 'Elegir el valor que esperas usa una expectativa previa y la llama resultado.',
        },
      ],
      hints: [
        'Los datos fijan una combinación de k, la suma de los radios y la inclinación, no las tres. ¿Qué fija otra?',
      ],
      because:
        'En un eclipse rasante solo parte del disco de la estrella menor cruza a la mayor, y la forma de la caída depende del solape, que reproducen muchos conjuntos de radios e inclinaciones. Un cociente de luz de los espectros fija k por el cociente de brillos superficiales, y así sujeta k; también lo hace el mismo eclipse en una segunda banda, que cambia por separado el oscurecimiento del limbo y el cociente de brillos superficiales. Sin una de ellas, da lo que los datos fijan y di que k no está restringida.',
    },
  ],
};

const CONTENT = {
  'two-stars-eclipsing': {
    topic:
      'What two eclipses say about a pair of stars: the deeper eclipse hides the hotter star (the student sets the surface brightness ratio below and above 1 and watches the deeper eclipse change sides), a flat bottom means the smaller star was hidden (the student sets the radius ratio below and above 1 and watches the flat bottom change eclipse), the secondary at phase 0.5000 means a circular orbit; and at depth, the eclipses vanish at the tilt where the stars’ centers on the sky are the sum of their radii apart, a fit of two spheres on a Kepler orbit returns the radii as fractions of the orbit with their uncertainties, a residual test says when the model leaves something out, e cos w comes from the secondary’s phase and e sin w only weakly from the durations, and a grazing eclipse leaves the radius ratio open.',
    difficulty:
      'Introductory (read two eclipses); majors (fit, uncertainties, the residual test); advanced (e cos w, e sin w, the grazing degeneracy)',
    placement:
      'In a survey course with the unit on stellar masses and radii, before the investigation on binary orbits; in a majors course after the exoplanet transit investigations, since the fit is the transit fit with a second light source. It supports OpenStax Astronomy 2e chapter 18 (the stars: a celestial census). It needs no mathematics beyond a ratio at the survey depth.',
    overview:
      'Students predict which eclipse of a pair is deeper, then set the surface brightness ratio J below 1 and above 1 on two equal stars and take the depths of both eclipses each time, so that the deeper eclipse changes sides with the hotter star; they predict whether the flat-bottomed eclipse is the deeper or the shallower one when the smaller star is the cooler, set the radius ratio k below and above 1 with J held, and take the depths and name the flat eclipse each time; they say that a secondary at exactly half an orbit means a circular orbit. At depth they work out the tilt below which the eclipses vanish from the radii sum and hunt it with the inclination slider (the one new piece of arithmetic), read the fitted radii of an unequal pair with their uncertainties, see a spotted pair fail the residual test (reduced chi-square 25.6, correlated-noise factor 1.8), read e cos w from the secondary’s phase of an eccentric pair (0.5893 gives 0.1402), say why e sin w is forty times less certain, and see a grazing eclipse return a radius ratio of 0.16 for stars whose true ratio is 0.9, with the panel saying k is not constrained.',
    priorKnowledge: [
      'A period as the time for one orbit, and a phase as the fraction of it',
      'That a star is darker at its edge than at its center (limb darkening), at the level of a picture',
      'What a fit is: the model curve that comes closest to the points',
    ],
    keyConcepts: [
      {
        heading: 'The deeper eclipse hides the hotter star',
        body: 'On a circular orbit the two eclipses overlap the same area of the disks, so the light lost is that area times the surface brightness of the star hidden. The deeper eclipse is the one that hides the star with the higher surface brightness.',
      },
      {
        heading: 'Eclipses give radii as fractions of the orbit',
        body: 'Duration over period is a length over a circumference. The orbit’s size in kilometers, and so the masses, need the stars’ velocities from spectra; the light curve alone does not have them.',
      },
      {
        heading:
          'A number from a fit is a measurement only when the data fix it',
        body: 'The fit returns a value for every parameter. The panel says which the data do not fix (a grazing eclipse leaves k open) and whether the residuals pass; the deeper steps read both.',
      },
    ],
    features: [
      {
        name: 'The eclipse panels (eclipse-curve and eclipse-fit)',
        text: 'The light of two spheres with limb darkening on a Kepler orbit through the plot component, with the depth, duration and bottom of each eclipse, the secondary’s phase and light ratio; and the inference core’s fit to a synthetic data set with each parameter’s uncertainty or “not constrained”, the residual test and the profile of the radius ratio.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: fit an unequal pair and read radii as fractions of the orbit, why not kilometers, the residual test on a spotted pair. Advanced: e cos w from the secondary’s phase, why e sin w is weaker, a grazing eclipse and what would fix k.',
      },
      {
        name: 'Synthetic data, stated',
        text: 'Every data set is made by the model with a seeded noise draw; the truth is shown beside the fit when asked. The same model is validated against batman, a brute-force quadrature and closed forms (BINARIES.md).',
      },
    ],
    misconceptions: [
      {
        claim: 'The bigger star makes the deeper eclipse.',
        response:
          'The deeper eclipse is the one that hides the hotter star. A smaller star in front hides less of the larger one but the larger one’s light per area is lower, so the two effects are compared, not assumed.',
      },
      {
        claim: 'An eclipse light curve gives the stars’ masses.',
        response:
          'It gives sizes as fractions of the orbit and the shape of the orbit. Masses need the velocities, from spectra.',
      },
      {
        claim: 'If the fit gives a number, the data measured it.',
        response:
          'A grazing eclipse returns a radius ratio of 0.16 for stars whose ratio is 0.9. The panel says not constrained, and the profile interval is open.',
      },
      {
        claim: 'A fit close to the truth means the model is right.',
        response:
          'The spotted pair’s fit is close to the truth and fails the residual test, which is the only warning a real star would give.',
      },
    ],
    teachingNotes: [
      'The data are synthetic and the truth is stated: the unequal pair has R1/a 0.1086, R2/a 0.0814, k 0.75, inclination 87.6 degrees, J 0.55; the fit returns 0.1085 and 0.0814 within 0.00016.',
      'The model is validated against batman 2.5.1 (maximum difference 2.6e-5 of the flux), a brute-force quadrature, closed forms for depths, contacts and the secondary’s phase, ensembles for coverage, and misspecified systems that must fail the residual test or be flagged not constrained (BINARIES.md).',
      'The convention is Winn (2010): w is the argument of periastron of star 2’s orbit about star 1; the radial-velocity convention adds 180 degrees. The panel states it, and so do these notes.',
      'Inherited limits: no reflection, ellipsoidal light, beaming, spots or third body; limb darkening is fixed from a table; only the spotted pair carries a stated misspecification, and a real star may have several.',
    ],
    discussion: [
      'A system shows two eclipses of equal depth and equal duration. What can you say about the two stars, and what can you not?',
      'Why does a spectroscopic light ratio help a grazing eclipse more than more photometry?',
      'The residual test failed on a real star. List three things the model leaves out that could do it.',
    ],
    extensions: [
      'Set the radii sum to 0.3, work out at what inclination the eclipses vanish, and check it with the slider.',
      'Move the inclination down from 90 with k = 0.75 and say at what value the flat bottom disappears.',
    ],
    modelNotes:
      'js/inference/binaries.js (the detached two-sphere light curve, the contacts, the identifiability rule), js/inference/binaryModel.js (the fitted model), js/eclipseField.js, js/eclipseWidgets.js, BINARIES.md.',
  },
};

const FLOW = {
  'two-stars-eclipsing': [
    {
      from: 'two-stars-one-orbit',
      to: 'which-eclipse-is-deeper',
      text: 'Two equal stars on a 3.2-day orbit seen edge on, and the prediction of which eclipse is deeper before the surface brightness is moved.',
    },
    {
      from: 'set-the-brightness-ratio',
      to: 'what-the-deeper-dip-says',
      text: 'Two runs of the surface brightness ratio, one below 1 and one above, with the two depths taken each time, and what the deeper eclipse says.',
    },
    {
      from: 'predict-the-flat-dip',
      to: 'why-a-dip-is-flat',
      text: 'Two runs of the radius ratio with the brightness held: the flat bottom is the eclipse that hides the smaller star, and the depth follows the temperature.',
    },
    {
      from: 'half-an-orbit',
      to: 'what-eclipses-leave-out',
      text: 'A secondary at exactly half an orbit means a circular orbit; what eclipses do not give.',
    },
  ],
};

const EXPECTATIONS = {
  'two-stars-eclipsing': {
    'set-the-brightness-ratio':
      'Two runs of J, one below 1 and one above (not within 0.1 of 1), every other slider as it opened, the depths taken from the readout at that J, and the deeper eclipse named from the two depths: the primary when J is below 1, the secondary when it is above.',
    'which-dip-is-flat':
      'Two runs of k with J held below 1, one k below 1 and one above (not within 0.1 of 1), the depths taken at that k, and the flat eclipse named: the secondary for k below 1, the primary for k above 1.',
  },
};

const BANDS = {
  'two-stars-eclipsing': {
    core: 'medium',
    quantitative: 'long',
    advanced: 'long',
  },
};

/** The guides, flows, expectations and time bands of the lesson above. */
export const INSTRUCTOR = {
  content: CONTENT,
  flow: FLOW,
  expectations: EXPECTATIONS,
  bands: BANDS,
};

/** The Spanish shadows by lesson id (what instructorLocale.js spreads). */
export const SHADOWS = {
  'two-stars-eclipsing': TWO_STARS_ECLIPSING_ES,
};

/** The deeper steps by lesson id (what js/investigations/depth*.js read). */
export const DEPTH = {
  'two-stars-eclipsing': TWO_STARS_ECLIPSING_DEEPER,
};
export const DEPTH_ES = {
  'two-stars-eclipsing': TWO_STARS_ECLIPSING_DEEPER_ES,
};

/** The lessons, in catalog order (what js/data/investigations.js spreads). */
export default [TWO_STARS_ECLIPSING];
