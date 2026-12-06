// =============================================================================
// The words of what a link or a saved world carries, in English
// -----------------------------------------------------------------------------
// Read by js/worldShare.js, which loads when the share dialog opens or a saved
// world is opened, so no first visit pays for them.
// =============================================================================

export const EN_WORLDSHARE = {
  'worldShare.kind.pinned': 'Pinned',
  'worldShare.kind.pinned.note':
    'Longer link. The objects, the settings and the clock, paused at this moment.',
  'worldShare.kind.pinned.hint':
    'The objects where they stand, every physics setting and the clock, opening paused at this moment. Nothing is regenerated, so no later correction to the scenario can change it.',
  'worldShare.time': 'Include the time',
  'worldShare.time.hint':
    'Open with the clock at the reading it shows now. A starting setup always opens at time 0.',
  'worldShare.time.seeded': 'A starting setup always opens at time 0.',

  'worldShare.carries': 'This link carries',
  'worldShare.scenario': 'The scenario: {scenario}.',
  'worldShare.scenario.none':
    'No scenario: a world built by hand or with the system builder.',
  'worldShare.scenario.revision':
    'The scenario: {scenario}, revision {revision}.',
  'worldShare.scenario.earlier':
    'The scenario: {scenario}, as it was at revision {revision}. The scenario has since been corrected (now revision {now}); this link still opens the earlier one.',
  'worldShare.scenario.pinnedOffer':
    'To send these objects exactly, whatever happens to the scenario later, choose Pinned.',
  'worldShare.seed':
    'The seed {seed}, which rebuilds every starting position, speed and mass.',
  'worldShare.bodies':
    '{n} objects, each with its position, velocity and mass to 12 significant digits.',
  'worldShare.bodies.none': 'A world with no objects.',
  'worldShare.settings':
    'The physics settings as the world was built, written in full, so a later correction to the scenario does not change them.',
  'worldShare.settings.changed': '{n} settings changed since it was built.',
  'worldShare.view': 'The zoom and position of the view.',
  'worldShare.clock': 'The clock reading: {time}.',
  'worldShare.paused': 'It opens paused.',
  'worldShare.frame': 'The reference frame: {frame}.',
  'worldShare.frame.world': 'the world frame',
  'worldShare.frame.barycenter': 'the barycentre',
  'worldShare.frame.object': 'an object',
  'worldShare.observer': 'The observing angle, star and distance you set.',
  'worldShare.tools': 'Which measurement tools are out.',
  'worldShare.not':
    'Not carried: trails, history, the selected object, open panels, {tools}and Undo.',
  'worldShare.not.tools': 'measurement tools, ',
  'worldShare.long':
    'This world is too long for a link that mail and course tools keep whole. Use Save to file: it carries the same world with no length limit.',

  'worldShare.file.save': 'Save to file',
  'worldShare.file.save.hint':
    'Download this world as a file: the objects, the settings, the view, and the scenario, seed and clock it came from. Open it again here, in this browser or another.',
  'worldShare.file.open': 'Open a saved file',
  'worldShare.file.open.hint': 'Open a world you saved to a file.',
  'worldShare.file.saved': 'Saved {name}.',
  'worldShare.file.failed': 'The file could not be saved.',
  'worldShare.file.bad': 'That file is not a saved Gravitas world.',
  'worldShare.file.big': 'That file is too large to be a saved world.',

  'worldShare.saved.opened':
    'Opened a saved world: {scenario}, seed {seed}, {n} objects, clock {time}. It carries the objects, the settings and the view.',
  'worldShare.saved.old':
    'Opened a world saved before saves named their scenario: {n} objects, the settings and the view. Its scenario, seed and clock were not recorded.',
  'worldShare.saved.noScenario': 'a world with no scenario',
  'worldShare.saved.revision': '{scenario} (revision {revision})',
  'worldShare.saved.not':
    ' It does not carry trails, history, selection, panels, tools or Undo.',
  'worldShare.saved.newer':
    'This saved world was made by a newer version of Gravitas, so this version will not open it. Reload the page to update. The file is unchanged: open it in the newer version and use Share or Save to file there to send it on.',
};
