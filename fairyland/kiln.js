/* The Fairyland book: a turning pot for the cover, and the making of one, step by step.
   The design painted on the pot is our own drawing in the Fairyland manner, not a Wedgwood pattern. */
(function () {
'use strict';
if (typeof THREE === 'undefined') return;
var PI = Math.PI, rand = (function (s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; })(1915);
var TW = 2048, TH = 1024;

/* ------------------------------------------------------------------ the drawing: lines on one sheet, colours on another */
function sheet() { var c = document.createElement('canvas'); c.width = TW; c.height = TH; return c; }
var lines = sheet(), colour = sheet(), L = lines.getContext('2d'), C = colour.getContext('2d');
function draw() {
  L.lineJoin = L.lineCap = 'round'; L.strokeStyle = '#fff'; L.fillStyle = '#fff';
  /* the painters' ground: sky sponged from violet to deep blue, a green shore, a river */
  var g = C.createLinearGradient(0, 0, 0, TH); g.addColorStop(0, '#1b1552'); g.addColorStop(.45, '#3a1c7a'); g.addColorStop(.62, '#1d4d8a'); g.addColorStop(.8, '#0e6a63'); g.addColorStop(1, '#0a3f3a'); C.fillStyle = g; C.fillRect(0, 0, TW, TH);
  for (var i = 0; i < 2600; i++) { var x = rand() * TW, y = rand() * TH, r = 6 + rand() * 34, h = y < TH * .6 ? 250 + rand() * 60 : 150 + rand() * 50; C.fillStyle = 'hsla(' + h + ',' + (55 + rand() * 35) + '%,' + (18 + rand() * 30) + '%,' + (.05 + rand() * .11) + ')'; C.beginPath(); C.arc(x, y, r, 0, 7); C.fill(); }
  function both(path, fill, lw) { if (fill) { C.fillStyle = fill; C.beginPath(); path(C); C.fill(); } L.lineWidth = lw || 3; L.beginPath(); path(L); L.stroke(); }
  /* borders, top and bottom */
  [[0, 56], [TH - 56, TH]].forEach(function (b) { C.fillStyle = '#0b0b2e'; C.fillRect(0, b[0], TW, 56); L.lineWidth = 4; L.strokeRect(-9, b[0] + 4, TW + 18, 48);
    for (var x = 0; x < TW; x += 32) { L.lineWidth = 2.5; L.beginPath(); L.arc(x + 16, b[0] + 28, 11, 0, 7); L.stroke(); L.beginPath(); L.arc(x + 16, b[0] + 28, 3, 0, 7); L.fill(); } });
  /* river and far shore */
  both(function (c) { c.moveTo(0, 700); for (var x = 0; x <= TW; x += 64) c.quadraticCurveTo(x + 32, 690 + 22 * Math.sin(x * .011), x + 64, 700 + 14 * Math.sin(x * .007 + 1)); c.lineTo(TW, 968); c.lineTo(0, 968); c.closePath(); }, 'rgba(14,110,96,.9)', 3);
  both(function (c) { c.moveTo(0, 800); for (var x = 0; x <= TW; x += 80) c.quadraticCurveTo(x + 40, 786 + 16 * Math.sin(x * .013 + 2), x + 80, 800); c.lineTo(TW, 880); for (x = TW; x >= 0; x -= 80) c.quadraticCurveTo(x - 40, 892 + 12 * Math.sin(x * .01), x - 80, 880); c.closePath(); }, 'rgba(24,60,150,.9)', 2.5);
  /* poplar trees */
  function poplar(x, base, hgt, w) { both(function (c) { c.moveTo(x, base); c.bezierCurveTo(x - w, base - hgt * .3, x - w * .7, base - hgt * .9, x, base - hgt); c.bezierCurveTo(x + w * .7, base - hgt * .9, x + w, base - hgt * .3, x, base); }, 'rgba(16,96,70,.95)', 3);
    L.lineWidth = 2; for (var k = 1; k < 7; k++) { var yy = base - hgt * k / 7.5, ww = w * .55 * Math.sin(k / 7.5 * PI); L.beginPath(); L.moveTo(x - ww, yy + 10); L.quadraticCurveTo(x, yy - 12, x + ww, yy + 10); L.stroke(); }
    L.lineWidth = 4; L.beginPath(); L.moveTo(x, base); L.lineTo(x, base + 26); L.stroke(); }
  [[120, 705, 330, 40], [200, 700, 420, 46], [290, 708, 300, 38], [1180, 700, 400, 44], [1262, 706, 310, 38], [1900, 702, 380, 44], [1985, 708, 290, 36]].forEach(function (p) { poplar(p[0], p[1], p[2], p[3]); });
  /* the castle on a road */
  both(function (c) { c.moveTo(560, 700); c.quadraticCurveTo(700, 470, 900, 700); c.closePath(); }, 'rgba(60,34,120,.95)', 3);
  function tower(x, y, w, h) { both(function (c) { c.rect(x - w / 2, y - h, w, h); }, '#b9a6e6', 3); both(function (c) { c.moveTo(x - w / 2 - 6, y - h); c.lineTo(x, y - h - w * 1.25); c.lineTo(x + w / 2 + 6, y - h); c.closePath(); }, '#e0ae35', 3);
    L.lineWidth = 2; L.beginPath(); L.rect(x - 4, y - h * .7, 8, 14); L.stroke(); C.fillStyle = '#ffd36a'; C.fillRect(x - 4, y - h * .7, 8, 14); }
  tower(690, 600, 34, 120); tower(770, 590, 34, 150); both(function (c) { c.rect(690, 540, 80, 60); }, '#a893dc', 3); tower(730, 585, 26, 90);
  both(function (c) { c.moveTo(722, 600); c.bezierCurveTo(700, 640, 820, 650, 780, 700); c.lineTo(830, 700); c.bezierCurveTo(870, 640, 750, 640, 742, 600); c.closePath(); }, '#d9c98a', 2.5);
  /* the bridge, and imps crossing it */
  both(function (c) { c.moveTo(1380, 800); c.quadraticCurveTo(1560, 640, 1740, 800); c.lineTo(1700, 800); c.quadraticCurveTo(1560, 690, 1420, 800); c.closePath(); }, '#2f9a6a', 3.5);
  L.lineWidth = 2; for (i = 0; i <= 10; i++) { var u = i / 10, bx = 1380 + 360 * u, by = 800 - 160 * 4 * u * (1 - u) / 2 * 1; L.beginPath(); L.moveTo(bx, by - 2); L.lineTo(bx, by - 26); L.stroke(); }
  L.beginPath(); L.moveTo(1380, 774); L.quadraticCurveTo(1560, 614, 1740, 774); L.stroke();
  function imp(x, y, s, col, flip) { var f = flip ? -1 : 1; both(function (c) { c.arc(x, y - 30 * s, 9 * s, 0, 7); }, col, 2.5);
    both(function (c) { c.moveTo(x - 7 * s, y - 37 * s); c.lineTo(x - 15 * s, y - 50 * s); c.lineTo(x - 2 * s, y - 39 * s); c.moveTo(x + 7 * s, y - 37 * s); c.lineTo(x + 15 * s, y - 50 * s); c.lineTo(x + 2 * s, y - 39 * s); }, col, 2);
    both(function (c) { c.moveTo(x - 7 * s, y - 22 * s); c.quadraticCurveTo(x, y - 26 * s, x + 7 * s, y - 22 * s); c.lineTo(x + 5 * s, y - 4 * s); c.lineTo(x - 5 * s, y - 4 * s); c.closePath(); }, col, 2.5);
    L.lineWidth = 2.5; L.beginPath(); L.moveTo(x - 3 * s, y - 4 * s); L.lineTo(x - 8 * s * f, y + 10 * s); L.moveTo(x + 3 * s, y - 4 * s); L.lineTo(x + 9 * s * f, y + 9 * s); L.moveTo(x - 6 * s, y - 18 * s); L.lineTo(x - 16 * s * f, y - 10 * s); L.moveTo(x + 6 * s, y - 18 * s); L.lineTo(x + 15 * s * f, y - 26 * s); L.stroke(); }
  [[1440, 742], [1500, 706], [1560, 694], [1620, 706], [1680, 742]].forEach(function (p, k) { imp(p[0], p[1] - 14, 1.15, ['#8c1d4f', '#b23a6a', '#8c1d4f', '#b23a6a', '#8c1d4f'][k], k % 2); });
  /* a fairy, toadstools, a frog */
  both(function (c) { c.ellipse(1010, 430, 46, 20, -.5, 0, 7); c.moveTo(1090, 430); c.ellipse(1060, 430, 46, 20, .5, 0, 7); }, 'rgba(255,214,140,.75)', 2.5);
  both(function (c) { c.arc(1035, 420, 11, 0, 7); }, '#ffe0b0', 2.5); both(function (c) { c.moveTo(1026, 432); c.lineTo(1018, 492); c.quadraticCurveTo(1035, 500, 1052, 492); c.lineTo(1044, 432); c.closePath(); }, '#ffd36a', 2.5);
  L.lineWidth = 2; L.beginPath(); L.moveTo(1048, 444); L.lineTo(1082, 470); L.stroke(); L.beginPath(); for (i = 0; i < 5; i++) { L.moveTo(1082, 470); L.lineTo(1082 + 12 * Math.cos(i * 1.26), 470 + 12 * Math.sin(i * 1.26)); } L.stroke();
  function toad(x, y, s, col) { both(function (c) { c.moveTo(x - 6 * s, y); c.lineTo(x - 4 * s, y - 22 * s); c.lineTo(x + 4 * s, y - 22 * s); c.lineTo(x + 6 * s, y); c.closePath(); }, '#f0e8d0', 2.5);
    both(function (c) { c.moveTo(x - 24 * s, y - 20 * s); c.quadraticCurveTo(x, y - 58 * s, x + 24 * s, y - 20 * s); c.closePath(); }, col, 3); C.fillStyle = '#fff3d0'; [[-10, -30], [4, -38], [12, -26]].forEach(function (d) { C.beginPath(); C.arc(x + d[0] * s, y + d[1] * s, 3 * s, 0, 7); C.fill(); L.beginPath(); L.arc(x + d[0] * s, y + d[1] * s, 3 * s, 0, 7); L.lineWidth = 1.5; L.stroke(); }); }
  toad(420, 760, 1.5, '#c2264a'); toad(470, 772, 1, '#e0633a'); toad(1120, 770, 1.3, '#c2264a'); toad(1830, 768, 1.2, '#e0633a'); toad(960, 778, .9, '#c2264a');
  /* spider webs, moon and stars */
  function web(cx, cy, R, n) { L.lineWidth = 1.6; for (var k = 0; k < n; k++) { var a = k * 2 * PI / n; L.beginPath(); L.moveTo(cx, cy); L.lineTo(cx + R * Math.cos(a), cy + R * Math.sin(a)); L.stroke(); }
    for (var r = R / 5; r <= R; r += R / 5) { L.beginPath(); for (k = 0; k <= n; k++) { var a0 = k * 2 * PI / n, a1 = (k + .5) * 2 * PI / n; if (k === 0) L.moveTo(cx + r * Math.cos(a0), cy + r * Math.sin(a0)); L.quadraticCurveTo(cx + r * .86 * Math.cos(a1), cy + r * .86 * Math.sin(a1), cx + r * Math.cos(a0 + 2 * PI / n), cy + r * Math.sin(a0 + 2 * PI / n)); } L.stroke(); } }
  web(380, 200, 150, 11); web(1340, 250, 120, 10); web(1760, 180, 140, 11); web(880, 180, 90, 9);
  both(function (c) { c.arc(560, 190, 44, .6, 5.2); c.arc(584, 180, 40, 4.9, .9, true); c.closePath(); }, '#fff0b8', 3);
  for (i = 0; i < 90; i++) { var sx = rand() * TW, sy = 70 + rand() * 400, sr = 3 + rand() * 7; L.lineWidth = 1.6; L.beginPath(); for (var k = 0; k < 4; k++) { L.moveTo(sx - sr * Math.cos(k * PI / 4), sy - sr * Math.sin(k * PI / 4)); L.lineTo(sx + sr * Math.cos(k * PI / 4), sy + sr * Math.sin(k * PI / 4)); } L.stroke(); }
  for (i = 0; i < 500; i++) { L.beginPath(); L.arc(rand() * TW, 60 + rand() * (TH - 120), 1 + rand() * 1.6, 0, 7); L.fill(); }
}
draw();
function compose(stage) {                 /* what the pot looks like at each stage of the work */
  var c = sheet(), x = c.getContext('2d'); x.fillStyle = '#efe8d8'; x.fillRect(0, 0, TW, TH);
  for (var i = 0; i < 5000; i++) { x.fillStyle = 'rgba(120,105,80,' + (.02 + Math.random() * .05) + ')'; x.fillRect(Math.random() * TW, Math.random() * TH, 2, 2); }
  if (stage >= 4) { x.globalAlpha = stage === 4 ? .82 : 1; x.drawImage(colour, 0, 0); x.globalAlpha = 1; if (stage < 6) { x.fillStyle = 'rgba(240,232,216,.20)'; x.fillRect(0, 0, TW, TH); } }
  if (stage >= 3) { var t = sheet(), y = t.getContext('2d'); y.drawImage(lines, 0, 0); y.globalCompositeOperation = 'source-in';
    if (stage >= 8) { var g = y.createLinearGradient(0, 0, TW, TH); for (var k = 0; k <= 12; k++) g.addColorStop(k / 12, k % 2 ? '#f6d977' : '#c8921f'); y.fillStyle = g; } else y.fillStyle = stage >= 4 ? '#1a1030' : '#3a2a22';
    y.fillRect(0, 0, TW, TH); x.globalAlpha = stage >= 8 ? 1 : .85; x.drawImage(t, 0, 0); x.globalAlpha = 1; }
  return c;
}

/* ------------------------------------------------------------------ the room */
function room(renderer) {
  var w = 256, h = 128, d = new Uint16Array(w * h * 4), toH = THREE.DataUtils.toHalfFloat;
  function box(px, pz, cx, cz, hx, hz, s) { var ax = Math.max(Math.abs(px - cx) - hx, 0), az = Math.max(Math.abs(pz - cz) - hz, 0); return Math.exp(-(ax * ax + az * az) / (s * s)); }
  for (var j = 0; j < h; j++) for (var i = 0; i < w; i++) {
    var th = (i + .5) / w * 2 * PI, ph = (j + .5) / h * PI, y = -Math.cos(ph), sr = Math.sin(ph), x = -sr * Math.cos(th), z = -sr * Math.sin(th);
    var r = .03 + .05 * Math.max(0, y), g = .03 + .045 * Math.max(0, y), b = .05 + .08 * Math.max(0, y), m;
    if (y > .05) { var px = x / y, pz = z / y; m = box(px, pz, -.4, .5, .6, .45, .15) * 5; r += m; g += m * .95; b += m * .85; m = box(px, pz, 1.9, 0, .15, 1.2, .12) * 3; r += m * .9; g += m * .5; b += m; m = box(px, pz, -2, -.4, .15, 1.2, .12) * 3; r += m * .3; g += m * .9; b += m * .9; m = box(px, pz, 0, -2, 1.4, .12, .1) * 2.4; r += m; g += m * .85; b += m * .6; }
    else { m = Math.pow(Math.max(0, 1 - Math.abs(y + .15) * 2.5), 2) * .12; r += m; g += m * .9; b += m * .8; }
    var o = (j * w + i) * 4; d[o] = toH(r); d[o + 1] = toH(g); d[o + 2] = toH(b); d[o + 3] = toH(1); }
  var t = new THREE.DataTexture(d, w, h, THREE.RGBAFormat, THREE.HalfFloatType); t.mapping = THREE.EquirectangularReflectionMapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
  var pm = new THREE.PMREMGenerator(renderer), rt = pm.fromEquirectangular(t); pm.dispose(); return rt.texture;
}
var PROFILE = [[0, 0], [25, 0], [28, 3], [26, 7], [32, 22], [42, 52], [49, 88], [50, 118], [45, 146], [34, 168], [25, 180], [22, 190], [24, 200], [30, 208], [29.5, 210], [22, 203], [19.5, 192], [0, 190]];

function Pot(canvas, opts) {
  var self = this, renderer; opts = opts || {};
  try { renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true }); } catch (e) { canvas.parentNode.classList.add('nogl'); return; }
  renderer.outputEncoding = THREE.sRGBEncoding; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  var scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, 10, 4000); scene.environment = room(renderer);
  var sun = new THREE.DirectionalLight(0xfff0dc, 1.1); sun.position.set(-260, 520, 340); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); var sc = sun.shadow.camera; sc.left = -260; sc.right = 260; sc.top = 320; sc.bottom = -80; sc.near = 100; sc.far = 1400; sun.shadow.bias = -.0008; sun.shadow.radius = 5; scene.add(sun, new THREE.HemisphereLight(0xdfe6ff, 0x2a2238, .5));
  var kilnL = new THREE.PointLight(0xff6a1a, 0, 900, 1.4); kilnL.position.set(0, 120, 160); scene.add(kilnL);
  /* the banding wheel the pot stands on */
  var wheel = new THREE.Mesh(new THREE.CylinderGeometry(92, 96, 12, 64), new THREE.MeshStandardMaterial({ color: 0x2a2320, roughness: .55, metalness: .3 })); wheel.position.y = -6; wheel.receiveShadow = true; scene.add(wheel);
  var bench = new THREE.Mesh(new THREE.CircleGeometry(900, 64), new THREE.ShadowMaterial({ opacity: .28 })); bench.rotation.x = -PI / 2; bench.position.y = -12; bench.receiveShadow = true; scene.add(bench);
  var outer = new THREE.SplineCurve(PROFILE.slice(3, 14).map(function (p) { return new THREE.Vector2(p[0], p[1]); })).getPoints(90);
  var prof = PROFILE.slice(0, 3).map(function (p) { return new THREE.Vector2(p[0], p[1]); }).concat(outer, PROFILE.slice(14).map(function (p) { return new THREE.Vector2(p[0], p[1]); }));
  var geo = new THREE.LatheGeometry(prof, 128);
  /* lathe texture coordinates run by point; make them run by height so the drawing is not stretched */
  (function () { var pos = geo.attributes.position, uv = geo.attributes.uv; for (var i = 0; i < pos.count; i++) uv.setXY(i, uv.getX(i), Math.min(1, Math.max(0, pos.getY(i) / 210))); uv.needsUpdate = true; })();
  var tex = {}, linesT = new THREE.CanvasTexture(lines); linesT.wrapS = THREE.RepeatWrapping;
  function texFor(s) { var k = s <= 2 ? 0 : s === 3 ? 3 : s <= 5 ? 4 : s <= 7 ? 6 : 8; if (!tex[k]) { tex[k] = new THREE.CanvasTexture(compose(k)); tex[k].encoding = THREE.sRGBEncoding; tex[k].wrapS = THREE.RepeatWrapping; tex[k].anisotropy = 8; } return tex[k]; }
  var mat = new THREE.MeshPhysicalMaterial({ map: texFor(0), roughness: .95, metalness: 0, clearcoat: 0, clearcoatRoughness: .05, iridescence: 0, iridescenceIOR: 1.9, iridescenceThicknessRange: [180, 560], side: THREE.DoubleSide, envMapIntensity: 1 });
  var pot = new THREE.Mesh(geo, mat); pot.castShadow = true; pot.receiveShadow = true; scene.add(pot);
  /* the copper plate and the pottery tissue, for the first steps */
  var plateT = new THREE.CanvasTexture((function () { var c = sheet(), x = c.getContext('2d'); var g = x.createLinearGradient(0, 0, TW, TH); g.addColorStop(0, '#c9773f'); g.addColorStop(.5, '#e8a06a'); g.addColorStop(1, '#a85a2a'); x.fillStyle = g; x.fillRect(0, 0, TW, TH); var t = sheet(), y = t.getContext('2d'); y.drawImage(lines, 0, 0); y.globalCompositeOperation = 'source-in'; y.fillStyle = '#3a1c0c'; y.fillRect(0, 0, TW, TH); x.drawImage(t, 0, 0); return c; })()); plateT.encoding = THREE.sRGBEncoding;
  var plate = new THREE.Mesh(new THREE.BoxGeometry(300, 6, 150), new THREE.MeshStandardMaterial({ map: plateT, metalness: 1, roughness: .32, color: 0xffffff })); plate.position.set(0, 60, 150); plate.rotation.x = PI / 2 - 1.0; plate.castShadow = true; scene.add(plate);
  var tissueT = new THREE.CanvasTexture((function () { var c = sheet(), x = c.getContext('2d'); x.fillStyle = '#f4efe2'; x.fillRect(0, 0, TW, TH); var t = sheet(), y = t.getContext('2d'); y.drawImage(lines, 0, 0); y.globalCompositeOperation = 'source-in'; y.fillStyle = '#3a2a22'; y.fillRect(0, 0, TW, TH); x.drawImage(t, 0, 0); return c; })()); tissueT.encoding = THREE.sRGBEncoding;
  var tg = new THREE.PlaneGeometry(300, 150, 40, 8), tissue = new THREE.Mesh(tg, new THREE.MeshStandardMaterial({ map: tissueT, roughness: .9, side: THREE.DoubleSide, transparent: true, opacity: .94 })); tissue.position.set(0, 64.5, 152); tissue.rotation.x = -1.0; tissue.castShadow = true; scene.add(tissue);
  var stage = opts.stage === undefined ? 0 : opts.stage, shown = -1, fire = 0, spin = 0, dragging = false, lastX = 0, vel = .25, peel = 0, t0 = performance.now(), visible = true, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function apply() {
    mat.map = texFor(stage); mat.roughness = stage >= 6 ? .14 : stage >= 4 ? .88 : .95; mat.clearcoat = stage >= 6 ? 1 : 0; mat.iridescence = stage >= 7 ? 1 : 0;
    if (stage >= 8) { mat.metalnessMap = linesT; mat.metalness = 1; mat.roughnessMap = null; } else { mat.metalnessMap = null; mat.metalness = 0; }
    mat.needsUpdate = true; plate.visible = stage === 1 || stage === 2; tissue.visible = stage === 2; pot.visible = stage !== 1 && stage !== 2; if (stage === 2) peel = 0; shown = stage;
  }
  this.set = function (s, fired) { stage = s; if (fired && !still) { fire = 1; self.lf = 0; } apply(); };
  function size() { var w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  addEventListener('resize', size); size(); apply();
  canvas.addEventListener('pointerdown', function (e) { dragging = true; lastX = e.clientX; try { canvas.setPointerCapture(e.pointerId); } catch (x) { } });
  canvas.addEventListener('pointermove', function (e) { if (!dragging) return; var dx = e.clientX - lastX; lastX = e.clientX; spin += dx * .01; vel = dx * .6; });
  canvas.addEventListener('pointerup', function () { dragging = false; }); canvas.addEventListener('pointercancel', function () { dragging = false; });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(canvas);
  var last = 0;
  function frame(now) {
    requestAnimationFrame(frame); if (!visible) return; var dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
    if (!dragging) { vel += ((still ? 0 : .25) - vel) * Math.min(1, dt * 1.5); spin += vel * dt; }
    pot.rotation.y = spin; wheel.rotation.y = spin;
    var early = stage === 1 || stage === 2, tx = 0, ty = early ? 96 : 104, dist = early ? (cam.aspect < .9 ? 1500 : 1050) : (cam.aspect < .9 ? 760 : 600), hgt = early ? 420 : 170;
    cam.position.lerp(new THREE.Vector3(0, hgt, dist), Math.min(1, dt * 3)); cam.lookAt(tx, ty, early ? 60 : 0);
    if (tissue.visible) { peel = Math.min(1, peel + dt * .35); var p = tg.attributes.position; for (var i = 0; i < p.count; i++) { var x = p.getX(i), u = (x + 150) / 300, lift = Math.max(0, peel * 1.6 - u); p.setZ(i, lift * lift * 90); } p.needsUpdate = true; tg.computeVertexNormals(); }
    if (fire > 0) { fire = Math.max(0, fire - Math.min(.25, (now - (self.lf || now)) / 1000) * .45); self.lf = now; var k = Math.sin(fire * PI); mat.emissive.setRGB(k * 1.6, k * .5, k * .08); kilnL.intensity = k * 6; renderer.toneMappingExposure = 1.1 + k * .3; } else if (kilnL.intensity) { kilnL.intensity = 0; mat.emissive.setRGB(0, 0, 0); renderer.toneMappingExposure = 1.1; }
    renderer.render(scene, cam);
  }
  requestAnimationFrame(frame);
}

/* ------------------------------------------------------------------ wire up the page */
var cover = document.getElementById('coverPot'); if (cover) new Pot(cover, { stage: 9 });
var demoC = document.getElementById('kilnPot');
if (demoC) {
  var demo = new Pot(demoC, { stage: 0 }), steps = [].slice.call(document.querySelectorAll('#steps li')), cur = 0, cap = document.getElementById('stepCap'), num = document.getElementById('stepNum');
  var STAGE = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], FIRED = { 0: 1, 5: 1, 6: 1, 7: 1, 9: 1 };
  function go(i) { cur = Math.max(0, Math.min(steps.length - 1, i)); steps.forEach(function (li, k) { li.classList.toggle('on', k === cur); li.classList.toggle('done', k < cur); li.setAttribute('aria-current', k === cur ? 'step' : 'false'); });
    if (demo.set) demo.set(STAGE[cur], FIRED[cur]); num.textContent = (cur + 1) + ' of ' + steps.length; cap.innerHTML = steps[cur].querySelector('.what').innerHTML;
    document.getElementById('prevStep').disabled = cur === 0; document.getElementById('nextStep').disabled = cur === steps.length - 1; }
  steps.forEach(function (li, k) { li.addEventListener('click', function () { go(k); }); li.tabIndex = 0; li.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(k); } }); });
  document.getElementById('prevStep').onclick = function () { go(cur - 1); }; document.getElementById('nextStep').onclick = function () { go(cur + 1); };
  go(0);
}
})();
