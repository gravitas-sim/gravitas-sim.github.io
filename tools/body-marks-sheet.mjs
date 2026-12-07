#!/usr/bin/env node
// =============================================================================
// The marks of a comet, an asteroid and a piece of debris at the marker floor,
// three ways, magnified
// -----------------------------------------------------------------------------
// Development only.
//
//   node tools/body-marks-sheet.mjs --out shots/marks
//
// Writes marks-a.png, marks-b.png and marks-c.png, each a row of four marks (a
// cold comet, a warm comet whose tail is too short to draw, an asteroid and a
// piece of debris) at 2.75 px of radius at pixel ratio 1 above the same at
// ratio 2, enlarged twelve times with no smoothing. Set A is the drawing the
// application makes (js/bodyDraw.js, the real drawers); B and C are the two
// alternatives, drawn here with the same canvas calls and the same colours, so
// the three can be compared by eye. Nothing here is imported by the application.
// =============================================================================

import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { serveStatic } from './static-server.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const out = resolve(args[args.indexOf('--out') + 1] || 'shots/marks');

await mkdir(out, { recursive: true });
const server = await serveStatic({ root: ROOT, port: 0 });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 900, height: 400 } });
await page.goto(`http://localhost:${server.address().port}/`, {
  waitUntil: 'load',
});
await page.evaluate(() => {
  try {
    localStorage.setItem('gravitas_welcome_seen_v1', '1');
  } catch {
    /* not required */
  }
});
await page.reload({ waitUntil: 'load' });
await page.waitForFunction(() => window.splashScreenEnded === true, {
  timeout: 30000,
});

const sheets = await page.evaluate(async () => {
  const physics = await import('/js/physics.js');
  const eng = await import('/js/engine/state.js');
  const draw = await import('/js/bodyDraw.js');
  const ui = await import('/js/ui.js');
  const { auToSim } = await import('/js/constants.js');
  const ZOOM = 0.25;
  const FLOOR = 2.75;
  const CELL = 40;
  const MAG = 12;
  ui.state.zoom = ZOOM;

  // A star at the origin, so a comet can be warm, and no black hole to tint debris.
  eng.setBodyList('bh_list', []);
  const sun = new physics.StarObject({ x: 0, y: 0 }, { x: 0, y: 0 }, 1);
  sun.alive = true;
  eng.setBodyList('stars', [sun]);
  eng.setLiveBodyCount(1);
  ui.state.frame_count = (ui.state.frame_count || 0) + 1;

  const make = (Cls, pos, ...a) => {
    const o = new Cls(pos, { x: 0, y: 1 }, ...a);
    o.alive = true;
    return o;
  };
  // far from the star: cold
  const cold = make(physics.Comet, { x: auToSim(8), y: 0 }, 0.05);
  // warm but short at this zoom
  let warm = null;
  for (let au = 2.5; au < 3.5 && !warm; au += 0.005) {
    const c = make(physics.Comet, { x: auToSim(au), y: 0 }, 0.05);
    c.tailLength = 20;
    const s = draw.cometState(c);
    if (s.activity > 0 && !s.shown) warm = c;
  }
  const rock = make(physics.Asteroid, { x: auToSim(8), y: 0 }, 1);
  const grit = make(physics.Debris, { x: auToSim(8), y: 0 }, 1);

  // Alternatives, in screen pixels with the cell's centre as the origin.
  const R = FLOOR;
  const disc = (g, r, fill) => {
    g.fillStyle = fill;
    g.beginPath();
    g.arc(0, 0, r, 0, 2 * Math.PI);
    g.fill();
  };
  const poly = (g, pts, fill) => {
    g.fillStyle = fill;
    g.beginPath();
    pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
    g.closePath();
    g.fill();
  };
  const dots = (g, pts, r, fill) => {
    g.fillStyle = fill;
    g.beginPath();
    for (const [x, y] of pts) {
      g.moveTo(x + r, y);
      g.arc(x, y, r, 0, 2 * Math.PI);
    }
    g.fill();
  };
  const GREY = '#c8c8c8';
  const BROWN = '#8B4513';
  const PALE = '#f4f4ef';
  const ICE = 'rgba(190,235,255,0.85)';
  const B = {
    cold: g => disc(g, R, '#cfd3d8'),
    warm: g => {
      // a ring: the coma, drawn as an outline
      disc(g, R, PALE);
      g.strokeStyle = ICE;
      g.lineWidth = 1;
      g.beginPath();
      g.arc(0, 0, R + 2, 0, 2 * Math.PI);
      g.stroke();
    },
    rock: g =>
      poly(
        g,
        [
          [0, -R * 1.35],
          [R * 1.35, 0],
          [0, R * 1.35],
          [-R * 1.35, 0],
        ],
        BROWN
      ),
    grit: g =>
      dots(
        g,
        [
          [-R * 0.9, 0],
          [0, 0],
          [R * 0.9, 0],
        ],
        R * 0.4,
        GREY
      ),
  };
  const C = {
    cold: g => disc(g, R, '#cfd3d8'),
    warm: g => {
      // a wedge tail away from the star, longer than the stroke
      disc(g, R, PALE);
      const grad = g.createLinearGradient(0, 0, R * 4.5, 0);
      grad.addColorStop(0, 'rgba(190,235,255,0.9)');
      grad.addColorStop(1, 'rgba(190,235,255,0)');
      g.fillStyle = grad;
      g.beginPath();
      g.moveTo(0, -R * 0.7);
      g.lineTo(R * 4.5, 0);
      g.lineTo(0, R * 0.7);
      g.closePath();
      g.fill();
    },
    rock: g =>
      poly(
        g,
        [
          [0, -R * 1.45],
          [R * 1.3, R * 0.9],
          [-R * 1.3, R * 0.9],
        ],
        BROWN
      ),
    grit: g =>
      dots(
        g,
        [
          [-R * 0.8, -R * 0.8],
          [R * 0.8, -R * 0.8],
          [0, 0],
          [-R * 0.8, R * 0.8],
          [R * 0.8, R * 0.8],
        ],
        R * 0.32,
        GREY
      ),
  };

  const sheetFor = ratio => {
    const c = document.createElement('canvas');
    c.width = c.height = CELL * ratio;
    return c;
  };
  const build = fns => {
    const sheet = document.createElement('canvas');
    sheet.width = 4 * CELL * MAG;
    sheet.height = 2 * CELL * MAG;
    const sg = sheet.getContext('2d');
    sg.imageSmoothingEnabled = false;
    sg.fillStyle = '#05060d';
    sg.fillRect(0, 0, sheet.width, sheet.height);
    [1, 2].forEach((ratio, row) => {
      ['cold', 'warm', 'rock', 'grit'].forEach((k, col) => {
        const c = sheetFor(ratio);
        const g = c.getContext('2d');
        g.fillStyle = '#05060d';
        g.fillRect(0, 0, c.width, c.height);
        g.setTransform(ratio, 0, 0, ratio, 0, 0);
        if (fns === 'app') {
          const o = { cold, warm, rock, grit }[k];
          g.setTransform(
            ZOOM * ratio,
            0,
            0,
            ZOOM * ratio,
            (CELL / 2) * ratio - o.pos.x * ZOOM * ratio,
            (CELL / 2) * ratio
          );
          o.draw(g);
        } else {
          g.translate(CELL / 2, CELL / 2);
          fns[k](g);
        }
        sg.drawImage(
          c,
          0,
          0,
          c.width,
          c.height,
          col * CELL * MAG,
          row * CELL * MAG,
          CELL * MAG,
          CELL * MAG
        );
      });
    });
    return sheet.toDataURL('image/png');
  };
  return { a: build('app'), b: build(B), c: build(C) };
});

for (const [k, url] of Object.entries(sheets))
  await writeFile(
    join(out, `marks-${k}.png`),
    Buffer.from(url.split(',')[1], 'base64')
  );
console.log(`wrote marks-a.png, marks-b.png and marks-c.png in ${out}`);
await browser.close();
server.close();
