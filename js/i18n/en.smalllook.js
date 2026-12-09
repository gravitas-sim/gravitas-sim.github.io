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
  'inspector.small.cometPlain':
    'At this moment: {au} AU from {star}, {flux} times Earth’s flux, activity {activity}: warm, but at this zoom the nucleus is under {min} px in radius on screen, so the low tier draws a plain dot with no coma or tail.',
  'inspector.small.tailLengthLow':
    'Tail length is illustration: a stored random length, capped at {cap} px on screen and never under {floor} nucleus radii. At the low tier a tail is drawn whenever the comet is warm and its nucleus is at least {min} px in radius on screen.',
  'inspector.small.asteroidLow':
    'Asteroid shape is illustration: at the low tier every asteroid is drawn as a plain round dot. No shape here is measured.',
  'inspector.small.debrisLow':
    'At the low tier debris is drawn as one plain dot the size of one fragment, whatever the number of fragments it holds: the drawing does not show its mass. The model and collision radius are one fragment’s.',
  'inspector.small.bursts':
    '{n} burst particles are effects, not bodies. Their colors are illustration.',
  'inspector.small.tracers':
    '{n} disc tracers: their color follows temperature and the Doppler factor (modeled).',
};
