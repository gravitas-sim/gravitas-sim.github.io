// =============================================================================
// The instructor materials of How far, and how sure? and What Gaia does not see
// -----------------------------------------------------------------------------
// Moved out of gaia-sequence.js, which sits at its line ceiling, so that the lessons can change
// without raising it. The instructor modules read INSTRUCTOR from here; no student route does.
// =============================================================================

const CONTENT = {
  'how-far-and-how-sure': {
    topic:
      'A Gaia parallax as a distance: a likelihood in one over the distance with a maximum at one over the corrected parallax, an interval that leans to the far side, a lower limit and no far end when the parallax is no larger than its error, no distance when it is not positive, a prior as a stated option with its sample assumptions, and the zero point as a stated offset',
    difficulty:
      'Introductory (one divided by the parallax, the interval, a parallax as large as its error, a negative parallax); majors (the relative error, the threshold of five, an interval with no far end, a speed from a proper motion, the bias of averaging one over a noisy parallax, a report sentence); upper (a prior and what it assumes, the zero point, a cluster’s distance with and without it, and the labels a distance needs)',
    placement:
      'In a unit on stellar distances or on Galactic structure, after the parallax and the distance ladder (The First Rung) and before a unit that uses Gaia samples (Cluster Membership by Motion, What Gaia does not see). The upper depth belongs in a statistics or data-analysis unit: the prior and the zero point are the investigation’s two assumptions.',
    overview:
      'Students set a parallax and an error and watch the likelihood of every distance. They predict where it peaks, read the distance with its interval, see why the interval leans, and meet the two cases that a bare one-over-p hides: a parallax as large as its error, which supports only a lower limit, and a negative one, which supports a likelihood and no distance. The majors depth fixes the threshold, reads an interval with no far end, takes a speed from a proper motion, and meets the bias of averaging one over a noisy parallax. The upper depth adds a prior and shows when it decides the answer, then the zero point and NGC 2420’s distance with and without it, and ends on the labels that distance needs.',
    priorKnowledge: [
      'Parallax as an angle that measures distance: one divided by the distance in kiloparsecs, in milliarcseconds',
      'An uncertainty as a range a measurement is expected to fall in, and a 68 percent interval',
      'For the upper depth: what a probability distribution is, and what it means that a model assumes something about a sample',
    ],
    keyConcepts: [
      {
        heading: 'A parallax is not a distance',
        body: 'It is one divided by the distance, with an error. What it supports is a likelihood whose maximum is one over the corrected parallax; the interval is exactly one over (parallax plus k errors) to one over (parallax minus k errors) and so leans to the far side, and is open when the corrected parallax is not larger than k errors.',
      },
      {
        heading: 'A point distance needs a signal',
        body: 'The panel reports a point distance only where the corrected parallax is at least five times its error, a stated choice and not tuned to anything. Below it the answer is low-signal; at or below zero there is a likelihood and no distance, and so no velocity.',
      },
      {
        heading: 'A prior is an option with assumptions, not a correction',
        body: 'With a weak parallax the posterior is mostly the prior, and moves when the prior’s scale moves; with a strong one it barely does. The prior assumes the sample is complete in distance, which a cut on magnitude or on parallax over error breaks. No blanket correction is applied to any sample.',
      },
      {
        heading: 'The zero point is a stated offset',
        body: 'The catalog’s parallax is too small on average by an amount that depends on a star’s magnitude, color and latitude. The correction applied here is an independent reimplementation of Lindegren et al. (2021); its own uncertainty is not known here, so every distance with the correction has no systematic floor and says so.',
      },
    ],
    features: [
      {
        name: 'The distance panel (gaia-distance)',
        text: 'A parallax, an error, a zero-point offset, an optional prior with a scale length and a proper motion, all set by the student (it is not a Gaia star); the likelihood, the prior and the posterior drawn through the plot component; the corrected parallax over its error, what it supports, the distance and interval from the likelihood, the posterior where a prior is on, the prior’s stated assumptions, and the tangential speed with the distance’s interval.',
      },
      {
        name: 'The sample panel (gaia-sample)',
        text: 'Used in the upper depth for NGC 2420’s distance with and without the zero point (its cuts are the other investigation’s subject).',
      },
      {
        name: 'Depth',
        text: 'Quantitative: the relative error, the threshold, an interval with no far end, a speed, the inversion’s bias and a report sentence (a rubric with four criteria). Advanced: a prior, its scale, when the data win, what a prior assumes, the zero point, a cluster with and without it, and the sentence for a report (a rubric with four criteria).',
      },
      {
        name: 'A model, validated before it was built',
        text: 'The thresholds of the validation were committed before the kernel existed (GAIA_WORKFLOWS.md): the bias of one over the parallax against its closed form, an independent implementation as the oracle on ten stars, the coverage of the intervals at three signal levels, and a refusal for a negative parallax. One authentic leg, NGC 2420’s distance against published values, was NOT RUN.',
      },
    ],
    misconceptions: [
      {
        claim:
          'The distance is one divided by the parallax, with the error scaled the same way.',
        response:
          'One over the parallax is the maximum of the likelihood. The interval is not symmetric, and for a parallax no larger than its error it has no far end at all.',
      },
      {
        claim:
          'A negative parallax is a bad measurement and should be discarded.',
        response:
          'It is a measurement with noise. Discarding it cuts the noisy half of a sample and biases what is left; the panel keeps it as a likelihood with no distance.',
      },
      {
        claim: 'A prior always improves a distance.',
        response:
          'It improves it only where it describes the sample. A prior with the wrong scale gave 68 percent intervals that covered 22 to 42 percent of the stars in the validation, and a cut on parallax over error breaks the prior’s completeness assumption.',
      },
      {
        claim:
          'The zero point is small enough to ignore, or has already been taken out.',
        response:
          'For NGC 2420’s members it moves the cluster’s distance from 2.555 to 2.324 kpc, more than 25 times the statistical half-width. The catalog’s parallaxes are not corrected, and the correction’s own uncertainty is not known here.',
      },
    ],
    teachingNotes: [
      'Every input of the distance panel is a number the student sets; no star is claimed. The cluster values in the upper depth are from the dataset and the validation (results.json), not from a literature table.',
      'The point-distance threshold of five is stated, not derived. Show students that nothing happens at five: the maximum of the likelihood is the same at 4.9 as at 5.1, and only the wording changes.',
      'The prior used is exponentially decreasing space density, so the prior on the distance is r squared times exp(−r over L), peaking at two L. Its scale length is the student’s to set; no value is claimed right. The panel states its sample assumptions beside it.',
      'The zero point has no uncertainty of its own in the kernel (the paper’s statement of it was not in the material supplied), so no systematic floor is shown or invented; the distance of NGC 2420 says so each time it appears.',
      'The distance of NGC 2420 is 2.324 kpc with a statistical interval of 2.316 to 2.332 kpc, members from proper motion alone at probability 0.9, a per-star zero point and a 3-sigma clip. Leg E1 of the validation, which would check it against a published Gaia-based catalog distance, was NOT RUN (Hunt and Reffert 2023 could not be fetched). The value is below every literature distance in the validation’s table, including the printed DR3 parallax’s lower end; the investigation says so and does not call it agreement.',
    ],
    discussion: [
      'A catalog gives a star a parallax of 0.10 mas with an error of 0.10 mas. A colleague wants to put it on a map at 10 kpc. What would you put on the map instead?',
      'Why is it more honest to keep a star with a negative parallax in a sample than to drop it? What does dropping it do to the mean?',
      'When would you be comfortable choosing a prior scale length, and what would you need to know about the sample to defend it?',
    ],
    extensions: [
      'Find the parallax at which a star with an error of 0.05 mas first has a point distance, and the distance that parallax gives (the threshold of five times the error).',
      'With the prior on, find a parallax and an error at which doubling the scale length moves the posterior median by less than one percent, and say what that tells you about when to trust a prior.',
    ],
    assessment:
      'Core: the prediction of where the likelihood peaks, the distance with its interval (2.5 kpc, 2.22 to 2.86), why the interval leans, what 0.10 mas with an error of 0.10 supports (a lower limit near 5 kpc), and what a negative parallax gives (a likelihood and no distance). Quantitative: the relative error of 12.5 percent, the threshold at 0.08 mas, the interval with no far end, a speed of 59.3 km/s and the inversion’s bias, and the report sentence. Advanced: the prior’s effect on a weak parallax and its absence on a strong one, what the prior assumes, the zero point’s shift of the distance, the cluster with and without it, and the sentence with its labels.',
    modelNotes:
      'js/kernels/galactic/astrometry.js (the likelihood, the interval, the prior, the status ladder), zeropoint.js and cuts.js, js/gaiaField.js, js/gaiaWidgets.js, GAIA_WORKFLOWS.md. The thresholds are tests/fixtures/gaia-workflows/thresholds.json, committed before the kernel existed; the numbers a step quotes about the validation are in results.json, and the sample is NGC 2420 from the dataset (version 1.1.0, CC BY-NC 3.0 IGO, ESA/Gaia/DPAC).',
  },
  'what-gaia-does-not-see': {
    topic:
      'A Gaia sample is what passed its cuts: a magnitude limit, a parallax-over-error minimum and RUWE, what each removes from NGC 2420’s stars, how the color-magnitude diagram changes, how the cluster’s distance moves with the cut, and what the panel’s cuts are not',
    difficulty:
      'Introductory (a cut and what it removes, the faint end of the diagram, parallax over error, a distance that moves); majors (overlapping cuts, the direction a cut on the measured parallax pushes, a zero point that depends on the stars kept, velocities at the cluster’s distance, answering a colleague); upper (completeness in distance, the diagram’s changed shape, cuts made before the data reached you, a dataset that gives no distance, and the sentence a methods section needs)',
    placement:
      'After Cluster Membership by Motion (which finds NGC 2420’s members) and How far, and how sure? (which says what a parallax supports), in a unit on survey samples, selection effects or data analysis. It pairs with the survey-design investigations, whose magnitude limits are the same idea in a different place.',
    overview:
      'Students open NGC 2420’s 993 Gaia stars and add cuts one at a time. They predict what a magnitude limit removes, read how many stars remain, see that the faint end of the main sequence goes, and then see that a cut on parallax over error is close to a cut on magnitude but also changes the distance: the cluster’s distance moves from 2.324 to 2.299 kpc, outside its statistical interval. The majors depth shows cuts that overlap, why a cut on the measured parallax pushes the mean one way, and that the zero point follows the stars kept. The upper depth asks what a cut does to completeness, to a diagram’s shape and to what a dataset already removed, and ends on the sentence a methods section needs.',
    priorKnowledge: [
      'A color-magnitude diagram and the main sequence, the turnoff and the giant branch (Cluster Membership by Motion)',
      'Parallax as a measure of distance and what an error is (How far, and how sure?)',
      'For the upper depth: what it means for a sample to be complete over a range',
    ],
    keyConcepts: [
      {
        heading: 'A sample is what passed its cuts',
        body: 'The dataset holds the 993 stars of 1,048 brighter than G = 17.5 that had RUWE below 1.4; the panel adds a magnitude limit, a parallax-over-error minimum and a lower RUWE limit and says what each removes alone and in order. Cuts overlap, so the order matters for what a cut appears to do.',
      },
      {
        heading: 'A cut changes the answer, not only the count',
        body: 'Keeping stars by their measured parallax over error keeps high measurements and lowers the distance: with a minimum of ten the members’ mean parallax rises from 0.4303 to 0.4349 mas and the distance falls from 2.324 to 2.299 kpc, outside the first statistical interval. A precise sample is not a better one.',
      },
      {
        heading: 'The diagram’s shape belongs to the sample',
        body: 'A magnitude limit removes the faint end of the main sequence, so a luminosity function from the diagram stops at the limit. The cuts shown are the three a table carries, not Gaia’s own completeness, which is not built here.',
      },
    ],
    features: [
      {
        name: 'The sample panel (gaia-sample)',
        text: 'NGC 2420’s 993 stars from the Gaia dataset with cuts as controls, the color-magnitude diagram or the velocities of the members, what each cut removes alone and in order, the stars left and the members among them, the mean parallax, the distance with a statistical interval (no systematic floor) and the cluster’s velocities at its distance.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: overlapping cuts, the direction of a cut’s push, the zero point under cuts, the velocity scatter and an answer to a colleague (a rubric with four criteria). Advanced: completeness in distance, the diagram’s shape, a cut made before the data, a dataset that gives no distance and the methods sentence (a rubric with four criteria).',
      },
      {
        name: 'Validation',
        text: 'The cuts were checked through the statistics kernel’s selection object against closed forms (legs S1 to S3 of GAIA_WORKFLOWS.md); the cluster’s distance is from the precise cluster dataset under a contract fixed before it was run; the rounded neighbourhood dataset is not used for a distance (leg E3).',
      },
    ],
    misconceptions: [
      {
        claim:
          'A cleaner sample, cut on parallax over error, gives a better distance.',
        response:
          'It gives a different one. The cut is on the measured parallax, so it keeps high measurements; in NGC 2420 the distance falls by more than three times the half-width of the first interval.',
      },
      {
        claim:
          'The stars removed by a magnitude limit were not in the cluster.',
        response:
          'They are in the cluster and not in the sample. A diagram or a count made from the sample falls to zero at the limit, whatever the cluster holds beyond it.',
      },
      {
        claim: 'The cuts in the panel are Gaia’s own selection.',
        response:
          'They are three cuts that a table’s rows carry, applied to stars Gaia had already measured. Gaia’s own completeness (crowding, scanning, the thinning near the faint limit) is not modeled.',
      },
      {
        claim: 'The data are what Gaia saw.',
        response:
          'The dataset had already dropped 55 stars with RUWE of 1.4 or more before any cut here. Every sample is the product of cuts made before it reached the student.',
      },
    ],
    teachingNotes: [
      'All numbers come from the dataset (993 stars, 55 dropped from 1,048 by its own query) and the cluster contract of leg E1: members from proper motion alone at probability 0.9, a per-star zero point, a 3-sigma clip, no systematic floor. The cuts are applied to those members after the fit, as the panel’s note says.',
      'The cluster’s distance is 2.324 kpc with every cut off, with a statistical interval of 2.316 to 2.332 kpc, and no systematic floor. It has not been validated against a published catalog distance (E1 NOT RUN) and the panel and the investigations say so. The rounded neighbourhood dataset is not used for any distance (E3: 80 percent of its stars round by more than a tenth of their parallax error).',
      'The direction of the move under a cut on parallax over error is what the panel computes; the investigation states the mechanism (a cut on the measured value keeps high measurements) without claiming the size of the effect for any other sample.',
      'A RUWE limit of 1.1 removes 168 stars and leaves the distance at 2.325 kpc, unchanged. The removed stars are on average brighter than the kept ones; the investigation does not say why.',
      'The velocity scatter includes the proper-motion errors, so it is an upper limit on the stars’ internal motion; the panel says so.',
    ],
    discussion: [
      'You are asked for the cluster’s distance from stars with a parallax over error of at least 10. What do you tell the person who asked for the cut?',
      'A magnitude limit removed the faint end of the diagram. What part of a cluster’s story can no longer be read from the sample, and what can?',
      'List every cut that the stars in this panel passed before you moved a slider. Who made each one?',
    ],
    extensions: [
      'Find the smallest parallax-over-error minimum at which the cluster’s statistical interval no longer overlaps the one with no cut, and say what that tells you about quoting such an interval.',
      'Compare the mean zero point with the cuts on and off, and say why a single quoted value cannot stand in for the per-star correction.',
    ],
    assessment:
      'Core: the prediction of half the dataset removed by G below 16, the counts at G below 15 (755 removed, 238 left), the faint end of the diagram, the prediction of which way a cut on parallax over error moves the distance, the two readings with their intervals (2.324 and 2.299 kpc) and whether the shift is larger than the interval. Quantitative: the overlap of cuts (189 alone, 5 after the limit), the direction of a cut’s push, the zero point under cuts, the velocity scatter, and the answer to a colleague. Advanced: completeness in distance, the diagram’s shape, the dataset’s own cut, the dataset that gives no distance, and the methods sentence with its labels.',
    modelNotes:
      'js/kernels/galactic/cuts.js (the cuts as selection objects, 154), astrometry.js (the cluster’s mean parallax and distance), zeropoint.js, js/gaiaField.js, js/gaiaWidgets.js, GAIA_WORKFLOWS.md. The dataset is gaia-dr3-ngc2420 version 1.1.0 (CC BY-NC 3.0 IGO, ESA/Gaia/DPAC; non-commercial). The cuts are the three a table carries, not a model of Gaia’s selection function.',
  },
};

const FLOW = {
  'how-far-and-how-sure': [
    {
      from: 'a-parallax-is-not-a-distance',
      to: 'commit-to-a-distance',
      text: 'A parallax is one over a distance with an error, not a distance. Students predict what a distance from one parallax looks like before the panel shows it.',
    },
    {
      from: 'read-the-distance',
      to: 'why-the-interval-leans',
      text: 'The likelihood peaks at one over the parallax and its interval leans to the far side, which the panel draws.',
    },
    {
      from: 'try-the-controls',
      to: 'a-negative-parallax',
      text: 'A parallax as large as its error supports a lower limit and no far end, and a negative one supports a likelihood and no distance.',
    },
    {
      from: 'what-you-worked-out',
      to: 'what-you-worked-out',
      text: 'The summary: what a parallax supports at each signal level, and that nothing here was corrected beyond what the student set.',
    },
  ],
  'what-gaia-does-not-see': [
    {
      from: 'a-sample-is-what-passed',
      to: 'commit-to-a-cut',
      text: 'A sample is what passed its cuts. Students predict how much of NGC 2420 a magnitude limit removes before the panel counts it.',
    },
    {
      from: 'read-what-is-left',
      to: 'which-stars-go',
      text: 'A magnitude limit removes the faint end of the diagram, and the counts say how many stars each cut takes.',
    },
    {
      from: 'will-the-distance-move',
      to: 'the-distance-moves',
      text: 'Students predict which way a cut on parallax over error moves the cluster’s distance, then read it with and without the cut and judge the shift against the intervals they read.',
    },
    {
      from: 'not-gaias-selection',
      to: 'what-you-worked-out',
      text: 'The cuts shown are three a table carries, not Gaia’s own completeness; the summary of what a cut does.',
    },
  ],
};

// The expectations are the core steps’ checked numbers; the deeper steps’ are in `assessment`.
const EXPECTATIONS = {
  'how-far-and-how-sure': {
    'read-the-distance':
      'A parallax of 0.40 mas with an error of 0.05 mas gives 2.5 kpc with a 68 percent interval of 2.22 to 2.86 kpc (within 0.05 and 0.04), prior off and no zero point.',
    'when-it-is-too-faint':
      'A parallax of 0.10 mas with an error of 0.10 supports a lower limit near 5 kpc with no far end, and not 10 kpc with an uncertainty.',
    'find-the-error-that-ends-the-distance':
      'The largest error, in steps of 0.01 mas, at which the panel still supports a point distance for a parallax of 0.40 mas: 0.08 (within 0.005), where the corrected parallax is five times its error. At 0.09 the panel changes to low signal. The five is a stated choice, not a law.',
    'the-cluster-and-the-zero-point':
      'NGC 2420: distance with the zero point 2.324 kpc (within 0.01), without it 2.555 kpc (within 0.01); the first is the smaller.',
  },
  'what-gaia-does-not-see': {
    'read-what-is-left':
      'With G below 15 and every other cut off the cut removes 755 of the 993 stars and leaves 238.',
    'the-distance-before-and-after':
      'The distance is read twice: 2.324 kpc with its lower end 2.316 and no cut, and 2.299 kpc with its upper end 2.308 with parallax over error at least 10 (each within 0.002).',
    'the-distance-moves':
      'The cluster’s distance is 2.324 kpc (statistical interval 2.316 to 2.332) with no cut and 2.299 kpc (2.291 to 2.308) with parallax over error at least 10: the intervals do not overlap, and neither has a systematic floor.',
    'the-zero-point-under-cuts':
      'Parallax over error at least 10, zero point per star on: mean zero point −0.0417 mas (within 0.0015), against −0.0368 with no cut.',
  },
};

const BANDS = {
  'how-far-and-how-sure': {
    core: 'short',
    quantitative: 'medium',
    advanced: 'long',
  },
  'what-gaia-does-not-see': {
    core: 'short',
    quantitative: 'short',
    advanced: 'medium',
  },
};

/** The guides, flows, expectations and time bands of the lessons above. */
export const INSTRUCTOR = {
  content: CONTENT,
  flow: FLOW,
  expectations: EXPECTATIONS,
  bands: BANDS,
};
