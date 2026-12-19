// What an instructor should expect to see at a step, by lesson and step sid
// (so inserting a step cannot slide an expectation onto the wrong screen).
// Read through readVersioned in js/instructorExpectations.js, which still reads
// the number-keyed /1 form; the answer-key PDF and the author check use it.

import { INSTRUCTOR as MEASUREMENT } from './investigations/depth/measurement-sequence.js';
import { INSTRUCTOR as SATELLITE } from './investigations/depth/satellite-sequence.js';
import { INSTRUCTOR as ATMOSPHERE } from './investigations/depth/atmosphere-sequence.js';
import { INSTRUCTOR as PLANETS } from './investigations/planets-guides.js';
import { INSTRUCTOR as EXPOSURE } from './investigations/exposure-sequence.js';
import { INSTRUCTOR as STRATEGY } from './investigations/strategy-sequence.js';
import { INSTRUCTOR as SURVEY } from './investigations/survey-instructor.js';
import { INSTRUCTOR as OBSERVING } from './investigations/observing-instructor.js';
import { INSTRUCTOR as TELESCOPE } from './investigations/telescope-sequence.js';
import { INSTRUCTOR as SPECTROGRAPH } from './investigations/spectrograph-sequence.js';
import { INSTRUCTOR as SATURATED_STAR } from './investigations/saturated-star-sequence.js';
import { INSTRUCTOR as PHOTCAL } from './investigations/photometric-calibration-sequence.js';
import { INSTRUCTOR as BINARIES } from './investigations/binaries-sequence.js';
import { INSTRUCTOR as CLUSTERS } from './investigations/cluster-sequence.js';
import { INSTRUCTOR as MASSES } from './investigations/binary-masses-sequence.js';
import { INSTRUCTOR as ACTIVITY } from './investigations/stellar-activity-guides.js';
import { INSTRUCTOR as REMNANTS } from './investigations/remnants-sequence.js';
import { INSTRUCTOR as VETTING } from './investigations/vetting-sequence.js';
import { INSTRUCTOR as IMAGING } from './investigations/imaging-guides.js';
import { INSTRUCTOR as JOINT } from './investigations/joint-sequence.js';
import { INSTRUCTOR as OCCURRENCE } from './investigations/occurrence-sequence.js';
import { INSTRUCTOR as GAIA } from './investigations/gaia-instructor.js';
import { INSTRUCTOR as VARIABLES_II } from './investigations/variables-ii-sequence.js';
import { INSTRUCTOR as STELLAR } from './investigations/stellar-sequence.js';
import { INSTRUCTOR as EXOPLANET } from './investigations/exoplanet-sequence.js';
import { INSTRUCTOR as TTV } from './investigations/ttv-sequence.js';

export default {
  format: 'gravitas.instructor-expectations',
  formatVersion: 2,
  lessons: {
    ...MEASUREMENT.expectations,
    ...SATELLITE.expectations,
    ...ATMOSPHERE.expectations,
    ...PLANETS.expectations,
    ...EXPOSURE.expectations,
    ...STRATEGY.expectations,
    ...SURVEY.expectations,
    ...OBSERVING.expectations,
    ...TELESCOPE.expectations,
    ...SPECTROGRAPH.expectations,
    ...SATURATED_STAR.expectations,
    ...PHOTCAL.expectations,
    ...BINARIES.expectations,
    ...CLUSTERS.expectations,
    ...MASSES.expectations,
    ...ACTIVITY.expectations,
    ...REMNANTS.expectations,
    ...VETTING.expectations,
    ...IMAGING.expectations,
    ...JOINT.expectations,
    ...OCCURRENCE.expectations,
    ...GAIA.expectations,
    ...VARIABLES_II.expectations,
    ...STELLAR.expectations,
    ...EXOPLANET.expectations,
    ...TTV.expectations,
    'what-is-a-measurement': {
      ...MEASUREMENT.expectations['what-is-a-measurement'],
      'marks-for-a-target':
        'The student works out the count from their own spread, (spread of one mark ÷ 0.15 px)², and chooses a whole number from 25 to 30 (the frame allows 30). The standard error read at that count, with the star width at 4 pixels, must match the instrument within 0.01 px. A count that leaves the standard error above 0.155 px draws a warning. Example: 28 marks, 0.15 px.',
      'the-offset-pointer':
        'Offset 1.0 pixel, 30 marks, truth shown: mean x 32.27 (within 0.05), standard error 0.14 (within 0.02), error of the mean 6.2 standard errors (within 0.6). More marks shrink the standard error and leave the offset where it was.',
    },
    'what-is-in-this-field': {
      ...MEASUREMENT.expectations['what-is-in-this-field'],
      'the-curve-and-the-field':
        'Threshold 4 sigma, width 3 pixels, the field’s own stars shown: the curve says 27.2 of the forty stars are found (within 0.3) and the search listed 30 (exact). The two are consistent: the difference is 1.7 times the scatter of 1.6 that forty stars found by chance would show.',
    },
    'weighing-jupiter': {
      ...SATELLITE.expectations['weighing-jupiter'],
      'weigh-again-corrected':
        'All four moons, correction on: weighted mean GM 126.85 million km³/s² (within 0.35) and chi-square 6.12 (within 0.8), with three degrees of freedom. With the correction off the same test gives about 21.',
    },
    'the-gaps-in-the-belt': {
      ...SATELLITE.expectations['the-gaps-in-the-belt'],
      'a-brighter-cut':
        'Width 1, H limit 11: 7 found in the 3:1 window (within 0.5), depletion 83.8 percent (within 0.4), low end of the 95 percent interval 69.4 percent (within 0.6). The interval is about three times wider than with the full catalog because far fewer objects are counted.',
    },
    'how-fast-does-it-spin': {
      ...SATELLITE.expectations['how-fast-does-it-spin'],
      'the-error-is-a-floor':
        'Target B, five nights: period 11.388 hours (within 0.01) and uncertainty 0.005 hours (within 0.002). The simulation’s own period, 11.400, is more than two of these uncertainties away: the resampled uncertainty is a floor on the error, not the whole of it.',
    },
    'planning-a-transit-campaign': {
      ...EXOPLANET.expectations['planning-a-transit-campaign'],
      'clumped-weather':
        'Weather persistence 0.9, draws 0 to 9: lowest count 0, highest 5 and mean 2.9 (within 0.15). At 0.5 the counts ran from 2 to 5. Clumped weather widens the spread and leaves the middle where it was.',
    },
    'the-suns-motion': {
      'read-the-mean-cross':
        'Within 100 pc against the mean of the stars the blue cross sits at about (−10.5, −21.9) km/s, read from the axes to within 8; the Sun reads U about 10.5, V about 21.9 and W about 9.1 km/s (489 stars), the opposite sign to the cross. Accepted within 1.5, 2 and 1.5. A student who enters the stars’ sign is told the Sun’s motion is minus the stars’ mean; one who takes V in another frame is sent back to the frame control.',
      'choose-two-samples':
        'The student chooses two limits and takes U, its uncertainty and the star count at each. Accepted when the smaller sample holds at least 50 stars, the larger holds at least half as many again, and the larger has the smaller uncertainty. At 100 pc U is 10.48 ± 1.72 (489 stars); at 1,000 pc 9.74 ± 1.03 (1,570 stars). The uncertainty is the scatter over the square root of the count.',
      'read-both-frames':
        'At 100 pc V is 3.77 km/s with the Strömberg correction and 12.24 with the Schönrich LSR, which the instrument adopts rather than measures. Accepted within 0.5 and 0.3; the page works out the gap (8.5 km/s). Either answer to the later step is acceptable if it is stated as an assumption.',
    },
    'the-rotating-disk': {
      'measure-a-and-b':
        'With the weighted fit A is 14.5 ± 2.6 and B is −15.2 ± 1.8 km/s/kpc; each accepted within 1. The instrument opens with all stars counted alike (A about −1.9, B about −7.9); the student chooses the setting whose curve follows the points.',
      'fit-by-hand':
        'A stars-only fit by hand with the halo speed at 0: reduced chi-square above 48 (any fit better than the best bounded one has a halo or a disk above 8 × 10^10) and below 140 (better than the opening guess); disk mass above 0 and at most 8.',
      'fit-stars-only':
        'Stars only, disk bounded at 8 × 10^10: reduced chi-square about 50 (within 5) and the disk at its bound, 8.0 (within 0.3).',
      'read-the-halo-fit':
        'With a halo the reduced chi-square is 4.79 (within 0.5), the halo’s far speed 254 km/s (within 10) and the total at 8.3 kpc 270 km/s (within 5), which runs 26 km/s above the 244 adopted for the Sun.',
      'mass-at-two-radii':
        'Own readings, so there is no single value. Accept any inner and outer radius from 2.5 to 18.7 kpc with the outer at least 1.5 times the inner, and a circular speed at each that matches the plotted points at that radius within the page’s own reading band (speeds in this plot run from about 200 to 330 km/s). The page works out the mass inside each radius, M = v² r ÷ G, in 10^10 solar masses; the key is that rule. Both masses are estimates: the mass is taken as spherical, which a disk is not, and the points scatter.',
      'halo-share-two-disks':
        'The first share is the best fit with a halo: 43.5 percent of v² at 8.3 kpc (within 3), taken with Model parameters on the best fit. The second comes from the student’s own sliders, so it has no single value: the disk must be lighter than the fit’s (the share must exceed the first by more than 1 point) and the reduced chi-square no higher than 15, so that the share means something. The point is that the halo’s share is not one number: it depends on the disk assumed.',
    },
    'cluster-membership': {
      'measure-the-cluster':
        'With proper motion and parallax at threshold 0.5: cluster motion (−1.227, −2.041) mas/yr, each within 0.05, and 506 stars above 0.5 within 8.',
      'move-the-threshold':
        '497 stars above 0.99 and 509 above 0.1, each within 6: the count barely moves.',
      'read-the-distance':
        'Mean parallax of the members 0.385 mas (within 0.02) and the uncorrected 1 over parallax reading 2.6 kpc (within 0.15), with no zero-point correction; the feedback gives the measured 2.324 kpc with its labels.',
    },
    'who-gets-counted': {
      'count-a-shallow-survey':
        'At limit 14: 167 stars counted (within 8) and 6.3 percent (within 0.5).',
      'count-a-deep-survey':
        'At limit 18: 1,289 counted (within 40) and 48.7 percent (within 1.5).',
      'reach-of-your-limit':
        'A limit from 14 to 18 that the student sets, and the student’s own distances for a Sun-like star (M = 4.74) and a red dwarf (M = 10), each within 4 percent of 10 pc × 10^((limit − M) ÷ 5): at limit 14, 711 pc and 63 pc. A distance far too large means 10 was raised to m − M without dividing by 5.',
      'read-the-two-means':
        'Mean absolute magnitude of the counted stars 3.79 at limit 14 and 6.99 at limit 18 (each within 0.2), and 8.32 for every star (within 0.15), taken from the instrument; a reading taken at another limit than the one named is flagged.',
    },
    'why-the-bright-ones-win': {
      'measure-the-shells':
        'Limit 16, population: 0.50 mag in the 0-250 pc shell (within 0.15) and 3.56 in the 750-1,000 pc shell (within 0.25).',
      'bias-at-two-limits':
        'Standard candles, the bias at the limit read at two different limits from 15 to 17 (both within 0.2 of -0.645; -0.67 at 15 and -0.56 at 17), entered with the sign shown. A reading from a limit past 17, where the cone runs out of stars, is refused in words.',
      'a-second-bias':
        'Limit 18, cut 3 sigma: parallaxes 18.1 percent too large (within 1.5) and absolute magnitudes 0.25 mag too faint (within 0.04).',
    },
    'extending-an-experiment': {
      'the-fit':
        'Slope 1, 200,000 planets, cutoff 3: half-way distance 0.255 (within 0.003), its uncertainty 0.0243 (within 0.004), 0.6 of the trials bound (within 0.01) and 0.596 of the synthetic population (within 0.02).',
      'a-uniform-population':
        'Slope 0: 0.451 bound in the synthetic population (within 0.02), 0.149 below the trials’ 0.6 (within 0.03).',
      'move-the-definition-yours':
        'Slope 1, cutoff 6 (4, 10 alike): 0.289 (within 0.004), 0.701 bound (within 0.02); cutoff 2: 0.233, 0.529.',
      'which-trial-moved':
        'By pair: 2 and 3, one trial, bin 0.255; 3 with 4, 6 or 10, one, 0.225; 2 with 4, 6 or 10, two, nearest 0.225; among 4, 6, 10, none (0, none).',
    },
    'refitting-a-transit': {
      'the-fit':
        'Setting 1: period 3.52454 (within 0.00005), Rp/R* 0.11926 (within 0.0004), a/R* 9.21 (within 0.08), impact parameter 0.430 (within 0.012), reduced chi-square 7.98 (within 0.06).',
      'sigma-and-profile':
        'Rp/R* sigma 0.00164 (within 0.0002), profile 0.11797 to 0.12043 (each within 0.0003); impact parameter profile 0.368 to 0.476 (each within 0.012).',
      'shift-from-your-fit':
        'Setting 0: Rp/R* 0.11767 (within 0.0004), sigma 0.00050 (0.00012), shift worked out from their own two values and their own sigma (3.2 for these numbers).',
    },
    'two-periodograms': {
      'the-two-periods':
        'Lomb-Scargle 1.7689 d (within 0.01), box 3.524 d (within 0.002), ratio 0.502 (within 0.004).',
      'the-box-with-your-limit':
        'Per limit in the key (2 h sits at the edge); within 0.06 h, 100 ppm, S/N 4.',
      'separation-from-your-period':
        'Their box period, 3.5238 to 3.5241 d: 15 to 24 fit sigmas, 9 to 14 at 1.7x.',
    },
    'sampling-a-posterior': {
      'the-draws-at-your-ratio':
        'Per a/R* in the key; medians within 0.0003 (Rp/R*) and 0.008 (b), widths 0.00006 and 0.0012.',
      'did-it-converge':
        'Largest R-hat between 0.99 and 1.05, smallest effective sample size between 400 and 40,000, acceptance 0.72 (within 0.1).',
    },
    'integrators-in-practice': {
      'four-drifts':
        'Kepler-16, 3 periods, 500 steps: explicit Euler +49.75 percent (within 0.5), symplectic Euler -0.002317, velocity Verlet +0.001768, Runge-Kutta 4 -6.47e-8 (each within 3 percent, with the sign) and 10,722 steps. Explicit Euler is about 50 because its orbit has changed, not because its error is small.',
      'choose-the-second-step':
        'Per step count in the key; drifts within 5 percent.',
      'the-engine':
        '438 steps: velocity Verlet +0.002304 (within 5 percent), Runge-Kutta 4 -1.22e-7 (within 5) and symplectic Euler -0.0001646 (within 10); the application’s engine gave +0.002299 and -1.217e-7.',
    },
    'the-completeness-curve': {
      'raw-against-truth':
        'First preset: raw count 96.2 percent of the truth in the 8-10 bin (within 2) and 56.7 in the 10-12 bin (within 3).',
      'correct-the-fade':
        'Second preset, bin 8-10: raw 13.3 percent (within 2) and corrected 0.97 times the truth (within 0.08).',
      'when-it-cannot-help':
        'Third preset, bin 10-12: 3 stars (within 1) and an error of 0.459 (within 0.06).',
      'the-catalog-own-magnitudes':
        "First preset, bin 10-12: 1.00 from true magnitudes (within 0.06) and 1.60 from the catalog's (within 0.12).",
    },
    'what-a-spectrum-is-made-of': {
      'measure-two-clouds':
        'With a 6,000 K source, a 4,000 K cloud and gas 3, the H-alpha center reads about 19.9 percent of the source’s brightness, and about 251.6 percent with the cloud at 8,000 K; the validator accepts 19.9 within 1.5 and 251.6 within 8. Below 100 percent is a dark line and above 100 percent a bright one. A student who reads the equivalent width instead, or zooms on the wrong line, gets numbers that are not percentages of the source’s brightness.',
    },
    'lines-and-motion': {
      'measure-one-shift':
        'Synthetic star 1 reads about +86 ± 5 km/s and star 2 about −143 ± 5 km/s from H-alpha. The true values, +85 and −142, are accepted within 12 km/s. The velocity is positive for a redshift (a line at a longer wavelength than rest): a student who reports star 2 as +143 has dropped the sign.',
    },
    'color-and-temperature': {
      'choose-three-peaks':
        'Any three temperatures are accepted whose peak × temperature is 2.898 million nm·K within 1.5 percent each, if the hottest is at least three times the coolest; close ones get a message asking for a wider spread. 3,000, 6,000 and 12,000 K give peaks near 966, 483 and 241.5 nm.',
      'three-colors':
        'B − V (Vega system) of about 1.69 at 3,000 K, 0.60 at 6,000 K and 0.15 at 10,000 K. Within 0.05 is accepted; a student who reads the g − r row instead will be a little off at every temperature.',
      'which-thermometer':
        'The peak of 414.0 nm is a 7,000 K blackbody’s (2,897,772 ÷ 414.0) and the B − V of 0.676 a 5,600 K one’s, accepted within 150 K and 250 K. No single blackbody gives both: the synthetic star does not behave as one. The next step asks what to conclude.',
    },
    'keplers-laws': {
      'find-the-foci':
        'Closest about 0.5 AU, furthest about 2.36 AU; the foci lie about 1.86 AU apart.',
      'fast-and-slow-in-numbers':
        'Speed at periapsis should exceed speed at apoapsis by roughly the inverse ratio of the distances. The validator warns if the two are swapped, which is the common error.',
      'measure-four-planets':
        'At least five planets, spread over a factor of four or more in distance. P²/a³ should be near 1 for every row; the validator names the row that disagrees when the spread is above 50%, almost always a period in days.',
      'pick-a-distance':
        'Any distance from 0.3 to 25 AU in a gap between planets.',
      'check-the-estimate':
        'The period at the chosen distance, scaled from the nearest planet by the power three halves.',
      'work-the-law-out-step':
        'P² ÷ a³ = 1 within reading error. The star in this scenario is exactly one solar mass, so the constant is exactly 1 by construction, and the validator says so.',
      'weigh-trappist-1-yourself':
        'TRAPPIST-1 comes out at 0.0898 solar masses. The validator accepts within 0.008 and names the published value when a student lands on it.',
    },
    'retrograde-motion': {
      'watch-from-outside-first':
        'Both planets circle counterclockwise and neither ever reverses. Earth’s speed reads about 29.8 km/s and Mars’s about 24.1 km/s; students should notice both that Earth is faster and that it has less far to go. If a student reports a reversal here, they have already switched the frame.',
      'the-two-orbits':
        'Earth: 1.00 AU and about 365 days. Mars: 1.52 AU and about 687 days. The inspector computes these from live position and velocity, so readings drift by a per cent or two depending on when they are taken; anything within 5 per cent is a good measurement.',
      'how-fast-each-one-goes':
        'Earth 0.99 degrees per day, Mars 0.52, and a gain of about 0.46 degrees per day. A student getting a negative gain has subtracted the wrong way round.',
      'put-yourself-on-earth':
        'Earth sits still at the center, the Sun circles it once a year, and Mars’s trail carries a loop or a cusp. The loop needs roughly half a minute of running to appear: the trail has to fill and Earth has to reach opposition. Students who switch the frame and immediately switch back will see nothing.',
      'time-the-reversal':
        'The direction turns near day 170 and again near day 242, then every 780 days: a loop of about 72 days. Any two brackets that contain the turns are accepted and their widths are the uncertainty, so a bracket of a day or two beats one of ten. A pair in which nothing fell is refused.',
      'nearest-and-furthest':
        'Closest about 0.5 AU, furthest about 2.5 AU, a ratio near 5. Readings of 0.53 and 1.98 are typical if the student has not watched a full synodic period, and that is fine: the point is that the ratio is large, not its exact value. The real range is 0.38 to 2.68 AU because of the eccentricities this model leaves out.',
      'do-it-for-the-sun':
        'The Sun traces a closed circle of radius 1 AU around Earth, once a year, with no loop and no cusp anywhere on it. Switching to the world frame stops the Sun dead; switching to the Sun’s own frame puts Earth back on the circle. Students often find this screen more unsettling than the Mars loop, which is a good sign.',
    },
    'transit-photometry': {
      'choose-the-two-stretches':
        'Out of transit the mean is near 1.0000. The floor is curved, so √δ overshoots the radius ratio by 6 to 10%, by where the stretch sits.',
      'correct-it-and-get-a':
        'With the limb-darkening correction and a stellar radius of 1.155 solar radii, the recovered planet radius lands near 1.38 Jupiter radii, the published value for HD 209458 b.',
      'time-two-transits':
        'Two successive transits are about 3.52 days apart. Students who miss a transit will get a multiple of that; the validator catches the doubled value and says so.',
      'from-a-period-to-an':
        'A 3.52-day period around a 1.148 solar mass star gives a semi-major axis near 0.047 AU and an equilibrium temperature of order 1400 K.',
      'compare-the-two-curves':
        'With a companion half a magnitude fainter, the depth is near 1.1%; period and shape do not change.',
      'find-the-hidden-companion':
        'The blended depth is shallower; the ratio of the depths gives a contrast near half a magnitude and the corrected radius matches the clean one.',
    },
    'orbital-energy': {
      'fire-it':
        'A low launch speed gives a suborbital arc that returns to the surface. Total energy is clearly negative.',
      'fire-it-again':
        'A high launch speed gives a path that leaves and does not return. Total energy is at or above zero.',
      'find-the-dividing-line':
        'The dividing line is where the total energy bar reaches zero. Students should be able to bracket it within a small range of the slider.',
      'bracket-the-dividing-speed':
        "Two numbers with a gap between them, either side of 10.9 km/s. The instrument opens at 9 km/s and the escape speed is withheld on this step, so the bracket is the student's own. A student who moved the slider in whole units will report a gap of 1 km/s; one who worked through the last stretch in tenths will report 0.1. Both are correct measurements and the difference is the point - the gap is the uncertainty, and the check says so rather than marking the coarse one wrong. A pair on one side of the line is refused with the side named; a pair that brackets the line but is more than 0.5 km/s apart is valid but wide, and is told to close the gap from both sides.",
      'read-the-escape-speeds':
        'About 2.4, 11.2, 59.5 and 618 km/s for the Moon, Earth, Jupiter and the Sun at one body radius. Each box is filled by Take reading from its own row, so the four values are the student’s record, and the next step returns the earlier prediction beside them. A student whose Earth value is far from 11.2 has left the start distance above one radius; the step says so and asks for the readings again.',
      'watch-the-total':
        'The kinetic and potential bars change continuously; the total does not. This is the observation the next question depends on.',
      'check-it-yourself':
        'ʻOumuamua’s total energy is positive. The eccentricity is above 1 and the path is hyperbolic.',
    },
    'weighing-stars': {
      'watch-them':
        'Two stars of 2 M☉ each, 4.00 AU apart, read off their cards on the canvas. The point of asking is that they are equal: everything the next few screens conclude about the balance point follows from that, and a student who has not checked will not notice when it stops being true on screen 9.',
      'what-are-they-going-round':
        'Both arms read 2.00 AU. Worth saying out loud that the cross is drawn by the renderer from where the two stars are at that instant rather than placed there by the investigation - it is a measurement of the pair, which is why it stays still while they swing round it.',
      'try-it':
        'At 4 M☉ and 1 M☉ the arms are 0.80 and 3.20 AU, a ratio of 4.00 against a mass ratio of 4.00. Expect somebody to ask why the pair restarts when they move a slider: because a star whose mass changed mid-orbit would be on a path that no longer closes, so the pair is restood rather than edited. That is worth two minutes.',
      'a-practice-run':
        'Practice pair: a = 2 AU, P = 2 years, giving a total of 2 solar masses.',
      'take-the-orbit-readings':
        'The mystery pair is 4 AU apart: Star A about 1 AU from the balance point, Star B about 3 AU. Students take both arms and the separation from the panel; any phase gives the same readings.',
      'time-the-laps':
        'One lap takes about 4 years. Students say how many laps they timed and take the stopwatch reading; the page divides. Expect the half-lap slip.',
      'weigh-the-pair':
        'a³ = 64, P² = 16, so the total is 4 solar masses. Students choose which reading is a; each wrong choice, half a lap and months get a named slip.',
      'compare-the-two-arms':
        'Star B swings about three times as far out as Star A; the nearer star is the heavier.',
      'share-the-total-out':
        'The 3:1 distance ratio splits the 4 solar masses into 3 and 1.',
      'weigh-a-new-pair':
        'The independent pair is a = 3 AU, P = 3 years, giving 3 solar masses.',
      'which-reading-limits-the-mass':
        'No fixed value: the two mass changes are the ones the student’s own error bars gave in the step before (a moved by its bar, P moved by its), and the student names the reading with the larger change, a or P. The first letter is read, either case; the check compares the answer with the two changes shown, so it holds whichever bars the student drew. An answer that is neither a nor P is asked again; the wrong one of the two draws a note to look at the larger change. A mass goes as a³ / P², so a is counted three times its fractional error and P twice, and a hand-timed lap usually makes P the limit.',
    },
    'black-holes': {
      'the-event-horizon':
        "The card gives 10 M☉ and a Schwarzschild radius of 29.5 km, so 59.1 km right across. The labels on the canvas are the renderer's own: they name the dark region, the disk and the jets, which are what such a system looks like from outside. None of them is the black hole, and it is worth saying that out loud.",
      'thirty-kilometers-is-not-very':
        'The readout puts the two scales side by side on purpose: about 16 world units drawn, 59.1 km real. The drawn size is whatever lets four orbits fit in a window and carries no information. Students who try to measure the horizon off the screen are doing the thing this screen exists to stop.',
      'choose-three-masses':
        'Students choose their own three masses: distinct, the heaviest at least four times the lightest, and not a chain of doublings. Every radius is 2.95 km per solar mass (2 M☉ gives 5.9 km, 25 M☉ gives 73.8 km), so the points fall on a straight line through the origin whatever they choose. The step refuses repeated masses, a spread under a factor of four, three doublings and a radius taken at another mass. The hole on the canvas changes with the slider and its orbiters change with it, which is the consequence the graph is about.',
      'squeeze-the-sun':
        'Squeezing one solar mass: the Sun today gives 0.2% of light speed, Earth-sized 2.2%, 30 km gives 31%, 6 km gives 70%, and 2.95 km gives exactly 100%.',
      'the-right-answer-for-the':
        "Both orbiters have the same period, to as many figures as the readout gives. That is the whole demonstration: eight solar masses is eight solar masses, and at the same distance the orbit is the same orbit whether the center is a star or a hole. Expect at least one student to predict the black hole's orbiter will be faster or will spiral in; neither happens, and the reason is that a black hole is not a stronger kind of gravity.",
      'mass-divided-by-volume':
        'The density marker moves down the ladder as mass rises. At 10 solar masses it sits near nuclear density; at a million it is ten powers of ten lower.',
      'the-thermometer':
        'The thermometer level falls with mass. Sagittarius A* comes out at 1.4×10⁻¹⁴ K, far below the coldest temperature ever produced in a laboratory.',
      'a-timeline-that-will-not':
        'The lifetime bar for a 10 solar mass hole reaches 70 zeros against the universe’s 10.',
      'read-twenty-against-ten':
        'At 20 M☉ against 10 M☉ the four readings are radius ×2.00, density ×0.250, temperature ×0.500 and lifetime ×8.00. The step refuses a set taken at another mass, or at two different masses. The density factor is the one most students get wrong at the prediction: they choose ×½, treating it like the temperature.',
    },
    'radial-velocity': {
      'toward-away-toward-again':
        "The live readout pairs the star's place in its orbit with what a spectrograph would read there. The sign is the thing to draw out: negative means approaching, which is the opposite of what most students guess, and it is a convention about wavelength rather than a fact about the star.",
      'open-the-real-instrument':
        'The instrument measures whichever star is selected, so this is the screen to make sure they have selected one. The readout underneath gives the phase and the reading together, which is the pairing the rest of the investigation relies on.',
      'measure-the-period':
        'The curve repeats every 3.52 days. Students reading between successive peaks typically land between 3.3 and 3.8; anything in that range is a good measurement off a live plot. The published period is 3.5247 days. The event watch stops the run at the most positive radial velocity. Two stops bracket one period: about 3.5 days. While it is stopped, ask which way the star is actually moving on the canvas and whether the sign agrees - that is the point of stopping rather than reading it off a graph.',
      'read-k-off-the-panel':
        'The panel reports K near 84 m/s once a full cycle is recorded, which matches the published semi-amplitude for HD 209458 b. A student answer near 168 has taken the full peak-to-peak range rather than the semi-amplitude and should be sent back to step 14.',
      'read-the-two-wobbles':
        'Any two masses: the star’s orbit is in proportion (0.3 and 3 Jupiter masses give about 1.4e-5 and 1.4e-4 AU).',
      'one-thing-at-a-time':
        'The rv-mass instrument holds star, period and viewing angle fixed, so K is strictly proportional to planet mass: an Earth gives 0.38 m/s, a Neptune 6.6, HD 209458 b 84, and a five-Jupiter planet 609. At step 18 students match the weighing instrument to their measured K and should land near 0.69 Jupiter masses, the published value; the accepted range is 0.61 to 0.77, wide enough to absorb a slightly misread K.',
      'the-same-planet-four-viewing':
        "The observer has been swung to 90 degrees on the live system: one controlled change, nothing about the star or planet touched. The panel's inclination presets are the analytic version of the same idea, and the two should be read together rather than confused - the panel tilts a model, the observer angle moves where we are standing.",
      'characterize-the-planet':
        'Set to 1.38 Jupiter radii and 0.69 Jupiter masses (it opens on a Jupiter of its own), the panel reports a bulk density of 0.33 g/cm³: about a third the density of water and a sixteenth of Earth’s. It receives roughly 785 times Earth’s starlight and sits far inside the inner edge of the modeled zone. At step 33 the accepted density range is 0.25 to 0.41; a student answering near 5.5 has read Earth’s density from the comparison text rather than the planet’s.',
    },
    'goldilocks-question': {
      'three-distances-yours':
        'Any three distances from 0.3 to 3 AU, one twice another and at least a factor of two overall, with the starlight taken at each: starlight × distance² is 1.00 within 12%. The check names a reading taken at another distance and a missing doubling.',
      'the-star-is-not-running':
        'The shell areas read 1×, 4×, 9× and 16× at 1, 2, 3 and 4 AU, and the third line of the readout gives 1, 0.25, 0.111 and 0.063 Earths. The last line never changes: the total energy crossing the shell is the same at every distance.',
      'four-stars-one-planet':
        'At a fixed 1 AU: the red dwarf gives 0.0015 Earths, the orange dwarf 0.34, the Sun 1.00, the brighter star 5.1. The starlight equals the luminosity exactly, because the distance is 1 AU.',
      'so-where-would-a-planet':
        'One Earth of starlight lies near 0.04 AU for the red dwarf and 2.3 AU for the brighter star. Conservative zones: 0.042 to 0.080, 0.98 to 1.69, 2.11 to 3.58 AU.',
      'now-put-it-round-the':
        'The ring runs from 0.98 to 1.69 AU. Venus at 0.72 AU sits inside the inner edge and Ceres at 2.77 AU well beyond the outer one, so Earth and Mars are the two worlds inside. Mars being inside is the point of the screen and is worth waiting for a student to notice. Venus at 0.72 AU is inside the inner edge, Earth at 1.00 is comfortably in, Mars at 1.52 is just inside the outer edge on the conservative definition, and Ceres at 2.77 is far outside. Have them click each and read the distance and insolation rather than being told: the numbers come from the same functions that draw the ring.',
      'two-definitions-of-the-same':
        'Around the Sun the conservative zone is 0.98 to 1.69 AU and the optimistic zone is 0.75 to 1.77 AU. The inner edge moves much further than the outer one, which surprises most students.',
      'the-wider-definition-on-the':
        "The inner edge visibly jumps inward from 0.98 to 0.75 AU while the outer barely moves, 1.69 to 1.77. Venus at 0.72 AU is still outside it, by about 0.03 AU. The census of the Solar System does not change: Earth and Mars, on either definition. Venus is now inside the optimistic zone at 0.72 AU against an inner edge of 0.75. Nothing about Venus changed - the definition did. That is the screen's whole point, and the readout says which definition is in force so the change is attributable.",
      'a-year-on-a-circular':
        'On a circular orbit the starlight graph is a flat line. That is the observation the next prediction depends on.',
      'run-an-eccentric-year':
        'At a = 1.2 AU and e = 0.45 the planet swings between 0.66 and 1.74 AU, receiving 2.30 and 0.33 Earths. The starlight peak is narrow and the trough is wide, because the planet moves fastest at periapsis.',
      'crossing-the-edges':
        'At e = 0.45 the planet spends about 56% of its year inside the conservative zone; at e = 0.3 about 78%; on a circular orbit at the same semi-major axis, 100%. Wanderer swings between 0.66 AU at closest approach and 1.74 AU at furthest, so its starlight varies by a factor of about seven over one year. Arm the watch at periapsis, read the insolation, then let it run to apoapsis and read it again. Being inside the zone for part of a year is not the same as being habitable, and the next screen is where to say so.',
      'two-runs-one-orbit':
        'Any two runs at one semi-major axis, one circular (100% of the year inside the zone at 1.2 AU) and one eccentric enough to leave it, with the fraction taken from the panel (the panel works out the year; the planet on the canvas stays at e 0.45), both at a semi-major axis of 1.2 AU. At 1.2 AU: e 0.2 gives 89%, 0.3 gives 78%, 0.45 gives 56%, 0.6 gives 38%. The check names a fraction that was typed rather than taken, a typed eccentricity that is not where the control was, and readings at two semi-major axes or away from 1.2 AU.',
      'all-seven-planets':
        'Insolations: b 4.18, c 2.22, d 1.11, e 0.65, f 0.37, g 0.25, h 0.14 Earths. The conservative zone runs 0.0254 to 0.0499 AU, putting e, f and g inside. Switching to optimistic brings d in as well.',
      'watch-it-run':
        'The whole system fits inside the ring plus a little either side. Orbital periods from the inspector: b about 1.5 days, c 2.4, d 4.0, e 6.1, f 9.2, g 12.4, h 18.8. TRAPPIST-1b completes about twelve laps for each one of h. Seven planets on their real orbits, with the zone drawn at the same scale. The caution printed on the ring matters: TRAPPIST-1 at 2,566 K is below the temperature range the published fit covers, so the model is evaluated at its own lower limit rather than extrapolated.',
      'take-the-readings-yourself':
        'e 0.65, f 0.37, g 0.25 Earths, with the zone running 0.0254 to 0.0499 AU. The validator accepts anything within five percent and names the specific fields that are off, so a student who has read the wrong row is told which one rather than being given the value. TRAPPIST-1e receives about 0.65 Earths, f about 0.37, g about 0.25. Selecting each planet gives the same numbers from the same code that draws the ring, so a student can check the instrument against the world it describes.',
      'three-planets-that-all-look':
        'All three candidates receive close to one Earth of starlight and all three are inside the zone. The differences are atmosphere, size and stellar activity.',
    },
    'missing-mass': {
      'put-the-mass-somewhere':
        'All four presets should be pressed. The falling presets return an outer slope near -0.50 and the shape reads "falling, Keplerian"; the disc reads about -0.28 and "falling"; "What galaxies do" reads about +0.10 and "FLAT". The +0.10 is worth a word if a student queries it: a pseudo-isothermal halo approaches its asymptote from below, so over a finite range it is still climbing slightly. The claim the investigation makes is comparative — flat rather than -0.5 — and the panel’s bands are set for that.',
      'the-solar-system-plotted':
        'The Solar System returns an exponent of -0.500 and the panel names the shape Keplerian. Mercury sits at the left of the plot at 48.5 km/s and 0.389 AU, and Neptune at the right at 5.43 km/s and 30.1 AU, both within a per cent of the real values, and every point lies on the dashed prediction. This is the agreement the rest of the investigation is measured against.',
      'what-the-speed-tells-you':
        'On the falling curve, dragging the marker from 2 kpc to 30 leaves the lower plot almost level and the readout says the enclosed mass "barely changes (x 1.00)". On the flat curve the lower plot is a straight line through the origin and the readout says it "roughly doubles (x 2.00)". On the real galaxy the visible dashed line accounts for about a quarter of the enclosed mass at 30 kpc, which is the number step 20 will reproduce independently.',
      'measure-the-enclosed-mass-yourself':
        'The flat curve gives 2.62, 5.23, 10.46 and 15.69 in units of 10^10 solar masses at 5, 10, 20 and 30 kpc: exactly proportional to radius, and the plot is a straight line through the origin. The falling curve gives 5.23 at 30 kpc, the same as it gives at 10, which is the contrast the step is for. Students who read 5.2 rather than 5.23 are fine; the point is the proportionality, not the third digit.',
      'measure-the-expected-curve':
        'The Spiral Galaxy scenario gives an exponent near -0.45 and the shape reads Keplerian. It is not exactly -0.5 because the disc carries about a fifth of the visible mass, so the enclosed total does keep growing a little; students who notice that discrepancy and can explain it are ahead of the investigation. The visible mass reads 14.7 solar masses in the model’s own units.',
      'measure-the-real-curve':
        'The Milky Way Rotation scenario gives an exponent near +0.02 and the shape reads Flat. The visible mass is unchanged at 14.7, which is the point worth drawing out: nothing about the bookkeeping changed, only the motion. The last field takes the ratio of a star the student selects (Take reading); any star in the outer three fifths is accepted. The outermost reads about 1.9 times the prediction; a star near the center reads below 1 and is told it is no outer star.',
      'try-it-with-stars-alone':
        'Expect frustration, and protect it. The disc starts at zero and there are no presets. A heavier disc lifts the whole curve and overshoots the inner points long before it reaches the outer ones; a wider disc flattens its peak a little and moves it outward but still comes back down. The best achievable stars-only fit is an average miss of about 15 km/s at a disc mass near 8.5 and a scale length near 4.5, and it is worst at 30 kpc where the model runs about 27 km/s too slow. Students who get anywhere near 15 have found the real answer and should be told so.',
      'record-your-best-stars-only':
        'Around 15 km/s for the average miss, a disc mass between 6 and 10, and the worst miss at 30 kpc with the model too slow. A student reporting an average miss under 10 has almost certainly left the halo on or misread the row; a student reporting 40 or more has not swept the range. The sign of the worst miss is the field that matters most: too slow, at the outer edge, every time.',
      'now-add-the-halo':
        'The disc is held at the mass its light implies; only the halo moves. Raising the halo strength from zero lifts the outer curve while the inner points barely move, which is the observation the whole exercise exists to produce. FITTED appears once the average miss drops below about 4.7 km/s. There is a real degeneracy between halo strength and core radius, so a range of settings will fit: anything from roughly 130 to 170 km/s with a matching core between 4 and 8 kpc gets there, and the step 20 ratio is 2.9 to 3.9 for all of them. That degeneracy is a feature of the real problem and worth naming.',
      'record-the-fit-that-works':
        'A halo flat speed near 150 km/s and a core radius near 6 kpc, with an average miss around 2 km/s. The visible mass reads 3.35 and the halo mass inside 30 kpc reads about 11.4, both in units of 10^10 solar masses. Because of the degeneracy the individual halo numbers will vary between students while the halo mass, and therefore the ratio at step 19, will not vary much.',
      'compare-your-two-fits':
        'The table is copied from the two records: an average miss of about 15 km/s for the stars-only fit against about 2 for the halo fit, with the data good to about 5. Credit an answer that picks the halo fit and cites the error bars.',
      'what-the-halo-is-holding':
        'With the halo on the star holds 20 kpc indefinitely. The readout shows a launch speed near 146 km/s against about 77 km/s for what the visible disc alone could hold — a factor of nearly two in speed, which is a factor of nearly four in the mass required. Switching the halo off sends the star out past three times its launch radius within a few seconds and the verdict line appears. Relaunching at 8 kpc with the halo off keeps the star, because the disc still dominates there; that contrast is worth asking for explicitly.',
      'take-the-halo-away-from':
        'Collect the held prediction before anyone touches the toggle: the tempting answers are no change and an inward fall, which treat the halo as scenery and removing mass as adding a pull. With the halo off, stars outside the bulge’s immediate pull drift outward within seconds and the disc comes apart; those nearest the bulge stay. The fitted slope climbs. Reloading the scenario restores it; the toggle alone does not, because the stars have already moved.',
      'zwicky-s-arithmetic-and-the':
        'Done correctly, Coma comes out near 1.6 x 10^15 solar masses, about 11 times the galaxies and hot gas combined and about 54 times the galaxies alone. Selecting "forget the factor of 3" divides the mass by exactly three. Selecting "forget to square it" collapses it by a factor of a thousand and the discrepancy disappears entirely, which is the most useful thing on the panel: an answer that shows no discrepancy is the signal that the arithmetic went wrong, not that the problem went away.',
      'measure-the-simulated-cluster':
        'Twenty-four members, a speed spread of 20.5 simulation units per time, and a cluster radius of about 2516 simulation units. The visible mass reads 96 solar masses. Because the scenario is paused and seeded these are the same for every student, so a different answer is a reading error rather than a different moment.',
    },
    tides: {
      'three-points-three-pulls':
        'At a distance of 1.00 the three arrows are visually indistinguishable, which is the intended reaction. The readout gives 3.43 × 10⁻⁵, 3.32 × 10⁻⁵ and 3.21 × 10⁻⁵ m/s², and the last row reports the near side as 6.9% larger than the far side. Students who slide the distance down to 0.2 will see the arrows separate visibly, which is worth encouraging.',
      'take-the-center-away':
        'The residual row shows about 1.1 × 10⁻⁶ m/s² outward on each side, roughly a thirtieth of the pull itself, and the panel reports the magnification between the two rows. The center shows a dot rather than an arrow, and students regularly ask whether that is a drawing error; it is the answer.',
      'choose-four-distances':
        'Any four distances from 0.2 to 2 times the Moon’s, each stretch read at the slider position beside it. The mass is held at the Moon’s, so every row has stretch × distance³ near 1.00. The check warns on swapped or mismatched rows and on a span under a factor of four.',
      'pick-a-new-distance':
        'A multiple of 0.05 between 0.2 and 2, not near their four.',
      'read-the-new-distance':
        'Stretch near 1 ÷ distance³ at their distance; the estimate is set beside it.',
      'choose-three-masses':
        'Any three masses from 0.25 to 4 times the Moon’s, at distance 1: stretch ÷ mass is 1.00 in every row. The check warns if the distance moved or the masses are within a factor of two.',
      'seven-real-tides-on-one':
        'The seven bars run from 5.05 × 10⁻⁷ m/s² for the Sun on the Earth to 68 m/s² for a stellar-mass black hole on the Sun at three million km. The two comparisons worth drawing out are the Moon beating the Sun by 2.2, and the last two rows differing by 1.2 × 10⁵ for a fifty-fold change in distance alone.',
      'stretch-against-grip':
        'At 5 Earth radii and lunar density the green bar dwarfs the red one and the verdict reads HOLDS TOGETHER. The bars become equal near 1.50 Earth radii; this panel does not print where.',
      'hunt-the-crossing':
        'Comet ice crosses near 2.64 Earth radii and iron near 1.22 (the slider moves in 0.05, so 1.20 or 1.25). The check accepts within 0.12 of the model and refuses the two swapped.',
      'the-roche-limit-and-why':
        'With porous ice at 600 kg/m³ the no-strength limit is 2.47 Saturn radii, or about 149,000 km, and the keeps-its-shape limit is 1.27 Saturn radii. The A ring’s outer edge is at 2.27 Saturn radii and Mimas at 3.08, so the rings sit inside the outer limit and the innermost round moon sits outside it. That is the payoff of the screen.',
      'change-what-the-moon-is':
        'Both arcs move inward as density rises: the no-strength limit runs from 2.47 Saturn radii at 600 kg/m³ to 1.14 at 6,000. Above roughly 2,500 kg/m³ the keeps-its-shape limit drops below one Saturn radius and the panel reports it as being inside Saturn itself rather than drawing it.',
      'the-extreme-case-running-live':
        'The star on its close passage sheds debris that spreads along the orbit; the scene holds one star and the hole, so there is no further-out pass to compare with. Students will ask whether the streams are real. The answer to give is that the geometry is plausible and the mechanism is a threshold rule, not a fluid calculation, which the screen also says.',
      'a-star-and-a-black':
        'At ten solar masses the tidal radius is about 1.9 million km against a 29.5 km horizon, a ratio of 6.4 × 10⁴. At Sagittarius A* the ratio is about 11. The two meet near 1.6 × 10⁸ solar masses, and the billion-solar-mass preset reads SWALLOWED WHOLE.',
    },
    'butterfly-effect': {
      'the-reproducibility-control':
        'About a minute of running from one button. The separation should read exactly zero for the whole run and the instrument should report "the two runs are identical". The section reports both intervals - 40.0 simulated seconds each, against 40 asked for - and says in as many words that nothing was changed between the runs. Any nonzero value means something was; the parameter-difference line will name it. This is also the moment to point out that the runs are compared on simulated time, not wall-clock time.',
      'measure-the-binary':
        'A growth factor of order 100 over four or five orbits, a straight-line fit around r-squared 0.99, and no e-folding time. The instrument should say the separation is growing in proportion to time. Students often read the refusal as an error; it is the result. The section names the nudge - 1500 km along x - as the only difference between the runs, which is worth reading aloud before the result.',
      'measure-the-triple':
        'The guided pair runs a defined forty seconds at a defined step, so this is now the same for everyone: an e-folding time of 8.33 simulated seconds, r-squared 0.991, growth about 220, fitted between t = 5.3 and t = 29.3. The shaded band on the log plot marks that interval. Reproducibility is the change worth noticing here - two students who disagree have loaded different scenarios, not made different measurements.',
      'write-down-what-you-measured':
        'Expect tau 8.3 s, r-squared 0.99 and growth about 220. Values of tau outside 7 to 9 mean the wrong run or the wrong scenario rather than a physics error. The field validation warns rather than blocks, so a student can record an unexpected number and discuss it.',
      'the-numerical-control':
        'Two controls, about a minute each, and the three e-folding times should agree far better than the twenty per cent the verdict allows. Measured: 8.333 s at the shipped step with symplectic Euler, 8.322 s at half that step, 8.314 s with velocity Verlet - a spread of 0.1 per cent, reported as resolved. Two things to check if it does not read that way. Wild disagreement means something else changed as well, and the parameter diff will name it. A verdict that says the repeats did not change the arithmetic means the same control was run twice: the section refuses to count agreement between two identical calculations, which is a point worth making out loud. Note also that the step control halves the MEASURED step rather than the setting - this lab ships with no cap at all, so halving the setting would have halved nothing.',
      'move-the-horizon':
        'The e-folding time should be essentially unchanged by a smaller or larger perturbation; what moves is the time at which the two runs become visibly different, and it moves by ln(factor) times tau. A perturbation ten times smaller buys about sixteen extra seconds and no more.',
    },
    'when-orbits-lock': {
      'measure-the-four-periods':
        'Periods of about 1.769, 3.552, 7.155 and 16.69 days and ratios of 2.007, 2.014 and 2.333, settling within about thirty Io orbits. The figures to draw attention to are the "closer than chance" numbers, which come out around 2, 1 and 25 depending on how long the run has been going.',
      'rank-the-three-pairs':
        'The three pairs ranked by the "closer than chance" figure: Callisto–Ganymede 1, Europa–Io 2, Ganymede–Europa 3 (figures near 25, 2 and 1, moving with the run). The check warns on any other order.',
      'watch-the-line-ups':
        'The sky dial should be a broad arc rather than a tight clump, and the arrow short. Most students predicted clustering at step 7, so this is the moment the investigation turns; do not rescue it too quickly.',
      'watch-the-laplace-argument':
        'Three verdicts in order over about ten minutes: confined, then one reversal, then libration. If a class has less time, the first two are enough to make the argument as long as the paired control at step 17 is also run.',
      'capture-the-laplace-libration':
        'A center within a degree or two of 180, an amplitude near 26 degrees and a period near 2,100 days. A smaller amplitude or a much shorter period was taken too soon, from one swing; the check refuses it: leave it running.',
      'break-it':
        'CIRCULATION within about half a minute, with a period near 47 Io orbits. Worth remarking on how much faster this verdict arrives than the libration one, and why: one completed circuit proves circulation, while ruling out a slow circulation takes as long as it takes.',
      'the-awkward-case':
        'Never LIBRATION. The verdict passes through confined, then either "the center is moving" or "it has turned back once", and the reported amplitude grows through the run. The growing amplitude is the specific evidence and is what step 20 asks about.',
      'measure-pluto-s-resonance':
        'LIBRATION about 180 degrees with an amplitude near 80 and a period near 19,600 years, against published values of 180, 82 and about 20,000 (within about 2%). It takes about ninety seconds.',
      'capture-pluto-s-libration':
        'The same three numbers, recorded. The validation accepts a center within 15 degrees of 180 and a period between 12,000 and 30,000 years; a value near zero for the center means the sign of the argument was read backwards, and the note says so.',
      'where-the-line-ups-happen':
        'The sky dial is a broad smear; the orbit dial clusters near 180 degrees with a spread of about 38. The instrument’s own summary line reads that every line-up happens near the outer body’s aphelion.',
      'the-rotating-frame':
        'Four different behaviors: the L4 probe reported as an equilibrium with an amplitude of 0, Patroclus librating about 296 degrees with an amplitude near 24 and a period near 13 Jupiter years, the L3 probe more than 150 degrees from where it started, and the wide probe circulating. The instrument needs about twenty Jupiter years - roughly forty-five seconds - before it will commit to any of them.',
      'capture-the-tadpole':
        'A center near 296 degrees, an amplitude near 24 and a period near 154 years (13 Jupiter years), a few percent above the 148 linearized. The validation catches a student who has read L4 instead of L5, which is the common slip, and one who has recorded Jupiter’s own period instead of the libration period.',
      'one-last-ratio':
        'A nearest ratio of 7:5, an offset of 0.3 to 0.5% (two to five times closer than chance), and circulation. The prediction before it asks whether it is resonant.',
    },
    'detect-this-planet': {
      'twelve-nights':
        'Have them actually select the star before going on: the instruments measure whichever star is selected, and a run planned against nothing is the commonest way this investigation stalls.',
      'schedule-a-twelve-nights-one':
        'Schedule A, seed 1, 8 m/s. The left panel shows twelve points tracing one full sine cycle; the right panel has at least one point in every phase bin. The readout gives phase coverage 10 of 10, scatter about 55.8 m/s against an expected 8, and chi-square per degree of freedom about 48.7. With the uncertainty dragged to zero the points sit exactly on the dashed curve, which is worth doing once with the class. Schedule A covers 9 or 10 of the ten phase bins. The readout underneath gives the live star\'s phase, which is what a phase bin is a bin of - worth pointing at, because students read "phase coverage" as an abstraction otherwise.',
      'write-down-what-schedule-a':
        'Coverage 10 of 10, scatter about 55.8 m/s, chi-square per degree of freedom about 48.7. A student reporting coverage below 10 has not loaded the preset; one reporting a chi-square near 1 has left the uncertainty far too high. The field check warns below 5.',
      'the-same-planet-invisible':
        'Schedule B. The left panel spans 38.7 days and looks almost flat; the folded panel shows all twelve points stacked in two adjacent bins. Coverage drops to 2 of 10 and chi-square per degree of freedom to about 1.9. Moving the cadence to 3.0 or 4.2 restores most of the coverage immediately, which is the cleanest way to show that the failure is the cadence and nothing else. Schedule B covers 2 bins of ten. Be exact about what is controlled: same star, same planet, same instrument precision, same twelve nights, same random draw. Only the cadence differs, so every conclusion here is a conclusion about cadence.',
      'write-down-what-schedule-b':
        'Coverage 2 of 10, scatter about 11 m/s, chi-square per degree of freedom about 1.9. The scatter being close to the 8 m/s error bar is the whole result. Setting the uncertainty to zero here is worth doing: the run still fails, which separates "noisy" from "uninformative".',
      'the-third-knob':
        'The Neptune preset at 8 m/s gives K near 7.3 m/s, full phase coverage and chi-square per degree of freedom near 1.7 - a perfect schedule that still fails. Switching to 1 m/s leaves the planet and the schedule untouched and takes chi-square per degree of freedom to about 22.8.',
      'do-it-to-the-real':
        'The live panel completes Schedule A in about thirteen seconds of wall clock at normal speed, laying down twelve points on the dashed overlay. Untick the overlay and what is left is what an observer has. If a student runs the simulation fast, the panel warns that the frames are too coarse for the cadence and the extremes may be flattened; that warning is real and the answer is to slow down and restart.',
      'the-noise-budget':
        'The instrument opens on HAT-P-7 b: a measured depth of 5,900 ppm, a four-hour transit, six hundred of them, and a depth-over-noise of about 587. The green depth line sits far beyond every noise bar. Dragging the transit count down barely moves the ratio, because at six hundred transits almost the entire remaining budget is the persistent term - the white and within-transit rows are both well under one part per million. This is the floor-limited case, and it is worth naming as such before the ground-based one arrives.',
      'the-floor':
        'The same planet from three nights on the ground: white noise about 260 ppm, the within-transit term about 1,440, the persistent term 120, and a ratio of about 4. Dragging the transit count to 300 takes it to about 31 - a real factor of eight, not the factor of ten a pure square-root law would give, because part of the budget was already persistent. Keep dragging and it approaches 49 and stops. Both halves matter: more observing does help, and it stops helping, and the ceiling row says where before any nights are spent.',
      'read-two-budgets':
        'About 587 with Kepler and about 4 from three nights on the ground, a factor of 150 on the same planet. The largest ground-based term is the within-transit bar at about 1,440 ppm after three transits. A student who reports the two ratios the other way round has read the columns backwards; the field check says so.',
      'the-edge-of-what-tess-can-do':
        'Pi Mensae c about 10.5, TOI-700 d about 2.7, the Earth twin about 0.6. Two things to draw out. The Earth twin has by far the longest transit - thirteen hours against under two for TOI-700 d - and it is still the least detectable, which cuts against the intuition that a longer transit is an easier one. And two hundred transits take it to about 2.5 against a ceiling of 2.8, so even unlimited TESS observing of this system does not produce a detection: the honest answer, and a more useful one than implying it is a few more sectors away.',
    },
    'design-the-schedule': {
      'set-the-run-up':
        'The note under the controls should read eight observations over 24.673 days with a schedule checksum. If it shows a different count, the Observations field has been left at its default rather than set to 8.',
      'run-both-schedules':
        'Both arms observe together and the comparison appears only when both have finished; before that the panel reports progress as two counts. Expect a few minutes at normal speed, or under a minute at high speed.',
      'read-the-comparison':
        'The regular arm lands somewhere well away from 3.5 days with an amplitude of a few m/s - it has seen essentially no variation - while the irregular arm recovers about 3.52 days with an amplitude near 100 m/s against a true 84. The exact figures move with the simulation speed and the seed; the pattern does not.',
      'break-your-own-result':
        'The regular arm fails on every seed, because its failure is geometric. The irregular arm recovers the period on most seeds, with the amplitude varying more than the period does.',
      'lose-a-fortnight':
        'The note reports how many epochs fell inside the 8-16 day gap. If the two arms lose different numbers, the comparison block says it is no longer a comparison of scheduling alone and lists what stopped being equal.',
      'type-the-dates':
        'Unreadable entries and duplicate times are reported in the note rather than dropped silently, and a list that cannot be read at all falls back to a regular cadence and says so.',
    },
    'binary-star-planets': {
      'run-the-default':
        'The planet at 0.15 separations, twenty binary periods, about half a minute of wall clock. The trail band holds its shape throughout - it widens and narrows slightly as the stars swing through periapsis, and it never stops being a ring. Energy drift settles around 0.00017% and stays there. If a machine is struggling, the "Step actually used" row will report a mean larger than 1.0; that is worth pointing out rather than ignoring, because it is the same effect the second half of the investigation is about.',
      'what-the-quiet-run-did':
        'Twenty periods completed, farthest out about 0.62 separations, zero close encounters, energy drift about 0.00017%. A student reporting fewer than twenty periods has the starting radius wrong - the panel prints the value it actually used. A farthest-out figure above 2 usually means they have read the row in AU rather than in separations.',
      'run-it-at-030':
        'The planet at 0.30 separations is ejected after about 2.5 binary periods, following one close pass with the companion. Energy drift around 0.05%, inside the 0.1% screen, so this is a physical result and not a numerical one. The run ends itself once the planet is unbound and past ten separations. Exact timing varies with the step: at a timestep of 1.0 it leaves around 2.5 periods and at 0.25 nearer 5, which is expected in a chaotic system and is the subject of step 19 - the runs must agree on whether, not on when.',
      'when-did-it-leave':
        'About 2.5 binary periods and one close encounter. Any answer of twenty periods means the planet did not leave; check the starting radius. The encounter count is the interesting number here, because the circumbinary case at step 24 records zero and loses its planet anyway.',
      'run-the-sweep':
        'The sweep takes four to seven minutes for five trials of twenty periods. Expect 0.12 through 0.22 to survive the window and 0.30 to be ejected after about five periods, with a farthest distance of ten separations and a handful of close passes. The exact ejection time is not reproducible between machines and does not need to be.',
      'read-the-sweep':
        'Four survived; the largest surviving radius is 0.22 and the smallest ejecting one is 0.30. A class that reads 0.22 as "the boundary" has read a gap between two samples as a measurement, which is what the next question is for.',
      'resolve-the-edge':
        'The re-run at the change of outcome with half the step gives the same answer, so the ejection is not an artifact of the step. If it disagrees, that is the better investigation: neither run has measured that configuration.',
      'energy-drift-as-a-screen':
        'At 0.50 separations the planet starts about 1 AU from the companion, which is not really an orbit at all. At a timestep of 1.0 the drift is about 0.2% (0.21% stepping at exactly 1.0), past the 0.1% screen, and the panel refuses to name an outcome; the eccentricity readout comes out above 100, which is a useful thing for students to see a number do. The first halving is the instructive part: the drift goes to 0.17%, essentially unchanged, and is still refused. The second, to a timestep of 0.25, takes it to 0.0023% and produces an answer - the planet collided with a star after 0.010 binary periods. Two points to draw out: resolving an encounter is not a matter of doing gradually better, and the outcome turned out to be a collision rather than the ejection most students will have assumed. This is the blunt demonstration; the subtle one is next.',
      'the-case-that-matters':
        'This is the run to do at the front of the room. At 0.25 separations with a timestep of 1.0 the planet survives all twenty periods while the encounter counter climbs into the dozens - around seventy by the end - and the drift readout sits at about 0.00018%. At a timestep of 0.25 the same configuration is ejected, after roughly thirteen periods, with drift near 0.0001%. Both runs pass the energy screen and they disagree. Wall clock is about half a minute, one minute and two minutes for the three timesteps; consider splitting them across groups.',
      'the-drift-was-tiny':
        'Drift about 0.00018% at a timestep of 1.0 and about 0.0001% at 0.25 - both about three orders of magnitude inside the screen. The third field has no single right answer and is meant to be uncomfortable: students who ran all three steps will usually find two agreeing and one not, and the point is that "two out of three" is not how convergence works. Take the count they report and ask what it would take to make it three.',
      'run-the-circumbinary':
        'At 4.0 separations the planet holds its ring for all forty binary periods, with a farthest-out figure of about 4.03 and zero encounters. At 2.0 it is ejected after about 3.4 periods, still with zero encounters and a closest approach of about 0.22 separations - it never comes near either star. Energy drift is around 0.0007% in both, so neither result is numerical. Each run is about half a minute.',
      'no-encounter-at-all':
        'About 3.4 binary periods, zero close encounters, drift about 0.0007%. The zero is the point of the step. A student reporting a nonzero encounter count has the radius smaller than 2.0.',
      'sweep-the-circumbinary':
        'Optional, eight to twelve minutes. Expect the outer radii to hold and the inner ones to be disrupted, with the change not falling neatly at the published 3.61 - which is the disagreement the next two screens are about.',
      'where-the-fit-disagrees':
        'Both should report that the planet survived the integration, which is not what the fit predicts. What separates them from the genuine survivor at 4.0 is the farthest-out figure: about 14 separations from the run at 3.0 and about 25 from the run at 2.5, against 4.03 for the 4.0 run. Those excursions are the answer to step 28 - the planets are being pumped outward and forty periods is not long enough to see where it ends. Expect some students to assume they have made a mistake; tell them in advance that this is the intended result.',
    },
    'gravity-assist': {
      'fly-the-gaining-pass':
        'About nine seconds of wall clock. The trail bends visibly as the spacecraft rounds the planet, closest approach is 0.234 AU which is twelve planet radii, and the deflection is 58.63 degrees against a two-body prediction of 58.63 - they agree to a hundredth of a degree, which is worth pointing at. The "Planet’s frame" button is the moment: press it after the readings and the same path is redrawn as a clean hyperbola about a stationary planet.',
      'write-down-both-columns':
        'Relative to the planet, 4.343 km/s both before and after - the panel reports the change as roughly minus three parts in a hundred billion, which is zero. Relative to everything else, 3.32 km/s before and 5.89 after, a gain of 78 per cent. A student whose left column differs is reading the wrong column; the field check says so. A student whose right column shrank has the impact parameter negative.',
      'the-other-side':
        'About a minute of wall clock for both passes, measured. The table fills with two columns and the same left column in each: 4.343 km/s in and out on both sides. The rows that matter are the last three. Change in speed: +2.57 km/s behind, -1.67 in front. Change in velocity: 4.28 km/s in both columns. Encounter: "read in and out" in both. The caveat beneath reports the two velocity changes agreeing to a part in 10^13, the deflections to a part in 10^12 and the closest approaches to a part in 10^12, and then says the speed changes are not mirror images and were never going to be. Do not resolve that before the tenth screen.',
      'read-the-comparison':
        'A gain of about 2.57, a loss of about 1.67 and a velocity change of about 4.28, all in km/s. Two ways to get this wrong, and the field check catches both: reading the velocity-change row for both of the first two answers, which makes them equal, and entering the loss as a negative number. The ratio 1.67 / 2.57 is 0.65 and is worth writing on the board before the next screen.',
      'who-paid':
        'The planet slows by about 4.3 mm/s, which is 1.5 parts per million of its own 2.83 km/s. Expect the ledger figure to differ between machines and say so if it does: it is around 0.002 per cent on a laptop under load and four orders of magnitude smaller when the encounter is integrated in fine steps, because the application sizes its integration step from the frame rate and the residual is a finite-gate effect that shrinks with the step. Every one of those numbers is far tighter than anything the thirteenth screen needs, which is the point to make - not the digits.',
      'sweep-the-impact-parameter':
        'Optional, and about three minutes of wall clock, measured. Five passes, all reported as complete encounters. Turn: 96.6, 73.6, 58.6, 41.0 and 28.0 degrees at b = 20, 30, 40, 60 and 90. Speed change: 3.58, 3.05, 2.57, 1.90 and 1.34 km/s. Closest approach runs from 0.076 AU - about 3.8 planet radii - out to 0.70 AU. The plot draws points and no line, and the caveat states which pass turned most, which gained most, and that the answer is not a rule.',
      'read-the-sweep':
        'Turn 96.6 degrees and speed change 3.58 km/s at b = 20; 3.05 km/s at b = 30. The field check catches the two common misreadings - reading the table upside down, so that the widest pass is entered as the closest, and reading the turn from the wrong row. The subtraction they will need next is 3.58 minus 3.05 against 96.6 minus 73.6: about 0.023 km/s per degree, against 0.043 per degree at the wide end.',
      'fly-it-heliocentric':
        'A few seconds only. Relative to the star the spacecraft goes from about 13.7 to about 19.8 km/s, a gain of 45 per cent. Relative to the planet it goes from 8.48 to 8.51, a change of 0.34 per cent where the isolated version gave 3e-12. The measured deflection is 34.2 degrees against a two-body prediction of 36.3, a six per cent miss. Both residuals are physical. Reading the gate distance of 0.45 AU against the quoted Hill radius of 0.58 AU is worth doing with a class: the encounter is being measured only just inside the region where the planet is what matters. The comparison and the sweep are deliberately not offered here - with a star present their two arms would differ in two ways rather than one.',
    },
    'hohmann-transfer': {
      'try-radial':
        'The preview shows periapsis falling, apoapsis rising, and the specific angular momentum unchanged to every digit shown. Students should set the field back to zero without applying; if somebody applies it, Undo restores the world exactly.',
      'measure-the-orbits':
        'About 29.8 km/s for the spacecraft and 18.8 for the station. Anything an order of magnitude off is the unit toggle rather than the student.',
      'apply-the-first-burn':
        'The students convert their own first-burn answer to simulation units (6.661 km/s to one unit, about 0.873) and compare the previewed apoapsis, in simulation units at a hundred to the AU, with the station’s orbit. It reads about 250 simulation units, which is 2.5 AU, and the periapsis stays at 100. After applying, the trail visibly climbs away from the inner circle. A student whose apoapsis is wildly wrong has entered the km/s figure rather than the converted one, and Undo restores the world.',
      'watch-the-coast':
        'The coast takes about 423 simulated days and the speed falls from 35.6 km/s to 14.2 as the spacecraft climbs. At normal speed this is a long wait; the transport control is the intended route.',
      'read-the-arc':
        'The speed field reads about 14.2 km/s: the spacecraft has not moved when the next screen opens, and the second burn is worked from that reading and from the station speed written down at the start. The top of the arc reads about 250 simulation units, which is 2.5 AU, and the bottom still reads about 100, which is 1 AU. The bottom is the number that answers the previous screen: the first burn moved the far side of the orbit and left the near side exactly where it was, so with no second burn the spacecraft returns. A student whose bottom figure has changed has applied a burn somewhere other than at periapsis.',
      'apply-the-second-burn':
        'The students convert their own second burn (about 0.690 simulation units). The eccentricity in the preview falls to a few thousandths, and the periapsis and apoapsis both read about 250 simulation units. A residual eccentricity above about 0.05 means the burn was made away from apoapsis rather than at it.',
      'back-to-the-top':
        'Undo restores the moment before the second burn, clock included, so the spacecraft is back at the top of the transfer ellipse. It is its own screen because Undo rebuilds the world, and the lesson’s readout binds to the world when a screen opens.',
      'fly-the-late-burn':
        'A quarter of the transfer orbit is about 211 days after the top of the arc. The same burn made then previews an apoapsis near 3.8 AU (about 383 simulation units) and a periapsis near 1.6 AU; made a few days either side the miss changes but does not vanish. The planner applies a burn at the moment the clock stands, wherever the spacecraft is, so a burn made carelessly can be badly wrong.',
      'read-the-late-burn':
        'The top of the arc reads well beyond the station’s orbit (about 3.8 AU for a burn a quarter of an orbit late) and the bottom about 1.6 AU. A top near 2.5 AU means the student burned at the top of the arc, not late.',
    },
    'lagrange-points': {
      'read-the-constant':
        'Two readings of C agreeing to four or five figures. A difference in the fourth figure over a long run is the integrator; a large difference means something was changed between the readings.',
      'open-the-neck':
        'C falls as the burn is applied and the shaded region visibly retreats. The neck opens when C passes 3.313. Students who see C rise have burned retrograde, which is a useful mistake to have made.',
      'watch-it-not-cross':
        'About a minute of running, and the same answer for everybody, which is what separates this from screen 10. The control rows should read: both arms started at (0.600, 0.000) at a rotating-frame speed of 0.565, both with a Jacobi constant of 3.28426 - identical to every digit shown, because C is fixed by position and speed and neither differs - both with the L1 neck open and L2 still closed, and both integrated at the same measured step. Then the outcome rows diverge: 30 degrees crosses the neck 0.11 periods in and comes within 0.008 of L1; 130 degrees never crosses, never gets nearer than 0.172, and its x never passes the 0.600 it started at. The sentence to insist on is "same accessible region, different paths"; the sentence to catch is "B can never cross", which the window cannot support and the caveat says so.',
      'nudge-l1-and-l4':
        'At L1 the furthest distance keeps growing whatever the nudge: from 0.001 it is past 0.03 of a separation in a fifth of a binary period and the tracer leaves. At L4 a nudge of 0.001 to 0.005 settles to a furthest distance of forty to fifty times the nudge within two binary periods and does not grow after that in twelve; from 0.006, including the 0.01 the panel opens with, the tracer escapes. A student who calls L4 unstable from one large nudge has not yet tested the definition; ask for a smaller one.',
      'break-it':
        'The overlay switches off and names the assumption: "this needs exactly two massive bodies" for an added star, or the tracer being heavy enough to move the others. Removing the change brings it straight back.',
    },
    'what-is-a-gravitational-wave': {
      'meet-the-two-objects':
        'Two cards, giving 36 and 29 solar masses. Students often expect a photograph and are surprised there is none; that surprise is the screen working. Worth saying out loud that the separation on the canvas is to scale in Schwarzschild radii while the two discs are fixed-size markers - the picture is honest about the geometry and silent about the sizes.',
      'change-the-shape':
        'Switching to the binary is the moment the rings start. Same total mass, same place, and the only difference is that the mass is now in two lumps whose arrangement changes as they turn. Encourage switching back and forth: the old rings keep traveling outward after the source stops emitting, which is worth noticing on its own.',
      'watch-the-pair':
        'The arrangement changing rather than either object moving. Ask what is the same about the two paused moments - the same two objects, the same separation - and what differs, which is only the orientation of the pair.',
      'follow-a-disturbance-outward':
        'Rings more widely spaced further out, because they left when the orbit was slower. A student who says the wave is speeding up has it backwards and is worth catching here.',
      'freely-floating-markers':
        'The ring becoming an oval and turning over. Expect at least one student to think the ring is the orbit seen from above; the body text says it is not, and it is worth repeating.',
      'now-swap':
        'Two different numbers - whichever direction they recorded first, the other one half a cycle later. The value that matters is not which is which but that they differ; a pair of identical answers means the scrubber was moved a whole cycle rather than half, and the validator says so. Worth adding out loud: between the two stops there is an instant when the ring is a perfect circle and nothing is happening to it, which is not a gap in the wave but the moment it passes through zero.',
      'markers-not-carried-away':
        'A marker that returns to where it started. If it does not, the student is watching the whole ring rather than one dot.',
      'why-drawn-so-large':
        'Nothing measurable - this screen is a statement, not a task. The number to leave them with is one part in 10²¹, and the atom-across-an-astronomical-unit comparison is the one most students remember.',
      'measure-a-change-in-length':
        'A practice answer of 0.0001 and a real one around 10⁻²¹. The common error is reading "Strain now", which passes through zero twice a cycle; the validator rejects anything above 10⁻¹⁵ and says why.',
      'count-the-rhythm':
        'About two peaks per orbit, and the validator accepts 1.6 to 2.4 because it is a hand count. Students who get four have counted zero crossings rather than peaks.',
      'different-compact-pairs':
        'Two neutron stars of 1.4 solar masses each, and a signal that stays in band far longer than the black-hole pair. The limit to state: the model treats both objects as points and says nothing about composition or about what happens when neutron stars touch.',
      'the-same-source-farther-away':
        'Amplitude halving each time the distance doubles, and the frequency identical at all three. Only the distance moved, which is what makes it an experiment.',
      'an-observatory-measures-a-difference':
        'The two arms are drawn over the marker ring and the readout gives both as numbers with opposite signs, plus their difference and what that difference is in meters on four-kilometer arms. This screen is edge-on deliberately — see the note on polarization below.',
      'what-two-observatories-recorded':
        'A trace that is unmistakably noisier than anything else in the investigation, with a recognizable rise in it. Ask which of the three kinds of picture it is, and then ask the same about the ring overlay on the previous screen.',
      'design-one-small-experiment':
        'One variable, two readings, and a ratio. The half students forget is saying what they held fixed; the validator prompts for it and it is worth insisting on.',
    },
    'listening-to-spacetime': {
      'three-things-called-a-wave':
        'That there are three different objects on screen and only one of them is a calculation of a gravitational wave. Worth spending a minute on the sandbox specifically, because the honest description has two halves: the black holes’ <em>motion</em> is a genuine Newtonian N-body calculation, and their <em>spiralling in</em> is not — Newtonian gravity radiates nothing, so the inspiral is a damping constant chosen so a merger happens while somebody is watching. Students who hear only "it is not real" draw the wrong conclusion, that the sandbox is a cartoon throughout. Students who hear only "it is a simulation" draw the other wrong one, that the merger rate on screen means something. Neither the orbit nor the damping produces the waveform in the panel, which is computed separately from the masses.',
      'find-your-way-around':
        'Everything moving together: the playhead, the two bodies in the schematic, both plots and the readout. A student who reports one of them lagging has found a bug worth hearing about.',
      'watch-the-waves':
        'Rings that are further apart at the edge of the picture than near the center, and a masked region in the middle. The test-mass ring stretches across the page and squeezes at right angles to that, alternately.',
      'two-crests-per-orbit':
        'Two wave peaks per orbit, within counting error. Anything between about 1.7 and 2.3 is a successful count; the validator says so and asks for a recount outside that.',
      'frequency-early-and-late':
        'Roughly 20 Hz near the start and 60-67 Hz near the end for the default black-hole preset, a factor of about three. The time before merger falls from about 0.85 s to under 0.05 s.',
      'stop-at-a-milestone':
        'At 50 Hz the readout gives about 73 ms before merger, a separation near 3.7 Schwarzschild radii and an orbital velocity parameter around 0.37. The saved notebook entry should carry the model’s limitations alongside those numbers.',
      'change-one-thing':
        'Halving both masses roughly triples the time in band and roughly doubles the frequency at which the model stops. The panel will report two changes rather than one, which is correct and worth discussing.',
      'measure-time-in-band':
        'The lighter pair stays in band longest and reaches the highest frequency; the heavier pair does neither. For 18 + 14.4, 36 + 29 and 60 + 48 solar masses the model stops at about 135, 68 and 41 Hz respectively, and the whole inspiral from 20 Hz lasts roughly 2.7 s, 0.81 s and 0.31 s.',
      'compare-two-different-binaries':
        'Chirp masses of 28.10 and 28.12 solar masses, despite total masses of 65 and 71.6 and mass ratios of 1.24 and 2.3. The two traces should be hard to tell apart over most of the window; the second ends a little lower, near 61 Hz against 68, because its total mass is larger. A student who reports about 26.5 for the second pair has set 19.4 rather than 21.6, the pair this step used before it was corrected.',
      'test-distance':
        'Strain amplitude halving each time the distance doubles, so a ratio near 2.0, and the frequency at which the model stops identical at all three distances. Two things to watch for. Students reach for the "Strain now" row, which is the instantaneous signed value and passes through zero twice a cycle: the step says to use "Strain amplitude" and the validator rejects a zero or negative entry with that explanation. And if they are listening, the loudness is scaled against one fixed reference pinned by the step, so the three distances really do differ by ear - the amplitude ratio is 1 : 0.5 : 0.25, which is NOT a ratio of perceived loudness and should not be described as one.',
      'edge-on':
        'Edge-on about half the amplitude of face-on, and an effective distance of about 800 Mpc for a source at 400. The number to draw out is that the effective distance is what a single detector measures.',
      'three-sources':
        'Three very different windows from the same equations: the black-hole pair stops at 68 Hz after 0.8 s, the neutron-star pair at 1.57 kHz after 158 s of which the lab models the last eight, and the mixed pair at 386 Hz after 35 s. Chirp masses of about 28, 1.2 and 3.0 solar masses.',
      'add-the-noise':
        'At 410 Mpc the signal is clearly visible above the simulated noise; by 2000 Mpc it is not findable by eye in the time series. Pressing New noise changes the gray trace and leaves the blue one exactly where it was.',
      'looks-like-is-not-enough':
        'The correct template near 0.9 or above, the wrong-mass template somewhere around 0.3 to 0.6, and the distant case still scoring high because the overlap is blind to amplitude. That last one is the finding: similarity does not fall with distance, which is precisely why it cannot be a detection statistic.',
      'what-they-actually-recorded':
        'A shift near 7 ms with the sign flipped, at which the two traces visibly line up. The readout reports -7.3 ms and a correlation of -0.76 as measured from the published files.',
      'model-against-measurement':
        'The measurement and the reconstruction agreeing closely through the last cycles, and a residual that is as loud before the signal arrives as after it. The rapid die-away at the end is the ringdown and this investigation’s own model does not produce it.',
      'five-recordings':
        'Five maps, four with a visible curve that climbs and stops, and an "End of the chirp" line for each of those four. For GW170817 the line says nothing clears the noise, and no end is measured. Expect some students to say they can see a faint track on its map anyway; that is worth keeping for screen 28, where their prediction from screen 23 is marked.',
      'the-same-moment':
        'About 58, 69, 55 and 104 Hz for GW150914, GW190412, GW190521 and GW190814, read from the line for a twentieth of a second before the end. The validator accepts anything within twelve per cent and names the event that is off. GW170817 has no reading and is not asked for.',
      'what-the-catalog-says':
        'Where the ranking prediction on screen 26 is marked, and the answer is GW190521: the lowest frequency at the same moment before the end, and no reading at a tenth of a second, both point the same way. The common wrong answer is GW190814, from "higher frequency, more energy"; the marking is held until this screen so the catalog settles it rather than the answer key. Chirp masses of about 63, 28, 13 and 6 solar masses for GW190521, GW150914, GW190412 and GW190814, in the order the ranking predicted, and GW170817 at 1.186. The distance of GW190521 is about seven times that of GW150914, and its redshift of 0.56 is why its detector-frame chirp mass is near 99.',
      'the-one-you-cannot-measure':
        'No measured end for GW170817, a catalog signal-to-noise ratio of 33 - the highest of the five - and a six-and-a-half-second map against three for the others. Students may report a faint track in the last two seconds, climbing from about 110 to 190 Hz, and they are right that it is where the model puts the signal. Its loudest pixel there reaches about 18, where the threshold for a search of the whole six-and-a-half-second map is about 26 - noise alone would put a couple of dozen pixels above 14 somewhere in a map that size. Expect some students to point instead at the brightest patch, near 37 Hz about four seconds before the catalog time. It is not on the track, and at about 25 it is still below that threshold. The track is real and not measurable here; the brighter patch is measurable-looking and not real. That contrast is the screen in miniature.',
      'the-model-on-five':
        'For GW150914 the model gives about 42 and 55 Hz against a measured 43 and 58. For GW190814 it gives about 112 and 145 Hz against 90 and 104. For GW190521 the model line appears only in the last few hundredths of a second, because the leading-order chirp for about 99 detector-frame solar masses is below 30 Hz until then. For GW170817 it gives about 55 seconds in band from 30 Hz.',
      'measured-or-supplied':
        'A sort into two lists, with the model track correctly placed in neither. The strongest answers name the ranking as the conclusion that needed both kinds: a measured frequency order that predicted a catalog mass order.',
      'your-own-experiment':
        'Any controlled comparison with one variable and a saved capture. Distance and viewing angle change amplitude alone; mass changes the shape as well, so a mass change is two effects and a good answer says so.',
    },
    'a-universe-of-stars': {
      'the-numbers-arrive':
        'Near 3,373 K, 4,298 K and 16,596 K. The order on the stage is by radius, so the temperatures are deliberately not in stage order - students who read them off in the order shown will get them out of sequence, which is the intended stumble.',
      'temperature-makes-color':
        'Deep red at the cool end through white to blue-white at the hot end. Do not grade the color words; the observation that matters is that only one control moved.',
      'same-temperature-different-light':
        'Both stars near 4,300 K; luminosities of about 0.18 and 62 solar, a ratio near 345.',
      'measure-the-radius-ratio':
        'Radii 0.78 and 14.3 solar, a ratio of about 18.4. The square root of 345 is 18.6; the small discrepancy is the 26 K difference in temperature and is worth mentioning if a student notices it.',
      'the-two-axes':
        'Anywhere within about 15 per cent of 10,000 K and 100 solar luminosities. The common failure is moving right to get hotter.',
      'where-the-sun-sits':
        'A radius of 1.00 solar, give or take the precision of the placement.',
      'straight-up-the-diagram':
        'About 100 solar radii. Four decades of luminosity at fixed temperature is two decades of radius, every time.',
      'lines-of-constant-radius':
        'Any two points on the 1 R-sun reference line. A good pair might be 3,000 K at 0.073 L-sun and 12,000 K at 18.7 L-sun: the temperature ratio is 4 and the luminosity ratio is 256, which is 4 to the fourth.',
      'three-on-the-main-sequence':
        'Luminosities of about 0.0066 and 58,550 solar, a ratio near nine million, for a mass ratio of 100.',
      'the-whole-sequence':
        'About 1.2, 726 and 58,550 solar luminosities, giving a slope near 3.6 between the ends.',
      'measure-the-two-reds':
        'Radii 0.24 and 101.6 solar, a ratio of 426; luminosities 0.0066 and 1,146 solar, a ratio of about 173,000. The square of 426 is 181,000 and the gap is the 40 K difference in temperature.',
      'a-supergiant':
        'About 1,070 solar radii and a current mass near 14, from an initial 20. The mass loss is the number students skip past; it is worth stopping on.',
      'hot-and-faint':
        'About 47,600 K, 1.6 solar luminosities and 0.018 solar radii - roughly twice the radius of the Earth, holding 0.54 solar masses.',
      'measure-the-lifetimes':
        'About 1,140,000, 9,880 and 8.7 million years for 0.2, 1 and 20 solar masses. Students often mis-key the trillion; the validation accepts billions and says so.',
      'a-population':
        '227 M, 93 K, 21 G out of 351 placed. Not one O and not one B: the sample drew a few and they had already left the main sequence.',
      'only-the-bright-ones':
        'Sixteen stars kept, of which 8 F, 6 G, 2 A, and no K or M at all.',
      'find-a-counterexample':
        'Any pair where the hotter star is the fainter, or where the cooler star exceeds ten solar radii. The end of the 1 solar-mass track and the end of the 20 solar-mass track each supply one in a single click.',
      'spectra-two-features':
        'Hydrogen beta, about 36.6, 14.4, 9.0 and 4.8 per cent for W, X, Y and Z. Calcium II K, about 3.4, 56.1, 52.6 and 21.9 per cent for the same four. The hydrogen column falls the whole way; the calcium column rises and then falls, which is the point of the screen and the thing to draw on the board. Accept anything within a point or two - the figures move slightly with which window is on screen because the shaded band is the same but the plot is not. A student who reports the calcium column in falling order has read the rows in stage order rather than by name; the validation catches it.',
    },
    'lives-of-stars': {
      'contraction-luminosity':
        'The radius falls from about 14.9 to about 0.88 solar radii across the pre-main-sequence stage, over 42 million years. Students sometimes read the two boxes in the wrong order; the validator catches it and says so.',
      'compare-two-moments':
        'Any two moments that differ; there is no single answer. On the Sun-like track: 0.457 Gyr, 0.797 solar luminosities, 0.904 solar radii, 5,736 K; 4.60 Gyr, 1.11, 1.03, 5,850 K; 9.92 Gyr, 2.28, 1.56, 5,683 K. Each moment must satisfy luminosity = radius squared times (temperature over 5,772 K) to the fourth, within 6 per cent.',
      'compare-young-and-old':
        'Radii of about 0.90 and 1.56 solar - a factor of 1.7 across ten billion years, and the smallest change in the investigation. Both versions are on the canvas at once, so a student can click either. Hold on to these: three screens later the same star is 173.',
      'the-interior':
        'On the main sequence a filled core; on the red-giant branch a ring outside a core that is no longer the energy source. Expect at least one student to ask how big the shell really is, which is the question the "The interior" row answers: the model does not say.',
      'core-in-envelope-out':
        'From about 1.65 to about 173 solar radii, with the surface cooling from 5,590 K to about 3,070 K.',
      'measure-the-giant':
        'About 3,070 K, 2,390 solar luminosities, 173 solar radii, and 0.95 solar masses. The mass is the number to stop on: a giant is a stage, not a heavyweight.',
      'true-size-then-and-now':
        'Two comparisons on one screen. On the canvas: freeze the star on the main sequence, run to the tip of the giant branch, and the frozen copy is about 0.9 solar radii beside a live star near 170 - a factor of two hundred, side by side, on one scale. Expect the class to freeze at different moments, which makes the discussion better; ask what the label says, because the age is on it and a copy without one is indistinguishable from a second star. In the panel: true-size mode makes the main-sequence star a mark and the giant fill the box, fitted mode fills it with both and the caption says the size means nothing.',
      'the-agb-and-the-wind':
        'From 1.00 to about 0.54 solar masses - nearly half the star leaves. Most of the loss is late on the asymptotic giant branch, so students who stop early will see too little.',
      'white-dwarf-cooling':
        'About 47,600 K, 1.6 solar luminosities, 0.018 solar radii, 0.54 solar masses. Roughly twice the radius of the Earth.',
      'how-long-was-each-part':
        'About 9.88 Gyr, 1.42 Gyr and 1.35 Myr. The last is a ten-thousandth of the first and gets a third of the playhead.',
      'the-same-age':
        'About 1.11 and 0.0048 solar luminosities, a ratio near 230. Both stars are on the canvas and both are 4.6 billion years old - the same AGE, not the same fraction of a life: the Sun-like star is half way through its main sequence and the red dwarf has done four thousandths of its. Contrast with screen 1, where all three are half way through their own, explicitly; a class that misses the difference reads this screen as contradicting that one.',
      'massive-versus-sun':
        'About 1.11 against 43,000 solar luminosities, and 9.88 Gyr against 8.65 Myr.',
      'supergiant-and-burning':
        'The radius climbs past 1,000 solar radii while the mass falls from 20 towards 14. Six solar masses lost to a wind is more than most stars weigh in total.',
      'the-neutron-star':
        'A remnant of about 1.4 solar masses, from a track that stopped with 9.4. The wording of the "How this is known" row is the point of the screen, not the number.',
      'the-black-hole':
        'The track stopped during helium ignition with 35.1 of the original 40 solar masses, and the remnant range is 10 to 35 solar masses - a factor of three.',
      'design-a-comparison':
        'Any two models. The validator recognizes both outcomes: heavier-and-brighter, which is the main-sequence case, and lighter-and-brighter, which means one of them is off it.',
    },
    'twelve-nights': {
      'measure-the-window':
        'The window reads 4.96 h and the drift 3.9 min per night. A student reading 8-9 hours has read the astronomical-night row rather than the usable one; a student reading about 2 hours has left the airmass slider low.',
      'measure-the-window-power':
        'About 0.998 for the best-moment plan and about 0.701 for both-ends. The second figure is the one to dwell on: it is a large improvement and it is still a peak of 0.7.',
      'why-not-one-day':
        'Option B. Expect "the Sun moves" as the common wrong answer - it is option D, and it is wrong because twilight is not what opens the window.',
      'read-what-you-got':
        'The best-moment run should return 0.58, 0.78 or 1.39 days. About one class in five will see it return 3.52 anyway, which is the correct behavior at a window power of 1 and is what the validator says; a second seed settles it. The both-ends run returns about 3.52 roughly four times in five.',
    },
    'power-law-gravity': {
      'record-the-precession':
        'Precession readings of about -31.42, 0.00, 9.38 and 42.67 degrees per orbit at n = 1.8, 2, 2.05 and 2.2. The n = 2 value is zero to several decimals; a student reading anything above about half a degree there has read the wrong preset, and the field validation warns them. The negative sign at n = 1.8 is a result, not a typo.',
      'refine-the-timestep':
        'At n = 2.2 the four timesteps all give 42.667 degrees and the spread is around 1e-5 degrees or smaller. At n = 2 every reading is zero. The comparison students should make is between the spread and the effect itself, which differ by six orders of magnitude.',
      'measure-the-slope':
        'Slopes of 1.400, 1.500, 1.600 and 1.750 at n = 1.8, 2, 2.2 and 2.5. These are exact to the displayed precision, which surprises students who expect measured numbers to be untidy; the orbits are circular and the fit is over a wide radius range, so the residual is around 1e-14.',
      'predict-the-slope-at-2-9':
        'The rate step before it takes 0.5: the slope rises by 0.25 while n rises by 0.5, from the two readings it names (tolerance 0.02), and a student who gives 0.25 has not divided by the change in n and is told to. Answer 1.95, from (n+1)/2 at n = 2.9. Tolerance is 0.03, so a student who carries the rate found in the previous step from a reading they trust gets it and one who guesses does not. The instrument opens at n = 2 and the student sets 2.9 to check.',
      'measure-conservation':
        'Momentum and angular-momentum drift around 1e-15 at both exponents, with no systematic difference between them. Energy drift is around 1e-5, larger than the other two because that bench uses a first-order scheme; it is bounded rather than growing, which is the point.',
    },
    'the-turning-sky': {
      'shift-on-two-stars':
        'Any rising star, any latitude: 3.93 minutes a night, within 0.1. A star rising just after noon on night 0 shows its next rising on night 30; the check allows for it.',
      'sidereal-clock':
        'Sidereal time at midnight is about 6.79 h on night 0 and 8.76 h on night 30, an advance of 1.97 h. The validator accepts each within 0.04 h.',
      'when-it-rises-earlier':
        '30.5 nights (120 ÷ 3.93), within 1.5. A student who gives hours skipped the conversion.',
      'height-at-the-meridian':
        '69.1 degrees, within 0.5. Students who give 69.2 used the rounded declination; both pass.',
    },
    'the-sun-through-the-year': {
      'highest-and-lowest-noon':
        '73.4° at the June solstice, 26.6° at the December one, each within 0.5; an equinox date (50.0) is refused.',
      'three-day-lengths':
        '12.1, 15.0 and 22.0 hours on the June solstice at latitudes 0, 40 and 65, accepted within 0.15 h.',
      'set-the-tilt':
        'Any tilt but the real one: the June-solstice noon altitude is 90° − |40° − tilt| (60.0 at 10°), within 0.6.',
      'equinox-longitude':
        '180 degrees within 3; the noon Sun on 22 September is at 179.8 degrees.',
    },
    'phases-and-eclipses': {
      'find-the-half-day':
        'Any day on which the lit fraction reads 0.50 within 0.0115: day 6.8 on the way up (elongation 89.9°) and days 22.2 and 22.3 on the way down. The 7.4-day and 22.1-day presets are refused with their own message (0.57 and 0.51 lit). The 7.4-day preset reads 0.568 at 97.7°, taken as the comparison.',
      'eclipse-table':
        'Two possible eclipses in each half year of 2025: the full and new Moons of 14 and 29 March, and of 7 and 21 September. Students who count February’s 28th (latitude −1.6) have misread the 1.5-degree limit; the count is of latitudes inside the limit, and the verdict column is read last.',
      'months-between':
        '177 days from the 14 March full Moon (06:55 UT) to the 7 September one (18:11 UT), within 2.',
      'phase-from-elongation': '0.25 from (1 − cos 60°)/2, within 0.02.',
    },
    'wanderers-on-the-sky': {
      'retrograde-window':
        'Mars is retrograde from day 68 (6 December 2024) to day 146, with direct motion first on day 147 (24 February 2025): 79 days, each end accepted within 2.',
      'find-fastest-westward':
        'Any day from about 103 to 109 passes: the change of longitude is within 0.005 degrees a day of its lowest, −0.401 on days 105 and 106, and the elongation is 172.8 to 175.7 degrees. Mars must be the selected planet.',
      'venus-elongation':
        '47.2 degrees on day 101 (10 January 2025), within 1.2 degrees and 4 days.',
      'jupiter-loop':
        'Retrograde from day 9 to day 127: 118 days, each end within 2.',
      'saturn-loop':
        'The next complete loop begins on day 286 and ends on day 424 (138 days), and the one after begins on day 664 (378 days later), each within 2. Jupiter’s loops began on days 9 and 407 (398 days apart). The loop Saturn is in on day 0 is refused.',
      'the-inner-limit':
        '46.3 degrees from arcsin(0.723); the instrument gives 47.2 and the difference is eccentricity.',
    },
    'plan-a-night': {
      'dark-hours':
        'About 10.5 hours of astronomical dark on 29 January and 6.7 on 21 June at 30 degrees north, accepted within 0.2.',
      'what-the-moon-costs':
        'Regulus has about 8.1 usable hours on the new-Moon night of 29 January and none on 12 February, when the full Moon is in Leo. Accepted within 0.3 h.',
      'count-the-targets':
        'Five with at least 3 hours on 15 February (Sirius, Arcturus, Capella, Aldebaran, Regulus), within 0.4.',
      'tighten-the-limit':
        'Four at airmass 1.5 (Arcturus, Capella, Aldebaran, Regulus); Sirius falls to about 1.5 hours.',
      'airmass-at-thirty':
        '2.0 from 1/sin 30; the kernel’s fit gives 1.99. Accepted within 0.05.',
    },
    'inside-a-star': {
      'the-suns-center':
        'n = 3, mass 1, radius 1: central density 76.4 g/cm³ (within 0.8) and 11.8 million kelvin (within 0.3).',
      'half-the-mass':
        'n = 3: half the mass inside 0.283 of the radius (within 0.012) and a central-to-mean density ratio of 54.2 (within 0.4).',
      'choose-the-settings':
        'Any four settings at n = 3, one of mass and radius changed between each, each temperature within 4 percent of 11.76 M ÷ R, each range spread twofold.',
      'state-the-law':
        'Exponent of the mass 1 and of the radius −1 (each within 0.12).',
      'a-red-dwarf':
        'n = 3/2, 0.2 solar masses, 0.22 solar radii: 6.74 million kelvin (within 0.15) and a ratio of 5.99 (within 0.06).',
      'no-concentration':
        'n = 0: ratio 1.00 (within 0.01) and half the mass inside 0.794 (within 0.012).',
    },
    'scaling-the-main-sequence': {
      'the-prediction':
        'Luminosity, electron scattering and CNO: predicted exponent 3.00 (within 0.01), fitted 3.16 over 2 to 40 solar masses (within 0.03), scatter 0.143 dex (within 0.01).',
      'low-mass-stars':
        'Kramers and proton-proton: predicted 5.46 (within 0.03), fitted 4.43 over 0.5 to 2 solar masses (within 0.03).',
      'the-wrong-law-both-ways':
        'Kramers with proton-proton, 2 to 40 solar masses: 1.05 dex (within 0.04); electron scattering with CNO, 0.5 to 2: 0.352 (within 0.02).',
      'read-the-lightest-star':
        'Luminosity 0.0394 at 0.5 and 0.00474 at 0.2 solar masses (within 4 percent); residual from the student’s own fit, about 0.84 dex.',
      'radius-scaling':
        'Radius, electron scattering and CNO: predicted 0.789 (within 0.01), fitted 0.546 over 2 to 40 solar masses (within 0.02).',
      lifetimes:
        'Lifetime: predicted −2 (within 0.01), fitted −1.815 over 2 to 40 solar masses (within 0.03).',
      'the-suns-clock':
        '1 solar-mass model: MIST life 9.88 Gyr (within 0.15) and nuclear timescale 13.9 Gyr (within 0.25).',
    },
    'the-limit': {
      'a-typical-dwarf':
        'Central density 10^6.5 (3.2 million g/cm³), μₑ = 2: 0.597 solar masses (within 0.012) and 8,864 km (within 150).',
      'a-dense-dwarf':
        'Central density 10⁹: 1.367 solar masses (within 0.015) and 2,470 km (within 50).',
      'the-ceiling':
        'Central density 10¹¹: 1.450 solar masses (within 0.012) and a limiting mass of 1.456 (within 0.003).',
      'hydrogen-would-be-different':
        'μₑ = 1: limiting mass 5.82 (within 0.03).',
      'an-iron-core': 'μₑ = 2.15: limiting mass 1.26 (within 0.006).',
      'against-a-measured-star':
        'Any density from 10^7.4 to 10^7.6 (radius 0.008 within 0.0005): mass about 1.02 (within 0.06).',
    },
    'the-beat-of-a-star': {
      'the-first-period':
        'SU Draconis, period search: highest peak 0.6604 days (within 0.002) and width 0.0167 (within 0.003).',
      'fold-it':
        'Refined period 0.66041 (within 0.0003), bootstrap error 0.00015 (within 0.00006), amplitude 0.712 mag (within 0.01).',
      'fold-on-twice-the-period':
        'Fold on twice the period: 1.3208 days (within 0.002).',
      'a-slightly-wrong-period':
        'Offset +2 percent: fold period 0.6736 days (within 0.0008).',
      'a-second-star':
        'Eta Aquilae: period 7.226 (within 0.04), error 0.030 (within 0.01), 3.68 cycles (within 0.06).',
      'the-nightly-peak':
        'Whole run: highest peak 0.6604 days (within 0.002). Seen once a night: highest peak 1.972 days (within 0.02), width 0.212 (within 0.03).',
      'which-peaks-vanish':
        'Whole run aliases: 1.945 days (within 0.01) and 0.3977 (within 0.004); two of the three marked periods are not a peak of the whole run.',
    },
    'leavitts-law': {
      'the-calibration':
        'Large Magellanic Cloud: slope −3.29 (within 0.03; a positive entry is refused) and 12.60 at 10 days (within 0.03).',
      'how-tight':
        'Scatter 0.089 mag (within 0.005) and dust left 0.040 (within 0.004).',
      'a-period-of-your-own':
        'Any period from 3 to 150 days: the line value 12.60 − 3.29 (log₁₀ P − 1) within 0.05 mag, and a miss by eye between 0.03 and 0.25 mag (the scatter is 0.089).',
    },
    'the-first-rung': {
      'a-maser-galaxy':
        'NGC 4258: modulus 29.40 (within 0.02) and 7.59 Mpc (within 0.08).',
      'the-maser-check':
        'Maser modulus 29.40 (within 0.02) with error 0.032 (within 0.004).',
      'the-budget':
        'Host scatter 0.043 (within 0.003) and the Cloud’s distance 0.026 (within 0.002).',
      'another-galaxy':
        'M101: modulus 29.21 (within 0.02) and 6.95 Mpc (within 0.08).',
    },
    'which-kind-of-variable': {
      'period-alone':
        'Period only: 83.3 percent correct (within 0.6), eclipsing binaries found 29.2 (within 0.6).',
      'read-the-table':
        'Eclipsing binaries: 6 called RRab and 7 called eclipsing, exactly.',
      'add-the-amplitude':
        'Period and amplitude: 90.8 percent (within 0.6), eclipsing binaries 54.2 (within 0.6).',
      'the-shape':
        'With the shape: 99.2 percent (within 0.6), eclipsing binaries 100 (within 0.6).',
    },
    'the-expanding-universe': {
      'hubbles-slope':
        'Hubble’s 24 nebulae: slope 423.9 (within 3) and error 42 (within 2.5).',
      'a-modern-sample':
        'Supernovae to z = 0.1: 197 objects and slope 66.33 (within 0.3).',
      'scan-the-range':
        'Five supernova ranges the student chooses, spread at least 0.25 in z; the slope falls from about 66.7 (z up to 0.05) to 59.35 (z up to 0.5). Checked: five different ranges, all on the supernovae, and a fall of more than 3.',
    },
    'standard-candles': {
      'the-sample': '1,829 supernovae and chi-square 1688 (within 2).',
      'a-calibration-shift':
        'Four shifts the student chooses (not zero, at least 0.2 mag apart): implied H0 is 70 × 10^(−shift ÷ 5), for example 66.85 at 0.10 and 63.84 at 0.20; the chi-square of the curve is the same at every shift; about 4.5 percent per 0.1 mag (accepted 3.9 to 5).',
    },
    'the-shape-of-expansion': {
      'matter-only-fit': 'Ωm = 1: chi-square 3303 (within 4), taken at Ωm = 1.',
      'scan-for-the-best-fit':
        'Five readings at five different Ωm spread over at least 0.15, the lowest not at either end (for example 1718.8 at 0.30, 1688.8 at 0.35, 1687.9 at 0.36, 1688.6 at 0.37, 1812.4 at 0.50), the student’s best between the readings either side of the lowest and a range that no reading contradicts (a reading inside it more than 1.5 above the lowest, or one outside it within 0.7 of the lowest, is refused). The best fit is 0.361, 0.349 to 0.372.',
      'compare-with-the-printed-fit':
        'The printed best fit 0.361 (within 0.003) taken, and the student’s own best: inside 0.349 to 0.372 passes, within 0.05 of 0.361 passes with a note on the scan’s step, farther is refused.',
      'the-usual-value': 'Ωm = 0.30: 30.9 above the best fit (within 0.4).',
      'scan-at-a-shift':
        'A shift at least 0.05 mag from zero, held for three readings at three values of Ωm (one at the best found, one below, one above): the chi-square is lowest at the middle one and equals the unshifted reading at each Ωm. A shift moved between readings, or a middle value that is not the lowest, is refused.',
    },
    'where-galaxies-live': {
      'the-near-sample':
        'z ≤ 0.04: 363 galaxies and a farthest of 169.8 Mpc (within 1.5).',
      'the-whole-strip':
        'z ≤ 0.12: 2911 galaxies and a farthest of 499.7 Mpc (within 2).',
      'the-clumping': 'Variance over mean 9.79 (within 0.2).',
      'densities-and-counts':
        'Near shell 15,800 per million cubic Mpc from 92 galaxies and far shell 4,860 from 217, at Ωm 0.3; the scatter of each density is 100 ÷ √N percent, 10.4 and 6.8 (within 6 percent of themselves); the square root of the count itself is refused with a note. Counts are whole numbers of at least 1, and each count over its density is its shell’s volume (5,810 or 44,600 cubic Mpc, within 3 percent). The fall must be at least 3 times the counts’ scatter (6.5 here).',
      'how-far-can-it-be-seen':
        'The student chooses M and gives d = 10^((17.77 − M − 25) ÷ 5) Mpc (within 4 percent), for example 226 Mpc for M = −19; an M whose distance lies outside 125 to 300 Mpc is told so; a distance in parsecs and a sign error are named.',
    },
    'bending-light': {
      'the-suns-limb':
        'Mass 1, closest approach 1: 1.75 arcseconds (within 0.02), taken from the instrument; the Newtonian row below it reads 0.88 and is the common wrong turn.',
      'the-far-ray': 'Closest approach 100: 0.0175 arcseconds (within 0.0008).',
      'ten-times-the-mass':
        'Mass 10, closest approach 1: 17.5 arcseconds (within 0.2) and a Schwarzschild radius of 29.5 km (within 0.5).',
      'where-the-formula-fails':
        '10^8 solar masses at 1,000 solar radii: 2.4 Schwarzschild radii (within 0.15). The next step asks whether to trust the formula there; the instrument marks ten Schwarzschild radii as the limit of the weak field.',
      'read-the-slope':
        'Own readings, so no single value. Any two closest approaches taken at one mass; a different mass in the two readings is an error, and two approaches less than a factor of ten apart draw a warning, not an error. The page works out the slope of log(bending) against log(closest approach): expect about −1, because the bending goes as 1 ÷ b. No tolerance is applied to the slope itself.',
      'predict-a-new-body':
        'The student chooses a body of at least 30 solar masses and a closest approach at least ten Schwarzschild radii out, predicts the bending before reading it (the Sun’s 1.75 arcseconds, multiplied by the mass in solar masses and divided by the closest approach in solar radii), then takes the instrument’s reading. Accepted when the prediction is within 5 percent of the reading. A body already used, or a ray inside ten Schwarzschild radii, is refused with a reason.',
    },
    'einstein-rings-and-arcs': {
      'a-star-ring': 'One solar mass at 4 kpc: 1.01 mas (within 0.03).',
      'a-galaxy-ring':
        '10^11 solar masses at 1 Gpc: 0.638 arcseconds (within 0.015) and 3.09 kpc at the lens (within 0.1).',
      'weigh-the-lens':
        'A 1.0-arcsecond ring at 1 Gpc: 2.46 × 10^11 solar masses (within 0.3); the slider’s 11.4 reads 1.01 arcseconds.',
      'find-the-lens':
        'Images at 1.6 and 0.4 arcseconds, each within a tenth, from two kinds of lens. Point mass: offset about 1.5, total magnification about 1.1. Isothermal sphere: offset about 0.6, total about 3.3. Any lens inside the tolerance passes.',
      'an-isothermal-galaxy':
        'Isothermal sphere, offset 0.5: outer image 1.5 (within 0.03), total magnification 4 (within 0.1).',
      'weigh-your-own-ring':
        'Starts from the mass the student found in the earlier ring step; without it a warning says to answer that step first. With the source at 2.4 times the lens distance the same ring means a mass about 14 percent lower, because the mass goes as Ds ÷ Dls, 2.4 ÷ 1.4 against 2 ÷ 1. Accepted within 3 percent of the first mass either side of that. The wrong turn named is scaling by Ds alone (1.2 times the mass).',
    },
    'a-lens-passing-by': {
      'the-peak':
        'Closest approach 0.1: peak flux 10.04 over baseline (within 0.1).',
      'how-long':
        '0.3 solar masses, 6 kpc, 200 km/s: tE 16.6 days (within 0.3) and 33 days above 1.34 (within 0.6).',
      'a-faster-lens': '400 km/s: tE 8.29 days (within 0.2).',
      'three-lenses-one-curve':
        'Three lenses of different mass (0.15 apart in log mass), each with chi-square per point of 1.3 or less against the synthetic event (truth: closest approach 0.15, source share 0.6, tE 25 days).',
      'blended-light': 'Half the light blended: peak 5.52 (within 0.1).',
      'when-the-star-has-a-size':
        'Closest approach 0.05: a point source peaks at 20.0. The radius and peak must differ from it by more than 3 and less than 50 percent (for instance 0.03 to 0.08).',
      'two-masses-one-crossing-time':
        'Own readings. Two masses at least a factor of two apart, with the distance, speed and closest approach held; the page rejects readings that differ in anything but the mass. The power n in tE ∝ M^n is accepted within 0.05 of 0.5, worked out as log(tb ÷ ta) ÷ log(mass b ÷ mass a): four times the mass doubles the crossing time.',
      'read-both-fits':
        'A prepared event. Blend free: crossing time 25.17 (within 0.2) and chi-square per point 1.01 (within 0.05). Blend held at none: crossing time 17.41 (within 0.2) and chi-square per point 2.13 (within 0.05). The next step asks which fit to believe.',
    },
    'what-a-ccd-records': {
      'the-bias':
        'Master bias 500.4 counts (within 1) and read noise 8.05 electrons (within 0.7).',
      'the-dark':
        'Dark current 0.100 electron a second (within 0.01) and 12 electrons in 120 s (within 1.5).',
      'the-flat':
        'Corner 76.2 percent of the center (within 2) and gain 1.52 (within 0.08).',
      'star-b-by-calibration':
        'Star B raw 47,300 electrons (within 1,000) and in the calibration the student chose 54,080 (within 900); a choice that stops at the bias or the dark leaves it near 47,000, about 12 percent low; the truth is 53,988.',
      'cosmic-rays':
        '4 cosmic-ray pixels flagged and 13 saturated, both exactly.',
    },
    'signal-noise-and-exposure': {
      'one-star-one-minute':
        'V = 15, 60 s, 5 pixels, dark site: 33,631 electrons (within 340), noise 220.6 (within 3), signal-to-noise 152.5 (within 2).',
      'four-times-longer':
        '240 s: signal-to-noise 320.7 (within 4) and a ratio of 2.10 (within 0.04).',
      'a-faint-star':
        'V = 19, 3 pixels: 2.64 at 10 s (within 0.08) and 8.11 at 40 s (within 0.15).',
      'exposure-for-the-target':
        'Target 100: 40.4 s in a suburb (within 1) and 89.4 s under a bright moon (within 2).',
      'faintest-star':
        'Faintest star at 5: V = 19.33 in 60 s (within 0.1) and a gain of 0.96 mag at 240 s (within 0.05).',
      'test-the-pairs':
        'The student chooses three different pairs at a 3 pixel aperture at a dark site. Accept any three different read-noise shares, each above 0 and below 100 percent, in which at least one is 45 percent or more (read-limited) and at least one is 30 percent or less. Three pairs on one side only, or two the same, are sent back to try again. The example readings (77, 10 and 45 percent) are not required.',
    },
    'a-variable-star-from-frames': {
      'the-star-alone':
        'Scatter of the variable alone 0.070 mag (within 0.005).',
      'against-the-comparison':
        'Check star scatter 0.0088 mag (within 0.001) and an improvement of 8.0 (within 0.8).',
      'the-sine':
        'Period 0.1223 d (within 0.004) and amplitude 0.0417 mag (within 0.004).',
    },
  },
};
