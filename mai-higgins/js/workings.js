// Workings tab: the 3D clock, its controls, the part explainer, the guided tour; then the physics labs below.
import { Clock3D } from './clock3d.js';
import { PARTS, GROUP_ORDER, LABELS, TOUR, MAKING, partInfo } from './parts.js';

let clock, physics, root, visible = false, onStage = true;
const $ = (s, el = root) => el.querySelector(s);
const MH = window.MH;

const html = `
<header class="mast"><div class="wrap">
  <p class="caps">The workings</p>
  <h1>How she <em>goes</em></h1>
  <p class="lead">Two lead weights, a brass train of wheels and a pendulum one metre long. Below is Mai herself, rebuilt part for part. Turn her round, open her doors, take her to pieces, wind her up.</p>
</div></header>
<section class="band" style="padding-top:0"><div class="wrap wk-grid">
  <div class="wk-stage lacquer tight">
    <div class="wk-bar">
      <div class="chips" role="radiogroup" aria-label="View" id="wk-views">
        ${[['whole', 'Whole clock'], ['dial', 'Dial'], ['trunk', 'Inside the trunk'], ['movement', 'Movement'], ['back', 'From behind'], ['exploded', 'Case apart'], ['explodedMov', 'Every wheel apart']].map(([v, t], i) => `<label><input type="radio" name="wkview" value="${v}" ${i ? '' : 'checked'}><span>${t}</span></label>`).join('')}
      </div>
    </div>
    <div class="wk-host" id="wk-host">
      <svg class="wk-leaders" id="wk-leaders" aria-hidden="true"></svg>
      <div class="wk-labels" id="wk-labels"></div>
      <div class="wk-status readout" id="wk-status"></div>
      <div class="wk-hint small" id="wk-hint">Drag to turn · pinch or scroll to zoom · tap any part</div>
      <div class="wk-loading" id="wk-loading"><span class="gilt auto">Building the clock…</span></div>
    </div>
    <div class="wk-controls">
      <label class="wk-slider"><span class="caps">Take apart</span><input type="range" id="wk-explode" min="0" max="1" step="0.005" value="0" aria-label="Take the clock apart"><span class="caps" style="text-align:right">Every piece</span></label>
      <div class="row">
        <div class="chips multi" id="wk-toggles">
          ${[['labels', 'Labels', 1], ['xray', 'See-through case', 0], ['hoodDoor', 'Open hood door', 0], ['trunkDoor', 'Open trunk door', 0], ['hoodOff', 'Lift hood off', 0], ['noDial', 'Take the dial off', 0], ['platesGhost', 'See-through plates', 0]].map(([k, t, on]) => `<label><input type="checkbox" data-k="${k}" ${on ? 'checked' : ''}><span>${t}</span></label>`).join('')}
        </div>
      </div>
      <div class="row">
        <button class="btn sm" id="wk-wind">Wind the going side</button>
        <button class="btn sm" id="wk-wind2">Wind the strike</button>
        <button class="btn sm" id="wk-strike">Strike the hour</button>
        <button class="btn sm" id="wk-sound" aria-pressed="false">Sound: off</button>
      </div>
      <div class="row">
        <span class="caps" style="margin:0">Time runs</span>
        <div class="chips" id="wk-speed" role="radiogroup" aria-label="Speed">
          ${[[1, 'True'], [60, 'A minute a second'], [3600, 'An hour a second'], [43200, 'Half a day a second']].map(([v, t], i) => `<label><input type="radio" name="wkspeed" value="${v}" ${i ? '' : 'checked'}><span>${t}</span></label>`).join('')}
        </div>
        <button class="btn sm" id="wk-now">Set to the real time</button>
      </div>
      <details class="drill"><summary>Show or hide whole layers</summary><div class="row">
        <div class="chips multi" id="wk-layers">
          ${[['case', 'Case'], ['hood', 'Hood'], ['dial', 'Dial'], ['hands', 'Hands'], ['motion', 'Motion work'], ['plates', 'Plates'], ['going', 'Going train'], ['strike', 'Striking train'], ['power', 'Weights and pendulum']].map(([k, t]) => `<label><input type="checkbox" data-k="${k}" checked><span>${t}</span></label>`).join('')}
        </div></div></details>
    </div>
  </div>
  <aside class="wk-panel lacquer" id="wk-panel" aria-live="polite"><i class="spray tl"></i><i class="spray br"></i><div id="wk-panel-body"></div></aside>
</div></section>

<section class="band wash"><div class="wrap">
  <p class="caps">Every part, by name</p>
  <h2>The <em>inventory</em></h2>
  <p class="lead" style="margin:10px 0 22px">Some fifty named pieces. Choose one and the model will find it for you.</p>
  <div id="wk-index" class="wk-index"></div>
</div></section>

<section class="band"><div class="wrap split">
  <div>
    <p class="caps">London, about 1720</p>
    <h2>How she was <em>made</em></h2>
    <p class="lead" style="margin-top:12px">No machine tools, no screws to speak of, and a dozen trades in a dozen workshops. What follows is how London movements of Mai's kind were made; nobody wrote down the making of this one.</p>
    <p class="honest">The tooth counts used in the model are the standard London eight-day train of the period. Mai's own wheels have not been counted. Whether she strikes by rack or by countwheel, and how much of her is as De Charmes left her, are questions for a clockmaker with the movement on the bench.</p>
  </div>
  <div>${MAKING.map(([t, x], i) => `<details class="drill" ${i ? '' : 'open'}><summary>${t}</summary><div><p>${x}</p></div></details>`).join('')}</div>
</div></section>
<div class="rule"></div>
<div id="physics-root"></div>`;

// ── sound (only ever started by a click) ─────────────────────
const snd = { on: false, ctx: null };
function tick(which) {
  if (!snd.on || !visible || !onStage) return; const c = snd.ctx, t = c.currentTime;
  const o = c.createOscillator(), g = c.createGain(), f = c.createBiquadFilter();
  o.type = 'square'; o.frequency.setValueAtTime(which ? 1150 : 900, t); o.frequency.exponentialRampToValueAtTime(260, t + 0.03);
  f.type = 'bandpass'; f.frequency.value = which ? 1900 : 1500; f.Q.value = 2.5;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.11, t + 0.002); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
  o.connect(f).connect(g).connect(c.destination); o.start(t); o.stop(t + 0.09);
}
function ratchet() {
  if (!snd.on) return; const c = snd.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain();
  o.type = 'triangle'; o.frequency.setValueAtTime(2400, t); o.frequency.exponentialRampToValueAtTime(500, t + 0.02);
  g.gain.setValueAtTime(0.05, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.03); o.connect(g).connect(c.destination); o.start(t); o.stop(t + 0.04);
}
function bell() {
  if (!snd.on) return; const c = snd.ctx, t = c.currentTime;
  [[1, 0.22, 2.6], [2.01, 0.12, 1.9], [2.76, 0.1, 1.5], [3.9, 0.05, 1.0], [5.4, 0.04, 0.7], [0.5, 0.05, 2.2]].forEach(([m, a, d]) => {
    const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = 1180 * m;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(a, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + d + 0.05);
  });
}

// ── state shared between controls, tour and model ────────────
const st = { noDial: false, labels: true, xray: false, hoodDoor: false, trunkDoor: false, hoodOff: false, platesGhost: false, explode: 0, tour: -1, selected: null };
function apply(k, v, fromUI = false) {
  st[k] = v;
  if (k === 'labels') clock.setLabels(v);
  if (k === 'xray') clock.setXray(v);
  if (k === 'hoodDoor') clock.setDoor('hood', v);
  if (k === 'trunkDoor') clock.setDoor('trunk', v);
  if (k === 'hoodOff') clock.setHoodOff(v);
  if (k === 'platesGhost') clock.setPlatesGhost(v);
  if (k === 'noDial') { clock.setLayer('dial', !v); clock.setLayer('hands', !v); for (const n of ['dial', 'hands']) { const cb = $(`#wk-layers input[data-k="${n}"]`); if (cb) cb.checked = !v; } }
  if (k === 'explode') { clock.setExplode(v); if (!fromUI) $('#wk-explode').value = v; }
  if (!fromUI) { const cb = $(`#wk-toggles input[data-k="${k}"]`); if (cb) cb.checked = v; }
}
function setView(v, radio = true) {
  if (v === 'exploded') { for (const k of ['noDial', 'xray', 'hoodOff', 'platesGhost']) apply(k, false); apply('explode', 0.5); clock.view('exploded'); }
  else if (v === 'explodedMov') { for (const k of ['noDial', 'platesGhost']) apply(k, false); apply('xray', true); apply('hoodOff', true); apply('explode', 1); clock.view('explodedMov'); }
  else {
    if (st.explode > 0) apply('explode', 0);
    if (v === 'trunk') apply('trunkDoor', true);
    if (v === 'movement') { apply('xray', true); apply('noDial', true); apply('hoodOff', true); }
    if (v === 'back') { apply('xray', true); apply('hoodOff', true); apply('noDial', false); }
    if (v === 'whole' || v === 'dial' || v === 'trunk') { apply('xray', false); apply('hoodOff', false); apply('platesGhost', false); apply('noDial', false); }
    clock.view(v);
  }
  if (radio) { const r = $(`#wk-views input[value="${v}"]`); if (r) r.checked = true; }
}

// ── the side panel ────────────────────────────────────────────
function panelHome() {
  st.selected = null; clock?.select(null);
  $('#wk-panel-body').innerHTML = `
    <p class="caps">Start here</p>
    <h3 class="gilt auto">Follow the energy</h3>
    <p>A clock is a machine for letting a weight fall very, very slowly, and counting while it does. Seven steps take you from your own arm to the tip of the minute hand.</p>
    <div class="row"><button class="btn gold" id="wk-tour-go">Begin the tour</button></div>
    <div class="wk-sep"></div>
    <p class="caps">Or simply explore</p>
    <p class="small">Tap any part of the model, or any gilt label, and its story appears here. The buttons under the model open the doors, make the case see-through, and take the whole clock to pieces.</p>
    <p class="small">Further down the page: the pendulum, the weights, the escapement and the wheel-work, each with something to play with.</p>
    <div class="row"><a class="btn sm" href="#physics-root" id="wk-to-phys">Down to the physics</a></div>`;
  $('#wk-tour-go').onclick = () => tourStep(0);
  $('#wk-to-phys').onclick = (e) => { e.preventDefault(); $('#physics-root').scrollIntoView({ behavior: 'smooth' }); };
}
function panelPart(id) {
  const p = partInfo(id); if (!p) return; st.selected = id; st.tour = -1; clock.select(id);
  const hidden = !['Case', 'Dial'].includes(p.group) && !st.xray && st.explode < 0.3 && !(p.group === 'Weights and pendulum' && st.trunkDoor);
  $('#wk-panel-body').innerHTML = `
    <p class="caps">${p.group}</p>
    <h3 class="gilt auto">${p.name}</h3>
    <p><span class="lvl one">Simply</span> ${p.simply}</p>
    ${p.more ? `<p><span class="lvl two">A little more</span> ${p.more}</p>` : ''}
    ${p.deep ? `<p><span class="lvl three">Deeper</span> ${p.deep}</p>` : ''}
    <div class="row"><button class="btn sm" id="wk-find">Show me where</button>${hidden ? '<button class="btn sm" id="wk-reveal">It is inside: make the case see-through</button>' : ''}<button class="btn sm" id="wk-home">Back</button></div>`;
  $('#wk-find').onclick = () => clock.focusPart(id);
  $('#wk-home').onclick = panelHome;
  if (hidden) $('#wk-reveal').onclick = () => { apply('xray', true); panelPart(id); clock.focusPart(id); };
}
function tourStep(i) {
  if (i < 0 || i >= TOUR.length) { st.tour = -1; panelHome(); setView('whole'); return; }
  st.tour = i; const s = TOUR[i];
  for (const k of ['xray', 'hoodDoor', 'trunkDoor', 'hoodOff', 'platesGhost', 'noDial']) apply(k, k in s.set ? s.set[k] : k === 'noDial' ? false : st[k]);
  if ('explode' in s.set) apply('explode', s.set.explode);
  clock.view(s.view); clock.select(s.part); st.selected = s.part;
  $('#wk-panel-body').innerHTML = `
    <p class="caps">Follow the energy · ${i + 1} of ${TOUR.length}</p>
    <div class="wk-dots">${TOUR.map((_, j) => `<i class="${j === i ? 'on' : j < i ? 'done' : ''}"></i>`).join('')}</div>
    <h3 class="gilt auto">${s.title}</h3>
    <p>${s.text}</p>
    ${s.act === 'wind' ? '<div class="row"><button class="btn gold" id="wk-tour-wind">Wind her up</button></div>' : ''}
    <div class="row" style="margin-top:14px"><button class="btn sm" id="wk-prev" ${i ? '' : 'disabled'}>Back</button><button class="btn sm" id="wk-next">${i === TOUR.length - 1 ? 'Finish' : 'Next'}</button><button class="btn sm" id="wk-quit">Leave the tour</button></div>`;
  if (s.act === 'wind') $('#wk-tour-wind').onclick = () => clock.wind('going');
  $('#wk-prev').onclick = () => tourStep(i - 1); $('#wk-next').onclick = () => tourStep(i + 1); $('#wk-quit').onclick = () => tourStep(-1);
}

// ── labels with leader lines, ranged down the two edges like an engraved plate ──
const labelEls = {}; let labelTick = 0;
function labelSet() {
  if (st.explode > 0.75) return [...LABELS.near, 'chapterRing', 'dialPlate', 'hourHand', 'minuteHand', 'secondsRing'];
  if (st.explode > 0.2) return ['cornice', 'hoodDoor', 'hoodSideR', 'columnR', 'trunkDoor', 'trunkFrame', 'trunkSideR', 'backboard', 'seatboard', 'base', 'plinth', 'dialPlate', 'pendulum', 'goingWeight', 'bell'];
  const d = clock.camDist();
  if (d < 1.0) return st.xray || st.hoodOff || clock.camera.position.z < 0.2 ? LABELS.near : LABELS.dial;
  if (d < 1.9 && !st.xray && !st.trunkDoor) return LABELS.dial.concat(['hoodDoor', 'columnR', 'cornice']);
  return st.xray || st.trunkDoor ? LABELS.open.concat(st.xray ? ['bell', 'goingGreat'] : []) : LABELS.far;
}
function layoutLabels() {
  const host = $('#wk-host'), W = host.clientWidth, H = host.clientHeight, svg = $('#wk-leaders');
  const want = st.labels && !clock._fly ? labelSet() : []; const pts = [], tmp = {};
  for (const id of want) { if (!clock.visible(id) || !PARTS[id]) continue; const p = clock.project(id, {}); if (p.behind || p.x < 4 || p.x > W - 4 || p.y < 30 || p.y > H - 34) continue; pts.push({ id, ...p }); }
  for (const id in labelEls) labelEls[id].style.display = 'none';
  const narrow = W < 520, colW = narrow ? 112 : 215; let lines = '';
  for (const side of [-1, 1]) {
    const col = pts.filter((p) => (p.x < W / 2 ? -1 : 1) === side).sort((a, b) => a.y - b.y), gap = narrow ? 30 : 27;
    let y = 34; col.forEach((p) => { p.ly = Math.max(y, p.y - 8); y = p.ly + gap; });
    const over = y - gap - (H - 44); if (over > 0) { let lim = H - 44; for (let i = col.length - 1; i >= 0; i--) { col[i].ly = Math.min(col[i].ly, lim); lim = col[i].ly - gap; } }
    col.forEach((p) => {
      let el = labelEls[p.id]; if (!el) { el = labelEls[p.id] = document.createElement('button'); el.className = 'wk-label'; el.innerHTML = `<span>${partInfo(p.id).name}</span>`; el.onclick = () => panelPart(p.id); $('#wk-labels').append(el); }
      const lx = side < 0 ? 8 : W - 8 - colW; el.style.display = 'block'; el.style.width = colW + 'px'; el.style.left = lx + 'px'; el.style.top = Math.max(30, p.ly) + 'px'; el.style.textAlign = side < 0 ? 'left' : 'right';
      el.classList.toggle('sel', p.id === st.selected);
      const ey = Math.max(30, p.ly) + 11, tw = el._tw || (el._tw = Math.min(colW, (el.firstChild.offsetWidth || el.textContent.length * 7.6) + 2)); const sx = side < 0 ? lx + tw + 4 : lx + colW - tw - 4;
      lines += `<path d="M${sx.toFixed(1)} ${ey.toFixed(1)} L${(sx + side * -14).toFixed(1)} ${ey.toFixed(1)} L${p.x.toFixed(1)} ${p.y.toFixed(1)}"/><rect x="${(p.x - 3).toFixed(1)}" y="${(p.y - 3).toFixed(1)}" width="6" height="6" transform="rotate(45 ${p.x.toFixed(1)} ${p.y.toFixed(1)})"/>`;
    });
  }
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = lines;
}
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function status() {
  const s = clock.status(), d = s.date, p = (n) => String(n).padStart(2, '0');
  const run = s.running ? (s.daysLeft < 1 ? `<b class="warn">${Math.max(0, s.daysLeft * 24).toFixed(0)} hours of going left · wind her soon</b>` : `${s.daysLeft.toFixed(1)} days of going left`) : '<b class="warn">Run down and stopped · she needs winding</b>';
  $('#wk-status').innerHTML = `<span>${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}</span><span class="big">${p(d.getHours())}:${p(d.getMinutes())}<small>:${p(d.getSeconds())}</small></span><span>${run}</span>`;
}

export async function init(el) {
  root = el; root.innerHTML = html; panelHome_safe();
  const host = $('#wk-host');
  clock = new Clock3D(host, {
    reducedMotion: MH.reducedMotion,
    onPick: (id) => panelPart(id),
    onHover: (id, e) => (id && e ? MH.tip(e, partInfo(id)?.name || id, 'Tap to read about it') : MH.tip(null)),
    onTick: tick, onStrike: bell, onClick: ratchet,
    onUserMove: () => { $('#wk-hint').classList.add('gone'); },
    onFrame: () => { if (++labelTick % 2 === 0) layoutLabels(); if (labelTick % 6 === 0) status(); },
    onRunDown: () => { if (st.tour < 0 && !st.selected) panelHome(); },
  });
  try { await clock.build(); } catch (e) { console.error(e); $('#wk-loading').innerHTML = '<p class="honest">The 3D model needs WebGL, which this browser has not provided. The explanations below still work.</p>'; clock = null; }
  if (clock) {
    $('#wk-loading').remove(); panelHome();
    // controls
    $('#wk-views').addEventListener('change', (e) => setView(e.target.value, false));
    $('#wk-explode').addEventListener('input', (e) => { const v = +e.target.value; apply('explode', v, true); if (v > 0.02 && !st._exCam) { st._exCam = true; clock.view('exploded'); } if (v <= 0.02) st._exCam = false; });
    $('#wk-toggles').addEventListener('change', (e) => apply(e.target.dataset.k, e.target.checked, true));
    $('#wk-layers').addEventListener('change', (e) => clock.setLayer(e.target.dataset.k, e.target.checked));
    $('#wk-speed').addEventListener('change', (e) => clock.setSpeed(+e.target.value));
    $('#wk-now').onclick = () => { clock.setNow(); clock.setSpeed(1); $('#wk-speed input[value="1"]').checked = true; };
    $('#wk-wind').onclick = () => { apply('hoodDoor', true); clock.wind('going'); if (!st.xray && !st.trunkDoor) apply('trunkDoor', true); };
    $('#wk-wind2').onclick = () => { apply('hoodDoor', true); clock.wind('strike'); if (!st.xray && !st.trunkDoor) apply('trunkDoor', true); };
    $('#wk-strike').onclick = () => clock.strikeNow();
    $('#wk-sound').onclick = (e) => {
      snd.on = !snd.on; if (snd.on && !snd.ctx) { try { snd.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (err) { snd.on = false; } }
      if (snd.on) snd.ctx.resume?.(); e.currentTarget.setAttribute('aria-pressed', snd.on); e.currentTarget.textContent = snd.on ? 'Sound: on' : 'Sound: off';
    };
    MH.whenVisible(host, (v) => { onStage = v; sync(); });
  }
  // index of parts
  const idx = $('#wk-index');
  idx.innerHTML = GROUP_ORDER.map((g) => `<div class="wk-idx-group"><h4>${g}</h4><div class="wk-idx-list">${Object.entries(PARTS).filter(([, p]) => p.group === g && !p.alias).map(([id, p]) => `<button data-id="${id}">${p.name}</button>`).join('')}</div></div>`).join('');
  idx.addEventListener('click', (e) => {
    const id = e.target.dataset?.id; if (!id || !clock) return; const g = PARTS[id].group;
    const inner = ['Motion work', 'Going train', 'Plates', 'Striking train'].includes(g);
    if (st.explode < 0.3) { if (g === 'Weights and pendulum') apply('xray', true); if (inner) { apply('xray', true); apply('hoodOff', true); apply('noDial', true); } }
    panelPart(id); clock.focusPart(id, null, inner); $('.wk-stage').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  // physics labs (built as their own module)
  try { physics = await import('./physics.js'); await physics.init($('#physics-root')); } catch (e) { console.warn('physics labs not loaded', e); }
}
function panelHome_safe() { $('#wk-panel-body').innerHTML = '<p class="caps">One moment</p>'; }
function sync() { if (!clock) return; visible && onStage ? clock.start() : clock.stop(); }
export function show() { visible = true; sync(); clock?.resize(); physics?.show?.(); }
export function hide() { visible = false; sync(); MH.tip(null); physics?.hide?.(); }
