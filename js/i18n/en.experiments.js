// =============================================================================
// The experiment runner, in English
// -----------------------------------------------------------------------------
// Its own catalog because it is its own page: /experiments/ is a separate
// bundle, and its strings have no business in the application's start-up or
// deferred catalogs. js/experiments/i18n.js reads this and ./es.experiments.js
// and nothing else.
// =============================================================================

export const EN_EXPERIMENTS = {
  'exp.doc.title': 'Experiment runner | Gravitas',
  'exp.title': 'Run an experiment',
  'exp.intro':
    'Vary one laboratory setting across a range, run every value with several seeds, and read what changed. Each trial runs in a separate background worker, several at once, so the page stays usable; nothing is sent anywhere. Before anything runs, one trial is built and the whole experiment priced for this device, and an experiment too large for it is refused with the reason.',

  'exp.what.title': 'What to run',
  'exp.what.scenario': 'Scenario',
  'exp.what.param': 'Setting to vary',
  'exp.values.title': 'Values',
  'exp.values.from': 'From',
  'exp.values.to': 'To',
  'exp.values.count': 'How many values',
  'exp.values.range': 'Allowed from {min} to {max}{exclude}.',
  'exp.values.exclude':
    ', leaving out {from} to {to}, where the probe hits the planet',
  'exp.values.spacing': 'Spacing',
  'exp.values.even': 'Evenly',
  'exp.values.random': 'At random',
  'exp.second.title': 'A second setting',
  'exp.second.param': 'Also vary',
  'exp.second.none': 'Nothing else',
  'exp.runs.step': 'Integration step',
  'exp.analysis.title': 'Analyze: uncertainty, sensitivity, distribution',
  'exp.runs.title': 'Seeds and length',
  'exp.runs.seeds': 'Seeds per value',
  'exp.runs.seedBase': 'Seed name',
  'exp.runs.seedHint':
    'Every value runs once per seed. In these laboratory scenarios the seed changes nothing about the setup, so extra seeds confirm that the answer repeats; they do not add scatter.',
  'exp.runs.duration': 'Simulated time per trial',
  'exp.measure.title': 'What to measure',
  'exp.measure.metric': 'Measurement',

  'exp.question.binary-planet-lab':
    'How far from Star A can a planet start and still stay with it?',
  'exp.question.circumbinary-planet-lab':
    'How far outside the pair of stars must a planet start to keep orbiting both?',
  'exp.question.gravity-assist-lab':
    'How much does a probe’s speed depend on which side of a planet it passes, and how close?',
  'exp.question.gravity-assist-heliocentric':
    'Does a close pass still change a probe’s speed when a star pulls on it as well?',
  'exp.look.binary-planet-lab':
    'The first run: eight starting orbits from 0.05 to 0.4 star separations, one seed. Read the mean distance from Star A, and look for values far above the rest: those planets did not stay.',
  'exp.look.circumbinary-planet-lab':
    'The first run: seven starting orbits from 2 to 5 star separations, one seed, about two orbits each. Read the mean distance from Star A against the starting orbit, and look for values that leave the steady line.',
  'exp.look.gravity-assist-lab':
    'The first run: eight impact parameters from −90 to 90, one seed; the sign is the side of the planet the probe passes. Read the probe’s mean speed over the whole run, which is an average and not its speed after the pass.',
  'exp.look.gravity-assist-heliocentric':
    'The first run: seven impact parameters from 10 to 40 on one side, one seed. Read the probe’s mean speed over the whole run, measured with the star at rest, which is an average and not its speed after the pass.',
  'exp.first.use': 'Use the first run',
  'exp.expect.title': 'Before you run',
  'exp.expect.label': 'What do you expect? (optional)',
  'exp.expect.hint':
    'A sentence about what you think the table will show. It is kept in the result file you download, and nowhere else.',

  'exp.guide.title': 'Guided sweep: does a star change a flyby?',
  'exp.guide.s1':
    'Predict. In “What do you expect?”, write whether the planet’s effect on the probe’s speed grows as the pass gets tighter (a smaller impact parameter) when a star pulls too.',
  'exp.guide.s2':
    'Sweep. Press “Use the first run”, then Run. It flies seven passes, with impact parameters from 10 to 40, and records the probe’s mean speed over each.',
  'exp.guide.s3':
    'Check the step. Set “Integration step” to 1/120 s and press Run again. Compare the two tables value by value.',
  'exp.guide.q': 'What do you conclude from the two tables?',
  'exp.guide.o1':
    'The mean speeds barely moved when the step was halved, so numerical error from the step size is unlikely to explain how they depend on the pass.',
  'exp.guide.o2':
    'The mean speeds moved a lot when the step was halved, so the pattern is numerical.',
  'exp.guide.o3':
    'The step cannot matter, because the engine does not integrate in steps.',
  'exp.guide.o4':
    'The two tables match, so the impact parameter has no effect on the probe.',
  'exp.guide.f1':
    'Yes. A numerical error would shrink with a smaller step, and these did not move. The residual the gravity-assist investigation measures in the heliocentric flyby behaves the same way: it is a real effect of the star’s pull on a planet that is itself going round a corner, not a step-size error. This page does not measure the deflection, so that residual is read in the investigation.',
  'exp.guide.f2':
    'Look again: compare the two tables row by row. If they agree to several figures, halving the step did not change the result.',
  'exp.guide.f3':
    'The engine does integrate in steps; the Integration step setting is its size.',
  'exp.guide.f4':
    'Compare down one table, not across the two: each table does change with the impact parameter. The two tables are for two step sizes.',

  'exp.scenario.binary-planet-lab': 'Binary Planet Lab',
  'exp.scenario.circumbinary-planet-lab': 'Circumbinary Planet Lab',
  'exp.scenario.gravity-assist-lab': 'Gravity Assist Lab',
  'exp.scenario.gravity-assist-heliocentric': 'Gravity Assist: Heliocentric',
  'exp.param.binary_lab_planet_a': 'Planet orbit size (star separations)',
  'exp.param.assist_impact_parameter': 'Impact parameter (sim units)',
  'exp.param.assist_v_infinity': 'Approach speed (sim units)',
  'exp.metric.distance_to_primary': 'Mean distance to the primary',
  'exp.metric.orbital_period': 'Orbital period',
  'exp.metric.closest_approach': 'Closest approach',
  'exp.metric.speed': 'Mean speed',
  'exp.metric.separation': 'Mean separation',
  'exp.metric.total_energy': 'Total energy at the end',
  'exp.metric.angular_momentum': 'Angular momentum at the end',
  'exp.metric.energy_drift': 'Energy drift at the end',
  'exp.metric.angular_drift': 'Angular-momentum drift at the end',

  'exp.device.low-end':
    'This device counts as low-end: {cores} cores. Experiments run in at most {realms} workers and may take up to {minutes} minutes.',
  'exp.device.desktop':
    'This device counts as a desktop: {cores} cores. Experiments run in up to {realms} workers and may take up to {minutes} minutes.',
  'exp.plan.pending': 'Pricing the experiment…',
  'exp.plan.timeout': 'Building a trial to price the experiment took too long.',
  'exp.plan.failed':
    'A trial could not be built, so the experiment cannot be priced.',
  'exp.invalid': 'Not an experiment this page can run: {path} {message}.',
  'exp.estimate':
    '{trials} trials of {bodies} bodies and {steps} steps each: about {seconds} s here, in {realms} workers, timed on this device.',
  'exp.estimate.untimed':
    '{trials} trials of {bodies} bodies and {steps} steps each: about {seconds} s in {realms} workers. This device’s clock was too coarse to time a trial, so the price is a cautious guess.',
  'exp.refuse.tooManyTrials':
    '{trials} trials is more than this device runs in one experiment (at most {max}).',
  'exp.refuse.tooLong':
    'It would take about {seconds} seconds, past this device’s limit of {max}.',
  'exp.refuse.trialTooLong':
    'One trial would take about {seconds} seconds, too close to the {max}-second limit on a trial.',
  'exp.refuse.tooMuchData':
    'Its results would be about {mb} MB, past the limit of {max} MB.',
  'exp.refuse.tooManySamples':
    'It keeps {samples} samples a trial; this device keeps at most {max}.',
  'exp.refuse.wouldBeCapped':
    'Each trial would reach the sample limit after {reachable} of its {duration} units of time, and a trial cut short is left out of every average. Make the trials {reachable} units or shorter.',
  'exp.refuse.tooMuchMemory':
    'It would hold about {mb} MB at once, past this device’s limit of {max} MB.',
  'exp.refuse.tooManyRealms':
    'It asks for {realms} workers; this device runs at most {max}.',

  'exp.run': 'Run',
  'exp.cancel': 'Cancel',
  'exp.resume': 'Resume ({done} of {total} done)',
  'exp.canceled': 'Canceled from the page.',
  'exp.progress.label': 'Progress',
  'exp.progress': '{done} of {total} trials finished; {running} running.',
  'exp.done.complete':
    'Finished: {ok} of {total} trials gave a measurement, in {seconds} s.',
  'exp.done.partial':
    'Stopped early: {reason} {ok} of {total} trials gave a measurement. What finished is kept, and Resume runs the rest.',
  'exp.done.canceled':
    'Canceled. {ok} of {total} trials gave a measurement before it stopped. What finished is kept, and Resume runs the rest.',
  'exp.checkpoint.skipped':
    'The results were too large to keep in this browser, so this run cannot be resumed.',
  'exp.noWorkers':
    'This browser cannot run background workers, so experiments cannot run here.',

  'exp.results.title': 'Results',
  'exp.results.empty':
    'No results yet. A first run is set up above: press Run, or change it first. The plot, the table and the downloads appear here.',
  'exp.plot.label':
    '{metric} against {param}: {ok} trials with a measurement, {failed} without. The table below has the same numbers.',
  'exp.plot.log': '(log scale)',
  'exp.plot.caption':
    'Each dot is one trial; the line joins the mean at each value; a cross on the axis is a trial with no measurement.',
  'exp.summary.caption':
    '{metric} ({unit}) at each value, over {seeds} seed(s)',
  'exp.summary.value': 'Value',
  'exp.summary.mean': 'Mean',
  'exp.summary.min': 'Lowest',
  'exp.summary.max': 'Highest',
  'exp.summary.spread': 'Spread (s.d.)',
  'exp.summary.n': 'Trials used',
  'exp.summary.left': 'Left out',
  'exp.trials.caption': 'Every trial, in the order it was planned',
  'exp.trials.index': 'Trial',
  'exp.trials.value': 'Value',
  'exp.trials.seed': 'Seed',
  'exp.trials.status': 'Outcome',
  'exp.trials.result': 'Measurement',
  'exp.trials.steps': 'Steps',
  'exp.trials.wall': 'Time (ms)',
  'exp.mine.save': 'Save to My work',
  'exp.mine.saved':
    'Saved to My work: the manifest, the engine and every trial.',
  'exp.mine.slim':
    'Saved to My work without the trials (too many to keep here). Download the result file for them.',
  'exp.mine.failed':
    'This browser would not keep it. Free some room, or download the result.',
  'exp.download.json': 'Download the result (JSON)',
  'exp.download.csv': 'Download the trials (CSV)',
  'exp.manifest.title': 'The experiment as a file',

  'exp.status.ok': 'measured',
  'exp.status.buildFailed': 'did not build',
  'exp.status.bodiesMissing': 'bodies missing',
  'exp.status.notFinite': 'no finite value',
  'exp.status.lostBody': 'a body was lost',
  'exp.status.canceled': 'canceled',
  'exp.status.stalled': 'stalled',
  'exp.status.capped': 'sample limit reached',
  'exp.status.timeout': 'timed out',
  'exp.status.corrupt': 'unreadable answer',
  'exp.status.workerFailed': 'worker failed',
  'exp.status.resourceLimit': 'result too large',

  'exp.check.title': 'Check a saved result',
  'exp.check.hint':
    'Paste a result file this page saved, or an experiment file, to see whether it can be reproduced here and, if not, why not.',
  'exp.check.input': 'Result or experiment (JSON)',
  'exp.check.run': 'Check',
  'exp.check.notJson': 'That is not JSON.',
  'exp.check.cannot': 'This cannot be read here: {reason}.',
  'exp.check.manifest': 'An experiment this page can read. Notes: {notes}.',
  'exp.check.yes':
    'Reproducible here: the same experiment gives the same numbers on this build. Notes: {notes}.',
  'exp.check.no': 'Not reproducible here, because {reasons}.',
};
