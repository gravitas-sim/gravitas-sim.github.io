// =============================================================================
// Shared fixtures for the browser smoke suite
// -----------------------------------------------------------------------------
// Two things live here.
//
// A page that fails on its own errors. Every test gets a page that collects
// uncaught exceptions and console errors and fails at the end of the test if it
// saw any. That is the single highest-value check in the whole suite: most ways
// of breaking a canvas application do not change the DOM at all, they throw
// inside a requestAnimationFrame callback and the picture quietly stops
// updating. A DOM assertion will not notice. This will.
//
// A `gravitas` helper that knows how to get the application into a known state:
// past the splash, past the first-visit front door, into a named scenario, with
// the simulation actually running. Every spec needs that and none of them should
// be reimplementing it.
//
// On waiting
// -----------------------------------------------------------------------------
// There is no networkidle to wait for and no settled DOM: the simulation
// animates for as long as the tab is open. So the helpers wait on explicit
// application state - `window.splashScreenEnded`, a body count, a frame counter
// advancing - rather than on timeouts. A test that sleeps is a test that will be
// flaky on a slower machine.
// =============================================================================

import { test as base, expect } from '@playwright/test';
import { buildEmptyWorld } from '../tools/empty-world.mjs';

/** localStorage keys that decide what a "clean browser" sees. */
export const STORAGE_KEYS = {
  welcomeSeen: 'gravitas_welcome_seen_v1',
  units: 'gravitas_units',
  theme: 'gravitas_theme',
};

/**
 * Console messages that are noise rather than signal.
 *
 * Kept deliberately short, and every entry has to say why it is here. The
 * temptation with a list like this is to grow it until the check passes, at
 * which point it is checking nothing.
 */
const IGNORED_CONSOLE = [
  // Chrome's autoplay policy: the sonification AudioContext cannot start until
  // the user gestures, which is correct behavior and is handled.
  /AudioContext was not allowed to start/i,
  /The AudioContext was not allowed to start/i,
  // WebGL is unavailable on some CI runners; the spacetime view is optional and
  // degrades to a message rather than breaking the app.
  /WebGL|THREE\.WebGLRenderer|Could not create a WebGL context/i,
  // Playwright's own service worker / favicon fetches on a static server.
  /Failed to load resource.*favicon/i,
];

const isIgnorable = text => IGNORED_CONSOLE.some(re => re.test(text));

/** How long the app-state waits give a condition before they throw. */
const WAIT_TIMEOUT = 20_000;

/**
 * How long waitForFrames gives `count` steps before it throws.
 *
 * The counter is physics steps, not wall time: the largest scenarios step
 * about eleven times a second on an idle laptop and a CI runner is slower, so a
 * fixed 20 seconds fails a healthy 240-step wait that way. A quarter second a
 * step (four steps a second) with a 30 second floor, and 80 seconds at most so
 * the wait still fails inside the suite's 90-second test timeout.
 *
 * @param {number} count - Steps to wait for
 * @returns {number} Milliseconds
 */
const frameWaitTimeout = count =>
  Math.min(80_000, Math.max(30_000, count * 250));

/**
 * Refuse a name that is not a scenario key, before it reaches the application.
 *
 * `SETTINGS.preset_scenario` takes any string. For one it does not know,
 * applyPreset resets every setting to DEFAULT_SETTINGS, finds no block, and the
 * builder makes the default population - a black hole, fifteen planets, two gas
 * giants and ten asteroids - with the previous scenario's card still on screen.
 * Bodies exist, frames advance and the readout fills in, so a spec that asked
 * for the wrong name runs on the wrong world and usually passes. "a closed
 * system says so" asked for 'Kepler’s 2nd Law', with a curly apostrophe, and
 * ran that way from the day it was written.
 *
 * Checked in the page against the catalog the gallery is built from, so the
 * list cannot drift from the application's. Every helper that hands a caller's
 * name to `preset_scenario` goes through here; a helper that iterates the
 * catalog itself does not need to.
 *
 * @param {import('@playwright/test').Page} page - The page under test
 * @param {string} key - A scenario key from js/data/scenarioInfo.js
 * @returns {Promise<void>}
 */
export async function requireScenarioKey(page, key) {
  const { known, near } = await page.evaluate(async k => {
    const { SCENARIO_INFO, scenarioId } =
      await import('/js/data/scenarioInfo.js');
    const keys = Object.keys(SCENARIO_INFO);
    // Typographic quotes and case, the two ways a correct-looking name misses.
    const fold = s =>
      String(s)
        .normalize('NFKC')
        .replace(/[‘’]/g, "'")
        .replace(/[“”]/g, '"')
        .toLowerCase();
    return {
      known: keys.includes(k),
      // And the English name a scenario was keyed by before ids, which the
      // application still reads but a spec names by id.
      near: keys.find(x => fold(x) === fold(k)) ?? scenarioId(fold(k)) ?? null,
    };
  }, key);
  if (known) return;
  throw new Error(
    `${JSON.stringify(key)} is not a scenario key in js/data/scenarioInfo.js` +
      (near ? ` - did you mean ${JSON.stringify(near)}?` : '.') +
      ' The application would build its default population for it without' +
      ' complaint, and the test would run on that world instead.'
  );
}

/** The body lists in physics.js, in the order the snapshots read them. */
const BODY_LISTS = [
  'bh_list',
  'stars',
  'planets',
  'gas_giants',
  'asteroids',
  'comets',
  'neutron_stars',
  'white_dwarfs',
  'galaxies',
];

/**
 * Everything a spec needs to drive the application.
 *
 * @param {import('@playwright/test').Page} page - The page under test
 * @returns {object} Helpers
 */
export function makeApp(page) {
  return {
    /**
     * Load the application in a chosen storage state and wait until it is ready.
     *
     * @param {object} [options]
     * @param {boolean} [options.firstVisit] - Leave the front door in place
     * @param {string} [options.url] - A share link or hash to open instead of /
     * @param {string} [options.qualityTier] - 'full' (default), 'low' or 'auto'
     * @returns {Promise<void>}
     */
    async boot({ firstVisit = false, url = '/', qualityTier = 'full' } = {}) {
      // The flag has to be written before any application script runs, which
      // means before the first navigation rather than after it.
      await page.addInitScript(
        ([key, seen]) => {
          try {
            if (seen) window.localStorage.setItem(key, '1');
            else window.localStorage.removeItem(key);
          } catch {
            /* storage unavailable; the app copes and so does the test */
          }
        },
        [STORAGE_KEYS.welcomeSeen, !firstVisit]
      );

      await page.goto(url, { waitUntil: 'domcontentloaded' });

      // The splash removes itself and sets this. It is the application's own
      // signal that it is running, which is why the other dev tools use it too.
      await page.waitForFunction(
        () => window.splashScreenEnded === true,
        null,
        {
          timeout: 30_000,
        }
      );

      // And the interface itself, which comes after the signal. revealApp()
      // sets the flag and then reveals the control rail on a 200 ms timer
      // (js/main.js), and until then the rail is visibility: hidden
      // (css/styles.css). A click waits for its control to become visible;
      // focus() does not, and on a hidden control it leaves focus on <body>.
      // So a keyboard test that focused a rail control inside that gap pressed
      // its keys on the page: uiCoherence's picker test failed on v2 that way,
      // attempt and retry, after passing on the same tree in the pull request.
      // A first visit holds the interface back behind the front door on
      // purpose, so it is the one boot that does not wait for it.
      if (!firstVisit) {
        await page.waitForFunction(
          () =>
            document
              .querySelector('.ui-container')
              ?.classList.contains('showUI') === true,
          null,
          { timeout: 30_000 }
        );
      }

      // Pin the quality tier, because on 'auto' it is a measurement of the
      // machine running the test rather than a property of the application.
      //
      // This is not a workaround for a slow runner. The low tier deliberately
      // renders the canvas at 0.7 of native, so a demotion changes the size of
      // the backing store - and a CI box running six workers demotes. That
      // turned five embed-mode tests, which assert the canvas fills its frame,
      // into a report on how loaded the runner was: 320 became 224, 960 became
      // 672, and the same run passed at 750 and failed at 700. The instruments
      // pixel-diff test failed the same way, comparing two captures taken at
      // different resolutions.
      //
      // Pinned through SETTINGS rather than a test-only hook: this is the
      // reader's own control, and js/render.js pushes it into the sampler on
      // the next frame. Tests that are about the tier pass 'auto' and take the
      // measurement back.
      // Source target only. Against dist/ there is no /js/ui.js to import -
      // esbuild has bundled it into a hashed chunk - which is the whole reason
      // production.spec.js touches nothing but the DOM. Reaching for the module
      // here made all six of its tests fail on a dynamic import that cannot
      // resolve. The production spec asserts nothing about resolution, so it
      // does not need the pin.
      if (qualityTier && process.env.GRAVITAS_E2E_TARGET !== 'dist') {
        await page.evaluate(async tier => {
          const ui = await import('/js/ui.js');
          ui.SETTINGS.quality_tier = tier;
        }, qualityTier);
        await page.evaluate(
          () => new Promise(r => window.requestAnimationFrame(() => r()))
        );
      }
    },

    /**
     * Install a clipboard that records instead of writing to the system one.
     *
     * The real clipboard is not usable across the three engines. Chromium
     * grants `clipboard-read`/`clipboard-write` through
     * `context.grantPermissions`; Firefox rejects `clipboard-read` as an
     * unknown permission and WebKit rejects `clipboard-write`, so a test built
     * on granting them fails in two engines before it has touched the
     * application at all. Nor is there anything worth testing in the system
     * clipboard: what matters is the snippet the application hands to it.
     *
     * So `navigator.clipboard.writeText` is replaced, before any application
     * script runs, with one that resolves and keeps what it was given. The
     * application takes its ordinary path - the promise resolves, so the
     * `execCommand` fallback is not reached - and the test reads the argument
     * back. `readText` is defined alongside it so a caller can read the double
     * the same way it would read the real thing.
     *
     * Installed as an init script, so it survives the navigation to the embed
     * URL later in the same test.
     *
     * @returns {Promise<void>}
     */
    async captureClipboard() {
      await page.addInitScript(() => {
        const writes = [];
        window.__clipboardWrites = writes;
        const stub = {
          writeText: text => {
            writes.push(String(text));
            return Promise.resolve();
          },
          readText: () => Promise.resolve(writes[writes.length - 1] ?? ''),
        };
        // `navigator.clipboard` is a read-only accessor on the prototype in
        // some engines and absent entirely in others, so define rather than
        // assign.
        Object.defineProperty(window.navigator, 'clipboard', {
          configurable: true,
          get: () => stub,
        });
      });
    },

    /**
     * The most recent text the application put on the clipboard double.
     *
     * @returns {Promise<string>} The captured text, or '' if nothing was copied
     */
    clipboardText() {
      return page.evaluate(() => {
        const w = window.__clipboardWrites || [];
        return w[w.length - 1] ?? '';
      });
    },

    /** Dismiss the first-visit front door, if it is showing. */
    async dismissFrontDoor() {
      const screen = page.locator('#welcomeScreen');
      if (!(await screen.isVisible().catch(() => false))) return false;
      await page.locator('#welcomeClose').click();
      await expect(screen).toBeHidden();
      return true;
    },

    /**
     * Load a scenario through the public API the gallery itself calls.
     *
     * Clicking through the gallery is covered by its own test. Every other spec
     * needs to *be* in a scenario rather than to test how one is chosen, and
     * going through the module keeps those specs from breaking when a button
     * moves.
     *
     * @param {string} key - A scenario key from js/data/scenarioInfo.js; any
     *   other name throws rather than building the default population
     * @param {string} [seed] - A fixed seed, so a run is reproducible
     */
    async loadScenario(key, seed = 'e2e', { run = true } = {}) {
      await requireScenarioKey(page, key);
      const ok = await page.evaluate(
        async ({ key, seed, run }) => {
          const ui = await import('/js/ui.js');
          if (!ui.SETTINGS) return false;
          ui.SETTINGS.preset_scenario = key;
          // initialize_simulation takes the seed, so a run is reproducible.
          // loadScenarioByKey is the single public entry point but does not
          // accept one, and the whole suite depends on a fixed world.
          await ui.initialize_simulation({ seed });
          ui.state.paused = !run;
          return true;
        },
        { key, seed, run }
      );
      if (!ok) throw new Error(`Could not load scenario "${key}"`);
      await this.waitForBodies();
    },

    /**
     * Build a world with nothing in it, at a fixed seed.
     *
     * Not a scenario: the catalog has no empty one, and the application
     * builds its default population for 'Empty', which is why loadScenario
     * refuses it. See tools/empty-world.mjs.
     *
     * @param {string} [seed] - A fixed seed, which also fixes the sky
     * @param {object} [options]
     * @param {boolean} [options.run] - Leave the simulation running
     */
    async emptyWorld(seed = 'e2e', { run = true } = {}) {
      const left = await page.evaluate(buildEmptyWorld, { seed, run });
      expect(left, 'bodies left in the empty world').toEqual({});
    },

    /**
     * Wait until the world actually contains at least `min` bodies.
     *
     * A real wait: the predicate is synchronous, reading the physics module
     * through a handle taken first, so Playwright polls it on every animation
     * frame until it holds. It must not be written as an async function that
     * imports the module itself - a promise is truthy, so waitForFunction takes
     * that for success on its first poll whatever the lists hold. On timeout
     * it throws, naming the count it saw.
     *
     * @param {number} [min] - Bodies to wait for, across the nine lists
     * @param {object} [options]
     * @param {number} [options.timeout] - Milliseconds before giving up
     */
    async waitForBodies(min = 1, { timeout = WAIT_TIMEOUT } = {}) {
      const physics = await page.evaluateHandle(() => import('/js/physics.js'));
      try {
        await page.waitForFunction(
          ([p, least, lists]) =>
            lists.reduce((n, k) => n + (p[k]?.length ?? 0), 0) >= least,
          [physics, min, BODY_LISTS],
          { timeout }
        );
      } catch (err) {
        if (err?.name !== 'TimeoutError') throw err;
        const seen = await page
          .evaluate(
            ([p, lists]) => lists.reduce((n, k) => n + (p[k]?.length ?? 0), 0),
            [physics, BODY_LISTS]
          )
          .catch(() => 'unreadable');
        throw new Error(
          `waitForBodies(${min}): the body count was ${seen} after ` +
            `${timeout} ms (wanted ${min})`
        );
      } finally {
        await physics.dispose().catch(() => {});
      }
    },

    /**
     * Wait for the simulation to advance by `count` of the counter's own
     * steps, proving the loop is alive. The unit is the counter's: one
     * physics step, of which a rendered frame takes several on a heavy
     * scenario.
     *
     * A real wait, built like waitForBodies: a synchronous predicate over a
     * module handle, so the counter has to get there. (This used to hand
     * waitForFunction an async predicate, which passed on its first poll:
     * waitForFrames(200) returned after 5 steps in 41 ms.) It fails, naming
     * the counter and whether the loop is paused, when the steps do not come.
     * A paused simulation never advances, so a caller that waits on a paused
     * world has to resume it first.
     *
     * @param {number} [count] - Steps to wait for
     * @param {object} [options]
     * @param {number} [options.timeout] - Milliseconds before giving up;
     *   by default long enough for a quarter of a heavy scenario's step rate
     *   (see frameWaitTimeout)
     */
    async waitForFrames(
      count = 10,
      { timeout = frameWaitTimeout(count) } = {}
    ) {
      const ui = await page.evaluateHandle(() => import('/js/ui.js'));
      try {
        const start = await page.evaluate(m => m.state?.frame_count ?? 0, ui);
        try {
          await page.waitForFunction(
            ([m, from, n]) => (m.state?.frame_count ?? 0) >= from + n,
            [ui, start, count],
            { timeout }
          );
        } catch (err) {
          if (err?.name !== 'TimeoutError') throw err;
          const now = await page
            .evaluate(
              m => ({
                frames: m.state?.frame_count ?? 0,
                paused: m.state?.paused,
              }),
              ui
            )
            .catch(() => ({ frames: 'unreadable', paused: 'unreadable' }));
          throw new Error(
            `waitForFrames(${count}): the frame counter went from ${start} ` +
              `to ${now.frames} in ${timeout} ms (paused: ${now.paused})`
          );
        }
      } finally {
        await ui.dispose().catch(() => {});
      }
    },

    /**
     * Wait for the page to paint `count` frames, whatever the simulation is
     * doing. waitForFrames counts physics steps, and a paused world takes
     * none, so a test that pauses and then changes how the world is drawn
     * waits on this instead: it resolves after `count` animation frames, and
     * the application's draw loop runs on every one of them, paused or not.
     * Throws if they do not come, naming how many did.
     *
     * @param {number} [count] - Animation frames to wait for
     * @param {object} [options]
     * @param {number} [options.timeout] - Milliseconds before giving up
     */
    async waitForPaintedFrames(count = 3, { timeout = WAIT_TIMEOUT } = {}) {
      const seen = await page.evaluate(
        ([n, limit]) =>
          new Promise(resolve => {
            let frames = 0;
            const deadline = window.setTimeout(() => resolve(frames), limit);
            const tick = () => {
              frames += 1;
              if (frames >= n) {
                window.clearTimeout(deadline);
                resolve(frames);
              } else {
                window.requestAnimationFrame(tick);
              }
            };
            window.requestAnimationFrame(tick);
          }),
        [count, timeout]
      );
      if (seen < count) {
        throw new Error(
          `waitForPaintedFrames(${count}): the page painted ${seen} frames ` +
            `in ${timeout} ms`
        );
      }
    },

    /**
     * Let the simulation run, and be sure it did. The same wait as
     * waitForFrames, which is now a real one; kept under its name for the
     * specs that adopted it while that was not.
     *
     * @param {number} [count] - Steps to wait for
     */
    async advanceFrames(count = 10) {
      await this.waitForFrames(count);
    },

    /**
     * Encode the world on screen as a share link, and arm the wait for the
     * world that link will build.
     *
     * Call it on the page that is about to open the link: the tab, not a new
     * one. What is armed is a world generation (the counter bumped whenever the
     * lists are repopulated) and an observer that notices the first one past
     * it. Opening a link in a tab that already has a world is a hashchange, so
     * the old world is still there, running and identical in count, until the
     * link's own is built after an asynchronous decode; a body count or a
     * frame counter cannot tell the two apart. See bootLink().
     *
     * The body count and mass are read in the same task as the capture, so
     * they describe exactly the bodies the link carries: a running world loses
     * a body to a merge or a hole a few steps later, and a count read after
     * another round trip is not the count that was encoded.
     *
     * @param {object} [options]
     * @param {string} [options.kind] - 'full' (default) or 'seeded'
     * @returns {Promise<{fragment: string, count: number, totalMass: number}>}
     */
    async captureLink({ kind = 'full' } = {}) {
      return page.evaluate(
        async ({ kind, lists }) => {
          const ui = await import('/js/ui.js');
          const p = await import('/js/physics.js');
          const share = await import('/js/shareState.js');
          const summarize = () => {
            const bodies = lists
              .flatMap(k => p[k] || [])
              .filter(b => b && b.alive !== false);
            return {
              count: bodies.length,
              totalMass: bodies.reduce((s, b) => s + (b.mass || 0), 0),
              nonFinite: bodies.filter(
                b =>
                  !Number.isFinite(b.pos?.x) ||
                  !Number.isFinite(b.pos?.y) ||
                  !Number.isFinite(b.vel?.x) ||
                  !Number.isFinite(b.vel?.y) ||
                  !Number.isFinite(b.mass)
              ).length,
            };
          };

          const world = { generation: p.getWorldGeneration(), record: null };
          window.__linkWorld = world;
          // The link is applied inside one task: decode, rebuild, scenario
          // card, announcement. A MutationObserver callback is a microtask, so
          // the first one after the generation moves runs when that task's
          // script ends and before any frame can step the new world. The
          // announcement writes the DOM on every link, so one always comes.
          const watcher = new window.MutationObserver(() => {
            if (world.record || p.getWorldGeneration() === world.generation) {
              return;
            }
            world.record = {
              generation: p.getWorldGeneration(),
              scenario: ui.current_scenario_name,
              frame: ui.state.frame_count,
              ...summarize(),
            };
            watcher.disconnect();
          });
          watcher.observe(document, {
            subtree: true,
            childList: true,
            attributes: true,
            characterData: true,
          });

          const sent = summarize();
          const fragment = await share.encodePayload(
            ui.captureShareState({ kind })
          );
          return {
            fragment,
            count: sent.count,
            totalMass: sent.totalMass,
          };
        },
        { kind, lists: BODY_LISTS }
      );
    },

    /**
     * Open a link in this tab and wait for the world it builds.
     *
     * The wait is on the world generation armed by captureLink(), not on a
     * minimum body count: the world that was on screen already satisfies a
     * count, which is how a test of a link passed with the link never applied
     * (the hashchange handler held back for ten minutes, 15 of 15 green).
     *
     * @param {string} fragment - From captureLink()
     * @param {object} [options]
     * @param {number} [options.timeout] - Milliseconds to wait for the world
     * @returns {Promise<{generation: number, scenario: string, frame: number,
     *   count: number, totalMass: number, nonFinite: number}>} The link's
     *   world, read in the task that built it
     */
    async bootLink(fragment, { timeout = 20_000 } = {}) {
      await this.boot({ url: `/#${fragment.replace(/^#/, '')}` });
      return page.evaluate(
        ms =>
          new Promise((resolve, reject) => {
            const world = window.__linkWorld;
            if (!world) {
              reject(
                new Error(
                  'No wait is armed: captureLink() has to run on this page ' +
                    'first, and a reload in between loses it.'
                )
              );
              return;
            }
            const started = performance.now();
            const poll = () => {
              if (world.record) resolve(world.record);
              else if (performance.now() - started > ms) {
                reject(
                  new Error(
                    `The link built no world within ${ms} ms ` +
                      `(world generation stayed at ${world.generation}).`
                  )
                );
              } else setTimeout(poll, 20);
            };
            poll();
          }),
        timeout
      );
    },

    /**
     * Click something, and be sure the click was delivered.
     *
     * WebKit under a saturated machine delivers a whole press to an element -
     * pointerdown, mousedown, pointerup and mouseup, all on the element, at one
     * point, with its box unmoved and nothing calling preventDefault - and then
     * never synthesises the `click`. The page hears the press and never hears
     * the click, so there is no application state to wait for and no ordering
     * to fix: the event simply does not exist. Measured at roughly one press in
     * four with twelve cores busy, and it is not the interface reveal - waiting
     * for the transport bar to finish fading in changes nothing.
     *
     * So the press is confirmed rather than assumed, by the element itself, and
     * only a press that was never delivered is repeated. A click the
     * application received and then ignored still fails, which is the point:
     * this recovers lost input, never a lost assertion.
     *
     * @param {object} locator - What to press
     * @param {object} [options] - `tries`, how many deliveries to attempt
     */
    async press(locator, { tries = 3 } = {}) {
      for (let attempt = 1; attempt <= tries; attempt++) {
        await locator.evaluate(el => {
          el.__pressLanded = false;
          el.addEventListener(
            'click',
            () => {
              el.__pressLanded = true;
            },
            { once: true }
          );
        });
        await locator.click();
        // Two seconds, because a lost click is lost rather than late: the ones
        // measured never arrived at all, eight seconds later.
        const landed = await locator.evaluate(async el => {
          for (let n = 0; n < 40 && !el.__pressLanded; n++) {
            await new Promise(r => setTimeout(r, 50));
          }
          return el.__pressLanded === true;
        });
        if (landed) return;
      }
      throw new Error(
        `A press was delivered ${tries} times and the browser never turned ` +
          'any of them into a click. This is lost input, not a dead control.'
      );
    },

    /** The simulation's own frame counter. */
    frameCount() {
      return page.evaluate(async () => {
        const ui = await import('/js/ui.js');
        return ui.state?.frame_count ?? 0;
      });
    },

    /** Pause or resume, through the state the transport bar writes. */
    async setPaused(paused) {
      await page.evaluate(async wanted => {
        const ui = await import('/js/ui.js');
        ui.state.paused = wanted;
      }, paused);
    },

    /**
     * Pause a running simulation with the transport bar's own button.
     *
     * setPaused() writes ui.state, so it needs /js/ui.js and works against the
     * sources only. This goes the way a reader does, through #timelinePlay,
     * and takes its answer from the readout's status rather than from the
     * module, so it works against dist/ too.
     *
     * The button toggles. Pressed on a world that was already paused it would
     * start it, so the premise is asserted before the press rather than
     * assumed.
     */
    async pressPause() {
      const status = page.locator('#overlayStatus');
      await expect(status).toHaveAttribute('data-state', 'running');
      await this.press(page.locator('#timelinePlay'));
      await expect(status).toHaveAttribute('data-state', 'paused');
    },

    /** Whether the simulation is paused. */
    isPaused() {
      return page.evaluate(async () => {
        const ui = await import('/js/ui.js');
        return Boolean(ui.state?.paused);
      });
    },

    /** A snapshot of every body's state, for NaN hunting and drift checks. */
    bodySnapshot() {
      return page.evaluate(async lists => {
        const p = await import('/js/physics.js');
        const bodies = lists
          .flatMap(k => p[k] || [])
          .filter(b => b && b.alive !== false);
        return {
          count: bodies.length,
          nonFinite: bodies.filter(
            b =>
              !Number.isFinite(b.pos?.x) ||
              !Number.isFinite(b.pos?.y) ||
              !Number.isFinite(b.vel?.x) ||
              !Number.isFinite(b.vel?.y) ||
              !Number.isFinite(b.mass)
          ).length,
          totalMass: bodies.reduce((s, b) => s + (b.mass || 0), 0),
        };
      }, BODY_LISTS);
    },

    /**
     * Select an object the way a click on the canvas does, without needing to
     * know where on the canvas it currently is.
     *
     * A moving target is not something to hit with a mouse in a test. The
     * inspector's own selection path is what matters and that is what this uses.
     *
     * @param {string} [preferType] - e.g. 'StarObject'; falls back to anything
     */
    async selectFirstObject(preferType) {
      const picked = await page.evaluate(async wanted => {
        const p = await import('/js/physics.js');
        const ui = await import('/js/ui.js');
        const lists = [
          'stars',
          'planets',
          'gas_giants',
          'bh_list',
          'neutron_stars',
          'white_dwarfs',
          'asteroids',
          'galaxies',
        ];
        const all = lists
          .flatMap(k => p[k] || [])
          .filter(b => b && b.alive !== false);
        const pick = (wanted && all.find(b => b.kind === wanted)) || all[0];
        if (!pick) return null;

        // The type string the inspector dispatches on is not the kind
        // string - a StarObject is a 'Star' there - and the mapping lives in
        // findObjectAtPosition, which is what the canvas click handler calls.
        // Asking it about the body's own position gets the exact {object, type}
        // pair a click would produce, so this test uses the application's
        // vocabulary rather than inventing a parallel one that would drift.
        const hit = p.findObjectAtPosition(pick.pos);
        const target = hit?.object === pick ? hit : null;
        if (!target) return { missed: pick.kind ?? 'unknown' };

        ui.showObjectInspector(target.object, target.type);
        return {
          id: target.object.id,
          type: target.type,
          kind: target.object.kind,
          name: target.object.name ?? null,
          mass: target.object.mass,
        };
      }, preferType);

      if (!picked) throw new Error('No object available to select');
      if (picked.missed) {
        // The body exists but no click at its own center would land on it, which
        // means the click target is smaller than the body. Worth failing loudly
        // rather than silently testing nothing.
        throw new Error(
          `A click at the center of a ${picked.missed} does not select it`
        );
      }
      return picked;
    },

    /** What the inspector currently believes is selected. */
    selection() {
      return page.evaluate(async () => {
        const ui = await import('/js/ui.js');
        const sel = ui.state?.selectedObject;
        if (!sel?.object) return null;
        return {
          id: sel.object.id,
          type: sel.type,
          mass: sel.object.mass,
          name: sel.object.name ?? null,
        };
      });
    },

    /** Open one of the docked observing panels by its toggle button. */
    async openPanel(toggleId, containerId) {
      const container = page.locator(`#${containerId}`);
      if (await container.isVisible().catch(() => false)) return;
      await this.railControl(toggleId);
      await page.locator(`#${toggleId}`).click();
      await expect(container).toBeVisible({ timeout: 15_000 });
    },

    /**
     * Reveal a control in the right-hand rail.
     *
     * The rail is an accordion: one section is open at a time, so a control in
     * a shut section is present in the DOM and not clickable. A user opens the
     * section first, and so does a test. Does nothing on a narrow viewport,
     * where the rail is a menu rather than a column, or if the control is
     * already on screen.
     *
     * @param {string} id - The control's element id
     */
    async railControl(id) {
      const control = page.locator(`#${id}`);
      if (await control.isVisible().catch(() => false)) return;
      const toggleId = await page.evaluate(elementId => {
        const el = document.getElementById(elementId);
        const group = el?.closest('.rail-group');
        const toggle = group?.querySelector('.rail-section-toggle');
        return toggle && toggle.getAttribute('aria-expanded') === 'false'
          ? toggle.id
          : null;
      }, id);
      if (toggleId) await page.locator(`#${toggleId}`).click();
      await expect(control).toBeVisible({ timeout: 10_000 });
    },

    /** The shared observer geometry, as the modules see it. */
    observerGeometry() {
      return page.evaluate(async () => {
        const o = await import('/js/observerGeometry.js');
        return {
          positionAngle: o.getPositionAngle(),
          inclination: o.getInclination(),
        };
      });
    },

    /** Move the shared observer, which every observing panel listens to. */
    async setObserver({ positionAngle, inclination }) {
      await page.evaluate(
        async ({ positionAngle, inclination }) => {
          const o = await import('/js/observerGeometry.js');
          if (positionAngle !== undefined) o.setPositionAngle(positionAngle);
          if (inclination !== undefined) o.setInclination(inclination);
        },
        { positionAngle, inclination }
      );
    },

    /** Read a localStorage value from the page. */
    storage(key) {
      return page.evaluate(k => {
        try {
          return window.localStorage.getItem(k);
        } catch {
          return null;
        }
      }, key);
    },
  };
}

/**
 * The test fixture.
 *
 * `errors` is exposed so a test that deliberately provokes a warning can inspect
 * or clear it; leaving it alone is the normal case and gets the automatic check.
 */
export const test = base.extend({
  errors: async ({ page }, use) => {
    const collected = { pageErrors: [], consoleErrors: [] };

    page.on('pageerror', err => {
      collected.pageErrors.push(err.message || String(err));
    });
    page.on('console', msg => {
      if (msg.type() !== 'error') return;
      const text = msg.text();
      if (isIgnorable(text)) return;
      collected.consoleErrors.push(text);
    });

    await use(collected);
  },

  app: async ({ page }, use) => {
    await use(makeApp(page));
  },

  // Runs after every test in every spec: an uncaught exception anywhere in the
  // run fails the test that was on screen when it happened.
  autoErrorCheck: [
    async ({ errors }, use) => {
      await use();
      expect(
        errors.pageErrors,
        'uncaught JavaScript exceptions during this test'
      ).toEqual([]);
      expect(
        errors.consoleErrors,
        'console.error output during this test'
      ).toEqual([]);
    },
    { auto: true },
  ],
});

/**
 * Opens the lesson's objects list if it is folded. On a phone it starts
 * folded until the reader opens it (the step comes first on a sheet that
 * small), so a test that wants a chip opens it as a reader would.
 */
export async function openObjectsList(page) {
  const disclosure = page.locator('#investigationObjectsDisclosure');
  if ((await disclosure.count()) === 0) return;
  if (await disclosure.evaluate(el => el.open)) return;
  await disclosure.locator('summary').click();
}

/**
 * Open the lesson panel's "More" (Prompt 167) if it is shut: Help, depth
 * switching, the progress backup and Restart fold behind it. Idempotent.
 */
export async function openMore(page) {
  const more = page.locator('#investigationMore');
  if (!(await more.evaluate(d => d.open)))
    await more.locator(':scope > summary').click();
}

export { expect };
