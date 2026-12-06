# Black hole conventions: captures for the maintainer

Captured on `feat/black-hole-conventions` over `v4` at b59120027, by
`tools/black-hole-conventions-shots.mjs` (the black-hole-lab scene record's seed, clock and
camera, on the fake clock, reduced motion). Headless Chromium, software rendering, Node 22.23.5.
Two decisions are put here, and the maintainer takes both. Until then the tint ships as (a) and
the disk is compressed, as it was.

## Decision 1: the color shift near a black hole

The shift blends a body toward a warning color, for emphasis, near a hole. It was three
thresholds in world units (300 for planets, giants and neutron stars; 200 for white dwarfs and
debris), the same for every hole whatever its size.

**(a) Kept, tied to a stated rule (ships now).** Distance to the nearest hole as a multiple of
that hole's model radius; none at 20 radii or more, growing steadily to full at the centre;
the same for every kind of body (only the color each is blended toward differs). The setting's
label is "Color shift near black holes" and its help says it is for emphasis, not temperature.
The key `dynamic_object_properties`, its default (on) and its stored values are unchanged, and
the 20 is one named constant, `TINT_REACH_RADII` in `js/utils.js`.

**(b) Removed by default.** The setting stays for anyone who wants it; its default changes to
off. Not done: it is the maintainer's decision.

My recommendation is (a), because the shift is the only cue that a close approach is happening
on a crowded screen, it is now one stated rule and it carries its own label and help text. The
cost to know about: the reach is in model radii, so it grows with the hole. For the 10-solar-mass
hole of black-hole-lab (model radius 16) it is 320 world units, about the 300 it replaces; for
the large holes of galactic-collision (radius 67) it is about 1,340, so most of that galaxy's
disk is shifted where 71 of its 300 planets were. If that reads as too much, the one constant is
the dial.

Pictures: `tint-*.png`, each with the fixed 300-unit rule (before), (a) and (b).

How many bodies the two rules disagree about, at the start of each scene (bodies the shift
applies to; `node tools/near-hole-tint-survey.mjs`):

| scene | body | bodies | tinted before | tinted now | beyond both reaches | differ | largest difference |
|---|---|---|---|---|---|---|---|
| black-hole-lab | planet | 4 | 4 | 4 | 0 | 4 | 0.04 |
| binary-bh | planet | 10 | 5 | 8 | 2 | 8 | 0.15 |
| binary-bh | giant | 2 | 0 | 2 | 0 | 2 | 0.03 |
| supermassive-bh | planet | 50 | 35 | 50 | 0 | 50 | 0.50 |
| supermassive-bh | giant | 5 | 5 | 5 | 0 | 5 | 0.46 |
| triple-bh-system | planet | 20 | 20 | 20 | 0 | 20 | 0.12 |
| triple-bh-system | giant | 2 | 2 | 2 | 0 | 2 | 0.06 |
| compact-object-zoo | planet | 10 | 8 | 10 | 0 | 10 | 0.27 |
| compact-object-zoo | giant | 3 | 3 | 3 | 0 | 3 | 0.15 |
| compact-object-zoo | neutron star | 4 | 4 | 4 | 0 | 4 | 0.06 |
| compact-object-zoo | white dwarf | 6 | 3 | 6 | 0 | 6 | 0.43 |
| galactic-collision | planet | 300 | 71 | 300 | 0 | 300 | 0.76 |
| galactic-collision | giant | 30 | 0 | 30 | 0 | 30 | 0.28 |
| galactic-collision | neutron star | 15 | 0 | 0 | 15 | 0 | 0.00 |
| galactic-collision | white dwarf | 25 | 0 | 0 | 25 | 0 | 0.00 |
| stellar-graveyard | planet | 10 | 10 | 10 | 0 | 10 | 0.05 |
| stellar-graveyard | giant | 3 | 2 | 3 | 0 | 3 | 0.05 |
| stellar-graveyard | neutron star | 5 | 5 | 5 | 0 | 5 | 0.04 |
| stellar-graveyard | white dwarf | 8 | 5 | 8 | 0 | 8 | 0.37 |

## Decision 2: the disk's scale

Today's disk is compressed: 1.05 to 4.4 drawn radii. The physical inner edge of a disk around a
non-rotating hole is 3 Schwarzschild radii (6 GM/c^2, the innermost stable orbit) and the model
quotes an outer-to-inner ratio of 10.

**Compressed (on screen).** Unchanged.

**To scale (offered, not switched on).** Inner edge at 3 horizon radii, outer at 30, only where
the drawn horizon is at least 12 px across its radius; elsewhere the compressed disk is drawn.
It is a drawing of the innermost stable orbit, not a calculation of the scene's matter, and
nothing in the scene is placed by it. The "Explain this view" label says which is on screen
("Accretion disk, compressed scale" or "to scale"). It is a drawing option held in
`js/blackHole/conventions.js` (`setDiscScale`), not a setting, so nothing saved or shared carries
it, and no control for it is built here.

Pictures: `disc-*.png`. At these sizes the to-scale disk fills the view, which is the point of it
and also why it is not the default.

**Frame cost** (`npm run perf -- --disc-scale toScale`, headless Chromium 1440x900, dpr 1,
software rendering in a cloud container, 5 s a scenario, one run each, so read the ratios and not the
milliseconds; the Mac thresholds were NOT RUN):

| Scenario, tier | Compressed (this branch) | To scale | v4 |
|---|---|---|---|
| black-hole-lab, full | 12.6 and 17.4 ms | 34.5 ms | 14.1 and 13.2 ms |
| binary-bh, full | 14.4 and 16.9 ms | 57.1 ms | 16.7 and 16.3 ms |
| black-hole-lab, low | 6.7 and 7.0 ms | 14.0 ms | 6.4 and 6.8 ms |
| binary-bh, low | 9.4 and 9.3 ms | 23.2 ms | 9.6 and 10.2 ms |

The compressed disk costs what it did. The to-scale disk takes the frame to between two and three and a half times as long
(a disk of 30 radii covers most of the view, and binary-bh draws two). No frame-time allocation
for the drawing work is recorded in the repository at b59120027, so this is put to the maintainer
as an overrun of whatever it is, with the pictures.

## Also here

* `overlay-before-after.png`: the "Explain this view" labels were drawn upside down and as large
  as the hole at a close zoom (the world's context is flipped in y and scaled by the zoom). They are
  upright, 12 CSS px at every zoom and pixel ratio, in a column beside the hole, each naming what
  the part is, with a last line for what is not shown.
* `low-tier-notice-1366x800.png`: at the low quality tier the scene says that the star
  displacement and the wave overlay are off and the disk is drawn plainly (it happened without a
  word). The note is in the readout and on the canvas, in both languages.

## The reference set, before and after

Five views (black-hole-lab at zoom 1.5 and 6, binary-bh, tidal-disruption-event, gw150914) at
1366x800 and 375x812, pixel ratio 1 and 2, low and full tier: 40 pictures before and 40 after, kept
outside the repository (the images are an output). What differs, by view (a pixel counts if any
channel differs):

| View | Pixels that differ | Where |
|---|---|---|
| binary-bh-1366x800-r1-full | 199 | x 206-1112, y 78-768 |
| binary-bh-1366x800-r1-low | 85712 | x 0-1114, y 67-694 |
| binary-bh-1366x800-r2-full | 412 | x 901-1804, y 259-1055 |
| binary-bh-1366x800-r2-low | 351192 | x 0-2113, y 256-1387 |
| binary-bh-375x812-r1-full | 0 | - |
| binary-bh-375x812-r1-low | 12461 | x 12-367, y 575-638 |
| binary-bh-375x812-r2-full | 223 | x 36-571, y 282-961 |
| binary-bh-375x812-r2-low | 51230 | x 24-734, y 276-1277 |
| black-hole-lab-z1_5-1366x800-r1-full | 135 | x 560-940, y 470-621 |
| black-hole-lab-z1_5-1366x800-r1-low | 82801 | x 0-1057, y 67-768 |
| black-hole-lab-z1_5-1366x800-r2-full | 164 | x 1240-1629, y 871-1026 |
| black-hole-lab-z1_5-1366x800-r2-low | 349134 | x 0-2113, y 513-1387 |
| black-hole-lab-z1_5-375x812-r1-full | 178 | x 65-367, y 477-789 |
| black-hole-lab-z1_5-375x812-r1-low | 12630 | x 12-367, y 474-638 |
| black-hole-lab-z1_5-375x812-r2-full | 134 | x 252-632, y 882-1033 |
| black-hole-lab-z1_5-375x812-r2-low | 50778 | x 24-734, y 877-1277 |
| black-hole-lab-z6-1366x800-r1-full | 525 | x 195-416, y 685-790 |
| black-hole-lab-z6-1366x800-r1-low | 86595 | x 0-1057, y 67-791 |
| black-hole-lab-z6-1366x800-r2-full | 1104 | x 868-2415, y 1090-1476 |
| black-hole-lab-z6-1366x800-r2-low | 349266 | x 0-2416, y 513-1478 |
| black-hole-lab-z6-375x812-r1-full | 37 | x 31-366, y 742-789 |
| black-hole-lab-z6-375x812-r1-low | 12164 | x 12-367, y 575-789 |
| black-hole-lab-z6-375x812-r2-full | 237 | x 90-108, y 1097-1115 |
| black-hole-lab-z6-375x812-r2-low | 49850 | x 24-734, y 1097-1277 |
| gw150914-1366x800-r1-full | 0 | - |
| gw150914-1366x800-r1-low | 86136 | x 0-1057, y 67-694 |
| gw150914-1366x800-r2-full | 0 | - |
| gw150914-1366x800-r2-low | 350995 | x 0-2113, y 591-1387 |
| gw150914-375x812-r1-full | 37 | x 31-366, y 742-789 |
| gw150914-375x812-r1-low | 14119 | x 12-367, y 560-638 |
| gw150914-375x812-r2-full | 0 | - |
| gw150914-375x812-r2-low | 56278 | x 24-734, y 1120-1277 |
| tidal-disruption-event-1366x800-r1-full | 0 | - |
| tidal-disruption-event-1366x800-r1-low | 82717 | x 0-1057, y 342-694 |
| tidal-disruption-event-1366x800-r2-full | 0 | - |
| tidal-disruption-event-1366x800-r2-low | 348371 | x 0-2113, y 685-1387 |
| tidal-disruption-event-375x812-r1-full | 0 | - |
| tidal-disruption-event-375x812-r1-low | 13961 | x 12-367, y 560-789 |
| tidal-disruption-event-375x812-r2-full | 0 | - |
| tidal-disruption-event-375x812-r2-low | 62573 | x 24-734, y 1120-1387 |

On the full tier the difference is the planets, giants and remnants near a hole, where the shift
now follows the rule, and nothing else (tidal-disruption-event, whose star is beyond both reaches,
is identical in all four full-tier views). On the low tier the left readout gains the note, which
moves the panel, and the canvas gains one line of text; apart from that shift, the sky and the disk
are drawn as before.
