// =============================================================================
// How tools/inference-validate.mjs reports a fit's structured warnings
// -----------------------------------------------------------------------------
// js/inference/infer.js emits each warning as an object: a `code`, and for
// the parameter warnings the parameters involved (`degenerate` carries the
// pair and their correlation; `notConstrained` the list of parameters). The
// validator's JSON keeps `warnings` as the plain code strings, as before, and
// adds `warningDetails` beside it with what the warning carried. The text
// report then names the parameters instead of repeating the code.
// =============================================================================

// Warning codes that exist to name parameters; one without any is said so.
const PARAMETER_CODES = new Set(['degenerate', 'notConstrained']);
// Codes infer.js emits that carry no parameter by design.
const PLAIN_CODES = new Set([
  'singular',
  'unweighted',
  'scaled',
  'correlatedNoise',
]);

const names = p =>
  Array.isArray(p)
    ? p.map(String)
    : typeof p === 'string' && p
      ? p.split(',').map(s => s.trim())
      : [];

/** Additive JSON detail for one warning: the code and what it carried. */
export function warningDetail(w) {
  const code = typeof w?.code === 'string' ? w.code : null;
  const detail = { code };
  const params = names(w?.parameters);
  if (params.length) detail.parameters = params;
  if (Number.isFinite(w?.correlation)) detail.correlation = w.correlation;
  return detail;
}

/** The text-report label for one detail, with the model's own parameter labels. */
export function warningLabel(detail, model) {
  const label = n => model?.parameters?.find(p => p.name === n)?.label ?? n;
  const { code, parameters, correlation } = detail;
  if (!code) return 'unrecognised warning (no code, no parameter detail)';
  if (parameters?.length) {
    const r = Number.isFinite(correlation)
      ? `: r = ${correlation.toFixed(3)}`
      : '';
    return `${code} (${parameters.map(label).join(', ')}${r})`;
  }
  if (PARAMETER_CODES.has(code) || !PLAIN_CODES.has(code))
    return `${code} (no parameter detail)`;
  return code;
}
