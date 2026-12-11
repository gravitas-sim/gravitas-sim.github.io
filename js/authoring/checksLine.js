// The one line above a builder's workspace that says how the file's checks
// stand and links to the checks panel (below 901 px the aside stacks under the
// workspace, so the panel is a scroll away). It holds no text of its own: it
// copies the heading and the summary the page already writes, so both languages
// and every state come from the page's own strings.
// The state is pass, fail or pending. A result writes the list and then the
// summary, so a summary written with no list since the last one is a check
// under way, and pending; one observer reads both in the order they changed.
const mount = line => {
  const prefix = line.dataset.checksLine;
  const link = line.querySelector('a');
  const head = document.getElementById(`${prefix}-checks-h`);
  const sum = document.getElementById(`${prefix}-checks-summary`);
  const list = document.getElementById(`${prefix}-checks`);
  if (!link || !head || !sum) return;
  // This script may load after the first check began: summary set, list empty.
  let running =
    Boolean(sum.textContent.trim()) && !(list && list.children.length);
  let listed = false;
  const sync = () => {
    const text = sum.textContent.trim();
    link.textContent = text
      ? `${head.textContent.trim()}: ${text}`
      : head.textContent.trim();
    const bad = list && list.querySelector('[data-level="error"]');
    line.dataset.state = !text || running ? 'pending' : bad ? 'fail' : 'pass';
  };
  const opts = { childList: true, characterData: true, subtree: true };
  const ordered = new MutationObserver(records => {
    for (const r of records) {
      if (list && list.contains(r.target)) listed = true;
      else if (sum.contains(r.target)) {
        running = !listed;
        listed = false;
      }
    }
    sync();
  });
  ordered.observe(sum, opts);
  if (list) ordered.observe(list, opts);
  new MutationObserver(sync).observe(head, opts);
  sync();
};
document.querySelectorAll('[data-checks-line]').forEach(mount);
