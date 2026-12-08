/**
 * Lap timing for the latched stopwatch, kept out of the start-up download: it
 * is fetched the first time a body is latched (js/instruments.js).
 * It imports nothing, so the bundler gives it a chunk of its own.
 */

/** The swing in distance, as a fraction of it, that makes a periapsis. */
const PROMINENCE = 0.005;
/** The range of distance over one revolution, as a fraction of its mean, below which an orbit has no clear periapsis. */
const CLEAR_RANGE = 0.02;

/**
 * Only periapsis passages can be timed from a distance, so this commits the
 * latch to them.
 *
 * @param {object} w - The stopwatch
 * @param {number} radius - Distance from the primary now
 * @returns {boolean} True on the frame a passage was confirmed
 */
export function feedRadius(w, radius) {
  if (w.latchMode !== 'periapsis' || !Number.isFinite(radius)) return false;
  w.latchBasis = 'periapsis';
  const at = swingStep(w, radius, w.now);
  return at === null ? false : periapsisAt(w, at);
}

/**
 * Feed the latch where the body is about its primary.
 *
 * A periapsis is the lowest point of a swing in the distance that is at least
 * PROMINENCE of the distance each way: a wobble smaller than that is not a
 * periapsis, whatever its three nearest samples look like. An orbit that
 * swings less than CLEAR_RANGE over its first revolution has no periapsis
 * worth the name (Mars's nearly circular orbit moves 0.16 percent), so it is
 * timed once around instead: the lap is the time for the body to sweep a full
 * turn about the primary, from where the latch began, wherever the orbit lies.
 * A passage or a turn is placed between frames, not on the frame after it.
 *
 * @param {object} w - The stopwatch
 * @param {number} dx - The body's x relative to its primary
 * @param {number} dy - The body's y relative to its primary
 * @returns {boolean} True on the frame a lap boundary was found
 */
export function feedPosition(w, dx, dy) {
  if (w.latchMode !== 'periapsis') return false;
  const r = Math.hypot(dx, dy);
  if (!Number.isFinite(r) || !(r > 0)) return false;
  const th = Math.atan2(dy, dx);
  const t = w.now;
  let fired = false;
  const t0 = w._turn;
  if (!t0) {
    w._turn = {
      startNow: t,
      angle: 0,
      theta: th,
      prevAbs: 0,
      prevNow: t,
      turns: 1,
      lo: r,
      hi: r,
    };
  } else {
    let d = th - t0.theta;
    if (d > Math.PI) d -= 2 * Math.PI;
    else if (d <= -Math.PI) d += 2 * Math.PI;
    t0.angle += d;
    t0.theta = th;
    t0.lo = Math.min(t0.lo, r);
    t0.hi = Math.max(t0.hi, r);
  }
  const at = swingStep(w, r, t);
  if (at !== null) w._events.push(at);

  const turn = w._turn;
  const abs = Math.abs(turn.angle);
  if (w.latchBasis === null && abs >= 2 * Math.PI) {
    const range = (turn.hi - turn.lo) / ((turn.hi + turn.lo) / 2);
    w.latchBasis = range >= CLEAR_RANGE ? 'periapsis' : 'angle';
    if (w.latchBasis === 'periapsis') {
      for (const e of w._events) fired = periapsisAt(w, e) || fired;
      w._events = [];
    }
  } else if (w.latchBasis === 'periapsis' && at !== null) {
    fired = periapsisAt(w, at);
    w._events = [];
  }
  if (w.latchBasis === 'angle') {
    while (abs >= turn.turns * 2 * Math.PI) {
      const span = abs - turn.prevAbs;
      const frac =
        span > 0 ? (turn.turns * 2 * Math.PI - turn.prevAbs) / span : 1;
      const tc = turn.prevNow + frac * (t - turn.prevNow);
      if (!w._latchArmed) {
        w._latchArmed = true;
        w.markedAt = turn.startNow;
      }
      const lap = tc - w.markedAt;
      if (lap > 0) {
        w.laps.unshift(lap);
        w.laps.length = Math.min(w.laps.length, 5);
      }
      w.markedAt = tc;
      w.stoppedAt = null;
      w.running = true;
      turn.turns += 1;
      fired = true;
    }
  }
  turn.prevAbs = abs;
  turn.prevNow = t;
  return fired;
}

/**
 * One step of the swing detector: the time of a periapsis that has just been
 * confirmed, or null. A confirmed minimum has a fall of at least the
 * prominence behind it and a rise of at least the prominence after it.
 *
 * @param {object} w - The stopwatch
 * @param {number} r - Distance now
 * @param {number} t - Clock now
 * @returns {?number} The clock at the lowest sample of a confirmed swing
 */
function swingStep(w, r, t) {
  const h = PROMINENCE * r;
  let s = w._swing;
  if (!s) {
    w._swing = { dir: 0, lo: { r, t }, hi: { r, t } };
    return null;
  }
  if (s.dir === 0) {
    if (r < s.lo.r) s.lo = { r, t };
    if (r > s.hi.r) s.hi = { r, t };
    if (r - s.lo.r >= h) {
      s.dir = 1;
      s.ext = { r, t };
    } else if (s.hi.r - r >= h) {
      s.dir = -1;
      s.ext = { r, t };
    }
    return null;
  }
  if (s.dir === 1) {
    if (r > s.ext.r) s.ext = { r, t };
    else if (s.ext.r - r >= h) {
      s.dir = -1;
      s.ext = { r, t };
    }
    return null;
  }
  if (r < s.ext.r) s.ext = { r, t };
  else if (r - s.ext.r >= h) {
    const at = s.ext.t;
    s.dir = 1;
    s.ext = { r, t };
    return at;
  }
  return null;
}

/**
 * A periapsis was confirmed at clock time `at`: the first starts the
 * interval and each one after it closes the previous interval and opens the
 * next, so the reading is the time from one periapsis to the next.
 *
 * @param {object} w - The stopwatch
 * @param {number} at - When the lowest sample was taken
 * @returns {boolean} True
 */
function periapsisAt(w, at) {
  if (!w._latchArmed) {
    w._latchArmed = true;
    w.markedAt = at;
    w.stoppedAt = null;
    w.running = true;
    return true;
  }
  const lap = at - w.markedAt;
  if (lap > 0) {
    w.laps.unshift(lap);
    w.laps.length = Math.min(w.laps.length, 5);
  }
  w.markedAt = at;
  w.stoppedAt = null;
  return true;
}
