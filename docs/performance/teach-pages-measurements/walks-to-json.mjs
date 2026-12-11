// Turns a Playwright JSON report of e2e/pageFamilyWalks.spec.js into walks.json:
// one entry for each test of the Teach pages, with its status and the
// annotations the walk recorded (Tab presses, where a target landed).
//
//   node node_modules/.bin/playwright test e2e/pageFamilyWalks.spec.js --project=chromium --trace off --reporter=json > report.json
//   node docs/performance/teach-pages-measurements/walks-to-json.mjs report.json > walks.json
import { readFileSync } from 'node:fs';

const report = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const out = [];
const visit = (suite, titles) => {
  const here = suite.title ? [...titles, suite.title] : titles;
  for (const spec of suite.specs ?? []) {
    const walk = here.at(-1);
    if (!/^the Teach pages by keyboard/.test(walk)) continue;
    const t = spec.tests[0];
    const r = t.results.at(-1);
    out.push({
      walk,
      test: spec.title,
      status: r.status,
      notes: (t.annotations ?? []).map(a => `${a.type}|${a.description}`),
    });
  }
  for (const s of suite.suites ?? []) visit(s, here);
};
for (const s of report.suites) visit(s, []);
process.stdout.write(`${JSON.stringify(out, null, 2)}\n`);
