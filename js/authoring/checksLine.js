// The one line above a builder's workspace that says how the file's checks
// stand and links to the checks panel (below 901 px the aside stacks under the
// workspace, so the panel is a scroll away). It holds no text of its own: it
// copies the heading and the summary the page already writes, so both languages
// and every state come from the page's own strings. The three builder pages
// all import js/studio/model.js, which pulls this in, so it is bundled with
// each page's entry without a line added to the page modules.
const mount = line => {
  const prefix = line.dataset.checksLine;
  const link = line.querySelector('a');
  const head = document.getElementById(`${prefix}-checks-h`);
  const sum = document.getElementById(`${prefix}-checks-summary`);
  const list = document.getElementById(`${prefix}-checks`);
  if (!link || !head || !sum) return;
  const sync = () => {
    const text = sum.textContent.trim();
    link.textContent = text
      ? `${head.textContent.trim()}: ${text}`
      : head.textContent.trim();
    const bad = list && list.querySelector('[data-level="error"]');
    line.dataset.state = !text ? 'pending' : bad ? 'fail' : 'pass';
  };
  const opts = { childList: true, characterData: true, subtree: true };
  for (const n of [head, sum, list])
    if (n) new MutationObserver(sync).observe(n, opts);
  sync();
};
if (typeof document !== 'undefined')
  document.querySelectorAll('[data-checks-line]').forEach(mount);
