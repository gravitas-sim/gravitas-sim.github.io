// =============================================================================
// The instructor submission review page, in English
// -----------------------------------------------------------------------------
// Its own catalog because it is its own page: /instructors/submissions/ is a
// separate bundle that almost nobody opens, and its strings have no business in
// the application's start-up or deferred catalogs. js/submission/i18n.js reads
// this and ./es.submissions.js and nothing else.
// =============================================================================

export const EN_SUBMISSIONS = {
  'sub.doc.title': 'Submission review | Gravitas',
  'sub.title': 'Submission review',
  'sub.intro':
    'Drop the lab reports your students handed in and this page will tell you which question the class got wrong. It reads the PDF itself, the JSON progress backup, or a token pasted out of the last page of a report. It also takes the activity file or course file you made, or a link to one, so the reports are grouped under the names you gave them.',
  'sub.privacy':
    'Nothing leaves your browser and nothing is saved. Close the tab and it is gone. What you read here can be downloaded as a spreadsheet, as JSON, or as a file for Canvas, Moodle or D2L Brightspace to import; there are no accounts and no connection to any of them.',
  'sub.drop.title': 'Drop reports, backups or tokens here',
  'sub.drop.picker':
    'Choose reports, backups, token files, or an activity or course file',
  'sub.paste.label': 'or paste one token, or an activity or course link',
  'sub.paste.go': 'Read this token',
  'sub.clear': 'Clear everything',
  'sub.count.none': 'nothing yet',
  'sub.count.one': '1 submission',
  'sub.count.many': '{n} submissions',
  'sub.rates.title': 'Per-question failure rate',
  'sub.rates.note':
    'Hardest first. “Marked” counts only the answers Gravitas can check itself; written answers are yours to read and are counted under “unmarkable” rather than as failures. An exact duplicate is counted once.',
  'sub.rates.empty': 'Drop reports, backups or tokens above.',
  'sub.col.question': 'Question',
  'sub.col.lesson': 'Investigation',
  'sub.col.wrong': 'Wrong',
  'sub.col.marked': 'Marked',
  'sub.col.rate': 'Failure rate',
  'sub.col.unmarkable': 'Unmarkable',
  'sub.read.title': 'Read',
  'sub.read.noName': '(no name)',
  'sub.read.duplicate': 'exact duplicate of #{n}',
  'sub.depth.core': 'Core depth',
  'sub.depth.quantitative': 'Quantitative depth',
  'sub.depth.advanced': 'Advanced depth',
  'sub.read.attempt': 'attempt {n} of {of}',
  'sub.read.help':
    'help taken: {hints} hint(s), worked answer shown at {shown} step(s)',
  'sub.earlier.summary': 'Answers to an earlier version of a step: {n}',
  'sub.earlier.note':
    'These steps were revised after this report was made. The answers are shown as given and are not marked against the question now asked.',
  'sub.earlier.release': 'revised in {r}',
  'sub.written.summary': 'Written answers: {n}',
  'sub.written.rubric': 'Marking note',
  'sub.refused.title': 'Not read',
  'sub.reason.empty': 'nothing to read',
  'sub.reason.unreadable': 'the browser could not read the file',
  'sub.reason.lessonLoad':
    'its investigation could not be loaded; check the connection and add it again',
  'sub.reason.wrongKind': 'not a Gravitas submission token',
  'sub.reason.newerVersion': 'made by a newer version of Gravitas',
  'sub.reason.tooLarge': 'larger than a submission can be',
  'sub.reason.corrupt': 'truncated or altered in transit',
  'sub.reason.mangled':
    'characters were changed in transit - a rich-text box turns "--" into a dash. Paste into a plain-text field, or drop the PDF instead.',
  'sub.reason.notAnObject': 'not a submission',
  'sub.reason.noVersion': 'no schema version',
  'sub.reason.noBackup': 'no answers inside',
  'sub.reason.noLesson': 'does not say which investigation',
  'sub.reason.noResponses': 'no answers inside',
  'sub.reason.noSteps': 'no step list to check against',
  'sub.reason.notABackup': 'not a Gravitas progress backup',
  'sub.reason.remix':
    'is an investigation written from scratch by an instructor, which this page names but cannot grade',
  'sub.reason.remixChanged':
    'is an instructor’s version of an investigation that has changed since, so its expected values may have: it is not graded',
  'sub.reason.unknownLesson': 'names an investigation this build does not have',
  'sub.reason.noTokenInPdf': 'no token in this PDF',
  'sub.reason.notJson': 'not JSON and not a token',
  'sub.paste.source': 'pasted token',
  'sub.reason.badAttempts': 'the attempt counts inside are malformed',
  'sub.reason.badPosition': 'the saved position inside is malformed',
  'sub.reason.badResponses': 'the answers inside are malformed',
  'sub.reason.badStartedAt': 'the start time inside is malformed',
  'sub.reason.badSteps': 'the step list inside is malformed',
  'sub.reason.badVisited': 'the list of visited steps is malformed',
  'sub.reason.noProgress': 'no answers inside',
  'sub.reason.tooNew': 'made by a newer version of Gravitas',
  'sub.reason.other': 'could not be read ({code})',
  'sub.export.title': 'Download the results',
  'sub.export.note':
    'The summary has one row per report; the question file has one row per question per report. Exact duplicates and repeated attempts are kept and marked, never merged or chosen between. Reports are grouped as attempts only by roster id: a typed name is not an identity, so without one nothing is grouped.',
  'sub.export.written': 'Include written answers (the students’ own words)',
  'sub.export.writtenNote':
    'Off by default. Numbers and chosen options are always included, because they are what each verdict was reached from.',
  'sub.export.summaryCsv': 'Summary (CSV)',
  'sub.export.questionsCsv': 'Question by question (CSV)',
  'sub.export.json': 'Everything (JSON)',
  'sub.export.empty': 'Read at least one report to download results.',
  'sub.export.done': 'Downloaded {file}.',
  'sub.export.failed': 'The file could not be made: {reason}',
  'sub.notice':
    'A submission token says what a student answered. It is not proof of who answered: it is computed in a browser, and anything a browser computes, whoever controls the browser can forge. What it saves you is typing.',
  'sub.reason.badEvidence': 'its evidence record is malformed',
  'sub.systems.title': 'Scenarios and experiments handed in',
  'sub.systems.note':
    'Attached by each student to their evidence. Open the link to see the same world. The scenario it was made from, the build and the engine fingerprint say what to compare it with; a thing too long for a link comes as a file.',
  'sub.systems.caption': 'Scenarios and experiments handed in by {name}',
  'sub.systems.none': 'none',
  'sub.systems.open': 'Open in the Sandbox',
  'sub.systems.file': 'handed in as a file',
  'sub.systems.kind.sc': 'scenario',
  'sub.systems.kind.ex': 'experiment',
  'sub.systems.col.name': 'Name',
  'sub.systems.col.kind': 'Kind',
  'sub.systems.col.seed': 'Seed',
  'sub.systems.col.from': 'Made from scenario',
  'sub.systems.col.build': 'Build',
  'sub.systems.col.engine': 'Engine',
  'sub.systems.col.digest': 'Digest',
  'sub.systems.col.open': 'Open',
  'sub.composed.title': 'Composed reports',
  'sub.composed.note':
    'A student can compose one report from entries of several investigations. A report states the digest of the composed report its author last made, and how many sections it has; the composed report itself is a file the student hands in, whose name ends in .composed-report.json. Add that file to read it here and to check it against the digest. A match says the file is the one the digest was made from; it does not say who made it.',
  'sub.composed.stated':
    '{name} states a composed report of {n} sections, digest {digest}. Its file has not been read here.',
  'sub.composed.matched':
    '{name} states a composed report of {n} sections, digest {digest}: the file {file} matches it.',
  'sub.composed.matchedBad':
    '{name} states digest {digest}; the file {file} claims that digest and does not hash to it.',
  'sub.composed.summary': '{file}: {title}, {n} sections, {state}',
  'sub.composed.state.verified': 'matches a report read here',
  'sub.composed.state.mismatch': 'does not match its own digest',
  'sub.composed.state.unclaimed': 'no report read here states it',
  'sub.composed.verified':
    'The file hashes to {digest}, the digest stated by {names}.',
  'sub.composed.mismatch':
    'The file says its digest is {digest}, and its contents do not hash to that: it was changed after it was made. Read it with that in mind.',
  'sub.composed.unclaimed':
    'The file hashes to {digest}. No report read here states that digest.',
  'sub.reason.composed.newer':
    'a composed report written by a newer version of Gravitas; reload this page and add it again',
  'sub.reason.composed.shape':
    'a composed report file that is damaged, or was edited into a shape this page cannot read',
  'sub.reason.composed.load':
    'a composed report, and the part of this page that reads one has not been downloaded yet; reload with a connection and add it again',
  'sub.reason.composed.format': 'not a composed report this page can read',
  'sub.reason.badComposed':
    'states a composed report in a form this page cannot read',
  'sub.evidence.title': 'Evidence behind the answers',
  'sub.evidence.note':
    'A version 2 report carries the table of measurements and results the student’s notebook held, and a digest of it. The check below recomputes the digest from the table in front of you. A match says the table is the one the digest was made from. It does not say who made it: anyone can build a token that agrees with itself.',
  'sub.evidence.summary': 'Evidence for {name}: {state}, {n} rows',
  'sub.evidence.state.none': 'none carried',
  'sub.evidence.state.verified': 'matches its digest',
  'sub.evidence.state.partial': 'cannot be fully checked',
  'sub.evidence.state.mismatch': 'DOES NOT MATCH its digest',
  'sub.evidence.none':
    'This report carries no evidence record. It was made before reports carried one, or the student had kept nothing.',
  'sub.evidence.verified':
    'The table matches the digest the token states ({digest}).',
  'sub.evidence.partial':
    'The token carries {n} of {total} rows, so its digest cannot be recomputed. The rows shown are as the token states them.',
  'sub.evidence.mismatch':
    'The table does not match the digest the token states ({digest}). The token was changed after the report was made, or was damaged on the way. Do not rely on these numbers.',
  'sub.evidence.col.envelope': 'Envelope',
  'sub.evidence.col.quantity': 'Quantity',
  'sub.evidence.col.value': 'Value',
  'sub.evidence.col.unit': 'Unit',
  'sub.evidence.col.uncertainty': 'Uncertainty',
  'sub.evidence.col.origin': 'Origin',
  'sub.evidence.col.source': 'Source',
  'sub.evidence.method.data': 'data',
  'sub.evidence.method.model': 'model',
  'sub.evidence.method.scaled': 'rescaled',
  'sub.evidence.method.profile': 'profile',
  'sub.evidence.method.propagated': 'propagated',
  'sub.evidence.method.stated': 'stated',
  'sub.evidence.method.exact': 'exact',
  'sub.evidence.unc.failed': 'no result',
  'sub.evidence.unc.notConstrained': 'not constrained',
  'sub.evidence.unc.limit.upper': 'upper limit',
  'sub.evidence.unc.limit.lower': 'lower limit',
  'sub.evidence.caption': 'Evidence table of {name}',
  'sub.evidence.mismatchNote': 'evidence does not match its digest',
  'sub.export.evidenceCsv': 'Evidence table (CSV)',
  'sub.evidence.origin.measured': 'measured',
  'sub.evidence.origin.derived': 'derived',
  'sub.evidence.origin.assumed': 'assumed',
  'sub.evidence.origin.fitted': 'fitted',
  'sub.evidence.origin.fixed': 'held fixed',
  'sub.evidence.origin.truth': 'simulation truth',
  'sub.evidence.origin.analytic': 'analytic',
  'sub.evidence.origin.synthetic': 'synthetic',
  'sub.ctx.title': 'Names taken from:',
  'sub.ctx.activity': 'Activity “{name}” ({n})',
  'sub.ctx.course': 'Course “{name}”: {n} activities',
  'sub.reason.ctx.notJson':
    'that is not a link to an activity or a course, and not a JSON file',
  'sub.reason.ctx.unknownKind': 'that is neither an activity nor a course',
  'sub.reason.ctx.badCourse': 'that course file has a problem',
  'sub.reason.ctx.tooLarge': 'larger than an activity or course can be',
  'sub.reason.ctx.corrupt': 'truncated or altered in transit',
  'sub.reason.ctx.wrongKind': 'not an activity or course link',
  'sub.reason.ctx.newerVersion': 'made by a newer version of Gravitas',
  'sub.act.title': 'By activity',
  'sub.act.note':
    'Reports are grouped by the activity code the link carried. Names and courses come from the activity or course you opened above; without one the code is shown. Mean points counts the answers Gravitas checked, not written answers.',
  'sub.act.none': 'Not set as an activity',
  'sub.act.col.activity': 'Activity',
  'sub.act.col.course': 'Course and unit',
  'sub.act.col.reports': 'Reports',
  'sub.act.col.students': 'Students',
  'sub.act.col.mean': 'Mean points',
  'sub.act.col.hardest': 'Hardest question',
  'sub.judge.title': 'Instructor judgment',
  'sub.judge.note':
    'Written answers are yours to read, not Gravitas’s to mark. Open them here, give each a mark and, if you like, a comment. Marks stay in this page and leave only in the marks file you save. They are labeled as entered by the instructor, and are added to a score only in the gradebook files below.',
  'sub.judge.open': 'Read the written answers and mark them',
  'sub.judge.close': 'Hide the written answers',
  'sub.judge.none': 'No report has a written answer to mark.',
  'sub.judge.summary': '{marked} of {n} written answers marked',
  'sub.judge.report': '{name} ({activity})',
  'sub.judge.mark': 'Mark (0 to {max})',
  'sub.judge.comment': 'Comment',
  'sub.judge.kind.completion': 'completion',
  'sub.judge.kind.correctness': 'correctness',
  'sub.judge.kind.reasoning': 'reasoning',
  'sub.judge.kind.uncertainty': 'uncertainty',
  'sub.judge.badMark': 'A mark must be a number from 0 to {max}.',
  'sub.judge.save': 'Save the marks file',
  'sub.judge.load': 'Open a marks file',
  'sub.judge.loaded': 'Read {read} marks from {file}; {skipped} not used.',
  'sub.judge.reason.notMarks': 'not a marks file',
  'sub.judge.reason.wrongSchema': 'a marks file of a different version',
  'sub.gb.title': 'Gradebook files',
  'sub.gb.note':
    'One score per student per activity, written for Canvas, Moodle or D2L Brightspace. Import one student first to check the file against your platform; the columns are listed in the instructor-flow document.',
  'sub.gb.identifier': 'Match students by',
  'sub.gb.identifier.roster': 'the roster id on the link',
  'sub.gb.identifier.name': 'the name typed in the report',
  'sub.gb.identifierNote':
    'A token shows which browser made the answers, not who typed them. Use the roster id when each student has a link of their own. Use the typed name when one class code covers everyone and you asked students to type their login or student number where the report asks for a name. Text is matched exactly.',
  'sub.gb.policy': 'When a student handed in more than once',
  'sub.gb.policy.latest': 'use the latest',
  'sub.gb.policy.best': 'use the best',
  'sub.gb.policy.first': 'use the first',
  'sub.gb.canvas': 'Canvas file (CSV)',
  'sub.gb.moodle': 'Moodle file (CSV)',
  'sub.gb.d2l': 'D2L Brightspace file (CSV)',
  'sub.gb.match': 'Match on',
  'sub.gb.scale': 'Score as',
  'sub.gb.scale.points': 'points',
  'sub.gb.scale.percent': 'a percentage',
  'sub.gb.d2lNote': 'Points only, as D2L takes them.',
  'sub.gb.summary':
    '{students} students, {activities} activities, {rows} scores.',
  'sub.gb.skipped':
    '{n} reports have no id to match on and are left out: {list}.',
  'sub.gb.autoName':
    'Matching by the name typed in the report, because one roster id ({id}) covers {n} different names and matching on it would merge them into one student. You can change this above.',
  'sub.gb.merged':
    'Warning: one roster id ({id}) covers {n} different names. Matching on the roster id merges them into one student with one score. Match by the typed name unless that is what you want.',
  'sub.gb.partial':
    '{n} written answers have no mark yet, so those scores are partial.',
  'sub.gb.possible.title': 'Points possible, for setting up the grade items',
  'sub.gb.possible.col': 'Points possible',
  'sub.gb.empty': 'Read at least one report to make a gradebook file.',
  'sub.gb.marks.title': 'Instructor marks',
  'sub.gb.marks.note':
    'Marks you enter on the written answers are saved only as this file, every row labeled as entered by the instructor. Open it again later to carry on.',
  'sub.gb.fb.auto':
    'Gravitas checked {checked} answers and {correct} were correct ({points} of {possible} points).',
  'sub.gb.fb.written':
    'Written answers marked by the instructor: {n}, {points} points (entered by the instructor, not checked by Gravitas).',
  'sub.gb.fb.awaiting':
    'Written answers still without a mark: {n}; this score is partial.',
  'sub.gb.fb.attempts': 'Attempt {used} of {n} counted.',
  'sub.gb.fb.comment': 'Instructor comment: {text}',
  'sub.gb.fb.changed': 'Some steps changed after this report was saved.',
  'sub.gb.fb.evidence': 'The evidence table did not match its digest.',
};
