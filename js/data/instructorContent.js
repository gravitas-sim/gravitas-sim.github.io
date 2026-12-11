// =============================================================================
// Instructor content: the part of a teaching guide that cannot be derived
// -----------------------------------------------------------------------------
// Titles, durations, step counts, questions, answers and tolerances are NOT here:
// answerKey.js reads them from investigations.js. What is here is the prose a
// program cannot write: why a lesson is built so, what students get wrong, what to expect.
// =============================================================================

/** Shared closing note pointing at the public model page. */
const MODEL_PAGE = 'https://gravitas-sim.online/model/';
import { INSTRUCTOR as MEASUREMENT } from './investigations/depth/measurement-sequence.js';
import { INSTRUCTOR as SATELLITE } from './investigations/depth/satellite-sequence.js';
import { INSTRUCTOR as ATMOSPHERE } from './investigations/depth/atmosphere-sequence.js';
import { INSTRUCTOR as PLANETS } from './investigations/planets-guides.js';
import { INSTRUCTOR as EXPOSURE } from './investigations/exposure-sequence.js';
import { INSTRUCTOR as STRATEGY } from './investigations/strategy-sequence.js';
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
import { INSTRUCTOR as SURVEY } from './investigations/survey-instructor.js';
import { INSTRUCTOR as OBSERVING } from './investigations/observing-instructor.js';
import { INSTRUCTOR as TELESCOPE } from './investigations/telescope-sequence.js';
import { INSTRUCTOR as SPECTROGRAPH } from './investigations/spectrograph-sequence.js';
import { INSTRUCTOR as SATURATED_STAR } from './investigations/saturated-star-sequence.js';
import { INSTRUCTOR as PHOTCAL } from './investigations/photometric-calibration-sequence.js';

export const INSTRUCTOR_CONTENT = {
  ...MEASUREMENT.content,
  ...SATELLITE.content,
  ...ATMOSPHERE.content,
  ...PLANETS.content,
  ...EXPOSURE.content,
  ...STRATEGY.content,
  ...BINARIES.content,
  ...CLUSTERS.content,
  ...MASSES.content,
  ...ACTIVITY.content,
  ...REMNANTS.content,
  ...VETTING.content,
  ...IMAGING.content,
  ...JOINT.content,
  ...OCCURRENCE.content,
  ...GAIA.content,
  ...VARIABLES_II.content,
  ...STELLAR.content,
  ...EXOPLANET.content,
  ...TTV.content,
  ...SURVEY.content,
  ...OBSERVING.content,
  ...TELESCOPE.content,
  ...SPECTROGRAPH.content,
  ...SATURATED_STAR.content,
  ...PHOTCAL.content,
  'extending-an-experiment': {
    topic:
      'Classifying an experiment’s trials, fitting the chance of an outcome with a bootstrap, and extending it to a large synthetic population, in Python, with the limits of what the interval covers',
    difficulty: 'Upper level (computational)',
    placement:
      'In a computational astrophysics or statistics unit, after an introduction to the bootstrap. It uses the compute page, so it needs a network connection and about 19 MB of download per student, once. It runs on an experiment result of the Binary Planet Lab; a student can run an experiment of their own on the experiment runner, save its result and choose it as the input file when it varies one setting over a seeded draw and observes the distance to the primary.',
    overview:
      'Students run one reviewed notebook on twenty planets of the Binary Planet Lab, each started at a seeded random distance between 0.12 and 0.42 of the binary separation and run by the engine for twenty binary orbits. Twelve stay bound (mean distance within three starting distances). The notebook fits the chance of staying bound as a logistic curve: half-way at 0.255 +/- 0.024. It extends the fit to 200,000 synthetic planets with equal numbers per factor of distance: 0.596 +/- 0.076 bound. A uniform extension gives 0.451 +/- 0.081, against 0.6 in the sample, which is under two binomial errors (0.11). With a cutoff of six the edge moves to 0.289 +/- 0.0096 and the extension to 0.701 +/- 0.028, because one planet is reclassified.',
    priorKnowledge: [
      'The bootstrap, in outline',
      'A logistic curve',
      'What a seeded random draw is',
    ],
    keyConcepts: [
      {
        heading: 'An outcome is a definition',
        body: 'The edge moved by a third of its gap when one planet was reclassified, and no interval counts that.',
      },
      {
        heading: 'More synthetic planets, same assumptions',
        body: 'Two hundred thousand synthetic planets have a small sampling error and exactly the assumptions of the fit; the uncertainty comes from the twenty trials.',
      },
      {
        heading: 'A sample is one draw',
        body: 'The sample fraction 0.6 sits 1.4 binomial errors from the uniform population’s 0.45; unremarkable for twenty.',
      },
    ],
    features: [
      {
        name: 'The compute page (/compute/)',
        text: 'The notebook "A population of planets, extended", in Pyodide 314.0.7 inside a sandboxed frame, on the vendored experiment result. The run is kept as a compute capsule that a report can cite.',
      },
      {
        name: 'The experiment runner',
        text: 'The input is a gravitas.experiment-result/1; the file is made by the same code the experiment Workers run (tools/compute-examples.mjs), with wall-clock fields zeroed and series left out.',
      },
      {
        name: 'The answer key',
        text: 'Every number a step checks is a declared output of the notebook, and a test holds each one to the notebook’s own run, so a different digit means a different setting or input file.',
      },
    ],
    misconceptions: [
      {
        claim: 'A bigger synthetic population makes the answer better known.',
        response:
          'It shrinks the sampling error of the synthetic draw only; the uncertainty of the prediction is the twenty trials’, and the assumptions are the same.',
      },
      {
        claim: 'The sample fraction is the population fraction.',
        response:
          'It is one draw of twenty, and here it is 0.15 above the model’s uniform-population value.',
      },
      {
        claim: 'The interval includes everything uncertain.',
        response:
          'It includes the scatter of the twenty, not the logistic form, the definition of bound or the range of the draw.',
      },
      {
        claim: 'A notebook result is a measurement, so it needs no check.',
        response:
          'It is a computation on twenty trials: a different cutoff or a different seed would give different digits, and the capsule records which was used.',
      },
    ],
    teachingNotes: [
      'The runs are seeded and deterministic: every student should get the digits in the answer key, which lists each menu choice.',
      'The half-way distance with the cutoff at 6 comes with a warning that the fitted width is at the grid’s floor: the data are a clean step.',
      'The cold download is about 19 MB because the notebook plots. Capsule files open without the runtime.',
      'The example has only twenty trials because an experiment’s parameter has at most twenty values and the lab’s outcome does not depend on the seed; the limit is the point of the investigation.',
    ],
    discussion: [
      'What would you need to add to the interval so that it covered the choice of a logistic?',
      'How would you design the next twenty trials?',
      'Which of the three results (edge, sample fraction, extension) moved most when the cutoff changed, and why?',
    ],
    extensions: [
      'Run an experiment of your own in the Binary Planet Lab on the experiment runner, save it, and use it as the input.',
      'Take the capsule to a local Jupyter (Run it yourself) and replace the logistic with a step.',
    ],
    modelNotes:
      'The notebook assumes a logistic chance of being bound in the setting, fitted on a grid of center and width, and gives each synthetic planet that chance; the bootstrap resamples the trials, with a seed.',
  },

  'refitting-a-transit': {
    topic:
      'Fitting a transit model with a second optimizer, and reading what a covariance sigma, a profile interval and a held-fixed parameter each do and do not say about an uncertainty',
    difficulty: 'Upper level (computational)',
    placement:
      'In a computational astrophysics or data analysis unit, after the Observatory fit panel or an introduction to least squares. It uses the compute page, so it needs a network connection and about 23 MB of download per student, once. It uses the TESS light curve of HD 209458 that the Observatory fits, so a student who has used the fit panel can compare the two directly.',
    overview:
      'Students run one reviewed notebook on the 1,882 points the fit panel uses. The notebook fits the same transit model with scipy.optimize.least_squares: period 3.52454 d, Rp/R* 0.11926 +/- 0.00164 (profile 0.11797 to 0.12043), a/R* 9.21, impact parameter 0.430 (profile 0.368 to 0.476), reduced chi-square 7.98. The minimum agrees with the panel to about 0.01 sigma. Holding the limb darkening at q1 0.36, q2 0.30 cuts the sigma of Rp/R* to 0.00050 and moves it to 0.11767, 3.2 of the new sigmas. The sigmas are scaled by the reduced chi-square and do not count the correlated noise the panel reports (red-noise factor 1.66).',
    priorKnowledge: [
      'Least squares and chi-square',
      'What a covariance matrix of the fitted parameters is',
      'The transit light curve and its parameters (the transit investigation)',
    ],
    keyConcepts: [
      {
        heading: 'Same minimum, different route',
        body: 'Two optimizers on one function find one minimum to a small fraction of an error bar. The disagreement students expect is not there; the differences are in the uncertainties.',
      },
      {
        heading: 'A sigma is a parabola',
        body: 'The covariance is the curvature of chi-square at the minimum, so it is symmetric. The profile interval follows the valley, so it can be lopsided.',
      },
      {
        heading: 'Fixed is not known',
        body: 'Holding the limb darkening narrowed Rp/R* to a third and moved it by three of the new sigmas: the uncertainty left the table without leaving the problem.',
      },
    ],
    features: [
      {
        name: 'The compute page (/compute/)',
        text: 'The notebook "Refit a transit with SciPy", in Pyodide 314.0.7 inside a sandboxed frame, with SciPy or Astropy fetched from the pinned runtime. The first run downloads about 23 MB, once. The run is kept as a compute capsule that a report can cite.',
      },
      {
        name: 'The Observatory fit panel',
        text: 'The comparison the investigation draws. The notebook does not call the application; its transit model was written again in NumPy and checked against the application to the last digit of a double.',
      },
      {
        name: 'The answer key',
        text: 'Every number a step checks is a declared output of the notebook, and a test holds each one to a run of the notebook under CPython and to an independent computation, so a different digit means a different setting or input file.',
      },
    ],
    misconceptions: [
      {
        claim: 'Two correct fits of one model must give different numbers.',
        response:
          'They give the same minimum. What differs is how each reports its uncertainty.',
      },
      {
        claim: 'The profile interval and the sigma should be identical.',
        response:
          'They agree where chi-square is a parabola. The impact parameter lies in a curved valley with a/R* and the limb darkening, so its profile is 0.062 below and 0.046 above its best value.',
      },
      {
        claim: 'A smaller error bar means a better measurement.',
        response:
          'Fixing the limb darkening gave a bar a third the size and an answer three of those bars away. The bar was smaller because less was free.',
      },
      {
        claim: 'A reduced chi-square of 8 means the fit failed.',
        response:
          'The minimum is the best this model can do and agrees with the panel. It means the scatter is 2.8 times the error bars, which the scaling accounts for, and correlated, which it does not.',
      },
    ],
    teachingNotes: [
      'The fit is deterministic: every student should get the digits in the answer key, to the tolerances the steps allow.',
      'The notebook downloads about 23 MB because it brings SciPy. A run takes a few seconds once the runtime has loaded.',
      'Students who ask why the sigma is scaled by the reduced chi-square can be pointed to the last step: it is a repair for white noise only.',
      'Capsule files open again without the runtime.',
    ],
    discussion: [
      'What would you report as the uncertainty of Rp/R* if you had only the covariance sigma? Only the profile?',
      'Which choices in the fit did the data not make for you?',
      'How would you test whether the red noise matters here?',
    ],
    extensions: [
      'Open the capsule in a local Jupyter (Run it yourself) and fit with a different optimizer, such as Nelder-Mead, and compare the minimum.',
      'Add a red-noise term to the covariance and see how much the sigma of Rp/R* grows.',
    ],
    modelNotes:
      'The model is a circular-orbit transit with quadratic limb darkening in the Kipping q1, q2 parameterization, exposure-integrated over five sub-exposures, with a flux baseline profiled out. The sigmas are scaled by the square root of the reduced chi-square.',
  },

  'two-periodograms': {
    topic:
      'Two periodograms of one light curve, why a Lomb-Scargle peak of a transit sits at a harmonic, and why a periodogram period has no error bar',
    difficulty: 'Upper level (computational)',
    placement:
      "In a time-domain or exoplanet unit, after the transit investigation. It uses the compute page, so it needs a network connection and about 17 MB of download per student, once. It runs on the TESS light curve of HD 209458 that the Observatory's box search reads.",
    overview:
      "Students run one reviewed notebook that computes a Lomb-Scargle and a box least squares periodogram with Astropy. The Lomb-Scargle best period is 1.7689 d, and the box search finds 3.52396 d, 2.5 h long, 14,582 ppm deep, at S/N 191. The ratio is 0.502. The Lomb-Scargle powers at 3.5, 1.76, 1.17 and 0.88 d are 0.056, 0.073, 0.071 and 0.071: a narrow dip has power at every harmonic. The fit panel's period is 3.52454 +/- 0.00003 d, 19 of its sigmas from the box period, so the grid step of the periodogram is no uncertainty.",
    priorKnowledge: [
      'What a periodogram is, in outline',
      'The transit light curve (the transit investigation)',
      'Sine waves and harmonics',
    ],
    keyConcepts: [
      {
        heading: 'The tallest peak is not the period',
        body: 'A repeating narrow dip is a sum of harmonics, so Lomb-Scargle can peak at P/2, P/3 or P/4 and not at P itself.',
      },
      {
        heading: 'A period is a grid point',
        body: 'A box least squares period is the best point of a grid; its step says how fine the grid is, not how well the data fix the period.',
      },
      {
        heading: 'A model gives an error bar',
        body: 'To say how well the period is known, fit a transit model, as the Observatory panel does.',
      },
    ],
    features: [
      {
        name: 'The compute page (/compute/)',
        text: 'The notebook "Two periodograms of one light curve", in Pyodide 314.0.7 inside a sandboxed frame, with SciPy or Astropy fetched from the pinned runtime. The first run downloads about 17 MB, once. The run is kept as a compute capsule that a report can cite.',
      },
      {
        name: 'Astropy',
        text: 'astropy.timeseries LombScargle and BoxLeastSquares. The false-alarm probability uses the naive estimate because the Baluev one needs SciPy, which this notebook does not load.',
      },
      {
        name: 'The answer key',
        text: 'Every number a step checks is a declared output of the notebook, and a test holds each one to a run of the notebook under CPython and to an independent computation, so a different digit means a different setting or input file.',
      },
    ],
    misconceptions: [
      {
        claim: 'The tallest Lomb-Scargle peak is the period.',
        response:
          'For a transit it is often a harmonic. Here it is the second.',
      },
      {
        claim:
          'A box least squares period has an uncertainty equal to its grid step.',
        response:
          'The step is a property of the grid. The box period is 19 fit sigmas from the fitted period.',
      },
      {
        claim:
          'A tall peak, or a tiny false-alarm probability, means the period is right.',
        response:
          'A tall peak means a periodic signal, not which period: here the tallest is the second harmonic, and the false-alarm probability says nothing about which harmonic.',
      },
      {
        claim: 'Lomb-Scargle has a bug that halves periods.',
        response:
          'It fits sine waves; a dip is not one, so the peak sits where a sine matches best.',
      },
    ],
    teachingNotes: [
      'The runs are deterministic: every student gets the digits in the answer key.',
      'A run takes a few seconds once the runtime has loaded.',
      "Students who check the box period against the panel see 3.524 and 3.5245: they differ by far more than the fit's error bar.",
      'Capsule files open again without the runtime.',
    ],
    discussion: [
      'Which would you use for a spotted star, and which for a transit? Why?',
      'How would you decide between the period and its first harmonic if you did not know the planet transits?',
      'What would make the box period closer to the fitted one?',
    ],
    extensions: [
      'Open the capsule in a local Jupyter (Run it yourself) and vary the durations the box search tries.',
      'Compute a Lomb-Scargle periodogram with more terms and see whether the harmonics collapse.',
    ],
    modelNotes:
      'The Lomb-Scargle periodogram is the floating-mean, error-weighted one on a frequency grid; the box search tries durations to the maximum the student sets and reports a depth with a signal-to-noise ratio scaled by the scatter of the points.',
  },

  'sampling-a-posterior': {
    topic:
      'An ensemble sampler for a transit posterior, its convergence diagnostics, its agreement with a profile interval, and a refusal to report an unconverged chain',
    difficulty: 'Upper level (computational)',
    placement:
      'In a computational statistics or astrophysics unit, after least squares fitting and an introduction to the posterior. It uses the compute page, so it needs a network connection and about 9 MB of download per student, once; a run takes about a minute. It uses the TESS light curve of HD 209458.',
    overview:
      'Students run one reviewed notebook: an affine-invariant ensemble sampler written in NumPy (four independent ensembles of eight walkers, 8,000 steps) on Rp/R* and the impact parameter, with the epoch, period, a/R* and limb darkening held fixed. Rp/R* is 0.11926 with a 68 percent interval 0.11913 to 0.11939; b is 0.4301, 0.4275 to 0.4327. The widths match the profile intervals to 2 percent and the draws agree with a grid of the exact posterior to 0.02 standard deviations. R-hat is under 1.03, there are 1,500 to 3,500 effective samples, and the acceptance is 0.72. With 1,000 steps the notebook refuses and reports no interval.',
    priorKnowledge: [
      'Least squares fitting and the covariance',
      'What a posterior and a prior are, in outline',
      'Why an interval is conditional on what is held fixed',
    ],
    keyConcepts: [
      {
        heading: 'Convergence before an interval',
        body: 'R-hat, the effective sample size and the chain length in autocorrelation times decide whether a chain may be quoted.',
      },
      {
        heading: 'Posterior and profile can agree',
        body: 'They do here because the problem is nearly Gaussian in two parameters; they would not for a lopsided or bounded posterior.',
      },
      {
        heading: 'Narrow is not known',
        body: "Holding four parameters fixed makes Rp/R* twelve times narrower than the fit panel's sigma without making them known.",
      },
    ],
    features: [
      {
        name: 'The compute page (/compute/)',
        text: 'The notebook "Sampling a transit\'s posterior", in Pyodide 314.0.7 inside a sandboxed frame, with SciPy or Astropy fetched from the pinned runtime. The first run downloads about 9 MB, once. The run is kept as a compute capsule that a report can cite.',
      },
      {
        name: 'The sampler',
        text: "Written in NumPy alone and held to its gate's analytic cases (a correlated Gaussian, a banana, a conjugate line fit) by tests/computeSampler.test.js, with the refusal rules that gate fixed. There is no sampler in the application: sampling lives on the compute page.",
      },
      {
        name: 'The answer key',
        text: 'Every number a step checks is a declared output of the notebook, and a test holds each one to a run of the notebook under CPython and to an independent computation, so a different digit means a different setting or input file.',
      },
    ],
    misconceptions: [
      {
        claim: 'More steps always narrow the interval.',
        response:
          'Steps lengthen the chain; the width belongs to the posterior. A short chain is unconverged, not narrower.',
      },
      {
        claim: 'Agreement with a profile interval proves the sampler is right.',
        response:
          'It shows the problem is nearly Gaussian. The sampler is checked against a grid and against problems with exact answers.',
      },
      {
        claim: 'A sampler is more precise than a fit.',
        response:
          'It explores a distribution; the width comes from the likelihood, the prior and what is free.',
      },
      {
        claim: 'A refusal is a failure.',
        response:
          'It is the notebook working: an interval from an unconverged chain is a number with nothing behind it.',
      },
    ],
    teachingNotes: [
      'The sampler is seeded, but the digits of a run differ a little between Python builds, so the steps accept a range.',
      'The 8,000-step run takes about a minute on the pinned runtime; a 1,000-step run takes about fifteen seconds.',
      'A student who sets steps to 1000 sees the notebook stop with an error that names the failed limit. That is the intended outcome.',
      'Capsule files open again without the runtime.',
    ],
    discussion: [
      'Which of the three diagnostics would you trust least on its own?',
      'What would you change in the model to make the posterior lopsided?',
      'Why does the fit panel report a wider interval for the same parameter?',
    ],
    extensions: [
      'Open the capsule in a local Jupyter (Run it yourself) and free the limb darkening in the sampler.',
      'Run the notebook with a few thousand steps and see which diagnostic refuses first.',
    ],
    modelNotes:
      'The posterior is the product of the transit likelihood (chi-square scaled by the reduced chi-square) and a uniform prior on Rp/R* and the impact parameter, with the epoch, period, a/R* and the Kipping q1, q2 fixed. The ensemble sampler is the stretch move of Goodman and Weare in the parallel half-step form.',
  },

  'integrators-in-practice': {
    topic:
      'Numerical integrators compared by energy drift on a real three-body system, in Python, and why a symplectic method’s last number is not a property',
    difficulty: 'Upper level (computational)',
    placement:
      'In a computational astrophysics or celestial mechanics unit, after Bound, Unbound and Escape. It uses the compute page, so it needs a network connection and about 19 MB of download per student, once; the instructor guide of the compute page (COMPUTE.md) says what is and is not pinned. A student who prefers a local Jupyter can take the run from the capsule (Run it yourself).',
    overview:
      'Students run one reviewed notebook on the Orbital System Builder’s Kepler-16 file and read the energy drift of four integrators over three periods of the widest orbit at 500 steps per period of the tightest pair: explicit Euler +49.75 percent, symplectic Euler -0.002317, velocity Verlet +0.001768 and Runge-Kutta 4 -6.47e-8. At 1000 steps Verlet improves 4.0 times and Runge-Kutta 4 26.5 times. At 438 steps, the application’s own step of 0.0278, velocity Verlet and Runge-Kutta 4 agree with Gravitas’s engine to 0.2 and 0.4 percent (+0.002304 against +0.002299, -1.222e-7 against -1.217e-7), and symplectic Euler’s end-of-run drift (-0.000165 against -0.002188) shows why a bounded oscillation is not quoted from its last point.',
    priorKnowledge: [
      'Energy and angular momentum of a bound orbit (Bound, Unbound and Escape)',
      'Newton’s law of gravitation and what a time step is',
      'Reading a log scale',
    ],
    keyConcepts: [
      {
        heading: 'Order and structure are different things',
        body: 'Explicit Euler is first order and has no protective structure, so its error grows; symplectic Euler is also first order but keeps a nearby energy exactly, so its error is bounded.',
      },
      {
        heading: 'Halving the step',
        body: 'A method of order p improves about 2 to the p when the step is halved: 4 for velocity Verlet here. Runge-Kutta 4 improved 26.5, more than 16, because at 500 steps it is not yet purely fourth order.',
      },
      {
        heading: 'A drift is a curve',
        body: 'A single end-of-run value catches an oscillating drift at an arbitrary phase; the notebook’s table has the curve.',
      },
    ],
    features: [
      {
        name: 'The compute page (/compute/)',
        text: 'The notebook "Four integrators on one system", on the Orbital System Builder’s Kepler-16 file, in Pyodide 314.0.7 inside a sandboxed frame. The run is kept as a compute capsule that a report can cite.',
      },
      {
        name: 'The Orbital System Builder',
        text: 'The Kepler-16 template, saved with its initial state, is the input. Students who want their own system can save one and choose it as the input file.',
      },
      {
        name: 'The answer key',
        text: 'Every number a step checks is a declared output of the notebook, and a test holds each one to the notebook’s own run and the 438-step runs to the application’s engine.',
      },
    ],
    misconceptions: [
      {
        claim: 'A higher-order method always conserves energy better.',
        response:
          'Runge-Kutta 4 is the best here, but its drift grows, slowly; symplectic Euler is only first order and its error is bounded. Over a long enough run the symplectic scheme wins.',
      },
      {
        claim: 'Two correct runs must give the same drift.',
        response:
          'Symplectic Euler gave -0.00016 percent at 438 steps and -0.0023 at 500: the drift oscillates and the last point lands at a different phase.',
      },
      {
        claim: 'Small energy drift means an accurate orbit.',
        response:
          'It does not: a method can keep the energy and put a body in the wrong place along its orbit.',
      },
      {
        claim: 'Explicit Euler is only a little worse than the others.',
        response:
          'Here it gains half the starting energy in three orbits of the widest star, +49.75 percent, against a few thousandths of a percent for the other three.',
      },
    ],
    teachingNotes: [
      'The runs are deterministic. Every student should get the digits in the answer key; a different number means a different setting or a different input file.',
      'The cold download is about 19 MB because the notebook plots. If connections are poor, run the notebook once on the instructor’s machine and have students open the capsule file, which needs no runtime.',
      'The engine comparison was checked headlessly at the Builder’s own step (tests/computeCurriculum.test.js): symplectic Euler -0.0023168 percent and velocity Verlet +0.0017676 at the notebook’s step, to seven digits.',
      'Explicit Euler is not in the application; the notebook adds it as the method everyone writes first.',
    ],
    discussion: [
      'Why would a planetary-system code that must run for a billion years choose a first-order symplectic method over Runge-Kutta 4?',
      'What would you report as the drift of a symplectic run, and why not its last value?',
      'What would a close encounter do to each of these four?',
    ],
    extensions: [
      'Save a different system from the Orbital System Builder and run the same notebook on it, then say which method’s ranking changed.',
      'Take the capsule to a local Jupyter (Run it yourself) and change the integrator to a leapfrog of your own.',
    ],
    modelNotes:
      'The notebook integrates Newtonian point masses at the file’s G with no softening, merging or relativity, which the application can enable; the energy is the application’s own (kinetic plus the pairwise potential).',
  },

  'the-turning-sky': {
    topic:
      'Horizon and equatorial coordinates, sidereal time and why stars rise about four minutes earlier each night',
    difficulty: 'Introductory',
    placement:
      'First of the sky sequence, after any course introduction to the celestial sphere. It needs nothing earlier and the next three investigations reuse its instrument.',
    overview:
      'Students follow one star through a night and through a month on a computed sky. They predict, then measure, that a star rises about four minutes earlier each night, read a sidereal clock to see the same four minutes from the other side, and work out how high a star climbs and which stars never set. The aim is the difference between a star’s fixed equatorial coordinates and its changing horizon coordinates, and the sidereal day.',
    priorKnowledge: [
      'Altitude and azimuth as angles on the sky',
      'That the Earth turns once a day and orbits the Sun once a year',
      'Reading a time of day as hours and minutes',
    ],
    keyConcepts: [
      {
        heading: 'Two coordinate systems',
        body: 'Horizon coordinates change with time and place; equatorial coordinates are fixed on the sky, so a star keeps its right ascension and declination from night to night.',
      },
      {
        heading: 'The sidereal day',
        body: 'The Earth turns once against the stars in about 23 h 56 min, four minutes less than the solar day, so every star rises about four minutes earlier each night.',
      },
      {
        heading: 'Sidereal time',
        body: 'Local sidereal time is the right ascension on the meridian; at midnight it advances about two hours in thirty nights.',
      },
      {
        heading: 'Meridian altitude and circumpolar stars',
        body: 'A star crosses the meridian at 90° minus latitude plus declination, and never sets when its declination exceeds 90° minus the latitude.',
      },
    ],
    features: [
      {
        name: 'Turning-sky instrument (sky-turning)',
        text: 'Latitude, night and star controls; the star’s altitude through the day, its rising, meridian and setting times, and the sidereal time at midnight, all listed beneath the canvas.',
      },
      {
        name: 'Held prediction and measurement',
        text: 'Students commit to tomorrow’s rising time and keep the evidence in their notebook fields, with a computed shift per night.',
      },
      {
        name: 'The Sky Lab kernel',
        text: 'The same pure kernel the Sky Lab page (/sky/) uses; a reading here can be reproduced there with the rise, transit and set tool.',
      },
    ],
    misconceptions: [
      {
        claim: 'The stars move about from night to night.',
        response:
          'Step 3 and step 5. The shift is identical for every star and comes from the clock following the Sun, not from the stars.',
      },
      {
        claim: 'The Earth’s rotation is not steady, so the times drift.',
        response:
          'The rotation is steady; the sidereal day is a fixed length, four minutes shorter than the solar day.',
      },
      {
        claim: 'Circumpolar stars are only near the pole.',
        response:
          'Step 8. A star is circumpolar when its declination exceeds 90° minus the latitude, which depends on where you stand.',
      },
      {
        claim: 'Horizon coordinates are properties of the star.',
        response:
          'Step 1. Altitude and azimuth change through the night and differ between observers; right ascension and declination do not.',
      },
    ],
    teachingNotes: [
      'Have students say aloud what the clock did and what the stars did; the two statements are the point.',
      'A night starts at noon so that a rising time never wraps through midnight. This is a modeling choice; tell students so.',
      'The instrument fixes the site on the Greenwich meridian so that local time is UT; the shift is the same at any longitude.',
      'The validator messages are in English only in this release; the step text, prompts, hints and answers are translated.',
    ],
    discussion: [
      'Why is a constellation overhead at 9 pm in December not overhead at 9 pm in June?',
      'What would the shift be on a planet whose year lasted 100 days?',
      'Why does the rising time of the Sun not shift by four minutes a day?',
    ],
    extensions: [
      'Compare Vega at latitudes 60 and 20.',
      'Open the Sky Lab at /sky/ and reproduce a rising time with the rise, transit and set tool.',
    ],
    modelNotes:
      'The rising times use each star’s catalog position and neglect proper motion and annual aberration (under 0.1 degree here; the Sky Lab’s accurate chain includes them). The instruments are computed from the Sky Lab kernel (SKY_LAB.md): accurate to a fraction of an arcminute for the Sun, Moon and stars between 1900 and 2100, to about 0.2 degrees for the planets, with refraction approximated below 5 degrees of altitude.',
  },
  'the-sun-through-the-year': {
    topic:
      'The ecliptic and obliquity, the Sun’s noon altitude and the length of the day through the year, and why the seasons are not about distance',
    difficulty: 'Introductory',
    placement:
      'Second in the sky sequence, after The Turning Sky. It stands alone for a course that starts with seasons.',
    overview:
      'Students find the highest and lowest noon Sun at 40 degrees north, measure the length of the day at three latitudes, and change the tilt of the axis to see the seasons disappear. They meet the distance trap: the Earth is farther from the Sun in June. Quantitative depth computes the daily sunlight on a square meter from the radiation kernel’s solar constant and the effect of the distance in percent; advanced compares a high latitude with the equator.',
    priorKnowledge: [
      'Latitude and the celestial equator',
      'The idea of an orbit and a year',
      'Reading a value from a plotted curve',
    ],
    keyConcepts: [
      {
        heading: 'The ecliptic and the obliquity',
        body: 'The Sun’s yearly path is a great circle tilted 23.4° from the celestial equator; that tilt is the obliquity and sets how far north and south the Sun gets.',
      },
      {
        heading: 'Noon altitude',
        body: 'At noon the Sun’s altitude is 90° minus the latitude plus its declination, so it swings through twice the obliquity over the year.',
      },
      {
        heading: 'Day length',
        body: 'The length of the day depends on declination and latitude together: near 12 hours at the equator all year and 22 hours at 65° north in June.',
      },
      {
        heading: 'Seasons are not distance',
        body: 'The Earth is farther from the Sun in June than in December; the tilt, through the Sun’s height and the day’s length, makes the seasons.',
      },
    ],
    features: [
      {
        name: 'Seasons instrument (sky-seasons)',
        text: 'Latitude, date and tilt controls; the noon altitude and the day length plotted through the year, with the readings, distance and daily sunlight listed beneath.',
      },
      {
        name: 'A tilt control',
        text: 'Students change the obliquity as a what-if to see the seasons shrink to nothing with no tilt.',
      },
      {
        name: 'Radiation-kernel sunlight',
        text: 'Quantitative depth uses the solar constant from the radiation kernel to compute the daily sunlight on a square meter.',
      },
    ],
    misconceptions: [
      {
        claim: 'It is warmer in summer because the Earth is closer to the Sun.',
        response:
          'Step 7. The readout shows the Sun farther away in June, and the south has winter then.',
      },
      {
        claim: 'The seasons are the same everywhere.',
        response:
          'Step 6. The day’s length differs strongly with latitude, from about 12 hours at the equator to more than 22 at 65° north.',
      },
      {
        claim: 'The Sun is overhead at noon everywhere in summer.',
        response:
          'Steps 3 and 5. The noon altitude is 90° minus the latitude plus the declination; it reaches 90° only in the tropics.',
      },
      {
        claim: 'A larger tilt would make no difference to the year.',
        response:
          'Steps 4 and 5. With a smaller tilt the noon altitude range shrinks; with none there are no seasons.',
      },
    ],
    teachingNotes: [
      'At 65° north the June day runs about 22 hours.',
      'The No tilt and Real tilt presets are the experiment; let students step through the year with each and say what changed.',
      'Noon altitude is geometric, with no refraction: an almanac differs slightly.',
      'The tilt slider changes only the Sun’s declination, not the distance or orbit.',
    ],
    discussion: [
      'What would the seasons be on a planet with a tilt of 80 degrees?',
      'Why does the equator have almost no change in day length through the year?',
      'If the distance does not matter much, why is the southern summer slightly more intense?',
    ],
    extensions: [
      'Compare the sunlight at 65 degrees north and at the equator over the year with the sunlight row.',
      'Use the Sky Lab’s rise, transit and set tool to check a day length.',
    ],
    modelNotes:
      'The Sun is the kernel’s apparent Sun (Meeus, with nutation and aberration). The tilt control replaces the obliquity in the Sun’s declination, a what-if. Day length uses a horizon of minus 0.83 degrees (refraction and the Sun’s radius) and the sunlight uses the geometric horizon. The instruments are computed from the Sky Lab kernel (SKY_LAB.md): accurate to a fraction of an arcminute for the Sun, Moon and stars between 1900 and 2100, to about 0.2 degrees for the planets, with refraction approximated below 5 degrees of altitude. Time is Universal Time on the Greenwich meridian, and UTC is used as UT1.',
  },
  'phases-and-eclipses': {
    topic:
      'Moon phases from elongation, the tilted lunar orbit and eclipse seasons',
    difficulty: 'Introductory',
    placement:
      'Third in the sky sequence, after The Sun Through the Year, or on its own in a unit on the Moon.',
    overview:
      'Students scan the day slider for the day half the Moon’s disc is lit, compare it with the 7.4-day preset, and turn the angle between Moon and Sun into a fraction with (1 - cos E)/2. They predict how often eclipses happen, tabulate the new and full Moons of two half years of 2025 against the Moon’s ecliptic latitude, and find the four that can make an eclipse. The model is the kernel’s positions of the Sun and Moon; the 3-D lab’s system is not used. Quantitative depth reads the gap between two eclipse seasons against half the eclipse year; advanced the saros, which is arithmetic on supplied numbers. The drawing is stated to have dots out of scale and to show the northern sky.',
    priorKnowledge: [
      'Phases of the Moon as a matter of viewing angle',
      'The idea of a plane of the orbit',
      'Taking the cosine of an angle on a calculator',
    ],
    keyConcepts: [
      {
        heading: 'Elongation sets the phase',
        body: 'The Moon is always half lit; how much of that half is seen depends on its angle from the Sun, with lit fraction (1 − cos E)/2.',
      },
      {
        heading: 'The tilted orbit',
        body: 'The Moon’s orbit is tilted about 5 degrees from the ecliptic, so most new and full Moons pass above or below the Sun and the Earth’s shadow.',
      },
      {
        heading: 'Nodes and eclipse seasons',
        body: 'An eclipse needs a new or full Moon near one of the two nodes; the Sun passes each about every half year, so eclipses come in seasons.',
      },
      {
        heading: 'Pairs of eclipses',
        body: 'A solar and a lunar eclipse come about two weeks apart in a season, as in March and September 2025.',
      },
    ],
    features: [
      {
        name: 'Phase instrument (sky-phases)',
        text: 'A top view of the Sun, Earth and Moon beside the Moon’s disc as seen from Earth, with the elongation, phase angle and lit fraction listed.',
      },
      {
        name: 'Eclipse list (sky-eclipses)',
        text: 'Every new and full Moon of a half year with the Moon’s ecliptic latitude, flagged when within 1.5 degrees; the plot shows the latitude through the half year.',
      },
      {
        name: 'Depth',
        text: 'Quantitative reads the gap between two eclipse seasons from the table and compares it with half the eclipse year; advanced shows the saros as a coincidence of two kinds of month.',
      },
    ],
    misconceptions: [
      {
        claim: 'The phases come from the Earth’s shadow.',
        response:
          'Step 1 and step 3. The shadow causes eclipses only; phases are the changing view of the lit half.',
      },
      {
        claim: 'A quarter Moon is a quarter lit.',
        response:
          'Step 2. “Quarter” counts how far round its orbit the Moon is; half the disc is lit.',
      },
      {
        claim: 'There should be an eclipse every month.',
        response:
          'Steps 5 to 8. The Moon’s tilted orbit usually carries it above or below the line to the Sun.',
      },
      {
        claim: 'Solar and lunar eclipses are unrelated events.',
        response:
          'Step 6. They come in pairs, two weeks apart, because the same node crossing allows both.',
      },
    ],
    teachingNotes: [
      'The 1.5-degree limit is a rough rule for the investigation; it flags the four 2025 eclipses (14 and 29 March, 7 and 21 September) and not the near misses in February and August.',
      'The list says whether an eclipse is possible, not where it can be seen; do not let students quote it as a forecast.',
      'The Moon’s disc is drawn for the northern hemisphere; a southern student sees it turned over.',
      'The model is the kernel’s positions of the Sun and Moon; the 3-D lab’s Earth, Moon and Sun system is not used.',
    ],
    discussion: [
      'Why are a solar and a lunar eclipse paired two weeks apart?',
      'Why is a total solar eclipse seen from a narrow track while a lunar eclipse is seen from a whole hemisphere?',
      'Which would change more if the Moon’s orbit were tilted 10 degrees instead of 5: the number of eclipses or their timing?',
    ],
    extensions: [
      'Switch to the 2026 preset and find the February and March eclipses.',
      'Look up the saros series of the 2025 eclipses.',
    ],
    modelNotes:
      'Phases use the geometric phase angle from the kernel; the lit-fraction formula ignores the Moon’s finite distance, a difference of about 0.2 percent. The eclipse limit is a rough rule of 1.5 degrees of ecliptic latitude, and the list is of geocentric new and full Moons. The instruments are computed from the Sky Lab kernel (SKY_LAB.md): accurate to a fraction of an arcminute for the Sun, Moon and stars between 1900 and 2100, to about 0.2 degrees for the planets, with refraction approximated below 5 degrees of altitude. Time is Universal Time on the Greenwich meridian, and UTC is used as UT1.',
  },
  'wanderers-on-the-sky': {
    topic:
      'Planetary configurations, elongations and retrograde loops, seen on the sky and from above the orbits',
    difficulty: 'Introductory',
    placement:
      'Fourth in the sky sequence, and a natural partner for Why Mars Goes Backwards, which shows the same event in the orbit view. It does not require it.',
    overview:
      'Students find the start and end of Mars’s retrograde loop from December 2024 to February 2025, scan the rate row for its fastest westward day and read the elongation there, and see the same date from above the orbits. They measure the greatest elongation of Venus, compute the circular-orbit limit, time Jupiter’s loop, predict and then measure Saturn’s, and test the rule on it. The central idea is relative motion: no planet reverses its orbit.',
    priorKnowledge: [
      'That the planets orbit the Sun in the same direction',
      'Elongation as the angle from the Sun on the sky',
      'Reading a date and a day number off a slider',
    ],
    keyConcepts: [
      {
        heading: 'Retrograde is overtaking',
        body: 'A planet’s orbital motion never reverses; Earth overtakes a slower outer planet and the line of sight swings backward against the stars for a while.',
      },
      {
        heading: 'Loops are centered on opposition',
        body: 'An outer planet moves westward fastest at opposition, when it is opposite the Sun, and the loop repeats every synodic period.',
      },
      {
        heading: 'Inner planets have a limit',
        body: 'Venus and Mercury never stray far from the Sun: the greatest elongation is the inverse sine of the orbit radius for circular orbits.',
      },
      {
        heading: 'The synodic period',
        body: 'The time between repeats is set by the two orbital periods: 1/S = 1/P Earth − 1/P Mars, about 780 days for Mars.',
      },
    ],
    features: [
      {
        name: 'Wanderers instrument (sky-wanderers)',
        text: 'A planet and date control, the planet’s path across the sky for 120 days either side, and the orbits seen from above with the line of sight.',
      },
      {
        name: 'Companion investigation',
        text: 'Why Mars Goes Backwards shows the same event in the orbit view by switching the reference frame; this one measures it from the sky.',
      },
      {
        name: 'Depth',
        text: 'Quantitative finds the days between two Jupiter loop centers and computes Mars’s synodic period from the periods; advanced estimates the westward rate at opposition from circular orbits and compares the instrument’s.',
      },
    ],
    misconceptions: [
      {
        claim: 'Mars goes backward in its orbit.',
        response:
          'Steps 5 and 12. The orbit panel shows Mars always moving the same way; only the line of sight swings back.',
      },
      {
        claim: 'Retrograde happens at a fixed date each year.',
        response:
          'Step 8 and the synodic period. The loops come about every 26 months for Mars and 13 for Jupiter.',
      },
      {
        claim: 'Venus can be seen at midnight.',
        response:
          'Step 6. Its elongation never exceeds about 47 degrees, so it sets within a few hours of the Sun.',
      },
      {
        claim: 'A planet stops because it slows down.',
        response:
          'Step 3. The station is where the line of sight’s motion changes sign; the planet’s speed hardly changes.',
      },
    ],
    teachingNotes: [
      'Ask students to step the slider day by day near each station; the slider shows the day number and the date, and the row says retrograde or direct.',
      'The planet model is good to about 0.2 degrees, so station dates may differ by a day from an almanac.',
      'The Mars loop of 2024 to 2025 is a real event; students can compare it with a published ephemeris.',
      'Run Why Mars Goes Backwards first or afterwards; either order works, and the two share no state.',
    ],
    discussion: [
      'How would Ptolemy and Copernicus each have explained the loop?',
      'Why can Mercury and Venus never be at opposition?',
      'Why is Jupiter’s loop longer than Mars’s?',
    ],
    extensions: [
      'Run Why Mars Goes Backwards and compare its frame switch with the right-hand panel.',
      'Compare Saturn’s loop with Jupiter’s.',
    ],
    modelNotes:
      'Planet positions are Standish’s Table 1 elements for 1800 to 2050, geometric without light time, accurate to about 0.2 degrees; the investigation uses 2024 to 2026. Rates are central differences over two days. The instruments are computed from the Sky Lab kernel (SKY_LAB.md): accurate to a fraction of an arcminute for the Sun, Moon and stars between 1900 and 2100, to about 0.2 degrees for the planets, with refraction approximated below 5 degrees of altitude. Time is Universal Time on the Greenwich meridian, and UTC is used as UT1.',
  },
  'plan-a-night': {
    topic: 'Observing plans: astronomical dark, airmass and Moon constraints',
    difficulty: 'Introductory',
    placement:
      'Fifth in the sky sequence, and a step before Design the Schedule and Twelve Nights in the exoplanet sequence, which take the target as given.',
    overview:
      'Students plan one night at latitude 30 degrees north among eight bright stars. They measure the hours of astronomical dark in winter and summer, compute an airmass, see that a full Moon in Leo removes Regulus entirely, count the targets worth the night under two airmass limits, and write a plan with reasons. Quantitative depth looks at the error of the flat-layer airmass; advanced explains why 60 degrees north has no astronomical dark in June.',
    priorKnowledge: [
      'Altitude and the idea of twilight',
      'The Moon’s phases',
      'Counting rows of a list against a threshold',
    ],
    keyConcepts: [
      {
        heading: 'Astronomical dark',
        body: 'Observing faint objects needs the Sun more than 18 degrees below the horizon; the length of that dark changes by hours across the year and vanishes at high latitude in summer.',
      },
      {
        heading: 'Airmass',
        body: 'Airmass is about 1/sin of the altitude; low stars are dimmer, redder and blurrier, so observers set a limit near 2.',
      },
      {
        heading: 'The Moon',
        body: 'A bright Moon near a target washes out the sky; in the instrument the full Moon of February removes Regulus for the whole night.',
      },
      {
        heading: 'A plan is windows and reasons',
        body: 'Each target has a usable window inside the dark, below the airmass limit and clear of the Moon; the plan orders them and says which constraint decides.',
      },
    ],
    features: [
      {
        name: 'Planning instrument (sky-plan)',
        text: 'Bars per star across the night with a Moon row, and a list of usable hours and best airmass for each of eight bright stars.',
      },
      {
        name: 'Adjustable limits',
        text: 'Students change the airmass limit and the least Moon distance and watch the windows move.',
      },
      {
        name: 'Written plan',
        text: 'The last question is a written plan graded by rubric; it is never marked right or wrong by the application.',
      },
    ],
    misconceptions: [
      {
        claim: 'The brightest star is always the best target.',
        response:
          'Step 5 and step 6. The Moon and the airmass decide the usable hours; Sirius loses time at a stricter limit.',
      },
      {
        claim: 'Summer nights are best for observing.',
        response:
          'Steps 2 and 3. At middle latitudes the June dark is nearly four hours shorter than in January.',
      },
      {
        claim: 'Airmass is just the altitude.',
        response:
          'Step 4. It grows steeply as a star gets low, which is why a limit of 2 corresponds to 30 degrees.',
      },
      {
        claim: 'The Moon only matters at full phase.',
        response:
          'Step 5. The constraint applies while the Moon is up and near the target, so a crescent far away costs nothing and a gibbous nearby may cost a lot.',
      },
    ],
    teachingNotes: [
      'The three-hour threshold and the 30-degree Moon limit are the investigation’s choices, not rules; invite students to change them and say what they would do.',
      'The eight stars are bright stars of the Sky Lab catalog; a star the Moon sits near is lost for the night.',
      'Compare with Design the Schedule and Twelve Nights: there the target is given, here it is chosen.',
      'The Moon constraint applies only while the Moon is above the horizon, which the bottom row shows.',
    ],
    discussion: [
      'Which constraint would you relax first for a bright target, and which never?',
      'How would the plan change at latitude minus 30?',
      'What would you add to the list of constraints for a real proposal?',
    ],
    extensions: [
      'Do the same plan on the Sky Lab page with the airmass and twilight calculator.',
      'Take one chosen star into Design the Schedule.',
    ],
    modelNotes:
      'Windows are sampled every quarter of an hour on the kernel’s positions with refraction; star proper motion is neglected. The Moon constraint applies only while the Moon is above the horizon. Refraction below 5 degrees carries no accuracy claim, so airmass limits below about 11 are safe. The instruments are computed from the Sky Lab kernel (SKY_LAB.md): accurate to a fraction of an arcminute for the Sun, Moon and stars between 1900 and 2100, to about 0.2 degrees for the planets, with refraction approximated below 5 degrees of altitude. Time is Universal Time on the Greenwich meridian, and UTC is used as UT1.',
  },
  'what-a-spectrum-is-made-of': {
    topic:
      'Kirchhoff’s three kinds of spectrum: why one gas makes dark lines, bright lines or none, depending on what is behind it',
    difficulty: 'Introductory',
    placement:
      'After Lines and Motion, once students can name a star’s lines and know a blackbody’s smooth curve, and before any investigation that reads a star’s temperature or composition from its spectrum. It supports OpenStax Astronomy 2e section 5.3 (spectroscopy in astronomy).',
    overview:
      'Students predict what a cloud of thin hydrogen does to the light of a hotter source behind it, then measure it in a model that puts a blackbody, a cloud and a detector in one line. They find that the same gas makes dark lines when it is cooler than the source, bright lines when it is hotter and alone, and none at the same temperature, and say why: the cloud takes light out of the beam and also glows at its own temperature. They apply it to the Sun’s dark lines and to the flash spectrum at an eclipse. The quantitative depth adds the Planck ratio that sets how dark a thick line gets, the equivalent width and where it changes sign, and the Boltzmann factor as a stated model; the advanced depth sets that model against two real stars.',
    priorKnowledge: [
      'That a hot dense source makes a smooth blackbody continuum, and that a star’s spectrum has lines in it',
      'That each kind of atom has its own wavelengths',
      'Comparing two numbers as a ratio or a percentage',
    ],
    keyConcepts: [
      {
        heading: 'Three kinds of spectrum',
        body: 'A hot dense source makes a continuum. A hot thin gas seen alone makes bright emission lines. A cooler gas in front of a hotter source makes dark absorption lines. They are one piece of physics met in three arrangements, not three kinds of matter.',
      },
      {
        heading: 'The cloud also glows',
        body: 'The cloud removes light from the source and adds its own, at its own temperature. At a line’s center a thick cloud puts back only the brightness of a blackbody at the cloud’s temperature, so the line is dark when the cloud is cooler than the source, bright when hotter, and absent when equal.',
      },
      {
        heading: 'Temperature, not the gas, sets the sign',
        body: 'The wavelengths belong to the atoms; whether the lines are dark or bright belongs to the temperatures. The same hydrogen is shown absorbing, emitting and doing neither by moving one slider.',
      },
      {
        heading: 'A model of excitation, and its limit',
        body: 'The Boltzmann factor counts how many atoms are in the level that makes the Balmer lines. It rises steeply with temperature and is stated as a model: it leaves out ionization and saturation, which is why the real stars’ lines differ by a factor of 2, not thousands.',
      },
    ],
    features: [
      {
        name: 'Kirchhoff demonstrator (the Light Lab)',
        text: 'A blackbody source, a uniform cloud of hydrogen and a detector, with the source seen through the cloud, the cloud alone or the source alone; sliders for both temperatures and the amount of gas; a whole-spectrum view and a zoom on H-alpha; and a list under the plot of what the detector sees, the brightness at the line center, where a thick line ends, the equivalent width and the Boltzmann ratio.',
      },
      {
        name: 'The measurement node',
        text: 'The equivalent width is the same line measurement as the spectrum viewer and the Measurement pipeline (js/measure/spectrumLine.js), run on the model’s noise-free spectrum. A negative width is an emission line.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: the Planck ratio of a thick line’s floor, the equivalent width, its sign change at equal temperatures and the Boltzmann ratio between 6,000 and 10,000 K. Advanced: the part of the width that depends only on the gas, and the Boltzmann model set against the A and G stars’ H-alpha widths.',
      },
    ],
    misconceptions: [
      {
        claim:
          'A gas always absorbs, so a cloud in front of a source always makes dark lines.',
        response:
          'Steps 3 to 6. The cloud also glows. Hotter than the source it makes bright lines on the continuum, and at the same temperature it makes none.',
      },
      {
        claim: 'The gas decides whether a spectrum has dark or bright lines.',
        response:
          'Step 4 and the eclipse flash. The same hydrogen makes both; the sign depends on the temperatures and on what is behind it.',
      },
      {
        claim: 'A thicker cloud makes a line go to zero.',
        response:
          'The first quantitative step. A thick line goes to the cloud’s own blackbody brightness, not to zero, and it does so whichever way the cloud lies against the source.',
      },
      {
        claim: 'More atoms in the right level always means a stronger line.',
        response:
          'The advanced steps. The Boltzmann factor alone predicts a ratio near 2,800 between an A and a G star; the stars give about 2.3, because ionization removes atoms and a thick line saturates.',
      },
    ],
    teachingNotes: [
      'The demonstrator is a model with no noise, so every student sees the same numbers. The core measurement accepts 19.9 percent within 1.5 and 251.6 percent within 8; anything below 100 percent is a dark line.',
      'The lines are drawn with one width (5 Å, wider than a real gas’s thermal width, so that they can be seen) and equal strength for all three, so their depths in the whole-spectrum view are a teaching choice and not a prediction for any star.',
      'The Boltzmann ratio uses 10.2 eV (Lyman-alpha’s energy to one digit) and statistical weights 2n²; it is introductory by design and stated as a model on screen. Ionization (the Saha equation) is not in it.',
      'The effective temperatures of the A and G stars in the advanced steps (about 9,500 and 5,800 K) are typical for their spectral types, not fitted to those spectra.',
    ],
    discussion: [
      'A student says the Sun’s dark lines mean the Sun is cold. What would you answer?',
      'Why does it matter that the gas in the eclipse flash is the same gas that makes the Sun’s dark lines?',
      'What would the spectrum of a hot cloud in front of a cooler source look like, and where might you find one?',
    ],
    extensions: [
      'Lines and Motion measures a Doppler shift on the same lines.',
      'Measure the H-alpha equivalent width of all four SDSS stars in the spectrum viewer and say how it changes with temperature.',
    ],
    modelNotes:
      'A uniform slab with no scattering, by the equation of transfer I = B(T_s) e^(−τ) + B(T_c) (1 − e^(−τ)), with the Planck function from the Gravitas radiation kernel. The optical depth is zero between the lines and τ0 times a Gaussian of width 5 Å at H-alpha, H-beta and H-gamma (vacuum wavelengths from the line list), the same τ0 for all three. Real lines differ in strength and take their widths from temperature and pressure, and a real atmosphere is not one slab at one temperature. The spectrum is sampled every 0.5 Å without noise, and the equivalent width is the measurement node’s.',
  },

  'lines-and-motion': {
    topic:
      'Spectral lines and the Doppler shift: naming a star’s lines, and a velocity from a shift with its uncertainty',
    difficulty: 'Introductory',
    placement:
      'After Color and Temperature, once students know a blackbody’s smooth curve, and before any investigation that uses a radial velocity (Radial Velocity, the exoplanet investigations). It supports OpenStax Astronomy 2e sections 5.3 (spectroscopy) and 5.4 (the Doppler effect).',
    overview:
      'Students read the deepest dips in two real SDSS spectra against the line list, predict what a motion along the line of sight does to a line, and measure the shift on synthetic spectra whose velocity the viewer does not show. They turn a shift into a speed with its sign and its uncertainty, and meet a star whose shift is smaller than its uncertainty and so cannot be called a motion. They end on why a spectrum gives only the motion toward or away from us. Quantitative depth adds the relativistic form, the weighted mean of two lines and the equivalent width; advanced depth measures a real star’s velocity from two of its own lines and compares it with the SDSS catalog value.',
    priorKnowledge: [
      'That a spectrum is light spread out by wavelength, and that a blackbody’s is smooth',
      'Dividing one number by another, and the idea of a fraction of a wavelength',
      'What “toward us” and “away from us” mean for a moving source, as with a siren',
    ],
    keyConcepts: [
      {
        heading: 'Lines belong to atoms',
        body: 'Each kind of atom absorbs at its own wavelengths, so the dark lines in a star’s spectrum name what is in its atmosphere. Which lines show depends on temperature: hydrogen is deepest in the A star and calcium in the G star.',
      },
      {
        heading: 'A motion moves every line by the same fraction',
        body: 'The shift Δλ ÷ λ is v ÷ c for speeds far below the speed of light, to longer wavelengths when the source recedes and shorter when it approaches. Students measure it on synthetic stars before they are given the formula.',
      },
      {
        heading: 'A result needs its uncertainty',
        body: 'The viewer prints each velocity with a ± . Synthetic star 3 is noisy on purpose: its shift is smaller than its uncertainty, so the data cannot say whether it moves. A small number is not a zero.',
      },
      {
        heading: 'Only the line of sight',
        body: 'A line moves for the part of the motion along the line of sight. A sideways motion leaves no first-order mark, so a spectrum cannot give a star’s speed across the sky.',
      },
    ],
    features: [
      {
        name: 'Spectrum viewer (the Light Lab)',
        text: 'Four observed SDSS DR18 spectra (one each of A, G, K and M) and three synthetic ones, a line list laid over the spectrum, a zoom on one line with the continuum fit and its windows shaded, and a list under the plot of the measured center, shift, velocity, equivalent width and depth, each with its uncertainty. The list is the viewer’s text equivalent: every number on the canvas is in it.',
      },
      {
        name: 'The measurement node',
        text: 'The viewer runs the same line measurement the Measurement pipeline offers (js/measure/spectrumLine.js): a straight-line continuum from two windows, an equivalent width, a depth-weighted center and a velocity. Its uncertainties assume white noise as large as the continuum’s scatter; for the real SDSS spectra, which are not white, they are only an indication.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: the relativistic Doppler formula, the weighted mean of two lines and the equivalent width. Advanced: the velocity of a real star from H-alpha and H-beta, its comparison with the SDSS catalog z, and why the spectra are heliocentric.',
      },
    ],
    misconceptions: [
      {
        claim: 'A star that is moving fast has lines that disappear or split.',
        response:
          'Step 4. The lines keep their shape and move together, each by the same fraction of its wavelength. Splitting is a different effect (two stars, or a magnetic field).',
      },
      {
        claim: 'A small measured shift means the star is at rest.',
        response:
          'Step 8. The uncertainty is larger than the shift, so rest is as consistent with the data as the number shown. A measurement is a value and how well it is known.',
      },
      {
        claim: 'A spectrum gives a star’s whole velocity.',
        response:
          'Step 9. Only the part along the line of sight shifts the lines; the motion across the sky leaves a second-order effect near one part in 10⁸.',
      },
      {
        claim: 'A redshift always means moving away at v = c z.',
        response:
          'The first quantitative step. The simple form holds far below the speed of light; at z = 0.1 it is 5 percent off, and at that size most of a galaxy’s shift is the stretching of space.',
      },
    ],
    teachingNotes: [
      'The synthetic spectra are models with a fixed noise realisation, so every student sees the same numbers. The truth (+85, −142 and +12 km/s) is in the answer key and the validator accepts within 12 km/s of it for stars 1 and 2.',
      'The real SDSS spectra are not white-noise and have blended lines: the A star’s H-alpha and H-beta agree within about two of their uncertainties, and the G star’s H-beta is blended and measures poorly. The viewer reports what it measures; do not grade a student on a real line the node cannot fit.',
      'The SDSS spectra are thinned to about 4.5 Å per pixel at H-alpha, so a 100 km/s shift (2 Å) is under half a pixel. That is why the shift is measured on the synthetic spectra, which are sampled every 0.5 Å.',
      'The SDSS catalog z used in the advanced steps is the pipeline’s template fit over the whole spectrum. The comparison instrument that overlays a measurement on a catalog does not exist yet, so the investigation compares by number.',
    ],
    discussion: [
      'Two stars show the same shift. What would you need to know to say they move at the same speed?',
      'Why does a longer exposure make a velocity more certain, and what does it cost the observer?',
      'What could you learn from a spectrum that a color index (the last investigation) cannot give?',
    ],
    extensions: [
      'Radial Velocity uses the same shift, measured over weeks, to find a planet.',
      'Measure the equivalent width of H-beta in each of the four SDSS stars and say how it changes with temperature.',
    ],
    modelNotes:
      'The synthetic spectra are a 5,800 K Planck continuum with four Gaussian absorption lines (H-alpha, H-beta, H-gamma, Ca II K) at the line list’s vacuum wavelengths, shifted by the relativistic Doppler formula, sampled every 0.5 Å and given seeded Gaussian noise; the depths and widths are round numbers, not a fit to any star. The measurement is a straight-line continuum, an equivalent-width sum and a depth-weighted center, with velocity c × shift ÷ rest (non-relativistic, stated on screen). The real spectra are SDSS DR18 wavelengths in vacuum and in the Sun’s frame.',
  },

  'color-and-temperature': {
    topic:
      'Blackbody radiation: Wien’s law, color indices, and where a blackbody stops being a star',
    difficulty: 'Introductory',
    placement:
      'After students have met the idea of a star’s temperature (the H-R diagram) and before they read spectral lines (Lines and Motion). It supports OpenStax Astronomy 2e section 5.2 (radiation laws) and section 17.2 (colors of stars).',
    overview:
      'Students predict how a blackbody’s peak wavelength moves with temperature, measure it on a computed Planck curve, and use Wien’s law in both directions. They then measure a B − V color index, recover a temperature from it, and are asked why the Sun’s green peak does not make it look green and how far a blackbody is a model of a star. Every value comes from the radiation kernel (RADIATION.md); the curve is computed and never presented as an observation. Quantitative depth adds the Stefan–Boltzmann law and the size of a star from its light; advanced depth adds synthetic photometry in two real filter systems.',
    priorKnowledge: [
      'That hot objects glow, and that a star has a surface temperature',
      'Dividing one number by another, and raising a ratio to a power',
      'Reading a logarithmic wavelength axis, at the level of “each tick is ten times the last”',
    ],
    keyConcepts: [
      {
        heading: 'Wien’s law',
        body: 'Peak wavelength times temperature is a constant, about 2.898 million nm·K. Students measure it at three temperatures before they are given it, so the constant is a result and not a formula to memorize.',
      },
      {
        heading: 'The peak is not the color',
        body: 'The Sun’s peak is green and the Sun does not look green: the curve is broad, and the eye adds up the whole visible range. A peak wavelength says where the most light is per unit wavelength and nothing more.',
      },
      {
        heading: 'A color index is a thermometer',
        body: 'B − V is a difference of two magnitudes through two filters. It falls steadily as temperature rises, and it needs only two ordinary brightness measurements, where a peak needs a spectrum.',
      },
      {
        heading: 'A color temperature is the matching blackbody’s',
        body: 'It is the temperature of the blackbody that would have this color, close to a star’s effective temperature for many stars and different from it by the effect of the real spectrum’s lines and edges.',
      },
    ],
    features: [
      {
        name: 'Blackbody explorer (the Light Lab)',
        text: 'A temperature slider, the Planck curve on a log wavelength axis scaled to its own peak, two bandpasses overlaid, the Wien peak in wavelength and in frequency, the power radiated, and a displayed color. Every number is in the list under the plot.',
      },
      {
        name: 'Real filter curves',
        text: 'B and V from Bessell and Murphy 2012 (Vega system) and g and r from the SDSS 2001 curves (AB system), integrated photon-counting against the blackbody by the radiation kernel.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: the Stefan–Boltzmann law and the luminosity–radius–temperature relation. Advanced: synthetic photometry in two real systems and why the numbers differ for one blackbody.',
      },
    ],
    misconceptions: [
      {
        claim: 'The peak wavelength is the color a thing looks.',
        response:
          'Step 6. The Sun’s peak is green and it is white; the curve is broad and the eye mixes the whole visible range. The peak says where the most light is, not what color it is.',
      },
      {
        claim:
          'The peak per unit frequency is the speed of light divided by the peak per unit wavelength.',
        response:
          'The readout gives both and says they differ: a spectrum per unit frequency is a different curve, so its peak is at a different place.',
      },
      {
        claim: 'A color temperature is the star’s surface temperature.',
        response:
          'Step 9. It is the temperature of the blackbody that matches the color. The lines and edges of a real spectrum move it away from the effective temperature, by a small amount for many stars and a large one for cool ones.',
      },
      {
        claim: 'Hotter means redder, because a hot stove ring glows red.',
        response:
          'Steps 2 and 3. A stove ring is glowing red because it is cool; raising the temperature moves the peak to shorter wavelengths, through yellow and white to blue.',
      },
    ],
    teachingNotes: [
      'The swatch is a display aid computed from the CIE 1931 curves; a blackbody hotter than about 9,000 K is bluer than sRGB can show, and the readout says so. Do not grade on a shade.',
      'The explorer is a model. Do not let students quote its numbers as measurements of a star; the instrument’s own first row says it is computed.',
      'The slider moves in one-kelvin steps and the plot is scaled to its own peak on purpose, so the curve’s height is not a brightness. The power radiated is the row labeled σT⁴.',
      'Step 8 is the only step where students tune a value to a target. Accept anything within 250 K; the color index changes by about 0.1 per 160 K near 5,000 K.',
    ],
    discussion: [
      'Why does a color index need only two ordinary brightness measurements, while a peak wavelength needs a whole spectrum?',
      'Two stars have the same B − V in different filter systems. Are they the same color?',
      'What would you expect a real star’s color to do that a blackbody’s cannot?',
    ],
    extensions: [
      'Lines and Motion reads the lines a blackbody does not have.',
      'Compare the blackbody g − r of the Sun with a measured value and say what the lines do to it.',
    ],
    modelNotes:
      'Planck’s law with the exact SI constants; colors by integrating the blackbody through the Bessell & Murphy 2012 B and V and the SDSS g and r curves, photon-counting, with the Vega and AB zero points stated in RADIATION.md. The displayed color uses the Wyman, Sloan and Shirley 2013 fit to the CIE 1931 curves. A real star has absorption lines and edges that this model leaves out, and the investigation says so.',
  },

  'twelve-nights': {
    topic:
      'Observability, the sidereal day, and why a once-a-night schedule aliases',
    difficulty: 'Introductory, one arithmetic step, no calculus',
    placement:
      'Forty to fifty minutes, after "Can You Detect This Planet?" and ideally after "Design the Schedule". That investigation establishes that the placement of observations decides the result; this one shows that most of the placement is decided by the site and the target before the student gets a say. It is the only investigation in the catalog that computes anything about the real sky.',
    overview: `Students are given twelve nights on HD 209458 from La Silla and told to plan the
      run. The target is at declination +18.9 and the site at latitude -29.3, so it culminates at
      41.9 degrees, never gets below airmass 1.5, and is above the airmass 2 limit for 4.96 hours
      a night. One window a night, and the window opens 3.9 minutes earlier each time because it
      is anchored to the target's hour angle rather than to the clock.
      \n\nThe consequence is a comb with a spacing of one sidereal day and a spectral window
      peak at 1.00274 cycles a day. Under that comb the 3.5247-day planet has aliases at 1.391 d
      and 0.777 d, and the run comes back with one of them. The student then discovers that the
      one decision genuinely theirs - where inside the five-hour window to observe - moves the
      recovery rate from 1 in 16 to 13 in 16 on exactly the same twelve nights.
      \n\nThe investigation closes on the thing that is usually left out: the peak never falls below
      about 0.7 however many nights are added, so the fix is a second longitude and not more
      time. The four-row table in step 11 was measured rather than argued, and the header comment
      of the investigation file records how.`,
    priorKnowledge: [
      'What right ascension and declination are, at the level of "coordinates on the sky"',
      'That a radial-velocity curve is sampled rather than continuous',
      'Helpful but not required: having met a periodogram or a spectral window in "Design the Schedule"',
      'No trigonometry is asked for. The altitude relation is described and computed by the planner, never derived',
    ],
    keyConcepts: [
      {
        heading:
          'Observability is three constraints, and only one is about the target',
        body: 'The sky has to be dark, the target has to be high enough, and the Moon has to be somewhere else. Students reliably think of the second only. The planner draws all three and the investigation asks which is binding, because the answer changes through the season: in September the target sets the limit, and by December the Sun does.',
      },
      {
        heading: 'A sidereal day is not a rounding error',
        body: 'The four minutes is the whole reason the alias sits at 1.00274 rather than 1.000, and it is the cleanest evidence a student will ever get that the comb was imposed by the Earth rather than by their own choices. Step 7 is built entirely on it and is worth not rushing.',
      },
      {
        heading: 'The spectral window contains no data',
        body: 'It is computable before the telescope opens, which is exactly the situation a time allocation puts an observer in. The planner deliberately never shows a period or a velocity, so everything the student learns while planning is something they could have known in advance.',
      },
      {
        heading:
          'An alias is a property of the sampling, so more sampling of the same pattern does not remove it',
        body: 'This is the step that does not survive intuition. Sixty epochs at the center of the window do no better than twelve at its edges. The window power at the sidereal day is 0.70 at twelve epochs and 0.81 at sixty - it goes up, not down. The remedy is a different longitude, which changes the pattern.',
      },
    ],
    features: [
      {
        name: 'The observing planner',
        text: 'An investigation widget that computes real windows for a real site from js/observingWindow.js, and draws the spectral window of the twelve epochs it places. It deliberately never shows a period or a velocity.',
      },
      {
        name: 'The Radial Velocity panel',
        text: 'In synthetic-observing-run mode with an explicit epoch list, which is how the plan written in the planner is committed to the simulation.',
      },
      {
        name: 'The spectral window',
        text: 'js/rvSchedule.js computes it from the observation times alone. It carries no data, so everything the student learns while planning is something they could have known before the telescope opened.',
      },
      {
        name: 'The evidence notebook',
        text: 'The two measure steps write their fields to it, so the window powers and the two recovered periods can be read back and marked.',
      },
    ],
    misconceptions: [
      {
        claim: 'The simulation is modeling the Earth turning',
        response:
          'It is not, and step 1 says so. The windows are computed separately against published ephemerides for real dates in September 2026; the velocities are simulated. The only thing that crosses the seam is a list of numbers. Worth restating if a student asks why the planet is on screen while the planner is open.',
      },
      {
        claim: 'An alias means the fit failed',
        response:
          'The fit did not fail. The alias is the best-fitting period, and it fits as well as the truth does because the schedule cannot tell them apart. Students who treat 0.777 d as a bug go looking for a mistake in the run rather than in the plan.',
      },
      {
        claim: 'More data always helps',
        response:
          'Step 11 exists for this. Sixty epochs at the center of the window do no better than twelve at its edges, and the window power at the sidereal day goes up rather than down. It is the single most useful thing in the investigation for a student who will go on to write an observing proposal.',
      },
      {
        claim: 'You should always observe at the best airmass',
        response:
          'Correct for photometric precision on one night, and wrong for the program. The investigation makes them pay a real cost in airmass to buy a better window, which is a trade real programs make and rarely explain.',
      },
      {
        claim: 'The four-minute drift is the Sun moving',
        response:
          'It is the most common wrong answer to step 7 and it is option D there. Twilight does move through the season, but what opens the window is the target reaching the airmass limit, and that is kept by the stars.',
      },
    ],
    teachingNotes: [
      'Step 3 is worth doing as a class. Ask where the four minutes comes from before revealing it; the guess is almost always "the Sun moves".',
      'If the class is short of time, steps 1-7 stand alone and deliver the central point without the spectrograph run. Steps 8-10 are what make it stick.',
      'A student whose both-ends run also returns an alias has not made a mistake: that plan misses about one time in five, and the validator says so. Have them change the seed rather than re-plan.',
      'The recovery rates quoted in step 11 come from sixteen noise draws per row and are reproducible; the method is in the header comment of js/data/investigations/twelve-nights.js.',
      'Step 11 is a reading-comprehension trap as much as a physics one: students who pick option A have read the recovered column and not the window-power column beside it. Ask what the four window-power numbers do before asking what the recovered ones do.',
      'The answer wanted at step 12 is a second longitude, or anything that removes the once-a-night constraint rather than sampling it more often - a space telescope and a circumpolar target both earn full credit. Watch for "more nights", which step 11 has just ruled out, and for "a bigger telescope", which addresses the noise and not the window.',
    ],
    discussion: [
      'The plan that gets the right answer takes every measurement at worse airmass than it could have. What is being traded for what?',
      'The committee gave twelve nights. If you could exchange them for six nights on two telescopes eight hours apart in longitude, would you?',
      'Step 13 says a period should be quoted with its window peak. What else do we routinely quote without the thing that would let somebody check it?',
    ],
    extensions: [
      'Work out the aliases of a 1.03-day planet under the same comb, and say why a hot Jupiter near one day is the hardest case for a single-site program',
      'Take the airmass limit to 3 and see how much window width it buys, then decide whether the extra hour is worth observing through three atmospheres',
      'Run "Design the Schedule" afterwards and say which of its two arms corresponds to which plan here',
    ],
    modelNotes: `The observing geometry is real and the star is not, and the two are computed by
      different code that shares nothing but a list of times. js/observingWindow.js takes a
      Julian Date as an argument and never reads a clock, so every student on every machine
      computes the same windows for the same night; js/validation/physicsChecks.js holds it against the
      Astronomical Almanac's Sun, two published lunations, the gammas of two total lunar eclipses
      and Kasten & Young's airmass fit, with thirty-eight checks in the "Observing windows" group.
      \n\nWhat it does not model: atmospheric refraction, lunar parallax, and the difference
      between UT and TT. The first two are under a degree and the third is about seventy seconds,
      and none of them moves a window boundary by as much as the two-minute grid the sampler uses.
      \n\nThe velocities come from the same Exoplanet Characterization Lab the other
      radial-velocity investigations use, integrated in the plane with the star free to move. The
      simulation has no Earth, no rotation and no atmosphere, and the airmass a measurement was
      taken at does not degrade it - every epoch carries the same 8 m/s whether it was booked at
      airmass 1.5 or airmass 2. That is a simplification the investigation leans on rather than hides:
      it is what makes the comparison between the two plans clean, because the only thing that
      differs between them is the times.`,
  },
  'lagrange-points': {
    topic:
      'The circular restricted three-body problem: Jacobi constant, zero-velocity curves and Lagrange points',
    difficulty: 'Introductory, conceptual, with one arithmetic step',
    placement:
      'Twenty to twenty-five minutes, after students have met orbits and ideally after the Hohmann-transfer investigation, which introduces the maneuver planner this one uses. It is the most conceptually demanding investigation in the catalog and the least computational: almost all the work is distinguishing three claims that sound identical.',
    overview: `Students meet a conserved quantity that buys a boundary rather than a solution.
      The three-body problem has no closed-form trajectory, but the Jacobi constant is exact, and
      from it comes a wall the tracer can never cross. The investigation has them read the constant,
      watch it hold, speed the tracer up, and see the walls open in a fixed order.
      \n\nIts spine is a distinction, not a calculation. Energetically accessible, actually
      reachable, and stable are three different statements about the same diagram, and students
      reliably collapse them into one. The investigation meets them one at a time and separated by
      screens: energy through screen 10, then a controlled experiment at screen 12 where the
      neck is open and one of two tracers with the same accessible region does not go through,
      then stability introduced at screen 13 as an explicitly third thing and tested at screen 15,
      where students nudge a tracer at L1 and at L4 and watch.
      \n\nThe sign convention is the other hazard and is stated three times. C rises as the
      tracer slows, so every mental graph is upside down relative to the rest of the course.`,
    priorKnowledge: [
      'That gravity holds things in orbit',
      'Comfort with the idea of a conserved quantity',
      'Helpful: having seen a potential-energy landscape, even qualitatively',
      'No vectors, no calculus. The effective potential is described rather than differentiated',
    ],
    keyConcepts: [
      {
        heading:
          'A conserved quantity can buy a boundary without buying a solution',
        body: 'This is the intellectual pay-off and worth naming explicitly. The trajectory is not solvable, and yet C is exact, and from C alone comes a region the tracer provably never enters. Students who have only met conservation laws as calculation shortcuts have not seen one used this way.',
      },
      {
        heading: 'The sign convention runs backwards',
        body: 'C = 2*Omega - v^2, so a faster tracer has a smaller C. Larger C means more confined. Expect this to be got wrong at least once by most of the class; the panel states it under every reading and the investigation repeats it at screens 4, 5 and 9.',
      },
      {
        heading: 'The walls open in a fixed order',
        body: 'C1 > C2 > C3 > C4 = C5 always. As the tracer speeds up it first gains the neck at L1 between the two bodies, then L2 to the exterior, then L3, then nothing is forbidden. The order is a property of the problem and not of this system.',
      },
      {
        heading: 'Accessible, reachable and stable are three claims',
        body: 'The zero-velocity curve makes only the first. Screen 12 is built so a tracer visibly fails to use an open neck, which is the only honest way to teach it - asserting the distinction while the tracer sails through would teach the opposite.',
      },
      {
        heading: 'L4 and L5 are stable at maxima, which sounds impossible',
        body: 'They sit at maxima of the effective potential and are nonetheless stable below Routh\u2019s ratio, because the Coriolis force turns a departing tracer into a small orbit about the point. Worth drawing: it is the least intuitive true thing in the investigation, and it is why the Trojan asteroids exist.',
      },
    ],
    features: [
      {
        name: 'The restricted three-body panel',
        text: 'Opens with the scenario. Reports the Jacobi constant, which neck is open, the five points with their critical values, and whether the energy permits each. It states the normalization and the sign convention under the reading, and it disables itself with a named reason when the assumptions fail.',
      },
      {
        name: 'The zero-velocity overlay',
        text: 'The shaded region is where this tracer\u2019s energy forbids it to be. It is recomputed as the tracer\u2019s speed changes and is drawn from a grid cached against the mass ratio, so it costs nothing to watch it move.',
      },
      {
        name: 'The nudge test',
        text: 'A section of the panel that rebuilds the system with the tracer at rest beside a chosen Lagrange point, moved away from the barycenter by a nudge the student sets, and then reports its distance from the point now, the furthest it has been and when, in binary periods. Students choose the point, the nudge and how long to watch.',
      },
      {
        name: 'The maneuver planner',
        text: 'Used at screen 10 to change the tracer\u2019s speed deliberately rather than by dragging. Its Undo restores the whole world, so a class can try several burns and compare.',
      },
    ],
    misconceptions: [
      {
        claim: 'A bigger Jacobi constant means the tracer has more energy.',
        response:
          'The opposite. C = 2*Omega - v^2, so speeding the tracer up reduces C. Expect this one; it is not carelessness but a reasonable inference from every other energy they have met. The panel prints the convention under every reading.',
      },
      {
        claim: 'The neck at L1 is open, so the tracer will go through it.',
        response:
          'An open neck is a gap in a wall, not a route through it. Screen 12 runs the same tracer in two directions with the same Jacobi constant: one crosses and one does not. Screen 11 asks them to predict that first, and a student who chose "both cross" has the misconception named back to them after the runs.',
      },
      {
        claim: 'The Lagrange points are where gravity cancels.',
        response:
          'They are where gravity from both bodies plus the centrifugal effect of the rotating frame cancel. In an inertial frame nothing cancels at all: a body at L4 is in orbit, accelerating the whole time. The frame is doing half the work and it is worth saying so.',
      },
      {
        claim: 'L4 and L5 are stable because they are at potential minima.',
        response:
          'They are at maxima. The stability comes from the Coriolis force in the rotating frame, which turns a departing tracer back into a small orbit about the point, and it holds only below Routh\u2019s mass ratio of 0.03852.',
      },
      {
        claim: 'This all applies to any three bodies.',
        response:
          'Two of them must be on a circular orbit and the third must be negligible. Screen 17 has students break it on purpose. The elliptic restricted problem exists and has no conserved Jacobi constant, which is exactly why the panel refuses rather than approximating.',
      },
    ],
    teachingNotes: [
      'This system has mu = 0.0291 against Routh\u2019s 0.03852 - close enough that raising the small star\u2019s mass a little makes L4 and L5 unstable, which is a good live demonstration if a class has time. Outside an investigation the panel says which side of the line the system is on and marks L4 and L5 stable; while an investigation is open it leaves stability out, so the nudge test at screen 15 is the students\u2019 evidence rather than a label they read.',
      'The nudge test (screen 15), measured through the engine in this system: a tracer nudged 0.001 to 0.005 separations from L4 swings out to forty to fifty times the nudge within two binary periods and gets no further in twelve; from 0.006 it escapes, after one to a dozen periods, because mu is near Routh\u2019s limit and the region that holds a tracer is small. The panel opens at a nudge of 0.01, which escapes. From L1 the tracer leaves whatever the nudge, its distance growing about sevenfold every tenth of a binary period. The useful argument is the one about nudge size: stable means a small enough nudge stays small, so a group that calls L4 unstable from the 0.01 it started with should try 0.002 before deciding.',
      'The critical values here are C1 = 3.313, C2 = 3.274, C3 = 3.029 and C4 = C5 = 2.971. A student comparing them against a textbook may find the last differs: this application omits the mu(1-mu)/2 term some texts add to Omega, so C4 is 3 - mu + mu^2 rather than 3. The panel states this and it is worth pre-empting.',
      'Screen 5 asks students to read C twice and see it unchanged. It holds to about four parts in a hundred thousand over several orbits, which is the Velocity Verlet integrator rather than the physics; the scenario chooses that integrator for this reason. If a class asks, that is a good moment to talk about what a numerical result can and cannot establish.',
      'Screen 12 is the one that decides whether the investigation worked. Do not tell students what will happen. If several groups get different outcomes from different burns, that is the best possible result and worth collecting on a board.',
      'The overlay disables itself if a class adds a third body while exploring. That is intended, and the message names the assumption that failed - it is not a fault to work around.',
    ],
    discussion: [
      'The trajectory cannot be solved but the boundary can be drawn exactly. What else in physics works like that?',
      'What would you have to measure to find out whether the tracer actually goes through an open neck?',
      'Why does nothing accumulate at L1 or L2, when spacecraft are put there anyway?',
      'The frame is doing half the work. What is a Lagrange point in an inertial frame?',
    ],
    extensions: [
      'In the sandbox, raise the small star\u2019s mass past a twenty-fifth of the large one and watch L4 and L5 stop being marked as stable, then run the nudge test at L4 again. Ask students to predict the threshold before they cross it.',
      'Run the nudge test at L4 with a small nudge for many orbits and watch the trail: the tracer librates about the point rather than sitting at it, which is what the Trojans actually do.',
      'Compute the Sun-Earth mass ratio and work out where L1 and L2 are, then compare against the real distances to SOHO and JWST.',
      'Use the A/B experiment bench to record the same tracer at two timesteps and check that the Jacobi constant\u2019s drift is the integrator rather than the system.',
    ],
    modelNotes: `Two massive bodies on a circular orbit, integrated with Velocity Verlet rather
      than the catalog\u2019s default symplectic Euler, because the investigation asks students to
      watch a conserved quantity hold and first-order drift would make that a claim about the
      integrator. Measured eccentricity is 2.4e-9 and the tracer is a billionth of the pair.
      \n\nThe world is built to the convention the analysis uses: barycenter at the origin,
      heavier body at -mu, lighter at 1-mu, so the overlay and the simulation agree about where
      everything is. The tracer is placed and launched in the rotating frame and converted, which
      is what makes its Jacobi constant a chosen quantity rather than an accident of the setup.
      \n\nThe effective potential is sampled on a 220-square grid in the rotating frame\u2019s own
      coordinates. That grid depends on the mass ratio and nothing else, so it survives a moving
      camera and a moving tracer and is computed once; the per-frame cost is one comparison per
      cell. e2e/cr3bp.spec.js bisects the tracer\u2019s speed for the value at which the L1 neck
      opens and recovers the closed form\u2019s C1 to six decimal places.`,
  },
  'hohmann-transfer': {
    topic: 'Orbital transfers: two burns, a coast, and the vis-viva equation',
    difficulty: 'Introductory, with arithmetic and one square root',
    placement:
      'Twenty to twenty-five minutes, best placed after students have met circular orbital speed and Kepler\u2019s third law. It pairs naturally with the gravity-assist investigation - that one is about borrowing momentum, this one about buying it - and either order works. It is the most quantitative investigation in the catalog that still needs no calculus.',
    overview: `Students plan a Hohmann transfer from 1 AU to 2.5 AU with a pencil, then fly it
      with the maneuver planner and find that the engine agrees with them. Both burns and the
      coast between them are computed from vis-viva and Kepler\u2019s third law before anything
      is applied, which is what makes the flight a test rather than a demonstration.
      \n\nThe investigation is built around two results that students reliably get wrong. The first is
      that a burn changes the orbit half a revolution away from where it is made: push at 1 AU
      and the far side climbs to 2.5 while the near side does not move. The second is that
      arriving is not staying - at the top of the arc the spacecraft is on a closed ellipse
      whose periapsis is still at 1 AU, and without a second burn it falls straight back and
      does so for ever.
      \n\nThe scenario is one star, one spacecraft and one station, all circular and coplanar,
      because a Hohmann transfer only has a closed-form answer under exactly those conditions.
      That is stated to students at the end rather than assumed at the start: the last screen
      asks which of their answers depended on it, and the honest answer is all of them.`,
    priorKnowledge: [
      'Circular orbital speed falls with distance from the central mass',
      'Kepler\u2019s third law, at least as "period grows faster than radius"',
      'Comfortable with a square root and a subtraction',
      'Helpful but not required: that angular momentum is conserved without a torque',
    ],
    keyConcepts: [
      {
        heading: 'A burn changes the orbit on the far side',
        body: 'The burn point stays on the new orbit - you are still there, at that radius - so that radius remains a point the orbit passes through. Everything gained appears half a revolution later. Students consistently expect the change to happen where the push happens, and the periapsis/apoapsis rows in the planner make the alternative undeniable before they apply anything.',
      },
      {
        heading: 'Radial and transverse burns do different jobs',
        body: 'A radial push exerts no torque about the primary, so it cannot change the angular momentum and cannot raise the far side by much; it makes the orbit eccentric instead. The third screen has students read the unchanged angular-momentum row in the preview, which is the cleanest demonstration of a conservation law in the catalog.',
      },
      {
        heading: 'Vis-viva gives the speed anywhere on any orbit',
        body: 'v\u00b2 = GM(2/r \u2212 1/a) is the only equation the investigation needs, used four times: circular speed at each radius with a = r, and transfer speed at each end with a = 1.75 AU. Working in units of the local circular speed - v/v_circ = sqrt(2 \u2212 r/a) - keeps the arithmetic to one square root and is worth showing on a board.',
      },
      {
        heading: 'Arriving and staying are different achievements',
        body: 'This is the half students forget, and the investigation makes them predict it before it happens. The spacecraft reaches 2.5 AU on an ellipse whose periapsis is at 1 AU; with no second burn it returns to where it started every 2.3 years indefinitely. Real missions that miss this burn do not orbit their destination, they fly past it.',
      },
      {
        heading: 'Faster twice, slower overall',
        body: 'Both burns are accelerations and the spacecraft ends up slower than it began, 18.8 km/s against 29.8. The energy went into height rather than speed. Students who can say that clearly have understood the difference between speed and orbital energy, which is the deepest thing in the investigation.',
      },
    ],
    features: [
      {
        name: 'The maneuver planner',
        text: 'Opened from the \u25b2 button in the object inspector once a planet, moon or asteroid is selected. It previews without applying: the table shows periapsis, apoapsis, energy, angular momentum and period before and after, and nothing changes until Apply is pressed. Undo restores a full snapshot of the world rather than subtracting the impulse, so a mistyped burn costs nothing.',
      },
      {
        name: 'The Orbital Transfer Lab',
        text: 'One sunlike star, a spacecraft on a circular orbit at 1 AU and a station at 2.5 AU, with nothing else in the system and eccentricities of about 1e-4. Integrated with Velocity Verlet rather than the catalog default, because the investigation checks a transfer time against a closed form to a per cent.',
      },
      {
        name: 'The burn log and its export',
        text: 'Every applied burn is recorded with its simulated time, body, primary, frame, vector, units and the orbit either side, and the log exports as JSON. Useful as a submission: a student\u2019s two burns and their timing are the whole assessment.',
      },
    ],
    misconceptions: [
      {
        claim: 'To go further out, point outward and thrust.',
        response:
          'A radial burn does raise the far side - just very inefficiently, and it drops the near side by nearly as much, so what you buy is eccentricity rather than size. Have students preview a radial burn at the third screen and read two rows together: the angular momentum does not move (a radial push exerts no torque) while the apoapsis rises anyway (it still adds energy). Those two rows side by side are also the answer to the tempting half-truth below.',
      },
      {
        claim:
          'Angular momentum is what decides how far out an orbit reaches, so a burn that does not change it cannot raise the apoapsis.',
        response:
          'Half right, and the wrong half is the one students carry away. Where an orbit turns around depends on its energy and its angular momentum together - the turning points are the two roots of the effective-potential equation, and both quantities appear in it. Fix the angular momentum and add energy, as a radial burn does, and the apoapsis goes up while the periapsis comes down: same angular momentum, bigger and much more eccentric orbit. What makes the transverse burn the right tool is not that it is the only one that can raise the apoapsis but that it is far better at it: spent along the direction of travel it buys the most energy per unit of Δv, and it raises the angular momentum too, so the orbit grows instead of stretching. The third screen shows both halves at once.',
      },
      {
        claim: 'The orbit changes where the burn happens.',
        response:
          'The burn point stays on the new orbit, so it becomes an apsis. The change is entirely on the opposite side. The preview table makes this visible before anything is applied, which is why the investigation has students read it rather than describing it.',
      },
      {
        claim: 'Once the spacecraft reaches 2.5 AU it is at the station.',
        response:
          'It is at the station\u2019s radius, on an ellipse whose periapsis is still at 1 AU, traveling 4.6 km/s too slowly for that orbit. Without the second burn it falls back and repeats the trip for ever. The fifteenth screen has students predict this before the coast finishes.',
      },
      {
        claim: 'Both burns speed it up, so it should end up faster.',
        response:
          'It ends up slower - 18.8 km/s against 29.8 - and richer in energy. Most of the added energy went into potential rather than kinetic. This catches strong students as often as weak ones and is worth a board discussion rather than a sentence.',
      },
      {
        claim: 'These numbers would work for a real mission to Mars.',
        response:
          'They are where a real calculation starts. Mars\u2019s orbit is eccentric and slightly inclined, and the transfer has to arrive when Mars is there. The investigation\u2019s last screen names all three omissions; the planner\u2019s own preview names the two-body assumption on every burn.',
      },
    ],
    teachingNotes: [
      'The planner works in simulation velocity units and the arithmetic is done in km/s. One simulation unit is 6.661 km/s, and the investigation gives the converted figures (0.873 and 0.690) at the point of use. If students are computing their own conversions, check the first one as a class - a factor error here produces a wildly wrong orbit and an easy diagnosis.',
      'The inner orbit runs at 29.787 km/s, which is Earth\u2019s actual orbital speed. Worth pointing out: the scenario is a genuine Solar System analogue rather than an arbitrary set of numbers, and a student who knows Earth\u2019s orbital speed has a free check on the unit scale.',
      'Timing the second burn matters and the investigation says so. A burn made partway up the arc rather than at apoapsis produces a different orbit, because a burn changes the far side and the far side depends on where you are. If a class is short of time, pausing at apoapsis is legitimate and worth saying out loud.',
      'Screen 5 is a measurement step with no automatic check. Students reading 29.8 and 18.8 km/s are set up correctly; anything else usually means the unit toggle is on simulation units.',
      'Applying a burn deliberately invalidates any running radial-velocity or astrometry recording, because the orbit those measurements describe no longer exists. If a class has both panels open, expect the recordings to restart and say why - it is the correct behavior and a small investigation in itself.',
    ],
    discussion: [
      'Both burns were accelerations and the spacecraft ended up slower. Where did the energy go?',
      'Why is the cheapest transfer the slowest one? What would you spend fuel on to arrive sooner?',
      'The station has to be there when you arrive. How would you work out when to leave?',
      'Every number here depended on both orbits being circular and coplanar. Which one would you least like to give up, and why?',
    ],
    extensions: [
      'Run the transfer inwards, from 2.5 AU to 1 AU. Both burns become brakes and the total cost and coast time are identical - the symmetry is worth deriving rather than being told.',
      'Change the outer radius in the scenario settings and rebuild, then plot total \u0394v against the radius ratio. Past a ratio of about 11.9 the Hohmann transfer stops being optimal.',
      'Use the A/B experiment bench to record the transfer twice at different timesteps, or the bench\u2019s reliability check to ask whether the measured transfer time is about the system or about the integration.',
      'Have students plan the transfer for a real destination - Mars at 1.52 AU, Jupiter at 5.20 - and compare their \u0394v against the published figures for a real mission.',
    ],
    modelNotes: `Two-body motion about a single dominant mass, integrated with Velocity Verlet
      rather than the catalog\u2019s default symplectic Euler, because the investigation checks a
      transfer time against pi*sqrt(a^3/mu) and first-order period error is too coarse for that.
      \n\nThe scenario is built circular by construction: each body is placed at sqrt(mu/r) with
      the orbiting body\u2019s own mass included in mu, the same mu the readout uses, so the
      orbits open at eccentricities of about 1e-4 rather than at some value the setup and the
      inspector disagree about. The spacecraft is a billionth of the star\u2019s mass - not zero,
      because a massless body drops out of the barycenter and out of the conservation
      diagnostics, and small enough that the two-body formulae the investigation uses are right well
      past the precision anybody reads.
      \n\nThe maneuver planner\u2019s preview is the osculating two-body orbit computed by the
      same orbitalElements() the inspector uses. In this scenario that is exact to the precision
      of the integration; in a system with a third mass of any consequence it would not be, and
      both the panel and every exported burn record say so.
      \n\ne2e/maneuver.spec.js flies the whole transfer through the engine and checks both burns
      and the coast against the closed form: the coast comes out at 162.62 simulation time units
      against 162.63 predicted.`,
  },
  'gravity-assist': {
    topic: 'Reference frames, and where a gravity assist gets its energy',
    difficulty: 'Introductory, no mathematics beyond arithmetic',
    placement:
      'A short investigation, 15 to 20 minutes, that fits anywhere after students have met the idea of an orbit. It is the most self-contained thing in the catalog and works well as a lab-period opener or as the practical half of a lecture on reference frames. It needs no prerequisites and leaves students with a result they will meet again in every outer-solar-system mission they read about.',
    overview: `Students fly the same flyby twice, once on each side of a planet, and read the
      result in two frames at once. In the planet's frame the spacecraft leaves at exactly the
      speed it arrived; in an inertial frame it leaves 78 per cent faster. Both numbers are on
      screen simultaneously, in two columns, and the investigation is the question of how they can both
      be true.
      \n\nThe first pass is flown by hand, so students learn to read the instrument. The pair
      is then run as one retained experiment: both sides at once, from the same starting
      configuration, differing only in the sign of the impact parameter, with both results kept
      on screen. That replaces the part of the investigation where students had to hold four numbers in
      their heads while the panel showed four others - and it is what makes the central
      comparison possible, because what they are being asked to notice is that the change in
      VELOCITY is identical on both sides while the change in SPEED is not.
      \n\nThe first two thirds have no star in them, and that is the pedagogical spine rather
      than a simplification. With nothing else present the planet moves in a straight line, its
      frame is genuinely inertial, and the measured change in relative speed is three parts in
      a hundred billion - zero to any precision anyone cares about. Only once that exact version
      is established does a star appear, at which point the same quantity changes by a third of
      a per cent and the investigation can name that residual as the patched-conic approximation and
      quote its size.
      \n\nThe isolated case is also the only one in which the momentum ledger is legible. On an
      orbit the planet's velocity changes far more from its own turning than from the
      spacecraft; in empty space the recoil is the only thing there is, so the panel can show
      the two momentum changes agreeing rather than assert that they do. How closely depends on the
      integration step, which the application sizes from the frame rate: a part in 10^9 at a fixed
      step of 0.5, and a part in 10^5 on a machine busy enough to make its own step three times
      coarser. Both are far tighter than the argument needs, and the investigation quotes a bound.`,
    priorKnowledge: [
      'That gravity pulls, and that a planet moves',
      'Reading a number off a panel',
      'Helpful but not required: the idea that speed is measured relative to something',
      'No vectors required. The vector addition is introduced in words and pictures at the seventh screen and never written as components',
    ],
    keyConcepts: [
      {
        heading: 'Speed is not a property of an object',
        body: 'It is a property of an object and a thing to measure against. The two columns in the panel are the same spacecraft at the same two instants, and they disagree because they measure against different things. Students who have never had to confront this usually believe speed is intrinsic, and the panel makes the belief untenable rather than arguing with it.',
      },
      {
        heading: 'A flyby can only turn the velocity, not lengthen it',
        body: 'In the planet frame the spacecraft falls in and climbs back out by the same depth, so it leaves at the speed it arrived. That is the conservation statement, and it is exact when the planet frame is inertial. Everything else in the investigation follows from it.',
      },
      {
        heading: 'The gain is a vector sum, not a push',
        body: 'v(inertial) = v(planet) + v(relative). Rotating the second vector changes the length of the sum without changing the length of either part. The tennis-ball-and-train analogy at the seventh screen is exact rather than illustrative, and worth drawing on a board.',
      },
      {
        heading: 'Which side decides the sign',
        body: 'Behind the planet gains, in front loses. The natural intuition - "the planet pulls it forward from in front" - gets the sign backwards, which is why the prediction is collected before anything is run.',
      },
      {
        heading: 'The ceiling is set by approach speed, not planet mass',
        body: 'The largest possible velocity change is twice the approach speed, reached only by a full reversal. A heavier planet bends the path further and so gets closer to that ceiling; it cannot raise it. This is the reason assists are worth so much at Jupiter and so little at Mercury, and students almost always guess that mass sets the limit.',
      },
      {
        heading: 'Frame-dependent speed, frame-independent everything else',
        body: 'The fourteenth screen, and the sharpest statement of the investigation. Speed disagrees between the two columns. The CHANGE IN VELOCITY does not - it is the same vector in every inertial frame, which is why both passes report the same 4.28 km/s. Nor does the system\u2019s total momentum. The spacecraft has a finite mass here, so the planet recoils and "the planet\u2019s frame" strictly names one inertial frame before the encounter and a slightly different one after; the panel checks that the recoil equals the mass ratio times the spacecraft\u2019s own velocity change, which is momentum conservation written as a division. The unchanged relative speed is exact anyway, at any mass ratio, because the relative motion is a Kepler problem - and students who assume it is an approximation good to one part in a million have found a plausible wrong answer worth discussing.',
      },
      {
        heading: 'The planet pays, in momentum',
        body: 'Equal and opposite, always. The spacecraft here is a millionth of the planet\u2019s mass (about 10^22 kg) rather than a tonne, chosen so the recoil is a readable number; the physics is identical and the size is not, and the investigation says so.',
      },
      {
        heading: 'Patched conics, and its measured error',
        body: 'Treating a flyby as an isolated two-body encounter spliced into a heliocentric orbit is what mission designers do for a first pass. With a star present the relative speed changes by 0.34 per cent and the deflection misses the two-body prediction by six per cent. Those residuals are the approximation, and the closing question exists to stop students reading them as numerical error.',
      },
    ],
    features: [
      {
        name: 'Gravity Assist Lab and Gravity Assist: Heliocentric scenarios',
        text: 'Two controlled encounters built from closed-form orbital elements, so the impact parameter and the approach speed are exact inputs rather than approximate consequences of a starting position. The two shipped Slingshot scenarios cannot be used for this: they are randomized fields of dozens of bodies under mutual gravity, with no isolated encounter and no defined before and after.',
      },
      {
        name: 'The Gravity Assist panel',
        text: 'Two columns, deliberately side by side rather than one list, because the juxtaposition is the explanation. Also reports which side the spacecraft passed, the closest approach in planet radii, the measured deflection against the two-body prediction, the planet’s recoil, and the momentum ledger. It opens itself when either scenario loads.',
      },
      {
        name: 'The reference frame control',
        text: 'The panel’s "Planet’s frame" button drives the application’s existing frame system, which re-expresses positions AND trails - so the path is redrawn as the planet would have seen it, a hyperbola, rather than the camera merely following the planet. Worth pressing mid-encounter with a class watching.',
      },
      {
        name: 'The vis-viva correction',
        text: 'Speeds "at infinity" are read at a stated distance and corrected for the potential there, because at the gate the spacecraft is still traveling 0.6 per cent faster than its asymptotic speed - ten times the accuracy the rest of the investigation works to. Both legs are read at the same distance so the correction is the same size on each.',
      },
      {
        name: 'The retained comparison',
        text: 'Runs both passes on the experiment bench and keeps both. Each arm rebuilds the encounter from the same starting configuration through the scenario\u2019s own builder, changing only the sign of the impact parameter, and both are measured at the same gate distance by the same recorder that measures a hand-flown pass - so the numbers in the table are the numbers in the panel. It reports the two speed changes separately and the velocity change once, because there is one of it, and its caveat states how closely the deflection, the closest approach and the velocity change agree before saying that the speed changes do not have to. About a minute of wall clock, measured.',
      },
      {
        name: 'The optional impact-parameter sweep',
        text: 'Five passes on the gaining side - 20, 30, 40, 60 and 90 - plotted as turn and signed speed change against impact parameter, points only. The range is chosen so every pass clears the planet: the closest passes 3.8 planet radii out, and the pass that would maximize the gain would pass inside the planet, which is why the sweep can show the approach to a turnover and not the turnover itself. About three minutes of wall clock, measured. The investigation labels it optional and nothing after it depends on it.',
      },
      {
        name: 'The A/B experiment bench',
        text: 'The runner underneath both of the above, and available directly for anything else: capture the start, record one arm, restore exactly, change one variable and record the other.',
      },
    ],
    misconceptions: [
      {
        claim:
          'The planet pulls the spacecraft forward, so passing in front gains speed.',
        response:
          'The most common wrong answer and the reason the prediction is collected at the third screen before anything runs. A spacecraft ahead of the planet is pulled backwards relative to the planet’s motion. Take it as a show of hands and come back to it after the eighth screen.',
      },
      {
        claim: 'The gravity assist creates energy.',
        response:
          'The momentum ledger at the twelfth screen is the answer, and it is worth reading aloud: the spacecraft gained what the planet lost, to better than a hundredth of a per cent. The planet is slower by four millimeters per second.',
      },
      {
        claim:
          'The spacecraft speeds up because the planet’s gravity accelerates it.',
        response:
          'It does accelerate on the way in - and decelerates by exactly as much on the way out. In the planet’s frame the two cancel exactly, which is what the left-hand column shows. The gain is entirely in the frame change.',
      },
      {
        claim: 'A heavier planet would give a bigger boost without limit.',
        response:
          'The eleventh screen. The ceiling is twice the approach speed and mass cannot raise it; mass only decides how much of the ceiling a given pass reaches. Ask what would happen at a planet the spacecraft approached at 50 km/s.',
      },
      {
        claim: 'The gain and the loss should be equal and opposite.',
        response:
          'The tenth screen, and a genuinely good wrong expectation. The change in VELOCITY is the same size both ways - the comparison table reports the two agreeing to a part in 10^13 - and the change in SPEED is not, because speed is the length of a vector sum. Worth drawing: same two arrows, two different angles between them.',
      },
      {
        claim:
          'The residual in the heliocentric case means the simulation is inaccurate.',
        response:
          'The twenty-first screen exists for this. It is a physical effect - an accelerating frame and a third body - and halving the timestep does not shrink it. Students who have done the binary-stars investigation will reach for a convergence check here, which is exactly the right instinct applied to the wrong problem, and is worth praising and then redirecting.',
      },
      {
        claim:
          'The unchanged relative speed only works because the spacecraft is so much lighter than the planet.',
        response:
          'The fourteenth screen, and the most sophisticated wrong answer in the investigation - it is wrong for a good reason and worth taking seriously. The relative motion of two bodies is a Kepler problem in one coordinate, and it returns the same relative speed at the same separation for any pair of masses at all. What the finite mass does change is that the planet recoils, so "the planet\u2019s frame" names two slightly different inertial frames. Ask what the left-hand column would do if the spacecraft were as heavy as the planet: nothing.',
      },
      {
        claim: 'Passing closer always gains more speed.',
        response:
          'True of every pass in the optional sweep, and not a rule - which is why the seventeenth screen asks it rather than telling them. Turning helps only until the relative velocity points along the planet\u2019s own motion; here that needs 131 degrees and the closest survivable pass manages 97, so the turnover is real and unreachable. Students who answer "the closest possible pass" have generalized correctly from their data and incorrectly from the physics, which is a useful thing to have done out loud.',
      },
    ],
    teachingNotes: [
      'Collect the third screen’s prediction as a show of hands and write the tally on the board. In most classes a clear majority chooses "in front".',
      'The fourth screen is the one to run at the front of the room. Nine seconds of wall clock, and the moment to press "Planet’s frame" is right after the readings are taken: the same encounter redrawn as a hyperbola about a stationary planet makes the left-hand column obvious.',
      'The sixth screen is the hinge of the investigation. If a class is going to stall anywhere it is here, and the productive move is to ask what the spacecraft’s speed is "really" - which has no answer, and is the point.',
      'The tennis-ball-and-train analogy at the seventh screen is exact, not a loose comparison. A ball thrown at 10 m/s at a train approaching at 20 leaves the train at 10 m/s in the train’s frame and 50 m/s in the station’s. It is worth doing on the board with numbers.',
      'The tenth screen catches almost everyone, including people who got everything before it right. Let them be wrong out loud before resolving it.',
      'The eighth screen runs for about a minute with nobody typing, which makes it the natural place to take the third screen\u2019s show of hands off the board and ask the room to commit again. Both results are kept, so nothing is lost by talking over it.',
      'The optional sweep at the fifteenth screen runs for about three minutes. If you use it, set it going and teach something else - it needs no attention while it runs, and the four optional screens are written so a group that skips them loses nothing later.',
      'The heliocentric half is quick - the encounter takes a few seconds - so if time is short it is the part to compress rather than cut. The residual and what it means are worth more than the flyby itself.',
      'For a class that has done Planets in Binary Stars: the fifteenth screen is a deliberate counterpoint. There, a discrepancy that changed with the timestep meant the run was not converged. Here, a discrepancy that does not change with the timestep means the model is approximate. Telling those two apart is the transferable skill.',
    ],
    discussion: [
      'Voyager 2 gained about 10 km/s at Jupiter. Jupiter lost equal momentum. Is there any measurement that could ever detect that?',
      'The Parker Solar Probe uses seven flybys of Venus on the leading side to lose speed and fall closer to the Sun. Why is losing speed hard, and why does it take seven?',
      'Every assist is capped at twice the approach speed. What does that imply about missions to the outer solar system, and about why they are so often routed past Jupiter?',
      'The investigation uses an Earth-mass spacecraft so the recoil is readable. Does using an unrealistic mass weaken the demonstration, and what would you have done instead?',
      'The heliocentric residual is a third of a per cent. If you were designing a real mission, would that be good enough, and what would you do about it?',
    ],
    extensions: [
      'The built-in sweep covers the gaining side. Run the same five magnitudes on the losing side by hand - -20, -30, -40, -60, -90 - and plot both branches on one axis. The two are not mirror images of each other, and the shape of the difference is the vector picture drawn out.',
      'Work out where the gain would peak for this geometry: the turn that lines the outgoing relative velocity up with the planet\u2019s motion, which is 131 degrees here. Invert tan(delta/2) = mu / (b v^2) for the impact parameter that produces it, then compute the periapsis at that value and compare it with the planet\u2019s radius. The answer is why the sweep stops where it does.',
      'Work out the tennis-ball-and-train problem on paper for the actual numbers on screen: 2.83 km/s for the planet, 4.34 for the approach, 58.6 degrees of turn. The answer should be the number in the panel.',
      'The retained comparison keeps two passes. Use the A/B experiment bench directly to record them as a time series instead, and chart speed against simulated time rather than as a before and an after.',
      'Look up the Voyager 2 Jupiter encounter parameters and compute the deflection with the formula this investigation uses. Jupiter’s GM is 1.267e17 m^3/s^2 and the closest approach was about 722,000 km.',
      'For a class with trigonometry: derive the ceiling. Show that the change in velocity has magnitude 2 v sin(delta/2), and that this is maximized at delta = 180 degrees.',
    ],
    modelNotes: `The encounter is a Newtonian three-body problem in a plane - two bodies in the
      isolated scenario - integrated with Velocity Verlet rather than the catalog's default
      symplectic Euler. The investigation asks students to believe that a speed is unchanged to a part
      in ten million, and first-order phase error is far too coarse to support that claim.
      \n\nThe spacecraft is placed on its encounter hyperbola from the orbital elements rather
      than pointed at the planet from a distance, so the impact parameter and the speed at
      infinity are exact inputs. A probe merely aimed at the planet arrives with a slightly
      different impact parameter and a noticeably different approach speed, and the comparison
      against the two-body prediction would then be measuring the setup rather than the physics.
      \n\nSpeeds relative to the planet are quoted at infinity, computed from the local speed and
      distance through vis-viva. At the gate the spacecraft is still traveling about 0.6 per
      cent faster than its asymptotic speed, which is ten times the accuracy the rest of the
      investigation works to; the alternative was to start the encounter absurdly far out and integrate
      empty space. Both legs are read at the same distance, so whatever the correction is worth,
      it is worth the same on each side.
      \n\nThe spacecraft is a millionth of the planet's mass, about 10^22 kg and some 10^19 times a real probe. This is the one
      deliberately unrealistic number in the investigation and it is called out at the closing screen.
      It is chosen so the planet's recoil is 4 mm/s - ten orders of magnitude above floating
      point noise, and therefore a number a student can read - rather than the real ratio, 10^-25
      (a recoil of 4x10^-22 m/s), which is true, unreadable, and would reduce the momentum ledger to an assertion. At a mass ratio of
      10^-6 the test-particle scattering formula still holds to far better than anything here is
      measured to.
      \n\nEverything is coplanar. Real flybys are aimed in three dimensions and the out-of-plane
      component is most of the design problem; nothing in this investigation can show that.
      \n\nIn the heliocentric scenario the planet's own velocity change is dominated by its
      orbital turning rather than by the spacecraft, which is why the momentum ledger is
      demonstrated in the isolated scenario and not there. The panel does not report a recoil
      with a star present, because the number would be almost entirely the planet going round a
      corner. The retained comparison and the sweep are hidden there for the same class of
      reason: their claim is that their arms differ in one input, and with a star present the
      planet's frame is accelerating too.
      \n\nBoth experiments run on the A/B bench, which rebuilds the world per arm through the
      scenario's own builder rather than nudging the spacecraft mid-flight, photographs the
      reader's world before the first build and restores it after the last. Every arm is
      measured by the same recorder as a hand-flown pass, at the same gate on both legs, so a
      number in a table and the same number in the panel mean the same thing. What the bench's
      own metrics would give - a speed averaged over a run - is deliberately not used: it is not
      a before and an after, and it would happily report a flyby that never completed. An arm
      whose spacecraft never came back out past the gate is reported as an incomplete encounter
      with no speeds at all, rather than as a flyby with small ones.
      \n\nThe sweep's five values are bounded below by the planet, not by taste. Periapsis falls
      with the impact parameter, and js/physics.js merges bodies whose centers come within the
      sum of their drawn radii, 2.4 units here. At b = 20 the spacecraft passes 7.6 units out;
      at b = 10 it would pass 2.1 units out and be swallowed. The impact parameter that would
      maximize the gain is about 10.3, whose periapsis is 2.26 units - inside the collision
      radius. So the turnover in gain against turn is real, is where the geometry says it is,
      and cannot be reached in this laboratory: the sweep shows the approach to it and the
      investigation says so rather than implying the curve rises for ever.`,
  },

  'binary-star-planets': {
    topic:
      'Orbital stability in binaries, and the difference between a physical result and a numerical one',
    difficulty:
      'Introductory, but the second half is a genuine numerical-methods investigation and works in a computational course as well as an astronomy one',
    placement:
      'A long investigation, 40 to 50 minutes, that needs a full lab period. It has no prerequisites beyond knowing that gravity holds orbits together, and it sits naturally after any investigation that has established Kepler orbits. In a computational physics or scientific-computing course it can be run for its second half alone: steps 13 to 20 are a self-contained convergence study that happens to be about planets.',
    overview: `Students run a controlled three-body system - two stars of stated mass on a stated
      orbit, plus one Earth-mass planet - and find the distance at which the planet stops
      surviving. They do it twice: once for a planet orbiting one star of the pair, once for a
      planet orbiting both. Both boundaries are compared against the published Holman & Wiegert
      (1999) fits, which the panel prints along with the assumptions behind them.
      \n\nThe second half is the part that makes this more than a stability investigation. At 0.25 binary
      separations the planet survives twenty binary periods at one timestep and is ejected at a
      quarter of that step, with energy conserved to under two parts in a million in both
      runs. Students meet the case, are caught by it, and are led to the rule that actually
      licenses a claim: an outcome counts when halving the step leaves it unchanged. Energy
      conservation is shown to be a screen that catches disasters and cannot certify a result.
      \n\nNothing in the investigation is ever called stable. Every finished run is reported as having
      "survived this integration" for a stated number of binary periods, and steps 27 and 28
      make that distinction do real work: two circumbinary configurations that the published fit
      calls unstable survive forty periods here, while being flung fourteen and twenty-five
      separations out and back.`,
    priorKnowledge: [
      'That gravity holds a planet in orbit, and that a closer or heavier body pulls harder',
      'Reading a number off a panel and comparing it with another number',
      'Substituting values into a polynomial - steps 11 and 25 ask for arithmetic, not algebra',
      'No numerical methods required. Timesteps, energy drift and convergence are all introduced from scratch in steps 13 to 20',
    ],
    keyConcepts: [
      {
        heading: 'The stable zone is much smaller than it looks',
        body: 'Students consistently guess that a planet can live anywhere inside the binary. For this pair the circumstellar boundary is at 0.177 separations - under a fifth - and the circumbinary one is at 3.6 separations, so a band more than three times the stars’ separation wide is excluded on both sides. The step 3 prediction is worth collecting as a show of hands.',
      },
      {
        heading: 'Two different geometries, two opposite rules',
        body: 'For a planet around one star the boundary is a ceiling: inside is safe. For a planet around both it is a floor: outside is safe. The reason is the same in both cases - a planet is safe where one gravitational source dominates and unsafe where it can resolve two - but the direction reverses, and students who learned the first rule apply it to the second.',
      },
      {
        heading: 'Two distinct ways to lose a planet',
        body: 'The circumstellar planet at 0.30 separations is thrown out by a single close pass with the companion. The circumbinary planet at 2.0 separations is driven out over several periods without ever coming within two separations of a star: resonant forcing, where the changing pull arrives at nearly the same orbital phase each time and the small kicks accumulate. The encounter counter separates the two mechanisms, and step 25 turns that into the question.',
      },
      {
        heading: 'A numerical failure is not an outcome',
        body: 'A badly resolved close approach hands the planet the wrong energy, after which it leaves or stays for reasons that have nothing to do with the binary. From the outside this is indistinguishable from physics. The panel refuses to name an outcome when the energy drift exceeds a tenth of a per cent, and says so rather than guessing.',
      },
      {
        heading: 'Convergence, not conservation, is the test',
        body: 'This is the investigation’s hardest idea and its most transferable. Energy conservation is necessary and nowhere near sufficient: energy is one number and a three-body encounter can be resolved badly in ways that do not disturb it. The only test that licenses an outcome is repeating the run at half the step and getting the same answer. Step 16 is where students meet a case that passes the energy screen at both steps and gives two different answers.',
      },
      {
        heading: '"Survived this integration" is not "stable"',
        body: 'Instability in these systems is often slow: eccentricity is pumped a little on each pass and a planet can circle quietly for hundreds of periods before leaving. Holman & Wiegert integrated for 10⁴ binary periods; this investigation integrates for 20 or 40. Steps 27 and 28 show two configurations the fit calls unstable surviving the run, with maximum excursions of 14 and 25 separations that make clear they are on their way out.',
      },
      {
        heading: 'An empirical fit is a fit',
        body: 'The Holman & Wiegert formulae are polynomial fits to where a transition mostly sat across a grid of integrations. They carry assumptions - massless planet, coplanar, prograde, initially circular - a validity range in mass ratio and eccentricity, and a coefficient uncertainty of about 0.02 separations. The paper itself reports islands of instability inside the boundary and of stability outside it. The panel declines to predict at all within the fit’s own uncertainty, which is worth pointing at.',
      },
    ],
    features: [
      {
        name: 'Binary Planet Lab and Circumbinary Planet Lab scenarios',
        text: 'Two scenarios built from closed-form orbital elements rather than from the world generator: identical stars in both, differing only in where the planet starts and how long the run is. Nothing is seeded because nothing is sampled, so two loads produce the same three bodies to the last bit and the experiment bench can restore a run by rebuilding it. The randomized "Binary Star System" scenario next to them in the gallery is not usable for this and step 2 says why.',
      },
      {
        name: 'Binary Planet Run panel',
        text: 'Set the planet’s starting radius, the number of binary periods and the integration step; read back the periods integrated, the energy drift, the step actually used, the encounter count, the closest approach to the perturbing star and the farthest excursion. Everything is measured on integration steps rather than frames, so a grazing pass that lasts three steps is not missed. Distances are reported in binary separations, which is the unit the published fit is written in.',
      },
      {
        name: '"Repeat at half the step"',
        text: 'One button, and it is the pedagogical core of the second half. It halves the integration step and rebuilds the identical starting state, so the two runs differ in exactly one thing. Steps 15 and 16 both depend on it.',
      },
      {
        name: 'The energy-drift screen',
        text: 'Past a tenth of a per cent the panel declines to report an outcome at all. The threshold was measured rather than chosen: across the configurations this investigation uses, every run that drifted more than that gave an outcome that changed when the step was halved. It is presented to students as a screen and not a certificate, which is the honest description.',
      },
      {
        name: 'The published boundary readout',
        text: 'The panel prints the Holman & Wiegert critical radius for whatever configuration was run, which side of it the planet started on, and the paper’s assumptions and validity range. Within 0.02 separations of the line - the fit’s own coefficient uncertainty - it declines to predict either way and says so.',
      },
      {
        name: 'Step size actually used',
        text: 'Not the step requested. The render loop sizes its substeps from the frame time, so a machine under load silently integrates coarser than the scenario asked for. In an investigation about whether a result is numerical, that could not be left unsaid; the panel reports the mean and the largest step the run was actually given.',
      },
      {
        name: 'The A/B experiment bench',
        text: 'Not required by the investigation, but the natural next tool: it will record two runs on the same simulated-time axis and difference them, which turns "0.15 survives and 0.30 does not" into a chart. Worth offering to students who finish early.',
      },
    ],
    misconceptions: [
      {
        claim: 'A planet can orbit anywhere inside the binary.',
        response:
          'The step 3 prediction, collected before anything is run. Most classes choose "roughly half" or more; the answer is under a fifth. The two runs at 0.15 and 0.30 settle it in about a minute of wall clock each.',
      },
      {
        claim: 'The companion matters because of its mass.',
        response:
          'Step 7. At 1.5 AU from a 1.0 solar-mass star the planet feels about eighteen times more pull from its own star than from a 0.5 solar-mass companion six AU away. Distance dominates, which is why the boundary is a distance.',
      },
      {
        claim: 'The rule for a circumbinary planet is the same rule.',
        response:
          'Step 22. Students who have internalized "close is safe" apply it outside the binary and predict that bringing the planet in is safe. The direction reverses because what makes a region safe is one source dominating, and outside the pair that means being far enough away to see them as one.',
      },
      {
        claim:
          'A planet leaves because something hits it or passes very close.',
        response:
          'The circumbinary run at 2.0 separations records zero close encounters and a closest approach of 0.22 separations, and the planet is gone in 3.4 periods. Resonant forcing does not need a close pass, and step 25 is where that becomes explicit.',
      },
      {
        claim: 'If energy is conserved, the run is right.',
        response:
          'This is the big one and the whole reason for steps 16 to 20. At 0.25 separations both the coarse and the fine run conserve energy to under two parts in a million and they disagree about whether the planet survives. Energy is one number; a three-body encounter can go wrong in ways that do not show up in it.',
      },
      {
        claim:
          'The finer timestep is more accurate, so the fine answer is the answer.',
        response:
          'The most interesting wrong answer in the investigation, and the one to draw out at step 18. It is more accurate, and that is not the same as converged: the next halving might move it again. What a changing answer establishes is that the answer is still moving. Students who make this error have understood the numerics and drawn the wrong conclusion, which is worth more class time than students who have not.',
      },
      {
        claim: 'A run that gives no answer is a failed run.',
        response:
          '"This configuration is not resolved at these steps" is a result, and a reportable one. Point at the 0.30 run, which agreed at every step tried, and ask what is different about it.',
      },
      {
        claim:
          'The published fit is the right answer and the simulation is wrong.',
        response:
          'Steps 27 and 28. Two configurations the fit excludes survive forty periods here, and neither the fit nor the simulation is wrong: the fit was calibrated at 10⁴ periods and this run is 40. The maximum-excursion figures - 14 and 25 separations - show the planets already being pumped out. Neither is a fit a wall: the paper reports islands of instability inside its own boundary.',
      },
      {
        claim: 'The planet hitting a star is a measured collision.',
        response:
          'The stars are drawn ten times life size so they are visible at all at a 10 AU separation, and js/physics.js collides on the drawn radius. A "collision" here means the planet came within about 0.06 AU - roughly thirteen solar radii - of a star’s center. A pass that close destroys a planet in reality too, so the outcome is not fiction, but the split between collided and ejected among the disrupted configurations is partly set by a drawing decision. The split between disrupted and survived is not: surviving configurations keep the planet seventy times that distance away.',
      },
    ],
    teachingNotes: [
      'Budget the time backwards from step 16. Steps 1 to 13 are a brisk stability investigation and can be done in twenty minutes; steps 14 to 20 are the part that is hard to teach anywhere else and need at least as long again.',
      'Take the step 3 prediction as a show of hands and write the tally on the board before anyone runs anything. Coming back to it after step 12 - when they have computed 0.177 - is the strongest moment in the first half.',
      'Each run is about half a minute of wall clock at the scenario’s own speed. Halving the step doubles it, so the third run at a timestep of 0.25 takes roughly two minutes. Warn students, and consider having different groups run different steps and pool the results rather than each doing all three.',
      'At step 15, the 0.50 configuration starts the planet almost on top of the companion star, which is why it fails so spectacularly. That is deliberate: it is the easiest possible demonstration of the energy screen, and it is not subtle. The subtle case is step 16.',
      'Step 16 is the one to run at the front of the room if you run anything yourself. Watching the encounter counter climb into the dozens while the drift readout sits at 0.0002% makes the point better than the text does.',
      'Step 18 has one instructive wrong answer - "ejected, since the finer step is always more accurate" - and it deserves discussion rather than correction. Ask what would have to be true for that reasoning to be safe. The answer is that you would have to already know the run had converged.',
      'Step 20 is a written answer and takes most of the remaining time. Its rubric has four parts and the fourth - offering no verdict - is the one to mark hardest. If time is short, set it as the exit ticket.',
      'The circumbinary half is faster than it looks because the two disruption cases resolve in three or four binary periods. Steps 21 to 28 fit in fifteen minutes if the first half has run long.',
      'Step 27 asks students to run configurations the fit says should fail, and they do not fail. Some students will assume they have made a mistake. Tell them in advance that this is the intended result and the question is why.',
      'Everything in steps 14 to 20 transfers to any N-body work. If any of your students go on to a computational project, this is the investigation they will use again, and it is worth saying so.',
    ],
    discussion: [
      'A run that gives different answers at different timesteps has told you something. What, exactly, and how would you write it in a paper?',
      'Holman & Wiegert integrated 10⁴ binary periods per configuration across a grid in mass ratio and eccentricity. What would that cost today, and what would you do with the result that a formula does not already give you?',
      'The formula in this investigation assumes a coplanar, prograde, initially circular, massless planet. Which of those four is most likely to be violated by a real system, and what would you do about it?',
      'Alpha Centauri A and B are 23.5 AU apart at e = 0.52. Work out the circumstellar boundary for that pair. What does the answer say about the prospects for a habitable-zone planet around either star?',
      'This investigation calls nothing stable. Is that excessive caution, or is "stable" a word that should not be used about a numerical result at all?',
      'Two thirds of Sun-like stars have companions, and the excluded band here is wide. What does that imply about how many planetary systems could exist, and does the exoplanet census bear it out?',
    ],
    extensions: [
      'Bisect the circumstellar boundary. Run 0.18, 0.20 and 0.22 at two timesteps each and see how narrow an interval can be established before the answers stop converging. The honest result is likely to be a wider interval than students expect.',
      'Change the binary eccentricity in the settings from 0.4 to 0.2 and recompute the fit. The boundary moves outward to 0.254 separations - run 0.20 and 0.30 again and see whether the simulation agrees.',
      'Take a real system - Alpha Centauri, or Kepler-16 - work out its critical radius from the appropriate formula, and compare with the actual or proposed planet. Kepler-16b at 0.7048 AU against a critical radius of about 0.65 AU is famously marginal.',
      'Use the A/B experiment bench to record 0.15 and 0.30 as two arms of one experiment and chart the distance to the primary against simulated time. The divergence is visible long before the ejection.',
      'For a computational course: reproduce the convergence study at 0.25 separations in a language of your choice, with your own integrator, and see whether the step at which the answer settles is the same. It should not be, and why not is the exercise.',
    ],
    modelNotes: `The three bodies are integrated as a Newtonian point-mass system in a plane, with
      Velocity Verlet rather than the catalog's default symplectic Euler. That choice is part of
      the investigation's subject matter: symplectic Euler's O(dt) phase error puts a spurious
      eccentricity on the planet within a few orbits, which a student would then read as the
      binary perturbing it. Verlet's error is O(dt²) and bounded, so a quiet run holds energy to
      about a part in a million and the drift readout rises only when something real is
      unresolved.
      \n\nThe two Holman & Wiegert fits are transcribed from the paper - equation (1) with Table 3
      for the circumstellar case, equation (3) with Table 7 for the circumbinary one - and are
      checked in the test suite against values published outside the fit: the familiar 0.27 and
      2.4 separations for an equal-mass circular binary, Alpha Centauri A's quoted stable zone of
      close to 3 AU, and Kepler-16b sitting just outside its critical radius of about 0.65 AU. A
      transcription error in a coefficient is invisible on a plot, so it is checked against
      systems rather than against itself.
      \n\nThe planet is one Earth mass, three parts in a million of the lighter star. Not zero,
      because a massless body drops out of the barycenter and out of the energy bookkeeping the
      diagnostics depend on, and small enough that the test-particle assumption behind the fit is
      not violated by the thing being measured. A Jupiter-mass planet in this lab would be outside
      what the fit describes.
      \n\nEverything is coplanar, and both the simulation and the fit are two-dimensional. This is
      the model's largest simplification and step 13 makes it explicit. A planet inclined out of
      the binary's plane can exchange inclination for eccentricity through the Kozai-Lidov
      mechanism, which destabilizes orbits that are safe in the plane; no part of this investigation
      can show that.
      \n\nThe stars are drawn ten times their main-sequence radii, because at a 10 AU separation a
      true solar radius is about a third of a pixel. js/physics.js collides on the drawn radius,
      so the exaggeration sets the collision threshold at roughly 0.06 AU. This is stated in the
      investigation's closing screen and in the panel's own wording, and it affects the split between
      recorded collisions and recorded ejections among the disrupted configurations. It does not
      affect the split between disrupted and survived: every surviving configuration in this
      investigation keeps the planet at least 400 simulation units from the perturbing star, about
      seventy times the threshold.
      \n\nOne further limit worth naming to a class that asks. The runs here are 20 and 40 binary
      periods. That is short enough that the investigation's own results and the published fit disagree
      in two places, which the investigation uses rather than hides - but it also means every "survived"
      in this investigation is a much weaker claim than the ones in the paper, and no claim at all about
      the real systems the paper's readers care about.`,
  },
  'design-the-schedule': {
    topic:
      'Observing design on the live instrument, and what a result has to carry',
    difficulty: 'Introductory, written for non-science majors',
    placement:
      'The hands-on companion to Can You Detect This Planet?, and best run immediately after it in the following lab period. That investigation makes the argument with an analytic planner in seconds; this one makes students do it for real on the live spectrograph, where a run takes minutes and cannot be rewound. It needs 35 to 40 minutes, most of which is observing time that a class can spend discussing predictions. It also works as a standalone experimental-design lab for any course that needs one, because everything it demonstrates is about the schedule rather than about exoplanets.',
    overview: `Students plan an eight-night radial-velocity run themselves in the live Radial
      Velocity panel, commit to a prediction, and then observe two schedules side by side
      against the same simulated star. The panel's Compare mode runs both arms over the same
      frames with the same eight observations, the same 24.673-day baseline, the same 8 m/s
      uncertainty and the same noise seed, so the only difference between the two recordings
      is when they looked. The regular arm's nights land 3.525 days apart against a 3.5247-day
      period, so every one of them falls at the same orbital phase and the run cannot establish
      that the velocity varies at all; the irregular arm of the same eight nights recovers the
      period.
      \n\nThe second half is about not over-reading that. Students change the noise seed to
      separate a property of the schedule from a property of the draw, lose the middle of the
      run to weather and watch the panel refuse to call the comparison controlled, type a list
      of dates by hand, and close on what a reported period needs beside it - the times, the
      seed, the uncertainty and the range searched - before anybody else can check it.`,
    priorKnowledge: [
      'That a planet makes its star move, and that radial velocity measures the part of that motion along the line of sight',
      'Reading a point with an error bar off a plot',
      'Strongly recommended: Can You Detect This Planet?, which makes the same argument analytically and in a fifth of the time',
      'No statistics beyond the idea that a measurement has an uncertainty. The window function is introduced in words as "what these times cannot tell apart"',
    ],
    keyConcepts: [
      {
        heading: 'A controlled comparison is a comparison of one thing',
        body: 'The two arms share the star, the frames, the observation count, the baseline, the stated uncertainty and the noise seed. Holding all of that fixed is what licenses attributing the difference in the answers to the times. The panel checks every one of those holds rather than assuming them, and says which ones broke; a class that has only ever met controls as a phrase in a methods section can see one being enforced.',
      },
      {
        heading: 'The spectral window',
        body: 'A property of the observation times alone, computable before any telescope is pointed anywhere. A peak near one says there is a frequency at which two entirely different signals produce identical measurements, so no amount of care in the fitting can separate them. The regular arm here has a window peak of essentially 1.0 and the irregular arm about 0.57, and that number - not the fitted period - is what a proposal should be argued from.',
      },
      {
        heading: 'A search range is part of a result',
        body: 'A period search returns the best period inside the range it was given, and a true period outside that range comes back as whichever end was nearest, with no error and no complaint. Two runs that both did that agree with each other perfectly and mean nothing. The panel prints the range for every comparison and flags a fit sitting on its own boundary rather than reporting it as a measurement.',
      },
      {
        heading: 'One draw is not a study',
        body: 'Each arm is a single noise realization. That the irregular schedule won here is a fact about this run; that irregular schedules are better is a claim about schedules, and one run of each cannot support it. The seed step exists so the distinction can be tested rather than asserted: the regular arm fails on every seed because its failure is geometric, while the irregular arm\u2019s period and especially its amplitude move from draw to draw.',
      },
      {
        heading: 'Phase coverage and amplitude bias',
        body: 'The winning arm here typically returns K near 100 m/s against a true 84, because eight points with a two-thirds phase hole overestimate an amplitude. This is worth naming out loud: recovering the right period is not the same as measuring the orbit, and the investigation deliberately does not tune the configuration to hide it.',
      },
    ],
    features: [
      {
        name: 'Schedule shapes in the Radial Velocity panel (steps 2-11)',
        text: 'The observing run can be given a shape - regular, irregular, clustered, or a typed list of times - an observation count, and weather gaps, instead of only a cadence. The note under the controls reports what the plan came out as, what fell inside a gap, and what it could not read, and prints a checksum over the epoch times so two recordings can be told apart.',
      },
      {
        name: 'Compare mode (steps 4-11)',
        text: 'A second schedule observing the same star over the same frames as the first, with the noise on the nth observation drawn identically in both arms. Both arms are searched over one range derived from what they share, and the report states what was held equal, what was not, whether the two periods differ by more than the baseline can resolve, and whether a difference lands on one of the schedules\u2019 own window peaks.',
      },
      {
        name: 'Seeded noise',
        text: 'The scatter comes from a generator dedicated to observing, seeded by name and keyed by epoch index, so removing an epoch to a gap does not redraw the scatter on the ones that remain. Two students with the same seed get identical measurements and can compare answers.',
      },
      {
        name: 'CSV export',
        text: 'Export data \u2192 Radial velocity measurements. Every row carries the schedule kind, the schedule checksum, the planned epoch count and the gaps alongside the cadence, baseline, uncertainty and seed, which is what makes a result somebody else can check rather than only read.',
      },
      {
        name: 'Exoplanet Characterization Lab scenario (steps 1-11)',
        text: 'HD 209458 with the star free to move: P = 3.5247 d, K = 84 m/s, the same system the other radial-velocity investigations use. One orbit is about thirteen seconds of wall clock at normal speed, so the 24.673-day run is a few minutes unless the simulation speed is raised.',
      },
    ],
    misconceptions: [
      {
        claim: 'A cadence that matches the period is the ideal cadence.',
        response:
          'It is the worst one available. Matching the period returns the star to the same phase at every visit, so the run sees a nearly constant velocity. Collect the step 3 prediction before revealing this; the first option is chosen by a substantial fraction of most classes.',
      },
      {
        claim: 'This experiment shows that irregular sampling is better.',
        response:
          'It shows what happened on one draw of one pair of schedules against one period. Step 8 is where a class can actually test the generalization, and the honest finding is asymmetric: the comb fails on every seed for a geometric reason, while the irregular arm gets lucky to varying degrees.',
      },
      {
        claim: 'The period the panel reports is the period of the planet.',
        response:
          'It is the best fit inside a stated range. Change the range and the number changes; put the true period outside it and the fit returns a boundary. The panel prints the range with every comparison and flags a fit on the edge, and step 12 is built on that.',
      },
      {
        claim: 'Losing nights to weather just means slightly less data.',
        response:
          'It means fewer observations in the same baseline, a hole in the phase coverage, and - if the two arms lose different numbers of nights - a comparison that is no longer about scheduling at all. The panel says so rather than quietly reporting a shorter run.',
      },
      {
        claim: 'Recovering the right period means the orbit has been measured.',
        response:
          'The winning arm here typically returns an amplitude around 100 m/s against a true 84, from eight points that missed two-thirds of the cycle. The period can be right while the amplitude is badly biased, and the coverage number in the report is what says so.',
      },
    ],
    teachingNotes: [
      'The observing at step 4 takes a few minutes of wall clock. Raise the simulation speed rather than shortening the baseline - but watch for the panel\u2019s warning that frames are too far apart for the schedule, which means measurements are being read across the curve instead of on it, and is a real defect in the data rather than a cosmetic complaint.',
      'Collect the step 3 prediction as a show of hands before anybody runs anything. The investigation\u2019s whole structure depends on the prediction existing before the result does, and the reading step declares the prediction as a prerequisite so an activity cannot include one without the other.',
      'Numbers will differ slightly between machines: the frames land differently at different simulation speeds, so the fitted values move. The story does not - the comb sees a nearly constant velocity on every machine and every seed.',
      'Step 11 is the one to let run long if there is time. Students who know the period can design a list of times that beats both built-in shapes, which is the most useful thing in the investigation and the closest to what a real second season of observing does.',
      'If a class is short of time, steps 9 and 10 can be dropped without breaking anything later; steps 12 and 13 cannot, because they are where the result becomes reportable.',
    ],
    discussion: [
      'The window function can be computed before any observing happens. What would you have to know about a target to design a schedule for it, and what do you do when you do not know the period you are looking for?',
      'The regular schedule failed for a reason that has nothing to do with luck, and the irregular one succeeded partly by luck. Which of those two statements could you have made before running anything, and which needed the run?',
      'Ground-based observers cannot observe in daylight, which forces a cadence near a whole number of days. Which planets does that make hardest to find, and what did observers do about it?',
      'You are asked to referee a paper reporting a 3.5-day period from eight measurements. What do you ask the authors for?',
    ],
    extensions: [
      'Have each student run the comparison with a different seed and pool the results on a board. The distribution of the irregular arm\u2019s recovered period and amplitude is the beginning of an error analysis that no single run could produce.',
      'Export both arms and fit them in Python or a spreadsheet, using the schedule checksum in the file to keep the two recordings straight. A class that has done any curve fitting can reproduce the panel\u2019s numbers and then try a range that excludes the true period, to see a boundary reported as a result.',
      'Design a schedule for a planet whose period is not known in advance - the real problem. Give students a range of plausible periods and ask for eight times that would distinguish them, then test the design against the simulation.',
    ],
    modelNotes: `The star and planet are integrated by the simulation, not modeled analytically, so the
      velocities are whatever the dynamics produce. The observing layer keeps only the measurements a
      stated schedule would have produced: each epoch is interpolated between the render frames either
      side of it and carries a Gaussian uncertainty drawn from a generator seeded by name and keyed by
      the epoch\u2019s index in the ungapped plan, so removing an epoch does not redraw the others.
      Both arms of a comparison observe the same frames, which is why the noise is a shared draw rather
      than two independent ones. The period search is the same weighted circular fit the analysis
      workspace uses, run over one range for both arms; the reported window function is computed from
      the times alone and uses no velocities at all.`,
  },
  'detect-this-planet': {
    topic: 'Observational design and the limits of a measurement',
    difficulty: 'Introductory, written for non-science majors',
    placement:
      'A short investigation, 15 to 20 minutes, meant to sit immediately after Finding Planets by Their Tug, which is where students learn to read a radial-velocity curve. It works as a standalone lab-period opener and as the bridge from "here is a signal, what does it mean" to "here is a telescope allocation, what will you get". It is also the only exoplanet investigation that is about the observer rather than the system, so it doubles as an introduction to experimental design in any course that needs one.',
    overview: `Students plan two radial-velocity observing runs of the same star, with the same
      instrument and the same twelve measurements, and find that one of them detects a hot
      Jupiter unambiguously while the other - eleven times the baseline, not one measurement
      fewer - returns a result nobody could publish either way. The planet is identical in both.
      What differs is the cadence: Schedule B samples every 3.52 days against a 3.5247-day
      period, so every measurement lands at the same orbital phase.
      \n\nThe investigation then separates the three things a run can get wrong - cadence, baseline and
      precision - by holding two fixed and moving the third, and closes on two questions about
      what the evidence supports: what a marginal chi-square excess actually licenses you to
      say, and what a completely flat dataset does and does not rule out. It deliberately never
      offers a detection verdict; the readouts report scatter against a constant-velocity model
      and say in as many words that this is not the same as finding a planet.`,
    priorKnowledge: [
      'That a planet makes its star move, and that radial velocity measures the part of that motion along the line of sight',
      'Reading a point with an error bar off a plot',
      'Helpful but not required: Finding Planets by Their Tug, for the shape of a radial-velocity curve and the meaning of K',
      'No statistics beyond the idea that a measurement has an uncertainty. Chi-square is introduced in words at step 5 as "how surprising is this much scatter if nothing was changing"',
    ],
    keyConcepts: [
      {
        heading: 'A schedule is part of the experiment',
        body: 'When measurements are taken is a decision, made before any data exist, and it constrains the conclusions as firmly as the instrument does. Students routinely believe that data quality is a property of the instrument and quantity a property of effort; a schedule is neither, and it can make both irrelevant.',
      },
      {
        heading: 'Cadence, baseline and precision are independent',
        body: 'Baseline sets the longest period that could be seen at all. Cadence sets which phases of a given period get looked at, and can destroy a signal at any baseline. Precision sets how small a signal survives the noise. A run can be ruined by any one of the three while the other two are excellent, and the investigation demonstrates each failure separately.',
      },
      {
        heading: 'Aliasing',
        body: 'A cadence close to the period - or to a simple fraction or multiple of it - returns the star to nearly the same phase at every visit. The signal is fully present and completely unsampled. The classic real-world case is a one-day cadence forced by the rotation of the Earth acting on a planet with a period near a whole number of days.',
      },
      {
        heading: 'Phase coverage',
        body: 'The fraction of the orbital cycle a schedule actually visited. It is the statistic that separates the two runs here, and it is the one students are least likely to think of on their own, because it cannot be read off a time series - only off a folded one.',
      },
      {
        heading: 'What excess scatter licenses',
        body: 'A chi-square excess over the measurement errors says the velocity is not constant. It does not identify a planet, a period or a mass, and it does not exclude a companion star, stellar activity, spots, pulsation, or an underestimated error bar. Turning variability into a planet requires a repeating period and the elimination of the alternatives.',
      },
      {
        heading:
          'A nondetection is a statement about a region, not about a star',
        body: 'A flat dataset excludes planets above a mass that depends on period, inclination and the schedule itself. It never excludes "a planet". Published radial-velocity nondetections are always presented as sensitivity curves for this reason.',
      },
    ],
    features: [
      {
        name: 'survey-schedule instrument (steps 3-11)',
        text: 'An analytic planner: it computes the radial-velocity curve for a chosen planet mass, samples it on a chosen cadence, adds Gaussian noise from a seeded generator, and reports phase coverage, scatter and chi-square against a constant velocity. Analytic rather than integrated so a student can compare two schedules in seconds; the four presets are the four cases the investigation uses.',
      },
      {
        name: 'Ideal-signal overlay',
        text: 'The dashed curve on both panels is the noiseless signal, drawn to teach and labeled as such on the plot itself. It has no counterpart in a real observing run and the investigation says so at step 3. It can be switched off in the live panel, which is worth doing with a class.',
      },
      {
        name: 'Synthetic observing run (step 12)',
        text: 'An opt-in mode in the live Radial Velocity panel. It keeps only the measurements a stated cadence and baseline would have produced, each with a Gaussian uncertainty, and records nothing between them. Measurements are scheduled in simulated days and read by interpolating between render frames, so the result does not depend on the frame rate; a run whose frames are too coarse for its cadence says so rather than reporting flattened extremes.',
      },
      {
        name: 'Seeded noise',
        text: 'The scatter comes from a generator dedicated to observing, seeded by name. Two students with the same seed get identical measurements and can compare answers; the world’s own random number stream and the dynamics are untouched, so observing a star does not change it.',
      },
      {
        name: 'CSV export (step 13)',
        text: 'Export data → Radial velocity measurements. One row per measurement - time, velocity, uncertainty, target and the full observing configuration - and nothing between them, so the gaps in the file are the gaps in the run. Suitable for a follow-up fitting exercise in Python or a spreadsheet.',
      },
      {
        name: 'Exoplanet Characterization Lab scenario (steps 1, 12)',
        text: 'HD 209458 with the star free to move, the same scenario the other radial-velocity investigation uses. One orbit takes about thirteen seconds of wall clock, so Schedule A completes live in about that time.',
      },
    ],
    misconceptions: [
      {
        claim:
          'More data is always better, so a longer run beats a shorter one.',
        response:
          'Schedule B is the counterexample and it is the point of the investigation. Collect the step 6 prediction before revealing it - in most classes a clear majority chooses the longer baseline.',
      },
      {
        claim:
          'The number of measurements is what determines whether you find a planet.',
        response:
          'Both schedules take exactly twelve. Say the number out loud when the second one fails; students often do not notice that it was held fixed.',
      },
      {
        claim:
          'If the signal is bigger than the error bars, that is a detection.',
        response:
          'Step 11, option four. An amplitude-to-noise ratio ignores the number of points, their distribution in phase, and the number of periods implicitly searched. The instrument never prints such a ratio, deliberately.',
      },
      {
        claim: 'A flat result means there is no planet.',
        response:
          'Step 14. A flat result excludes a region of the mass-period-inclination space that depends on the schedule. Students who write "there is no planet" should be asked what period they are ruling it out at.',
      },
      {
        claim: 'The dashed curve is the data.',
        response:
          'It is labeled on the plot and called out at step 3, and it is still worth switching off in the live panel with a class watching. What remains is what an observer actually has.',
      },
      {
        claim: 'Aliasing is a defect of the instrument or of the simulation.',
        response:
          'It is a property of the sampling, and it applies identically to a perfect instrument. Setting the uncertainty to zero on Schedule B is the demonstration: the points still pile up in two phase bins.',
      },
    ],
    teachingNotes: [
      'Take the step 2 prediction as a show of hands before anyone opens the instrument, and write the tally on the board. Coming back to it after step 8 is the strongest moment in the investigation.',
      'The chi-square readout is introduced in words, not symbols: "how surprising is this much scatter if the velocity never changed". Classes without statistics can work entirely from phase coverage and the comparison of scatter against the error bar, and the numbers still separate cleanly.',
      'Step 5 is the question students most often get wrong for a good reason: they know there is a planet because the investigation told them. Ask what they would have concluded from the twelve numbers alone.',
      'On Schedule B, have someone set the uncertainty to zero. The measurements become perfect and the run still fails, which decouples "noisy" from "uninformative" better than any explanation.',
      'The seed field is worth using deliberately: give different groups different seeds on Schedule B and collect their chi-square values. The spread across groups is itself the argument against reading too much into a single marginal result.',
      'Step 14 is a written answer and takes most of the time in a 20-minute run. If time is short it can be set as the exit ticket instead.',
      'Step 5 has one instructive wrong answer: choosing "a planet orbits this star" rather than "the velocity is not constant". It is the exact overreach the step tests for, and students make it because the investigation has already told them there is a planet. Ask what they would have concluded from the twelve numbers alone.',
      'Step 9 is the arithmetic: 3.52 / 3.5247 = 0.9987 orbits, accepted within 0.06. A student answering near 0.28 has divided the wrong way round.',
      'Step 11 is the hardest question in the investigation and the one most worth reading aloud. The fourth option - "the amplitude is twice the noise, so the detection is significant" - attracts students who have correctly seen the excess and incorrectly turned it into a significance. Both it and the first option deserve a sentence.',
      'Step 14 answers that say "there is no planet" should be handed back with the question "at what period, and above what mass?". Answers that say "we learned nothing" should be told that a nondetection with a stated sensitivity is publishable, and is how upper limits appear in the literature.',
      'If the class has done Finding Planets by Their Tug, connect step 9 back to the period they measured there: the planet was easy to find because the observing was continuous, which no real program is.',
    ],
    discussion: [
      'Schedule B produced an honest paper reporting nothing conclusive. Was that a mistake, given that the planet was there? What would have had to be different for it not to be?',
      'Telescope time is awarded by committee, months ahead, on the basis of a written plan. What should a committee ask about a proposed cadence?',
      'The first exoplanet surveys found overwhelmingly hot Jupiters on short periods. How much of that is about planetary systems and how much is about schedules?',
      'If you had a thirteenth night to add to Schedule B, when would you use it, and what would you be able to say afterwards that you cannot say now?',
      'Every measurement in this investigation has the same uncertainty. Real ones do not - weather, airmass and exposure time all vary. Does a run with mixed precision help or hurt?',
    ],
    extensions: [
      'Export a Schedule A run and a Schedule B run and hand both files to students without saying which is which. Ask them to decide, from the data alone, whether the star has a planet.',
      'Have students design a twelve-night schedule that would detect a planet with a period near 1.0 days, and explain why an observer at a single site cannot simply observe nightly.',
      'Look up a published radial-velocity nondetection and find its sensitivity curve: the plot of the smallest planet mass excluded as a function of period. Ask which part of that curve is set by the baseline and which by the cadence.',
      'Set the uncertainty to zero and find, by hand, the shortest baseline that still gives full phase coverage for the 3.5247-day planet. Then ask how the answer would change if the period were unknown.',
    ],
    modelNotes: `The star and planet are integrated as a Newtonian two-body system in a plane, and the
      radial velocity the live panel reports is the projection of the star's actual simulated
      velocity onto the line of sight, relative to the system barycenter. The survey-schedule
      instrument at steps 3 to 11 is analytic rather than integrated: it evaluates a circular
      single-planet velocity curve from js/exoplanetObservables.js, which is exact for the
      near-circular orbit of HD 209458 b and would not be for an eccentric one. Real
      radial-velocity curves of eccentric planets are not sinusoids, and the phase-coverage
      argument the investigation makes is unchanged by that but the shape of the curve is not.
      \n\nThe noise is Gaussian, identically distributed, and independent between measurements.
      Real radial-velocity errors are none of the three: they include correlated systematics from
      the instrument and the atmosphere, and stellar jitter from spots and granulation that is
      correlated on the star's rotation period and is often the dominant term for an active star.
      The investigation names underestimated error bars at step 11 as the leading alternative explanation
      for a marginal excess, which is the honest version of this simplification, but a class that
      goes on to real data should be told that jitter is why a 1 m/s spectrograph does not deliver
      1 m/s planet sensitivity.
      \n\nThe schedule itself is idealized in the other direction: measurements arrive exactly on
      time, with no weather, no target visibility window and no lost nights. That makes the two
      schedules cleanly comparable and understates how much worse a real cadence is. Nothing in
      the model prevents a measurement from being scheduled while the target would be below the
      horizon, because the simulation has no horizon.
      \n\nOne numerical caveat is surfaced in the interface rather than hidden here: measurements
      are read by interpolating the simulated velocity between render frames, and at high
      simulation speeds consecutive frames can be an appreciable fraction of an orbit apart. The
      panel detects this and says so, because a straight line drawn across a quarter of a cycle
      flattens the extremes. At the default speed the frames are far finer than the cadence and
      the interpolation is exact to well under a meter per second.

      The folded panel is folded on the true period, which a real survey does not know. It is an
      explanatory diagram and not part of the detection procedure, and the investigation says so on the
      screen where it first appears; finding the period is itself most of the work in practice.

      The star on the canvas is in genuine barycentric motion, and the live readout gives its
      phase and the velocity a spectrograph would report at that instant. That is the link
      between the planner, which works in days since the run began, and the orbit, which is a
      place the star is in - without it a student can read a coverage figure without ever
      seeing that a phase is somewhere the star has been.`,
    // Keyed to the steps where a student is looking at something: the three
    // explore screens, the two measure screens and the live run. Guidance on
    // the graded questions is in teachingNotes, because an expectation on a
    // pure-question screen is a mistake the tests catch.
  },

  'keplers-laws': {
    topic: 'Orbital motion',
    difficulty: 'Introductory',
    placement:
      'During the gravity and orbits unit, after students have met the idea of an orbit but before or instead of a lecture derivation of the three laws.',
    overview: `Students recover all three of Kepler's laws by measuring them, in the order Kepler
      found them. They read the shape of an ellipse off a slider, watch equal areas sweep out and
      then time the speeds that make them equal, tabulate four planets and plot the result, and
      finish by using Newton's version of the third law to weigh a star forty light years away.
      The pedagogical aim is that the laws arrive as conclusions from data the student produced,
      not as three statements to memorize. The final section matters more than it looks: it is
      where "Kepler's third law" stops being a curiosity about the Solar System and becomes the
      instrument astronomers actually weigh things with.`,
    priorKnowledge: [
      'That planets orbit the Sun and moons orbit planets',
      'Reading values off a graph, and plotting a point',
      'Squaring and cubing a number on a calculator',
      'No calculus, and no trigonometry beyond the idea of an angle',
    ],
    keyConcepts: [
      {
        heading: 'The first law is about a shape',
        body: `An ellipse is the set of points whose distances to two fixed foci sum to a constant.
          The semi-major axis a is half the long diameter; the eccentricity e places the foci at a
          distance a·e either side of the center. The star sits at one focus and the other focus is
          empty. Worth stressing: Solar System orbits are nearly circular (Earth e = 0.017), so the
          textbook picture of a squashed ellipse is a teaching exaggeration.`,
      },
      {
        heading: 'The second law is angular momentum',
        body: `Equal areas in equal times is conservation of angular momentum in disguise. Gravity
          is a central force, acting along the line joining the two bodies, so it exerts no torque
          about the star and L = m·v·r·sin(θ) cannot change. When r falls, v must rise. This is the
          single most useful reframing in the investigation, and it is what step 12 asks for in writing.`,
      },
      {
        heading: 'The third law, and what Newton added',
        body: `Kepler found P² ∝ a³ empirically. Newton showed the constant is not universal:
          P² = 4π²a³ / G(M + m). In years, AU and solar masses that reduces to a³ = P²(M + m), so
          for the Solar System the constant is 1 only because the Sun is one solar mass. Around
          TRAPPIST-1 it is not 1, and that is precisely what makes the relation a way to measure
          mass rather than a coincidence.`,
      },
    ],
    features: [
      {
        name: 'Eccentricity slider (step 5)',
        text: 'Drags the foci apart while holding a fixed. Students who move it to 0.9 and back understand the first law faster than any diagram achieves.',
      },
      {
        name: 'Equal-area wedges (step 10)',
        text: 'A slice-count slider redraws the sweep with more or fewer wedges. The point is that the areas stay equal however finely you slice.',
      },
      {
        name: '"Use selected object" (steps 7, 14)',
        text: 'Clicking a body then pressing the import button fills a measurement row from the live simulation. This is the fastest place for a class to get stuck: students often do not notice they must select the object first.',
      },
      {
        name: 'Automatic plot (steps 14–15)',
        text: 'Points land on the graph as rows are filled. The log-log toggle turns the power law into a straight line, which is the moment the third law becomes visible.',
      },
      {
        name: 'Derived fields',
        text: 'Any field marked "worked out for you" is computed from the others. Students cannot lose the astronomy to an arithmetic slip, and the validator gets a number it can trust.',
      },
    ],
    misconceptions: [
      {
        claim: 'Planets move at a constant speed around their orbits.',
        response:
          'Steps 8–11 exist to break this. Have students commit to the prediction at step 8 before running step 9; the measured speed ratio at step 11 then settles it with their own numbers.',
      },
      {
        claim: 'The Sun sits at the center of the ellipse.',
        response:
          'It sits at a focus. On a near-circular orbit the two are almost the same point, which is exactly why this survives so long. The slider at step 5 separates them visibly.',
      },
      {
        claim: 'Something is at the other focus.',
        response:
          'Nothing is. Step 6 asks this directly. The empty focus is a geometric consequence of an inverse-square force, not a place.',
      },
      {
        claim: 'Orbits are strongly elliptical, as textbook figures show.',
        response:
          'Most are nearly circular. Give students Earth’s e = 0.017 and let them set the slider there.',
      },
      {
        claim: 'Kepler’s third law constant is the same everywhere.',
        response:
          'It depends on the mass being orbited, which is the whole content of steps 17–22. A class that misses this cannot use the law to weigh anything.',
      },
    ],
    teachingNotes: [
      'Steps 1–6 move quickly. If time is short this is the section to compress, not the third-law section.',
      'Step 7 is the first import. Demonstrate the click-then-import gesture once for the whole room; it saves ten minutes of individual questions.',
      'Step 12 is the only written answer in the investigation and the one worth grading by hand. Look for "angular momentum is conserved because gravity exerts no torque", not merely "it speeds up because it is closer".',
      'Step 14 accepts up to eight planets but two are enough for the plot and three make the trend convincing. Students who fill all eight will spend fifteen minutes on one screen.',
      'Step 15 shows the intermediate powers. If a student’s P²/a³ is not near 1, the usual cause is a period read in days rather than years.',
      'Step 20 is the payoff. Give the class a moment on it: they have just measured the mass of a star from two numbers, and most will not notice unless it is pointed out.',
    ],
    discussion: [
      'Kepler had Tycho’s data for years before he abandoned circles. What would it take for you to give up an assumption that had worked for two thousand years?',
      'The second focus of an orbit is empty. Does it mean anything physically, or is it purely geometry?',
      'Newton’s version needs the total mass M + m. When is it safe to ignore the planet’s mass, and when is it not?',
      'You weighed TRAPPIST-1 from one planet. What would you need to measure to weigh a star with no planets at all?',
    ],
    extensions: [
      'Have students look up a real transiting planet, find its period and semi-major axis, and weigh its host the same way. Comparing with the published stellar mass is a genuine check.',
      'Ask why the equal-area result implies angular momentum conservation, and where the sin(θ) in L = m·v·r·sin(θ) goes at periapsis and apoapsis.',
      'For students with calculus: derive P² = 4π²a³/GM for a circular orbit by setting gravity equal to the centripetal requirement.',
    ],
    modelNotes: `This investigation uses the Newtonian N-body model directly, and it is the right tool
      for it: the concepts being measured are exactly the ones Newtonian gravity describes. The
      simulation is two-dimensional, so every orbit here is coplanar and inclination never enters.
      Perturbations between planets are present when mutual gravity is on but are far too small over
      an investigation to affect any measurement. Precession from general relativity is not modeled and is
      not needed at this level.`,
  },

  'transit-photometry': {
    topic: 'Exoplanets',
    difficulty: 'Introductory, longest of the set',
    placement:
      'In the exoplanets unit, after stars and stellar radii have been introduced. Works well as a two-session lab.',
    overview: `The full working chain of the transit method, on the first exoplanet ever caught
      crossing its star. Students measure a depth and turn it into a radius, discover that the naive
      answer is too large and correct it for limb darkening, time two transits to get a period and
      then an orbit, read a transmission spectrum, and finish by finding an unresolved companion
      star that had been making the planet look smaller than it is. That last section is the one
      instructors should not skip: it is real observational practice, it is the author’s own
      research area, and it teaches that a measurement is only as good as your knowledge of what
      else is in the aperture.`,
    priorKnowledge: [
      'That stars are distant suns and planets orbit them',
      'Area of a circle, and taking a square root',
      'Reading a graph of one quantity against another',
      'Helpful but not required: the idea of a stellar radius in solar units',
    ],
    keyConcepts: [
      {
        heading: 'Depth is an area ratio',
        body: `A planet blocks the fraction of the stellar disk it covers, so depth = (R_p/R_★)²
          and R_p/R_★ = √depth. Note what this does *not* involve: mass. Depth alone cannot tell
          you whether the object is a gas giant or a brown dwarf.`,
      },
      {
        heading: 'Limb darkening',
        body: `A star is brighter at the center of its disk than at the limb, because looking at
          the center you see deeper and hotter layers. A planet crossing the middle therefore blocks
          more than its share of the light and the dip is deeper than the area ratio alone predicts.
          Taking √depth without correcting overestimates the planet by several percent.`,
      },
      {
        heading: 'Transit probability',
        body: `A transit is only visible from directions within roughly R_★/a of the orbital plane,
          so the geometric probability is about R_★/a. For the Earth around the Sun that is about
          1 in 215. Transit surveys are therefore heavily biased toward short-period planets, which
          is the substance of the written answer at step 15.`,
      },
      {
        heading: 'Transmission spectroscopy',
        body: `An atmosphere is opaque at some wavelengths and transparent at others, so the planet
          presents a larger silhouette in an absorption band. Measuring depth as a function of color
          gives the composition. The effect is tiny, of order one part in ten thousand of the stellar
          flux, which is worth stating so students appreciate the instrumentation.`,
      },
      {
        heading: 'Dilution by an unresolved companion',
        body: `If a second star falls inside the photometric aperture, its light fills in the dip and
          the measured depth is shallower by a factor 1/(1 + f), where f is the companion’s flux
          ratio. The recovered radius is then too small by √(1 + f). Correcting this is why
          high-resolution imaging surveys of planet hosts exist.`,
      },
    ],
    features: [
      {
        name: 'Light curve panel',
        text: 'Opens automatically on the steps that need it. It records continuously and detects complete transits on its own; students do not have to catch one by hand.',
      },
      {
        name: 'Observer handle',
        text: 'Dragged on the simulation, or set with the angle slider. Because the simulation is two-dimensional every orbit is edge-on, so the angle changes which side you watch from, not whether a transit happens. Step 13 handles inclination in a dedicated panel instead.',
      },
      {
        name: 'Instrument panels',
        text: 'Five: depth–size, geometry, spectrum, dilution and resolve. The last two are ports of the author’s own research tools.',
      },
      {
        name: '"Use the measurement" buttons',
        text: 'Copy the detected depth, baseline and transit times straight into the measurement fields. Timing a fast transit by hand is not how the measurement is really made either.',
      },
    ],
    misconceptions: [
      {
        claim: 'A deeper transit means a more massive planet.',
        response:
          'Depth gives radius, not mass. A puffy hot Jupiter and a dense brown dwarf of forty times the mass can produce the same dip. Mass needs radial velocities.',
      },
      {
        claim: 'We see the planet in a transit.',
        response:
          'We see a change in the total light of the star. The planet is never resolved; everything is inferred from a number that drops by a percent.',
      },
      {
        claim:
          'Most stars must have transiting planets, since we have found so many.',
        response:
          'Only a small geometric fraction transit. Surveys observe hundreds of thousands of stars to find thousands of planets, and step 14 gets students to that number themselves.',
      },
      {
        claim: 'The bottom of a transit is flat.',
        response:
          'It is curved, because of limb darkening. Step 12 asks students to read the floor, and the curvature is the evidence that the star is not a uniform disk.',
      },
      {
        claim: 'A dip in brightness means a planet.',
        response:
          'Eclipsing binaries, background blends and stellar activity all produce dips. Steps 23–28 exist because a real survey spends much of its effort ruling these out.',
      },
    ],
    teachingNotes: [
      'This is the longest investigation in the library. Splitting at step 15 gives two clean sessions of roughly equal length.',
      'Step 8 needs a complete transit in the recording before the copy button has anything to offer. If a student presses it too early, tell them to let the simulation run one more dip.',
      'Step 10 is where students see that their first answer was wrong and why. Do not let them skip past it: "my first measurement was biased and here is the correction" is the most transferable thing in the investigation.',
      'Step 15 is a written answer and the best assessment item in the investigation. Two distinct biases are wanted, geometric and detection.',
      'Step 17 depends on the transit counter. Students who lose count should use the transit number the panel reports rather than counting dips by eye.',
      'Steps 24–26 change scenario to the blended binary. If a student’s numbers suddenly stop matching, check they have not stepped backward into the unblended system.',
    ],
    discussion: [
      'The transit method finds planets that happen to be lined up with us. What does the population of known planets look like as a result, and how would you correct for it?',
      'You measured a radius but not a mass. What else would you need to know whether this planet is rock or gas?',
      'A dip could be a planet, a small star or a background eclipsing binary. What observation would you make to tell them apart?',
      'Why is a transit around a small, cool star easier to detect than the same planet around a Sun-like star?',
    ],
    extensions: [
      'Pull a real light curve from the NASA Exoplanet Archive or a TESS quick-look product and measure a depth from it. The workflow is identical.',
      'Have students estimate how many stars a survey must watch to find one Earth analogue, using their transit-probability answer from step 14.',
      'Ask advanced students to derive the transit duration for a central transit and compare it with the durations the panel reports.',
    ],
    modelNotes: `Orbits are Newtonian and two-dimensional, which for a transit investigation is a feature
      rather than a limitation: every orbit is edge-on and every planet transits, so the light curve
      is always available. Inclination is therefore handled in a dedicated geometry panel rather than
      by the simulation. The light curve itself is an analytic model, not a radiative-transfer
      calculation: it uses a quadratic limb-darkening law with fixed coefficients, and treats the
      planet as an opaque disk. The transmission spectrum is illustrative. See ${MODEL_PAGE} for the
      full description.`,
  },

  'orbital-energy': {
    topic: 'Gravity and orbital energy',
    difficulty: 'Introductory, no calculus',
    placement:
      'After gravity has been introduced and before or alongside the discussion of escape velocity. Pairs naturally with a lecture on energy conservation.',
    overview: `Students fire a projectile from a tower at increasing speeds and find, by experiment,
      the line between coming back and leaving forever. The investigation then reframes what they found:
      it was never really about speed, it was about the sign of the total energy. The last third
      applies this to a real object, the interstellar visitor 1I/'Oumuamua, and asks students to
      decide from its measured energy whether it will return. The design deliberately delays the
      formula until after the experiment, and the escape-speed misconception at step 14 is the
      single most valuable screen in the investigation.`,
    priorKnowledge: [
      'That gravity pulls, and weakens with distance',
      'The idea of kinetic and potential energy, at least qualitatively',
      'Positive and negative numbers, and what a sign means',
      'No calculus required',
    ],
    keyConcepts: [
      {
        heading: 'Total energy decides everything',
        body: `E = ½mv² − GMm/r. If E < 0 the object is bound and cannot reach infinity; if E ≥ 0 it
          escapes. This one number, and specifically its sign, settles the question that speed alone
          cannot, because the answer depends on where you started as well as how fast you are going.`,
      },
      {
        heading: 'Escape speed is local',
        body: `v_esc = √(2GM/r) depends on r, so there is no single "escape velocity" for a body,
          only an escape speed at a given distance. Earth’s surface value is 11.2 km/s; from the
          top of a tall orbit it is much less. Students who learn escape velocity as one number for
          each planet have learned something that will mislead them.`,
      },
      {
        heading: 'Escaping does not switch gravity off',
        body: `An unbound object is decelerating the entire time it recedes. It never stops being
          pulled; it simply has enough energy that the pull can never bring it to rest. This is the
          misconception at step 14 and it is extremely common.`,
      },
      {
        heading: 'Energy and orbit shape',
        body: `E < 0 gives an ellipse, E = 0 a parabola, E > 0 a hyperbola. The three shapes at
          step 19 are the same physics as the sign of the number, drawn.`,
      },
    ],
    features: [
      {
        name: 'Launch panel (steps 3–9)',
        text: 'A speed slider and a fire button. The projectile is launched from a tower 320 km up, because a launch from the ground travels only a few degrees before hitting the surface and shows no arc at all.',
      },
      {
        name: 'Energy bars',
        text: 'Kinetic, potential and total, with the zero line marked. On the launch panel the numbers are deliberately not shown: the sign is the investigation, and simulation-unit energies labeled in joules would be worse than no number.',
      },
      {
        name: 'Escape comparison (steps 16–17)',
        text: 'Switches between bodies of different mass and between starting distances, so the two dependencies are separated.',
      },
      {
        name: 'Live energy panel (step 11)',
        text: 'Reads the running simulation rather than a model, so students see the total holding steady while kinetic and potential trade off.',
      },
    ],
    misconceptions: [
      {
        claim: 'Once something escapes, gravity stops acting on it.',
        response:
          'Step 14 targets this directly. Gravity acts forever; the object simply outruns it. Ask students what force is acting on ʻOumuamua right now.',
      },
      {
        claim: 'Escape velocity is a single number for a planet.',
        response:
          'It is a value at a distance. Steps 17–18 make students find that starting further out lowers it.',
      },
      {
        claim: 'You need to keep pushing to keep escaping.',
        response:
          'No thrust is involved anywhere in this investigation. A single impulse either was or was not enough, and nothing afterwards changes the answer.',
      },
      {
        claim:
          'Something in orbit is weightless because there is no gravity there.',
        response:
          'Gravity is what holds the orbit. This one does not appear in the investigation but reliably comes up in discussion; it is worth having the answer ready.',
      },
      {
        claim:
          'A hyperbolic orbit means the object was fired outward very hard.',
        response:
          'It means E > 0, which can happen at modest speed if you start far enough out. The shapes panel at step 19 separates the shape from the speed.',
      },
    ],
    teachingNotes: [
      'Insist on the predictions at steps 2 and 4 before anything is fired. Students who watch first remember having known the answer all along, and the investigation loses its point.',
      'Step 6 is the discovery moment. Give it time; students should be allowed to bracket the dividing line themselves rather than being told the number.',
      'Step 12 asks what stays put as the object moves. If a class struggles, pause the simulation at two very different points and compare the three bars.',
      'Step 14 is worth doing aloud as a class. It is the misconception most likely to survive the investigation if it is only read silently.',
      'Steps 20–22 change scenario to ʻOumuamua. The measured total energy is positive and that is the whole answer; students should quote the sign, not a speed.',
    ],
    discussion: [
      'If you throw a ball upward it comes back. If you throw it hard enough it does not. Is there a speed at which it hovers?',
      'Voyager 1 is leaving the Solar System. Is the Sun still pulling on it? What is happening to its speed?',
      'ʻOumuamua came from another star. What does its energy tell you about where it has been and where it is going?',
      'Why is it easier to launch a probe out of the Solar System from Earth orbit than from the Earth’s surface?',
    ],
    extensions: [
      'Compute escape speed from the surface of the Moon, Mars and Jupiter and compare with the values the panel gives.',
      'Ask why a gravitational slingshot can raise a spacecraft’s energy without any fuel, and where that energy comes from.',
      'Have students look up 2I/Borisov and compare its eccentricity with ʻOumuamua’s.',
    ],
    modelNotes: `Newtonian energy throughout, in two dimensions. The launch panel integrates its own
      trajectory with an adaptive step so that a highly eccentric path does not drift, and the energy
      it reports is conserved to a few thousandths of a percent of the well depth. The ʻOumuamua
      scenario uses the object’s measured orbit; the simulation reproduces its hyperbolic path but
      does not model the non-gravitational acceleration seen in the real object.`,
  },

  'weighing-stars': {
    topic: 'Stars and binary systems',
    difficulty: 'Introductory, written for non-science majors',
    placement:
      'In the stars unit, after Kepler’s laws. Assumes the third law has been met but re-teaches what it needs.',
    overview: `How astronomers know what stars weigh. Students watch a binary pair, discover that both
      stars move, find the balance point, learn that the heavier star sits closer to it, and then
      combine an orbit size with a period to weigh a pair whose masses are hidden from them. They
      finish by splitting that total between the two stars and checking the method against Sirius,
      using the real observations. The investigation is written for students who are uncomfortable with
      algebra: every number is chosen so the arithmetic lands on whole numbers, and every symbol
      arrives only after the thing it stands for has been seen.`,
    priorKnowledge: [
      'That stars orbit each other in pairs',
      'Multiplying and dividing on a calculator',
      'Kepler’s third law is helpful but is re-taught in the investigation',
      'No algebra beyond substituting numbers into a stated relation',
    ],
    keyConcepts: [
      {
        heading: 'Both stars move',
        body: `Neither star orbits the other. Both orbit the barycenter, the balance point of the
          pair, which is why the two are always on opposite sides of it. The Sun does this too, in
          response to Jupiter; it is not a special property of equal-mass binaries.`,
      },
      {
        heading: 'The barycenter locates the mass ratio',
        body: `M_A·r_A = M_B·r_B, exactly as for a see-saw. The heavier star sits closer in and
          traces the smaller circle. Measuring the two distances therefore gives the ratio of the
          masses without knowing either one.`,
      },
      {
        heading: 'Size and period give the total',
        body: `In AU, years and solar masses, a³ = P²(M_A + M_B) with no constants to carry. The a in
          that relation is the semi-major axis of the *relative* orbit, the star-to-star separation,
          not one star’s distance from the barycenter. This is the single most common error in
          the topic and the investigation flags it explicitly.`,
      },
      {
        heading: 'Ratio plus total gives both masses',
        body: `The total comes from the orbit; the ratio comes from the balance point; together they
          determine each mass separately. This is how essentially every stellar mass in the
          literature was originally measured.`,
      },
    ],
    features: [
      {
        name: 'Binary panel',
        text: 'Appears in several modes: plain, with the barycenter marked, with mass sliders, with AU rings for reading distances, with a stopwatch, and as a star-plus-planet with a magnified inset.',
      },
      {
        name: 'Stopwatch (steps 24–25)',
        text: 'Mark and Stop time one or more laps; the student says how many and the page divides. A lap in the panel reads 4.00 years, apart from reaction time.',
      },
      {
        name: 'Reading buttons (step 23)',
        text: 'Each button copies one printed distance into the notebook with how it was taken, so no one judges distances from pixels.',
      },
      {
        name: 'See-saw panel (steps 11–12, 29)',
        text: 'Turns the mass ratio into a picture; on the last weighing step the student sets the distances from their own readings.',
      },
      {
        name: 'Sirius panel (step 31)',
        text: 'Plots real observations five years apart; sliding from 1900 to 2000 draws the orbit. Its 50.1-year period and 19.8 AU orbit give 3.09 solar masses against the accepted 3.06.',
      },
    ],
    misconceptions: [
      {
        claim: 'The smaller star orbits the bigger one, which stays still.',
        response:
          'Steps 3–5 are built to break this. Every diagram students have seen nails the Sun to the center of the page.',
      },
      {
        claim: 'The barycenter is always midway between the two stars.',
        response:
          'Only for equal masses. Step 8 asks for the prediction before the sliders move.',
      },
      {
        claim: 'The heavier star moves faster because it has more force on it.',
        response:
          'It moves more slowly, on a smaller circle, in the same period. The forces on the two are equal and opposite.',
      },
      {
        claim: 'a is one star’s distance from the barycenter.',
        response:
          'It is the full star-to-star separation. This is the error most likely to produce a wrong mass, and the validator at step 25 catches it with its own message.',
      },
      {
        claim: 'You need to know a star’s brightness or size to get its mass.',
        response:
          'You need an orbit. Brightness–mass relations exist but they are calibrated against binaries measured exactly this way.',
      },
    ],
    teachingNotes: [
      'The investigation is deliberately gentle. A class comfortable with algebra can move through steps 1–14 quickly, but do not skip step 8: the prediction is what makes the balance-point rule stick.',
      'Steps 23–25 are the heart of the investigation. Budget time for them. The stopwatch needs one full lap and students often stop it early.',
      'At step 25 the intended answer is a = 4 AU, P = 4 years, giving 4 solar masses. A student who uses one star’s ring distance instead of the separation gets 0.5 and the validator says specifically what went wrong.',
      'Step 29 splits 4 into 3 and 1. Students who get the ratio right but the sum wrong, or vice versa, get different feedback; both are worth a moment at the board.',
      'Step 31 is real data. Point out that the residual difference from the accepted value is measurement error in a century-old observation, not a flaw in the method.',
    ],
    discussion: [
      'About half the stars you can see have a companion. Why does that make binaries such a useful population for astronomy?',
      'The Sun wobbles because of Jupiter. If an alien astronomer watched the Sun for fifty years, what could they work out?',
      'You measured a total mass and a ratio. Which of the two is easier to measure for a real binary, and why?',
      'What would you need to observe to weigh a star that has no companion at all?',
    ],
    extensions: [
      'Look up Alpha Centauri A and B, find the published separation and period, and weigh the pair.',
      'Ask why the mass–luminosity relation is useful and what it had to be calibrated against.',
      'For students ready for it: why does the relative orbit have a semi-major axis equal to the sum of the two individual orbits?',
    ],
    modelNotes: `Two different things are on screen at once and the investigation depends on students
      not confusing them.

      The pair on the main canvas is integrated. They are ordinary bodies moved by the same
      Newtonian N-body engine that runs the rest of the sandbox, nothing prescribes their positions,
      and that is what lets the investigation call its result a measurement: a student times an orbit the
      engine produced and puts it into Newton’s form of Kepler’s third law, which tests the law
      rather than restating a number the investigation wrote down for itself. They are set up on circular
      orbits carrying zero net momentum, so the balance point stays where it is drawn instead of
      sliding off the view, and they are drawn at a fixed size rather than scaled by mass - discs
      that grew with mass would answer "which is heavier" from the picture and skip the reasoning
      the see-saw screens exist for.

      The panel diagrams are analytic: circular two-body orbits evaluated in closed form, with the
      stopwatch reading against the panel’s own clock. The Sirius panel solves Kepler’s equation so
      the plotted epochs are correctly spaced in time, and its dots are real astrometry rather than
      anything this application computed - screen 31 says so to the student.

      Two restrictions bite on the result. The staged orbits are circular and seen face-on. A real
      binary is eccentric, so the "a" in the formula is the semi-major axis and not whatever
      separation you happen to catch; and a real orbit is tilted, so a measured separation is a
      projection of the true one. Both travel with the notebook entry as limitations, and screen 32
      is the natural place to raise them if nobody has.`,
  },

  'black-holes': {
    topic: 'Black holes and compact objects',
    difficulty: 'Introductory, written for non-science majors',
    placement:
      'In the stellar-remnants or galaxies unit. Needs no earlier investigation, though the escape-speed section lands better after Bound, Unbound and Escape.',
    overview: `Students change one property of a black hole, its mass, and discover how four unrelated
      properties respond: horizon size, average density, Hawking temperature and evaporation lifetime.
      Two of the four go the opposite way to almost everyone’s expectation, and the investigation is built
      so that students commit to a prediction before each one. The escape-speed section is handled
      carefully on purpose: the Newtonian argument gives the right radius for the wrong reason, and
      saying so is part of the investigation rather than a footnote.`,
    priorKnowledge: [
      'That stars can collapse at the end of their lives',
      'Reading a straight-line graph',
      'Nothing else. Powers of ten are taught in the investigation as "counting zeros"',
    ],
    keyConcepts: [
      {
        heading: 'The event horizon is a boundary, not a surface',
        body: `R_s = 2GM/c² marks where signals can no longer reach the outside universe. There is
          nothing there to touch, and an astronaut crossing the horizon of a large black hole would
          notice nothing at that moment. Roughly 3 km of radius per solar mass.`,
      },
      {
        heading: 'Radius is proportional to mass',
        body: `R_s ∝ M, a straight line through the origin. Double the mass and the horizon radius
          doubles. This is the only one of the four relations that behaves the way students expect.`,
      },
      {
        heading: 'Average density falls with mass',
        body: `Mass divided by the volume of a sphere of radius R_s goes as 1/M². Radius grows in
          step with mass, so volume grows three times as fast in powers of ten, and the density loses
          the difference. A 10 M☉ hole is at roughly nuclear density; one of 1.4×10⁸ M☉ is less dense
          than water. Be careful with wording: this is a comparison quantity, not a claim about the
          interior.`,
      },
      {
        heading: 'Temperature falls, lifetime rises',
        body: `T_H ∝ 1/M and evaporation lifetime ∝ M³. A one-solar-mass black hole is at 6×10⁻⁸ K
          and lasts about 10⁶⁷ years. Every astrophysical black hole is far colder than the cosmic
          microwave background, so all of them are currently absorbing more than they emit and none
          is evaporating yet.`,
      },
      {
        heading: 'Mass classes',
        body: `Stellar-mass, a few to tens of solar masses; intermediate, hundreds to hundreds of
          thousands; supermassive, millions to billions. The boundaries are conventions, not physics.`,
      },
    ],
    features: [
      {
        name: 'Horizon panel (steps 3–4)',
        text: 'Holds the pixels-per-kilometer fixed across the whole slider range, so a bigger picture really is a bigger black hole. Auto-fitting would keep the disk the same size and hide the point.',
      },
      {
        name: 'Trial recorder (steps 6–8)',
        text: 'Record and Clear buttons build a table and plot it. Trials persist across steps 6–8 and are cleared on arrival from elsewhere.',
      },
      {
        name: 'Squeeze panel (steps 11–12)',
        text: 'Compresses one solar mass from the Sun’s radius to 2.95 km with a gauge marked at the speed of light. Presets jump to each size.',
      },
      {
        name: 'Ladders and thermometer',
        text: 'Density and temperature use logarithmic scales with familiar benchmarks marked. Each says on the panel that every small tick is a factor of ten.',
      },
      {
        name: 'Lineup (steps 25–29)',
        text: 'Four black holes, each drawn at its own scale with its own scale bar and a comparison object. They cannot share one scale: the largest is half a million times wider than the smallest.',
      },
    ],
    misconceptions: [
      {
        claim: 'Black holes suck in everything nearby.',
        response:
          'Step 1 opens with four objects in stable orbits precisely to kill this. Gravity far from a black hole is the same gravity as anywhere else; swap the Sun for a black hole of equal mass and Earth’s orbit is unchanged.',
      },
      {
        claim: 'The event horizon is a solid surface.',
        response:
          'It is a causal boundary. Step 13 asks this directly. Nothing is there to hit.',
      },
      {
        claim: 'Bigger black holes must be denser.',
        response:
          'Average density on this measure goes as 1/M². Step 14 collects the prediction before the ladder is shown, and most students predict wrongly, which is the point.',
      },
      {
        claim: 'Bigger black holes are hotter.',
        response:
          'T ∝ 1/M. The largest black holes are the coldest objects in the universe. Step 18 takes the prediction first.',
      },
      {
        claim: 'A black hole is a hole in space.',
        response:
          'It is mass in a small volume. The word "hole" does a lot of damage here.',
      },
      {
        claim: 'Black holes are evaporating away now.',
        response:
          'All known black holes are colder than the microwave background around them, so they are absorbing more than they radiate. Evaporation cannot begin until the universe is far colder.',
      },
    ],
    teachingNotes: [
      'Steps 5, 10, 14, 18 and 22 are predictions. The investigation is built on them; a class that clicks through them without committing loses most of the value.',
      'Step 6 asks for three trials at 5, 10 and 20 solar masses. Students who record only one cannot answer step 8, and the panel says so if the graph is empty.',
      'Step 13 is the most important screen scientifically. The Newtonian escape-speed argument gives the correct radius by coincidence; the real reason is the geometry of spacetime. Do not let a class leave believing light is a ball thrown too slowly.',
      'Step 17 is the only numeric answer in the investigation. The panel shows the arithmetic 3 + 3 + 3 = 9 directly; students who type 3 are reading the mass row rather than the volume row.',
      'The lineup at steps 25–29 changes scale between panels. Point at the scale bar explicitly; it is the one place students could be misled about size.',
      'The object inspector is left unlocked in this investigation. Clicking the black hole shows the same numbers the investigation quotes, computed by the simulation, which is worth demonstrating once.',
    ],
    discussion: [
      'If the Sun were replaced by a black hole of the same mass, what would change for the Earth?',
      'A supermassive black hole can be less dense than water. Does that make it less dangerous to approach?',
      'Hawking radiation has never been observed. What would it take to detect it, and why is that so hard?',
      'The boundaries between stellar, intermediate and supermassive are conventions. Is there any physical reason for a gap between the classes?',
    ],
    extensions: [
      'Work out the mass a black hole would need for its average density to equal that of air, and compare with the largest known black holes.',
      'Look up the Event Horizon Telescope images of M87* and Sagittarius A* and compare the apparent sizes with the horizon radii from the investigation.',
      'Ask why a Kerr black hole differs from the Schwarzschild case used here, and which of the investigation’s trends survive.',
    ],
    modelNotes: `Nothing in this investigation is dynamically simulated relativity. The black hole in
      the scenario participates in the ordinary Newtonian N-body simulation like any other mass; the
      horizon radius, average density, Hawking temperature and evaporation lifetime are analytic
      Schwarzschild expressions evaluated for display. Every result assumes a non-rotating, uncharged
      black hole, which the investigation states. Real astrophysical black holes rotate, which changes the
      horizon geometry but none of the trends taught here. See ${MODEL_PAGE} for the full statement.

      What is on the canvas, and what is not. The investigation stands up its own black hole with four
      bodies in orbit, and those orbits are integrated with the same Newtonian force law as
      everything else on the canvas, so the engine is entitled to move them and a student is
      entitled to measure what it does. What they demonstrate is the Newtonian statement the
      investigation makes: outside a spherical body the field depends on the mass and nothing else.
      Orbit radii are set in multiples of the hole's drawn radius, and never inside three of
      them, which is a bound on the picture rather than on the physics - it keeps the
      innermost orbiter reading as an orbit instead of as a rim on the dark disc. The drawn
      radius is not the horizon and these are not Schwarzschild radii: screen 4 tells the
      student in as many words that the disc is drawn at whatever size lets four orbits fit
      in a window and carries no information, and the innermost stable circular orbit - three
      Schwarzschild radii - is not a length this canvas has. Screen 13 replaces the
      arrangement with the controlled comparison: a star and a hole of eight solar masses
      each, with a body on the same orbit around each.

      Everything about Hawking radiation is a closed-form calculation in a panel, and screen
      19 says so to the student. The Newtonian sandbox knows nothing about quantum fields,
      temperature or evaporation; nothing on the canvas is evaporating and nothing there could
      tell you if it were. The same goes for the interior: the dark disc is a boundary drawn
      at a display scale, and the physical size is only ever quoted in kilometers beside it.`,
  },

  'radial-velocity': {
    topic: 'Exoplanet detection and characterization',
    difficulty: 'Introductory, written for non-science majors',
    placement:
      'The third of the three exoplanet investigations, after Finding Planets by Their Shadows and before or after The Goldilocks Question. It closes the inference chain: Shadows measures a radius, this one measures a mass and combines the two into a density, and Goldilocks asks what that buys. It works standalone, but the payoff at steps 31-34 lands hardest for students who have done the transit investigation.',
    overview: `Students discover that a star and its planet both orbit their common center of
      mass, that the star's share of that motion is measurable through the Doppler shift of
      its spectral lines, and that the size of the wobble gives the planet's mass. They then
      meet the central limitation of the method, the M sin i degeneracy, and see why a
      transiting planet escapes it. Astrometry is introduced as the complementary method
      that works precisely where radial velocity fails. The investigation closes by combining the
      transit radius with the radial-velocity mass into a bulk density, placing the planet
      against the modeled habitable zone, and asking students to judge three candidate
      planets on evidence no single column can supply.`,
    priorKnowledge: [
      'That planets orbit stars, and that gravity acts between any two masses',
      'That light can be spread into a spectrum (the investigation explains absorption lines from scratch)',
      'Helpful but not required: Finding Planets by Their Shadows, for the transit radius reused at step 31',
      'Helpful but not required: Weighing the Stars, for the center-of-mass rule reused at step 4',
    ],
    keyConcepts: [
      {
        heading: 'Stellar reflex motion',
        body: 'A star and its planet orbit their common center of mass. Each body’s distance from that point is set by the other body’s share of the total mass, so a star a thousand times heavier than its planet traces an orbit a thousand times smaller. The star moves; it moves very little.',
      },
      {
        heading: 'Radial velocity and the Doppler shift',
        body: 'Only the component of the star’s velocity along the line of sight produces a Doppler shift. Absorption lines move to longer wavelengths as the star recedes (positive radial velocity) and shorter as it approaches (negative). Motion across the sky produces no shift at all.',
      },
      {
        heading: 'The semi-amplitude K',
        body: 'K is half the peak-to-peak range of the radial-velocity curve, not the whole range. It grows with planet mass and shrinks as the orbit is tilted away from edge-on. Confusing K with the full amplitude is the commonest factor-of-two error in the subject.',
      },
      {
        heading: 'The M sin i degeneracy',
        body: 'Radial velocity cannot separate planet mass from orbital inclination. What it reports is a minimum mass. A transit fixes the inclination near 90 degrees, which is what converts that lower limit into a measurement.',
      },
      {
        heading: 'Astrometry and complementarity',
        body: 'Astrometry measures the star’s position on the sky rather than its velocity toward us. The astrometric orbit does not shrink as a system tilts toward face-on; it changes shape from a line to a circle. Radial velocity dies face-on, astrometry does not, and that is why the two are described as complementary.',
      },
      {
        heading: 'Bulk density and its limits',
        body: 'Mass and radius together give a mean density, the first real constraint on composition. It constrains rather than determines: rock under a hydrogen envelope and a water-rich world can produce similar densities.',
      },
    ],
    features: [
      {
        name: 'Exoplanet Characterization Lab scenario (steps 1, 3, 11, 15)',
        text: 'HD 209458 with the star free to move. The transit scenarios pin their star so the light curve stays centered; this one initializes both bodies in the center-of-mass frame with zero net momentum, so the wobble the instruments measure is the wobble the simulation is doing. The star circles a point 2.7e-5 AU away at 84 m/s.',
      },
      {
        name: 'Radial Velocity panel (steps 11-15)',
        text: 'A live instrument in the Tools list. It projects the observed star’s actual simulated velocity onto the shared line of sight and plots it against time, reporting K once a full cycle is recorded. Velocities are relative to the system barycenter so the curve sits around zero.',
      },
      {
        name: 'Astrometry panel (available from Tools)',
        text: 'Plots the star’s path on the sky about the barycenter, with the physical reflex orbit in AU and the angle it subtends shown separately. Not used by an investigation step, but worth demonstrating alongside step 25.',
      },
      {
        name: 'Shared observer control',
        text: 'Position angle and inclination live in one module and every observing panel mounts the same control. Changing inclination in one panel changes it everywhere, which is what makes the step-24 comparison honest.',
      },
      {
        name: 'reflex-motion instrument (steps 4, 6, 7)',
        text: 'Star, planet and barycenter with the stellar orbit magnified by a labeled factor. The magnification is cosmetic and stated on the picture; the reported numbers are physical.',
      },
      {
        name: 'rv-observer instrument (step 10)',
        text: 'Orbit on the left with a line-of-sight arrow, curve on the right with the star’s current position marked. Direction is given in words as well as color.',
      },
      {
        name: 'rv-mass instrument (step 17)',
        text: 'K against planet mass with everything else held fixed. The straight line is the point.',
      },
      {
        name: 'rv-inclination instrument (steps 18, 20)',
        text: 'Two bars: true mass, and the mass radial velocity would report. Used both to weigh the planet at step 18 and to break the reported mass at step 20.',
      },
      {
        name: 'astrometry-signature instrument (steps 25, 29)',
        text: 'The sky path at any inclination, with sliders for planet mass, orbit size and distance. Distance changes the angle and not the orbit, which the readout shows explicitly.',
      },
      {
        name: 'method-comparison instrument (step 27)',
        text: 'Transit, radial velocity and astrometry side by side as one system tilts. The astrometry bar deliberately stays full: its amplitude does not vanish face-on.',
      },
      {
        name: 'planet-characterization instrument (steps 32, 35)',
        text: 'The inference chain as a table. Calls habitability.js directly for insolation and zone bounds, so its numbers are identical to The Goldilocks Question by construction rather than by coincidence.',
      },
    ],
    misconceptions: [
      {
        claim: 'The star does not really move; only the planet orbits.',
        response:
          'Collect this at step 3 before anyone runs anything. It is the single most common starting belief and the whole investigation depends on dislodging it. The reflex-motion instrument at step 4 shows both bodies on opposite sides of a fixed point; the magnification label is what stops the fix becoming a new misconception.',
      },
      {
        claim: 'Radial velocity measures the planet’s speed.',
        response:
          'It measures the star’s. The planet never enters the measurement directly, which is exactly why the method works on planets nobody can see. Worth restating at step 11 when the live panel opens.',
      },
      {
        claim: 'A Doppler shift makes the star visibly change color.',
        response:
          'At 84 m/s the shift is under a thousandth of a nanometer on a 500 nm line. The panel’s spectral-line strip is labeled "shift exaggerated for visibility" for this reason. If a student describes the star turning blue, the number is the correction.',
      },
      {
        claim: 'Zero radial velocity means the star has stopped.',
        response:
          'It means all of the star’s motion is across our view at that instant. Step 10 makes this visible; a student who misses it will misread the curve’s zero crossings as pauses.',
      },
      {
        claim: 'Radial velocity gives the planet’s true mass.',
        response:
          'It gives M sin i, a lower limit, unless something else fixes the inclination. Steps 19-22 are built entirely around this, and step 22 is where the transit connection pays off.',
      },
      {
        claim: 'A face-on system cannot be detected by any wobble method.',
        response:
          'Radial velocity fails; astrometry does not. The astrometric semi-major axis is unchanged face-on, and the projected path is a circle rather than a line. Step 27 asserts this deliberately because the opposite is widely and wrongly assumed.',
      },
      {
        claim: 'Astrometry photographs the planet.',
        response:
          'It measures the star’s position. The planet stays invisible throughout, which is stated at step 24 and worth repeating if anyone describes the sky plot as an image of the planet.',
      },
      {
        claim: 'Density tells you exactly what a planet is made of.',
        response:
          'It constrains composition, it does not determine it. Rock under a hydrogen envelope and a water-rich world can share a density. The investigation’s language is "consistent with" throughout and student answers should be held to the same standard.',
      },
      {
        claim: 'A planet in the habitable zone is habitable, or inhabited.',
        response:
          'The zone is a statement about the orbit under assumed climate conditions, not a measurement of the planet. Step 37 asks students to name what is still unknown for exactly this reason; answers naming atmosphere, rotation or albedo are the ones to reward.',
      },
    ],
    teachingNotes: [
      'Collect the step 3 prediction out loud before anyone runs the simulation. "Only the planet moves" is the majority answer in most classes and the rest of the investigation is built on overturning it.',
      'At step 11 the live panel takes about thirteen seconds per orbit. Tell students to let it run for two full cycles before moving on; a partial curve gives a K that is too small, and the panel says "so far" while that is true.',
      'Step 15 asks students to read K off the panel rather than compute it. The panel reports the semi-amplitude, not the full range, which is the definition step 14 just gave them. If a student writes 168 rather than 84 they have taken the peak-to-peak value.',
      'Step 18 is the quantitative centerpiece. Students match a mass to their measured K rather than rearranging a formula with G in SI units; the arithmetic is the software’s job and the inference is theirs.',
      'Steps 19-22 work best if you pause between 20 and 21 and ask what a survey would report for a planet it can only see at 30 degrees. The answer, "half its real mass", is the whole of M sin i in one sentence.',
      'Step 27 is the step to slow down on. The astrometry bar staying full while the radial-velocity bar shrinks is counterintuitive and is the single most valuable idea in the second half.',
      'For step 36, resist letting students answer from one column. Planet B is in the zone and Planet C is rocky; only A is both, and the point of the exercise is that neither fact alone was sufficient.',
      'Step 37 is short-answer and deliberately open. Any property beyond the reach of the measurements, tied to liquid water, earns full credit. It is a good exit ticket.',
    ],
    discussion: [
      'The first exoplanet surveys found mostly hot Jupiters. What does that tell us about planetary systems, and what does it tell us only about the surveys?',
      'Radial velocity gives a minimum mass. Is a minimum mass a useful scientific result, or is it a failure? What can you do with a lower limit?',
      'If a planet transits, we know the orbit is nearly edge-on. What fraction of planetary systems would you expect to be oriented that way, and what does that imply about how many planets transit surveys miss?',
      'Astrometry favours wide orbits and nearby stars; transits favor close-in planets. If each method is biased, how does the field arrive at a picture of what planetary systems are actually like?',
      'A planet with Earth’s density in the habitable zone of its star: what would you want to measure next, and with what instrument?',
      'HD 209458 b is a hot Jupiter. Nothing about it resembles Earth. Why has so much effort gone into characterizing it?',
    ],
    extensions: [
      'Have students look up a planet from the NASA Exoplanet Archive with both a measured mass and radius, compute its bulk density, and compare it with the values in this investigation.',
      'Ask students to estimate the radial-velocity semi-amplitude Earth induces on the Sun (about 0.09 m/s) and discuss what that implies about detecting Earth analogues.',
      'Open the Astrometry panel alongside the Radial Velocity panel on the characterization scenario and demonstrate the inclination sweep live, rather than through the analytical widget.',
      'For a mathematically prepared class, derive the semi-amplitude relation from the center-of-mass condition and a circular orbit. The investigation deliberately does not, but the derivation is short.',
    ],
    modelNotes: `The simulation integrates gravity in a plane. The observer geometry is a genuine
      three-dimensional projection over that planar model: a line-of-sight direction is built
      analytically from a position angle and an inclination, and positions and velocities are
      projected onto it. This is what allows inclination to affect the transit, the
      radial-velocity amplitude and the astrometric shape consistently without a
      three-dimensional N-body rewrite. The dynamics remain planar; only the viewing geometry
      is three-dimensional.
      \n\nThe Exoplanet Characterization Lab initializes HD 209458 and its planet in the
      center-of-mass frame from published parameters. Measured against the analytic
      semi-amplitude, the simulated star's wobble reproduces K to within about 0.5 per cent at
      the scenario's own speed. The radial-velocity panel plots velocity relative to the
      measured system barycenter, which removes the small residual drift that integration
      error leaves behind.
      \n\nThe semi-amplitude, reflex orbit, astrometric signature and bulk density all come
      from js/exoplanetObservables.js, and the insolation and habitable-zone boundaries from
      js/habitability.js, the same module The Goldilocks Question uses. The habitable-zone
      prescription is Kopparapu et al. (2013) with the coefficients corrected in its erratum, valid for stellar
      effective temperatures between 2600 and 7200 K.
      \n\nSystem parameters for HD 209458 are stored in js/data/exoplanetSystems.js and shared
      by the scenario, the widgets and the tests, so a change in one place cannot leave the
      investigation disagreeing with the instrument.

      The star on the canvas is in genuine barycentric motion - the transit scenarios pin theirs,
      and a radial-velocity panel pointed at a pinned star would teach that planets do not move
      their stars. Every live reading in this investigation comes from js/radialVelocity.js measuring
      that motion, and the readout refuses to report a velocity for a pinned star rather than
      returning an artifact that looks like a measurement.

      The catalog steps later in the investigation are observations of real systems and are labeled
      as such. The inclination and mass panels are analytic aids: they compute from published
      formulae and are not readings taken from the scene.`,
  },
  'retrograde-motion': {
    topic: 'Reference frames, apparent motion, and the Copernican argument',
    difficulty: 'Introductory, written for non-science majors',
    placement:
      'Any time after circular orbits have been introduced; it pairs naturally with Kepler’s Laws and works well immediately after it, since students arrive already able to read a period off the inspector. It also stands alone as a single-session investigation, and it is the one investigation in the set that is as much history and philosophy of science as it is physics. If you teach a unit on the Copernican revolution, this is the investigation that lets students perform the observation the revolution was about rather than being told it.',
    overview: `Students meet retrograde motion as an observation first, stated in terms of the one
      quantity a pre-telescopic astronomer could actually measure: the direction to a planet against
      the fixed stars. They take the orbital periods of Earth and Mars, convert them to angular
      speeds, compute the 780-day synodic period and predict what share of it Mars spends going
      backwards. They then predict what Mars's path will look like from Earth, switch the reference frame, watch the loop draw
      itself out of positions that never reversed, and time the reversal themselves. The rest of the investigation is about what that does and
      does not establish: they locate the reversal at opposition, find that Mars is brightest exactly
      when it is moving backwards, discover that every outer planet's Ptolemaic epicycle has a period
      of one year, and are then asked directly whether the loop proves heliocentrism. It does not, and
      the investigation closes on what did: the fictitious forces a geocentric frame requires, and the
      stellar parallax Tycho looked for with an instrument eighty times too coarse to find it.`,
    priorKnowledge: [
      'That planets orbit the Sun, and that an orbit has a period',
      'Reading a number off a live readout and writing it down',
      'Dividing and subtracting reciprocals on a calculator; the arithmetic at step 9 is a subtraction and a division',
      'Helpful but not required: Kepler’s Laws, for the period-distance relation students meet again at step 6',
    ],
    keyConcepts: [
      {
        heading: 'Retrograde motion as an observation',
        body: 'Over a few weeks an outer planet stops its steady eastward drift against the stars, reverses, and then resumes. It is a statement about a direction changing the wrong way, not about a path anyone watched being traced. Naked-eye astronomers had no distances at all, so direction against the fixed stars was the entire dataset, and stating the phenomenon that way keeps the investigation honest about what was being explained.',
      },
      {
        heading: 'The synodic period',
        body: 'The interval between successive alignments of Sun, Earth and planet, given by 1/S = 1/P1 - 1/P2 with P1 the shorter period. It counts laps gained rather than laps run, which is why it is longer than either planet’s year. For Earth and Mars it is 780 days.',
      },
      {
        heading: 'Reference frames',
        body: 'A position is a relationship between a body and something else, and that something else is the frame. Changing frames adds no force and moves no body; it changes what every position is measured against, and therefore changes the path. Gravitas re-expresses trails by subtracting where the origin body was at the moment each point was recorded, which is why the shape of the path changes rather than the drawing merely sliding across the screen.',
      },
      {
        heading: 'Why the loop happens at opposition',
        body: 'Earth is on the smaller, faster orbit. Around opposition it overtakes Mars on the inside, and the direction from Earth to Mars swings backwards against the distant stars for about ten weeks. This is the motorway-overtaking geometry, and it means the reversal and the closest approach are the same event: Mars is at its brightest precisely while it appears to move backwards.',
      },
      {
        heading: 'The one-year epicycle',
        body: 'In Ptolemy’s model each of Mars, Jupiter and Saturn rides an epicycle, and every one of those epicycles takes exactly one year. Ptolemy knew this and recorded it; his model gives no reason for it. In the heliocentric picture the epicycle is not the planet’s motion at all but Earth’s, reflected onto the planet’s apparent path, so the shared period is forced. Three unrelated planets sharing one number is the specific coincidence Copernicus pointed at.',
      },
      {
        heading: 'What the loop does not establish',
        body: 'Both the geocentric and the heliocentric descriptions reproduce the observation, which is exactly why the argument lasted fourteen centuries. The loop establishes that the observer is moving relative to Mars; it does not by itself say what is at the center. What settles it is that only in the Sun’s frame can every force be traced to a mass, and that the heliocentric picture predicted stellar parallax, measured in 1838.',
      },
    ],
    features: [
      {
        name: 'The Retrograde Mars scenario',
        text: 'The Sun, Earth and Mars at their real distances, periods and masses, and nothing else. The full Solar System draws the same loops, but with fifty asteroids and ten comets looping at once it is a picture rather than a measurement.',
      },
      {
        name: 'The reference-frame switcher',
        text: 'In Tools > Frame and in the object inspector under Overlays. Choosing a body puts it at rest and re-expresses every position and every trail around it.',
      },
      {
        name: 'Frame-relative readouts',
        text: 'Frame-relative readouts in the inspector: Distance from Earth and Direction from Earth appear whenever a frame is active, alongside the unchanged world-frame Velocity row. The direction in degrees is the number step 16 is read from.',
      },
      {
        name: 'A trail long enough to close the loop',
        text: 'The scenario holds about a year of history, several times a whole retrograde episode of about 72 days.',
      },
    ],
    misconceptions: [
      {
        claim: 'Mars actually slows down and reverses in its orbit.',
        response:
          'It does not, and the investigation is built so students see this before they see the loop: step 4 has them watch from outside and confirm that neither planet ever turns back. If a student still writes this at step 22, send them back to step 4 rather than re-explaining. The whole point is that the reversal is a fact about the observer.',
      },
      {
        claim:
          'Changing the reference frame is just a drawing trick, so the loop is not real.',
        response:
          'The loop is exactly as real as the circle, and both are pictures of the same recorded positions. What makes the loop the observationally relevant one is that we live on Earth: it is what our eyes receive. Step 13 exists to head this off by explaining that each trail point is re-expressed against where the origin was at the time it was recorded, not slid across the screen.',
      },
      {
        claim: 'The retrograde loop proves the Earth moves.',
        response:
          'It does not, and step 28 asks this directly. Both models reproduce it; that is why the dispute lasted so long. The loop shows relative motion between Earth and Mars, and attributing that motion to one body rather than the other needs a separate argument. Students who find this unsatisfying have understood it correctly.',
      },
      {
        claim: 'Ptolemy was simply wrong, and epicycles were a silly idea.',
        response:
          'Epicycles reproduced planetary positions to about naked-eye accuracy and were used for fourteen hundred years, which is a longer run than most theories get. Step 23 presents them as a working model. The weakness worth naming is not inaccuracy but the unexplained coincidence of step 24: five devices tuned separately, three of which turn out to share one period for no reason the model supplies.',
      },
      {
        claim: 'Tycho failed to find parallax because he was a poor observer.',
        response:
          'He was the best pre-telescopic observer there has ever been, and his reasoning was valid: no parallax means either no motion or absurdly distant stars. He had no way to rule out the second. Step 30 puts numbers on it, and the general point is worth drawing out: a null result constrains a theory only once you know what your instrument could have detected.',
      },
      {
        claim:
          'Every frame is equally good, so physics has nothing to say about which to use.',
        response:
          'Step 29 addresses this. Frames are equally valid as descriptions and not equally useful as physics: in Earth’s frame you must add fictitious forces that no mass exerts to explain why the Sun circles us. The frame in which every force can be traced to a body is the one worth building mechanics in, and that argument is Newton’s rather than Copernicus’s.',
      },
    ],
    teachingNotes: [
      'Steps 3 and 4 are the setup for everything else and are worth not rushing. A class that has personally confirmed at step 4 that neither planet reverses will accept the loop at step 14 as a puzzle to solve rather than as an animation to watch.',
      'At step 14 the loop does not appear instantly. The trail has to grow, and Earth has to reach opposition, which can take half a minute of running. Tell students this in advance or several will conclude the control is broken and switch it off again.',
      'Step 22 is the assessment center. The discriminating feature of a good answer is that it explains the reversal without attributing anything unusual to Mars. Answers that invoke gravity pulling Mars back, or Mars slowing at the far point of its orbit, are the common failure and are worth collecting and discussing as a group.',
      'Step 28 is where the room usually divides, and it is the most valuable minute in the investigation. Some students will insist the loop settles it. Ask them to state what a geocentric astronomer would say when shown the same screen, and the argument becomes about criteria for choosing between models rather than about which is true.',
      'If you are short on time, steps 23 to 25 can be assigned as reading rather than done in class; the physics survives without them. Steps 29 and 30 are harder to cut, because without them the investigation has raised the question of what settles the matter and left it unanswered.',
      'Students who have done Kepler’s Laws will notice at step 6 that the inner planet being faster is the third law again. Naming that connection out loud costs nothing and does a lot for the coherence of the unit.',
    ],
    discussion: [
      'A geocentric astronomer and a heliocentric one are shown the same screen at step 14. What exactly do they disagree about, and what observation could settle it? What would each accept as evidence against their own view?',
      'Ptolemy’s model made accurate predictions for fourteen centuries. If a model predicts correctly, in what sense can it be wrong? Is a model that predicts well but explains nothing worse than one that explains well but predicts poorly, which is what Copernicus originally offered?',
      'Step 24 turns on a coincidence: three planets, one period. How much weight should an unexplained coincidence carry when choosing between two models that fit the data equally well? Can students name a modern example of the same kind of argument?',
      'Tycho concluded from a null result that the Earth does not move. His logic was sound and his conclusion was wrong. What was missing, and how would you avoid making the same error with a modern non-detection?',
    ],
    extensions: [
      'Have students find the current retrograde dates for Mars in a planetarium program or an almanac, and check the interval against the 780 days computed at step 9. The agreement is exact enough to be striking.',
      'Repeat the whole exercise for Venus by building a Sun, Venus and Earth system. Venus is an inner planet, so the geometry is reversed and the loop happens at inferior conjunction rather than opposition. Ask students to predict the difference before running it.',
      'Ask students to compute the synodic periods of all five naked-eye planets and to explain, physically, why the outer ones converge on one year while Venus and Mercury do not.',
      'For a mathematically stronger group: derive the direction from Earth to Mars as a function of time for two circular orbits, and find the condition for the derivative to change sign. The result is a clean statement of when a retrograde episode begins and ends.',
    ],
    modelNotes: `The orbits here are circles at the true semi-major axes, 1.00 and 1.523 AU, with the true masses and therefore the true periods. Real eccentricities are 0.017 for Earth and 0.093 for Mars, and both are left out because neither changes the phenomenon: what draws the loop is the difference in angular speed, not the shape of either orbit. Real Mars retrograde episodes vary in length and in the shape of the loop from one opposition to the next, and that variation does come from the eccentricities and from the 1.85 degree inclination of Mars's orbit, which this planar model also omits. Students comparing a screenshot with a photograph of a real Mars loop will find the real one is a flattened S or an open zigzag as often as a closed loop, because Mars is usually a little above or below the ecliptic when it happens. The synodic period, the location of the reversal at opposition, and the coincidence of reversal with closest approach are all reproduced exactly.`,
  },
  'missing-mass': {
    topic: 'Dark matter',
    difficulty: 'Introductory, with one genuinely open-ended fitting exercise',
    placement:
      'Anywhere after orbital motion has been covered, and it needs nothing else. It pairs naturally with a unit on galaxies or on cosmology, and it also works as a single-session standalone: thirty-one screens, one argument, and a result students derive rather than receive. If you teach Kepler earlier in the term, this is the investigation that shows what happens when Kepler stops working. The rotation-curve fitting sequence at steps 13-20 is the longest single activity in Gravitas and the closest any of these investigations comes to what research actually feels like; if you are short of time it is the part to protect, and steps 2-3 and 6-8 are the scaffolding that makes it work.',
    overview: `Students weigh systems twice over, once by adding up the mass that is visible and once
      by watching how things move, and discover that the two answers agree for the Solar System and
      disagree badly for anything larger. The investigation opens by making a rotation curve into a tool
      rather than a result: students rearrange a fixed amount of mass four ways and watch the curve
      change shape, then work the relation backwards on a second instrument that shows a curve and its
      enclosed mass side by side, and record four points that fall on a straight line through the
      origin. They read the Solar System's Keplerian exponent of -0.5, predict the same shape for a
      galaxy, and meet the flat curve telescopes actually find.
      \n\nThe center of the investigation is a fitting exercise. Students are handed a rotation curve built
      from NGC 3198's published parameters, labeled as synthetic on the panel, and a model with a
      stellar disc and a dark halo, and asked to reproduce the points. They try the disc alone first,
      from a disc of no mass with both parameters free, and cannot do it: the best possible stars-only fit misses by
      about 15 km/s against error bars of about 5, and it misses worst at
      the outer edge. A choice step draws out why - the shortfall is the wrong shape, not merely the
      wrong size - and then the halo goes in and the fit closes. Students read off how much dark mass
      per unit of visible mass their fit implies; a deeper step gives it an error bar.
      \n\nThe rest is consequence and context. A single star is launched on a circular orbit and the
      halo is removed underneath it; then the same experiment is run on ninety stars in the live
      simulation and the disc comes apart. Zwicky's 1933 cluster measurement follows, first on the real
      Coma Cluster in an instrument where the two classic arithmetic mistakes are selectable, then on
      the simulated cluster by hand. The investigation closes on the mass budget of the universe and on a
      short-answer step asking what the measurements establish and, more importantly, what they do
      not.`,
    priorKnowledge: [
      'That gravity holds orbits together, and that a faster orbit implies more mass inside it',
      'Reading a point off a graph, and the idea that a straight line on a log plot is a power law',
      'Squaring a number and dividing on a calculator; the arithmetic at steps 27 and 28 is two multiplications',
      'Comfort with the idea of fitting a model to data with error bars, and that a fit is judged against those errors rather than against zero. Steps 13-20 introduce this from scratch, but a class that has met it before will move faster',
      'Helpful but not required: Kepler’s Laws, for the circular-orbit speed relation the whole investigation leans on',
    ],
    keyConcepts: [
      {
        heading: 'The rotation curve',
        body: 'Orbital speed plotted against distance from the center. Its shape is a direct readout of where the mass is: a system with its mass concentrated in the middle gives a curve falling as the inverse square root of radius, and any departure from that means mass is still being enclosed further out. The Gravitas panel plots one point per body from live positions and velocities, with nothing fitted or smoothed.',
      },
      {
        heading: 'The other reading: MOND',
        body: 'Milgrom (1983) observed that rotation curves stop falling at a characteristic acceleration a\u2080 \u2248 1.2 \u00d7 10\u207b\u00b9\u2070 m/s\u00b2 rather than at a characteristic size or brightness, and proposed that below it gravity departs from Newton\u2019s law. Far from a galaxy this gives v\u2074 = G M a\u2080 - a flat curve and a fixed relation between baryonic mass and asymptotic speed, with no parameter fitted per galaxy. That relation is observed independently: it is the baryonic Tully-Fisher relation, and its scatter is small. \n\nMOND is very good at galaxy rotation curves and this is not in dispute. It is much less good elsewhere, and an investigation that presents it as an equal contender across the board would be misleading. In clusters it reduces the missing mass but leaves a residual factor of about two, so clusters still need unseen matter. The Bullet Cluster shows lensing mass displaced from the visible gas after a collision, which is what a collisionless dark component looks like. The relative heights of the acoustic peaks in the cosmic microwave background are fitted by cold dark matter and are not reproduced by MOND without adding a dark component anyway. And MOND has no settled relativistic form: TeVeS and its successors exist, are more complicated than general relativity, and several were ruled out by the measured speed of gravitational waves. \n\nThe symmetric point, which students should also hear: dark matter owes an explanation of why halo properties track the visible mass as tightly as the Tully-Fisher relation says they do, and that is a live problem. Neither picture is finished.',
      },
      {
        heading: 'Why the Keplerian exponent is -0.5',
        body: 'Setting gravitational attraction equal to what a circular orbit needs gives v = sqrt(G M(<r) / r). If essentially all the mass sits inside the smallest orbit, M is a constant and only r varies, so v goes as r to the power -1/2. The Sun holds 99.8 per cent of the Solar System’s mass, which is why the Solar System returns almost exactly -0.500.',
      },
      {
        heading: 'What a flat curve requires',
        body: 'Rearranging the same relation for mass gives M(<r) = v squared times r over G. Holding v constant with radius therefore forces M(<r) to grow in proportion to r: double the radius and the mass inside must double. Out where the stars have run out, nothing visible supplies that growth, yet the speeds do not drop. This is the observation, and it is independent of any explanation of it.',
      },
      {
        heading: 'The dark-matter halo',
        body: 'A halo is not an object. It is a smooth mass distribution added to the force law, with no position of its own, nothing drawn on screen and no entry in the body counts. Gravitas uses a pseudo-isothermal profile, the same family used to fit real rotation curves, whose enclosed mass keeps growing with radius and whose circular speed approaches a constant far out. That asymptote is what flattens the curve.',
      },
      {
        heading: 'The virial theorem',
        body: 'For a self-gravitating system that has settled down, 2K + U = 0. Writing the kinetic energy as half M times the mean square speed and the potential energy of a uniform sphere as -(3/5) G M squared over R, and canceling one factor of M, gives M = (5/3) R times the mean square speed, divided by G. This converts a spread of speeds into a mass, and it is the whole of what Zwicky did.',
      },
      {
        heading: 'Dynamical mass against visible mass',
        body: 'These are two independent estimates of the same quantity, from two unrelated kinds of measurement. Their ratio is the entire result of this investigation. Because it is a ratio it is unaffected by the scale of the model, which is what lets a scaled-down cluster carry a conclusion about a real one.',
      },
      {
        heading: 'Decomposing a rotation curve',
        body: 'A model galaxy is built from components whose circular speeds add in quadrature, because it is the accelerations that add and each of them equals v squared over r. The disc in the fitting instrument is a thin exponential disc with the Freeman (1970) solution, which rises, peaks at about 2.15 scale lengths and then declines more slowly than a point mass would. That shape is the crux: it is fixed by the geometry, so the only freedoms are how much mass the disc has and how spread out it is, and neither of them can turn a declining curve into a level one.',
      },
      {
        heading: 'Why the shape of the residual matters more than its size',
        body: 'The instinctive response to a model that falls below the data is to add mass. Students discover at steps 14-16 that this cannot work, because adding mass to a disc raises the inner curve faster than the outer one: the best stars-only fit leaves about 15 km/s of average error against measurement errors of 5, and the miss is concentrated at the outer edge. What the data requires is mass that is negligible where the light is and dominant where it is not, which is the opposite of how starlight is distributed. This is the argument that actually closed the question in the literature, and it is an argument about shape.',
      },
    ],
    features: [
      {
        name: 'The same curve, two explanations (advanced path)',
        text: 'The MOND comparison. It scores a dark-matter halo and Milgrom\u2019s modified law against the same twelve synthetic measurements, in the same units, and reports both residuals side by side along with how many numbers each explanation had to be given. The halo generated this curve, so it matches exactly with three fitted numbers; MOND has no halo and only the disc mass to adjust, and with one fitted number it lands about 2 km/s from the data, inside the error bars. a\u2080 is displayed and not adjustable, because it is meant to be a constant of nature rather than a property of this galaxy. \n\nThe two want different discs - MOND prefers about two thirds the stellar mass - and that is worth drawing out rather than glossing: a rotation curve does not measure a stellar mass-to-light ratio, so "how heavy is the disc" was never pinned down by the data in either picture. This is the disc-halo degeneracy and it is real. \n\nThe instrument will not declare a winner, and neither should the discussion. What it demonstrates is that this measurement underdetermines the explanation.',
      },
      {
        name: 'Galaxy gravity modes in the live panel',
        text: 'The Rotation Curve panel now offers three mutually exclusive laws for the outskirts: visible matter only, visible matter plus the halo, and MOND applied to the visible matter. They are one setting with three values rather than separate switches, so a student cannot construct a world running both a halo and MOND. \n\nMOND is offered only in the three galaxy scenarios, which declare what one simulation unit represents in kiloparsecs and solar masses; everywhere else the button is disabled and says why. There is no defensible way to apply a galactic acceleration scale to a planetary system, and applying one silently would be worse than refusing. The panel labels the halo\u2019s parameters as fitted and MOND\u2019s a\u2080 as fixed, which is the distinction the whole comparison turns on.',
      },
      {
        name: 'Where the mass is (steps 2-3)',
        text: 'An investigation instrument, not the live panel. It holds a total mass fixed and lets a student arrange it four ways — all in the middle, a uniform ball, an exponential disc, and a halo whose mass keeps growing — showing the mass distribution beside the curve it produces. Every arrangement contains the same mass inside 30 kpc, so the comparison is about shape alone. It reports the outer slope, and names the shape in words using bands that are deliberately comparative: a pseudo-isothermal halo still climbs slightly over any finite range, so "flat" means near zero rather than exactly zero.',
      },
      {
        name: 'What the speed tells you about the mass (steps 6-8)',
        text: 'Two stacked plots — a rotation curve above, the enclosed mass it implies below — joined by one draggable radius marker. The lower plot is the upper one with M = v squared r over G applied to it, and the panel says so. Three curves are selectable: falling, flat, and a real galaxy with the visible contribution drawn as a dashed line. The readout states what happens to the enclosed mass when the radius doubles, which is the sentence step 7 grades.',
      },
      {
        name: 'Fit a real galaxy (steps 13-20)',
        text: 'The centerpiece. A synthetic rotation curve with error bars, built from NGC 3198’s published parameters and labeled as synthetic on the canvas, and a four-slider model: disc mass, disc scale length, halo strength and halo core radius. It scores the fit as an RMS residual in km/s and states the mean error bar alongside it, so a student can tell a good fit from a lucky one, and it names the radius of the worst single miss and whether the model is too fast or too slow there. The plot marks FITTED when the residual drops below the errors. Steps 14-16 hide the two halo sliders so the disc has to be tried on its own first, and open with the disc at zero; step 17 holds the disc and leaves the halo to the student.',
      },
      {
        name: 'What the halo is holding (step 21)',
        text: 'A single star launched on a circular orbit at the speed the full model gives it, integrated live, with a halo toggle. Switching the halo off removes the mass without touching the motion, which is precisely the situation a flat rotation curve presents, and the star leaves. The readout shows the launch speed beside the speed the visible disc alone could have held, and the view does not rescale when the star escapes.',
      },
      {
        name: 'Weigh a cluster by how fast it jitters (step 25)',
        text: 'The virial theorem applied to the real Coma Cluster, with sliders for the measured dispersion and the radius, and a third slider that selects how sigma becomes the mean square speed. Two of its three positions are wrong on purpose: sigma without squaring, and sigma squared without the factor of three for the two unobserved directions. The readout warns when a wrong one is selected and says why. Two bars compare the mass the motion demands against the galaxies and the hot gas.',
      },
      {
        name: 'Where the mass of the universe is (step 30)',
        text: 'Planck 2018 fractions revealed one layer at a time: everything, then the matter alone, then the ordinary matter alone, then the stellar share of it. Each layer rescales to the slice above, which is what makes the last number land — every star and nebula ever photographed is about half a per cent of the universe.',
      },
      {
        name: 'Rotation Curve panel (live, used at steps 4-5, 9-12 and 22-26)',
        text: 'A live instrument in the Tools list. It plots one point per body from the simulation’s own positions and velocities, over a dashed line showing the speeds the visible mass alone would produce and, when the halo is on, a solid line including it. It reports a power-law fit to the outer curve and names the shape in words. The inner region excluded from the fit is shaded, so the reported slope is visibly the slope of the outer curve.',
      },
      {
        name: 'Dark-matter halo toggle (step 23)',
        text: 'Inside the Rotation Curve panel. It adds or removes a term in the force law rather than changing the display, which is why the disc physically disperses when it is switched off. The flat-speed and core-radius sliders beside it set the halo’s two parameters.',
      },
      {
        name: 'Spiral Galaxy and Milky Way Rotation scenarios (steps 9-12, 22 and 23)',
        text: 'The same disc twice: ninety stars and a central bulge, identical visible mass. In the first, each star is launched at the circular speed the visible mass implies, and the curve falls with an exponent near -0.45. In the second, every star moves at the same speed regardless of radius, and the halo is on because the disc does not survive without it.',
      },
      {
        name: 'Coma Cluster scenario (steps 24 and 26)',
        text: 'Twenty-four galaxies on randomly oriented orbits, named after real members of Coma. Galaxy is a new object type in Gravitas: a point mass with a disc drawn on it, which does not merge or evolve. The scenario is paused and carries a fixed seed, so the numbers a class reads are reproducible.',
      },
      {
        name: 'Cluster measurements block',
        text: 'Appears in the Rotation Curve panel whenever the scene contains three or more galaxies, and reports member count, speed spread and cluster radius. It deliberately stops there: the virial arithmetic is the exercise, so the panel supplies the measurements and not the answer.',
      },
    ],
    misconceptions: [
      {
        claim: 'Dark matter is a theory somebody invented to patch up gravity.',
        response:
          'The discrepancy is a measurement, made independently in galaxies and in clusters decades apart, and this investigation has students reproduce both. What dark matter names is the explanation, and step 29 exists specifically to separate the two. A student who leaves able to make that distinction has the most valuable thing in the investigation.',
      },
      {
        claim:
          'The outer planets move slowly because gravity is weaker out there.',
        response:
          'Gravity weakening with distance is already inside v = sqrt(G M / r) and does not by itself give the -0.5 exponent. What fixes that exponent is the enclosed mass staying constant. The distinction matters, because a flat rotation curve has the same weakening gravity and a completely different slope.',
      },
      {
        claim:
          'A flat rotation curve means the stars are moving too fast to stay bound.',
        response:
          'They are moving too fast for the visible mass to hold, which is not the same claim. The galaxies are bound and stable; what the measurement shows is that something is doing the binding that we cannot see. Steps 21 and 23 make the difference concrete: remove the halo and the star, and then the whole disc, really do come apart.',
      },
      {
        claim:
          'The dark matter is in a halo, so it must be a shell around the outside.',
        response:
          'A halo in this sense is a roughly spherical distribution that extends well beyond the visible disc but is present throughout it, densest in the middle like everything else. It is not a shell and there is no edge. The word is a description of extent, not of shape.',
      },
      {
        claim: 'Zwicky proved dark matter exists in 1933.',
        response:
          'He measured a discrepancy and named it. His own numbers were off by a large factor, partly because the extragalactic distance scale was wrong in 1933 and partly because most of a cluster’s ordinary matter is in hot gas nobody could see until X-ray astronomy. The result was largely ignored for forty years and only became compelling when independent lines of evidence agreed.',
      },
      {
        claim: 'Dark matter has been detected.',
        response:
          'Its gravitational effects have been measured many times over and in several unrelated ways. The substance itself has never been detected in a laboratory and no candidate particle has been identified, after four decades of searching. Step 31 says this plainly and it is worth saying again out loud.',
      },
      {
        claim:
          'The rotation curve problem could be fixed by finding more stars, or heavier ones.',
        response:
          'This is the belief steps 14 to 16 are built to break, and it is worth letting students hold it long enough to test. Both of the disc’s parameters are free, and neither works: adding mass raises the inner curve faster than the outer one, and spreading the disc out flattens its peak without stopping it from declining. The best possible stars-only fit is three times worse than the measurement errors and misses worst at the outer edge. The problem is the shape of what is missing, not the amount, and no amount of starlight has that shape.',
      },
      {
        claim: 'A halo is just a free parameter, so of course it fits.',
        response:
          'It is two free parameters, and that is a fair thing to be suspicious of. Two points are worth making. First, the disc it is competing against also has two free parameters and still cannot fit, so the halo is not winning by having more freedom. Second, the halo is not free to be any shape: it is a specific profile whose enclosed mass grows in proportion to radius far out, which is what a flat curve demands and what the fit tests. A student who presses this is doing exactly the right thing, and the honest answer is that the halo is a fitted model whose form is constrained by the data it was invented to explain — the same status it has in the research literature.',
      },
    ],
    teachingNotes: [
      'Have the class open the Rotation Curve panel at step 4 and leave it open for the rest of the investigation. The live measurements at steps 4-5, 9-12 and 22-26 all come from that one instrument, and the argument is much clearer when students watch the same plot change under three different systems than when they open and close it. Steps 2-3, 6-8, 13-21, 25 and 30 use their own docked instruments instead and need nothing from the rail.',
      'Steps 2 and 3 look like warm-up and are not. Everything after them depends on a student being able to look at a curve and say where the mass is, and this is the only place they get to build that by moving mass around rather than by being told. Ten minutes here saves twenty at step 16.',
      'Collect the step 9 prediction before anyone looks at the panel. Most classes correctly predict a falling curve, which is exactly what you want: the surprise at step 12 only lands for students who had committed to the other answer first.',
      'Steps 13 to 20 are the investigation. Budget half the session for them and resist the urge to shorten. The intended experience at step 14 is sustained, honest failure: students should push the disc mass to the top of its range, watch the inner curve overshoot, bring it back, try the scale length, and arrive at about 15 km/s of residual convinced there is nothing left to try. Do not rescue them, and do not let a fast student tell the room the answer.',
      'Ask for step 15 in writing before anyone touches the halo sliders. The number a student produced themselves, and the fact that their worst miss was at the outer edge, is what makes step 16 an inference rather than a claim.',
      'Step 16 is the pivot of the whole investigation and the one place to run a discussion rather than a click. The distractor about a disc not holding enough mass is the intuitive answer and it is wrong: mass is not the problem, distribution is. If the class can articulate "we need mass where the light is not", they have the argument that settled the question in the literature.',
      'At step 17, expect a spread of halo parameters that all fit. That is a genuine degeneracy between halo strength and core radius, not a mistake, and it is worth naming out loud: published rotation-curve papers quote these two together with a covariance for exactly this reason. The halo mass, and therefore the ratio at step 20, is far better constrained than either slider on its own.',
      'Step 21 is the best demonstration in the investigation and takes about thirty seconds. Run it on one screen with the class watching: launch the star, let it complete an orbit, then drag the halo slider to OFF and say nothing. Then ask why the star left, and insist on the answer that nothing was added to the star.',
      'Steps 22 and 23 repeat step 21 on ninety stars in the live simulation: collect the prediction at step 22 before anyone touches the toggle. It is worth doing both: the single star makes the mechanism clear and the disc makes the consequence visible.',
      'Let students find both wrong settings at step 25 rather than warning them first. The "forget to square it" case is the valuable one, because the discrepancy vanishes: an answer that shows no missing mass is a signal that the arithmetic went wrong, and recognizing that is a transferable skill.',
      'At step 26, make sure students actually switch to simulation units before recording anything. In physical units the panel reports a cluster radius in AU, which is a nonsense number for a cluster of galaxies and will produce a mass wrong by many orders of magnitude. The scenario is a scale model and the investigation says so, but the unit switch is the step students skip.',
      'The commonest arithmetic error at step 27 is using sigma rather than sigma squared, which gives about 86,000 instead of 1.76 million in simulation units. The second commonest is forgetting to divide by 1000 to reach solar masses. Both are worth naming in advance, and both were reachable deliberately at step 25 so that a student may already have met them.',
      'Steps 27 and 28 can be done on paper in under two minutes, and doing them on paper rather than in the answer box is worth the time: the point is that this calculation is genuinely small, and that Zwicky needed nothing more than this.',
      'Step 29 is a good exit ticket. Any answer that separates the measured discrepancy from its interpretation earns full credit; naming faint ordinary matter or modified gravity as alternatives earns more, and so does noticing that the rotation-curve result constrains the shape of the missing mass and not only its amount. Students who write only "dark matter exists" have missed the step.',
      'If a student asks whether the halo in this simulation is real physics or a fudge, the honest answer is that it is a fitted model: a pseudo-isothermal profile with two free parameters, chosen because it reproduces real rotation curves. Say so. It is the same status the profile has in the research literature, and the misconceptions section above has a longer answer.',
      'The rotation curve being fitted at steps 13-20 is synthetic, built from NGC 3198’s published structural parameters rather than transcribed from a data table, and the panel says so. This is deliberate: it means the exercise has an exact right answer, so a student who fits well has genuinely fitted well rather than guessed. If a class asks to see the real thing, the published decomposition of NGC 3198 is in the extensions below.',
    ],
    discussion: [
      'The Solar System gives an exponent of -0.5 and a galaxy gives roughly zero. Is there a size at which the disagreement starts, and how would you find out?',
      'Two independent measurements, in different kinds of system, sixty years apart, both say there is more mass than light. Why does independence matter so much here? What would it take for both to be wrong in the same direction?',
      'Suppose the missing mass turned out to be ordinary matter that is simply too faint to count: dim stars, cold gas, free-floating planets. What would you look for to test that, and why do you think it was eventually ruled out?',
      'Modifying the law of gravity at large distances also reproduces flat rotation curves. What would distinguish that from extra mass, and why do clusters make it harder to sustain?',
      'Roughly eighty-five per cent of the matter in the universe is of a kind nobody has identified. Is that a scandal, a research program, or both?',
      'The panel reports a slope and names the shape in words. What is gained and what is lost when an instrument tells you what its own measurement means?',
    ],
    extensions: [
      'Have students look up a published rotation curve for a real galaxy, NGC 3198 and NGC 2403 are the classic cases, and compare its shape with the two Gravitas scenarios. The published figures usually plot the stellar, gas and halo contributions separately, which is exactly the decomposition the panel draws.',
      'Ask students to quantify the degeneracy they met at step 17. A deeper step asks for this as an error bar. Have them find three different pairs of halo strength and core radius that all fit, record the halo mass inside 30 kpc for each, and compare the spread in the parameters with the spread in the mass. The parameters vary by tens of per cent; the mass barely moves. This is why papers quote the derived mass rather than the fitted parameters.',
      'Have students repeat the step 14 sweep systematically rather than by feel: fix the scale length, step the disc mass across its whole range, and tabulate the average miss. The curve of residual against disc mass has a shallow minimum around 8.5, well above the mass the light implies and still three times worse than the errors. Plotting that curve turns "I could not fit it" into "no disc mass fits, and here is the proof".',
      'Have students read about the Bullet Cluster and explain, in a paragraph, why the separation of the lensing mass from the X-ray gas is difficult for modified-gravity explanations to accommodate.',
      'For a mathematically prepared class, derive M(<r) proportional to r from the flat-curve condition, then integrate to show the implied density falls as r to the power -2 and that the total mass diverges. Ask what that divergence means physically, and connect it back to step 8 where students measured that proportionality directly.',
      'The disc curve in the fitting instrument is the Freeman (1970) thin exponential disc, whose peak sits at 2.15 scale lengths regardless of mass. Have a prepared class verify that from the panel by fixing the scale length and finding the peak, then repeating at a different scale length. It is a pure number that falls out of the geometry, and finding it is a good demonstration that the disc model is not adjustable in the way the mass is.',
    ],
    modelNotes: `The halo is a smooth background field added to the force law, not a body. It uses a
      pseudo-isothermal profile, whose circular speed is v_flat times the square root of
      1 - (r_c/r) arctan(r/r_c). This is the profile used to fit real rotation curves, chosen over the
      NFW profile that better matches structure-formation simulations because NFW is cuspy at the
      center, which would place a singularity in the middle of a scenario students are asked to fly a
      star through. The halo is applied as a velocity kick before the existing gravity solver on each
      step, which keeps it correct for both the direct sum and the Barnes-Hut path; a test confirms
      that a circular orbit in the halo stays circular to better than one per cent over several orbits.
      \n\nThe three scenarios are scale models and their cards say so. A real galactic bulge is around
      ten billion solar masses and a real cluster is megaparsecs across, while Gravitas's units are
      calibrated so that G = 1 works for planetary systems. Rebuilding the unit system around galactic
      scales would change nothing a student measures here, because every quantity this investigation turns on
      is dimensionless: the exponent of a power law, and the ratio of two masses.
      \n\nGalaxies are a genuine object type, deliberately the simplest in the codebase: a mass, a
      position and a drawing. They do not merge, accrete or evolve, because none of those are what a
      student is being asked to look at, and a cluster that lost members would lose the dispersion
      being measured.
      \n\nThe rotation curve excludes the central mass from the plot, identified as the heaviest body
      lying near the middle rather than by a radius cutoff. A cutoff wide enough to catch a galactic
      bulge also discarded Mercury, which is a tracer and belongs on the plot. Everything else shown
      is a live measurement: nothing is fitted or smoothed except the power law, whose fitting window
      is drawn on the plot.`,
  },

  'goldilocks-question': {
    topic: 'Exoplanets and habitability',
    difficulty: 'Introductory, written for non-science majors',
    placement:
      'In the exoplanets unit, or wherever habitability is discussed. Works as a standalone; the eccentric-orbit section lands better after Kepler’s laws.',
    overview: `Students derive the inverse-square law from three measurements, use it to work out why a
      dim star’s habitable zone is tucked in close, meet the two published definitions of that zone and
      what separates them, watch an eccentric planet swing in and out of it, and read the real
      TRAPPIST-1 system against the model. The last five screens are the reason the investigation
      exists: having spent most of the hour making the habitable zone feel powerful, the investigation turns
      round and asks what being inside it actually establishes. The answer is "very little about the
      planet", and a student who leaves with that is better equipped to read an exoplanet headline than
      one who leaves able to recite the definition.`,
    priorKnowledge: [
      'That planets orbit stars, and that stars vary enormously in brightness',
      'Squaring a number, and dividing on a calculator',
      'Reading a point off a graph',
      'No physics background, no algebra beyond substituting into a stated relation',
    ],
    keyConcepts: [
      {
        heading: 'Insolation and the inverse-square law',
        body: `The energy arriving per square meter goes as L/d². The reason is geometric: a star’s
          output crosses an imaginary sphere whose area grows as the square of the radius, so the same
          energy is spread thinner. Earth receives about 1,361 W/m², which the investigation calls one Earth
          and uses as its unit throughout. Watts appear only as a secondary readout.`,
      },
      {
        heading: 'Why luminosity moves the zone',
        body: `A boundary is defined by an effective stellar flux, so the distance at which it falls
          scales as the square root of luminosity. A star a hundred times more luminous has its zone ten
          times further out. TRAPPIST-1, at 0.000553 L☉, has its zone about forty times closer in than
          the Sun’s, which is why all seven of its planets fit inside Mercury’s orbit.`,
      },
      {
        heading: 'What sets each edge',
        body: `The inner edge is the runaway greenhouse: past a certain incident flux, water vapor
          feedback runs away, the oceans end up in the atmosphere and hydrogen escapes. The outer edge
          is the maximum greenhouse: a carbon-dioxide atmosphere can only warm a surface so far before
          it scatters more light than it traps. Neither edge is a temperature; both are limits on
          incident flux that a climate model can cope with.`,
      },
      {
        heading: 'Conservative and optimistic are not moods',
        body: `The conservative zone (runaway to maximum greenhouse) comes from a climate model. The
          optimistic zone (recent Venus to early Mars) comes from what the Solar System’s own history
          rules out: Venus has had no surface water for about a billion years, Mars appears to have had
          some early on. Gravitas uses the Kopparapu et al. (2013) prescription for both, which is why
          the Sun comes out at 0.98 to 1.69 AU and 0.75 to 1.77 AU respectively.`,
      },
      {
        heading: 'Why the zone says so little about a planet',
        body: `It is computed from a star’s luminosity and temperature alone. It knows nothing about
          whether a planet has an atmosphere, has any water, or is rocky. Venus and Earth are nearly the
          same size, receive starlight within a factor of two of each other, and have surfaces four
          hundred degrees apart. That comparison is the whole argument in one line.`,
      },
    ],
    features: [
      {
        name: 'Insolation panel (steps 2, 4, 5)',
        text: 'A distance slider with presets at 0.5, 1 and 2 AU. The bar is proportional all the way down, so the falloff past 1.5 AU is visible rather than bottoming out. Step 5 carries the panel and the plot together, so no value has to be remembered from a previous screen.',
      },
      {
        name: 'Automatic plot (step 5)',
        text: 'The three recorded readings plot themselves. The validator checks that starlight × distance² is the same for every row and says so when it is, which is the inverse-square law appearing in the student’s own numbers before it is named.',
      },
      {
        name: 'Spreading panel (step 7)',
        text: 'One spherical shell at a time, with a fixed cone of starlight landing on it. As the distance goes out the patch of light grows while the energy in it does not. The readout spells out the arithmetic: the shell is 9× bigger, so each square meter gets 1/9.',
      },
      {
        name: 'Star panel (steps 10, 12)',
        text: 'Four real main-sequence stars from a faint red dwarf to five solar luminosities. The distance axis rescales with the star, which is deliberate and labeled: a red dwarf’s zone and a bright star’s zone differ by a factor of fifty.',
      },
      {
        name: 'Live Solar System with the zone drawn (steps 15, 21)',
        text: 'The main simulation, not a diagram: the Sun with Venus, Earth, Mars and Ceres on their real orbits, and the habitable zone rendered from the Sun’s own luminosity and temperature by the same module the panels use. Step 21 runs the identical system on the optimistic definition, so the inner edge visibly jumps inward while nothing else changes.',
      },
      {
        name: 'Boundaries panel (steps 18, 19)',
        text: 'Draws both the conservative and optimistic bands at once, the selected one filled and the other outlined, so switching shows exactly what moved.',
      },
      {
        name: 'Orbit panel (steps 24, 26, 27)',
        text: 'Solves Kepler’s equation, so the planet genuinely races through periapsis and crawls through the cold outer year. The starlight graph underneath is synchronized to the planet by a moving marker. Run/Pause and Reset are underneath.',
      },
      {
        name: 'TRAPPIST-1 panel (steps 30, 32)',
        text: 'All seven planets with alternating leader lines so seven labels on a compressed axis cannot collide. Planets inside the zone get a ring as well as a color, so the distinction does not depend on seeing color. Step 32 puts the panel beside a set of entry fields and has students take the readings themselves.',
      },
      {
        name: 'Live TRAPPIST-1 (step 31)',
        text: 'The real system in the simulation at about thirty times the zoom of the Solar System steps, with the zone ring drawn at the same scale as the orbits. The object inspector is unlocked for this one screen, so students can click a planet and read a period the gravity solver produced rather than one typed in. The ring label states that the star is cooler than the published fit covers.',
      },
    ],
    misconceptions: [
      {
        claim: 'Twice as far means half as much light.',
        response:
          'The commonest wrong answer at step 3, and worth collecting before step 4 rather than after. The light spreads over a surface, not along a line: four times the area, a quarter as much. Step 7 is the picture of why.',
      },
      {
        claim: 'Habitable means inhabited.',
        response:
          'Step 33 asks this directly. The zone is calculated from the star alone and says nothing about any planet in it. Watch for students using "habitable" and "inhabited" interchangeably in discussion and correct it each time.',
      },
      {
        claim: 'Every star has a habitable zone near 1 AU.',
        response:
          'Steps 12 and 13 are built to break this. One AU is Earth’s distance from one particular star. Around TRAPPIST-1 the zone sits near 0.03 AU, which students see running live at step 31.',
      },
      {
        claim: 'A planet in the green ring is Earth-like.',
        response:
          'The zone constrains one quantity, incident starlight. Step 34 gives three planets with the same insolation and very different prospects. Mars at step 15 is the version of that comparison students can see with their own eyes: inside the zone, and frozen.',
      },
      {
        claim: 'The habitable zone is a physical region of space.',
        response:
          'It is a calculated range of orbital distances, drawn as an overlay. Nothing is there. The investigation says so at step 12 and again at step 15, where the ring is visibly sitting in empty space, and the wording is worth repeating aloud.',
      },
      {
        claim: 'A planet that leaves the zone freezes immediately.',
        response:
          'Step 28 targets this. Atmospheres and oceans carry enormous heat and take a long time to change temperature. The fraction of the year inside the zone is a flag, not a forecast of the surface.',
      },
      {
        claim:
          'The optimistic definition is the one that finds more habitable planets.',
        response:
          'Step 22 is the counterexample. Widening the Sun’s zone from 0.98–1.69 AU to 0.75–1.77 AU brings in no additional Solar System world: Venus at 0.72 AU still misses the wider inner edge, by 0.03 AU. Which definition a paper uses matters for how a result is stated, not for how many planets exist.',
      },
    ],
    teachingNotes: [
      'Collect the prediction at step 3 before anyone touches the slider. "Half" is the answer most students give, and the value of step 4 depends on them having committed to it.',
      'Step 5 puts the instrument and the plot on one screen. Students who typed a distance into a starlight field get a specific warning from the validator; point them at it rather than at the answer.',
      'At step 7, have students say the area out loud at each distance before reading the third line of the readout. The sequence 1, 4, 9, 16 is the whole investigation, and it lands better spoken than read.',
      'Step 8 asks for 1/9. A student who types 0.33 has divided by three instead of nine.',
      'At step 12 the distance axis rescales when the star changes. Say this out loud: a class that reads the pixels instead of the axis will conclude that all four zones are the same size.',
      'Step 15 is the first time the investigation leaves the panels and uses the simulation itself. Give it a minute of quiet looking before asking anything. Most students will find Mars inside the ring on their own, and the surprise is worth having.',
      'Step 17 is the only written answer in the investigation. The model answer unlocks once a student has written about forty characters, so let them commit before pointing at the button. Collect a few answers aloud before anyone reveals it.',
      'Step 19 is worth doing as a class. The conservative-versus-optimistic distinction is the one place where students see that a published number depends on stated assumptions, and it transfers well beyond this topic.',
      'Steps 26 and 27 need a full lap before the fraction means anything. Students often pause too early.',
      'Step 31 unlocks the object inspector. Expect a minute of clicking; that is the point. TRAPPIST-1b should read about 1.5 days and h about 19 days, and those come out of the integrator rather than a table.',
      'Step 32 replaces what used to be a multiple choice. Students who write 4.18 for planet e have read the wrong row; the validator names the fields that are off rather than giving the values.',
      'Step 33 is the hinge of the whole investigation. If time is short, cut something from the first half rather than rushing steps 33 to 37.',
      'Step 35 has a defensible answer, but a student arguing for A or C with a good reason has understood the investigation. Reward the reasoning.',
    ],
    discussion: [
      'Mars is inside the conservative habitable zone and has no liquid water. What would have to be different about Mars for the zone’s promise to hold?',
      'The habitable zone is defined by liquid water. What does that assumption rule out, and why do astronomers make it anyway?',
      'Venus and Earth are nearly the same size and receive starlight within a factor of two of each other. Why are their surfaces four hundred degrees apart?',
      'The optimistic inner edge is set by Venus itself, and Venus sits 0.03 AU inside it. Is a definition calibrated on one example a strong definition or a weak one?',
      'Red dwarfs are by far the commonest stars, and their habitable zones are very close in. What might that closeness do to a planet, and does it rule it out?',
      'A press release calls a newly found planet "potentially habitable". What has actually been measured, and what has not?',
      'If you had one spectrum of one exoplanet, what would you most want to look for, and why?',
    ],
    extensions: [
      'Have students look up a real planet from the NASA Exoplanet Archive, find its host star’s luminosity and its semi-major axis, and place it against the zone themselves.',
      'Open the Habitable Zone Lab scenario outside the investigation, change the Sun’s mass, and watch the zone move. Ask what would happen to Earth if the Sun were ten percent more luminous, which it will be in about a billion years.',
      'Ask why a tidally locked planet is not automatically uninhabitable, and what an atmosphere would have to do for it to work.',
      'For students ready for it: the zone edges scale as the square root of luminosity, but luminosity itself scales steeply with stellar mass. Work out how the zone distance depends on mass, and why that makes low-mass stars such awkward hosts.',
    ],
    modelNotes: `The habitable-zone boundaries come from the Kopparapu et al. (2013) prescription with
      the coefficients corrected in its erratum, evaluated from each star’s luminosity and effective temperature.
      The same module draws the ring in the live simulation and the bands in the investigation panels, so a
      student who reads 0.98 AU off a panel and then looks at the ring on screen is looking at one
      calculation drawn twice. Measured stellar luminosities are used wherever a scenario carries one,
      which matters most for TRAPPIST-1: a mass-luminosity relation would put its zone out by more than
      a factor of four. Below 2,600 K the polynomial is evaluated at its own lower limit rather than
      extrapolated, and the ring says so on screen. The orbital instruments solve Kepler’s equation
      analytically rather than integrating, so the timing of an eccentric year and the fraction spent
      inside the zone are exact. Nothing in this investigation models a climate: the zone is a
      statement about incident starlight against limits from a published model, and the investigation is
      careful to say so.

      Both habitable-zone scenarios put their planets on circles, deliberately: circles keep the
      insolation measurement clean, and the real eccentricities of Earth and Mars would change
      nothing about the argument. That leaves the screens about a planet whose distance changes
      round its year with nothing live to point at, so screen 27 stands up one of its own -
      Wanderer, on a genuine ellipse of eccentricity 0.45, moved by the same gravity solver as
      everything else. The screen says so, and the scene is named again on screen 29 when the
      subject changes to TRAPPIST-1.

      Where a planet sits relative to the zone is computed by habitableZoneBounds() and
      habitableZoneStatus(), the same two functions the ring on the canvas is drawn with, so the
      investigation and the picture cannot disagree about where the edges are. Being in the zone is a
      statement about incoming starlight and nothing else: it is not evidence of water, of an
      atmosphere, or of anything living, and the investigation is careful never to say otherwise. The deeper steps (quantitative and advanced) add three instruments that stand on a separate, validated kernel (js/kernels/habitablezone/, HABITABLE_ZONE_II.md): the four limits as amounts of starlight, which refuses a star outside the fit’s 2,600 to 7,200 K range instead of evaluating at the nearest calibrated temperature as the ring does; the radius inside which a star’s tide would remove an Earth-like planet’s spin within the star’s age, from the tides kernel’s constant-Q model, given as a range over the planet’s unknown Q; and the zone of a one-solar-mass MIST model star at an age. That star is about 11 per cent brighter than the Sun at the Sun’s age, so it is marked as a model star, and no climate history is built: the zone at three ages is where a band of starlight lies, not what a planet’s climate did.`,
  },
  'butterfly-effect': {
    topic: 'Deterministic chaos and the limits of prediction',
    difficulty: 'Introductory',
    placement:
      'After Newtonian gravity and orbits, and after students have run at least one two-body scenario. It needs no calculus and no differential equations, only logarithms. It works particularly well immediately after a unit on the two-body problem, because the whole investigation is built on the contrast: the one problem that is solved exactly, against the one next door that is not.',
    overview:
      'The investigation is four measurements in a fixed order, and the order is the argument. First, two identical runs, which come out identical to the last decimal and establish that the engine is deterministic - so nothing later can be blamed on randomness. Second, a two-body system given a tiny nudge, which comes apart steadily in proportion to time; the instrument refuses to call this chaos and says why, which is the single most transferable idea in the investigation. Third, the same nudge in a three-body system, which comes apart exponentially, and the students measure the e-folding time. Fourth, the same comparison repeated with a smaller timestep and a different integrator, which is what turns the result from a property of the software into a property of the physics. It closes on the claim that "three bodies means chaos", which is false, and on the difference between a classroom estimate and a Lyapunov exponent.',
    priorKnowledge: [
      'Newtonian gravity and orbital motion at a qualitative level',
      'What a logarithm is, and that a straight line on a log axis means exponential growth',
      'That a simulation advances time in discrete steps',
      'Helpful but not required: having seen the Binary Pair scenario before',
    ],
    keyConcepts: [
      {
        heading: 'Deterministic is not the same as predictable',
        body: 'The equations fix the future completely from the present, which is why two runs from identical numbers are identical. Prediction additionally requires knowing the present, and knowledge of the present is always approximate. In a chaotic system that approximation grows exponentially, so a perfectly deterministic system becomes unpredictable in practice. Students who miss this distinction usually think the computer is adding noise; the reproducibility control at step 4 is there to close that door before it opens.',
      },
      {
        heading: 'Exponential growth, not merely growth',
        body: 'Two nearly identical two-body orbits also separate, because a small change alters the period slightly and the two runs drift out of phase. That separation grows in proportion to time. Chaos means the separation grows by a fixed factor per unit time, which is a different function and looks different on a log axis. The investigation measures both cases with the same instrument so the comparison is direct.',
      },
      {
        heading: 'An e-folding time, and what it buys',
        body: 'The fitted slope of log(separation) against time gives a timescale tau on which errors grow by a factor of e. Its practical meaning is the cruel one: improving the initial measurement by a factor f buys only ln(f) extra e-folding times. A thousandfold better measurement buys about seven. This is why long-range prediction of a chaotic system is impossible rather than merely difficult.',
      },
      {
        heading: 'Numerical refinement as evidence',
        body: 'A computed divergence is only physical if it survives being computed better. The investigation requires the comparison to be repeated at a smaller timestep and with a different integrator, and the widget reports the spread. If the answers disagree, the correct report is "numerically unresolved" and no number at all - not the average, and not the value from the fanciest integrator.',
      },
    ],
    features: [
      {
        name: 'The divergence instrument (steps 4, 8, 13, 20, 25)',
        text: 'Reads the two runs out of the A/B Bench, computes the separation between them at each moment of simulated time, and plots it on linear and logarithmic axes. It classifies the behavior - identical, bounded, linear, exponential - and quotes an e-folding time only when the log-linear fit clears its thresholds: at least three e-folds of range, at least ten points, r-squared of at least 0.98, and a window spanning at least two e-folding times. The fitted interval is shaded on the plot, so the estimate is never shown without the data it came from. It also always reports how well a straight line fits, which is what separates drift from chaos.',
      },
      {
        name: 'The A/B Bench',
        text: 'Provides the capture, the exact restore and the paired recording. The perturbation is applied to the captured state rather than to the live simulation, so it is stored with the experiment, printed in the report and carried in a share link. Students who have not met the bench before will need a few minutes on steps 3 and 4.',
      },
      {
        name: 'The Three-Body Sensitivity Lab scenario',
        text: 'Three six-solar-mass stars on Lagrange\u2019s equilateral solution, circumradius 0.5 AU, rotating once per 26.7 simulated seconds. Star merging is off and the bodies never come within eight times the sum of their drawn radii, so nothing is removed mid-experiment and the divergence measure keeps all three identities for the whole run.',
      },
    ],
    misconceptions: [
      {
        claim: 'Chaos means the simulation is adding randomness.',
        response:
          'Step 4 settles this before the argument starts: two runs from identical starts are identical to every decimal place. If a student still says this later, send them back to that measurement rather than arguing.',
      },
      {
        claim: 'Any two runs that come apart show chaos.',
        response:
          'The two-body control at step 8 comes apart by a factor of about a hundred and is not chaotic. The distinguishing feature is the shape - proportional to time versus a fixed factor per unit time - which is why the instrument reports the straight-line fit alongside the exponential one.',
      },
      {
        claim: 'The divergence is just accumulated rounding error.',
        response:
          'A fair objection, and the reason steps 18 to 21 exist. The answer is refinement: the e-folding time is unchanged when the timestep is halved and when the integrator is swapped. Worth noting that the objection is right about some systems - two of the configurations considered for this lab failed exactly this test and were rejected.',
      },
      {
        claim: 'Every three-body system is chaotic.',
        response:
          'Step 22. Jupiter\u2019s Trojans sit at a stable equilateral configuration and have for billions of years, and the Chenciner-Montgomery figure-eight orbit is a stable three-body solution with equal masses. Chaos is a property of a configuration, not of a body count.',
      },
      {
        claim: 'A bigger perturbation makes the system more chaotic.',
        response:
          'Step 25 is the experiment that settles it. Changing the perturbation size moves the horizon - when the runs become visibly different - and leaves the growth rate alone. The rate belongs to the system.',
      },
      {
        claim: 'The measured number is the Lyapunov exponent.',
        response:
          'It is an estimate of a local growth rate over a finite window from one perturbation in one direction. The true exponent is an infinite-time limit averaged over the attractor. Step 26 says this explicitly; it is worth repeating aloud, because the distinction is exactly the kind that gets lost between the lab and the write-up.',
      },
    ],
    teachingNotes: [
      'Steps 4 and 8 are the investigation. If the room is short of time, cut from steps 22 to 25, never from the reproducibility control or the two-body case: without them the three-body result is a light show rather than an argument.',
      'Budget generously for step 3. Most students meet the A/B Bench here for the first time, and the capture-record-restore cycle takes a couple of attempts to become automatic. Demonstrating it once on the projector saves fifteen minutes across a class.',
      'Runs of about forty seconds are enough. Longer runs do not improve the measurement - the separation saturates once the stars have rearranged - and the instrument will simply exclude the flat tail from the fit.',
      'A common failure at step 13 is recording two runs of very different lengths, which shrinks the overlap the instrument can compare. The widget reports the overlap it used; point students at that line rather than at their result.',
      'At step 20, insist that only one thing changes at a time. A student who halves the speed and switches integrator together has run a valid experiment about neither.',
      'The theoretical e-folding time for this configuration is sqrt(2)/n = 6.0 simulated seconds. Measured values come out around 6.9. That 15% gap is honest and worth discussing: the fit covers a finite window, the perturbation is finite rather than infinitesimal, and the unstable eigenvalue has an oscillatory part the fit averages over.',
      'If a class is comfortable with logarithms, step 17 is the place to slow down. The result that error reduction buys time only logarithmically is the single most useful thing in the investigation for anyone who will later meet weather models, ephemerides or orbit determination.',
    ],
    discussion: [
      'The simulation is exactly reproducible and its long-term behavior cannot be predicted. Where exactly does the unpredictability live, if not in the equations?',
      'Weather forecasts are useful for about a week. What would have to be true for them to be useful for a month, and is it achievable in principle?',
      'If improving your measurement by a factor of a thousand buys seven e-folding times, what does that say about the value of ever more precise initial data for a chaotic system?',
      'The two-body problem is exactly solvable and the three-body problem is not. Is that a fact about the universe or a fact about mathematics?',
      'Jupiter\u2019s Trojan asteroids sit in a three-body configuration that has been stable for billions of years. What distinguishes their situation from the one measured in this investigation?',
    ],
    extensions: [
      'Have students estimate the Lyapunov time of the inner Solar System from published values (a few million years) and work out the corresponding predictability horizon for planetary positions. Compare with the age of the Solar System.',
      'Ask students to design a configuration they predict will not be chaotic, build it in the sandbox, and test it with the same paired-run method. A hierarchical triple with a distant third body is the usual attempt, and it is a productive near-miss.',
      'Repeat the three-body measurement with unequal masses - one star much heavier than the other two - and see whether Gascheau\u2019s inequality predicts the outcome correctly.',
      'For a class that has met numerical methods: compare the energy drift reported in the readout across the three integrators over the same run, and connect it to why symplectic integrators are preferred for long orbital integrations even though RK4 is locally more accurate.',
    ],
    modelNotes:
      'The scenario is Lagrange\u2019s equilateral solution of the three-body problem with three equal masses of 6 solar masses at a circumradius of 0.5 AU, rotating at the exact rate omega = sqrt(G*3m/L^3) = 0.2354 rad per simulated second. It is linearly unstable by Gascheau\u2019s criterion, and the theoretical e-folding time of the unstable mode is sqrt(2)/omega = 6.0 simulated seconds. The divergence measure is the configuration-space separation between the two runs, sqrt(sum over bodies of |r_A - r_B|^2), with bodies matched by their stable object identities and samples aligned by simulated time; a normalized phase-space version including velocities gives the same growth rate to better than one per cent. The fit thresholds are in js/chaos/divergence.js and are deliberately strict, because a confidently wrong Lyapunov number is worse than none. Two other classic configurations were tested against this engine and rejected: the Pythagorean (Burrau) problem, whose close approaches trigger a merger and remove a body, and a near-figure-eight triple, whose e-folding time moved by orders of magnitude between integrators. Both rejections are recorded in the comment above the scenario in js/ui.js.',
  },
  tides: {
    topic: 'Gravity and tides',
    difficulty: 'Introductory',
    placement:
      'Immediately after Newtonian gravity and the inverse-square law have been introduced, and before or instead of a lecture treatment of tides. It also works late in the term as the bridge between everyday gravity and compact objects, since the last third is a tidal disruption event done honestly.',
    overview: `Students build the whole subject out of one subtraction. They look at the gravitational
      pull the Moon exerts on three points of the Earth, notice the three numbers differ by about seven
      percent, subtract the pull on the center, and discover the two bulges falling out of the arithmetic
      rather than being asserted. They then measure both scaling relationships themselves - one power of
      companion mass, three powers of separation - and use them to predict, correctly, that the Moon beats
      the Sun. The second half turns the same difference against a body's own gravity, which produces the
      Roche limit as a competition the student sets up rather than a formula they are handed, and closes on
      a tidal disruption event with the approximations stated out loud. The single most important outcome
      is that "tides are caused by strong gravity" is replaced by "tides are caused by unequal gravity".`,
    priorKnowledge: [
      'That gravity weakens with distance, and ideally that it does so as an inverse square',
      'That the Moon orbits the Earth, and that the Earth and Moon both orbit under mutual gravity',
      'Reading a value off a slider-driven panel and plotting a point',
      'Cubing a number on a calculator. No algebra is derived and no calculus is used',
    ],
    keyConcepts: [
      {
        heading: 'A tide is a residual, not a force',
        body: `The body as a whole accelerates at the rate the pull on its center of mass dictates, and
          carries everything in it along at that rate. What deforms the body is the local acceleration
          minus the center's. On the near side that residual points toward the perturber; on the far side
          it points away, because the far side is pulled less than average and so lags behind the shared
          motion. Nothing pushes the far side. This framing - free fall, then subtract - is what makes
          the two bulges obvious instead of paradoxical, and it is worth insisting on the word
          "difference" every time the class says "tide".`,
      },
      {
        heading: 'One power of mass, three of distance',
        body: `The tidal acceleration across a body of radius R at separation d from a mass M is about
          2GMR/d³. Students measure the M and the d dependences separately in steps 10 and 14 and never
          see the expression until step 12. The inverse cube is the surprising half: an inverse-square
          pull differenced across a small offset picks up one extra power of distance. The practical
          consequence, which is the through-line of the whole second half, is that proximity beats mass
          decisively. The Sun outweighs the Moon by 27 million and loses the tidal contest by a factor
          of 2.2.`,
      },
      {
        heading: 'The Roche limit is a competition, not a radius',
        body: `Setting the tidal stretch at a body's surface equal to that body's own surface gravity
          gives d = 2^(1/3)·R_sat·(M/m)^(1/3), which is exactly the classical rigid Roche limit. Written
          with densities it is the more familiar 1.26·R_primary·(ρ_primary/ρ_sat)^(1/3). The satellite's
          radius cancels: doubling a moon's size doubles both the stretch across it and its own surface
          gravity. What survives is the primary's mass and the satellite's density, which is why there
          is no single Roche radius for a planet and why step 25 asks for exactly that.`,
      },
      {
        heading: 'Rigid and fluid limits bracket a real answer',
        body: `A deformable body stretches as it approaches, which lengthens the lever the tide acts on,
          so it disrupts further out than a body that holds its shape. The fluid coefficient is about
          2.44 against the rigid 1.26, so the two limits differ by nearly a factor of two. The gap is
          physics, not error bars, and the investigation draws both arcs rather than one line. Below the scale
          where self-gravity dominates, material strength takes over entirely and the argument does not
          apply at all: a boulder is safe at any distance.`,
      },
    ],
    features: [
      {
        name: 'The three-arrow panel (steps 3, 6)',
        text: 'The centerpiece. At step 3 it draws the three pulls in true proportion, which makes them look identical on purpose; at step 6 it adds a second row showing what is left after the center is subtracted, and states the magnification factor between the rows on the panel. Students who see only the second row learn a diagram; the pairing is what teaches the mechanism.',
      },
      {
        name: 'Reading the exponent (steps 10, 11)',
        text: 'The plot shows the curve the students’ own points make. The halving question asks for the factor from those readings; Log axes will straighten it. Most classes recognize the inverse cube here.',
      },
      {
        name: 'The two-bar balance (steps 25, 27)',
        text: 'Green is the body’s own surface gravity, red is the tidal stretch. The distance slider moves only the red bar and the density slider only the green one, so the competition is easy to reason about. The crossing point the student finds is the Roche limit, and it is named only after they have measured it.',
      },
      {
        name: 'The Saturn Roche panel (steps 29, 30)',
        text: 'Two arcs, one for a body with no strength and one for a body that keeps its shape, against Saturn’s real ring geometry. Changing the density moves both arcs a long way, which is the argument that a Roche limit is not one distance. At high density the inner arc falls inside Saturn and the panel says so in words rather than clipping it.',
      },
      {
        name: 'Tidal radius against horizon (step 34)',
        text: 'A logarithmic drawing of the two lengths as the black hole mass runs from ten to a billion solar masses, with presets for a stellar-mass hole, Sagittarius A*, and a giant where the star is swallowed whole. The crossover near 1.6 × 10⁸ solar masses is stated on the panel.',
      },
    ],
    misconceptions: [
      {
        claim: 'Tides are caused by the Moon’s gravity being strong.',
        response:
          'They are caused by it being unequal. The single best counterexample is in the investigation at step 16: the Sun pulls the Earth about 180 times harder than the Moon does and raises less than half the tide. If a class takes away only one correction, this is the one.',
      },
      {
        claim:
          'The Moon pushes on the far side of the Earth, or gravity reverses there.',
        response:
          'Step 7 tests this directly. The far side is pulled toward the Moon like everything else, just less than the center is, so relative to the planet’s shared free-fall motion it lags. The outward arrow is what is left after a subtraction, not a force. Watch for students who accept the arithmetic and still narrate a push.',
      },
      {
        claim:
          'The far-side bulge is centrifugal force from the Earth’s rotation.',
        response:
          'This one is stubborn because it appears in older textbooks. Two bulges appear for a non-rotating Earth held at a fixed distance too. Rotation is what carries an observer through the bulges twice a day; it is not what creates them. Offer the thought experiment of an Earth that does not spin.',
      },
      {
        claim:
          'Halving the distance quadruples the tide, because gravity is inverse-square.',
        response:
          'It multiplies it by eight. The pull does go as the inverse square, but the tide is a difference between two pulls, and closing in makes the two distances differ by a larger fraction as well as making both pulls stronger. Step 9 collects the wrong prediction on purpose and step 10 refutes it with the student’s own table.',
      },
      {
        claim:
          'The Roche limit is a fixed radius around a planet, inside which everything is destroyed.',
        response:
          'It depends on the density of what is falling in as well as on the planet, and there are two of them, bracketing rigid and deformable behavior. Step 24 moves the limits by changing only the material. Step 26 adds that small bodies held together by material strength are exempt entirely.',
      },
      {
        claim: 'Crossing the Roche limit makes a body explode.',
        response:
          'Disruption takes time and sheds material from the ends first. Shoemaker-Levy 9 passed inside Jupiter’s limit in 1992 and became a line of about twenty fragments rather than a cloud. Step 26 is built around this, and it is the natural place to show the Hubble image if you have it.',
      },
    ],
    teachingNotes: [
      'Steps 3 and 6 are the investigation. If the room is short of time, cut from the middle third, never from here. Consider projecting step 6 and doing the subtraction out loud with the class before letting them work on.',
      'Step 5 collects the wrong prediction deliberately. Do not correct it in the room before step 6; the commitment is what makes the reveal land, and predictions are never graded on correctness.',
      'Step 10 is the longest screen. Four rows is the target but two are enough for the transform to work, so a student who is behind should be told to fill two and press the transform button rather than to hurry through four.',
      'Step 12 introduces 2GMR/d³ after both the prediction and the distance measurement. Students who have seen the expression before will want to skip ahead to it; the measurement is worth more than the formula and is where the retention is.',
      'Step 19 is the first written answer and the one worth grading by hand. The discriminator is whether the student compares the far side with the center. "It is pulled less" alone is only half the answer.',
      'Step 27 runs the live disruption scenario. Expect students to over-read it. The screen says explicitly that Gravitas sheds debris by a rule rather than computing fluid flow, and it is worth repeating that out loud, because this is the one place in the investigation where the picture is more dramatic than the physics behind it.',
      'Step 29 is the summative written answer and maps directly onto the three learning objectives about cause, scaling and disruption. It grades quickly against the rubric.',
    ],
    discussion: [
      'The Sun pulls the Earth about 180 times harder than the Moon does and raises less than half the tide. What does that tell you about the difference between a quantity and its gradient?',
      'Tidal locking means the Moon shows us one face. What would have to be true for the Earth to show the Moon one face as well, and how long would it take?',
      'Io is kept molten by being kneaded. Where else in the Solar System might tidal heating matter, and what would you look for as evidence?',
      'The largest black holes swallow Sun-like stars whole, so they produce no flare. How would you go about finding a black hole that never tears anything apart?',
      'A Roche limit needs two objects to be stated. What other astronomical "limits" turn out to be relationships between two things rather than properties of one?',
    ],
    extensions: [
      'Have students look up a tide table for a real coastline and identify the spring and neap cycle in it, then check the dates against the phases of the Moon. The agreement is good; the two-hour offsets from local geography are a useful second conversation.',
      'Ask for the Roche limit of the Earth for a body of a given density, worked by hand from d = 1.26·R_Earth·(ρ_Earth/ρ_body)^(1/3), and compare with what the panel at step 22 reports. It is one cube root and it closes the loop between the measurement and the textbook formula.',
      'For students with calculus: differentiate GM/r² with respect to r and show that the leading term of the difference across a small offset R is 2GMR/d³, which is where the factor of two and the extra power of distance come from.',
      'Look up the light curve of a real tidal disruption event and ask what part of it the Newtonian estimate in step 28 does and does not predict. The timing of the peak is roughly accessible; the luminosity is not.',
    ],
    modelNotes: `The tidal and Roche calculations in this investigation are computed in js/tidalPhysics.js from the
      masses and separations shown, using the standard Newtonian expressions, and they are unit-tested
      against published values: the lunar tide at 1.10 × 10⁻⁶ m/s², the Earth-Moon rigid and fluid Roche
      limits at about 9,500 and 18,400 km, and the swallow-whole black hole mass at 1.6 × 10⁸ solar masses.
      What the simulation itself does is Newtonian N-body integration of point masses. It does not deform
      bodies, does not model internal friction, and does not evolve rotation under tidal torques, so tidal
      locking is presented at step 18 as a conceptual account and explicitly labeled as one. In the live
      disruption scenario at step 27 the engine sheds debris particles from a body that passes inside a
      threshold radius and then integrates those particles normally; that is a rule producing a plausible
      geometry, not hydrodynamics. There is no fluid, no pressure, no shock heating and no radiative
      transfer anywhere in Gravitas, and the deformation drawn in the Roche panel is an illustration of the
      outcome rather than a calculation of it. Step 28 states the same caveat for the compact-object case,
      where general relativity would also matter near the horizon and is not used. Every one of these
      limitations is named on the screen where it applies rather than only here.`,
  },
  'power-law-gravity': {
    topic:
      'What depends on the inverse-square form of gravity, and what does not',
    difficulty: 'Introductory',
    placement:
      'After Kepler’s laws, and ideally after any investigation in which conservation of momentum or angular momentum has been stated. It is the natural follow-up to a treatment that presents Kepler’s laws as facts about the Solar System, because it asks what those facts were consequences of. No calculus is required: the exponent is moved with a slider and every result is read off an instrument. The one piece of mathematics students do themselves is recognizing a linear pattern in four numbers and extrapolating it.',
    overview:
      'One exponent is moved and everything else is held fixed. Students measure three things and sort them into two piles. The closed elliptical orbit and the 3/2 slope of period against radius both move the instant the exponent does, and are therefore properties of the inverse square rather than of gravity in general. Conservation of momentum, angular momentum and energy do not move at all, because they follow from the force being pairwise and central - neither of which was changed. The investigation also rehearses one general method: a simulated result is not believed until the timestep has been refined and it has stayed put.',
    priorKnowledge: [
      'Newton’s law of gravitation as an inverse-square law, at the level of "the force falls off as one over distance squared"',
      'Kepler’s first and third laws as statements about orbits, without derivation',
      'That momentum and angular momentum are conserved quantities',
      'Comfort reading numbers in scientific notation, since the conservation readouts are around 1e-15',
      'Helpful but not required: having seen a log-log plot',
    ],
    keyConcepts: [
      {
        heading: 'Why the law needs a reference radius',
        body: 'This is the concept most likely to be skipped and it is load-bearing. Written as a = GM/r^n, the exponent is not a physical parameter: the departure from Newton is r^(2-n), which depends on the unit distance is measured in, and most of its effect is that gravity got globally stronger or weaker. That is a change students could produce by altering G instead, so an experiment built on it would not be about the exponent at all. Anchoring the law at r0 = 1 AU, where it is Newtonian for every n, makes the exponent a statement about the shape of the field. Students who understand only this have got the most transferable idea in the investigation.',
      },
      {
        heading: 'Bertrand’s theorem, informally',
        body: 'Only two central force laws give closed orbits for every bound orbit: the inverse square and the linear spring. Everything else precesses. The investigation does not prove this - it measures it at four exponents and names the theorem - but it is worth stating in class, because it converts "the ellipse turned" from a curiosity into a general result with a date on it (Bertrand, 1873).',
      },
      {
        heading: 'The period-radius slope as a discriminator',
        body: 'For a central acceleration going as r^-n, circular orbits satisfy P proportional to r^((n+1)/2), so the slope of log P against log r reads the exponent directly. What makes this the investigation’s quantitative centerpiece is that changing G shifts the line without tilting it. Almost everything else measurable about an orbit responds to gravity simply being stronger or weaker; the slope responds only to the exponent, which is exactly the property that makes a measurement evidence about the form of a law.',
      },
      {
        heading: 'Refinement as the test of a simulated result',
        body: 'Integration error depends on the timestep; physics does not. The investigation has students change the timestep by a factor of eight and find the precession unchanged to five decimal places, with an n = 2 control that reads zero throughout. This is the single most transferable habit in the investigation and it generalises far beyond gravity.',
      },
      {
        heading: 'Why the conservation laws survive',
        body: 'Momentum is conserved because each pair of bodies receives one force magnitude applied in opposite directions - Newton’s third law, which says nothing about distance. Angular momentum is conserved because the force lies along the line joining the bodies, so it exerts no torque about the center, which is also true for any radial dependence. Energy is conserved because the force depends only on position. None of the three mentions the exponent. Students frequently expect all of mechanics to fail together, and separating what did from what did not is the point of the investigation.',
      },
      {
        heading: 'The potential belongs to the force',
        body: 'A genuine trap, and worth the two minutes. The familiar -GMm/r is the potential of the inverse-square law specifically. Used with any other exponent it reports an energy violation that is not there. The instrument computes the potential matching whichever law is active; a student who later writes their own simulation and finds energy drifting should check this before concluding anything.',
      },
    ],
    features: [
      {
        name: 'Apsidal precession, measured (steps 4–5)',
        text: 'Integrates a two-body orbit with a fourth-order scheme and locates each periapsis by fitting a parabola through the three samples around it, so the answer is not quantized by the timestep. Reports degrees per radial period, with the near-circular analytic estimate beside it and labeled as an approximation.',
      },
      {
        name: 'Timestep refinement (step 8)',
        text: 'Runs the same orbit at four timesteps spanning a factor of eight and reports the spread. At n = 2.2 all four agree to about five decimal places; at n = 2 all four read zero.',
      },
      {
        name: 'Period against radius (steps 11–12)',
        text: 'Six circular orbits spanning a factor of 7.5 in radius, each launched at the correct circular speed for the active law rather than the Newtonian one, with periods timed from the integration and a least-squares fit through the logarithms.',
      },
      {
        name: 'Conservation bench (step 15)',
        text: 'Three unequal masses, all free to move, with pair forces applied equally and oppositely by construction. Reports momentum, angular-momentum and energy drift, the last computed from the potential belonging to the active law.',
      },
      {
        name: 'Accessible readouts throughout',
        text: 'Every instrument reports as a list of labels and values. There is no number in this investigation that exists only as a drawing, and the plot in step 11 carries its own data table.',
      },
    ],
    misconceptions: [
      {
        claim:
          'A small change in the exponent must produce a small change in the orbit.',
        response:
          'Step 4. Two and a half percent in n gives nine degrees of precession per orbit, and twenty percent gives forty-three. The response of the orbit is not proportional to the change in the law, and the anchoring at r0 means this cannot be dismissed as gravity simply having got stronger.',
      },
      {
        claim: 'Orbits are ellipses because that is what gravity does.',
        response:
          'Steps 4 and 6. Orbits are ellipses because gravity is inverse-square. Under any other exponent the orbit is still bound and still periodic in radius, but the ellipse turns. Bertrand’s theorem says only two laws in the whole family give closed orbits.',
      },
      {
        claim: 'Precession in a simulation means the simulation is inaccurate.',
        response:
          'Steps 7–9. This is a reasonable suspicion and the investigation takes it seriously rather than dismissing it. Refinement settles it: the precession is unchanged across a factor of eight in timestep, and the Newtonian control reads zero throughout.',
      },
      {
        claim: 'If you break one law of physics the rest go with it.',
        response:
          'Steps 14–16. Kepler’s first and third laws break immediately; momentum and angular momentum do not move at fifteen decimal places. Which laws survive, and why, is the substance of the investigation.',
      },
      {
        claim: 'Energy is not conserved when the force law is changed.',
        response:
          'Step 17. Energy is conserved. What fails is the formula -GMm/r, which is the potential of the inverse-square law and of nothing else. This misconception is worth surfacing deliberately because it is a mistake students will make later in their own code.',
      },
      {
        claim:
          'This is how modified-gravity theories work, or this explains Mercury.',
        response:
          'Step 21 addresses both explicitly. The power law with a reference radius is a teaching instrument, not a proposal about the universe; Mercury’s anomalous precession is general relativity, which is not a change to the exponent. The resemblance is a good discussion opening and a bad conclusion.',
      },
    ],
    teachingNotes: [
      'Step 2 is the one to protect if time is short. A student who leaves without understanding why the reference radius is necessary has done a different and much weaker experiment.',
      'The n = 1.8 preset, which precesses backwards, is worth dwelling on. Students expect "wrong gravity" to mean "stronger gravity" and a retrograde result breaks that.',
      'The conservation readouts are around 1e-15. Some students read this as "small but not zero, so it nearly failed". It is the precision of double-precision arithmetic itself, and saying so once prevents the misreading.',
      'Step 12 asks for a prediction at n = 2.9 and the instrument goes to 2.9, so students can check themselves. Let them.',
      'The investigation never drives the bodies on the canvas. The instruments are a separate contained model, and the Solar System on screen stays Newtonian throughout. Say so if asked, because a student who thinks the visible planets are precessing has been misled.',
      'Good pairing: run this immediately after an investigation in which Kepler’s third law was presented as a law, and open by asking what it was a consequence of.',
      'The n = 3 boundary in step 19 is a genuine stability result and a good extension for a stronger group, but it is not needed for the main argument and can be cut.',
    ],
    discussion: [
      'The exponent in Newton’s law is measured to be 2 to about one part in a billion. What would it take to convince you it was 2.000000001 rather than exactly 2, and would the difference matter?',
      'The slope of log P against log r changes when the exponent changes but not when G changes. What other measurements can you think of that are sensitive to the form of a law but not to its strength?',
      'Momentum and angular momentum survived a change that broke both of Kepler’s laws. What does that suggest about which of these statements is the more fundamental?',
      'A student reports that their own orbital simulation loses energy steadily over time. What are the three things you would ask them to check, and in what order?',
      'Mercury’s orbit precesses by more than Newtonian gravity predicts, and that turned out to be evidence for general relativity rather than for a different exponent. What would have distinguished the two hypotheses observationally?',
      'The instrument refuses to go to n = 3. Is stopping a student short of a regime where the physics becomes pathological good teaching or an evasion?',
    ],
    extensions: [
      'Have students derive slope = (n+1)/2 from v^2/r = a(r) and P = 2*pi*r/v. It is three lines of algebra and turns a measured pattern into a prediction.',
      'Ask what the potential energy function is for a general exponent, and have them check by differentiating that it gives back the force. The investigation asserts the result; deriving it is a good exercise for a class with calculus.',
      'Set the exponent to 2.9 and ask students to estimate how many orbits it takes for the ellipse to turn all the way round. Then check.',
      'Investigate the other closed-orbit case in Bertrand’s theorem by asking what a force proportional to r rather than to 1/r^2 would do - the answer, an ellipse centered on the star rather than focused on it, is a good surprise.',
      'For a class that has met Noether’s theorem: which symmetry does each surviving conservation law correspond to, and is anything in this investigation evidence for that correspondence or merely consistent with it?',
    ],
    modelNotes:
      'The instruments run a contained model in js/powerLawGravity.js. It integrates its own two-body and three-body problems and never touches the main engine, so every ordinary Gravitas scenario remains Newtonian and the Solar System visible during this investigation is not affected by the exponent. The law is a(r) = GM * r0^(n-2) / r^n with r0 = 1 AU, which is exactly Newtonian at n = 2 and exactly Newtonian at r = r0 for every n. The potential used for the energy readout is the one belonging to that force, verified by differentiation in tests/powerLawGravity.test.js rather than transcribed. The near-circular precession relation shown beside the measurement is an approximation valid for small eccentricity; at the eccentricity the investigation runs it agrees with the integrated orbit to about one percent, and it is labeled as an estimate everywhere it appears. This is a controlled experiment, not a theory of gravity, and the investigation says so in its closing step.',
  },
  'when-orbits-lock': {
    topic: 'Mean-motion resonance, and what counts as evidence for it',
    difficulty: 'Introductory',
    placement:
      'After Kepler’s laws and after students are comfortable with the idea that an orbit has a period and a shape. It sits naturally beside a unit on the Solar System’s architecture, and it is the obvious companion to any treatment of planetary migration or the asteroid belt. No calculus, no differential equations; the only new mathematical object is an angle built as an integer combination of other angles, and the investigation derives it rather than asserting it.',
    overview:
      'The investigation takes away the definition students will already have met - "the periods are in a small whole-number ratio" - and makes them find a replacement. It does this with a counter-example from the same system: Callisto’s period ratio with Ganymede is 0.03% from 7:3, ten times closer to a small ratio than Pluto’s is to 3:2, and Callisto is in no resonance at all. From there it builds the resonant angle, shows what libration and circulation look like, and applies the test to three real systems: the Galilean Laplace resonance, Pluto’s 3:2 with Neptune, and Jupiter’s Trojans as a 1:1 co-orbital. Each has a control alongside it that fails the test, so every positive result is paired with a negative one measured by the same instrument in the same run.',
    priorKnowledge: [
      'That an orbit has a period, and that the period depends on the size of the orbit',
      'That the planets and moons all go round in more or less the same plane and the same direction',
      'Comfort with degrees and with the idea of an angle wrapping round at 360',
      'Helpful but not required: having met the phrase "orbital resonance" before, correctly or otherwise',
    ],
    keyConcepts: [
      {
        heading: 'Small-integer ratios are cheap',
        body: 'There are about thirty fractions with denominator ten or less in any unit interval, so an arbitrary period ratio lands within a percent or two of one by accident. The investigation makes this quantitative rather than rhetorical: the instrument reports how much closer than chance each measured ratio is, and the largest figure in the whole investigation - twenty-five times closer than chance - belongs to Callisto, which is not resonant. Students should leave unable to accept a near-rational ratio as evidence on its own.',
      },
      {
        heading: 'A resonant angle, and why it is built the way it is',
        body: 'The physical question is whether conjunctions keep happening in the same place relative to the orbits. A combination like 3λ_outer − 2λ_inner − ϖ_outer answers it: if the periods are in a 3:2 ratio the two fast terms advance at the same rate and cancel, leaving a slow angle that tracks the conjunction geometry. The coefficients must sum to zero, which is not a convention but a requirement - a combination that does not sum to zero changes value when you rotate your coordinate axes, and would be measuring the frame rather than the orbits.',
      },
      {
        heading: 'Libration versus circulation',
        body: 'A resonant angle does one of two things. Circulation means it runs through all 360 degrees, the conjunctions take up every geometry in turn, and the perturbations average away. Libration means it swings about a fixed value and never completes a circuit, the conjunctions repeat, and the perturbations accumulate in the same sense. That is the lock, and it is the only evidence for one.',
      },
      {
        heading: 'The third answer, and why an instrument needs one',
        body: 'A short record of a slowly circulating angle and a short record of a slowly librating one are indistinguishable. The instrument therefore reports libration, circulation or inconclusive, and it is willing to stay inconclusive for the whole of a class-length run. When it does, it reports the bound it has established - "any circulation would take more than a thousand conjunction cycles" - which is a real result. Students often read the refusal as a malfunction; it is the most transferable idea in the investigation.',
      },
      {
        heading: 'The rotating frame',
        body: 'Nothing about the Trojans is visible from outside. In the inertial frame a Trojan traces the same orbit Jupiter does, and the fact that it stays 60 degrees ahead is invisible. Rotate with Jupiter and the tadpole draws itself. This is worth naming as a general move rather than a trick for this one case: choosing the frame in which the interesting quantity stands still is most of what makes a dynamical problem tractable.',
      },
    ],
    features: [
      {
        name: 'Measured periods and the ratios between them (steps 3, 4)',
        text: 'Measures each body’s period from its own orbit and averages over the whole record, so the numbers settle within a few orbits and are quoted to five figures. For each adjacent pair it reports the ratio, the nearest ratio of small whole numbers found by continued fractions, the percentage offset, and - the figure that matters - how much closer than chance that offset is. The continued-fraction search will find a ratio for any number at all, which is the trap the investigation springs.',
      },
      {
        name: 'The resonant angle (steps 14, 18, 20, 23, 31)',
        text: 'Plots the argument twice: wrapped into a single turn, where a circulating angle visibly visits every value, and unwrapped, where a circulation is a ramp and a libration is a wave. It classifies the record as libration, circulation or inconclusive, reports the center, amplitude and period when it can, and reports the circulation period it has ruled out when it cannot. Short-period ripple is averaged over one conjunction cycle before the classification is made, because without that averaging a slowly drifting angle with a wobble reads as a tidy libration.',
      },
      {
        name: 'Conjunctions (steps 9, 25)',
        text: 'Every line-up in the run, plotted twice: by direction in the sky and by where the outer body was on its own orbit. Circular statistics, so the mean of 1 and 359 degrees is 0. The length of the arrow is how tightly the events cluster. For Pluto the second dial clusters at a true anomaly of 180 degrees, which is aphelion, and that is the protection mechanism seen directly.',
      },
      {
        name: 'The rotating frame (steps 28, 29)',
        text: 'The system as seen from a frame turning with the secondary, normalized so the secondary is at unit distance and L4 and L5 are exactly the corners of the equilateral triangles. Each body’s track is rebuilt from the record every frame rather than accumulated, so it is always drawn in the frame as it stands now.',
      },
      {
        name: 'The four scenarios',
        text: 'Galilean Resonance and Broken Laplace Resonance are a matched pair differing in one number. Pluto and Neptune and Jupiter Trojans are at true scale, so every distance and period the interface reports for them is the real one. The Jovian pair is a scale model - distances a hundred times life size, clock a thousand times faster - because Io’s orbit at true scale is smaller than Jupiter is drawn; the scenario summary says so, and every ratio, eccentricity and angle is untouched by it.',
      },
    ],
    misconceptions: [
      {
        claim:
          'The periods being in a small whole-number ratio is what a resonance is.',
        response:
          'Callisto, at step 5. Its ratio with Ganymede is 0.03% from 7:3 and it is in no resonance; Ganymede’s ratio with Io is 1.1% from 4:1 and the two are locked as tightly as anything in the Solar System. Sorting the four cases by ratio quality and by resonance gives different orders, which is step 32.',
      },
      {
        claim: 'The periods in a resonance are exactly commensurate.',
        response:
          'The measurement at step 3 gives 2.0075, not 2. A resonance holds a system near a commensurability, in a band of finite width; the width for Europa is about a part in a thousand, which the broken control at step 18 demonstrates by stepping ten times outside it.',
      },
      {
        claim:
          'A resonance means the bodies keep meeting, so they are in danger.',
        response:
          'Exactly backwards for Pluto, and this is the investigation’s best surprise. The resonance is what stops Pluto and Neptune meeting: it fixes where the conjunctions happen, and 180 degrees puts them at Pluto’s aphelion. Worth pairing with the Kirkwood gaps at step 33, where the same mechanism removes asteroids instead of protecting them - the difference is the geometry the libration holds.',
      },
      {
        claim:
          'The instrument saying "inconclusive" means something is broken.',
        response:
          'Step 15 exists for this and is worth reading aloud. Over a short record a slow circulation and a long-period libration are the same picture, and an instrument that picked one anyway would be producing a number rather than a measurement. The refusal comes with a quantitative bound, which is a genuine result.',
      },
      {
        claim: 'L4 is stable because it is a point where the forces balance.',
        response:
          'So is L3, and the probe placed one degree from it is gone within thirty Jupiter years. Equilibrium and stability are different properties: the marble at the bottom of the bowl and the marble on top of the dome are both at equilibrium. Step 30.',
      },
      {
        claim: 'A Trojan sits at the Lagrange point.',
        response:
          'Real Trojans librate about it, on tadpole orbits tens of degrees wide. The scenario includes one body placed exactly at L4, which does sit still, precisely so that the contrast with Patroclus is visible in the same frame.',
      },
    ],
    teachingNotes: [
      'Steps 5 and 21 are the investigation. If time is short, cut the Trojans before cutting Callisto: the Trojan section is the most enjoyable and the Callisto section is the argument.',
      'The Laplace argument takes about ten minutes of running before the instrument will call it a libration, and the investigation deliberately tells students to start it and read on. Start it on the projector at the beginning of the Galilean section and leave it running; by the time the class reaches step 16 it will be most of the way there.',
      'Pluto and the Trojans both reach a verdict in about ninety seconds, so they are the better choices for a short demonstration. If you only have time to show one resonance being established, show Pluto.',
      'The scenarios run at speeds between 150 and 7,500 times the usual. That is deliberate - a single Pluto libration is twenty thousand years - but a student who drags the speed slider will not get it back to the right value by eye. Reloading the step restores it.',
      'The Galilean scenario is a scale model and the app’s own distance and time readouts are wrong for it by factors of 100 and 1,000. The resonance instrument converts correctly and the investigation never asks for a reading from anywhere else, but a student exploring with the object inspector will notice, and it is worth pre-empting.',
      'The libration amplitude of the model Laplace argument is 26 degrees where the real one is 0.064. The libration period, which is the physically meaningful quantity, comes out at about 2,100 days against a measured 2,071. Say this if a student looks it up; the amplitude is a property of where the model was started, and the period is a property of the resonance.',
      'Step 30 rewards a demonstration. Ask the class to predict what the L3 probe will do before running it, and again after the L4 probe has been sitting motionless for a minute. Most will expect symmetry.',
    ],
    discussion: [
      'Callisto’s period ratio with Ganymede is closer to a small whole-number ratio than Pluto’s is to 3:2. What would you need to see before you believed either of them was resonant?',
      'The resonance protects Pluto from Neptune, and the same mechanism clears the Kirkwood gaps in the asteroid belt. What is different about the two situations?',
      'A referee receives a paper claiming a new resonance on the strength of a period ratio and a forty-cycle integration. What should the referee ask for?',
      'Why can circulation be established in one circuit while libration takes several times as long to establish? Is there any way round that asymmetry?',
      'Over 15,000 asteroids sit at L4 and L5 and none at L3, although all three are equilibrium points. What does that tell you about how the Solar System selects what survives?',
      'Io is the most volcanically active body known and the energy comes from the resonance holding its orbit eccentric. Would Io be geologically dead without Europa and Ganymede?',
    ],
    extensions: [
      'Load the TRAPPIST-1 System scenario and have students measure the seven periods and look for the resonant chain. The ratios are close to 8:5, 5:3, 3:2, 3:2, 4:3 and 3:2; ask what further measurement would be needed to establish that the chain is real, and note that the answer is the same one this investigation gives.',
      'Have students compute the location of the 3:1 and 2:1 Kirkwood gaps from Jupiter’s period and Kepler’s third law, then compare with a published plot of asteroid semi-major axes.',
      'Set the Trojan libration period against the linearized prediction P / sqrt(27μ/4) for a range of secondary masses, by editing the scenario, and check whether the square-root dependence holds.',
      'For a class that has met migration: ask why a resonant chain is hard to build in place and easy to build by moving planets slowly inward, and connect it to the plutinos as a fossil of Neptune’s outward migration.',
      'Ask students to work out, from the libration amplitude of 80 degrees and Pluto’s orbital elements, the range of true anomalies at which Pluto–Neptune conjunctions can occur, and check it against what the conjunction instrument reports.',
    ],
    modelNotes:
      'Three of the four scenarios are built from published elements in js/resonance/systems.js, which is also what the validation suite reads, so a scenario and its check cannot quote different numbers. Pluto and Neptune and Jupiter Trojans are at true scale: 1 length unit is 0.01 AU and 1000 mass units is a solar mass, as everywhere else in Gravitas. The Galilean scenario is a scale model with distances multiplied by 100 and, by Newtonian scale invariance with masses unchanged, durations multiplied by 1000; the instruments convert back and the scenario summary says so. Two documented departures from reality: Gravitas is two-dimensional, so Pluto’s 17-degree inclination is projected away, which brings the modeled minimum Pluto–Neptune separation down from the observed 17.2 AU to 16.6; and Jupiter’s orbit is circularized in the Trojan scenario, because the triangular points are exact equilibria only for a circular secondary. The Galilean moons are placed from their published periods rather than their published distances, because the resonance is a statement about mean motions and the two published quantities disagree at the 0.1% level in a point-mass model - the difference is Jupiter’s oblateness, which Gravitas does not model. Pluto is placed at the exact 3:2 rather than its observed semi-major axis for the same kind of reason: the 0.2% difference is taken up in reality by the precession of Pluto’s perihelion. All four scenarios use Velocity Verlet with a capped substep, because a resonant angle is a secular quantity accumulated over hundreds of orbits and symplectic Euler at the same step reports a Laplace libration amplitude a third of the converged value. Thirty-two checks in the "Orbital resonance" group of js/validation/physicsChecks.js hold every number quoted above to a published value or to a refinement test.',
  },
  'lives-of-stars': {
    topic:
      'The life of a star from a collapsing cloud to a remnant, followed on the H-R diagram; how mass sets the whole story; and where the models stop',
    difficulty:
      'Introductory, conceptual. Arithmetic no harder than a ratio, and the readout does most of it',
    placement:
      'Eighty to a hundred minutes, after "A Universe of Stars" if you have time for both - steps 1 to 6 recap enough of it that this one can stand alone if you do not. It works as the spine of a stellar-evolution unit, and steps 25 to 29 are a natural place to hand over to any nucleosynthesis material you teach afterwards. No calculus. Nothing needs sound.',
    overview: `Three stars are shown on the first screen and the student predicts which changes
      fastest and how each ends. The next thirty-two screens follow them: a solar-mass model
      from a contracting cloud to a white dwarf, a ten solar-mass model to a neutron star, a
      forty solar-mass model to a black hole, and a red dwarf that does none of it on any
      timescale that has yet elapsed.
      \n\nThe H-R diagram is the spine and every change in the star's appearance is tied to its
      position on it, with exactly three exceptions that are named as exceptions each time they
      appear: the collapsing cloud, which has no photosphere and therefore no position; an
      explosion, whose brightness is a transient rather than a photospheric luminosity; and a
      black hole, which has no temperature to plot at all.
      \n\nThe second spine is where the models stop. Three tracks reach a white dwarf and say so;
      the massive ones stop at carbon ignition or earlier, and every statement about what
      follows is a published result quoted for that mass, with the paper named in the readout
      and a "How this is known" row separating the two kinds of claim. Screen 27 asks the
      student to notice that wording, and screen 29 asks them to notice three admissions the
      neutron-star case did not need.
      \n\nThe third is that time on screen is not time. Screen 19 is entirely about the gap
      between the two, and the readout prints the real duration of every phase beside the share
      of the playback it gets.`,
    priorKnowledge: [
      'That stars differ in mass, size, temperature and brightness, and that these are four different things',
      'Reading a point off a graph with logarithmic axes, or willingness to be shown',
      'That gravity pulls everything towards everything else',
      'Helpful but not required: "A Universe of Stars", which teaches the diagram this investigation moves across. Steps 1 to 6 recap what is needed.',
    ],
    keyConcepts: [
      {
        heading: 'Mass sets everything',
        body: 'The initial mass fixes the luminosity, steeply; the luminosity fixes how fast the fuel goes; and that fixes the lifetime. Twenty solar masses gives forty thousand times the Sun’s light for a thousandth of the time. Everything else in the investigation - which phases a star has, how big it gets, what it leaves - follows from where a star sits in that range, which is why the investigation follows four masses rather than one.',
      },
      {
        heading: 'Leaving the main sequence is a core event',
        body: 'What runs out is hydrogen in the core, a few per cent of the star’s mass. Most of the hydrogen is still there in the envelope, never hot enough to fuse and never mixed down. That is why the star does not go out: a shell of that hydrogen ignites around the spent core and the star becomes far brighter than it ever was. Screens 8 to 10 are this, and it is the misconception with the longest reach - a student who thinks the fuel is gone cannot explain a red giant at all.',
      },
      {
        heading: 'The diagram is a graph, not a map',
        body: 'Position on the H-R diagram is two measured properties, not a place in space. Two stars adjacent on it may be nowhere near each other, and a star that moves across it has not gone anywhere. Worth saying out loud at screen 5, where the pre-main-sequence track first moves.',
      },
      {
        heading: 'Surface and core are different temperatures',
        body: 'Everything plotted in this investigation is a photospheric temperature. The Sun’s surface is 5,772 K and its core is about 15 million K, and nothing in the lab ever plots the second. This matters most at the giant branch, where a student can otherwise conclude that a cooler surface means a cooler star throughout - and the core is contracting and heating at precisely that moment.',
      },
      {
        heading: 'What a model output is, and what a quoted result is',
        body: 'Three of the bundled tracks reach a white dwarf and those remnant masses are their own last samples. Everything beyond that - a neutron star at ten solar masses, a black hole at forty, the explicit uncertainty at twenty - is somebody else’s published work quoted for the nearest modeled progenitor. The readout keeps them apart with a "How this is known" row on every endpoint, and screens 27 and 29 make the distinction the subject rather than a footnote.',
      },
      {
        heading: 'Duration on screen means nothing',
        body: 'Paced by phase the playhead makes every stage reachable and stops being a clock: on a solar-mass star the thermally-pulsing AGB is a hundredth of a per cent of the life and takes a third of the playhead. The readout prints both numbers for whichever phase is showing, and screen 19 asks students to compare them deliberately. An animation that gave every phase equal time without saying so would teach that every phase takes equal time.',
      },
    ],
    features: [
      {
        name: 'One age drives every view',
        text: 'Temperature, radius, luminosity, color, current mass and phase all come from the same position on the same track, so the picture and the numbers cannot disagree. Changing the age changes all of them together, and there is nowhere for a stale value to hide.',
      },
      {
        name: 'Nothing depends on waiting',
        text: 'Every phase is reachable with one button, the age is both a slider and a number, and no screen requires an animation to run to completion. Reduced motion turns autoplay off and draws the cloud and the explosion at a fixed moment; everything stays reachable stepwise.',
      },
      {
        name: 'Three clocks, and only one of them is a lifetime',
        text: 'The playhead button cycles three pacings and the readout names which is in force every time. Phase pacing runs along the track’s stored samples so that brief stages are inspectable. Time pacing is logarithmic in age. Proportional pacing is the honest one: the position IS the fraction of the life, which puts eighty-six per cent of a solar-mass playhead on the main sequence and squeezes the whole thermally-pulsing AGB into a hundredth of a per cent. Show that one at least once. Under the other two the readout says, in as many words, that the position is not a fraction of a life - the phase pacing gives the thermally-pulsing AGB nearly half the playhead, an exaggeration of about three thousand eight hundred, and the panel prints that ratio.',
      },
      {
        name: 'The canvas shows the stage, not a stand-in for it',
        text: 'The main scene carries the same model time the panel does. Before the track begins there is no star on the canvas at all - a contracting cloud with a brightening center stands where it will be, because MIST’s tracks start at a body that already has a photosphere and drawing one earlier would be the falsest thing in the investigation. On the AGB, dashed shells stand for the mass the track records being shed. At a core-collapse endpoint, expanding rings stand for an explosion the endpoint model expects and the remnant is a mark rather than a disc. All of it is bounded and seeded: fourteen blobs, three shells, three rings, the same every run, and none of it is a body the engine integrates. The readout names which of the four kinds of thing is on screen - a stored model row, an interpolation between two, a schematic, or a published prescription - on every screen.',
      },
      {
        name: 'Freezing a moment, on screen 13',
        text: 'One screen offers "Freeze this moment", which leaves a copy of the star as it is on the canvas, labeled with the age it was taken at, while the original goes on evolving beside it. The copy is model-owned and nothing writes to it again, so "then and now" is two objects a student can click rather than a number they have to remember. Copies are dropped when the step changes, so a class that freezes several will not carry them forward.',
      },
      {
        name: 'Endpoints carry their sources',
        text: 'Every endpoint states whether it came from the track or from a published prescription, and where it is quoted it names the paper. The 20 solar-mass case is left as "a neutron star or a black hole" because the sources disagree, and that disagreement is presented as the finding rather than as a defect.',
      },
      {
        name: 'Nothing accumulates',
        text: 'The path on the diagram is recomputed between the start and the playhead rather than appended to, and the shells of lost material are seeded on the track. Seeking backwards shortens the path and removes them; replaying draws the same picture. There are no leftover remnants or duplicated events after a scrub.',
      },
    ],
    misconceptions: [
      {
        claim: 'The Sun will explode as a supernova.',
        response:
          'Widespread, and screen 16 is built around it. What the Sun does is shed roughly half its mass as a wind over hundreds of thousands of years at tens of kilometers per second - strong for a star, glacial for an explosion. A supernova needs a core massive enough to collapse; the Sun’s core ends at about 0.54 solar masses and electron degeneracy holds that up indefinitely.',
      },
      {
        claim: 'A star leaves the main sequence when it runs out of hydrogen.',
        response:
          'Only in the core. Most of the star’s hydrogen is still present, in the envelope, and a shell of it ignites around the spent core - which is why the star becomes a thousand times brighter rather than fading. A student who has not got this cannot explain the red giant at all, so screens 8 to 10 are worth not hurrying.',
      },
      {
        claim: 'Stars slide down the main sequence as they age and fade.',
        response:
          'They do not move along it at all. A solar-mass star drifts slowly up and very slightly right across ten billion years - screen 6 shows a factor near 3 in luminosity - and then leaves the band sideways. The main sequence is a sequence in mass, not in time.',
      },
      {
        claim: 'A red giant is cooler, so it is a cooler star.',
        response:
          'Its surface is cooler and its core is hotter than it has ever been. What the diagram plots is a photospheric temperature. The luminosity goes up by a factor of a thousand while the surface temperature halves, and only the area can do that - a hundredfold in radius is ten thousandfold in area.',
      },
      {
        claim: 'A planetary nebula has something to do with planets.',
        response:
          'Nothing at all. Eighteenth-century observers thought the small round discs looked like planets and the name stuck. Screen 17 says so, and also says two things the model does not cover: when the nebula becomes visible, and how long it lasts.',
      },
      {
        claim: 'A white dwarf is a small ordinary star.',
        response:
          'It has no fusion anywhere in it. It shines because it is hot, and it is hot because it used to be the inside of a star; nothing holds it up except the resistance of its own electrons to being packed closer. Screen 18 has it at 1.6 solar luminosities with no energy source at all, which is the fact to stop on.',
      },
      {
        claim: 'Every massive star explodes and leaves a neutron star.',
        response:
          'Explodability is not a monotonic function of mass. The investigation gives ten solar masses as a confident neutron star, forty as a black hole probably without a bright supernova, and twenty as explicitly uncertain because the published engines disagree. Screen 29 is where a student meets a remnant mass given as a range spanning a factor of three, and that range is the honest answer rather than a missing one.',
      },
      {
        claim: 'Small stars burn out quickly, or have already died.',
        response:
          'The opposite, by a wide margin. A 0.2 solar-mass model changes by under four per cent in luminosity between 4.6 and 13.8 billion years, and its main sequence lasts 1.1 trillion years - so not one has ever finished, anywhere. Screen 20 exists because students are often taught to give small stars the Sun’s future in miniature.',
      },
      {
        claim: 'A black hole can be plotted on the H-R diagram somewhere.',
        response:
          'It has no photosphere, so it has no temperature and no luminosity, and there is no point on these axes that describes it. The line ends where the model ends and a card takes over. Students sometimes propose plotting it at zero; log(0) is not on the axis, which is a useful way to make the point concrete.',
      },
    ],
    teachingNotes: [
      'Screen 1 depends on students committing before anything is revealed. If asked which star is which, the honest answer is "that is what the next thirty-two screens are for".',
      'Screen 2 shows a cloud with no numbers at all, and some students read the empty readout as a bug. It is not: a cloud has no photosphere, so it has no surface temperature or luminosity, and the readout says exactly that. It is worth reading aloud.',
      'Screen 6 has each student choose two moments of the Sun-like track, so no two sets of numbers need agree; the page checks that each moment’s readings belong together, that the moments differ, and that ages are in Gyr. Screens 8 to 10 are the core of the investigation. If time is short, cut screens 13 and 24 rather than any of these three.',
      'Screen 19 needs the phase pacing to have been noticed. Ask the class to switch the playhead to time pacing and watch everything after the main sequence collapse into a sliver - the contrast makes the point faster than the numbers do.',
      'Screen 25 asks why iron ends the star and is the hardest written answer here. The rubric rejects "it runs out of fuel", which is the answer students reach for and which is wrong: an iron core is surrounded by plenty of unburnt material.',
      'Screens 27 and 29 are a matched pair. The value in running both is the contrast in confidence, so if you demonstrate rather than assign, demonstrate both.',
      'Screen 30 has "not enough information" as the right answer and students resist it. The lab will list all five models that pass near point A if they use the free cursor, which settles the argument better than assertion.',
      'Every phase is reachable with one button and the age is a typed number as well as a slider, so nothing in this investigation requires waiting for an animation. Under reduced motion nothing autoplays at all and the whole investigation still completes.',
      'The 40 solar-mass track was added to this project specifically so that the black-hole case would have a track behind it rather than an assertion. If a student asks why the bundle jumps from 20 to 40, that is the answer, and the reason is in the model documentation at /model/#stars.',
    ],
    discussion: [
      'The 0.2 solar-mass model is predicted to live for 1.1 trillion years. What would it take to check that? Is there any observation that could show the prediction is wrong?',
      'Screen 29 gives a remnant mass as "somewhere between 10 and 35 solar masses". Is that a useful statement? What would make it more useful, and what would it cost to get there?',
      'Every track in this investigation is a single star with no companion. Roughly half of stars have one. Which parts of what you have seen would change, and which would not?',
      'The investigation says the H-R diagram is a graph and not a map. What would a genuine map of these stars look like, and what would it tell you that the graph does not?',
      'A supernova enriches the interstellar medium with elements the star made. Every atom heavier than helium in your body came from one. Does anything in this investigation let you check that claim, or is it being asserted?',
    ],
    extensions: [
      'Have students find the age at which the Sun-like model reaches twice its present luminosity, and discuss what that would mean for the Earth. The answer is around 9 billion years, well before the star becomes a giant.',
      'Compare the 10 and 20 solar-mass tracks at the same fraction of their main-sequence lives rather than at the same age, and write down which conclusions from screen 23 survive the change of comparison.',
      'Take the total mass returned to space by each of the eight models - the readout gives it on the endpoint - and work out what fraction of a star-forming region’s material gets recycled. Then ask what the prescriptions do not count, which is everything an explosion ejects.',
      'Look up one of the cited papers and find the figure that the 10 or 40 solar-mass outcome comes from. Discuss what the figure actually shows and how much of it the one-line summary in the readout carries.',
    ],
    modelNotes: `Eight MIST v1.2 evolutionary tracks at solar composition with no rotation, computed
      with MESA and published by the MIST project; cite Dotter (2016) and Choi et al. (2016).
      Gravitas reduced them and did not compute them.
      \n\nWhere they stop is the whole of what the endpoint module exists for. 0.2 and 0.5 solar
      masses stop at the end of core hydrogen burning, at 1.1 trillion and 96 billion years -
      both far beyond the age of the Universe, so neither is checkable in principle. 1, 2 and 5
      run through to a cooling white dwarf, and those remnant masses are the tracks' own last
      samples. 10 and 20 stop at carbon ignition and 40 stops during helium ignition, so every
      statement in this investigation about neutron stars and black holes is a published result quoted
      for the nearest modeled progenitor: Sukhbold, Ertl, Woosley, Brown & Lattimer (2016),
      ApJ 821, 38, with Ertl et al. (2016) for the explodability criterion. The readout names
      the source on every quoted endpoint and flags it as not from the track.
      \n\nWhat is absent: rotation, binarity, magnetic fields, mass transfer, any composition but
      solar, core collapse itself, supernova hydrodynamics, nebular physics, and white-dwarf
      cooling beyond the first few million years. The explosion drawn on screen 27 is an
      illustration of an event and not a calculation of one, and it is kept off the H-R diagram
      because a supernova's brightness is a transient rather than a photospheric luminosity.`,
  },
  'a-universe-of-stars': {
    topic:
      'Mass, radius, temperature and luminosity as four separate quantities; the H-R diagram; the main sequence and what lies off it; selection effects',
    difficulty:
      'Introductory, conceptual. The only arithmetic is a ratio and a square root',
    placement:
      'Seventy to ninety minutes, and it can be the first investigation of a stars unit: nothing before it is required beyond the idea that a hotter thing glows differently from a cooler one. It pairs naturally before any investigation on stellar death and after any investigation that has used the word "star" loosely. No calculus. Nothing in it needs sound.',
    overview: `Students meet three unlabeled stars, guess what the picture can tell them, and then
      spend twenty-seven screens taking the guess apart. The instrument is the Stellar Lab and the
      stars are eight published MIST evolutionary tracks, so every number a student reads is a
      model output rather than a textbook value the investigation made up.
      \n\nSix screens near the end are different in kind and it is worth saying so to the class.
      Screens 29 to 34 are four real stellar spectra from SDSS - measurements of four particular
      stars, made on four nights in 2008 - and they are the only numbers in the investigation that are
      not model output. They exist to make one point the model half cannot: a color is a good
      thermometer, and a spectrum still carries something a temperature does not determine. Four
      spectra are four spectra, and the closing screen of that block says so at length; nothing
      there is a claim about A stars in general.
      \n\nThe stars are on the main canvas, not only in the panel. Every screen stands the
      objects it is about in the sandbox itself, where they can be clicked, inspected and
      compared, and the instrument beside the text is a second view of the same objects rather
      than a picture of different ones. Two things follow that are worth saying to a class. The
      stars do not move and are not orbiting each other - they are a display, and the stellar
      model owns them, so the N-body integrator is not also evolving them. And the sizes on
      screen are compressed by default: the ordering by size is right, the ratios are not, and
      the True scale button shows the honest picture, in which a red dwarf beside a supergiant is
      too small to see. That is the moment the investigation's whole point about size lands, and the
      object list under the readout is how a student selects what they can no longer see.
      \n\nThe spine is that mass, radius, temperature and luminosity are four things. Students
      arrive believing they are roughly one thing called "bigness", and the opening screen is
      built so that the three stars break every version of that: the largest of them is neither
      the hottest nor the most luminous, and has a fifth of the mass of the star beside it.
      Screens 4 to 11 establish the one relation that does connect three of the four - luminosity
      is area times how hard the surface radiates - and use it in both directions.
      \n\nThe second spine is the difference between a position and a star. Screens 7 to 11 work
      in the lab's free-cursor mode, where a student places a point and gets a radius and nothing
      else: no mass, no age, no lifetime, because a point on an H-R diagram does not carry them.
      At 4,500 K and 100 solar luminosities six of the seven bundled tracks pass close, at ages
      from ten thousand years to 1.3 billion, and the lab names all six and refuses to choose.
      No screen grades a cursor position as an identified star.
      \n\nThe third is that the main-sequence relations are about a stage, not about stars.
      Screen 15 measures the mass-luminosity slope on seven stars all doing the same thing;
      screen 16 asks why it fails for a giant of the same mass; screens 17 to 21 are the
      counterexamples. The word "giant" is introduced as a stage in a life and never as a synonym
      for a heavy star - the red giant on screen 18 has less mass than the Sun.
      \n\nThe last two screens are a selection effect, done by counting the same synthetic
      population twice.`,
    priorKnowledge: [
      'That stars are objects of different sizes and temperatures, and that hotter things glow bluer',
      'Reading a point off a graph; willingness to be shown a logarithmic axis rather than fear of one',
      'That the area of a sphere grows with the square of its radius',
      'No calculus, no algebra beyond a ratio and a square root. Every relationship is measured rather than derived.',
    ],
    keyConcepts: [
      {
        heading: 'Four quantities, not one',
        body: 'Mass is how much material; radius is how big; temperature is how hot the surface is; luminosity is how much light leaves per second. Students reliably collapse these into a single axis of "big and bright and heavy". The investigation separates them by counterexample rather than by definition: a red giant that is four hundred times the radius of a red dwarf at the same temperature, and a white dwarf hotter than any main-sequence star in the set while putting out one and a half solar luminosities.',
      },
      {
        heading: 'Apparent brightness is not luminosity',
        body: 'Luminosity is a property of the star; apparent brightness is a property of the arrangement of the star, the observer and the distance between them. The lab is explicit that brightness on screen carries no information at all - a star a hundred thousand times fainter than the Sun is drawn just as brightly, because otherwise it would be invisible - and the caption under the preview says so. Screens 24 to 26 turn the distinction into the whole point.',
      },
      {
        heading: 'The Stefan-Boltzmann relation, used both ways',
        body: 'L over L-sun equals R over R-sun squared times T over 5772 K to the fourth. This is not a fitted law; it is what an effective temperature means, and it is exact. The investigation uses it forwards on screen 6 (same temperature, so the luminosity ratio is the radius ratio squared) and backwards on screens 9, 10 and 21 (a temperature and a luminosity determine a radius, whether or not any star is there).',
      },
      {
        heading: 'The main sequence is a stage, not a class',
        body: 'Stars occupy a narrow band on the diagram while they fuse hydrogen in the core, because for that mechanism the mass largely fixes the temperature and the luminosity. Two consequences students miss: the band is a sequence in mass and not in time, so no star travels along it; and any relation fitted to it - including the mass-luminosity slope of screen 15 - has no reason to hold for a star doing something else.',
      },
      {
        heading: 'Why the heavy ones go first',
        body: 'Lifetime is fuel divided by the rate it is spent. Fuel goes as the mass and the rate goes as the luminosity, which goes as roughly mass to the 3.5, so lifetime goes as mass to the minus 2.5. The bundled models give 8.7 million years at 20 solar masses and 1.1 trillion at 0.2, a factor of 130,000. Students who predict that more fuel means a longer life are reasoning correctly from an incomplete premise, which is worth saying out loud.',
      },
      {
        heading: 'Selection effects',
        body: 'A sample chosen by brightness is a sample chosen by luminosity, and luminosity varies over a vastly wider range than the numbers of stars do. The synthetic population is two thirds M dwarfs and its bright subset contains none at all. This is the same mechanism behind survivorship bias in any field, and it is worth naming as such - the investigation deliberately places every star at the same distance so that distance cannot be blamed.',
      },
    ],
    features: [
      {
        name: 'The two modes are two kinds of claim',
        text: 'In "a modeled star" the readout carries a mass, an age, a phase and a lifetime, because a track supplies them. In "a point you chose" it carries a radius and explicitly nothing else. Students can move freely between them and the lab never quietly converts one into the other: adopting a nearby model is a separate, deliberate button.',
      },
      {
        name: 'One star, in four places at once',
        text: 'A star this investigation stands on the canvas is the same object on the H-R diagram, in the accessible object list, on the comparison card and in a capture - one model state with one name, not four pictures that have to be kept in step. Clicking a star selects it everywhere; so does the "Which star" control, which is there so that a student working from the keyboard can say which star they mean without a pointer. Re-ordering the comparison changes the order and nothing else: the columns are labeled with the stars\' names rather than by position, so "the second one" and "the red giant" stop being the same phrase. Worth demonstrating once on the board, because students who have met a comparison that renumbers itself do not trust one that does not.',
      },
      {
        name: 'Everything on the canvas is also in the list',
        text: 'Every measurement the investigation asks for can be read from the rows beneath the canvas, which is what makes the whole investigation completable without interpreting a picture. Color is never graded, and the one screen about color asks what changed rather than what shade it is.',
      },
      {
        name: 'The population screens show four numbers, not one',
        text: 'Four hundred stars are drawn from the mass function; 351 of them sit on tracks the model can evaluate and are the ones placed; some number of those pass the brightness cut; and what stands on the canvas is a bounded sample of the placed ones. The readout names all four apart because conflating any two of them is the misconception the screens exist to break - "351 of 400 were modeled" is not "16 of 351 are bright", and neither is a statement about four hundred stars. Expect at least one student to report the canvas count as the population.',
      },
      {
        name: 'Moving the cut moves both views, and re-rolls nothing',
        text: 'The threshold slider filters one generated population. Raise it and stars leave the canvas and the plot together; lower it and exactly those stars come back, in the same places, because the sample was never regenerated. That is worth doing slowly in front of the room: the claim "the same four hundred stars, not a new sample" is the whole basis of comparing the two counts, and a student who suspects the computer of drawing a new sample each time has no reason to believe the second count means anything.',
      },
      {
        name: 'The age slider has two pacings',
        text: 'Paced by time it is honest about how long phases last, and useless for reaching them - the whole red-giant branch of a solar-mass star is two thousandths of its travel. Paced by phase every stage is reachable and the handle is no longer a clock. The readout says which is in force, and screens 20 and 23 deliberately use different ones.',
      },
      {
        name: 'True sizes, or fitted sizes, never both',
        text: 'On the comparison stage "true relative sizes" uses one scale, so a dwarf beside a supergiant is genuinely sub-pixel and is drawn as a labeled marker rather than inflated. "Fit each star" magnifies each into its own box and prints the magnification under each one. The caption states which mode is in force.',
      },
      {
        name: 'The population is synthetic and says so',
        text: 'Four hundred stars from a Kroupa (2001) mass function and a constant star-formation rate over ten billion years, reproducible from a seed. Stars that had already left the main sequence are dropped rather than guessed at, and the count of dropped stars is reported. It is not a survey and the readout says what it omits: dust, binaries, and any composition but solar.',
      },
    ],
    misconceptions: [
      {
        claim:
          'Bigger stars are hotter, brighter and heavier - it is all one scale.',
        response:
          'The single most common starting position, and the opening screen is built to break it: the largest of the three stars is the coolest but one, has a twelfth of the luminosity of the star beside it and a fifth of its mass. Keep referring back to screen 1 rather than asserting the distinction abstractly.',
      },
      {
        claim: 'A giant is a very massive star.',
        response:
          'The red giant on screen 18 has 0.97 solar masses - less than the Sun, because it has already blown some away - and it is 426 times the radius of the 0.2 solar-mass dwarf beside it. "Giant" is a luminosity classification attached to a stage of a life. The investigation never uses it as a synonym for heavy, and it is worth saying explicitly that the same star was an ordinary main-sequence star for ten billion years.',
      },
      {
        claim: 'Red stars are small and cool; blue stars are big and hot.',
        response:
          'Half right and therefore durable. Red does mean a cool surface, and blue a hot one, but neither says anything about size: the two red stars on screen 17 differ by a factor of 426 in radius. Screen 27 asks students to break this rule themselves, which works better than being told.',
      },
      {
        claim: 'The main sequence is where a star travels as it ages.',
        response:
          'The word "sequence" invites this and the diagram appears to confirm it. It is a sequence in mass, not in time: a star sits at essentially one place on it for its whole main-sequence life and then leaves sideways. Screens 12 and 20 make the contrast visible - the marker barely moves for ten billion years and then crosses the diagram in a hundred million.',
      },
      {
        claim: 'A star with more mass has more fuel, so it lasts longer.',
        response:
          'A correct inference from an incomplete premise, and worth treating as such rather than as an error. The missing half is the rate: luminosity rises far faster than mass does, so the extra fuel is spent disproportionately faster. Screen 22 asks for the prediction before screen 23 supplies the numbers, and the discussion is much better in that order.',
      },
      {
        claim: 'The bright stars in a catalog are the ones that are closest.',
        response:
          'True of some real catalogs and false of the model on screens 24 to 26, where every star is placed at the same distance and the M dwarfs still all vanish. This is the wrong answer the screen 26 rubric explicitly rejects, and it is worth pre-empting: the effect being demonstrated is selection on luminosity, and distance has been removed on purpose so that it cannot be the explanation.',
      },
      {
        claim: 'A point on the H-R diagram tells you what kind of star it is.',
        response:
          'It tells you the radius, exactly, and it constrains the kind loosely. It does not give a mass or an age: at 4,500 K and 100 solar luminosities six of the seven bundled tracks pass close, at ages spanning five orders of magnitude. Screens 7 to 11 are all in the mode that makes this explicit, and no screen in the investigation grades a cursor position as an identified star.',
      },
    ],
    teachingNotes: [
      'Screen 1 is worth protecting. Its value depends on students committing before any number is on screen, and the stage deliberately hides the numbers. If a student asks which is which, the honest answer is "that is screen 2".',
      'The reversed temperature axis needs saying out loud once, at screen 7, and then leaving alone. The validation on that screen catches a student who moved the wrong way and tells them why, which is more effective than a warning in advance.',
      'Screens 7 to 11 never ask for a mass or an age, and that absence is deliberate. If a student asks what star is at their cursor, the lab has a "find nearby models" answer that lists all of them without choosing - use it, because the list is the investigation.',
      'Screen 15 is where the A/B experiment bench would normally go. It does not apply here: that bench varies initial conditions of an N-body simulation and measures orbital outcomes, and there is no sense in which a stellar evolutionary track is one of its runs. The comparison is run on the models directly instead, and it is still a controlled comparison - one variable, six held fixed by construction.',
      'Screen 20 switches the age slider to phase pacing on its own. Some students will notice the handle stops meaning time; that is the right thing to notice, the readout says it in as many words, and the tip invites them to switch back and see the difference.',
      'Screen 23 contains the one number in the investigation that cannot be checked against anything: a 1.1 trillion year main-sequence lifetime, eighty times the current age of the Universe. Say plainly that it is a model integrated forward and that no such star has finished, anywhere. It is a good place to talk about what a prediction is.',
      'Screens 24 and 25 look at one population twice. If students think the second view is a new sample, the point is lost - the readout says "351 placed from 400 drawn" in both, and pointing at that number is the quickest fix.',
      'Screen 27 accepts either counterexample and recognizes both automatically. Students who use the free cursor should be reminded what it establishes: that a temperature and a luminosity could coexist, not that any star has them.',
      'If ninety minutes is not available, screens 3, 9 and 19 can be demonstrated from the front, and screen 11 can be dropped entirely without breaking anything later.',
    ],
    discussion: [
      'The three stars on screen 1 were chosen so that no single word describes which is "biggest". If you had to rank them, what would you rank them by, and would anyone else have picked the same quantity?',
      'The investigation keeps saying the main-sequence relations only apply to main-sequence stars. How would you know, looking at a real star through a real telescope, whether it was on the main sequence?',
      'Every star in the population on screen 24 was placed at the same distance. Real ones are not. Does that make the selection effect weaker or stronger, and why?',
      'A 0.2 solar-mass star is predicted to live for 1.1 trillion years. What would it take to check that? Is there any observation that could show the prediction is wrong?',
      'The Sun is used as the unit for mass, radius and luminosity throughout. After screen 24, is the Sun a typical star? What is it typical of?',
    ],
    extensions: [
      'Have students find the two bundled tracks that cross on the diagram - the same position, two different masses at two different ages - and write down what an observer would have to measure to tell them apart.',
      'Take the mass-luminosity slope from screen 15 and predict the main-sequence lifetime of a 3 solar-mass star before checking it against the 2 and 5 solar-mass models. The prediction should land between them; ask why interpolating a lifetime is safer than interpolating a phase.',
      'Set the population threshold slider to several values and record how the fraction of M dwarfs in the surviving sample changes. Plot it. The shape of that curve is the selection effect made quantitative.',
      "Compare the lab's modeled Sun at 4.6 billion years against the real Sun's measured temperature and luminosity, and discuss what a one per cent disagreement between a model and a measurement does and does not mean.",
    ],
    modelNotes: `Seven MIST v1.2 evolutionary tracks at solar composition with no rotation, computed
      with MESA and published by the MIST project; cite Dotter (2016) and Choi et al. (2016). Gravitas
      did not compute them and could not. What Gravitas did was reduce them from about 7,700 rows of
      77 columns to about 2,300 rows of four, keeping the ten primary equivalent evolutionary points
      exactly and bounding the thinning at 0.004 dex in luminosity.
      \n\nWhere the tracks stop matters for this investigation. 0.2 and 0.5 solar masses stop at the end of
      core hydrogen burning because MESA stopped them there; 1, 2 and 5 run to a cooling white dwarf;
      10 and 20 stop at carbon ignition, before core collapse, as red supergiants of 609 and 1,070
      solar radii. The supergiant on screen 19 is therefore the last state the model has, not a final
      state of the star, and the readout says so.
      \n\nRotation, binarity, magnetic fields, mass transfer and any composition but solar are absent.
      So is core collapse and everything after it. Radii are never tabulated: they are computed from
      the temperature and the luminosity by the Stefan-Boltzmann relation, which is exact and which
      the same code path supplies to the transit model and the habitable-zone ring, so those three
      cannot disagree about how big a star is.
      \n\nThe synthetic population is a Kroupa (2001) broken power law between 0.2 and 20 solar
      masses with a constant star-formation rate over ten billion years, seeded and reproducible. It
      is not a survey and no star in it is real.`,
  },
  'what-is-a-gravitational-wave': {
    topic:
      'What a gravitational wave is: what emits one, what it does on arrival, and how an instrument notices',
    difficulty:
      'Beginner. No prior physics, and the only arithmetic is a ratio',
    placement:
      'Thirty to forty minutes, and it can be the first thing a class ever does on this subject: it assumes only that things orbit. It is the first of a pair - Listening to Spacetime follows it and goes considerably further - but neither requires the other to have been completed, and this one is self-contained. It works as a single investigation, as the opening of a two-class unit, or as a remedial half-hour for students who found the advanced investigation too fast. Nothing in it needs sound.',
    overview: `Twenty-four short screens, built around two objects standing on the main canvas rather
      than a curve in a panel. The binary is a pair of selectable bodies driven by the same model
      the waveform is drawn from, so a student can click each object, read its mass, and watch the
      separation shrink while the plot beside it rises.
      \n\nThe spine is a sequence of three questions. What has to be happening at the source -
      answered on screen 4, where a pulsating sphere is the instructive wrong answer. What arrives
      - screens 8 to 13, the stretch and squeeze at right angles, and the size of it. And how an
      instrument could possibly notice - screen 22, where the L-shape stops being arbitrary.
      \n\nRunning underneath is the distinction the whole subject needs and that the sequel
      assumes: an illustration, a model and an observation are three different things. This investigation
      names all three on the screens where they first appear, and the last screen asks a student to
      say which is which.`,
    priorKnowledge: [
      'That planets and moons go round things',
      'That light takes time to travel',
      'Nothing else. Strain, frequency and the speed of light are all introduced here',
    ],
    keyConcepts: [
      {
        heading:
          'A field is already there; a wave is a change in it that travels',
        body: 'Screen 3 draws the line the whole investigation depends on. Every mass curves the space around it and that curvature sits there whether or not anything is watching; a gravitational wave is a change in that curvature moving outwards at the speed of light. Students who arrive thinking "gravitational wave" is a fancier name for gravity will read every later screen wrongly, so it is worth hearing the distinction back from them in their own words before going on.',
      },
      {
        heading: 'A source must be non-spherical and changing',
        body: 'Screen 4 offers a pulsating sphere as the deliberate wrong answer, and it catches most classes. The sphere really is moving - every part of it accelerating in and out - and it radiates nothing, because from outside nothing about it changes. The rule is not "moving mass radiates" but "the arrangement of the mass has to look different from outside, and has to keep changing". A perfectly round spinning star is the same trap in another costume.',
      },
      {
        heading: 'The effect is transverse, and it alternates',
        body: 'Screens 9 to 11 build this in three moves: stretched one way means squeezed at right angles at the same instant, half a cycle later the two swap, and the markers themselves go nowhere. That last point is the one that makes a detector make sense - what changes is the distance between things, not the position of anything - and it is also the point students most often skip past, because a ring turning into an oval looks like the ring is being blown outwards.',
      },
      {
        heading: 'Strain is a fraction, and the fraction is about 10⁻²¹',
        body: 'Screen 13 gives the only vocabulary the investigation needs: how much a length changed, divided by how long it was. Screen 12 supplies the scale, and the scale is the reason the subject took a century - the Earth-Sun distance changing by about the width of an atom. Students who leave with strain as a fraction rather than a distance can read a published figure; students who leave thinking it is a number of meters cannot.',
      },
      {
        heading: 'The wave frequency is twice the orbital frequency',
        body: 'Screen 6 reasons it out and screen 16 has students count it on the canvas rather than be told. The cause is a symmetry: swap two identical objects and the arrangement is the one you started with, so half a turn is a full wave cycle. This factor of two is the origin of most of the arithmetic confusion in the subject later on, and a class that has counted it once does not lose it.',
      },
      {
        heading: 'An interferometer measures a difference, not a length',
        body: 'Screen 22 pays off screen 9. Because a passing wave stretches one direction while squeezing the perpendicular one, an L-shaped instrument has one arm growing while the other shrinks, in the same moment - so what has to be measured is the difference between two arms rather than the absolute length of either. That is a far easier measurement to make well, and the shape of the instrument follows directly from the shape of the effect.',
      },
    ],
    features: [
      {
        name: 'The three sources are a control, not three sentences',
        text: 'Screens 3 to 5 share one control — "What is emitting" — with three settings: one mass sitting still, a sphere pulsing in and out, and a binary. Each one restages the main canvas, so the thing being discussed is the thing on screen. Only the third emits, and the readout says why for each. This used to be three screens of prose with a binary orbiting behind all of them, including the one asking the reader to picture a single static mass.',
      },
      {
        name: 'The rings are propagation, not a field',
        text: 'What the canvas draws is one crest per cycle of the wave, leaving the source and traveling outward, with where each crest sits computed from the model’s own emission history. So pausing holds the pattern, seeking back shows the earlier one, and restarting clears it. What it is NOT: a metric perturbation, a potential, a shell of matter, or a radiation pattern — the rings are circles and a real quadrupole does not radiate isotropically. The propagation speed on screen is a display choice and the readout says so.',
      },
      {
        name: 'Polarization, and the circle that is not always there',
        text: 'The stretch-and-squeeze screens select an EDGE-ON view, and that is a deliberate physical choice rather than a camera angle. Seen edge-on only one polarization reaches the observer, so the ring stretches, passes exactly through a circle, and squeezes — the picture an introduction usually draws. Seen face-on the same binary is circularly polarized: the ellipse keeps its shape and rotates, and never becomes a circle at all. The readout names which case is on screen. If a student turns the inclination and asks why the circle has gone, that is the best question in the investigation.',
      },
      {
        name: 'The amplification factor is on screen',
        text: 'A real strain of one part in 10²¹ is invisible at any honest scale, so every picture of one is amplified. The control says by how much and the readout prints the factor beside the real numbers. It changes the drawing only — the strain, the arm readings and the meters figure are all the unamplified values.',
      },
      {
        name: 'The binary is on the main canvas',
        text: 'The binary is on the main canvas and selectable throughout; the instrument beside the text is a second view of the same objects',
      },
      {
        name: 'Controls arrive one at a time',
        text: 'Controls are introduced one at a time - the mass and distance sliders do not appear until the screens that use them',
      },
      {
        name: 'Sound is offered, never required',
        text: 'Every screen is completable with the sound off; Listen is offered three times and required never',
      },
    ],
    misconceptions: [
      {
        claim: 'Anything that moves emits gravitational waves.',
        response:
          'The pulsating sphere on screen 4 is the counterexample, and it is worth drawing on the board: every part of it is accelerating and it emits nothing, because from outside it never looks any different. The rule is a changing, non-spherical arrangement of mass. A perfectly round spinning star emits nothing either.',
      },
      {
        claim: 'The wave pushes things outwards as it passes.',
        response:
          'Screen 11. Have students follow one marker for a whole cycle and see it return. What travels is the disturbance; what changes is the distance between things, and that distinction is the entire basis of how a detector works.',
      },
      {
        claim: 'We heard the black holes.',
        response:
          'Screen 14. The application converts a changing signal into a sound on the student\u2019s own machine; a microphone at the source would hear nothing, because sound needs a material and there is none. Ask what the microphone would be sitting in.',
      },
      {
        claim: 'The ring picture shows how big the effect is.',
        response:
          'It shows the shape of the effect at an enormous exaggeration, and screen 12 says by how much. The real change would move a marker by far less than the width of one atom of the screen. Students who leave with the picture but not the scale have half the idea.',
      },
      {
        claim: 'The plot stops because the black holes merged there.',
        response:
          'Screen 19. The plot stops because the calculation stops being reliable - there is no merger in it and no ringing afterwards. This is the same point Listening to Spacetime makes at greater length, and it is the most transferable habit in either investigation: a model that says where it stops is more useful than one that does not.',
      },
    ],
    discussion: [
      'Screen 4, out loud and before the reveal: why does a pulsating sphere emit nothing when every part of it is accelerating? Push until somebody says "because it looks the same from out here".',
      'After screen 12: given the effect is one part in 10²¹, why did anybody bother trying? What would you need to believe about your instrument before you believed the result?',
      'After screen 14: what is the honest way to describe playing a gravitational wave as a sound, in one sentence, to somebody who has not done this investigation?',
      'After screen 22: three pictures - the ring overlay, the model plot, and the published trace. Which is which, and how would a reader who arrived at that screen cold be able to tell?',
    ],
    extensions: [
      'Have students estimate the strain from a source they invent - two people running round each other - and find out how many orders of magnitude short of measurable it is. The answer is comically large and makes the point better than any statement.',
      'Screen 21 changes the distance. Ask what would happen to the *duration* in band if the masses changed instead, then have them check it on screen 20 with the neutron-star preset.',
      'For a class with some trigonometry: the wave frequency is twice the orbital frequency for equal masses on a circle. Ask what would have to be different about the source for that to fail.',
      'Listening to Spacetime is the direct continuation and starts where screen 22 finishes.',
    ],
    modelNotes: `Everything quantitative here comes from the same leading-order inspiral model the
      advanced investigation uses: two point masses on a slowly shrinking circular orbit, radiating at the
      quadrupole order. It is real arithmetic in real units, it is valid over a stated range, and it
      is terminated at the innermost stable circular orbit rather than extrapolated - which screen
      19 makes a teaching point of rather than hiding.
      \n\nWhat is illustration, stated plainly because students will ask. The two discs on the
      canvas are fixed-size markers, not sized bodies: their separation is to scale in Schwarzschild
      radii of the total mass and their diameters are not to scale at all, because a horizon and a
      neutron-star surface are not the same kind of quantity. The rings leaving the pair mark wave
      crests and travel far slower than light so that there is something to see. The marker ring's
      deformation is exaggerated by an enormous factor, which screen 12 both admits and quantifies.
      \n\nWhat is measurement: the GW150914 strain on screen 22, published by the collaboration,
      band-passed and whitened before display. Nothing else in the investigation is data.
      \n\nThe model says nothing about composition and nothing about mergers. Screen 20 says so
      where a student is most likely to over-read the neutron-star comparison, and the distance
      treatment on screen 21 is a simple inverse scaling with no cosmological redshift in it.`,
    teachingNotes: [
      'Screen 4 reliably takes longer than expected. The pulsating sphere is genuinely counter-intuitive and worth arguing about, and the argument is the point of the screen rather than a detour from it.',
      'Screen 6 is the other one that overruns. The half-orbit answer needs to be seen rather than asserted — have a student step the playhead themselves at the front.',
      'If time is short, screens 15 and 20 can be dropped without breaking the thread. Screens 4, 11, 12 and 19 cannot: they carry the four ideas that make the sequel possible.',
      'For a class going straight on to Listening to Spacetime, the natural break is after screen 25, which is where the two recorded detections are shown. The closing screens make a good opener for the second session: screen 26 designs one small experiment, screen 27 asks students to tell the whole story in their own words before anybody adds to it, and screen 28 is the summary.',
    ],
  },
  'listening-to-spacetime': {
    topic:
      'Gravitational waves from a compact binary: the chirp, what it constrains, and where a leading-order model stops',
    difficulty:
      'Introductory, conceptual, with arithmetic no harder than a ratio',
    placement:
      'Sixty to seventy-five minutes, after students have met orbits and ideally after Black Holes by the Numbers. It is the only investigation in the catalog that puts a measurement, a model and an illustration on the same screen and asks students to tell them apart, so it works well late in a course as an investigation about evidence as much as about gravity. No calculus. Audio is offered four times and required never. It is the second half of a pair, and the first half now exists: \u201cWhat Is a Gravitational Wave?\u201d is the beginner investigation and the intended prerequisite. That investigation establishes what a wave is and is not, why a source has to be changing and lopsided, that the effect is transverse, that a shrinking orbit makes a rising signal, and why an L-shaped instrument measures a difference; this investigation assumes all five and starts from a signal instead. Run them in that order where the timetable allows \u2014 the beginner investigation closes by asking students to tell the whole story in their own words, which makes a good opener for this session. Where a class arrives without it, spend five minutes on screen 2 - the three things on screen that all answer to the phrase - and treat that as the missing prerequisite.',
    overview: `Students are shown a signal with no label on it and asked what could have made it,
      and then spend the rest of the investigation finding out whether they were right. The instrument
      computes a real waveform in real units; screens 21 and 22 compare it against the data
      LIGO published for GW150914.
      \n\nThe spine is a distinction that the subject makes very easy to lose. Three things on
      screen would all answer to "gravitational wave": the sandbox animation behind the panel,
      which spirals in because of a damping constant somebody chose; the schematic source inside
      it, which is a drawing at a compressed scale; and the plots, which are a calculation.
      Screen 2 names all three and no later screen lets them blur.
      \n\nThe second spine is where a model stops. The leading-order inspiral this lab computes
      is terminated at the innermost stable circular orbit and never extrapolated past it, which
      for a GW150914-like binary is 67.6 Hz - far below the 250 Hz the detectors actually saw.
      Screen 18 asks students to notice that and screen 22 shows them what fills the gap: the
      collaboration's own numerical-relativity waveform, clearly labeled as somebody else's
      calculation. A model that says where it stops is the thing being taught.
      \n\nThe third is experimental control. Screens 11, 15, 20 and 23 are comparisons, and the
      panel refuses to pretend: it names the variables that changed and says plainly when more
      than one did.`,
    priorKnowledge: [
      'That gravity holds things in orbit, and that a closer orbit is a faster one',
      'Reading a graph with a logarithmic axis, or willingness to be shown',
      'Helpful but not required: having met the idea of a wave having a frequency and an amplitude',
      'No calculus, no vectors, no complex numbers. Every relationship in the investigation is measured rather than derived',
    ],
    keyConcepts: [
      {
        heading: 'A binary that loses energy speeds up',
        body: 'The single most counter-intuitive fact in the investigation, and screen 4 asks students to commit to an answer before they see it. Radiating energy away means falling closer together, and closer together means going round faster. Students who reason "losing energy means slowing down" are reasoning correctly about a car and incorrectly about an orbit, and the difference is worth drawing out rather than correcting.',
      },
      {
        heading: 'The wave frequency is twice the orbital frequency',
        body: 'Screen 6 has students count it rather than be told it. The reason is a symmetry: half a turn leaves the line through the pair pointing the same way, whichever body is at which end, and the leading-order wave follows that line, so it repeats twice per orbit. This factor of two is the origin of most of the arithmetic confusion in the subject, and a class that has counted it does not lose it.',
      },
      {
        heading: 'The chirp mass, not the masses',
        body: 'Screen 13 sets up two binaries with very different component masses and nearly the same signal. To leading order the inspiral depends on one combination of the two masses and not on either separately, which is why a real detection reports a chirp mass to three figures and the individual masses to one. This is a fact about what an observation can constrain, and it is the investigation’s best example of that idea.',
      },
      {
        heading: 'Amplitude does not determine distance',
        body: 'Screen 16 has students find the distance-inclination degeneracy for themselves: a face-on binary at 800 Mpc produces exactly the strain of an edge-on one at 400. The readout reports the effective distance beside the true one so the two can be compared. This is why gravitational-wave distances come with wide error bars and why a network of detectors is worth building.',
      },
      {
        heading: 'A high similarity is not a detection',
        body: 'Screen 20 lets students score a wrong template against a buried signal and see how well it still does. The number the panel reports is a normalized overlap - the same inner product a real search uses - and it is deliberately never called a signal-to-noise ratio. Turning it into a claim needs a template bank, a background estimate and a trials factor, none of which are here, and saying so is the point.',
      },
      {
        heading: 'Where the model stops, and what fills the gap',
        body: 'The lab terminates at the Schwarzschild innermost stable circular orbit and reports the orbital velocity parameter throughout, which is already 0.27 when a heavy binary enters the band. The dropped post-Newtonian terms grow as the square of that. Screens 18 and 22 make the boundary the subject rather than an apology for it.',
      },
    ],
    features: [
      {
        name: 'The canvas follows the preset, components and all',
        text: 'Selecting "two neutron stars" changes the masses, the distance, the waveform, the separation on the canvas AND what the two objects are drawn as — two neutron stars rather than two black holes with light masses. That last part used to be missing, and it mattered: every number was right while the picture was of a different kind of object. The readout says in as many words that the point-mass model did not decide what they are. The same equations give the same waveform whatever the components are made of; identifying them is astrophysics, and for the neutron-star case the readout also names what the model leaves out — tidal deformation, which is how a real analysis tells them apart.',
      },
      {
        name: 'Inclination is geometry, and the picture shows it',
        text: 'Turning the inclination from face-on to edge-on squashes the orbit on the canvas into a line, weakens the strain, and changes the polarization from circular to linear. Those are one fact with three consequences, and the panel now shows all three at once. Worth pausing on: it is the clearest place in either investigation where a single parameter visibly reaches the picture, the plot and the ring together.',
      },
      {
        name: 'Pause means pause',
        text: 'Moving any control used to restart the transport, so a student who paused on a feature and then nudged the playhead lost it immediately and concluded the pause button did not work. A control change now leaves the transport alone; only Play/pause and Replay change it.',
      },
      {
        name: 'The gravitational-wave lab',
        text: 'Computes a leading-order quasi-circular inspiral in physical units from the two masses, the distance and the viewing angle. One timeline drives the schematic source, both plots, the audio and every capture, so nothing on screen can disagree with anything else. It reports the chirp mass, the frequency and separation at the playhead, the orbital velocity parameter with a plain-language verdict on how much the approximation has dropped, where the model stops and why, and both the true and effective distances.',
      },
      {
        name: 'The wave overlay and the test-mass ring',
        text: 'Each ring is a wave crest placed by emission history, so the outer ones are further apart because they left when the binary was turning more slowly. The near field is masked because a far-field formula does not describe it. The ring of test masses is a separate inset with the wave arriving out of the page, which is the only honest way to draw a transverse deformation without implying a detector is parked next to the binary.',
      },
      {
        name: 'Seeded detector noise',
        text: 'Colored to the published Advanced LIGO design curve and drawn from a fixed seed, so it does not change when a student changes a mass. A separate control redraws it deliberately. It is a design curve rather than the noise any detector had, and the readout says so.',
      },
      {
        name: 'The published GW150914 traces',
        text: 'The figure data from Abbott et al. (2016), reproduced under CC BY 4.0 and not reprocessed. The observed strain from both detectors, the collaboration’s numerical-relativity waveform and the residual. No time shift and no sign inversion were applied to the stored data; the panel applies what a student asks for and records it, which is what makes screen 21 a finding rather than a demonstration.',
      },
      {
        name: 'Evidence capture',
        text: 'Available on screens 8, 15, 20, 23 and 24. A capture records the numbers, the settings they were taken under and the model’s own limitations together, so a claim written in the notebook can be checked against the reading it came from.',
      },
    ],
    misconceptions: [
      {
        claim: 'The signal on the first screen is a recording of a real event.',
        response:
          'It is computed on the student\u2019s own machine, from the masses shown, in the second or so before the screen appears. Screen 1 now says so in as many words, before the prediction, because an investigation that lets a student believe for twenty screens that they are examining data and then corrects it at the end has taught them the wrong investigation about where evidence comes from. Nothing in screens 1 to 20 is evidence that any event occurred anywhere. The only measured data in the investigation is the GW150914 strain that arrives on screen 21, and it is labeled as such.',
      },
      {
        claim: 'The sandbox behind the panel is not a calculation of anything.',
        response:
          'Too broad, and the investigation used to say it. The black holes\u2019 <em>motion</em> is a genuine Newtonian N-body calculation, the same integrator every other body gets. What is not calculated is the <em>inspiral</em>: Newtonian gravity radiates nothing and would leave that pair circling for ever, so the simulation shrinks the orbit by a small factor each step, at a rate chosen to look right rather than derived from how fast a binary actually radiates. Three separate statements, and students need all three: the orbit is calculated, the decay is an illustration, and the waveform in the panel comes from neither of them - it is computed independently from the masses.',
      },
      {
        claim: 'A chirp means a black-hole merger was detected.',
        response:
          'Three claims stacked, and only the middle one survives. A rising chirp is good evidence that <em>two compact objects were spiralling together</em>, and it fixes their chirp mass. It does not say what they are made of - two black holes, two neutron stars and a mixed pair all chirp, and what separates them here is the chirp mass and the frequency where the model stops. It does not establish a detection either: screen 20 has students score a wrong-mass template highly against buried noise, and the tip there names the three things a real search adds that this lab does not have. Ask a student who writes "we detected a merger" which of the three - composition, detection, or the merger itself - the investigation actually showed them.',
      },
      {
        claim: 'The plot ends because that is where the black holes merged.',
        response:
          'It ends because the model is switched off there. "Where it stops" is the innermost stable circular orbit for that combined mass, which is the boundary of the assumption the whole waveform rests on - two bodies on a slowly shrinking circular orbit. Nothing past it has been calculated: there is no merger in these plots, no ringdown, and the last visible cycle is not the binary\u2019s last. "Time before merger" is of the same kind - the model extrapolating its own countdown to zero separation under an approximation it has already stopped satisfying. Screen 22 is where a merger actually appears, and it is the collaboration\u2019s numerical-relativity waveform rather than this model pushed past its boundary.',
      },
      {
        claim: 'Gravitational waves are a kind of sound.',
        response:
          'They are not, and there is nothing between here and the source for sound to travel through. Everything audible in this investigation is data converted into sound, and the panel prints exactly what was done to make it audible - the speed factor, any frequency shift, and by how much the shift flattened the chirp. Students who reach for "we heard the black holes" should be asked what the microphone was.',
      },
      {
        claim:
          'The signal gets faster because the black holes are being pulled harder.',
        response:
          'True but not the mechanism, and it hides the step that matters. The binary radiates energy, so the separation shrinks; a smaller orbit has a shorter period; the wave frequency is twice the orbital frequency. Ask for the separation to appear in the answer - the readout gives it in Schwarzschild radii on every screen.',
      },
      {
        claim: 'A louder signal means a closer source.',
        response:
          'Only at fixed inclination, which is exactly what nobody knows in advance. Screen 16 shows a face-on binary at 800 Mpc and an edge-on one at 400 producing identical strain. This is the misconception most likely to survive the investigation if screen 16 is rushed.',
      },
      {
        claim: 'The three presets show what a neutron star sounds like.',
        response:
          'They show what three different pairs of masses sound like. This model has no tides, no disruption and no post-merger behavior, so a neutron-star preset is a mass choice and nothing more - and the investigation says so on the screen where the choice is made. Nothing in a gravitational wave says what the objects were made of.',
      },
      {
        claim: 'The model shows the merger.',
        response:
          'It stops at 67.6 Hz for the black-hole preset, which is well before the loudest part of what the detectors recorded. The merger and ringdown on screen 22 are the collaboration’s numerical-relativity waveform, not this model extrapolated. Students who think they have watched a merger have watched the first act of one.',
      },
      {
        claim: 'A template that matches means the signal has been detected.',
        response:
          'Screen 20 is built to break this. A wrong-mass template still scores well, and a correct template scores well against a signal buried in noise. The number is a similarity and the investigation never calls it anything else; a detection claim needs a background estimate the lab does not have.',
      },
      {
        claim:
          'Gravitas found nothing in the GW170817 recording, so the detectors did not really see it.',
        response:
          'Two different questions. The map asks whether one pixel - one frequency, one instant - is louder than the noise could make it, and for a light pair spread over nearly a minute of cycles no single pixel is. The catalog signal-to-noise ratio of 33 comes from a matched filter that adds every cycle together against a template before asking the same question of the total. Screen 28 is built around this contrast, and screen 23 asks for a prediction about it first; the readout says Gravitas does not run that search. A student who concludes that the instrument on this screen is weaker than the search, rather than that the event is doubtful, has it right.',
      },
    ],
    teachingNotes: [
      'The whole investigation can be completed with the sound off, and this is tested rather than asserted. Say so at the start: students on a shared machine or with hearing loss should not be wondering whether they are missing the point of the exercise. The frequency plot carries the same information as the pitch.',
      'Screen 6 - counting orbits against wave peaks - reliably takes twice as long as it looks. The reliable method is to note where the small body starts, step the playhead until it returns, and count peaks over that same interval. Students who count peaks over a longer interval than orbits get three or four per orbit and conclude the relationship is not two.',
      'On screen 11 the panel will say that two things changed when a student moves both masses, and it is right. That is a good moment to discuss what "holding the mass ratio fixed" actually controls, rather than a message to work around.',
      'Screen 21 works best if nobody says the answer. Let a class hunt for the alignment; the shift comes out near seven milliseconds and the sign must be flipped, and both are physical. The readout has the measured values but they are phrased as a check, not as an instruction.',
      'The lab reports the orbital velocity parameter with a verdict attached, and for a heavy black-hole binary it never reaches the reliable band inside LIGO’s frequency range. This is a real property of the approximation and not a defect of the software. A class that asks about it has found the most sophisticated point in the investigation.',
      'The GW150914 comparison is the only real data in the catalog. If a class has time for one digression, the acknowledgment line in the readout - the Gravitational Wave Open Science Center - is worth a minute: this data is public because a collaboration decided it should be.',
    ],
    discussion: [
      'The model refuses to say what happens after 67.6 Hz. Is a model that stops more useful than one that guesses?',
      'The signal constrains the chirp mass tightly and the individual masses loosely. What does that tell you about what an observation is?',
      'Two detectors saw GW150914 and disagreed by seven milliseconds. What would one detector alone have been able to claim?',
      'A wrong template still scores 0.6. What would you need to add before a number like that could support a discovery?',
      'Nothing in a gravitational wave says what the objects were made of. How did anyone establish that GW170817 involved neutron stars?',
    ],
    extensions: [
      'Have students work out how long a 1.4 + 1.4 solar-mass binary spends between 20 Hz and 40 Hz, then between 200 Hz and 400 Hz, using the lab’s own readout. The same octave takes very different times, which is the chirp in one comparison.',
      'Set two binaries with the same chirp mass and different total masses and find the frequency at which their signals visibly part company. That frequency is a rough measure of how much information the merger carries that the inspiral does not.',
      'Use the similarity control to find the largest chirp-mass error a template can have and still score above 0.9. That number is roughly how finely a real template bank has to be spaced.',
      'Read the model page section on gravitational waves alongside the investigation and identify each of its stated limitations in the interface.',
    ],
    modelNotes: `The lab computes a leading-order quadrupole inspiral of two point masses on
      circular orbits - Peters (1964) for the radiation reaction, Maggiore chapter 4 for the
      closed forms - with no spin, no eccentricity, no tides and no higher post-Newtonian terms.
      Masses are detector-frame throughout and no cosmology is assumed anywhere.
      \n\nIt is terminated at the Schwarzschild innermost stable circular orbit of the total mass,
      4397 Hz divided by the total mass in solar masses, and is never extrapolated past it. The
      interface reports the orbital velocity parameter with a three-band verdict, because the
      terms the model drops enter at the square of that number and there is no frequency at which
      the approximation simply stops being valid.
      \n\nThe detector response places the source directly overhead with polarization angle zero,
      so the plotted strain is the plus polarization alone and the distance-inclination degeneracy
      appears in its simplest form. Synthetic noise is colored to a published analytic fit to the
      Advanced LIGO zero-detuning high-power design curve and seeded, so it is reproducible and
      does not change under a parameter sweep.
      \n\nThe GW150914 traces are the figure data published with Abbott et al. (2016), Phys. Rev.
      Lett. 116, 061102, doi:10.1103/PhysRevLett.116.061102, released by the Gravitational Wave
      Open Science Center under CC BY 4.0. They were decimated from 16384 Hz and quantized to
      16 bits; nothing was shifted, inverted, filtered or aligned. The Hanford-Livingston lag and
      sign are measured by the build and recorded, not applied.
      \n\nScreens 23-29 use a second instrument over a second dataset: thirty-two seconds of
      4096 Hz strain for each of five events, retrieved from the GWOSC event API at build time with
      pinned checksums and committed as one detector per event. Gravitas whitens each by a median
      Welch estimate of that detector's own noise in the same thirty-two seconds - not the design
      curve the lab's synthetic noise uses - and computes a constant-Q map from it. What it
      measures is stated on screen: the last instant anything clears a noise threshold derived
      from the number of pixels searched, and the loudest frequency at fixed times before it.
      It does not measure a chirp mass; one was built, was unstable across the five events, and
      was left out. The masses, distances, redshifts and signal-to-noise ratios are copied from
      GWTC-1 and GWTC-2.1, shown under a heading that says so, and held until the student
      turns them on. The model track on screen 28 is the lab's leading-order chirp for the
      catalog chirp mass times one plus the catalog redshift, which is the one place this investigation
      uses a cosmological quantity, and it is a catalog value rather than an assumption.
      \n\nNone of this is the ordinary sandbox. Its inspirals run on a damping constant and its
      sounds are quantized onto a musical scale, and the investigation says so on screen 2. The full
      specification, including what is deliberately absent, is at ${MODEL_PAGE}#gravitational-waves.`,
  },

  'the-suns-motion': {
    topic:
      'The Sun’s motion from Gaia: a velocity from parallax, proper motion and radial velocity, the solar apex, the stars’ lag behind the Galaxy’s rotation, and an assumption that cannot be measured away',
    difficulty: 'Introductory (data-driven)',
    placement:
      'After Lines and Motion, once students can turn a Doppler shift into a radial velocity, and before The Rotating Disk. It supports OpenStax Astronomy 2e section 25.1 (the architecture of the Galaxy), and works in an upper-level course as an introduction to what a reference frame assumes.',
    overview:
      'Students turn 1,570 real Gaia DR3 stars into velocities (U toward the Galactic center, V along the rotation, W toward the north Galactic pole) and measure the Sun’s velocity relative to the nearer ones as minus their mean, with uncertainties. They find the Sun moving about 10, 22 and 9 km/s in U, V and W relative to the stars within 100 pc, and learn why V is so large: the stars lag the Galaxy’s rotation (asymmetric drift). Taking out the lag gives the Sun’s V against the local standard of rest, and two published ways of doing so disagree by about 8 km/s. The investigation states both, lets the student record each, and makes the choice an assumption to state.',
    priorKnowledge: [
      'A Doppler shift gives a radial velocity (Lines and Motion)',
      'That a star’s proper motion is its angular drift across the sky and parallax its distance',
      'Components of a vector, and the square root of a sum of squares',
    ],
    keyConcepts: [
      {
        heading: 'Three measurements make a velocity',
        body: 'Parallax gives distance, proper motion times distance gives the speed across the sky, and the radial velocity gives the speed along the line of sight. The galactic kernel resolves them into U, V and W.',
      },
      {
        heading: 'The Sun’s motion is minus the crowd’s mean',
        body: 'Relative to a sample of stars the Sun’s velocity is the negative of their mean velocity, with an error of the mean (the scatter over the square root of the count). It is relative to those stars, not to the Galaxy.',
      },
      {
        heading: 'Asymmetric drift',
        body: 'Stars with more stirred-up orbits lag a circular orbit by about sigma_U squared over 80 km/s (Strömberg). That is why V is the largest component relative to the stars, and why the stars’ mean is not the local standard of rest.',
      },
      {
        heading: 'A choice the sample cannot make',
        body: 'Taking out the Strömberg lag gives the Sun’s V against the LSR as about 3.8 km/s; Schönrich, Binney and Dehnen (2010) found 12.24 km/s by arguing that the lag also depends on metallicity. The drift fit across color bins in this sample is too noisy to choose. The instrument offers both, labeled, and the investigation asks the student to state which they use.',
      },
    ],
    features: [
      {
        name: 'Solar-motion instrument (galactic family)',
        text: 'Stars within a chosen distance as a U-V velocity plot or a Hammer-Aitoff sky map with the apex marked; three frames for the Sun’s V (the mean of the stars, the Strömberg LSR, the Schönrich LSR adopted); every number in a list with its uncertainty.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: the student checks the ratio of the uncertainties of their own two samples against the square root of their own star counts. Advanced: the one report sentence that changes between the frames (the Sun’s speed is about 14 against 19 km/s at 100 pc), and what sample could settle the choice.',
      },
      {
        name: 'The Observatory',
        text: 'The same Gaia table opens in the Observatory (gaia-solar-neighborhood), whose sky panel draws it on a Galactic map and as proper-motion vectors.',
      },
    ],
    misconceptions: [
      {
        claim: 'The Sun is at rest, or the stars’ average motion is zero.',
        response:
          'Predict step. Seen from a moving Sun a still crowd streams the other way; the Sun’s motion is minus the mean.',
      },
      {
        claim: 'V is large because Gaia measures it badly.',
        response:
          'Why is V the biggest. The error of V is about the same as the others; the 22 km/s is the stars’ lag.',
      },
      {
        claim: 'The apex is the Galactic center.',
        response:
          'Where is the Sun heading. The apex is tens of degrees from the center because V dominates.',
      },
      {
        claim: 'One of the two published values is simply correct.',
        response:
          'Record both and Your assumption. Both are published; this sample cannot choose; the investigation is built so that a student must say which one they assumed.',
      },
    ],
    teachingNotes: [
      'OPEN SCIENCE ITEM (maintainer): the Sun’s V against the LSR is not chosen by Gravitas. Strömberg’s correction from this sample gives 3.77 km/s at 100 pc (the old Dehnen and Binney 1998 value was 5.2); Schönrich et al. 2010 give 12.24. The third frame in the instrument adopts 12.24 and says so on screen. The core measurement accepts 3.77 within 0.5 and 12.24 within 0.3.',
      'The core measurement accepts U = 10.5 within 1.5, V = 21.9 within 2 and W = 9.1 within 1.5 (Schönrich et al. U = 11.1 and W = 7.25 are inside the sample’s own uncertainty plus the package check’s 3 km/s).',
      'The solar sample is not volume-complete (Gaia radial velocities exist for bright stars) and its near stratum is over-sampled on purpose; the investigation never uses its star counts, only the means and scatter. GALACTIC_DYNAMICS.md lists the limits.',
      'The advanced step about color-bin fits no longer cites a repository note to the student, who cannot check it in the instrument; it argues from the error of a mean falling only as the square root of the count. For the instructor: GALACTIC_DYNAMICS.md records 12.3 ± 6.7 km/s for one choice of bins, an error about as large as the 8 km/s between the two values, and the drift fit has not been shown to be stable against the choice of bins.',
      'The Gaia data are CC BY-NC 3.0 IGO: not for commercial use (D-GAIA-01, ratified by the maintainer).',
    ],
    discussion: [
      'Why can a measurement relative to nearby stars not be quoted as the Sun’s speed in the Galaxy?',
      'What sample would let you choose between the two LSR values, and what else would you need to know about its stars?',
      'If the apex were at l = 0, what would that say about the Sun’s orbit?',
    ],
    extensions: [
      'The Rotating Disk uses the same stars’ proper motions to measure how the Galaxy rotates.',
      'Compare the Sun’s U, V and W within 50 pc and within 1,000 pc, and say which is the cleaner reference and why.',
    ],
    modelNotes:
      'Velocities by the galactic kernel (js/kernels/galactic/coords.js, motion.js): ICRS to Galactic with the Hipparcos/Gaia matrix, proper motions rotated to l and b, space velocity from the standard formulae. The Sun’s motion is minus the sample mean with the error of the mean; the Strömberg lag is sigma_U squared over 80 km/s. See GALACTIC_DYNAMICS.md.',
  },

  'the-rotating-disk': {
    topic:
      'The Galaxy’s rotation from data: the Oort constants from Gaia proper motions, the published rotation curve, and a bulge-disk-halo mass model',
    difficulty: 'Introductory (data-driven)',
    placement:
      'After The Sun’s Motion and before or alongside The Missing Mass at the advanced depth, which uses the same curve. It supports OpenStax Astronomy 2e section 25.3 (the mass of the Galaxy).',
    overview:
      'Students see that differential rotation puts a double wave in the proper motions of nearby stars along the Galactic plane, measure the Oort constants A and B from 1,570 Gaia stars, and turn A − B into the Sun’s circular speed (about 247 km/s, with an uncertainty of about 26). They then set the Milky Way’s published rotation curve (Bhattacharjee et al. 2014, 2 to 25 kpc) against a bulge, a disk and a halo: stars and gas alone, with the disk bounded in mass, fit it with a reduced chi-square of 50; adding a halo gives 4.8. They are asked what the comparison assumes.',
    priorKnowledge: [
      'The Sun’s Motion, or at least U, V and W and proper motions',
      'A rotation curve and what a flat one implies (The Missing Mass)',
      'Reading a fit’s chi-square qualitatively',
    ],
    keyConcepts: [
      {
        heading: 'The double wave',
        body: 'Seen from the Sun, differential rotation makes the proper motion in longitude go as A cos 2l plus B, so longitudes 180 degrees apart match.',
      },
      {
        heading: 'Weighting is physics',
        body: 'The quantity is a speed over a distance, so a fixed speed scatter is largest for the nearest stars. An unweighted fit lets them dominate and fails (A about −2 ± 13); weighting by 1 over parallax squared gives A = 14.5 ± 2.6 and B = −15.2 ± 1.8 km/s/kpc, within two sigma of Bovy 2017 (A is 0.3 sigma away, B 1.8). The older stars lag the circular motion, and a synthetic test found that shifts A by about 2 km/s/kpc: the interval is the sample’s scatter, not a guarantee that it contains the circular-orbit constants.',
      },
      {
        heading: 'A comparison of models, not a measurement of a halo',
        body: 'The reduced chi-square falls from 50 to 4.8 with a halo, and is still not 1. The result is that a halo is enough within a simple model; the disk’s bound, the Sun’s distance and speed and the model’s shapes are assumptions.',
      },
      {
        heading: 'Why the disk is bounded',
        body: 'Without a bound on the disk’s mass (here 8 times 10 to the 10 solar masses) a disk alone fits as well as a halo and the fit says nothing; the bound is a stated assumption from independent estimates of the Galaxy’s stellar mass.',
      },
    ],
    features: [
      {
        name: 'Rotating-disk instrument (galactic family)',
        text: 'The Oort fit with its binned data, with a switch between the weighted and the unweighted fit; the rotation curve with sliders for the disk’s mass and scale, the halo’s speed and core, or best fits with and without a halo; chi-square and reduced chi-square listed.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: the mass inside two radii the student chooses, by M = v² r / G (an estimate, as the disk is not spherical), and whether it should still be growing where the curve is flat. Advanced: the halo’s share of the force at the Sun under the best-fit disk (43.5 percent) and under a lighter disk the student fits by hand, what range to report, and why the disk is bounded.',
      },
      {
        name: 'Data behind the curve',
        text: 'The rotation curve is the milky-way-rotation-curve data package, three sets of the Sun’s distance and speed with citations by region; the Observatory opens it as a table.',
      },
    ],
    misconceptions: [
      {
        claim: 'Without weighting, the nearest stars are the best ones.',
        response: 'Why weight the stars. They are the noisiest in these units.',
      },
      {
        claim: 'The better fit proves dark matter exists in that form.',
        response:
          'What the fit assumes. It shows a halo is enough in a simple model; the disk bound, R0 and V0 are assumptions.',
      },
      {
        claim: 'The halo dominates the force everywhere.',
        response:
          'Where the halo matters. At the Sun the stars and gas are the larger share in this fit (203 against 178 km/s); the halo takes over far out.',
      },
      {
        claim: 'A flat rotation curve is just what a disk of stars does.',
        response:
          'Stars only fit. The best stars-only curve falls away past about 10 kpc and misses the measured points (reduced chi-square of 50).',
      },
    ],
    teachingNotes: [
      'The rotation curve is the R0 = 8.3 kpc, V0 = 244 km/s set of Bhattacharjee et al. 2014 Table 2, disk-region points selected from 2 to 25 kpc, which are 15 points between 2.6 and 18.6 kpc (the investigation says so), with errors floored at 3 km/s. The data package carries two other sets; the instrument uses one and says so (D-GAIA-02: cited by region, not by point).',
      'The Sun’s distance 8.3 kpc is an assumption in the circular speed from the Oort constants, stated on screen.',
      'The unweighted Oort fit is shown on purpose: A about −1.9 ± 13.2, B about −7.9 ± 9.3. It is an investigation in why a fit needs the right weights, not a second result. The fit carries the factor cos b (the in-plane distance over the distance): the velocity along l of a rotating disk is d cos b (A cos 2l + B). Earlier editions left it out and read A 13.5, B −13.7 and a circular speed of 226 km/s: low by about the sample’s mean cos b (0.85) for a noise-free disk, and on these stars A by 7 percent, B by 10 percent and the speed by 8 percent; the corrected values are 14.5, −15.2 and 247 km/s (found by the kinematics gate).',
      'The model fit is Nelder-Mead with several starts in the galactic kernel; the best-fit values the investigation quotes are deterministic.',
    ],
    discussion: [
      'Why do proper motions along the plane make a double wave and not a single one?',
      'If the disk could have any mass, what would the fit say about a halo?',
      'What would change if the Sun were at 8.0 kpc with V0 = 200 km/s?',
    ],
    extensions: [
      'The Missing Mass, advanced depth, fits the same measured curve.',
      'Compare the circular speed from A − B with the curve’s value at the Sun, and say whether they agree within their uncertainties.',
    ],
    modelNotes:
      'Oort constants: linear least squares of 4.74 times the proper motion in longitude on cos b times A cos 2l and B, and the Sun’s reflex, weighted by 1 over parallax squared (js/kernels/galactic/motion.js). Mass model: bulge as a point mass, an exponential disk and a pseudo-isothermal halo (js/darkMatter.js galaxyCurveAt), fitted by chi-square (js/kernels/galactic/rotation.js).',
  },

  'cluster-membership': {
    topic:
      'Cluster membership from motion: a mixture fit over Gaia proper motions and parallaxes, membership as a probability, and a check against a color-magnitude diagram',
    difficulty: 'Introductory (data-driven)',
    placement:
      'After Lives of Stars (or any use of a color-magnitude diagram), and independent of the other two galactic investigations. It supports OpenStax Astronomy 2e on star clusters (chapter 22) and is a first investigation in separating a population from a background.',
    overview:
      'Students see that a cluster is a tight clump in proper motion among the broad cloud of field stars, measure NGC 2420’s proper motion and member count from a two-component mixture fit (about 506 of 993 stars, moving at −1.23, −2.04 mas/yr), and meet the central idea: each star has a membership probability, and a count of members is a count above a threshold someone chooses. The count hardly changes between 0.1 and 0.99 here because the cluster is well separated. A color-magnitude diagram that the fit never used confirms the members as one population, and a mean parallax gives about 2.6 kpc with the zero-point not corrected.',
    priorKnowledge: [
      'A color-magnitude diagram and what a main sequence is',
      'Proper motion and parallax',
      'Probability as a number between 0 and 1',
    ],
    keyConcepts: [
      {
        heading: 'A cluster moves together',
        body: 'Stars born together share a motion to within about 0.08 mas/yr (about 1 km/s), while the field’s spread is several mas/yr.',
      },
      {
        heading: 'A probability, not a label',
        body: 'The fit gives the chance a star belongs to the cluster given its measurements and their errors. A member list needs a threshold, which is a stated choice.',
      },
      {
        heading: 'An independent check',
        body: 'The fit uses only proper motion and parallax. A narrow main sequence among the members in the color-magnitude diagram is a result it did not put in.',
      },
      {
        heading: 'What a parallax distance leaves out',
        body: '1 over the instrument’s mean parallax is an uncorrected reading, not the cluster’s distance. With a zero point per star the measured distance is 2.324 kpc, with a statistical interval of 2.316 to 2.332 kpc and no systematic floor; it is not validated against a published catalog distance (leg E1 is NOT RUN) and lies below every distance in the validation’s table of sources.',
      },
    ],
    features: [
      {
        name: 'Cluster-members instrument (galactic family)',
        text: 'Proper-motion plane or color-magnitude diagram with stars above a threshold highlighted; the fit over proper motion alone or with parallax; the threshold; listed counts, expected members, uncertain stars, cluster motion, spread, mean parallax and distance.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: the members’ internal speed spread (about 1 km/s; the reciprocal of the parallax is read in the core). Advanced: the expected number of field stars (487) and what parallax adds to a proper-motion-only fit (the borderline stars go from 8 to 4).',
      },
      {
        name: 'The Observatory',
        text: 'The same table opens in the Observatory (gaia-ngc2420), whose sky panel draws the field on a Galactic map and each star’s proper motion as an arrow.',
      },
    ],
    misconceptions: [
      {
        claim: 'A star is either a member or it is not.',
        response:
          'A star at 0.5 and Why a probability. The data give a probability and the list is a choice of threshold.',
      },
      {
        claim:
          'A membership found from motion and then plotted in color-magnitude is circular.',
        response:
          'A check the fit did not use. The fit never saw color or brightness.',
      },
      {
        claim: 'A distance from a parallax is exact.',
        response:
          'What the distance leaves out. The zero point moves it from 2.555 to 2.324 kpc here, and the corrected value has no systematic floor.',
      },
      {
        claim: 'A smaller list of members is a cleaner one.',
        response:
          'Move the threshold. The count barely changes from 0.1 to 0.99 here, so a strict threshold mostly throws away stars that are almost surely members.',
      },
    ],
    teachingNotes: [
      'OPEN ITEM (maintainer): the measured distance of 2.324 kpc has not been validated against a published catalog distance for NGC 2420: leg E1 of GAIA_WORKFLOWS.md is NOT RUN until the CDS table of Hunt and Reffert 2023 can be fetched. The instrument’s 1 over parallax reading (0.385 mas, 2.6 kpc) has no zero point and is stated as an uncorrected reading.',
      'The core measurement accepts the proper motion within 0.05 mas/yr of (−1.227, −2.041), the member count 506 within 8, 497 and 509 at the two thresholds within 6, and the mean parallax within 0.02.',
      'The fit starts from fixed values (cluster at (−1, −2) mas/yr and 0.3 mas, field broad) so a result is reproducible; the number of uncertain stars is 4 with parallax and 8 without.',
      'Gaia data are CC BY-NC 3.0 IGO: not for commercial use (D-GAIA-01).',
    ],
    discussion: [
      'What would a less well separated cluster do to the count between 0.1 and 0.99?',
      'Why is a color-magnitude diagram a fair check, and when would it not be?',
      'Who is harmed if a catalog publishes only a member / non-member column?',
    ],
    extensions: [
      'Stellar populations investigations use cluster color-magnitude diagrams; compare NGC 2420’s turnoff with an isochrone.',
      'Open the Observatory’s Gaia NGC 2420 table and make the same plot.',
    ],
    modelNotes:
      'Two-component Gaussian mixture over proper motion and parallax by expectation-maximization (js/kernels/galactic/membership.js), each star’s own errors widening both components; the cluster’s intrinsic width uses the standard approximate update. See GALACTIC_DYNAMICS.md.',
  },
  'bending-light': {
    topic:
      'How a mass bends a ray of light: the weak-field formula, the Sun’s 1.75 arcseconds and where the formula stops being true',
    difficulty: 'Introductory (model-driven)',
    placement:
      'After What Is a Gravitational Wave (or any first work on general relativity). The first of three lensing investigations; it needs only proportional reasoning. It supports OpenStax Astronomy 2e chapter 24.',
    overview:
      'Students use a point-mass lens and a ray of light. A ray that grazes the Sun is turned by 1.75 arcseconds (4GM/(c²R), 1.7517 with the app’s constants), a ray 100 solar radii out by 0.0175, and the same ray past ten solar masses by 17.5. They compare the Newtonian half (0.88) with the two 1919 results, 1.98 and 1.61 arcseconds with probable errors of 0.12 and 0.30 (the 4-inch telescope at Sobral and Príncipe; the Sobral result carries most of the evidence), and find a black hole case (10^8 solar masses, ray at 2.4 Schwarzschild radii) where the formula gives 49 degrees and the model says it cannot be trusted.',
    priorKnowledge: [
      'Proportional and inverse reasoning',
      'Angles in arcseconds',
      'The idea that mass curves space (a sentence is enough)',
    ],
    keyConcepts: [
      {
        heading:
          'The bending is in proportion to the mass and inverse to the distance',
        body: 'Doubling the closest approach halves the angle; ten times the mass gives ten times the angle.',
      },
      {
        heading: 'Twice the Newtonian value',
        body: 'General relativity turns light by 4GM/(c²b), twice what Newton’s gravity gives a particle at the speed of light; the 1919 plates favored the larger.',
      },
      {
        heading: 'A weak-field formula has a boundary',
        body: 'The formula needs the ray to pass at many Schwarzschild radii; closer, it returns an angle that is not small and the model says so.',
      },
    ],
    features: [
      {
        name: 'Light-bending instrument (lensing family)',
        text: 'Bending against closest approach on logarithmic axes, with the Sun as a gray reference and the weak-field limit shaded; mass and closest approach controls; listed mass, closest approach, Schwarzschild radius, the ratio, the bending, the Newtonian half and whether the weak field holds.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: the Sun’s bending by hand. Advanced: the distance at which rays from the limb cross, 548 au.',
      },
      {
        name: 'Presets',
        text: 'The Sun’s limb, a ray 100 solar radii out, a ten-solar-mass star and a black hole of 100 million Suns load in one click, each with its readout.',
      },
    ],
    misconceptions: [
      {
        claim: 'Light has no mass, so gravity cannot bend it.',
        response:
          'Mass curves space, and light follows the curve; the bending is real and measured.',
      },
      {
        claim: 'The bending is the same at any distance.',
        response:
          'It falls as one over the closest approach: a hundred times farther, a hundredth the angle.',
      },
      {
        claim: 'The formula works for a black hole’s edge.',
        response:
          'It is a weak-field result; at 2.4 Schwarzschild radii the instrument says it cannot be trusted.',
      },
      {
        claim: 'Only a black hole can bend light.',
        response:
          'Any mass does: the Sun’s limb turns a ray by 1.75 arcseconds.',
      },
    ],
    teachingNotes: [
      'The model is a thin point lens in the weak field (GRAVITATIONAL_LENSING.md). Say so if a student asks about a ray that dips close to a black hole.',
      'The 1919 values are from Dyson, Eddington and Davidson (1920), whose ± are probable errors: 1.98 ± 0.12 from the 4-inch telescope at Sobral, which they weight most, and 1.61 ± 0.30 from Príncipe, which they say has much less weight (cloud). A third series, the Sobral astrographic plates, came out of focus and gave 0.93 with little weight; the investigation says so. Later reductions of the plates are debated; the investigation states only the published numbers.',
      'The Sun’s bending uses the app’s constants, 1.7517 arcseconds; the rounded 1.75 is the textbook value.',
      'The instrument’s closest approach is a log slider in solar radii, so the Sun’s limb is the left-hand preset; remind students the Newtonian row is half of the other.',
    ],
    discussion: [
      'Why is a measurement that could have gone either way worth more than one that could not?',
      'What would you need to measure to test the formula nearer a black hole?',
      'A ray passes the Sun at twice the radius: what does the bending do, and where does it cross the axis?',
    ],
    extensions: [
      'Continue with Einstein Rings and Arcs.',
      'Compare with the black-hole lab’s photon ring.',
    ],
    modelNotes:
      'js/kernels/lensing/lens.js: deflectionAngle = 4GM/(c²b), valid for b much greater than 2GM/c²; the instrument shades b below ten Schwarzschild radii. See GRAVITATIONAL_LENSING.md.',
  },
  'einstein-rings-and-arcs': {
    topic:
      'Strong lensing geometry: the Einstein radius of a star and of a galaxy, the mass inside a ring, and the images of an off-axis source',
    difficulty: 'Introductory (model-driven)',
    placement:
      'After Bending Light. It supports OpenStax Astronomy 2e chapter 24 and is a first look at how astronomers weigh galaxies and clusters without knowing what they are made of.',
    overview:
      'Students read the Einstein radius with the source straight behind the lens: 1.01 milliarcseconds for one solar mass at 4 kpc, 0.638 arcseconds (3.09 kpc at the lens) for 10^11 solar masses at 1 Gpc. They change the mass until the ring is 1.0 arcsecond (2.46 × 10^11), find the two images of a source half an Einstein radius off-axis for a point mass (1.28 and −0.78, total 2.18) and an isothermal galaxy (1.5 and −0.5, total 4), and explain why most lensed galaxies are arcs.',
    priorKnowledge: [
      'Bending Light (the deflection angle)',
      'Angular size and the arcsecond',
      'Square roots',
    ],
    keyConcepts: [
      {
        heading: 'The ring is a mass scale',
        body: 'The Einstein radius grows as the square root of the mass inside it, so a measured ring gives that mass whatever the lens is made of.',
      },
      {
        heading: 'A star’s ring is too small to see',
        body: 'About a milliarcsecond: stars lens by changing brightness; galaxies make arcsecond rings Hubble resolves.',
      },
      {
        heading: 'The images depend on the lens',
        body: 'The same ring and source position give 2.18 times the light for a point mass and 4 for an isothermal galaxy.',
      },
    ],
    features: [
      {
        name: 'Lens-plane instrument (lensing family)',
        text: 'The sky around a lens in units of the Einstein radius with the ring, the source disk and the lensed images; a point mass or a singular isothermal sphere; mass inside the ring, lens distance (source at twice the distance), source offset and radius; listed Einstein radius in mas and arcseconds, its size at the lens, the equivalent galaxy speed spread, the images and magnifications and the point-mass time delay.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: the mass inside a 1-arcsecond ring by hand (2.46 × 10^11). Advanced: the speed spread of the galaxy that makes it, 263 km/s.',
      },
      {
        name: 'Presets',
        text: 'A Sun at 4 kpc, a galaxy at 1 Gpc with the source straight behind or off to one side, and an isothermal galaxy load in one click.',
      },
    ],
    misconceptions: [
      {
        claim: 'A ring needs a very special lens.',
        response:
          'It needs an alignment, not a special lens: any lens makes one when the source is exactly behind it.',
      },
      {
        claim: 'The ring’s mass is the mass of the galaxy’s stars.',
        response: 'It is all the mass inside the ring, dark matter included.',
      },
      {
        claim: 'Lensed galaxies should be rings.',
        response: 'Alignment is rarely exact; off-axis the images are arcs.',
      },
      {
        claim: 'A bigger lens always makes a bigger ring on the sky.',
        response:
          'The ring grows as the square root of the mass and falls with distance; a star’s ring is a thousand times smaller than a galaxy’s.',
      },
    ],
    teachingNotes: [
      'Distances are Euclidean with the source at twice the lens distance: no cosmology, no ellipticity or external shear (GRAVITATIONAL_LENSING.md). Say so for a student who compares with a real lens such as the Einstein Cross.',
      'The mass slider is the mass inside the Einstein radius; for the isothermal sphere the instrument gives the equivalent speed spread, 4π(σ/c)²Dls/Ds = θE.',
      'The inner image’s magnification is negative because it is flipped; the totals use absolute values.',
      'The source offset is a slider, not a draggable point (the widget framework has no pointer hook); it works from the keyboard.',
    ],
    discussion: [
      'Why does a galaxy at a billion parsecs make a ring a thousand times larger than a star at four thousand?',
      'What would a ring of 1 arcsecond around a galaxy with only 10^10 solar masses of stars tell you?',
      'How would the picture change if the lens were not circular?',
    ],
    extensions: [
      'Continue with A Lens Passing By.',
      'Open the model page for the thin-lens assumptions.',
    ],
    modelNotes:
      'js/kernels/lensing/lens.js: einsteinAngle, sisEinsteinAngle, pointImages (lens equation y = x − 1/x), sisImages (y = x − sign x) and pointTimeDelay. The mass is the mass inside the Einstein radius for either lens. See GRAVITATIONAL_LENSING.md.',
  },
  'a-lens-passing-by': {
    topic:
      'Microlensing light curves: the peak, the crossing time, the mass–distance–speed degeneracy, blended light, a finite source and a fit of a synthetic event',
    difficulty: 'Introductory (model-driven)',
    placement:
      'After Einstein Rings and Arcs. It connects lensing to time-domain astronomy and supports OpenStax Astronomy 2e chapter 24; the advanced depth uses the inference core’s fitter.',
    overview:
      'Students watch a star brighten as a 0.3 solar-mass lens 6 kpc away crosses in front of it at 200 km/s: a pass at 0.1 Einstein radii peaks at 10.04, the crossing time is 16.6 days and the star stays above 1.34 times its baseline for 33 days; at 400 km/s the time halves. A brown dwarf of 0.075 solar masses at 2 kpc and 100 km/s makes the same curve, as does 0.68 at 6 kpc and 300 km/s, so one curve cannot weigh the lens. Half the light blended lowers the peak to 5.5; a star of radius 0.1 Einstein radii at u0 = 0.01 peaks at 20, not 100. The advanced depth fits a synthetic event with the blend free (tE 25.2 ± 0.7 days) and held at none (chi-square 2.13, tE 17.4 ± 0.06).',
    priorKnowledge: [
      'Einstein Rings and Arcs (the Einstein radius)',
      'Reading a light curve',
      'Speed, distance and time',
    ],
    keyConcepts: [
      {
        heading: 'The curve fixes one number for three unknowns',
        body: 'The crossing time is the Einstein radius over the speed; mass, distance and speed are degenerate.',
      },
      {
        heading: 'Blending and finite size change the peak',
        body: 'Blended light dilutes the rise; a star with a size caps it near 2 over its radius in Einstein radii.',
      },
      {
        heading: 'An error bar is conditional on the model',
        body: 'The fit that assumes no blend has a small error bar and a wrong answer; the free fit’s larger bar is the honest one.',
      },
    ],
    features: [
      {
        name: 'Lens-passing instrument (lensing family)',
        text: 'The light curve of a point lens crossing a star: mass, lens distance (source at 8 kpc), speed, closest approach, source share of the light and source radius; listed Einstein angle and radius, crossing time, peak, time above 1.34 and the masses that make the same curve at other distances and speeds; a synthetic event with noise, with its fits.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: the crossing time (16.6 days) and the magnification at u = 0.5 (2.18) by hand. Advanced: fit the synthetic event with the blend free and held.',
      },
      {
        name: 'The synthetic event and the forward model',
        text: 'The microlensing forward model (js/forward/models/microlensing.js) returns a gravitas.observation time series labeled synthetic with a truth manifest, for the inference core and the Observatory. No authentic event ships: its terms of use could not be confirmed (D-LENS-01).',
      },
    ],
    misconceptions: [
      {
        claim: 'The light curve tells you the lens’s mass.',
        response:
          'It tells you the crossing time, one combination of mass, distance and speed.',
      },
      {
        claim: 'A closer pass can brighten the star without limit.',
        response:
          'A real star has a size; at u0 = 0.01 and radius 0.1 the peak is 20, not 100.',
      },
      {
        claim: 'A fit with a small error bar must be right.',
        response:
          'The no-blend fit’s bar is 0.06 days and its answer is 8 days short, with chi-square 2.1.',
      },
      {
        claim: 'The star really brightens, so something is heating it.',
        response:
          'Its output is unchanged; the lens focuses more of the same light toward us, and the curve is symmetric.',
      },
    ],
    teachingNotes: [
      'The model is one point lens, a uniform source disk and straight constant-speed motion; no parallax, limb darkening, binary lens or second source (GRAVITATIONAL_LENSING.md).',
      'The synthetic event has a fixed seed, so every student sees the same points, and the answer key is exact; the truth (t0 = 0, u0 = 0.15, tE = 25 days, source share 0.6) is in the investigation’s source file, not on screen.',
      'The tolerance on the free fit is two standard errors; the held fit’s chi-square is read, not its tE, so a student cannot be marked wrong for a narrower reading.',
      'Presets “A very close pass, finite source” and “Fit the synthetic event” are the two to rehearse; the fit rows appear only with the synthetic event switched on.',
    ],
    discussion: [
      'Which of mass, distance and speed would you most like to measure independently, and how?',
      'Why is a fit with an unstated assumption more dangerous than one with a big error bar?',
      'What would a second observer in space change?',
    ],
    extensions: [
      'Open the microlensing forward model in the Observatory’s synthetic observations.',
      'Read the model page for the thin-lens and point-mass assumptions.',
    ],
    modelNotes:
      'js/kernels/lensing/microlensing.js (Paczynski, uniform finite source by ring integration, blending) and fit.js (the inference core’s createProblem and refine, multi-start, source and blend fluxes solved exactly). Validated against closed forms and over 30 seeds in tests/lensingKernel.test.js. See GRAVITATIONAL_LENSING.md.',
  },
  'who-gets-counted': {
    topic:
      'Selection by a magnitude limit: what a survey counts, what it misses and why a catalog is not a census',
    difficulty: 'Introductory (model-driven)',
    placement:
      'After Lives of Stars (or any work with luminosity and absolute magnitude). The first of three selection-effects investigations; it needs only the magnitude scale and the idea of distance. It supports OpenStax Astronomy 2e chapter 19 on stellar populations and surveys.',
    overview:
      'Students count a synthetic population of stars at three magnitude limits. A limit of 14 counts 167 of 2,645 stars (6.3 percent) and a limit of 18 counts 1,289 (48.7 percent); every star a limit of 18 misses is faint (absolute magnitude above 8). A Sun-like star can be counted to 711 pc at limit 14 but a red dwarf only to 63 pc, and the counted stars average 3.8 in absolute magnitude against 8.3 for every star. The point: a survey counts what it can see, and that is not a census.',
    priorKnowledge: [
      'The magnitude scale and what absolute magnitude means',
      'Distance and the inverse-square law',
      'A luminosity function in words: more faint stars than bright',
    ],
    keyConcepts: [
      {
        heading: 'A limit selects on apparent brightness',
        body: 'Stars are counted when they look brighter than the limit, which mixes how bright they are with how far away.',
      },
      {
        heading: 'The missing stars are the faint ones',
        body: 'Red dwarfs are the commonest stars and the faintest, so a shallow survey loses most of the population.',
      },
      {
        heading: 'A truth that real surveys lack',
        body: 'The stars are synthetic, so every missed star is known. A real survey cannot see its own misses.',
      },
    ],
    features: [
      {
        name: 'Who-gets-counted instrument (survey family)',
        text: 'Absolute magnitude against distance with the limit drawn, or the cumulative counts; the magnitude limit; listed counts, share, the faint share of the missed stars, the distance to which a Sun-like star and a red dwarf are counted, and the mean magnitudes of all and of counted stars.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: the distance by hand and the volume gained per magnitude (3.98). Advanced: the same drift of brightness with distance in the real Gaia solar-neighborhood table (8.80 to 4.23, 4.56 mag).',
      },
      {
        name: 'The synthetic survey',
        text: 'The same universe can be surveyed outside the investigation: the survey forward model (js/forward/models/survey.js) returns a gravitas.observation table labeled synthetic, with a truth manifest listing every star, its true absolute magnitude and the ids of the stars that were missed (SELECTION_EFFECTS.md).',
      },
    ],
    misconceptions: [
      {
        claim: 'Most stars are like the bright ones we see.',
        response:
          'The counted stars average four and a half magnitudes brighter than every star in the model.',
      },
      {
        claim: 'A deeper survey counts everything.',
        response: 'At limit 18 half the stars are still missed.',
      },
      {
        claim: 'The missed stars are a random sample.',
        response: 'All of them are faint: the survey selected on brightness.',
      },
      {
        claim: 'A bigger telescope would fix it.',
        response:
          'A deeper limit helps but never reaches the faint end of a population that rises toward faint stars; the model still misses half the stars at limit 18.',
      },
    ],
    teachingNotes: [
      'The model is bolometric: no bolometric correction, no dust, no binaries, stars uniform in space (SELECTION_EFFECTS.md). Say so if a student asks whether the numbers are real.',
      'The core values come from a fixed seed (survey-lab-1), so every student sees the same 2,645 stars.',
      'The real-sample comparison uses the Gaia table, a stratified and radial-velocity-selected subset (CC BY-NC 3.0 IGO, D-GAIA-01); its shell means are stated in the advanced step and recomputed by a test.',
      'All three selection-effects investigations use the same fixed synthetic universe, so every student sees the same stars and the answer key is exact.',
    ],
    discussion: [
      'What would a survey of only the nearest 100 parsecs miss, and what would it get right?',
      'Who would be misled by a catalog of the brightest stars, and how?',
      'How would you know how many stars a real survey missed?',
    ],
    extensions: [
      'Continue with Why the Bright Ones Win, which measures the bias.',
      'Open the Gaia solar-neighborhood table in the Observatory and plot absolute magnitude against distance.',
    ],
    modelNotes:
      'js/survey/model.js: a cone of stars uniform in space drawn from the stellar-population synthesis, observed with a limit on the measured magnitude; every draw keyed by seed and star index. See SELECTION_EFFECTS.md.',
  },
  'why-the-bright-ones-win': {
    topic:
      'Malmquist bias and a second bias from selecting on a well-measured parallax, each measured against a known truth',
    difficulty: 'Introductory (model-driven)',
    placement:
      'After Who Gets Counted. It supports OpenStax Astronomy 2e chapter 19 and is a first look at a bias that every distance-limited statistic in astronomy has to address.',
    overview:
      "Students group the survey by distance and compare the counted stars with all stars in each shell: at limit 16 the counted stars are brighter by 0.50 mag in the nearest shell and 3.56 mag in the farthest. For standard candles with a scatter of 0.7 mag the measured bias at the limit (-0.645) agrees with Malmquist's closed form (-1.382 sigma squared = -0.677). A parallax cut of 3 sigma makes measured parallaxes 18 percent too large and absolute magnitudes 0.25 mag too faint; a cut of 10 removes the bias but leaves 82 of 471 stars.",
    priorKnowledge: [
      'Who Gets Counted (or the magnitude limit idea)',
      'Parallax and distance',
      'Squaring a number',
    ],
    keyConcepts: [
      {
        heading: 'The bias grows with distance',
        body: 'A fixed apparent limit needs a brighter star at every larger distance, so far shells keep only the brightest of their stars.',
      },
      {
        heading: 'A closed form for a simple case',
        body: 'For equal-density stars with a Gaussian luminosity function the shift is -1.3816 sigma squared, and it quadruples when the scatter doubles.',
      },
      {
        heading: 'Cuts make new selections',
        body: 'Selecting on a well-measured parallax removes one bias and adds another; a stricter cut costs most of the sample.',
      },
    ],
    features: [
      {
        name: 'Malmquist instrument (survey family)',
        text: 'Bars of bias by shell of distance; the magnitude limit; two kinds of star (a population, or standard candles); a parallax cut; listed means, bias, shells, the bias at the limit with its closed form, and the parallax selection bias. The astrometer is deliberately weaker than Gaia so that the second bias is visible.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: the closed form by hand for sigma 0.7 (0.677) and 1.4 (2.708). Advanced: the luminosity error from the parallax bias (20.6 percent) and the real Gaia table drifting the same way (8.80, 6.68, 5.35, 4.23 mag).',
      },
      {
        name: 'The synthetic survey',
        text: 'The same universe can be surveyed outside the investigation: the survey forward model (js/forward/models/survey.js) returns a gravitas.observation table labeled synthetic, with a truth manifest listing every star, its true absolute magnitude and the ids of the stars that were missed (SELECTION_EFFECTS.md).',
      },
    ],
    misconceptions: [
      {
        claim: 'Far stars are intrinsically brighter.',
        response:
          'The model has the same stars everywhere; the selection makes the drift. The real Gaia sample drifts the same way.',
      },
      {
        claim: 'Using more stars removes the bias.',
        response:
          'The bias is a property of the selection, not the sample size.',
      },
      {
        claim: 'A strict parallax cut is free.',
        response: 'It leaves 82 stars of 471 and they are the nearest.',
      },
      {
        claim: 'The bias is an error in the measurements.',
        response:
          'Every measured value is right; the bias is in which stars were selected to be measured.',
      },
    ],
    teachingNotes: [
      'The standard-candle comparison measures stars in the last half magnitude before the limit with their true apparent magnitudes; with 30,000 candles about 750 stars fall in it, so the agreement is within about 0.05 mag.',
      'The closed form is the textbook case (uniform density, no distance boundary); the cone has a boundary, so only the candle universe (500 pc, M = 10) is used for it.',
      'Spanish text is unreviewed by a native reader.',
      'The first two measure steps use the population; the standard-candle step uses a separate universe of 30,000 candles so that the closed form can be checked.',
    ],
    discussion: [
      'Why does a standard candle with no scatter have no Malmquist bias?',
      'Which is worse for a distance scale, Malmquist bias or the parallax selection bias?',
      'How could a survey design avoid both?',
    ],
    extensions: [
      'Continue with The Completeness Curve.',
      'Compare the shell means of the Gaia solar-neighborhood table with the synthetic ones.',
    ],
    modelNotes:
      'js/survey/model.js: malmquistShells, malmquistAtMagnitude, malmquistFormula, parallaxSelectionBias. See SELECTION_EFFECTS.md.',
  },
  'the-completeness-curve': {
    topic:
      'Correcting a luminosity function for a completeness curve with the effective-volume method, and stating the residual bias',
    difficulty: 'Introductory (model-driven)',
    placement:
      'After Why the Bright Ones Win. It supports OpenStax Astronomy 2e chapter 19 and is the introduction to correcting a survey; the advanced steps serve an upper-level statistics-of-surveys module.',
    overview:
      "Students see that a raw count of faint stars is too low (96 and 57 percent of the truth in the two faintest bins even for a sharp edge at 20), that weighting each counted star by 1 over the volume it could be seen in recovers the truth (0.97 +/- 0.06 for a survey 50 percent complete at 17, where the raw count gets 13 percent), that three stars cannot carry a bin (0.78 +/- 0.46), and that working the absolute magnitudes out from the catalog's own parallaxes leaves a 60 percent bias (1.60 against 1.00) in the faintest bin.",
    priorKnowledge: [
      'Who Gets Counted and Why the Bright Ones Win',
      'Poisson counting (the error of N is the square root of N)',
      'Cube laws for volumes',
    ],
    keyConcepts: [
      {
        heading: 'The effective-volume method',
        body: 'Each counted star stands for 1 over the volume in which it could have been counted (Schmidt 1968).',
      },
      {
        heading: 'An error bar is part of the answer',
        body: '0.97 +/- 0.06 is consistent with 1; three stars give an error too large to say anything.',
      },
      {
        heading: 'Residual bias',
        body: 'A correction made from measured magnitudes inherits the measurement errors; the bias must be stated.',
      },
    ],
    features: [
      {
        name: 'Completeness instrument (survey family)',
        text: 'The luminosity function (truth, raw, corrected) or the completeness curve; the magnitude limit, the 50 percent point and the width of the fade; listed counts and shares for the two faintest bins, with the corrected value from true and from catalog magnitudes.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: the weight of one star (3.98) and the Poisson error (4.5 percent). Advanced: the Euclidean count slope 0.6, a real catalog (SDSS NGC 2420) running out beyond r = 21, and what a bootstrap can and cannot say.',
      },
      {
        name: 'The synthetic survey',
        text: 'The same universe can be surveyed outside the investigation: the survey forward model (js/forward/models/survey.js) returns a gravitas.observation table labeled synthetic, with a truth manifest listing every star, its true absolute magnitude and the ids of the stars that were missed (SELECTION_EFFECTS.md).',
      },
    ],
    misconceptions: [
      {
        claim: 'A correction recovers everything.',
        response:
          'Only where some stars were counted; three stars give 0.78 +/- 0.46.',
      },
      {
        claim: 'A bootstrap interval is the whole error.',
        response:
          'It is only the sampling spread; selection and magnitude bias are invisible to it.',
      },
      {
        claim: 'Corrected values should equal the truth exactly.',
        response:
          'They agree to within the Poisson error, which is the most a finite count can promise.',
      },
      {
        claim: 'A correction needs the true magnitudes.',
        response:
          "Only this synthetic survey has them; the measure step on the catalog's own magnitudes shows what an analyst gets instead, 1.60 against 1.00.",
      },
    ],
    teachingNotes: [
      "The catalog-magnitude value of 1.604 in the faintest bin depends on the instrument's astrometry (Gaia-like: 0.02 mas to magnitude 13); with worse parallaxes it is larger.",
      'The SDSS counts in the advanced step are from the NGC 2420 photometry table (a cluster field, not a uniform one) and are recomputed by a test.',
      "The statistics-of-surveys module is the advanced depth plus the pure functions in js/survey/model.js (sweepLimit, bootstrapLuminosityFunction) that use the analysis lab's bootstrap and quantiles.",
      'The predict step before the first measure is held until the measure step is answered, as in the other investigations.',
    ],
    discussion: [
      'How would you test a completeness curve you did not trust?',
      'What would you report from a survey with a bin that holds three stars?',
      'Why does a correction made from measured magnitudes differ from one made from true ones?',
    ],
    extensions: [
      'Sweep the limit over seeds in a notebook using js/survey/model.js sweepLimit and report the spread.',
      "Compare the model's luminosity function with the stellar-populations investigations.",
    ],
    modelNotes:
      'js/survey/model.js: effectiveVolume, recoveredLuminosityFunction (truth and catalog modes), completenessCurve, bootstrapLuminosityFunction. See SELECTION_EFFECTS.md.',
  },
  'inside-a-star': {
    topic:
      'Hydrostatic equilibrium and the polytrope: the central density and temperature of a star from its weight, how concentrated it is, and why the center is hot',
    difficulty: 'Introductory (model-driven)',
    placement:
      'After Lives of Stars (or any first work on stellar structure). The first of three stellar-interior investigations; it needs proportional reasoning and one power law. It supports OpenStax Astronomy 2e chapter 16.',
    overview:
      'Students use a polytrope scaled to a star. With n = 3, one solar mass and one solar radius (Eddington’s standard model) the center is 76.4 g/cm³ (54.2 times the mean of 1.41) and 11.8 million kelvin, half the mass lies inside 0.283 of the radius, and doubling the mass at the same radius doubles both the central density (153) and temperature (23.5 million kelvin). A red dwarf as n = 3/2 (0.2 solar masses, 0.22 solar radii) is only 5.99 times denser at the center and 6.74 million kelvin; a uniform ball (n = 0) has ratio 1 and half its mass inside 0.794. The depths estimate the temperature by hand (13.8 million kelvin) and the central pressure in units of GM²/R⁴ (11.05).',
    priorKnowledge: [
      'Lives of Stars (what a star is made of and why it shines)',
      'Density, pressure and the ideal gas law in words',
      'Powers and ratios',
    ],
    keyConcepts: [
      {
        heading: 'Weight sets pressure sets temperature',
        body: 'Hydrostatic equilibrium fixes the pressure at the center; for a gas of that density the pressure demands a temperature, with no fusion in the model.',
      },
      {
        heading: 'The temperature scales as M over R',
        body: 'Doubling the mass at the same size doubles the central temperature; a compact star is hotter than a diffuse one of the same mass.',
      },
      {
        heading: 'The index n is a concentration',
        body: 'A uniform ball has a central density equal to the mean; n = 3 puts fifty times more at the center; a red dwarf (n = 3/2) is in between.',
      },
    ],
    features: [
      {
        name: 'Polytrope instrument (interiors family)',
        text: 'Density, pressure, temperature and enclosed mass from the center to the surface for an index n from 0 to 4.5, a mass and a radius; listed ξ₁, the dimensionless mass, the central-to-mean density ratio, mean and central density, central pressure and temperature, the radius that holds half the mass and what the index approximates.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: the temperature scale GMμm/(kR) by hand, 13.8 million kelvin. Advanced: the central pressure in units of GM²/R⁴, 11.05.',
      },
      {
        name: 'Presets and the Stellar Lab',
        text: 'The Sun as n = 3, a red dwarf as n = 3/2, a uniform ball and a centrally condensed n = 4.5 load in one click. The Stellar Lab’s star card has an interior row that names the polytrope and its central values, stated as a model.',
      },
    ],
    misconceptions: [
      {
        claim: 'The center of a star is hot because fusion is happening there.',
        response:
          'The model has no fusion and the temperature is the same; fusion is possible because the weight already made the center hot.',
      },
      {
        claim: 'A star is the same density throughout.',
        response:
          'The Sun’s center is some fifty times denser than its average; half its mass is inside a quarter of its radius.',
      },
      {
        claim: 'A bigger star is hotter inside.',
        response:
          'The central temperature scales as M over R: for a given mass the larger star is cooler.',
      },
      {
        claim: 'The polytrope is the Sun.',
        response:
          'It is a shape with the right order of magnitude: the real center is denser (150 g/cm³) and hotter (15.7 million kelvin) than n = 3 gives.',
      },
    ],
    teachingNotes: [
      'The model is the Lane-Emden polytrope with an ideal-gas temperature at μ = 0.6 (STELLAR_STRUCTURE.md). Radiation pressure matters above about ten solar masses, where the temperature row is not to be trusted.',
      'The instrument gives the temperature in kelvin and the step asks for millions of kelvin: the conversion is part of the step.',
      'The real Sun is better described by n near 3.3 (central concentration 106). The investigation says that the model underestimates, and the instrument does not hide it.',
      'The Stellar Lab’s interior row uses n = 3/2 below 0.35 solar masses and n = 3 above, for main-sequence stars only; giants have a dense core in a tenuous envelope and white dwarfs have their own model.',
    ],
    discussion: [
      'Why would a more compact star of the same mass be hotter inside?',
      'What would have to be added to the model to say how fast the star radiates?',
      'The Sun’s real center is hotter than the model’s. Which way does that push the star’s structure?',
    ],
    extensions: [
      'Continue with Scaling the Main Sequence.',
      'Open the Stellar Lab and read the interior row for a 5-solar-mass star.',
    ],
    modelNotes:
      'js/kernels/stellar/polytrope.js (RK4 from a series start at small ξ, surface by bisection; closed forms for n = 0, 1, 5) and star.js. Checked against Chandrasekhar’s table to 2 × 10⁻⁵ in tests/stellarKernel.test.js. See STELLAR_STRUCTURE.md.',
  },
  'scaling-the-main-sequence': {
    topic:
      'Homology: what a scaling argument predicts for luminosity, radius and lifetime against mass, and how far the MIST zero-age models follow it',
    difficulty: 'Introductory (model-driven)',
    placement:
      'After Inside a Star. It uses log-log fits and exponents and supports OpenStax Astronomy 2e chapter 18; the advanced depth shows an exponent falling toward the Eddington limit.',
    overview:
      'Students set the exponents a homology argument predicts against the zero-age models of the MIST grid (eight masses, 0.2 to 40 solar masses). With electron scattering and the CNO cycle the predicted luminosity exponent is 3.00 and the fit over 2 to 40 solar masses is 3.16 with 0.143 dex of scatter; with Kramers opacity and the proton-proton chain it is 5.46 against 4.43 fitted over 0.5 to 2 solar masses; Kramers on massive stars scatters 0.92 dex. The radius exponent is predicted 0.789 and fitted 0.546; the lifetime exponent −2 against −1.82. The Sun’s MIST life is 9.88 Gyr against a nuclear timescale of 13.9. The depths find the 40 to 20 solar-mass luminosity ratio (5.29, against 8) and the effective exponent between them, 2.40.',
    priorKnowledge: [
      'Inside a Star (central temperature from weight)',
      'Reading log-log plots and exponents',
      'Main-sequence mass–luminosity relation as a fact',
    ],
    keyConcepts: [
      {
        heading: 'A scaling argument predicts exponents, not constants',
        body: 'The lines are slid to fit the height; what is tested is the slope, and the scatter that is left about it.',
      },
      {
        heading: 'Different physics dominates in different mass ranges',
        body: 'Low-mass stars are Kramers and proton-proton, massive stars electron scattering and CNO; one exponent cannot hold across both.',
      },
      {
        heading: 'The residual is the result',
        body: 'A wrong law gives 0.92 dex of scatter, the right one 0.14: the size of what is left is how a model is judged.',
      },
    ],
    features: [
      {
        name: 'Scaling instrument (interiors family)',
        text: 'Luminosity, radius or lifetime against mass on log-log axes for the eight MIST zero-age models, with the predicted exponent as lines over 0.5 to 2 and 2 to 40 solar masses (dashed and solid); choices of opacity law (Kramers or electron scattering) and energy source (proton-proton or CNO); listed predicted exponent, fitted exponents, scatter and the selected model’s luminosity, radius, MIST life and nuclear timescale.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: the luminosity ratio of the 40 and 20 solar-mass models, 5.29 against 8. Advanced: the effective exponent between them, 2.40.',
      },
      {
        name: 'The data',
        text: 'The MIST v1.2 tracks data set (mist-v12-tracks, no license stated, attributed) read through the existing track module; nothing new is bundled.',
      },
    ],
    misconceptions: [
      {
        claim: 'Stars of different masses are made of different materials.',
        response:
          'All the models start with the same composition; what changes is the central temperature, which decides the opacity and the reactions.',
      },
      {
        claim:
          'A scaling law that is off by 10 percent in its exponent is wrong.',
        response:
          'It is a scaling argument; 3.16 against 3 over a factor of 20 in mass is a good prediction, and the scatter is the part it does not capture.',
      },
      {
        claim: 'The mass–luminosity relation is one power law.',
        response:
          'The fitted exponent is 4.4 at low mass and 3.2 above 2 solar masses, and keeps falling toward 1.',
      },
      {
        claim: 'The nuclear timescale is the lifetime.',
        response:
          'It is an estimate with a fixed burned fraction (0.1) and the zero-age luminosity; it is within about 40 percent for the Sun and further off for massive stars.',
      },
    ],
    teachingNotes: [
      'The MIST stars are models, not measurements; the page says so. A comparison against observed stars (the HR diagram of a cluster) belongs to Stellar Populations.',
      'Each fitted range has only three or five models: 0.5, 1 and 2 solar masses at low mass, and 2, 5, 10, 20 and 40 above. The scatter is a description of those points, not a statistical estimate.',
      'The nuclear timescale uses 0.7 percent efficiency, 10 percent of the mass burned and the zero-age luminosity, so for massive stars it is a factor of up to 2.6 below MIST (the luminosity rises during the main sequence).',
      'The scatter rows give residuals about the predicted exponent with the best-fitting intercept: the scaling does not fix the height.',
    ],
    discussion: [
      'Why does a steeper energy source (CNO against proton-proton) change the radius so much more than the luminosity?',
      'At what mass would you expect the exponent to leave 3? Why?',
      'What observations would you use to test the prediction for lifetimes?',
    ],
    extensions: [
      'Continue with The Limit.',
      'Read STELLAR_STRUCTURE.md for the homology derivation and its limits.',
    ],
    modelNotes:
      'js/kernels/stellar/homology.js: L ∝ μ^(4+b) M^(3+b−a) R^(3a−b) for κ ∝ ρ^a T^−b and the radius from equating with ε ∝ ρ^λ T^ν; the zero-age models are js/stellar/tracks.js mainSequenceAt(mass, 0) at the eight grid masses. See STELLAR_STRUCTURE.md.',
  },
  'the-limit': {
    topic:
      'White dwarfs from a cold degenerate electron gas: mass and radius, why heavier is smaller, and the limiting mass 5.8/μₑ² solar masses',
    difficulty: 'Introductory (model-driven)',
    placement:
      'After Inside a Star (or the stellar-evolution unit). It supports OpenStax Astronomy 2e chapter 23 and is a first look at why a limiting mass exists at all.',
    overview:
      'Students integrate a white dwarf from a central density. At 3.2 million g/cm³ (carbon and oxygen) it has 0.597 solar masses and 8,864 km; at 10⁹ it has 1.367 and 2,470 km; at 10¹¹ it has 1.450, against a limit of 1.456 that the integration approaches and never passes. A hydrogen star (μₑ = 1) would have 5.82 and an iron composition (μₑ = 2.15) 1.26. The depths find the typical dwarf’s mean density (4.07 × 10⁵ g/cm³) and the six percent of mass a hundredfold density adds near the limit.',
    priorKnowledge: [
      'Inside a Star (hydrostatic equilibrium)',
      'The idea that particles cannot all be in the same state',
      'Orders of magnitude in size and density',
    ],
    keyConcepts: [
      {
        heading: 'Degenerate electrons hold the star up, at any temperature',
        body: 'The pressure comes from the exclusion principle; the star can be cold and still not collapse.',
      },
      {
        heading: 'Heavier is smaller',
        body: 'More mass presses the electrons closer, so the radius falls as the mass rises, from planet-sized to a few thousand kilometers.',
      },
      {
        heading: 'The limit emerges',
        body: 'When the electrons are relativistic the pressure rises as ρ^(4/3), the rate gravity strengthens, and the mass saturates at 5.8/μₑ² solar masses.',
      },
    ],
    features: [
      {
        name: 'White-dwarf instrument (interiors family)',
        text: 'The mass-radius relation (every central density from 10⁴ to 10¹¹ g/cm³) with your dwarf, the limiting mass as a dashed line, and the nucleons-per-electron slider; listed mass, radius (solar radii and kilometers), mean density, central Fermi momentum, regime and fraction of the limit.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: the mean density by hand, 4.07 × 10⁵ g/cm³. Advanced: the 6 percent a hundredfold density adds near the limit.',
      },
      {
        name: 'No observed white dwarfs',
        text: 'The instrument draws no observed dwarfs: a public compilation’s terms could not be confirmed (D-INTERIOR-01). The model’s radius is a few percent larger than the best published relations.',
      },
    ],
    misconceptions: [
      {
        claim: 'A white dwarf over the limit runs out of fuel and collapses.',
        response:
          'A white dwarf has no fuel at any mass; the limit is where the electron pressure cannot keep up.',
      },
      {
        claim: 'At 1.4 solar masses a white dwarf becomes a black hole.',
        response: 'It collapses until neutrons hold it up, or it explodes.',
      },
      {
        claim: 'A more massive white dwarf is larger.',
        response:
          'It is smaller: 0.6 solar masses is planet-sized and 1.4 is under 3,000 km.',
      },
      {
        claim: 'The limit is a fixed 1.4 for every star.',
        response:
          'It is 5.8/μₑ²: 1.46 for carbon and oxygen, 1.26 for iron and 5.8 for pure hydrogen; real stars add other effects.',
      },
    ],
    teachingNotes: [
      'The equation of state is Chandrasekhar’s cold, ideal, degenerate electron gas with ions supplying mass only; Coulomb corrections, layers, temperature and the instabilities that end a real dwarf below the limit are left out (STELLAR_STRUCTURE.md).',
      'The limit is checked three ways in tests/stellarKernel.test.js: the integration at central x = 10⁴ against the closed form from the n = 3 polytrope (within 2 × 10⁻⁴), Chandrasekhar’s 5.836/μₑ², and the n = 3/2 scaling at low density.',
      'The instrument’s radius is about 3 percent above the Eggleton fit at 0.6 solar masses; say so if students compare it with observed radii.',
      'The iron case (μₑ = 2.15, limit 1.26) is the cold bound for a star’s core, not the collapse mass of a real supernova core.',
    ],
    discussion: [
      'Why does the exclusion principle give a pressure that does not depend on temperature?',
      'What changes about the pressure when the electrons become relativistic?',
      'What would a measured white dwarf at 1.5 solar masses tell you about the composition?',
    ],
    extensions: [
      'Return to Lives of Stars and find where the model dwarfs sit on the cooling track.',
      'Compare with the neutron-star case in the gravitational-wave investigations.',
    ],
    modelNotes:
      'js/kernels/stellar/whiteDwarf.js: P(x) and ρ(x) of the degenerate gas, integrated in q = x² (regular at the surface) by RK4; the limit is also the closed form from the n = 3 polytrope. See STELLAR_STRUCTURE.md.',
  },
  'the-beat-of-a-star': {
    topic:
      'Finding a pulsating star’s period from a light curve: period search, folding, a bootstrap error, and the aliases of once-a-night sampling',
    difficulty: 'Introductory (data-driven)',
    placement:
      'After Lives of Stars, in the variable-star or distance-ladder unit. It supports OpenStax Astronomy 2e chapter 19 and leads into Leavitt’s Law.',
    overview:
      'Students search two authentic TESS light curves for their periods: SU Draconis, 0.66041 ± 0.00015 days over 39 cycles, and Eta Aquilae, 7.226 ± 0.030 days over 3.7. They fold on twice the period and on one 2 percent off, then keep SU Draconis once a night: the highest peak moves to 1.97 days, three times the true period, with equal peaks at 0.66 and 0.40 days. The depths find the peak width from the run length, the phase drift of a 2 percent error (0.77 cycles), the longer alias (1.945 days), and the bootstrap error against the catalog period (1.7 sigma).',
    priorKnowledge: [
      'Lives of Stars (pulsation and the instability strip)',
      'Magnitudes as a brightness scale',
      'The idea of a frequency and a period',
    ],
    keyConcepts: [
      {
        heading: 'A period search scores every trial period',
        body: 'The peak of the power is the period; its width is about the period squared over the length of the run.',
      },
      {
        heading: 'Cycles in the run set the error',
        body: 'Forty cycles fix a period to 0.02 percent; fewer than four fix it to 0.4 percent.',
      },
      {
        heading: 'Sampling makes aliases',
        body: 'Observing once a day cannot tell a frequency from that frequency plus or minus one per day.',
      },
    ],
    features: [
      {
        name: 'The error and the aliases',
        text: 'The bootstrap error is a floor because it treats the points as independent; the aliases listed are the periods one cycle per day away in frequency, where a once-a-night search puts its false peaks.',
      },
      {
        name: 'Fold instrument (variables family)',
        text: 'Three series (SU Draconis, Eta Aquilae, SU Draconis kept once a night), three pictures (time, period search, fold), a fold on half, once or twice the period and an offset of up to 5 percent; the readout lists the peak, its width, the refined period, the bootstrap error, cycles, both aliases, amplitude and R21.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: the peak width P²/T, the 0.77-cycle drift, the alias by hand. Advanced: the shift of the refined period as a share of the peak width, and the sigma count against the catalog.',
      },
    ],
    misconceptions: [
      {
        claim: 'A period search finds the period by counting cycles.',
        response:
          'It scores every trial period against the whole run; counting is what the width of the peak limits.',
      },
      {
        claim: 'The highest peak is always the true period.',
        response:
          'Once a night the highest peak is an alias, three times the true period.',
      },
      {
        claim: 'A period that is a few percent off still folds well.',
        response:
          'Over 39 cycles a 2 percent error drifts 0.77 of a cycle and the fold is a band.',
      },
      {
        claim: 'More points mean a better period.',
        response:
          'Length of the run, not the number of points, sets the width: Eta Aquilae has 541 points and 3.7 cycles.',
      },
    ],
    teachingNotes: [
      'A period search on an eclipsing binary lands on half its orbit; the Which Kind of Variable investigation meets the consequence.',
      'The data are PDCSAP flux from TESS in the TESS band, binned; the bootstrap treats points as independent so its error is a floor (TIME_DOMAIN_LADDER.md).',
      'Eta Aquilae is saturated and half the cadences of sector 54 are flagged, hence sector 81; the run recovers 7.226 days against the catalog 7.1766.',
      'The nightly series keeps one bin from 0.3 to 0.4 day after each integer BTJD, a stand-in for a ground site.',
      'Pulsar timing is out of scope here and is listed as not modeled on the model page.',
    ],
    discussion: [
      'Why does a longer run narrow the peak?',
      'How would a second observatory at another longitude change the aliases?',
      'What would a period of exactly one day do to a once-a-night search?',
    ],
    extensions: [
      'Thin the whole run of SU Draconis by hand to one point in four and watch the width of the peak grow only a little: the run, not the number of points, sets the width.',
      'Fit the Cepheid relation in Leavitt’s Law.',
      'Search the nightly series after thinning it further.',
    ],
    modelNotes:
      'js/kernels/variables/period.js (Lomb-Scargle, width at half power, harmonic refinement, bootstrap, aliases) and fit.js. See TIME_DOMAIN_LADDER.md. The numbers an investigation asks for are rows of the instrument’s readout, recomputed in tests/variableInvestigations.test.js.',
  },
  'leavitts-law': {
    topic:
      'The Cepheid period-luminosity relation fitted on the Large Magellanic Cloud: slope, zero point, scatter and the Wesenheit magnitude',
    difficulty: 'Introductory (data-driven)',
    placement:
      'After The Beat of a Star. It supports OpenStax Astronomy 2e chapter 19 and precedes The First Rung.',
    overview:
      'Students read the least-squares fit to 339 authentic Hubble Cepheids of the Large Magellanic Cloud: slope −3.29 ± 0.02 mag per dex, 12.60 at 10 days, scatter 0.089 mag, and 0.040 mag of dust left per magnitude of A_V (0.207 for the infrared band alone). A tenfold step in period is 3.3 magnitudes, a factor of 21. The depths read a 30-day Cepheid off the line (11.03), turn one scatter into 4.1 percent in distance, compute the factor 20.7 and the zero point’s error 0.0049.',
    priorKnowledge: [
      'The Beat of a Star',
      'Magnitudes and the distance modulus',
      'Logarithms',
    ],
    keyConcepts: [
      {
        heading: 'Longer period, brighter star',
        body: 'The line rises to the right because magnitudes run backward: a brighter star has a smaller magnitude, so the fitted slope is negative.',
      },
      {
        heading: 'One galaxy, one distance',
        body: 'Fitting within the Cloud makes differences in apparent magnitude into differences in luminosity, because every star is at nearly one distance.',
      },
      {
        heading: 'Wesenheit cancels dust',
        body: 'A combination of one infrared and two visible bands leaves only 0.04 magnitudes per magnitude of A_V, where the infrared band alone leaves 0.21.',
      },
    ],
    features: [
      {
        name: 'What is authentic',
        text: 'The 339 Cepheids are Hubble measurements (Riess et al. 2022, CC BY 4.0); the relation, the fit and the dust residual are computed in the browser by the variables kernel.',
      },
      {
        name: 'Leavitt-law instrument (variables family)',
        text: 'The calibration galaxy with its fit; readout lists the stars kept, slope, zero point, scatter and the Wesenheit dust residual.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: 11.03 at 30 days, 4.1 percent per scatter. Advanced: the factor 20.7 and the 0.0049 zero-point error.',
      },
    ],
    misconceptions: [
      {
        claim: 'The Large Magellanic Cloud is special for Cepheids.',
        response:
          'It is only a galaxy whose distance is independently known, so it can calibrate.',
      },
      {
        claim: 'A brighter star has a larger magnitude.',
        response:
          'Magnitudes run backward: brighter is smaller, so the slope is negative.',
      },
      {
        claim: 'The relation can be fitted on a mixture of galaxies.',
        response:
          'Different distances would scatter the magnitudes; one galaxy is one distance.',
      },
      {
        claim: 'A Wesenheit magnitude is brighter.',
        response: 'It is built so dust leaves it almost unchanged.',
      },
    ],
    teachingNotes: [
      'The relation is fitted against log10 P minus 1, so the zero point is the magnitude at 10 days and is nearly independent of the slope.',
      'Data: Riess et al. 2022 Cepheid table (CC BY 4.0), 5 to 120 days, one 3.3 sigma clip; metallicity and crowding are not corrected and the table’s errors carry no covariance (D-LADDER-01).',
      'Wesenheit residual 0.040 uses the radiation kernel’s extinction law at R_V 3.3.',
      'The Cloud’s distance modulus 18.477 ± 0.026 is Pietrzynski et al. 2019 and enters in the next investigation.',
    ],
    discussion: [
      'Why must the stars be at one distance to fit the relation?',
      'What would change the dust residual?',
      'Why does the sign of the slope surprise students?',
    ],
    extensions: [
      'Compare the relation’s slope with the scatter and ask how many Cepheids a galaxy needs for a distance good to five percent.',
      'Continue with The First Rung.',
    ],
    modelNotes:
      'js/kernels/variables/ladder.js: fitLine, fitLeavitt, wesenheitResidual. See TIME_DOMAIN_LADDER.md. The numbers an investigation asks for are rows of the instrument’s readout, recomputed in tests/variableInvestigations.test.js.',
  },
  'the-first-rung': {
    topic:
      'The distance to NGC 4258 and M101 from Cepheids, an independent maser check, and a four-term error budget',
    difficulty: 'Introductory (data-driven)',
    placement:
      'After Leavitt’s Law. It supports OpenStax Astronomy 2e chapter 19. The link to the Hubble constant is made in Standard Candles and in this investigation’s last advanced step.',
    overview:
      'The Cloud’s relation is slid onto Cepheids of NGC 4258 (μ 29.40 ± 0.05, 7.59 ± 0.18 Mpc, 111 stars) and M101 (29.21 ± 0.05, 6.95 ± 0.17 Mpc, 65 stars). Water masers give 29.397 ± 0.032 for NGC 4258, agreeing to 0.1 of the combined error. The budget: host scatter 0.043, Cloud distance 0.026, calibration scatter 0.0048, slope 0.00015. The depths compute the distance from the modulus, add the budget in quadrature (0.0505), find 2.35 percent, and show ten galaxies reach only 0.030 because the anchor is shared.',
    priorKnowledge: [
      'Leavitt’s Law',
      'The distance modulus',
      'Combining independent errors',
    ],
    keyConcepts: [
      {
        heading: 'The slide is the distance',
        body: 'The shift in magnitudes between the relation and the host’s Cepheids is the distance modulus.',
      },
      {
        heading: 'Agreement with an independent method',
        body: 'Masers give a geometric distance with no Cepheid in it, so agreement within the errors is a real check on the Cepheid distance of NGC 4258.',
      },
      {
        heading: 'Shared errors do not average away',
        body: 'The anchor’s distance is shared by every galaxy calibrated on it, so averaging many galaxies cannot shrink it, and it limits the whole ladder.',
      },
    ],
    features: [
      {
        name: 'The budget rows',
        text: 'Four rows, host scatter, calibration scatter, slope and the Cloud’s distance, added in quadrature to the total; the maser modulus is listed for NGC 4258 only.',
      },
      {
        name: 'Leavitt-law instrument on the host galaxies',
        text: 'The slid relation, modulus, distance in megaparsecs, four budget rows and the maser modulus for NGC 4258.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: the distance by hand and the quadrature sum. Advanced: the percentage error and the ten-galaxy mean.',
      },
    ],
    misconceptions: [
      {
        claim:
          'The Cepheid distance is a measurement of the galaxy’s light only.',
        response:
          'It uses the period, the relation and the Cloud’s distance; each carries an error.',
      },
      {
        claim: 'More Cepheids shrink every error.',
        response:
          'Only the scatter terms fall as 1/√N; the anchor’s distance does not.',
      },
      {
        claim: 'Errors add plainly.',
        response:
          'Independent errors add in quadrature; the plain sum is 0.074 against 0.051.',
      },
      {
        claim: 'Agreement with masers proves the ladder.',
        response:
          'It checks one galaxy within its errors; it does not test crowding or metallicity.',
      },
    ],
    teachingNotes: [
      'The maser check is not a proof: the two distances agree to 0.1 of their combined error, which one galaxy cannot make a test of the whole ladder.',
      'Hosts are thinned to every fourth star in the shipped table; the host scatter stands in for the unpublished covariance.',
      'The Hubble constant is not derived here; the last advanced step only passes the rung’s 2.35 percent to H0 = 70, and Standard Candles shows the supernova side (COSMOLOGY.md).',
      'Error-budget coverage over simulated hosts holds one sigma for 60 to 78 percent of the truths, so the budget is slightly optimistic.',
    ],
    discussion: [
      'Which budget term would you attack first?',
      'Why is the anchor’s distance so closely studied?',
      'What would a metallicity correction do?',
    ],
    extensions: [
      'Ask which single new measurement, a better Cloud distance or more host Cepheids, would improve the distance more.',
      'Which Kind of Variable.',
    ],
    modelNotes:
      'js/kernels/variables/ladder.js: ladderDistance with the budget of host, anchor, slope and anchor distance. The numbers an investigation asks for are rows of the instrument’s readout, recomputed in tests/variableInvestigations.test.js.',
  },
  'which-kind-of-variable': {
    topic:
      'Classifying five kinds of variable star by period, amplitude and light-curve shape, with a confusion table',
    difficulty: 'Introductory (model-driven)',
    placement:
      'After The Beat of a Star. It supports OpenStax Astronomy 2e chapter 19.',
    overview:
      'A synthetic labeled sample of 120 stars (24 each of RRab, RRc, Cepheid, delta Scuti, eclipsing binary) is classified by five nearest neighbors, leave one out. Period alone: 83.3 percent, eclipsing binaries 29.2 (6 called RRab, 7 right). With amplitude 90.8 and 54.2; with the shape 99.2 and 100. The depths compute the accuracy from the table (100/120), the pulsator-only accuracy (96.9) and the accuracy under a skewed mix (48.5).',
    priorKnowledge: [
      'Magnitudes and what a light curve is',
      'The Beat of a Star (period, amplitude, R21)',
      'Percentages and weighted averages',
    ],
    keyConcepts: [
      {
        heading: 'A confusion table shows who is mistaken for whom',
        body: 'Accuracy averages over the kinds and hides the weakest: 83 percent overall with the period alone, yet eclipsing binaries are found only 29 percent of the time.',
      },
      {
        heading: 'Each measurement buys something',
        body: 'Each added measurement buys something: the amplitude lifts the eclipsing binaries from 29 to 54 percent found, and the shape of the curve lifts them to 100.',
      },
      {
        heading: 'Accuracy depends on the mix',
        body: 'Accuracy depends on the mix of kinds: the same classifier scores 48.5 percent when binaries are ten times as common as each pulsator kind.',
      },
    ],
    features: [
      {
        name: 'The confusion rows',
        text: 'One row per true kind, counting what it was called, and the share found of each kind; the picture can show amplitude or R21 against period.',
      },
      {
        name: 'Variable-class instrument',
        text: 'Amplitude or shape against period with five marks, three feature sets, the confusion rows and per-kind shares found.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: accuracy by hand, the four easy kinds. Advanced: the reweighted accuracy.',
      },
    ],
    misconceptions: [
      {
        claim: 'The classifier learns the physics of each kind.',
        response:
          'It votes among the five nearest stars in a few measured numbers and knows nothing else.',
      },
      {
        claim: '99 percent accuracy means the classifier is finished.',
        response:
          'It is the average over a balanced synthetic sample and says nothing of a real mix.',
      },
      {
        claim: 'Eclipsing binaries do not vary.',
        response:
          'They dim at each eclipse; their period overlaps the pulsators’.',
      },
      {
        claim: 'The sample is survey data.',
        response:
          'It is synthetic, from stylised templates through the periodic forward model.',
      },
    ],
    teachingNotes: [
      'Leave-one-out means each star is classified by the other 119, so no star is its own neighbor.',
      'The sample is variables/class-sample.json, held to the kernel by a test; five classes only, no blends, outbursts or second periods.',
      'An eclipsing binary’s period search lands on half its orbit; its R21 is about 0.9, pulsators at most 0.56.',
      'Leave-one-out accuracy 0.82, 0.88, 0.99 for the three feature sets in the kernel tests (seed variables-sample).',
    ],
    discussion: [
      'Which measurement would you add next for the delta Scuti error?',
      'Why does a balanced sample flatter a classifier?',
      'What would blends do to the table?',
    ],
    extensions: [
      'Switch the picture between amplitude and shape for each feature set and describe where the clusters of each kind overlap.',
      'Return to The Beat of a Star and measure R21 for the two real stars.',
    ],
    modelNotes:
      'js/kernels/variables/classify.js: five classes through the periodic forward model, measured by the same pipeline, kNN leave one out. The numbers an investigation asks for are rows of the instrument’s readout, recomputed in tests/variableInvestigations.test.js.',
  },
  'the-expanding-universe': {
    topic:
      'Hubble’s law as a straight line through the origin, fitted to Hubble’s own 24 nebulae and to Dark Energy Survey supernovae, and why the slope depends on the sample',
    difficulty: 'Introductory (data-driven)',
    placement:
      'In the galaxies or cosmology unit, after the distance ladder if you have one. It supports OpenStax Astronomy 2e chapter 26 and leads into Standard Candles and Where Galaxies Live.',
    overview:
      'Students fit a line through the origin to Hubble’s 24 nebulae of 1929 (424 ± 42 km/s/Mpc, six times today’s value; with a free intercept 454 ± 75) and to the DES supernovae: 66.33 ± 0.24 out to z = 0.1 (197 objects), 59.35 ± 0.20 out to z = 0.5 (955). They see that the slope falls by 22 combined errors as the sample reaches farther, because a straight line is the wrong shape beyond small redshift. The depths compute the Hubble time (2.31 Gyr for 424), a velocity from a distance, the slope’s 0.37 percent error and the 22.3-sigma gap.',
    priorKnowledge: [
      'Redshift and the Doppler shift',
      'Slope of a line',
      'Megaparsecs and kilometers per second',
    ],
    keyConcepts: [
      {
        heading: 'A slope is a speed over a distance',
        body: 'Distances that are too small make a slope that is too large: Hubble’s was six times today’s value.',
      },
      {
        heading: 'The line is only the nearby limit',
        body: 'Beyond a redshift of a few hundredths, velocity against distance bends, so the slope depends on how far the sample reaches.',
      },
      {
        heading: 'The supernova scale is not measured here',
        body: 'The distances come on the survey’s own scale (H0 = 70), so the modern slope shows the effect of the sample, not the scale.',
      },
    ],
    features: [
      {
        name: 'The slope and its error',
        text: 'The slope through the origin, its error from the scatter of the points, and the slope with a free intercept for Hubble’s table; the number of objects and the ratio to 70 are listed.',
      },
      {
        name: 'Hubble-law instrument (cosmology family)',
        text: 'Two samples (the 24 nebulae, the DES supernovae out to a redshift you set), a scatter plot with the fitted line, a data-source label and the readout rows.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: the Hubble time 977.8 ÷ H0 and v = H0 d. Advanced: the relative error (0.37 percent) and the 22.3 standard deviations between the two slopes.',
      },
    ],
    misconceptions: [
      {
        claim: 'Hubble discovered the expansion at about 70 km/s/Mpc.',
        response:
          'His line was good and his scale was not: his slope is about 424.',
      },
      {
        claim: 'A slope that changes with the sample means bad data.',
        response:
          'The change is 22 times the error and systematic: the relation is not a line at large redshift.',
      },
      {
        claim: 'Recession velocities are the speeds of galaxies through space.',
        response:
          'They are the stretching of space; the line is the linear limit of that.',
      },
      {
        claim: 'The Hubble constant is measured by these supernovae.',
        response:
          'Their distances come on the release’s scale; the scale comes from the distance ladder.',
      },
    ],
    teachingNotes: [
      'The supernova distances come from the DES-SN5YR Hubble diagram’s distance moduli, on the release scale H0 = 70; the supernova fit therefore cannot measure the scale (COSMOLOGY.md).',
      'The instrument converts cz to a velocity without relativistic corrections, which is a stated simplification; the bend of the relation is the point of the last steps.',
      'Hubble printed no errors; the instrument gives each nebula the same error (100 km/s, the scatter of the points) and the slope’s error comes from the scatter about the line.',
      'Peculiar velocities are not removed; DES has few supernovae below z of 0.03, where they matter most.',
    ],
    discussion: [
      'Why would distances that are too small make the universe look too young?',
      'What would you need to measure to know the true scale of the supernova distances?',
      'Where would you expect the line to bend, and which way?',
    ],
    extensions: [
      'Continue with Standard Candles, which shows how a calibration error becomes an error in the Hubble constant.',
      'Set the supernova range to a few values between 0.05 and 0.5 and plot the slope against the range.',
    ],
    modelNotes:
      'js/kernels/cosmology/fit.js: fitHubbleLaw (weighted least squares through the origin, or with an intercept). Datasets hubble-1929-table1 and des-sn5yr-hd (COSMOLOGY.md). The numbers an investigation asks for are rows of the instrument’s readout, recomputed in tests/cosmologyInvestigations.test.js.',
  },
  'standard-candles': {
    topic:
      'Type Ia supernovae as standard candles, the degeneracy of the Hubble constant with their absolute magnitude, and how a calibration error is passed up the distance ladder',
    difficulty: 'Introductory (data-driven)',
    placement:
      'After The Expanding Universe, and after The First Rung if you teach the variable-star investigations. It supports OpenStax Astronomy 2e chapter 26.',
    overview:
      'Students read the 1,829 DES supernovae against redshift (chi-square 1688 for 1827 degrees of freedom at the best fit), then set a 0.1 mag error in the absolute magnitude: the implied H0 falls from 70 to 66.85, 4.5 percent, and the chi-square does not move. The supernovae fix the shape of the curve and not the scale. A 0.051 mag Cepheid distance error passes on 2.4 percent. The depths compute the 4.71 percent distance factor and the 4.5 percent fall, the 0.0216 mag a 1 percent H0 needs, and the 0.106 mag of a 5 percent gap.',
    priorKnowledge: [
      'The Expanding Universe',
      'The distance modulus',
      'Logarithms',
    ],
    keyConcepts: [
      {
        heading: 'A candle gives distance only through its calibration',
        body: 'Brightness and true luminosity give a distance; an error in the luminosity is the same fractional error in every distance.',
      },
      {
        heading: 'The scale is degenerate with the calibration',
        body: 'A change of H0 and a change of the absolute magnitude shift every modulus alike, and a fit with a free offset cannot tell them apart.',
      },
      {
        heading: 'Errors are passed up the ladder',
        body: 'Each rung of the distance ladder inherits the error of the rung below it and adds its own, so the top rung carries them all.',
      },
    ],
    features: [
      {
        name: 'The calibration control',
        text: 'The error in the absolute magnitude moves the implied Hubble constant (70 × 10^(−error/5)) and the percent change per 0.1 mag, and leaves the chi-square where it was.',
      },
      {
        name: 'Hubble-diagram instrument (cosmology family)',
        text: 'Moduli against redshift for 1,829 supernovae with a flat Lambda-CDM curve and its offset, the best fit, chi-square, the profile interval and the degeneracy range.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: the distance factor and the Hubble-constant fall of 0.1 mag. Advanced: the calibration a 1 percent constant needs and a 5 percent gap in magnitudes.',
      },
    ],
    misconceptions: [
      {
        claim: 'A good chi-square means a good Hubble constant.',
        response:
          'The chi-square is the same for any H0: the fit is blind to the scale.',
      },
      {
        claim: 'A fainter candle makes H0 larger.',
        response:
          'A fainter candle is farther, so every distance is larger and H0 is smaller.',
      },
      {
        claim: '0.05 mag is negligible.',
        response: 'It is 2.4 percent in distance, and every rung adds its own.',
      },
      {
        claim: 'Supernovae measure H0 by themselves.',
        response:
          'They need the rungs below them, such as Cepheids, to fix the scale.',
      },
    ],
    teachingNotes: [
      'The “error in the absolute magnitude” stands for whatever the calibration of the lower rungs would change; the instrument does not recompute the ladder.',
      'The First Rung’s 0.051 mag is quoted, not computed here, so this investigation does not need that one to be taken first.',
      'The DES moduli carry the statistical errors only; the covariance of a real analysis (calibration, selection, host mass) is not in the table (COSMOLOGY.md).',
      'The chi-square range over H0 50 to 90 is 2.5e-12 in the validation: the degeneracy is exact, not approximate.',
    ],
    discussion: [
      'Where would you look for a calibration error that affects every supernova?',
      'Why might a 5 percent disagreement between two methods be a calibration, not a physics, difference?',
      'How would you check a calibration with a method that does not use supernovae?',
    ],
    extensions: [
      'Continue with The Shape of Expansion.',
      'If you teach the variable-star investigations, take The First Rung first and compare its 2.4 percent with the 4.5 percent a tenth of a magnitude gives.',
    ],
    modelNotes:
      'js/kernels/cosmology/fit.js: the flat Lambda-CDM supernova model, the free offset and h0Degeneracy; js/kernels/cosmology/flrw.js for the moduli. The numbers an investigation asks for are rows of the instrument’s readout, recomputed in tests/cosmologyInvestigations.test.js.',
  },
  'the-shape-of-expansion': {
    topic:
      'The matter density of a flat universe from 1,829 supernovae: the fit, its statistical interval, what the interval leaves out, and what the supernovae cannot determine',
    difficulty: 'Advanced (data-driven)',
    placement:
      'After Standard Candles, near the end of a cosmology unit. It supports OpenStax Astronomy 2e chapter 29 and is the most demanding of the four.',
    overview:
      'Students predict that a matter-only universe (Ωm = 1) lies below the supernovae and take its chi-square (3303, against 1688 at the best fit, 1615 worse), then find the best matter density themselves: five readings of the chi-square at five values of Ωm, with the instrument’s own fit (0.361, 0.349 to 0.372, the rest a cosmological constant) kept out of sight until they compare their best with it. They find that 0.30 is 30.9 above (5.6 sigma), learn why the interval is too narrow (the published 0.352 ± 0.017, DES Collaboration 2024, carries systematic errors), predict and then test that a shift of the absolute magnitude does not move the best Ωm, and say why (the fit’s free offset absorbs it). The depths compute q0 = −0.459, the 63.9 percent dark-energy share, 5.56 sigma, the 1.48 ratio of intervals and what it says about the errors left out.',
    priorKnowledge: [
      'Standard Candles',
      'Chi-square as a measure of fit',
      'The idea of a model with a free parameter',
    ],
    keyConcepts: [
      {
        heading: 'The curve is the history of the expansion',
        body: 'Supernovae fainter than a decelerating universe predicts mean the expansion has sped up.',
      },
      {
        heading: 'A statistical interval is a floor',
        body: 'It shrinks as more supernovae are added; errors that every supernova shares do not shrink with the sample.',
      },
      {
        heading: 'Shape, not scale',
        body: 'The supernovae fix Ωm for a flat universe; H0 is degenerate with the calibration.',
      },
    ],
    features: [
      {
        name: 'The two pictures',
        text: 'Moduli against redshift, or the residual from an empty universe, with the curve for the Ωm you set and the offset that fits best.',
      },
      {
        name: 'Hubble-diagram instrument (cosmology family)',
        text: 'The best-fit Ωm and 68 percent interval from the profile (withheld while students scan), chi-square at the curve you chose and above the best fit, the H0 range, and the implied H0; each reading a student takes keeps the Ωm it was taken at.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: q0 and the dark-energy share. Advanced: the sigma count of 0.30, the published interval against this one, and what the ratio says about the errors the instrument leaves out.',
      },
    ],
    misconceptions: [
      {
        claim: '0.30 is ruled out at 5.6 sigma.',
        response:
          'Only by statistical errors alone; the published analysis, with its systematics, is 0.352 ± 0.017.',
      },
      {
        claim: 'The fit measures H0.',
        response: 'The chi-square is flat in H0 once the offset is free.',
      },
      {
        claim: 'A matter-only universe is the default.',
        response:
          'It is 1,615 worse in chi-square; the data prefer acceleration.',
      },
      {
        claim: 'The supernovae prove dark energy is a cosmological constant.',
        response: 'They fit one with w = −1; other forms are not tested here.',
      },
    ],
    teachingNotes: [
      'The fit assumes a flat universe, w = −1 and no radiation (COSMOLOGY.md); the best Ωm 0.3607 sits 0.009 from the published 0.352, inside the published error.',
      'The residual picture subtracts an empty universe (Ωm = ΩΛ = 0), not the best fit, so the curve for the best fit bows rather than lying flat.',
      'The validation covers 200 seeded synthetic diagrams, with coverage 67.5 percent for the 68 percent interval (cosmology:validate).',
      'The 1,827 degrees of freedom follow from 1,829 supernovae less two fitted parameters; the offset is solved, not fitted by hand.',
    ],
    discussion: [
      'What would a curved universe do to the fit?',
      'Which errors would you add to make the interval honest?',
      'Why can a fit be excellent and the constant still be unknown?',
    ],
    extensions: [
      'Fit a different range of redshift in the Analysis Lab and compare the intervals.',
      'Compare the published 0.352 ± 0.017 with the instrument’s 0.361 and say why the two intervals differ in width.',
    ],
    modelNotes:
      'js/kernels/cosmology/fit.js: fitSupernovae (flat Lambda-CDM, profile interval) and h0Degeneracy; js/kernels/cosmology/flrw.js (Mattig for the open comparison). The numbers an investigation asks for are rows of the instrument’s readout, recomputed in tests/cosmologyInvestigations.test.js.',
  },
  'where-galaxies-live': {
    topic:
      'A redshift survey as a map: 2,911 SDSS galaxies in a wedge, the clustering of counts in cells, and the thinning of a flux-limited sample with distance',
    difficulty: 'Introductory (data-driven)',
    placement:
      'After The Expanding Universe, in the large-scale structure part of a galaxies unit. It supports OpenStax Astronomy 2e chapter 28 and previews the selection-effects investigations.',
    overview:
      'Students place 2,911 galaxies of an SDSS strip (120° by 0.5°, r < 17.77) in a wedge: 363 out to z = 0.04 (170 Mpc), all out to z = 0.12 (500 Mpc). The variance over the mean of counts in 5° cells is 9.79 against 1 for a random scatter. The density falls from 15,800 to 4,860 galaxies per million cubic Mpc between 100 and 300 Mpc, and they take both with the counts behind them (92 and 217 galaxies, so 10 and 7 percent scatter), work out how far a galaxy of a brightness they choose can be seen through the survey’s limit, and say what the strip’s numbers can and cannot separate: the limit must thin the sample, and the strip cannot say how much of the fall, if any, is real structure. The depths compute the density ratio 3.26, a shell volume 5,807 Mpc³, how the greatest distance changes with brightness, the luminosity factor 9 and 2.39 mag (the Euclidean figure), and what a luminosity function adds and the ratio’s limits.',
    priorKnowledge: [
      'The Expanding Universe',
      'Magnitudes and the inverse-square law',
      'Right ascension',
    ],
    keyConcepts: [
      {
        heading: 'A redshift and a direction make a position',
        body: 'The distance comes from the redshift through the expansion; the direction from right ascension.',
      },
      {
        heading: 'Galaxies are clustered',
        body: 'Counts in cells vary far more than chance, which would give a variance over mean of 1.',
      },
      {
        heading: 'A flux limit thins a sample with distance',
        body: 'Far away only the brightest galaxies make the cut, so a falling density has selection in it; how much of it is real structure is not in this strip.',
      },
    ],
    features: [
      {
        name: 'The wedge and the density picture',
        text: 'The wedge from above with the observer at the bottom, or the density in shells of 25 Mpc against distance; the distances use the Ωm you set.',
      },
      {
        name: 'Redshift-wedge instrument (cosmology family)',
        text: 'Galaxies shown, the farthest distance, the variance over mean averaged over shells, and the near and far shell densities with their counts and their own variance over mean (the readout’s own explanation is withheld until the last question).',
      },
      {
        name: 'Depth',
        text: 'Quantitative: the density ratio, a shell volume and how the greatest distance changes with brightness. Advanced: the luminosity factor of a flux cut from 100 to 300 Mpc, the same in magnitudes (the Euclidean figure), what a luminosity function adds and the limits of the ratio.',
      },
    ],
    misconceptions: [
      {
        claim: 'The galaxies are scattered evenly.',
        response:
          'They gather in clusters and walls with voids between; the variance over mean is about 10.',
      },
      {
        claim: 'The thinning shows we live in a void.',
        response:
          'The flux limit alone makes a sample thin with distance, so the fall is no evidence for a void; this strip cannot say how much of the fall, if any, is real structure.',
      },
      {
        claim: 'A redshift is a pure distance.',
        response:
          'Peculiar motions distort it along the line of sight, which stretches clusters in the wedge.',
      },
      {
        claim: 'The wedge is a picture of the whole sky.',
        response:
          'It is a strip half a degree thick, so it is a slice and not a map of the whole sky.',
      },
    ],
    teachingNotes: [
      'The strip is the SDSS Legacy main sample at declination 0 to 0.5 degrees (dataset sdss-dr18-redshift-slice); it is flux limited at r < 17.77, so its density must fall with distance in part by selection (COSMOLOGY.md).',
      'The distances are comoving distances in a flat universe with H0 = 70 and the Ωm set by the control; changing Ωm from 0.1 to 0.5 moves the farthest galaxy by under 4 percent.',
      'The variance over mean is averaged over shells of 25 Mpc from 100 Mpc, with 24 cells of 5° in right ascension; a shell with no galaxies does not count.',
      'The correction for the flux limit is the subject of the selection-effects investigations; this investigation only shows the need. The strip holds each galaxy’s position and redshift and no magnitude, so no step cuts the survey by brightness; the claim that would need it is deferred.',
    ],
    discussion: [
      'What would a map of a volume-limited sample look like?',
      'Why does the wedge show walls and voids rather than a smooth fog?',
      'How would a galaxy’s own motion change its place in the wedge?',
    ],
    extensions: [
      'Continue with the selection-effects investigations, which correct a sample for its limit.',
      'Change the matter density and watch the farthest galaxy and the shell densities move.',
    ],
    modelNotes:
      'js/kernels/cosmology/flrw.js: comovingDistance and wedgePoint; the strip is dataset sdss-dr18-redshift-slice. The numbers an investigation asks for are rows of the instrument’s readout, recomputed in tests/cosmologyInvestigations.test.js.',
  },
  'what-a-ccd-records': {
    topic:
      'What a CCD adds to a star’s light: bias, dark and flat frames, cosmic rays and saturation, on synthetic frames with a known truth',
    difficulty: 'Introductory (calculation and synthetic data)',
    placement:
      'The first of the three observing investigations on detectors, before Signal, Noise and Exposure and A Variable Star From Frames, and a good lead-in to Transit Photometry. It supports OpenStax Astronomy 2e chapter 6.',
    overview:
      'Students read a calibration set from a synthetic CCD: a master bias of 500.4 counts and a read noise of 8.05 electrons, a dark current of 0.100 electron a second (12 electrons in 120 s), a flat whose corner is 76.2 percent of the center and a gain of 1.52 electrons per count. They predict, then see, that dividing by the flat raises star B from 47,296 to 54,083 electrons (truth 53,988), find the bias and dark are subtracted and the flat divided, read 4 cosmic-ray pixels flagged and 13 saturated pixels, and find star D’s light 39 percent low with an error bar that cannot see it. The depths convert counts to electrons, find where the dark current’s noise matches the read noise (648 s), and count the 663 error bars star D is short.',
    priorKnowledge: [
      'What a pixel is and what a count is',
      'Averages and scatter',
      'Percent as a share of a whole',
    ],
    keyConcepts: [
      {
        heading: 'Each calibration frame measures one thing the camera adds',
        body: 'A bias is a zero-second exposure (the offset and read noise), a dark is a closed shutter over time (dark current), a flat is an even light (sensitivity of every pixel and the optics).',
      },
      {
        heading: 'Subtract what adds, divide what multiplies',
        body: 'The bias and dark add counts and are subtracted first; the flat is a sensitivity that multiplies the light and is divided last.',
      },
      {
        heading: 'Some losses leave no trace in the error bar',
        body: 'A saturated pixel stops counting; the error bar holds photon and read noise and cannot know about light that was never recorded.',
      },
    ],
    features: [
      {
        name: 'CCD frames instrument (detector family)',
        text: 'A bias, a dark, a flat and a raw picture of four stars, then the picture after each calibration step, with the master levels, the pair-method read noise and gain, and each star’s net light against the truth.',
      },
      {
        name: 'Synthetic, with a truth manifest',
        text: 'Every frame is made by a stated forward model of a CCD from a seed, so every number has a known truth and the table shows it. No authentic frames ship (D-CALIB-01).',
      },
      {
        name: 'Depth',
        text: 'Quantitative: the bias in electrons, the exposure at which the dark’s noise equals the read noise, the size of the flat’s correction. Advanced: the share of star D’s light lost and the shortfall in error bars.',
      },
    ],
    misconceptions: [
      {
        claim: 'The bias is a light leak or the dark current.',
        response:
          'It is the same for zero seconds as for ten minutes and with the shutter closed: an offset the electronics add so noise never pushes a pixel below zero.',
      },
      {
        claim: 'A flat can be subtracted like a bias.',
        response:
          'A flat is a sensitivity: a pixel at 76 percent turns every star’s light into 76 percent as many counts, which only division undoes.',
      },
      {
        claim: 'A small error bar means a good measurement.',
        response:
          'The error bar counts noise only. Star D’s is the smallest relative to its light and it is 39 percent short.',
      },
      {
        claim: 'The cosmic-ray mask can fix a saturated star.',
        response:
          'It replaces isolated sharp pixels; a star’s core is smooth over several pixels and its full pixels hold no information beyond the full well.',
      },
    ],
    teachingNotes: [
      'Every frame is synthetic, generated from a seed; the investigation says so in the first step and the instrument’s first row. Do not describe the numbers as measurements of a real camera.',
      'The gain, read noise and dark current are those of the model (1.5, 8, 0.1); the instrument recovers them from the frames, which is what the numbers in the table show.',
      'Left out, and stated in the instrument: blooming, nonlinearity, one flat for every color and a round Gaussian star. A saturated star in a real camera also bleeds along its column.',
      'The error is shown only once the frame is calibrated, because before that the bias is in the sky level and the CCD equation does not apply.',
    ],
    discussion: [
      'Why does a bias frame have to be taken with the same read-out settings as the science frames?',
      'What would go wrong if the flat were taken at a different color from the stars?',
      'How would you know that a star in your own data is saturated?',
    ],
    extensions: [
      'Continue with Signal, Noise and Exposure, or with A Variable Star From Frames.',
      'In the Observatory, compare a curated image with these synthetic ones and ask which calibration frames it came with.',
    ],
    modelNotes:
      'js/kernels/detector/frame.js (the forward model) and reduce.js (master frames, calibration, cosmic-ray mask, aperture photometry); js/detectorWidgets.js (ccd-frames). The numbers an investigation asks for are rows of the instrument’s readout, recomputed in tests/calibrationLessons.test.js.',
  },
  'signal-noise-and-exposure': {
    topic:
      'The CCD equation: the noise of a measurement from the star, the sky, the dark current and the read noise, and the exposure that reaches a target',
    difficulty: 'Introductory (calculation)',
    placement:
      'After What a CCD Records. It can precede or follow A Variable Star From Frames. It supports OpenStax Astronomy 2e chapter 6.',
    overview:
      'Students use a stated 0.4 m telescope with a small CCD. A V = 15 star in 60 s at a dark site has 33,631 electrons in a 5-pixel aperture, a noise of 220.6 and a signal-to-noise of 152.5, limited by its own photons. They predict four times the exposure gives twice the quality; it gives 320.7, a ratio of 2.10. A V = 19 star in a 3-pixel aperture goes from 2.64 at 10 s to 8.11 at 40 s because the read noise (77 percent of the noise squared) is paid once per frame. A signal-to-noise of 100 takes 40.4 s in a suburb and 89.4 s under a bright moon (29.3 s at a dark site), and the faintest star at 5 is V = 19.33 in a minute and 0.96 magnitude fainter in four. The depths compute the photon-limited 183, the read noise shares, the 3.05 moon factor and the 0.75 magnitude of a pure square-root law.',
    priorKnowledge: [
      'What a Calibration Frame Is (What a CCD Records)',
      'Squares and square roots',
      'Magnitudes',
    ],
    keyConcepts: [
      {
        heading: 'Noise adds as squares',
        body: 'The star’s photon noise, the sky’s, the dark current’s and the read noise of every pixel add as variances, and the signal-to-noise is the star’s electrons over the square root of the sum.',
      },
      {
        heading: 'Which term limits depends on the star and the exposure',
        body: 'A bright star is limited by its own photons, a faint one in a short exposure by the read noise, and a faint one under a bright sky by the sky.',
      },
      {
        heading: 'Time is how the lost quality is bought back',
        body: 'The signal-to-noise grows as the square root of the exposure when the signal, sky and dark dominate, and faster while the read noise does.',
      },
    ],
    features: [
      {
        name: 'Signal-to-noise instrument (detector family)',
        text: 'The CCD equation for one star in a round aperture: the noise terms, the dominant term, the exposure that reaches a target, and the faintest star at a signal-to-noise of 5, with the curve against exposure.',
      },
      {
        name: 'A calculation, not data',
        text: 'The instrument says it is calculated for a stated 0.4 m telescope with 0.55 of the light reaching the detector. The star’s photon rate comes from the radiation kernel’s V band.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: the photon-limited signal-to-noise and the read noise’s share for a bright and a faint star. Advanced: the cost of a moon in time and what a pure square-root law would promise in magnitudes.',
      },
    ],
    misconceptions: [
      {
        claim: 'Four times the exposure always gives four times the quality.',
        response:
          'It gives twice when the photons dominate, about three times while the read noise does, never four.',
      },
      {
        claim: 'The read noise is the main limit of every measurement.',
        response:
          'It is 13 percent of the noise squared for the bright star and 77 percent for the faint one in a short exposure.',
      },
      {
        claim: 'A bright moon changes the star.',
        response:
          'The signal is the same; the sky adds noise, and the only remedy is time.',
      },
      {
        claim: 'The calculator is a prediction of a real exposure.',
        response:
          'It leaves out flat-field error, seeing and sky gradients; a real calculator adds a margin.',
      },
    ],
    teachingNotes: [
      'The sky in the instrument is a rate per pixel from a stated surface brightness; “a dark site” is V 21.5 per square arcsecond, a suburb V 20, a bright moon V 18.5.',
      'The CCD equation carries the small factor for measuring the sky from a finite ring, so the sky’s term is slightly above n times the sky per pixel.',
      'The photon rate is the radiation kernel’s V band for a star of V = 0 (1017 photons per second per square centimeter per angstrom, against a published 1005); see CALIBRATION_LAB.md.',
      'No published exposure-time table for a named instrument was available offline to compare against; the validation is the closed forms and the many-seed photometry.',
    ],
    discussion: [
      'When would you take many short frames instead of one long one?',
      'What does a suburb cost a survey of a hundred stars?',
      'Which term would you reduce first for a faint star, and how?',
    ],
    extensions: [
      'Continue with A Variable Star From Frames.',
      'Work out the exposure for your own telescope’s aperture by scaling the photon rate by the collecting area.',
    ],
    modelNotes:
      'js/kernels/detector/snr.js (noise terms, signal-to-noise, the exact inverse for the exposure) and bands.js and lab.js (the V-band photon rate and the stated telescope); js/detectorWidgets.js (ccd-snr). The numbers an investigation asks for are recomputed in tests/calibrationLessons.test.js.',
  },
  'a-variable-star-from-frames': {
    topic:
      'Differential photometry of forty calibrated synthetic frames: removing the cloud with a comparison star, a check star as the precision, and a sine fit with an error',
    difficulty: 'Introductory (synthetic data)',
    placement:
      'After What a CCD Records, in a unit on observing or variable stars. It supports OpenStax Astronomy 2e chapter 6.',
    overview:
      'Students see a variable star measured alone wander by 0.070 mag over forty frames because thin cloud dims every star at once (the comparison star alone wanders in step). Against the comparison, the check star scatters by 0.0088 mag, 8.0 times less. The variable against the comparison shows a smooth variation: period 0.1223 d, amplitude 0.0417 ± 0.0018 mag, more than twenty errors and four to five times the check star’s scatter. The depths turn 0.0088 mag into 0.81 percent, the period into 2.93 hours, count 23 errors, and compare the uncalibrated night with the truth manifest (mean 0.313 against 0.346 mag).',
    priorKnowledge: [
      'What a CCD Records',
      'Magnitudes',
      'The idea of a period',
    ],
    keyConcepts: [
      {
        heading: 'A common factor cancels in a ratio',
        body: 'Cloud multiplies every star in a frame by the same factor; a comparison star divides it out, which a star measured alone cannot do.',
      },
      {
        heading: 'A check star measures the precision',
        body: 'A star that does not vary, measured exactly like the target, shows how much scatter noise alone gives.',
      },
      {
        heading: 'A detection is an amplitude against its noise',
        body: 'The fitted amplitude is many errors from zero and several times the check star’s scatter, and it repeats with a period.',
      },
    ],
    features: [
      {
        name: 'Differential photometry instrument (detector family)',
        text: 'Forty synthetic frames reduced with the same camera’s calibration set: the variable alone, the comparison alone, the variable against the comparison with the sine fit, and the check star, with the truth manifest on request.',
      },
      {
        name: 'Truth manifest',
        text: 'The series’ true period (0.12 d), amplitude (0.04 mag) and mean difference are shown when asked, to compare each calibration level with the truth.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: the scatter as a percent of the light and the period in hours. Advanced: the amplitude in errors and the uncalibrated night against the truth.',
      },
    ],
    misconceptions: [
      {
        claim: 'The comparison star cancels the variable star too.',
        response:
          'The cloud multiplies both stars; the variable’s own change belongs to it alone and stays in the ratio.',
      },
      {
        claim: 'A fit always finds a real signal.',
        response:
          'A sine fit to noise returns a small amplitude; compare it with the check star’s scatter and its own error.',
      },
      {
        claim: 'Calibration does not matter for differential photometry.',
        response:
          'The scatter hardly changes, but the mean is off by 0.03 mag without it, as the truth manifest shows.',
      },
      {
        claim: 'The period is known exactly.',
        response:
          'The run holds two and a half cycles, so it is good to about two percent.',
      },
    ],
    teachingNotes: [
      'The frames are synthetic: the variable is a perfect sine, the comparison and check stars are perfectly steady, there are no color terms and no pointing drift, and the cloud has no color.',
      'The comparison and check stars are not guaranteed steady in a real night; checking that is part of the method.',
      'The cosmic-ray step changes nothing in this series, which has none; the instrument still offers the level.',
      'The fit scans trial periods between 0.05 and 0.3 day for the smallest chi-square; with only two and a half cycles in the run, the period error is about two percent.',
    ],
    discussion: [
      'What if the comparison star turned out to vary?',
      'Why is the check star a different star from the comparison?',
      'How many more frames would halve the error of the period?',
    ],
    extensions: [
      'Continue with Transit Photometry, the same method for a dip.',
      'Fold the light curve on the fitted period and ask what shape the variable has.',
    ],
    modelNotes:
      'js/kernels/detector/pipeline.js (reduceSeries) and lightcurve.js (the sine fit); js/detectorWidgets.js (diff-photometry). The numbers an investigation asks for are recomputed in tests/calibrationLessons.test.js.',
  },
};

/** @returns {Object|null} The instructor content for an investigation id */
export const instructorContentFor = id => INSTRUCTOR_CONTENT[id] ?? null;
