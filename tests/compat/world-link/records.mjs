// One spec for what a world link made now means to the readers of 2.0.0, 3.0
// and this build: a new version 2 link (the settings as built in `k`, the time
// in `x.clock`, a pinned world) and a version 3 link (a world at revision 2 of
// its scenario, with the same `k`). `make` runs in the current tree; `read` runs
// in any tree and says what that reader rebuilds: its row for the revision it
// reads, then `d`, then `a`, and the bodies and the clock the link carries. A
// reader that does not know `k` ignores it, so what it rebuilds is what it
// rebuilt before `k` was written.
const ID = 'pulsar-system';
const BODIES = [
  { type: 'StarObject', pos: { x: -10, y: 0 }, vel: { x: 0, y: 1 }, mass: 80 },
  { type: 'StarObject', pos: { x: 10, y: 0 }, vel: { x: 0, y: -1 }, mass: 80 },
  { type: 'Planet', pos: { x: 50, y: 0 }, vel: { x: 0, y: 2 }, mass: 0.1 },
];

/** Register revision 2 of the fixture scenario in a tree that has a registry. */
async function register(load) {
  const sh = await load('js/shareState.js');
  const sc = await load('js/scenarios.js');
  if (!sh.SCENARIO_REVISIONS) return false;
  sh.SCENARIO_REVISIONS[ID] = {
    revision: 2,
    rows: { 2: { ...sc.SCENARIO_PRESETS[ID], num_asteroids: 20 } },
    earlier: { 1: 'retained' },
  };
  return true;
}

export default {
  async make(load) {
    await register(load);
    const sh = await load('js/shareState.js');
    const app = await load('js/appState.js');
    const { withExtras } = await load('js/experiments/canonicalState.js');
    const D = app.DEFAULT_SETTINGS;
    const seed = 77;
    const make = async (revision, pinned) => {
      const world = {
        ...sh.pristineSettingsFor(ID, D, revision),
        sim_speed: 9,
      };
      const payload = sh.buildPayload({
        scenario: ID,
        seed,
        settings: world,
        generationSettings: world,
        DEFAULT_SETTINGS: D,
        bodies: pinned ? BODIES : undefined,
        revision,
        pinSettings: true,
        paused: pinned,
        extras: pinned
          ? withExtras({}, { clock: 37.5, frame: { mode: 'barycenter' } }).x
          : undefined,
      });
      const expected = { ...world };
      delete expected.preset_scenario;
      delete expected.quality_tier;
      return {
        fragment: await sh.encodePayload(payload),
        expected: { settings: expected, bodies: pinned ? BODIES : null },
      };
    };
    return {
      seeded: await make(1, false),
      pinned: await make(1, true),
      revised: await make(2, true),
    };
  },

  /** {what, doc}: what the reader of this tree says of one link. */
  async read(load, { doc }) {
    await register(load);
    try {
      const sh = await load('js/shareState.js');
      const app = await load('js/appState.js');
      const p = await sh.decodePayload(doc.fragment);
      const revision = sh.resolveRevision
        ? sh.resolveRevision(p, 'link').revision
        : undefined;
      const settings = {
        ...sh.pristineSettingsFor(p.s, app.DEFAULT_SETTINGS, revision),
        ...(p.d || {}),
        ...(p.a || {}),
      };
      delete settings.preset_scenario;
      delete settings.quality_tier;
      return {
        accepted: true,
        value: {
          settings,
          bodies: p.b ?? null,
          clock: p.x?.clock ?? 0,
          paused: p.p === 1,
          kept: Boolean(p.k),
        },
      };
    } catch (e) {
      return { accepted: false, problems: [String(e.message ?? e)] };
    }
  },
};
