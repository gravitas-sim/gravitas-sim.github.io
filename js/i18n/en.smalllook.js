// What the Appearance rows of a comet and an asteroid, and the canvas
// description's lines on debris and effect particles, say in English: what is
// modeled and what is illustration. Fetched on demand (loadSmallLook in
// js/smallLook.js), so no visitor pays for them at start-up.
export const EN_SMALLLOOK = {
  'inspector.small.comet':
    'Coma and tails are modeled from sunlight: they appear when the flux received at the dominant star passes one ninth of the flux Earth receives, and reach full brightness at Earth’s flux. The ion tail points away from the star; the dust tail curves with the comet’s velocity (modeled).',
  'inspector.small.cometNoStar':
    'At this moment: no star warms it, so there is no coma or tail.',
  'inspector.small.cometCold':
    'At this moment: {au} AU from {star}, {flux} times Earth’s flux, below the onset: no coma or tail.',
  'inspector.small.cometTail':
    'At this moment: {au} AU from {star}, {flux} times Earth’s flux, activity {activity}: a tail about {px} px long on screen is drawn.',
  'inspector.small.cometShort':
    'At this moment: {au} AU from {star}, {flux} times Earth’s flux, activity {activity}: warm, but at this zoom the tail would be under {min} px on screen, so a short stroke away from the star is drawn instead.',
  'inspector.small.tailLength':
    'Tail length is illustration: a stored random length, capped at {cap} px on screen and never under {floor} nucleus radii. A tail is drawn when its length on screen is at least {min} px.',
  'inspector.small.asteroid':
    'Asteroid shape is illustration: a seeded outline when zoomed in and a five-edged mark at system scale. No shape here is measured.',
  'inspector.small.debris':
    'Debris size is modeled from mass: the drawn radius grows with the cube root of the number of fragments, a drawing rule only; the model and collision radius stay one fragment’s. A cluster of specks marks debris at system scale: illustration.',
  'inspector.small.bursts':
    '{n} burst particles are effects, not bodies. Their colors are illustration.',
  'inspector.small.tracers':
    '{n} disc tracers: their color follows temperature and the Doppler factor (modeled).',
};
