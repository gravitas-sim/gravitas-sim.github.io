import { readFileSync } from 'node:fs';

const read = p => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

describe('studio element ids', () => {
  it('defines no id twice, counting the ids the page script creates', () => {
    const html = read('studio/index.html');
    const ids = [...html.matchAll(/\sid="([^"$]+)"/g)].map(m => m[1]);
    const script = read('js/studioPage.js');
    // The starting-panels fieldset is built in the script, not the page.
    expect(script).toContain("'st-open-panels'");
    ids.push('st-open-panels', 'st-tools');
    const seen = new Set();
    const dupes = ids.filter(id => seen.has(id) || !seen.add(id));
    expect(dupes).toEqual([]);
  });

  it('sends open.* validation errors to the panels, not the toolbar button', () => {
    expect(read('js/studioPage.js')).toContain("return 'st-open-panels'");
  });
});

describe('shell target size rule', () => {
  it('gives the brand and footer links a 24 px minimum height', () => {
    const css = read('css/shell.css');
    const at = css.indexOf('.gs-brand,\n.gs-foot a {');
    expect(at).toBeGreaterThan(-1);
    expect(css.slice(at, css.indexOf('}', at))).toMatch(/min-height:\s*24px/);
  });
});
