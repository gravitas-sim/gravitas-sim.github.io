// The words a lesson link needs before its first step is on screen (the lesson panel's own words and its assignment and failure notices): inv, assign, failure. Split from the deferred catalog so that a lesson's first screen does not download the other namespaces; ./en.rest.js holds those and ./en.deferred.js is the two together.
export const EN_OPENING = {
  // --- Classroom assignments --------------------------------------------------
  // Shown from lazy chunks (the builder, the link bridge, the lesson panel with
  // an assignment open), so none is in a first visit; ensureDeferredMessages() registers them.
  'assign.title': 'Build an activity',
  'assign.hint':
    'Choose the steps to set. Steps that build the world another step is about are added for you, and shown below where they land.',
  'assign.close': 'Close',
  'assign.name': 'Activity name',
  'assign.intro': 'Instructions for students (optional)',
  'assign.roster': 'Class or roster code (optional)',
  'assign.selectAll': 'Select all',
  'assign.selectNone': 'Clear',
  'assign.count':
    '{chosen} chosen, {included} included, of {total} in the investigation',
  'assign.build': 'Make the link',
  'assign.print': 'Printable instructions',
  'assign.download': 'Save as a file',
  'assign.link': 'Activity link',
  'assign.link.ok': 'A comfortable {n} characters.',
  'assign.link.long':
    'This link is {n} characters, above the {limit} that mail clients and course systems reliably carry. Fewer steps would shorten it; a truncated link fails at the student\u2019s end, where nobody can fix it.',
  'assign.added.setup':
    'Added: this builds the {scenario} world that \u201c{step}\u201d is about.',
  'assign.added.requires':
    'Added: \u201c{step}\u201d uses what this step produces.',
  'assign.added.summary':
    '{n} step(s) were added because the steps you chose are about the worlds they build.',
  'assign.subtitle':
    '{n} steps of {lesson} ({total} in the full investigation)',
  'assign.print.steps': '{n} steps',
  'assign.print.open': 'Open the activity at this address:',
  'assign.print.id': 'Activity {id}, issued {date}.',
  'assign.print.roster': 'Class code: {code}',

  'assign.depth': 'Depth',
  'assign.error.nothingSelected': 'Choose at least one step.',
  'assign.error.noLesson': 'That investigation could not be read.',
  'assign.error.unknownSteps':
    'This activity names steps the investigation does not have.',
  'assign.error.tooManySteps': 'An activity can hold at most {max} steps.',
  'assign.error.titleTooLong': 'That name is too long.',
  'assign.error.introTooLong': 'Those instructions are too long.',
  'assign.error.notAnObject': 'That link does not contain an activity.',
  'assign.error.wrongKind': 'That link is not an activity link.',
  'assign.error.badVersion': 'That activity link is malformed.',
  'assign.error.newerVersion':
    'That activity was made by a newer version of Gravitas. Reload the page and try again.',
  'assign.error.badLesson': 'That activity does not name an investigation.',
  'assign.error.badId': 'That activity has no usable identifier.',
  'assign.error.noSteps': 'That activity contains no steps.',
  'assign.error.badStepId':
    'That activity names a step in a form we cannot use.',
  'assign.error.duplicateSteps': 'That activity lists the same step twice.',
  'assign.error.fingerprintMismatch': 'That activity link is incomplete.',
  'assign.error.badText': 'That activity link is malformed.',
  'assign.error.unexpectedField':
    'That file carries a \u201c{field}\u201d field, which an activity never has. It was not made by this tool and has not been opened.',
  'assign.error.notJson': 'That file is not an activity.',
  'assign.error.tooLarge':
    'That link holds more than a link can carry, so it was not opened. Ask for the activity as a file.',
  'assign.error.corrupt':
    'That link looks incomplete. Mail clients sometimes break long links across lines.',
  'assign.error.noStepsLeft':
    'None of this activity\u2019s steps are in the investigation any more. It was probably set against an older version.',
  'assign.notice.changed':
    '{n} step(s) have been rewritten since this was set. Those start blank rather than showing an answer to a question that is no longer being asked.',
  'assign.notice.missing':
    '{n} step(s) are no longer in the investigation and have been left out.',
  'assign.notice.unpinned':
    'This activity was made before investigations came in versioned packages. It opens with {current}, and any step rewritten since is shown blank.',
  'assign.notice.major':
    'This activity was made with {pinned}; this Gravitas has {current}, a new major version. Its steps may have been rewritten, and any that were are shown blank.',
  'assign.notice.moved':
    'This activity was made with {pinned}, which this Gravitas no longer provides the investigation from. It opens with the investigation as it is now.',
  'assign.error.badPackage': 'That activity link names its package wrongly.',

  // --- The investigations panel ------------------------------------------------
  // Read only by js/investigations.js (ensureInvestigations() registers them),
  // js/lessonStage.js and the lesson engine; the base catalog keeps the dozen on
  // static buttons in index.html and the two the loader says when a chunk fails.
  'inv.stage.scale.display':
    'Compressed scale: every star is visible and the order by size is right, but the ratios on screen are not the ratios in the model.',
  'inv.stage.scale.true':
    'True scale: sizes are now in proportion, and the smallest stars are below what the canvas can draw. Select them from the list.',
  'inv.stage.nothingSelected':
    'Select a star first, on the canvas or from the list.',
  'inv.objects.many':
    '{count} objects on the canvas. Click one to select it; the list returns when a step names a few.',
  'inv.objects.empty': 'Nothing in this activity names an object.',
  'inv.tool.loading': 'Loading this instrument…',
  'inv.tool.failed':
    'This instrument could not be loaded. Check the connection and try again.',
  'inv.tool.retry': 'Try again',
  'inv.tool.reloadNeeded':
    'This instrument still could not be loaded. Reload the page to try again; your answers are kept.',
  'inv.tool.reload': 'Reload the page',
  'inv.tool.start': 'Return the instrument to its starting position',
  'inv.tool.pickable':
    'Diagram you can point at. Click or drag to move the cursor; the arrow keys move it too, and the sliders below do the same thing with numbers.',
  'inv.error.scenario': 'Could not load this step’s scenario.',
  'inv.plot.placeholder': 'Values you enter appear here',
  'inv.plot.title': 'Your measurements',
  'inv.import.default': 'Use selected object',
  'inv.import.needObject': 'Select an object with a measurable orbit first.',
  'inv.import.duplicate': 'You have already recorded that one.',
  'inv.import.full': 'All rows are filled. Clear one to import again.',
  'inv.take.default': 'Take reading',
  'inv.take.name': 'Take reading: {what}',
  'inv.take.predict': 'Make your prediction first.',
  'inv.take.none': '{what} is not showing, so there is nothing to read.',
  'inv.take.done': 'Reading taken: {what}, {value}.',
  'inv.take.from': 'Taken from {what}.',
  'inv.take.typed': 'Typed by you.',
  'inv.run.go': 'Run {run}',
  'inv.run.change': 'Change {param}',
  'inv.run.running': 'Running {run}. The scene comes back after.',
  'inv.run.done': 'Run {run} finished: {readings}.',
  'inv.run.canceled': 'Run canceled. The scene is back as it was.',
  'inv.run.failed': 'The run did not finish. Try again.',
  'inv.run.none': 'There is no scene to run. Go back a step, then return.',
  'inv.run.same': 'Change {param} before the next run.',
  'inv.run.all': 'Every run is made. Clear them to start again.',
  'inv.run.clear': 'Clear runs',
  'inv.run.cancel': 'Cancel run',
  'inv.run.empty': 'No runs yet.',
  'inv.run.caption': 'Runs: {param}, and what each run read',
  'inv.run.col': 'Run',
  'inv.span.for': 'Interval for: {what}',
  'inv.span.title': 'Interval reading',
  'inv.span.from': 'From',
  'inv.span.to': 'To',
  'inv.span.step': 'Arrow keys move a bound by {step}.',
  'inv.span.pick': 'Choose both bounds.',
  'inv.span.few': 'Fewer than two points lie between the bounds.',
  'inv.span.result':
    '{n} points, {lo} to {hi}: mean {mean}, standard error {se}.',
  'inv.span.clip': 'The bounds were cut to the data.',
  'inv.span.note':
    'The standard error is the scatter of these points over the square root of their number.',
  'inv.span.take': 'Take interval reading',
  'inv.span.done':
    'Reading taken: {what}, mean {mean}, {n} points, standard error {se}.',
  'inv.slip.again': 'You can try again.',
  'inv.action.finish': 'Finish',
  'inv.action.next': 'Next',
  'inv.probe.unavailable': 'Readout unavailable',
  // The object list's chips: a role is the lesson author's handle for a body; its label comes from the
  // key (`starA` is "star A"), and these are the words that differ between languages.
  'inv.role.star': 'star',
  'inv.role.planet': 'planet',
  'inv.role.earth': 'Earth',
  'inv.role.sun': 'Sun',
  'inv.role.mars': 'Mars',
  'inv.role.spacecraft': 'spacecraft',
  'inv.role.starA': 'star A',
  'inv.role.starB': 'star B',
  'inv.role.io': 'Io',
  'inv.role.europa': 'Europa',
  'inv.role.ganymede': 'Ganymede',
  'inv.role.callisto': 'Callisto',
  'inv.role.circular': 'circular orbiter',
  'inv.role.eccentric': 'eccentric orbiter',
  'inv.role.moon': 'Moon',
  'inv.role.alpha': 'alpha',
  'inv.role.beta': 'beta',
  'inv.role.gamma': 'gamma',
  'inv.role.station': 'station',
  'inv.role.primary': 'primary',
  'inv.role.secondary': 'secondary',
  'inv.role.tracer': 'tracer',
  'inv.role.e': 'planet e',
  'inv.role.f': 'planet f',
  'inv.role.g': 'planet g',
  'inv.role.mercury': 'Mercury',
  'inv.role.jupiter': 'Jupiter',
  'inv.role.bulge': 'central bulge',
  'inv.role.inner': 'inner',
  'inv.role.middle': 'middle',
  'inv.role.outer': 'outer',
  'inv.role.venus': 'Venus',
  'inv.role.ceres': 'Ceres',
  'inv.role.neptune': 'Neptune',
  'inv.role.saturn': 'Saturn',
  'inv.role.dwarf': 'dwarf',
  'inv.role.giant': 'giant',
  'inv.role.cursor': 'cursor',
  'inv.role.m020': '0.2 M☉',
  'inv.role.m050': '0.5 M☉',
  'inv.role.m100': '1 M☉',
  'inv.role.m200': '2 M☉',
  'inv.role.m500': '5 M☉',
  'inv.role.m1000': '10 M☉',
  'inv.role.m2000': '20 M☉',
  'inv.role.m4000': '40 M☉',
  'inv.role.a': 'A',
  'inv.role.b': 'B',
  'inv.role.visitor': 'visitor',
  'inv.role.hole': 'black hole',
  'inv.role.light': 'lighter',
  'inv.role.heavy': 'heavier',
  'inv.role.one': 'one',
  'inv.role.two': 'two',
  'inv.role.three': 'three',
  'inv.role.supergiant': 'supergiant',
  'inv.role.main': 'main sequence',
  'inv.role.wd': 'white dwarf',
  'inv.role.young': 'young',
  'inv.role.old': 'old',
  'inv.answer.correct': 'Correct.',
  'inv.evidenceFrom.engine':
    'Your evidence here comes from the simulation engine: the numbers are measured off bodies it integrated.',
  'inv.evidenceFrom.model':
    'Your evidence here comes from a specialized model computed in a panel, not from the simulation engine.',
  'inv.evidenceFrom.data':
    'Your evidence here comes from published observations, reduced and shown as their authors released them.',
  'inv.evidenceFrom.illustration':
    'Your evidence here comes from a diagram drawn to explain a relationship, not from a measurement.',
  'inv.evidenceFrom.computation':
    'Your evidence here comes from a Python notebook you ran on the compute page, on a file Gravitas wrote: the numbers come from the notebook, not from the simulation.',
  'inv.answer.saysNothing':
    'That looks empty. Write a sentence or two - what you measured, and how it compares with what you predicted.',
  'inv.answer.recorded': 'Recorded.',
  'inv.answer.model': 'Model answer shown.',
  'inv.plot.point': 'Point',
  'inv.plot.tableCaption': '{title}: the plotted points as numbers',
  'inv.plot.canvasLabel':
    '{title}: a scatter plot of {n} points. The same points are in the table below.',
  'inv.predict.held':
    'Your answer is recorded. It stays unmarked until you reach “{title}”, so the experiment settles it rather than the answer key.',
  'inv.predict.youSaid': 'You predicted: {choice}',
  'inv.predict.right': 'That is what happened.',
  'inv.predict.wrong': 'What happened instead: {answer}',
  'inv.announce.started': 'Investigation started: {title}',
  'inv.report.building': 'Building…',
  'inv.report.failed': 'Could not build the report.',
  'inv.report.download': 'Download lab report (PDF)',
  'inv.report.downloadHtml': 'Download lab report (web page)',
  'inv.finish.title': 'Finished',
  'inv.finish.close': 'Close without downloading',
  'inv.finish.summary':
    'You have opened <strong>{visited} of {steps}</strong> steps and answered <strong>{answered} of {graded}</strong> questions.',
  'inv.finish.note':
    'A report is only needed if you are submitting this for credit. If you are here for your own interest, you can simply close the panel: your progress is saved either way.',
  'inv.finish.name': 'Your name, as it should appear on the report',
  'inv.finish.namePh': 'e.g. Ada Lovelace',
  'inv.finish.nameErr': 'Enter a name so the report can be attributed to you.',
  'inv.finish.back': 'Keep working',
  'inv.finish.fine':
    'The report lists every question, your answers, and which of the automatically checked ones matched. It also carries links that reopen the exact simulations you used.',
  'inv.finish.progress': 'Download a progress file',
  'inv.token.show': 'Show the submission token',
  'inv.token.label':
    'Submission token. Paste it where your instructor asks for it.',
  'inv.token.copy': 'Copy',
  'inv.token.copied': 'Submission token copied.',
  'inv.token.noCopy': 'Could not copy. Select the text and copy it yourself.',
  'inv.token.save': 'Download as a text file',
  'inv.token.failed':
    'The submission token could not be made. The PDF report still carries every answer.',
  'inv.field.choose': 'Choose…',
  'inv.field.auto': 'worked out for you',
  'inv.model.compare': 'Compare with a model answer',
  'inv.model.writeFirst': 'Write your own answer first.',
  'inv.answer.change': 'Change answer',
  'inv.answer.changed': 'Answer cleared. Your first answer is still on record.',
  'inv.wedge.readout':
    "Each slice is <strong>{share}%</strong> of the orbit's area, and the planet spends <strong>{time}</strong> traversing every one of them.",
  'inv.import.added': 'Added {value}.',
  'inv.depth.deeper': 'Go deeper',
  'inv.depth.shallower': 'Fewer steps',
  'inv.answer.needsUncertainty':
    'Give your value and its uncertainty, for example 8.1 ± 0.2.',
  'inv.progress.steps': '{done} of {total} steps',
  'inv.card.loading': 'Loading…',
  'inv.card.review': 'Review investigation',
  'inv.card.start': 'Start investigation',
  'inv.card.resume': 'Resume at step {n}',
  'inv.card.complete': 'Complete',
  'inv.card.seen': '{done} of {total} steps seen',
  'inv.card.report': 'Lab report',
  'inv.card.series': '{label}, investigation {index} of {of}',
  'failure.corrupt.title': 'Saved data cannot be read',
  'failure.corrupt.body':
    'It has not been changed. Keep it, export a copy, or discard it once exported.',
  'failure.corrupt.keep': 'Keep it',
  'failure.corrupt.export': 'Export a copy',
  'failure.corrupt.discard': 'Discard',

  // --- The browser's search and filters ---------------------------------------
  // Options are generated from the manifest; the subject names are the lessons'
  // tag vocabulary, translated once here, not in every lesson file.
  'inv.filter.search.placeholder': 'Search by title, topic or subject',
  'inv.filter.query': 'Search',
  'inv.filter.subject': 'Subject',
  'inv.filter.subject.any': 'Any subject',
  'inv.filter.subject.option': '{subject} ({n})',
  'inv.filter.length': 'Time needed',
  'inv.filter.length.any': 'Any length',
  'inv.filter.length.demo': 'Demonstration (25 min or less)',
  'inv.filter.length.period': 'One class period (up to 50 min)',
  'inv.filter.length.long': 'More than a period (50 min+)',
  'inv.filter.calculation': 'Calculation',
  'inv.filter.calculation.any': 'Any amount of arithmetic',
  'inv.filter.calculation.none': 'No numbers to work out',
  'inv.filter.calculation.some': 'A few numbers to work out',
  'inv.filter.calculation.lots': 'Several numbers to work out',
  'inv.filter.progress': 'Progress',
  'inv.filter.progress.any': 'Any progress',
  'inv.filter.progress.new': 'Not started',
  'inv.filter.progress.going': 'In progress',
  'inv.filter.progress.done': 'Finished',
  'inv.filter.clear': 'Clear filters',
  'inv.filter.count': {
    one: '{n} of {total} investigations matches',
    other: '{n} of {total} investigations match',
  },

  'inv.tag.chaos': 'Chaos',
  'inv.tag.compact-objects': 'Compact objects',
  'inv.tag.exoplanets': 'Exoplanets',
  'inv.tag.galaxies': 'Galaxies',
  'inv.tag.gravity': 'Gravity',
  'inv.tag.habitability': 'Habitability',
  'inv.tag.observing': 'Observing',
  'inv.tag.orbits': 'Orbits',
  'inv.tag.resonance': 'Resonance',
  'inv.tag.solar-system': 'The solar system',
  'inv.tag.spaceflight': 'Spaceflight',
  'inv.tag.stellar-evolution': 'Stellar evolution',
  'inv.tag.waves': 'Gravitational waves',
  'inv.tag.stars': 'Stars',

  'inv.empty.search': 'Nothing matches “{query}”.',
  'inv.empty.filters': 'No investigation matches all of those at once.',
  'inv.empty.relax': {
    one: 'Ignore {filter}: {n} investigation',
    other: 'Ignore {filter}: {n} investigations',
  },

  // --- The curated orders -----------------------------------------------------
  'inv.seq.heading': 'Ways through',
  'inv.seq.intro':
    'Investigations stand alone, but some build on each other. These are orders that work, with what each one assumes you have already done.',
  'inv.seq.all': 'Every investigation',
  'inv.seq.needs': 'Assumes you have done: {lessons}.',
  'inv.seq.needs.none': 'Nothing assumed. Start here.',
  'inv.seq.fit.demo': 'Fits a demonstration',
  'inv.seq.fit.period': 'Fits a class period',
  'inv.seq.fit.long': 'Longer than a period',
  'inv.seq.assign':
    'Cut a shorter activity out of this investigation with the activity builder',

  'inv.seq.sky.title': 'The sky',
  'inv.seq.sky.blurb':
    'Where things are in the sky and why they move: the turning of the stars, the Sun’s year, the Moon’s phases and eclipses, the planets’ loops, and then planning a night at a telescope. The first sequence for an introductory course; each takes 10 to 20 minutes.',
  'inv.seq.sky.the-turning-sky':
    'Start here: coordinates, sidereal time and the four minutes.',
  'inv.seq.sky.the-sun-through-the-year':
    'The Sun’s height and the day’s length through the year, and the seasons.',
  'inv.seq.sky.phases-and-eclipses':
    'The Moon’s phases, and why eclipses are rare.',
  'inv.seq.sky.wanderers-on-the-sky':
    'The planets’ loops, from the sky and from above; pairs with Why Mars Goes Backwards.',
  'inv.seq.sky.plan-a-night':
    'Put it to work: choose targets for a night at a telescope.',

  'inv.seq.gravity.title': 'Gravity and orbits',
  'inv.seq.gravity.blurb':
    'From the shape of an orbit to moving between two of them, then a third body, black holes and gravitational waves. Start with Kepler’s Laws; everything after refers back to them.',
  'inv.seq.gravity.keplers-laws':
    'The three laws, measured rather than recited. Everything after this refers back to the ellipse and the period–size relation you find here.',
  'inv.seq.gravity.retrograde-motion':
    'Kepler’s period law used on a puzzle: why Mars appears to loop. A change of frame, not a change of physics.',
  'inv.seq.gravity.power-law-gravity':
    'What would orbits look like if gravity fell off differently? Shows which parts of Kepler’s laws are special to one inverse square.',
  'inv.seq.gravity.orbital-energy':
    'Why a faster orbit is a lower one. The energy bookkeeping here is what makes a transfer burn make sense instead of looking backwards.',
  'inv.seq.gravity.tides':
    'Gravity that changes across a body: why the oceans rise twice a day and why moons come to face their planets.',
  'inv.seq.gravity.hohmann-transfer':
    'The cheapest way between two circular orbits, planned and flown. Short enough to run as a demonstration once the energy argument is in place.',
  'inv.seq.gravity.gravity-assist':
    'The other way to change orbit: borrow from a planet instead of burning fuel. Reads as a companion to the transfer investigation rather than a sequel.',
  'inv.seq.gravity.lagrange-points':
    'The equilibrium points of the restricted problem, and the rotating frame they live in. The frame is what the next investigation leans on.',
  'inv.seq.gravity.when-orbits-lock':
    'The gentlest introduction to a third body: repeated small tugs that add up. Needs only the two-body picture.',
  'inv.seq.gravity.butterfly-effect':
    'Sensitive dependence, measured with a separation you watch grow. Much more convincing once you have seen an orbit that stays put.',
  'inv.seq.gravity.black-holes':
    'Orbital energy taken to its limit: how close can something orbit, and what does escape mean when nothing escapes?',
  'inv.seq.gravity.what-is-a-gravitational-wave':
    'No physics assumed, and nothing to read first. What has to be moving, what travels, what stretches, and how an instrument notices.',
  'inv.seq.gravity.listening-to-spacetime':
    'The same instrument taken much further: measuring a source from its signal, and comparing a model with what two detectors actually recorded. Far easier if you have done the first one, but not gated on it.',

  'inv.seq.light.title': 'Light and stars',
  'inv.seq.light.blurb':
    'What starlight carries: color and temperature, spectral lines and motion, then what the stars are, how they are weighed, how they work inside and how they end. The first thirteen are the path, and the first three take 15 to 25 minutes each; the twelve under "In depth" go further: spectra and gravity, the HR diagram, the lives of stars in numbers, masses and radii, populations, rotation and flares, explosions and the variables that measure distance. Each investigation says what it leaves out.',
  'inv.seq.light.color-and-temperature':
    'Start here: why a hot star is blue and a cool one red, and how to read a temperature from a color.',
  'inv.seq.light.what-a-spectrum-is-made-of':
    'A spectrum split into its kinds: continuous, emission and absorption, and what each says about the gas.',
  'inv.seq.light.lines-and-motion':
    'The same lines, shifted: speed along the line of sight from the Doppler shift.',
  'inv.seq.light.a-universe-of-stars':
    'Brightness, distance and luminosity put together: the Hertzsprung–Russell diagram, built from real stars. No other investigation needed first.',
  'inv.seq.light.weighing-stars':
    'Binary orbits turned into masses: the only direct way to weigh a star.',
  'inv.seq.light.scaling-the-main-sequence':
    'Why more massive stars are so much brighter: the scaling laws that follow from the balance inside a star.',
  'inv.seq.light.inside-a-star':
    'The balance that holds a star up, and what changes when it shifts. Needs the lives of stars first.',
  'inv.seq.light.lives-of-stars':
    'Follow stars of different masses from birth to death and read their ages off the diagram.',
  'inv.seq.light.the-limit':
    'Where stellar death ends: the mass limit for a white dwarf and what lies beyond it.',
  'inv.seq.light.two-clusters-two-ages':
    'Fit an age and a distance to two synthetic clusters, and see how far the age moves when the assumed metallicity changes.',
  'inv.seq.light.how-old-is-this-white-dwarf':
    'Read how long a white dwarf has been cooling, and keep the error of the cooling law apart from the uncertainty of the measurement. Needs the limit first.',
  'inv.seq.light.from-star-to-remnant':
    'From the mass a star is born with to what it leaves: a white dwarf, a neutron star or a black hole, with the odds. Needs the limit and the lives of stars first.',
  'inv.seq.light.cluster-membership':
    'Real data from a real cluster: which stars belong, from their motions. Uses the diagram and the idea of a population.',

  'inv.seq.planets.title': 'Planets and exoplanets',
  'inv.seq.planets.blurb':
    'The two methods that have found nearly every known planet, then using them together on an unknown star, then whether anywhere is habitable and what two stars do to a planet. Longer investigations: plan on two sittings, or set part of one as homework. Better after Gravity and orbits.',
  'inv.seq.planets.transit-photometry':
    'Depth, duration and noise, from a light curve you measure yourself. The vocabulary the rest of the sequence uses.',
  'inv.seq.planets.radial-velocity':
    'The other half of the picture: what the star does. Transits give you size, this gives you mass, and neither alone gives you a density.',
  'inv.seq.planets.detect-this-planet':
    'An unknown system with both instruments and no answer key. Worth doing only once both methods are familiar.',
  'inv.seq.planets.design-the-schedule':
    'The same argument on the real instrument, where the run takes minutes and cannot be rewound. Do the analytic version first; this one asks you to plan the observing yourself.',
  'inv.seq.planets.goldilocks-question':
    'What a detection does and does not tell you about whether anywhere is habitable. Needs the transit investigation; the radial-velocity one helps.',
  'inv.seq.planets.why-venus-is-hot':
    'Why a planet can be hotter than sunlight alone makes it: Earth, then Venus.',
  'inv.seq.planets.two-greenhouse-models':
    'Two greenhouse models for one planet, and why their free numbers differ.',
  'inv.seq.planets.the-turning-sun':
    'Fourteen days of pictures of the Sun: where a spot is, how fast a group turns as the Earth sees it and against the stars, and what two groups can and cannot show.',
  'inv.seq.planets.the-suns-power':
    'A flux measured at the Earth brought to one astronomical unit, the Sun’s luminosity and temperature, and what the interval of a mean leaves out.',
  'inv.seq.planets.the-gaps-in-the-belt':
    'A real catalog of 8,886 numbered asteroids: how deep the gaps at Jupiter’s resonances are against a smooth baseline, with an interval, and where the method says it cannot tell.',
  'inv.seq.planets.how-fast-does-it-spin':
    'A synthetic light curve: the rotation period from the periodogram, the amplitude and the bound it gives on the shape, and what one point a night hides.',
  'inv.seq.planets.how-hot-is-the-day-side': 'Eclipse depth and day-side heat.',
  'inv.seq.planets.phases-and-albedo': 'A phase curve and an albedo.',
  'inv.seq.planets.why-rings':
    'Why rings lie inside a planet’s Roche limit, and what a moon’s resonance clears from one.',
  'inv.seq.planets.tides-that-move-the-moon':
    'The Moon’s tide on Earth pushes the Moon outward and lengthens the day, until the model is run backward.',
  'inv.seq.planets.ios-fire':
    'Jupiter’s tide flexes Io: the heat in one orbit, and why the formula gives a bound.',
  'inv.seq.planets.binary-star-planets':
    'Stability, resonance and chaos at once, deciding where a planet can survive around two stars.',
  'inv.seq.planets.extending-an-experiment':
    'An experiment of twenty planets extended in Python to a population, with what its interval covers and what it does not. Needs the compute page and a connection.',
  'inv.seq.planets.refitting-a-transit':
    'The fit panel’s transit model fitted again by a different route in Python, and what the route changes. Needs the compute page and a connection.',
  'inv.seq.planets.what-is-it-made-of':
    'A planet’s radius, mass and density with the star’s stated uncertainty inside them: how much of each is the star’s, what a mis-stated star does, and what a density can and cannot say.',
  'inv.seq.planets.how-many-earths':
    'A survey lists planets it could see. How many could it have seen, what does a count of what was found become a rate, and what does a bin with none, or one the survey could hardly see, say?',
  'inv.seq.planets.what-kinds-of-planets-exist':
    'Planets sorted by bulk density on a mass-radius diagram, and a survey’s grid of sizes and periods read against what it could see: what a density does and does not say, what a few listings make of a rate, and why a diagram cannot say whether a planet keeps an atmosphere.',
  'inv.seq.planets.the-transit-that-was-a-star':
    'Four candidates whose dips were a star: what alternating depths mean, why an equal pair passes two tests, how a difference image rejects a blend and why one too close survives, and what a neighbor does to a real planet’s radius.',
  'inv.seq.planets.planning-a-transit-campaign':
    'A planet with a known ephemeris, a telescope and two weeks of nights: which transits fit the window whole, what the weather leaves, and why a period-search cadence and a target that is up too briefly both fail a campaign.',
  'inv.seq.planets.one-planet-every-method':
    'One synthetic planet through the transit, the velocity curve, the joint fit and the checklist: a density with the star’s share of its uncertainty, a candidate that survived but was not validated, and what a report must carry for every record.',
  'inv.seq.planets.planet-or-not':
    'Eight synthetic candidates vetted with odd-even depths, a second-eclipse search and a centroid test, and what a passed checklist does not mean. Some cannot be decided.',
  'inv.seq.planets.why-we-cannot-see-earth':
    'Two separate problems, an angle and a contrast: where Earth is on the sky at ten parsecs, how much fainter than its star it is, and why λ/D is not a coronagraph’s inner working angle.',
  'inv.seq.planets.architectures':
    'The planets found by direct imaging and the planets of the Solar System on one log diagram: what imaging can find, and why a method’s sample is not a population.',
  'inv.seq.planets.two-periodograms':
    'A Lomb-Scargle and a box least squares periodogram of one light curve, and what a period from a periodogram can claim. Needs the compute page and a connection.',
  'inv.seq.planets.sampling-a-posterior':
    'A transit’s posterior sampled in Python, with the convergence checks that decide when its interval may be quoted. Needs the compute page and a connection.',
  'inv.seq.planets.the-clock-that-drifts':
    'Measure when a planet transits and read the wave a second planet writes in the times. Needs transit photometry first.',
  'inv.seq.gravity.integrators-in-practice':
    'Four integrators compared by the energy they lose on a real system, in Python. Needs the compute page and a connection.',

  'inv.seq.solar.title': 'Planets and the Sun',
  'inv.seq.solar.blurb':
    'The Solar System as a unit: its scale, then worlds and their atmospheres, craters, moons, rings and tides, the small bodies, comets and the Sun, then the same investigations at the majors and upper depths. Short investigations; the survey ones come first. Not here yet, with the reasons in the course package: how worlds compare inside, marking a Mars surface, space weather and the sunspot cycle, and absolute crater ages. Better after Gravity and orbits.',
  'inv.seq.solar.the-scale-of-the-solar-system':
    'True distances, light time and a scale model: the sizes and the spaces between them.',
  'inv.seq.solar.why-venus-is-hot':
    'What sunlight alone gives a planet, and the gap a greenhouse closes.',
  'inv.seq.solar.which-surface-is-older':
    'Counting craters to rank surfaces by age, without a calendar.',
  'inv.seq.solar.moons-of-the-giants':
    'Three moons keeping step, and what a near-miss of 2 can and cannot prove.',
  'inv.seq.solar.why-rings':
    'Why a ring and not a moon: the Roche limit and the resonances in a ring.',
  'inv.seq.solar.tides-that-move-the-moon':
    'How tides push a moon outward, and what that costs the planet’s spin.',
  'inv.seq.solar.ios-fire':
    'Where Io’s heat comes from, bounded by what nobody knows of its interior.',
  'inv.seq.solar.the-gaps-in-the-belt':
    'A real catalog of asteroids: where they are not, and why.',
  'inv.seq.solar.how-fast-does-it-spin':
    'A rotation period and a shape bound from a synthetic light curve.',
  'inv.seq.solar.comets-and-the-sun':
    'A comet’s two orbit ends, its heat at each, and which way the tail points.',
  'inv.seq.solar.the-turning-sun':
    'A rotation rate from a spot, and a correction for the Earth’s own motion.',
  'inv.seq.solar.the-suns-power':
    'The Sun’s power from a flux measured at the Earth.',
  'inv.seq.solar.goldilocks-question':
    'Why a habitable zone has edges, and what moves them.',
  'inv.seq.solar.craters-by-size':
    'The size distribution of craters and what it says about a surface. Needs Which Surface Is Older.',
  'inv.seq.solar.how-hot-is-the-day-side':
    'Eclipse depth as heat, at the majors depth. Needs Why Venus Is Hot.',
  'inv.seq.solar.weighing-jupiter':
    'Kepler’s third law on four moons: a planet’s mass from its satellites.',
  'inv.seq.solar.two-greenhouse-models':
    'Two greenhouse models and what each leaves out, at the upper depth. Needs Why Venus Is Hot.',
  'inv.seq.solar.what-a-crater-diameter-is-worth':
    'What a crater’s diameter does and does not say, at the upper depth. Needs Which Surface Is Older.',
  'inv.seq.solar.when-orbits-lock':
    'The Laplace argument librating over years: what proves a resonance. Long.',

  'inv.seq.galaxies.title': 'Galaxies and the universe',
  'inv.seq.galaxies.blurb':
    'Our place in the Milky Way, the mass we cannot see, light bent by gravity, the distance ladder from variable stars, and the expanding universe. Short investigations in three groups. Better after Gravity and orbits and Light and stars.',
  'inv.seq.galaxies.the-suns-motion':
    'Start here: the Sun’s own motion through the Galaxy, from the stars around it.',
  'inv.seq.galaxies.the-rotating-disk':
    'How the whole disk turns, and why the rotation curve is not what the visible matter predicts.',
  'inv.seq.galaxies.how-far-and-how-sure':
    'What a Gaia parallax supports: a likelihood of the distance, its interval, a lower limit or nothing when the parallax is weak, and what a prior and the zero point add.',
  'inv.seq.galaxies.what-gaia-does-not-see':
    'A Gaia sample is the stars that passed its cuts: what each cut removes from NGC 2420, how the diagram changes shape, and how the cluster’s distance moves.',
  'inv.seq.galaxies.missing-mass':
    'The rotation curve turned into a mass: the evidence for dark matter, with real galaxies.',
  'inv.seq.galaxies.bending-light':
    'Gravity bends light: the deflection angle, and what it takes to see it. The first of three on lensing.',
  'inv.seq.galaxies.einstein-rings-and-arcs':
    'A galaxy as the lens: rings and arcs, and a second way to weigh what we cannot see.',
  'inv.seq.galaxies.a-lens-passing-by':
    'A single star as the lens: the brightening that gives a lone planet or a dark object away.',
  'inv.seq.galaxies.the-beat-of-a-star':
    'Start of the distance ladder: a star whose light beats, and how to read its period.',
  'inv.seq.galaxies.which-kind-of-variable':
    'Not every variable is a standard candle: tell the kinds apart from the shape of the curve.',
  'inv.seq.galaxies.leavitts-law':
    'Period and luminosity tied together: the relation that turned Cepheids into rulers.',
  'inv.seq.galaxies.the-first-rung':
    'Calibrate the rung with a nearby Cepheid, then use it to reach another galaxy.',
  'inv.seq.galaxies.the-metallicity-term':
    'The rung with a second dial: how a Cepheid’s metal content moves a distance, and by how much we are sure.',
  'inv.seq.galaxies.standard-candles':
    'Supernovae as standard candles: how far a bright, standard explosion can be seen, and what it says about the expansion.',
  'inv.seq.galaxies.the-expanding-universe':
    'Distances meet redshifts: Hubble’s law, the expansion and its rate, from real galaxies.',
  'inv.seq.galaxies.the-shape-of-expansion':
    'Fit the expansion history to see what the universe is made of. The most quantitative of the group.',
  'inv.seq.galaxies.where-galaxies-live':
    'The last view: galaxies in space, and what their clustering tells us. Needs the expansion, not the fit.',

  'inv.seq.observing.title': 'Observing and measuring',
  'inv.seq.observing.blurb':
    'How to learn something true from a telescope: what a measurement and its uncertainty claim, choose targets, schedule a run, measure spectra and light curves, and ask what a survey leaves out. Uses the quantitative depth where there is one. Better after The sky.',
  'inv.seq.observing.what-is-a-measurement':
    'Start here: mark one synthetic star again and again, and read the mean, its standard error and what more marks buy.',
  'inv.seq.observing.what-does-plus-minus-claim':
    'Count how often a stated plus-or-minus holds the truth, and why a precise, biased instrument is confidently wrong.',
  'inv.seq.observing.when-the-method-must-refuse':
    'Data that fix only a product of two parameters, and a model that does not describe the data: what an honest analysis reports instead of a number.',
  'inv.seq.observing.plan-a-night':
    'Choose targets for a night at a telescope, with the Sky Lab’s time and place.',
  'inv.seq.observing.twelve-nights':
    'A real run of twelve nights: weather, the Moon and what the schedule costs you.',
  'inv.seq.observing.what-a-spectrum-is-made-of':
    'Read a spectrum quantitatively: where the lines are and how strong.',
  'inv.seq.observing.lines-and-motion':
    'Measure a shift in wavelength and turn it into a speed.',
  'inv.seq.observing.what-a-ccd-records':
    'What the camera adds before the measurement: bias, dark and flat frames, a cosmic ray and a saturated star, on synthetic frames with a known truth.',
  'inv.seq.observing.signal-noise-and-exposure':
    'How long to expose: the noise of a measurement, what limits a bright and a faint star, and what a bright sky costs. Needs the calibration frames.',
  'inv.seq.observing.a-variable-star-from-frames':
    'Differential photometry of forty frames: a comparison star removes the cloud, and a check star says whether a variation is real. Needs the calibration frames.',
  'inv.seq.observing.measuring-the-moon':
    'A real picture of the Moon: give it a scale from a known length and measure a dark plain in kilometers.',
  'inv.seq.observing.how-far-is-that-star':
    'A shift, a motion and a parallax from fourteen positions of one star: a distance with an interval.',
  'inv.seq.observing.a-binary-stars-orbit':
    'Positions over sixteen years fix an orbit and the mass of the pair, and leave the rest open.',
  'inv.seq.observing.weighing-jupiter':
    'Weigh Jupiter from four moons: a cadence that can measure Io, a sinusoid for each, and Kepler’s third law with an uncertainty.',
  'inv.seq.observing.which-surface-is-older':
    'Which of two surfaces is older: craters per area in two regions of the Moon and of Mars, a density ratio with its interval, and what it assumes.',
  'inv.seq.observing.craters-by-size':
    'The size-frequency plot of craters with its error bars, a slope with its interval, and a count that stops short. Needs the first crater investigation.',
  'inv.seq.observing.what-a-crater-diameter-is-worth':
    'One circle on a map: the diameter, the four terms of its uncertainty, and why no age in years is reported. Needs the first crater investigation.',
  'inv.seq.observing.what-is-in-this-field':
    'What a detector lists is not what is there: a source list at two thresholds, the width of the stars, and the completeness curve from stars added to the frame.',
  'inv.seq.observing.transit-photometry':
    'Measure depth, duration and noise on a light curve: the photometry the rest relies on.',
  'inv.seq.observing.design-the-schedule':
    'Plan an observing run for a planet: when to look, and for how long, given the nights you have.',
  'inv.seq.observing.who-gets-counted':
    'Start of the selection-effects group: a survey counts only what it can see.',
  'inv.seq.observing.why-the-bright-ones-win':
    'Brightness bias, made quantitative: why the sample is not the population.',
  'inv.seq.observing.two-stars-eclipsing':
    'Which star is hotter and which is smaller from two eclipses, and what a fit of the pair can and cannot fix.',
  'inv.seq.observing.weighing-the-stars-for-real':
    'Weighing two stars from their Doppler shifts and an eclipse, and why velocities alone give only a minimum.',
  'inv.seq.observing.how-fast-does-the-star-spin':
    'Reading a star’s rotation period from its spots, and why the light alone can leave a second period open.',
  'inv.seq.observing.flares':
    'Finding flares in a red dwarf’s light, their equivalent durations, and how often flares of each size occur.',
  'inv.seq.observing.why-the-period-is-wrong':
    'Why a period from one night a visit can be wrong, and how the cadence decides.',
  'inv.seq.observing.deep-or-wide':
    'Which finds more: the same nights as long exposures over a small area, or short ones over a large one.',
  'inv.seq.observing.two-telescopes-one-question':
    'One goal, two telescopes: why the large one takes about 1 in 65 of the time.',
  'inv.seq.observing.propose-an-observation':
    'Design a survey for a stated goal, predict what it finds and justify the plan: many plans are right.',
  'inv.seq.observing.plan-an-exposure':
    'Turn the CCD equation into a plan: how long, and what limits it.',
  'inv.seq.observing.the-completeness-curve':
    'Put a number on what a survey misses, and correct for it.',
  'inv.seq.observing.what-a-telescope-resolves':
    'What aperture and the air do to a pair of stars.',
  'inv.seq.observing.why-two-lines-become-one':
    'Why a spectrograph can show two lines as one, and what a wavelength scale costs.',
  'inv.seq.observing.the-saturated-star':
    'Why the brightest star has the wrong magnitude, and what bleeding and cosmic rays do.',
  'inv.seq.observing.counts-to-magnitudes':
    'Why a star looks fainter low in the sky, and how a night of standards makes magnitudes.',
  'inv.seq.instruments.title': 'Observing and instruments',
  'inv.seq.instruments.blurb':
    'The observing unit end to end: the telescope and what it resolves, the detector and the frames it makes, exposure, the sky behind the star, coordinates and time, calibration to a magnitude, spectra, cadence and survey design, then one night traced from plan to report and the whole chain as a single calculation. Short investigations first; the connecting and capstone ones last. Better after The sky.',
  'inv.seq.instruments.what-a-ccd-records':
    'Bias, dark and flat frames: what a star’s light needs taken out before it is a measurement.',
  'inv.seq.instruments.what-a-telescope-resolves':
    'What a telescope can separate: the diffraction limit against the seeing.',
  'inv.seq.instruments.deep-or-wide':
    'Which finds more: the same nights as long exposures over a small area or short ones over a large one.',
  'inv.seq.instruments.two-telescopes-one-question':
    'One goal, two telescopes: why the large one takes about 1 in 65 of the time.',
  'inv.seq.instruments.signal-noise-and-exposure':
    'How long to expose to reach a signal-to-noise, and why four times the light is not four times the quality.',
  'inv.seq.instruments.plan-an-exposure':
    'Turn the CCD equation into a plan: how long, and what limits it.',
  'inv.seq.instruments.which-instrument-for-which-question':
    'Five facilities from the library and the property that decides the choice: light, pixels, field or wavelength.',
  'inv.seq.instruments.the-sky-background':
    'The sky as a light of its own: what it costs in exposure, and when the Moon matters.',
  'inv.seq.instruments.coordinates-and-time':
    'Sidereal time, the hour angle and precession: why a catalog position has an epoch.',
  'inv.seq.instruments.the-saturated-star':
    'Why the brightest star in the frame has the wrong magnitude, and where a measurement is safe.',
  'inv.seq.instruments.why-two-lines-become-one':
    'Why a spectrograph can show two lines as one, and how a wavelength scale is calibrated from an arc.',
  'inv.seq.instruments.counts-to-magnitudes':
    'Why a star looks fainter low in the sky, and how a night of standards makes magnitudes.',
  'inv.seq.instruments.why-the-period-is-wrong':
    'Why a period from one night a visit can be wrong, and how the cadence decides.',
  'inv.seq.instruments.design-the-schedule':
    'Eight nights on the real instrument: the times you choose decide the answer.',
  'inv.seq.instruments.a-variable-star-from-frames':
    'Differential photometry of forty frames: why a comparison star removes the cloud.',
  'inv.seq.instruments.what-is-in-this-field':
    'The sources a detector lists, the width of the stars, and how faint a search can see.',
  'inv.seq.instruments.a-night-at-the-telescope':
    'One observation end to end: plan, expose, calibrate, measure and report, with the number each station hands on.',
  'inv.seq.instruments.propose-an-observation':
    'Design a survey for a stated goal, predict what it finds and justify the plan: many plans are right.',
  'inv.seq.instruments.from-photons-to-a-number':
    'The whole chain as one traced calculation, with the uncertainty carried at every step.',
  'inv.seq.light.spectra-tell-temperature-and-gravity':
    'Four real spectra: why one line is not a thermometer, and what gravity does to a line.',
  'inv.seq.light.reading-the-hr-diagram':
    'The regions of the diagram, how a distance puts a star on it and why the main sequence is a band.',
  'inv.seq.light.a-stars-life-in-numbers':
    'The main-sequence lifetimes in numbers, why the heaviest die first and the turnoff as a clock.',
  'inv.seq.light.two-stars-eclipsing':
    'An eclipsing pair: radii and the limits of what the light curve identifies.',
  'inv.seq.light.weighing-the-stars-for-real':
    'Masses and radii from velocities and eclipses together, with their intervals.',
  'inv.seq.light.populations-i-and-ii':
    'Metal-rich and metal-poor stars: what the assumed metallicity does to an age and which old stars survive.',
  'inv.seq.light.how-fast-does-the-star-spin':
    'A star’s rotation period from its spots, with the aliases that mislead.',
  'inv.seq.light.flares':
    'Flares as energy released: rates, durations and what a survey can see.',
  'inv.seq.light.when-a-star-explodes':
    'Which stars collapse, and what a collapse releases against the blast we see.',
  'inv.seq.light.leavitts-law':
    'Cepheids: period gives luminosity, and so a distance.',
  'inv.seq.light.the-metallicity-term':
    'A term for metal content in the Cepheid relation, and where its calibration stops.',
  'inv.seq.light.which-kind-of-variable':
    'Telling variable stars apart by period, amplitude and shape, with ambiguity kept.',
  'inv.seq.depth.core': 'Core depth',
  'inv.seq.depth.quantitative': 'Quantitative depth',
  'inv.seq.depth.advanced': 'Advanced depth',

  'inv.summary.about': 'about {h} hours',
  'inv.summary.range': '{l}–{h} hours',
  'inv.summary.work': '{hours} of work',
  'inv.summary.level': 'All at {level} level.',
  'inv.summary.lessons': {
    one: '{n} investigation',
    other: '{n} investigations',
  },
  'inv.summary.steps': { one: '{n} step', other: '{n} steps' },
  'inv.summary.complete': '{n} complete',
  'inv.summary.going': '{n} in progress',
  'inv.card.objectives': { one: '{n} objective', other: '{n} objectives' },

  'inv.card.objectivesShow': 'Learning objectives',
  'inv.step.counter': 'Step {n} of {total}',
  'inv.step.kind.read': 'read',
  'inv.step.kind.predict': 'predict',
  'inv.step.kind.explore': 'explore',
  'inv.step.kind.measure': 'measure',
  'inv.step.kind.question': 'question',
  'inv.step.kind.ellipse': 'explore',
  'inv.step.kind.wedges': 'explore',
  'inv.save.link': 'See everything in My work',
  'inv.save.saved':
    'Your answers, slider settings and hints are saved on this device.',
  'inv.save.full':
    'Not saved: there is no room for it in this browser (its storage is full, or this record is too large). Your answers stay on this page while it is open.',
  'inv.save.unavailable':
    'Not saved: this browser does not allow saving (private browsing often blocks it). Your answers stay on this page while it is open.',
  'inv.save.preview': 'Student preview: nothing is saved.',
  'inv.save.authoring':
    'Authoring preview \u2014 nothing is saved, and no student\u2019s progress is touched.',
  'inv.save.foreign':
    'Saved progress from a newer version of Gravitas was found and left untouched. Your answers work here but are not being saved.',
  'inv.progress.migrated':
    'Carried {n} saved answers over from an older format, matched by position. If this investigation has changed since you last opened it, check that each answer is on the question you meant.',
  'inv.progress.removedSteps':
    'Kept {n} answers to steps this investigation no longer has (earlier version).',
  'inv.progress.foreign':
    'Your saved progress for this investigation was written by a newer version of Gravitas and could not be read. It has been left where it is rather than overwritten.',
  'inv.backup.downloaded': 'Progress backup downloaded.',
  'inv.backup.restored': 'Progress restored.',
  'inv.backup.restoredMoved':
    'Progress restored. {moved} answers were matched to steps that have moved since the backup was made.',
  'inv.backup.restoredPartly':
    'Progress restored. Answers in the backup to steps this investigation does not have were left out.',
  'inv.backup.restoredUncertain':
    'Restored {applied} answers. {n} could not be placed because their steps have changed since the backup was made; they are still in the file you restored from.',
  'inv.backup.tooLarge': 'That file is too large to be a progress backup.',
  'inv.backup.notJson': 'That file is not readable as JSON.',
  'inv.backup.failed': 'That backup could not be read.',
  'inv.backup.invalid.notAnObject': 'That file is not a progress backup.',
  'inv.backup.invalid.notABackup':
    'That is a JSON file, but not a Gravitas progress backup.',
  'inv.backup.invalid.noVersion':
    'That backup has no version and cannot be read safely.',
  'inv.backup.invalid.tooNew':
    'That backup was made by a newer version of Gravitas than this one.',
  'inv.backup.invalid.noLesson':
    'That backup does not say which investigation it belongs to.',
  'inv.backup.invalid.noProgress': 'That backup contains no progress.',
  'inv.backup.invalid.badResponses':
    'That backup\u2019s answers are not in a readable form.',
  'inv.backup.invalid.badVisited':
    'That backup\u2019s step history is not in a readable form.',
  'inv.backup.invalid.badAttempts':
    'That backup\u2019s attempt counts are not readable, so it was not applied.',
  'inv.backup.invalid.badStartedAt':
    'That backup\u2019s start time is not a readable date, so it was not applied.',
  'inv.backup.invalid.badPosition':
    'That backup does not say readably which step it stopped on, so it was not applied.',
  'inv.backup.invalid.badSteps':
    'That backup\u2019s step list is damaged, so it was not applied.',
  'inv.backup.wrongLesson':
    'That backup is for \u201c{backup}\u201d, and \u201c{open}\u201d is open. Open that investigation first.',
  'inv.backup.confirmReplace':
    'Replace your current answers with the backup? You have {n} answers recorded, and this cannot be undone.',
  'inv.answer.matches': 'That matches.',
  'inv.answer.notYet': 'Not yet. Check your working and try again.',
  'inv.answer.oneGood': 'One good answer:',
  'inv.answer.placeholder': 'Your value',
  'inv.answer.placeholderUnit': 'Your value in {unit}',
  'inv.answer.converted': '(read as {value} {target})',
  'inv.answer.blank': 'There is nothing in the box yet — type a number.',
  'inv.answer.notANumber':
    'That is not a number I can read. Digits, a decimal point and an exponent like 3e5 or 3×10^5 all work.',
  'inv.answer.ambiguous':
    'I cannot tell which separator is the decimal point. Write it with one decimal separator, or use a space between thousands.',
  'inv.answer.unknownUnit': 'I do not recognize the unit “{unit}”.',
  'inv.answer.wrongDimension':
    '“{unit}” is a unit of {got}, and this answer should be a {want}.',
  'inv.answer.unitNotAllowed':
    'This step does not take “{unit}”. Answer in one of: {allowed}.',
  'inv.answer.unitExpected':
    'This step expects the number in {expected}, so I cannot use “{unit}”. Convert it yourself and give the number.',
  'inv.answer.trailingText':
    'I do not know what to do with “{text}” after the number.',
  'inv.dimension.time': 'time',
  'inv.dimension.length': 'length',
  'inv.dimension.speed': 'speed',
  'inv.dimension.mass': 'mass',
  'inv.dimension.angle': 'angle',
  'inv.hint.ask': 'I could use a hint',
  'inv.hint.reveal': 'Show me how it is done',
  'inv.hint.concept': 'Think about:',
  'inv.hint.method': 'How to get at it:',
  'inv.hint.worked': 'Worked through:',
  'inv.explain.open': 'What am I looking at?',
  'inv.hint.n': 'Hint {n} of {total}:',
  'inv.reflect.note':
    'Not marked. It is kept with your work for you and your instructor to read.',
  'inv.hint.given': 'Hint shown.',
  'inv.hint.revealed': 'Worked explanation shown.',
  'inv.hint.taken': '{n} hint(s) taken',
  'inv.hint.takenRevealed': '{n} hint(s) taken, worked answer shown',
  'inv.misconception.radiusForDiameter':
    'That is half the value asked for — check whether the question wants a radius or a diameter.',
  'inv.misconception.diameterForRadius':
    'That is twice the value asked for — check whether the question wants a radius or a diameter.',
  'inv.misconception.peakToPeakForSemiAmplitude':
    'That is the full peak-to-peak range. K is half of it: the distance from the middle of the curve to one extreme, not from one extreme to the other.',
  'inv.misconception.semiAmplitudeForPeakToPeak':
    'That is the semi-amplitude K. The peak-to-peak range is twice it.',
  'inv.misconception.daysForYears':
    'That looks like the value in days, and the question asks for years.',
  'inv.misconception.yearsForDays':
    'That looks like the value in years, and the question asks for days.',
  'inv.misconception.radiansForDegrees':
    'That looks like the angle in radians, and the question asks for degrees.',
  'inv.formula.needs':
    'This answer is checked against your own measurements. Record them in the steps before it, and it can be checked.',
  'inv.answer.check': 'Check',
  'inv.load.failed': 'That investigation could not be loaded. Try again.',
  'inv.link.unknown':
    'That investigation link does not match an investigation.',

  // --- Failures (js/failures.js) --------------------------------------------
  'failure.error': 'Something went wrong: {message}',
  'failure.worker.physics':
    'The gravity worker stopped, so gravity is now worked out on the main thread. The simulation is still correct, but may run more slowly.',
  // --- Words a lesson computes ----------------------------------------------
  'assign.roster.help':
    'The code rides on the link into every report, so one code can cover a whole class; it does not say which student made a report. To tell students apart, ask them to type their login or student number where the report asks for a name, or make one link per student.',
  'assign.kit': 'Open the distribution kit',
  'assign.preview': 'Open as a student',
  'assign.addCourse': 'Add to a course',
  // --- What a lesson says about the world it keeps, and the copy a reader can explore ---

  'inv.world.kept':
    'Your world is kept. It comes back when you close the investigation.',
  'inv.world.empty':
    'Your canvas is empty, so there is nothing to bring back when you close the investigation.',
  'inv.world.failed':
    'Your world could not be kept, so it will not come back when you close the investigation.',
  'inv.explore.button': 'Explore this scene freely',
  'inv.explore.hint':
    'Play with a copy of this scene. Your answers and progress are not touched.',
  'inv.explore.withheld':
    'Free exploration waits: this scene would show the answer the step is holding back.',
  'inv.explore.bar': 'Exploring a copy of {scene} from {lesson}',
  'inv.explore.label': 'Exploring a copy of an investigation scene',
  'inv.explore.back': 'Back to the investigation',
  'inv.explore.backHint':
    'Reopen the investigation at this step with the scene exactly as it was.',
  'inv.explore.keep': 'Keep this world',
  'inv.explore.keepHint':
    'Make this world your sandbox. The investigation keeps its place.',
  'inv.explore.kept':
    'This world is now your sandbox. The investigation stays where you left it.',
  'inv.explore.returned':
    'Back in the investigation. The scene is as you left it.',
  'inv.explore.failed':
    'The scene could not be copied, so the investigation stays open.',
  'inv.explore.backFailed':
    'The investigation could not be reopened. The copy is still here.',
};

export default EN_OPENING;
