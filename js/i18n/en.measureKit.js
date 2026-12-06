// The words of the sandbox's measure kit that are fetched with it: a kept reading and the
// plot against time (js/sandboxReading.js, js/sandboxSeriesPanel.js), in English.
export const EN_MEASUREKIT = {
  'keep.kept': 'Kept: {what}, {value}',
  'keep.notNumber': 'Nothing was kept: {what} is not a number yet.',
  'keep.unnamed': 'a body without a name',
  'keep.space': 'a point in space',
  'keep.ruler.label': 'Ruler: {a} to {b}',
  'keep.ruler.what': 'the distance from {a} to {b}',
  'keep.protractor.label': 'Protractor angle',
  'keep.protractor.what':
    'the angle at {v} between the directions to {a} and {b}',
  'keep.stopwatch.label': 'Stopwatch',
  'keep.stopwatch.on': 'Stopwatch on {body}',
  'keep.stopwatch.latched':
    'simulated time between periapsis passages of {body}',
  'keep.stopwatch.manual': 'simulated time since Mark',
  'plot.title': 'Plot against time',
  'plot.close': 'Close the plot against time',
  'plot.quantity': 'Quantity',
  'plot.body': 'Plotted body',
  'plot.relative': 'Relative to',
  'plot.relative.auto': 'its primary, {name}',
  'plot.relative.noPrimary': 'its primary (none: choose a body)',
  'plot.q.separation': 'Separation',
  'plot.q.speed': 'Relative speed',
  'plot.q.a': 'Semi-major axis (two-body)',
  'plot.q.e': 'Eccentricity (two-body)',
  'plot.q.energy': 'Energy of the pair',
  'plot.c.sep': 'Separation',
  'plot.c.speed': 'Relative speed',
  'plot.c.a': 'Semi-major axis',
  'plot.c.e': 'Eccentricity',
  'plot.c.ke': 'Kinetic energy',
  'plot.c.pe': 'Potential energy',
  'plot.c.total': 'Total energy',
  'plot.col.time': 'Time (d)',
  'plot.rule':
    'One point every {interval} of simulated time, {n} points covering {horizon} since plotting began, at most {max}. Simulation steps set the points, not frames.',
  'plot.rule.none':
    'Plotting starts with the next simulation step: a point every step at first, at most {max} points, then every second point dropped as the run grows.',
  'plot.none':
    'Select a body, by clicking it or pressing O, to plot it against time.',
  'plot.noReference':
    'This body has no primary. Choose a body to plot it relative to.',
  'plot.wait': 'Waiting for the simulation to run. Press Play, or step it.',
  'plot.points': '{n} points',
  'plot.canvasLabel':
    'Plot of {what} against simulated time, {n} points. The table below has the same numbers.',
  'plot.described':
    '{n} points, simulated time from {lo} to {hi} days. The table has every value.',
  'plot.read': 'Point {n}: {xl} {x}, {yl} {y}',
  'plot.row': 'Point',
  'plot.missing': 'missing',
  'plot.table': 'Table of the plotted values',
  'plot.tableCaption': 'Values plotted for {what}: {n} points',
  'plot.run': 'Select a run of rows',
  'plot.update': 'Update',
  'plot.held':
    'The view is held while you read it. {n} newer points: press Update.',
  'plot.keepPoint': 'Keep reading: selected point',
  'plot.replay': 'Replay from here',
  'plot.link.gone':
    'That time is older than the recorded frames, so the scene cannot show it. The table still has the value.',
  'plot.link.parked':
    'The scene shows the moment nearest {time}. Return to live, or Replay, from the transport bar; nothing after it was dropped.',
  'plot.keep.label': '{q}, {body}',
  'plot.keep.what': '{body} relative to {ref}, at t = {time}, from the plot',
  'plot.keep.mean': 'Mean of {q}, {body}',
  'plot.keep.span': '{n} points from t = {from} to {to}',
  'plot.span': 'Mean over an interval',
  'plot.span.from': 'From (d)',
  'plot.span.to': 'To (d)',
  'plot.span.keep': 'Keep reading: mean',
  'plot.span.pick': 'Choose two rows of the table, or type the two times.',
  'plot.span.few': 'Fewer than two points lie between those times.',
  'plot.span.result':
    'Mean {mean} {unit}, standard error {se}, from {n} points.',
  'plot.span.clip': 'The interval was cut to the data.',
  'plot.span.note':
    'The standard error is the scatter of the points, not a measurement uncertainty.',
};
