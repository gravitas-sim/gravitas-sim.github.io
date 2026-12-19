#!/usr/bin/env node
// =============================================================================
// npm run budget  /  npm run budget:check
// -----------------------------------------------------------------------------
// A ceiling on what a first-time visitor downloads before Gravitas draws
// anything, and a record of why the ceiling is where it is.
//
// The number that matters is the initial download: the CSS plus the JavaScript
// that the entry point pulls in eagerly. Everything else - the lessons, the
// instruments, three.js, Chart.js, the validation worker - is deferred behind a
// dynamic import and arrives only if a reader asks for the feature. That split
// is the architecture's main performance claim, and a budget on the total build
// size would not defend it: adding a megabyte of lazily-loaded lesson content
// is fine, and moving one kilobyte of it into the entry chunk is not.
//
// So there are two budgets, and the deferred one is deliberately loose. The
// tight one is on the initial download, because that is the number a 2019
// Chromebook on a school connection actually waits for.
//
// Raising a budget
// -----------------------------------------------------------------------------
// Edit BUDGETS below, in the same commit as the change that needs the room, and
// say in `reason` what was added and why it belongs in the initial download.
// The reason is printed by `npm run budget`, so the history of this file is a
// readable account of where the start-up cost went. That is the whole mechanism:
// growth is allowed, unexplained growth is not.
// =============================================================================

import { readFile } from 'node:fs/promises';

import { judge, readReference } from './budget-environment.mjs';

const check = process.argv.includes('--check');

if (process.argv.includes('--print-environment')) {
  console.log(`node ${process.versions.node}, zlib ${process.versions.zlib}`);
  process.exit(0);
}
const reference = readReference();
const verdict = judge(reference, process.versions, {
  strictFlag: process.argv.includes('--strict'),
  ci: process.env.GITHUB_ACTIONS === 'true',
});

/**
 * The ceilings, in kilobytes.
 *
 * `headroom` is the slack above the measured size at the time the budget was
 * last set. Small on the initial download so that a regression is caught while
 * it is still one change rather than ten.
 */
const BUDGETS = [
  {
    id: 'initial',
    label: 'Initial download (CSS + eager JS)',
    limit: 784.5,
    reason:
      'Was 743 KB when this budget was first asked for. The application had ' +
      'already grown to 771 KB on its own - the extracted state module, the ' +
      'authoring rules, the offline and quality-tier code. Self-hosting the ' +
      'fonts added the @font-face block to the stylesheet (+2.8 KB), and the ' +
      'accessibility pass added the canvas description module, the focus trap ' +
      'and their strings (+5.8 KB), for 780 KB. The observing lesson took it ' +
      'to 799.5 KB, at which point the note here said the remaining headroom ' +
      'was a change or two and not a year. It was one change: the correctness ' +
      'pass over lesson progress and observing sessions added stable step ids ' +
      'and their versioned migration, the session store, the separation of ' +
      'invalidation from sampling permission, quality flags on measurements, ' +
      'and about forty strings in each locale - all of it in modules that load ' +
      'at start-up. Raised to 830 KB, which is where it stays until something ' +
      'is taken *out*: the next feature that wants room here should be looking ' +
      'for a module to defer rather than for another thirty kilobytes. ' +
      'Neither three.js nor Chart.js is in here; both are deferred.\n\n' +
      'The reliability check took it to 831.7 KB, over. Rather than ask for ' +
      'another two kilobytes, the 92 bench.* strings went out to the deferred ' +
      'catalog: the bench is loaded on first press and most visitors never ' +
      'press it, so its prose was being downloaded by everyone who loads the ' +
      'site. bench.error.load stays behind, because it is what the bridge says ' +
      'when that import fails. 826.3 KB, and the rule above held.\n\n' +
      'That instruction was then tested and honored. The binary, gravity ' +
      'assist and RV-analysis work took this to 868 KB, and the answer was ' +
      'four deferrals rather than a bigger number: the two scenario-specific ' +
      'panels now arrive with their scenarios, the export dialog and every CSV ' +
      'builder behind it arrive on the first press of the export button, and ' +
      'the twelve kilobytes of prose those panels needed moved into a second ' +
      'catalog that registers itself when they load. 868 KB back to 828 KB, ' +
      'against a baseline of 821.8 KB before the work started.\n\n' +
      'NOT raised for /teaching/, which is worth recording because it is a ' +
      'whole public page: 828.6 KB before it, 829.0 KB after. Its share of ' +
      'this number is four hundred and sixty bytes, and all of it is the two ' +
      'front-door strings that link to it. Everything else about the page is ' +
      'outside the entry graph by construction - js/teachingPage.js is compiled ' +
      'to its own file the way the instructor portal and the validation page ' +
      'are, its hundred-odd strings are in js/i18n/en.teaching.js rather than ' +
      "in the application's catalog, and css/teaching.css is built to its " +
      'own stylesheet and linked only from that page instead of being ' +
      'concatenated into css/app.css, which is the half of this budget that ' +
      'the page would otherwise have grown. A document page can be as large ' +
      'as it needs to be; what it may not do is charge the simulation for it. ' +
      'The UI-coherence pass is the first thing to have done exactly that. ' +
      'It needed 6.2 KB it did not have: the eight object-type glyphs, the ' +
      'on-canvas placement status, the placement marker and velocity arrow ' +
      'and the strings for all of it came to 6.7 KB of eager JavaScript and ' +
      '1.9 KB of CSS, which took the initial download to 836.2 KB - over. ' +
      'Nothing was raised. What paid for it was js/welcome.js: eleven ' +
      'kilobytes of front door - entry cards, featured scenarios, audience ' +
      'copy, resource links - downloaded by every visitor in order to run ' +
      'isWelcomeSeen(), which reads one key out of localStorage. Those four ' +
      'small functions are js/welcomeGate.js now, js/main.js imports the ' +
      'layer itself only when it is about to be shown, and a returning ' +
      'visitor never fetches it. 824.7 KB against an untouched 830.0 limit.' +
      '\n\nLowered from 830 to 735 KB when the inspector card, the Settings ' +
      'panel and the rotation curve panel became fetches at their first use: ' +
      '811.3 to 731.3 KB measured on a Node 22.23.4 build, the ceiling the ' +
      'measurement plus 0.5%, rounded up to 0.1 KB (D-R4-311-01).' +
      '\n\nRaised from 735 to 735.3 KB for the lesson canvas, controlled runs and event window changes taken together (D-R4-TRAIN-01): a Node 22 build measures 752,868 bytes, 735.2 KB, and the limit is that figure rounded up to 0.1 KB, under the standing approval of 2026-10-10.' +
      '\n\nCrowded-scene drawing (D-R4-450-07): the trail, detail and label rules, the label choice and the tier note are start-up drawing code; raised from 735.3 to 735.8 KB, the exact overrun of a Node 22 build over v4 dc0112f6b (753,420 bytes, 735.76 KB) rounded up to 0.1 KB, under the standing approval of 2026-10-10.' +
      '\n\nRaised from 735.8 to 739.9 KB for the overlay, Library, lesson type, instrument start, reading feedback and lesson layout changes taken together (D-R4-TRAIN-03): a Node 22 build over v4 5c9942253 measures 757,604 bytes, 739.85 KB, and the limit is that figure rounded up to 0.1 KB, under the standing approval of 2026-10-10.' +
      '\n\nOrbit geometry and sizes (D-R4-447-07): raised from 739.9 to 740.2 KB, the exact overrun of a Node 22 build over v4 6852131e7 (757,903 bytes, 740.14 KB) rounded up to 0.1 KB, under the standing approval of 2026-10-10.' +
      '\n\nBarycenter marker, frame and source statement, and lesson figures drawn from the model, taken together (D-R4-TRAIN-04): raised from 740.2 to 741.4 KB, the measurement by CI of the combined branch (run 44415955830): 759,138 bytes (741.35 KB), rounded up to 0.1 KB. The share of the lesson figures is 69 bytes, the hook that loads them. Under the standing approval of 2026-10-10; that share was adopted as a maintainer decision of 2026-11-18 (D-R4-457-03).' +
      '\n\nLesson openings and endings, merged with the masses kept off the weighing steps (D-R4-456-06): raised from 741.4 to 741.5 KB, the measurement of the combined tree on a Node 22.23.4 build: 759,287 bytes (741.49 KB), rounded up to 0.1 KB. Each change fitted alone; together they are 149 bytes above the last measurement. Under the standing approval of 2026-10-10.' +
      '\n\nThe lesson walk repairs taken together (D-R4-TRAIN-08): raised from 741.5 to 741.6 KB, the measurement by CI of the combined branch (bf32e882f): 759,371 bytes (741.57 KB), rounded up to 0.1 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe low-tier frame cost repair (D-R4-COI-02): fewer glow sprites per trail at the low tier and the canvas width kept by an observer; raised from 741.6 to 741.9 KB, the measurement by CI of the branch merged with v4 ef760870 (run 44844706105): 759,694 bytes (741.89 KB), rounded up to 0.1 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe combined lesson framing, links, reset and saving branch (D-R4-TRAINA-03): raised from 741.9 to 743.5 KB, the measurement by CI of the branch (head f51518237): 761,259 bytes (743.42 KB), rounded up to 0.1 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe same branch after the lesson sheet and status block repairs (D-R4-TRAINA-03): raised from 743.5 to 743.6 KB, the measurement by CI (head 51ee3a090): 761,442 bytes (743.60 KB), rounded up to 0.1 KB. Under the standing approval of 2026-10-10.' +
      '\n\nWhat pulls on what (D-R4-459-07): the one relation for which bodies pull which, its per-body test and the caveat that reads it are start-up engine code; raised from 743.6 to 744.4 KB, the measurement by CI of the branch merged with v4 b2424e160 (run 44966228334): 762,209 bytes (744.34 KB), rounded up to 0.1 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe pinned lesson step (D-R4-342-06): one pin per owner and the clock-hold rule beside it in js/timestep.js, start-up code; raised from 744.4 to 744.6 KB, the measurement of a Node 22.23.4 build of the branch merged with v4 9d4aa6fd: 762,376 bytes (744.51 KB), rounded up to 0.1 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe low tier cuts the full world (D-R4-343-05): the world builder makes the full population and keeps the bodies the cap allows, start-up engine code; raised from 744.6 to 744.7 KB, the measurement of a Node 22.23.4 build of the branch merged with v4 93007c24: 762,526 bytes (744.65 KB), rounded up to 0.1 KB; 762,568 bytes (744.70 KB) on the branch merged with v4 93295b2e. Under the standing approval of 2026-10-10.' +
      '\n\nThe quiet lesson canvas keeps Settings and precise placement beside its More (D-R4-TRAINC1-05): raised from 744.7 to 744.8 KB, the measurement of a Node 22 build of the combined branch, 762,590 bytes gzipped (744.72 KB), rounded up to 0.1 KB; the CSS that lays the dock out is the growth. Under the standing approval of 2026-10-10.' +
      "\n\nTidal fragments carried between steps (D-R4-460-05): the carry is start-up engine code in js/engine/bodies.js; raised from 744.8 to 744.9 KB, the measurement of a Node 22.23.4 build of the branch merged with v4 cb43cf134: 762,749 bytes (744.87 KB), rounded up to 0.1 KB; set to CI's figure before review. Under the standing approval of 2026-10-10." +
      "\n\nThe inspector and conservation readouts (D-R4-461-03): the model energy, its event counters and the stopwatch's step test are start-up engine code; raised from 744.9 to 746.9 KB, the measurement of a Node 22.23.4 build of the branch merged with v4 aa84c7549: 764,783 bytes (746.86 KB), rounded up to 0.1 KB; set to CI's figure before review. Engine and production class (maintainer decision 2026-11-22) under the standing approval of 2026-10-10." +
      "\n\nSize, scale and transit geometry stated honestly (D-R4-344-06): the corrected sentences about which radius is used are longer, in the start-up English catalog, and the lesson's size line has its style; raised from 746.9 to 747.4 KB, the measurement of a Node 22.23.4 build of the branch merged with v4 0bf376ee9: 765,286 bytes (747.35 KB), rounded up to 0.1 KB; set to CI's figure before review. Production class (maintainer decision 2026-11-22) under the standing approval of 2026-10-10." +
      "\n\nThe sky repaint stops painting what a later disc erases (D-R4-PERF-STARFIELD-01): the covering-disc test, one index per layer, the colour cache and the per-region ripple constants are start-up render code, and the mutual-gravity sum skips a body's own entry in start-up engine code; raised from 744.8 to 745.7 KB, the measurement of a Node 22.23.4 build of the branch over v4 f258bdf29, 763,571 bytes gzipped (745.67 KB), rounded up to 0.1 KB. Under the standing approval of 2026-10-10." +
      "\n\nThe sky repaint, after merging v4 07f80351f (D-R4-PERF-STARFIELD-02): restacked on the 747.4 KB v4 reached; raised from 747.4 to 748.3 KB, the measurement of a Node 22.23.4 build of the merged branch: 766,191 bytes (748.23 KB), rounded up to 0.1 KB; set to CI's figure before review. Under the standing approval of 2026-10-10 and the engine and production class exemption (maintainer decision, 2026-11-21)." +
      "\n\nOne scenario revision authority (D-R4-498-02): the revision registry and the notice an old link raises reach the start-up modules; raised from 746.9 to 748.6 KB, the measurement of a Node 22.23.4 build of the branch merged with v4 0bf376ee9: 766,500 bytes (748.54 KB), rounded up to 0.1 KB; set to CI's figure before review. Under the standing approval of 2026-10-10 and the engine and production class exemption (maintainer decision, 2026-11-21)." +
      "\n\nOne scenario revision authority, after merging v4 07f80351f (D-R4-498-04): restacked on the 747.4 KB v4 reached with honest sizes; raised from 747.4 to 749.1 KB, the measurement of a Node 22.23.4 build of the merged branch: 767,003 bytes (749.03 KB), rounded up to 0.1 KB; set to CI's figure before review. Under the standing approval of 2026-10-10 and the engine and production class exemption (maintainer decision, 2026-11-21)." +
      '\n\nOne scenario revision authority, after merging v4 b35125179 (D-R4-498-06): restacked on the 748.3 KB v4 reached with the sky repaint; raised from 748.3 to 750.0 KB, the measurement of a Node 22.23.4 build of the merged branch: 767,908 bytes (749.91 KB), rounded up to 0.1 KB; CI run 45522504811 measured the same 767,908 bytes. Under the standing approval of 2026-10-10 and the engine and production class exemption (maintainer decision, 2026-11-21).' +
      '\n\nFrames and following (D-R4-467-05, D-R4-467-07): the pair and rotating frames, the follow by id and the frame resolved once per drawn frame are start-up code the renderer reads every frame; raised from 750.0 to 754.8 KB, the measurement by CI of the branch merged with v4 72367dd1f (run 46203774423, head ffeb00c59): 772,852 bytes (754.74 KB), rounded up to 0.1 KB (D-R4-467-08). Under the standing approval of 2026-10-10 and the delegation of 2026-11-25.' +
      "\n\nThe binary star system's planets moved past the stable distance (D-R4-463-05): the corrected scenario keeps its earlier world as revision 1, so the retained row, its geometry and the geometry lookup reach the start-up modules; raised from 750.0 to 750.8 KB, the measurement of a Node 22.23.4 build of the branch over v4 72367dd1f: 768,767 bytes (750.75 KB) against v4's 767,889, rounded up to 0.1 KB; set to CI's figure before review. Maintainer decision, 2026-11-25, under the standing approval of 2026-10-10. Restacked on v4 1c33f1c76: the limit is carried over v4 plus this branch own delta and is to be corrected by CI measurement of the merged branch." +
      "\n\nThe Lagrange lab's retained revision (D-R4-463-07): the corrected scenario keeps its earlier row as revision 1 and its card says three hundredths. CI run 46209542274 measured the branch over the binary star correction (#758 at 887565ae9, over v4 72367dd1f) at 768,910 bytes against #758's 768,767 in run 46203466113 (+143 B). Restacked on v4 97b04e14b (limit 755.6 KB): raised from 755.6 to 755.8 KB, v4's limit plus the branch's own 143 bytes, rounded up to 0.1 KB; to be corrected by CI measurement of the merged branch. Maintainer decision, 2026-11-25, under the standing approval of 2026-10-10." +
      "\n\nThe heliocentric gravity assist's reworded card and hidden ledger line (D-R4-463-15): CI run 46209580410 measured the branch over the Lagrange lab correction (#759 at cf6a70444, over #758 887565ae9) at 768,919 bytes against #759's 768,910 in run 46209542274 (+9 B). Restacked on v4 517f4ff66 (limit 755.8 KB): raised from 755.8 to 755.9 KB, v4's limit plus the branch's own 9 bytes, rounded up to 0.1 KB; to be corrected by CI measurement of the merged branch. Maintainer decision, 2026-11-25, under the standing approval of 2026-10-10." +
      "\n\nThe rogue encounter's retained revision (D-R4-463-13): the corrected scenario keeps its earlier row and asteroid band as revision 1, which old links resolve at start-up. CI run 46209618545 measured the branch over the heliocentric assist correction (#760 at b5a121ca3) at 769,398 bytes against #760's 768,919 in run 46209580410 (+479 B). Restacked on v4 b0b1f5ee1 (limit 755.9 KB): raised from 755.9 to 756.4 KB, v4's limit plus the branch's own 479 bytes, rounded up to 0.1 KB; to be corrected by CI measurement of the merged branch. Maintainer decision, 2026-11-25, under the standing approval of 2026-10-10." +
      "\n\nThe slingshot's retained revision (D-R4-463-17): the corrected scenario keeps its earlier row and layout as revision 1, which old links resolve at start-up. No CI run measured the branch before v4 6eabc822b was merged in (its only completed run stopped before the build), so the limit stayed at v4's 756.4 KB until CI measured the merged branch: run 46300765253 at 524a5a0f2 measured 774,731 bytes (756.57 KB), so the limit is raised from 756.4 to 756.6 KB, the CI figure rounded up to 0.1 KB. Maintainer decision, 2026-11-25, under the standing approval of 2026-10-10." +
      "\n\nSame-seed restart, one undo stack and Back to How It Opened (D-R4-478-02): restacked on v4 ecc732ae7 at 756.6 KB and raised to 759.1 KB by the measured overrun, until CI measures the merged branch, 2,581 bytes of start-up JavaScript (the recording half of the undo stack, the named restores, the new rail names; the applying half and its words load on first use) over v4 72367dd1f on one machine, added to CI's 767,908 bytes for v4: 770,489 bytes, rounded up to 0.1 KB, until CI measures the branch. Under the standing approval of 2026-10-10." +
      '\n\nThe assessed-step lines, revision notices and Teach start merged with v4 6f3aab7fb (D-R4-371-10): raised from 759.1 to 759.2 KB, the measurement by CI of the branch (head a2a922cbb): 777,345 bytes (759.126 KB), rounded up to 0.1 KB. The 759.1 it replaces was the estimate carried until CI measured a merged branch. Under the standing approval of 2026-10-10.' +
      '\n\nThe bodies list, the pin comparison and the keys that move along the list (D-R4-475-02): raised from 759.2 to 762.2 KB, the measurement by CI of the branch (head 1640ac90f): 780,471 bytes, rounded up to 0.1 KB.' +
      '\n\nThe Moon marking picture shown whole on a phone (D-R4-432-02): raised from 762.2 to 763.3 KB, the measurement by CI of the branch (head 8553f0ead): 781,540 bytes (763.22 KB), rounded up to 0.1 KB.' +
      '\n\nThe overlay list and named views (D-R4-468-08): raised from 763.3 to 765.4 KB, carried as the CI measurement of the branch (782,686 bytes) plus the 1,069 bytes the Moon picture added, rounded up to 0.1 KB, until CI measures the merged head.' +
      '\n\nThe instrument band laid out on a phone (D-R4-741-01): raised from 765.4 to 766.3 KB, carried as the CI measurement of the branch over the previous v4 (782,388 bytes, 848 bytes over that base), rounded up to 0.1 KB, until CI measures the merged head.' +
      '\n\nThe evidence tray in the lesson panel (D-R4-368-07): raised from 766.3 to 766.5 KB, the measurement by CI of the branch (head 79d0e3bb8): 784,871 bytes (766.47 KB), rounded up to 0.1 KB.' +
      '\n\nThe sandbox and lesson bridge (D-R4-481-02): raised from 766.5 to 767.6 KB, the measurement by CI of the branch (head 2624b07f3): 785,972 bytes, rounded up to 0.1 KB.' +
      '\n\nThe launch rule, the preview, the mass choice and Orbit this body (D-R4-477-06): raised from 767.6 to 768.4 KB, the measurement by CI of the branch (head b7fd92633): 786,807 bytes (768.37 KB), rounded up to 0.1 KB.' +
      '\n\nThe bodies list start-up module (D-R4-779-01): raised from 768.4 to 769.3 KB, the measurement by CI of the branch (787,755 bytes, 769.29 KB), rounded up to 0.1 KB.' +
      '\n\nThe Solar System comets (D-R4-778-01): raised from 769.3 to 770.1 KB, the measurement by CI of the branch over v4 d9e94c362 (788,568 bytes; 770.1 KB is 788,582 bytes, over it), rounded up to 0.1 KB.' +
      '\n\nThe reference-frame and share-link work, the interface fixes, the lesson text fixes and the lesson panel fixes combined (D-R4-SUPERTRAIN-02): raised from 770.1 to 774.4 KB, the measurement by CI of the branch (792,897 bytes; 774.3 KB is 792,883 bytes, under it), rounded up to 0.1 KB. The interface fixes add a dynamic import of inspectorGate.js, which splits it into its own start-up chunk (58 to 59 start-up files). Under the standing approval of 2026-10-10.' +
      '\n\nThe start-up catalog recovery (D-R4-STARTUP-02): lowered from 774.4 to 774.1 KB, the measurement by CI of the branch (792,630 bytes), rounded up to 0.1 KB.' +
      '\n\nThe sandbox body editor (D-R4-476-02): the property table, the staged edit and the typed fields are start-up code; raised from 774.1 to 775.3 KB, the measurement by CI of the branch (head 66f0f0eee): 793,811 bytes, rounded up to 0.1 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe galaxy, cluster and swarm scenario corrections (D-R4-466-16): the world builder gained two small start-up modules; raised from 775.3 to 776.9 KB, the measurement by CI of the branch (head 696af2865): 795,525 bytes (776.88 KB), rounded up to 0.1 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe four generated black-hole scenes started apart (D-R4-482-CI-01): raised from 776.9 to 777.5 KB, the measurement by CI of the branch (head ec9d5e587): 796,092 bytes (777.43 KB), rounded up to 0.1 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe black-hole population scenes: the stars, layouts and revision entries the corrected scenes need (D-R4-482-CI-03): raised from 777.5 to 780.3 KB, the measurement by CI of the branch (head ff91c6a59): 798,999 bytes (780.27 KB), rounded up to 0.1 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe rocky world drawing (D-R4-469-CI-01): raised from 780.3 to 781.4 KB, the measurement by CI of the branch (head 58b295559): 800,143 bytes (781.39 KB), rounded up to 0.1 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe Home start facts (D-R4-487-CI-01): raised from 781.4 to 781.6 KB, the measurement by CI of the branch (head 55ea4bc13): 800,306 bytes (781.54 KB), rounded up to 0.1 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe gas giant drawing (D-R4-470-CI-01): raised from 781.6 to 784.3 KB, the measurement by CI of the branch (head 4df98d07f): 803,079 bytes (784.25 KB), rounded up to 0.1 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe sandbox workspace rollout (D-R4-483-CI-01): raised from 784.3 to 786.1 KB, the measurement by CI of the branch (head d0bea31d2): 804,883 bytes (786.02 KB), rounded up to 0.1 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe star, white dwarf and neutron star drawing (D-R4-471-CI-01): raised from 786.1 to 791.9 KB, the measurement by CI of the branch (head 4e30c934b): 810,813 bytes (791.81 KB), rounded up to 0.1 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe star and remnant words load on the first selection (D-R4-471-CI-03): lowered from 791.9 to 789.4 KB, the measurement by CI of the branch (head da4f8d399): 808,311 bytes (789.37 KB), rounded up to 0.1 KB. Under the standing approval of 2026-10-10.' +
      '\n\nSaving and sharing a world (D-R4-479-CI-01): raised from 789.4 to 791.6 KB, the measurement by CI of the branch (head 27a727468): 810,576 bytes (791.58 KB), rounded up to 0.1 KB. Under the standing approval of 2026-10-10.' +
      '\n\nSaving and sharing a world, after the variable-key rule moved to its own module (D-R4-479-CI-02): raised from 791.6 to 791.7 KB, the measurement by CI of the branch (head 697ce51db): 810,670 bytes (791.67 KB), rounded up to 0.1 KB. Under the standing approval of 2026-10-10.' +
      '\n\nSaving and sharing a world, after Load said what opened and offered Undo in one message (D-R4-479-CI-04): raised from 791.7 to 791.8 KB, the measurement by CI of the branch (head c7bc231de): 810,801 bytes (791.80 KB), rounded up to 0.1 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe sandbox measure kit (D-R4-480-CI-01): raised from 791.8 to 793.5 KB, the measurement by CI of the branch (head fe8bb4e04): 812,470 bytes (793.43 KB), rounded up to 0.1 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe small-body drawing (D-R4-472-CI-01): raised from 793.5 to 795.7 KB, the production build of the branch (head 72b54fb88) after the drawing code was kept in its start-up chunk: 814,721 bytes (795.63 KB), rounded up to 0.1 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe sandbox scene table and action keys (D-R4-484-CI-01): raised from 795.7 to 797.3 KB, the production build of the branch by the merge queue (head 79db14cbb), which matched CI to the byte on the previous change: 816,333 bytes (797.20 KB), rounded up to 0.1 KB. The action keys and their words are start-up code (the rail label and the shortcut sheet read them at start-up) and so are the disclosure of the Scene table and the action list in js/controls.js; the table itself loads on first use. Under the standing approval of 2026-10-10.' +
      '\n\nThe black hole conventions (D-R4-BHCONV-CI-01): raised from 797.3 to 797.9 KB, the production build of the branch by the merge queue (head aae711d87): 817,010 bytes (797.86 KB), rounded up to 0.1 KB. The words and the drawing of the conventions load with the black hole renderer, but the choice of disc, the canvas sentences and the inspector list are start-up drawing code. Under the standing approval of 2026-10-10.' +
      '\n\nThe black hole conventions, loaded on selection (D-R4-BHCONV-CI-04): raised from 797.9 to 798.5 KB, the production build of the branch by CI (head 621584575): 817,628 bytes (798.46 KB), rounded up to 0.1 KB, which the local build of the merge queue matched. Taking the conventions out of the renderer fetch moved the two sentences the canvas description and the low-tier note need before any selection into the start-up catalogs, and the loader that fetches the conventions on demand is start-up code. Under the standing approval of 2026-10-10.' +
      '\n\nThe drawing style (D-R4-474-CI-01): raised from 798.5 to 800.6 KB, the production build of the branch by CI (head 8ce951829): 819,740 bytes (800.53 KB), rounded up to 0.1 KB, which the local build of the merge queue matched to the byte. The style module and the words of both languages are start-up code because the drawing authorities read the style when they draw; start-up goes from 61 to 62 files. Under the standing approval of 2026-10-10.' +
      '\n\nThe small-body marks following the tier (D-R4-877-CI-01): raised from 800.6 to 801.1 KB, the production build of the branch by CI (head 136eea3e1): 820,247 bytes (801.02 KB), rounded up to 0.1 KB. The low-tier drawing helpers and the override the three drawers read are start-up code because the drawing authorities choose the marks when they draw. Under the standing approval of 2026-10-10.' +
      '\n\nLowered from 801.1 to 784.5 KB (D-R4-439P-02): the production build of v4 at 34ade8fb1 reads 799,234 bytes (780.5 KB) on Node 22.23.5, Linux, and the ceiling is that measurement plus 0.5%, rounded up to 0.1 KB. The 21 KB between the old ceiling and the figure came from the single variable Inter file and the lesson route repairs. Nothing is raised.',
  },
  {
    id: 'deferred',
    label: 'Deferred JavaScript (lazy chunks, gzipped)',
    limit: 3719.0,
    reason:
      'Jumped from 1369 KB to 2105 KB when three.js and Chart.js stopped being ' +
      'CDN requests and became bundled chunks. That is the point of the change ' +
      'rather than a regression - the bytes were always downloaded, they were ' +
      'just downloaded from jsdelivr - and none of it is in the initial ' +
      'download. Loose on purpose: a new lesson or instrument belongs here.\n\n' +
      'Raised from 2400 to 2550 for two reasons that are both the system ' +
      'working. Two investigations and their instruments were added, which is ' +
      'exactly what this budget is loose for; and about forty kilobytes ' +
      'arrived here by being taken OUT of the start-up path, which is the ' +
      'trade the initial budget above asks every new feature to make. Raising ' +
      'this number to absorb something that should have been deferred would ' +
      'be the opposite, and is not what happened.\n\n' +
      'Raised again from 2550 to 2650 on the same accounting. The maneuver ' +
      'planner and the Hohmann lesson are a new instrument and a new lesson, ' +
      'which is what the paragraph above says this budget is loose for; and ' +
      'the 112 inv.* strings that arrived here did so by leaving the start-up ' +
      'path, which took the initial download from 833.3 KB to 825.7. Two of ' +
      'those three numbers moved because something was deferred rather than ' +
      'added, and the initial budget above was not touched.\n\n' +
      'Raised again from 2650 to 2760 on the same accounting, for the ' +
      'evidence notebook. The panel, the capture helpers, the PDF report and ' +
      'the store are a new instrument, which is what this budget is loose ' +
      'for, and every byte of them is behind js/notebookBridge.js - a 2 KB ' +
      'eager module that is a rail button and nothing else. The trade the ' +
      'initial budget demands was made in the same change: the resW, chaosW ' +
      'and energyW widget catalogs moved out of the start-up path, where ' +
      'nothing could render them - js/widgets.js is reached only from the ' +
      'lazy js/investigations.js - and the initial download went DOWN from ' +
      '829.7 KB to 828.6 KB across a feature that added a panel, a report ' +
      'writer and 4.7 KB of CSS. The initial limit was not touched.\n\n' +
      'Raised from 2760 to 2790 for the release-preparation pass, and this ' +
      'one is bug-fix weight rather than a new instrument, so it is itemized ' +
      'rather than waved through. Measured against a190265: +5.4 KB deferred, ' +
      'from clamping the Monte Carlo refinement to its search bounds and ' +
      'keeping the grid fit as a floor; the generation token, inputs key and ' +
      'named run outcomes; the notebook provenance fields the clock fix needs ' +
      '(sim units, the conversion factor, the revision source) and the ' +
      'recorded-provenance precedence; and the prose for all of it in two ' +
      'languages. The initial download moved 822.2 to 823.5 KB and its limit ' +
      'was NOT touched - it still has six kilobytes of headroom, which is the ' +
      'budget that governs what a first-time visitor actually downloads. ' +
      'Nothing was deferred to make this number work and nothing was ' +
      'removed to fit under it.\n\n' +
      'Raised from 2790 to 2860 for the observing-schedule feature, itemized ' +
      'from a fresh build rather than estimated. The Design the Schedule ' +
      'lesson is 17.5 KB and its Spanish shadow 15.3 KB; js/rvCompare.js is ' +
      '4.1 KB and js/rvScheduleControls.js 3.1 KB; the instructor guide entry ' +
      'is about 11 KB inside the portal chunk, and the rvsched.* prose about ' +
      '4.5 KB across two catalogs. A lesson and an instrument is exactly ' +
      'what the paragraph at the top of this reason says this budget is ' +
      'loose for. The trade the initial budget demands was made in the same ' +
      "change and in the same direction: the schedule fields' prose and the " +
      'rules behind them left the start-up path for js/rvScheduleControls.js ' +
      'and the deferred catalog - the synthetic run is opt-in and its ' +
      'section is hidden until it is switched on, which is the moment the ' +
      'panel registers them - and the initial download came back from ' +
      '832.9 KB to 829.8 KB. The initial limit was NOT touched.\n\n' +
      "Raised from 2860 to 2900 for the binary lesson's parameter sweep, " +
      'itemized from a fresh build against 2849.3 KB before it. The six new ' +
      'lesson steps are 15.9 KB of English and 14.6 KB of Spanish - the ' +
      'lesson chunks went 31.8 to 47.7 and 31.5 to 46.1 - and ' +
      "js/experiments/binarySweep.js with the panel's sweep controls and the " +
      'notebook capture is the rest, with about 6 KB of prose in two ' +
      'catalogs. A lesson and an instrument is what the paragraph at the ' +
      'top of this reason says this budget is loose for. The initial download ' +
      "did NOT move: its share of this work is the sweep section's styling, " +
      "and the section is built out of the panel system's existing classes " +
      'so that share is three merged selectors and nothing else. 829.9 KB ' +
      'before, 830.0 KB after, against an untouched 830.0 limit.\n\n' +
      'Raised from 2900 to 2960 for the gravity-assist lesson\u2019s retained ' +
      'comparison and its optional sweep, itemized from two fresh builds: ' +
      '2886.6 KB before, 2948.8 KB after. The English lesson chunk went ' +
      '19.8 to 31.8 KB and its Spanish shadow 19.3 to 29.7 - six new screens ' +
      'and three rewritten ones - and the instructor guide entry took ' +
      'instructorPortal.js from 313.0 to 322.0 KB. The two deferred prose ' +
      'catalogs grew 9.7 and 9.2 KB, and are counted twice because ' +
      'validationWorker.js bundles both of them as well: that one chunk ' +
      'accounts for 18.9 KB of the total on its own. The rest is ' +
      'js/experiments/assistSweep.js, js/experiments/frameRate.js, the ' +
      "panel's two sections and the notebook capture. A lesson and an " +
      'instrument is what the paragraph at the top of this reason says this ' +
      'budget is loose for.\n\n' +
      'The initial download went DOWN across this work, 829.96 KB to ' +
      '829.90, and its limit was NOT touched. The new sections are built out ' +
      "of the panel system's existing classes, so their whole share of the " +
      'stylesheet is one selector added to an existing rule - and three dead ' +
      'selectors left behind by the binary sweep (.binary-sweep-field, ' +
      '.binary-sweep-status, .binary-sweep-table, none of them on any element ' +
      'in index.html) were deleted in the same change, which more than paid ' +
      'for it.\n\n' +
      'Raised from 2960 to 3030 for the controlled pairs in the chaos and ' +
      'Lagrange lessons: 2949.4 KB before, 3012.3 KB after, both from fresh ' +
      'builds. The Butterfly Effect lesson chunk went 19.8 to 32.0 KB and its ' +
      'Spanish shadow 19.3 to 30.0 - the guided actions replaced nine manual ' +
      'steps of prose with a longer explanation of what the numerical control ' +
      'now does and why the old instruction was wrong - and Where Can It Get ' +
      'To? went 16.3 to 20.0 and 17.0 to 20.8 for two new screens. The two ' +
      'deferred prose catalogs grew 12.3 and 11.6 KB and are counted twice, ' +
      'because validationWorker.js bundles both: that chunk alone accounts ' +
      'for 24.2 KB of the total. The rest is js/experiments/neckPair.js, ' +
      "js/experiments/chaosPair.js, the two panels' sections and the notebook " +
      'captures. Two lessons and an instrument is what the paragraph at the ' +
      'top of this reason says this budget is loose for.\n\n' +
      'The initial download did NOT move and its limit was NOT touched: ' +
      '829.9 KB before and after. Neither section brought any styling of its ' +
      "own - the Lagrange one reuses the assist sections' rule and the chaos " +
      "one is built from the bench panel's existing classes - so the " +
      'stylesheet is byte for byte what it was.\n\n' +
      'Raised from 3030 to 3080 for the body-rendering pass, and this one is ' +
      'the trade the initial budget asks for, made in the right direction. ' +
      'The level-of-detail system, the deterministic visual seeds, the two ' +
      'comet tails, the clipped planet and gas-giant surfaces and the ' +
      'compact-object cues put about twelve kilobytes into js/physics.js and ' +
      'three into js/bodyVisuals.js, all of it eager, which took the initial ' +
      'download to 840.7 KB - over. Nothing was raised to absorb that. What ' +
      'paid for it was a leak found while looking for the room: js/main.js ' +
      'statically imported setLessonLocale from the lesson registry, which ' +
      'pulls in the 12.5 KB English lesson manifest, so every visitor who ' +
      'opened the sandbox downloaded the card titles, durations and step ' +
      'counts of eighteen lessons in order to call one setter. It is a ' +
      'dynamic import now. Those 17.7 KB moved from the start-up path into ' +
      'this budget, and the one above went DOWN: 829.0 KB before the ' +
      'rendering work, 823.3 KB after it.\n\n' +
      'To be exact about what this raise is and is not: the 17.7 KB took the ' +
      'deferred total to 3028.6 KB, which is 1.4 KB under the old 3030 ' +
      'limit, not over it. The raise did not rescue a failing check - it ' +
      'bought margin that a budget sitting at 99.95 per cent of itself did ' +
      'not have, on a number that only ever moves in the direction this ' +
      'project wants it to. The measured figure is unchanged by the starfield ' +
      'work, which is entirely eager: 3028.6 KB, 51.4 KB of room.\n\n' +
      'Raised from 3080 to 3250 for the gravitational-wave work, and this ' +
      'one is itemized in two halves because two different things happened.\n\n' +
      'The first half is a debt. Three commits went in with the release gate ' +
      'deferred - the teaching-data validation fix, the classroom activities ' +
      'and the conservation-diagnostics pass - and nobody ran this check ' +
      'against them. Measured from a fresh build at each commit: 3044.1 KB at ' +
      '34bd6f4, the last green gate, and 3103.5 KB three commits later. That ' +
      '59.4 KB was already over the 3080 limit before the work below started, ' +
      'and it is recorded here rather than folded silently into the new ' +
      'number. It is two lessons\u2019 worth of activity content, guides and ' +
      'worksheets in two languages, which is what this budget is loose for; ' +
      'the omission was running the check, not the content.\n\n' +
      'The second half is the gravitational-wave lab: 3103.5 to 3189.2 KB. ' +
      'The waveform model, the timeline, the transform, the seeded noise and ' +
      'the overlap are about 14 KB; the lab panel, its drawing and its state ' +
      'about 22 KB; the bundled GW150914 figure data 23 KB, which is eight ' +
      'published traces at 4096 Hz and is the only reason anything in this ' +
      'feature can be called a measurement; and the prose about 20 KB across ' +
      'two catalogs. A lesson and an instrument is what the paragraph at ' +
      'the top of this reason says this budget is loose for, and the 24-step ' +
      'lesson itself is still to come, which is what the headroom is for.\n\n' +
      'The trade the initial budget demands was made, and it more than paid ' +
      'for itself. The speaker panel, its styling and its state machine added ' +
      'about 7.5 KB of eager JavaScript and CSS, which would have taken the ' +
      'start-up download from 833.8 to 841.3 KB. Nothing was raised. What ' +
      'paid for it was thirteen kilobytes of instrument labels - the ' +
      'dark-matter, transit and black-hole widget families, 243 strings in ' +
      'two languages - which were in the start-up catalog and could not be ' +
      'rendered from it: all three modules are reachable only through ' +
      'js/widgets.js, which only the lazy lesson engine imports. Each now ' +
      'calls ensureDeferredMessages() itself, the way chaosW and resW already ' +
      'did. The initial download is 828.6 KB against an untouched 830.0 ' +
      'limit - lower than the 828.5 KB it was at the last green gate to ' +
      'within a tenth of a kilobyte, across a feature that added a panel, a ' +
      'popover, two instruments and a bundled dataset.\n\n' +
      'Raised again from 3250 to 3350 for the lesson those two instruments ' +
      'exist to serve: 3189.2 to 3280.2 KB, measured from a fresh build. ' +
      'Twenty-four steps of English and their Spanish shadow are about 60 KB ' +
      'between the two lesson chunks; the instructor guide entry is about ' +
      '18 KB inside the portal chunk, which is where every other guide already ' +
      'lives; the notebook capture helper and the gravitational-wave evidence ' +
      'strings are the rest. A lesson is the first thing the paragraph at the ' +
      'top of this reason says this budget is loose for.\n\n' +
      'The initial download did NOT move and its limit was NOT touched: ' +
      '828.6 KB before the lesson and 829.0 KB after, against 830.0. The four ' +
      'hundred bytes are the lesson id in the manifest and its subject tag in ' +
      'the browse metadata, which is the whole of a nineteenth lesson\u2019s ' +
      'share of what a first-time visitor downloads.' +
      '\n\nRaised from 3350 to 3420 for the stellar model and the Stellar ' +
      'Lab: 3280.2 to 3382.6 KB, measured from a fresh build either side. ' +
      'The 102.4 KB is accounted for down to the kilobyte. Fifty-five and a ' +
      'half of it is the model - 46.2 KB of that a single file, the seven ' +
      'thinned MIST tracks in js/data/stellar/mistTracks.js, which is a ' +
      'dataset rather than code and is the reason the tracks were thinned at ' +
      'all. Twenty-seven is the lab itself, two thirds of it the three ' +
      'widgets. The remaining twenty is a hundred and seventy labels in each ' +
      'of two languages, in the deferred half of the catalog where every ' +
      'other instrument\u2019s prose lives.\n\n' +
      'The initial download went DOWN, from 830.0 to 825.7 KB against a limit ' +
      'that has not moved. The lab itself is reachable only through ' +
      'js/widgets.js and cost the start-up path five bytes; what bought the ' +
      'rest was 6.3 KB of stylesheet for classes no HTML or script names any ' +
      'more - the old .sonification-panel among them, replaced by the speaker ' +
      'popover, and the mobile object-type rail, the energy-stats block and ' +
      'the light-curve controls, all of which outlived their markup. ' +
      'tools/ has no dead-CSS check; the sweep that found them was a scan ' +
      'for class names no .js, .html or .mjs in the tree mentions, either ' +
      'literally or as a template-assembled prefix.' +
      '\n\nRaised from 3420 to 3500 for the lesson the lab exists to serve: ' +
      '3382.6 to 3464.2 KB. Twenty-eight steps of English are 44.2 KB and ' +
      'their Spanish shadow 27.6 KB, in two chunks neither of which a visitor ' +
      'fetches unless they open this lesson; the instructor guide is another ' +
      '22.5 KB of source inside the portal chunk, where every other guide ' +
      'already lives. A lesson is the first thing the paragraph at the top of ' +
      'this reason says this budget is loose for, and this is the twentieth.' +
      '\n\nThe initial download did NOT move and its limit was NOT touched: ' +
      '825.7 KB before the lesson and 825.8 after, against 830.0. The hundred ' +
      'bytes are the lesson id in the manifest and its two tags in the browse ' +
      'metadata.' +
      '\n\nRaised from 3500 to 3560 for the evolutionary playback: 3466.3 to ' +
      '3505.1 KB. Fifteen of the thirty-nine is the playback widget, thirteen ' +
      'is a hundred and thirty labels in two languages, six is the endpoint ' +
      'prescriptions and their citations, and four is an eighth MIST track. ' +
      'That last one is the only entry here that is data rather than code, ' +
      'and it is there because a black hole asserted from a mass cut would ' +
      'be teaching the opposite of what the sources say: the 40 solar-mass ' +
      'track is where they agree, and it cost 3.8 KB to stop guessing.\n\n' +
      'The initial download did NOT move and its limit was NOT touched: ' +
      '825.8 KB either side, against 830.0. Every module above is reachable ' +
      'only through js/widgets.js.' +
      '\n\nRaised from 3560 to 3650 for the second stellar lesson: 3513.5 to ' +
      '3601.9 KB. Fifty of the eighty-eight is thirty-four steps of English, ' +
      'thirty-five is their Spanish shadow, and twenty-two is the instructor ' +
      'guide inside the portal chunk. Neither lesson chunk is fetched unless ' +
      'somebody opens that lesson. This is the twenty-first, and a lesson is ' +
      'the first thing the paragraph at the top of this reason says this ' +
      'budget is loose for.\n\n' +
      'The initial download did NOT move and its limit was NOT touched: ' +
      '825.8 KB either side, against 830.0.' +
      '\n\nRaised from 3650 to 3760 for the beginner gravitational-wave lesson, and this one carries a deferral in the other direction. Measured from a fresh build at 418f142: 3608.4 to 3730.7 KB. Of the 122.3 KB, 37 is the lesson chunk itself and 28 its Spanish shadow - twenty-four screens of prose neither of which a visitor fetches unless they open the lesson - and 17 is the instructor guide inside the portal chunk where every other guide already lives. This is the twenty-second lesson, and a lesson is the first thing the paragraph at the top of this reason says this budget is loose for.' +
      '\n\nThe remaining 12.6 KB arrived here on purpose, out of the budget above. lessonFn.* is every sentence a lesson computes - 133 probe rows and answer-checking messages, keyed by what they say - and it was in the start-up catalog where nothing could render it: js/i18n/lesson.js is its only reader, js/investigations.js its only importer, and js/investigationsLoader.js already awaits the deferred catalog before initInvestigations(). Every visitor was downloading all 133 in order to render none.' +
      '\n\nSo the initial download went DOWN across this lesson, and below where it started: 829.8 KB at 418f142, 832.2 KB with the lesson in and the limit breached by 2.2, and 819.6 KB once lessonFn moved - against a limit that has not moved. A dead-CSS sweep was tried first and found nothing; the previous pass had already taken it.' +
      '\n\nRaised from 3760 to 3800 for the main-scene pass over five existing lessons - Weighing the Stars, Black Holes by the Numbers, Finding Planets by Their Tug, The Goldilocks Question and Can You Detect This Planet? Measured from the previous entry: 3730.7 to 3768.1 KB. Most of the 37.4 is prose. The five lessons gained scene instructions, model-limit notes and probe readouts in English and again in Spanish; the instructor guides gained expectations for the new screens and a rewritten model-notes section each, inside the portal chunk where every other guide already lives; and the two new notebook entries - a binary orbit measured off the scene, and a run of horizon trials - brought about forty strings in each of two deferred catalogs, which validationWorker.js bundles as well and so counts twice.' +
      "\n\nRaised from 3800 to 3830 for finishing A Universe of Stars, measured against 0b3a81c: 3781.7 to 3804.5 KB. Two thirds of it is Spanish. The Spanish shadow went 27.7 to 36.6 KB - two new screens, and the star names, which had never been translated: a name is read out on the canvas, in the object list, on the comparison card and in a capture, so twenty-five stage blocks now carry one. The English lesson went 46.8 to 50.9 for the same two screens plus a written explanation on the radius-ratio step. The instrument chunk took 4.0 KB for the shared sample: one resolver both the canvas and the comparison card read, pins that carry an identity, the focus control, and the population panel driving the scene's own brightness cut. The instructor guide took 2.4 KB and the two prose catalogs 2.1, which validationWorker.js bundles as well and so counts again." +
      "\n\nThe initial download did NOT move and its limit was not touched: 821.3 KB before, 821.6 after, against 830.0. Its share of this work is three lines - the control rail counted into the stage fit, the selection-change repaint in the lesson runtime, and the guard that stops a press on the inspector's own header being read as a drag." +
      '\n\nThe code is the small half. js/lesson/barycenter.js is 4.6 KB of pure arithmetic, and the four new stage kinds in js/lessonStage.js - a star pair, a black hole with orbiters, an equal-mass comparison and a star with elliptical planets - are about 9 KB between them. All of it is behind js/widgets.js and js/investigations.js, which only the lazy lesson engine imports.' +
      '\n\nRaised from 3830 to 3870 for finishing the two gravitational-wave lessons, measured against the previous entry: 3804.5 to 3846.4 KB. The beginner lesson gained three screens - a static mass, a pulsing sphere and a binary, each one staged rather than described - and split the observatory screen in two; with its Spanish shadow behind it that is about half the total. js/lesson/gwWavefronts.js is 4.4 KB of pure geometry, and the widget half that drives it - the source selector, the amplification control, the L-shaped arms, and the polarisation and component rows - is another 6. The instructor guide took 4.5 KB inside the portal chunk. The rest is prose in two catalogs, which validationWorker.js bundles as well and so counts twice; the source and polarisation rows are long on purpose, because they are where the lesson says what the model did and did not decide.' +
      "\n\nRaised from 3870 to 3890 for the prediction loops and the legibility pass, measured against the previous entry: 3846.4 to 3874.1 KB. Itemised, because this one is neither a lesson nor an instrument and so is not what the paragraph at the top says this budget is loose for. About twenty-two of it is the loop work: seven new steps across six lessons with their Spanish shadows behind them, the instructor expectations for the two new measurements, and the held-prediction machinery - eighty reveal declarations, the verdict block that shows a reader what they predicted against what happened, and its strings in two catalogs, which validationWorker.js bundles as well and so counts twice. The remaining five are accessibility: every plotted point is now also a row in a table beside the chart, and the object list's role chips are translated - sixty labels in each language, which is the largest single item here and is the price of not showing a Spanish reader an English word beside a Spanish name. Half of what those sixty would have cost was paid back in the same change: the label is derived from the key where derivation is right, and a chip whose label would only repeat the body's own name is not drawn at all.\n\nThe initial download was NOT raised and ended this work inside its untouched limit: 826.7 KB before, 829.4 after, against 830.0. The sixty role labels went to the deferred catalog rather than the start-up one the moment they pushed it over - only the lesson engine reads them, and it is lazy - which is the trade that budget asks every new feature to make.\n\nAnd then put back to 3870, because the /teaching/ pass found the saving that pays for all of it and more. js/activities/activityBridge.js imported the whole showcase page's catalog - its cycle, its journey, its instrument descriptions, its demonstrations, its access notes and its evaluation template, in both languages - in order to put a title on an assignment. None of that prose can be rendered by the application. The `teach.activity.*` half is js/i18n/en.activities.js now and the bridge imports only that; ./en.teaching.js spreads it back in, so the page and every test that reads one catalog are unchanged. 3900.9 KB to 3839.8, which is 30 below the number this was before the raise. The raise above is left on the record rather than deleted: it was real while it stood, and the accounting is worth more than a tidy history." +
      '\n\nThe initial download stayed inside its untouched limit, and the trade this budget asks for was made in the same change: 826.7 KB of 830.0. Its share of the work is the wavefront painter in js/render.js and one overlay slot in js/appState.js. What pays for them went the other way - the five summary.life.* sentences moved out of the start-up catalog into the deferred one, because a lesson overlay is the only thing that reads them and a visitor who never opens a lesson was downloading all five in both languages in order to render none.' +
      '\n\nThe initial download was NOT raised and had room: 819.6 KB before this pass and 821.1 after, against an untouched 830.0. Its share is the barycenter overlay in js/render.js, one state slot, the probe-context accessors, and two options in the event-watch markup - the parts that genuinely have to be there before a lesson opens.' +
      '\n\nRaised from 3870 to 3880 for the v1.0.0 instructor pass, measured at ' +
      '3874.0 KB. Two items, both of them content this budget says it is loose ' +
      'for. Five investigations gained the closing summary every other lesson ' +
      'already had - radial-velocity, what-is-a-gravitational-wave, ' +
      'listening-to-spacetime, a-universe-of-stars and lives-of-stars, each ' +
      'with its Spanish shadow: 9.7 KB of English and 8.8 KB of Spanish source. ' +
      'And js/data/activityTeaching.js went from 10.5 KB to 35.3 KB, which is ' +
      'the larger half: three of the six activity formats had no teaching ' +
      'entry at all and their generated guides printed with no launch link, no ' +
      'setup, no beats and no rubric, and all six gained the preparation, ' +
      'reset, live-simulation, misconception, recovery, accessibility and ' +
      'worksheet-mapping sections the guides now carry. It reaches this budget ' +
      'through dist/js/instructorPortal.js, which is a separate bundle the ' +
      'simulation never loads.\n\n' +
      'The initial download went DOWN in the same change, from 832.3 KB to ' +
      '811.0, against a limit that still has not moved. css/page.css - the ' +
      'stylesheet for /model/, /instructors/, /validation/ and /teaching/, of ' +
      'which index.html links not one rule - had been concatenated into ' +
      'css/app.css all along, so 21 KB of document-page styling was part of ' +
      'what a first-time visitor to the sandbox waited for. It is a page ' +
      'stylesheet now, like css/teaching.css before it. That is the trade this ' +
      'budget asks for: a dashboard fix wanted two kilobytes, and what it got ' +
      'was a sheet deferred rather than a ceiling raised.' +
      '\n\nRaised from 3880 to 3950 for the spherical-astronomy module and ' +
      'the one lesson built on it, measured at 3930.3 KB. Four items, three ' +
      'of them the content this budget says it is loose for. ' +
      'js/observingWindow.js is 43.9 KB of source, and more than half of ' +
      'that is the header and the JSDoc rather than code: the truncated ' +
      'lunar series is a hundred lines of coefficients and the rest is the ' +
      'argument for why time is an argument there and never a reading. Its ' +
      'widget is 15.5 KB, the lesson 28.7 with a 17.0 KB Spanish shadow ' +
      'behind it, and the instructor guide 12.0 inside the portal chunk, ' +
      'which the simulation never loads.\n\nNone of it is reachable from ' +
      'the entry graph, and the chain is short enough to check by hand: the ' +
      'module is imported by the widget, the widget by js/widgets.js, and ' +
      'js/widgets.js by js/investigations.js, which only the lazy lesson ' +
      'engine imports.\n\nThe initial download did NOT move and its limit ' +
      'was not touched: 811.0 KB against 830.0, exactly where it stood ' +
      'before this work. That is the whole of what deferring it was for - a ' +
      'visitor who never opens a lesson downloads none of the above.' +
      '\n\nRaised from 3880 to 3900 for the accessibility-parity pass, measured at ' +
      '3891.0 KB against 3874.1 before it. This one is raised rather than paid ' +
      'for, and the accounting is here because the rule above says to look for ' +
      'a module to defer first. There was nothing to defer: every byte of this ' +
      'work is already behind a dynamic import and none of it is in the ' +
      'start-up path. Itemised, 16.9 KB: js/precisePlacement.js is 6.4 KB, the ' +
      'form that lets a reader build a system by typing a position, a velocity ' +
      'and a mass instead of clicking and dragging; its strings are 2.6 KB of ' +
      'English and 2.7 of Spanish; js/seriesTable.js is 2.1 KB, which renders ' +
      'the numbers behind the light curve, the radial-velocity trace and the ' +
      'rotation curve as a table a screen reader can read; and the rest is the ' +
      'rotation-curve exporter, the one instructional plot that had no CSV.\n\n' +
      'Raised from 3960 to 4030 at integration, for the power-law gravity ' +
      'lesson, which is an accepted v1.1 teaching feature rather than ' +
      'unexplained growth. The arithmetic, all of it from fresh builds of the ' +
      'combined tree: #16 and #17 together measure 3952.4 KB, the power-law ' +
      'work adds 68.9, and the total is 4021.3. 4030 is the next round number ' +
      'above that, and it leaves 8.7 KB rather than the 1.3 that a ceiling of ' +
      '4022 would leave on a figure that generated artifacts alone can move.' +
      '\n\nItemised against the source: js/powerLawGravity.js is 27.8 KB - ' +
      'the model, its potential, the RK4 integrator the lesson measures with, ' +
      'and a header that argues for the reference radius at more length than ' +
      'it implements it - js/powerLawLab.js 12.1 and js/powerLawWidgets.js ' +
      '13.1. The lesson is 33.1 KB of English with a 28.2 KB Spanish shadow, ' +
      'twenty-one screens of which six carry an instrument, and the instructor ' +
      'guide is 158 lines inside the portal chunk, which the simulation never ' +
      'loads. The prose catalogs are counted twice, because validationWorker.js ' +
      'bundles them as well.' +
      '\n\nThe laziness and duplication audit the rule above asks for was done ' +
      'before this was raised and found nothing to reclaim. No power-law ' +
      'module is eager: the chain is js/widgets.js to powerLawWidgets.js to ' +
      'powerLawLab.js to powerLawGravity.js, and js/widgets.js is reached only ' +
      'from the lazy js/investigations.js. The model is bundled exactly once - ' +
      'checked by probing the built chunks for apsidalPrecessionNearCircular ' +
      'and expectedKeplerSlope, which appear in the lesson chunk and nowhere ' +
      'else, so it is not in validationWorker.js the way the prose is. All ' +
      'three modules are reachable and used, so there is no dead file to drop. ' +
      'The one string this lesson adds to js/i18n/en.deferred.js, which four ' +
      'bundles embed, is a lesson count that project-metadata.mjs derives.' +
      '\n\nThe initial download is constrained separately and was not raised: ' +
      '816.5 KB against an untouched 830.0, up 0.1 KB from the tree before ' +
      'this lesson. A visitor who never opens it downloads none of the above.\n\n' +
      'The strings cost four times that before they were moved. ' +
      'js/i18n/en.deferred.js is embedded in four separate bundles - the lazy ' +
      'chunks, the instructor portal, the validation worker - so fifty strings ' +
      'added there are downloaded four times by the reader who needs them and ' +
      'three times by readers who cannot reach the feature at all. They are ' +
      'js/i18n/en.placement.js now, imported by the two lazy modules and ' +
      'registered for the one locale in use, which is the split ' +
      'js/i18n/en.activities.js made for the same reason. Four copies to one.\n\n' +
      'The initial download was NOT raised and did not need to be: 811.0 KB ' +
      'before, 813.0 after, against an untouched 830.0. Its share is the rail ' +
      'button, its two strings, and fromCsv() in js/csv.js - which is what lets ' +
      'a table render the exporter’s own output instead of building rows of ' +
      'its own, so the table on screen and the file a reader downloads cannot ' +
      'be two derivations that disagree.' +
      '\n\nRaised from 3950 to 3960 at integration, and this one is not a ' +
      'feature asking for room - it is arithmetic. The two paragraphs above ' +
      'were each measured on their own branch against a 3874.1 KB baseline, ' +
      'and each fits the ceiling it asked for: the spherical-astronomy work ' +
      'measures 3935.9 of the 3950 it justified, the accessibility-parity work ' +
      '3891.0 of its 3900. Together on the integrated tree they measure ' +
      '3952.4, which is 2.4 KB over the higher of the two. Nothing unexplained ' +
      'grew; the sum of two approved costs is simply larger than either.\n\n' +
      'The laziness audit that the rule above asks for was done before raising ' +
      'this rather than after. Every module either feature added is behind a ' +
      'dynamic import - js/precisePlacement.js, js/seriesTable.js, ' +
      'js/place/preciseFields.js, both placement catalogs, js/observingWindow.js ' +
      'and its widget - and the static import closure from js/main.js reaches ' +
      'none of them. No module became eager: the initial download moved 813.7 ' +
      'to 816.4 KB, which is the rail button, its two strings and fromCsv(), ' +
      'against an untouched 830.0 limit. There was no duplication to recover: ' +
      'the accessibility pass had already removed the largest one it found, ' +
      'moving fifty strings out of js/i18n/en.deferred.js, which four separate ' +
      'bundles embed, into a catalog loaded once.\n\n' +
      'So the honest description of this raise is that v1.1 ships two accepted ' +
      'features whose costs were each accounted for separately, and 3960 is ' +
      'where their sum lands with seven kilobytes to spare. The power-law ' +
      'gravity lesson is deferred to v1.2 for exactly this reason: adding it ' +
      'as well measures about 4005 KB, which is a third feature asking for a ' +
      'third raise, and that is the point at which the rule above says to look ' +
      'for something to defer instead.\n\n' +
      'Raised from 4030 to 4080 for four observed stellar spectra, approved by ' +
      'the owner at integration after the audit below. The arithmetic, from ' +
      'fresh builds: the v1.1 tree measures 4021.3 KB, the spectra as first ' +
      'written add 57.8, one cleanup takes back 6.3, and the total is 4073.0. ' +
      '4080 is the next round number above it and leaves 7.0 KB, the same ' +
      'margin 4030 was chosen for. It is a raise and not a fit: the 4020 this ' +
      'feature was first authorised against predates the power-law lesson, and ' +
      'the v1.1 baseline alone was already over it.' +
      '\n\nItemised by esbuild metafile attribution rather than by probing ' +
      'built files for strings - a probe for a widget id had counted the ' +
      'lesson steps, which name it, as duplicated widget code. The data is ' +
      '15.5 KB in a chunk of its own, reached only by a dynamic import in ' +
      'js/stellarSpectraWidgets.js; the widget and js/stellar/spectrumIndex.js ' +
      'are 9.2 KB, in the widget-registry chunk and nowhere else; the six ' +
      'lesson screens are 12.0 KB of English and 8.9 of Spanish; and the ' +
      'specW strings are 6.6 across the two deferred catalogs. The lesson ' +
      'steps are also in submissionReview.js and the strings in ' +
      'validationWorker.js, for the reasons they always are, and neither of ' +
      'those bundles is counted here.' +
      '\n\nThe audit took one thing back and declined one. Taken: the ' +
      'spectra provenance record - archive, selection, transformations, ' +
      'checksums, 8.4 KB - was inside the lazy data chunk and nothing in the ' +
      'browser read it, so it is js/data/spectra/sdssSpectraProvenance.js now, ' +
      'generated and verified with the data and imported by nothing in js/, ' +
      'which a test enforces. The chunk went from 23.8 KB to 15.8. Declined: ' +
      'moving the specW strings into a feature catalog, as the placement work ' +
      'did. It would save nothing here - the only copy it removes is the one ' +
      'in validationWorker.js - and a lesson widget, unlike a dialog, cannot ' +
      'await its own catalog before it is drawn, so a screen reader could ' +
      'announce a message id as a control label on a resumed lesson.' +
      '\n\nThe data is not thinned to fit. Three samples to one costs at most ' +
      '1.32 percentage points of band depth in the features the lesson uses, ' +
      'against a smallest contrast it asks a reader to see of about six; ' +
      'four to one would cost 2.0, a third of that contrast. The initial ' +
      'download is untouched: 816.5 KB of 830.0 before this feature and after ' +
      'it, and a visitor who never opens the lesson browser downloads none of ' +
      'the above.' +
      '\n\nRaised from 4080 to 4180 for five real mergers in Listening to ' +
      'Spacetime, approved by the owner after the itemisation below. From ' +
      'fresh builds: 4076.8 KB with the lazy-instrument slice, 4174.6 with ' +
      'this lab, 97.8 more. By esbuild metafile attribution: 54.1 KB is the ' +
      'strain - thirty-two seconds from one detector for each of five events, ' +
      'whitened, decimated to 1024 Hz and quantised to 16 bits under a guard ' +
      "that moves the lesson's slice table by under 1%, in a chunk of its own " +
      'behind a dynamic import; 25.8 is seven new screens, 13.5 of English and ' +
      '12.3 of Spanish; 7.5 is the instrument and its constant-Q map ' +
      '(js/gwEventWidgets.js, js/gw/qscan.js); 8.3 is its strings in the two ' +
      'deferred catalogs; the rest is chunk overhead. The 19 KB provenance ' +
      'record is imported by nothing in js/ and is not counted.' +
      '\n\nDeclined: cutting GW170817 from 6.5 s to 3 s. It saves about 7 KB, ' +
      'costs the screen that contrasts its faint track with a brighter noise ' +
      'patch four seconds away, and would still need a raise. The instrument ' +
      'is lazy, and so is the older gravitational-wave family it shares ' +
      'helpers with, so a visitor who opens any other lesson loads less than ' +
      'before this lab, not more (tools/route-budgets.json). The initial ' +
      'download is untouched: 816.6 KB of 830.0 before and after. 4180 leaves ' +
      '5.4 KB.' +
      '\n\nNOT raised for the Orbital System Builder (Prompt 28), measured ' +
      'from fresh builds against c626aa3: 4178.8 KB before, 4179.6 after. By ' +
      'esbuild metafile the builder is 48.5 KB - the panel 18.5 with its own ' +
      'stylesheet, its arithmetic 10.2, its strings 8.7 of English and 9.7 of ' +
      "Spanish, and 1.5 of chunk overhead and the button's Spanish - and it " +
      'is paid for by vendoring only the three.js the 3-D view uses. ' +
      'tools/vendor-deps.mjs re-exported the whole library, and the ' +
      'pre-bundled file had lost the side-effect-free hint that would have ' +
      'let esbuild drop what the view never touches: 529.1 KB of three.js ' +
      "in the 3-D view's chunk became 481.4 (-47.7), and the view draws what " +
      'it drew. That leaves 0.4 KB here. The initial download went 819.4 to ' +
      "820.1 KB against an untouched 830.0: the button, the coordinator's kit " +
      'for the builder and two share-link fixes.' +
      '\n\nThen 13.6 KB back, measured from fresh builds against 4351077: ' +
      '4179.6 KB to 4166.0. The English catalog carried 139 lessonFn.* ' +
      'entries - the sentences a lesson computes - and every one of them was ' +
      'keyed on its own text, so js/i18n/lesson.js, which returns a ' +
      'sentence unchanged when the locale has no entry, rendered exactly the ' +
      'same English without them. They are gone; the Spanish translations ' +
      'keep the same ids. Every lesson route is 13.6 KB lighter with them, ' +
      'because the lesson engine awaits this catalog before its first step.\n\n' +
      'Then 49.7 KB back, measured from fresh builds: 4164.5 KB to 4114.8, ' +
      'with no ceiling touched. esbuild writes every non-ASCII character as an ' +
      'escape by default - six bytes for an em dash, four for an accented ' +
      'vowel - and the Spanish catalogs and lesson shadows are made of them. ' +
      'build.js now sets charset: utf8 for the application bundle, so the ' +
      'characters are written as themselves, two or three bytes each. Module ' +
      'scripts are always decoded as UTF-8, so it is the same program. The ' +
      'figure is the raw bytes this budget counts; compressed, the escapes ' +
      'were already cheap, so the saving on the wire is a good deal smaller. ' +
      'The initial download went 796.8 to 796.2 KB.' +
      '\n\nRaised from 4180 to 4300 for the light and spectra lessons ' +
      '(Prompt 83) and the science prompts queued behind them, on the ' +
      "owner's direct instruction 'go with option 1' after the itemised " +
      'proposal: the lesson Color and Temperature and its instruments took ' +
      'the deferred total from 4108.5 to 4174.0 KB with the remaining parts ' +
      'of the prompt (a spectrum viewer and two lessons, about 100 KB) still ' +
      'to come. Every byte is behind a dynamic import; the initial download ' +
      'is untouched. Further raises are itemised the same way.' +
      '\n\nMeasured gzipped from 2026-10-09 (Carl approved the change in the ' +
      'queue session), not raw. Every limit above this paragraph is in raw ' +
      'kilobytes. Raw bytes had stopped tracking what a reader downloads: ' +
      'writing catalog key prefixes once (#209) took 45.7 KB off the raw total ' +
      'and almost nothing off the wire, so recoveries bought room the reader ' +
      'never saw. The figure is each deferred chunk gzipped on its own at ' +
      "zlib's default level, as a static host serves it, summed by build.js " +
      'into .build-report.json (deferredJsGzipBytes). At v2 6277240 the ' +
      'deferred JavaScript was 4174.0 KB raw and 1513.0 KB gzipped (Node 24; ' +
      'Node 20, which CI runs, compresses about 0.2% smaller). The limit keeps ' +
      'exactly the room the 4300 KB raw ceiling gave: 1513.0 x 4300 / 4174.0 = ' +
      '1558.7, rounded up to 1559. The raw total is still printed beside it, ' +
      'and is still what the README quotes, because raw sizes are the same on ' +
      'every Node.' +
      '\n\nRaised from 1559 to 1573.8 KB gzipped for What a Spectrum Is Made Of ' +
      'and the Kirchhoff demonstrator (Prompt 83, part 3), measured at ' +
      '1,611,524 bytes (1573.75 KB; 4330.9 KB raw) after merging v2. Under ' +
      "the owner's standing size-budget approval (2026-10-10); " +
      'D-BUDGET-04. The initial download is untouched (789.0 of 830 KB).' +
      '\n\nRaised from 1573.8 to 1637.9 KB gzipped for the five sky ' +
      'investigations (Prompt 89) with their Spanish, depths, instrument family ' +
      'and guides, measured at 1,677,161 bytes (1637.85 KB; 4492.4 KB raw) ' +
      'after merging v2 ce3d2e8. Under the same standing approval; ' +
      'D-BUDGET-07.' +
      '\n\nRaised from 1637.9 to 1693.6 KB gzipped for Prompt 92 part 2 (D-BUDGET-09, the standing size-budget approval): the galactic instrument family (js/galacticWidgets.js, the galactic model and its words) and three investigations with their Spanish and depth files, which the composer, course-packs, course-builder, kit and submission bundles each carry. The three Gaia and rotation-curve packs are fetched sidecar files (gaia/*.json) and are in no bundle. Measured 1,734,208 bytes gzipped after merging v2 ae4815f, 1693.56 KB, an overrun of 55.66 KB (1,733,851 bytes, 1693.21 KB, on the branch before the merge); with the rows in modules, copied into three bundles, the overrun was 112.55 KB.' +
      '\n\nRaised from 1736.2 to 1773.6 KB gzipped for Prompt 94 (D-BUDGET-13, the standing size-budget approval): the lensing instrument family (js/lensingWidgets.js, its words and the lensing kernel) and three investigations with their Spanish and depth files, which the composer, course-packs, course-builder, kit and submission bundles each carry. Measured 1,816,142 bytes gzipped after merging v2 797c7c6 (#248), 1773.58 KB, an overrun of 37.38 KB. No authentic light curve ships, so there is no data pack to move out.' +
      '\n\nRaised from 1773.6 to 1811.5 KB gzipped for Prompt 95 (D-BUDGET-15, the standing size-budget approval): the interiors instrument family (js/interiorsWidgets.js, its words and the stellar kernel with its Worker) and three investigations with their Spanish and depth files, which the composer, course-packs, course-builder, kit and submission bundles each carry. Measured 1,854,886 bytes gzipped after merging v2 cc30621e (#249), 1811.41 KB, an overrun of 37.8 KB. No data pack ships, so there is nothing to move to a sidecar.' +
      '\n\nRaised from 1811.5 to 1870.3 KB gzipped for Prompt 96 part 2 (D-BUDGET-17, the standing size-budget approval): the variable-star instrument family (js/variableWidgets.js, its words and the variables kernel) and four investigations with their Spanish and depth files, which the composer, course-packs, course-builder, kit and submission bundles each carry. Measured 1870.3 KB gzipped (5089.9 KB raw) after merging v2 782b326, an overrun of 58.8 KB. The two TESS light curves, the Cepheid table and the class sample are fetched sidecar files (variables/*.json) and are in no bundle.' +
      '\n\nRaised from 1870.3 to 1872 KB gzipped for the cosmology kernel, ' +
      'its lazy pack loaders and the forward model (Prompt 91, part 1), ' +
      'measured at 1,916,873 bytes (1871.95 KB; 5093.6 KB raw) after merging ' +
      "v2 3d655eb. Under the owner's standing size-budget approval (" +
      '2026-10-10); D-BUDGET-19. The packs themselves are sidecar files.' +
      '\n\nRaised from 1872 to 1927.4 KB gzipped for Prompt 91 part 2 (D-BUDGET-20, the standing size-budget approval): the cosmology instrument family (js/cosmologyWidgets.js and its words), four investigations with their Spanish and depth files and the First Rung step, which the composer, course-packs, course-builder, kit and submission bundles each carry. Measured 1,973,616 bytes gzipped (1927.36 KB, 5233.9 KB raw) after merging v2 b888735, an overrun of 55.36 KB. The four data packs are fetched sidecar files (cosmology/*.json) and are in no bundle.' +
      '\n\nRaised from 1927.4 to 1935.7 KB gzipped for Prompt 97 (D-BUDGET-22, the standing size-budget approval): the six named sequences with their reasons and depth labels in both languages, ten ladders and feedback texts on numeric steps in ten investigations and their Spanish shadows, the short-route derivation in the assignment builder, and the three course packs (js/data/courses/*.js, lazy files the course home, builder and composer routes carry). Measured 1,982,123 bytes gzipped (1935.67 KB, 5258.4 KB raw) after merging v2 916f933, an overrun of 8.27 KB.' +
      '\n\nRaised from 1935.7 to 1938.6 KB gzipped for Prompt 86 (D-BUDGET-24, the standing size-budget approval): the detector kernel and the ccd forward model, which the forward-model registry carries into the bundles that import it. Measured 1,985,098 bytes gzipped (1938.57 KB, 5266.0 KB raw), an overrun of 2.87 KB. The detector instruments are not registered until a lesson uses them (D-CALIB-02).' +
      '\n\nRaised from 1938.6 to 1986.2 KB gzipped for Prompt 86 part 2 (D-BUDGET-25, the standing size-budget approval): the detector instrument family (js/detectorWidgets.js and its words), three investigations with their Spanish and depth files, and their instructor content, which the composer, course-packs, course-builder, kit and submission bundles each carry. Measured 1986.1 KB gzipped (5396.6 KB raw, rounded up to 1986.2), an overrun of 47.6 KB.' +
      '\n\nRaised from 1986.2 to 1988.3 KB gzipped for the Pantheon+ pack record (js/data/observations/pantheonPlusHd.js, its citations and licence record, a lazy chunk behind loadPantheonPlus; D-RIGHTS-04 and D-BUDGET-27, the standing size-budget approval). Measured 2,035,956 bytes gzipped (1988.24 KB, 5400.9 KB raw) after merging v2 78f44b4, an overrun of 2.04 KB. The 1,701 rows are a fetched sidecar (cosmology/pantheon-plus-hd.json) and are in no bundle.' +
      '\n\nLowered from 1988.3 to 1973.8 KB gzipped by the budget-recovery pass (D-BUDGET-28): esbuild wrote a sourceMappingURL comment at the end of every chunk, a 40-byte hash that does not compress, about 36.8 bytes gzipped on each of the 401 deferred chunks. build.js now emits the maps without the comment (sourcemap: external); the .map files are still written. Measured 2,021,119 bytes gzipped (1973.75 KB, 5384.1 KB raw), 14,758 bytes fewer than the 2,035,877 of v2 707f278f. The initial download also fell, 789.0 to 786.8 KB; its 830 KB ceiling was not touched.' +
      '\n\n' +
      'The formula language (Prompt 100) took the deferred total from 1973.8 ' +
      'KB (D-BUDGET-28) to 1987.9 KB gzipped (5417.5 KB raw), 14.1 KB: the ' +
      'language itself is 5.8 KB (tools/formula-size.mjs), the question grader ' +
      '0.4 KB more, and the rest is its words in two languages, the ' +
      'Observatory and notebook forms, the composer field and the derived ' +
      'entry. The initial download did not move (789.0 KB). D-BUDGET-29, under ' +
      'the standing size-budget approval of 2026-10-10.' +
      '\n\n' +
      'Raised from 1987.9 to 1988.0 KB gzipped for Prompt 101 (D-BUDGET-COMPUTE-01, ' +
      'the standing size-budget approval): the compute-capsule notebook source ' +
      'and its words in the deferred catalogs, on top of the formula language.\n\n' +
      'The 3-D lab on the platform (Prompt 105) took it from 1988.0 to 1989.2 ' +
      "KB gzipped (5421.1 KB raw), 1.2 KB: the lab's evidence panel and its " +
      'words, the scenario-pack link reader, the embed bridge, the forward ' +
      "models' 3-D bridge, the course pack's guide items and the 3-D " +
      'comparison source. The initial download did not move (786.8 KB). ' +
      'D-BUDGET-30, under the standing size-budget approval of ' +
      '2026-10-10.' +
      '\n\n' +
      'Raised from 1989.2 to 2004.5 KB gzipped for Prompt 102 ' +
      '(D-BUDGET-COMPUTE-02, the standing size-budget approval): two ' +
      'notebooks and their inputs, two investigations with their Spanish ' +
      'shadows and instructor guides, and one course-pack unit, in the ' +
      'deferred catalogs and lesson chunks, measured after merging v2 at ' +
      '4a7d3ed (5463.1 KB raw). The initial download did not move (786.8 KB).' +
      '\n\nDeclarative scenario geometry (Prompt 108, slice 1) took it from 2004.5 ' +
      'to 2006.4 KB gzipped (5468.8 KB raw), 1.9 KB: the geometry validator and the pack compiler for it (js/scenarioPack.js), the Studio words for the block, and the table and expander in js/scenarios.js, less the hand-built blocks they replace in js/world/build.js. The initial download did not move (787.5 KB). D-BUDGET-GEOM-01, under the standing size-budget approval of 2026-10-10.' +
      '\n\nPrompt 107 slice 1 (the investigation chooser moved to ' +
      'js/investigations/browser.js, no behavior change) took it from 2006.4 ' +
      'to 2006.8 KB gzipped (5469.0 KB raw), 0.4 KB: the new module boundary. ' +
      'The initial download did not move (787.5 KB). D-BUDGET-31, under the ' +
      'standing size-budget approval of 2026-10-10.' +
      '\n\n' +
      'Raised from 2006.8 to 2030.3 KB gzipped for the compute packages ' +
      '(D-BUDGET-COMPUTE-03, the standing size-budget approval, measured ' +
      'overrun 23.5 KB): three notebooks and their catalogue entries, three ' +
      'investigations with their Spanish shadows and instructor guides, and ' +
      'three course-pack items, in the deferred catalogs and lesson chunks. ' +
      '5533.5 KB raw. The initial download did not move.' +
      '\n\nPrompt 106 (the mission lab and Sky Lab on the platform), measured on v2 at 65ee9c3, took it from 2030.3 to 2030.7 KB gzipped (5534.7 KB raw), 0.4 KB: the made-record, notebook, My work, course and figure-builder readers for a mission and the words for them, with the evidence panel and address code kept as lazy files of their own. The initial download did not move (787.5 KB). D-BUDGET-32, under the standing size-budget approval of 2026-10-10.' +
      '\n\nPrompt 107 slice 2 (the finish flow and report moved to ' +
      'js/investigations/finish.js, no behavior change), measured on v2 at ' +
      '31320aa, took it from 2030.7 to 2031.7 KB gzipped (5536.1 KB raw), ' +
      '1.0 KB: one more lazy chunk, and the report writer compresses apart from ' +
      'its former neighbors. The initial download did not move (787.5 KB). ' +
      'D-BUDGET-33, under the standing size-budget approval of ' +
      '2026-10-10.' +
      '\n\nPrompt 108, slice 2 (six scenarios declared as data), measured on v2 at dde3b92, took it from 2031.7 to 2032.6 KB gzipped (5538.6 KB raw, measured 2032.541), 0.9 KB (D-BUDGET-GEOM-02, the standing size-budget approval; measured on Node 24, CI on Node 20 reads lower). The declarations, validator branches and expander are in js/scenarios.js and js/scenarioPack.js; about 370 lines of hand-built blocks left js/world/build.js. No request ceiling moved.' +
      '\n\nPrompt 108, slice 3 (ten laboratory scenarios declared as data), measured on v2 at 5eaf6ef8, took it from 2032.6 to 2033.2 KB gzipped (5540.8 KB raw, measured 2033.168 on Node 24 against 2032.533 for v2 itself; CI on Node 20 reads lower), 0.6 KB (D-BUDGET-GEOM-03, the standing size-budget approval). The rule parameters, the declaration rows and the expander changes are in js/world/build.js, js/scenarios.js and js/scenarioPack.js; about 650 lines of hand-built blocks left js/world/build.js. No request ceiling moved.' +
      '\n\nPrompt 108, slice 4 (nine scenarios declared as data: the galaxy discs, the cluster, the belts, a tidal disruption and two black hole scenarios), measured on v2 at d065a21, took it from 2033.2 to 2033.4 KB gzipped (5540.7 KB raw, measured 2033.379 on Node 24 after a fresh node build.js; v2 itself measures 2032.971; CI on Node 20 reads lower), 0.2 KB (D-BUDGET-GEOM-04, the standing size-budget approval). Seven named rules and their parameters are in js/world/build.js and js/scenarioGeometry.js; about 470 lines of hand-built blocks left js/world/build.js. No request ceiling moved.' +
      '\n\nPrompt 112 (the schedule comparison searches in the inference Worker, js/rvCompareSearch.js), measured on v2 at e8ea9a2, took it from 2033.4 to 2034.0 KB gzipped (5541.3 KB raw, measured 2033.919 on Node 24), one new lazy module and the call into it. The initial download is 792.7 KB of 830.0. D-BUDGET-PERF-01, under the standing size-budget approval of 2026-10-10.' +
      '\n\nPrompt 108, slice 5 (five placement-entangled scenarios declared as data: a place stage, three rules, the validator for both), measured on v2 at 73c8290, took it from 2034.0 to 2034.2 KB gzipped (5542.1 KB raw, measured 2034.127 on Node 24 after a fresh node build.js on the branch merged with v2 at 73c8290; v2 itself measures 2033.865 the same way; CI on Node 20 reads lower), 0.2 KB (D-BUDGET-GEOM-05, the standing size-budget approval). About 90 lines of hand-built blocks left js/world/build.js, which the application loads at start-up (initial download 792.6 KB); the validator and the rule schemas are in js/scenarioGeometry.js, which the Studio loads. No request ceiling moved.' +
      '\n\nPrompt 107 step 2b slice 2 (the planet, gas giant, asteroid, debris, comet and black hole drawers moved out of js/physics.js into js/bodyDraw.js; the spatial hash folded into js/physics.js), measured on v2 at 5cb03b4, took it from 2034.2 to 2034.3 KB gzipped (5542.4 KB raw, measured 2034.263 on Node 24 after a fresh node build.js on the branch merged with v2; v2 itself measures 2034.110; CI on Node 20 reads lower), 0.1 KB (D-DECOMP-11, the standing size-budget approval of 2026-10-10). The initial download is 792.7 KB of 830.0; no request ceiling moved.' +
      "\n\nPrompt 108, slice 7 (the tidal disruption's stub as a place rule, the Studio group's reworded label and caution in both languages), measured on v2 at 2bea147, took it from 2034.3 to 2034.4 KB gzipped (5542.5 KB raw, measured 2034.365 on Node 24 after a fresh node build.js on the branch merged with v2; v2 itself measures 2034.266; CI on Node 20 reads lower), 0.1 KB (D-BUDGET-GEOM-07, the standing size-budget approval of 2026-10-10). The initial download is 793.0 KB of 830.0; no request ceiling moved." +
      '\n\nPlot stage 3b (the energy chart, the light curve and the radial-velocity trace ported to js/plot/chart.js, D-PLOT-02), measured on v2 at 93737a56, took it from 2034.4 to 2041.0 KB gzipped (the CI build, on Node 22, measures 2,089,945 bytes gzipped, 2040.962 KB, an overrun of 6.6 KB rounded up to 0.1; the local Node 24 build, which compresses larger, measured 2042.244 KB, 5560.0 KB raw, after merging v2; v2 itself measures 2034.2) (D-PLOT-04, the standing size-budget approval of 2026-10-10): the series chart (js/plot/chart.js, 6.2 KB gzipped), its words (js/i18n/en.chart.js and es.chart.js, registered by js/plot/mount.js in one chunk with the chart) and its PNG (js/plot/export.js, 1.3) are lazy chunks fetched when a chart is built, and the mount is the rest. Chart.js is still shipped for the bench charts, so nothing came back yet; stage 4 removes it. The initial download fell, 793.7 to 791.4 KB of 830.0; no request ceiling moved.' +
      '\n\nPrompt 127 (the accessible HTML report builder, js/htmlReport.js, and its download button), measured on CI Node 22 at run 39035194510, took it from 2041.0 KB to 2044.395 KB gzipped (2,093,460 bytes), an overrun of 3,476 bytes; the limit is raised to 2044.4 KB under the standing approval for size budgets (D-R9-09).' +
      '\n\nPrompt 190 (the claim instrument family, js/claimWidgets.js and its words, and the three measurement investigations in four shared files), measured on a Node 22 scratchpad copy of the branch merged with v3 at d61da28b, took it from 2044.4 to 2045.322 KB gzipped (the CI figure on the PR head, 2,094,410 bytes; 2,094,385 on the local Node 22 copy), an overrun of 944 bytes over the 2044.4 KB ceiling; the limit is raised to 2045.4 KB under the standing approval for size budgets (D-R10-67). The initial download is unchanged at 817,209 bytes; no request ceiling moved.' +
      '\n\nPrompt 191 (the imaging instrument family, js/imagingWidgets.js and its words, and the three image investigations in the four shared files), measured on CI Node 22 at run 40186699085: 2,155,188 bytes gzipped (2104.7 KB), an overrun of 60,848 bytes over the 2,094,340 of v3; the limit is raised to 2104.7 KB under the standing approval for size budgets (D-R10-72). The family is built once per page bundle that reaches js/widgets.js (the app, composer and course-packs), three copies of about 31 KB, as every lazy family is (claimWidgets: three of about 8 KB); the initial download is 817,251 bytes; no request ceiling moved.' +
      '\n\nPrompt 193 (the Jupiter-moons instrument family, js/jovianWidgets.js and its words, the satellite kernel in js/satellites/, and the investigation Weighing Jupiter From Its Moons in four satellite-sequence files), measured on CI Node 22 at run 40214303517 on 4bb5ad5e: 2,183,239 bytes gzipped (2132.1 KB), an overrun of 28,027 bytes (27.4 KB) over the 2104.7 KB limit; the limit is raised to 2132.1 KB under the standing approval for size budgets of 2026-10-10 (D-R10-74), exactly the measured overrun rounded up to 0.1 KB. The family is built once per page bundle that reaches js/widgets.js, as every lazy family is; the initial download is 798.1 KB; no request ceiling moved.' +
      '\n\nPrompt 200, the rest (the atmosphere instrument family, js/atmosphereWidgets.js and its words, the two atmosphere investigations in four shared files and the validation group), measured on CI Node 22 at run 40316540024 on a13f4a04: 2,204,958 bytes gzipped (2153.3 KB), an overrun of 21.2 KB over the 2132.1 KB limit (the first measurement, run 40272601891 on bb7aa5a0, was 2,204,689 bytes; the sequence prose added since, trimmed again, is the difference); the limit is raised to 2153.3 KB under the standing approval for size budgets of 2026-10-10 (D-R10-82), exactly the measured overrun rounded up to 0.1 KB. The family is built once per page bundle that reaches js/widgets.js; the initial download is 798.1 KB.' +
      '\n\nPrompt 195 part 3 (the crater instrument family, js/craterWidgets.js and its words, and the three crater investigations in the four shared measurement-sequence files), measured on CI Node 22 at run 40501328919 on 3b634512: 2,262,141 bytes gzipped (2209.1 KB), an overrun of 57,162 bytes (55.8 KB) over the 2153.3 KB limit; the limit is raised to 2209.2 KB under the standing approval for size budgets of 2026-10-10 (D-R10-86), exactly the measured overrun rounded up to 0.1 KB. The family is built once per page bundle that reaches js/widgets.js; the initial download is 798.1 KB; no request ceiling moved.' +
      '\n\nPrompt 204, part 2 (the ring and tide instrument family, js/tidesWidgets.js and its words, the three investigations Why Rings?, Tides That Move the Moon and Io’s Fire appended to the four shared satellite-sequence files, the two scale-model scenarios Ring Gap and Roche Pass in js/world/tidalSystems.js and js/data/tidePresets.js, and the registration data), measured on Node 22 on the tree merged with v3 at 0209abc0 (the Node 22 build of its first run, before the merge, matched CI to 2 bytes): 2,290,099 bytes gzipped (2236.5 KB), an overrun of 27.3 KB over the 2209.2 KB limit; the limit is raised to 2236.5 KB under the standing approval for size budgets of 2026-10-10 (D-R10-89), exactly the measured overrun rounded up to 0.1 KB, to be confirmed on CI. The family is built once per page bundle that reaches js/widgets.js; the initial download is 801.6 KB of 830.0.' +
      "\n\nPrompt 191 part 3 (the two field instruments of the imaging family, js/imagingField.js, and the investigation What Is in This Field? in the four shared measurement-sequence files), measured on a Node 22 scratchpad copy of the branch merged with v3 4e03e547: 2,320,710 bytes gzipped (2266.4 KB), an overrun of 29.9 KB over the 2236.5 KB limit; the limit is raised to 2266.4 KB under the standing approval for size budgets of 2026-10-10 (D-R10-97), exactly the measured overrun rounded up to 0.1 KB, and CI's figure replaces this one. The initial download is 801.6 KB, unchanged; no request ceiling moved." +
      '\n\nPrompt 194 part 2 (the sun instrument family, js/sunWidgets.js and its words, and the two Sun investigations in the four shared atmosphere-sequence files), measured on CI Node 22 on the rebuild of this branch by the queue (a6c0dbf7): 2,364,460 bytes gzipped (2309.04 KB; a Node 22 copy measured 2,364,415), an overrun of 42.7 KB over the 2266.4 KB limit; the limit is raised to 2309.1 KB under the standing approval for size budgets of 2026-10-10 (D-R10-94), exactly the measured overrun rounded up to 0.1 KB. The family is built once per page bundle that reaches js/widgets.js; the initial download is 801.6 KB; no request ceiling moved.' +
      '\n\nPrompt 202 (the eclipse and phase slice of the atmosphere family: the kernel quadrature, emission and phase and the seeded synthetic data, the two instruments atmosphere-eclipse and atmosphere-phase and their words, and the two investigations How Hot Is the Day Side? and Phases and Albedo appended to the four shared atmosphere-sequence files, with their per-lesson paths), measured on a Node 22.23.4 copy of the branch on v3 162c87c3: 2,384,729 bytes gzipped (2328.84 KB), an overrun of 19.8 KB over the 2309.1 KB limit (base build on the same copy: 2,364,450 bytes), raised to exactly that figure rounded up to 0.1 KB (2328.9) under the standing size approval of 2026-10-10 (D-R10-202-01). Eight new lazy chunks (the per-lesson paths). Nothing was deferred to make the number work; the transmission piece was not built.' +
      "\n\nPrompt 205, part B (the Goldilocks lesson's upper depth, nine steps in js/data/investigations/depth/goldilocks-question.js and its Spanish shadow, and the threshold-limits instrument family, js/habitabilityLimitsWidgets.js with its two word files), measured on a Node 22 copy of this branch merged with v3 c2a3a158: 2,401,899 bytes gzipped (2345.60 KB), an overrun of 16.8 KB over the 2328.9 KB limit; the limit is raised to 2345.7 KB under the standing approval for size budgets of 2026-10-10 (D-R10-205-04), exactly the measured overrun rounded up to 0.1 KB. The depth files and the family are lazy and never precached; the initial download is 801.6 KB; no request ceiling moved." +
      "\n\nPrompt 198, part 3 (the two small-body investigations, The Gaps in the Belt and How Fast Does It Spin?, in the four shared satellite-sequence files with their depth and Spanish shadows and per-lesson paths, and the instrument family js/smallBodiesWidgets.js with its two word files), measured on a Node 22 copy of this branch merged with v3 13dc5cae: 2,453,449 bytes gzipped (2395.94 KB), an overrun of 50.3 KB over the 2345.7 KB limit; the limit is raised to 2396.0 KB under the standing approval of 2026-10-10 (D-R10-198-05, decided by the coordinator under Carl's night delegation), exactly the measured overrun rounded up to 0.1 KB. The lessons, the family and the thumbnails are lazy and never precached; the initial download is unchanged at 801.6 KB; no request ceiling moved." +
      "\n\nPrompt 206 (the three connecting planetary investigations, The Scale of the Solar System, Moons of the Giants and Comets and the Sun, with their Spanish shadows and instructor guidance in js/data/investigations/planets-sequence.js, the Planets and the Sun sequence and the Solar System and the Sun course package), measured on a Node 22 copy of this branch at v3 d284b83f: 2,473,002 bytes gzipped (2415.04 KB), an overrun of 19.1 KB over the 2396.0 KB limit; the limit is raised to 2415.1 KB under the standing approval of 2026-10-10 (D-R10-206-06), exactly the measured overrun rounded up to 0.1 KB. The investigations are lazy and never precached; the initial download is unchanged at 801.6 KB.\n\nPrompt 209 (the instrument library, invisible: two units in js/units/registry.js, a name in js/names.js and one line in js/platform/manifest.js, which the start-up and many route graphs import; the table, its validator and the adapters are imported by no shipped page and are never precached), measured on a Node 22 copy of this branch at v3 b32076cb: 2,473,072 bytes gzipped (2415.11 KB) against 2,472,997 before it, an overrun of 0.01 KB over the 2415.1 KB limit; the limit is raised to 2415.2 KB under the standing approval of 2026-10-10 and Carl's delegation of 2026-10-28 (D-R10-209-03), exactly the measured overrun rounded up to 0.1 KB. The initial download is 801.6 KB (820,884 bytes against 820,880)." +
      '\n\nPrompt 208 (telescopes and resolution over the existing PSF: the optics and telescope kernel files in js/kernels/detector/, the telescope panel family js/telescopeWidgets.js with js/telescopeField.js and its words, and What a Telescope Resolves with its Spanish, deeper steps and instructor guidance in js/data/investigations/telescope-sequence.js), measured by CI on Node 22 at the PR head: 2,494,466 bytes gzipped (2436.002 KB; 2,494,402 bytes on the local Node 22 copy before the bundle rebuild), an overrun of 20.9 KB over the 2415.2 KB limit; the limit is raised to 2436.1 KB under the standing approval of 2026-10-10 (D-R10-208-06), exactly the measured overrun rounded up to 0.1 KB. All of it is lazy and never precached; the initial download is unchanged at 801.6 KB.' +
      '\n\nPrompt 210 (exposure planning: the planner panel family js/exposureWidgets.js with js/exposureField.js, the facility adapter js/instruments/exposure.js and exposureSky.js, the extended CCD-equation kernel js/kernels/detector/snr.js, the four upper-depth steps of Signal, Noise and Exposure in js/data/investigations/depth/signal-noise-and-exposure.js and its Spanish shadow, and Plan an Exposure with its Spanish and instructor guidance in js/data/investigations/exposure-sequence.js), measured on a Node 22.23.4 copy of this branch merged with v3 726a7ddb: 2,518,932 bytes gzipped (2459.89 KB) on the local Node 22 copy and 2,519,005 bytes (2459.96 KB) on CI at the rebuild 607d09ca by the queue, an overrun of 23.9 KB over the 2436.1 KB limit; the limit is raised to 2460.0 KB under the standing approval of 2026-10-10 (D-R10-210-03), exactly the measured overrun on CI rounded up to 0.1 KB. All of it is lazy and never precached; the initial download is unchanged at 801.6 KB.' +
      "\n\nPrompt 211 (detector effects II, invisible: the effects and sampling kernel files in js/kernels/detector/, the detector-effects panel js/effectsWidgets.js with js/effectsField.js and its words, and The Saturated Star with its Spanish, deeper steps and instructor guidance in js/data/investigations/saturated-star-sequence.js), measured by CI on Node 22 at the PR head: 2,543,131 bytes gzipped (2483.53 KB; 2,543,111 bytes on the local Node 22 copy of the branch merged with v3 596505a6 before the bundle rebuild), an overrun of 23.6 KB over the 2460.0 KB limit; the limit is raised to 2483.6 KB under the standing approval of 2026-10-10 and Carl's delegation of 2026-10-28 (D-R10-211-02), exactly the measured overrun rounded up to 0.1 KB. All of it is lazy and never precached; the initial download is unchanged at 801.6 KB." +
      "\n\nPrompt 214 (observing strategy: the kernel js/kernels/strategy/, the adapter js/instruments/strategy.js, the strategy panel family js/strategyWidgets.js with js/strategyField.js and its words, Why the Period Is Wrong and the upper depth of Design the Schedule with their Spanish and instructor guidance in js/data/investigations/strategy-sequence.js, and the registrations), measured on a Node 22.23.4 copy of this branch merged with v3 4187aeda (Prompt 211 merged): 2,568,856 bytes gzipped (2508.65 KB), an overrun of 25.1 KB over the 2483.6 KB limit; the limit was raised to 2508.7 KB under the standing approval of 2026-10-10 and Carl's delegation of 2026-10-28 (D-R10-214-03), and then to 2508.8 KB on CI's figure for the queue's rebuild 098580f5, 2,568,943 bytes gzipped (2508.73 KB, an overrun of 25.13 KB), exactly the CI overrun rounded up to 0.1 KB. All of it is lazy and never precached; the initial download is unchanged at 801.6 KB (820,884 bytes)." +
      "\n\nPrompt 212 (photometric calibration, invisible: the calibration kernel js/kernels/detector/photcal.js, its adapter js/instruments/photcal.js, the nights js/photcalField.js, the panel js/photcalWidgets.js with js/photcalKeep.js and its words, and Counts to Magnitudes with its Spanish, deeper steps and instructor guidance in js/data/investigations/photometric-calibration-sequence.js), measured by CI on Node 22 at the PR head: 2,598,210 bytes gzipped (2537.31 KB; 2,598,243 bytes on the local Node 22 copy of the branch merged with v3 b5eb7e53 (Prompt 214)), an overrun of 28.6 KB over the 2508.8 KB limit; the limit is raised to 2537.4 KB under the standing approval of 2026-10-10 and Carl's delegation of 2026-10-28 (D-R10-212-02), exactly the measured overrun rounded up to 0.1 KB. All of it is lazy and never precached; the initial download is unchanged at 801.6 KB.\n\nPrompt 213 stacked on Prompt 212 (v3 74944fa9), measured on a Node 22.23.4 copy of this branch merged with it: 2,628,833 bytes gzipped (2567.22 KB), an overrun of 29.9 KB over the 2537.4 KB limit; the limit was raised to 2567.3 KB, exactly the measured figure rounded up to 0.1 KB, under the standing approval of 2026-10-10 and Carl's delegation of 2026-10-28 (D-R10-213-03, restated at the stacked figure)." +
      "\n\nPrompt 215 (survey design and design an observation: the survey kernel js/kernels/survey/, its adapter js/instruments/survey.js, the survey panel family js/surveyDesignWidgets.js with js/surveyDesignField.js, js/surveyDesignPlan.js and the words in both languages, and Deep or Wide?, Two Telescopes One Question and Propose an Observation with their Spanish, deeper steps and guides in the one closure file js/data/investigations/survey-sequence.js). Raised from 2567.3 to 2600.9 KB: measured 2,663,233 bytes gzipped (2600.8 KB) on a Node 22.23.4 copy stacked over v3 3165d8a4, an overrun of 33.5 KB, raised to the measured figure rounded up to 0.1 KB, under the standing approval of 2026-10-10 and Carl's delegation of 2026-10-28 (D-R10-215-03)." +
      "\n\nPrompt 216 (observing and instruments closeout: five connecting investigations, Which Instrument for Which Question?, The Sky Background, Coordinates and Time at Depth, A Night at the Telescope and From Photons to a Number, with their Spanish, deeper steps and the lesson catalogs and course data in both languages, the Observing and instruments sequence and the observing lab course rebuilt around it, all lazy chunks) 2674.7 KB, measured 2,738,841 bytes gzipped on a Node 22.23.4 copy stacked over v3 482d0727 (Prompt 217 merged): 44.95 KB over the previous ceiling of 2629.7, raised by exactly the overrun rounded up to 0.1 KB (45.0) under the standing approval of 2026-10-10 and Carl's delegation of 2026-10-28 (D-R10-216-04)." +
      "\n\nPrompt 231 (exoplanet investigations II: four connecting investigations, One Planet, Every Method, What Kinds of Planets Exist?, The Transit That Was a Star and Planning a Transit Campaign, in the one closure file js/data/investigations/exoplanet-sequence.js with their Spanish shadows, deeper steps and instructor content, no new instrument and no data) 3046.8 KB, measured at 3,119,835 bytes gzipped on a Node 22.23.4 build over v3 b67a8d23: 36.4 KB over the previous ceiling of 3010.4, raised by exactly the overrun rounded up to 0.1 KB under the standing approval of 2026-10-10 and Carl's delegation of 2026-10-28, approved at that exact figure by the coordinator (D-R10-231-06)." +
      "\n\nPrompt 233 (Gaia parallax workflows, invisible: the distance, zero-point and cut kernels js/kernels/galactic/astrometry.js, zeropoint.js and cuts.js, and the two Gaia packs' version 1.1.0 modules with eight more columns each; no lesson, panel or instrument in this PR) 3047.9 KB, measured by CI at 3,120,965 bytes gzipped (3047.82 KB; 3,120,887 bytes, 3047.74 KB, on a Node 22.23.4 build over v3 57b65157): 1.02 KB over the previous ceiling of 3046.8, raised by exactly CI's overrun rounded up to 0.1 KB (the grant is 1.1 KB on the 0.1 KB step) under the standing approval of 2026-10-10 and Carl's delegation of 2026-10-28, approved by the queue at that figure (D-R10-233-07)." +
      "\n\nPrompt 233 Part B (How far, and how sure? and What Gaia does not see: the two panels js/gaiaWidgets.js and js/gaiaField.js with their strings, and two investigations in English and Spanish at three depths with instructor materials in the one closure file js/data/investigations/gaia-sequence.js) 3090.8 KB, measured by CI at 3,164,926 bytes gzipped (3090.75 KB; 3,164,799 bytes, 3090.62 KB, on a local Node 22.23.4 build over v3 a9c654a2): 42.9 KB over the previous ceiling of 3047.9, raised by exactly the measured overrun rounded up to 0.1 KB under the standing approval of 2026-10-10 and Carl's delegation of 2026-10-28 (D-R10-233-09). The figure is CI's, applied at the queue's instruction." +
      "\n\nThe Oort correction (the cos b factor in js/kernels/galactic/motion.js and js/galactic/model.js, and the corrected numbers and one added sentence in The Rotating Disk, its Spanish shadow and its quantitative step, D-R10-235-05) 3091.1 KB, measured by CI (run 41889236794, on the queue's rebuilt bundle 7b92fb73) at 3,165,265 bytes gzipped (3091.08 KB; a local Node 22.23.4 build over v3 22943756 read 3,165,287 bytes): 0.2 KB over the previous ceiling of 3090.9, raised by exactly CI's overrun rounded up to 0.1 KB under the standing approval of 2026-10-10 and Carl's delegation of 2026-10-28 (D-R10-235-06). The figure is CI's, applied at the queue's instruction." +
      "\n\nPrompt 250 (the galaxy-cluster kernel and its validation group, invisible; the kernel is imported by no shipped module, the one build-visible change is the validation group's lazy entry) 3091.2 KB, measured by CI (run 42174741480, on the queue's rebuilt bundle 00009db6) at 3,165,333 bytes gzipped: 47 bytes over the previous ceiling of 3091.1 KB (3,165,286 bytes; a local Node 22.23.4 build read 3,165,206), raised by exactly CI's overrun rounded up to 0.1 KB under the standing approval of 2026-10-10 and Carl's delegation of 2026-10-28 (D-R10-250-06). The figure is CI's, applied at the queue's instruction." +
      "\n\nPrompt 277 (Home's first-week mode, a collection's firstWeek and more fields, the kit's first-week controls and paragraph in both languages, and the record the course home leaves) 3092.2 KB, measured at 3,166,366 bytes gzipped (3092.16 KB) on a Node 22.23.4 build over v3 325f7ff5: 978 bytes over the previous ceiling of 3091.2 KB (3,165,388.8 bytes), raised by exactly the measured overrun rounded up to 0.1 KB under the standing approval of 2026-10-10 (D-R10-277-02). The lazy code is Home's mode in js/welcome.js, js/library/firstWeek.js, the course home's hand-over, the editor's controls and the two languages of the kit's paragraph and of three refusals; the initial download is 804.4 KB of 830.0." +
      "\n\nPrompt 278 (accessibility sweep I: a window moved without a drag in js/windowMove.js, the spacetime view's camera pad, the sandbox's view pad, the Observatory table's run of rows, the 3-D lab's camera module and the words for them in both languages) 3094.1 KB, measured at 3,168,344 bytes gzipped (3094.09 KB) on a Node 22.23.4 build over v3 d94370d2, and the same 3,168,344 bytes again on the tree merged with v3 732c1b65: 1,932 bytes over the previous ceiling of 3092.2 KB (3,166,412.8 bytes), raised by exactly the measured overrun rounded up to 0.1 KB under the standing approval of 2026-10-10 (D-R10-278-02). The initial download is 805.2 KB of 830.0." +
      "\n\nPrompt 276 part 2 (the lazy module js/investigations/recovery.js with the generated hint ladder and its words in both languages, the lesson panel's prerequisite advice in js/investigations/next.js, the attempts record, and the list across investigations in js/myWork/evidenceView.js and evidenceReview.js) 3097.1 KB, measured at 3,171,429 bytes gzipped (3097.10 KB) on a Node 22.23.4 build over v3 0d41713f (#584 merged): 3,071 bytes over the previous ceiling of 3094.1 KB (3,168,358.4 bytes), raised by exactly the measured overrun rounded up to 0.1 KB under the standing approval of 2026-10-10 (D-R10-276-04), re-measured on the merged tree and never added to the earlier figure. The measurement leaves 1 byte; CI's zlib has read some tens of bytes below a local figure (3,168,304 against 3,168,344 on v3 0d41713f), so CI has more room than this." +
      "\n\nPrompt 275 Part B (the report composed from marked evidence: the made record of kind report and its stamp in js/myWork/made.js, the one line of js/notebook/ledgerReport.js that reads it and `cr` in js/submission/submissionToken.js; the composer and its card are page-route modules in the idle install and are not in this number) 3097.4 KB, measured by a local Node 22.23.4 build on this branch merged with v3 035373f0 at 3,171,736 bytes gzipped (3097.40 KB): 305.6 bytes over the previous ceiling of 3097.1 KB (3,171,430.4 bytes), rounded up to 0.1 KB under the standing approval of 2026-10-10 and Carl's delegation of 2026-10-28 (D-R10-275-04). The figure is local; CI's may differ by tens of bytes, and the queue re-measures after the next merge of v3." +
      "\n\nPrompt 280 (the series chart's description and sound: js/plot/describe.js, js/plot/access.js, js/sonify/series.js, js/sonify/buffer.js and js/lesson/held.js, all in one lazy chunk set fetched after a chart on a screen has drawn; 3,171,737 bytes (3097.4 KB) to 3,182,205 bytes (3107.62 KB) gzipped on a Node 22.23.4 build of this branch over v3 ecc6fb5a, so the limit moves to 3107.7 KB, the measured overrun rounded up to 0.1 KB, under the standing approval of 2026-10-10 (D-R10-280-02). The figure is local; CI's may differ by tens of bytes, and the queue re-measures after the next merge of v3." +
      '\n\nPrompt 280 fix (js/plot/describe.js writes an uncertainty needing over 20 decimals in scientific notation, so toFixed is never asked for more than 100 digits; D-R10-280-06) 3,182,338 bytes gzipped (3107.75 KB) on a Node 22.23.4 build over v3 fa6604eb: 53 bytes over the previous ceiling of 3107.7 KB (3,182,284.8 bytes), so the limit moves to 3107.8 KB, the measured overrun rounded up to 0.1 KB, under the standing approval of 2026-10-10. The figure is local; the queue re-measures after the next merge of v3.' +
      "\n\nPrompt 283 (the mobile sweep: js/observatory/loupe.js, one module for the loupe of the marks, the photometry stamp and the pixel image, the photometry handles, and the series chart's touch cursor with its two steps in js/plot/chart.js; D-R10-283-02) 3,182,629 bytes gzipped (3108.04 KB) on a Node 22.23.4 build over v3 66c0e04a and 3,182,588 bytes (3107.996 KB) in CI (run 43091198087, the figure that gates), 3 B over the previous limit of 3107.8 KB in CI's reading rounded up, so the limit is raised to 3108.0 KB, the exact overrun rounded up to 0.1 KB, under the standing approval of 2026-10-10. The figure is local; the queue re-measures after the next merge of v3." +
      "\n\nPrompt 284 (offline at scale: the offline note, the archive observation restored after a reload, My work's share sheet and import estimate in js/myWorkPage.js, and the parts contract; D-R10-284-07) 3,182,596 bytes gzipped in CI (run 43106839760, the figure that gates), 4 B over the previous limit of 3108.0 KB (3,182,592 B), so the limit is raised to 3108.1 KB, the exact overrun rounded up to 0.1 KB, under the standing approval of 2026-10-10." +
      "\n\nPrompt 286 (Help II: the glossary definitions, 81 terms in both languages as the lazy modules js/explain/terms.en.js and terms.es.js, the term markup js/glossaryTerms.js, the where-to-check table js/explain/where.js, the H key in js/explainers.js, the problem note's provenance lines and the Teach page's kernel table; D-R10-286-05) 3,200,392 bytes gzipped (3125.38 KB) on a Node 22.23.4 build over v3 b4ac1b70, 17,796 bytes over the 3108.1 KB ceiling, so the limit moves to 3125.4 KB, the measured overrun rounded up to 0.1 KB, under the standing approval of 2026-10-10. The initial download did not move. The figure is local; CI measures slightly differently and is the gate." +
      "\n\nPrompt 285 (reduced computation modes: the tier's sizes and their readers in js/quality.js, the fit panel's low-tier line and button, the image panel's release, the ledger caps in js/observatory/imageImport.js, massSum's draws; D-R10-285-06) 3,200,441 bytes gzipped measured here on Node 22.23.4 over v3 4c856fa2, 32 B over the previous limit of 3125.4 KB (3,200,409 B), so the limit is raised to 3125.5 KB, the exact overrun rounded up to 0.1 KB, under the standing approval of 2026-10-10." +
      '\n\nFactual corrections to about twenty-five lessons in English and Spanish (reworded text only, D-R4-300-27): the limit is raised from 3125.5 to 3125.9 KB, the exact overrun measured on CI (309 B over 3,200,512 B) rounded up to 0.1 KB, under the standing approval of 2026-10-10 and a maintainer decision of 2026-11-16, after the added wording was trimmed twice. CI (run 43798082531) measured 3,200,821 bytes gzipped; the Node 22.23.4 build on macOS measured 3,200,774, 47 B lower, so the first raise to 3125.8 KB left it 2 B over.' +
      '\n\nThe lesson route without the star model and the catalogue (D-R4-310-02): the limit is raised from 3125.9 to 3129.7 KB, the exact overrun measured on CI (run 43875844166, 3,204,747 bytes gzipped, 3129.64 KB, 3.74 KB over) rounded up to 0.1 KB, under the standing approval of 2026-10-10 and a maintainer decision of 2026-11-16. The overrun is the gzip cost of the new chunk boundaries (the stage module, the loaders beside the registry, the lesson browser); the initial download is unchanged at 811.3 KB.' +
      '\n\nThe inspector card, Settings and rotation curve loading on first use (D-R4-311-03): the limit is raised from 3129.7 to 3156.8 KB, the overrun measured on CI (3,232,496 bytes gzipped, 3156.73 KB), under the standing approval of 2026-10-10 and a maintainer decision of 2026-11-16. Code that was in the start-up chunks is now in lazy chunks and counts as deferred; the initial download falls from 811.3 to 731.3 KB.' +
      '\n\nThe plot, ellipse, import and black-hole stage code loading only where a lesson uses it (D-R4-318-03): the limit is raised from 3156.8 to 3157.9 KB, the exact overrun measured on CI (run 44015173061, 3,233,666 bytes gzipped, 3157.88 KB) rounded up to 0.1 KB, under the standing approval of 2026-10-10. The new lazy chunks cannot be size-neutral (they gzip to 4,041 B against about 2,780 B recovered from the chunks the code left); the start-up and initial download are unchanged.' +
      '\n\nReading capture, the take-reading button and its provenance (D-R4-319-06): the limit is raised from 3157.9 to 3161.7 KB, the exact overrun measured on CI (run 44040634652, 3,237,530 bytes gzipped) rounded up to 0.1 KB, under the standing approval of 2026-10-10.' +
      '\n\nLinked plot views (D-R4-322-05): the limit is raised from 3161.7 to 3169.6 KB, the exact overrun measured on CI (run 44077680533, 3,245,639 bytes gzipped, 3169.57 KB) rounded up to 0.1 KB, under the standing approval of 2026-10-10. The lesson graph and the Observatory are separate builds, so the lesson graph carries its own copy of the shared plot component.' +
      '\n\nBody names and the selection cue (D-R4-336-02): the limit is raised from 3169.6 to 3169.9 KB, the exact overrun of a Node 22 build over v4 091aa6186 (3,245,883 bytes gzipped, 3169.8 KB) plus the offset CI usually adds, rounded up to 0.1 KB, under the standing approval of 2026-10-10.' +
      '\n\nThe lesson canvas, controlled runs and event window changes taken together (D-R4-TRAIN-01): the limit is raised from 3169.9 to 3178.2 KB, the exact overrun at CI (3,254,459 bytes gzipped, 3178.2 KB) rounded up to 0.1 KB, under the standing approval of 2026-10-10. The three are raised once, together, so that one CI run judges all of them.' +
      '\n\nThe prediction evidence, sandbox workspace, plot reading size and lazy gate selection changes taken together with the lesson canvas train (D-R4-TRAIN-02): the limit is raised from 3178.2 to 3183.7 KB, the exact overrun at CI (3,260,094 bytes gzipped, 3183.7 KB) rounded up to 0.1 KBary and CI reads a few tens of bytes higher, under the standing approval of 2026-10-10. The changes are raised once, together, so that one CI run judges all of them.' +
      '\n\nA world seen close (D-R4-448-06): the limit is raised from 3183.7 to 3184.0 KB, the exact overrun of a Node 22 build over v4 1ed519a17 (3,260,367 bytes gzipped, 3183.95 KB) rounded up to 0.1 KB, under the standing approval of 2026-10-10.' +
      '\n\nCrowded-scene drawing (D-R4-450-07): the limit is raised from 3184.0 to 3184.3 KB, the exact overrun of a Node 22 build over v4 dc0112f6b (3,260,637 bytes gzipped, 3184.22 KB) rounded up to 0.1 KB, under the standing approval of 2026-10-10.' +
      '\n\nOverlay, Library, lesson type, instrument start, reading feedback and lesson layout changes taken together (D-R4-TRAIN-03): the limit is raised from 3184.3 to 3188.7 KB, the exact overrun of a Node 22 build over v4 5c9942253 (3,265,116 bytes gzipped, 3188.59 KB) rounded up to 0.1 KB plus 0.1 KB because the margin is under 50 bytes, under the standing approval of 2026-10-10.' +
      '\n\nOrbit geometry and sizes (D-R4-447-07): the limit is raised from 3188.7 to 3199.6 KB, the exact overrun of a Node 22 build over v4 6852131e7 (3,276,315 bytes gzipped, 3199.53 KB) rounded up to 0.1 KB, under the standing approval of 2026-10-10.' +
      '\n\nBarycenter marker, frame and source statement (D-R4-TRAIN-04): raised from 3199.6 to 3202.2 KB, a Node 22 build over v4 6852131e7 with the orbit geometry change measuring 3,278,935 bytes gzipped (3202.08 KB), rounded up to 0.1 KB plus 0.1 KB because the margin is under 50 bytes, under the standing approval of 2026-10-10.' +
      '\n\nLesson figures drawn from the model (D-R4-TRAIN-04, D-R4-457-03), listed separately for the maintainer: raised from 3202.2 to 3206.9 KB, the measurement by CI of the combined branch (run 44415955830) at 3,283,804 bytes gzipped (3206.84 KB) rounded up to 0.1 KB. The change was asked to raise no ceiling; the raise was adopted as a maintainer decision of 2026-11-18 (D-R4-457-03).' +
      "\n\nDesktop layout, the Moon and transit-fit rework, and Io's Fire and Tides That Move the Moon taken together (D-R4-TRAIN-05): the limit is raised from 3206.9 to 3215.8 KB, the measurement by CI of the combined branch (3,292,942 bytes gzipped, 3215.76 KB) rounded up to 0.1 KB, under the standing approval of 2026-10-10. This replaces the separate raises the Moon and Io branches recorded (D-R4-330-09, D-R4-331-05)." +
      "\n\nKepler's Laws, the transit lesson and Weighing the Stars taken together (D-R4-TRAIN-06): the limit is raised from 3215.8 to 3225.7 KB, the exact overrun of a Node 22 build over v4 c5705767f (3,303,045 bytes gzipped, 3225.63 KB) rounded up to 0.1 KB, under the standing approval of 2026-10-10. This replaces the separate raises the three branches recorded (D-R4-328-05, D-R4-329-05, D-R4-332-08). CI then measured 3,303,165 bytes (3225.75 KB, run 44551414337) after the answer key learned estimate steps, so the limit is 3225.8." +
      '\n\nThe lesson walk repairs taken together (D-R4-TRAIN-08): raised from 3225.8 to 3226.1 KB, the measurement by CI of the combined branch (bf32e882f): 3,303,516 bytes gzipped (3226.09 KB), rounded up to 0.1 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe low-tier frame cost repair (D-R4-COI-02): raised from 3226.1 to 3226.2 KB, the measurement by CI of the branch merged with v4 ef760870 (run 44844706105): 3,303,620 bytes gzipped (3226.19 KB), rounded up to 0.1 KB. Under the standing approval of 2026-10-10.' +
      "\n\nThe lesson link's frame hold (D-R4-439-04): raised from 3226.2 to 3226.3 KB, the measurement by CI of the branch merged with v4 c34f4c9a (run 44864250726): 3,303,635 bytes gzipped (3226.206 KB), rounded up to 0.1 KB. Under the standing approval of 2026-10-10." +
      '\n\nThe combined lesson framing, links, reset and saving branch (D-R4-TRAINA-03): raised from 3226.3 to 3233.3 KB, the measurement by CI of the branch (head f51518237): 3,310,838 bytes gzipped (3233.24 KB), rounded up to 0.1 KB. Under the standing approval of 2026-10-10.' +
      '\n\nWhat pulls on what (D-R4-459-07): the relation, the scene statement and the inspector row, carried into every bundle that builds the engine; raised from 3233.3 to 3234.5 KB, the measurement by CI of the branch merged with v4 b2424e160 (run 44966228334): 3,312,125 bytes gzipped (3234.50 KB), rounded up to 0.1 KB. Under the standing approval of 2026-10-10.' +
      "\n\nThe pinned lesson step (D-R4-342-06): the pin rule in the stage gate and every setup step's declared speed and start state; raised from 3234.5 to 3235.3 KB, the measurement of a Node 22.23.4 build of the branch merged with v4 9d4aa6fd: 3,312,934 bytes gzipped (3235.29 KB), rounded up to 0.1 KB. Under the standing approval of 2026-10-10." +
      '\n\nThe combined stars and computing lessons (D-R4-TRAINB-08): raised from 3235.3 to 3251.0 KB, the previous limit plus the 15.7 KB the branch adds over v4 93007c242 (CI measured 3,328,164 B, 3250.16 KB, against v4 3234.5 KB before the pinned lesson step landed). Under the standing approval of 2026-10-10.' +
      '\n\nThe low tier cuts the full world (D-R4-343-05): the cut and the low-tier draws row of the binary-orbit tool; raised from 3235.3 to 3235.5 KB on v4 93007c24 (3,313,081 bytes gzipped); on the branch merged with v4 93295b2e, CI measures 3,329,004 bytes gzipped (3250.98 KB), inside the v4 limit of 3251.0, so no further raise. Under the standing approval of 2026-10-10.' +
      '\n\nThe solar system scale, comets, moons and missing mass lessons (D-R4-TRAINC-03): raised from 3251.0 to 3258.4 KB, the measurement by CI of the branch (run 45018162713, d5de9d3d1): 3,336,518 bytes gzipped (3258.32 KB), rounded up to 0.1 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe same branch merged with v4 e16734ec6 (D-R4-TRAINC-07): raised from 3258.4 to 3258.5 KB, the measurement by CI of the branch (head a0735a120): 3,336,664 bytes gzipped (3258.46 KB), rounded up to 0.1 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe combined finding-planets, binary-star and tides lessons (D-R4-TRAINC1-02): raised from 3251.0 to 3258.0 KB, the measurement by CI of the branch (head 4037bbe17): 3,336,093 bytes gzipped, 3257.903 KB, rounded up to 0.1 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe quiet lesson canvas keeps Settings and precise placement beside its More (D-R4-TRAINC1-05): raised from 3258.0 to 3258.2 KB, the measurement of a Node 22 build of the combined branch, 3,336,342 bytes gzipped (3258.13 KB), rounded up to 0.1 KB; the dock code in js/lessonCanvas.js. Under the standing approval of 2026-10-10.' +
      '\n\nThis branch merged with v4 78e15afaf (D-R4-TRAINC1-05): v4 holds 3258.5 KB for the solar system scale and missing mass lessons, and the quiet canvas and combined planet, binary star and tides lessons add the 7.1 KB above it (grants dm 6.9 and du 0.2), so the limit is 3265.6 KB, the measurement by CI of the merged branch (head 64731fa43). Under the standing approval of 2026-10-10.' +
      '\n\nResuming a lesson at its scene (D-R4-367-11): raised from 3265.6 to 3266.1 KB, the previous limit plus the 0.5 KB the branch adds over v4 (CI measured 3,329,600 bytes gzipped, 3251.5625 KB, against 3,329,004 on v4 before the branch merged with the solar system lessons; set again from the run on the merged branch). Under the standing approval of 2026-10-10 and the engine and production class exemption (maintainer decision, 2026-11-21).' +
      "\n\nThe Mars, orbit locking and habitable zone lessons, merged with v4 10088f53 (D-R4-TRAINC2-03, -04, -06): PROVISIONAL, raised from 3266.1 to 3274.5 KB, v4's limit (3266.1, after the planet, binary star, tides and resuming lessons) plus the 8.4 KB this branch added over v4 e16734ec (CI measured 3,337,403 bytes at 7f6188ca, 3,337,549 bytes at f3ff895c and 3,352,525 bytes, 3273.95 KB, at b8fcabca, the branch merged with v4 cb43cf13). Set to the CI measurement of the merged head under the standing approval of 2026-10-10 when it arrives." +
      "\n\nThe inspector and conservation readouts (D-R4-461-03): the shared primary rule, the orbit and radius rows and the energy readout, carried into every bundle that builds the engine; raised from 3265.6 to 3269.4 KB, the measurement of a Node 22.23.4 build of the branch merged with v4 cb43cf134: 3,347,815 bytes gzipped (3269.35 KB), rounded up to 0.1 KB; set to CI's figure before review. Engine and production class (maintainer decision 2026-11-22) under the standing approval of 2026-10-10." +
      "\n\nInspector readouts after merging v4 10088f53c (D-R4-461-04): raised from 3266.1 to 3270.1 KB, CI's figure rounded up to 0.1 KB (3,348,491 bytes gzipped, 3270.01 KB; a Node 22.23.4 build of the merged branch read 3,348,437); this replaces the 3269.4 of D-R4-461-03, measured over an older v4. Set again from the CI figure before review. Under the standing approval of 2026-10-10 and the engine and production class exemption (maintainer decision, 2026-11-21)." +
      '\n\nReadouts that agree with the state, after merging v4 f258bdf29 (D-R4-461-04): restacked on the 3274.5 KB that v4 reached: CI measured 3,357,032 bytes gzipped (3278.35 KB) on the merged branch, so 3278.4 KB, a 3.9 KB grant (eb). Under the standing approval of 2026-10-10 and the engine and production class exemption (maintainer decision, 2026-11-21).' +
      "\n\nSize, scale and transit geometry stated honestly (D-R4-344-06): the lesson's Sizes button, the corrected Spanish and deferred text and the Sizes table's stated real radii; raised from 3265.6 to 3266.2 KB, the measurement of a Node 22.23.4 build of the branch merged with v4 cb43cf134: 3,344,494 bytes gzipped (3266.11 KB), rounded up to 0.1 KB; set to CI's figure before review. Production class (maintainer decision 2026-11-22) under the standing approval of 2026-10-10." +
      '\n\nHonest sizes after merging v4 10088f53c (D-R4-344-07): raised from 3266.1 to 3266.8 KB, the measured overrun rounded up to 0.1 KB (3,345,103 bytes gzipped on a Node 22.23.4 build of the merged branch, 3266.702 KB); this replaces the figures of D-R4-344-06, measured over an older v4. Set again from the CI figure before review. Under the standing approval of 2026-10-10 and the engine and production class exemption (maintainer decision, 2026-11-21).' +
      '\n\nHonest sizes after merging v4 f258bdf29 (D-R4-344-07): restacked on the 3274.5 KB v4 reached: CI measured 3,353,634 bytes gzipped (3275.03 KB) on the merged branch, so 3275.1 KB, a 0.6 KB grant (ea). Under the standing approval of 2026-10-10 and the engine and production class exemption (maintainer decision, 2026-11-21).' +
      '\n\nHonest sizes after merging v4 0bf376ee9 (D-R4-344-08): restacked on the 3278.4 KB v4 reached with the encounter rules and the inspector readouts: CI measured 3,357,574 bytes gzipped (3278.88 KB) on the merged branch (a Node 22.23.4 build read 3,357,651), so 3278.9 KB, a 0.5 KB grant (ea). Under the standing approval of 2026-10-10 and the engine and production class exemption (maintainer decision, 2026-11-21).' +
      '\n\nOne scenario revision authority (D-R4-498-02): raised from 3266.1 to 3267.0 KB, the measured overrun rounded up to 0.1 KB (3,345,341 bytes gzipped on a Node 22.23.4 build of the branch on v4 10088f53c, 3266.93 KB); set again from the CI figure before review. Under the standing approval of 2026-10-10 and the engine and production class exemption (maintainer decision, 2026-11-21).' +
      '\n\nOne scenario revision authority, after merging v4 f258bdf29 (D-R4-498-02): restacked on the 3274.5 KB v4 reached: CI measured 3,353,912 bytes gzipped (3275.305 KB) on the merged branch, so 3275.4 KB rounded up, a 0.9 KB grant (eh). Under the standing approval of 2026-10-10 and the engine and production class exemption (maintainer decision, 2026-11-21).' +
      '\n\nOne scenario revision authority, after merging v4 0bf376ee9 (D-R4-498-03): restacked on the 3278.4 KB v4 reached with the inspector readouts: a Node 22.23.4 build of the merged branch measured 3,357,890 bytes gzipped (3279.19 KB), so 3279.2 KB rounded up, and grant eh becomes 0.8 KB; set again from the CI figure before review. Under the standing approval of 2026-10-10 and the engine and production class exemption (maintainer decision, 2026-11-21).' +
      '\n\nOne scenario revision authority, after merging v4 07f80351f (D-R4-498-04): restacked on the 3278.9 KB v4 reached with honest sizes: a Node 22.23.4 build of the merged branch measured 3,358,473 bytes gzipped (3279.76 KB), so 3279.8 KB rounded up, and grant eh becomes 0.9 KB; set again from the CI figure before review. Under the standing approval of 2026-10-10 and the engine and production class exemption (maintainer decision, 2026-11-21).' +
      '\n\nThe nudge test, its strings in both languages (in their own catalogs, loaded with the panel) and the three-body readout that follows the tracer (register D-R4-350-05): 3,356,481 bytes gzipped on Node 22, raised by the measured overrun under the standing approval of 2026-10-10.' +
      '\n\nThe nudge test, after merging v4 017a153af (D-R4-350-06): restacked on the 3279.8 KB v4 reached with the scenario revisions: a Node 22.23.4 build of the merged branch measured 3,361,720 bytes gzipped (3282.93 KB); CI run 45540056951 on the rebuilt instructor bundle measured 3,361,818 bytes (3283.03 KB), so 3283.1 KB rounded up, and grant ei becomes 3.3 KB. Under the standing approval of 2026-10-10 and the engine and production class exemption (maintainer decision, 2026-11-21).' +
      '\n\nThe seven corrections to the orbit locking and habitable zone lessons (D-R4-ORBITFIX-01): raised from 3283.1 to 3283.2 KB, the measurement by CI of the branch (head 8430ec23a): 3,361,953 bytes gzipped (3283.157 KB), rounded up to 0.1 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe version names and link notice (D-R4-364-22): raised from 3283.2 to 3284.0 KB, the measurement by CI of the branch (run 45665309088, head 22fce2d85): 3,362,782 bytes gzipped (3283.967 KB), rounded up to 0.1 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe two gravitational-wave lessons (D-R4-353-08): raised from 3284.0 to 3286.1 KB, the measured overrun rounded up to 0.1 KB (CI measured 3,364,952 bytes gzipped, 3286.086 KB, at 04a792dfd). Under the standing approval of 2026-10-10.' +
      '\n\nThe energy and power-law lessons (D-R4-347-14): grant ek, 1.3 KB, first measured by CI on the branch (head c23cc048f) at 3,363,246 bytes gzipped (3284.420 KB) over an earlier v4. The limit is CI figure for the branch (3,364,072 bytes gzipped, 3285.227 KB, at queue bundle 1da631add) carried over v4 72367dd1f, where the deferred limit is 3286.1 KB: 3286.1 plus the 1.3 KB grant is 3287.4 KB. To be corrected by CI on this merge. Under the standing approval of 2026-10-10.' +
      "\n\nThe habitable zone lesson's eccentric year (D-R4-356-08, D-R4-356-10): grant ee, 2.7 KB over v4's 3286.1 KB, restacked on v4 72367dd1f (maintainer decision, 2026-11-26): raised from 3286.1 to 3288.8 KB. The figures carried over from the previous base are CI's own (production build of the branch at 181d0ddc3, 3,365,543 bytes gzipped, 3286.663 KB, 2.6 KB over the 3284.0 KB v4 had then); they are carried over v4 72367dd1f, not measured on it, and are restacked on v4 8e2901951 (deferred 3287.4 KB): CI measured the branch at 18145936a at 3,367,734 bytes gzipped (3288.803 KB), 2.8 KB over the 3286.1 KB v4 had then, so the limit is carried to 3290.2 KB and the grant ee is 2.8 KB; CI's production build of the merged branch at 286fbe56e passed under 3290.2 KB. Under the standing approval of 2026-10-10." +
      '\n\nFrames and following (D-R4-467-05, D-R4-467-07): the inspector follow toggle and its words, positions and velocities in the frame and the frame names in the scene words; raised from 3286.1 to 3288.0 KB, the measurement by CI of the branch merged with v4 72367dd1f (run 46203774423, head ffeb00c59): 3,366,869 bytes gzipped (3287.96 KB), rounded up to 0.1 KB, grant fr 1.9 (D-R4-467-08). Under the standing approval of 2026-10-10 and the delegation of 2026-11-25. Restacked on v4 742026b47: the limit is carried to 3292.1 KB (v4 value 3290.2 KB plus this branch grant fr, 1.9 KB) and is to be corrected by CI measurement of the merged branch.' +
      '\n\nThe black holes lesson (D-R4-352-07, D-R4-352-11): the lesson adds 5.6 KB of deferred JavaScript, the measurement by CI of the branch on its earlier base (head c39c93495): 3,367,605 bytes gzipped (3288.677 KB) against 3283.2 KB, rounded up to 0.1 KB. Restacked on v4 bc190851d: the limit is carried to 3297.7 KB (v4 value 3292.1 KB plus this branch grant em, 5.6 KB) and is to be corrected by CI measurement of the merged branch. Under the standing approval of 2026-10-10.' +
      "\n\nThe binary star system's planets moved past the stable distance (D-R4-463-05): the experiment and validation workers build worlds too, so they carry the same retained revision; raised from 3286.1 to 3286.2 KB, the measurement of a Node 22.23.4 build of the branch over v4 72367dd1f: 3,365,002 bytes gzipped (3286.13 KB) against v4's 3,364,858 on the same build (+144 B), rounded up to 0.1 KB; set to CI's figure before review. Under the standing approval of 2026-10-10. Restacked on v4 1c33f1c76: the limit is carried over v4 plus this branch own delta and is to be corrected by CI measurement of the merged branch." +
      "\n\nThe Lagrange lab's retained revision (D-R4-463-07): CI run 46209542274 measured the branch over the binary star correction (#758 at 887565ae9) at 3,365,101 bytes gzipped against #758's 3,364,998 in run 46203466113 (+103 B). Restacked on v4 97b04e14b (limit 3297.8 KB): raised from 3297.8 to 3298.0 KB, v4's limit plus the branch's own 103 bytes, rounded up to 0.1 KB, grant eq 0.2; to be corrected by CI measurement of the merged branch. Under the standing approval of 2026-10-10." +
      "\n\nThe rogue encounter's retained revision (D-R4-463-13): the experiment and validation workers build worlds too. CI run 46209618545 measured the branch at 3,365,014 bytes gzipped against #760's 3,364,998 in run 46209580410 (+16 B). Restacked on v4 b0b1f5ee1 (limit 3298.0 KB): raised from 3298.0 to 3298.1 KB, v4's limit plus the branch's own 16 bytes, rounded up to 0.1 KB, grant er 0.1; to be corrected by CI measurement of the merged branch. Under the standing approval of 2026-10-10." +
      "\n\nSame-seed restart, one undo stack and Back to How It Opened (D-R4-478-02): restacked on v4 ecc732ae7 at 3298.1 KB and raised to 3301.1 KB by the overrun CI measured before the restack (3.0 KB over 3286.1), until CI measures the merged branch; 2,818 bytes gzipped over v4 72367dd1f on one machine (js/history.js and its two catalogs, and the start-up modules repeated in the other entries' bundles), set to CI's measurement of the branch (run 46216241640, head d4cea68d3): 3,367,990 bytes gzipped (3289.05 KB), rounded up to 0.1 KB. Under the standing approval of 2026-10-10." +
      "\n\nThe assessed-step lines, revision notices and Teach start (D-R4-371-08): raised from 3301.1 to 3304.3 KB, the limit of v4 at 6f3aab7fb plus the branch's own growth as CI measured it at fa62cac6c over 72367dd1f (3,368,169 bytes gzipped, 3289.227 KB, against 3286.1: +3.127 KB), rounded up to 0.1 KB. Under the standing approval of 2026-10-10; CI on the merged branch sets the exact figure." +
      "\n\nGetting There From Here worked from the student's readings, and the gravity assist ceiling from the student's columns (D-R4-TRANSFER-01): five new steps, their Spanish text and the late-burn run. CI run 46226721368 measured the branch over v4 8e2901951 at 3,370,168 bytes gzipped against v4's 3,366,251 in its push run 46217560747 (+3,917 B). Merged with v4 96f03bed9 (limit 3304.3 KB): raised from 3304.3 to 3308.2 KB, v4's limit plus the branch's own 3,917 bytes, rounded up to 0.1 KB, grant eu 3.9; to be corrected by CI measurement of the merged branch. Under the standing approval of 2026-10-10." +
      '\n\nThe bodies list and the pin comparison (D-R4-475-02): raised from 3308.2 to 3314.7 KB, the measurement by CI of the branch (head 1640ac90f): 3,394,225 bytes, rounded up to 0.1 KB, a grant of 6.5 KB with the cumulative cap raised to match.' +
      '\n\nThe overlay list and named views (D-R4-468-08): raised from 3314.7 to 3324.9 KB, carried as the CI measurement of the branch (3,404,660 bytes, 3324.9 KB) over v4 2f934b78e, a grant of 10.2 KB with the cumulative cap raised to match, until CI measures the merged head.' +
      '\n\nThe evidence tray in the lesson panel (D-R4-368-07): raised from 3324.9 to 3327.6 KB, the measurement by CI of the branch (head 79d0e3bb8): 3,407,454 bytes (3327.59 KB), rounded up to 0.1 KB, a grant of 2.7 KB with the cumulative cap raised to match.' +
      '\n\nThe report of new evidence (D-R4-369-10): raised from 3327.6 to 3330.7 KB, v4 plus the 3.1 KB the branch adds (CI measured the branch at 3,410,560 bytes over v4 d4e8c6c5d, 3,407,454 bytes at #735), a grant of 3.1 KB with the cumulative cap raised to match, until CI measures the merged head.' +
      '\n\nThe Spanish check messages of the five computing lessons (D-R4-362-22): raised from 3330.7 to 3335.7 KB, the measurement by CI of the branch (3,415,659 bytes, 3335.6 KB, rounded up to 0.1 KB), a grant of 5.0 KB with the cumulative cap raised to match, until CI measures the merged head.' +
      '\n\nThe sandbox and lesson bridge (D-R4-481-02): raised from 3335.7 to 3339.0 KB, the measurement by CI of the branch (3,419,037 bytes, 3338.9 KB, 3 bytes short, so 3339.0 KB), a grant of 3.3 KB with the cumulative cap raised to match.' +
      '\n\nThe launch rule, the preview, the mass choice and Orbit this body (D-R4-477-06): raised from 3339.0 to 3351.0 KB, the measurement by CI of the branch (head b7fd92633): 3,431,333 bytes (3350.9 KB, 3350.911 exactly), rounded up to 0.1 KB, a grant of 12.0 KB with the cumulative cap raised to match.' +
      '\n\nThe Solar System comets (D-R4-778-01): raised from 3351.0 to 3351.4 KB, the measurement by CI of the branch over v4 d9e94c362 (3,431,821 bytes, 3351.4 KB), rounded up to 0.1 KB, a grant of 0.4 KB with the cumulative cap raised to match.' +
      '\n\nThe combined fix branches (D-R4-SUPERTRAIN-02): raised from 3351.4 to 3358.2 KB, the measurement by CI of the branch, rounded up to 0.1 KB, a grant of 6.8 KB with the cumulative cap raised to match. Under the standing approval of 2026-10-10.' +
      '\n\nThe review fixes (D-R4-800-01): raised from 3358.2 to 3358.3 KB, the measurement by CI of the branch (3,438,859 bytes), rounded up to 0.1 KB, a grant of 0.1 KB with the cumulative cap raised to 1372.5 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe moons, rings and resonances scenario cards (D-R4-801-01): raised from 3358.3 to 3358.4 KB, the measurement by CI of the branch (3,438,975 bytes), rounded up to 0.1 KB, a grant of 0.1 KB with the cumulative cap raised to 1372.6 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe sandbox body editor (D-R4-476-02): raised from 3358.4 to 3364.4 KB, the measurement by CI of the branch (head 66f0f0eee): 3,445,138 bytes gzipped, rounded up to 0.1 KB, a grant of 6.0 KB with the cumulative cap raised to 1378.6 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe scale-model card wording (D-R4-466-04): raised from 3364.4 to 3364.5 KB, the measurement by CI of the branch (head 928c1eb3d): 3,445,165 bytes gzipped, rounded up to 0.1 KB, a grant of 0.1 KB with the cumulative cap raised to 1378.7 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe lesson-scene numerics (D-R4-345-09): raised from 3364.5 to 3364.7 KB, the measurement by CI of the branch (head ff94616cd): 3,445,392 bytes gzipped (3364.64 KB), rounded up to 0.1 KB, a grant of 0.2 KB with the cumulative cap raised to 1378.9 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe stellar interiors lessons (D-R4-379-CI-02): raised from 3364.7 to 3367.1 KB, the measurement by CI of the branch (head f847e3a2b, run 47333144458): 3,447,841 bytes gzipped (3367.03 KB), rounded up to 0.1 KB, a grant of 2.4 KB with the cumulative cap raised to 1381.3 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe odds of a remnant as a range (D-R4-380-CI-02): raised from 3367.1 to 3368.5 KB, the measurement by CI of the branch (head 156883eec, run 47357260084): 3,449,296 bytes gzipped (3368.45 KB), rounded up to 0.1 KB, a grant of 1.4 KB with the cumulative cap raised to 1382.7 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe two thermometers lesson (D-R4-378-CI-01): raised from 3368.5 to 3371.1 KB, the measurement by CI of the branch (head 9062054ab, run 47372099183) with the remnant odds and stellar interiors lessons already in: 3,451,940 bytes gzipped (3371.04 KB), rounded up to 0.1 KB, a grant of 2.6 KB with the cumulative cap raised to 1385.3 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe star spin and flare lessons (D-R4-384-CI-01): raised from 3371.1 to 3378.3 KB, the measurement by CI of the branch (head ad06fe661, run 47408038848) with every earlier lesson change already in v4: 3,459,322 bytes gzipped (3378.24 KB), rounded up to 0.1 KB, a grant of 7.2 KB with the cumulative cap raised to 1392.5 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe Moon and planet scanning lessons (D-R4-377-CI-01): raised from 3378.3 to 3382.6 KB, the measurement by CI of the branch (head 4f663e1e9, run 47424621221) with every earlier lesson change already in v4: 3,463,702 bytes gzipped (3382.52 KB), rounded up to 0.1 KB, a grant of 4.3 KB with the cumulative cap raised to 1396.8 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe cluster lessons (D-R4-381-CI-01): raised from 3382.6 to 3383.3 KB, the measurement by CI of the branch (head 658ce4436, run 47444236970) with every earlier lesson change already in v4: 3,464,414 bytes gzipped (3383.22 KB), rounded up to 0.1 KB, a grant of 0.7 KB with the cumulative cap raised to 1397.5 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe crater lessons (D-R4-392-CI-01): raised from 3383.3 to 3384.8 KB, the measurement by CI of the branch (head 1468dc115) with every earlier lesson change already in v4: 3,465,979 bytes gzipped (3384.75 KB), rounded up to 0.1 KB, a grant of 1.5 KB with the cumulative cap raised to 1399.0 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe greenhouse lessons (D-R4-387-CI-01): raised from 3384.8 to 3394.6 KB, the measurement by CI of the branch (head 27e85c831) with every earlier lesson change already in v4: 3,476,063 bytes gzipped (3394.59 KB), rounded up to 0.1 KB, a grant of 9.8 KB with the cumulative cap raised to 1408.8 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe variable star lessons (D-R4-385-CI-01): raised from 3394.6 to 3399.6 KB, the measurement by CI of the branch (head 2d38120cb) with every earlier lesson change already in v4: 3,481,114 bytes gzipped (3399.53 KB), rounded up to 0.1 KB, a grant of 5.0 KB with the cumulative cap raised from 1408.8 to 1413.8 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe binary star lessons (D-R4-383-CI-01): raised from 3399.6 to 3405.6 KB, the measurement by CI of the branch (head 3d985e34d) with every earlier lesson change already in v4: 3,487,274 bytes gzipped (3405.54 KB), rounded up to 0.1 KB, a grant of 6.0 KB with the cumulative cap raised from 1413.8 to 1419.8 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe sandbox measure kit (D-R4-480-CI-03): raised from 3405.6 to 3417.5 KB, the measurement by CI of the branch (head 3be66974a): 3,499,465 bytes gzipped (3417.45 KB), rounded up to 0.1 KB, a grant of 11.9 KB with the cumulative cap raised from 1419.8 to 1431.7 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe small-body drawing (D-R4-472-CI-02): raised from 3417.5 to 3420.1 KB, the production build of the branch by the merge queue (head 2b11de779): 3,502,166 bytes gzipped (3420.08 KB), rounded up to 0.1 KB (the build of head 72b54fb88, after the start-up chunk was removed, measures 3420.0 KB and passes), a grant of 2.6 KB with the cumulative cap raised from 1431.7 to 1434.3 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe giant-planet lessons (D-R4-390-CI-01): raised from 3420.1 to 3427.4 KB, the production build of the branch by the merge queue (head 772d50987), which matched CI on the last three changes: 3,509,602 bytes gzipped (3427.35 KB), rounded up to 0.1 KB, a grant of 7.3 KB with the cumulative cap raised from 1434.3 to 1441.6 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe stopwatch lap timing (D-R4-STOPWATCH-CI-01): the lap detector moved out of the start-up download into js/instruments/lapTiming.js, fetched when a body is first latched, so the initial ceiling is unchanged; raised from 3427.4 to 3428.4 KB, the production build of the branch by the merge queue (head ffec9943a): 3,510,586 bytes gzipped (3428.31 KB), rounded up to 0.1 KB, a grant of 1.0 KB with the cumulative cap raised from 1441.6 to 1442.6 KB. Under the standing approval of 2026-10-10.' +
      '\n\nThe sandbox scene table and action keys (D-R4-484-CI-02): raised from 3428.4 to 3437.6 KB, the production build of the branch by CI (head 1c965f3c3): 3,520,033 bytes gzipped (3437.53 KB; the local build of the merge queue at 79db14cbb was 3,519,988 bytes, 45 bytes less), rounded up to 0.1 KB, a grant of 9.2 KB with the cumulative cap raised from 1442.6 to 1451.8 KB. The table, the actions, the announcements and their Spanish words load on demand. Under the standing approval of 2026-10-10.' +
      '\n\nThe black hole conventions (D-R4-BHCONV-CI-02): raised from 3437.6 to 3443.0 KB, the production build of the branch by the merge queue (head aae711d87): 3,525,554 bytes gzipped (3442.92 KB), rounded up to 0.1 KB, a grant of 5.4 KB with the cumulative cap raised from 1451.8 to 1457.2 KB. The conventions words in both languages, the overlay drawing and the new survey data load on demand. Under the standing approval of 2026-10-10.' +
      '\n\nThe drawing style (D-R4-474-CI-02): raised from 3443.0 to 3443.6 KB, the production build of the branch by CI (head 8ce951829): 3,526,203 bytes gzipped (3443.57 KB; the local build read 3,526,285), rounded up to 0.1 KB, a grant of 0.6 KB with the cumulative cap raised from 1457.2 to 1457.8 KB. The growth is the drawing style code and words outside the start-up files. Under the standing approval of 2026-10-10.' +
      '\n\nThe small-body lessons (D-R4-391-CI-01): raised from 3443.6 to 3444.0 KB, the production build of the branch by CI (head 2aad36928): 3,526,652 bytes gzipped (3444.01 KB), rounded up to 0.1 KB, a grant of 0.4 KB with the cumulative cap raised from 1457.8 to 1458.2 KB. The growth is the reworked lessons words and steps outside the start-up files. Under the standing approval of 2026-10-10.' +
      '\n\nThe deeper small-body steps (D-R4-874-CI-01): raised from 3444.0 to 3444.1 KB, the production build of the branch by CI (head 31ee34583): 3,526,679 bytes gzipped (3444.02 KB), rounded up to 0.1 KB, a grant of 0.1 KB with the cumulative cap raised from 1458.2 to 1458.3 KB. The growth is the helper that carries the opening position into the deeper steps, outside the start-up files. Under the standing approval of 2026-10-10.' +
      '\n\nThe small-body marks following the tier (D-R4-877-CI-02): raised from 3444.1 to 3444.5 KB, the production build of the branch by CI (head 136eea3e1): 3,527,124 bytes gzipped (3444.46 KB), rounded up to 0.1 KB, a grant of 0.4 KB with the cumulative cap raised from 1458.3 to 1458.7 KB. The growth is the low-tier words and drawing helpers outside the start-up files. Under the standing approval of 2026-10-10.' +
      '\n\nThe audit fixes train (D-R4-AUDIT-CI-01): raised from 3444.5 to 3446.0 KB, the production build of the train by CI (head 07b1c998f): 3,528,609 bytes gzipped (3445.91 KB), rounded up to 0.1 KB, a grant of 1.5 KB with the cumulative cap raised from 1458.7 to 1460.2 KB. The growth is the combined fixes of the train, which load outside the start-up files; no single item is itemised here because the train was measured as one build. Under the standing approval of 2026-10-10.' +
      '\n\nThe start-up and offline fixes (D-R4-AUDIT-CI-03): raised from 3446.0 to 3451.2 KB, the production build of the second combined branch by CI (head 6ff3ba815): 3,533,941 bytes gzipped (3451.11 KB), rounded up to 0.1 KB, a grant of 5.2 KB with the cumulative cap raised from 1460.2 to 1465.4 KB. The growth is the tutorial, the scenario gallery and their mounting code, which moved out of the start-up files into lazy chunks (the initial download fell from 800.7 to 788.6 KB), and the offline readiness signal. Under the standing approval of 2026-10-10.' +
      '\n\nThe first wave of lesson rewrites (D-R4-T4-CI-01): raised from 3451.2 to 3474.0 KB, the production build of the combined branch by CI (head 6809fdce2): 3,557,280 bytes gzipped (3473.91 KB), rounded up to 0.1 KB, a grant of 22.8 KB with the cumulative cap raised from 1465.4 to 1488.2 KB. The growth is the content of six rewritten lessons, mostly lazy lesson chunks and their Spanish text. The initial download did not move (788.6 KB). Under the standing approval of 2026-10-10.' +
      '\n\nThe page and lesson wave (D-R4-T4-CI-03): raised from 3474.0 to 3484.6 KB, the production build of the second combined branch by CI (head 81c66a3f9): 3,568,230 bytes gzipped (3484.60 KB), rounded up to 0.1 KB, a grant of 10.6 KB with the cumulative cap raised from 1488.2 to 1498.8 KB. The growth is the content of two rewritten lessons (detectors I, galactic motion); the seven page changes add no deferred bytes. The initial download did not move (788.6 KB). Under the standing approval of 2026-10-10.' +
      '\n\nThe expansion and composition lessons (D-R4-T4-CI-05): raised from 3484.6 to 3502.5 KB, the production build of the third combined branch by CI (head 16fd90dce): 3,586,535 bytes gzipped (3502.47 KB), rounded up to 0.1 KB, a grant of 17.9 KB with the cumulative cap raised from 1498.8 to 1516.7 KB. The growth is the content of the two rewritten expansion lessons and the composition and census lessons. The initial download did not move (788.6 KB). Under the standing approval of 2026-10-10.' +
      '\n\nThe observing, strategy, resolution and calibration lessons (D-R4-T4-CI-09): raised from 3502.5 to 3519.7 KB, the production build of the fourth combined branch by CI (head 47e169710): 3,604,072 bytes gzipped (3519.60 KB), rounded up to 0.1 KB, a grant of 17.2 KB with the cumulative cap raised from 1516.7 to 1533.9 KB. The growth is the content of the rewritten observing, survey, resolution and photometric calibration lessons and their Spanish text. The initial download did not move (788.6 KB). Under the standing approval of 2026-10-10.' +
      '\n\nThe lensing lessons (D-R4-T4-CI-15): raised from 3519.7 to 3538.0 KB, the production build of the fifth combined branch by CI (head fe4ef5d70): 3,622,900 bytes gzipped (3538.0 KB), rounded up to 0.1 KB, a grant of 18.3 KB with the cumulative cap raised from 1533.9 to 1552.2 KB. The growth is the content of the three rewritten gravitational lensing lessons and their Spanish text. The initial download did not move (788.6 KB). Under the standing approval of 2026-10-10.' +
      '\n\nThe detector, selection and image measurement lessons (D-R4-T4-CI-19): raised from 3538.0 to 3551.3 KB, the production build of the sixth combined branch by CI (head 9738927d7): 3,636,431 bytes gzipped (3551.20 KB), rounded up to 0.1 KB, a grant of 13.3 KB with the cumulative cap raised from 1552.2 to 1565.5 KB. The growth is the content of eight rewritten lessons and their Spanish text. The initial download did not move (788.6 KB). Under the standing approval of 2026-10-10.' +
      '\n\nThe audit fixes (D-R4-T4-CI-22): raised from 3551.3 to 3554.3 KB, the production build of the audit fix train by CI (head 38e85b676): 3,639,559 bytes gzipped (3554.26 KB), rounded up to 0.1 KB, a grant of 3.0 KB with the cumulative cap raised from 1565.5 to 1568.5 KB. The growth is the lesson checks, the unit spellings and the Spanish text of the four fix branches. The initial download did not move (788.6 KB). Under the standing approval of 2026-10-10.' +
      "\n\nThe Spanish of the lessons' check messages (D-R4-T4-CI-26): raised from 3554.3 to 3676.0 KB, the production build of the Spanish feedback branch by CI (head a9a0a2320, the same code as the queue's head): 3,764,183 bytes gzipped (3675.96 KB), rounded up to 0.1 KB, a grant of 121.7 KB with the cumulative cap raised from 1568.5 to 1690.2 KB. It is a one-time exception far above the 20 KB per-release cap, for the maintainer to confirm: it is 1,342 newly translated sentences in 105 per-lesson catalogues that a Spanish lesson fetches lazily (median 1.4 KB gzipped) and that the offline precache holds. The initial download did not move (788.6 KB). Under the standing approval of 2026-10-10 for the exact figure." +
      '\n\nThe two corrected check messages (D-R4-T4-CI-28): raised from 3676.0 to 3676.1 KB, the production build of the corrected messages branch by CI (head 2f7198619): 3,764,266 bytes gzipped (3676.04 KB), rounded up to 0.1 KB, a grant of 0.1 KB with the cumulative cap raised from 1690.2 to 1690.3 KB. The growth is the two corrected messages in English and Spanish. The initial download did not move (788.6 KB). Under the standing approval of 2026-10-10.' +
      "\n\nThe lesson engine and scenario kits loaded on first use (D-R4-T4-CI-36): raised from 3676.1 to 3685.2 KB, the production build of the route branch by CI (head 5d9ad70cc): 3,773,626 bytes gzipped (3685.18 KB), rounded up to 0.1 KB, a grant of 9.1 KB with the cumulative cap raised from 1690.3 to 1699.4 KB. The growth is the cost of the change itself: the lesson engine's answer, assignment, black-hole and resolver parts and the scenario kits leave the start-up chunks and become lazy chunks, so the deferred tier gains what the initial download (797,872 bytes, 9,637 fewer) and the lesson routes (15 fewer requests, 46 kB less) lose. Initial plus deferred is smaller in all. Under the standing approval of 2026-10-10." +
      '\n\nThe repair of first-use loading (D-R4-T4-CI-39): raised from 3685.2 to 3685.3 KB, the production build of the route branch by CI (head 123add363): 3,773,659 bytes gzipped (3685.21 KB), rounded up to 0.1 KB, a grant of 0.1 KB with the cumulative cap raised from 1699.4 to 1699.5 KB. The growth is the waits the repair added before a step, a load and a worker build, and the gallery staying open until the world is built. Under the standing approval of 2026-10-10.' +
      "\n\nThe guides, courses, cards and activity formats (D-R4-T4-CI-42): raised from 3685.3 to 3693.0 KB, the production build of the train by CI (head 788acd03e): 3,781,585 bytes gzipped (3692.95 KB), rounded up to 0.1 KB, a grant of 7.7 KB with the cumulative cap raised from 1699.5 to 1707.2 KB. The growth is text: the 3-D lab guides' revised steps, key data and retired-step records in both languages, the two mission guides' choices and closing reflections, the Observatory guides' revised steps, and the instructor revision notes. Under the standing approval of 2026-10-10." +
      "\n\nThe wave-two guides, labs and courses (D-R4-T4-CI-46): raised from 3693.0 to 3693.4 KB, the production build of the train by CI (head 29e87b4f8): 3,781,978 bytes gzipped (3693.34 KB), rounded up to 0.1 KB, a grant of 0.4 KB with the cumulative cap raised from 1707.2 to 1707.6 KB. The growth is text: the Observatory guides' revised dilution, planet, spectra and cluster-member steps, the 3-D guides' defined terms, the bench labs' questions and links, and the advanced courses' tasks. Under the standing approval of 2026-10-10." +
      '\n\nThe instrument tables and the Spanish structure (D-R4-T4-CI-52): raised from 3693.4 to 3707.2 KB, the production build of the combined train by CI (head 67fa8ab8a, the figure the merge queue read from the run): 3,796,088 bytes gzipped (3707.12 KB), rounded up to 0.1 KB, a grant of 13.8 KB with the cumulative cap raised from 1707.6 to 1721.4 KB. The growth is the table hooks and the words of the instruments that draw marks (every instrument that draws marks or a series now has a table, or is recorded as a diagram, or is named open) and the Spanish text of the dark matter instruments; moving the hook bodies into lazily fetched chunks was costed at 8 to 12 hours for 8 to 10 KB off the first visit and nothing for this deferred bundle, and was declined. Under the standing approval of 2026-10-10.' +
      '\n\nThe lesson announcements (D-R4-T4-CI-53): raised from 3707.2 to 3707.6 KB, the production build of the branch by CI (run 49981407759, head c14b3fcd3): 3,796,503 bytes gzipped (3707.52 KB), rounded up to 0.1 KB, a grant of 0.4 KB with the cumulative cap raised from 1721.4 to 1721.8 KB. The growth is the announcements of captures, runs, reveals, linked selection, replay and the lowered sheet, in both languages; the event window and its catalogs already moved to the idle tier to keep the install tiers under their ceilings. Under the standing approval of 2026-10-10.' +
      '\n\nThe lesson, Spanish and target fixes (D-R4-T4-CI-54): raised from 3707.6 to 3709.2 KB, the production build of the combined train by CI (run 50129068469, head ca3ecff7a): 3,798,149 bytes gzipped (3709.13 KB), rounded up to 0.1 KB, a grant of 1.6 KB with the cumulative cap raised from 1721.8 to 1723.4 KB. The growth is mostly the Spanish numeric feedback for six lessons and the Spanish wording (1,313 bytes by the builder), with the corrected lesson prose, the separator hint and the engine potential. Under the standing approval of 2026-10-10.' +
      '\n\nThe lesson answer, reading and prediction fixes (D-R4-T4-CI-58): raised from 3709.2 to 3711.5 KB, the production build of the combined train by CI (run 50180535242, head b40e87820): 3,800,479 bytes gzipped (3711.41 KB), rounded up to 0.1 KB, a grant of 2.3 KB with the cumulative cap raised from 1723.4 to 1725.7 KB. The growth is the refusal and reading messages of the repaired lesson checks in both languages, the separator hint on the lesson engine path, the held-back prediction panels and the corrected zero point and census wording. Under the standing approval of 2026-10-10.' +
      '\n\nThe retired and renamed lesson steps (D-R4-T4-CI-60): raised from 3711.5 to 3712.4 KB, the production build of the combined train by CI (run 50216048404, head 41f7afbe6): 3,801,441 bytes gzipped (3712.34 KB), rounded up to 0.1 KB, a grant of 0.9 KB with the cumulative cap raised from 1725.7 to 1726.6 KB. The growth is the retired-step records, the new step ids and the marker rules of the measuring steps in both languages. Under the standing approval of 2026-10-10.' +
      '\n\nThe held predictions and the scenario corrections (D-R4-T4-CI-62): raised from 3712.4 to 3716.0 KB, the production build of the combined train by CI (run 50233799595, head bc98870be): 3,805,150 bytes gzipped (3715.97 KB), rounded up to 0.1 KB, a grant of 3.6 KB with the cumulative cap raised from 1726.6 to 1730.2 KB. The growth is the withheld readouts and filter calls of the held prediction steps across the lessons, the corrected scenario setups, the reworded scenario cards and the what-to-try lines in both languages. Under the standing approval of 2026-10-10.' +
      '\n\nThe measurement and survey lesson answers (D-R4-T4-CI-70): raised from 3716.0 to 3716.9 KB, the production build of the combined train by CI (run 50341010932, head 5ee285217): 3,806,052 bytes gzipped (3716.85 KB), rounded up to 0.1 KB, a grant of 0.9 KB with the cumulative cap raised from 1730.2 to 1731.1 KB. The growth is the withheld readouts, start states and reworded steps of the measurement and survey lessons. Under the standing approval of 2026-10-10.' +
      '\n\nThe catalog record and text corrections, the remaining held predictions and the Spanish power-law widgets (D-R4-T4-CI-71): raised from 3716.9 to 3718.8 KB, the production build of the combined train by CI (run 50389368322, head 91d3d564e): 3,807,970 bytes gzipped (3718.72 KB), rounded up to 0.1 KB, a grant of 1.9 KB with the cumulative cap raised from 1731.1 to 1733.0 KB. The growth is the two power-law catalogs, the withheld rows of the held prediction steps and the corrected lesson text. Under the standing approval of 2026-10-10.' +
      '\n\nThe readiness record, the open lesson rows and the reference-case limits (D-R4-T4-CI-75): raised from 3718.8 to 3719.0 KB, the production build of the combined train by CI (head 78d37a964): 3,808,159 bytes gzipped (3718.91 KB), rounded up to 0.1 KB, a grant of 0.2 KB with the cumulative cap raised from 1733.0 to 1733.2 KB. The growth is the corrected lesson text and the model page paragraph on the reference-case limit. Under the standing approval of 2026-10-10.',
  },
];

/**
 * The numbers the build itself measured.
 *
 * Read rather than recomputed. Which chunks are eager is a property of the
 * import graph, build.js already walks it to print its summary, and a second
 * walk here would be a second definition of "initial download" that could
 * disagree with the first.
 */
async function buildReport() {
  try {
    return JSON.parse(await readFile('.build-report.json', 'utf8'));
  } catch {
    console.error(
      'No .build-report.json. Run `npm run build` first - the budget judges\n' +
        'what the build measured, it does not measure it again.'
    );
    process.exit(2);
  }
}

const report = await buildReport();
if (report.deferredJsGzipBytes === undefined) {
  console.error(
    '.build-report.json has no deferredJsGzipBytes: it was written by an\n' +
      'older build. Run `npm run build` again.'
  );
  process.exit(2);
}
const measured = {
  initial: report.initialDownloadBytes / 1024,
  deferred: report.deferredJsGzipBytes / 1024,
};

let over = 0;
const rows = [];
for (const budget of BUDGETS) {
  const size = measured[budget.id];
  const pct = (size / budget.limit) * 100;
  if (size > budget.limit) over++;
  rows.push({ budget, size, pct });
}

const kb = n => `${n.toFixed(1)} KB`;

console.log('Bundle budget\n');
for (const { budget, size, pct } of rows) {
  const state = size > budget.limit ? 'OVER' : 'ok';
  const raw =
    budget.id === 'deferred'
      ? `  (${kb(report.deferredJsBytes / 1024)} raw)`
      : '';
  // The exact figure the KB column rounds, so a ceiling can be computed from
  // the true value: gzipped bytes for the deferred total, bytes for the other.
  const exact = {
    initial: report.initialDownloadBytes,
    deferred: report.deferredJsGzipBytes,
  }[budget.id];
  console.log(
    `  ${budget.label}\n` +
      `    ${kb(size)} of ${kb(budget.limit)}  (${pct.toFixed(0)}%)  ${state}${raw}\n` +
      `    ${exact.toLocaleString('en-US')} bytes${budget.id === 'deferred' ? ' gzipped' : ''}`
  );
  if (!check) console.log(`    ${budget.reason}\n`);
}

if (over && !verdict.strict) {
  // Not the figure the gate judges: say so, and say what would be.
  console.warn(
    `\n${over} budget(s) read over here, as ADVISORY only: this environment differs from the one the gate is measured in (${verdict.differences.join('; ')}${verdict.zlibRecorded ? '' : '; the reference zlib is not recorded yet'}). The gate is CI's figure, measured in Node ${reference.nodeMajor}; rerun there, or pass --strict to fail on this one.`
  );
  process.exit(0);
}

if (over) {
  console.error(
    `\n${over} budget(s) exceeded.\n\n` +
      'If the growth is wanted, raise the limit in tools/bundle-budget.mjs in\n' +
      'the same commit and say in its `reason` what was added. If it is not,\n' +
      'the usual cause is a module that should have been behind a dynamic\n' +
      'import being reached from the entry graph. `npm run build` prints the\n' +
      'eager file count beside the size, and js/main.js is where to look.'
  );
  process.exit(1);
}

if (!check) console.log('Both budgets are within their limits.');
