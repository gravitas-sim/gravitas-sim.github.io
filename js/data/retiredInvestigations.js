// =============================================================================
// Investigation ids that were retired into another lesson
// -----------------------------------------------------------------------------
// `{ old-id: { to, release } }`: the lesson `to` took the place of `old-id` in
// `release`. The record is what every reader of a lesson id asks before it
// gives up on one: the lesson route and the loader (which answer an old id as
// the lesson it moved into), the saved progress, an assignment link and a
// course pin that name it, a report or backup made under it, and the Library
// entry and teaching page that stay for the period.
//
// Sequence ids move through js/data/sequenceAliases.js and never through here.
// An id is added only by the consolidation gate (docs/consolidation-gate.md),
// with the steps it had written into the `retired` map of the lesson it moved
// into, so the answers under its step ids read as "answered in an earlier
// version". The words for each id (its title and the line the Library shows)
// are in ./retiredInvestigationWords.js, which only a tool or a page that says
// them loads. tests/retiredInvestigation.test.js holds a test for each reader.
// =============================================================================

export const RETIRED_INVESTIGATIONS = {
  // Maintainer decision, 2026-11-28 (the consolidation gate, group c): its steps
  // are in the `retired` map of Two Clusters, Two Ages.
  'populations-i-and-ii': { to: 'two-clusters-two-ages', release: '3.1' },
  // The consolidation gate, groups a, b and d: the steps of each are in the
  // `retired` map of the lesson it moved into.
  'reading-the-hr-diagram': { to: 'two-clusters-two-ages', release: '3.1' },
  'a-stars-life-in-numbers': { to: 'lives-of-stars', release: '3.1' },
  'spectra-tell-temperature-and-gravity': {
    to: 'a-universe-of-stars',
    release: '3.1',
  },
};

/** @returns {?{to: string, release: string}} Where a retired id went, or null */
export const retiredTo = id =>
  Object.hasOwn(RETIRED_INVESTIGATIONS, id) ? RETIRED_INVESTIGATIONS[id] : null;

/** @returns {string[]} The retired ids that moved into this lesson */
export const movedInto = id =>
  Object.keys(RETIRED_INVESTIGATIONS).filter(
    old => RETIRED_INVESTIGATIONS[old].to === id
  );
