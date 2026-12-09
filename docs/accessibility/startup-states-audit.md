# Startup states: reproducing the reported contrast, name and landmark findings

An independent automated scan of the built site reported colour-contrast and accessible-name violations on `/lab3d/` (the 3-D kernel diagnostics page) and `/studio/`, and landmark ("region") findings. A second scan, with axe-core 4.14.0 in Chromium 141 at 1280 by 900 on a production-CI build, found no violations on those two pages in four themes, and no region finding on the front page at the states it sampled. It also saw one early sample of the front page in which the brand link and the two selects in the shell had no accessible name, and a later sample in which they had one.

The raw output of the first scan (the nodes, the timing, the theme, the URL and the browser version) was not available to this work and could not be obtained. Nothing below reads it. The findings are reproduced from first principles, from the states a student's browser passes through, and each one is either reproduced with its state, selector and duration or reported as not reproduced, with the states that were sampled.

This page is the record. It changes no application code. It states its criteria first (the next section was committed before the full measurement was read), then what was run, then what was found.

## Criteria

These are fixed before the measurement is read and are not edited to fit it.

### What counts as a finding

A finding is a node that a rule reports in a state a browser reaches. Three rules are kept apart, because they are different kinds of claim:

| Rule | Kind of claim | What this page asks of it |
| --- | --- | --- |
| `color-contrast` | WCAG 2.1 success criterion 1.4.3, level AA | The ratio of the computed foreground to the composited background, against 4.5:1 for normal text and 3:1 for large text (at least 18 pt, or 14 pt bold). Axe's own threshold is the reported one. The recorded values are axe's `fgColor`, `bgColor`, `contrastRatio`, `fontSize`, `fontWeight` and `expectedContrastRatio`. |
| `link-name`, `select-name` | WCAG 4.1.2 Name, Role, Value, level A | A control that is exposed to assistive technology (not `display:none`, not `visibility:hidden`, not `aria-hidden`, not `inert`) and whose accessible name is empty. |
| `region` | An axe **best practice**, not a success criterion and not part of WCAG AA | Reported on its own line, never counted with the AA findings. |

### What makes a finding a barrier

An axe report is a measurement. It becomes a student-facing barrier only if all of these hold:

1. **It is reproduced.** The same node, the same rule, in a stated state, in more than one run.
2. **The node can be met by a student.** It is rendered (non-empty client rectangle, not clipped away) and, for a control, focusable by keyboard. A node that is `visibility:hidden` is not met.
3. **It persists.** It is present for at least one second, or in every sample from the point the page is settled. A state that lasts a few frames and resolves by itself is **transient**.
4. **It is not excused by the criterion's own exceptions.** WCAG 1.4.3 exempts incidental text (pure decoration, text that is not visible to anyone) and logotypes. Whether a node is meaningful or decorative is decided from what the markup carries and where else the same words are available, and is recorded.

A finding that fails condition 3 is reported as a transient with its measured duration. It is not turned into a barrier by being reproducible, and it is not dismissed for being short: the duration, who could meet it and what a screen reader would announce are all recorded.

### Settled

A page is settled when its splash (if any) is removed, `data-ready` is set where the page sets one, and no finite transition or animation is still running. This is the rule `e2e/accessibility.spec.js` uses (`waitForStableStyles`).

### States sampled

| Dimension | Values |
| --- | --- |
| Pages | `/`, `/lab3d/`, `/3d/?system=R3` (the 3-D lab; `/lab3d/` is the diagnostics page), `/studio/` |
| Build | the source tree, served unbuilt; a production-CI build (`npm run build:ci` in a scratch copy), served from `dist/` |
| Viewport | 1280 by 900 and 375 by 812 |
| Theme | midnight (the default), deep, observatory, daylight (storage key `gravitas_theme`) |
| Language | English and Spanish (storage key `gravitas_locale`) |
| Startup | a genuine first load (the splash); an internal navigation (the session token is set, the splash is skipped); reduced motion by the system's setting; reduced motion by the page's own setting (`gravitas_motion`) |
| Load | ordinary; a slowed network (400 ms latency, 1.6 Mbit/s down); a CPU slowed four times; the Spanish catalogue delayed by 3 s; the Spanish catalogue refused |
| Time | from navigation to at least 3.5 s on every page, and to 5.6 s on the front page, whose splash lasts about 3.7 s |

### How a state is sampled

- **Axe, run back to back.** axe-core 4.14.0 in the page, all of `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa` and `best-practice`, started at the first moment the body exists and repeated without a gap, each run stamped with its start and end (milliseconds from navigation). A run takes about 60 to 200 ms, so the sampling is as dense as axe allows and no denser; it cannot see a state shorter than one run.
- **A frame sampler.** One sample per animation frame, written only when something changes: for the brand link and the two selects, whether the element is visible (`checkVisibility` with the visibility property), its computed `visibility` and `display`, its client rectangle, whether an ancestor is `aria-hidden` or `inert`, and a name computed from content that skips what is not rendered. It sees every frame the page paints.
- **The browser's own accessibility tree.** The Chrome DevTools Protocol `Accessibility.getPartialAXTree` for the same three nodes, as fast as it answers, giving whether the node is ignored and the name Chrome computes.
- **Keyboard.** Tab pressed every 150 ms (and, where stated, faster) from navigation, recording where focus lands.
- **A screen reader's view.** Playwright's accessibility snapshot, and the browser's own accessibility tree, approximate what a screen reader is given. **A real screen reader (NVDA, JAWS, VoiceOver, TalkBack) was NOT RUN.** Nothing on this page says what any of them announces; it says what the browser exposes to them.

### What would justify a change to application code

A change is proposed only for a finding that satisfies all four barrier conditions above, and only as one localized change with a test that fails before it and passes after it, using the existing theme tokens. No rule is disabled, no region is exempted, no colour or token is changed, and no landmark behaviour is changed without evidence about whether the content is meaningful.

## Method, toolchain and limits

(Written with the results.)
