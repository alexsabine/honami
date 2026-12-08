// Canvas-drawn textures for the dial, rings and timber of the 3D clock.
import * as THREE from 'three';

const TAU = Math.PI * 2;
const FELL = '"IM Fell English", Georgia, serif';

function canvas(w, h = w) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function tex(c, srgb = true) {
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function rnd(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

function brassGround(ctx, w, h, base, seed, circular = false) {
  ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
  const r = rnd(seed);
  if (circular) {
    for (let i = 0; i < 900; i++) {
      const rad = r() * w * 0.72, a0 = r() * TAU, len = 0.2 + r() * 1.2;
      ctx.strokeStyle = r() > 0.5 ? `rgba(255,240,190,${0.03 + r() * 0.05})` : `rgba(60,40,10,${0.03 + r() * 0.05})`;
      ctx.lineWidth = 0.6 + r() * 1.4; ctx.beginPath(); ctx.arc(w / 2, h / 2, rad, a0, a0 + len); ctx.stroke();
    }
  } else {
    for (let i = 0; i < 1400; i++) {
      const y = r() * h, x = r() * w, len = 40 + r() * 260;
      ctx.strokeStyle = r() > 0.5 ? `rgba(255,240,190,${0.02 + r() * 0.04})` : `rgba(60,40,10,${0.02 + r() * 0.05})`;
      ctx.lineWidth = 0.5 + r(); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y + (r() - 0.5) * 3); ctx.stroke();
    }
  }
  // tarnish blooms
  for (let i = 0; i < 26; i++) {
    const x = r() * w, y = r() * h, rad = 30 + r() * 160;
    const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
    g.addColorStop(0, `rgba(70,45,10,${0.04 + r() * 0.07})`); g.addColorStop(1, 'rgba(70,45,10,0)');
    ctx.fillStyle = g; ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
}

/** Square dial plate, 305 mm. Matted centre, ringed winding holes, date aperture, photographed spandrels in the corners. */
export function dialPlateTexture(spandrels) {
  const S = 1536, c = canvas(S), ctx = c.getContext('2d'), k = S / 0.305; // px per metre
  brassGround(ctx, S, S, '#b6904a', 11);
  const cx = S / 2, cy = S / 2;
  // spandrels (real photographs of this dial's corner castings)
  const sp = 0.082 * k;
  const put = (img, x, y) => { if (img) ctx.drawImage(img, x, y, sp, sp); };
  put(spandrels.tl, 0, 0); put(spandrels.tr, S - sp, 0); put(spandrels.bl, 0, S - sp); put(spandrels.br, S - sp, S - sp);
  // matting: thousands of tiny punch marks
  const R = 0.086 * k, r = rnd(5);
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.clip();
  ctx.fillStyle = '#a8813a'; ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
  for (let i = 0; i < 52000; i++) {
    const x = cx + (r() * 2 - 1) * R, y = cy + (r() * 2 - 1) * R, d = r();
    ctx.fillStyle = d > 0.55 ? `rgba(255,232,160,${0.10 + r() * 0.22})` : `rgba(50,32,8,${0.12 + r() * 0.25})`;
    ctx.fillRect(x, y, 1.6 + r() * 1.6, 1.6 + r() * 1.6);
  }
  ctx.restore();
  // turned rings round the winding holes and the seconds dial seat; bevel round the date window
  ctx.strokeStyle = 'rgba(40,25,5,.55)';
  for (const [x, y, rr] of [[0.048, 0.011, 0.0095], [-0.048, 0.011, 0.0095]]) {
    for (const q of [rr, rr * 0.78]) { ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx + x * k, cy + y * k, q * k, 0, TAU); ctx.stroke(); }
  }
  const dw = 0.0115 * k, dx = cx, dy = cy + 0.064 * k;
  ctx.fillStyle = '#caa257'; ctx.fillRect(dx - dw, dy - dw, dw * 2, dw * 2);
  ctx.strokeStyle = 'rgba(40,25,5,.7)'; ctx.lineWidth = 3; ctx.strokeRect(dx - dw, dy - dw, dw * 2, dw * 2);
  ctx.strokeStyle = 'rgba(255,240,190,.4)'; ctx.lineWidth = 2; ctx.strokeRect(dx - dw + 5, dy - dw + 5, dw * 2 - 10, dw * 2 - 10);
  return tex(c);
}

function radial(ctx, cx, cy, ang, rad, fn) { ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang); ctx.translate(0, -rad); fn(); ctx.restore(); }

/** Chapter ring: outer radius 149 mm, inner 84.5 mm. Canvas spans 300 mm. */
export function chapterRingTexture() {
  const S = 2048, c = canvas(S), ctx = c.getContext('2d'), k = S / 0.30, cx = S / 2, cy = S / 2;
  brassGround(ctx, S, S, '#d2b468', 23, true);
  const ink = '#16120b';
  const circ = (rm, lw) => { ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(cx, cy, rm * k, 0, TAU); ctx.stroke(); };
  ctx.strokeStyle = ink; ctx.fillStyle = ink;
  circ(0.1475, 3); circ(0.1335, 2.5); circ(0.1295, 2.5); circ(0.0895, 2.5); circ(0.0862, 3);
  // minute track
  for (let i = 0; i < 60; i++) radial(ctx, cx, cy, (i / 60) * TAU, 0.1335 * k, () => { ctx.fillRect(-1.5, 0, 3, 0.004 * k); });
  // quarter-hour track on the inner edge
  for (let i = 0; i < 48; i++) radial(ctx, cx, cy, (i / 48) * TAU, 0.0895 * k, () => { ctx.fillRect(-1.2, 0, 2.4, 0.0033 * k); });
  // Arabic five-minute figures, heads outward
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = `italic ${Math.round(0.0105 * k)}px ${FELL}`;
  for (let i = 1; i <= 12; i++) {
    if (i === 6) continue; // 30 gives way to nothing; the signature flanks it
    radial(ctx, cx, cy, (i / 12) * TAU, 0.1405 * k, () => ctx.fillText(String(i * 5), 0, 0));
  }
  radial(ctx, cx, cy, Math.PI, 0.1405 * k, () => ctx.fillText('30', 0, 0));
  // small arrow marks by each five-minute figure
  // Roman hours, feet to the centre
  const numerals = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  const h = 0.036 * k;
  numerals.forEach((n, i) => radial(ctx, cx, cy, (i / 12) * TAU, 0.1095 * k, () => drawRoman(ctx, n, h)));
  // half-hour markers: a cross with arrow heads
  for (let i = 0; i < 12; i++) radial(ctx, cx, cy, ((i + 0.5) / 12) * TAU, 0.109 * k, () => {
    const a = 0.011 * k; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(0, -a * 1.5); ctx.lineTo(0, a * 1.5); ctx.moveTo(-a * 0.9, 0); ctx.lineTo(a * 0.9, 0); ctx.stroke();
    for (const [x, y, rot] of [[0, -a * 1.5, 0], [0, a * 1.5, Math.PI], [-a * 0.9, 0, -Math.PI / 2], [a * 0.9, 0, Math.PI / 2]]) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); ctx.moveTo(0, -7); ctx.lineTo(5, 5); ctx.lineTo(-5, 5); ctx.closePath(); ctx.fill(); ctx.restore();
    }
  });
  // the signature, either side of VI, reading from below
  ctx.font = `italic ${Math.round(0.0094 * k)}px ${FELL}`;
  arcText(ctx, cx, cy, 'S. De Charmes', 0.1402 * k, Math.PI + 0.262, true);
  arcText(ctx, cx, cy, 'London', 0.1402 * k, Math.PI - 0.262, true);
  return tex(c);
}

function arcText(ctx, cx, cy, str, rad, centreAng, inward) {
  // text centred on centreAng (clockwise from 12), heads towards the centre when inward
  const widths = [...str].map((ch) => ctx.measureText(ch).width + 1.5);
  const total = widths.reduce((a, b) => a + b, 0);
  let a = centreAng + (inward ? 1 : -1) * (total / 2) / rad;
  [...str].forEach((ch, i) => {
    const half = widths[i] / 2 / rad; a += (inward ? -1 : 1) * half;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(a); ctx.translate(0, -rad); if (inward) ctx.rotate(Math.PI); ctx.fillText(ch, 0, 0); ctx.restore();
    a += (inward ? -1 : 1) * half;
  });
}

function drawRoman(ctx, str, h) {
  // engraved numerals: thick and thin strokes with slab serifs, heads outward
  const thick = h * 0.17, thin = h * 0.045, gap = h * 0.09;
  const glyphW = { I: thick, V: h * 0.5, X: h * 0.52 };
  const parts = [...str]; const W = parts.reduce((a, ch) => a + glyphW[ch], 0) + gap * (parts.length - 1);
  let x = -W / 2; const top = -h / 2, bot = h / 2;
  const quad = (x1, x2, x3, x4) => { ctx.beginPath(); ctx.moveTo(x1, top); ctx.lineTo(x2, top); ctx.lineTo(x3, bot); ctx.lineTo(x4, bot); ctx.closePath(); ctx.fill(); };
  for (const ch of parts) {
    const w = glyphW[ch];
    if (ch === 'I') quad(x, x + thick, x + thick, x);
    if (ch === 'V') { quad(x, x + thick, x + w / 2 + thick * 0.35, x + w / 2 - thick * 0.45); quad(x + w - thin, x + w, x + w / 2 + thin * 0.2, x + w / 2 - thin * 0.9); }
    if (ch === 'X') { quad(x, x + thick, x + w, x + w - thick); quad(x + w - thin, x + w, x + thin, x); }
    x += w + gap;
  }
  ctx.fillRect(-W / 2 - thin, top - thin * 0.6, W + thin * 2, thin * 1.1);
  ctx.fillRect(-W / 2 - thin, bot - thin * 0.5, W + thin * 2, thin * 1.1);
}

/** Seconds ring, outer radius 33 mm; canvas spans 68 mm. */
export function secondsRingTexture() {
  const S = 512, c = canvas(S), ctx = c.getContext('2d'), k = S / 0.068, cx = S / 2, cy = S / 2;
  brassGround(ctx, S, S, '#d6b96e', 31, true);
  ctx.strokeStyle = ctx.fillStyle = '#16120b';
  for (const [rm, lw] of [[0.0325, 2], [0.0262, 1.5], [0.0232, 2]]) { ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(cx, cy, rm * k, 0, TAU); ctx.stroke(); }
  for (let i = 0; i < 60; i++) radial(ctx, cx, cy, (i / 60) * TAU, 0.0262 * k, () => ctx.fillRect(-0.8, 0, 1.6, (i % 5 ? 0.0016 : 0.003) * k));
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `italic ${Math.round(0.0046 * k)}px ${FELL}`;
  for (let i = 1; i <= 6; i++) radial(ctx, cx, cy, (i / 6) * TAU, 0.0297 * k, () => ctx.fillText(String(i * 10), 0, 0));
  return tex(c);
}

/** Date ring: 31 figures; mean radius 64 mm; canvas spans 150 mm. Figure n sits n-1 steps clockwise from the bottom. */
export function dateRingTexture() {
  const S = 1024, c = canvas(S), ctx = c.getContext('2d'), k = S / 0.15, cx = S / 2, cy = S / 2;
  brassGround(ctx, S, S, '#cfae62', 41, true);
  ctx.fillStyle = ctx.strokeStyle = '#16120b'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = `${Math.round(0.0105 * k)}px ${FELL}`;
  for (let i = 0; i < 31; i++) {
    const a = Math.PI + (i / 31) * TAU; // bottom, then clockwise
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(a); ctx.translate(0, -0.064 * k); ctx.rotate(Math.PI); ctx.fillText(String(i + 1), 0, 0); ctx.restore();
  }
  return tex(c);
}

/** Quarter-sawn oak for the carcass, backboard and seat-board. */
export function oakTexture() {
  const S = 512, c = canvas(S), ctx = c.getContext('2d'), r = rnd(77);
  ctx.fillStyle = '#6d4c2a'; ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 520; i++) {
    const x = r() * S; ctx.strokeStyle = r() > 0.5 ? `rgba(40,22,8,${0.05 + r() * 0.16})` : `rgba(190,140,80,${0.04 + r() * 0.1})`;
    ctx.lineWidth = 0.5 + r() * 2.2; ctx.beginPath(); ctx.moveTo(x, 0);
    for (let y = 0; y <= S; y += 32) ctx.lineTo(x + Math.sin(y * 0.01 + i) * 3 + (r() - 0.5) * 2, y);
    ctx.stroke();
  }
  for (let i = 0; i < 70; i++) { // medullary rays
    const x = r() * S, y = r() * S; ctx.fillStyle = `rgba(215,170,105,${0.08 + r() * 0.12})`;
    ctx.save(); ctx.translate(x, y); ctx.rotate(0.9 + r() * 0.5); ctx.fillRect(0, 0, 14 + r() * 28, 1.5 + r() * 2.5); ctx.restore();
  }
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}

/** Black japan with scribbled gilt leaf-work, for mouldings the photographs do not cover. */
export function giltSprayTexture(seed = 3, density = 60) {
  const W = 1024, H = 256, c = canvas(W, H), ctx = c.getContext('2d'), r = rnd(seed);
  ctx.fillStyle = '#0c0b09'; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 260; i++) { ctx.strokeStyle = `rgba(255,255,255,${r() * 0.025})`; ctx.beginPath(); const y = r() * H; ctx.moveTo(0, y); ctx.lineTo(W, y + (r() - 0.5) * 6); ctx.stroke(); }
  for (let i = 0; i < density; i++) {
    const x = r() * W, y = H * (0.25 + r() * 0.5), a = (r() - 0.5) * 1.6, n = 3 + Math.floor(r() * 4);
    ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    ctx.strokeStyle = `rgba(214,160,70,${0.55 + r() * 0.3})`; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-30, 0); ctx.quadraticCurveTo(0, -10, 34, 0); ctx.stroke();
    for (let j = 0; j < n; j++) {
      const lx = -24 + j * (52 / n), up = j % 2 ? 1 : -1;
      ctx.fillStyle = `rgba(${200 + r() * 30},${140 + r() * 40},60,${0.6 + r() * 0.35})`;
      ctx.beginPath(); ctx.ellipse(lx, up * 9, 9 + r() * 4, 3.2, up * 0.7, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}

export function loadImage(url) {
  return new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = url; });
}
export function loadTexture(url) {
  return new Promise((res) => new THREE.TextureLoader().load(url, (t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; res(t); }, undefined, () => res(null)));
}
