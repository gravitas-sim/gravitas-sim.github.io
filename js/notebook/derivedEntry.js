// =============================================================================
// A derived quantity, kept as a notebook entry
// -----------------------------------------------------------------------------
// A student's formula over numbers already in the notebook (js/formula/): "the
// period squared over the semi-major axis cubed, from the two I measured". The
// entry is an envelope (js/formula/evidence.js) that records the formula, the
// entries and quantities it read with a digest of each, and the propagation
// rule, and is kept like a fit's: its source digest names what it was made of.
//
// A quantity with no unit recorded has none stated, and the formula language
// refuses to check what has none (a unit is never guessed); one whose envelope
// gave an interval for its uncertainty is refused rather than treated as a
// standard deviation.
//
// Pure apart from the hash. A lazy module, with the panel that uses it.
// =============================================================================

import { evaluate } from '../formula/engine.js';
import { FormulaError } from '../formula/parse.js';
import { checkCorrelations, derivationEnvelope } from '../formula/evidence.js';
import { artifactEntry } from './artifactEntry.js';
import { SOURCE } from './entry.js';

/**
 * The quantities of the notebook a formula may name, as q1, q2, ... in notebook
 * order.
 * @param {Array<object>} entries - The notebook
 * @returns {Array<{name: string, entry: object, label: string, value: number,
 *   unit: string|null, sigma: number|null, kind: string}>}
 */
export function namedQuantities(entries) {
  const out = [];
  for (const entry of entries) {
    const env = entry.snapshot?.artifact?.quantities ?? [];
    (entry.snapshot?.quantities ?? []).forEach((q, i) => {
      if (!Number.isFinite(q.value)) return;
      out.push({
        name: `q${out.length + 1}`,
        entry,
        index: i,
        label: q.label,
        value: q.value,
        unit: q.unit ? q.unit : null,
        sigma: Number.isFinite(q.uncertainty) ? q.uncertainty : null,
        kind:
          env[i]?.uncertainty?.kind ??
          (Number.isFinite(q.uncertainty) ? 'sigma' : 'none'),
        envId: env[i]?.id,
        correlatedWith: env[i]?.correlatedWith ?? [],
      });
    });
  }
  return out;
}

const REFUSED_KINDS = [
  'interval',
  'limit',
  'not-constrained',
  'failed',
  'model-limited',
];

/**
 * The uncertainty state a formula input is given: the envelope's own kind where
 * the formula refuses it (an upper limit is not an exact value), else sigma or
 * none by whether a standard deviation is stated.
 * @param {{kind?: string, sigma: ?number}} q - From namedQuantities()
 * @returns {string}
 */
export function uncertaintyStateOf(q) {
  if (REFUSED_KINDS.includes(q.kind)) return q.kind;
  return q.sigma === null ? 'none' : 'sigma';
}

/**
 * The coefficients between the named quantities that their envelopes state
 * (`correlatedWith`, by quantity id within one envelope), by name, for the
 * formula engine. Two quantities of different entries are never correlated by
 * this: nothing says they share data.
 * @param {Array<object>} quantities - From namedQuantities()
 * @returns {Array<{a: string, b: string, rho: number}>}
 */
export function correlationsOf(quantities) {
  const out = [];
  const seen = new Set();
  // Either side may state the coefficient (envelopes are written one-sided),
  // and the order is the notebook's, not the names' (q10 sorts before q9).
  quantities.forEach((q, i) => {
    for (const c of q.correlatedWith ?? []) {
      const j = quantities.findIndex(
        x => x.entry === q.entry && x.envId === c.id
      );
      if (j < 0 || j === i) continue;
      const [lo, hi] = i < j ? [i, j] : [j, i];
      const key = `${lo}|${hi}`;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({ a: quantities[lo].name, b: quantities[hi].name, rho: c.rho });
    }
  });
  return out;
}

/**
 * @param {object} a
 * @param {string} a.formula - Over the names namedQuantities() gives
 * @param {string} a.title - What the new quantity is called
 * @param {string} [a.locale] - 'en' or 'es'
 * @param {Array<object>} a.quantities - From namedQuantities()
 * @param {?object} [a.context] - Where it was made (entry.js)
 * @returns {Promise<object>} A notebook entry
 * @throws {FormulaError} When the formula is refused
 */
export async function derivedEntry({
  formula,
  title,
  locale = 'en',
  quantities,
  context = null,
}) {
  // The engine refuses the other states by name; a model's own error floor is
  // refused here, in its own words.
  const floored = quantities.find(q => q.kind === 'model-limited');
  if (floored) throw new FormulaError('modelLimited', { name: floored.name });
  const inputs = {};
  for (const q of quantities)
    inputs[q.name] = {
      value: q.value,
      unit: q.unit,
      sigma: q.sigma,
      uncertainty: uncertaintyStateOf(q),
    };
  const correlations = correlationsOf(quantities);
  const result = evaluate(formula, inputs, { locale, correlations });
  checkCorrelations(correlations, result.info.inputs);
  const envelope = await derivationEnvelope({
    id: `derived:${title}`,
    formula,
    locale,
    result,
    correlations,
    inputs: quantities.map(q => ({
      name: q.name,
      id: `${q.entry.id}#${q.index}`,
      value: q.value,
      unit: q.unit,
      sigma: q.sigma,
      digest: q.entry.snapshot?.artifact?.source?.digest,
    })),
  });
  return artifactEntry({
    source: SOURCE.DERIVED_QUANTITY,
    envelope,
    title,
    labels: { quantity: () => title, note: () => formula },
    ...(context ? { context } : {}),
  });
}
