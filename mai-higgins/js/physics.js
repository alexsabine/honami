// Mai Higgins — the physics labs. Mounted by the Workings tab under the 3D model.
// Public API:  init(root)  ·  show()  ·  hide()
// Pure 2D canvas + SVG, one requestAnimationFrame scheduler, no libraries.
const TAU = Math.PI * 2, G = 9.81, L_MAI = 0.994, DEG = Math.PI / 180;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => t * t * (3 - 2 * t);
const mh = () => window.MH || {};
const C = {
  brass: '#c8a44e', brassHi: '#f3dfa0', brassLo: '#7d5f1c', brassDim: '#96772e',
  steel: '#44648a', steelHi: '#9dbddc', steelLo: '#1c2c40',
  gold: '#e0ae35', pale: '#f4e6b8', bright: '#ffe9a6', dim: '#8d7f5c', faint: 'rgba(224,174,53,.28)',
  verm: '#d9603f', cel: '#9dc0b7', japan: '#0f0d0a', japan2: '#1b1712', lead: '#565a5c', leadHi: '#8a8f90', gut: '#d8c9a0',
};
const FELL = '"IM Fell English","Iowan Old Style",Georgia,serif', CAPS = '"IM Fell English SC","IM Fell English",Georgia,serif';

/* ── one scheduler for every lab ───────────────────────────────────────────── */
const labs = [];
let raf = 0, lastT = 0, shown = false, motion = true;
function addLab(el, tick) {
  const lab = { el, tick, vis: false };
  labs.push(lab);
  const m = mh();
  if (m.whenVisible) m.whenVisible(el, (v) => { lab.vis = v; kick(); });
  else { lab.vis = true; }
  return lab;
}
function frame(t) {
  raf = 0;
  if (!live()) return;
  const dt = motion ? Math.min(0.05, Math.max(0, (t - lastT) / 1000)) : 0;
  lastT = t;
  let any = false;
  for (const l of labs) if (l.vis) { any = true; try { l.tick(dt); } catch (e) { console.error(e); l.vis = false; } }
  if (any && live()) raf = requestAnimationFrame(frame);
}
function kick() { if (!raf && live()) { lastT = performance.now(); raf = requestAnimationFrame(frame); } }

/* ── a canvas that keeps a fixed drawing size (W×H units) at any width and pixel ratio ── */
function mkStage(host, W, H, alt) {
  const cv = document.createElement('canvas');
  cv.setAttribute('role', 'img');
  host.append(cv);
  const st = { cv, ctx: cv.getContext('2d'), W, H, s: 1, k: 1, narrow: false };
  let lw = -1;
  function fit() {
    const w = host.clientWidth; if (w < 20 || w === lw) return; lw = w;
    st.narrow = !!alt && w < alt.below;
    st.W = st.narrow ? alt.W : W; st.H = st.narrow ? alt.H : H;
    const dpr = Math.min(2.5, window.devicePixelRatio || 1);
    st.s = w / st.W; st.k = st.s * dpr;
    cv.style.width = w + 'px'; cv.style.height = Math.round(w * st.H / st.W) + 'px';
    cv.width = Math.round(w * dpr); cv.height = Math.round(w * st.H / st.W * dpr);
    if (st.onfit) st.onfit();
  }
  new ResizeObserver(fit).observe(host); fit();
  st.fit = fit;
  st.begin = () => { fit(); st.ctx.setTransform(st.k, 0, 0, st.k, 0, 0); st.ctx.clearRect(0, 0, st.W, st.H); return st.ctx; };
  st.pt = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / st.s, (e.clientY - r.top) / st.s]; };
  st.fs = (px) => Math.max(px, 11.5 / st.s);
  return st;
}
function label(ctx, st, text, x, y, o = {}) {
  ctx.save();
  ctx.font = `${o.italic ? 'italic ' : ''}400 ${st.fs(o.size || 14)}px ${o.caps ? CAPS : FELL}`;
  ctx.textAlign = o.align || 'left'; ctx.textBaseline = o.base || 'alphabetic';
  if (o.caps && 'letterSpacing' in ctx) ctx.letterSpacing = '0.06em';
  ctx.fillStyle = o.color || C.pale; ctx.fillText(text, x, y);
  ctx.restore();
}

/* ── brass wheels and steel pinions ──────────────────────────────────────────── */
const gearCache = new Map();
/** r = pitch radius, n = teeth. Returns {ring, web, r, n}: Path2D toothed ring (even-odd) and crossings+hub. */
function gearShape(r, n, o = {}) {
  const key = [r, n, o.solid ? 1 : 0, o.spokes || 0, o.depth || 0, o.hub || 0].join('|');
  let g = gearCache.get(key); if (g) return g;
  const p = TAU / n, depth = o.depth || Math.min(r * 0.2, Math.max(2.2, r * p * 0.72));
  const ro = r + depth * 0.5, ri = r - depth * 0.55;
  const ring = new Path2D();
  for (let i = 0; i < n; i++) {
    const a = i * p;
    const pts = [[ri, a - 0.33 * p], [ro, a - 0.13 * p], [ro, a + 0.13 * p], [ri, a + 0.33 * p]];
    pts.forEach(([rad, an], j) => { const x = rad * Math.cos(an), y = rad * Math.sin(an); if (i === 0 && j === 0) ring.moveTo(x, y); else ring.lineTo(x, y); });
  }
  ring.closePath();
  const web = new Path2D();
  if (!o.solid) {
    const rim = ri - Math.max(2.5, r * 0.11), hub = o.hub || Math.max(3, r * 0.17), k = o.spokes || (r > 40 ? 5 : 4);
    ring.moveTo(rim, 0); ring.arc(0, 0, rim, 0, TAU, true);
    for (let i = 0; i < k; i++) {
      const a = i * TAU / k, w1 = Math.max(1.6, r * 0.075), w2 = Math.max(1.1, r * 0.05);
      const c = Math.cos(a), s = Math.sin(a), R1 = rim + 1.5;
      web.moveTo(-s * w1, c * w1); web.lineTo(c * R1 - s * w2, s * R1 + c * w2); web.lineTo(c * R1 + s * w2, s * R1 - c * w2); web.lineTo(s * w1, -c * w1); web.closePath();
    }
    web.moveTo(hub, 0); web.arc(0, 0, hub, 0, TAU);
  }
  g = { ring, web, r, n, ro, ri, solid: !!o.solid };
  gearCache.set(key, g); return g;
}
function drawGear(ctx, g, x, y, rot, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const steel = o.steel;
  ctx.fillStyle = o.fill || (steel ? C.steel : C.brass);
  ctx.strokeStyle = o.stroke || (steel ? C.steelHi : C.brassHi);
  ctx.lineWidth = o.lw || 0.8; ctx.lineJoin = 'round';
  ctx.fill(g.ring, 'evenodd'); ctx.stroke(g.ring);
  if (!g.solid) { ctx.fill(g.web); ctx.stroke(g.web); }
  // arbor
  ctx.beginPath(); ctx.arc(0, 0, o.arbor || Math.max(1.6, g.r * 0.05), 0, TAU); ctx.fillStyle = o.arborFill || C.steelLo; ctx.fill();
  ctx.strokeStyle = C.steelHi; ctx.lineWidth = 0.7; ctx.stroke();
  if (o.mark) { ctx.beginPath(); ctx.arc(g.ri - Math.max(4, g.r * 0.2), 0, Math.max(1.2, g.r * 0.035), 0, TAU); ctx.fillStyle = C.verm; ctx.fill(); }
  ctx.restore();
}
/** rotation of wheel B (nB teeth) so that it meshes with wheel A (rotation rotA, nA teeth); phi = direction from A's centre to B's */
const meshRot = (rotA, nA, nB, phi) => phi + Math.PI + Math.PI / nB - (rotA - phi) * nA / nB;

/* lens-shaped brass bob, flat iron rod */
function drawBob(ctx, x, y, r, ang = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  const gr = ctx.createRadialGradient(-r * 0.3, -r * 0.35, r * 0.1, 0, 0, r * 1.05);
  gr.addColorStop(0, '#f6e6ad'); gr.addColorStop(0.45, C.brass); gr.addColorStop(1, C.brassLo);
  ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fillStyle = gr; ctx.fill();
  ctx.strokeStyle = C.brassHi; ctx.lineWidth = 0.9; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, r * 0.82, 0, TAU); ctx.strokeStyle = 'rgba(80,58,14,.45)'; ctx.lineWidth = 0.7; ctx.stroke();
  // rating nut under the bob
  ctx.fillStyle = C.steel; ctx.fillRect(-1.6, r, 3.2, r * 0.42);
  ctx.fillStyle = C.brass; ctx.strokeStyle = C.brassHi; ctx.fillRect(-r * 0.2, r + r * 0.1, r * 0.4, r * 0.17); ctx.strokeRect(-r * 0.2, r + r * 0.1, r * 0.4, r * 0.17);
  ctx.restore();
}
function arrow(ctx, x1, y1, x2, y2, col, w = 2, head = 8) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w; ctx.lineCap = 'butt';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - Math.cos(a) * head * 0.8, y2 - Math.sin(a) * head * 0.8); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - Math.cos(a - 0.42) * head, y2 - Math.sin(a - 0.42) * head); ctx.lineTo(x2 - Math.cos(a + 0.42) * head, y2 - Math.sin(a + 0.42) * head); ctx.closePath(); ctx.fill();
  ctx.restore();
}

/* ── sound: made only after a click, off by default ───────────────────────────── */
const snd = { ctx: null, on: false };
function soundOn(on) {
  snd.on = on;
  if (on && !snd.ctx) { try { snd.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { snd.on = false; } }
  if (on && snd.ctx && snd.ctx.state === 'suspended') snd.ctx.resume();
  $$('#physics-root [data-sound]').forEach((b) => { b.setAttribute('aria-pressed', snd.on ? 'true' : 'false'); b.textContent = snd.on ? 'Sound: on' : 'Sound: off'; });
}
function tickSound(tock, vol = 1) {
  if (!snd.on || !snd.ctx || !shown) return;
  const ac = snd.ctx, t = ac.currentTime, len = 0.05;
  const buf = ac.createBuffer(1, Math.ceil(ac.sampleRate * len), ac.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
  const src = ac.createBufferSource(); src.buffer = buf;
  const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = tock ? 1250 : 1750; bp.Q.value = 2.2;
  const g = ac.createGain(); g.gain.value = 0.5 * vol;
  src.connect(bp).connect(g).connect(ac.destination); src.start(t);
  const o = ac.createOscillator(), og = ac.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(tock ? 190 : 250, t); o.frequency.exponentialRampToValueAtTime(tock ? 120 : 160, t + 0.05);
  og.gain.setValueAtTime(0.22 * vol, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
  o.connect(og).connect(ac.destination); o.start(t); o.stop(t + 0.08);
}
function bellSound() {
  if (!snd.on || !snd.ctx || !shown) return;
  const ac = snd.ctx, t = ac.currentTime, f0 = 620;
  [[1, 0.5, 2.6], [2.0, 0.3, 1.8], [2.76, 0.22, 1.3], [4.07, 0.14, 0.8], [5.4, 0.1, 0.5], [0.5, 0.16, 2.2]].forEach(([m, a, dur]) => {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = f0 * m;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(a * 0.28, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + dur + 0.05);
  });
  tickSound(true, 0.5);
}
const soundBtn = () => `<button class="btn sm" type="button" data-sound aria-pressed="false">Sound: off</button>`;
const lv = (n) => `<span class="lvl ${['', 'one', 'two', 'three'][n]}">${['', 'Simply', 'A little more', 'A-level / horology'][n]}</span>`;
const drill = (n, title, body, open = false) => `<details class="drill"${open ? ' open' : ''}><summary><span>${lv(n)} ${title}</span></summary><div>${body}</div></details>`;
const chips = (name, opts, sel) => `<span class="chips" role="radiogroup">${opts.map(([v, t]) => `<label><input type="radio" name="${name}" value="${v}"${String(v) === String(sel) ? ' checked' : ''}><span>${t}</span></label>`).join('')}</span>`;
const onChips = (root, name, fn) => $$(`input[name="${name}"]`, root).forEach((i) => i.addEventListener('change', () => { if (i.checked) fn(i.value); }));
const slider = (id, lab, min, max, step, val, out = '') => `<label class="ph-sl" for="${id}"><span class="ph-sl-l">${lab}</span><output id="${id}-o" class="readout">${out}</output><input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;
const secHead = (n, kicker, title, simply) => `<p class="caps">${kicker}</p><h2>${title}</h2><p class="lead ph-simply">${lv(1)} ${simply}</p>`;

/* ════════════════════════ 1 · THE PENDULUM ════════════════════════ */
function pendulumLab(sec) {
  sec.innerHTML = `<div class="wrap">
  ${secHead(1, 'Lab one', 'The pendulum', 'A weight on a rod, swinging. Each swing takes the same time as the last, and that steadiness is the whole secret of the clock. Take hold of the bob, pull it aside and let go.')}
  <div class="split ph-lab">
    <div class="lacquer tight ph-stage"><div class="ph-cv" id="ph-pend-cv"></div></div>
    <div class="ph-panel">
      <dl class="ph-read">
        <div><dt>One full swing, timed</dt><dd id="pd-meas">…</dd></div>
        <div><dt>Predicted, small swing</dt><dd id="pd-pred">2.000 s</dd></div>
        <div><dt>Predicted, this swing</dt><dd id="pd-pred2">…</dd></div>
        <div><dt>Beats an hour</dt><dd id="pd-bph">3,600</dd></div>
      </dl>
      ${slider('pd-len', 'Length of the pendulum', 0.1, 1.5, 0.002, L_MAI, '0.994 m')}
      <div class="row ph-tight"><button class="btn sm gold" type="button" id="pd-mai">Mai’s pendulum: 0.994 m</button></div>
      ${slider('pd-mass', 'Weight of the bob', 0.5, 10, 0.1, 2, '2.0 kg')}
      ${slider('pd-amp', 'How far you pull it', 1, 60, 1, 10, '10°')}
      <div class="ph-ctl"><span class="ph-sl-l">Where is the clock?</span>${chips('pd-g', [[9.81, 'Earth'], [1.62, 'Moon'], [3.71, 'Mars'], [24.79, 'Jupiter']], 9.81)}</div>
      <div class="ph-ctl"><span class="ph-sl-l">Friction</span>${chips('pd-c', [[0, 'None'], [0.012, 'A little'], [0.12, 'A lot']], 0.012)}</div>
      <p class="small" id="pd-note">Try the weight slider. Nothing happens to the timing: a heavy bob and a light one keep exactly the same time.</p>
    </div>
  </div>
  <div class="ph-drills">
  ${drill(2, 'What decides how long a swing takes?', `
    <p>Only two things: <strong>how long the pendulum is</strong> and <strong>how strongly gravity pulls</strong>. Not the weight of the bob, and (very nearly) not how wide it swings. A long pendulum is slow, a short one quick. To make a pendulum take twice as long you must make it <em>four</em> times as long.</p>
    <p>Mai’s pendulum is very nearly a metre long, and that is no accident. A pendulum of 0.994 m takes exactly one second to swing across and one second to swing back. It is called a <strong>seconds pendulum</strong> (or Royal pendulum), and it is the reason a longcase clock is the height it is: the case is a tall box built around a one-second swing.</p>
    <p>Because wide and narrow swings take almost the same time, a clock does not go wrong as its swing weakens a little. That property has a name, <strong>isochronism</strong> (“equal-timing”).</p>
    <p class="honest">The story goes that the young Galileo noticed it in about 1583, timing a swinging lamp in Pisa cathedral against his own pulse. It comes from his pupil and biographer Vincenzo Viviani, writing seventy years later, and historians treat it as a good story rather than a record. What is certain is that Galileo studied pendulums closely by 1602, and that Christiaan Huygens built the first working pendulum clock in the Netherlands at Christmas 1656. Within a generation London makers such as De Charmes were building clocks like this one.</p>`)}
  ${drill(3, 'The formula, and the small flaw in it', `
    <p class="formula">T = 2π √(L / g)</p>
    <p><em>T</em> is the period (one swing there and back) in seconds, <em>L</em> the length in metres from the point of suspension to the centre of the swinging mass, <em>g</em> the acceleration of free fall, 9.81 m/s² in London. Mass cancels out: a heavier bob is pulled harder by gravity but is exactly that much harder to move.</p>
    <p><strong>For this clock:</strong> T = 2π √(0.994 / 9.81) = 2π × 0.3183 = <strong>2.000 s</strong>. Two beats, 3,600 beats an hour, 86,400 a day.</p>
    <p>The formula is strictly true only for vanishingly small swings. For a real swing of amplitude θ₀ (in radians, measured from the centre to one side) the period is a shade longer:</p>
    <p class="formula">T ≈ T₀ (1 + θ₀² / 16)</p>
    <p>This is the <strong>circular error</strong>. Pull the bob to 60° above and the timed swing is about 7% long. At the 3° or so of a longcase pendulum the error is 0.017%, about 15 seconds a day, and constant, so the clockmaker simply regulates it away. What matters is that the swing should not <em>change</em>: going from 3° to 3½° would lose a further 5 seconds a day. The anchor escapement (Lab three) was prized precisely because it needs only a narrow arc, where the older verge needed a wild 40° or more. Huygens proved in 1659 that the perfectly isochronous path is not a circle at all but a <em>cycloid</em>, and fitted curved “cheeks” to his suspension to force the bob along one; the narrow arc of the anchor made them unnecessary.</p>
    <p class="small">The swing you see is computed from the full equation of motion, θ″ = −(g/L) sin θ − c θ′, stepped by fourth-order Runge–Kutta, and timed between its passages through the centre, so the “timed” figure is a measurement of the simulation and not the formula quoted back at you.</p>`)}
  </div>

  <div class="ph-sub">
    <h3>Putting her right: the rating nut</h3>
    <p class="ph-simply">${lv(1)} Under the bob is a small nut on a thread. Turning it raises or lowers the bob by a hair. <strong>Lower is slower, higher is faster.</strong> It is the only adjustment the clock has, and the only one it needs.</p>
    <div class="split ph-lab">
      <div class="lacquer tight ph-stage ph-nut-stage">
        <svg viewBox="0 0 300 250" id="pd-nut-svg" role="img" aria-label="The pendulum bob and the rating nut beneath it">
          <defs><radialGradient id="pd-bg" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#f6e6ad"/><stop offset=".5" stop-color="#c8a44e"/><stop offset="1" stop-color="#7d5f1c"/></radialGradient></defs>
          <line x1="16" x2="292" y1="92" y2="92" stroke="rgba(224,174,53,.4)" stroke-dasharray="3 4"/>
          <text x="292" y="72" text-anchor="end" font-size="13" fill="#bfb089" font-family="IM Fell English,serif" font-style="italic">where the</text><text x="292" y="87" text-anchor="end" font-size="13" fill="#bfb089" font-family="IM Fell English,serif" font-style="italic">bob was</text>
          <rect x="146" y="0" width="8" height="232" fill="#44648a" stroke="#9dbddc" stroke-width=".6"/>
          <g id="pd-nut-bob"><circle cx="150" cy="92" r="62" fill="url(#pd-bg)" stroke="#f3dfa0"/><circle cx="150" cy="92" r="51" fill="none" stroke="rgba(80,58,14,.4)"/>
          <g id="pd-nut-nut"><rect x="126" y="160" width="48" height="20" fill="#c8a44e" stroke="#f3dfa0"/><g id="pd-nut-knurl" stroke="#7d5f1c" stroke-width="1.2"></g></g></g>
          <path d="M146 186h8M146 192h8M146 198h8M146 204h8M146 210h8M146 216h8M146 222h8M146 228h8" stroke="#9dbddc" stroke-width=".8"/>
        </svg>
      </div>
      <div class="ph-panel">
        ${slider('pd-nut', 'Turn the nut: bob lowered or raised by', -3, 3, 0.05, 0, '0.00 mm')}
        <p class="ph-result" id="pd-nut-r">Keeping time.</p>
        ${slider('pd-temp', 'Warm or cool the room by', -10, 15, 0.5, 0, '0 °C')}
        <p class="ph-result" id="pd-temp-r">Keeping time.</p>
        <p class="small">In the drawing the movement of the bob is magnified about eight times.</p>
      </div>
    </div>
    <div class="ph-drills">
    ${drill(2, 'Why lower is slower, and why summer is slower too', `
      <p>Lowering the bob makes the pendulum a touch longer, and a longer pendulum takes longer over each swing, so the clock loses. One millimetre is enough to change a seconds pendulum by about <strong>43 seconds a day</strong>, five minutes a week. So adjust a little, wait a day or two, and adjust again.</p>
      <p>Heat does the same thing uninvited. The iron rod grows a tiny amount as the room warms, the bob drops, and the clock runs slow: about half a second a day for each degree. Clocks like this one therefore tend to lose a little in summer and gain in winter.</p>`)}
    ${drill(3, 'Deriving the 43 seconds, and curing the temperature error', `
      <p>Since T ∝ √L, a small fractional change in length gives half that fractional change in period:</p>
      <p class="formula">ΔT / T = ½ · ΔL / L</p>
      <p><strong>Rating nut:</strong> ΔL = 1 mm on L = 994 mm gives ΔT/T = 0.001 / (2 × 0.994) = 5.03 × 10⁻⁴. Over a day of 86,400 s that is <strong>43.5 s</strong>.</p>
      <p><strong>Temperature:</strong> iron expands by about 12 parts in a million per kelvin (α ≈ 12 × 10⁻⁶ K⁻¹), so ΔT/T = ½ α ΔΘ = 6 × 10⁻⁶ per kelvin, which is <strong>0.52 s a day per °C</strong>.</p>
      <p>Two London makers set out to cancel this soon after Mai was made. George Graham hung a jar of <strong>mercury</strong> as the bob (described 1726): as the rod lengthens downwards the mercury expands upwards and the centre of mass stays put. John Harrison built the <strong>gridiron</strong> (about 1726), alternate rods of brass and steel arranged so that the brass, which expands more, lifts the bob by as much as the steel lowers it. Mai has neither: a plain iron rod and a brass-faced bob, which is exactly right for a domestic clock of her date.</p>`)}
    </div>
  </div>

  <div class="ph-sub" id="ph-shelf">
    <h3>The clocks on the shelf: Huygens’s “sympathy”</h3>
    <p class="ph-simply">${lv(1)} In February 1665 Christiaan Huygens, ill in bed, watched two of his pendulum clocks hanging side by side and saw something he could not at first explain. However he started them, within half an hour they were swinging in exact opposite step, one left while the other went right, and they stayed that way. Start these two out of step and watch.</p>
    <div class="split ph-lab">
      <div class="lacquer tight ph-stage"><div class="ph-cv" id="ph-shelf-cv"></div></div>
      <div class="ph-panel">
        <dl class="ph-read">
          <div><dt>Apart by</dt><dd id="sh-ph">…</dd></div>
          <div><dt>Verdict</dt><dd id="sh-v">…</dd></div>
        </dl>
        ${slider('sh-mu', 'How freely the beam can shift', 0, 0.06, 0.002, 0.03, 'a little')}
        <div class="ph-ctl"><span class="ph-sl-l">Speed of time</span>${chips('sh-sp', [[1, '×1'], [4, '×4'], [12, '×12']], 4)}</div>
        <div class="row ph-tight"><button class="btn sm gold" type="button" id="sh-knock">Knock them out of step</button><button class="btn sm" type="button" id="sh-same">Start them in step</button></div>
        <p class="small">Slide the beam to “rigid” and they simply drift past one another, since no two clocks keep quite the same time (these two differ by 0.4%). Let the beam move and they lock.</p>
      </div>
    </div>
    <div class="ph-drills">
    ${drill(2, 'What is going on', `
      <p>The clocks are not touching, but they share a support. Each pendulum, as it swings, tugs its support very slightly the other way. If the two swing <em>together</em>, both tug the beam the same way at once, the beam rocks, and that rocking wastes their energy in the creaking chairs. If they swing <em>opposite</em>, the tugs cancel, the beam stays still, and nothing is wasted. So the together-motion dies away and the opposite-motion survives. The escapements keep feeding both clocks, and they settle into the one arrangement that costs nothing.</p>
      <p>Huygens wrote to his father on 26 February 1665 that he had found the effect to be due to <q>a sort of sympathy</q> between the clocks, and that when in step <q>the two pendulums always swung together, and never varied</q>. He told Sir Robert Moray of the Royal Society the same week; Moray replied from Whitehall about <q lang="fr">cette nouvelle sorte de sympathie</q>, and promised it would be discussed at the Society’s next meeting. It is usually quoted in English as “an odd kind of sympathy”. Huygens first suspected currents of air, then soon showed by experiment that the cause was a movement of the beam too slight to see. He had laid it across the backs of two chairs, just as drawn here.</p>
      <p class="honest">Would Mai do this with another clock? Not noticeably. Huygens’s clocks were built for trials at sea: each hung freely in a case weighted with about a hundred pounds of lead, from a beam that could move. A longcase clock stands on the floor against a wall. But a longcase on a springy floor, or not fixed to the wall, can rock in time with its own pendulum and lose both time and swing: the same physics, and the reason clockmakers like the case screwed to the wall.</p>`)}
    ${drill(3, 'The model behind the picture, and the modern experiments', `
      <p>The simulation is two pendulums (angles θ₁, θ₂) hung from a beam of displacement <em>x</em> that is held by a spring and damped:</p>
      <p class="formula">θᵢ″ + c θᵢ′ + ωᵢ² sin θᵢ = −(x″ / L) cos θᵢ<br>x″ + β x′ + κ x = −μ L Σ (θᵢ″ cos θᵢ),  μ = m / (M + 2m)</p>
      <p>Each escapement is modelled as a fixed parcel of energy given to its pendulum as it passes the centre. μ is the share of the total mass that is in one bob: the slider. In the symmetric (“in step”) mode the beam moves and its damping β drains the motion; in the antisymmetric mode the right-hand side cancels and the beam is still. That difference in damping is what selects antiphase. Both the coupling and the detuning here are far larger than in Huygens’s room, so that you need wait a minute and not half an hour.</p>
      <p>Bennett, Schatz, Rockwood and Wiesenfeld rebuilt the experiment at Georgia Tech in 2002 and confirmed antiphase locking, adding that if the coupling is too strong one clock can stall altogether (“beating death”), because an escapement needs a minimum swing to work. In 2015 Oliveira and Melo in Lisbon hung two clocks on a rigid wall-mounted rail and found them locking with the coupling carried by tiny sound pulses through the rail at each tick. The subject is not closed, three and a half centuries on.</p>`)}
    </div>
  </div>
  </div>`;

  /* — the free pendulum — */
  const st = mkStage($('#ph-pend-cv', sec), 560, 590);
  st.cv.setAttribute('aria-label', 'A pendulum you can pull aside and release');
  st.cv.style.touchAction = 'pan-y'; st.cv.style.cursor = 'grab';
  const S = { L: L_MAI, m: 2, g: G, c: 0.012, th: 10 * DEG, om: 0, drag: false, t: 0, up: null, per: null, amp: 10 * DEG, peak: 0, E0: 0, ro: 0 };
  const PX = 280, PY = 34, PPM = 318;
  const acc = (th, om) => -(S.g / S.L) * Math.sin(th) - S.c * om;
  const energy = () => S.m * S.g * S.L * (1 - Math.cos(S.th)) + 0.5 * S.m * S.L * S.L * S.om * S.om;
  function release(th) { S.th = th; S.om = 0; S.up = null; S.per = null; S.peak = Math.abs(th); S.amp = Math.abs(th); S.E0 = energy(); S.ro = 0; }
  function remeasure() { S.up = null; S.per = null; S.E0 = Math.max(energy(), 1e-9); S.ro = 0; }
  release(10 * DEG);
  function step(h) {
    const { th, om } = S;
    const k1 = acc(th, om), k2 = acc(th + om * h / 2, om + k1 * h / 2), k3 = acc(th + (om + k1 * h / 2) * h / 2, om + k2 * h / 2), k4 = acc(th + (om + k2 * h / 2) * h, om + k3 * h);
    S.th = th + h * (om + h / 6 * (k1 + k2 + k3)); S.om = om + h / 6 * (k1 + 2 * k2 + 2 * k3 + k4);
  }
  const bobXY = () => [PX + Math.sin(S.th) * S.L * PPM, PY + Math.cos(S.th) * S.L * PPM];
  const bobR = () => 13 + 5.5 * Math.cbrt(S.m);
  st.cv.addEventListener('pointerdown', (e) => {
    const [x, y] = st.pt(e), [bx, by] = bobXY();
    if (Math.hypot(x - bx, y - by) > Math.max(46, 30 / st.s)) return;
    S.drag = true; st.cv.setPointerCapture(e.pointerId); st.cv.style.cursor = 'grabbing'; e.preventDefault();
  });
  st.cv.addEventListener('pointermove', (e) => {
    if (!S.drag) return; const [x, y] = st.pt(e);
    S.th = clamp(Math.atan2(x - PX, Math.max(y - PY, 1)), -80 * DEG, 80 * DEG); S.om = 0;
  });
  const drop = () => { if (!S.drag) return; S.drag = false; st.cv.style.cursor = 'grab'; release(S.th); $('#pd-amp').value = Math.round(clamp(Math.abs(S.th) / DEG, 1, 60)); $('#pd-amp-o').textContent = Math.round(Math.abs(S.th) / DEG) + '°'; };
  st.cv.addEventListener('pointerup', drop); st.cv.addEventListener('pointercancel', drop);

  const T0 = () => TAU * Math.sqrt(S.L / S.g);
  const Tamp = (a) => T0() * (1 + a * a / 16 + 11 * a ** 4 / 3072);
  $('#pd-len').addEventListener('input', (e) => { S.L = +e.target.value; $('#pd-len-o').textContent = S.L.toFixed(3) + ' m'; remeasure(); });
  $('#pd-mai').addEventListener('click', () => { S.L = L_MAI; $('#pd-len').value = L_MAI; $('#pd-len-o').textContent = '0.994 m'; S.g = G; const e = $('input[name="pd-g"][value="9.81"]'); if (e) e.checked = true; release(4 * DEG); $('#pd-amp').value = 4; $('#pd-amp-o').textContent = '4°'; });
  $('#pd-mass').addEventListener('input', (e) => { S.m = +e.target.value; $('#pd-mass-o').textContent = S.m.toFixed(1) + ' kg'; S.E0 = Math.max(energy(), S.E0 * 0); S.E0 = S.m * S.g * S.L * (1 - Math.cos(Math.max(S.amp, Math.abs(S.th)))) || 1e-9; $('#pd-note').textContent = 'The timing has not moved. A heavier bob is pulled harder by gravity, but it is exactly that much harder to shift, and the two cancel.'; });
  $('#pd-amp').addEventListener('input', (e) => { const a = +e.target.value; $('#pd-amp-o').textContent = a + '°'; release(a * DEG * (S.th < 0 ? -1 : 1)); $('#pd-note').textContent = a > 25 ? 'A very wide swing does run a little slow: compare the two predictions. This is the “circular error”.' : 'Narrow or fairly wide, the swing takes almost exactly the same time.'; });
  onChips(sec, 'pd-g', (v) => { S.g = +v; remeasure(); $('#pd-note').textContent = +v < 5 ? 'Weaker gravity, slower swing. The same clock would lose badly here.' : +v > 12 ? 'Stronger gravity, quicker swing: the clock would race.' : 'Home. 9.81 metres per second, every second.'; });
  onChips(sec, 'pd-c', (v) => { S.c = +v; remeasure(); $('#pd-note').textContent = +v === 0 ? 'With no friction at all it would swing for ever. No real pendulum does.' : 'Friction steals a little energy on every swing, and left alone the pendulum dies away. Putting that energy back is the job of the weight and the escapement.'; });

  let roT = 0;
  addLab($('#ph-pend-cv', sec), (dt) => {
    if (!S.drag && dt > 0) {
      const n = Math.max(1, Math.ceil(dt / (1 / 480))), h = dt / n;
      for (let i = 0; i < n; i++) {
        const p = S.th; step(h); S.t += h;
        S.peak = Math.max(S.peak, Math.abs(S.th));
        if (p < 0 && S.th >= 0) { const tc = S.t - h * S.th / (S.th - p); if (S.up != null) S.per = tc - S.up; S.up = tc; S.amp = S.peak; S.peak = 0; }
      }
    }
    // draw
    const ctx = st.begin(), [bx, by] = bobXY(), Lp = S.L * PPM, r = bobR();
    // faint arc with degree ticks
    ctx.strokeStyle = C.faint; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(PX, PY, Lp, Math.PI / 2 - 62 * DEG, Math.PI / 2 + 62 * DEG); ctx.stroke();
    for (let d = -60; d <= 60; d += 10) { const a = Math.PI / 2 - d * DEG, r1 = Lp - (d % 30 === 0 ? 9 : 5), r2 = Lp + (d % 30 === 0 ? 9 : 5); ctx.beginPath(); ctx.moveTo(PX + Math.cos(a) * r1, PY + Math.sin(a) * r1); ctx.lineTo(PX + Math.cos(a) * r2, PY + Math.sin(a) * r2); ctx.stroke(); }
    ctx.setLineDash([3, 5]); ctx.beginPath(); ctx.moveTo(PX, PY); ctx.lineTo(PX, Math.min(st.H - 70, PY + Lp + 40)); ctx.stroke(); ctx.setLineDash([]);
    // release-amplitude ghosts
    if (!S.drag && S.amp > 0.01) { ctx.strokeStyle = 'rgba(157,192,183,.35)'; for (const sg of [-1, 1]) { ctx.beginPath(); ctx.arc(PX + Math.sin(sg * S.amp) * Lp, PY + Math.cos(S.amp) * Lp, r, 0, TAU); ctx.stroke(); } }
    // suspension
    ctx.fillStyle = C.brass; ctx.strokeStyle = C.brassHi; ctx.fillRect(PX - 34, PY - 20, 68, 14); ctx.strokeRect(PX - 34, PY - 20, 68, 14);
    ctx.fillStyle = C.brassDim; ctx.fillRect(PX - 6, PY - 6, 12, 8);
    // rod
    ctx.strokeStyle = C.steel; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(PX, PY); ctx.lineTo(bx, by); ctx.stroke();
    ctx.strokeStyle = C.steelHi; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(PX - 1.6 * Math.cos(S.th), PY + 1.6 * Math.sin(S.th)); ctx.lineTo(bx - 1.6 * Math.cos(S.th), by + 1.6 * Math.sin(S.th)); ctx.stroke();
    drawBob(ctx, bx, by, r, -S.th);
    label(ctx, st, (S.L).toFixed(3) + ' m', PX + 12, PY + Math.min(Lp * 0.5, 120), { italic: true, color: C.dim, size: 15 });
    if (S.drag) label(ctx, st, Math.round(Math.abs(S.th) / DEG) + '°', bx + (S.th < 0 ? -r - 10 : r + 10), by - 4, { align: S.th < 0 ? 'right' : 'left', color: C.bright, size: 18 });
    // energy bar
    const pe = S.m * S.g * S.L * (1 - Math.cos(S.th)), ke = 0.5 * S.m * S.L * S.L * S.om * S.om, E0 = Math.max(S.E0, pe + ke, 1e-9);
    const X0 = 28, Wb = st.W - 56, Y0 = st.H - 34, Hb = 13;
    ctx.fillStyle = 'rgba(255,255,255,.05)'; ctx.fillRect(X0, Y0, Wb, Hb);
    ctx.fillStyle = C.cel; ctx.fillRect(X0, Y0, Wb * pe / E0, Hb);
    ctx.fillStyle = C.verm; ctx.fillRect(X0 + Wb * pe / E0, Y0, Wb * ke / E0, Hb);
    ctx.strokeStyle = C.gold; ctx.lineWidth = 1; ctx.strokeRect(X0 - 0.5, Y0 - 0.5, Wb + 1, Hb + 1);
    label(ctx, st, 'height energy', X0, Y0 - 8, { caps: true, color: C.cel, size: 13 });
    label(ctx, st, 'motion energy', X0 + Wb, Y0 - 8, { caps: true, color: C.verm, size: 13, align: 'right' });
    if (S.c > 0 && (pe + ke) < E0 * 0.93) label(ctx, st, 'lost to friction', X0 + Wb - 6, Y0 + Hb - 2.5, { italic: true, color: C.dim, size: 12, align: 'right' });
    label(ctx, st, (pe + ke < 0.01 ? ((pe + ke) * 1000).toFixed(1) + ' mJ' : (pe + ke).toFixed(2) + ' J'), st.W / 2, Y0 - 8, { color: C.pale, size: 13, align: 'center' });
    // readouts, a few times a second
    roT += dt || 0.016;
    if (roT > 0.18) {
      roT = 0;
      const t0 = T0(), a = Math.max(S.amp, 0);
      $('#pd-pred').textContent = t0.toFixed(3) + ' s';
      $('#pd-pred2').textContent = Tamp(S.drag ? Math.abs(S.th) : a).toFixed(3) + ' s';
      $('#pd-meas').textContent = S.drag ? 'let go…' : S.amp < 0.003 && S.per ? 'at rest' : S.per ? S.per.toFixed(3) + ' s' : 'timing…';
      $('#pd-bph').textContent = Math.round(7200 / (S.per || t0)).toLocaleString('en-GB');
    }
  });
  sec._pend = S; // for tests

  /* — rating nut & temperature — */
  const knurl = $('#pd-nut-knurl', sec);
  const nutUpd = () => {
    const mm = +$('#pd-nut').value, sd = -86400 * 0.5 * (mm / 1000) / L_MAI;
    $('#pd-nut-o').textContent = (mm > 0 ? 'lowered ' : mm < 0 ? 'raised ' : '') + Math.abs(mm).toFixed(2) + ' mm';
    $('#pd-nut-bob').setAttribute('transform', `translate(0 ${mm * 8})`);
    let k = ''; const ph = ((mm * 14) % 8 + 8) % 8; for (let x = 128 + ph; x < 174; x += 8) k += `<line x1="${x}" x2="${x}" y1="161" y2="179"/>`; knurl.innerHTML = k;
    $('#pd-nut-r').innerHTML = Math.abs(sd) < 0.5 ? 'Keeping time.' : `The clock now <strong>${sd < 0 ? 'loses' : 'gains'} ${Math.abs(sd).toFixed(0)} seconds a day</strong> (${(Math.abs(sd) * 7 / 60).toFixed(1)} minutes a week).`;
    const dC = +$('#pd-temp').value, st2 = -86400 * 0.5 * 12e-6 * dC;
    $('#pd-temp-o').textContent = (dC > 0 ? '+' : '') + dC + ' °C';
    $('#pd-temp-r').innerHTML = dC === 0 ? 'Keeping time.' : `The iron rod is ${(Math.abs(dC) * 12e-6 * 994).toFixed(2)} mm ${dC > 0 ? 'longer' : 'shorter'}: the clock <strong>${st2 < 0 ? 'loses' : 'gains'} ${Math.abs(st2).toFixed(1)} seconds a day</strong>.`;
  };
  $('#pd-nut').addEventListener('input', nutUpd); $('#pd-temp').addEventListener('input', nutUpd); nutUpd();

  /* — Huygens's two clocks on a beam — */
  const sh = mkStage($('#ph-shelf-cv', sec), 600, 430);
  sh.cv.setAttribute('aria-label', 'Two pendulum clocks hanging from a beam laid across two chairs');
  const H = { mu: 0.03, sp: 4, s: [0, 0, 0.07, 0, 0, 0], t: 0, l1: null, l2: null, per: 2, tr: [], ph: null, fl: [0, 0], A: [0.06, 0.06] };
  const w0 = Math.sqrt(G / L_MAI), W2 = [w0 * w0, w0 * w0 * 1.004 ** 2], HC = 0.02, HK = 4, HB = 3, KICK = 0.0006;
  function hf(s) {
    const [x, v, a1, o1, a2, o2] = s;
    const r1 = -W2[0] * Math.sin(a1) - HC * o1, r2 = -W2[1] * Math.sin(a2) - HC * o2, c1 = Math.cos(a1), c2 = Math.cos(a2);
    const X = (-HK * x - HB * v - H.mu * (r1 * c1 + r2 * c2)) / (1 - H.mu * (c1 * c1 + c2 * c2));
    return [v, X, o1, r1 - X * c1, o2, r2 - X * c2];
  }
  const addv = (s, k, h) => s.map((v, i) => v + k[i] * h);
  function hstep(h) {
    const s = H.s, k1 = hf(s), k2 = hf(addv(s, k1, h / 2)), k3 = hf(addv(s, k2, h / 2)), k4 = hf(addv(s, k3, h));
    const n = s.map((v, i) => v + h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i])); H.t += h;
    for (const [ia, io, id] of [[2, 3, 0], [4, 5, 1]]) {
      if (s[ia] * n[ia] < 0) {
        n[io] = Math.sign(n[io]) * Math.sqrt(n[io] * n[io] + KICK); H.fl[id] = 1;
        if (id === 0 && sh._vis) tickSound(s[ia] < 0, 0.35);
        if (s[ia] < 0) {
          const tc = H.t - h * n[ia] / (n[ia] - s[ia]);
          if (id === 0) { if (H.l1 != null) H.per = tc - H.l1; H.l1 = tc; }
          else { H.l2 = tc; if (H.l1 != null) { let d = ((H.l2 - H.l1) / H.per) % 1; if (d < 0) d += 1; let deg = d * 360; if (deg > 180) deg = 360 - deg; H.ph = deg; H.tr.push([H.t, deg]); if (H.tr.length > 900) H.tr.splice(0, 2); } }
        }
      }
      H.A[id] = Math.max(H.A[id] * 0.9997, Math.abs(n[ia]));
    }
    H.s = n;
  }
  function hstart(phase) { H.s = [0, 0, 0.065, 0, 0.065 * Math.cos(phase), -0.065 * Math.sin(phase) * w0]; H.t = 0; H.l1 = H.l2 = null; H.tr = []; H.ph = null; }
  hstart(1.0);
  const muName = (m) => m === 0 ? 'rigid: not at all' : m < 0.015 ? 'barely' : m < 0.04 ? 'a little' : 'freely';
  $('#sh-mu').addEventListener('input', (e) => { H.mu = +e.target.value; $('#sh-mu-o').textContent = muName(H.mu); });
  onChips(sec, 'sh-sp', (v) => { H.sp = +v; });
  $('#sh-knock').addEventListener('click', () => hstart(0.5 + Math.random() * 1.6));
  $('#sh-same').addEventListener('click', () => hstart(0.12));
  let shT = 0;
  const chair = (ctx, x, lean, flip) => {
    ctx.save(); ctx.translate(x, 0); ctx.scale(flip, 1);
    ctx.strokeStyle = C.gold; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 296); ctx.lineTo(0, 206); ctx.lineTo(lean * flip, 106); ctx.stroke();      // back post, leaning with the beam
    ctx.beginPath(); ctx.moveTo(0, 206); ctx.lineTo(-62, 206); ctx.lineTo(-62, 296); ctx.stroke();             // seat & front leg
    ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(0, 262); ctx.lineTo(-62, 262); ctx.stroke();
    for (const k of [0.25, 0.5, 0.75]) { ctx.beginPath(); ctx.moveTo(lean * flip * k - 0, 206 - 100 * k); ctx.lineTo(lean * flip * k - 9, 206 - 100 * k); ctx.stroke(); }
    ctx.restore();
  };
  addLab($('#ph-shelf-cv', sec), (dt) => {
    sh._vis = true;
    if (dt > 0) { const T = dt * H.sp, n = Math.ceil(T / (1 / 240)), h = T / n; for (let i = 0; i < n; i++) hstep(h); }
    const ctx = sh.begin(), xb = clamp(H.s[0] * 9000, -11, 11);
    ctx.strokeStyle = C.faint; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(20, 296.5); ctx.lineTo(580, 296.5); ctx.stroke();
    chair(ctx, 96, xb, -1); chair(ctx, 504, xb, 1);
    // beam
    ctx.fillStyle = '#5a3d22'; ctx.strokeStyle = C.gold; ctx.lineWidth = 1; ctx.fillRect(70 + xb, 96, 460, 11); ctx.strokeRect(70.5 + xb, 96.5, 460, 11);
    for (let i = 0; i < 2; i++) {
      const cx = (i ? 372 : 228) + xb, th = H.s[2 + i * 2] * 4.2, py = 150, Lp = 122;
      ctx.strokeStyle = C.gut; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(cx, 107); ctx.lineTo(cx, 118); ctx.stroke();
      const bx = cx + Math.sin(th) * Lp, by = py + Math.cos(th) * Lp;
      ctx.strokeStyle = C.steel; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx, py); ctx.lineTo(bx, by); ctx.stroke();
      drawBob(ctx, bx, by, 13, -th);
      ctx.fillStyle = C.japan2; ctx.strokeStyle = C.gold; ctx.lineWidth = 1.5; ctx.fillRect(cx - 27, 118, 54, 60); ctx.strokeRect(cx - 27, 118, 54, 60);
      ctx.strokeStyle = 'rgba(224,174,53,.6)'; ctx.lineWidth = 0.7; ctx.strokeRect(cx - 23.5, 121.5, 47, 53);
      ctx.beginPath(); ctx.arc(cx, 148, 17, 0, TAU); ctx.fillStyle = H.fl[i] > 0.5 ? C.bright : C.brass; ctx.fill(); ctx.strokeStyle = C.brassHi; ctx.stroke();
      ctx.strokeStyle = C.steelLo; ctx.lineWidth = 1.6; const ha = H.t * TAU / 60 * (i ? 1.004 : 1) - Math.PI / 2; ctx.beginPath(); ctx.moveTo(cx, 148); ctx.lineTo(cx + Math.cos(ha) * 13, 148 + Math.sin(ha) * 13); ctx.stroke();
      H.fl[i] = Math.max(0, H.fl[i] - (dt || 0.016) * 9);
    }
    // phase trace
    const X0 = 62, X1 = 580, Y0 = 322, Y1 = 406;
    ctx.strokeStyle = C.faint; ctx.lineWidth = 1; ctx.strokeRect(X0 + 0.5, Y0 + 0.5, X1 - X0, Y1 - Y0);
    ctx.setLineDash([4, 4]); ctx.strokeStyle = 'rgba(157,192,183,.6)'; ctx.beginPath(); ctx.moveTo(X0, Y0 + 5); ctx.lineTo(X1, Y0 + 5); ctx.stroke(); ctx.setLineDash([]);
    label(ctx, sh, 'opposite', X0 - 6, Y0 + 9, { align: 'right', caps: true, size: 11.5, color: C.cel });
    label(ctx, sh, 'in step', X0 - 6, Y1 - 1, { align: 'right', caps: true, size: 11.5, color: C.dim });
    if (H.tr.length > 1) {
      const t0 = H.tr[0][0], span = Math.max(60, H.t - t0);
      ctx.strokeStyle = C.gold; ctx.lineWidth = 1.8; ctx.lineJoin = 'round'; ctx.beginPath();
      H.tr.forEach(([t, d], j) => { const x = X0 + (t - t0) / span * (X1 - X0), y = Y1 - 4 - d / 180 * (Y1 - Y0 - 9); if (j) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
      ctx.stroke();
      label(ctx, sh, Math.round(H.t) + ' s', X1 - 6, Y1 - 6, { align: 'right', italic: true, size: 12.5, color: C.dim });
    }
    shT += dt || 0.016;
    if (shT > 0.25) {
      shT = 0;
      $('#sh-ph').textContent = H.ph == null ? '…' : Math.round(H.ph) + '° of 180°';
      const n = H.tr.length, drift = n > 12 ? Math.abs(H.tr[n - 1][1] - H.tr[n - 12][1]) : 99;
      $('#sh-v').textContent = H.ph == null ? '…' : drift < 1.2 && H.ph > 150 ? 'Locked, opposite' : drift < 1.2 && H.ph < 30 ? 'Locked, in step' : drift < 1.2 ? 'Locked, part way' : H.mu === 0 ? 'Drifting freely' : 'Pulling into step…';
    }
  });
  sec._shelf = H;
}

/* ════════════════════════ 2 · WEIGHTS & ENERGY ════════════════════════ */
function weightsLab(sec) {
  const M = 5.4, HMAX = 1.2, EMAX = M * G * HMAX, TURNS = 16;
  sec.innerHTML = `<div class="wrap">
  ${secHead(2, 'Lab two', 'Weights &amp; energy', 'The clock has no battery and no spring. Once a week you lift two lead weights with a key, and for the next eight days they sink, very slowly, and their sinking drives everything. Wind her up: drag the key round and round, or hold the button.')}
  <div class="split ph-lab ph-lab-w">
    <div class="lacquer tight ph-stage ph-tall"><div class="ph-cv" id="ph-wt-cv"><div class="ph-key" id="wt-key" role="slider" tabindex="0" aria-label="Winding key: drag clockwise in a circle to wind" aria-valuemin="0" aria-valuemax="16" aria-valuenow="0"></div></div></div>
    <div class="ph-panel">
      <div class="ph-ctl">${chips('wt-view', [['wind', 'Wind &amp; run'], ['energy', 'Where the energy goes'], ['force', 'Force &amp; torque'], ['pulley', 'Why a pulley?'], ['maint', 'Maintaining power']], 'wind')}</div>
      <div class="ph-view" data-v="wind">
        <dl class="ph-read">
          <div><dt>Turns of the key</dt><dd id="wt-turns">0.0 of 16</dd></div>
          <div><dt>Weight raised</dt><dd id="wt-h">0.00 m</dd></div>
          <div><dt>Energy stored</dt><dd id="wt-e">0 J</dd></div>
          <div><dt>Running time left</dt><dd id="wt-d">stopped</dd></div>
        </dl>
        <div class="row ph-tight">
          <button class="btn gold" type="button" id="wt-hold">Hold to wind</button>
          <button class="btn" type="button" id="wt-run">Let a week go by</button>
          ${soundBtn()}
        </div>
        <p class="ph-result" id="wt-say">The weight is at the bottom and the clock has stopped. Wind it.</p>
        <p class="small" id="wt-cmp"></p>
      </div>
      <div class="ph-view" data-v="energy" hidden>
        <svg viewBox="0 0 360 400" class="ph-sankey" role="img" aria-label="Flow of energy from your arm, to the raised weight, to the wheels, and out as heat and sound">
          <defs><linearGradient id="wt-gl" x1="0" x2="1"><stop offset="0" stop-color="#a87512"/><stop offset=".4" stop-color="#e0ae35"/><stop offset=".55" stop-color="#fff3c4"/><stop offset=".7" stop-color="#e0ae35"/><stop offset="1" stop-color="#a87512"/></linearGradient></defs>
          <g font-family="IM Fell English SC,IM Fell English,serif" font-size="14" fill="#17140f" letter-spacing=".04em">
            <path d="M130 30h100v46h-100z" fill="url(#wt-gl)" opacity=".55"/>
            <rect x="96" y="76" width="168" height="40" fill="#0f0d0a" stroke="#b98619" stroke-width="2"/>
            <path d="M130 116h100v36h-100z" fill="url(#wt-gl)" opacity=".8"/>
            <rect x="96" y="152" width="168" height="40" fill="#0f0d0a" stroke="#b98619" stroke-width="2"/>
            <path d="M130 192 C130 250 30 240 30 318 h64 C94 262 194 262 194 192z" fill="url(#wt-gl)" opacity=".8"/>
            <path d="M194 192 C194 232 186 236 186 262 h36 C222 236 230 232 230 192z" fill="url(#wt-gl)" opacity=".8"/>
            <rect x="140" y="262" width="128" height="34" fill="#0f0d0a" stroke="#b98619" stroke-width="2"/>
            <path d="M186 296 C186 320 166 326 166 348 h28 C194 326 214 320 214 296z" fill="url(#wt-gl)" opacity=".8"/>
            <path d="M214 296 C214 320 296 322 296 348 h8 C304 318 222 318 222 296z" fill="url(#wt-gl)" opacity=".9"/>
            <text x="180" y="20" text-anchor="middle">you, turning the key</text>
            <text x="180" y="101" text-anchor="middle" fill="#ffe9a6">height energy: 64 J</text>
            <text x="180" y="177" text-anchor="middle" fill="#ffe9a6">turning wheels</text>
            <text x="204" y="284" text-anchor="middle" fill="#ffe9a6">the pendulum</text>
            <text x="62" y="336" text-anchor="middle">friction</text><text x="62" y="352" text-anchor="middle">in pivots</text><text x="62" y="368" text-anchor="middle">&amp; teeth</text><text x="62" y="388" text-anchor="middle" fill="#b4472d">heat</text>
            <text x="180" y="366" text-anchor="middle">air, suspension</text><text x="180" y="388" text-anchor="middle" fill="#b4472d">heat</text>
            <text x="304" y="366" text-anchor="middle">the tick</text><text x="304" y="388" text-anchor="middle" fill="#b4472d">sound</text>
          </g>
        </svg>
        <p>${lv(1)} Energy is never made or lost, only passed along. Your breakfast lifts the weight. The weight, sinking, turns the wheels. The wheels give the pendulum a tiny push at every tick. And in the end all of it leaves as a whisper of warmth, and the sound of the tick itself.</p>
        <p class="small">The widths of the ribbons are illustrative. Nobody has measured how Mai’s 64 joules divide, though in clocks of this kind a good share is spent on friction in the wheels before it ever reaches the pendulum.</p>
      </div>
      <div class="ph-view" data-v="force" hidden>
        <p>${lv(1)} The weight pulls straight down. The line turns that pull into a twist on the barrel. Each pair of wheels then trades twist for speed, so that what began as the heft of a 12&nbsp;lb weight arrives at the escape wheel as a touch you could stop with a feather.</p>
        <table class="ph-table"><thead><tr><th>At the…</th><th>one turn every</th><th>torque (twist)</th></tr></thead><tbody>
          <tr><td>barrel &amp; great wheel</td><td>12 hours</td><td>0.68 N·m</td></tr>
          <tr><td>centre wheel</td><td>hour</td><td>0.056 N·m</td></tr>
          <tr><td>third wheel</td><td>8 minutes</td><td>0.0075 N·m</td></tr>
          <tr><td>escape wheel</td><td>minute</td><td>0.00094 N·m</td></tr></tbody></table>
        <p class="small">Friction ignored, so the real figures down the train are somewhat smaller. At the tip of an escape-wheel tooth (taking the wheel as 44 mm across) the last figure is a push of about 0.04 N: the weight of four paper-clips.</p>
        ${drill(3, 'Working it through', `
          <p class="formula">W = mg = 5.4 × 9.81 = 53 N</p>
          <p>The weight hangs in a loop of line, so two lengths of line share it: the tension in each is W/2 = <strong>26.5 N</strong>. One length is tied off to the seat-board; the other pulls on the barrel at its radius r = 25.5 mm:</p>
          <p class="formula">τ = (W/2) · r = 26.5 × 0.0255 = 0.68 N·m</p>
          <p>Each mesh divides the torque by its gear ratio and multiplies the speed by the same number (power = torque × angular speed, and a gear cannot create power): ÷12, then ÷7.5, then ÷8, a total of ÷720.</p>
          <p><strong>Check:</strong> at the escape wheel, 0.00094 N·m × (2π / 60 s) = 9.8 × 10⁻⁵ W. From the weight, mgh / t = 5.4 × 9.81 × 1.28 m ÷ 691,200 s = 9.8 × 10⁻⁵ W. The same tenth of a milliwatt, as it must be. (1.28 m is the drop the barrel geometry gives: sixteen turns of π × 51 mm, halved by the pulley. Elsewhere we use a rounder 1.2 m.)</p>`)}
      </div>
      <div class="ph-view" data-v="pulley" hidden>
        <svg viewBox="0 0 360 250" class="ph-pulley" role="img" aria-label="A weight hung straight from the barrel falls twice as far as the same clock's weight hung on a pulley">
          <g fill="none" stroke="#b98619" stroke-width="1.5" font-family="IM Fell English SC,serif" font-size="14">
            <rect x="20" y="8" width="140" height="234" fill="#0f0d0a"/><rect x="200" y="8" width="140" height="234" fill="#0f0d0a"/>
            <circle cx="90" cy="34" r="14" fill="#c8a44e"/><line x1="76" y1="34" x2="76" y2="186" stroke="#d8c9a0"/>
            <rect x="64" y="186" width="24" height="36" fill="#565a5c" stroke="#8a8f90"/>
            <path d="M40 60v150" stroke="#b4472d" stroke-dasharray="3 3"/><text x="46" y="140" fill="#f4e6b8" stroke="none">falls 2.4 m</text>
            <circle cx="270" cy="34" r="14" fill="#c8a44e"/><path d="M256 34V106a12 12 0 0 1-24 0V22" stroke="#d8c9a0"/><circle cx="244" cy="106" r="12" fill="#c8a44e"/>
            <rect x="226" y="124" width="36" height="42" fill="#565a5c" stroke="#8a8f90"/>
            <path d="M216 60v72" stroke="#b4472d" stroke-dasharray="3 3"/><text x="272" y="100" fill="#f4e6b8" stroke="none">1.2 m</text>
            <text x="90" y="236" fill="#ffe9a6" stroke="none" text-anchor="middle">6 lb, straight</text><text x="270" y="236" fill="#ffe9a6" stroke="none" text-anchor="middle">12 lb, on a pulley</text>
          </g>
        </svg>
        <p>${lv(1)} Sixteen turns of the barrel pay out about 2.5 metres of line, and the trunk of the case is only about half that deep. Hanging the weight in a loop over a pulley halves how far it falls, so eight days of running fit inside the case.</p>
        <p>${lv(2)} Nothing is free. The pulley shares the weight between two lengths of line, so the barrel feels only half the pull. To get the same drive, the weight must be twice as heavy. Half the fall, double the weight: exactly the same energy.</p>
        <p class="small">You can see both of Mai’s brass pulleys, with their iron hooks, through the trunk door.</p>
      </div>
      <div class="ph-view" data-v="maint" hidden>
        <p>${lv(1)} While you are turning the key you are holding the weight’s job in your hand, and for those few seconds nothing is driving the clock. The seconds hand may hesitate, or even creep backwards. The clock loses a second or two each time it is wound.</p>
        <p>${lv(2)} The cure is called <strong>maintaining power</strong>: a small spring that takes over the drive while the key is turning. The best London clocks of the late 1600s had a “bolt and shutter”, in which shutters covered the winding holes and you pulled a cord to move them aside, which also loaded a sprung lever against the wheels. John Harrison’s neater “going ratchet” (about 1735) is the one still used in good clocks.</p>
        <p class="honest">Mai’s winding holes are open, with no shutters behind them, so she almost certainly has no maintaining power. Very few ordinary eight-day clocks did. Wind her steadily, at about the same time each week, and the loss is always the same and regulates out. Only a clockmaker with the dial off could say for certain.</p>
      </div>
    </div>
  </div>
  <div class="ph-drills">
  ${drill(2, 'Why two weights, and which is which?', `
    <p>There are two separate machines behind the dial, side by side, each with its own barrel, weight and winding square. The <strong>going train</strong> keeps the time and drives the hands. The <strong>striking train</strong> does nothing at all for 59 minutes and then spends its energy in a rush, lifting the hammer to sound the hour. Keeping them apart means the heavy work of striking cannot disturb the timekeeping.</p>
    <p>On English longcase clocks the rule is: as you face the dial, the <strong>right-hand</strong> square and weight are the going train, the <strong>left-hand</strong> the strike. You can check Mai for yourself. Watch the weights over a day: the going weight sinks steadily, the striking weight only in little drops on the hour. And if one weight is ever left unwound, a clock that goes on telling the time but falls silent tells you which was which.</p>`)}
  ${drill(2, 'Why a weight, and not a spring?', `
    <p>A falling weight pulls exactly as hard at the end of the week as at the beginning, because gravity does not tire. A coiled spring pushes hard when fully wound and feebly when nearly run down, so a spring clock tends to gain early in the week and lose late, unless it has a cone-shaped pulley called a fusee to even things out. A weight needs nothing of the kind. Its only drawback is that it needs somewhere to fall, which is why this is a tall clock.</p>`)}
  ${drill(3, 'The numbers: joules, watts and a crumb of chocolate', `
    <p class="formula">E = mgh = 5.4 kg × 9.81 m/s² × 1.2 m ≈ 64 J</p>
    <p>That is the gravitational potential energy you give one weight each week. (Each weight is about 12 lb, 5.4 kg; the fall is somewhere between 1.1 and 1.4 m depending on the barrel, and 1.2 m is a fair figure.) Both weights together: about 130 J a week.</p>
    <p class="formula">P = E / t = 64 J ÷ (8 × 86,400 s) ≈ 0.00009 W</p>
    <p>About <strong>a tenth of a milliwatt</strong>, one ten-thousandth of a watt. A phone charger left plugged in with no phone attached wastes hundreds of times more. The 64 J is the food energy in roughly three milligrams of chocolate, a crumb, and it runs a machine of a hundred-odd parts for eight days. Nothing in the house does so much with so little.</p>
    <p class="honest">These are the standard figures for a London eight-day movement of about 1720: a 2-inch barrel cut with sixteen turns of groove, and weights of about 12 lb. Mai’s own weights have not been put on the scales, nor her barrel measured.</p>`)}
  </div></div>`;

  const st = mkStage($('#ph-wt-cv', sec), 460, 640);
  st.cv.setAttribute('aria-label', 'Cut-away of the clock trunk: barrel, gut line, pulley and lead weight');
  const BX = 268, BY = 104, BR = 38, PR = 21, YT = 250, YB = 468;
  const S = { w: 0, key: -0.9, run: false, hold: false, view: 'wind', click: 0, lastTooth: 0, mode: 'empty', drag: false, la: 0, gw: 0, wa: 0 };
  const key = $('#wt-key', sec);
  const place = () => { const d = 168; key.style.left = (BX - d / 2) / st.W * 100 + '%'; key.style.top = (BY - d / 2) / st.H * 100 + '%'; key.style.width = d / st.W * 100 + '%'; };
  place();
  function wind(dAng) { // radians of key, clockwise positive
    if (dAng <= 0) return;
    if (S.w >= 1) { S.mode = 'full'; return; }
    S.run = false; dAng = Math.min(dAng, (1 - S.w) * TURNS * TAU); S.key += dAng; S.wa += dAng; S.w = Math.min(1, S.w + dAng / (TURNS * TAU)); S.mode = S.w >= 1 ? 'full' : 'winding';
    const tooth = Math.floor(S.wa / (TAU / 16));
    if (tooth !== S.lastTooth) { S.lastTooth = tooth; S.click = 1; tickSound(false, 0.5); }
  }
  const ang = (e) => { const r = key.getBoundingClientRect(); return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)); };
  key.addEventListener('pointerdown', (e) => { S.drag = true; S.la = ang(e); key.setPointerCapture(e.pointerId); e.preventDefault(); });
  key.addEventListener('pointermove', (e) => { if (!S.drag) return; const a = ang(e); let d = a - S.la; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; S.la = a; wind(d); });
  const up = () => { S.drag = false; }; key.addEventListener('pointerup', up); key.addEventListener('pointercancel', up);
  key.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowUp' || e.key === ' ' || e.key === 'Enter') { wind(TAU / 4); e.preventDefault(); } });
  const hold = $('#wt-hold', sec);
  hold.addEventListener('pointerdown', (e) => { S.hold = true; hold.setPointerCapture(e.pointerId); });
  ['pointerup', 'pointercancel', 'lostpointercapture', 'blur'].forEach((n) => hold.addEventListener(n, () => { S.hold = false; }));
  hold.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { wind(TAU / 2); } });
  hold.addEventListener('click', (e) => { if (e.detail === 0) wind(TAU / 2); });
  $('#wt-run', sec).addEventListener('click', () => { if (S.w <= 0) return; S.run = !S.run; S.mode = S.run ? 'running' : 'paused'; });
  onChips(sec, 'wt-view', (v) => { S.view = v; $$('.ph-view', sec).forEach((p) => { p.hidden = p.dataset.v !== v; }); });

  let roT = 1;
  addLab($('#ph-wt-cv', sec), (dt) => {
    if (S.hold) wind(dt * 2.2 * TAU || 0.2);
    if (S.run && dt > 0) { const dw = Math.min(S.w, dt / 26); S.w -= dw; S.gw -= dw * TURNS * TAU; if (S.w <= 0) { S.run = false; S.mode = 'empty'; } }
    S.click = Math.max(0, S.click - (dt || 0.016) * 7);
    const ctx = st.begin(), py = lerp(YB, YT, S.w), barrelRot = S.w * TURNS * TAU, x1 = BX - BR, px = x1 - PR, x2 = px - PR;
    // seat-board
    ctx.fillStyle = '#4a321c'; ctx.strokeStyle = C.gold; ctx.lineWidth = 1; ctx.fillRect(30, 196, 400, 12); ctx.strokeRect(30.5, 196.5, 400, 12);
    label(ctx, st, 'seat-board', 426, 190, { align: 'right', italic: true, color: C.dim, size: 13 });
    // great wheel: carries the click; turns with the barrel as the clock runs, stands still while you wind
    drawGear(ctx, gearShape(84, 96, { spokes: 4, hub: 30 }), BX, BY, S.gw, { fill: C.brassDim });
    // barrel, grooves hinted, line
    ctx.beginPath(); ctx.arc(BX, BY, BR, 0, TAU); ctx.fillStyle = C.brass; ctx.fill(); ctx.strokeStyle = C.brassHi; ctx.lineWidth = 1; ctx.stroke();
    ctx.strokeStyle = C.gut; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(BX, BY, BR + 1.2, Math.PI, Math.PI + clamp(S.w * 8, 0, 1) * TAU * 0.999); ctx.stroke();
    ctx.save(); ctx.translate(BX, BY); ctx.rotate(barrelRot);
    // ratchet
    ctx.beginPath(); const RT = 16; for (let i = 0; i < RT; i++) { const a = i * TAU / RT; ctx.lineTo(Math.cos(a) * 27, Math.sin(a) * 27); ctx.lineTo(Math.cos(a + TAU / RT) * 21, Math.sin(a + TAU / RT) * 21); } ctx.closePath();
    ctx.fillStyle = C.steel; ctx.fill(); ctx.strokeStyle = C.steelHi; ctx.lineWidth = 0.8; ctx.stroke();
    ctx.fillStyle = C.steelLo; ctx.fillRect(-5.5, -5.5, 11, 11); ctx.strokeRect(-5.5, -5.5, 11, 11);
    ctx.restore();
    // click & click-spring (fixed to the great wheel)
    const lift = ((S.wa / (TAU / 16)) % 1 + 1) % 1, cl = lift * 0.2;
    ctx.save(); ctx.translate(BX, BY); ctx.rotate(S.gw); ctx.translate(-BX, -BY);
    ctx.save(); ctx.translate(BX + 46, BY - 34); ctx.rotate(2.25 + cl);
    ctx.fillStyle = C.steelHi; ctx.strokeStyle = C.steelLo; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(-4, -4); ctx.lineTo(31, -1.5); ctx.lineTo(33, 3); ctx.lineTo(-4, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    ctx.beginPath(); ctx.arc(BX + 46, BY - 34, 3, 0, TAU); ctx.fillStyle = C.brassHi; ctx.fill();
    ctx.strokeStyle = C.steelHi; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(BX + 70, BY + 6); ctx.quadraticCurveTo(BX + 70, BY - 44, BX + 30, BY - 30 - cl * 20); ctx.stroke();
    ctx.restore();
    if (S.click > 0.05) label(ctx, st, 'click', BX + 78, BY - 46, { italic: true, color: `rgba(255,233,166,${S.click})`, size: 17 });
    // crank key
    ctx.save(); ctx.translate(BX, BY); ctx.rotate(S.key);
    ctx.strokeStyle = C.steelHi; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(62, 0); ctx.stroke();
    ctx.strokeStyle = C.steel; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(62, 0); ctx.stroke();
    ctx.beginPath(); ctx.arc(62, 0, 11, 0, TAU); ctx.fillStyle = '#6b4526'; ctx.fill(); ctx.strokeStyle = C.gold; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, 8, 0, TAU); ctx.fillStyle = C.steel; ctx.fill(); ctx.strokeStyle = C.steelHi; ctx.lineWidth = 1; ctx.stroke();
    ctx.restore();
    if (S.w < 0.02 && !S.drag) { ctx.strokeStyle = C.bright; ctx.lineWidth = 1.5; ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.arc(BX, BY, 62, S.key + 0.3, S.key + 1.5); ctx.stroke(); ctx.setLineDash([]); const a = S.key + 1.5; arrow(ctx, BX + Math.cos(a - 0.1) * 62, BY + Math.sin(a - 0.1) * 62, BX + Math.cos(a + 0.06) * 62, BY + Math.sin(a + 0.06) * 62, C.bright, 1.5, 9); }
    // line, pulley, weight
    ctx.strokeStyle = C.gut; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x1, BY); ctx.lineTo(x1, py); ctx.arc(px, py, PR, 0, Math.PI); ctx.lineTo(x2, 208); ctx.stroke();
    ctx.beginPath(); ctx.arc(x2, 211, 2.6, 0, TAU); ctx.fillStyle = C.gut; ctx.fill();
    ctx.save(); ctx.translate(px, py); ctx.rotate(-S.w * HMAX / 0.022);
    ctx.beginPath(); ctx.arc(0, 0, PR - 1.5, 0, TAU); ctx.fillStyle = C.brass; ctx.fill(); ctx.strokeStyle = C.brassHi; ctx.lineWidth = 1; ctx.stroke();
    ctx.strokeStyle = C.brassLo; ctx.beginPath(); ctx.arc(0, 0, PR - 7, 0, TAU); ctx.stroke(); for (let i = 0; i < 3; i++) { const a = i * TAU / 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * (PR - 7), Math.sin(a) * (PR - 7)); ctx.stroke(); }
    ctx.restore();
    ctx.strokeStyle = C.steelHi; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, py + 30); ctx.arc(px + 4, py + 30, 4, Math.PI, 0, true); ctx.stroke();
    const wy = py + 40, wg = ctx.createLinearGradient(px - 28, 0, px + 28, 0); wg.addColorStop(0, '#2c2f30'); wg.addColorStop(0.3, C.leadHi); wg.addColorStop(0.55, C.lead); wg.addColorStop(1, '#232526');
    ctx.fillStyle = wg; ctx.fillRect(px - 28, wy, 56, 118); ctx.strokeStyle = '#9a9e9f'; ctx.lineWidth = 0.8; ctx.strokeRect(px - 28, wy, 56, 118);
    ctx.fillStyle = C.lead; ctx.beginPath(); ctx.ellipse(px, wy, 28, 5, 0, 0, TAU); ctx.fill(); ctx.stroke();
    label(ctx, st, '12 lb', px, wy + 66, { align: 'center', caps: true, color: '#d9dcdc', size: 14 });
    // day ladder
    const LX = 318;
    ctx.strokeStyle = C.faint; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(LX, YT); ctx.lineTo(LX, YB); ctx.stroke();
    for (let d = 0; d <= 8; d++) { const y = lerp(YB, YT, d / 8); ctx.beginPath(); ctx.moveTo(LX - 5, y); ctx.lineTo(LX + 5, y); ctx.stroke(); if (d % 2 === 0) label(ctx, st, d === 0 ? 'stopped' : d + ' days', LX + 10, y + 4, { caps: true, size: 12, color: C.dim }); }
    ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(LX - 7, py); ctx.lineTo(LX - 17, py - 5); ctx.lineTo(LX - 17, py + 5); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = C.faint; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(px + PR + 4, py); ctx.lineTo(LX - 18, py); ctx.stroke(); ctx.setLineDash([]);
    // energy gauge
    const GX = 404, GW = 22;
    ctx.fillStyle = 'rgba(255,255,255,.04)'; ctx.fillRect(GX, YT, GW, YB - YT);
    const gg = ctx.createLinearGradient(0, YB, 0, YT); gg.addColorStop(0, '#a87512'); gg.addColorStop(1, '#ffe9a6'); ctx.fillStyle = gg; ctx.fillRect(GX, py, GW, YB - py);
    ctx.strokeStyle = C.gold; ctx.lineWidth = 1; ctx.strokeRect(GX - 0.5, YT - 0.5, GW + 1, YB - YT + 1);
    label(ctx, st, Math.round(EMAX * S.w) + ' J', GX + GW / 2, YT - 10, { align: 'center', color: C.bright, size: 16 });
    label(ctx, st, 'energy', GX + GW / 2, YB + 18, { align: 'center', caps: true, color: C.dim, size: 12 });
    // forces overlay
    if (S.view === 'force') {
      arrow(ctx, px, wy + 100, px, wy + 168, C.verm, 3, 11); label(ctx, st, 'W = 53 N', px + 10, wy + 158, { color: C.verm, size: 15 });
      arrow(ctx, x1 + 9, py - 14, x1 + 9, py - 62, C.cel, 2.5, 10); arrow(ctx, x2 - 9, py - 14, x2 - 9, py - 62, C.cel, 2.5, 10);
      label(ctx, st, '26½ N', x1 + 16, py - 40, { color: C.cel, size: 14 }); label(ctx, st, '26½ N', x2 - 16, py - 40, { color: C.cel, size: 14, align: 'right' });
      ctx.strokeStyle = C.verm; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(BX, BY, BR + 14, Math.PI * 0.75, Math.PI * 1.25, true); ctx.stroke();
      const a = Math.PI * 0.75; arrow(ctx, BX + Math.cos(a - 0.12) * (BR + 14), BY + Math.sin(a - 0.12) * (BR + 14), BX + Math.cos(a + 0.1) * (BR + 15), BY + Math.sin(a + 0.1) * (BR + 15), C.verm, 2.5, 10);
      label(ctx, st, 'torque 0.68 N·m', 34, BY + 74, { color: C.verm, size: 14 });
      label(ctx, st, 'barrel radius 25½ mm', 34, BY + 92, { color: C.dim, italic: true, size: 13 });
    }
    roT += dt || 0.016;
    if (roT > 0.15) {
      roT = 0; const e = EMAX * S.w, days = S.w * 8;
      key.setAttribute('aria-valuenow', (S.w * TURNS).toFixed(1));
      $('#wt-turns').textContent = (S.w * TURNS).toFixed(1) + ' of 16';
      $('#wt-h').textContent = (S.w * HMAX).toFixed(2) + ' m';
      $('#wt-e').textContent = e.toFixed(0) + ' J';
      $('#wt-d').textContent = S.w <= 0 ? 'stopped' : days >= 1 ? days.toFixed(1) + ' days' : (days * 24).toFixed(0) + ' hours';
      $('#wt-run').textContent = S.run ? 'Pause' : 'Let a week go by';
      $('#wt-say').textContent = { empty: 'The weight is at the bottom and the clock has stopped. Wind it.', winding: 'Each click is the ratchet catching, so the weight cannot run back down if you let go of the key.', full: 'Fully wound. In the real clock you stop when you see the weight come up to the seat-board: never force it.', running: 'A whole day goes by in about three seconds. The weight sinks about six millimetres an hour: a tenth of a millimetre a minute.', paused: 'Paused. Wind some more, or let time run on.' }[S.mode];
      $('#wt-cmp').textContent = e < 1 ? '' : `${e.toFixed(0)} joules is about what it takes to lift ${Math.max(1, Math.round(e / 9.81))} one-kilo bag${Math.round(e / 9.81) > 1 ? 's' : ''} of sugar from the floor to the worktop; what a 5-watt LED bulb uses in ${(e / 5).toFixed(0)} seconds; or the food energy in ${(e / 22).toFixed(1)} milligrams of chocolate.`;
    }
  });
  sec._wt = S;
}
/* ── escapement geometry: a kinematic contact solver ─────────────────────────────
   Wheel centre at (0,0), tip radius 1, turning clockwise on screen (angle increasing, y down).
   Anchor pivots at (0,-√2) so that it spans 7½ teeth of a 30-tooth wheel; phi>0 lifts the
   entry (left) pallet and lowers the exit (right) pallet. The wheel is always urged forwards;
   it goes as far as the pallets allow, and is pushed back when a pallet digs in (recoil).
   Because the drawing uses exactly the polygons tested here, teeth and pallets cannot overlap. */
const ESC = (() => {
  const N = 30, P = TAU / N, RR = 0.76, PIV = [0, -Math.SQRT2];
  const H2 = 0.04, T2 = 0.04, U = 0.15, W = U + H2;       // nib: depth, tip position, height, face run
  const nibLocal = [[T2 - W, U], [T2, -H2], [T2 + 0.014, -H2 + 0.003], [T2 - W + 0.075, U]];
  const mk = (a) => nibLocal.map(([t, r]) => [Math.cos(a) * (1 + r) - Math.sin(a) * t, Math.sin(a) * (1 + r) + Math.cos(a) * t]);
  const A_IN = -0.75 * Math.PI, A_OUT = -0.25 * Math.PI;
  const nib0 = [mk(A_IN), mk(A_OUT)];
  const rotP = (p, phi) => { const c = Math.cos(phi), s = Math.sin(phi), x = p[0] - PIV[0], y = p[1] - PIV[1]; return [PIV[0] + x * c - y * s, PIV[1] + x * s + y * c]; };
  const nibs = (phi) => nib0.map((poly) => poly.map((p) => rotP(p, phi)));
  const tooth = (a) => [[Math.cos(a), Math.sin(a)], [RR * Math.cos(a + 0.56 * P), RR * Math.sin(a + 0.56 * P)], [RR * Math.cos(a - 0.1 * P), RR * Math.sin(a - 0.1 * P)]];
  function inside(pt, poly) { // convex polygon, either winding
    let sign = 0;
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length];
      const cr = (b[0] - a[0]) * (pt[1] - a[1]) - (b[1] - a[1]) * (pt[0] - a[0]);
      if (Math.abs(cr) < 1e-12) continue;
      const s = cr > 0 ? 1 : -1; if (sign && s !== sign) return false; sign = s;
    }
    return true;
  }
  /** which nib (0 entry, 1 exit) is fouled at wheel angle psi, anchor angle phi; -1 if free */
  function hit(psi, NB) {
    for (let k = 0; k < 2; k++) {
      const nb = NB[k], ac = k ? A_OUT : A_IN;
      const i0 = Math.round((ac - psi) / P);
      for (let i = i0 - 2; i <= i0 + 2; i++) {
        const a = psi + i * P, tp = [Math.cos(a), Math.sin(a)];
        if (inside(tp, nb)) return k;
        const tr = tooth(a);
        if (inside(nb[1], tr) || inside(nb[2], tr)) return k;
      }
    }
    return -1;
  }
  /** advance the wheel from psi by at most maxAdv with the anchor at phi. returns {psi, contact} */
  function solve(psi, phi, maxAdv) {
    const NB = nibs(phi);
    let h = hit(psi, NB);
    if (h >= 0) { let n = 0; const k = h; while (h >= 0 && n++ < 600) { psi -= 0.0004; h = hit(psi, NB); } return { psi, contact: k }; }
    let a = psi; const end = psi + maxAdv;
    while (a < end) {
      const nx = Math.min(end, a + 0.003); h = hit(nx, NB);
      if (h >= 0) { let lo = a, hi = nx; for (let i = 0; i < 9; i++) { const m = (lo + hi) / 2; if (hit(m, NB) >= 0) hi = m; else lo = m; } return { psi: lo, contact: h }; }
      a = nx;
    }
    return { psi: a, contact: hit(a + 0.0008, NB) };
  }
  return { N, P, RR, PIV, H2, nib0, nibs, tooth, solve, hit, A_IN, A_OUT };
})();

/* ════════════════════════ 3 · THE ESCAPEMENT ════════════════════════ */
function escapementLab(sec) {
  sec.innerHTML = `<div class="wrap">
  ${secHead(3, 'Lab three', 'The escapement', 'This is where the tick comes from. The weight is always trying to spin the wheels round; the anchor, rocking with the pendulum, lets just one tooth past at each swing. Tick: one tooth. Tock: the next. Slow it right down and watch the teeth.')}
  <div class="split ph-lab">
    <div class="lacquer tight ph-stage"><div class="ph-cv" id="ph-esc-cv"></div></div>
    <div class="ph-panel">
      <dl class="ph-read">
        <div><dt>Just now</dt><dd id="es-phase">…</dd></div>
        <div><dt>Pendulum swing</dt><dd id="es-amp">…</dd></div>
        <div><dt>One full swing</dt><dd id="es-per">…</dd></div>
        <div><dt>Ticks counted</dt><dd id="es-count">0</dd></div>
      </dl>
      <div class="ph-ctl"><span class="ph-sl-l">Speed</span>${chips('es-sp', [[1, 'Real time'], [0.25, '¼'], [0.05, '¹⁄₂₀'], [0, 'By hand']], 0.25)}</div>
      <div id="es-handwrap" hidden>${slider('es-hand', 'Move the pendulum yourself', -6.5, 6.5, 0.02, 0, '0.0°')}</div>
      <div class="row ph-tight">
        <button class="btn sm gold" type="button" id="es-step">Step: one tick</button>
        <button class="btn sm" type="button" id="es-push">Give the pendulum a swing</button>
        <button class="btn sm" type="button" id="es-stop">Stop the pendulum</button>
        ${soundBtn()}
      </div>
      <p class="ph-result" id="es-say"></p>
      <p class="small">Go and look at Mai’s seconds hand, the small one under the XII. At every tick it does not simply stop: it gives a tiny shudder <em>backwards</em>. That is the recoil you can see here, and it is how you know she has an anchor escapement.</p>
    </div>
  </div>
  <div class="ph-drills">
  ${drill(2, 'Four things happen at every tick', `
    <ol class="ph-steps">
      <li><strong>Impulse.</strong> A tooth presses on the sloping face of a pallet and slides along it. That push, passed down the crutch, is the little nudge that keeps the pendulum going.</li>
      <li><strong>Drop.</strong> The tooth slips off the end of the pallet. For an instant the wheel is free and springs forward.</li>
      <li><strong>The tick.</strong> A tooth on the far side of the wheel lands on the other pallet with a click. The wheel has moved on half a tooth.</li>
      <li><strong>Recoil.</strong> The pendulum has not finished its swing. It carries the pallet deeper, and the sloping face pushes the tooth, the wheel, the whole train and the weight itself a fraction <em>backwards</em>, before the swing turns and the impulse begins again.</li>
    </ol>
    <p>So the escapement does two jobs at once. It is a <strong>brake</strong>: it stops the weight from spinning the wheels away in a few seconds, and lets the energy out one tooth at a time. And it is a <strong>feeder</strong>: with each tooth it hands the pendulum back the scrap of energy that friction has just stolen from it. The pendulum decides <em>when</em>; the weight supplies the <em>push</em>.</p>
    <p>The wheel has 30 teeth and each tooth is dealt with twice, once by each pallet, so it goes round in 60 swings: once a minute. That is why its arbor can carry the seconds hand straight through the dial.</p>`)}
  ${drill(3, 'Recoil, Q, and Mr Graham’s improvement', `
    <p>The anchor escapement appeared in London about 1670 (it is credited variously to William Clement, Joseph Knibb and Robert Hooke) and it made the longcase clock possible: it needs a swing of only a few degrees, so a long, slow, heavy pendulum can hang in a narrow case and the circular error is small.</p>
    <p>A pendulum keeps better time the less it is interfered with. Its quality is measured by</p>
    <p class="formula">Q = 2π × (energy stored) / (energy lost per swing)</p>
    <p><strong>A rough figure for this clock.</strong> The weight delivers 64 J over 345,600 full swings: 0.19 mJ per swing at most. A 2 kg bob swinging 3° each side stores ½ m g L θ₀² = ½ × 2 × 9.81 × 0.994 × 0.052² ≈ 27 mJ. So Q is at least 2π × 27 / 0.19 ≈ 900, and since much of the weight’s energy is lost in the wheels before it reaches the pendulum, the true figure will be higher, in the thousands. (The bob has not been weighed; 2 kg is a guess at a typical one.) By comparison the pendulum in this diagram is heavily damped, with Q about 60, so that you can see it settle in seconds and not hours.</p>
    <p>Recoil is the anchor’s fault. During it the pallet is rubbing backwards against the tooth under the full force of the train, so the pendulum is never left alone, and any change in drive (thickening oil, a worn pivot) changes the swing and so the rate. Push the pendulum above and watch the timed swing: a recoil clock runs slightly <em>fast</em> when driven harder.</p>
    <p>About 1715 George Graham, working a mile from De Charmes’s shop, perfected the <strong>deadbeat</strong> escapement. Its pallets have two faces: a curved “dead” face, an arc centred on the pallet arbor, on which the tooth simply rests without being pushed back while the pendulum finishes its swing, and a short sloped face for the impulse. No recoil; the seconds hand stops dead. It became the standard for observatory regulators for two centuries. Household clocks like Mai kept the recoil anchor, which is cheaper, tolerant of wear and of a case that is not quite level, and perfectly good to a minute a week.</p>`)}
  ${drill(3, 'How this diagram is made', `
    <p>The pallet faces and teeth are real polygons, and at every instant the program finds how far the wheel can turn before a tooth touches a pallet: the wheel advances until it does, and is pushed back if a pallet digs in. Lock, drop and recoil are not scripted; they fall out of the geometry, as in the clock. The pendulum is the same equation as in Lab one, plus a small constant torque from whichever pallet is being pressed. The arcs are drawn about half as wide again as a real longcase clock’s, and the pendulum is cut short to fit the picture.</p>`)}
  </div></div>`;

  const st = mkStage($('#ph-esc-cv', sec), 620, 668);
  st.cv.setAttribute('aria-label', 'Anchor recoil escapement: a 30-tooth escape wheel, the anchor with two pallets, crutch and pendulum');
  const OX = 310, OY = 372, R = 150, PVY = OY + ESC.PIV[1] * R, SUSY = PVY - 44, PL = 644 - 56 - SUSY;
  const W0 = Math.PI, CD = 0.05, TQ = 0.0165;
  const S = { th: 5 * DEG, om: 0, psi: -3 * DEG, sp: 0.25, hand: false, contact: -1, phase: '', t: 0, tr: [], count: 0, up: null, per: null, peak: 0, amp: 5 * DEG, stepTo: null, vpsi: 0, lastLand: -1 };
  // wheel paths in unit coordinates
  const ring = new Path2D(), web = new Path2D();
  for (let i = 0; i < ESC.N; i++) { const [tp, lead] = ESC.tooth(i * ESC.P), nx = ESC.tooth((i + 1) * ESC.P)[2]; if (!i) ring.moveTo(tp[0], tp[1]); else ring.lineTo(tp[0], tp[1]); ring.lineTo(lead[0], lead[1]); ring.lineTo(nx[0], nx[1]); }
  ring.closePath(); ring.moveTo(0.63, 0); ring.arc(0, 0, 0.63, 0, TAU, true);
  for (let i = 0; i < 5; i++) { const a = i * TAU / 5, c = Math.cos(a), s = Math.sin(a); web.moveTo(-s * 0.06, c * 0.06); web.lineTo(c * 0.64 - s * 0.04, s * 0.64 + c * 0.04); web.lineTo(c * 0.64 + s * 0.04, s * 0.64 - c * 0.04); web.lineTo(s * 0.06, -c * 0.06); web.closePath(); }
  web.moveTo(0.15, 0); web.arc(0, 0, 0.15, 0, TAU);

  function advance(dts) { // dts: simulated seconds
    const n = Math.max(1, Math.ceil(dts / (1 / 600))), h = dts / n;
    for (let i = 0; i < n; i++) {
      const tq = S.contact === 0 ? TQ : S.contact === 1 ? -TQ : 0, p = S.th;
      const a = (th, om) => -W0 * W0 * Math.sin(th) - CD * om + tq;
      const k1 = a(S.th, S.om), k2 = a(S.th + S.om * h / 2, S.om + k1 * h / 2), k3 = a(S.th + (S.om + k1 * h / 2) * h / 2, S.om + k2 * h / 2), k4 = a(S.th + (S.om + k2 * h / 2) * h, S.om + k3 * h);
      S.th += h * (S.om + h / 6 * (k1 + k2 + k3)); S.om += h / 6 * (k1 + 2 * k2 + 2 * k3 + k4); S.t += h;
      S.peak = Math.max(S.peak, Math.abs(S.th));
      if (p < 0 && S.th >= 0) { const tc = S.t - h * S.th / (S.th - p); if (S.up != null) S.per = tc - S.up; S.up = tc; S.amp = S.peak; S.peak = 0; }
      wheel(h);
    }
  }
  function wheel(h) { // let the wheel follow the anchor
    S.vpsi = Math.min(S.vpsi + 60 * h, 7);                       // the freed wheel accelerates (rad/s), capped
    const r = ESC.solve(S.psi, S.th, Math.max(S.vpsi * h, 1e-5)), d = r.psi - S.psi;
    const was = S.contact;
    if (r.contact >= 0) { if (was < 0 || was !== r.contact) { if (S.lastLand !== r.contact) { S.count++; S.lastLand = r.contact; tickSound(r.contact === 1, Math.min(1, 0.5 + S.vpsi / 6)); if (S.stepTo === 'land') { S.stepTo = null; toHand(); } } } S.vpsi = 0; }
    S.phase = r.contact < 0 ? 'drop' : d > 2e-6 ? 'impulse' : d < -2e-6 ? 'recoil' : 'lock';
    S.contact = r.contact; S.psi = r.psi;
  }
  function setHand(th) { // move the anchor in small steps so nothing can jump a tooth
    const n = Math.max(1, Math.ceil(Math.abs(th - S.th) / 0.002)), a0 = S.th, p0 = S.psi, c0 = S.count;
    for (let i = 1; i <= n; i++) { S.th = a0 + (th - a0) * i / n; for (let j = 0; j < 4; j++) wheel(0.004); S.t += 0.016 / n; }
    S.om = 0;
    S.phase = S.count !== c0 ? 'landed' : S.psi - p0 > 1e-4 ? 'impulse' : S.psi - p0 < -1e-4 ? 'recoil' : 'lock';
  }
  const hand = $('#es-hand', sec);
  function toHand() { S.hand = true; S.om = 0; $('#es-handwrap').hidden = false; hand.value = clamp(S.th / DEG, -6.5, 6.5); $('#es-hand-o').textContent = (S.th / DEG).toFixed(1) + '°'; const c = $('input[name="es-sp"][value="0"]', sec); if (c) c.checked = true; }
  onChips(sec, 'es-sp', (v) => { if (+v === 0) toHand(); else { S.hand = false; S.sp = +v; $('#es-handwrap').hidden = true; if (Math.abs(S.th) < 0.03 && Math.abs(S.om) < 0.05) S.th = 5 * DEG; S.up = null; } });
  hand.addEventListener('input', () => { setHand(+hand.value * DEG); $('#es-hand-o').textContent = (+hand.value).toFixed(1) + '°'; });
  $('#es-step', sec).addEventListener('click', () => { if (S.hand) { $('#es-handwrap').hidden = true; } S.hand = false; S.stepTo = 'land'; if (!S.sp || S.sp > 0.25) S.sp = 0.25; if (S.amp < 0.045 && Math.abs(S.th) < 0.045) { S.th = 5 * DEG * (S.th < 0 ? -1 : 1); S.om = 0; } });
  $('#es-push', sec).addEventListener('click', () => { if (S.hand) { S.hand = false; $('#es-handwrap').hidden = true; S.sp = S.sp || 0.25; const c = $(`input[name="es-sp"][value="${S.sp}"]`, sec); if (c) c.checked = true; } S.th = 6 * DEG * (S.th < 0 ? -1 : 1); S.om = 0; S.up = null; S.peak = Math.abs(S.th); });
  $('#es-stop', sec).addEventListener('click', () => { S.om = 0; S.th = clamp(S.th, -0.01, 0.01); S.amp = 0; S.peak = 0; S.per = null; S.up = null; });

  const SAY = {
    impulse: ['A tooth is sliding along the entry pallet (left), pushing the anchor and, through the crutch, the pendulum.', 'A tooth is sliding along the exit pallet (right), pushing the pendulum the other way.'],
    recoil: ['Recoil: the pendulum is still swinging outwards and the entry pallet is forcing the wheel backwards.', 'Recoil: the exit pallet is forcing the wheel backwards. Watch the seconds hand.'],
    lock: ['The wheel is held on the entry pallet.', 'The wheel is held on the exit pallet.'],
    landed: ['Tick. A tooth slipped off the exit pallet, the wheel jumped on, and another tooth has landed on the entry pallet.', 'Tock. A tooth slipped off the entry pallet, the wheel jumped on, and another tooth has landed on the exit pallet.'],
  };
  let roT = 1;
  addLab($('#ph-esc-cv', sec), (dt) => {
    if (!S.hand && dt > 0) advance(dt * S.sp);
    S.tr.push([S.t, S.psi]); if (S.tr.length > 700) S.tr.shift();
    const ctx = st.begin(), th = S.th;
    // pendulum (behind), shortened
    const bx = OX + Math.sin(th) * PL, by = SUSY + Math.cos(th) * PL;
    ctx.fillStyle = C.brass; ctx.strokeStyle = C.brassHi; ctx.lineWidth = 1; ctx.fillRect(OX - 30, SUSY - 16, 60, 12); ctx.strokeRect(OX - 30, SUSY - 16, 60, 12);
    ctx.strokeStyle = C.steelLo; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(OX, SUSY - 4); ctx.lineTo(bx, by); ctx.stroke();
    ctx.strokeStyle = '#2c4460'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(OX, SUSY - 4); ctx.lineTo(bx, by); ctx.stroke();
    drawBob(ctx, bx, by, 30, -th);
    // crutch: from the pallet arbor down to a fork that embraces the rod
    const cl = 150, cx = OX + Math.sin(th) * cl, cy = PVY + Math.cos(th) * cl;
    ctx.strokeStyle = C.brassDim; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(OX, PVY); ctx.lineTo(cx, cy); ctx.stroke();
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(-th); ctx.strokeStyle = C.brass; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-8, 12); ctx.lineTo(-8, 0); ctx.lineTo(8, 0); ctx.lineTo(8, 12); ctx.stroke(); ctx.restore();
    // escape wheel
    ctx.save(); ctx.translate(OX, OY); ctx.scale(R, R); ctx.rotate(S.psi);
    ctx.fillStyle = C.brass; ctx.strokeStyle = C.brassHi; ctx.lineWidth = 1 / R; ctx.lineJoin = 'round';
    ctx.fill(ring, 'evenodd'); ctx.stroke(ring); ctx.fill(web); ctx.stroke(web);
    ctx.beginPath(); ctx.arc(0, 0, 0.04, 0, TAU); ctx.fillStyle = C.steelLo; ctx.fill(); ctx.strokeStyle = C.steelHi; ctx.stroke();
    ctx.beginPath(); ctx.arc(0.69, 0, 0.022, 0, TAU); ctx.fillStyle = C.verm; ctx.fill();
    ctx.restore();
    // direction arrow
    ctx.strokeStyle = C.faint; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(OX, OY, R * 0.5, 0.25, 1.15); ctx.stroke();
    arrow(ctx, OX + Math.cos(1.1) * R * 0.5, OY + Math.sin(1.1) * R * 0.5, OX + Math.cos(1.22) * R * 0.5, OY + Math.sin(1.22) * R * 0.5, 'rgba(224,174,53,.5)', 1.5, 8);
    // anchor
    ctx.save(); ctx.translate(OX, OY); ctx.scale(R, R); ctx.translate(ESC.PIV[0], ESC.PIV[1]); ctx.rotate(th); ctx.translate(-ESC.PIV[0], -ESC.PIV[1]);
    ctx.lineJoin = 'round';
    const arm = (nb, col, lw) => { const m = [(nb[0][0] + nb[3][0]) / 2, (nb[0][1] + nb[3][1]) / 2]; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(ESC.PIV[0], ESC.PIV[1]); ctx.quadraticCurveTo(m[0] * 0.98, ESC.PIV[1] + 0.02, m[0], m[1] + 0.004); ctx.stroke(); };
    ESC.nib0.forEach((nb) => arm(nb, C.steelHi, 0.125)); ESC.nib0.forEach((nb) => arm(nb, C.steel, 0.11));
    ESC.nib0.forEach((nb, k) => {
      ctx.beginPath(); nb.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath();
      ctx.fillStyle = S.contact === k ? '#6f95be' : C.steel; ctx.fill(); ctx.strokeStyle = C.steelHi; ctx.lineWidth = 1.2 / R; ctx.stroke();
      if (S.contact === k) { ctx.strokeStyle = S.phase === 'recoil' ? C.verm : C.bright; ctx.lineWidth = 3 / R; ctx.beginPath(); ctx.moveTo(nb[0][0], nb[0][1]); ctx.lineTo(nb[1][0], nb[1][1]); ctx.stroke(); }
    });
    ctx.beginPath(); ctx.arc(ESC.PIV[0], ESC.PIV[1], 0.085, 0, TAU); ctx.fillStyle = C.steel; ctx.fill(); ctx.strokeStyle = C.steelHi; ctx.lineWidth = 1.2 / R; ctx.stroke();
    ctx.beginPath(); ctx.arc(ESC.PIV[0], ESC.PIV[1], 0.03, 0, TAU); ctx.fillStyle = C.brassHi; ctx.fill();
    ctx.restore();
    // labels
    label(ctx, st, 'entry pallet', OX - R * 0.98, OY - R * 1.02, { align: 'right', caps: true, size: 13, color: S.contact === 0 ? C.bright : C.dim });
    label(ctx, st, 'exit pallet', OX + R * 0.98, OY - R * 1.02, { caps: true, size: 13, color: S.contact === 1 ? C.bright : C.dim });
    label(ctx, st, 'anchor', OX + 22, PVY - 16, { caps: true, size: 13, color: C.dim });
    label(ctx, st, 'escape wheel · 30 teeth', OX - 34, OY + R + 30, { align: 'right', caps: true, size: 13, color: C.dim });
    label(ctx, st, 'pendulum (cut short)', OX + 78, st.H - 20, { italic: true, size: 13.5, color: C.dim });
    // inset: the seconds dial
    const dx = 74, dy = 76, dr = 54;
    ctx.beginPath(); ctx.arc(dx, dy, dr, 0, TAU); ctx.fillStyle = '#d8bd72'; ctx.fill(); ctx.strokeStyle = C.brassHi; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.beginPath(); ctx.arc(dx, dy, dr - 13, 0, TAU); ctx.strokeStyle = '#6b521a'; ctx.lineWidth = 0.8; ctx.stroke();
    ctx.strokeStyle = '#3a2c0c'; for (let i = 0; i < 60; i++) { const a = i * TAU / 60, r1 = dr - (i % 5 ? 7 : 12); ctx.lineWidth = i % 5 ? 0.7 : 1.5; ctx.beginPath(); ctx.moveTo(dx + Math.cos(a) * r1, dy + Math.sin(a) * r1); ctx.lineTo(dx + Math.cos(a) * (dr - 2), dy + Math.sin(a) * (dr - 2)); ctx.stroke(); }
    const ha = S.psi * 1 - Math.PI / 2 + 3 * DEG;
    ctx.strokeStyle = C.steelLo; ctx.lineWidth = 2.4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(dx - Math.cos(ha) * 10, dy - Math.sin(ha) * 10); ctx.lineTo(dx + Math.cos(ha) * (dr - 9), dy + Math.sin(ha) * (dr - 9)); ctx.stroke(); ctx.lineCap = 'butt';
    ctx.beginPath(); ctx.arc(dx, dy, 3.5, 0, TAU); ctx.fillStyle = C.steelLo; ctx.fill();
    label(ctx, st, 'the seconds hand', dx, dy + dr + 18, { align: 'center', italic: true, size: 13.5, color: C.dim });
    // inset: trace of the wheel's angle
    const gx = st.W - 196, gy = 22, gw = 176, gh = 96;
    ctx.strokeStyle = C.faint; ctx.lineWidth = 1; ctx.strokeRect(gx + 0.5, gy + 0.5, gw, gh);
    if (S.tr.length > 2) {
      const t1 = S.t, span = 7, top = S.psi + 4 * DEG, rng = 46 * DEG;
      ctx.save(); ctx.beginPath(); ctx.rect(gx, gy, gw, gh); ctx.clip();
      ctx.strokeStyle = C.gold; ctx.lineWidth = 1.6; ctx.lineJoin = 'round'; ctx.beginPath(); let f = true;
      for (const [t, p] of S.tr) { if (t < t1 - span) continue; const x = gx + gw - (t1 - t) / span * gw, y = gy + (top - p) / rng * gh; if (f) { ctx.moveTo(x, y); f = false; } else ctx.lineTo(x, y); }
      ctx.stroke(); ctx.restore();
    }
    label(ctx, st, 'wheel angle against time', gx + gw, gy + gh + 17, { align: 'right', italic: true, size: 13.5, color: C.dim });
    roT += dt || 0.016;
    if (roT > 0.12) {
      roT = 0; const k = Math.max(0, S.contact);
      $('#es-phase').textContent = S.phase === 'drop' ? 'Drop' : S.phase === 'impulse' ? 'Impulse' : S.phase === 'recoil' ? 'Recoil' : S.phase === 'landed' ? 'Tick' : 'Held';
      $('#es-say').textContent = S.phase === 'drop' ? 'Drop: the tooth has slipped off the pallet and the wheel is free for an instant.' : (SAY[S.phase] || SAY.lock)[k] + (!S.hand && S.amp < ESC.H2 * 0.98 && Math.abs(S.th) < 0.04 ? ' The swing is too small to let a tooth escape: the clock has stopped. Give the pendulum a swing, as you would to start the real one.' : '');
      $('#es-amp').textContent = S.hand ? (S.th / DEG).toFixed(1) + '°' : '±' + (S.amp / DEG).toFixed(1) + '°';
      $('#es-per').textContent = S.hand || !S.per ? '–' : S.per.toFixed(3) + ' s';
      $('#es-count').textContent = S.count;
    }
  });
  sec._esc = S;
}

/* ════════════════════════ 4 · WHEELS & RATIOS ════════════════════════ */
function wheelsLab(sec) {
  const INFO = {
    hands: ['The hands', 'Pierced and blued steel', 'Three hands on three arbors. The minute hand is pushed friction-tight on to the centre arbor, which is why you can set the clock by moving it with a finger without hurting anything. The hour hand rides on the hour wheel’s pipe. The seconds hand sits on the very tip of the escape-wheel arbor.', ''],
    dial: ['The dial', 'Brass, twelve inches square', 'Everything in front of it is for reading; everything behind is for counting. Four dial feet pin it to the front plate. The holes: one for the hand arbors, one for the seconds arbor under XII, two for the winding squares, and the square window for the date.', ''],
    cannon: ['Cannon pinion', '36 teeth', 'A pinion on a tube, sprung on to the centre arbor so that it turns with it but can slip when you set the hands. It starts the “motion work”, the little train under the dial that makes the hour hand go at one-twelfth the speed of the minute hand.', 'once an hour'],
    minute: ['Minute wheel', '36 teeth, with a pinion of 6', 'Driven by the cannon pinion at one-to-one, so it also turns once an hour, but the other way. Its small pinion of 6 drives the hour wheel of 72.', 'once an hour'],
    hour: ['Hour wheel', '72 teeth', '72 ÷ 6 = 12, so it turns once in twelve hours. It rides loose on a pipe around the cannon pinion and carries the hour hand. In a rack-striking clock it also carries the snail that tells the strike what hour it is.', 'once in 12 hours'],
    date: ['Date wheel', 'geared 2 to 1 from the hour wheel', 'A wheel driven from the hour wheel at half its speed, so it turns once in 24 hours. It carries a single pin. Once a day, around midnight, the pin catches a tooth of the date ring and pushes it on by one.', 'once a day'],
    ring: ['Date ring', '31 teeth inside, numbered 1 to 31', 'A flat ring behind the dial, with the days of the month engraved on its face. One number shows through the square window above VI. It only moves when the date wheel’s pin nudges it.', 'once in 31 days'],
    fplate: ['Front plate', 'Brass', 'One of two thick brass plates held apart by turned pillars. Every arbor runs in a hole in each plate. The motion work sits on the outside of this one, under the dial.', ''],
    great: ['Great wheel and barrel', '96 teeth', 'The first wheel of the train. The gut line is wound on the grooved barrel; the weight’s pull on the line turns barrel and great wheel together. It is the slowest and strongest wheel in the clock. Sixteen turns of it last eight days.', 'once in 12 hours'],
    centre: ['Centre wheel', '60 teeth, on a pinion of 8', 'The great wheel’s 96 teeth drive its pinion of 8, so it turns 12 times as fast: exactly once an hour. Its arbor comes right through the middle of the dial and carries the minute hand. Everything else in the clock is arranged around that one fact.', 'once an hour'],
    third: ['Third wheel', '56 teeth, on a pinion of 8', 'A go-between. The centre wheel’s 60 teeth drive its pinion of 8 (7½ times as fast), and its own 56 teeth drive the escape pinion. It carries no hand. It is there only to make the numbers come out.', 'once every 8 minutes'],
    escape: ['Escape wheel', '30 teeth, on a pinion of 7', 'The last and fastest wheel, the one the anchor holds back. 56 ÷ 7 = 8 times as fast as the third wheel: once a minute, moving on half a tooth at each swing of the pendulum. Its arbor carries the seconds hand.', 'once a minute'],
    anchor: ['Anchor', 'Steel, two pallets', 'Rocks to and fro on its own arbor above the escape wheel, letting one tooth past at each swing. It sits between the plates; its arbor runs out through the back plate to the crutch. See Lab three.', 'to and fro every 2 seconds'],
    bplate: ['Back plate', 'Brass', 'The second plate. The pendulum hangs from a bracket (the “back cock”) screwed to the outside of it.', ''],
    pend: ['Crutch and pendulum', 'Iron rod, brass-faced bob', 'The crutch is a light rod hanging from the anchor’s arbor, ending in a fork that embraces the pendulum rod. Through it the pendulum rocks the anchor, and the anchor nudges the pendulum. The pendulum itself hangs separately, from a thin strip of spring steel.', 'one swing a second'],
  };
  sec.innerHTML = `<div class="wrap">
  ${secHead(4, 'Lab four', 'Wheels &amp; ratios', 'Behind the dial is a stack of brass wheels, each one driving a smaller one. Their only purpose is to count: sixty swings to the minute, sixty minutes to the hour, twelve hours round the dial. Pull the stack apart, speed up time, and tap any wheel.')}
  <div class="lacquer tight ph-stage ph-wide"><div class="ph-cv" id="ph-wh-cv"></div></div>
  <div class="ph-wh-ctl">
    ${slider('wh-ex', 'Explode: dial to pendulum', 0, 1, 0.01, 0.0, 'assembled')}
    ${slider('wh-sp', 'Speed of time', 0, 1, 0.005, 0.5, '×60')}
    <div class="row ph-tight"><button class="btn sm gold" type="button" id="wh-go">Pull it apart</button><button class="btn sm" type="button" id="wh-pause" aria-pressed="false">Pause</button></div>
  </div>
  <div class="ph-info lacquer tight" id="wh-info" aria-live="polite"><p class="caps">Tap a wheel</p><h4 class="gilt">Nothing chosen yet</h4><p>Each wheel will tell you how many teeth it has, what it is for and how often it goes round.</p></div>

  <h3 class="ph-h3">The sum the wheels are doing</h3>
  <p class="ph-simply">${lv(1)} A big wheel driving a small one makes the small one spin faster: by as many times as the big one has more teeth. Three such steps take one turn in twelve hours up to one turn a minute.</p>
  <div class="ph-ratio" id="wh-ratio">
    <button type="button" class="ph-rw" data-p="great"><b>96</b><span>great wheel</span><i>1 turn in 12 h</i></button>
    <span class="ph-rx"><b>96 ÷ 8</b><i>× 12</i></span>
    <button type="button" class="ph-rw" data-p="centre"><b>60</b><span>centre wheel</span><i>12 turns · one an hour</i></button>
    <span class="ph-rx"><b>60 ÷ 8</b><i>× 7½</i></span>
    <button type="button" class="ph-rw" data-p="third"><b>56</b><span>third wheel</span><i>90 turns · one in 8 min</i></button>
    <span class="ph-rx"><b>56 ÷ 7</b><i>× 8</i></span>
    <button type="button" class="ph-rw" data-p="escape"><b>30</b><span>escape wheel</span><i>720 turns · one a minute</i></button>
  </div>
  <p class="small">12 × 7½ × 8 = 720: the escape wheel turns 720 times for each turn of the great wheel, and 60 times for each turn of the centre wheel. Sixty seconds to the minute, sixty minutes to the hour, all in brass.</p>
  <div class="ph-ratio">
    <button type="button" class="ph-rw" data-p="cannon"><b>36</b><span>cannon pinion</span><i>one turn an hour</i></button>
    <span class="ph-rx"><b>36 ÷ 36</b><i>× 1</i></span>
    <button type="button" class="ph-rw" data-p="minute"><b>36 · 6</b><span>minute wheel &amp; pinion</span><i>one turn an hour</i></button>
    <span class="ph-rx"><b>6 ÷ 72</b><i>÷ 12</i></span>
    <button type="button" class="ph-rw" data-p="hour"><b>72</b><span>hour wheel</span><i>one turn in 12 h</i></button>
    <span class="ph-rx"><b>1 ÷ 2</b><i>÷ 2</i></span>
    <button type="button" class="ph-rw" data-p="date"><b>24 h</b><span>date wheel</span><i>one turn a day</i></button>
  </div>
  <p class="small">The motion work, under the dial, goes the other way: small driving large, slowing the hour hand to a twelfth of the minute hand’s speed.</p>
  <p class="honest">These tooth counts are the standard textbook train for a London eight-day longcase clock of about 1720 with a seconds pendulum, and many clocks of Mai’s kind have exactly these. But makers varied them (any set that multiplies to the same totals will do), and Mai’s own wheels have not been counted. Only a clockmaker with the movement on the bench could confirm them. The wheels are also drawn larger, against the dial, than they really are.</p>
  <div class="ph-drills">
  ${drill(2, 'Why does it need so many wheels?', `
    <p>The escape wheel must turn 720 times while the great wheel turns once. You could do that with a single pair, but the big wheel would need 720 times as many teeth as the small one: a wheel a couple of metres across. Three gentle steps of 12, 7½ and 8 do the same job in the space of a pair of hands.</p>
    <p>Notice which way the train runs. In a car’s gearbox or on a bicycle going uphill, a small wheel drives a large one, to get more force at less speed. A clock train is the opposite, a <strong>step-up</strong> train: large drives small, all the way. It turns the slow, heavy descent of the weight into the quick, feather-light flick of the escape wheel. That is also why the pendulum can control it: by the time the weight’s pull reaches the anchor there is hardly any force left to resist.</p>`)}
  ${drill(3, 'Gear ratios, torque, and why pinions have “leaves”', `
    <p class="formula">ratio = teeth on the driving wheel ÷ teeth on the driven pinion</p>
    <p>Two meshing wheels pass the same number of teeth per second, so the one with fewer teeth must turn more often. For Mai’s going train:</p>
    <p class="formula">(96 / 8) × (60 / 8) × (56 / 7) = 12 × 7.5 × 8 = 720</p>
    <p>Leave off the first step and you have the count from minute hand to seconds hand, (60/8) × (56/7) = 60. The escape wheel has 30 teeth and passes one for every two beats, so one turn takes 60 beats; at one beat a second, one minute. The whole design hangs together only for a pendulum that beats seconds, which is to say one 0.994 m long.</p>
    <p><strong>Torque.</strong> Power is torque × angular speed, and gears do not create power, so each step that multiplies the speed divides the torque by the same number (and friction takes a further few per cent at every mesh). 0.68 N·m at the barrel becomes less than 0.001 N·m at the escape wheel.</p>
    <p><strong>Leaves.</strong> The small steel wheels are called pinions and their teeth, leaves. They have as few as 6, 7 or 8 because the fewer the leaves, the bigger the ratio from a wheel of sensible size. Fewer than about 6 and the teeth no longer roll smoothly on one another but begin to butt and scrape, which is why you will not find a pinion of 4 in a good clock. Pinions are steel and wheels brass because unlike metals wear better together than like, and the pinion, turning many more times, takes most of the wear.</p>
    <p><strong>Eight days.</strong> The great wheel turns twice a day. Sixteen grooves on the barrel give 16 turns: 8 days. A thirty-hour clock is the same idea with fewer turns and a rope and pulley in place of the barrel; a month clock adds one more wheel to the train.</p>`)}
  </div></div>`;

  const st = mkStage($('#ph-wh-cv', sec), 920, 560, { below: 620, W: 560, H: 720 });
  st.cv.setAttribute('aria-label', 'The going train and motion work, which can be pulled apart from dial to pendulum');
  st.cv.style.touchAction = 'pan-y'; st.cv.style.cursor = 'pointer';
  const S = { e: 0, eT: 0, t: 10 * 3600 + 9 * 60 + 30, sp: 60, pause: false, sel: null, hover: null, wall: 0 };
  // geometry (front view, origin at the dial centre)
  const P3 = [-32.5, -43.65], PE = [0, -78], PG = [67, 24], PM = [-33.1, 33.1], PD = [0, 36], PA = [0, -78 - 30 * Math.SQRT2];
  const GS = {
    great: gearShape(66, 96, { spokes: 4, hub: 24 }), cpin: gearShape(5.5, 8, { solid: true, depth: 3.2 }), centre: gearShape(48, 60, { spokes: 4 }), tpin: gearShape(6.4, 8, { solid: true, depth: 3.4 }),
    third: gearShape(42, 56, { spokes: 4 }), epin: gearShape(5.25, 7, { solid: true, depth: 3.2 }),
    cannon: gearShape(23.4, 36, { spokes: 4, hub: 7 }), minute: gearShape(23.4, 36, { spokes: 4 }), mpin: gearShape(3.6, 6, { solid: true, depth: 2.6 }), hour: gearShape(43.2, 72, { spokes: 5, hub: 9 }),
    hpin: gearShape(12, 24, { solid: true, depth: 2.6 }), date: gearShape(24, 48, { spokes: 4 }),
  };
  const dir = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]);
  const LAYERS = ['hands', 'dial', 'motion work', 'front plate', 'going train', 'back plate', 'crutch & pendulum'];
  const PICK = [ // id, layer, x, y, r
    ['hands', 0, 0, 0, 16], ['cannon', 2, 0, 0, 12], ['hour', 2, 0, 0, 46], ['minute', 2, PM[0], PM[1], 26], ['date', 2, PD[0], PD[1], 22], ['ring', 2, 0, 69, 16],
    ['escape', 4, PE[0], PE[1], 30], ['anchor', 4, PA[0], PA[1] + 8, 26], ['third', 4, P3[0], P3[1], 44], ['centre', 4, 0, 0, 50], ['great', 4, PG[0], PG[1], 69], ['pend', 6, 0, 60, 40], ['pend', 6, 0, 114, 34],
  ];
  function lay() { // layout parameters
    const e = S.e, n = st.narrow;
    return n ? { cx: st.W / 2, cy: st.H / 2 + 6, ox: 36 * e, oy: -58 * e, sx: 1 - 0.3 * e, sh: 0.1 * e, u: lerp(1.5, 0.98, Math.min(1, e * 1.6)) }
      : { cx: st.W / 2, cy: st.H / 2 + 4, ox: 116 * e, oy: -9 * e, sx: 1 - 0.42 * e, sh: 0.15 * e, u: lerp(1.52, 1.12, Math.min(1, e * 1.6)) };
  }
  const org = (L, z) => [L.cx + (z - 3) * L.ox, L.cy + (z - 3) * L.oy];
  const proj = (L, z, x, y) => { const [ox, oy] = org(L, z); return [ox + L.u * L.sx * x, oy + L.u * (y + L.sh * x)]; };
  const setL = (ctx, L, z) => { const [ox, oy] = org(L, z); ctx.setTransform(st.k * L.u * L.sx, st.k * L.u * L.sh, 0, st.k * L.u, st.k * ox, st.k * oy); };
  function pick(X, Y) {
    const L = lay();
    for (const [id, z, x, y, r] of PICK) { const [ox, oy] = org(L, z), lx = (X - ox) / (L.u * L.sx), ly = (Y - oy) / L.u - L.sh * lx; if (Math.hypot(lx - x, ly - y) < r) return id; }
    for (const [id, z] of [['dial', 1], ['fplate', 3], ['bplate', 5]]) { const [ox, oy] = org(L, z), lx = (X - ox) / (L.u * L.sx), ly = (Y - oy) / L.u - L.sh * lx; if (S.e > 0.3 && Math.abs(lx) < (z === 1 ? 150 : 140) && ly > (z === 1 ? -150 : -140) && ly < (z === 1 ? 150 : 104)) return id; }
    return null;
  }
  function choose(id) {
    S.sel = id; const i = INFO[id]; if (!i) return;
    $('#wh-info', sec).innerHTML = `<p class="caps">${i[1]}${i[3] ? ' · turns ' + i[3] : ''}</p><h4 class="gilt shimmer-now">${i[0]}</h4><p>${i[2]}</p>`;
    $$('.ph-rw', sec).forEach((b) => b.classList.toggle('on', b.dataset.p === id));
  }
  st.cv.addEventListener('click', (e) => { const [x, y] = st.pt(e), id = pick(x, y); if (id) choose(id); });
  st.cv.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; const [x, y] = st.pt(e), id = pick(x, y); S.hover = id; const m = mh(); if (m.tip) { if (id) m.tip(e, INFO[id][0], INFO[id][1]); else m.tip(null); } });
  st.cv.addEventListener('pointerleave', () => { S.hover = null; const m = mh(); if (m.tip) m.tip(null); });
  $$('.ph-rw', sec).forEach((b) => b.addEventListener('click', () => { choose(b.dataset.p); }));
  const exName = (e) => e < 0.04 ? 'assembled' : e < 0.6 ? 'opening' : 'apart';
  $('#wh-ex').addEventListener('input', (e) => { S.e = S.eT = +e.target.value; $('#wh-ex-o').textContent = exName(S.e); });
  const spName = (s) => s < 1.5 ? 'real time' : s < 90 ? `×${Math.round(s)}` : s < 5400 ? `×${Math.round(s / 60) * 60} (${Math.round(s / 60)} min a second)` : `×${Math.round(s / 3600) * 3600} (${Math.round(s / 3600)} h a second)`;
  const spOf = (v) => v <= 0.75 ? Math.pow(3600, v / 0.75) : 3600 * Math.pow(12, (v - 0.75) / 0.25);
  $('#wh-sp').addEventListener('input', (e) => { S.sp = spOf(+e.target.value); $('#wh-sp-o').textContent = spName(S.sp); });
  S.sp = spOf(0.5); $('#wh-sp-o').textContent = spName(S.sp);
  $('#wh-go').addEventListener('click', () => { S.eT = S.eT > 0.5 ? 0 : 1; $('#wh-go').textContent = S.eT ? 'Put it back together' : 'Pull it apart'; });
  $('#wh-pause').addEventListener('click', (e) => { S.pause = !S.pause; e.target.setAttribute('aria-pressed', S.pause); e.target.textContent = S.pause ? 'Run' : 'Pause'; });

  const escRing = new Path2D();
  for (let i = 0; i < 30; i++) { const [tp, lead] = ESC.tooth(i * ESC.P), nx = ESC.tooth((i + 1) * ESC.P)[2]; if (!i) escRing.moveTo(tp[0], tp[1]); else escRing.lineTo(tp[0], tp[1]); escRing.lineTo(lead[0], lead[1]); escRing.lineTo(nx[0], nx[1]); }
  escRing.closePath(); escRing.moveTo(0.62, 0); escRing.arc(0, 0, 0.62, 0, TAU, true);
  const escWeb = new Path2D(); for (let i = 0; i < 4; i++) { const a = i * TAU / 4, c = Math.cos(a), s = Math.sin(a); escWeb.moveTo(-s * 0.07, c * 0.07); escWeb.lineTo(c * 0.64 - s * 0.05, s * 0.64 + c * 0.05); escWeb.lineTo(c * 0.64 + s * 0.05, s * 0.64 - c * 0.05); escWeb.lineTo(s * 0.07, -c * 0.07); escWeb.closePath(); } escWeb.moveTo(0.16, 0); escWeb.arc(0, 0, 0.16, 0, TAU);
  const hi = (id) => (S.sel === id ? { stroke: C.bright, lw: 1.8, fill: '#e2be5e' } : S.hover === id ? { stroke: C.bright, lw: 1.2 } : {});
  function plate(ctx, id) {
    ctx.fillStyle = S.sel === id ? 'rgba(224,174,53,.2)' : 'rgba(200,164,78,.09)'; ctx.strokeStyle = S.sel === id ? C.bright : C.brass; ctx.lineWidth = 1.3;
    ctx.fillRect(-140, -140, 280, 244); ctx.strokeRect(-140, -140, 280, 244);
    ctx.fillStyle = C.brassDim; for (const [x, y] of [[-126, -126], [126, -126], [-126, 90], [126, 90]]) { ctx.beginPath(); ctx.arc(x, y, 6, 0, TAU); ctx.fill(); }
    ctx.fillStyle = C.japan; ctx.strokeStyle = C.brassDim; ctx.lineWidth = 0.8; for (const p of [[0, 0], PE, P3, PG, PA]) { ctx.beginPath(); ctx.arc(p[0], p[1], 2.6, 0, TAU); ctx.fill(); ctx.stroke(); }
  }
  function handShape(ctx, len, w, tail) { ctx.beginPath(); ctx.moveTo(-w, tail); ctx.lineTo(-w * 0.8, -len * 0.35); ctx.quadraticCurveTo(-w * 3.2, -len * 0.62, 0, -len * 0.72); ctx.quadraticCurveTo(w * 3.2, -len * 0.62, w * 0.8, -len * 0.35); ctx.lineTo(w, tail); ctx.closePath(); ctx.moveTo(-w * 0.5, -len * 0.7); ctx.lineTo(0, -len); ctx.lineTo(w * 0.5, -len * 0.7); ctx.closePath(); }

  addLab($('#ph-wh-cv', sec), (dt) => {
    if (S.e !== S.eT) { S.e = Math.abs(S.eT - S.e) < 0.01 ? S.eT : S.e + (S.eT - S.e) * Math.min(1, (dt || 0.016) * 4.5); $('#wh-ex').value = S.e; $('#wh-ex-o').textContent = exName(S.e); }
    if (!S.pause) { S.t += dt * S.sp; S.wall += dt; }
    // the train moves in steps, a beat at a time, when time is slow enough to see them
    let t = S.t; if (S.sp < 12) { const f = t % 1; t = Math.floor(t) + (f > 0.86 ? ease((f - 0.86) / 0.14) : 0); }
    const cRot = t * TAU / 3600;
    const gRot = meshRot(cRot, 8, 96, dir([0, 0], PG)), r3 = meshRot(cRot, 60, 8, dir([0, 0], P3)), rEp = meshRot(r3, 56, 7, dir(P3, PE));
    const eRot = t * TAU / 60, mRot = meshRot(cRot, 36, 36, dir([0, 0], PM)), hRot = meshRot(mRot, 6, 72, dir(PM, [0, 0])), dRot = meshRot(hRot, 24, 48, dir([0, 0], PD));
    const day = t / 86400, df = day % 1, ringRot = -(Math.floor(day) + (df > 0.955 ? ease((df - 0.955) / 0.045) : 0)) * TAU / 31;
    const swing = 3.2 * DEG * Math.sin(Math.PI * (S.sp < 12 ? S.t : S.wall));
    const ctx = st.begin(), L = lay(), e = S.e;
    // arbors, as dashed threads through the stack
    if (e > 0.03) {
      ctx.strokeStyle = `rgba(224,174,53,${0.4 * Math.min(1, e * 2)})`; ctx.lineWidth = 1; ctx.setLineDash([3, 4]);
      for (const [p, z1, z2] of [[[0, 0], 0, 5], [PE, 0, 5], [PG, 1, 5], [P3, 3, 5], [PA, 3, 6], [PM, 2, 3]]) { const a = proj(L, z1, p[0], p[1]), b = proj(L, z2, p[0], p[1]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
      ctx.setLineDash([]);
    }
    // 6 · crutch & pendulum
    setL(ctx, L, 6);
    ctx.save(); ctx.translate(0, PA[1] - 16); ctx.rotate(swing);
    ctx.strokeStyle = S.sel === 'pend' ? C.steelHi : '#31506f'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 236); ctx.stroke();
    drawBob(ctx, 0, 250, 27, 0); ctx.restore();
    ctx.fillStyle = C.brass; ctx.fillRect(-16, PA[1] - 24, 32, 8);
    ctx.save(); ctx.translate(PA[0], PA[1]); ctx.rotate(swing); ctx.strokeStyle = S.sel === 'pend' ? C.bright : C.brass; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 120); ctx.moveTo(-6, 128); ctx.lineTo(-6, 120); ctx.lineTo(6, 120); ctx.lineTo(6, 128); ctx.stroke(); ctx.restore();
    // 5 · back plate
    setL(ctx, L, 5); plate(ctx, 'bplate');
    // 4 · going train
    setL(ctx, L, 4);
    ctx.setLineDash([4, 5]); ctx.strokeStyle = 'rgba(200,164,78,.4)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(-PG[0], PG[1], 66, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
    if (e > 0.5 || st.s > 0.9) { ctx.save(); ctx.font = `italic 400 ${Math.max(11, 9 / (st.s * L.u))}px ${FELL}`; ctx.fillStyle = 'rgba(200,164,78,.6)'; ctx.textAlign = 'center'; ctx.fillText('striking train', -PG[0] - 8, PG[1] + 24); ctx.fillText('(left out)', -PG[0] - 8, PG[1] + 38); ctx.restore(); }
    drawGear(ctx, GS.great, PG[0], PG[1], gRot, { ...hi('great'), mark: true });
    ctx.beginPath(); ctx.arc(PG[0], PG[1], 34, 0, TAU); ctx.fillStyle = S.sel === 'great' ? '#e2be5e' : C.brass; ctx.fill(); ctx.strokeStyle = C.brassHi; ctx.lineWidth = 0.8; ctx.stroke();
    ctx.strokeStyle = 'rgba(125,95,28,.55)'; for (const r of [28, 22, 16]) { ctx.beginPath(); ctx.arc(PG[0], PG[1], r, 0, TAU); ctx.stroke(); }
    ctx.save(); ctx.translate(PG[0], PG[1]); ctx.rotate(gRot); ctx.fillStyle = C.steelLo; ctx.strokeStyle = C.steelHi; ctx.fillRect(-4.5, -4.5, 9, 9); ctx.strokeRect(-4.5, -4.5, 9, 9); ctx.restore();
    drawGear(ctx, GS.third, P3[0], P3[1], r3 + 0.05, { ...hi('third'), mark: true });
    drawGear(ctx, GS.centre, 0, 0, cRot, { ...hi('centre'), mark: true });
    drawGear(ctx, GS.tpin, P3[0], P3[1], r3, { steel: true });
    drawGear(ctx, GS.cpin, 0, 0, cRot, { steel: true });
    ctx.save(); ctx.translate(PE[0], PE[1]); ctx.scale(30, 30); ctx.rotate(eRot - 0.05); const eh = hi('escape'); ctx.fillStyle = eh.fill || C.brass; ctx.strokeStyle = eh.stroke || C.brassHi; ctx.lineWidth = (eh.lw || 0.8) / 30; ctx.fill(escRing, 'evenodd'); ctx.stroke(escRing); ctx.fill(escWeb); ctx.stroke(escWeb); ctx.beginPath(); ctx.arc(0.7, 0, 0.05, 0, TAU); ctx.fillStyle = C.verm; ctx.fill(); ctx.restore();
    drawGear(ctx, GS.epin, PE[0], PE[1], rEp, { steel: true });
    // anchor
    ctx.save(); ctx.translate(PE[0], PE[1]); ctx.scale(30, 30); ctx.translate(ESC.PIV[0], ESC.PIV[1]); ctx.rotate(swing * 1.1); ctx.translate(-ESC.PIV[0], -ESC.PIV[1]);
    const acol = S.sel === 'anchor' ? C.steelHi : C.steel;
    ESC.nib0.forEach((nb) => { const m = [(nb[0][0] + nb[3][0]) / 2, (nb[0][1] + nb[3][1]) / 2]; ctx.strokeStyle = acol; ctx.lineWidth = 0.13; ctx.beginPath(); ctx.moveTo(ESC.PIV[0], ESC.PIV[1]); ctx.quadraticCurveTo(m[0] * 0.98, ESC.PIV[1] + 0.02, m[0], m[1]); ctx.stroke(); ctx.beginPath(); nb.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fillStyle = acol; ctx.fill(); });
    ctx.beginPath(); ctx.arc(ESC.PIV[0], ESC.PIV[1], 0.1, 0, TAU); ctx.fillStyle = acol; ctx.fill(); ctx.strokeStyle = C.steelHi; ctx.lineWidth = 0.03; ctx.stroke(); ctx.restore();
    // 3 · front plate
    setL(ctx, L, 3); plate(ctx, 'fplate');
    // 2 · motion work & date
    setL(ctx, L, 2);
    ctx.save(); ctx.rotate(ringRot); const rs = S.sel === 'ring';
    ctx.beginPath(); ctx.arc(0, 0, 80, 0, TAU); ctx.arc(0, 0, 58, 0, TAU, true); ctx.fillStyle = rs ? 'rgba(226,190,94,.5)' : 'rgba(200,164,78,.2)'; ctx.fill('evenodd'); ctx.strokeStyle = rs ? C.bright : C.brassDim; ctx.lineWidth = 0.9; ctx.stroke();
    ctx.beginPath(); for (let i = 0; i < 31; i++) { const a = (i + 0.5) * TAU / 31 + Math.PI / 2; ctx.moveTo(Math.cos(a - 0.05) * 58, Math.sin(a - 0.05) * 58); ctx.lineTo(Math.cos(a) * 54, Math.sin(a) * 54); ctx.lineTo(Math.cos(a + 0.05) * 58, Math.sin(a + 0.05) * 58); } ctx.stroke();
    ctx.fillStyle = rs ? C.bright : C.brass; ctx.font = `400 9px ${FELL}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (let i = 0; i < 31; i++) { ctx.save(); ctx.rotate(i * TAU / 31); ctx.fillText(String(i + 1), 0, 69.5); ctx.restore(); }
    ctx.restore();
    drawGear(ctx, GS.date, PD[0], PD[1], dRot, hi('date'));
    ctx.save(); ctx.translate(PD[0], PD[1]); ctx.rotate(-(day % 1) * TAU + Math.PI / 2 + 0.16); ctx.beginPath(); ctx.arc(20, 0, 2.4, 0, TAU); ctx.fillStyle = C.verm; ctx.fill(); ctx.restore();
    drawGear(ctx, GS.hour, 0, 0, hRot, hi('hour'));
    drawGear(ctx, GS.minute, PM[0], PM[1], mRot, hi('minute'));
    drawGear(ctx, GS.mpin, PM[0], PM[1], mRot, { steel: true });
    drawGear(ctx, GS.hpin, 0, 0, hRot, { fill: C.brassDim });
    drawGear(ctx, GS.cannon, 0, 0, cRot, { ...hi('cannon'), fill: S.sel === 'cannon' ? '#e2be5e' : '#d8b860' });
    // 1 · dial
    setL(ctx, L, 1);
    const da = lerp(0.1, 0.5, Math.min(1, e * 1.5)), ds = S.sel === 'dial';
    ctx.beginPath(); ctx.rect(-150, -150, 300, 300); ctx.rect(-7, 62, 14, 14); ctx.moveTo(PG[0] + 6, PG[1]); ctx.arc(PG[0], PG[1], 6, 0, TAU); ctx.moveTo(-PG[0] + 6, PG[1]); ctx.arc(-PG[0], PG[1], 6, 0, TAU);
    ctx.fillStyle = `rgba(216,189,114,${ds ? da + 0.2 : da})`; ctx.fill('evenodd'); ctx.strokeStyle = ds ? C.bright : C.brass; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.strokeStyle = `rgba(243,223,160,${0.5 + e * 0.4})`; ctx.lineWidth = 1; for (const r of [146, 138, 104]) { ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke(); }
    ctx.beginPath(); ctx.arc(PE[0], PE[1], 31, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(PE[0], PE[1], 23, 0, TAU); ctx.stroke();
    for (let i = 0; i < 60; i++) { const a = i * TAU / 60; ctx.lineWidth = i % 5 ? 0.6 : 1.4; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 138, Math.sin(a) * 138); ctx.lineTo(Math.cos(a) * 146, Math.sin(a) * 146); ctx.stroke(); }
    ctx.fillStyle = `rgba(23,20,15,${0.55 + e * 0.4})`; ctx.font = `400 22px ${FELL}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((n, i) => { ctx.save(); ctx.rotate(i * TAU / 12); ctx.translate(0, -121); if (i > 3 && i < 9) ctx.rotate(Math.PI); ctx.fillStyle = e < 0.2 ? 'rgba(244,230,184,.75)' : 'rgba(23,20,15,.9)'; ctx.fillText(n, 0, 1); ctx.restore(); });
    // 0 · hands
    setL(ctx, L, 0);
    const hs = S.sel === 'hands';
    ctx.fillStyle = hs ? C.steelHi : '#27405c'; ctx.strokeStyle = C.steelHi; ctx.lineWidth = 0.9;
    ctx.save(); ctx.rotate(t * TAU / 43200); handShape(ctx, 92, 4.2, 12); ctx.fill(); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.rotate(cRot); handShape(ctx, 136, 2.6, 16); ctx.fill(); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.translate(PE[0], PE[1]); ctx.rotate(eRot); ctx.lineWidth = 1.6; ctx.strokeStyle = hs ? C.steelHi : '#3d5f85'; ctx.beginPath(); ctx.moveTo(0, 7); ctx.lineTo(0, -27); ctx.stroke(); ctx.restore();
    ctx.beginPath(); ctx.arc(0, 0, 5, 0, TAU); ctx.fillStyle = '#27405c'; ctx.fill(); ctx.stroke();
    // layer names
    ctx.setTransform(st.k, 0, 0, st.k, 0, 0);
    if (e > 0.55) {
      const al = Math.min(1, (e - 0.55) * 4);
      LAYERS.forEach((n, z) => {
        if (st.narrow && z === 0) { const p = proj(L, 0, -150, -150); label(ctx, st, n, p[0], p[1] - 8, { caps: true, size: 11.5, color: `rgba(244,230,184,${al})` }); }
        else if (st.narrow) { const p = proj(L, z, 146, z === 6 ? -40 : 96); label(ctx, st, n, Math.min(st.W - 6, p[0] + 6), p[1] + 14, { caps: true, size: 11.5, color: `rgba(244,230,184,${al})`, align: p[0] + 100 > st.W ? 'right' : 'left' }); }
        else { const p = proj(L, z, 0, 0); label(ctx, st, n, p[0], st.H - 16, { caps: true, size: 13, color: `rgba(244,230,184,${al})`, align: 'center' }); }
      });
    }
    // clock time
    const hh = Math.floor(t / 3600) % 12 || 12, mm = Math.floor(t / 60) % 60, ss = Math.floor(t) % 60;
    label(ctx, st, `${hh}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`, 16, 26, { size: 17, color: C.dim });
  });
  sec._wh = S;
}

/* ════════════════════════ 5 · THE STRIKE ════════════════════════ */
function strikeLab(sec) {
  sec.innerHTML = `<div class="wrap">
  ${secHead(5, 'Lab five', 'The strike', 'On the hour a second set of wheels wakes up, lifts a hammer and lets it fall on the bell: once at one o’clock, twelve times at twelve. But how does a machine count? There were two answers in De Charmes’s day. Try both.')}
  <div class="split ph-lab">
    <div class="lacquer tight ph-stage"><div class="ph-cv" id="ph-st-cv"></div></div>
    <div class="ph-panel">
      <div class="ph-ctl">${chips('st-mode', [['count', 'Countwheel'], ['rack', 'Rack and snail']], 'count')}</div>
      <dl class="ph-read">
        <div><dt>The hands say</dt><dd id="st-h">12 o’clock</dd></div>
        <div><dt>The bell last struck</dt><dd id="st-n">12</dd></div>
      </dl>
      <div class="row ph-tight">
        <button class="btn gold" type="button" id="st-go">Strike the next hour</button>
        <button class="btn sm" type="button" id="st-skip">Push the hands on an hour, silently</button>
        <button class="btn sm" type="button" id="st-again">Lift the detent: strike again</button>
        ${soundBtn()}
      </div>
      <p class="ph-result" id="st-say">In step.</p>
      <p class="small" id="st-ex"></p>
    </div>
  </div>
  <div class="ph-drills">
  ${drill(2, 'Two ways to count', `
    <p><strong>The countwheel</strong> (the older way) is a wheel with twelve notches cut at growing distances round its rim. While the clock strikes, the wheel turns and a steel finger rides on the rim. When the finger drops into the next notch, the striking stops. The gaps are 1, 2, 3 … 12 blows long, so the wheel simply <em>remembers where it has got to</em>. It never looks at the hands. If the strike is ever set off without the hands moving, or the hands are moved without it striking, it will be wrong at every hour afterwards until someone puts it back in step.</p>
    <p><strong>The rack and snail</strong> (invented in London by Edward Barlow in about 1676) looks before it strikes. On the hour wheel is a <em>snail</em>, a cam with twelve steps like a spiral staircase, that turns with the hour hand. Just before the hour a toothed <em>rack</em> is let fall until its tail lands on the snail. At one o’clock the step is high and the rack falls by one tooth; at twelve it is low and the rack falls twelve. Then a turning pin gathers the rack up again one tooth at a time, and the hammer strikes once for each. Because it reads the hour afresh every time, it cannot get out of step.</p>
    <p class="honest">Which has Mai? We do not know. London makers were changing from one to the other during De Charmes’s working life: the countwheel was usual on eight-day clocks in the late 1600s, and the rack had largely taken over by about 1720. The bell and its hammer can be glimpsed through the hood’s side windows, but the counting work is hidden. There is one clue you can gather without touching anything: if she has ever struck the wrong hour after her hands were moved, she is a countwheel clock; if she is always right, a rack. A clockmaker could tell at a glance behind the dial.</p>`)}
  ${drill(3, 'Counting the blows, and the power they take', `
    <p class="formula">1 + 2 + 3 + … + 12 = ½ × 12 × 13 = 78</p>
    <p>78 blows in twelve hours, <strong>156 a day</strong>, 1,248 in the eight days between windings. That is why the countwheel’s rim is divided into 78 parts, and why the striking train needs a weight of its own: it must lift the hammer 1,248 times on one winding. Each lift of the hammer tail stores a little energy in the hammer spring, which the bell then turns into sound. A fly (a small spinning vane, an air brake) at the fast end of the striking train keeps the blows evenly spaced, about a second apart.</p>
    <p>The bell is bell-metal, a bronze of about four parts copper to one of tin, and its note is fixed by its size and thickness. The one sounded here is synthesised: a handful of pure tones at the unequal intervals a real bell produces, dying away at different rates.</p>`)}
  </div></div>`;

  const st = mkStage($('#ph-st-cv', sec), 620, 430);
  st.cv.setAttribute('aria-label', 'Striking work: a countwheel or a rack and snail, with the hammer and bell');
  const CUM = [0]; for (let i = 1; i <= 12; i++) CUM[i] = CUM[i - 1] + i;
  const S = { mode: 'count', h: 12, cw: 12, last: 12, q: null, pos: 78, rho: 0, ham: 0, gp: 0, det: 0, ring: 0 };
  // rack geometry
  const RP = [372, 336], LT = 118, DEL = 3 * DEG, SC = [254, 258];
  const tailTip = (rho) => { const a = Math.PI + rho * DEL; return [RP[0] + Math.cos(a) * LT, RP[1] + Math.sin(a) * LT]; };
  const SR = []; for (let n = 1; n <= 12; n++) { const t = tailTip(n); SR[n] = Math.hypot(t[0] - SC[0], t[1] - SC[1]); }
  const sAng = Math.atan2(tailTip(6)[1] - SC[1], tailTip(6)[0] - SC[0]);
  function strike(n) { if (S.q) return; S.q = { n, i: 0, t: -0.5, hit: false }; if (S.mode === 'count') { S.q.from = S.pos % 78; S.q.to = S.q.from + n; } }
  const say = () => {
    const ok = S.last === S.h;
    $('#st-h').textContent = S.h + ' o’clock'; $('#st-n').textContent = S.q ? S.q.i + ' …' : String(S.last);
    $('#st-say').innerHTML = S.q ? 'Striking…' : ok ? 'In step: the bell agrees with the hands.' : `<strong>Out of step.</strong> The hands say ${S.h}, but the bell struck ${S.last}. ${S.mode === 'count' ? 'The countwheel has no idea. Lift the detent to make it strike again until it catches up.' : ''}`;
    $('#st-again').hidden = S.mode !== 'count';
    $('#st-ex').textContent = S.mode === 'count' ? 'The countwheel strikes whatever comes next on its rim, whatever the hands say.' : 'The rack falls until its tail meets the snail, and the snail turns with the hour hand. Try to put it out of step: you cannot.';
  };
  $('#st-go').addEventListener('click', () => { if (S.q) return; S.h = S.h % 12 + 1; if (S.mode === 'count') { S.cw = S.cw % 12 + 1; strike(S.cw); } else strike(S.h); say(); });
  $('#st-skip').addEventListener('click', () => { if (S.q) return; S.h = S.h % 12 + 1; if (S.mode === 'rack') S.last = S.last; say(); });
  $('#st-again').addEventListener('click', () => { if (S.q || S.mode !== 'count') return; S.cw = S.cw % 12 + 1; strike(S.cw); say(); });
  onChips(sec, 'st-mode', (v) => { if (S.q) S.q = null; S.mode = v; S.rho = 0; S.det = 0; S.cw = S.last = S.h; S.pos = CUM[S.h]; say(); });
  say();

  addLab($('#ph-st-cv', sec), (dt) => {
    const q = S.q, BEAT = 0.95;
    if (q && dt > 0) {
      q.t += dt;
      if (q.t >= 0) {
        const i = Math.floor(q.t / BEAT), f = q.t / BEAT - i;
        if (i >= q.n) { S.last = q.n; S.q = null; S.rho = 0; S.det = 0; if (S.mode === 'count') S.pos = q.to; say(); }
        else {
          if (f > 0.5 && q.hitI !== i) { q.hitI = i; q.i = i + 1; S.ham = 1; S.ring = 1; bellSound(); say(); }
          if (S.mode === 'count') { S.pos = q.from + Math.min(q.n, q.t / BEAT); S.det = 1; }
          else { S.rho = q.n - i - ease(clamp((f - 0.15) / 0.5, 0, 1)); S.gp = (i + clamp((f - 0.05) / 0.7, 0, 1)) * TAU; }
        }
      } else { const u = 1 + q.t / 0.5; if (S.mode === 'rack') S.rho = q.n * ease(u); else S.det = ease(u); }
    }
    S.ham = Math.max(0, S.ham - (dt || 0.016) * 5); S.ring = Math.max(0, S.ring - (dt || 0.016) * 0.9);
    const ctx = st.begin();
    // the hour, on a little dial
    const dx = 70, dy = 72, dr = 50;
    ctx.beginPath(); ctx.arc(dx, dy, dr, 0, TAU); ctx.fillStyle = '#d8bd72'; ctx.fill(); ctx.strokeStyle = C.brassHi; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.strokeStyle = '#3a2c0c'; for (let i = 0; i < 12; i++) { const a = i * TAU / 12; ctx.lineWidth = i % 3 ? 1 : 2.4; ctx.beginPath(); ctx.moveTo(dx + Math.cos(a) * (dr - 10), dy + Math.sin(a) * (dr - 10)); ctx.lineTo(dx + Math.cos(a) * (dr - 3), dy + Math.sin(a) * (dr - 3)); ctx.stroke(); }
    const ha = S.h * TAU / 12 - Math.PI / 2; ctx.lineCap = 'round'; ctx.strokeStyle = C.steelLo; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(dx, dy); ctx.lineTo(dx + Math.cos(ha) * 26, dy + Math.sin(ha) * 26); ctx.stroke();
    ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(dx, dy); ctx.lineTo(dx, dy - 38); ctx.stroke(); ctx.lineCap = 'butt';
    // bell & hammer
    const bx = 540, byy = 92, sh = Math.sin(S.ring * 40) * S.ring * 1.6;
    ctx.save(); ctx.translate(bx + sh, byy);
    const bg = ctx.createLinearGradient(-60, 0, 60, 0); bg.addColorStop(0, '#7a5f22'); bg.addColorStop(0.35, '#e9cf86'); bg.addColorStop(1, '#6e551d');
    ctx.beginPath(); ctx.moveTo(-62, 30); ctx.bezierCurveTo(-58, -34, -30, -50, 0, -50); ctx.bezierCurveTo(30, -50, 58, -34, 62, 30); ctx.closePath(); ctx.fillStyle = bg; ctx.fill(); ctx.strokeStyle = C.brassHi; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = C.steelLo; ctx.fillRect(-3, -62, 6, 14); ctx.restore();
    if (S.ring > 0.05) { ctx.strokeStyle = `rgba(255,233,166,${S.ring * 0.6})`; ctx.lineWidth = 1.2; for (const r of [76, 90, 104]) { ctx.beginPath(); ctx.arc(bx, byy, r + (1 - S.ring) * 30, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); } }
    const hf = q && q.t >= 0 ? (q.t / BEAT) % 1 : 1, hp = [474, 356], hang = -0.03 - (hf < 0.5 ? ease(hf / 0.5) * 0.17 : 0) + S.ham * 0.035;
    ctx.save(); ctx.translate(hp[0], hp[1]); ctx.rotate(hang);
    ctx.strokeStyle = C.steelHi; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -232); ctx.stroke();
    ctx.fillStyle = C.steel; ctx.strokeStyle = C.steelHi; ctx.lineWidth = 1; ctx.fillRect(-18, -250, 22, 22); ctx.strokeRect(-18, -250, 22, 22);
    ctx.beginPath(); ctx.arc(0, 0, 6, 0, TAU); ctx.fillStyle = C.brass; ctx.fill(); ctx.restore();
    label(ctx, st, 'bell', bx, byy + 52, { align: 'center', caps: true, size: 13, color: C.dim }); label(ctx, st, 'hammer', hp[0] + 14, hp[1] - 40, { caps: true, size: 13, color: C.dim });
    if (S.mode === 'count') {
      const cx = 262, cy = 252, R1 = 118, R0 = 100, rot = -Math.PI / 2 - (S.pos / 78) * TAU;
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
      ctx.beginPath();
      for (let k = 1; k <= 12; k++) { const a0 = CUM[k - 1] / 78 * TAU + 0.035, a1 = CUM[k] / 78 * TAU - 0.035; ctx.lineTo(Math.cos(a0) * R0, Math.sin(a0) * R0); ctx.arc(0, 0, R1, a0, Math.max(a0, a1)); ctx.lineTo(Math.cos(a1) * R0, Math.sin(a1) * R0); }
      ctx.closePath(); ctx.moveTo(70, 0); ctx.arc(0, 0, 70, 0, TAU, true);
      ctx.fillStyle = C.brass; ctx.fill('evenodd'); ctx.strokeStyle = C.brassHi; ctx.lineWidth = 1; ctx.stroke();
      ctx.strokeStyle = C.brass; ctx.lineWidth = 9; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(i * TAU / 4) * 72, Math.sin(i * TAU / 4) * 72); ctx.stroke(); }
      ctx.beginPath(); ctx.arc(0, 0, 14, 0, TAU); ctx.fillStyle = C.brass; ctx.fill(); ctx.strokeStyle = C.brassHi; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = C.japan; ctx.font = `400 ${st.fs(15)}px ${FELL}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (let k = 1; k <= 12; k++) { const a = (CUM[k - 1] + CUM[k]) / 2 / 78 * TAU; ctx.save(); ctx.rotate(a); ctx.translate(85, 0); ctx.rotate(-a - rot); ctx.fillText(String(k), 0, 0); ctx.restore(); }
      ctx.restore();
      // detent
      const lift = S.det * 18; ctx.save(); ctx.translate(430, 118); ctx.rotate(Math.atan2(cy - R0 - 4 - lift - 118, cx - 430));
      const len = Math.hypot(cx - 430, cy - R0 - 4 - lift - 118);
      ctx.fillStyle = C.steel; ctx.strokeStyle = C.steelHi; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, -5); ctx.lineTo(len - 6, -4); ctx.lineTo(len + 2, 10); ctx.lineTo(len - 10, 5); ctx.lineTo(0, 5); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
      ctx.beginPath(); ctx.arc(430, 118, 6, 0, TAU); ctx.fillStyle = C.brass; ctx.fill();
      label(ctx, st, 'detent', 372, 100, { caps: true, size: 13, color: C.dim }); label(ctx, st, 'countwheel · 78 parts', cx, cy + R1 + 26, { align: 'center', caps: true, size: 13, color: C.dim });
    } else {
      // snail (turns with the hour hand)
      ctx.save(); ctx.translate(SC[0], SC[1]); ctx.rotate(sAng - (S.h - 0.5) * TAU / 12);
      ctx.beginPath(); for (let n = 1; n <= 12; n++) { const a0 = (n - 1) * TAU / 12, a1 = n * TAU / 12; ctx.lineTo(Math.cos(a0) * SR[n], Math.sin(a0) * SR[n]); ctx.arc(0, 0, SR[n], a0, a1); }
      ctx.closePath(); ctx.fillStyle = C.brass; ctx.fill(); ctx.strokeStyle = C.brassHi; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = C.japan; ctx.font = `400 ${st.fs(12)}px ${FELL}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (let n = 1; n <= 12; n++) { const a = (n - 0.5) * TAU / 12, r = Math.max(13, SR[n] - 11); if (SR[n] > 22) { ctx.save(); ctx.translate(Math.cos(a) * r, Math.sin(a) * r); ctx.rotate(-(sAng - (S.h - 0.5) * TAU / 12)); ctx.fillText(String(n), 0, 0); ctx.restore(); } }
      ctx.beginPath(); ctx.arc(0, 0, 5, 0, TAU); ctx.fillStyle = C.steelLo; ctx.fill(); ctx.restore();
      // rack
      ctx.save(); ctx.translate(RP[0], RP[1]); ctx.rotate(S.rho * DEL);
      ctx.fillStyle = C.steel; ctx.strokeStyle = C.steelHi; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(-LT, -3); ctx.lineTo(-LT + 8, 5); ctx.lineTo(0, 7); ctx.lineTo(0, -7); ctx.closePath(); ctx.fill(); ctx.stroke();           // tail
      const RA = 168, a0 = -118 * DEG, NT = 14, a2 = a0 + (NT + 1) * DEL, am = (a0 + a2) / 2;
      ctx.strokeStyle = C.steelHi; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(am) * (RA - 14), Math.sin(am) * (RA - 14)); ctx.stroke();
      ctx.strokeStyle = C.steel; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(am) * (RA - 14), Math.sin(am) * (RA - 14)); ctx.stroke();
      ctx.strokeStyle = C.steelHi; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(0, 0, RA - 18, a2, a0 - 0.02, true);
      for (let i = 0; i <= NT; i++) { const a = a0 + i * DEL; ctx.lineTo(Math.cos(a) * (RA - 2), Math.sin(a) * (RA - 2)); ctx.lineTo(Math.cos(a + DEL * 0.15) * (RA + 7), Math.sin(a + DEL * 0.15) * (RA + 7)); }
      ctx.lineTo(Math.cos(a2) * (RA - 2), Math.sin(a2) * (RA - 2)); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
      ctx.beginPath(); ctx.arc(RP[0], RP[1], 6, 0, TAU); ctx.fillStyle = C.brass; ctx.fill();
      // gathering pallet
      const ga = -118 * DEG + 13 * DEL, gx = RP[0] + Math.cos(ga) * (168 + 20), gy = RP[1] + Math.sin(ga) * (168 + 20);
      ctx.save(); ctx.translate(gx, gy); ctx.rotate(-S.gp + ga + Math.PI);
      ctx.beginPath(); ctx.arc(0, 0, 8, 0, TAU); ctx.fillStyle = C.brass; ctx.fill(); ctx.strokeStyle = C.brassHi; ctx.stroke();
      ctx.fillStyle = C.steelHi; ctx.fillRect(0, -2, 15, 4); ctx.restore();
      label(ctx, st, 'gathering pallet', gx - 16, gy - 12, { caps: true, size: 13, color: C.dim, align: 'right' });
      label(ctx, st, 'rack', RP[0] - 12, RP[1] - 70, { caps: true, size: 13, color: C.dim, align: 'right' });
      label(ctx, st, 'snail', SC[0], SC[1] + SR[1] + 22, { align: 'center', caps: true, size: 13, color: C.dim });
    }
  });
  sec._st = S;
}

/* ════════════════════════ 6 · THE CALENDAR ════════════════════════ */
function calendarLab(sec) {
  const MONTHS = [['January', 31], ['February', 28], ['March', 31], ['April', 30], ['May', 31], ['June', 30], ['July', 31], ['August', 31], ['September', 30], ['October', 31], ['November', 30], ['December', 31]];
  sec.innerHTML = `<div class="wrap">
  ${secHead(6, 'Lab six', 'The calendar', 'The little square window above the VI shows the day of the month. Behind it is a ring with the numbers 1 to 31, and once a night, around midnight, a pin gives it a push. Run the clock through midnight and watch.')}
  <div class="split ph-lab">
    <div class="lacquer tight ph-stage"><div class="ph-cv" id="ph-cal-cv"></div></div>
    <div class="ph-panel">
      <dl class="ph-read">
        <div><dt>The real date</dt><dd id="cal-true">1 January</dd></div>
        <div><dt>Mai’s window shows</dt><dd id="cal-shown">1</dd></div>
      </dl>
      <div class="row ph-tight">
        <button class="btn gold" type="button" id="cal-night">Run through midnight</button>
        <button class="btn sm" type="button" id="cal-month">Let the month go by</button>
        <button class="btn sm" type="button" id="cal-push">Push the ring on a day</button>
      </div>
      <p class="ph-result" id="cal-say">The first of January, and the window says 1.</p>
      <p class="small">Pushes by hand so far this year: <strong id="cal-n">0</strong>.</p>
    </div>
  </div>
  <div class="ph-drills">
  ${drill(2, 'Why she needs your help five times a year', `
    <p>The ring has 31 teeth and knows nothing of the months. After the 30th of April it will dutifully show 31, when it ought to show 1. So at the end of every month shorter than 31 days it must be pushed on by hand: one day after April, June, September and November, and three days after February (two in a leap year). <em>Thirty days hath September, April, June and November…</em></p>
    <p>That is five visits a year, and seven pushes in all. To move it, open the hood door and gently push the ring on with a fingertip through the window, or let a clockmaker show you the way this particular clock prefers; and never do it within two or three hours of midnight, while the pin is engaged with the ring.</p>
    <p class="honest">The arrangement shown, a pin on a wheel turning once in 24 hours, driven at two-to-one from the hour wheel, is the usual one for a square date window on a London dial of this period. Mai’s has not been examined. Some clocks use a 31-tooth wheel with the numbers on its face in place of a ring; the principle is the same.</p>`)}
  ${drill(3, 'The year Mai lost eleven days', `
    <p>When this clock was made, England still used the old Julian calendar, by then eleven days behind the Gregorian calendar of most of Europe, and began the legal year on 25 March. The Calendar (New Style) Act of 1750 put both right. In 1752 Wednesday 2 September was followed by Thursday 14 September.</p>
    <p>Mai was then about thirty years old. Whoever owned her that September had to push her date ring forward, not by one day, but by eleven: from 2 round to 14. A perpetual calendar, which knows the lengths of the months and even the leap years, was beyond any ordinary clock of 1720; it takes a wheel that turns once in four years. Mai leaves the months to you.</p>`)}
  </div></div>`;

  const st = mkStage($('#ph-cal-cv', sec), 520, 404);
  st.cv.setAttribute('aria-label', 'The date ring with 31 teeth, the 24-hour wheel with its pin, and the date window');
  const S = { day: 0.5, target: null, shown: 1, m: 0, d: 1, n: 0, pushA: 0, fast: 0, queue: 0 };
  const CX = 260, CY = 176, RO = 168, RI = 128, WC = [260, 176 + 70], PINR = 52;
  const dateG = gearShape(40, 48, { spokes: 4 });
  const upd = (msg) => { $('#cal-true').textContent = S.d + ' ' + MONTHS[S.m][0]; $('#cal-shown').textContent = String(((S.shown - 1) % 31 + 31) % 31 + 1); $('#cal-n').textContent = S.n; if (msg) $('#cal-say').innerHTML = msg; };
  const shownNow = () => ((S.shown - 1) % 31 + 31) % 31 + 1;
  function passNight() { // one real midnight goes by
    S.shown++; S.d++; if (S.d > MONTHS[S.m][1]) { S.d = 1; S.m = (S.m + 1) % 12; if (S.m === 0) S.n = 0; }
  }
  const verdict = () => shownNow() === S.d ? `The ${S.d === 1 ? 'first' : S.d + (S.d === 2 ? 'nd' : S.d === 3 ? 'rd' : 'th')} of ${MONTHS[S.m][0]}, and the window agrees.` : `<strong>It is ${S.d} ${MONTHS[S.m][0]}, but the window says ${shownNow()}.</strong> ${MONTHS[(S.m + 11) % 12][0]} had only ${MONTHS[(S.m + 11) % 12][1]} days. Push the ring on.`;
  $('#cal-night').addEventListener('click', () => { if (S.target != null) return; S.target = Math.floor(S.day) + 1.5; S.fast = 0; });
  $('#cal-month').addEventListener('click', () => { if (S.target != null) return; const left = MONTHS[S.m][1] - S.d + 1; S.target = Math.floor(S.day) + left + 0.5; S.fast = 1; });
  $('#cal-push').addEventListener('click', () => { if (S.target != null) return; const was = shownNow() !== S.d; S.shown++; S.pushA = 1; if (was) S.n++; upd(verdict()); });
  upd();
  addLab($('#ph-cal-cv', sec), (dt) => {
    if (S.target != null && dt > 0) {
      const before = Math.floor(S.day);
      S.day = Math.min(S.target, S.day + dt * (S.fast ? Math.max(1.2, (S.target - S.day) * 1.6) : 0.22));
      if (Math.floor(S.day) > before) { passNight(); upd(S.fast ? `${S.d} ${MONTHS[S.m][0]}…` : null); }
      if (S.day >= S.target) { S.target = null; upd(verdict()); }
    }
    S.pushA = Math.max(0, S.pushA - (dt || 0.016) * 3);
    const df = S.day % 1, hr = df * 24;
    // ring position: steps as the pin passes the bottom, between about 11 pm and 1 am
    const eng = df > 0.955 ? ease((df - 0.955) / 0.09) : df < 0.045 ? ease((df + 0.045) / 0.09) : (df < 0.5 ? 1 : 0);
    const frac = df >= 0.5 ? eng : eng - 1;
    const ringPos = S.shown - 1 + frac - ease(S.pushA);
    const ctx = st.begin();
    ctx.save(); ctx.translate(CX, CY); ctx.rotate(-ringPos * TAU / 31);
    ctx.beginPath(); ctx.arc(0, 0, RO, 0, TAU); ctx.arc(0, 0, RI, 0, TAU, true); ctx.fillStyle = '#d2b565'; ctx.fill('evenodd'); ctx.strokeStyle = C.brassHi; ctx.lineWidth = 1; ctx.stroke();
    ctx.beginPath(); for (let i = 0; i < 31; i++) { const a = (i + 0.5) * TAU / 31 + Math.PI / 2; ctx.moveTo(Math.cos(a - 0.06) * RI, Math.sin(a - 0.06) * RI); ctx.lineTo(Math.cos(a) * (RI - 11), Math.sin(a) * (RI - 11)); ctx.lineTo(Math.cos(a + 0.06) * RI, Math.sin(a + 0.06) * RI); ctx.closePath(); } ctx.fillStyle = C.brass; ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#17140f'; ctx.font = `400 21px ${FELL}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (let i = 0; i < 31; i++) { ctx.save(); ctx.rotate(i * TAU / 31); ctx.fillText(String(i + 1), 0, (RO + RI) / 2 + 1); ctx.restore(); }
    ctx.restore();
    // 24-hour wheel and its pin
    const wr = -df * TAU;
    drawGear(ctx, dateG, WC[0], WC[1], wr, {});
    const pa = Math.PI / 2 - df * TAU, pxp = WC[0] + Math.cos(pa) * PINR * 0 + Math.cos(pa) * 34, pyp = WC[1] + Math.sin(pa) * 34;
    ctx.strokeStyle = C.steelHi; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(WC[0], WC[1]); ctx.lineTo(WC[0] + Math.cos(pa) * 46, WC[1] + Math.sin(pa) * 46); ctx.stroke();
    ctx.beginPath(); ctx.arc(WC[0] + Math.cos(pa) * 46, WC[1] + Math.sin(pa) * 46, 4.5, 0, TAU); ctx.fillStyle = C.verm; ctx.fill(); ctx.strokeStyle = C.bright; ctx.lineWidth = 0.8; ctx.stroke();
    void pxp; void pyp;
    // the window in the dial
    const wy = CY + (RO + RI) / 2;
    ctx.fillStyle = 'rgba(15,13,10,.5)'; ctx.beginPath(); ctx.rect(0, 0, st.W, st.H); ctx.rect(CX - 21, wy - 19, 42, 38); ctx.fill('evenodd');
    ctx.strokeStyle = C.gold; ctx.lineWidth = 2; ctx.strokeRect(CX - 21, wy - 19, 42, 38); ctx.strokeStyle = C.leaf || C.gold; ctx.lineWidth = 0.8; ctx.strokeRect(CX - 25, wy - 23, 50, 46);
    // redraw wheel faintly above the veil so the mechanism stays readable
    ctx.globalAlpha = 0.55; drawGear(ctx, dateG, WC[0], WC[1], wr, {}); ctx.globalAlpha = 1;
    ctx.strokeStyle = C.steelHi; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(WC[0], WC[1]); ctx.lineTo(WC[0] + Math.cos(pa) * 46, WC[1] + Math.sin(pa) * 46); ctx.stroke();
    ctx.beginPath(); ctx.arc(WC[0] + Math.cos(pa) * 46, WC[1] + Math.sin(pa) * 46, 4.5, 0, TAU); ctx.fillStyle = C.verm; ctx.fill();
    label(ctx, st, 'the window above VI', CX, wy + 44, { align: 'center', italic: true, size: 14, color: C.pale });
    label(ctx, st, '24-hour', WC[0] - 50, WC[1] - 2, { caps: true, size: 12.5, color: C.pale, align: 'right' }); label(ctx, st, 'wheel & pin', WC[0] - 50, WC[1] + 13, { caps: true, size: 12.5, color: C.pale, align: 'right' });
    label(ctx, st, 'date ring · 31 teeth', 14, 24, { caps: true, size: 12.5, color: C.dim });
    const h12 = Math.floor(hr) % 12 || 12, mins = Math.floor((hr % 1) * 60);
    label(ctx, st, `${h12}:${String(mins).padStart(2, '0')} ${hr < 12 ? (hr < 5 ? 'at night' : 'in the morning') : hr < 12.02 ? 'midday' : hr < 17 ? 'in the afternoon' : hr < 21 ? 'in the evening' : 'at night'}`, st.W - 14, 24, { align: 'right', size: 16, color: C.bright });
  });
  sec._cal = S;
}

/* ════════════════════════ 7 · GAMES ════════════════════════ */
function gamesLab(sec) {
  sec.innerHTML = `<div class="wrap">
  ${secHead(7, 'To finish', 'Three small games', 'Nothing to win and no clock to beat. Each is one idea from the labs above, turned into something to try.')}
  <div class="ph-games">

  <article class="lacquer ph-game" id="g-rate">
    <i class="spray tr"></i><i class="spray bl"></i>
    <p class="caps">Game one</p><h3 class="gilt">Set her right</h3>
    <p>The clock has been checked against the wireless for a week. Turn the rating nut, wait a day, and see. Get her within three seconds a day in as few goes as you can.</p>
    <div class="ph-g-row">
      <svg viewBox="0 0 200 190" class="ph-g-nut" role="img" aria-label="The bob and its rating nut">
        <defs><radialGradient id="g-bg" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#f6e6ad"/><stop offset=".5" stop-color="#c8a44e"/><stop offset="1" stop-color="#7d5f1c"/></radialGradient></defs>
        <rect x="96" y="0" width="8" height="182" fill="#44648a" stroke="#9dbddc" stroke-width=".6"/>
        <line x1="20" x2="180" y1="74" y2="74" stroke="rgba(224,174,53,.4)" stroke-dasharray="3 4"/>
        <g id="g-bob"><circle cx="100" cy="74" r="50" fill="url(#g-bg)" stroke="#f3dfa0"/><circle cx="100" cy="74" r="41" fill="none" stroke="rgba(80,58,14,.4)"/><rect x="82" y="127" width="36" height="15" fill="#c8a44e" stroke="#f3dfa0"/><g id="g-knurl" stroke="#7d5f1c" stroke-width="1.1"></g></g>
      </svg>
      <div>
        <p class="ph-g-big" id="g-err">…</p>
        <div class="row ph-tight"><button class="btn sm" type="button" id="g-up">Raise the bob ¼ turn</button><button class="btn sm" type="button" id="g-down">Lower the bob ¼ turn</button></div>
        <p class="readout" id="g-turn">Nut not yet turned</p>
        <div class="row ph-tight"><button class="btn gold" type="button" id="g-wait">Wait a day and see</button><button class="btn sm" type="button" id="g-new">A different clock</button></div>
      </div>
    </div>
    <p class="ph-result" id="g-say">Which way? Remember: a longer pendulum is a slower one.</p>
    <ol class="ph-log" id="g-log"></ol>
  </article>

  <article class="lacquer ph-game" id="g-train">
    <i class="spray tr"></i><i class="spray bl"></i>
    <p class="caps">Game two</p><h3 class="gilt">Build the train</h3>
    <p>You are the clockmaker. The pendulum beats seconds and the escape wheel has 30 teeth, so it will turn once a minute whatever you do. Choose the wheels between it and the minute hand so that the minute hand goes round in exactly one hour. There is more than one right answer.</p>
    <div class="ph-cv ph-g-cv" id="g-train-cv"></div>
    <div class="ph-g-picks">
      <div><span class="ph-sl-l">Centre wheel</span>${chips('gt-cw', [[48, '48'], [60, '60'], [64, '64'], [72, '72']], 64)}</div>
      <div><span class="ph-sl-l">Third pinion</span>${chips('gt-p3', [[6, '6'], [7, '7'], [8, '8']], 8)}</div>
      <div><span class="ph-sl-l">Third wheel</span>${chips('gt-w3', [[45, '45'], [48, '48'], [56, '56'], [60, '60']], 56)}</div>
      <div><span class="ph-sl-l">Escape pinion</span>${chips('gt-pe', [[6, '6'], [7, '7'], [8, '8']], 7)}</div>
    </div>
    <p class="formula" id="gt-sum"></p>
    <p class="ph-result" id="gt-say"></p>
  </article>

  <article class="lacquer ph-game" id="g-hig">
    <i class="spray tr"></i><i class="spray bl"></i>
    <p class="caps">Game three</p><h3 class="gilt">Mr Higgins’s problem</h3>
    <p>Mr Higgins has a clock in every room and would like to know whether they agree. He has no watch. So he looks at each clock in turn and writes down what it says.</p>
    <div class="ph-g-row ph-hig">
      <svg viewBox="0 0 300 380" class="ph-house" role="img" aria-label="A house in cross-section with four rooms: attic, bedroom, kitchen and hall, each with a clock">
        <g fill="none" stroke="#e0ae35" stroke-width="1.6" stroke-linejoin="round">
          <path d="M20 372V96L150 12l130 84v276z" fill="#15120d"/>
          <path d="M20 96h260M20 188h260M20 280h260" />
          <path d="M214 372v-44h40v44" stroke-width="1.1"/><circle cx="246" cy="352" r="1.6"/><path d="M40 300h36v30H40zM58 300v30M40 315h36" stroke-width="1"/>
          <path d="M206 250h54M214 250v30M252 250v30" stroke-width="1"/><path d="M36 240h44v40H36zM36 252h44" stroke-width="1"/>
          <path d="M196 158h72v-16h-54v16M196 158v22M268 158v22" stroke-width="1"/><path d="M38 116h40v34H38zM58 116v34" stroke-width="1"/>
          <path d="M206 96V78h34v18" stroke-width="1"/>
        </g>
        <g id="hig-clocks" font-family="IM Fell English,serif" font-size="13" fill="#f4e6b8" text-anchor="middle"></g>
        <g id="hig-man" style="transition:transform 1.5s cubic-bezier(.4,0,.3,1)">
          <ellipse cx="0" cy="-33" rx="11" ry="2.4" fill="#e0ae35"/><rect x="-6" y="-43" width="12" height="10" fill="#e0ae35"/>
          <circle cx="0" cy="-25" r="6.5" fill="#f4e6b8"/><path d="M-9 0l3-17h12l3 17z" fill="#b4472d"/><path d="M-5 0v8M5 0v8" stroke="#f4e6b8" stroke-width="2.4"/>
          <g id="hig-watch" opacity="0"><path d="M6 -12q8 2 9 8" stroke="#e0ae35" fill="none"/><circle cx="16" cy="-1" r="4.5" fill="#f3dfa0" stroke="#7d5f1c"/></g>
        </g>
      </svg>
      <div>
        <ol class="ph-log ph-note" id="hig-log"></ol>
        <p class="ph-result" id="hig-say">He begins at the top of the house.</p>
        <div class="row ph-tight" id="hig-btns"></div>
      </div>
    </div>
    <p class="small">After <em>Clocks and More Clocks</em> by Pat Hutchins (1970), the picture book Mai Higgins is named for. The telling and the drawing here are our own; the book is better.</p>
  </article>
  </div></div>`;

  /* — game one: the rating nut — */
  const PITCH = 0.6, PERMM = 86400 * 0.5 / (L_MAI * 1000);       // mm per turn (this nut); s/day per mm
  const R = { err: 0, turns: 0, tries: 0, done: false, lastErr: null };
  const frac = (q) => { const w = Math.floor(Math.abs(q) / 4), r = Math.abs(q) % 4; return (w ? w : '') + (r ? ['', '¼', '½', '¾'][r] : '') || '0'; };
  const errTxt = (e) => Math.abs(e) < 0.5 ? 'keeping time' : `${Math.abs(e).toFixed(0)} s a day ${e > 0 ? 'fast' : 'slow'}`;
  let bobY = 0;
  function rDraw() {
    $('#g-err').innerHTML = R.done ? `<span class="gilt shimmer-now">${errTxt(R.err)}</span>` : errTxt(R.err);
    $('#g-turn').textContent = R.turns === 0 ? 'Nut not yet turned' : `Nut turned ${frac(R.turns)} turn${Math.abs(R.turns) > 4 ? 's' : ''}: bob ${R.turns > 0 ? 'lowered' : 'raised'}`;
    $('#g-bob').setAttribute('transform', `translate(0 ${bobY})`);
    let k = ''; const ph = ((bobY * 3 + R.turns * 2.3) % 7 + 7) % 7; for (let x = 84 + ph; x < 117; x += 7) k += `<line x1="${x}" x2="${x}" y1="128" y2="141"/>`; $('#g-knurl').innerHTML = k;
  }
  function rNew() { const mag = 25 + Math.floor(Math.random() * 110); R.err = (Math.random() < 0.5 ? -1 : 1) * mag; R.turns = 0; R.tries = 0; R.done = false; R.lastErr = null; bobY = 0; $('#g-log').innerHTML = ''; $('#g-say').textContent = 'Which way? Remember: a longer pendulum is a slower one.'; rDraw(); }
  const turn = (q) => { if (R.done) return; R.turns = clamp(R.turns + q, -40, 40); bobY = clamp(bobY + q * 0.9, -16, 16); rDraw(); };
  $('#g-up').addEventListener('click', () => turn(-1)); $('#g-down').addEventListener('click', () => turn(1));
  $('#g-new').addEventListener('click', rNew);
  $('#g-wait').addEventListener('click', () => {
    if (R.done) { rNew(); return; }
    if (R.turns === 0) { $('#g-say').textContent = 'Nothing has changed, so nothing will. Turn the nut first.'; return; }
    const before = R.err, t = R.turns / 4; R.err = before - t * PITCH * PERMM; R.tries++; R.turns = 0;
    const li = document.createElement('li'); li.textContent = `${frac(Math.round(t * 4))} turn${Math.abs(t) > 1 ? 's' : ''} ${t > 0 ? 'lower' : 'higher'}: from ${errTxt(before)} to ${errTxt(R.err)}`; $('#g-log').append(li);
    if (Math.abs(R.err) <= 3) { R.done = true; $('#g-say').innerHTML = `<strong>Within three seconds a day</strong>, in ${R.tries} ${R.tries === 1 ? 'go: a clockmaker’s touch' : 'goes'}. That is as well as a clock of 1720 can be asked to keep. On this nut one whole turn moves the bob ${PITCH} mm, worth ${(PITCH * PERMM).toFixed(0)} seconds a day.`; $('#g-wait').textContent = 'Another clock'; }
    else {
      const worse = Math.abs(R.err) > Math.abs(before) && Math.sign(R.err) === Math.sign(before);
      $('#g-say').textContent = worse ? `Worse: that was the wrong way. She is ${R.err > 0 ? 'fast, so the pendulum must be longer: lower the bob' : 'slow, so the pendulum must be shorter: raise the bob'}.`
        : Math.sign(R.err) !== Math.sign(before) ? `Too far: now she is ${errTxt(R.err)}. Come back a little. That move changed her by ${Math.abs(before - R.err).toFixed(0)} seconds a day.`
          : `Right way, not far enough. ${Math.abs(t) === 0.25 ? 'A quarter turn' : 'That move'} changed her by ${Math.abs(before - R.err).toFixed(0)} seconds a day: how much more does she need?`;
    }
    if (!R.done) $('#g-wait').textContent = 'Wait a day and see';
    rDraw();
  });
  rNew();

  /* — game two: build the train — */
  const gt = mkStage($('#g-train-cv', sec), 600, 224, { below: 480, W: 372, H: 216 });
  gt.cv.setAttribute('aria-label', 'Your chosen wheels, meshing and turning');
  const T = { cw: 64, p3: 8, w3: 56, pe: 7, t: 0 };
  const escRing = new Path2D();
  for (let i = 0; i < 30; i++) { const [tp, lead] = ESC.tooth(i * ESC.P), nx = ESC.tooth((i + 1) * ESC.P)[2]; if (!i) escRing.moveTo(tp[0], tp[1]); else escRing.lineTo(tp[0], tp[1]); escRing.lineTo(lead[0], lead[1]); escRing.lineTo(nx[0], nx[1]); }
  escRing.closePath(); escRing.moveTo(0.6, 0); escRing.arc(0, 0, 0.6, 0, TAU, true);
  function tUpd() {
    const r1 = T.cw / T.p3, r2 = T.w3 / T.pe, tot = r1 * r2, mins = tot, ok = Math.abs(tot - 60) < 1e-9;
    const f = (x) => Number.isInteger(x) ? String(x) : x.toFixed(3).replace(/0+$/, '');
    $('#gt-sum').textContent = `(${T.cw} ÷ ${T.p3}) × (${T.w3} ÷ ${T.pe}) = ${f(r1)} × ${f(r2)} = ${f(tot)}`;
    const mai = T.cw === 60 && T.p3 === 8 && T.w3 === 56 && T.pe === 7;
    $('#gt-say').innerHTML = ok ? `<strong class="gilt shimmer-now">It keeps time.</strong> The escape wheel turns 60 times for each turn of the centre wheel: sixty minutes to the hour. ${mai ? 'And this is the very train a London maker of 1720 would most likely have cut: 60 and 8, 56 and 7.' : 'A perfectly good clock, though not the usual London one. Can you find 60 and 8, 56 and 7?'}`
      : `The escape wheel turns ${f(tot)} times while the centre wheel turns once, so the minute hand takes <strong>${f(mins)} minutes</strong> to go round. This clock ${tot > 60 ? 'loses' : 'gains'} ${f(Math.abs(60 - tot))} minute${Math.abs(60 - tot) === 1 ? '' : 's'} in every hour. ${tot > 60 ? 'Too much gearing-up: try a smaller wheel or a bigger pinion.' : 'Not enough gearing-up: try a bigger wheel or a smaller pinion.'}`;
  }
  ['cw', 'p3', 'w3', 'pe'].forEach((k) => onChips(sec, 'gt-' + k, (v) => { T[k] = +v; tUpd(); }));
  tUpd();
  addLab($('#g-train-cv', sec), (dt) => {
    T.t += dt;
    const ctx = gt.begin(), z = gt.narrow ? 1.5 : 1.9, m = 0.86, rc = T.cw * m / 2 * z, rp3 = T.p3 * m / 2 * z, m2 = 0.8, rw3 = T.w3 * m2 / 2 * z, rpe = T.pe * m2 / 2 * z, re = 23 * z;
    const y = gt.H / 2, total = rc + (rc + rp3) + (rw3 + rpe) + re, x0 = (gt.W - total) / 2 + rc, x1 = x0 + rc + rp3, x2 = x1 + rw3 + rpe;
    // the pendulum fixes the escape wheel's speed; everything else follows from it through the teeth
    const eRot = T.t * TAU / 8, r3 = meshRot(eRot, T.pe, T.w3, Math.PI), cRot = meshRot(r3, T.p3, T.cw, Math.PI);
    drawGear(ctx, gearShape(rc, T.cw, { spokes: 4 }), x0, y, cRot, { mark: true });
    drawGear(ctx, gearShape(rw3, T.w3, { spokes: 4 }), x1, y, r3, { mark: true });
    drawGear(ctx, gearShape(rp3, T.p3, { solid: true, depth: 4.4 }), x1, y, r3, { steel: true });
    ctx.save(); ctx.translate(x2, y); ctx.scale(re, re); ctx.rotate(eRot); ctx.fillStyle = C.brass; ctx.strokeStyle = C.brassHi; ctx.lineWidth = 1 / re; ctx.fill(escRing, 'evenodd'); ctx.stroke(escRing); ctx.beginPath(); ctx.arc(0.75, 0, 0.05, 0, TAU); ctx.fillStyle = C.verm; ctx.fill(); ctx.restore();
    drawGear(ctx, gearShape(rpe, T.pe, { solid: true, depth: 4.2 }), x2, y, eRot, { steel: true });
    label(ctx, gt, `centre wheel · ${T.cw}`, 6, gt.H - 8, { caps: true, size: 12.5, color: C.dim });
    label(ctx, gt, `third wheel · ${T.w3} on ${T.p3}`, gt.W / 2, 16, { align: 'center', caps: true, size: 12.5, color: C.dim });
    label(ctx, gt, `escape · 30 on ${T.pe}`, gt.W - 6, gt.H - 8, { align: 'right', caps: true, size: 12.5, color: C.dim });
  });

  /* — game three: Mr Higgins — */
  const ROOMS = [['attic', 132, 96, 176, 62], ['bedroom', 112, 188, 160, 126], ['kitchen', 106, 280, 150, 216], ['hall', 106, 372, 150, 306]]; // name, man x, floor y, clock x, y
  const Hh = { step: 0, watch: false, answered: false };
  const man = $('#hig-man', sec), log = $('#hig-log', sec), btns = $('#hig-btns', sec), sayEl = $('#hig-say', sec);
  const tm = (i) => `3:0${i}`;
  function clocks() {
    $('#hig-clocks', sec).innerHTML = ROOMS.map(([n, , , cx, cy], i) => `<g><circle cx="${cx}" cy="${cy}" r="13" fill="#d8bd72" stroke="#f3dfa0"/><path d="M${cx} ${cy}V${cy - 9}M${cx} ${cy}l${3 + i * 1.6} ${-5 + i}" stroke="#17140f" stroke-width="1.4" fill="none"/><text x="${cx + (i === 0 ? -42 : 46)}" y="${cy + 5}" font-style="italic">${n}</text></g>`).join('');
  }
  const place = (i) => { man.style.transform = `translate(${ROOMS[i][1]}px, ${ROOMS[i][2] - 9}px)`; };
  const btn = (txt, fn, gold) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn sm' + (gold ? ' gold' : ''); b.textContent = txt; b.addEventListener('click', fn); btns.append(b); return b; };
  function hRender() {
    btns.innerHTML = '';
    const i = Hh.step;
    if (i < 4) {
      const nm = ROOMS[i][0];
      btn(i === 0 ? 'Read the attic clock' : `Walk to the ${nm} and read the clock`, () => {
        place(i); btns.innerHTML = '';
        setTimeout(() => {
          const li = document.createElement('li'); li.innerHTML = Hh.watch ? `${nm}: clock <b>${tm(i)}</b>, watch <b>${tm(i)}</b>. They agree.` : `${nm} clock: <b>${tm(i)}</b>`; log.append(li);
          sayEl.textContent = Hh.watch ? (i < 3 ? 'The same again. On he goes.' : 'Four clocks, four agreements.') : i === 0 ? 'Three o’clock exactly. Now downstairs, which takes him a minute.' : i === 1 ? 'A minute past! So one of them must be wrong. Which? On to the kitchen, another minute away.' : i === 2 ? 'Two minutes past. Worse and worse. One more, in the hall.' : 'Three minutes past. Four clocks, four different times.';
          Hh.step++; hRender();
        }, i === 0 || mh().reducedMotion ? 60 : 1600);
      }, true);
    } else if (!Hh.watch && !Hh.answered) {
      sayEl.textContent = 'Which clock is telling the right time?';
      ['The attic', 'The bedroom', 'The kitchen', 'The hall', 'All of them', 'None of them'].forEach((t, k) => btn(t, () => {
        Hh.answered = true;
        sayEl.innerHTML = k === 4 ? '<strong>All of them.</strong> You have seen what Mr Higgins has not. Give him a watch and send him round again.' : '<strong>Are you sure?</strong> He never saw two clocks at the same moment. Give him a watch, something that tells the time <em>and comes with him</em>, and send him round again.';
        hRender();
      }));
    } else if (!Hh.watch) {
      btn('Give Mr Higgins a watch', () => { Hh.watch = true; Hh.step = 0; log.innerHTML = ''; $('#hig-watch', sec).setAttribute('opacity', '1'); place(0); sayEl.textContent = 'Back to the attic, with a watch set by the attic clock.'; hRender(); }, true);
    } else {
      sayEl.innerHTML = '<strong>Every clock in the house was right all along.</strong> It was the time that had moved, a minute for every flight of stairs. You can only compare two clocks at the same instant, and since you cannot be in two rooms at once, you need a clock that travels: a watch. That, on a grander scale, is why Huygens was hanging his clocks in pairs in 1665. They were meant to carry Dutch time to sea, so that a ship could compare it with the sun and find its longitude.';
      btn('Tell it again', () => { Hh.step = 0; Hh.watch = false; Hh.answered = false; log.innerHTML = ''; $('#hig-watch', sec).setAttribute('opacity', '0'); place(0); sayEl.textContent = 'He begins at the top of the house.'; hRender(); });
    }
  }
  clocks(); place(0); hRender();
}

/* ════════════════════════ shell: intro, the gilt chips, sources ════════════════════════ */
const SECTIONS = [['pendulum', 'Pendulum', pendulumLab], ['weights', 'Weights & energy', weightsLab], ['escapement', 'Escapement', escapementLab], ['wheels', 'Wheels & ratios', wheelsLab], ['strike', 'The strike', strikeLab], ['calendar', 'The calendar', calendarLab], ['games', 'Games', gamesLab]];
let rootEl = null;
const live = () => shown && rootEl && rootEl.offsetParent !== null;

export async function init(root) {
  rootEl = root;
  motion = !mh().reducedMotion;
  root.innerHTML = `<div class="ph">
  <section class="band dark ph-intro"><div class="wrap">
    <p class="caps">Underneath the model</p>
    <h2 class="gilt auto">The physics, to play with</h2>
    <p class="lead">Seven small laboratories, one for each idea in the clock. In every one there is something to push, pull, wind or drop first, and the words come after. Each goes three layers deep: ${lv(1)} for the plain idea, ${lv(2)} for how it works, and ${lv(3)} for the formula and a worked number for this clock.</p>
    <p class="honest">A word on the numbers. We have not had Mai’s movement out of its case to count and measure. Where a figure belongs to <em>her</em> (a pendulum that beats seconds, two weights on pulleys, a seconds hand, a date window, a bell) you can check it with your own eyes. Where it is a tooth count, a weight in pounds or a barrel size, it is the standard figure for a London eight-day longcase clock of about 1720, from the textbooks listed at the foot, and the page says so.</p>
  </div></section>
  <nav class="ph-nav" aria-label="Physics labs"><div class="wrap"><div class="ph-chips">
    ${SECTIONS.map(([id, t]) => `<button type="button" data-go="${id}"><span class="gilt">${t.replace('&', '&amp;')}</span></button>`).join('')}
    <button type="button" id="ph-motion" hidden aria-pressed="false">Motion: off</button>
  </div></div></nav>
  ${SECTIONS.map(([id], i) => `<section class="band ${i % 2 ? 'wash' : ''} ph-sec" id="ph-${id}"></section>`).join('')}
  <section class="band dark ph-src"><div class="wrap">
    <p class="caps">Where this comes from</p>
    <h3 class="gilt">Sources for the physics</h3>
    <ol class="sources">
      <li>Christiaan Huygens, <em>Horologium Oscillatorium</em> (Paris, 1673): the pendulum clock, the cycloid, and the “sympathy” of two clocks. Overview and links to translations: <a href="https://en.wikipedia.org/wiki/Horologium_Oscillatorium" target="_blank" rel="noopener">Wikipedia</a>.</li>
      <li>Huygens’s letters of February 1665, in <em>Œuvres complètes de Christiaan Huygens</em>, vol. V (The Hague, 1893), online at <a href="https://www.dbnl.org/tekst/huyg003oeuv05_01/" target="_blank" rel="noopener">DBNL</a>; Moray’s reply, letter no. 1348, is <a href="https://www.dbnl.org/tekst/huyg003oeuv05_01/huyg003oeuv05_01_0151.php" target="_blank" rel="noopener">here</a>. The English wording of the letter to his father (26 February 1665) is from A. Pikovsky, M. Rosenblum and J. Kurths, <em>Synchronization</em> (Cambridge University Press, 2001), <a href="https://www.cambridge.org/core/books/abs/synchronization/discovery-of-synchronization-by-christiaan-huygens/32B8ED5D53825A22A014C67140C1D0CE" target="_blank" rel="noopener">Appendix A1</a>.</li>
      <li>M. Bennett, M. F. Schatz, H. Rockwood and K. Wiesenfeld, “Huygens’s clocks”, <em>Proceedings of the Royal Society A</em> 458 (2002), 563–579. <a href="https://doi.org/10.1098/rspa.2001.0888" target="_blank" rel="noopener">doi:10.1098/rspa.2001.0888</a>.</li>
      <li>H. M. Oliveira and L. V. Melo, “Huygens synchronization of two clocks”, <em>Scientific Reports</em> 5 (2015), 11548. <a href="https://doi.org/10.1038/srep11548" target="_blank" rel="noopener">doi:10.1038/srep11548</a> (open access).</li>
      <li>A. L. Rawlings, <em>The Science of Clocks and Watches</em>, 3rd edn (British Horological Institute, 1993): pendulum theory, circular error, temperature compensation, escapement error.</li>
      <li>F. J. Britten, <em>Britten’s Watch &amp; Clock Maker’s Handbook, Dictionary and Guide</em>, 16th edn, rev. R. Good (1978); W. J. Gazeley, <em>Clock and Watch Escapements</em> (1956); L. Penman, <em>The Clock Repairer’s Handbook</em> (1985): trains, motion work, striking work and the anchor escapement of the English longcase clock.</li>
      <li>Background and cross-checks: Wikipedia on the <a href="https://en.wikipedia.org/wiki/Anchor_escapement" target="_blank" rel="noopener">anchor escapement</a> (recoil, deadbeat, dates), the <a href="https://en.wikipedia.org/wiki/Pendulum" target="_blank" rel="noopener">pendulum</a> (Galileo and Viviani, period formulae, mercury and gridiron compensation), <a href="https://en.wikipedia.org/wiki/Striking_clock" target="_blank" rel="noopener">striking clocks</a> (countwheel; Barlow’s rack, 1676) and the <a href="https://en.wikipedia.org/wiki/Calendar_(New_Style)_Act_1750" target="_blank" rel="noopener">Calendar (New Style) Act 1750</a>.</li>
      <li>Which weight is which (strike on the left, going on the right, facing the dial): Anthony Gray, <a href="https://www.anthonygrayclocks.com/how-to-set-up-a-longcase-grandfather-clock" target="_blank" rel="noopener">How to set up a longcase clock</a>.</li>
    </ol>
    <p class="small">All the moving diagrams are drawn and computed on this page; none is a recording of Mai herself.</p>
  </div></section></div>`;

  SECTIONS.forEach(([id, , fn]) => { try { fn($('#ph-' + id, root)); } catch (e) { console.error(e); $('#ph-' + id, root).innerHTML = `<div class="wrap"><p class="honest">This lab could not start (${e.message}).</p></div>`; } });

  // chips: jump, and show where you are
  const nav = $('.ph-nav', root), btns = $$('[data-go]', nav);
  btns.forEach((b) => b.addEventListener('click', () => { const el = $('#ph-' + b.dataset.go, root); if (el) el.scrollIntoView({ behavior: mh().reducedMotion ? 'auto' : 'smooth', block: 'start' }); }));
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { const id = e.target.id.slice(3); btns.forEach((b) => { const on = b.dataset.go === id; b.classList.toggle('on', on); if (on && nav.scrollWidth > nav.clientWidth) b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'auto' }); }); } }), { rootMargin: '-30% 0px -60% 0px' });
  $$('.ph-sec', root).forEach((s) => io.observe(s));
  root.addEventListener('click', (e) => { if (e.target.closest('[data-sound]')) soundOn(!snd.on); });
  const mb = $('#ph-motion', root);
  if (!motion) { mb.hidden = false; mb.addEventListener('click', () => { motion = !motion; mb.setAttribute('aria-pressed', motion); mb.textContent = motion ? 'Motion: on' : 'Motion: off'; }); }
  shown = true; kick();
}
/** resume every animation loop (the tab has come back into view) */
export function show() { shown = true; if (snd.on && snd.ctx && snd.ctx.state === 'suspended') snd.ctx.resume(); kick(); }
/** pause every animation loop and silence the audio (the tab has been left) */
export function hide() { shown = false; if (raf) cancelAnimationFrame(raf); raf = 0; if (snd.ctx && snd.ctx.state === 'running') snd.ctx.suspend(); const m = mh(); if (m.tip) m.tip(null); }
