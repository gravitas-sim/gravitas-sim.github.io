// =============================================================================
// The English catalog: every user-facing string, exactly once
// -----------------------------------------------------------------------------
// The source of truth: nothing else may carry a second copy of a string here,
// and a locale file (js/i18n/es.js) is a set of overrides against these ids.
// Ids are `area.component.element[.variant]`, semantic rather than derived from
// the English, so rewording a button renames nothing in any translation. A
// value is a string or, for a message that varies with a count, an object of
// plural forms chosen by Intl.PluralRules (t() in js/i18n/index.js).
//
// Deliberately NOT here: the investigations and their chrome (a lesson is
// translated as a whole file under js/data/investigations/<locale>/, laid over
// the English by mergeTranslation(), with nothing here to fall back from); the
// observing panels' internals (the rail buttons that open them are here); and
// anything a user never reads (console messages, event names, CSS classes, test
// selectors, scenario keys, physics constants, CSV column headers).
// =============================================================================

export const EN = {
  // --- Locale and the language picker ---------------------------------------
  // How much of a locale is translated, for the picker: specific about what.
  'locale.coverage.es': 'Spanish interface and investigations.',
  'locale.coverage.complete': 'Fully translated.',

  // --- Presentation: embed ---------------------------------------------------
  'embed.figure.title': 'Gravitas simulation: {scenario}',
  'embed.figure.titleGeneric': 'Gravitas interactive simulation',
  'embed.action.reset': 'Reset the figure',
  'embed.action.reset.hint': 'Reset the figure',
  'embed.action.openFull': 'Open in Gravitas',
  'embed.action.openFull.hint':
    'Open this simulation full size in a new tab, with the full set of controls',

  // --- Presentation: the share dialog's embed half ---------------------------
  'share.action.buildFigure': 'Build a figure',
  'share.action.buildFigure.hint':
    'Choose how the figure opens and looks, then copy it',
  'share.action.copyEmbed': 'Copy embed code',
  'share.action.copyEmbed.hint':
    'Copy an iframe that shows exactly this simulation, ready to paste into a Canvas, Blackboard or Moodle page',
  'share.embed.copied': 'Embed code copied',
  'share.embed.copyFailed': 'Press Ctrl/Cmd + C to copy the embed code',
  'share.embed.note':
    'Paste into the HTML editor of a course page. The figure stays interactive.',

  // --- Presentation: lecture -------------------------------------------------
  'lecture.action.enter': 'Lecture Mode',
  'lecture.action.enter.hint':
    'Fill the screen for projection: larger type and controls, the Daylight theme, a spotlight pointer, and arrow keys to step through a prepared sequence of links. Escape leaves.',
  'lecture.action.exit': 'Exit Lecture Mode',
  'lecture.action.exit.hint': 'Return to the normal interface (Escape)',
  'lecture.action.spotlight': 'Spotlight',
  'lecture.action.spotlight.hint':
    'Dim everything but a circle around the pointer, to direct attention on a projected simulation',
  'lecture.action.next': 'Next',
  'lecture.action.next.hint': 'Go to the next prepared state (Right Arrow)',
  'lecture.action.previous': 'Previous',
  'lecture.action.previous.hint':
    'Go to the previous prepared state (Left Arrow)',
  'lecture.action.sequence': 'Sequence',
  'lecture.action.sequence.hint': 'Prepare or load an ordered list of links',
  'lecture.sequence.heading': 'Lecture sequence',
  'lecture.sequence.intro':
    'Paste Gravitas share links, one per line, in the order you will present them. The arrow keys step through them without leaving Lecture Mode.',
  'lecture.sequence.load': 'Load sequence',
  'lecture.sequence.placeholder': 'https://gravitas-sim.online/#\u2026',
  'lecture.sequence.clear': 'Clear',
  'lecture.sequence.empty': 'No sequence loaded',
  'lecture.sequence.loaded': {
    one: '{n} state loaded',
    other: '{n} states loaded',
  },
  'lecture.sequence.rejected': {
    one: '{n} line was not a Gravitas link',
    other: '{n} lines were not Gravitas links',
  },
  'lecture.sequence.position': 'Step {n} of {total}',
  'lecture.sequence.atStart': 'Already at the first state',
  'lecture.sequence.atEnd': 'Already at the last state',
  'lecture.sequence.failed': 'That state could not be opened',

  // ===========================================================================
  // Static markup (index.html)
  // ---------------------------------------------------------------------------
  // Applied by js/i18n/dom.js through data-i18n / data-i18n-title /
  // data-i18n-aria-label / data-i18n-placeholder attributes. Ids are built from
  // the region and the element's own id, so they name the control rather than
  // its wording and survive a copy edit.
  // ===========================================================================

  // --- chrome ----------------------------------------------------------------
  'chrome.readout.label': 'Simulation readout',
  'chrome.mobileMenuToggle.hint': 'Show the simulation controls',
  'chrome.tutorial.hint':
    'Open the guided tour of the simulation controls. Drag the panel to move it.',
  'chrome.mobileMenuToggle.label': 'Open controls menu',
  'chrome.text1': 'Skip to controls',
  'chrome.text2': 'Gravitas: interactive astrophysics sandbox',

  // --- export ----------------------------------------------------------------
  'export.dataExportClose.hint': 'Close',
  'export.dataExportTitle': 'Export data',
  'export.dataExportContent':
    'Everything the simulation has recorded, as CSV. Open it in a spreadsheet, or read it straight into pandas.',
  'export.dataExportScope': 'Which objects',
  'export.dataExportSelectedLabel': 'Selected object only',
  'export.dataExportScope.2': 'Every object',
  'export.dataExportContent.2':
    'Columns carry their units in the name: distances in AU, times in days, speeds in km/s, energies in joules. Positions are recorded ten times a second of real time, and the history holds the last several hundred frames.',
  'export.dataExportNotebook': 'Open the companion notebook in Colab',

  // --- footer ----------------------------------------------------------------
  'footer.attribution.hint': 'Carl Ziegler: author of Gravitas',
  'footer.attribution.hint.2':
    'What the physics engine has been checked against: 517 checks with measured error, stated tolerance, and a reason for every tolerance. Runs live in your browser.',
  'footer.attribution.hint.3':
    'Browse or contribute to the source code on GitHub',
  'footer.attribution': 'Validated',

  // --- gallery ---------------------------------------------------------------
  'gallery.closeScenarioList.hint': 'Close the scenario gallery',
  'gallery.scenarioListCloseChip.hint': 'Close the scenario gallery',
  'gallery.scenarioSearch.hint':
    'Filter by name, description or concept. Try "neutron", "merger", "tides" or "kepler". Enter loads the first result.',
  'gallery.scenarioListCloseChip.label': 'Close',
  'gallery.scenarioSearch.label': 'Search scenarios',
  'gallery.scenarioSearch.placeholder':
    'Search scenarios, objects, or concepts…',
  'gallery.scenarioBrowserTitle': 'Explore scenarios',
  'gallery.scenarioConceptsLabel': 'Browse by concept',
  'gallery.scenarioSearchEmpty': 'All',

  // --- inspector -------------------------------------------------------------
  'inspector.inspectorPin.hint': 'Pin a copy for comparison',
  'inspector.inspectorDelete.hint': 'Delete this object',
  'inspector.inspectorClose.hint': 'Close (Esc)',
  'inspector.inspectorPin.label': 'Pin a copy of this object for comparison',
  'inspector.inspectorDelete.label': 'Delete this object',
  'inspector.inspectorClose.label': 'Close the inspector',
  'inspector.objectInspector.label': 'Inspector views',
  'inspector.pinnedInspectors.label': 'Pinned objects',
  'inspector.inspectorTitle': 'Object',
  'inspector.inspectorTabDetails': 'Details',
  'inspector.inspectorTabEnergy': 'Energy',

  // --- lecture ---------------------------------------------------------------
  'lecture.lectureBar.label': 'Lecture',

  // --- rail ------------------------------------------------------------------
  'rail.railScenario.hint': 'Show or hide the scenario controls',
  'rail.loadScenario.hint':
    'Browse the built-in scenarios by image, concept or keyword: from the Solar System to the GW150914 black-hole merger.',
  'rail.investigations.hint':
    'Guided investigations that walk you through a concept step by step, with questions and an optional lab report you can submit',
  'rail.settings.hint':
    'Open the full settings panel: object counts, gravity, visuals and performance. Structural changes restart the simulation; the rest apply live.',
  'rail.refreshScenario.hint':
    'Rebuild this scenario on the same seed, so the same world: added or changed bodies are gone and the settings return to those the scenario sets. The camera returns to its view, the clock to zero, and the simulation runs. Undo brings back what you had.',
  'rail.resetAll.hint':
    'Return every setting to its default and load Binary Black Hole on a new seed, with its view, the clock at zero and the simulation running. Undo brings back what you had.',
  'rail.cleanSim.hint':
    'Remove every body to leave empty space, without a rebuild. Settings and seed stay; the clock and the recording start again at zero, the camera and speed return to 1\u00d7 and the simulation runs. Undo brings the bodies back.',
  'rail.railState.hint': 'Show or hide the state controls',
  'rail.save.hint':
    'Save the current objects, settings and view to this browser. Only one save slot; saving again overwrites it.',
  'rail.load.hint': 'Restore the simulation you last saved in this browser.',
  'rail.undo.hint':
    'Undo the last placement, deletion, mass change or change of world (Z)',
  'rail.share.hint':
    'Create a link that reopens this exact simulation: hand it out as an activity, or send back what you built (K)',
  'rail.exportData.hint':
    'Download the recorded simulation as CSV: positions, velocities and energies over time, and the light curve if it is running. Open them in Excel, or in the companion Python notebook (E)',
  'rail.railTools.hint': 'Show or hide the tools controls',
  'rail.unitToggle.hint': 'Switch between physical and simulation units (U)',
  'rail.referenceFrameSelect.hint':
    'Re-express every position, and every trail, in the frame of the barycenter, of the selected body, or of the selected body and its primary (still or turning with them). Unlike Follow Mode this redraws the paths themselves, so the Solar System seen from Earth shows Mars looping backwards.',
  'rail.toggleRuler.hint':
    'Lay a ruler across the scene. Drag either end onto whatever you want the distance between; the reading is given in AU and in kilometers, and it is anchored to the world, so panning and zooming move the ruler with the things it is measuring rather than changing what it says.',
  'rail.toggleProtractor.hint':
    'Measure an angle. Drag the middle handle onto the corner and the two outer handles along the directions you want the angle between - a velocity and a line to the star, say, which on an eccentric orbit is ninety degrees only at periapsis and apoapsis.',
  'rail.toggleStopwatch.hint':
    "Time things in simulated time, so pausing pauses the clock and the simulation speed does not change what you measure. With a body selected you can latch it to that body's periapsis passages and read its period off directly.",
  'rail.stopwatchMark.hint': 'Start timing from now',
  'rail.stopwatchStop.hint': 'Freeze the current reading',
  'rail.stopwatchLatch.hint':
    "Latch onto the selected body's orbit, so each lap is one orbit: measured from closest approach where the orbit has one, and once around where it is nearly circular",
  'rail.stopwatchReset.hint': 'Back to zero',
  'rail.record.hint':
    'Record a clip of the simulation as it runs: an MP4 where the browser can encode one, a WebM where it cannot. The scenario name, the scale bar and the simulated clock are burned into every frame, so the clip documents itself in a slide. Recording stops itself at 3 minutes or 80 MB, whichever comes first.',
  'rail.record.stop.hint': 'Stop recording and save the clip',
  'rail.screenshot.hint':
    'Take a screenshot (or press P). The scale bar, the elapsed simulated time and any measurement tools you have out are drawn on the canvas itself, so the image documents its own scale and its own clock.',
  'rail.toggle3DView.hint':
    'Open a 3D view of the gravity well: a rubber-sheet grid that dips around each mass. Drag to orbit, scroll to zoom.',
  'rail.toggleLightCurve.hint':
    'Open the transit photometry panel: a live brightness-vs-time graph of the starlight reaching a chosen observer. Drag the observer handle on the simulation, or use the angle slider, to change viewing direction: planets crossing the star carve dips in the curve, the same way real exoplanets are detected.',
  'rail.toggleRadialVelocity.hint':
    "Open the radial velocity panel: the star's motion toward and away from us, measured the way a spectrograph measures it. A planet pulls its star around their common center of mass, and the size of that wobble is what tells us the planet's mass.",
  'rail.toggleRotationCurve.hint':
    'Open the rotation curve panel: orbital speed against distance from the center, one point per body, drawn against the speeds the visible mass alone would produce. Switch on the dark-matter halo and watch a falling curve flatten.',
  'rail.toggleAstrometry.hint':
    'Open the astrometry panel: the tiny ellipse the star traces across the sky as its planet swings it around their common center of mass. Where radial velocity fails on a face-on orbit, astrometry works best.',
  'rail.slowDown.hint': 'Decrease speed by 0.5x',
  'rail.speedUp.hint': 'Increase speed by 0.5x',
  'rail.resetView.hint':
    'Center the camera on the bodies and zoom to fit them. Bodies, settings, seed, clock and pause stay as they are.',
  'rail.shortcuts.hint': 'Keyboard shortcuts (?)',
  'rail.objectType.hint':
    'Choose what to add, then click the canvas to place it',
  'rail.mainControls.label': 'Simulation controls',
  'rail.railToolsBody.label': 'Measurement tools',
  'rail.slowDown.label': 'Decrease speed',
  'rail.speedUp.label': 'Increase speed',
  'rail.objectType.label': 'Choose an object to add',
  'rail.precisePlace': 'Precise placement',
  'place.precise.title': 'Precise placement',
  'place.precise.intro':
    'Add a body by entering its state. This is the same placement the canvas performs; a body added here is identical to one placed by clicking, and the undo button removes it the same way.',
  'place.precise.field.type': 'Object type',
  'place.precise.submit': 'Add body',
  'place.precise.close': 'Done',
  'rail.orbitHelper': 'Orbit this body',
  'rail.orbitHelper.hint': 'Place a body in orbit about one you choose',
  'rail.precisePlace.hint':
    'Add a body by typing its position, velocity and mass',
  'rail.systemBuilder': 'Orbital System Builder',
  'rail.systemBuilder.hint':
    'Build a whole system from orbital elements, with its center of mass at rest',
  'rail.railScenario': 'Scenario',
  'rail.loadScenario': 'Load Scenario',
  'rail.investigations': 'Investigations',
  'rail.settings': 'Settings',
  'rail.refreshScenario': 'Restart Scenario',
  'rail.resetAll': 'Reset Settings and Scenario',
  'rail.cleanSim': 'Clear All Bodies',
  'rail.railState': 'State',
  'rail.save': 'Save State',
  'rail.load': 'Load State',
  'rail.undo': 'Undo',
  'rail.share': 'Share Link',
  'rail.exportData': 'Export Data',
  'rail.railTools': 'Tools',
  'rail.railBodies': 'Bodies',
  'rail.unitToggle': 'Physical units',
  'rail.railToolsBody': 'Frame',
  'rail.referenceFrameSelect': 'World',
  'rail.referenceFrameSelect.2': 'Barycenter of the system',
  'rail.referenceFrameSelect.3': 'Centered on selected body',
  'rail.toggleRuler': 'Ruler',
  'rail.toggleProtractor': 'Protractor',
  'rail.toggleStopwatch': 'Stopwatch',
  'rail.stopwatchMark': 'Mark',
  'rail.stopwatchStop': '■ Stop',
  'rail.stopwatchLatch': '⌖ Periapsis',
  'rail.stopwatchReset': '↺ Reset',
  'rail.screenshot': 'Screenshot',
  'rail.record': 'Record Clip',
  'rail.record.stop': 'Stop Rec',
  'capture.caption.sandbox': 'Gravitas sandbox',
  'capture.record.saved': 'Clip saved - {s}, {mb} MB',
  'capture.record.cappedSize':
    'Clip saved at the 80 MB size cap - {mb} MB. Record shorter stretches for a longer sequence.',
  'capture.record.cappedTime': 'Clip saved at the 3 minute limit - {mb} MB.',
  'capture.record.failed': 'Recording produced no video. Nothing was saved.',
  'capture.record.unsupported':
    'This browser cannot record the canvas. Safari and older browsers lack the WebM recorder; Chrome, Edge and Firefox have it.',
  'rail.toggle3DView': 'Spacetime View',
  'rail.toggleLightCurve': 'Light Curve',
  'rail.toggleRadialVelocity': 'Radial Velocity',
  'rail.toggleRotationCurve': 'Rotation Curve',
  // --- The divergence instrument ---------------------------------------------
  // --- The resonance instruments (js/resonanceWidgets.js) --------------------
  // --- A/B experiment bench --------------------------------------------------
  'rail.toggleExperiments': 'A/B Bench',
  'rail.toggleExperiments.hint':
    'Open the A/B experiment bench: capture a starting state, record a baseline run, return to exactly that start, change one variable and record a second run, then compare the two on the same simulated-time axis.',
  'failure.load': 'That could not be loaded. Check your connection.',
  'failure.loading': 'Loading…',
  'failure.retry': 'Retry',
  'failure.reload': 'Still not loaded. Reload the page; saved work is kept.',
  'rail.toggleNotebook': 'Evidence Notebook',
  'rail.toggleNotebook.hint':
    'Open the evidence notebook: readings you have saved from the instruments, the analysis workspace and the bench, each one frozen with the conditions it was taken under, and each with room for your claim, your evidence and the limitations you can see.',
  'rail.toggleAstrometry': 'Astrometry',
  'rail.slowDown': 'Slow',
  'rail.speedUp': 'Fast',
  'rail.resetView': 'Fit View to Bodies',
  'rail.shortcuts': 'Shortcuts',
  'rail.objectType.choose': 'Add object',
  'rail.objectType.placing': 'Click to place · Esc',
  'rail.objectType.stop': 'Stop adding',
  'rail.objectType.armedHint':
    '{type}: click or drag on the canvas to place one, or press Escape to cancel',

  // --- readout ---------------------------------------------------------------
  'readout.overlayMinimize.hint': 'Minimize',
  'readout.aboutScenario': 'About this scenario',
  'readout.closeMobileInstructions.hint': 'Dismiss these touch instructions',
  'readout.mobileInstructions': 'Touch controls',
  'readout.mobileInstructions.2': 'Drag:',
  'readout.mobileInstructions.3': 'Pinch:',
  'readout.mobileInstructions.4': 'Tap an object:',
  'readout.mobileInstructions.5': 'Press and hold, then drag:',
  'readout.mobileInstructions.6': 'Double tap:',
  'readout.closeMobileInstructions': 'Got it!',

  // --- settings --------------------------------------------------------------
  'settings.settingsCloseChip.hint': 'Close settings without applying changes',
  'settings.settingsApply.hint':
    'Apply these settings. Changing object counts, placement or scenario rebuilds the simulation; everything else takes effect immediately.',
  'settings.settingsReset.hint':
    'Reset every setting in this panel back to its default value (does not apply until you press Apply).',
  'settings.settingsCancel.hint': 'Discard these changes and close the panel.',
  'settings.demoMode.hint':
    'Start demo mode - cycles through scenarios automatically',
  'settings.bhMassesCloseChip.hint': 'Close without changing the masses',
  'settings.bhMassesDone.hint': 'Confirm these black hole masses and close',
  'settings.settingsCloseChip.label': 'Close',
  'settings.bhMassesCloseChip.label': 'Close',
  'settings.settingsPanel': 'Simulation Settings',
  'settings.settingsApply': 'Apply & Restart',
  'settings.settingsReset': 'Reset to Defaults',
  'settings.settingsCancel': 'Cancel',
  'settings.demoMode': 'Demo Mode',
  'settings.demoMode.stop': 'Stop Demo',
  'settings.bhMassesDone': 'Done',

  // --- share -----------------------------------------------------------------
  'share.shareClose.hint': 'Close without copying',
  'share.shareCloseChip.hint': 'Close without copying',
  'share.shareKindSeeded.hint':
    'The scenario, its seed and any settings you changed. Short enough to paste anywhere, and rebuilds the same starting system every time.',
  'share.shareKindFull.hint':
    "Every object's position, velocity and mass, written out. Use this once the simulation has run, or after you have placed objects by hand.",
  'share.shareCopy.hint': 'Copy the link to the clipboard',
  'share.shareSeed.hint':
    'The number this system was generated from. Type one and press Enter to rebuild: give the same seed to a whole class and everyone sees the same system.',
  'share.shareReroll.hint': 'Rebuild this scenario from a new random seed',
  'share.shareCloseChip.label': 'Close',
  'share.shareContent.label': 'What the link carries',
  'share.shareTitle': 'Share this simulation',
  'share.shareContent':
    'Anyone who opens this link lands on exactly this system: no account, no setup, nothing stored on a server.',
  'share.shareKindSeeded': 'Starting setup',
  'share.shareKindSeeded.2': 'Short link. Rebuilds this system from its seed.',
  'share.shareKindFull': 'Exact state now',
  'share.shareKindFull.2': 'Longer link. Carries every object where it stands.',
  'share.shareContent.2': 'Open at the same zoom and position',
  'share.shareContent.3': 'Shareable link',
  'share.shareCopy': 'Copy',
  'share.shareStale': 'Exact state now',
  'share.shareWarning':
    'This link is long enough that some mail clients and course tools will break it across lines. Share the starting setup instead where you can, or attach the link as a file.',
  'share.shareSeedRow': 'Seed',
  'share.shareReroll': 'New',
  'share.shareContent.4':
    'The seed decides every randomized detail of this scenario. Hand out the same seed and everyone gets the same system to measure.',

  // --- tour ------------------------------------------------------------------
  'tour.tutorialClose.hint': 'Close the tour (Esc)',
  'tour.tutorialPrev.hint': 'Back to the previous step (left arrow)',
  'tour.tutorialNext.hint': 'On to the next step (right arrow)',
  'tour.tutorialPopup.label': 'Guided tour',
  'tour.tutorialClose.label': 'Close the tour',
  'tour.tutorialPopup': 'Guided tour',
  'tour.tutorialPrev': 'Back',
  'tour.tutorialNext': 'Next',

  // --- transport -------------------------------------------------------------
  'transport.timelinePlay.hint': 'Pause (Space)',
  'transport.timelineStepBack.hint': 'Step back (,)',
  'transport.timelineStepFwd.hint': 'Step forward (.)',
  'transport.timelineScrubber.hint':
    'Drag to look back. Trails restart; particles and ripples are not recorded.',
  'transport.timelineLive.hint': 'Return to live (L)',
  'transport.timelineBar.label': 'Playback and timeline',
  'transport.timelinePlay.playLabel': 'Play simulation',
  'transport.timelinePlay.playHint': 'Play (Space)',
  'transport.timelinePlay.label': 'Pause simulation',
  'transport.timelineStepBack.label': 'Step back one frame',
  'transport.timelineStepFwd.label': 'Step forward',
  'transport.timelineScrubber.label':
    'Scrub through recorded simulation history',
  'transport.timelineLive': '● LIVE',
  'transport.stepSize': '1 step = {size}',
  'transport.replay': 'Replay',
  'transport.rewind': 'Rewind to here',
  'transport.rewind.hint': 'Drops later history.',
  'transport.scrubAt': '{behind} before live, frame {n} of {total}',
  'transport.scrubLive': 'Live',

  // --- welcome ---------------------------------------------------------------
  'welcome.welcomeClose.hint': 'Close and enter the sandbox',
  'welcome.welcomeClose.label': 'Close and enter the sandbox',

  // --- Themes ----------------------------------------------------------------
  'theme.midnight.label': 'Midnight',
  'theme.midnight.hint': 'Default. Near-black, high contrast.',
  'theme.deep.label': 'Deep Space',
  'theme.deep.hint': 'Softer blue, lifted surfaces.',
  'theme.observatory.label': 'Observatory',
  'theme.observatory.hint': 'Red chrome: preserves night vision.',
  'theme.daylight.label': 'Daylight',
  'theme.daylight.hint': 'Light UI for bright rooms.',

  // --- Transient messages ----------------------------------------------------
  // Toasts and the polite live region. Short by construction: they appear for a
  // second and a half over a simulation, and a sentence that needs reading
  // twice has already failed.
  'toast.undo.nothing': 'Nothing to undo',
  'rail.redo': 'Redo',
  'rail.redo.hint': 'Redo what Undo took back (Shift+Z)',
  'rail.newRandom': 'New Random Version',
  'rail.newRandom.hint':
    'Rebuild this scenario on a new seed, so a different world of the same kind: added or changed bodies are gone and the settings return to those the scenario sets. The camera returns to its view, the clock to zero, and the simulation runs. Undo brings back what you had.',
  'rail.opened': 'Back to How It Opened',
  'rail.opened.hint':
    'Return to the world as it was when you opened this page: bodies, settings, seed, camera, clock and pause. Trails, the recording and open panels are not brought back. Undo brings back what you had.',
  'shortcut.redo': 'Redo',
  'toast.timeline.live': 'Back to live',
  'toast.view.reset': 'View reset',
  'toast.units.showing': 'Showing {units}',
  'toast.theme.changed': 'Theme: {theme}',
  'toast.speed.changed': 'Speed {speed}\u00d7',
  'toast.placement.armed': 'Drag to aim \u00b7 release to place {object}',

  // --- Sharing ---------------------------------------------------------------
  'share.mine.name': 'Name in My work',
  'share.mine.save': 'Save to My work',
  'share.mine.saved': 'Saved to My work',
  'share.mine.failed':
    'This browser would not keep it. Free some room or download a backup from My work.',
  'share.link.copied': 'Link copied',
  'share.link.copyFailed': 'Press Ctrl/Cmd + C to copy the link',
  'dm.realGalaxyNote':
    'A spiral-like curve, computed from invented parameters rather than measured. Compare the orange line, which is all the mass you can see, with the green one that the stars would have to obey.',
  'share.link.failed': 'That link could not be opened.',
  'share.link.tooLarge':
    'This is too large to carry in a link. Save it as a file instead.',
  'share.link.notPlainData': 'That link holds data Gravitas will not read.',
  'share.link.opened': {
    one: 'Opened a shared simulation: {scenario}, {n} object.',
    other: 'Opened a shared simulation: {scenario}, {n} objects.',
  },

  // --- Data export -----------------------------------------------------------

  // --- Scenario card and sonification ----------------------------------------
  'scenarioCard.notice.mergingDisabled': 'Object merging is disabled',
  'scenarioCard.notice.mergingDisabledLong':
    'Object merging is disabled for this scenario',
  'settings.tooltip.generic': 'This setting controls {label}.',

  'readout.toggle.show': 'Show readout',
  'readout.toggle.hide': 'Hide',
  'readout.toggle.show.hint':
    'Show the simulation readout: object counts, zoom, speed and controls',
  'readout.toggle.hide.hint': 'Collapse the readout panel',
  'readout.toggle.show.label': 'Show the simulation readout',
  // The integrator's stored value is the English name - the physics engine and
  // every share link use it as a key - and only the label is translated.
  'settings.option.integrator.symplectic-euler': 'Symplectic Euler',
  'settings.option.integrator.velocity-verlet': 'Velocity Verlet',
  'settings.option.integrator.rk4': 'RK4',

  // --- Canvas instrumentation ------------------------------------------------
  // Drawn onto the simulation canvas rather than into the page, so these land
  // in an exported screenshot along with everything else. The `v` and `a` on the
  // arrows themselves are symbols rather than words and stay as they are.
  'instrument.stopwatch': 'stopwatch',
  'instrument.stopwatch.latched': 'stopwatch \u00b7 {body} periapsis',
  'instrument.stopwatch.body': 'body',
  'instrument.stopwatch.waiting': 'waiting for periapsis',
  'instrument.stopwatch.idle': 'press Mark to start',
  'instrument.stopwatch.state.running': 'running',
  'instrument.stopwatch.state.paused': 'paused',
  'instrument.stopwatch.state.stopped': 'stopped',
  'instrument.stopwatch.state.idle': 'idle',
  'instrument.stopwatch.mean': {
    one: 'mean of {n} lap',
    other: 'mean of {n} laps',
  },
  'vector.velocity': 'velocity',
  'vector.acceleration': 'acceleration',
  'vector.acceleration.total': 'acceleration, total',
  'vector.source': 'from {body}',
  'vector.scale.velocity': 'Velocity arrow: 1 cm = {value}',
  'vector.scale.acceleration': 'Acceleration arrow: 1 cm = {value}',
  'vector.limit.floor': 'shown at its shortest',
  'vector.limit.ceiling': 'shortened to fit',
  'vector.trails': 'Trails: the last {span}',

  // --- Readout counts and status ---------------------------------------------
  'readout.count.planets': 'Planets',
  'readout.count.gasGiants': 'Gas Giants',
  'readout.count.asteroids': 'Asteroids',
  'readout.count.comets': 'Comets',
  'readout.count.stars': 'Stars',
  'readout.count.neutronStars': 'Neutron Stars',
  'readout.count.whiteDwarfs': 'White Dwarfs',
  'readout.count.blackHoles': 'Black Holes',
  'readout.count.particles': 'Particles',
  'readout.count.debris': 'Debris',
  'readout.count.galaxies': 'Galaxies',
  'readout.zoom': 'Zoom',
  'readout.speed': 'Sim Speed',
  'readout.status.paused': 'Paused',
  'readout.status.running': 'Running',

  // --- Why a configuration cannot conserve anything --------------------------
  // Shown under the conservation readout. Each one is a deliberate
  // simplification documented in js/physics.js, and naming it is what stops the
  // drift figure being blamed on the integrator.
  'caveat.staticBlackHole': 'a static black hole pulls without being pulled',
  'caveat.oneWayGravity': 'gravity is one-way: only some bodies are sources',
  'caveat.halo': 'the halo is a fixed background field',
  'caveat.orbitDecay': 'black-hole orbits are being damped',
  'caveat.merging': 'mergers and collisions are enabled',
  'caveat.tidalDisruption':
    'tidal stripping near a black hole removes mass from bodies',

  // --- Canvas overlay labels -------------------------------------------------
  'overlay.stableOrbit': 'Stable Orbit',
  'overlay.equalAreas': "Kepler's 2nd Law: Equal Areas",

  // --- Scenario gallery ------------------------------------------------------
  'gallery.subtitle':
    '{n} systems to explore. Search by name or concept, or browse the curriculum topics below.',
  'gallery.chip.all': 'All',
  // Four whole sentences rather than one built from fragments: a translator has
  // to be able to reorder the count, the concept and the query, and Spanish
  // does not put them where English does.
  'gallery.results.all': { one: '{n} scenario', other: '{n} scenarios' },
  'gallery.results.concept': {
    one: '{n} scenario in {concept}',
    other: '{n} scenarios in {concept}',
  },
  'gallery.results.search': {
    one: '{n} scenario matching \u201c{query}\u201d',
    other: '{n} scenarios matching \u201c{query}\u201d',
  },
  'gallery.results.searchInConcept': {
    one: '{n} scenario in {concept} matching \u201c{query}\u201d',
    other: '{n} scenarios in {concept} matching \u201c{query}\u201d',
  },

  // --- Settings chrome -------------------------------------------------------
  'settings.toggle.on': 'On',
  'settings.toggle.off': 'Off',
  'settings.bhMass.item': 'Black Hole #{n}:',
  'settings.info.about': 'Information about {label}',

  // --- Object inspector ------------------------------------------------------
  // The row headings the inspector prints beside a body's measured values. The
  // values themselves are numbers with unit symbols and are formatted by
  // js/format.js, which is deliberately locale-independent: a mass in an
  // exported dataset must not change its decimal separator with the interface
  // language.
  'inspector.stat.averageDensity': 'Average Density',
  'inspector.stat.chandrasekharLimit': 'Chandrasekhar Limit',
  'inspector.stat.density': 'Density',
  'inspector.stat.escapeVelocity': 'Escape Velocity',
  'inspector.stat.escapeVelocityAtRs': 'Escape Velocity at Rs',
  'inspector.stat.hawkingLifetime': 'Hawking Lifetime',
  'inspector.stat.hawkingTemperature': 'Hawking Temperature',
  'inspector.stat.iscoPeriod': 'ISCO Period',
  'inspector.stat.lifespan.hypothetical': 'not set by this model',
  'inspector.stat.lifespan': 'Lifespan',
  'inspector.stat.luminosity': 'Luminosity',
  'inspector.stat.mass': 'Mass',
  'inspector.stat.orbitalPeriod': 'Orbital Period',
  'inspector.stat.position': 'Position',
  'inspector.stat.pulsar': 'Pulsar',
  'inspector.stat.rings': 'Ring system',
  'inspector.rings.visible': 'Visible',
  'inspector.tip.radius':
    'The model radius the simulation runs on: collisions and merging use it, and so do the timing and shape of a transit, though its depth comes from the real radii. A black hole’s model radius also sets how close a body can pass before it starts to be torn apart; the simulation computes no Roche limit. For a generated body it follows from the mass, so it is not always measured. It is not the size drawn: each kind of body is enlarged by a different factor. Read radii here, never off the drawing.',
  'inspector.tip.rings':
    'This body is drawn with a ring system. Rings are illustrative: about a quarter of generated gas giants are given them for visual variety, and a scenario may set them on or off deliberately. They have no mass, no gravity and no effect on collisions, transit depth or any measurement.',
  'inspector.stat.radius': 'Radius',
  // A planet's, moon's or giant's Appearance disclosure, and the canvas
  // description of the selected body: what is modeled and what is illustration.
  'inspector.light.title': 'Appearance',
  'inspector.light.litBy':
    'Lit by {star}, the star that sends it the most light (modeled).',
  'inspector.light.none': 'No star in this scene: shading is illustration.',
  'inspector.light.above':
    'Day and night halves as seen from above the orbit (modeled).',
  'inspector.light.phase': 'Phase as seen from {observer} (modeled).',
  'inspector.light.markings':
    'Surface markings, when it is large on screen: illustration.',
  'inspector.light.bands':
    'Bands and flattening, when it is large on screen: illustration.',
  'inspector.light.locked':
    'One face always looks toward {primary}, and the markings follow it (modeled).',
  'inspector.light.earth': 'Ocean, land and clouds: illustration.',
  'inspector.light.moon': 'Maria and crater patterns: illustration.',
  'inspector.light.defaultColor':
    'Its color is a default for this kind of world: illustration.',
  'inspector.light.noSpin': 'No rotation is drawn.',
  // The black hole's "Appearance and environment" disclosure. Everything in it
  // is a display choice; the rows above it are computed from the mass.
  'inspector.bh.appearance': 'Appearance and environment',
  'inspector.bh.appearanceNote':
    'How this black hole is drawn. None of it changes the object: the mass, the Schwarzschild radius and everything else above are computed from the mass alone, and nothing here can move a body or alter an orbit.',
  'inspector.bh.environment': 'Surroundings',
  'inspector.bh.env.quiescent': 'Quiescent — nothing luminous',
  'inspector.bh.env.accreting': 'Accreting — a disk',
  'inspector.bh.env.jet': 'Accreting with jets',
  'inspector.bh.inclination': 'Disk tilt',
  'inspector.bh.explain': 'Explain this view',
  'inspector.bh.scaleNote':
    'The drawn size is compressed so a black hole is visible beside a planet, and the disk and jets are drawn at a compressed scale too. A real horizon at this mass would be far smaller than the dot on screen, and the jets far longer. The colors are illustrative: no temperature or observing band is modeled.',
  'inspector.bh.label.horizon': 'Event horizon',
  'inspector.bh.label.disk': 'Accretion disk',
  'inspector.bh.label.approaching': 'Approaching side',
  'inspector.bh.label.jet': 'Jet',
  'inspector.stat.schwarzschildRadius': 'Schwarzschild Radius',
  'inspector.stat.spectralType': 'Spectral Type',
  'inspector.stat.speed': 'Speed',
  'inspector.stat.surfaceGravity': 'Surface Gravity',
  'inspector.stat.surfaceTemperature': 'Surface Temperature',
  'inspector.stat.tailLength': 'Tail Length',
  'inspector.stat.type': 'Type',
  'inspector.stat.velocity': 'Velocity',

  // --- Settings --------------------------------------------------------------
  // Section headings, control labels and the values of the option menus. The id
  // is built from the setting's key, which is the name the physics engine and
  // every saved link already use, so it is stable against any rewording.
  'settings.section.simulation': 'Simulation',
  'settings.section.accuracy': 'Numerical accuracy',
  'readout.conservation.title': 'Conservation check',
  'readout.drift.energyChange': 'Energy change',
  'readout.drift.angularChange': 'Angular momentum change',
  'readout.drift.since': 'Reference taken at',
  'readout.conservation.what': 'What does this mean?',
  'readout.conservation.explain':
    'These values show how the tracked system\u2019s energy and angular momentum have changed since the reference measurement. In an isolated system without collisions or imposed energy loss, changes can help reveal numerical error. In other scenarios, they can also reflect changes built into the model.',
  'readout.conservation.doThis':
    'To tell the two apart in a closed system, run the same experiment again from the same initial conditions with a smaller integration step, using the Numerical reliability check in the experiment bench, and compare the result over the same simulated interval. If the change shrinks with the step, it was numerical.',
  'readout.conservation.notSpeed':
    'Changing the playback speed is not necessarily changing the integration step: the reliability check halves the step itself, which is not the same thing as running the simulation slower.',
  'readout.conservation.closed':
    'Nothing in this scenario removes energy or angular momentum by construction, so a change here is a numerical one.',
  'readout.conservation.illConditioned':
    'The reference total was close to zero compared with the quantities that make it up, so a percentage of it would be misleading. The change itself is shown instead, in simulation units.',
  'settings.section.performance': 'Performance',
  'settings.section.visuals': 'Visuals',
  'settings.section.black-holes': 'Black Holes',
  'settings.section.compact-objects': 'Compact Objects',
  'settings.section.objects': 'Objects',
  'settings.section.ui-control': 'UI & Control',
  'settings.section.educational': 'Educational',
  'settings.level.label': 'Course level',
  'settings.level.introductory': 'Introductory',
  'settings.level.majors': 'Majors',
  'settings.level.advanced': 'Advanced',
  'settings.section.advanced': 'Advanced',
  'settings.section.reset': 'Reset',
  'settings.section.resetNamed': 'Reset {section} to its defaults',
  'settings.section.resetDone':
    '{section} back to its defaults; they take effect on Apply & Restart.',
  'settings.button.indivBhMasses': 'Set Individual BH Masses',
  'settings.label.gravitationalConstant': 'Gravitational Constant',
  'settings.label.mutualGravity': 'Mutual Gravity (All)',
  'settings.label.simSpeed': 'Simulation Speed',
  'settings.label.simSize': 'Simulation Size',
  'settings.label.placement': 'Placement',
  'settings.label.integrator': 'Integrator',
  'settings.label.showConservationDiagnostics': 'Conservation Readout',
  'settings.label.useBarnesHut': 'Approximate Gravity (Barnes-Hut)',
  'settings.label.barnesHutTheta': 'Barnes-Hut Accuracy (theta)',
  'settings.label.adaptiveDetail': 'Adaptive Detail',
  'settings.label.trailColorMode': 'Trail Color',
  'settings.label.showObjectLensing': 'Gravitational Lensing',
  'settings.label.lensingQuality': 'Lensing Quality',
  'settings.label.diskDoppler': 'Accretion Disk Doppler Beaming',
  'settings.label.numBlackHoles': 'Number of Black Holes',
  // --- Galaxy gravity: the halo, MOND, and being careful about both ----------
  // --- dm-mond: the same curve, two explanations -----------------------------
  // --- The guided tour -------------------------------------------------------
  // Sixteen steps. Each is here because a reader who has not been told will not
  // guess it; anything discoverable by looking has been left out.
  'tutorial.stepCount': 'Step {n} of {total}',
  'tutorial.next': 'Next',
  'tutorial.finish': 'Finish',

  'tutorial.welcome.title': 'Welcome to Gravitas',
  // The old wording said "every body on screen is integrated". That stopped
  // being true when lessons began standing objects on the canvas that a
  // published model places rather than the integrator moves: a star walking an
  // evolutionary track, an inspiralling pair placed from a waveform timeline.
  // Those are labeled wherever they appear, and the claim here now says the
  // same thing the instrument readouts do.
  'tutorial.welcome.body':
    "A sandbox for gravity, and a set of instruments for measuring it. The bodies you place and the scenarios you load are integrated from Newton's law of gravitation in real time — nothing there is on rails, pre-animated or scripted, and if two stars merge it is because their orbits actually brought them together. A few investigation screens instead place a body where a published model says it should be, such as a star moving along an evolutionary track; those say so on the screen that shows them.",
  'tutorial.welcome.tip':
    'This tour is sixteen steps and takes about three minutes. Use ← and → to move through it, or Escape to leave at any point.',

  'tutorial.choose.title': 'Choose what to add',
  'tutorial.choose.body':
    'This button opens a list of the eight kinds of object you can place: star, rocky planet, gas giant, asteroid, comet, white dwarf, neutron star and black hole. Each has its own mass range and its own behavior. Choosing one <strong>arms</strong> the canvas — the button lights up and the cursor becomes a crosshair.',
  'tutorial.choose.tip':
    'Nothing is placed until you arm it, which is what stops a misjudged click on empty sky from adding a star you did not want. Press Escape, or the button again, to disarm.',

  'tutorial.place.title': 'Place it by dragging',
  'tutorial.place.body':
    'With a type chosen, press on empty space and drag before releasing. The direction and length of the drag set the launch velocity, so a short drag drops an object nearly at rest and a long one flings it away. A dashed line previews the path it will take.',
  'tutorial.place.tip':
    'Hold Shift while dragging to snap to a circular orbit around the nearest dominant mass. On a touch screen, press and hold first — a plain drag pans the view.',

  'tutorial.inspect.title': 'Inspect anything',
  'tutorial.inspect.body':
    'Click any object to open its inspector: mass, radius, temperature, orbital elements and composition, all computed from its actual state rather than looked up. The mass slider is live — push a star past about 20 solar masses and it will collapse into a black hole while you watch.',
  'tutorial.inspect.tip':
    'The Energy tab plots kinetic, potential and total energy against time. A flat total means a stable orbit; a drifting one means the orbit is decaying, the body is escaping, or the timestep is too coarse.',

  'tutorial.transport.title': 'Pause, step and speed up',
  'tutorial.transport.body':
    'The bar along the bottom controls time. Pause to study a configuration, step one frame at a time through a close encounter, or run fast to watch a system evolve over thousands of orbits.',
  'tutorial.transport.tip':
    'Space pauses and resumes. The comma and full stop keys step a single frame while paused, which is the only way to see what actually happens during a collision.',

  'tutorial.rewind.title': 'Rewind what just happened',
  'tutorial.rewind.body':
    'The same bar records history as the simulation runs. Drag the scrubber backwards to replay a merger or a slingshot you missed, then return to the present and carry on from where you were.',
  'tutorial.rewind.tip':
    'Press L to jump back to live. Rewinding does not undo anything — it is a replay of what happened, not a branch.',

  'tutorial.scenario.title': 'Start from a real system',
  'tutorial.scenario.body':
    'Fifty-three scenarios, from the Solar System and TRAPPIST-1 to GW150914, the first black-hole merger LIGO detected. Several are scale models and say so on their card. Search by name, or filter by concept.',
  'tutorial.scenario.tip':
    'Restart Scenario rebuilds the current one from its start if an experiment gets away from you. Every scenario is built from a seed, so the same seed gives the same world.',

  'tutorial.investigations.title': 'Guided investigations',
  'tutorial.investigations.body':
    'Structured investigations that use the simulation as evidence rather than illustration. You measure something, predict what follows, and are told whether the prediction held. They cover Kepler’s laws, tides, black holes, exoplanet transits, chaos, orbital resonance and the case for dark matter.',
  'tutorial.investigations.tip':
    'Each one ends with a report you can export as a PDF, including your own measurements and answers. Progress is kept if you close the investigation and come back.',

  'tutorial.measure.title': 'Measure it yourself',
  'tutorial.measure.body':
    'A ruler, a protractor and a stopwatch that latches onto a body and times its orbit. These draw on the canvas itself, so a screenshot carries its own scale and its own clock.',
  'tutorial.measure.tip':
    'The scale bar and the elapsed simulated time are burned into every screenshot and every recorded clip, which is what makes an image taken here usable as a figure.',

  'tutorial.instruments.title': 'The instruments',
  'tutorial.instruments.body':
    'Five analysis panels that watch the running simulation: a transit light curve, a radial-velocity trace, an astrometric wobble plot, a rotation curve, and a three-dimensional view. They measure the bodies that are actually there — none of them is a canned animation.',
  'tutorial.instruments.tip':
    'The light curve, radial velocity and astrometry panels together are how every exoplanet you have heard of was found. Open all three on the same system and compare what each one can see.',

  'tutorial.rotation.title': 'Rotation curves, and two explanations',
  'tutorial.rotation.body':
    'The rotation-curve panel plots orbital speed against radius for every body, live, against what the visible mass alone predicts. In the galaxy scenarios you can choose which law governs the outskirts: visible matter only, visible matter plus a dark-matter halo, or MOND. They are mutually exclusive, and the panel labels which parameters were fitted and which are fixed.',
  'tutorial.rotation.tip':
    'Both the halo and MOND can be made to match the same curve. That is the point of the comparison, and the investigation says plainly that fitting a rotation curve does not establish which explanation is right.',

  'tutorial.bench.title': 'Compare two runs properly',
  'tutorial.bench.body':
    'The experiment bench captures a starting state, runs it, returns to exactly that state, lets you change one thing, and runs it again. It then compares the two and warns you if more than one variable moved between them.',
  'tutorial.bench.tip':
    'This is the difference between an experiment and a demonstration. Both runs can be exported, and a comparison can be shared as a link that reproduces the setup.',

  'tutorial.units.title': 'Units and themes',
  'tutorial.units.body':
    'Switch between physical units — astronomical units, solar masses, kilometers per second, years — and the raw simulation units the integrator works in. Four themes are available, including Observatory, which uses red chrome to preserve night vision, and Daylight for bright rooms.',
  'tutorial.units.tip':
    'Some scenarios are scale models rather than the real thing, and where that matters the panel says which physical scale it is reading through.',

  'tutorial.settings.title': 'Everything else',
  'tutorial.settings.body':
    'Sixty-three settings: the gravitational constant, the integrator, object counts, placement patterns, trail styles, visual effects and performance options. Structural changes rebuild the simulation; the rest take effect immediately.',
  'tutorial.settings.tip':
    'The search box at the top of the panel filters by name, so you do not have to remember which of the nine sections a setting lives in.',

  'tutorial.share.title': 'Take it with you',
  'tutorial.share.body':
    'Share a link that reproduces exactly what is on your screen — the scenario, the settings, the camera and the seed. Or take a screenshot, record a clip, or export the numbers behind any instrument as CSV.',
  'tutorial.share.tip':
    'A shared link can be opened in embed mode for a slide or a course page, and lecture mode strips the interface down for projection.',

  'tutorial.done.title': 'You are set',
  'tutorial.done.body':
    'Press <kbd>?</kbd> at any time for the full list of keyboard shortcuts, or reopen this tour from the <strong>?</strong> button in the corner. Nothing you do here can break anything — Reset restores the scenario as it shipped. If a word is unfamiliar, the <a href="/glossary/">glossary</a> defines every term.',
  'tutorial.done.tip':
    'A good first experiment: load the Solar System, open the rotation curve, and see that it falls exactly as Kepler says. Then load Milky Way Rotation and see that it does not.',
  'rotation.mode.label': 'Gravity in the outskirts',
  'rotation.mode.newtonian': 'Visible only',
  'rotation.mode.newtonian.hint':
    'Newtonian gravity from the visible matter only. This is the prediction the flat curve contradicts.',
  'rotation.mode.halo': 'Halo',
  'rotation.mode.halo.hint':
    'Newtonian gravity plus a dark-matter halo. Two parameters, fitted to this galaxy.',
  'rotation.mode.mond': 'MOND',
  'rotation.mode.mond.hint':
    "Milgrom's law applied to the visible matter. No parameter is fitted to this galaxy.",
  'rotation.mond.hint':
    "Milgrom's law applied to the visible matter. No parameter is fitted to this galaxy.",
  'rotation.mond.unavailable':
    'MOND applies to galaxies. This scenario has not declared a galactic scale, so it is not offered here.',
  'rotation.mond.limits': 'What MOND does not explain',
  'rotation.mond.predicted': 'MOND predicts (from visible mass)',
  'rotation.mond.predicted.hint':
    'In simulation units, with the physical value implied by this scenario\u2019s declared galaxy scale beside it.',
  'rotation.param.fitted': 'Fitted',
  'rotation.param.fixed': 'Fixed',
  'rotation.param.haloTwo':
    'two parameters per galaxy: the flat speed and the core radius, both adjusted until the curve matches.',
  'rotation.param.mondNone':
    'no parameter is fitted here. a₀ is a constant of the proposed law, the same for every galaxy.',
  'rotation.param.newtonNone':
    'nothing is fitted. The curve is whatever the visible mass implies.',
  'caveat.mond':
    'MOND is in the force law, so gravity is not Newtonian and the usual conservation bookkeeping does not apply.',
  // --- What MOND does not do. Quoted by the model page and the lesson. -------
  'mond.limitation.clusters':
    'Galaxy clusters. MOND reduces the missing mass in clusters but does not remove it: a residual factor of about two remains, so clusters still need unseen matter of some kind.',
  'mond.limitation.bullet':
    'The Bullet Cluster. After a collision the lensing mass is displaced from the visible gas, which is what a collisionless dark component looks like and is hard for a theory in which gravity simply follows the visible matter.',
  'mond.limitation.cmb':
    'The cosmic microwave background. The relative heights of the acoustic peaks are fitted well by cold dark matter and are not reproduced by MOND without adding a dark component anyway.',
  'mond.limitation.relativistic':
    'It is not a relativistic theory. Relativistic completions exist (TeVeS and its successors) but they are more complicated than general relativity and several have been ruled out by the speed of gravitational waves.',
  'mond.limitation.interpolation':
    'The interpolating function is chosen, not derived. The theory fixes only the two limits; the shape of the transition between them is put in by hand.',
  'mond.limitation.external':
    'The external field effect. In MOND a system is affected by the gravitational field it sits in even when that field is uniform, which breaks the strong equivalence principle and makes isolated predictions harder to state.',
  'settings.label.qualityTier': 'Quality',
  'settings.option.qualityTier.auto': 'Automatic',
  'settings.option.qualityTier.full': 'Full',
  'settings.option.qualityTier.low': 'Low',
  'settings.filter.label': 'Search settings',
  'settings.filter.placeholder': 'Search settings',
  'settings.filter.hint':
    'Show only the settings whose name matches what you type.',
  'settings.filter.empty': 'No setting matches that.',
  'settings.label.bhMass': 'Default BH Mass (M☉)',
  'settings.label.useIndividualBhMasses': 'Use Individual BH Masses',
  'settings.label.bhBehavior': 'BH Behavior',
  'settings.label.orbitDecayRate': 'Orbit Decay Rate',
  'settings.label.numNeutronStars': 'Number of Neutron Stars',
  'settings.label.numWhiteDwarfs': 'Number of White Dwarfs',
  'settings.label.numStars': 'Number of Stars',
  'settings.label.numPlanets': 'Number of Planets',
  'settings.label.numGasGiants': 'Number of Gas Giants',
  'settings.label.enableAsteroids': 'Enable Asteroids',
  'settings.label.numAsteroids': 'Number of Asteroids',
  'settings.label.numComets': 'Number of Comets',
  'settings.label.initVelocity': 'Initial Velocity',
  'settings.label.velocityStddev': 'Velocity Spread',
  'settings.label.showTrails': 'Show Trails',
  'settings.label.trailStyle': 'Trail Style',
  'settings.label.trailLength': 'Trail Length',
  'settings.label.showVelocityVectors': 'Show Velocity Vectors',
  'settings.label.showAccelerationVectors': 'Show Acceleration Vectors',
  'settings.label.showPotentialWell': 'Show Potential Well',
  'settings.label.showScaleBar': 'Show Scale Bar',
  'settings.label.bodyLabels': 'Body Labels',
  'settings.option.bodyLabels.all': 'All',
  'settings.option.bodyLabels.names': 'Names only',
  'settings.option.bodyLabels.masses': 'Masses only',
  'settings.option.bodyLabels.bound': 'Selected and investigation bodies',
  'settings.option.bodyLabels.none': 'None',
  'settings.label.showElapsedTime': 'Show Elapsed Time',
  // No longer in the Settings panel (it drew no glow), but a scenario pack can
  // still carry it, and the Studio names it by this label.
  'settings.label.showBhGlow': 'Show BH Glow',
  'settings.label.showAccretionDisk': 'Show Accretion Disk',
  'settings.label.realisticDiskPhysics': 'Realistic Disk Physics',
  'settings.label.showBhJets': 'Show BH Jets',
  'settings.label.starDensity': 'Star Field Density',
  'settings.label.showAmbientLighting': 'Ambient Lighting',
  'settings.label.dynamicObjectProperties': 'Color shift near black holes',
  'settings.label.planetBaseColor': 'Planet Trail Color',
  'settings.label.interactiveAdd': 'Interactive Add',
  'settings.label.followMode': 'Follow Mode',
  'settings.label.showDynamicOverlays': 'Show Overlays',
  'settings.label.showGravitationalWaves': 'Show Gravitational Waves',
  'settings.label.habitableZoneOptimism': 'Habitable Zone Model',
  'settings.option.simSize.small': 'Small',
  'settings.option.simSize.medium': 'Medium',
  'settings.option.simSize.large': 'Large',
  'settings.option.simSize.huge': 'Huge',
  'settings.option.placement.circular': 'Circular',
  'settings.option.placement.multi-ring': 'Multi-Ring',
  'settings.option.placement.random': 'Random',
  'settings.option.placement.grid': 'Grid',
  'settings.option.placement.empty': 'Empty',
  'settings.option.trailColorMode.type': 'By type',
  'settings.option.trailColorMode.speed': 'By speed',
  'settings.option.lensingQuality.off': 'off',
  'settings.option.lensingQuality.low': 'low',
  'settings.option.lensingQuality.medium': 'medium',
  'settings.option.lensingQuality.high': 'high',
  'settings.option.bhBehavior.static': 'Static',
  'settings.option.bhBehavior.orbiting': 'Orbiting',
  'settings.option.inputObjectType.planet': 'Planet',
  'settings.option.inputObjectType.star': 'Star',
  'settings.option.inputObjectType.asteroid': 'Asteroid',
  'settings.option.inputObjectType.comet': 'Comet',
  'settings.option.inputObjectType.gasgiant': 'Gas Giant',
  'settings.option.inputObjectType.neutronstar': 'Neutron Star',
  'settings.option.inputObjectType.whitedwarf': 'White Dwarf',
  'settings.option.trailStyle.cloud': 'Cloud',
  'settings.option.trailStyle.simple': 'Simple',
  'settings.option.trailStyle.glow': 'Glow',
  'settings.option.followMode.none': 'None',
  'settings.option.followMode.blackhole': 'Black Hole',
  'settings.option.followMode.planet': 'Planet',
  'settings.option.followMode.gasgiant': 'Gas Giant',
  'settings.option.followMode.star': 'Star',
  'settings.option.followMode.asteroid': 'Asteroid',
  'settings.option.followMode.comet': 'Comet',
  'settings.option.followMode.neutronstar': 'Neutron Star',
  'settings.option.followMode.whitedwarf': 'White Dwarf',

  // --- Scenario catalog ----------------------------------------------------
  // Titles and summaries for every built-in scenario. They live here rather
  // than in js/data/scenarioInfo.js so that there is one catalog and one
  // copy of every English string; scenarioInfo.js keeps the structure - tags,
  // thumbnails - and reads its prose back out of this file. The id embeds the
  // scenario key verbatim, which is already the stable primary key, so an id
  // cannot drift away from the scenario it describes.
  'scenario.solar-system.title': 'Solar System',
  'scenario.solar-system.summary':
    'A simulation of our Solar System featuring real planets with correct masses, orbital distances, diameters, and colors. Includes Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune with their actual properties, plus real asteroids (Ceres, Vesta, Pallas) and famous comets (Halley, Hale-Bopp, Hyakutake) with authentic orbital periods and characteristics; Halley nears the Sun within a minute, and ISON and Lovejoy are kept 0.2 AU out.',
  'scenario.retrograde-mars.title':
    'Retrograde Mars: the loop that needed epicycles',
  'scenario.retrograde-mars.summary':
    'The Sun, Earth and Mars at their real distances and periods, and nothing else. Watched from outside, both planets go round the Sun the same way and never turn back. Switch the reference frame to Earth, in Tools, and Mars stops circling and starts drawing a loop that doubles back on itself. Nothing about the physics changed; only the frame did. That loop is the observation Ptolemy built epicycles to reproduce and Copernicus explained away, and here you can turn it on and off with one control.',
  'scenario.earth-moon-system.title': 'Earth-Moon System',
  'scenario.earth-moon-system.summary':
    'Earth and the Moon with their real masses (the Moon has 0.0123 of the Earth mass), diameters and a circular orbit, but not their real distance: the Moon is drawn 2.9 Earth radii away where the truth is 60, and the gravitational constant is raised to carry that exaggeration, so read the distances as in a diagram. Use it to see an orbit and a tide-raising pull, not the true scale.',
  'scenario.trappist-1-system.title': 'TRAPPIST-1 System',
  'scenario.trappist-1-system.summary':
    'A compact planetary system with seven Earth-sized worlds orbiting a cool red dwarf star just 40 light-years away. All planets are packed close to their tiny sun, with several in the habitable zone. Here only the star pulls on them, so the orbits hold as built; the real planets also pull on one another, which is how their masses were weighed.',
  'scenario.three-body-sensitivity-lab.title':
    'Three-Body Sensitivity Lab: the same start, twice',
  'scenario.three-body-sensitivity-lab.summary':
    'Three six-solar-mass stars at the corners of an equilateral triangle, rotating rigidly about their common center. This is an exact solution of the three-body problem, found by Lagrange in 1772, and for three equal masses it is unstable: the triangle holds for a few turns and then comes apart. Built for one experiment - run it twice from starts that differ by fifteen hundred kilometers in a system a hundred and thirty million kilometers across, and watch how long the two runs stay together.',
  'scenario.galilean-resonance.title': 'Galilean Resonance: the Laplace lock',
  'scenario.galilean-resonance.summary':
    'Io, Europa and Ganymede on the 4:2:1 chain Laplace explained in 1805, with Callisto outside it for contrast. The periods are not exactly 4:2:1 — Europa takes 0.36% longer than two Io years — and that near miss is the point: what holds them is the Laplace argument, which stays near 180 degrees, so the three are never all in conjunction. Callisto sits within 0.03% of 7:3 with Ganymede and is in no resonance at all. A scale model, 100 times life size.',
  'scenario.broken-laplace-resonance.title':
    'Broken Laplace Resonance: one percent out',
  'scenario.broken-laplace-resonance.summary':
    'The same four moons with one number changed: Europa starts one percent further from Jupiter. That is a hundred times wider than the resonance can hold, and the lock fails — the Laplace argument stops swinging about 180 degrees and starts going all the way round, once every forty-six Io orbits. Run it beside Galilean Resonance and the difference between a system that is locked and one that merely has convenient periods is on screen in under a minute.',
  'scenario.pluto-and-neptune.title':
    'Pluto and Neptune: the 3:2 that protects',
  'scenario.pluto-and-neptune.summary':
    "Pluto's orbit crosses Neptune's, and they have never come close. The 3:2 resonance is why: Pluto goes round twice for every three Neptune years, and the resonant argument librates about 180 degrees rather than circulating — so every conjunction happens near Pluto's aphelion. A third body, the Unbound Wanderer, runs an orbit 4% wider, outside the resonance; bound to the Sun despite its name. True scale; one second is about 270 years.",
  'scenario.jupiter-trojans.title':
    'Jupiter Trojans: the 1:1 co-orbital resonance',
  'scenario.jupiter-trojans.summary':
    "Two of the five Lagrange points are places a body can sit still relative to Jupiter forever, and thousands of asteroids do. A probe placed exactly at L4 does not move in Jupiter's rotating frame; the Trojan 617 Patroclus loops around L5 once every twelve and a half Jupiter years. A third probe starts one degree from L3 — an equilibrium too, and unstable — and leaves. The fourth runs a wider ordinary orbit and is in no resonance at all.",
  'scenario.binary-pair.title': 'Binary Pair: two stars, one balance point',
  'scenario.binary-pair.summary':
    'Two stars of two solar masses each, four AU apart, circling their common center of mass once every four years. Neither one is stationary and neither one is orbiting the other: both go round the same point in between them. Watch the trails and the balance point gives itself away.',
  'scenario.interstellar-visitor.title': "Interstellar Visitor: 1I/'Oumuamua",
  'scenario.interstellar-visitor.summary':
    'The first object ever seen passing through the Solar System from somewhere else, on its measured orbit: perihelion inside Mercury, eccentricity 1.20, and 87.7 km/s at closest approach. Earth is shown for scale. Select the visitor and look at the sign of its total energy: it is positive, which is the whole story. It is not bound to the Sun, it was never going to stay, and it will not be back.',
  'scenario.transit-lab.title': 'Transit Lab: HD 209458 b',
  'scenario.transit-lab.summary':
    'The first exoplanet ever caught crossing its star, found in 1999 after radial velocities said where to look. A hot Jupiter on a 3.5-day orbit, built at its real relative size: the star is 1.155 solar radii and the planet 1.38 Jupiter radii, a 12.3% radius ratio that sets the depth and length of the dip. The planet is drawn smaller. Open the Light Curve panel and watch the 1.8% dip repeat.',
  'scenario.spiral-galaxy.title': 'Spiral Galaxy: what we expected',
  'scenario.spiral-galaxy.summary':
    'A galactic bulge with ninety stars orbiting it, each launched at the speed the visible mass says it should have. This is the prediction, not the observation: with the mass in the middle, speed falls as the inverse square root of radius. Open the Rotation Curve panel and read the slope. Then load Milky Way Rotation and read it again. A scale model: one unit is 1/30 kpc.',
  'scenario.milky-way-rotation.title':
    'Milky Way Rotation: what we actually see',
  'scenario.milky-way-rotation.summary':
    'The same disc, every star moving at the same speed however far out. That is what telescopes measure in real spiral galaxies, too fast for the visible stars to hold: this scenario starts with a dark-matter halo switched on, because without one the disc does not survive. Open the Rotation Curve panel and switch the halo off to watch it come apart. A scale model: one unit is 1/30 kpc.',
  'scenario.coma-cluster.title': 'Coma Cluster: Zwicky, 1933',
  'scenario.coma-cluster.summary':
    "24 members swarming in a bound cluster on random orbits, like the Coma Cluster Zwicky measured. Adding up the light and the motions, he found the second answer hundreds of times larger. Select a galaxy to read its speed, and work his calculation. A scale model reaching 87 kpc from the center: at the start it gives about eighteen times the visible mass, not Zwicky's hundreds.",
  'scenario.exoplanet-characterization-lab.title':
    'Exoplanet Characterization Lab',
  'scenario.exoplanet-characterization-lab.summary':
    'HD 209458 again, but with the star free to move. In the Transit Lab it is pinned so the light curve stays centered; here both bodies orbit their common center of mass, which is what the radial-velocity and astrometry instruments need in order to measure anything. The star circles a point 27 millionths of an AU away at 84 meters per second: far too small to see and easily large enough to detect. Open Radial Velocity and watch the wobble that found this planet.',
  'scenario.blended-binary.title': 'Blended Binary: a hidden companion',
  'scenario.blended-binary.summary':
    'The same star and planet as the Transit Lab, with a second star half a magnitude fainter sitting 300 AU away: far too close on the sky for a survey telescope to separate, and well inside one photometric aperture. Its light fills in part of the dip, so the transit measures shallower and the planet looks smaller than it is. Correcting for exactly this effect is what high-resolution imaging surveys of planet hosts are for.',
  'scenario.lagrange-point-lab.title':
    'Lagrange Point Lab: two stars, one circular orbit, one test particle',
  'scenario.lagrange-point-lab.summary':
    'A sunlike star and a companion three hundredths of its mass, on an exactly circular orbit eight astronomical units across, with a tracer light enough that neither notices it. This is the circular restricted three-body problem: the simplest system with Lagrange points, forbidden regions and a conserved Jacobi constant, and the only arrangement in which they are exactly true.',
  'scenario.orbital-transfer-lab.title':
    'Orbital Transfer Lab: one star, one spacecraft, one destination',
  'scenario.orbital-transfer-lab.summary':
    'A spacecraft on a circular orbit at 1 AU and a station on a circular orbit at 2.5 AU, about a single sunlike star with nothing else in the system. Circular and coplanar is what makes the transfer between them exactly solvable, so a burn planned by hand can be checked against the arithmetic rather than only watched.',
  'scenario.gravity-assist-lab.title':
    'Gravity Assist Lab: one planet, one spacecraft, nothing else',
  'scenario.gravity-assist-lab.summary':
    'A rogue planet of five Jupiter masses drifting through empty space, and a spacecraft of a millionth of its mass crossing its path. No star, which is the point: with nothing else in the universe the planet moves in a straight line and its frame is exactly inertial, so the strangest fact about a gravity assist can be stated exactly. The spacecraft leaves at the same speed relative to the planet that it arrived with, and at a completely different speed relative to everything else.',
  'scenario.gravity-assist-heliocentric.title':
    'Gravity Assist: the same flyby, with a Sun to steal from',
  'scenario.gravity-assist-heliocentric.summary':
    'The same planet, now on a circular orbit five AU from a star, and a spacecraft that meets it. This is where the energy comes from: the spacecraft leaves faster around the star than it arrived, and the planet’s orbit loses the energy the spacecraft gained, far too little to notice. Everything here is approximate - the planet is accelerating, so its frame is not inertial and the encounter is only locally two-body - and the panel reports how approximate.',
  'scenario.binary-planet-lab.title':
    'Binary Planet Lab: a planet around one star of a pair',
  'scenario.binary-planet-lab.summary':
    'Two stars of one and half a solar mass, ten AU apart on an orbit of eccentricity 0.4, and an Earth-mass planet circling the heavier one at 1.5 AU. Nothing here is randomized: every mass, distance and starting angle is written down, so two runs differ only where you make them differ. Move the planet outward and there is a distance past which it stops coming back. Finding roughly where, and how much of that answer is physics rather than timestep, is the experiment.',
  'scenario.circumbinary-planet-lab.title':
    'Circumbinary Planet Lab: a planet around both stars at once',
  'scenario.circumbinary-planet-lab.summary':
    'The same two stars, with the planet outside them both at 40 AU, orbiting the pair as though it were one object. Real planets do this - Kepler-16b is the famous one - but only far enough out that the two stars begin to look like one. Bring it inward and the approximation fails: the changing pull of a binary it can still tell apart walks its orbit outward over a few dozen binary periods until it leaves. Here the boundary is a floor, not a ceiling.',
  'scenario.black-hole-lab.title':
    'Black Hole Lab: a ten solar mass hole, and four things orbiting it',
  'scenario.black-hole-lab.summary':
    'A single stellar-mass black hole with four bodies on stable circular orbits around it. Nothing is falling in. Gravity a long way from a black hole is the same gravity as anywhere else, and an object with sideways motion goes round it exactly as it would go round a star of the same mass. Select the black hole to read its Schwarzschild radius, its average density on that scale, its Hawking temperature and how long it has left. The drawn hole is only a marker, about 800,000 times its horizon: read the horizon from the readout, not the picture.',
  'scenario.habitable-zone-lab.title':
    'Habitable Zone Lab: the inner Solar System, with the zone drawn',
  'scenario.habitable-zone-lab.summary':
    'The Sun with Venus, Earth, Mars and Ceres on their real orbits, and the circumstellar habitable zone drawn around the star from a published prescription. On the conservative definition, which runs from 0.98 to 1.69 AU, Venus lies sunward of the zone, Earth and Mars lie inside it and Ceres lies beyond it; only one of the four has liquid water on its surface today. Switch the Habitable Zone Model setting to see the optimistic band, 0.75 to 1.77 AU, which widens the zone at both edges.',
  'scenario.keplers-2nd-law.title': "Kepler's 2nd Law - Equal Areas",
  'scenario.keplers-2nd-law.summary':
    'A planet in a nearly circular orbit and an eccentric orbiter around a central star. The area sweep visualization starts automatically for the eccentric body - watch how the wedges change shape but maintain equal area, showing why objects move faster at periapsis than at apoapsis.',
  'scenario.gw150914.title': 'GW150914: First Gravitational Wave Merger',
  'scenario.gw150914.summary':
    'Simulates the historic merger of two massive black holes (36 & 29 M☉) detected by LIGO in 2015. Watch as they spiral together and merge into a single, more massive black hole. The model draws one gravitational-wave ripple, at the merger; the inspiral before it emits none.',
  'scenario.binary-bh.title': 'Binary Black Hole',
  'scenario.binary-bh.summary':
    'Two stellar-mass black holes (15 & 10 M☉) locked in mutual orbit, with 42 small bodies around them. Watch as they spiral together and eventually merge into a single, more massive black hole; the model draws one gravitational-wave ripple, at the merger. No jets are drawn.',
  'scenario.triple-bh-system.title': 'Triple Black Hole',
  'scenario.triple-bh-system.summary':
    'A three-body dance of massive black holes (20, 15 & 10 M☉) in a complex orbital arrangement, among 60 smaller bodies. In the 3,000 time units checked, no hole is ejected and none merges: a chaotic system can hold together a long time before it breaks up. Demonstrates the chaotic nature of multi-body gravitational systems.',
  'scenario.supermassive-bh.title': 'Supermassive Core',
  'scenario.supermassive-bh.summary':
    'One enormous black hole (80 M☉, a scaled-down stand-in for the millions of solar masses in a real galactic nucleus) dominates a dense swarm of 50 planets, 5 gas giants and 100 asteroids, tearing some into tidal debris. Spectacular accretion disks, as around real supermassive black holes.',
  'scenario.star-cluster.title': 'Dense Star Cluster',
  'scenario.star-cluster.summary':
    'A bound cluster of small bodies standing for stars, with eight white dwarfs and two neutron stars. Where they crowd they merge, and few remain by t = 2,000.',
  'scenario.kuiper-belt.title': 'Kuiper Belt',
  'scenario.kuiper-belt.summary':
    "A schematic of the Kuiper Belt, not a scale model. Eight real dwarf planets and large objects (Pluto, Eris, Haumea, Makemake, Quaoar, Sedna, Orcus, Varuna) have their published masses and their true order from the Sun, but circle at 2.0 to 3.4 AU instead of 39 to 507, so Pluto's year here is 3.3 years against 248. A dozen small bodies are named (Ixion, Huya, 2002 AW197 and others).",
  'scenario.ring-gap.title': 'Ring Gap: a moon and a ring',
  'scenario.ring-gap.summary':
    'A Saturn-mass planet, a ring of 200 particles, a resonant moon whose 2:1 resonance falls inside the ring and a shepherd moon inside it. A scale model: lengths are stretched and G carries the exaggeration, and both moons are far heavier than Mimas and Pan. The ring thins at the resonance, the shepherd opens no clear lane, and the ring does not empty, because its particles do not collide.',
  'scenario.roche-pass.title': 'Roche Pass: a clump inside the limit',
  'scenario.roche-pass.summary':
    'A planet and a loose clump of 60 particles on an orbit whose closest point is 1.3 planet radii from the planet’s center, inside both the rigid and the fluid Roche limit for the clump’s density, as Shoemaker-Levy 9 was at Jupiter. A scale model with Newtonian gravity only: the clump is a softened swarm, so it is drawn into a stream at the pass and also loosens slowly by itself.',
  'scenario.sagittarius-a.title': 'Sagittarius A*',
  'scenario.sagittarius-a.summary':
    "The Milky Way's central black hole (4000 M☉ for its real 4.3 million, lengths scaled by 0.098) with S-stars, compact objects and debris. S2 keeps its real 16-year period and eccentricity of 0.88 (Gillessen et al. 2017).",
  'scenario.binary-star-system.title': 'Binary Stars',
  'scenario.binary-star-system.summary':
    'Two suns of 1.2 and 0.8 solar masses, 1.2 AU apart, with five planets, two gas giants and 20 asteroids around them. Only the suns pull. Planets start beyond 2.4 times their separation, the closest stable distance (Holman and Wiegert, 1999). Alpha Centauri A and B are about 20 times wider.',
  'scenario.slingshot.title': 'Gravity Slingshot',
  'scenario.slingshot.summary':
    "A massive black hole (60 M☉) with a smaller companion (3 M☉) circling it. Planets near the companion's path are swallowed or thrown onto new orbits, briefly faster as they pass.",
  'scenario.rogue-encounter.title': 'Rogue Encounter',
  'scenario.rogue-encounter.summary':
    'A wandering black hole (30 M☉) passes through a stable planetary system with 12 planets, 4 gas giants, and asteroids. Watch it swallow some planets and fling others out of the system as the rogue intruder wreaks havoc.',
  'scenario.neutron-star-collision.title': 'Neutron Star Merger',
  'scenario.neutron-star-collision.summary':
    'Two neutron stars (1.4 M☉ each) start on a bound orbit and merge on their first close pass, with a gravitational-wave ripple and a kilonova flash. The model makes no gamma-ray burst or heavy elements. Based on LIGO event GW170817.',
  'scenario.pulsar-system.title': 'Pulsar with Planets',
  'scenario.pulsar-system.summary':
    'A neutron star flagged as a pulsar and named PSR B1257+12, with three planets named for the first confirmed exoplanets, found around that pulsar. It stands in for that system, not for its measurements: the three planets all orbit at about 2.1 AU with 0.17 to 0.68 Earth masses (the real ones are at 0.19, 0.36 and 0.46 AU), and the star turns once every 0.2 to 1.6 seconds, slow enough to watch, not every 6.2 milliseconds.',
  'scenario.white-dwarf-binary.title': 'White Dwarf Binary',
  'scenario.white-dwarf-binary.summary':
    'Two white dwarfs (0.5 to 1.1 M☉ each, at random) start on a bound orbit and merge on their first pass. No mass moves between them before then, and a merger over 1.4 M☉ leaves a neutron star, no supernova. A debris disk circles them.',
  'scenario.stellar-graveyard.title': 'Stellar Graveyard',
  'scenario.stellar-graveyard.summary':
    'Three fixed black holes with 5 neutron stars, 8 white dwarfs, planets and asteroids around them. The holes swallow nearly all of it: about nine in ten bodies are gone within 10 to 20 s of play, and no planet is left.',
  'scenario.galactic-center.title': 'Galactic Center',
  'scenario.galactic-center.summary':
    'The same scaled-down 4000 M☉ hole as Sagittarius A*, but feeding: an active nucleus with a jet, surrounded by stars, stellar remnants and debris.',
  'scenario.supernova-remnant.title': 'Supernova Remnant',
  'scenario.supernova-remnant.summary':
    'The explosive aftermath of a massive star death: a neutron star surrounded by high-velocity debris, shocked planets, and disrupted gas giants. Experience the violent and energetic environment left behind by stellar death.',
  'scenario.compact-object-zoo.title': 'Compact Object Zoo',
  'scenario.compact-object-zoo.summary':
    'A diverse collection of compact objects: multiple black holes, neutron stars, and white dwarfs of various masses interacting in a dense environment. Perfect for studying the different types of stellar endpoints and their interactions.',
  'scenario.millisecond-pulsar.title': 'Millisecond Pulsar',
  'scenario.millisecond-pulsar.summary':
    'A recycled pulsar: a neutron star with a white dwarf companion and 27 bodies of planetary debris. Real recycled pulsars are spun up by accretion to periods of milliseconds and are among the most precise timekeepers in the universe; this one turns once every 0.2 to 1.6 seconds, slow enough to watch, and most of the debris about the pair does not stay bound.',
  'scenario.tidal-disruption-event.title': 'Tidal Disruption',
  'scenario.tidal-disruption-event.summary':
    'A star on a plunging orbit falls toward a 2,000 M☉ black hole, an intermediate-mass hole, not a supermassive one. Its tides tear part of the star away: it keeps about 80% of its mass and flies on, trailing a stream of debris.',
  'scenario.intermediate-mass-bh.title': 'Intermediate Mass BH',
  'scenario.intermediate-mass-bh.summary':
    "A rare intermediate-mass black hole (400 M☉) among stars on orbits about it. It holds about 70% of the mass, far more than a real cluster's 1%. It bridges stellar-mass and supermassive holes.",
  'scenario.galactic-collision.title': 'Galactic Collision',
  'scenario.galactic-collision.summary':
    'Two massive black holes (1,200 & 1,000 M☉ in this scale model) with hundreds of stars standing for galactic cores in collision, the first hole starting with more than twice as many nearby bodies as the second. Watch tidal streams form and the holes eventually merge.',
  'scenario.micro-bh-swarm.title': 'Micro BH Swarm',
  'scenario.micro-bh-swarm.summary':
    'A swarm of 12 hypothetical black holes of 0.6 to 1.8 M☉, lighter than any a collapsing star leaves, with planets and gas giants in chaotic orbits. The holes interact and merge.',
  'scenario.exoplanet-lab.title': 'Exoplanet Lab',
  'scenario.exoplanet-lab.summary':
    'A diverse collection of 120+ exoplanets and gas giants, with 300 asteroids, going round a pulsar with two white dwarfs among them. There is no ordinary star here; planets pull on one another.',
  'scenario.quasar-cannon.title': 'Quasar Cannon',
  'scenario.quasar-cannon.summary':
    'A 1-billion M☉ black hole feeds on a dense star cluster: the stars start at 0.7 of the circular speed and fall in along ellipses, half in about a minute of play and all within three. The jet is drawn, not driven by the infall. Newtonian, at model scale: speeds near 0.3 c are only approximate.',
  'scenario.the-pinwheel-galaxy-core.title': 'The Pinwheel Galaxy Core',
  'scenario.the-pinwheel-galaxy-core.summary':
    'Two fixed 100,000 M☉ holes in a stellar disk; stars fall onto them. A scale model: within 960 length units of a hole, orbits span under 200 time steps and drift or kink.',
  'scenario.star-frisbee.title': 'Star Frisbee',
  'scenario.star-frisbee.summary':
    'A disk of 30 stars and 27 smaller bodies about a 10 M☉ hole. It outweighs the hole and collapses within seconds.',
  'scenario.kessler-cascade.title': 'Kessler Cascade',
  'scenario.kessler-cascade.summary':
    '300 micro‑stars orbit a 500 M☉ black hole, colliding and merging until few remain.',
  'scenario.alien-dyson-swarm-collapse.title': 'Alien Dyson Swarm Collapse',
  'scenario.alien-dyson-swarm-collapse.summary':
    'A model Dyson swarm: 150 satellites (0.001 M☉, placeholder) orbit a 2,000 M☉ hole; about half fall in at once.',
  'scenario.tidal-arm-tango.title': 'Tidal Arm Tango',
  'scenario.tidal-arm-tango.summary':
    'Two fixed 1,000,000 M☉ holes fling stars into tidal arms. A scale model: within 1,900 length units of a hole, orbits span under 200 time steps and drift or kink.',
  'scenario.hungry-hungry-holes.title': 'Hungry Hungry Holes',
  'scenario.hungry-hungry-holes.summary':
    'Four black holes at the corners of a square, pulling stars from a shared central cluster.',
  'scenario.slingshot-gauntlet.title': 'Slingshot Gauntlet',
  'scenario.slingshot-gauntlet.summary':
    'A fast star fired past five fixed black holes: each bends its path, none speeds it up.',
  'scenario.black-hole-billiards.title': 'Black Hole Billiards',
  'scenario.black-hole-billiards.summary':
    'Small black holes orbit a supermassive one, perturb each other and merge with it within 40 s of play.',
  'scenario.stellar-nursery.title': 'Stellar Nursery',
  'scenario.stellar-nursery.summary':
    'Young stars around a proto-black hole. Touching stars merge, and nearly all have by t = 600.',

  // --- Scenario concept tags -------------------------------------------------
  'tag.orbits-kepler.label': 'Orbits & Kepler',
  'tag.orbits-kepler.description':
    "Orbital motion, Kepler's three laws, orbital energy, and the shapes trajectories take.",
  'tag.solar-system.label': 'Solar System',
  'tag.solar-system.description':
    'Our own planets, moons, asteroids and comets, at their real relative distances.',
  'tag.exoplanets.label': 'Exoplanets',
  'tag.exoplanets.description':
    'Planets around other stars: architectures, compact systems, and how they compare with ours.',
  'tag.detection.label': 'Detection Methods',
  'tag.detection.description':
    'How planets are actually found: transit photometry, light curves, and what can confound them.',
  'tag.habitability.label': 'Habitability',
  'tag.habitability.description':
    'The circumstellar habitable zone, incident starlight, and what being inside a zone does and does not establish.',
  'tag.binary-systems.label': 'Binary Systems',
  'tag.binary-systems.description':
    'Two or more bodies orbiting a common center of mass, and the dynamics that follow.',
  'tag.tides.label': 'Tides & Disruption',
  'tag.tides.description':
    'Differential gravity: bodies stretched, stripped or torn apart by a close pass.',
  'tag.chaos.label': 'Chaos & Encounters',
  'tag.chaos.description':
    'Close passes, slingshots, ejections, and systems whose outcome depends sensitively on where they started.',
  'tag.resonance.label': 'Orbital Resonance',
  'tag.resonance.description':
    'Bodies whose periods lock into a small whole-number ratio, and the librating angle that shows the lock is real.',
  'tag.stellar-evolution.label': 'Stellar Evolution',
  'tag.stellar-evolution.description':
    'What stars leave behind: white dwarfs, neutron stars, remnants and the environments that make them.',
  'tag.compact-objects.label': 'Compact Objects',
  'tag.compact-objects.description':
    'Black holes, neutron stars and white dwarfs, and how gravity behaves close to them.',
  'tag.relativity.label': 'Relativity & Gravitational Waves',
  'tag.relativity.description':
    'Inspiralling compact binaries and merger events, in the curriculum sense: the underlying solver stays Newtonian.',
  'tag.galaxies-clusters.label': 'Galaxies & Clusters',
  'tag.galaxies-clusters.description':
    'Many-body systems at the largest scales Gravitas models: cluster dynamics, galactic centers, and encounters between them.',
  'tag.dark-matter.label': 'Dark Matter',
  'tag.dark-matter.description':
    'The two measurements that found it: rotation curves that stay flat when they should fall, and clusters whose members move far too fast for the mass that shines.',

  // --- Readout header, rail sub-headings ------------------------------------
  'readout.elapsed': 'Elapsed',
  'readout.count.empty': 'Nothing in the simulation yet',
  'readout.integrator': 'Integrator',
  'readout.drift.energy': 'Energy drift',
  'readout.drift.angular': 'Angular momentum drift',
  'rail.sub.measure': 'Measure',
  'rail.sub.instruments': 'Instruments',
  'rail.sub.instruments.label': 'Analysis panels',
  'rail.sub.view': 'View',
  'rail.sub.share': 'Capture',

  // --- The lesson engine's own chrome ---------------------------------------
  // --- Shortcuts, panels and the rest of the interface -----------------------
  'shortcut.pause': 'Pause / resume',
  'shortcut.stepBack': 'Step back one recorded frame',
  'shortcut.stepForward': 'Step forward one recorded frame',
  'shortcut.live': 'Jump back to live',
  'shortcut.pan': 'Pan the view',
  'shortcut.zoom': 'Zoom in and out',
  'shortcut.resetView': 'Center the view at 1\u00d7 zoom',
  'shortcut.investigations': 'Open the guided investigations',
  'shortcut.share': 'Share a link to this simulation',
  'shortcut.export': 'Export the recorded data as CSV',
  'shortcut.theme': 'Cycle theme',
  'shortcut.units': 'Toggle physical / simulation units',
  'shortcut.trails': 'Toggle trails',
  'shortcut.bodyLabels':
    'Cycle body labels: all, names, masses, selected and investigation, none',
  'shortcut.nextBody': 'Select the next body',
  'shortcut.prevBody': 'Select the previous body',
  'shortcut.undo': 'Undo',
  'shortcut.inspect': 'Inspect an object',
  'shortcut.place': 'Place an object with velocity',
  'shortcut.placeKeyboard': 'Aim a placement from the keyboard',
  'place.keyboard.notArmed':
    'Choose an object type first, from Add in the controls.',
  'place.keyboard.started':
    'Placing a {type}. Arrow keys aim it, Enter places it, Escape cancels. Hold Shift to aim faster or Alt to aim finely.',
  'place.keyboard.placed': 'Placed a {type} of {mass} at speed {speed}.',
  'place.keyboard.canceled': 'Placement canceled. Nothing was added.',
  'shortcut.snap': 'Snap to a circular orbit',
  'shortcut.lecture': 'Lecture Mode (projection)',
  'shortcut.pauseAtEvent': 'Pause at event',
  'shortcut.showList': 'Show this list',
  'shortcut.explainHere': 'Explain the panel you are in',
  'shortcut.closePanel': 'Close the open panel',
  'chart.autoRefresh': 'Auto-refresh active - Click to refresh now',
  'chart.refresh': 'Refresh Chart Data',
  'overlay.habitableZone': 'Habitable zone',
  'overlay.referenceFrame': 'Reference frame',
  'overlay.equalAreaSweep': 'Equal-area sweep',
  'tip.dismiss': 'Dismiss this tip',
  'state.saved': 'Simulation state saved',
  'state.saveFailed': 'Could not save the simulation state',
  'state.none': 'No saved state found',
  'state.loaded': 'Simulation state loaded',
  'state.loadFailed': 'Could not load the saved state',
  'inv.browser.activities':
    'Short on time? Classroom activities are prepared teaching formats — a five-minute demonstration, a twenty-minute activity, a full lab — cut from these same investigations.',
  'inv.browser.activities.link': 'See the classroom activities',
  'canvas.sizeDisclosure': 'Body sizes not to scale: details under Sizes',
  'canvas.reducedPopulation':
    'Reduced population on this device: {n} of {total} bodies',
  'canvas.crowdTrails':
    'Trails: the selected body and the {n} heaviest of {total} bodies',
  'canvas.sizeDisclosure.detail':
    'Distances are drawn to one scale, the one the scale bar shows. Body sizes are not to one scale: each kind of body is drawn by its own factor, usually larger than real and in some scenes smaller, so neither a size nor the ratio of two sizes can be read off the canvas. The Sizes button in the readout says by how much, and the inspector gives each radius.',
  'capture.screenshotFailed': 'The screenshot could not be saved',
  'chart.notReady': 'The chart is not ready yet',
  'chart.exportFailed': 'Could not export the chart',
  'easter.colorsRandomized': 'Colors randomized - see the settings panel',
  'placement.place': 'Click or drag to place',
  'placement.cancel': 'Esc to cancel',
  'placement.added': 'Object added: {type}',
  'objectName.star': 'Star',
  'objectName.planet': 'Rocky planet',
  'objectName.gasGiant': 'Gas giant',
  'objectName.asteroid': 'Asteroid',
  'objectName.comet': 'Comet',
  'objectName.whiteDwarf': 'White dwarf',
  'objectName.neutronStar': 'Neutron star',
  'objectName.blackHole': 'Black hole',
  'objectType.rockyPlanets': 'Add Rocky Planets',
  'objectType.gasGiants': 'Add Gas Giants',
  'objectType.asteroids': 'Add Asteroids',
  'objectType.comets': 'Add Comets',
  'objectType.whiteDwarfs': 'Add White Dwarfs',
  'objectType.neutronStars': 'Add Neutron Stars',
  'objectType.blackHoles': 'Add Black Holes',
  'stopwatch.needBody': 'Select a body first, then latch the stopwatch to it',
  'hz.recentVenus': 'Recent Venus',
  'hz.runaway': 'Runaway Greenhouse',
  'hz.maximum': 'Maximum Greenhouse',
  'hz.earlyMars': 'Early Mars',
  'rv.keepObserving': 'Keep observing…',
  'rv.halfRange': 'Half-range ½(max − min)',
  'rv.halfRangeSoFar': 'Half-range observed so far',
  'rv.halfRange.hint':
    'Half the range of the samples, ½(max − min). The curve has been seen to turn around at both ends, which is not the same as having observed a whole cycle. For a single planet this equals the semi-amplitude K at any eccentricity — eccentricity changes the shape of the curve, not how far it travels — but the number can still fall short if the true extremes were never sampled, and noise pushes it upward. Two planets give a superposition whose range is neither planet’s K, and stellar activity or a long-term drift adds variation that is not orbital at all.',
  'rv.halfRangeSoFar.hint':
    'Half the range of the samples taken so far, and a lower bound on the range of the observed curve. The curve has not yet been seen to turn around at both ends, so the extremes may still be ahead and this is provisional.',
  'observing.session.newTarget':
    'Started a new recording: the instrument is now on {name}. The earlier samples were of a different star and are not part of this curve.',
  'observing.session.newGeometry':
    'Started a new recording: the observer moved. The earlier samples were taken from a different direction and do not belong with these.',
  'observing.session.newWorld':
    'Started a new recording: the simulation was rebuilt. The earlier samples were of a star in the previous world, which may have reused the same identifier.',
  'observing.session.newUnits':
    'Started a new recording: the gravitational constant changed, so the earlier samples were converted with a different scale and cannot be plotted beside these.',
  'observing.session.newConfig':
    'Started a new recording: the observing schedule changed. The earlier measurements belong to the previous program.',
  'observing.session.maneuver':
    'A maneuver changed this body\u2019s orbit, so the measurements taken before it describe a path it is no longer on. Recording has started again.',
  'observing.session.rewound':
    'Rewound to day {time}. Discarded {n} samples recorded after that point: they described a future this run has not reached.',
  'observing.session.unnamedStar': 'this star',
  'rv.starHeldFixed':
    'This scenario holds its star still, so there is no wobble to measure. That is a simplification in the scenario, not a fact about planets. Load the Exoplanet Characterization Lab to see a star that moves.',
  'astrometry.starHeldFixed':
    'This scenario holds its star still, so it traces no path on the sky. That is a simplification in the scenario, not a fact about planets. Load the Exoplanet Characterization Lab to see a star that moves.',
  'rv.crossingZero': 'Crossing zero',
  'rv.movingAway': 'Moving AWAY FROM US',
  'rv.movingToward': 'Moving TOWARD US',

  // --- Pause at event ---------------------------------------------------------
  'rail.togglePauseAtEvent': 'Pause at Event',
  // --- The binary planet run panel --------------------------------------------
  // --- The gravity assist panel -----------------------------------------------
  // --- The radial velocity analysis workspace ----------------------------------

  'rail.togglePauseAtEvent.hint':
    'Open Pause at Event: stop the simulation the moment a chosen thing happens — the next periapsis or apoapsis of a body about its primary, a crossing of a stated separation, or the next transit midpoint. The event is found from the integration steps, not the frames, so the panel can tell you how precisely it was located.',
  'pauseEvent.close.hint': 'Hide the pause-at-event panel',
  'pauseEvent.kind': 'Event',
  'pauseEvent.kind.periapsis': 'Next periapsis',
  'pauseEvent.kind.apoapsis': 'Next apoapsis',
  'pauseEvent.kind.separationInward': 'Crossing inward through…',
  'pauseEvent.kind.separationOutward': 'Crossing outward through…',
  'pauseEvent.kind.transit': 'Next transit midpoint',
  'pauseEvent.kind.rvMinimum': 'Radial velocity at its most negative',
  'pauseEvent.kind.rvMaximum': 'Radial velocity at its most positive',
  'pauseEvent.body': 'Body',
  'pauseEvent.primary': 'Around',
  'pauseEvent.separation': 'Separation',
  'pauseEvent.arm': 'Arm',
  'pauseEvent.disarm': 'Disarm',
  'pauseEvent.armed': 'Watching. The simulation will stop at the event.',
  'pauseEvent.fired': 'Stopped at the event.',
  'pauseEvent.status.idle': 'Not armed',
  'pauseEvent.status.armed': 'Watching',
  'pauseEvent.status.fired': 'Stopped at the event',
  'pauseEvent.eventTime': 'Event at',
  'pauseEvent.precision': 'Located to within',
  'pauseEvent.overshoot': 'Paused after it by',
  'pauseEvent.exact': 'exact',
  'pauseEvent.marker': '{kind} at {time} d',
  'pauseEvent.note': 'Your note',
  'pauseEvent.note.placeholder': 'What did you notice?',
  'pauseEvent.hint':
    'Events are found from the integration steps, so the precision above is the interval the event was localized to. The simulation stops just after the event rather than winding back onto it, which would leave the recordings and the timeline describing a moment that never happened.',
  'pauseEvent.refused.circular':
    'This orbit is circular (e = {e}), so it has no periapsis or apoapsis to stop at — the separation is the same all the way round. Try a crossing of a stated separation instead.',
  'pauseEvent.refused.unbound':
    'This orbit is not bound, so there is no apoapsis: the body is leaving and will not come back.',
  'pauseEvent.refused.outsideOrbit':
    'This orbit never reaches that separation. It runs between {min} and {max} AU.',
  'pauseEvent.refused.badSeparation': 'Enter a separation greater than zero.',
  'pauseEvent.refused.noTarget': 'Choose a body and something for it to orbit.',
  'pauseEvent.refused.samePrimary':
    'A body cannot orbit itself. Choose a different primary.',
  'pauseEvent.refused.noOrbit':
    'These two are not on an orbit this can measure.',
  'pauseEvent.refused.targetGone':
    'Stopped watching: the body is no longer in the simulation.',
  'pauseEvent.refused.unknown': 'That event cannot be watched for.',

  // --- The synthetic observing run --------------------------------------------
  'rv.survey.enable': 'Synthetic observing run',
  'rv.survey.velocityLabel': 'Radial velocity',
  'rv.survey.measurementsLabel': 'Measurements',
  'astrometry.keepObserving': 'Keep observing…',
  'lightCurve.relativeBrightness': 'Relative Brightness',
  'rail.barycenterMarker.failed': 'Barycenter marker unavailable offline.',
  'frame.barycenter': 'Barycenter',
  'frame.object': 'Selected object',
  'frame.ended':
    'The frame ended: the body it was tied to no longer exists. Showing the world frame.',
  'chrome.canvas.label': 'Gravitational simulation',
  'summary.scenario': 'Scenario: {name}.',
  'summary.scenario.custom': 'A system you have built yourself.',
  'summary.running': 'Running.',
  'summary.paused': 'Paused.',
  'summary.empty': 'The view is empty.',
  'summary.contains': '{total} bodies: {list}.',
  'summary.listSeparator': ', ',
  'summary.count.stars': {
    one: '{n} star',
    other: '{n} stars',
  },
  'summary.count.planets': {
    one: '{n} planet',
    other: '{n} planets',
  },
  'summary.count.gasGiants': {
    one: '{n} gas giant',
    other: '{n} gas giants',
  },
  'summary.count.moons': {
    one: '{n} moon',
    other: '{n} moons',
  },
  'summary.count.asteroids': {
    one: '{n} asteroid',
    other: '{n} asteroids',
  },
  'summary.count.comets': {
    one: '{n} comet',
    other: '{n} comets',
  },
  'summary.count.neutronStars': {
    one: '{n} neutron star',
    other: '{n} neutron stars',
  },
  'summary.count.whiteDwarfs': {
    one: '{n} white dwarf',
    other: '{n} white dwarfs',
  },
  'summary.count.blackHoles': {
    one: '{n} black hole',
    other: '{n} black holes',
  },
  'summary.count.galaxies': {
    one: '{n} galaxy',
    other: '{n} galaxies',
  },
  'summary.labels': 'Labeled on the canvas: {list}.',
  'summary.selected': '{name} is selected.',
  'summary.noSelection': 'Nothing is selected.',
  'summary.unnamedBody': 'an unnamed body',
  'summary.readoutPointer':
    'Measurements are in the simulation readout region.',
  'summary.announce.scenario': 'Loaded {name}.',
  'summary.announce.selected': 'Selected {name}, {kind}.',
  'view3d.close.label': 'Close the spacetime view',
  'tutorial.welcome': 'Welcome to Gravitas',
  'tutorial.place': 'Place an object by dragging',
  'tutorial.choose': 'Choose what you are placing',
  'tutorial.inspect': 'Inspect anything',
  'tutorial.rewind': 'Rewind what just happened',
  'tutorial.scenario': 'Start from a real system',
  'tutorial.settings': 'Units, themes and the rest',
  'tutorial.done': 'You are set',

  // --- The front door --------------------------------------------------------

  // --- Lesson instruments ----------------------------------------------------
  // The labels, axis titles and preset names on the widgets embedded in the
  // lessons. Read through getters so a language change repaints them.
  // --- Can You Detect This Planet? -------------------------------------------
  // --- The transit noise budget -----------------------------------------------
  'energyChart.kineticEnergy': 'Kinetic Energy',
  'energyChart.potentialEnergy': 'Potential Energy',
  'energyChart.totalEnergy': 'Total Energy',

  // --- Lesson panel chrome ---------------------------------------------------
  // The ellipse and wedge steps are hands-on screens and take the word the
  // other hands-on screens use ("inv.step.kind.ellipse" had no badge).
  'inv.action.back': 'Back',
  'inv.action.back.hint': 'Previous step (Shift + Left arrow)',
  'reset.scene': 'Reset the scene',
  'reset.done': 'Scene reset.',
  'reset.scene.hint':
    "Rebuilds this step's scene. Your answers are not changed.",
  'reset.scene.none':
    'Reset the scene is off on this step: it has no scene or instrument to rebuild.',
  'reset.leave': "Leave this investigation's scene: {what}",
  'reset.leave.hint': "Leaves this investigation's scene. {what}",
  'saved.scene.leave':
    'The scene you set up is not saved. When you come back, it is rebuilt from the start of this step.',
  'saved.scene.back':
    'The scene is rebuilt from the start of this step. The scene you set up last time is not kept.',
  'inv.body.label': 'Investigation step',
  'inv.backup.summary': 'Progress backup',
  'inv.backup.download': 'Download a backup of your answers',
  'inv.backup.download.hint':
    'Save a copy of your answers to a file you keep. The PDF report is still what you hand in.',
  'inv.backup.restore': 'Restore a backup of your answers',
  'inv.backup.restore.hint': 'Load answers back from a file you saved earlier.',
  'inv.probe.title': 'Live readout',
  'inv.stage.fit': 'Fit comparison',
  'inv.stage.follow': 'Follow selected',
  'inv.stage.scale': 'True scale',
  'inv.objects.title': 'Objects in this activity',
  'inv.objects.label': 'Objects in this activity: select one to inspect it',
  'objectType.stars': 'Add Stars',

  // --- Answer feedback -------------------------------------------------------
  // --- The classroom assignment builder ---------------------------------------
  // Kept in the base catalog rather than the deferred one: a student opening
  // an assignment link meets these strings at boot, before any panel loads.

  // These two are on a static button in index.html, translated by the boot
  // sweep, so they cannot wait for the planner's own chunk to arrive.
  'burn.open.label': 'Plan a burn',
  'burn.open.hint':
    'Plan an impulsive burn for this body: set a radial and transverse delta-v, see the orbit it would produce, and apply it only if you mean to.',
  'sound.button.label': 'Sound settings',
  'sound.button.hint': 'Sound settings',
  'sound.button.labeled': 'Sound settings — {state}',
  'sound.state.unsupported': 'audio unavailable',
  'sound.state.muted': 'off',
  'sound.state.blocked': 'blocked by the browser',
  'sound.state.ready': 'on, nothing playing',
  'sound.state.playing': 'playing',
  // ---------------------------------------------------------------------------
  // The shared stellar description (js/stellar/, the inspector)
  // ---------------------------------------------------------------------------
  'inspector.estimated': '(estimated)',
  'inspector.stat.phase': 'Evolutionary phase',
  'inspector.stat.age': 'Age',
  'inspector.star.describedFromMass':
    'A {type}-type star. Everything on this card except the mass was estimated from that mass on the assumption that the star is on the main sequence, because nothing has told the simulation otherwise.',
  'inspector.star.describedFromModel':
    'A {type}-type {class}. Its temperature and luminosity were supplied by a model or a catalog rather than guessed from its mass, and its radius follows from the two.',
  // The luminosity class words. Eager, unlike the phase names beside them in
  // the deferred catalog: every star's inspector card names its class, and
  // the first click of a session must not show a message id. A phase name is
  // only read for a star something has modeled, which cannot happen before
  // the deferred catalog has loaded.
  'stellar.class.supergiant': 'supergiant',
  'stellar.class.giant': 'giant',
  'stellar.class.subgiant': 'subgiant',
  'stellar.class.dwarf': 'main-sequence star',
  'stellar.class.degenerate': 'degenerate remnant',
  'stellar.class.unknown': 'star',

  // The update badge (eager: index.html carries it) and the offline signal.
  'update.ready': 'A new version is ready',
  'update.apply': 'Reload',
  'update.apply.hint':
    'Reload to finish updating. Your place in the investigation is kept.',
  'update.dismiss.label': 'Not now',
  'update.dismiss.hint': 'Keep the current version for now',
  'offline.ready': 'Gravitas can now be opened without a connection.',
  // The two sentences of the black hole conventions that a scene with holes needs
  // before anything is selected (js/bodyDraw.js); the rest are in ./en.bhConventions.js.
  'bhConv.lowTier':
    'Low quality tier: the star displacement around compact objects and the wave overlay are off, and the black hole disk is drawn plainly, to keep the frame rate',
  'bhConv.summary.short':
    'Black holes here are drawn with conventions: the horizon and disk are compressed in size, the bright side is a bounded model, and colors, jets and the star displacement are illustration. Nothing relativistic is shown. Select a black hole for the full list',
};
