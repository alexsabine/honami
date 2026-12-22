/* The making of a Fairyland plate, step by step, in three dimensions.
   Every surface shown comes from one photograph: the Walters Art Museum's plate 48.2754 (Creative Commons Zero).
   The earlier stages are worked back from that photograph by computer: the gold is lifted off, the colour dulled, the lines kept. */
(function () {
'use strict';
var box = document.getElementById('kilnBox'), canvas = document.getElementById('kilnPot');
if (!canvas || typeof THREE === 'undefined') { if (box) box.classList.add('nogl'); return; }
var PI = Math.PI, N = 1024, R = 135;
var STEPS = [
  ['Make it, and fire it once', 'First firing: biscuit', 'The plate is made in bone china and fired to a hard, white, unglazed “biscuit”.'],
  ['Engrave the design on copper', '', 'Daisy’s drawing is cut into a copper plate, in reverse. Every line that will end up on the ware is a groove in the metal.'],
  ['Print it onto tissue', '', 'The copper is warmed and charged with colour mixed in oil. Damp pottery tissue goes over it and through a roller press, and comes away carrying the design.'],
  ['Transfer it to the plate', '', 'The printed tissue is rubbed down onto the biscuit. The plate goes into water, the paper floats off, and the outline stays.'],
  ['Paint and sponge the colours', '', 'The painting shop fills in the colours under the glaze, often dabbing with small sponges. At this stage they look chalky and dull.'],
  ['Fire to set the colours', 'Firing', 'A firing fixes the colour so that the glaze will not disturb it.'],
  ['Dip in glaze, and fire again', 'Firing: glost', 'The plate is dipped in lead glaze and fired hot. It comes out glassy, and the colours deepen.'],
  ['Lay on the lustre, and fire low', 'Firing: lustre', 'Lustre goes on over the glaze and is fired at a low heat. The metals in it leave a film thin enough to split the light.'],
  ['Print the gold', '', 'The outlines are printed once more in a sticky paste, and gold powder is dabbed on with cotton wool so that it clings to the print.'],
  ['Fire the gold, coolest of all', 'Final firing', 'The last and gentlest firing fixes the gold without burning it away. The plate is finished: this is the photograph itself.']
];
function load(src) { return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = src; }); }
function cv() { var c = document.createElement('canvas'); c.width = c.height = N; return c; }

Promise.all(['img/plate-full.jpg', 'img/plate-nogold.jpg', 'img/plate-gold.jpg', 'img/plate-lines.jpg'].map(load)).then(start).catch(function () { box.classList.add('nogl'); });

function start(im) {
  var renderer; try { renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true }); } catch (e) { box.classList.add('nogl'); return; }
  renderer.outputEncoding = THREE.sRGBEncoding; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  /* line art as a transparent layer */
  var lineA = cv(), lx = lineA.getContext('2d'); lx.drawImage(im[3], 0, 0, N, N); var d = lx.getImageData(0, 0, N, N), p = d.data;
  for (var i = 0; i < p.length; i += 4) { var a = p[i]; p[i] = p[i + 1] = p[i + 2] = 255; p[i + 3] = a < 40 ? 0 : a; } lx.putImageData(d, 0, 0);
  function inked(col) { var c = cv(), x = c.getContext('2d'); x.drawImage(lineA, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, N, N); return c; }
  function biscuit() { var c = cv(), x = c.getContext('2d'); x.fillStyle = '#ece5d6'; x.fillRect(0, 0, N, N); for (var k = 0; k < 9000; k++) { x.fillStyle = 'rgba(120,105,80,' + (.02 + Math.random() * .05) + ')'; x.fillRect(Math.random() * N, Math.random() * N, 2, 2); } return c; }
  function T(c, srgb) { var t = new THREE.CanvasTexture(c); if (srgb !== false) t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; return t; }
  var bis = biscuit(), skins = {};
  skins.bis = T(bis);
  (function () { var c = cv(), x = c.getContext('2d'); x.drawImage(bis, 0, 0); x.globalAlpha = .9; x.drawImage(inked('#3a2a22'), 0, 0); skins.print = T(c); })();
  (function () { var c = cv(), x = c.getContext('2d'); x.drawImage(im[1], 0, 0, N, N); x.fillStyle = 'rgba(236,229,214,.34)'; x.fillRect(0, 0, N, N); x.globalAlpha = .45; x.drawImage(inked('#20141a'), 0, 0); skins.under = T(c); })();
  (function () { var c = cv(), x = c.getContext('2d'); x.drawImage(im[1], 0, 0, N, N); skins.glazed = T(c); })();
  (function () { var c = cv(), x = c.getContext('2d'); x.drawImage(im[0], 0, 0, N, N); skins.full = T(c); })();
  (function () { var c = cv(), x = c.getContext('2d'); x.drawImage(im[2], 0, 0, N, N); skins.gold = T(c, false); })();
  var copperT = (function () { var c = cv(), x = c.getContext('2d'), g = x.createLinearGradient(0, 0, N, N); g.addColorStop(0, '#c9773f'); g.addColorStop(.5, '#e8a06a'); g.addColorStop(1, '#a85a2a'); x.fillStyle = g; x.fillRect(0, 0, N, N); x.translate(N, 0); x.scale(-1, 1); x.drawImage(inked('#3a1c0c'), 0, 0); return T(c); })();
  var tissueT = (function () { var c = cv(), x = c.getContext('2d'); x.fillStyle = '#f4efe2'; x.fillRect(0, 0, N, N); x.drawImage(inked('#3a2a22'), 0, 0); return T(c); })();

  var scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, 10, 4000);
  scene.environment = room(renderer);
  var sun = new THREE.DirectionalLight(0xfff0dc, 1.35); sun.position.set(-240, 520, 260); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); var sc = sun.shadow.camera; sc.left = -260; sc.right = 260; sc.top = 260; sc.bottom = -260; sc.near = 100; sc.far = 1400; sun.shadow.bias = -.0008; sun.shadow.radius = 5;
  scene.add(sun, new THREE.HemisphereLight(0xdfe6ff, 0x2a2238, .5));
  var kilnL = new THREE.PointLight(0xff6a1a, 0, 900, 1.4); kilnL.position.set(0, 160, 120); scene.add(kilnL);
  var wheel = new THREE.Mesh(new THREE.CylinderGeometry(112, 118, 12, 72), new THREE.MeshStandardMaterial({ color: 0x2a2320, roughness: .5, metalness: .35 })); wheel.position.y = -15; wheel.receiveShadow = true;
  var bench = new THREE.Mesh(new THREE.CircleGeometry(1200, 64), new THREE.ShadowMaterial({ opacity: .3 })); bench.rotation.x = -PI / 2; bench.position.y = -21; bench.receiveShadow = true; scene.add(bench);
  /* the plate: its face carries the photograph, laid flat as the camera saw it */
  function lathe(pts, planar) { var g = new THREE.LatheGeometry(pts.map(function (q) { return new THREE.Vector2(q[0] * R, q[1]); }), 144), pos = g.attributes.position, uv = g.attributes.uv;
    if (planar) { for (var k = 0; k < pos.count; k++) uv.setXY(k, .5 + pos.getX(k) / (2 * R), .5 - pos.getZ(k) / (2 * R)); uv.needsUpdate = true; } return g; }
  var face = [[0, 0], [.2, 0], [.4, 0], [.58, .2], [.64, 1.2], [.68, 4], [.71, 8.5], [.735, 12.5], [.77, 15], [.86, 17.6], [.95, 19.6], [.992, 20.4], [1, 20.2]];
  var back = [[1, 20.2], [.997, 19.2], [.95, 17], [.84, 14], [.74, 9], [.68, 2], [.6, -4.5], [.47, -6], [.47, -9], [.44, -9], [.44, -5], [.2, -5], [0, -5]];
  var mat = new THREE.MeshPhysicalMaterial({ map: skins.bis, roughness: .95, metalness: 0, clearcoat: 0, clearcoatRoughness: .04, iridescence: 0, iridescenceIOR: 1.8, iridescenceThicknessRange: [200, 520], side: THREE.DoubleSide, envMapIntensity: .3, specularIntensity: .5 });
  var matB = new THREE.MeshPhysicalMaterial({ color: 0xf1ece0, roughness: .95, clearcoat: 0, side: THREE.DoubleSide });
  var plate = new THREE.Group(), top = new THREE.Mesh(lathe(face, true), mat), under = new THREE.Mesh(lathe(back, false), matB); top.castShadow = top.receiveShadow = under.castShadow = true; plate.add(top, under, wheel); plate.position.y = 9; scene.add(plate);
  var copper = new THREE.Mesh(new THREE.BoxGeometry(300, 8, 300), [0, 1, 2, 3, 4, 5].map(function (k) { return new THREE.MeshStandardMaterial({ map: k === 2 ? copperT : null, color: k === 2 ? 0xffffff : 0xb86a38, metalness: 1, roughness: .34 }); })); copper.castShadow = true; scene.add(copper);
  var tg = new THREE.PlaneGeometry(300, 300, 48, 1), tissue = new THREE.Mesh(tg, new THREE.MeshStandardMaterial({ map: tissueT, roughness: .92, side: THREE.DoubleSide, transparent: true, opacity: .95 })); tissue.rotation.x = -PI / 2; tissue.position.y = 5; tissue.castShadow = true; scene.add(tissue);

  var stage = 0, fire = 0, lf = 0, yaw = 0, pitch = 0, dragging = false, lx0 = 0, ly0 = 0, peel = 0, visible = true, still = matchMedia('(prefers-reduced-motion: reduce)').matches, t = 0;
  function apply() {
    var s = stage; mat.map = s < 3 ? skins.bis : s === 3 ? skins.print : s < 6 ? skins.under : s < 8 ? skins.glazed : skins.full;
    var glazed = s >= 6; mat.roughness = glazed ? .13 : s >= 4 ? .9 : .95; mat.clearcoat = glazed ? .55 : 0; mat.envMapIntensity = glazed ? .1 : .3; mat.iridescence = s >= 7 ? .18 : 0;
    mat.metalnessMap = s >= 8 ? skins.gold : null; mat.metalness = s >= 8 ? 1 : 0; mat.needsUpdate = true;
    matB.roughness = glazed ? .15 : .95; matB.clearcoat = glazed ? 1 : 0; matB.needsUpdate = true;
    var press = s === 1 || s === 2; plate.visible = !press; copper.visible = press; tissue.visible = s === 2; if (s === 2) peel = 0;
  }
  function size() { var w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  if ('ResizeObserver' in window) new ResizeObserver(size).observe(canvas); else addEventListener('resize', size); size();
  canvas.addEventListener('pointerdown', function (e) { dragging = true; lx0 = e.clientX; ly0 = e.clientY; try { canvas.setPointerCapture(e.pointerId); } catch (x) { } });
  canvas.addEventListener('pointermove', function (e) { if (!dragging) return; yaw += (e.clientX - lx0) * .01; pitch = Math.max(-.5, Math.min(2.6, pitch + (e.clientY - ly0) * .008)); lx0 = e.clientX; ly0 = e.clientY; });
  ['pointerup', 'pointercancel'].forEach(function (n) { canvas.addEventListener(n, function () { dragging = false; }); });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(canvas);
  var last = 0;
  function frame(now) {
    requestAnimationFrame(frame); if (!visible || !canvas.clientWidth) return; var dt = Math.min(.05, (now - last) / 1000 || .016); last = now; if (!still) t += dt;
    if (!dragging) { yaw *= 1 - Math.min(1, dt * .25); pitch *= 1 - Math.min(1, dt * .25); }
    plate.rotation.set(pitch + Math.sin(t * .43) * .07, yaw + Math.sin(t * .31) * .32, 0); copper.rotation.y = tissue.rotation.z = Math.sin(t * .31) * .2;
    var far = (cam.aspect < 1 ? 250 / cam.aspect : 250) * (stage === 1 || stage === 2 ? 3.2 : 2.25); cam.position.set(0, far * .78, far * .62); cam.lookAt(0, 6, 0);
    if (tissue.visible) { peel = Math.min(1, peel + dt * .3); var q = tg.attributes.position; for (var k = 0; k < q.count; k++) { var u = (q.getX(k) + 150) / 300, lift = Math.max(0, peel * 1.7 - u); q.setZ(k, lift * lift * 110); } q.needsUpdate = true; tg.computeVertexNormals(); }
    if (fire > 0) { fire = Math.max(0, fire - Math.min(.25, (now - (lf || now)) / 1000) * .45); lf = now; var g = Math.sin(fire * PI); mat.emissive.setRGB(g * 1.5, g * .45, g * .07); matB.emissive.setRGB(g * 1.5, g * .45, g * .07); kilnL.intensity = g * 6; renderer.toneMappingExposure = 1.05 + g * .3; }
    else if (kilnL.intensity) { kilnL.intensity = 0; mat.emissive.setRGB(0, 0, 0); matB.emissive.setRGB(0, 0, 0); renderer.toneMappingExposure = 1.05; }
    renderer.render(scene, cam);
  }
  requestAnimationFrame(frame);
  var FIRED = { 0: 1, 5: 1, 6: 1, 7: 1, 9: 1 }, cap = document.getElementById('stepCap'), num = document.getElementById('stepNum'), prev = document.getElementById('prevStep'), next = document.getElementById('nextStep');
  function go(n) { stage = Math.max(0, Math.min(9, n)); apply(); if (FIRED[stage] && !still) { fire = 1; lf = 0; }
    cap.innerHTML = '<b>' + (stage + 1) + '. ' + STEPS[stage][0] + '</b>' + (STEPS[stage][1] ? '<i>' + STEPS[stage][1] + '</i>' : '') + '<span>' + STEPS[stage][2] + '</span>';
    num.textContent = (stage + 1) + ' of 10'; prev.disabled = stage === 0; next.disabled = stage === 9; }
  prev.onclick = function () { go(stage - 1); }; next.onclick = function () { go(stage + 1); }; go(0);
  window.KILN = { go: go };
}

function room(renderer) {
  var w = 256, h = 128, d = new Uint16Array(w * h * 4), toH = THREE.DataUtils.toHalfFloat;
  function bx(px, pz, cx, cz, hx, hz, s) { var ax = Math.max(Math.abs(px - cx) - hx, 0), az = Math.max(Math.abs(pz - cz) - hz, 0); return Math.exp(-(ax * ax + az * az) / (s * s)); }
  for (var j = 0; j < h; j++) for (var i = 0; i < w; i++) {
    var th = (i + .5) / w * 2 * PI, ph = (j + .5) / h * PI, y = -Math.cos(ph), sr = Math.sin(ph), x = -sr * Math.cos(th), z = -sr * Math.sin(th);
    var r = .03 + .05 * Math.max(0, y), g = .03 + .045 * Math.max(0, y), b = .05 + .08 * Math.max(0, y), m;
    if (y > .05) { var px = x / y, pz = z / y; m = bx(px, pz, -.5, -.5, .5, .4, .18) * 4.5; r += m; g += m * .95; b += m * .85; m = bx(px, pz, 1.9, 0, .15, 1.2, .12) * 2.6; r += m * .9; g += m * .5; b += m; m = bx(px, pz, -2, .4, .15, 1.2, .12) * 2.6; r += m * .3; g += m * .9; b += m * .9; m = bx(px, pz, 0, 2, 1.4, .12, .1) * 2; r += m; g += m * .85; b += m * .6; }
    else { m = Math.pow(Math.max(0, 1 - Math.abs(y + .15) * 2.5), 2) * .12; r += m; g += m * .9; b += m * .8; }
    var o = (j * w + i) * 4; d[o] = toH(r); d[o + 1] = toH(g); d[o + 2] = toH(b); d[o + 3] = toH(1); }
  var t = new THREE.DataTexture(d, w, h, THREE.RGBAFormat, THREE.HalfFloatType); t.mapping = THREE.EquirectangularReflectionMapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
  var pm = new THREE.PMREMGenerator(renderer), rt = pm.fromEquirectangular(t); pm.dispose(); return rt.texture;
}
})();
