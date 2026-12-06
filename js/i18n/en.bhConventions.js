// What each part of a black hole picture is: modeled, drawn to a stated scale,
// or illustration. In English. Registered by js/blackHole/conventions.js, which
// loads with the black-hole renderer and not at start-up.
export const EN_BHCONVENTIONS = {
  'bhConv.title': 'What is modeled in this picture',
  'bhConv.intro':
    'Each part of this picture is one of three things: modeled (the simulation computes it), drawn to a stated scale, or illustration.',
  'bhConv.status.scale': 'drawn to a stated scale',
  'bhConv.status.modeled': 'modeled',
  'bhConv.status.illustration': 'illustration',
  'bhConv.tag.scaleCompressed': 'compressed scale',
  'bhConv.tag.scaleTrue': 'to scale',
  'bhConv.tag.modeled': 'modeled shape',
  'bhConv.tag.illustration': 'illustration',
  'bhConv.row.horizon.label': 'Horizon size',
  'bhConv.row.horizon.text':
    'Drawn at the model radius the simulation runs on, {base} x (M / 1 solar mass)^0.3 world units, not at 2GM/c^2. The drawn size is compressed so the hole can be seen beside a planet. The Schwarzschild radius in the table above is computed from the mass.',
  'bhConv.row.disk.label': 'Disk size',
  'bhConv.row.disk.compressed':
    'On screen: compressed disk. It is drawn from {inner} to {outer} drawn radii, a ratio of {ratio}. The physical inner edge of a disk around a non-rotating hole is {isco} Schwarzschild radii and the outer-to-inner ratio the model quotes is {model}, so this drawing is compressed.',
  'bhConv.row.disk.toScale':
    'On screen: to-scale disk. Its inner edge is at {inner} horizon radii, the innermost stable orbit of a non-rotating hole, and its outer edge at {outer}. It is a drawing of that orbit, not a calculation of this scene’s matter.',
  'bhConv.row.disk.tooSmall':
    'On screen: compressed disk. A to-scale disk is shown only where the drawn horizon is at least {px} px across its radius, and this one is smaller. The disk is drawn from {inner} to {outer} drawn radii, which is compressed.',
  'bhConv.row.brightSide.label': 'Bright side',
  'bhConv.row.brightSide.text':
    'A bounded Doppler weight. Its shape, the line-of-sight part of circular flow, is modeled; its size is a display constant ({low} to {high} times), not a measured Doppler factor.',
  'bhConv.row.look.label': 'Colors, tilt, spin direction and jets',
  'bhConv.row.look.text':
    'Drawing choices. They are not computed from the mass, and none of them can move a body.',
  'bhConv.row.displacement.label': 'Stars behind the hole',
  'bhConv.row.displacement.text':
    'The background stars are pushed aside around each black hole, neutron star and white dwarf, in a disc of fixed size on screen (at least {floor} px for a black hole) and fixed strength. It is a drawing effect, not a computed deflection of light.',
  'bhConv.row.flow.label': 'Flow in the disk',
  'bhConv.row.flow.text':
    'Keplerian in shape, faster inside, and run on simulated time, so pausing freezes it. The speed is not a measured orbital speed.',
  'bhConv.row.tint.label': 'Color shift on nearby bodies',
  'bhConv.row.tint.text':
    'Bodies shift color within {reach} model radii of a hole for emphasis, not temperature: no heating and no redshift is computed. The shift is full at the center and fades steadily to none at {reach} radii. It does not change the motion, and the setting Color shift near black holes turns it off.',
  'bhConv.row.notShown.label': 'Not shown',
  'bhConv.row.notShown.text':
    'Gravitational lensing, redshift and time dilation are not drawn or computed. Nothing relativistic is added to the picture.',
  'bhConv.caption.notShown': 'No lensing, redshift or time dilation is shown',
  'bhConv.lowTier':
    'Low quality tier: the star displacement around compact objects and the wave overlay are off, and the black hole disk is drawn plainly, to keep the frame rate',
  'bhConv.summary.short':
    'Black holes here are drawn with conventions: the horizon and disk are compressed in size, the bright side is a bounded model, and colors, jets and the star displacement are illustration. Nothing relativistic is shown. Select a black hole for the full list',
  'bhConv.summary.row': '{label} ({status}): {text}',
};
