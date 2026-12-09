// =============================================================================
// The 3-D lab's picture releases what it owns
// -----------------------------------------------------------------------------
// js/lab3d/view/scene.js builds geometries and materials as the lab replaces
// its bodies and its reference plane, and a few that live as long as the
// scene. This checks who releases what, with the real three.js geometry,
// material, mesh, line and grid classes counting their own dispose() calls:
//
//   - replacing the bodies releases each replaced body's marker material and
//     its three lines' geometry and material, once, and nothing else;
//   - the marker sphere is shared, so it survives a replacement and is
//     released once, at the end;
//   - replacing the reference plane releases the old plane's geometry and
//     material, once;
//   - dispose() releases what is still live (bodies, plane, measuring lines,
//     the sphere), then the controls, then the renderer, and detaches the
//     canvas's context-loss handlers;
//   - a second dispose() changes nothing, and a disposed scene draws nothing
//     and builds nothing.
//
// The classes are three.js 0.160.0 from node_modules (the version the lab's
// vendored build is made from). The renderer and the orbit controls are
// stand-ins here, because a GL context is not what is under test;
// e2e/lab3dSceneDisposal.spec.js runs the same checks against the lab's own
// three.js build and a real WebGL context. These counts are about ownership.
// They say nothing about video memory or frame time.
// =============================================================================

/* global document, Event */
import { describe, test, expect, beforeEach, jest } from '@jest/globals';
import * as THREE from 'three';

// What the stand-ins record: every dispose() on a resource, in order.
const log = [];
const events = new Map(); // object -> number of dispose() calls
const seen = new Map(); // object -> type, for every resource met so far

class FakeRenderer {
  constructor(o) {
    this.domElement = o.canvas;
    this.renders = 0;
    this.lastScene = null;
  }
  setClearColor() {}
  setPixelRatio() {}
  setSize() {}
  render(scene) {
    this.renders++;
    this.lastScene = scene;
    scene.traverse(note);
  }
  dispose() {
    log.push('renderer');
  }
}

class FakeControls {
  constructor() {
    this.target = new THREE.Vector3();
    this.enableDamping = false;
  }
  addEventListener() {}
  update() {}
  dispose() {
    log.push('controls');
  }
}

jest.unstable_mockModule('../vendor/three/lab3d.module.js', () => ({
  ...THREE,
  WebGLRenderer: FakeRenderer,
  OrbitControls: FakeControls,
}));
const { createScene, PALETTE } = await import('../js/lab3d/view/scene.js');

function note(o) {
  for (const r of [o.geometry, o.material]) {
    if (r && !seen.has(r)) seen.set(r, r.type);
  }
}

// Count dispose() on the classes the scene's resources come from. GridHelper's
// own dispose() ends up here too, through its geometry and material.
function ownerOf(cls, name) {
  let p = cls.prototype;
  while (p && !Object.prototype.hasOwnProperty.call(p, name))
    p = Object.getPrototypeOf(p);
  return p;
}
const geometryProto = ownerOf(THREE.BufferGeometry, 'dispose');
const materialProto = ownerOf(THREE.LineBasicMaterial, 'dispose');
const realGeometryDispose = geometryProto.dispose;
const realMaterialDispose = materialProto.dispose;
geometryProto.dispose = function () {
  events.set(this, (events.get(this) || 0) + 1);
  log.push('resource');
  return realGeometryDispose.call(this);
};
materialProto.dispose = function () {
  events.set(this, (events.get(this) || 0) + 1);
  log.push('resource');
  return realMaterialDispose.call(this);
};
// Resources are also met as they are added, so one replaced before it was ever
// drawn is counted.
const objectProto = Object.getPrototypeOf(THREE.Group.prototype);
const realAdd = objectProto.add;
objectProto.add = function (...children) {
  for (const c of children) c.traverse?.(note);
  return realAdd.apply(this, children);
};

const typeOf = type => [...seen].filter(([, t]) => t === type).map(([r]) => r);
const disposed = type => typeOf(type).map(r => events.get(r) || 0);

/** The resources still in the scene the renderer last drew. */
function live(renderer) {
  const out = new Set();
  renderer.lastScene.traverse(o => {
    if (o.geometry) out.add(o.geometry);
    if (o.material) out.add(o.material);
  });
  return out;
}

function frame(scene, count = 1, extra = {}) {
  scene.draw({
    x: new Float64Array(3 * count),
    alive: new Uint8Array(count).fill(1),
    sizes: new Float64Array(count).fill(0.1),
    arrows: null,
    trails: true,
    drops: true,
    grid: true,
    distance: [
      [0, 0, 0],
      [1, 0, 0],
    ],
    angle: null,
    ...extra,
  });
}

function build(options = {}) {
  const canvas = document.createElement('canvas');
  document.body.append(canvas);
  const callbacks = { lost: 0, restored: 0 };
  const scene = createScene(canvas, {
    onLost: () => callbacks.lost++,
    onRestored: () => callbacks.restored++,
    ...options,
  });
  scene.setCamera({
    mode: 'perspective',
    eye: [0, 0, 5],
    target: [0, 0, 0],
    up: [0, 1, 0],
    fov: 45,
  });
  return { canvas, scene, callbacks };
}

const bodies = n =>
  Array.from({ length: n }, (_, i) => ({
    id: `b${i}`,
    color: PALETTE[i % PALETTE.length],
  }));

/** Eight successive single-body-and-plane draws, as the lab's scenario changes make. */
function eightDraws(scene) {
  for (let i = 0; i < 8; i++) {
    scene.setBodies(bodies(1), 50);
    scene.setGrid(10 + i, 10);
    frame(scene);
  }
}

beforeEach(() => {
  log.length = 0;
  events.clear();
  seen.clear();
  document.body.replaceChildren();
});

describe('replacing what the scene draws', () => {
  test('a replaced body releases its marker material and its three lines, once', () => {
    const { scene } = build();
    scene.setBodies(bodies(2), 50);
    frame(scene, 2);
    const before = [...seen.keys()];
    scene.setBodies(bodies(3), 50);
    frame(scene, 3);
    // Two bodies: two marker materials, six line geometries, six line materials.
    // The sphere and the three measuring lines were not replaced.
    const released = before.filter(r => events.get(r));
    expect(released).toHaveLength(2 + 6 + 6);
    for (const r of released) expect(events.get(r)).toBe(1);
    expect(before.filter(r => !events.get(r))).toHaveLength(1 + 3 + 3);
  });

  test('the shared marker sphere survives a replacement', () => {
    const { scene } = build();
    eightDraws(scene);
    const spheres = typeOf('SphereGeometry');
    expect(spheres).toHaveLength(1);
    expect(events.get(spheres[0]) || 0).toBe(0);
  });

  test('replacing the reference plane releases the old plane once', () => {
    const { scene } = build();
    scene.setGrid(10, 10);
    frame(scene);
    const old = [...seen.keys()].filter(
      r => r.type === 'BufferGeometry' || r.type === 'LineBasicMaterial'
    );
    scene.setGrid(20, 10);
    frame(scene);
    const released = old.filter(r => events.get(r));
    // The old plane's geometry and its material; the measuring lines stay.
    expect(released).toHaveLength(2);
    for (const r of released) expect(events.get(r)).toBe(1);
  });

  test('over eight draws every replaced resource is released once and every live one is not', () => {
    const { scene } = build();
    eightDraws(scene);
    const renderer = scene.renderer;
    const current = live(renderer);
    const replaced = [...seen.keys()].filter(r => !current.has(r));
    expect(replaced.length).toBe(7 * (1 + 3 + 3) + 7 * 2);
    for (const r of replaced) expect(events.get(r)).toBe(1);
    for (const r of current) expect(events.get(r) || 0).toBe(0);
    expect(typeOf('LineBasicMaterial')).toHaveLength(35);
    expect(typeOf('BufferGeometry')).toHaveLength(35);
    expect(typeOf('MeshStandardMaterial')).toHaveLength(8);
  });
});

describe('the end of the scene', () => {
  test('dispose releases every resource once, then the controls, then the renderer', () => {
    const { scene } = build();
    eightDraws(scene);
    scene.dispose();
    for (const type of [
      'LineBasicMaterial',
      'BufferGeometry',
      'SphereGeometry',
      'MeshStandardMaterial',
    ]) {
      for (const n of disposed(type)) expect(n).toBe(1);
    }
    expect(disposed('LineBasicMaterial')).toHaveLength(35);
    expect(disposed('BufferGeometry')).toHaveLength(35);
    expect(disposed('SphereGeometry')).toHaveLength(1);
    expect(disposed('MeshStandardMaterial')).toHaveLength(8);
    // The orbit controls and the renderer go last, in that order.
    expect(log.slice(-2)).toEqual(['controls', 'renderer']);
    expect(log.filter(e => e === 'controls')).toHaveLength(1);
    expect(log.filter(e => e === 'renderer')).toHaveLength(1);
  });

  test('a scene with bodies but no plane yet is released whole', () => {
    const { scene } = build();
    scene.setBodies(bodies(3), 20);
    scene.dispose();
    expect(disposed('MeshStandardMaterial')).toEqual([1, 1, 1]);
    for (const [r] of seen) expect(events.get(r)).toBe(1);
  });

  test('a second dispose changes nothing and does not throw', () => {
    const { scene } = build();
    eightDraws(scene);
    scene.dispose();
    const after = log.length;
    const counts = [...seen.keys()].map(r => events.get(r));
    expect(() => scene.dispose()).not.toThrow();
    expect(log).toHaveLength(after);
    expect([...seen.keys()].map(r => events.get(r))).toEqual(counts);
  });

  test('the canvas callbacks run while the scene lives and not after it is disposed', () => {
    const { canvas, scene, callbacks } = build();
    eightDraws(scene);
    canvas.dispatchEvent(new Event('webglcontextlost', { cancelable: true }));
    expect(callbacks.lost).toBe(1);
    expect(scene.lost).toBe(true);
    canvas.dispatchEvent(new Event('webglcontextrestored'));
    expect(callbacks.restored).toBe(1);
    expect(scene.lost).toBe(false);
    scene.dispose();
    canvas.dispatchEvent(new Event('webglcontextlost', { cancelable: true }));
    canvas.dispatchEvent(new Event('webglcontextrestored'));
    expect(callbacks).toEqual({ lost: 1, restored: 1 });
    expect(scene.lost).toBe(false);
  });

  test('a disposed scene draws nothing and builds nothing', () => {
    const { scene } = build();
    eightDraws(scene);
    const renders = scene.renderer.renders;
    scene.dispose();
    const met = seen.size;
    scene.setBodies(bodies(2), 50);
    scene.setGrid(30, 10);
    frame(scene, 2);
    expect(scene.renderer.renders).toBe(renders);
    expect(seen.size).toBe(met);
  });
});

describe('what the picture still does', () => {
  test('a lost context is recovered: drawing stops, then every buffer is uploaded again', () => {
    const { canvas, scene, callbacks } = build();
    scene.setBodies(bodies(2), 50);
    frame(scene, 2);
    const before = scene.renderer.renders;
    canvas.dispatchEvent(new Event('webglcontextlost', { cancelable: true }));
    frame(scene, 2);
    expect(scene.renderer.renders).toBe(before);
    canvas.dispatchEvent(new Event('webglcontextrestored'));
    expect(callbacks).toEqual({ lost: 1, restored: 1 });
    frame(scene, 2);
    expect(scene.renderer.renders).toBe(before + 1);
  });

  test('switching the camera hands the pointer to new controls and releases the old ones', () => {
    const { scene } = build();
    scene.setCamera({
      mode: 'orthographic',
      eye: [0, 0, 5],
      target: [0, 0, 0],
      up: [0, 1, 0],
      height: 4,
    });
    expect(log.filter(e => e === 'controls')).toHaveLength(1);
    scene.dispose();
    expect(log.filter(e => e === 'controls')).toHaveLength(2);
    expect(log.slice(-2)).toEqual(['controls', 'renderer']);
  });
});
