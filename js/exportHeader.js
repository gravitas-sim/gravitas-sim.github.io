// =============================================================================
// The header block of an Export Data file
// -----------------------------------------------------------------------------
// A file written for analysis outlives the page that made it, and a table of
// positions that does not say which scenario, which seed, which settings and
// which clock it came from cannot be checked by anyone who did not make it.
// The block says: the scenario, the seed, the settings that differ from the
// scenario's own, the units, where the clock starts, how the rows were sampled
// and which build wrote it.
//
// Lines that begin with `#`, ahead of the table, and nothing else is added:
// the rows and the column names are exactly what they were, so a reader that
// skips comment lines (pandas `comment='#'`, numpy's loadtxt, R's
// `comment.char`, a spreadsheet's import) is unaffected, and the first line of
// the file says so. A reader that takes the file's first line as its column
// names must skip these lines first; the builders keep returning the table on
// its own (`csv`) and the block beside it (`header`) so a reader inside the
// application (the table the Export dialog shows) never meets them.
// =============================================================================

import {
  SETTINGS,
  DEFAULT_SETTINGS,
  current_scenario_name,
  optionalCommand,
} from './appState.js';
import { getWorldSeed, formatSeed } from './rng.js';
import { timeUnitSeconds } from './units.js';

/** Settings that are the reader's or the machine's, not the scenario's. */
const NOT_THE_SCENARIO = new Set([
  'preset_scenario',
  'quality_tier',
  'drawing_style',
  'target_fps',
  'adaptive_detail',
  'sim_speed',
]);

/** The longest value a header line writes, so one setting cannot make a page of it. */
const LINE_MAX = 160;

const one = v =>
  String(v)
    .replace(/[\r\n]+/g, ' ')
    .slice(0, LINE_MAX);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/**
 * The settings now in force that differ from what the scenario sets (or, for
 * a world with no scenario, from the defaults).
 * @param {object} settings - The live settings
 * @param {?string} scenario - The scenario's id, or null
 * @returns {{against: string, rows: Array<{key: string, value: *, was: *}>}} The differences
 */
export function settingsThatDiffer(settings, scenario) {
  let base = JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
  let against = 'defaults';
  if (scenario) {
    try {
      // The scenario's own settings, from the world (js/world.js registers
      // this), which imports the scenarios: this file does not, so a file
      // fetched by Export Data does not split them off from the start-up code.
      const preset = optionalCommand('presetSettingsFor', () => null)(scenario);
      if (!preset) throw new Error('no scenario table');
      base = preset;
      against = `the ${scenario} scenario`;
    } catch {
      against = 'defaults (the scenario could not be applied)';
    }
  }
  const rows = [];
  for (const key of Object.keys(settings).sort()) {
    if (NOT_THE_SCENARIO.has(key) || key.startsWith('_')) continue;
    if (!same(settings[key], base[key]))
      rows.push({ key, value: settings[key], was: base[key] });
  }
  return { against, rows };
}

/**
 * The facts of the live world a header states.
 * @param {object} [extra] - clockOrigin (days) and sampling (words) from the builder
 * @returns {object} The facts
 */
export function liveFacts(extra = {}) {
  const scenario =
    current_scenario_name && current_scenario_name !== 'None'
      ? current_scenario_name
      : null;
  const doc = typeof document === 'undefined' ? null : document;
  return {
    scenario,
    seed: formatSeed(getWorldSeed()),
    differs: settingsThatDiffer(SETTINGS, scenario),
    timeUnitSeconds: timeUnitSeconds(),
    version:
      doc?.documentElement?.dataset?.build ||
      doc?.querySelector('meta[name="gravitas-build"]')?.content ||
      'dev',
    ...extra,
  };
}

/**
 * The block, as text: comment lines ending in a newline.
 * @param {object} facts - From liveFacts()
 * @returns {string} The block
 */
export function headerBlock(facts) {
  const lines = [
    'gravitas export: trajectories',
    "lines that begin with '#' are this header; read the table with comment='#' (pandas) or skip them",
    `scenario: ${facts.scenario ?? 'none (a world built by hand, from a link, or from a file)'}`,
    `seed: ${facts.seed}`,
  ];
  const { against, rows } = facts.differs;
  lines.push(
    `settings that differ from ${against}: ${rows.length ? rows.length : 'none'}`
  );
  for (const r of rows.slice(0, 40))
    lines.push(
      `  ${r.key} = ${one(JSON.stringify(r.value))} (was ${one(JSON.stringify(r.was))})`
    );
  if (rows.length > 40) lines.push(`  ... and ${rows.length - 40} more`);
  lines.push(
    'units: t_days in days, x_au and y_au in AU, vx_kms, vy_kms and speed_kms in km/s, mass_msun in solar masses, r_au in AU, theta_deg in degrees, energies in joules (as the column names say)',
    `clock: ${facts.clockOrigin ?? 'the simulated clock in days; it is 0 when the world is built or restarted'}`,
    `sampling: ${facts.sampling ?? 'one row per body per recorded frame'}`,
    `simulation time unit: ${facts.timeUnitSeconds} s`,
    `gravitas build: ${facts.version}`
  );
  return `${lines.map(l => `# ${l}`).join('\n')}\n`;
}
