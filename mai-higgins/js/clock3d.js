// Mai Higgins in three dimensions: case, dial, two-train eight-day movement, weights and pendulum.
// Units are metres. x = viewer's right, y = up, z = towards the viewer; the backboard stands at z = 0.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import * as TX from './clock3d-tex.js';

const TAU = Math.PI * 2, V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;

// ── key dimensions ─────────────────────────────────────────────
export const DIM = {
  dialY: 1.68, plateZ: 0.2, dialZ: 0.032, plateGap: 0.06,
  going: { x: 0.048, y: -0.011 }, strike: { x: -0.048, y: -0.011 },
  esc: { x: 0, y: 0.048 }, third: { x: 0.014, y: 0.0233 }, pallet: { x: 0, y: 0.0785 },
  barrelR: 0.019, drop: 0.955, weightTop: 1.3, weightH: 0.2, weightR: 0.026, weightZ: 0.158,
  pendPivotY: 0.09, pendZ: -0.085, pendLen: 0.97, swing: 0.062,
  runSeconds: 8 * 86400,
};

// ── geometry helpers ───────────────────────────────────────────
/** A spur wheel: N teeth, pitch radius R, optional crossings (spokes). Tooth 0 is centred on angle 0. */
function gearShape(N, R, { spokes = 4, hub = 0.22, rim = 0.16, bore = 0.0018, addendum = 1, dedendum = 1.2, saw = false } = {}) {
  const m = (2 * R) / N, ra = R + m * addendum, rr = R - m * dedendum, p = TAU / N, s = new THREE.Shape();
  for (let i = 0; i < N; i++) {
    const a = i * p;
    const pts = saw
      ? [[a - p * 0.5, rr], [a - p * 0.08, ra], [a + p * 0.08, ra], [a + p * 0.18, rr]]
      : [[a - p * 0.5, rr], [a - p * 0.27, rr], [a - p * 0.12, ra], [a + p * 0.12, ra], [a + p * 0.27, rr]];
    pts.forEach(([ang, rad], j) => { const x = Math.cos(ang) * rad, y = Math.sin(ang) * rad; i === 0 && j === 0 ? s.moveTo(x, y) : s.lineTo(x, y); });
  }
  s.closePath();
  if (spokes > 0) {
    const ro = rr - R * rim, ri = Math.max(R * hub, bore * 2.4), sw = Math.max(R * 0.09, 0.0011);
    for (let k = 0; k < spokes; k++) {
      const a0 = (k / spokes) * TAU + Math.PI / spokes, a1 = a0 + TAU / spokes;
      const do_ = Math.asin(Math.min(0.9, sw / ro)), di = Math.asin(Math.min(0.9, sw / ri));
      const h = new THREE.Path();
      h.absarc(0, 0, ro, a0 + do_, a1 - do_, false); h.absarc(0, 0, ri, a1 - di, a0 + di, true); h.closePath();
      s.holes.push(h);
    }
  }
  const b = new THREE.Path(); b.absarc(0, 0, bore, 0, TAU, true); s.holes.push(b);
  return s;
}
function gearGeo(N, R, t, o) {
  const g = new THREE.ExtrudeGeometry(gearShape(N, R, o), { depth: t, bevelEnabled: false, curveSegments: 10 });
  g.translate(0, 0, -t / 2); return g;
}
function cylZ(r, len, seg = 20, r2 = r) { const g = new THREE.CylinderGeometry(r2, r, len, seg); g.rotateX(Math.PI / 2); return g; }
/** A box whose back is flush at z=0, tapering from (w0,d0) at the bottom to (w1,d1) at the top. */
function taperGeo(w0, d0, w1, d1, h) {
  const g = new THREE.BoxGeometry(1, 1, 1), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const top = p.getY(i) > 0, w = top ? w1 : w0, d = top ? d1 : d0;
    p.setXYZ(i, p.getX(i) * w, top ? h : 0, (p.getZ(i) + 0.5) * d);
  }
  g.computeVertexNormals(); return g;
}
/** Thin panel in the unit square with a rectangular hole, textured on its faces; scaled to w × h, thickness t. */
function holedPanel(w, h, t, hole) {
  const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(1, 0); s.lineTo(1, 1); s.lineTo(0, 1); s.closePath();
  if (hole) { const q = new THREE.Path(); q.moveTo(hole.x0, hole.y0); q.lineTo(hole.x0, hole.y1); q.lineTo(hole.x1, hole.y1); q.lineTo(hole.x1, hole.y0); q.closePath(); s.holes.push(q); }
  const g = new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }); g.scale(w, h, t); return g;
}
function frontUV(geo, u0, v0, u1, v1) { // remap the +z face of a BoxGeometry onto part of a texture
  const uv = geo.attributes.uv; for (let i = 16; i < 20; i++) uv.setXY(i, u0 + (u1 - u0) * uv.getX(i), v0 + (v1 - v0) * uv.getY(i)); return geo;
}

export class Clock3D {
  constructor(host, opts = {}) {
    this.host = host; this.opts = opts;
    this.parts = {};       // id → { obj, explode:Vector3, stage, base:Vector3, layer, label }
    this.layers = {};      // name → [objects]
    this.caseMats = [];
    this.pick = [];
    this.epoch = Date.now() / 1000;
    this.speed = 1; this.running = true; this.amp = 1;
    this.wound = { going: 0.86, strike: 0.8 };
    this.explode = 0; this.xray = false; this.hoodOff = 0; this.hoodOffTarget = 0;
    this.door = { hood: 0, trunk: 0 }; this.doorTarget = { hood: 0, trunk: 0 };
    this.strikeQ = 0; this.strikeP = 0; this.strikeTurns = 0; this.winding = null;
    this.labelsOn = true; this.selected = null; this.hovered = null;
    this._raf = 0; this._last = 0; this._active = false; this._lastHour = Math.floor(this.epoch / 3600);
  }

  async build() {
    const host = this.host;
    const renderer = (this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' }));
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    host.prepend(renderer.domElement);
    const scene = (this.scene = new THREE.Scene()); scene.background = new THREE.Color(0xe9dfc8);
    const pm = new THREE.PMREMGenerator(renderer);
    { // a warm room to be reflected in the brass: cream walls all round, a bright window, a dark floor
      const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d');
      const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#fff6e2'); g.addColorStop(0.45, '#e9d9b8'); g.addColorStop(0.62, '#b79c72'); g.addColorStop(0.7, '#3a2a1a'); g.addColorStop(1, '#17100a'); x.fillStyle = g; x.fillRect(0, 0, 512, 256);
      for (const [u, w, a] of [[60, 70, 1], [300, 50, 0.8], [430, 36, 0.6], [190, 30, 0.5]]) { x.fillStyle = `rgba(255,255,250,${a})`; x.fillRect(u, 40, w, 90); }
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.mapping = THREE.EquirectangularReflectionMapping;
      const es = new THREE.Scene(); es.add(new THREE.Mesh(new THREE.SphereGeometry(5, 32, 16), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide })));
      scene.environment = pm.fromScene(es, 0.02).texture; pm.dispose();
    }
    const cam = (this.camera = new THREE.PerspectiveCamera(30, 1, 0.02, 30));
    cam.position.set(1.25, 1.35, 4.7);
    const ctl = (this.controls = new OrbitControls(cam, renderer.domElement));
    ctl.target.set(0, 0.99, 0.12); ctl.enableDamping = true; ctl.dampingFactor = 0.08; ctl.minDistance = 0.12; ctl.maxDistance = 7; ctl.maxPolarAngle = Math.PI * 0.56; ctl.zoomSpeed = 0.8;
    ctl.addEventListener('start', () => { this._fly = null; this.opts.onUserMove?.(); });

    // light: a window to the right, as at home
    scene.add(new THREE.HemisphereLight(0xfff4dd, 0x3a2f22, 0.55));
    const sun = new THREE.DirectionalLight(0xfff0d8, 2.1); sun.position.set(2.2, 3.2, 3.0); sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -1.2, right: 1.2, top: 2.4, bottom: -0.2, near: 0.5, far: 9 }); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.004;
    scene.add(sun);
    const fill = new THREE.DirectionalLight(0xdde6ff, 0.5); fill.position.set(-2.5, 1.5, 2); scene.add(fill);
    const head = new THREE.DirectionalLight(0xfff2dc, 0.55); head.position.set(0.3, 0.4, 1); cam.add(head); scene.add(cam);
    this.inner = new THREE.PointLight(0xffe2b0, 0, 1.2, 1.6); this.inner.position.set(0, 1.8, 0.17); scene.add(this.inner);

    await this._materials();
    this._room(); this._case(); this._movement(); this._dial(); this._weightsAndPendulum(); this._key();
    for (const id in this.parts) { const p = this.parts[id]; p.base = p.obj.position.clone(); }
    scene.traverse((o) => { if (o.isMesh) { if (o.userData.noShadow) return; o.castShadow = true; o.receiveShadow = true; } });

    this._bindPointer();
    this._ro = new ResizeObserver(() => this.resize()); this._ro.observe(host); this.resize();
    this.update(0); this.render();
    return this;
  }

  async _materials() {
    const [trunkFront, baseFront, frieze, hoodDoor, column, cornice, trunkSide, hoodSide, tl, tr, bl, br] = await Promise.all([
      ...['trunk_front', 'base_front', 'frieze', 'hood_door', 'column', 'cornice', 'trunk_side', 'hood_side'].map((n) => TX.loadTexture(`img/tex/${n}.jpg`)),
      ...['sp_tl', 'sp_tr', 'sp_bl', 'sp_br'].map((n) => TX.loadImage(`img/tex/${n}.jpg`)),
    ]);
    try { await Promise.all([document.fonts.load('italic 40px "IM Fell English"'), document.fonts.load('40px "IM Fell English"')]); } catch (e) { /* fall back to Georgia */ }
    const japan = (map, extra = {}) => { const m = new THREE.MeshPhysicalMaterial({ color: map ? 0xffffff : 0x0d0c0a, map: map || null, roughness: 0.38, metalness: 0, clearcoat: 0.55, clearcoatRoughness: 0.3, ...extra }); this.caseMats.push(m); return m; };
    const oakT = TX.oakTexture(); const spray = TX.giltSprayTexture(3, 70); const spray2 = TX.giltSprayTexture(9, 40);
    if (column) { column.wrapS = THREE.MirroredRepeatWrapping; column.repeat.set(2, 1); }
    const M = (this.M = {
      japan: japan(null), trunkFront: japan(trunkFront), baseFront: japan(baseFront), frieze: japan(frieze), hoodDoor: japan(hoodDoor),
      column: japan(column), cornice: japan(cornice), trunkSide: japan(trunkSide), hoodSide: japan(hoodSide), spray: japan(spray), spray2: japan(spray2),
      gold: new THREE.MeshStandardMaterial({ color: 0xa8832f, metalness: 0.75, roughness: 0.42 }),
      oak: new THREE.MeshStandardMaterial({ map: oakT, roughness: 0.82, color: 0xd8c0a0 }),
      brass: new THREE.MeshStandardMaterial({ color: 0xd2a94e, metalness: 1, roughness: 0.3 }),
      brassDull: new THREE.MeshStandardMaterial({ color: 0xb8924a, metalness: 0.9, roughness: 0.48 }),
      plate: new THREE.MeshPhysicalMaterial({ color: 0xcfa851, metalness: 1, roughness: 0.34, transparent: true, opacity: 1 }),
      steel: new THREE.MeshStandardMaterial({ color: 0x9aa0a6, metalness: 1, roughness: 0.32 }),
      iron: new THREE.MeshStandardMaterial({ color: 0x2b2b2d, metalness: 0.7, roughness: 0.6 }),
      blued: new THREE.MeshStandardMaterial({ color: 0x18243c, metalness: 0.9, roughness: 0.28 }),
      bell: new THREE.MeshStandardMaterial({ color: 0xb89a62, metalness: 1, roughness: 0.26, side: THREE.DoubleSide }),
      lead: new THREE.MeshStandardMaterial({ color: 0x34322f, metalness: 0.35, roughness: 0.78 }),
      gut: new THREE.MeshStandardMaterial({ color: 0xcdb27c, roughness: 0.7 }),
      glass: new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0, roughness: 0.04, transparent: true, opacity: 0.1, envMapIntensity: 1.6, depthWrite: false }),
      wood: new THREE.MeshStandardMaterial({ color: 0x5a3a1c, roughness: 0.6 }),
    });
    this.caseMats.push(M.gold, M.oak, M.glass);
    M.dialPlate = new THREE.MeshStandardMaterial({ map: TX.dialPlateTexture({ tl, tr, bl, br }), metalness: 0.85, roughness: 0.5 });
    M.chapter = new THREE.MeshStandardMaterial({ map: TX.chapterRingTexture(), metalness: 0.8, roughness: 0.42 });
    M.seconds = new THREE.MeshStandardMaterial({ map: TX.secondsRingTexture(), metalness: 0.8, roughness: 0.42 });
    M.date = new THREE.MeshStandardMaterial({ map: TX.dateRingTexture(), metalness: 0.7, roughness: 0.5 });
    M.hl = new THREE.Color(0xffc640);
  }

  // ── registry ─────────────────────────────────────────────────
  /** Register a named part. explode = offset at full explosion; stage 'case' | 'mov'. */
  part(id, obj, { explode = V3(), stage = 'mov', layer = 'going', label = null, parent = this.scene, anchor = null } = {}) {
    obj.userData.partId = id; parent.add(obj);
    this.parts[id] = { obj, explode, stage, layer, label, anchor };
    (this.layers[layer] ||= []).push(obj);
    obj.traverse((o) => { if (o.isMesh && !o.userData.noPick) this.pick.push(o); });
    return obj;
  }
  mesh(geo, mat, x = 0, y = 0, z = 0) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); return m; }
  group(...kids) { const g = new THREE.Group(); kids.forEach((k) => g.add(k)); return g; }

  _room() {
    const wall = this.mesh(new THREE.PlaneGeometry(9, 4.2), new THREE.MeshStandardMaterial({ color: 0xf1e7d2, roughness: 0.95 }), 0, 2.1, -0.004);
    const skirt = this.mesh(new THREE.BoxGeometry(9, 0.2, 0.022), new THREE.MeshStandardMaterial({ color: 0xf6efe0, roughness: 0.7 }), 0, 0.1, 0.007);
    const floor = this.mesh(new THREE.PlaneGeometry(9, 5), new THREE.MeshStandardMaterial({ color: 0x1a1512, roughness: 0.55, metalness: 0.05 }), 0, 0, 2.4); floor.rotation.x = -Math.PI / 2;
    this.room = this.group(wall, skirt, floor); this.room.traverse((o) => { o.userData.noPick = true; if (o.isMesh) o.castShadow = false; });
    wall.userData.noShadow = skirt.userData.noShadow = floor.userData.noShadow = true; wall.receiveShadow = floor.receiveShadow = skirt.receiveShadow = true;
    this.scene.add(this.room);
  }

  _case() {
    const M = this.M, P = (id, o, opt = {}) => this.part(id, o, { stage: 'case', layer: 'case', ...opt });
    const goldLine = (w, d, y, h = 0.008) => this.mesh(taperGeo(w, d, w, d, h), M.gold, 0, y, 0);

    // plinth and base
    P('plinth', this.group(this.mesh(taperGeo(0.435, 0.27, 0.435, 0.27, 0.075), M.spray2), this.mesh(taperGeo(0.435, 0.27, 0.4, 0.252, 0.035), M.japan, 0, 0.075, 0), goldLine(0.44, 0.273, 0.07, 0.007), goldLine(0.405, 0.255, 0.108, 0.005)), { label: 'Plinth' });
    const baseBox = new THREE.BoxGeometry(0.39, 0.365, 0.245);
    const base = this.mesh(baseBox, [M.japan, M.japan, M.japan, M.japan, M.baseFront, M.oak], 0, 0.2925, 0.1225);
    P('base', base, { label: 'Base' });
    P('baseMould', this.group(this.mesh(taperGeo(0.4, 0.25, 0.31, 0.205, 0.055), M.spray, 0, 0.475, 0), goldLine(0.402, 0.251, 0.473, 0.006), goldLine(0.313, 0.207, 0.526, 0.005)), { explode: V3(0, 0, 0) });

    // backboard, runs the full height behind everything
    P('backboard', this.mesh(new THREE.BoxGeometry(0.27, 1.76, 0.012), M.oak, 0, 0.99, 0.006), { layer: 'case', label: 'Backboard' });

    // trunk: two sides, a front frame, a door
    const y0 = 0.53, th = 0.88, tw = 0.3, td = 0.2;
    for (const s of [-1, 1]) {
      const g = new THREE.BoxGeometry(0.015, th, td - 0.012);
      const side = this.mesh(g, s > 0 ? [M.trunkSide, M.oak, M.japan, M.japan, M.japan, M.oak] : [M.oak, M.trunkSide, M.japan, M.japan, M.japan, M.oak], s * (tw / 2 - 0.0075), y0 + th / 2, 0.012 + (td - 0.012) / 2);
      P(s > 0 ? 'trunkSideR' : 'trunkSideL', side, { explode: V3(s * 0.2, 0, 0), label: s > 0 ? 'Trunk side' : null });
    }
    const hole = { x0: 0.093, x1: 0.898, y0: 1 - 0.984, y1: 1 - 0.041 };
    const frame = this.mesh(holedPanel(tw, th, 0.018, hole), [M.trunkFront, M.japan], -tw / 2, y0, td - 0.018);
    P('trunkFrame', frame, { explode: V3(0, 0, 0.16) });
    const dw = (hole.x1 - hole.x0) * tw, dh = (hole.y1 - hole.y0) * th;
    const dgeo = frontUV(new THREE.BoxGeometry(dw, dh, 0.016), hole.x0, hole.y0, hole.x1, hole.y1);
    const door = this.mesh(dgeo, [M.japan, M.japan, M.japan, M.japan, M.trunkFront, M.oak], -dw / 2, 0, 0);
    const lock = this.mesh(new THREE.BoxGeometry(0.03, 0.045, 0.008), M.iron, -dw + 0.02, 0.02, -0.012);
    const hingeT = this.mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.05, 10), M.brassDull, 0.003, dh / 2 - 0.1, 0.008), hingeB = hingeT.clone(); hingeB.position.y = -dh / 2 + 0.1;
    this.trunkDoor = this.group(door, lock, hingeT, hingeB);
    this.trunkDoor.position.set(-tw / 2 + hole.x1 * tw, y0 + hole.y0 * th + dh / 2, td - 0.009);
    P('trunkDoor', this.trunkDoor, { explode: V3(-0.22, 0, 0.42), label: 'Trunk door' });

    // throat moulding under the hood, cheeks and seat-board (these carry the movement)
    P('throat', this.group(this.mesh(taperGeo(0.31, 0.205, 0.45, 0.262, 0.06), M.spray, 0, 1.41, 0), goldLine(0.313, 0.207, 1.408, 0.005), goldLine(0.452, 0.264, 1.466, 0.005)), { label: null });
    const cheeks = this.group(this.mesh(new THREE.BoxGeometry(0.015, 0.175, 0.15), M.oak, -0.1425, 1.4975, 0.087), this.mesh(new THREE.BoxGeometry(0.015, 0.175, 0.15), M.oak, 0.1425, 1.4975, 0.087));
    P('cheeks', cheeks, { label: null });
    // seat-board with slots for the lines and the pendulum
    const sb = new THREE.Shape(); sb.moveTo(-0.15, 0.1); sb.lineTo(0.15, 0.1); sb.lineTo(0.15, 0.215); sb.lineTo(-0.15, 0.215); sb.closePath();
    for (const [x0, x1, z0, z1] of [[-0.08, -0.015, 0.14, 0.2], [0.015, 0.08, 0.14, 0.2], [-0.03, 0.03, 0.105, 0.128]]) { const q = new THREE.Path(); q.moveTo(x0, z0); q.lineTo(x0, z1); q.lineTo(x1, z1); q.lineTo(x1, z0); q.closePath(); sb.holes.push(q); }
    const sbg = new THREE.ExtrudeGeometry(sb, { depth: 0.02, bevelEnabled: false }); sbg.rotateX(Math.PI / 2); // shape y → world z
    P('seatboard', this.mesh(sbg, M.oak, 0, 1.605, 0), { label: 'Seat-board', layer: 'case' });

    // ── hood (lifts off forwards) ──
    const hood = (this.hood = new THREE.Group()); this.scene.add(hood);
    const HP = (id, o, opt = {}) => this.part(id, o, { stage: 'case', layer: 'hood', parent: hood, ...opt });
    const hb = new THREE.Shape(); hb.moveTo(-0.23, 0); hb.lineTo(0.23, 0); hb.lineTo(0.23, 0.272); hb.lineTo(-0.23, 0.272); hb.closePath();
    const hh = new THREE.Path(); hh.moveTo(-0.158, 0.0); hh.lineTo(-0.158, 0.225); hh.lineTo(0.158, 0.225); hh.lineTo(0.158, 0.0); hh.closePath(); hb.holes.push(hh);
    const hbg = new THREE.ExtrudeGeometry(hb, { depth: 0.03, bevelEnabled: false }); hbg.rotateX(Math.PI / 2);
    HP('hoodBase', this.group(this.mesh(hbg, M.japan, 0, 1.5, 0), this.mesh(new THREE.BoxGeometry(0.464, 0.006, 0.006), M.gold, 0, 1.497, 0.272)), { label: null });
    const sideHole = { x0: 0.341, x1: 0.635, y0: 1 - 0.851, y1: 1 - 0.162 };
    for (const s of [-1, 1]) {
      const g = holedPanel(0.245, 0.36, 0.012, sideHole);
      const m = this.mesh(g, [M.hoodSide, M.japan]); m.rotation.y = s > 0 ? Math.PI / 2 : -Math.PI / 2;
      m.position.set(s > 0 ? 0.178 : -0.178, 1.5, s > 0 ? 0.245 : 0);
      const gl = this.mesh(new THREE.PlaneGeometry(0.245 * (sideHole.x1 - sideHole.x0), 0.36 * (sideHole.y1 - sideHole.y0)), this.M.glass, s * 0.184, 1.5 + 0.36 * (sideHole.y0 + sideHole.y1) / 2, s > 0 ? 0.245 - 0.245 * (sideHole.x0 + sideHole.x1) / 2 : 0.245 * (sideHole.x0 + sideHole.x1) / 2);
      gl.rotation.y = Math.PI / 2; gl.userData.noPick = true; gl.userData.noShadow = true;
      HP(s > 0 ? 'hoodSideR' : 'hoodSideL', this.group(m, gl), { explode: V3(s * 0.14, 0, 0), label: s > 0 ? 'Side window' : null });
    }
    // columns
    for (const s of [-1, 1]) {
      const col = this.group(
        this.mesh(new THREE.CylinderGeometry(0.0135, 0.0145, 0.3, 20), M.column, 0, 0, 0),
        this.mesh(new THREE.CylinderGeometry(0.019, 0.016, 0.014, 20), M.brass, 0, 0.157, 0), this.mesh(new THREE.CylinderGeometry(0.016, 0.019, 0.006, 20), M.brass, 0, 0.167, 0),
        this.mesh(new THREE.CylinderGeometry(0.016, 0.02, 0.014, 20), M.brass, 0, -0.157, 0), this.mesh(new THREE.BoxGeometry(0.042, 0.006, 0.042), M.brass, 0, -0.167, 0));
      col.position.set(s * 0.207, 1.68, 0.25);
      HP(s > 0 ? 'columnR' : 'columnL', col, { explode: V3(s * 0.1, 0, 0.1), label: s > 0 ? 'Column' : null });
    }
    // hood door: gilt-bordered frame and glass, hinged on the right
    const hd = { x0: 0.119, x1: 0.888, y0: 0.078, y1: 0.88 };
    const hframe = this.mesh(holedPanel(0.36, 0.36, 0.018, hd), [M.hoodDoor, M.japan], -0.36, -0.18, 0);
    const hglass = this.mesh(new THREE.PlaneGeometry(0.36 * (hd.x1 - hd.x0), 0.36 * (hd.y1 - hd.y0)), M.glass, -0.36 + 0.36 * (hd.x0 + hd.x1) / 2, -0.18 + 0.36 * (hd.y0 + hd.y1) / 2, 0.006); hglass.userData.noPick = true; hglass.userData.noShadow = true;
    this.hoodDoor = this.group(hframe, hglass); this.hoodDoor.position.set(0.18, 1.68, 0.246);
    HP('hoodDoor', this.hoodDoor, { explode: V3(0, 0, 0.16), label: 'Hood door' });
    // top: torus moulding, bird frieze, cornice
    const top = this.group(
      this.mesh(taperGeo(0.47, 0.282, 0.47, 0.282, 0.016), M.gold, 0, 1.86, 0),
      this.mesh(new THREE.BoxGeometry(0.455, 0.07, 0.27), [M.spray2, M.spray2, M.japan, M.japan, M.frieze, M.oak], 0, 1.911, 0.135),
      this.mesh(taperGeo(0.462, 0.274, 0.52, 0.302, 0.05), M.spray, 0, 1.946, 0), goldLine(0.466, 0.276, 1.946, 0.006),
      this.mesh(taperGeo(0.522, 0.303, 0.522, 0.303, 0.012), M.gold, 0, 1.996, 0), this.mesh(taperGeo(0.535, 0.31, 0.535, 0.31, 0.02), M.japan, 0, 2.008, 0));
    HP('cornice', top, { explode: V3(0, 0.16, 0), label: 'Cornice and frieze' });
  }

  _movement() {
    const M = this.M, D = DIM;
    const mv = (this.mv = new THREE.Group()); mv.position.set(0, D.dialY, D.plateZ); this.scene.add(mv);
    const P = (id, o, opt = {}) => this.part(id, o, { parent: mv, ...opt });
    this.rot = {}; // id → { obj, k } : rotation = k * θcentre (going) or handled separately

    // plates and pillars
    const plateShape = () => { const s = new THREE.Shape(); s.moveTo(-0.065, -0.077); s.lineTo(0.065, -0.077); s.lineTo(0.065, 0.097); s.lineTo(-0.065, 0.097); s.closePath(); return s; };
    const holesAt = (s, pts) => pts.forEach(([x, y, r]) => { const h = new THREE.Path(); h.absarc(x, y, r, 0, TAU, true); s.holes.push(h); });
    const arbors = [[0, 0, 0.003], [D.going.x, D.going.y, 0.0035], [D.strike.x, D.strike.y, 0.0035], [D.esc.x, D.esc.y, 0.002], [D.third.x, D.third.y, 0.002], [D.pallet.x, D.pallet.y, 0.002], [-0.03, 0.0353, 0.002], [-0.042, 0.0538, 0.002], [-0.036, 0.0717, 0.002], [-0.022, 0.0805, 0.002]];
    const fs = plateShape(); holesAt(fs, arbors); const bs = plateShape(); holesAt(bs, arbors);
    const fp = this.mesh(new THREE.ExtrudeGeometry(fs, { depth: 0.003, bevelEnabled: false }), M.plate, 0, 0, -0.003);
    P('frontPlate', fp, { explode: V3(0, 0, 0.075), layer: 'plates', label: 'Front plate' });
    const pillars = [[-0.056, -0.068], [0.056, -0.068], [-0.056, 0.088], [0.056, 0.088], [0, -0.068]];
    const bpG = this.group(this.mesh(new THREE.ExtrudeGeometry(bs, { depth: 0.003, bevelEnabled: false }), M.plate, 0, 0, -0.063));
    pillars.forEach(([x, y]) => { bpG.add(this.mesh(cylZ(0.0042, 0.057, 14), M.brass, x, y, -0.0315), this.mesh(cylZ(0.0068, 0.008, 14), M.brass, x, y, -0.0315), this.mesh(cylZ(0.0058, 0.003, 14), M.brass, x, y, -0.006), this.mesh(cylZ(0.0058, 0.003, 14), M.brass, x, y, -0.057)); });
    P('backPlate', bpG, { explode: V3(0, 0, -0.06), layer: 'plates', label: 'Back plate and pillars' });

    const arbor = (len, zc, r = 0.0016) => this.mesh(cylZ(r, len, 10), M.steel, 0, 0, zc);
    const wheel = (N, R, z, o = {}) => this.mesh(gearGeo(N, R, o.t || 0.0022, o), o.mat || M.brass, 0, 0, z);
    const pinion = (N, R, z, t = 0.007) => this.mesh(gearGeo(N, R, t, { spokes: 0, bore: 0.0005, addendum: 0.9, dedendum: 1.1 }), M.steel, 0, 0, z);
    const meshPhase = (obj, at, toward, N, isPinion) => { // align a tooth (wheel) or a gap (pinion) on the line of centres
      const a = Math.atan2(toward.y - at.y, toward.x - at.x); obj.rotation.z = isPinion ? a + Math.PI / N : a;
    };
    const C = { x: 0, y: 0 };

    // ── going train ──
    // barrel + great wheel (96) — once in 12 hours
    const gw = wheel(96, 0.0454, -0.008, { t: 0.0028, spokes: 4, hub: 0.3 }); meshPhase(gw, D.going, C, 96, false);
    const barrel = (this.goingBarrel = this.group(this._barrel())); barrel.position.z = -0.036;
    const g1 = this.group(gw, arbor(0.1, -0.015, 0.0032));
    this.goingBarrelSpin = barrel; g1.add(barrel);
    g1.position.set(D.going.x, D.going.y, 0);
    P('goingGreat', g1, { explode: V3(0.12, -0.02, 0), label: 'Going barrel and great wheel', anchor: V3(0, 0, -0.03) }); this.rot.goingGreat = { obj: gw, k: -1 / 12, base: gw.rotation.z };
    // centre wheel (60) + pinion (8) — once an hour, carries the minute hand
    const cp = pinion(8, 0.0038, -0.008); meshPhase(cp, C, D.going, 8, true);
    const cw = wheel(60, 0.024, -0.05, { spokes: 4 }); meshPhase(cw, C, D.third, 60, false);
    const g2 = this.group(cp, cw, arbor(0.118, -0.006, 0.0022));
    P('centre', g2, { explode: V3(0, 0, 0), label: 'Centre wheel', anchor: V3(0, -0.02, -0.05) }); this.rot.centre = { obj: g2, k: 1 };
    // third wheel (56) + pinion (8)
    const tp = pinion(8, 0.0032, -0.05); meshPhase(tp, D.third, C, 8, true);
    const tw = wheel(56, 0.0252, -0.018, { spokes: 4 }); meshPhase(tw, D.third, D.esc, 56, false);
    const g3 = this.group(tp, tw, arbor(0.062, -0.03)); g3.position.set(D.third.x, D.third.y, 0);
    P('third', g3, { explode: V3(0.085, 0.05, 0), label: 'Third wheel', anchor: V3(0.018, 0, -0.018) }); this.rot.third = { obj: g3, k: -60 / 8 };
    // escape wheel (30) + pinion (7) — once a minute, carries the seconds hand
    const ep = pinion(7, 0.00315, -0.018); meshPhase(ep, D.esc, D.third, 7, true);
    const ew = wheel(30, 0.0205, -0.042, { spokes: 4, saw: true, addendum: 1.1, dedendum: 1.9, rim: 0.1, t: 0.0018 }); ew.rotation.z = (135 * Math.PI) / 180; ew.scale.x = -1; // teeth lean with the turn
    const g4 = this.group(ep, ew, arbor(0.102, -0.011, 0.0013)); g4.position.set(D.esc.x, D.esc.y, 0);
    P('escape', g4, { explode: V3(0, 0.1, 0), label: 'Escape wheel', anchor: V3(-0.016, 0, -0.042) }); this.rot.escape = { obj: g4, k: 60 };
    // anchor (pallets) + crutch, rocking with the pendulum
    const an = new THREE.Shape();
    [[0.0045, 0.0045], [0.019, -0.003], [0.0225, -0.0165], [0.0156, -0.0152], [0.0162, -0.0075], [0.004, -0.0042], [-0.004, -0.0042], [-0.0162, -0.0075], [-0.0156, -0.0152], [-0.0225, -0.0165], [-0.019, -0.003], [-0.0045, 0.0045]].forEach(([x, y], i) => (i ? an.lineTo(x, y) : an.moveTo(x, y)));
    an.closePath();
    const anchor = this.mesh(new THREE.ExtrudeGeometry(an, { depth: 0.004, bevelEnabled: false }), M.steel, 0, 0, -0.044);
    const crutch = this.group(this.mesh(new THREE.BoxGeometry(0.0022, 0.085, 0.0022), M.steel, 0, -0.0425, -0.075), this.mesh(new THREE.BoxGeometry(0.014, 0.0022, 0.012), M.steel, 0, -0.085, -0.081), this.mesh(new THREE.BoxGeometry(0.002, 0.012, 0.012), M.steel, -0.006, -0.09, -0.081), this.mesh(new THREE.BoxGeometry(0.002, 0.012, 0.012), M.steel, 0.006, -0.09, -0.081));
    const g5 = (this.anchor = this.group(anchor, arbor(0.082, -0.038, 0.0014), crutch)); g5.position.set(D.pallet.x, D.pallet.y, 0);
    P('anchor', g5, { explode: V3(0, 0.16, 0), label: 'Anchor (pallets) and crutch', anchor: V3(0.018, -0.008, -0.042) });
    // back cock: the bracket that holds the pendulum's suspension
    const cock = this.group(this.mesh(new THREE.BoxGeometry(0.03, 0.012, 0.004), M.brass, 0, D.pendPivotY, -0.065), this.mesh(new THREE.BoxGeometry(0.012, 0.01, 0.024), M.brass, 0, D.pendPivotY + 0.004, -0.077));
    P('backCock', cock, { explode: V3(0, 0.06, -0.06), label: 'Back cock', layer: 'plates' });

    // ── striking train ──
    const S = D.strike, A1 = { x: -0.03, y: 0.0353 }, A2 = { x: -0.042, y: 0.0538 }, A3 = { x: -0.036, y: 0.0717 }, A4 = { x: -0.022, y: 0.0805 };
    const sgw = wheel(84, 0.0454, -0.008, { t: 0.0028, spokes: 4, hub: 0.3 }); meshPhase(sgw, S, A1, 84, false);
    const sb = this.group(this._barrel()); sb.position.z = -0.036; this.strikeBarrelSpin = sb;
    const s1 = this.group(sgw, arbor(0.1, -0.015, 0.0032), sb); s1.position.set(S.x, S.y, 0);
    P('strikeGreat', s1, { explode: V3(-0.12, -0.02, 0), layer: 'strike', label: 'Strike barrel and great wheel', anchor: V3(0, 0, -0.03) }); this.srot = { great: { obj: sgw, k: -8 / 84 } };
    const pp = pinion(8, 0.00432, -0.008); meshPhase(pp, A1, S, 8, true);
    const pw = wheel(56, 0.0196, -0.03, { spokes: 4 }); meshPhase(pw, A1, A2, 56, false);
    const pins = new THREE.Group(); for (let i = 0; i < 8; i++) pins.add(this.mesh(cylZ(0.0009, 0.007, 8), M.steel, Math.cos((i / 8) * TAU) * 0.0145, Math.sin((i / 8) * TAU) * 0.0145, -0.0335));
    const s2 = this.group(pp, pw, pins, arbor(0.062, -0.03)); s2.position.set(A1.x, A1.y, 0);
    P('pinWheel', s2, { explode: V3(-0.1, 0.03, 0), layer: 'strike', label: 'Pin wheel', anchor: V3(-0.012, 0, -0.03) }); this.srot.pin = { obj: s2, k: 1 };
    const hp = pinion(7, 0.00245, -0.03); meshPhase(hp, A2, A1, 7, true);
    const hw = wheel(56, 0.0168, -0.048, { spokes: 4 }); meshPhase(hw, A2, A3, 56, false);
    const s3 = this.group(hp, hw, arbor(0.062, -0.03)); s3.position.set(A2.x, A2.y, 0);
    P('palletWheel', s3, { explode: V3(-0.15, 0.08, 0), layer: 'strike', label: 'Pallet wheel', anchor: V3(-0.012, 0, -0.048) }); this.srot.hoop = { obj: s3, k: -8 };
    const wp = pinion(7, 0.0021, -0.048); meshPhase(wp, A3, A2, 7, true);
    const ww = wheel(48, 0.0144, -0.02, { spokes: 4 }); meshPhase(ww, A3, A4, 48, false);
    const s4 = this.group(wp, ww, arbor(0.062, -0.03)); s4.position.set(A3.x, A3.y, 0);
    P('warnWheel', s4, { explode: V3(-0.1, 0.14, 0), layer: 'strike', label: 'Warning wheel', anchor: V3(-0.01, 0.006, -0.02) }); this.srot.warn = { obj: s4, k: 64 };
    const fpn = pinion(7, 0.0021, -0.02); meshPhase(fpn, A4, A3, 7, true);
    const vane = this.mesh(new THREE.BoxGeometry(0.03, 0.0006, 0.022), M.brass, 0, 0, -0.043);
    const s5 = this.group(fpn, vane, arbor(0.062, -0.03, 0.001)); s5.position.set(A4.x, A4.y, 0);
    P('fly', s5, { explode: V3(-0.03, 0.2, 0), layer: 'strike', label: 'Fly (air brake)', anchor: V3(0, 0, -0.043) }); this.srot.fly = { obj: s5, k: -64 * 48 / 7 };
    // hammer and bell
    const ham = (this.hammer = this.group(this.mesh(cylZ(0.0016, 0.062, 8), M.steel, 0, 0, -0.03), this.mesh(new THREE.BoxGeometry(0.003, 0.092, 0.002), M.steel, 0.002, 0.046, -0.056), this.mesh(cylZ(0.0065, 0.014, 14), M.steel, 0.006, 0.094, -0.05), this.mesh(new THREE.BoxGeometry(0.014, 0.002, 0.002), M.steel, 0.008, -0.002, -0.034)));
    ham.position.set(-0.061, 0.03, 0);
    P('hammer', ham, { explode: V3(-0.17, 0.02, 0), layer: 'strike', label: 'Hammer', anchor: V3(0.006, 0.094, -0.05) });
    const bp = []; for (let i = 0; i <= 14; i++) { const t = i / 14; bp.push(new THREE.Vector2(0.052 * Math.cos(t * Math.PI * 0.5) ** 0.6 + 0.001, 0.036 * Math.sin(t * Math.PI * 0.5))); }
    const bell = this.group(this.mesh(new THREE.LatheGeometry(bp, 40), M.bell, 0, 0, 0), this.mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.012, 10), M.steel, 0, 0.04, 0));
    const stand = this.mesh(new THREE.BoxGeometry(0.006, 0.05, 0.003), M.steel, 0, -0.01, -0.03); const stand2 = this.mesh(new THREE.BoxGeometry(0.006, 0.003, 0.033), M.steel, 0, 0.036 + 0.008, -0.015);
    const bellG = (this.bell = this.group(bell, stand2)); bellG.position.set(0, 0.106, -0.03);
    P('bell', bellG, { explode: V3(0, 0.22, 0), layer: 'strike', label: 'Bell' });

    // ── motion work, between front plate and dial ──
    const cn = wheel(36, 0.0108, 0.006, { spokes: 0, bore: 0.002, mat: M.brass, t: 0.003 }); const M1 = { x: -0.0153, y: 0.0153 };
    meshPhase(cn, C, M1, 36, false);
    const cpipe = this.mesh(cylZ(0.0032, 0.042, 12), M.brass, 0, 0, 0.026);
    const cannon = this.group(cn, cpipe); P('cannon', cannon, { explode: V3(0, 0, 0.1), layer: 'motion', label: 'Cannon pinion', anchor: V3(0.008, 0, 0.006) }); this.rot.cannon = { obj: cannon, k: 1 };
    const mw = wheel(36, 0.0108, 0.006, { spokes: 0, bore: 0.001, t: 0.003 }); meshPhase(mw, M1, C, 36, true);
    const mp = pinion(6, 0.00166, 0.0115, 0.006); meshPhase(mp, M1, C, 6, true);
    const minute = this.group(mw, mp, this.mesh(cylZ(0.0012, 0.016, 8), M.steel, 0, 0, 0.008)); minute.position.set(M1.x, M1.y, 0);
    P('minuteWheel', minute, { explode: V3(-0.05, 0.05, 0.13), layer: 'motion', label: 'Minute wheel', anchor: V3(0, 0, 0.006) }); this.rot.minuteWheel = { obj: minute, k: -1 };
    const hwh = wheel(72, 0.01994, 0.0115, { spokes: 4, bore: 0.0042, t: 0.0025 }); meshPhase(hwh, C, M1, 72, false);
    const dpin = wheel(24, 0.0072, 0.016, { spokes: 0, bore: 0.0042, t: 0.003 }); const D1 = { x: 0, y: -0.0216 }; meshPhase(dpin, C, D1, 24, false);
    const hpipe = this.mesh(new THREE.CylinderGeometry(0.0048, 0.0048, 0.03, 14, 1, true), M.brass, 0, 0, 0.026); hpipe.rotation.x = Math.PI / 2;
    const hour = this.group(hwh, dpin, hpipe); P('hourWheel', hour, { explode: V3(0, 0, 0.16), layer: 'motion', label: 'Hour wheel', anchor: V3(0.016, -0.008, 0.0115) }); this.rot.hourWheel = { obj: hour, k: 1 / 12 };
    const dwh = wheel(48, 0.0144, 0.016, { spokes: 4, bore: 0.001, t: 0.002 }); meshPhase(dwh, D1, C, 48, true);
    const darm = this.mesh(new THREE.BoxGeometry(0.003, 0.034, 0.0015), M.brass, 0, -0.017, 0.019); const dp = this.mesh(cylZ(0.0012, 0.008, 8), M.steel, 0, -0.033, 0.022);
    const dateW = this.group(dwh, darm, dp, this.mesh(cylZ(0.0012, 0.02, 8), M.steel, 0, 0, 0.01)); dateW.position.set(D1.x, D1.y, 0);
    P('dateWheel', dateW, { explode: V3(0.06, -0.05, 0.2), layer: 'motion', label: 'Twenty-four-hour wheel', anchor: V3(0, 0, 0.016) }); this.rot.dateWheel = { obj: dateW, k: -1 / 24 };
    // date ring: 31 saw teeth inside, figures on the face
    const rs = new THREE.Shape(); rs.absarc(0, 0, 0.074, 0, TAU, false);
    const ih = new THREE.Path(); for (let i = 0; i < 31; i++) { const a = -(i / 31) * TAU, a2 = -((i + 0.85) / 31) * TAU; const p1 = [Math.cos(a) * 0.0555, Math.sin(a) * 0.0555], p2 = [Math.cos(a2) * 0.0518, Math.sin(a2) * 0.0518]; i ? ih.lineTo(...p1) : ih.moveTo(...p1); ih.lineTo(...p2); } ih.closePath(); rs.holes.push(ih);
    const rg = new THREE.ExtrudeGeometry(rs, { depth: 0.0012, bevelEnabled: false, curveSegments: 48 });
    const uv = rg.attributes.uv, pos = rg.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / 0.15 + 0.5, pos.getY(i) / 0.15 + 0.5);
    const ring = (this.dateRing = this.mesh(rg, M.date, 0, 0, 0.0265));
    P('dateRing', ring, { explode: V3(0, 0, 0.24), layer: 'motion', label: 'Date ring (31 teeth)', anchor: V3(0.064, 0, 0.0265) });
    const feet = this.group(...[[-0.058, -0.066], [0.058, -0.066], [-0.058, 0.086], [0.058, 0.086]].map(([x, y]) => this.mesh(cylZ(0.0035, 0.031, 10), M.brass, x, y, 0.0155)));
    P('dialFeet', feet, { explode: V3(0, 0, 0.27), layer: 'dial', label: 'Dial feet' });
  }

  _barrel() {
    const M = this.M, g = new THREE.Group();
    g.add(this.mesh(cylZ(DIM.barrelR, 0.042, 28), M.brass));
    for (let i = 0; i < 16; i++) g.add(this.mesh(new THREE.TorusGeometry(DIM.barrelR + 0.0002, 0.00045, 5, 28), M.brassDull, 0, 0, -0.0195 + i * 0.0026));
    g.add(this.mesh(cylZ(DIM.barrelR + 0.003, 0.0015, 28), M.brass, 0, 0, 0.0215), this.mesh(cylZ(DIM.barrelR + 0.003, 0.0015, 28), M.brass, 0, 0, -0.0215));
    const wrap = this.mesh(cylZ(DIM.barrelR + 0.0011, 0.042, 28), M.gut); wrap.name = 'wrap'; g.add(wrap);
    g.add(this._ratchet(0.0245), this.mesh(new THREE.BoxGeometry(0.0046, 0.0046, 0.012), M.steel, 0, 0, 0.066));
    return g;
  }
  _ratchet(z) {
    const s = gearShape(24, 0.011, { spokes: 0, saw: true, bore: 0.003, addendum: 1.2, dedendum: 1.4 });
    const m = this.mesh(new THREE.ExtrudeGeometry(s, { depth: 0.002, bevelEnabled: false }), this.M.steel, 0, 0, z); m.name = 'ratchet'; return m;
  }

  _dial() {
    const M = this.M, D = DIM, mv = this.mv, z = D.dialZ;
    const P = (id, o, opt = {}) => this.part(id, o, { parent: mv, layer: 'dial', ...opt });
    // plate with holes; UVs from xy
    const s = new THREE.Shape(); const h = 0.1525; s.moveTo(-h, -h); s.lineTo(h, -h); s.lineTo(h, h); s.lineTo(-h, h); s.closePath();
    for (const [x, y, r] of [[0, 0, 0.0052], [D.going.x, D.going.y, 0.0062], [D.strike.x, D.strike.y, 0.0062], [D.esc.x, D.esc.y, 0.002]]) { const q = new THREE.Path(); q.absarc(x, y, r, 0, TAU, true); s.holes.push(q); }
    const a = 0.008, ay = -0.064; const q = new THREE.Path(); q.moveTo(-a, ay - a); q.lineTo(-a, ay + a); q.lineTo(a, ay + a); q.lineTo(a, ay - a); q.closePath(); s.holes.push(q);
    const pg = new THREE.ExtrudeGeometry(s, { depth: 0.002, bevelEnabled: false, curveSegments: 16 });
    const uv = pg.attributes.uv, pos = pg.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / 0.305 + 0.5, pos.getY(i) / 0.305 + 0.5);
    const plateG = this.group(this.mesh(pg, M.dialPlate, 0, 0, z)); { const bk = this.mesh(new THREE.PlaneGeometry(0.303, 0.303), M.brassDull, 0, 0, z - 0.0002); bk.rotation.y = Math.PI; bk.userData.noPick = true; plateG.add(bk); }
    P('dialPlate', plateG, { explode: V3(0, 0, 0.3), label: 'Dial plate and spandrels', anchor: V3(-0.125, 0.125, z) });
    const annulus = (ro, ri, span, t) => { const sh = new THREE.Shape(); sh.absarc(0, 0, ro, 0, TAU, false); const hh = new THREE.Path(); hh.absarc(0, 0, ri, 0, TAU, true); sh.holes.push(hh); const g = new THREE.ExtrudeGeometry(sh, { depth: t, bevelEnabled: false, curveSegments: 64 }); const u = g.attributes.uv, p = g.attributes.position; for (let i = 0; i < u.count; i++) u.setXY(i, p.getX(i) / span + 0.5, p.getY(i) / span + 0.5); return g; };
    P('chapterRing', this.mesh(annulus(0.149, 0.0855, 0.3, 0.0016), M.chapter, 0, 0, z + 0.002), { explode: V3(0, 0, 0.36), label: 'Chapter ring', anchor: V3(0.11, 0.04, z) });
    P('secondsRing', this.mesh(annulus(0.033, 0.0228, 0.068, 0.0012), M.seconds, D.esc.x, D.esc.y, z + 0.002), { explode: V3(0, 0.02, 0.36), label: 'Seconds ring' });

    // hands — blued steel, pierced
    const ex = (shape, t = 0.0012) => new THREE.ExtrudeGeometry(shape, { depth: t, bevelEnabled: false, curveSegments: 14 });
    const ringShape = (cx, cy, ro, ri) => { const sh = new THREE.Shape(); sh.absarc(cx, cy, ro, 0, TAU, false); const hh = new THREE.Path(); hh.absarc(cx, cy, ri, 0, TAU, true); sh.holes.push(hh); return sh; };
    const poly = (pts) => { const sh = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? sh.lineTo(x, y) : sh.moveTo(x, y))); sh.closePath(); return sh; };
    const B = M.blued;
    const hourHand = this.group(
      this.mesh(ex(ringShape(0, 0, 0.0085, 0.0048)), B), this.mesh(ex(poly([[-0.0022, 0.008], [0.0022, 0.008], [0.0016, 0.04], [-0.0016, 0.04]])), B),
      this.mesh(ex(ringShape(-0.0075, 0.044, 0.0058, 0.0034)), B), this.mesh(ex(ringShape(0.0075, 0.044, 0.0058, 0.0034)), B), this.mesh(ex(ringShape(0, 0.054, 0.0072, 0.0044)), B),
      this.mesh(ex(poly([[-0.0052, 0.06], [0.0052, 0.06], [0.0012, 0.072], [0.003, 0.074], [0, 0.088], [-0.003, 0.074], [-0.0012, 0.072]])), B));
    hourHand.position.z = z + 0.0085;
    P('hourHand', hourHand, { explode: V3(0, 0, 0.42), layer: 'hands', label: 'Hour hand', anchor: V3(0, 0.05, z + 0.009) }); this.rot.hourHand = { obj: hourHand, k: 1 / 12 };
    const minHand = this.group(
      this.mesh(ex(ringShape(0, 0, 0.0068, 0.0034)), B),
      this.mesh(ex(poly([[-0.0019, 0.006], [0.0019, 0.006], [0.0042, 0.02], [0.001, 0.03], [0.0036, 0.042], [0.0014, 0.052], [0.0008, 0.132], [0, 0.138], [-0.0008, 0.132], [-0.0014, 0.052], [-0.0036, 0.042], [-0.001, 0.03], [-0.0042, 0.02]])), B),
      this.mesh(ex(poly([[-0.006, 0.058], [0.006, 0.058], [0.006, 0.0595], [-0.006, 0.0595]])), B), this.mesh(cylZ(0.0026, 0.004, 12), M.brass, 0, 0, 0.003));
    minHand.position.z = z + 0.0125;
    P('minuteHand', minHand, { explode: V3(0, 0, 0.48), layer: 'hands', label: 'Minute hand', anchor: V3(0, 0.1, z + 0.013) }); this.rot.minuteHand = { obj: minHand, k: 1 };
    const secHand = this.group(this.mesh(ex(ringShape(0, 0, 0.0026, 0.001), 0.0008), B), this.mesh(ex(poly([[-0.0007, 0.002], [0.0007, 0.002], [0.0002, 0.0245], [-0.0002, 0.0245]]), 0.0008), B), this.mesh(ex(poly([[-0.0009, -0.002], [0.0009, -0.002], [0.0014, -0.009], [-0.0014, -0.009]]), 0.0008), B));
    secHand.position.set(D.esc.x, D.esc.y, z + 0.006);
    P('secondsHand', secHand, { explode: V3(0, 0.02, 0.42), layer: 'hands', label: 'Seconds hand' }); this.rot.secondsHand = { obj: secHand, k: 60 };
  }

  _weightsAndPendulum() {
    const M = this.M, D = DIM, P = (id, o, opt = {}) => this.part(id, o, { stage: 'case', layer: 'power', explode: V3(), ...opt });
    this.wt = {};
    for (const [name, lineX, sideX, fixX] of [['going', D.going.x - D.barrelR, 1, D.going.x - D.barrelR + 0.04], ['strike', D.strike.x - D.barrelR, -1, D.strike.x - D.barrelR + 0.04]]) {
      const cx = (lineX + fixX) / 2, z = D.weightZ;
      const body = this.group(
        this.mesh(new THREE.CylinderGeometry(D.weightR, D.weightR, D.weightH, 28), M.lead, 0, -D.weightH / 2, 0),
        this.mesh(new THREE.CylinderGeometry(0.004, D.weightR * 0.9, 0.012, 20), M.lead, 0, 0.006, 0),
        this.mesh(new THREE.TorusGeometry(0.006, 0.0012, 6, 14, Math.PI), M.iron, 0, 0.012, 0),
        this.mesh(new THREE.BoxGeometry(0.0016, 0.03, 0.0016), M.iron, 0, 0.032, 0));
      const pul = this.group(this.mesh(cylZ(0.02, 0.006, 26), M.brass), this.mesh(cylZ(0.0215, 0.001, 26), M.brass, 0, 0, 0.0035), this.mesh(cylZ(0.0215, 0.001, 26), M.brass, 0, 0, -0.0035), this.mesh(cylZ(0.003, 0.012, 10), M.iron));
      pul.position.y = 0.066; body.add(pul);
      const w = this.group(body); w.position.set(cx, 0, z);
      const l1 = this.mesh(new THREE.CylinderGeometry(0.0009, 0.0009, 1, 6), M.gut), l2 = l1.clone();
      l1.userData.noPick = l2.userData.noPick = true;
      const lines = this.group(l1, l2);
      P(name + 'Weight', w, { label: name === 'going' ? 'Going weight' : 'Strike weight', explode: V3(sideX * 0.0, 0, 0) }); this.parts[name + 'Weight'].anchorObj = body;
      P(name + 'Line', lines, { label: name === 'going' ? 'Gut line' : null });
      this.wt[name] = { w, body, pul, l1, l2, lineX, fixX, z };
    }
    // pendulum: suspension spring, flat iron rod, brass-faced lead bob, rating nut
    const py = D.dialY + D.pendPivotY, pz = D.plateZ + D.pendZ;
    const bob = this.mesh(new THREE.SphereGeometry(1, 40, 20), M.brassDull, 0, -D.pendLen, 0); bob.scale.set(0.055, 0.055, 0.013);
    const pend = (this.pend = this.group(
      this.mesh(new THREE.BoxGeometry(0.006, 0.03, 0.0004), M.steel, 0, -0.015, 0),
      this.mesh(new THREE.BoxGeometry(0.011, D.pendLen + 0.05, 0.0028), M.iron, 0, -0.03 - (D.pendLen + 0.05) / 2, 0),
      bob, this.mesh(new THREE.CylinderGeometry(0.0022, 0.0022, 0.05, 8), M.steel, 0, -D.pendLen - 0.075, 0),
      this.mesh(new THREE.CylinderGeometry(0.0075, 0.0075, 0.008, 6), M.brass, 0, -D.pendLen - 0.062, 0)));
    pend.position.set(0, py, pz);
    P('pendulum', pend, { label: 'Pendulum', anchor: V3(0, -D.pendLen, 0) });
    this.bobAnchor = new THREE.Object3D(); this.bobAnchor.position.set(0, -D.pendLen, 0); pend.add(this.bobAnchor);
  }

  _key() {
    const M = this.M;
    const k = (this.key = this.group(this.mesh(cylZ(0.0045, 0.05, 12), M.brass, 0, 0, 0.025), this.mesh(new THREE.BoxGeometry(0.007, 0.06, 0.005), M.brass, 0, 0.03, 0.05), this.mesh(cylZ(0.0025, 0.03, 8), M.steel, 0, 0.058, 0.065), this.mesh(cylZ(0.008, 0.04, 14, 0.0065), M.wood, 0, 0.058, 0.085)));
    k.visible = false; k.traverse((o) => (o.userData.noPick = true)); this.mv.add(k);
  }

  // ── simulation ───────────────────────────────────────────────
  setSpeed(n) { this.speed = n; }
  setNow() { this.epoch = Date.now() / 1000; this._lastHour = Math.floor(this.epoch / 3600); }
  setExplode(e) { this.explode = e; }
  setLabels(b) { this.labelsOn = b; }
  setDoor(which, open) { this.doorTarget[which] = open ? 1 : 0; }
  setHoodOff(b) { this.hoodOffTarget = b ? 1 : 0; }
  setLayer(name, on) { (this.layers[name] || []).forEach((o) => (o.visible = on)); if (name === 'hood') this.hood.visible = on; }
  setXray(b) {
    this.xray = b;
    for (const m of this.caseMats) { if (m === this.M.glass) continue; m.transparent = b; m.opacity = b ? 0.13 : 1; m.depthWrite = !b; m.needsUpdate = true; }
    this.inner.intensity = b ? 0.6 : this.inner.intensity;
  }
  setPlatesGhost(b) { const m = this.M.plate; m.opacity = b ? 0.22 : 1; m.depthWrite = !b; m.needsUpdate = true; }
  wind(which = 'going') {
    if (this.winding) return; this.setDoor('hood', true);
    this.winding = { which, t: -0.9, from: this.wound[which] };
  }
  strikeNow(n) { const d = new Date(this.epoch * 1000); this.strikeQ = n || (d.getHours() % 12 || 12); }
  status() {
    const d = new Date(this.epoch * 1000);
    return { date: d, daysLeft: this.wound.going * 8, strikeLeft: this.wound.strike, running: this.running, striking: this.strikeQ > 0 };
  }

  update(dt) {
    const D = DIM;
    // time and the stored energy
    if (this.running) {
      const adv = dt * this.speed; this.epoch += adv; this.wound.going -= adv / D.runSeconds;
      if (this.wound.going <= 0) { this.wound.going = 0; this.running = false; this.opts.onRunDown?.(); }
    }
    this.amp = lerp(this.amp, this.running ? 1 : 0, 1 - Math.exp(-dt * (this.running ? 1.5 : 0.25)));
    const date = new Date(this.epoch * 1000), frac = this.epoch - Math.floor(this.epoch);
    const sec = date.getSeconds(), T12 = (date.getHours() % 12) * 3600 + date.getMinutes() * 60 + sec;
    // escapement: the train moves in steps, with a little recoil
    let step = frac; const realtime = this.speed <= 2 && this.running;
    if (realtime) {
      if (frac < 0.42) step = -0.085 * Math.sin((Math.PI * (frac + 0.42)) / 0.84);
      else if (frac > 0.58) step = 1 - 0.085 * Math.sin((Math.PI * (frac - 0.58)) / 0.84);
      else step = smooth(0.42, 0.58, frac);
      const beat = Math.floor(this.epoch * 1 + 0.5); if (beat !== this._beat) { this._beat = beat; this.opts.onTick?.(beat % 2); }
    }
    const T = T12 + step, th = (-TAU * T) / 3600; // centre arbor angle (clockwise = negative)
    for (const id in this.rot) { const r = this.rot[id]; r.obj.rotation.z = (r.base || 0) + th * r.k; }
    // the pendulum always swings at its true rate, even when time is hurried
    this._pt = (this._pt || 0) + dt; const ph = realtime ? this.epoch : this._pt;
    const ang = 0.062 * this.amp * Math.cos(Math.PI * ph);
    this.pend.rotation.z = ang; this.anchor.rotation.z = ang * 1.15;
    // calendar: the ring creeps round between ten and midnight
    const hrs = date.getHours() + date.getMinutes() / 60 + sec / 3600, dom = date.getDate();
    const creep = smooth(22, 24, hrs); this.dateRing.rotation.z = ((dom - 1 + creep) / 31) * TAU;
    // striking
    const hourNow = Math.floor(this.epoch / 3600);
    if (hourNow !== this._lastHour) { if (this.running && this.speed <= 600 && hourNow > this._lastHour) this.strikeNow(new Date(hourNow * 3600 * 1000 + 500).getHours() % 12 || 12); this._lastHour = hourNow; }
    let ham = 0;
    if (this.strikeQ > 0 && this.wound.strike > 0) {
      const before = this.strikeP; this.strikeP += dt / 1.25; this.strikeTurns += dt / 1.25;
      if (before < 0.8 && this.strikeP >= 0.8) { this.opts.onStrike?.(); this.wound.strike = Math.max(0, this.wound.strike - 1 / (8 * 156)); }
      if (this.strikeP >= 1) { this.strikeP = 0; this.strikeQ--; }
      const p = this.strikeP; ham = p < 0.72 ? -0.3 * smooth(0, 0.72, p) : p < 0.8 ? lerp(-0.3, 0.085, (p - 0.72) / 0.08) : lerp(0.085, 0, smooth(0.8, 1, p));
    }
    this.hammer.rotation.z = -0.07 - ham;
    const st = (this.strikeTurns * TAU) / 8; for (const id in this.srot) { const r = this.srot[id]; if (r.base === undefined) r.base = r.obj.rotation.z; r.obj.rotation.z = r.base + st * r.k; }
    // winding with the crank key
    if (this.winding) {
      const w = this.winding; w.t += dt; const sqp = w.which === 'going' ? D.going : D.strike;
      this.key.visible = this.door.hood > 0.8; this.key.position.set(sqp.x, sqp.y, D.dialZ - 0.006 + Math.max(0, -w.t) * 0.12);
      if (w.t > 0) {
        const dur = 2 + (1 - w.from) * 5, u = Math.min(1, w.t / dur);
        this.wound[w.which] = lerp(w.from, 1, smooth(0, 1, u)); this.key.rotation.z = -(this.wound[w.which] - w.from) * 16 * TAU;
        const click = Math.floor((this.wound[w.which] * 16 * 24)); if (click !== this._click) { this._click = click; this.opts.onClick?.(); }
        if (u >= 1) { this.winding = null; this.key.visible = false; if (!this.running && this.wound.going > 0) { this.running = true; } this.opts.onWound?.(w.which); }
      }
    }
    // weights, pulleys and lines follow the stored energy
    for (const name of ['going', 'strike']) {
      const o = this.wt[name], f = this.wound[name], top = D.weightTop - (1 - f) * D.drop, pulY = top + 0.066;
      const ex = this.parts[name + 'Weight'].obj.position.x - this.parts[name + 'Weight'].base?.x || 0;
      o.body.position.y = top; o.pul.rotation.z = -f * D.drop / 0.02;
      const yb = D.dialY + (name === 'going' ? D.going.y : D.strike.y), ys = 1.605;
      const set = (l, x, y0, y1) => { l.scale.y = Math.max(0.001, y1 - y0); l.position.set(x + ex, (y0 + y1) / 2, o.z); };
      set(o.l1, o.lineX, pulY, yb); set(o.l2, o.fixX, pulY, ys);
      const spin = name === 'going' ? this.goingBarrelSpin : this.strikeBarrelSpin, wrap = spin.getObjectByName('wrap');
      wrap.scale.z = Math.max(0.02, f); wrap.position.z = -0.021 * (1 - f);
      spin.rotation.z = -f * 16 * TAU;
    }
    // doors and hood
    const ease = 1 - Math.exp(-dt * 5);
    this.door.hood = lerp(this.door.hood, this.doorTarget.hood, ease); this.door.trunk = lerp(this.door.trunk, this.doorTarget.trunk, ease); this.hoodOff = lerp(this.hoodOff, this.hoodOffTarget, ease);
    this.hoodDoor.rotation.y = this.door.hood * 1.85; this.trunkDoor.rotation.y = this.door.trunk * 1.75;
    // explosion
    const e = this.explode, eC = smooth(0, 0.5, e), eM = smooth(0.3, 1, e);
    for (const id in this.parts) { const p = this.parts[id]; if (!p.base) continue; p.obj.position.copy(p.base).addScaledVector(p.explode, p.stage === 'case' ? eC : eM); }
    { const h = this.hoodOff; this.hood.position.set(0, smooth(0.35, 1, h) * 0.95, eC * 0.62 + smooth(0, 0.6, h) * 0.32); }
    this.inner.intensity = lerp(this.inner.intensity, this.xray || this.door.hood > 0.5 || e > 0.1 || this.hoodOff > 0.5 ? 0.5 : 0.12, ease);
    // camera flights
    if (this._fly) {
      const f = this._fly; f.t = Math.min(1, f.t + dt / f.dur); const u = smooth(0, 1, f.t);
      this.camera.position.lerpVectors(f.p0, f.p1, u); this.controls.target.lerpVectors(f.t0, f.t1, u); if (f.t >= 1) this._fly = null;
    }
    this.controls.update();
  }

  flyTo(pos, target, dur = 1.4) { this._fly = { p0: this.camera.position.clone(), p1: V3(...pos), t0: this.controls.target.clone(), t1: V3(...target), t: 0, dur: this.opts.reducedMotion ? 0.01 : dur }; }
  view(name) {
    const narrow = this.host.clientWidth / this.host.clientHeight < 0.8, k = narrow ? 1.55 : 1;
    const V = {
      whole: [[1.25 * k, 1.35, 4.7 * k], [0, 0.99, 0.12]], dial: [[0.12, 1.7, 1.25 * k], [0, 1.68, 0.2]], movement: [[0.5 * k, 1.8, 0.62 * k], [0, 1.7, 0.17]],
      side: [[1.0 * k, 1.72, 0.2], [0, 1.7, 0.17]], back: [[-0.42 * k, 1.78, -0.42 * k], [0, 1.7, 0.16]], trunk: [[0.35, 1.05, 2.2 * k], [0, 0.95, 0.1]],
      exploded: [[2.6 * k, 1.9, 3.6 * k], [0, 1.12, 0.35]], explodedMov: [[1.05 * k, 1.98, 1.0 * k], [-0.02, 1.72, 0.3]], pendulum: [[0.5, 0.85, 1.5 * k], [0, 0.85, 0.12]],
    }[name]; if (V) this.flyTo(V[0], V[1]);
  }
  focusPart(id, dist, quarter) {
    const p = this.parts[id]; if (!p) return; const c = this.partPos(id), d = dist || (p.stage === 'case' ? 1.6 : 0.42);
    const dir = this.camera.position.clone().sub(this.controls.target).normalize(); if (quarter) dir.set(p.layer === 'strike' ? -0.6 : 0.6, 0.32, 0.72).normalize(); else if (dir.z < 0.25) dir.set(0.4, 0.25, 0.9).normalize();
    this.flyTo(c.clone().addScaledVector(dir, d).toArray(), c.toArray(), 1.1);
  }
  partPos(id) {
    const p = this.parts[id], v = (p.anchor || V3()).clone();
    if (p.anchorObj) return p.anchorObj.localToWorld(V3(0, -0.1, 0));
    if (!p.anchor && p.obj.isGroup === undefined) return p.obj.getWorldPosition(v);
    if (!p.anchor) { const b = new THREE.Box3().setFromObject(p.obj); return b.getCenter(v); }
    return p.obj.localToWorld(v);
  }
  visible(id) { let o = this.parts[id]?.obj; while (o) { if (!o.visible) return false; o = o.parent; } return true; }

  // ── picking and highlighting ─────────────────────────────────
  _bindPointer() {
    const el = this.renderer.domElement, ray = new THREE.Raycaster(), v = new THREE.Vector2(); let down = null;
    const hit = (e) => {
      const r = el.getBoundingClientRect(); v.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v, this.camera);
      for (const h of ray.intersectObjects(this.pick, false)) {
        let o = h.object, vis = true, id = null; if (o.material?.opacity < 0.5 || o.material?.[0]?.opacity < 0.5) continue;
        for (let q = o; q; q = q.parent) { if (!q.visible) vis = false; if (!id && q.userData.partId) id = q.userData.partId; }
        if (vis && id) return id;
      } return null;
    };
    el.addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; const id = hit(e); if (id !== this.hovered) { this.hovered = id; this._hl(); el.style.cursor = id ? 'pointer' : 'grab'; } this.opts.onHover?.(id, e); });
    el.addEventListener('pointerleave', () => { this.hovered = null; this._hl(); this.opts.onHover?.(null); });
    el.addEventListener('pointerdown', (e) => (down = [e.clientX, e.clientY]));
    el.addEventListener('pointerup', (e) => { if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 6) { const id = hit(e); if (id) this.opts.onPick?.(id); } down = null; });
  }
  select(id) { this.selected = id; this._hl(); }
  _hl() {
    for (const id in this.parts) {
      const lvl = id === this.selected ? 0.55 : id === this.hovered ? 0.3 : 0;
      const p = this.parts[id]; if (p._lvl === lvl) continue; p._lvl = lvl;
      p.obj.traverse((o) => {
        if (!o.isMesh || o.material === this.M.glass) return;
        if (!o.userData.mat0) o.userData.mat0 = o.material;
        if (!lvl) { o.material = o.userData.mat0; return; }
        const mk = (m) => { const c = m.clone(); c.emissive = this.M.hl; c.emissiveIntensity = lvl; return c; };
        o.material = Array.isArray(o.userData.mat0) ? o.userData.mat0.map(mk) : mk(o.userData.mat0);
      });
    }
  }

  // ── labels: projected to the screen for the overlay ──────────
  project(id, out) {
    const v = this.partPos(id).project(this.camera), w = this.host.clientWidth, h = this.host.clientHeight;
    out.x = (v.x * 0.5 + 0.5) * w; out.y = (-v.y * 0.5 + 0.5) * h; out.behind = v.z > 1; return out;
  }
  camDist() { return this.camera.position.distanceTo(this.controls.target); }

  resize() {
    const w = this.host.clientWidth, h = this.host.clientHeight; if (!w || !h) return;
    this.renderer.setSize(w, h, false); this.renderer.domElement.style.width = '100%'; this.renderer.domElement.style.height = '100%';
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
  }
  render() { this.renderer.render(this.scene, this.camera); }
  start() { if (this._active) return; this._active = true; this._last = performance.now(); const loop = (now) => { if (!this._active) return; const dt = Math.min(0.1, (now - this._last) / 1000); this._last = now; this.update(dt); this.render(); this.opts.onFrame?.(dt); this._raf = requestAnimationFrame(loop); }; this._raf = requestAnimationFrame(loop); }
  stop() { this._active = false; cancelAnimationFrame(this._raf); }
}
