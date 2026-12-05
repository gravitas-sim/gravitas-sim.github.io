// =============================================================================
// Opening an assignment link
// -----------------------------------------------------------------------------
// The eager half of the feature: a check on the fragment at boot, and the
// import that happens only when there is one. Instructors build assignments
// rarely and students open them once, so neither the builder nor the codec
// belongs in everybody's start-up bundle.
// =============================================================================

import { hasMessage, t } from '../i18n/index.js';
import { retiredTo } from '../data/retiredInvestigations.js';

/**
 * Open whatever assignment the address bar names.
 *
 * Never throws: this runs at boot, and a mangled link must leave a working
 * application behind rather than a blank one. Every refusal is named and shown.
 *
 * @returns {Promise<boolean>} Whether an assignment was opened
 */
export async function openAssignmentFromUrl() {
  // js/investigations.js directly, which is safe because the only caller -
  // watchForAssignments() in js/investigationsLoader.js - has already awaited
  // ensureInvestigations(). Going back through the loader here instead would
  // put the two modules in a cycle for no benefit.
  const [{ readAssignmentLink }, investigations, notify, registry] =
    await Promise.all([
      import('./assignmentLink.js'),
      import('../investigations.js'),
      import('../notify.js'),
      import('../data/investigations/registry.js'),
      // These strings are not in the start-up catalog, and every refusal
      // below is one of them.
      import('../i18n/deferredMessages.js').then(m =>
        m.ensureDeferredMessages().catch(() => {})
      ),
    ]);
  const { openInvestigation } = investigations;
  const { toast } = notify;

  // A refusal says why, who can mend it and the one way on (./linkNotice.js).
  // A reason that is not one of the catalog's codes is a link that did not
  // decode, whatever the decoder said.
  const refuse = (reason, detail, lesson) => {
    // hasMessage asks the catalog without logging a missing id, which t() does.
    const code = hasMessage(`assign.error.${reason}`) ? reason : 'corrupt';
    notify.refuseLink({
      why: t(`assign.error.${code}`, detail || {}),
      who: ['corrupt', 'newerVersion', 'tooLarge'].includes(code)
        ? 'you'
        : 'sender',
      // Alone only for an investigation that exists and can be read.
      lesson:
        code !== 'noLesson' && registry.investigationIds().includes(lesson)
          ? lesson
          : null,
      reload: code === 'newerVersion',
    });
    return false;
  };

  const read = await readAssignmentLink(location.hash);
  if (!read.ok) return refuse(read.reason, read.detail, read.lesson);

  const opened = await openInvestigation(read.assignment.l, {
    assignment: read.assignment,
    link: location.hash,
  });
  // openInvestigation returns a refusal only when it cannot proceed; a normal
  // open returns nothing at all.
  if (opened && opened.ok === false)
    return refuse(opened.reason, null, read.assignment.l);

  // A lesson revised since the assignment was set. Said out loud, because the
  // student is about to see fewer steps than their classmate, or a question
  // that opens blank when they know they answered it.
  const binding = investigations.activeAssignmentBinding();
  if (binding?.missing)
    toast(t('assign.notice.missing', { n: binding.missing }));
  if (binding?.changed)
    toast(t('assign.notice.changed', { n: binding.changed }));
  // And the package the lesson comes from, when it has moved on since the
  // link was made, or when the link predates pinning (./assignment.js).
  const [{ packageBinding }, { lessonProvider }] = await Promise.all([
    import('./pinning.js'),
    import('./provider.js'),
  ]);
  const pin = packageBinding(
    read.assignment,
    lessonProvider(read.assignment.l)
  );
  if (['unpinned', 'major', 'moved'].includes(pin.status))
    toast(
      t(`assign.notice.${pin.status}`, {
        pinned: pin.pinned ? `${pin.pinned.id} ${pin.pinned.version}` : '',
        current: pin.current ? `${pin.current.id} ${pin.current.version}` : '',
      })
    );
  // The instructor's own words and what the lesson changed under the link, on
  // the open panel (Prompt 175). Loaded only when there is something to show.
  const a = read.assignment;
  if (
    a.x ||
    a.u ||
    document.getElementById('adaptReport') ||
    document.getElementById('adaptDue') ||
    binding?.missing ||
    binding?.changed ||
    retiredTo(a.l) ||
    ['major', 'moved'].includes(pin.status)
  )
    import('./adapted.js')
      .then(m =>
        m.showAdapted({
          assignment: a,
          active: investigations.activeAssignment,
          binding: investigations.activeAssignmentBinding,
        })
      )
      .catch(() => {});
  return true;
}
