// =============================================================================
// Stars and their populations: the guided investigations in English
// -----------------------------------------------------------------------------
// js/observatory/guides/populations.js loads these with the suite, so the
// runner carries none of them. A step's words are gd.<guide>.<step>.{title,
// text}, with .ok and .no for a step that is checked and .opt.<option> for
// each choice (the ids are in js/observatory/guides/populations.js).
// Paragraphs are separated by a blank line. {value} in an .ok message is the
// number the check found, or the one typed.
// =============================================================================

export const EN_POPULATIONS = {
  'gd.suite.populations.intro':
    'A set of investigations with real observations: four SDSS spectra, SDSS photometry and SEGUE spectroscopy of the open cluster NGC 2420, MIST’s model isochrones, and a TESS light curve of an RR Lyrae star. They go from what a spectrum says, through a cluster’s color–magnitude diagram and who belongs to it, to ages from models and a star that varies. Every number a step checks comes from the data or from a cited source it names; the isochrones are a model, and are compared with the stars, never mistaken for them.',
  'gd.target.sdss-a': 'the A star’s spectrum (SDSS)',
  'gd.target.sdss-g': 'the G star’s spectrum (SDSS)',
  'gd.target.sdss-k': 'the K star’s spectrum (SDSS)',
  'gd.target.sdss-m': 'the M star’s spectrum (SDSS)',
  'gd.target.photometry': 'NGC 2420’s photometry (SDSS)',
  'gd.target.segue': 'NGC 2420’s spectroscopic parameters (SEGUE)',
  'gd.target.isochrones': 'MIST’s isochrones in SDSS g and r (a model)',
  'gd.target.su-dra': 'SU Draconis’s light curve (TESS)',
  'gd.target.hd209458-lc': 'HD 209458’s light curve (TESS)',

  'gd.show.ew': '{value} ± {error} Å',
  'gd.show.pipelineStar': '{type}; {teff} K; log g {logg}; [Fe/H] {feh}',
  'gd.show.sunGravity': 'The Sun’s log g, for comparison',
  'gd.show.yourStrongest': 'Your prediction: the strongest line',
  'gd.show.yourOrder': 'Your order, strongest first',
  'gd.show.measuredOrder': 'The order measured here, strongest first',
  'gd.show.haloTemplate':
    'The A star: its best-matching template (not measured)',
  'gd.show.yourVelocity':
    'The A star’s velocity along the line of sight, from your measurement',
  'gd.show.within': 'Stars in this table within {r} arcmin of the center',
  'gd.show.halfRadius': 'Half of the cluster’s members, by Gaia, lie within',
  'gd.show.halfRadiusValue': '{r} arcmin, of {n} members ({ref})',
  'gd.show.ring':
    '{n} stars from {lo} to {hi} arcmin: {density} per square arcminute',
  'gd.show.inner': 'Around the cluster',
  'gd.show.outer': 'Clear of the cluster',
  'gd.show.faintLimit': 'Counted to',
  'gd.show.leeRv': 'The cluster’s velocity, from SEGUE in 2008',
  'gd.show.leeRvValue':
    '{rv} km/s, a spread of {sd} km/s among {n} members ({ref})',
  'gd.show.window': 'Stars from {lo} to {hi} km/s',
  'gd.show.fehMembers': 'Your members’ median (SEGUE’s pipeline, DR18)',
  'gd.show.fehLee': 'SEGUE’s pipeline in 2008 (DR6)',
  'gd.show.fehHigh': 'High-resolution optical spectra',
  'gd.show.fehApogee': 'APOGEE’s infrared spectra',
  'gd.show.yourAge': 'Your prediction for a lower metallicity: the age is',
  'gd.show.fitValue': '{age} Gyr; m − M {dm}; E(g − r) {e}; statistic {s}',
  'gd.show.dustMap': 'The dust map toward NGC 2420',
  'gd.show.fit.free': 'Comparison {n}: [Fe/H] {feh}, reddening fitted',
  'gd.show.fit.held': 'Comparison {n}: [Fe/H] {feh}, reddening held at {e}',
  'gd.show.litGaia': '{age} Gyr; m − M {dm}; A_V {av}',
  'gd.show.litWebda': '{age} Gyr; m − M {dm}; E(B − V) {ebv}; [Fe/H] {feh}',
  'gd.show.halfRange':
    'Half the folded light curve’s range (1st to 99th percentile)',
  'gd.show.sineAmplitude': 'The period search’s sinusoid: its amplitude',
  'gd.show.fluxMin': 'The faintest flux',
  'gd.show.fluxMax': 'The brightest flux',
  'gd.show.fluxMedian': 'The median flux',
  'gd.show.fluxMean': 'The mean flux',
  'gd.show.meanV': 'SU Dra’s mean V magnitude',
  'gd.show.av': 'Its extinction in V, A_V',
  'gd.show.suFeh': 'Its [Fe/H]',
  'gd.show.relation': 'An RR Lyrae star’s absolute magnitude, adopted',
  'gd.show.mv': 'M_V for SU Dra, by that relation',
  'gd.show.parallax': 'SU Dra’s parallax, from the Hubble Space Telescope',
  'gd.show.parallaxDistance': 'The distance it gives, 1 / parallax',
  'gd.show.parallaxRange': '{d} pc (one standard error: {lo} to {hi} pc)',
  'gd.show.candleDistance': 'The distance as a standard candle',
  'gd.show.transitPeriod': 'HD 209458 b’s orbital period',
  'gd.show.foundPeriod': 'Your period search found',
  'gd.show.periodRatio': 'The orbital period over the one found',

  'gd.show.how.halpha':
    'Computed in this page for all four spectra, exactly as the line tool measures with its H-alpha preset: a straight continuum through the windows either side of the line, and the area the line takes out of it. The errors come from the scatter in the continuum windows: these spectra carry no error per sample. Your prediction and your order are the ones you chose.',
  'gd.show.how.pipeline':
    'Not measured here. SDSS’s pipeline compares each spectrum with the ELODIE library of stars whose parameters are known, and these are the catalogued type and parameters of the best match (SDSS DR18’s SpecObj table): a nearest template, no better than the library, which holds few metal-poor stars. The Sun’s gravity is from its nominal mass and radius.',
  'gd.show.how.halo':
    'Not all measured here: the template’s type, temperature, gravity and [Fe/H] are the best match SDSS’s pipeline found in a library of stars (SDSS DR18’s SpecObj table), no better than the library; the velocity is the one your H-alpha measurement gave.',
  'gd.show.how.core':
    'Counted in this page, from the center your distance column was made with (or the adopted one): this table’s stars within each radius. The half-member radius is Cantat-Gaudin et al.’s, from Gaia’s positions, proper motions and parallaxes, which do not suffer from SDSS’s crowding.',
  'gd.show.how.rings':
    'Counted in this page, from the center your distance column was made with: the stars brighter than g = 20 in a ring about the cluster and in a ring clear of it, each over its area. If the stars in front of the cluster and behind it are spread evenly, the outer ring’s density is theirs everywhere.',
  'gd.show.how.rv':
    'Published: Lee et al. (2008b) chose 130 members from SEGUE’s spectra of the cluster by color, velocity and metallicity together, and give their mean velocity and its spread.',
  'gd.show.how.neighbors':
    'Counted in this page, in the SEGUE table as it came: the stars in your window, and in a window of the same width on either side of it.',
  'gd.show.how.feh':
    'Your median is computed in this page from the members your crop kept. The others are published, each from its own stars, spectra and method.',
  'gd.show.how.fits':
    'Your own comparisons, as the measurement panel gave them, with the prediction you made before them and, below, the published metallicities of the cluster. The statistic is the mean of each star’s squared distance from the shifted curve, in the tool’s scaled units, each capped: the smaller, the closer. It is not a probability.',
  'gd.show.how.dustMap':
    'Not measured here: the reddening of Schlegel, Finkbeiner & Davis’s (1998) dust map toward the cluster, as Lee et al. (2008b) quote it, made into E(g − r) with Schlafly & Finkbeiner’s (2011) coefficients. It is the one reddening this investigation takes from a published source; the comparison can also fit the reddening itself. The map measures the dust along the whole line of sight; at NGC 2420’s height above the Galaxy’s plane, nearly all of it lies in front of the cluster.',
  'gd.show.how.literature':
    'Published values, each from its own data and models: Cantat-Gaudin et al. fitted Gaia’s photometry with PARSEC isochrones, a different model from MIST; the WEBDA values collect earlier studies.',
  'gd.show.how.shape':
    'Computed in this page from the light curve: half the spread between its 1st and 99th percentiles, beside the amplitude of the sinusoid your period search fitted.',
  'gd.show.how.flux':
    'Measured by the “Describe a column” tool on the light curve’s flux, which is relative: divided by its median. It is your own readout, from the points as they are, not from the folded curve’s shape.',
  'gd.show.how.candle':
    'Adopted, not measured here: SU Dra’s mean V magnitude, extinction and [Fe/H] from Benedict et al.’s (2011) Table 1, and their relation between an RR Lyrae star’s [Fe/H] and its absolute V magnitude. The light curve gives none of these; it says what kind of star this is.',
  'gd.show.how.parallax':
    'Adopted: the parallax Benedict et al. (2011) measured with the Hubble Space Telescope’s Fine Guidance Sensors.',
  'gd.show.how.harmonic':
    'The orbital period is Stassun et al.’s (2017); the other is your period search’s, on the TESS light curve.',

  // --- 1. What a spectrum says --------------------------------------------------

  'gd.pop-spectra.title': '1. What a spectrum says',
  'gd.pop-spectra.summary':
    'Hydrogen and a molecular band, temperature, and a star whose type does not say how luminous it is.',
  'gd.pop-spectra.intro.title': 'Four stars, four spectra',
  'gd.pop-spectra.intro.text':
    'A star’s spectrum is its light spread out by wavelength. The dark lines in it are light absorbed in the star’s atmosphere, and which lines are strong depends above all on how hot that atmosphere is. A spectral type, A, G, K or M, records that.\n\nYou will measure the hydrogen line H-alpha in three of four SDSS spectra, one star of each type, all observed in 2008, and a band of titanium oxide molecules in the fourth. You will put the four in order before the page does. Then you will meet a star its type does not describe.',
  'gd.pop-spectra.predict-lines.title': 'Predict: the strongest hydrogen line',
  'gd.pop-spectra.predict-lines.text':
    'H-alpha is absorbed by hydrogen atoms whose electron is already in the second energy level. In a cool atmosphere few are; in a very hot one most of the hydrogen is ionized. Which of the four stars will absorb the most H-alpha?',
  'gd.pop-spectra.predict-lines.opt.a': 'The A star',
  'gd.pop-spectra.predict-lines.opt.g': 'The G star, like the Sun',
  'gd.pop-spectra.predict-lines.opt.k': 'The K star',
  'gd.pop-spectra.predict-lines.opt.m': 'The M star',
  'gd.pop-spectra.open-a.title': 'Open the A star’s spectrum',
  'gd.pop-spectra.open-a.text':
    'Open the A star’s SDSS spectrum. Its details, beside the plot, say what was done to it before you see it: trimmed to the range all four share and averaged three samples to one, and nothing else.',
  'gd.pop-spectra.open-a.ok':
    'Open. Its wavelengths are in vacuum, as SDSS records them.',
  'gd.pop-spectra.halpha.title': 'Measure H-alpha',
  'gd.pop-spectra.halpha.text':
    'In the measurement panel, choose “Spectral line: continuum, equivalent width, center” and the H-alpha preset. It fills in the line’s window, a continuum window on either side at this star’s redshift, and the line’s rest wavelength. Measure.\n\nThe equivalent width is the width of a strip of continuum holding as much light as the line takes out: a line’s strength in Å, whatever the star’s brightness.',
  'gd.pop-spectra.halpha.ok':
    'An equivalent width of {value} Å. The result also gives the line’s center, and from it the star’s velocity along the line of sight.',
  'gd.pop-spectra.ew.title': 'How strong?',
  'gd.pop-spectra.ew.text':
    'What is the A star’s H-alpha equivalent width, in Å?',
  'gd.pop-spectra.ew.ok':
    '{value} Å. Next you measure the G and K stars the same way.',
  'gd.pop-spectra.ew.no':
    'That is not what your measurement gave: the equivalent width is the first quantity in its result.',
  'gd.pop-spectra.open-g.title': 'Open the G star’s spectrum',
  'gd.pop-spectra.open-g.text':
    'Open the SDSS spectrum of the G star, the Sun’s type.',
  'gd.pop-spectra.open-g.ok': 'Open.',
  'gd.pop-spectra.halpha-g.title': 'Measure H-alpha in the G star',
  'gd.pop-spectra.halpha-g.text':
    'Measure H-alpha as before: choose “Spectral line: continuum, equivalent width, center” and the H-alpha preset, then measure. Note the equivalent width.',
  'gd.pop-spectra.halpha-g.ok': 'An equivalent width of {value} Å.',
  'gd.pop-spectra.open-k.title': 'Open the K star’s spectrum',
  'gd.pop-spectra.open-k.text': 'Open the SDSS spectrum of the K star.',
  'gd.pop-spectra.open-k.ok': 'Open.',
  'gd.pop-spectra.halpha-k.title': 'Measure H-alpha in the K star',
  'gd.pop-spectra.halpha-k.text':
    'Measure H-alpha again the same way, and note the equivalent width.',
  'gd.pop-spectra.halpha-k.ok': 'An equivalent width of {value} Å.',
  'gd.pop-spectra.rank-driver.title': 'The four side by side',
  'gd.pop-spectra.rank-driver.text':
    'The panel measures H-alpha in all four spectra the same way, and sets the result beside your prediction and your order. Whether or not it agrees, what sets the order of the four, above all?',
  'gd.pop-spectra.rank-driver.opt.temperature':
    'How hot each star’s atmosphere is',
  'gd.pop-spectra.rank-driver.opt.composition':
    'How much hydrogen each star has',
  'gd.pop-spectra.rank-driver.opt.distance': 'How far away each star is',
  'gd.pop-spectra.rank-driver.ok':
    'Temperature. Stars of every type are mostly hydrogen; what changes is how many of its atoms are excited enough to absorb H-alpha. (The M star’s line is also partly filled in by light its chromosphere emits, as an M dwarf’s often is.)',
  'gd.pop-spectra.rank-driver.no':
    'Not that. Stars are mostly hydrogen whatever their type, and an equivalent width is a ratio to the star’s own continuum, so its distance divides out. What else differs from star to star?',
  'gd.pop-spectra.open-m.title': 'Open the M star’s spectrum',
  'gd.pop-spectra.open-m.text':
    'Now open the M star’s spectrum. Beyond 7000 Å its continuum is broken into steps: bands of titanium oxide, molecules that survive only in a cool atmosphere. You will not measure its H-alpha; the band is what you will use to place it among the four.',
  'gd.pop-spectra.open-m.ok': 'Open.',
  'gd.pop-spectra.tio5.title': 'Measure a molecular band',
  'gd.pop-spectra.tio5.text':
    'A band has no continuum on both sides, so the line tool cannot measure it. In the measurement panel, choose “Band index on a spectrum (TiO5 and others)” and the TiO5 preset: the mean flux from 7126 to 7135 Å over the mean from 7042 to 7046 Å (Reid, Hawley & Gizis 1995). Its windows are air wavelengths, and the tool moves them to this spectrum’s vacuum ones. Measure.',
  'gd.pop-spectra.tio5.ok': 'A TiO5 index of {value}.',
  'gd.pop-spectra.tio5-value.title': 'How deep?',
  'gd.pop-spectra.tio5-value.text':
    'What is the M star’s TiO5 index? Near 1 means no band; the lower it is, the deeper the band.',
  'gd.pop-spectra.tio5-value.ok':
    '{value}: the band takes about a third of the light. The A, G and K stars’ TiO5 is between 0.94 and 0.98, hardly a band at all: measure one if you like.',
  'gd.pop-spectra.tio5-value.no':
    'That is not what your measurement gave: the index is the first quantity in its result.',
  'gd.pop-spectra.rank-order.title': 'Put the four in order',
  'gd.pop-spectra.rank-order.text':
    'You have an H-alpha equivalent width for the A, G and K stars, and a TiO5 index for the M star, whose H-alpha you did not measure. Before the page compares them, put the four stars in order of H-alpha strength, strongest first. For the M star, use what its band says about its atmosphere.',
  'gd.pop-spectra.rank-order.opt.agkm': 'A, G, K, M',
  'gd.pop-spectra.rank-order.opt.gakm': 'G, A, K, M',
  'gd.pop-spectra.rank-order.opt.mkga': 'M, K, G, A',
  'gd.pop-spectra.rank-order.opt.same': 'All four about equally strong',
  'gd.pop-spectra.rank-order.ok':
    'That is the order your own measurements give. The next step sets it beside the page’s panel and your prediction.',
  'gd.pop-spectra.rank-order.no':
    'Not that order. Put the three stars you measured in order of their equivalent widths, largest first, then decide where the M star’s band puts it. A larger equivalent width is a stronger line.',
  'gd.pop-spectra.velocity.title': 'How fast?',
  'gd.pop-spectra.velocity.text':
    'The line tool compared H-alpha’s measured center with its rest wavelength, 6564.60 Å in vacuum. What velocity along the line of sight does that give the A star, in km/s? Negative is toward us.',
  'gd.pop-spectra.velocity.ok':
    '{value} km/s. The Sun and the stars around it circle the Galaxy together, and their velocities relative to one another are mostly a few tens of km/s. This star’s is several times that.',
  'gd.pop-spectra.velocity.no':
    'That is not what your measurement gave: the velocity is among the quantities in its result, with its uncertainty.',
  'gd.pop-spectra.gravity-size.title': 'A star’s type and its gravity',
  'gd.pop-spectra.gravity-size.text':
    'The panel lists what SDSS’s pipeline found each star most like: the type, temperature, surface gravity (log g, in cgs units) and [Fe/H] of the best-matching star in a library of known stars. These are that template’s values, not measurements made here. Compare the A star’s log g with the other three and with the Sun’s, then read its type.\n\nAt a given mass, the gravity at a star’s surface falls as the square of its radius. What does the A star’s gravity say about it?',
  'gd.pop-spectra.gravity-size.opt.dwarf':
    'It is a main-sequence A star, as its type says',
  'gd.pop-spectra.gravity-size.opt.larger':
    'It is larger, and so more luminous, than a main-sequence star of its temperature',
  'gd.pop-spectra.gravity-size.opt.cannot': 'Gravity says nothing about size',
  'gd.pop-spectra.gravity-size.ok':
    'Larger. A tenth of the gravity at a similar mass is about three times the radius, and at the same temperature about ten times the light. A type is read from how a spectrum looks, and gives the temperature; two stars of one type can differ in luminosity by more than two types do.',
  'gd.pop-spectra.gravity-size.no':
    'Look at the gravities again, the A star’s beside the others’ and the Sun’s. A surface gravity is GM / R², so at a similar mass a star with a lower gravity is larger than one with a higher gravity.',
  'gd.pop-spectra.halo-clues.title': 'What would you need?',
  'gd.pop-spectra.halo-clues.text':
    'Where in the Galaxy a star was born is not written in its spectral type. Of the things a spectrum and its pipeline can give you about this A star, which would you want before deciding whether it belongs to the Galaxy’s disk or to its halo?',
  'gd.pop-spectra.halo-clues.opt.temperature':
    'Its temperature, which its type already gives',
  'gd.pop-spectra.halo-clues.opt.metals-motion':
    'How rich it is in metals, and how it moves',
  'gd.pop-spectra.halo-clues.opt.brightness': 'How bright it looks in the sky',
  'gd.pop-spectra.halo-clues.ok':
    'Its metals and its motion. Stars born in the Galaxy’s disk are richer in metals and move with the disk’s rotation; the halo’s stars are poorer in metals and move on other orbits. A temperature does not separate them, since stars of both are hot or cool, and how bright a star looks depends on its distance.',
  'gd.pop-spectra.halo-clues.no':
    'Think about what differs between a disk star and a halo star of the same temperature. A type gives the temperature, and how bright a star looks depends on how far away it is.',
  'gd.pop-spectra.halo-where.title': 'Where is it from?',
  'gd.pop-spectra.halo-where.text':
    'The panel sets the A star’s template values, which are not measurements, beside the velocity you measured. Decide where in the Galaxy this star is from.',
  'gd.pop-spectra.halo-where.opt.disk': 'The Galaxy’s disk, like the Sun',
  'gd.pop-spectra.halo-where.opt.halo': 'The Galaxy’s halo: an old star',
  'gd.pop-spectra.halo-where.opt.cannot': 'Nothing can be said',
  'gd.pop-spectra.halo-where.ok':
    'The halo, most probably. Metal-poor, fast and of low gravity, it is what the halo’s old stars look like when they burn helium in their cores, on the horizontal branch, where a star of less than the Sun’s mass can be as hot as an A star. One star’s numbers make that likely, not certain.',
  'gd.pop-spectra.halo-where.no':
    'Its metallicity is a fiftieth of the Sun’s and its velocity several times a disk star’s: both point away from the disk.',
  'gd.pop-spectra.wrap.title': 'What a spectrum says',
  'gd.pop-spectra.wrap.text':
    'A spectrum’s lines give the temperature of a star’s atmosphere: hydrogen at its strongest in the A star, molecules only in the coolest. By themselves they do not say how luminous the star is: the A star here looks like a main-sequence star and has the gravity of a much larger one. Gravity, composition and motion come from finer measurements, and a pipeline’s values from the library it compares with.\n\nNext: a cluster, whose stars are all at one distance, so that their brightnesses can be compared.',

  // --- 2. A cluster's color-magnitude diagram -----------------------------------

  'gd.pop-cmd.title': '2. A cluster’s color–magnitude diagram',
  'gd.pop-cmd.summary':
    'NGC 2420 in SDSS’s photometry, and what the survey left out: the crowded core, the saturated giants, and the stars in front and behind.',
  'gd.pop-cmd.intro.title': 'A cluster at one distance',
  'gd.pop-cmd.intro.text':
    'NGC 2420 is an open cluster in Gemini, about 2.5 kiloparsecs away: a few hundred stars born together, at one distance and of one age. Plot their brightness against their color and the main sequence, its turnoff and the giants appear as in a Hertzsprung–Russell diagram, because a color is a temperature and, at one distance, a magnitude is a luminosity.\n\nYou will make that diagram from SDSS’s photometry of the field, and then find out what the survey could not measure.',
  'gd.pop-cmd.open.title': 'Open NGC 2420’s photometry',
  'gd.pop-cmd.open.text':
    'Open the photometry: every star SDSS measured cleanly within 14 arcminutes of the cluster’s center, with its g (green) and r (red) magnitudes and their errors. Its details list the reductions made to it; you will need them.',
  'gd.pop-cmd.open.ok':
    'Open. It opens as a map of the sky: RA across, Dec up.',
  'gd.pop-cmd.color.title': 'Make a color',
  'gd.pop-cmd.color.text':
    'A color is a difference of two magnitudes: g − r is larger for a redder, cooler star. In “Change what you are looking at”, make a new column from g, minus the column r, and add it. You can plot it against g to see the stars by color and brightness; a magnitude axis runs bright at the top.',
  'gd.pop-cmd.color.ok':
    'Your color is a new column, its errors the two magnitudes’ in quadrature, and the change is in the list: the saved file records it.',
  'gd.pop-cmd.predict-core.title': 'Predict: the center',
  'gd.pop-cmd.predict-core.text':
    'On the sky, where will this table have the most stars per square arcminute?',
  'gd.pop-cmd.predict-core.opt.most':
    'At the center, where the cluster is densest',
  'gd.pop-cmd.predict-core.opt.even': 'The same everywhere',
  'gd.pop-cmd.predict-core.opt.fewest':
    'At the center, fewer than anywhere else',
  'gd.pop-cmd.radius.title': 'How far from the center?',
  'gd.pop-cmd.radius.text':
    'Make a second column: each star’s distance from the cluster’s center. Under “New column: distance from a position”, the position is filled in with the adopted center (RA 114.602°, Dec +21.575°, from Cantat-Gaudin et al. 2020). Add the distance, in arcminutes.',
  'gd.pop-cmd.radius.ok': 'Every star now has its distance from the center.',
  'gd.pop-cmd.core.title': 'Count the core',
  'gd.pop-cmd.core.text':
    'How many stars in this table lie within 3 arcminutes of the center? In the measurement panel, “Filter the rows” counts them: keep the rows whose distance is below 3, and measure.',
  'gd.pop-cmd.core.ok':
    '{value}. By Gaia’s count, half of the cluster’s members lie within about 3.2 arcminutes of its center.',
  'gd.pop-cmd.core.no':
    'Count again: filter the rows whose distance is below 3; the rows kept are the count.',
  'gd.pop-cmd.why-core.title': 'Why so few?',
  'gd.pop-cmd.why-core.text':
    'The panel sets this table’s counts beside Gaia’s. A cluster’s center is its densest part, not its emptiest. Why is it nearly empty here?',
  'gd.pop-cmd.why-core.opt.none': 'The cluster has no core',
  'gd.pop-cmd.why-core.opt.crowding':
    'SDSS could not measure stars so crowded together',
  'gd.pop-cmd.why-core.opt.dust': 'Dust hides the center',
  'gd.pop-cmd.why-core.ok':
    'Crowding. SDSS’s photometric pipeline was built for fields where stars are well apart; where their images overlap it finds few of them, and the clean flag this table was cut on drops those it measured badly. The dataset’s details say so, and An et al. (2008) remeasured such clusters for that reason. The core is missing from the table, not from the sky.',
  'gd.pop-cmd.why-core.no':
    'Gaia, whose positions do not need a clean picture of a crowded field, counts half the members within 3.2 arcminutes. What could make a survey miss the most crowded stars?',
  'gd.pop-cmd.field.title': 'Stars that are not the cluster’s',
  'gd.pop-cmd.field.text':
    'Every star in the direction of the cluster is in this table, those in front of it and behind it too. The panel counts the stars brighter than g = 20 in a ring about the cluster, 3 to 8 arcminutes out, and in a ring clear of it, 10 to 14.14 arcminutes out.\n\nIf the field’s stars are spread evenly, what share of the inner ring’s stars belong to the field? It is the outer ring’s density over the inner’s.',
  'gd.pop-cmd.field.ok':
    '{value}. Most of the stars in this part of the diagram are not the cluster’s: a cluster’s diagram is the cluster’s and its field’s until something tells them apart.',
  'gd.pop-cmd.field.no':
    'Divide the outer ring’s density by the inner ring’s, as the panel gives them.',
  'gd.pop-cmd.bright.title': 'The brightest star',
  'gd.pop-cmd.bright.text':
    'Now the other end. What is the smallest g, the brightest star, in the table? In the measurement panel, “Describe a column” gives a column’s smallest and largest values.',
  'gd.pop-cmd.bright.ok':
    'g = {value}. At 2.5 kiloparsecs, the cluster’s brightest red giants should be brighter than that.',
  'gd.pop-cmd.bright.no':
    'Describe the column g: its smallest value is the brightest star.',
  'gd.pop-cmd.why-bright.title': 'Where are the giants?',
  'gd.pop-cmd.why-bright.text':
    'The dataset’s details list the reductions made to it, among them what was done with stars it could not measure cleanly. Find what they say of the stars brighter than g = 14.5. What happened to the cluster’s brightest giants?',
  'gd.pop-cmd.why-bright.opt.none': 'The cluster has none',
  'gd.pop-cmd.why-bright.opt.saturated': 'They saturated, and were dropped',
  'gd.pop-cmd.why-bright.opt.far': 'They are too far away to see',
  'gd.pop-cmd.why-bright.ok':
    'Saturated. The top of this diagram is cut by the camera, its center by crowding, and its bottom by how faint SDSS can measure: each a selection, and none of them the cluster.',
  'gd.pop-cmd.why-bright.no':
    'The dataset’s details give the reason: find the reduction about the stars brighter than g = 14.5.',
  'gd.pop-cmd.faint.title': 'The faint end',
  'gd.pop-cmd.faint.text':
    'The dataset itself cut the table at g = 22.5, where SDSS’s photometry becomes incomplete. How many stars did that cut drop? The reductions say.',
  'gd.pop-cmd.faint.ok':
    '{value} stars, about as many as the table keeps. The faint limit is a choice the dataset made and states: a diagram’s faint edge is the survey’s, or its builder’s, never the cluster’s.',
  'gd.pop-cmd.faint.no':
    'Find the reduction that begins “psfMag_g:” in the details.',
  'gd.pop-cmd.wrap.title': 'What the diagram is made of',
  'gd.pop-cmd.wrap.text':
    'The diagram you made is NGC 2420 seen through SDSS: without its crowded core, without its brightest giants, cut at g = 22.5, and mostly field stars in the ring about it. None of that is hidden, each is written in the package’s details, and none of it is the cluster.\n\nNext: telling the cluster’s stars from the field’s.',

  // --- 3. Who belongs? --------------------------------------------------------------

  'gd.pop-members.title': '3. Who belongs?',
  'gd.pop-members.summary':
    'SEGUE’s velocities pick the cluster out of its field, not perfectly, and three methods give three metallicities.',
  'gd.pop-members.intro.title': 'A velocity in common',
  'gd.pop-members.intro.text':
    'A cluster’s stars move through the Galaxy together; the field’s stars move every which way. A star’s velocity along the line of sight, measured from the Doppler shift of its spectrum, can tell them apart where a position cannot.\n\nSDSS’s SEGUE survey took spectra of stars in NGC 2420’s field, and its pipeline measured each one’s velocity, temperature, gravity and [Fe/H]. You will choose members by velocity, and weigh what that choice leaves in.',
  'gd.pop-members.open.title': 'Open SEGUE’s parameters',
  'gd.pop-members.open.text':
    'Open the SEGUE table: each star’s radial velocity (rv), and its temperature, surface gravity and [Fe/H] from SEGUE’s pipeline, each with its uncertainty, with its g and r. It opens with the velocity across and [Fe/H] up.',
  'gd.pop-members.open.ok': 'Open.',
  'gd.pop-members.predict-rv.title': 'Predict: the velocities',
  'gd.pop-members.predict-rv.text':
    'What will the velocities of the stars in this field look like?',
  'gd.pop-members.predict-rv.opt.one': 'One narrow peak: all cluster',
  'gd.pop-members.predict-rv.opt.spread': 'A broad spread: all field',
  'gd.pop-members.predict-rv.opt.two': 'A narrow peak on a broad spread',
  'gd.pop-members.crop.title': 'Choose members by velocity',
  'gd.pop-members.crop.text':
    'Most stars in this table belong to the field and move every which way; the cluster’s stars share a velocity. Look along the velocity axis: where do the stars pile up, and where does the field take over? In “Change what you are looking at”, crop the velocity to a window of your own, a lower end and an upper end. The stars left are your members, and every answer from here on is worked out from your window.',
  'gd.pop-members.crop.ok':
    'Cropped. The other stars are gone from the view and kept in the data: the crop can be undone.',
  'gd.pop-members.crop.no.noChange':
    'There is no crop of the velocity yet. In “Change what you are looking at”, choose a crop of the column rv and give it a lower and an upper end.',
  'gd.pop-members.crop.no.cropNarrow':
    'Your window cuts into the cluster’s column: stars that belong to it are left out. Undo that crop, then crop to a wider window that holds the whole column.',
  'gd.pop-members.crop.no.cropWide':
    'Your window reaches into the field’s wings: stars that are not the cluster’s are let in. Undo that crop, then crop to a narrower window, closer to the column.',
  'gd.pop-members.crop.no.cropShifted':
    'One end of your window cuts into the cluster’s column and the other lets in the field’s wings. Undo that crop, then crop to a window moved along the velocity axis rather than only widened or narrowed.',
  'gd.pop-members.window-why.title': 'Why this window?',
  'gd.pop-members.window-why.text':
    'You chose both ends of your window. What guided you?',
  'gd.pop-members.window-why.opt.edges':
    'To take the whole column and stop where the field’s stars take over',
  'gd.pop-members.window-why.opt.wide':
    'To lose no member, so as wide as the data allow',
  'gd.pop-members.window-why.opt.narrow':
    'To let in no field star, so as narrow as the peak allows',
  'gd.pop-members.window-why.ok':
    'Each end is a trade. A wider window loses fewer members and lets in more field stars; a narrower one does the opposite. A window that holds the whole column and stops where the field takes over keeps the most members for the fewest field stars.',
  'gd.pop-members.window-why.no':
    'Each of those goes too far one way: as wide as the data allow takes in the field’s wings, which are not the cluster’s, and as narrow as the peak allows cuts members out. What tells you where the column stops?',
  'gd.pop-members.members.title': 'How many?',
  'gd.pop-members.members.text': 'How many stars did your crop keep?',
  'gd.pop-members.members.ok': '{value} members, chosen by velocity alone.',
  'gd.pop-members.members.no':
    'The crop’s note, in the list of changes, gives the rows it kept.',
  'gd.pop-members.rv.title': 'Their velocity',
  'gd.pop-members.rv.text':
    'What is your members’ median velocity, in km/s? In the measurement panel, “Describe a column” gives it for the column rv. The panel sets the published value beside it.',
  'gd.pop-members.rv.ok':
    'Within a few km/s of the published velocity, from other members and an earlier version of the same pipeline.',
  'gd.pop-members.rv.no':
    'Describe the column rv, with your crop in place: its median is the answer.',
  'gd.pop-members.field.title': 'Who is in the window by chance?',
  'gd.pop-members.field.text':
    'Field stars have velocities too, and some fall in your window. The panel counts the stars in your window and in a window as wide on either side of it. If the field’s velocities change slowly across the window, how many field stars does it hold? Take the mean of the two neighbors.',
  'gd.pop-members.field.ok':
    'About {value}. That is an upper estimate, since some of the cluster’s own stars, with larger errors, fall in the neighbors too; but a velocity cut leaves some field stars in, and a few members out.',
  'gd.pop-members.field.no':
    'Add the two neighboring windows’ counts, from the panel, and halve the sum.',
  'gd.pop-members.feh.title': 'Their metallicity',
  'gd.pop-members.feh.text':
    'What is your members’ median [Fe/H], by SEGUE’s pipeline? Describe the column feh.',
  'gd.pop-members.feh.ok':
    '{value}: about half the Sun’s iron, by this pipeline’s scale.',
  'gd.pop-members.feh.no':
    'Describe the column feh, with your crop in place: its median is the answer.',
  'gd.pop-members.feh-why.title': 'Three metallicities',
  'gd.pop-members.feh-why.text':
    'The panel sets your median beside three published values for this cluster, from SEGUE’s pipeline in 2008, from high-resolution optical spectra, and from APOGEE’s infrared spectra of its giants. They differ by more than their stated errors. What does that say?',
  'gd.pop-members.feh-why.opt.segue': 'SEGUE’s value is the right one',
  'gd.pop-members.feh-why.opt.apogee': 'APOGEE’s value is the right one',
  'gd.pop-members.feh-why.opt.systematics':
    'Each method has its own scale: the cluster’s [Fe/H] is uncertain by a few tenths',
  'gd.pop-members.feh-why.ok':
    'Each method has its own scale. A pipeline’s [Fe/H] is calibrated against stars whose [Fe/H] others measured, and Lee et al. (2008b) found SEGUE’s reading near-solar stars about 0.3 dex low in 2008. The spread between methods is the uncertainty that matters, and the next investigation has to live with it.',
  'gd.pop-members.feh-why.no':
    'Each value comes with a small error, and they disagree by more than those errors. What can make careful measurements disagree like that?',
  'gd.pop-members.giants.title': 'Where are the giants?',
  'gd.pop-members.giants.text':
    'How many of your members have a surface gravity below log g = 3.5, the giants? “Filter the rows” counts them: keep the rows whose logg is below 3.5.',
  'gd.pop-members.giants.ok':
    '{value}. SEGUE added its targets in NGC 2420’s field between g = 14.5 and 20.5 (Lee et al. 2008b), and the cluster’s brightest giants are brighter than that: another selection, made before any spectrum was taken.',
  'gd.pop-members.giants.no':
    'Filter your members for logg below 3.5; the rows kept are the count.',
  'gd.pop-members.wrap.title': 'Membership is a choice',
  'gd.pop-members.wrap.text':
    'A velocity window keeps most of the cluster’s stars and some of the field’s; its ends are a choice, and the members it gives are only as good as it. The survey chose its targets before that, and missed the giants. And the cluster’s metallicity depends on whose method you trust.\n\nNext: comparing your members with models of stars of one age.',

  // --- 4. Ages from models --------------------------------------------------------------

  'gd.pop-age.title': '4. Ages from models',
  'gd.pop-age.summary':
    'MIST’s isochrones against the members: an age and a distance for the metallicity and the reddening you choose, and how far the age moves when you choose differently.',
  'gd.pop-age.intro.title': 'A model of stars of one age',
  'gd.pop-age.intro.text':
    'A star’s place in a color–magnitude diagram depends on its mass and its age. An isochrone is a model’s answer for stars of one age and one composition: where each mass would be, computed with a model of how stars evolve. As a cluster ages, its main sequence burns away from the top down, and the isochrone that matches its turnoff dates it.\n\nYou will compare your members with MIST’s isochrones (Choi et al. 2016), shifted by a distance and a reddening, under assumptions you choose: a metallicity and a reddening taken from published values. You will make at least three comparisons and report how far apart the ages they give are.',
  'gd.pop-age.open-model.title': 'Open the model',
  'gd.pop-age.open-model.text':
    'Open MIST’s isochrones. It opens as a theoretical Hertzsprung–Russell diagram, log temperature across (rising to the right, not to the left as the diagram is usually drawn) and log luminosity up, with seven ages from 1 to 4 Gyr at three metallicities. Read its details.',
  'gd.pop-age.open-model.ok': 'Open.',
  'gd.pop-age.model.title': 'Model or measurement?',
  'gd.pop-age.model.text':
    'Where do this table’s numbers come from? Its details say.',
  'gd.pop-age.model.opt.observed': 'Observations of stars',
  'gd.pop-age.model.opt.model': 'A model’s calculations',
  'gd.pop-age.model.ok':
    'A model’s. Its details say “What it is: A model”, and no star was observed to make it: its g and r are what MIST computes a star of each mass would show. It is compared with the stars; it is never one of them.',
  'gd.pop-age.model.no':
    'Look at the details again: what does it say the table’s origin is?',
  'gd.pop-age.open.title': 'Open the members again',
  'gd.pop-age.open.text': 'Open SEGUE’s table of NGC 2420.',
  'gd.pop-age.open.ok': 'Open.',
  'gd.pop-age.crop.title': 'Keep the members',
  'gd.pop-age.crop.text':
    'Crop the velocity to the cluster’s window, as in the last investigation: keep the members and leave the field stars out.',
  'gd.pop-age.crop.ok': 'Cropped to your members.',
  'gd.pop-age.color.title': 'Their diagram',
  'gd.pop-age.color.text':
    'Make a new column from g, minus the column r, and plot g up and your color across.',
  'gd.pop-age.color.ok': 'Your members’ color–magnitude diagram.',
  'gd.pop-age.predict-age.title': 'Predict: a lower metallicity',
  'gd.pop-age.predict-age.text':
    'Each isochrone is computed for one metallicity. Suppose you compare your members with isochrones of a lower metallicity, everything else the same. Will the age of the closest isochrone come out older, younger or about the same?',
  'gd.pop-age.predict-age.opt.older': 'Older',
  'gd.pop-age.predict-age.opt.younger': 'Younger',
  'gd.pop-age.predict-age.opt.same': 'About the same',
  'gd.pop-age.run-first.title': 'Choose what to assume, and compare',
  'gd.pop-age.run-first.text':
    'Choose what to assume about the cluster, then compare the members with the isochrones under it. For the metallicity, use a published value from the last investigation (the SEGUE pipeline’s, the high-resolution study’s or APOGEE’s): the model has three, so set “Model metallicity [Fe/H]” to the one nearest the value you trust. For the reddening, either leave the comparison to fit it, or fix it at the dust map’s value in the panel below, by giving that number as both “Reddening E(g − r) from” and “to”.\n\nIn the measurement panel, choose “Compare with model curves (isochrones)”, keep the other settings and measure: it takes a few seconds.',
  'gd.pop-age.run-first.ok':
    'The closest isochrone for these assumptions is log age {value}; it is drawn over your points.',
  'gd.pop-age.run-first.no.noMeasurement':
    'There is no comparison of your members with the isochrones yet. In the measurement panel, choose “Compare with model curves (isochrones)” and measure.',
  'gd.pop-age.run-first.no.offList':
    'That comparison used settings this step does not accept. Set the model metallicity to one of the model’s values, and either leave the reddening to be fitted over its default range or fix it at the dust map’s E(g − r), which the panel below gives, as both its “from” and its “to”.',
  'gd.pop-age.run-first.no.sameRun':
    'That is the same comparison as an earlier one. Change the metallicity or the reddening, and measure again.',
  'gd.pop-age.run-first.no.outside':
    'That comparison’s result is not what this step expects: check the settings you used.',
  'gd.pop-age.age-first.title': 'An age',
  'gd.pop-age.age-first.text':
    'What age does your first comparison give, in Gyr?',
  'gd.pop-age.age-first.ok': '{value} Gyr, for the assumptions you chose.',
  'gd.pop-age.age-first.no':
    'The age is among the quantities in the result of that comparison.',
  'gd.pop-age.dm-first.title': 'A distance',
  'gd.pop-age.dm-first.text':
    'And what distance modulus, m − M? The distance is 10^((m − M)/5 + 1) parsecs.',
  'gd.pop-age.dm-first.ok': 'm − M = {value}.',
  'gd.pop-age.dm-first.no':
    'The distance modulus is among the quantities in the result of that comparison.',
  'gd.pop-age.run-second.title': 'Change an assumption',
  'gd.pop-age.run-second.text':
    'Compare again with something else assumed: a different metallicity, the other choice for the reddening, or both. Set them in the measurement panel and measure.',
  'gd.pop-age.run-second.ok':
    'A second set of assumptions: the closest isochrone is log age {value}.',
  'gd.pop-age.run-third.title': 'And a third',
  'gd.pop-age.run-third.text':
    'Once more, with a combination you have not tried.',
  'gd.pop-age.run-third.ok':
    'A third: the closest isochrone is log age {value}.',
  'gd.pop-age.range.title': 'How far apart?',
  'gd.pop-age.range.text':
    'The panel sets your three comparisons side by side, with the prediction you made. How many gigayears separate the oldest age they give from the youngest?',
  'gd.pop-age.range.ok':
    '{value} Gyr, from your own comparisons: the same stars, and only what you assumed changed. In these data a lower metallicity gives an older, nearer cluster, and the dust map’s reddening, which is more than the comparison chose for itself, a younger one. Your prediction is in the panel beside what you found.',
  'gd.pop-age.range.no':
    'Subtract the youngest age from the oldest, among the three comparisons in the panel.',
  'gd.pop-age.closest.title': 'Which lies closest?',
  'gd.pop-age.closest.text':
    'The panel gives each comparison’s statistic. Among your comparisons, which metallicity gave the isochrone closest to the members, by the statistic?',
  'gd.pop-age.closest.opt.poorest': '[Fe/H] −0.5',
  'gd.pop-age.closest.opt.metal-poor': '[Fe/H] −0.25',
  'gd.pop-age.closest.opt.solar': '[Fe/H] 0',
  'gd.pop-age.closest.ok':
    'That one, by the statistic. But the statistics of your comparisons differ little beside how far the ages move: the stars alone cannot give the metallicity, because a redder isochrone and a larger reddening can meet the same points.',
  'gd.pop-age.closest.no':
    'Compare the statistics in the panel: the smallest is the closest.',
  'gd.pop-age.decided.title': 'Is that the cluster’s age?',
  'gd.pop-age.decided.text':
    'The panel lists published values: an age of 1.7 Gyr from Gaia’s photometry and another model, 2.2 Gyr from earlier studies, and distance moduli from 12.06 to 12.54. Your comparisons give a range of ages, each the closest isochrone’s for what you assumed. Is any of them the cluster’s age?',
  'gd.pop-age.decided.opt.yes': 'Yes: the comparison measured it',
  'gd.pop-age.decided.opt.model':
    'It is MIST’s age for the metallicity and reddening assumed',
  'gd.pop-age.decided.opt.no': 'No: isochrones cannot date a cluster',
  'gd.pop-age.decided.ok':
    'MIST’s age, for what was assumed. Another model’s physics gives another age for the same stars, and the metallicity, the reddening and the extinction law were all choices. A cluster’s age is a model’s reading of its diagram, and should be quoted with the model.',
  'gd.pop-age.decided.no':
    'Think about what went into the number: a model of stellar evolution, a metallicity you chose, and a reddening either fitted or taken from a map.',
  'gd.pop-age.distance-spread.title': 'How far, and how sure?',
  'gd.pop-age.distance-spread.text':
    'Each of your comparisons also gave a distance in parsecs, listed in its result. How many parsecs separate the farthest from the nearest?',
  'gd.pop-age.distance-spread.ok':
    '{value} pc, from the same stars. Cantat-Gaudin et al.’s 2587 pc uses Gaia’s parallaxes as well as its photometry, and a parallax does not depend on the metallicity assumed.',
  'gd.pop-age.distance-spread.no':
    'The distances are among the quantities in each comparison’s result: subtract the nearest from the farthest.',
  'gd.pop-age.cluster-open.title': 'Fit the cluster',
  'gd.pop-age.cluster-open.text':
    'Your comparisons moved by eye along one choice at a time. The cluster fit does it for you, at a metallicity and a reddening you state: with the members open, open “Cluster: fit an age and a distance” under the diagram and fit.',
  'gd.pop-age.cluster-open.ok': 'The members are open in the cluster fit.',
  'gd.pop-age.cluster-fixed.title': 'What the fit does not fit',
  'gd.pop-age.cluster-fixed.text':
    'The fit gives an age and a distance modulus with an interval for each. Which of these does it take from you instead of fitting?',
  'gd.pop-age.cluster-fixed.opt.age': 'The age',
  'gd.pop-age.cluster-fixed.opt.distance': 'The distance modulus',
  'gd.pop-age.cluster-fixed.opt.metallicity':
    'The metallicity (and the reddening)',
  'gd.pop-age.cluster-fixed.ok':
    'The metallicity and the reddening are stated assumptions, listed with the result. Change the metallicity and the fit gives another age and distance; the record carries what was assumed.',
  'gd.pop-age.cluster-fixed.no':
    'The panel’s list of assumptions says which numbers are yours.',
  'gd.pop-age.cluster-degeneracy.title': 'The valley',
  'gd.pop-age.cluster-degeneracy.text':
    'Look at the map of the statistic against age and distance modulus, and at the valley of best distance at each age. Along the valley, how do age and distance change together?',
  'gd.pop-age.cluster-degeneracy.opt.nearer-older': 'Older goes with nearer',
  'gd.pop-age.cluster-degeneracy.opt.nearer-younger':
    'Younger goes with nearer',
  'gd.pop-age.cluster-degeneracy.opt.independent': 'They are independent',
  'gd.pop-age.cluster-degeneracy.ok':
    'An older cluster with a nearer distance, or a younger one farther: the turnoff’s brightness and the main sequence’s height both move, and the stars constrain the combination better than either. The correlation printed beside the intervals is negative.',
  'gd.pop-age.cluster-degeneracy.no':
    'Follow the valley across the map: as age rises, which way does the best distance modulus go?',
  'gd.pop-age.cluster-interval.title': 'What the interval covers',
  'gd.pop-age.cluster-interval.text':
    'The age interval is a profile interval from the statistic, with the metallicity and the reddening held at your values. Does it include the uncertainty in the metallicity you assumed?',
  'gd.pop-age.cluster-interval.opt.includes':
    'Yes: the interval is the uncertainty',
  'gd.pop-age.cluster-interval.opt.excludes':
    'No: it is conditional on the assumptions',
  'gd.pop-age.cluster-interval.ok':
    'It is conditional on them. Moving the metallicity by 0.25 dex moves the age by far more than the interval is wide, so the interval is a statement about the noise in these stars given the model, not about the cluster’s age. Fitting the metallicity as well is a separate, gated step.',
  'gd.pop-age.cluster-interval.no':
    'Fit again at another metallicity and compare the shift of the best age with the interval’s width.',
  'gd.pop-age.wrap.title': 'What an isochrone can tell',
  'gd.pop-age.wrap.text':
    'An isochrone comparison turns a diagram into an age and a distance, but only through a model, a metallicity and a reddening, and those trade against one another: bluer by metallicity or bluer by less dust, older and nearer or younger and farther. The model is the lens; the stars are the data. The range you reported is what those choices alone were worth.\n\nLast: a star whose light changes, and a distance from that.',

  // --- 5. A star that varies ------------------------------------------------------------

  'gd.pop-variable.title': '5. A star that varies',
  'gd.pop-variable.summary':
    'An RR Lyrae star’s period and light curve, its distance as a standard candle, and a period search fooled by a transit.',
  'gd.pop-variable.intro.title': 'A star that pulsates',
  'gd.pop-variable.intro.text':
    'Some stars swell and shrink, and brighten and fade with it, as regularly as a clock. RR Lyrae stars are old stars on the horizontal branch, which pulsate in less than a day; because they all have nearly the same luminosity, a measured one gives a distance. The A star of the first investigation, “What a spectrum says”, most probably belongs to the horizontal branch too: start there if you have not yet.\n\nYou will measure SU Draconis’s period in 26 days of TESS’s light, describe the shape of its light curve, and find its distance.',
  'gd.pop-variable.predict.title': 'Predict: how fast?',
  'gd.pop-variable.predict.text':
    'How long will SU Draconis take to go from its brightest to its brightest again?',
  'gd.pop-variable.predict.opt.hours': 'Hours',
  'gd.pop-variable.predict.opt.days': 'Several days',
  'gd.pop-variable.predict.opt.months': 'Months',
  'gd.pop-variable.open.title': 'Open SU Draconis’s light curve',
  'gd.pop-variable.open.text':
    'Open SU Draconis’s TESS light curve, from sector 15 in 2019. It comes from the catalog, and is installed in your browser the first time.',
  'gd.pop-variable.open.ok':
    'Open. Its flux is relative: divided by its median, as its details say.',
  'gd.pop-variable.period.title': 'Search for the period',
  'gd.pop-variable.period.text':
    'In the measurement panel, choose “Period search (Lomb-Scargle)”, keep its range and measure. It fits a sinusoid at each of many trial periods and reports the one that fits best.',
  'gd.pop-variable.period.ok': 'A period of {value} days.',
  'gd.pop-variable.period-value.title': 'The period',
  'gd.pop-variable.period-value.text': 'What period did it find, in days?',
  'gd.pop-variable.period-value.ok':
    '{value} days, about 16 hours. Monson et al. (2017) give 0.66042 days from years of observations.',
  'gd.pop-variable.period-value.no':
    'The period is the first quantity in the search’s result.',
  'gd.pop-variable.fold.title': 'Fold it',
  'gd.pop-variable.fold.text':
    'Fold the light curve on that period: the search’s result has a button, “Fold at this period”. Every cycle is laid over the first.',
  'gd.pop-variable.fold.ok':
    'Folded at {value} days: every cycle lies on the first.',
  'gd.pop-variable.amplitude.title': 'How much does it change?',
  'gd.pop-variable.amplitude.text':
    'What amplitude did the search’s sinusoid have, as a fraction of the mean flux?',
  'gd.pop-variable.amplitude.ok':
    '{value}, the amplitude of the sinusoid that fits best.',
  'gd.pop-variable.amplitude.no':
    'The amplitude is among the quantities in the search’s result.',
  'gd.pop-variable.describe-flux.title': 'Describe its brightness',
  'gd.pop-variable.describe-flux.text':
    'Before you say what shape the light curve has, describe it with numbers. In the measurement panel, choose “Describe a column: count, median, mean, spread” and describe the column flux, the star’s brightness relative to its median.',
  'gd.pop-variable.describe-flux.ok':
    'Described. The next step sets your readout beside the folded light curve.',
  'gd.pop-variable.rise-fall.title': 'Describe its shape',
  'gd.pop-variable.rise-fall.text':
    'The panel gives your readout: the faintest and brightest points, the median and the mean. Now look at the folded light curve and follow one cycle. Does it take about as long to go from faintest to brightest as from brightest to faintest, or is one climb much quicker than the other?',
  'gd.pop-variable.rise-fall.opt.equal': 'About as long each way, like a sine',
  'gd.pop-variable.rise-fall.opt.fast-rise':
    'Faint to bright is much quicker than bright to faint',
  'gd.pop-variable.rise-fall.opt.fast-fall':
    'Bright to faint is much quicker than faint to bright',
  'gd.pop-variable.rise-fall.ok':
    'A fast rise and a slow decline: a sawtooth, not a sine. Your readout shows it too: the brightest points are far above the median and the faintest only a little below it, which a sine, symmetric about its middle, would not give.',
  'gd.pop-variable.rise-fall.no':
    'Trace the folded curve from its faintest point to its brightest and back: which climb is steeper? Your readout also says something: a sine’s median lies halfway between its extremes.',
  'gd.pop-variable.shape.title': 'Not a sine',
  'gd.pop-variable.shape.text':
    'You have described the shape. The panel now sets half of the folded light curve’s range beside the sinusoid’s amplitude. Why is the sinusoid’s smaller?',
  'gd.pop-variable.shape.opt.sine':
    'The light curve is a sine, and the noise makes its range larger',
  'gd.pop-variable.shape.opt.sawtooth':
    'The light curve is not a sine: a sharp peak a sine cannot reach',
  'gd.pop-variable.shape.ok':
    'Not a sine. A single sinusoid fitted to a sawtooth misses its peak; the rest of the shape is in its harmonics, at half the period, a third and so on. The period is right; the amplitude is only the sinusoid’s.',
  'gd.pop-variable.shape.no':
    'Look at the folded curve: does it rise and fall alike?',
  'gd.pop-variable.candle.title': 'A standard candle',
  'gd.pop-variable.candle.text':
    'This step is a calculation, not a measurement: it uses constants adopted from the literature, which the panel names. The light curve told you the kind of star: a period of about 0.66 days and a sawtooth of this size say SU Dra is an RR Lyrae star pulsating in its fundamental mode, and such stars have nearly the same absolute magnitude, which depends a little on their metallicity. The panel gives the adopted values.\n\nWith M_V from the relation, the distance is 10^((V − A_V − M_V)/5 + 1) parsecs. What is it?',
  'gd.pop-variable.candle.ok':
    '{value} pc. The light curve gave the kind of star; the kind gave its luminosity, and that, with its brightness, gave the distance.',
  'gd.pop-variable.candle.no':
    'Work it out from the panel: first M_V from the relation, then the distance from V, A_V and M_V.',
  'gd.pop-variable.parallax.title': 'Against a parallax',
  'gd.pop-variable.parallax.text':
    'The Hubble Space Telescope measured SU Dra’s parallax, the tiny shift of its position as the Earth goes round the Sun. The panel gives the distance it implies. Do the two distances agree, within two of the parallax’s standard errors?',
  'gd.pop-variable.parallax.opt.agree': 'They agree',
  'gd.pop-variable.parallax.opt.disagree': 'They disagree',
  'gd.pop-variable.parallax.ok':
    'They agree. But not independently: SU Dra’s parallax was one of the five that set the relation’s zero point, so this agreement tests the arithmetic more than the candle. A fair test uses a star that played no part in the calibration.',
  'gd.pop-variable.parallax.no':
    'Compare the candle’s distance with the parallax’s range in the panel.',
  'gd.pop-variable.dust.title': 'Behind more dust',
  'gd.pop-variable.dust.text':
    'Another calculation on the same adopted constants. SU Dra lies far from the Galaxy’s plane, behind little dust. Suppose it lay behind 0.3 magnitudes more extinction in V than the table gives, and looked as bright as it does. What distance would the candle give, counting that dust?',
  'gd.pop-variable.dust.ok':
    '{value} pc, about an eighth nearer. Leave that dust out and the star is placed too far by the same factor: a standard candle is only as good as the extinction taken off it.',
  'gd.pop-variable.dust.no':
    'Use the same formula with A_V increased by 0.3: 10^((V − A_V − 0.3 − M_V)/5 + 1).',
  'gd.pop-variable.transit.title': 'A period search fooled',
  'gd.pop-variable.transit.text':
    'The same search on another star: open HD 209458’s TESS light curve, whose planet transits every 3.52 days, and run the period search with its default range.',
  'gd.pop-variable.transit.ok': 'It found {value} days.',
  'gd.pop-variable.harmonic.title': 'Why that period?',
  'gd.pop-variable.harmonic.text':
    'The panel sets the planet’s orbital period beside the one found. Their ratio is close to a whole number. Why?',
  'gd.pop-variable.harmonic.opt.two': 'There are two planets',
  'gd.pop-variable.harmonic.opt.harmonic':
    'A brief dip is not a sine: the search locked on a harmonic',
  'gd.pop-variable.harmonic.opt.noise': 'Noise, by chance',
  'gd.pop-variable.harmonic.ok':
    'A harmonic. A transit is a short dip once an orbit, and no single sinusoid fits it; its power is spread over the harmonics, and this one won. The box search of the exoplanet investigations looks for a dip instead, and finds the orbit. A method’s answer is only as good as its model of the signal.',
  'gd.pop-variable.harmonic.no':
    'The ratio is nearly exactly 2, and HD 209458 has one known transiting planet. What does fitting a sine to a brief dip do?',
  'gd.pop-variable.wrap.title': 'Time as a measurement',
  'gd.pop-variable.wrap.text':
    'A light curve’s period and shape say what kind of star it is, and the kind can say how luminous it is: a distance from a clock. Its limits are the calibration’s, the extinction’s and the method’s: a sinusoid finds SU Dra’s period and misses a transit’s.\n\nThat is the end of the suite. The notebook holds your answers and the measurements behind them.',
};
