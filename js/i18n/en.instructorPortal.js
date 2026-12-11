// =============================================================================
// The unlocked instructor view, in English
// -----------------------------------------------------------------------------
// Its own catalog because it is its own page: /instructors/ is a separate
// bundle that almost nobody opens, and the words the script draws after the
// passphrase have no business in the application's start-up or deferred
// catalogs. js/instructorPortalText.js reads this and ./es.instructorPortal.js
// and nothing else.
//
// Only what the script itself builds is here. The page's static text is an
// English span and a Spanish span in instructors/index.html. What the bundle
// and the data carry stays as they are: a document's own name, an
// investigation's title, topic and difficulty (js/data/instructorContent.js has
// no Spanish yet), the activity scenario ids and the version stamp.
// =============================================================================

export const EN_INSTRUCTORPORTAL = {
  'ipo.doc.title': 'Instructor Resources | Gravitas',

  // The sign-in form
  'ipo.login.empty': 'Enter the instructor passphrase to continue.',
  'ipo.login.busy': 'Unlocking…',
  'ipo.login.network':
    'The materials could not be downloaded. Check your connection and try again.',
  'ipo.login.wrong':
    'That passphrase did not unlock the materials. Check for stray spaces, then try again.',

  // The polite status line
  'ipo.status.downloaded': '{name} downloaded.',
  'ipo.status.preparing': 'Preparing {n} documents…',
  'ipo.status.zipDone': 'All {n} documents downloaded as a ZIP.',
  'ipo.version':
    'Materials updated {version} — {n} documents, generated {generated}',

  // General resources
  'ipo.gen.download': 'Download {name} (PDF)',
  'ipo.gen.adopters.name': 'Adopter’s Guide',
  'ipo.gen.adopters.text':
    'What Gravitas is, who it is for, how to assign it, what is graded automatically, technical requirements and accessibility.',
  'ipo.gen.curriculum.name': 'Curriculum Map',
  'ipo.gen.curriculum.text':
    'Every investigation side by side: topic, timing, difficulty, where it fits in a course, prerequisites and objectives.',
  'ipo.gen.exoplanet.name': 'Exoplanet Observatory Instructor Guide',
  'ipo.gen.exoplanet.text':
    'The five guided investigations with real TESS light curves in /observatory/: curriculum map, data and licenses, teaching notes and a hand-out sheet for each investigation.',
  'ipo.gen.exoplanetKey.name': 'Exoplanet Observatory Answer Key',
  'ipo.gen.exoplanetKey.text':
    'Every step of the five investigations, answered from a reference run on the same data.',
  'ipo.gen.populations.name': 'Stars and Their Populations Instructor Guide',
  'ipo.gen.populations.text':
    'The five guided investigations with real SDSS, SEGUE and TESS data and MIST models in /observatory/: curriculum map, data and licenses, teaching notes and a hand-out sheet for each investigation.',
  'ipo.gen.populationsKey.name': 'Stars and Their Populations Answer Key',
  'ipo.gen.populationsKey.text':
    'Every step of the five investigations, answered from a reference run on the same data.',
  'ipo.teaching.name': 'Teaching with Gravitas',
  'ipo.teaching.text':
    'The instructional cycle, six demonstrations you can run in the page, and five course-use patterns. Public and translated: this is the page to send a colleague, a department or a curriculum committee.',
  'ipo.teaching.open': 'Open the showcase page',
  'ipo.model.name': 'Gravitas Model & Limitations',
  'ipo.model.text':
    'What the simulation calculates, what it approximates and what it visualizes. Public: link it to students or colleagues freely.',
  'ipo.model.open': 'Read the model page',
  'ipo.zip.name': 'Everything, in one archive',
  'ipo.zip.text':
    'All {n} documents as a ZIP, with each investigation’s instructor guide and answer key in its own folder.',
  'ipo.zip.button': 'Download all instructor materials (ZIP)',

  // Classroom activities
  'ipo.act.count': '{n} activities, {docs} documents',
  'ipo.act.kind': 'Classroom activity',
  'ipo.act.formats.one': '1 format',
  'ipo.act.formats.many': '{n} formats',
  'ipo.act.built': 'Built from {lesson}',
  'ipo.act.noScenario': 'No fixed scenario',
  'ipo.act.guide': 'Instructor Guide, all formats (PDF)',
  'ipo.fmt.minutes': '~{n} min (estimate)',
  'ipo.fmt.worksheet': 'Student Worksheet (PDF)',
  'ipo.fmt.none': 'No worksheet: this format is projected and answered aloud.',
  'ipo.fmt.key': 'Answer Key (PDF)',
  'ipo.fmt.keyEs': 'Answer Key (es) (PDF)',
  'ipo.fmt.open': 'Open {name} in Gravitas',

  // Investigation materials
  'ipo.inv.countAll': '{n} investigations, {docs} documents',
  'ipo.inv.countSome': '{shown} of {n} shown',
  'ipo.inv.guide': 'Instructor Guide (PDF)',
  'ipo.inv.key': 'Answer Key (PDF)',
  'ipo.inv.notes': 'Spanish structured notes, generated (PDF)',
  'ipo.inv.more': 'More documents: Spanish, and a key for each depth ({n})',
  'ipo.inv.percentEs': '{pct}% in Spanish',
  'ipo.inv.suffixEs': '(es)',
  'ipo.inv.stamp': 'Generated {generated}',
  'ipo.inv.stampVersion':
    'Generated {generated}, investigation version {version}',
  'ipo.inv.open': 'Open the investigation',
  'ipo.inv.adopt': 'Adoption page',
  'ipo.steps.one': '1 step',
  'ipo.steps.many': '{n} steps',

  // The search and the filters
  'ipo.search.placeholder': 'Title, topic or subject',
  'ipo.filter.label': 'Filter investigations',
  'ipo.filter.all': 'All ({n})',
  'ipo.filter.short': '45 min or less ({n})',
  'ipo.filter.long': 'Over 45 min ({n})',
  'ipo.filter.topic': 'Topic',
  'ipo.filter.anyTopic': 'Any topic ({n})',
};
