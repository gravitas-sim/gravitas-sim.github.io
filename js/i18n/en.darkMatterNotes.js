// The dark matter panels' notes, in English. Fixed text translates by key.
export const EN_DARKMATTERNOTES = {
  'dmW.noteShapes':
    'The same total mass in every case, arranged differently. The picture on the left is where the mass is; the plot on the right is the orbital speed it produces. Only one of these four shapes gives a flat curve.',
  'dmW.noteSolarSystem':
    'Everything in the middle. This is the Sun and its planets, and it is the case where adding up the light gives the right answer.',
  'dmW.noteUniformBall':
    'Speed rises inside the ball and falls outside it. The peak is exactly where the mass runs out, which is a useful thing to know how to read.',
  'dmW.noteFlatShape':
    'Flat. The only way to get this shape is for the enclosed mass to keep growing all the way out, long after the light has stopped.',
  'dmW.noteSpeedAndMass':
    'Top: orbital speed against radius. Bottom: the mass that must lie inside that radius, which is the same measurement rearranged — M(&lt;r) = v²·r/G. Drag the radius marker and watch both.',
  'dmW.noteDragOut':
    'Now drag it out. The speed does not change, so the enclosed mass has to keep climbing — in direct proportion to the radius.',
  'dmW.noteDiscAlone':
    'The disc alone, at the mass its light implies. It fits the inner curve and then falls away from the data. Try pushing the disc mass up to close the gap.',
  'dmW.noteHeaviestDisc':
    'The heaviest disc that could be argued for, and still no good: now the inner points are far too fast and the outer ones are still too slow. No single disc mass fits both ends. That is the whole result.',
  'dmW.noteSpreadDisc':
    'Spreading the same stars further out flattens the disc curve a little, but not nearly enough, and now the inner curve is wrong too. The shape of the shortfall does not look like a disc.',
  'dmW.noteDiscAndHalo':
    'Disc plus halo. The disc carries the inner curve, the halo carries the outer curve, and between them they fit. There is no version of this without the halo.',
  'dmW.noteFitTarget':
    'The pink points with error bars are a rotation curve built from the published parameters of NGC 3198, with a fixed scatter added so the fit has a right answer. Your job is to reproduce them. The disc is what you can see; the halo is what you cannot. Try the disc on its own first.',
  'dmW.noteCircularStar':
    'A star launched on a circular orbit at the speed a real galaxy gives it. The dashed ring is where it started. Switch the halo off while it runs.',
  'dmW.noteNoHaloStar':
    'Same star, same speed, no halo. It is moving far too fast for the mass it can see, so it leaves. This is what a real galaxy would do if the light told the whole story.',
  'dmW.noteClusterVirial':
    'A cluster does not rotate, so there is no curve to plot. What there is instead is a spread of speeds, and the virial theorem turns a spread of speeds into a mass: M = (5/3)·R·⟨v²⟩/G.',
  'dmW.noteClusterSigmaSquared':
    'A spectrograph gives one velocity component out of three, so ⟨v²⟩ = 3σ². This is the measurement Zwicky made, and it needs about ten times more mass than the galaxies and gas can supply.',
  'dmW.noteClusterOnlySigmaSquared':
    'Using σ² alone throws away two of the three directions the galaxies are moving in, and the mass comes out three times too small. This is the commonest mistake in the calculation.',
  'dmW.noteClusterSigmaNotSquared':
    'Using σ rather than σ² is not an approximation, it is a different quantity with different units. The answer is out by a factor of a thousand and the discrepancy vanishes — which is how you know something went wrong.',
  'dmW.noteBudgetSource':
    'Planck 2018 for the split between dark energy, dark matter and ordinary matter; the stellar share of ordinary matter is the usual census figure. Step through the layers.',
  'dmW.noteBudgetLayer0':
    'Dark energy is most of it, and it is not mass at all: it is a property of space that makes the expansion speed up. Set it aside and look at the matter.',
  'dmW.noteBudgetLayer1':
    'Of the matter, five parts in six are dark. Everything ever seen through a telescope is the remaining sixth.',
  'dmW.noteBudgetLayer2':
    'And of that ordinary sixth, most is thin gas between the galaxies. Stars are a small fraction of it.',
  'dmW.noteBudgetLayer3':
    'Stars are about half a percent of the universe. The rotation curves you measured are one of the ways that was worked out.',
};
