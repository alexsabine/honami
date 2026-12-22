/* Fairyland: a book with turning pages. The text below the fold of index.html is flowed onto pages here. */
(function () {
'use strict';
var STK = {"blue":[185,442],"frog":[442,427],"pixie":[376,442],"pipe":[260,442],"climb":[390,442],"flowers":[420,442],"orange":[420,442],"dotted":[255,442],"roof":[308,311],"bat":[442,177],"boat":[286,178],"redimp":[135,294],"bird":[210,140],"blackbird":[328,310],"toadfairy":[396,442],"stripes":[218,442],"swing":[310,442],"bubble":[429,442],"bubble2":[442,437],"blackimp":[192,442],"wand":[417,442],"seated":[442,436],"cherub":[355,375],"flying":[442,402]};
var WHO = { blue: 'The Blue Elf', frog: 'The Frog', pixie: 'The Long-nosed Pixie' };
var src = document.getElementById('src'), stage = document.getElementById('stage'), book = document.getElementById('book'), label = document.getElementById('where');
var kiln = document.getElementById('kilnBlock'), cabRows = [], pages = [], leaves = [], chapters = [], pos = 0, single = false, pw = 0, ph = 0, built = false;
document.documentElement.classList.add('js');

function stickerImg(name, cls) { var s = STK[name], i = document.createElement('img'); i.src = 'img/s/' + name + '.webp'; i.width = s[0]; i.height = s[1]; i.alt = ''; i.className = cls; i.style.aspectRatio = s[0] + '/' + s[1]; i.draggable = false; return i; }
/* turn the little markers in the text into stickers, once */
[].forEach.call(src.querySelectorAll('i[data-s]'), function (m) { var n = m.dataset.s, im = stickerImg(n, 'stk ' + m.className); im.style.cssText = m.style.cssText; im.style.aspectRatio = STK[n][0] + '/' + STK[n][1]; im.style.setProperty('--w', Math.min(1, STK[n][0] / STK[n][1])); im.style.setProperty('--tilt', ((n.length * 37 % 13) - 6) + 'deg'); m.replaceWith(im); });
[].forEach.call(src.querySelectorAll('p.say'), function (p) { var n = p.dataset.s, b = document.createElement('b'); b.textContent = WHO[n]; var im = stickerImg(n, 'who'); p.insertBefore(b, p.firstChild); p.insertBefore(im, b); p.classList.add('keep'); });

/* ---------------------------------------------------------------- flowing the text onto pages */
var holder = document.createElement('div'); holder.id = 'holder'; document.body.appendChild(holder);
function newPage(kind) { var pg = document.createElement('div'); pg.className = 'page ' + (kind || 'leafp'); var inner = document.createElement('div'); inner.className = 'inner'; pg.appendChild(inner); if (pages.length) pages[pages.length - 1].style.display = 'none'; holder.appendChild(pg); pg.inner = inner; pages.push(pg); return pg; }
function over(pg) { return pg.inner.scrollHeight > pg.inner.clientHeight + 1; }
function splitInto(pg, el) {            /* fill what is left of this page with the start of a paragraph */
  var a = el.cloneNode(false), b = el.cloneNode(false), work = el.cloneNode(true), kids = [].slice.call(work.childNodes), i = 0; pg.inner.appendChild(a);
  for (; i < kids.length; i++) { var k = kids[i];
    if (k.nodeType === 3) { var words = k.textContent.match(/\S+\s*|\s+/g) || [], t = document.createTextNode(''); a.appendChild(t); var lo = 0, hi = words.length;
      while (lo < hi) { var mid = (lo + hi + 1) >> 1; t.textContent = words.slice(0, mid).join(''); if (over(pg)) hi = mid - 1; else lo = mid; }
      t.textContent = words.slice(0, lo).join('');
      if (lo < words.length) { b.appendChild(document.createTextNode(words.slice(lo).join(''))); i++; break; } }
    else { a.appendChild(k); if (over(pg)) { a.removeChild(k); break; } } }
  for (; i < kids.length; i++) b.appendChild(kids[i]);
  if (!a.textContent.trim() || a.getBoundingClientRect().height < 44) { pg.inner.removeChild(a); return { rest: el, none: true }; }
  if (!b.textContent.trim() && !b.children.length) return { rest: null };
  b.classList.add('cont'); b.classList.remove('drop'); return { rest: b };
}
function fresh() { var p = newPage(); p.ch = chapters.length - 1; return p; }
function flow(cur, el) {
  cur.inner.appendChild(el);
  if (!over(cur)) { if (el.tagName === 'H3' && cur.inner.clientHeight - (el.offsetTop + el.offsetHeight) < 90) { cur.inner.removeChild(el); cur = fresh(); cur.inner.appendChild(el); } return cur; }
  cur.inner.removeChild(el);
  if (el.tagName === 'P' && !el.classList.contains('keep')) {
    var r = splitInto(cur, el);
    while (r.rest) { cur = fresh(); cur.inner.appendChild(r.rest); if (!over(cur)) break; cur.inner.removeChild(r.rest); r = splitInto(cur, r.rest); if (r.none) { cur.inner.appendChild(r.rest); break; } }
    return cur; }
  if (cur.inner.childNodes.length) cur = fresh();
  cur.inner.appendChild(el); return cur;
}
function paginate() {
  if (kiln.parentNode) kiln.parentNode.removeChild(kiln);
  pages.forEach(function (p) { if (p.parentNode) p.parentNode.removeChild(p); }); pages = []; chapters = []; book.innerHTML = ''; holder.innerHTML = '';
  holder.style.setProperty('--pw', pw + 'px'); holder.style.setProperty('--ph', ph + 'px');
  var cover = newPage('cover'); cover.inner.innerHTML = '<img src="img/cover.jpg" alt="Happy 70th Birthday Fairy Jane: a montage of Daisy Makeig-Jones’s fairies, imps and elves in gold-leaf frames.">';
  var plateP = newPage('endpaper'); plateP.inner.appendChild(document.getElementById('bookplate').content.cloneNode(true));
  var cur = null;
  [].forEach.call(src.children, function (sec) {
    cur = newPage(); chapters.push({ id: sec.id, title: sec.dataset.title, page: pages.length - 1 }); cur.ch = chapters.length - 1;
    if (sec.dataset.title && !sec.dataset.plain) { var op = document.createElement('div'); op.className = 'opener'; op.innerHTML = '<span>' + (sec.dataset.no || '') + '</span><h2>' + sec.dataset.title + '</h2>' + (sec.dataset.lede ? '<p>' + sec.dataset.lede + '</p>' : ''); cur.inner.appendChild(op); }
    [].forEach.call(sec.children, function (blk) {
      if (blk.id === 'kilnSlot') { if (cur.inner.childNodes.length) cur = fresh(); cur.inner.appendChild(kiln); cur.classList.add('haskiln'); return; }
      if (blk.id === 'cabSlot') { cabRows.forEach(function (r) { cur = flow(cur, r.cloneNode(true)); }); return; }
      cur = flow(cur, blk.cloneNode(true)); });
  });
  if (!single && pages.length % 2 === 0) { var bl = newPage('blank'); bl.ch = chapters.length - 1; }
  var backc = newPage('cover back'); backc.inner.appendChild(document.getElementById('backcover').content.cloneNode(true));
  if (single) { /* nothing */ }
  pages.forEach(function (pg, n) { if (/leafp|blank/.test(pg.className) && n > 1) { var f = document.createElement('div'); f.className = 'folio'; f.innerHTML = '<span>' + (chapters[pg.ch] ? chapters[pg.ch].title : '') + '</span><b>' + n + '</b>'; pg.appendChild(f); pg.classList.add(n % 2 ? 'recto' : 'verso'); } });
  [].forEach.call(holder.querySelectorAll('a[data-go]'), function (a) { var c = chapters.filter(function (c) { return c.id === a.dataset.go; })[0]; if (c) { var s = a.querySelector('span'); if (s) s.textContent = c.page; } });
  pages.forEach(function (pg) { pg.style.display = ''; });
  /* bind the pages into leaves */
  leaves = []; var per = single ? 1 : 2;
  for (var i = 0; i < pages.length; i += per) { var leaf = document.createElement('div'); leaf.className = 'leaf'; var f1 = document.createElement('div'); f1.className = 'face front'; f1.appendChild(pages[i]); var f2 = document.createElement('div'); f2.className = 'face backf';
    if (!single && pages[i + 1]) f2.appendChild(pages[i + 1]); else { var bp = document.createElement('div'); bp.className = 'page blank'; f2.appendChild(bp); }
    leaf.appendChild(f1); leaf.appendChild(f2); book.appendChild(leaf); leaves.push(leaf); }
  built = true;
}
function layout() {
  var vw = stage.clientWidth, vh = stage.clientHeight; single = !(vw >= 900 && vw / vh > 1.15);
  var hmax = vh - (single ? 14 : 36), wmax = single ? vw - 12 : (vw - 48) / 2; ph = Math.min(hmax, wmax / .707, 980); pw = Math.round(ph * .707); ph = Math.round(ph);
  var fs = Math.max(15.5, Math.min(18.5, pw / 27));
  [book, holder].forEach(function (e) { e.style.setProperty('--pw', pw + 'px'); e.style.setProperty('--ph', ph + 'px'); e.style.setProperty('--fs', fs + 'px'); });
  document.body.classList.toggle('single', single);
}
function show(animate) {
  var n = leaves.length; pos = Math.max(0, Math.min(single ? n - 1 : n, pos));
  leaves.forEach(function (l, i) { var turned = i < pos, was = l.classList.contains('turned'); l.classList.toggle('turned', turned);
    if (animate && was !== turned) { l.style.zIndex = n + 5; (function (l, i, turned) { setTimeout(function () { l.style.zIndex = turned ? i : n - i; }, 520); })(l, i, turned); } else l.style.zIndex = turned ? i : n - i;
    l.style.setProperty('--z', ((turned ? i : n - i) * .25) + 'px');
    l.classList.toggle('near', Math.abs(i - pos) <= 2 || i === pos - 3); });
  book.style.transform = single ? '' : 'translateX(' + (pos === 0 ? -pw / 2 : pos === n ? pw / 2 : 0) + 'px)';
  var a = single ? pos : Math.max(0, pos * 2 - 1), b = single ? pos : Math.min(pages.length - 1, pos * 2), total = pages.length - 1;
  label.textContent = a === 0 ? 'Cover' : b >= total && (single || pos === n) ? 'The end' : single || a === b ? 'Page ' + a + ' of ' + (total - 1) : 'Pages ' + a + '–' + b + ' of ' + (total - 1);
  document.getElementById('prev').disabled = pos === 0; document.getElementById('next').disabled = pos === (single ? n - 1 : n);
}
function goPage(n) { pos = single ? n : Math.floor((n + 1) / 2); show(true); }
function turn(d) { pos += d; show(true); }
function rebuildAll(keep) { var t0 = performance.now(); var frac = keep && pages.length ? (single ? pos : pos * 2) / pages.length : 0; layout(); paginate(); pos = Math.round(frac * pages.length / (single ? 1 : 2)); show(false); window.BOOKMS = Math.round(performance.now() - t0); }

/* ---------------------------------------------------------------- turning */
document.getElementById('prev').onclick = function () { turn(-1); }; document.getElementById('next').onclick = function () { turn(1); };
document.getElementById('toc').onclick = function () { var c = chapters.filter(function (c) { return c.id === 'contents'; })[0]; if (c) goPage(c.page); };
addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && e.target === document.body)) { turn(1); e.preventDefault(); } if (e.key === 'ArrowLeft' || e.key === 'PageUp') { turn(-1); e.preventDefault(); } if (e.key === 'Home') goPage(0); });
book.addEventListener('click', function (e) {
  var go = e.target.closest('a[data-go]'); if (go) { e.preventDefault(); var c = chapters.filter(function (c) { return c.id === go.dataset.go; })[0]; if (c) goPage(c.page); return; }
  if (e.target.closest('a,button,canvas,.noturn') || (getSelection() + '')) return;
  var face = e.target.closest('.face'); if (!face) return;
  if (single) { var r = face.getBoundingClientRect(); turn((e.clientX - r.left) / r.width < .28 ? -1 : 1); } else turn(face.classList.contains('backf') ? -1 : 1);
});
var tx = null, ty = 0;
stage.addEventListener('touchstart', function (e) { if (e.target.closest('canvas,.noturn')) { tx = null; return; } tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
stage.addEventListener('touchend', function (e) { if (tx === null) return; var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; tx = null; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) { turn(dx < 0 ? 1 : -1); e.preventDefault(); } });
var rz; addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { var w = pw, h = ph; layout(); if (w !== pw || h !== ph) rebuildAll(true); }, 250); });

/* ---------------------------------------------------------------- the V&A cabinet, asked of the museum each time */
function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function cabinet() {
  var ctl = 'AbortController' in window ? new AbortController() : null, timer = setTimeout(function () { if (ctl) ctl.abort(); }, 12000);
  return fetch('https://api.vam.ac.uk/v2/objects/search?q=fairyland%20lustre&images_exist=1&page_size=100', ctl ? { signal: ctl.signal } : {}).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (d) {
    clearTimeout(timer); var list = (d.records || []).filter(function (r) { return r._primaryImageId && !/19[6-9]\d|late 20th|^20th/i.test(r._primaryDate || ''); });
    for (var i = 0; i < list.length; i += 3) { var row = document.createElement('div'); row.className = 'cabrow keep';
      row.innerHTML = list.slice(i, i + 3).map(function (r) { var t = (r._primaryTitle || '').replace(/^['‘]|['’]$/g, '') || r.objectType || 'Object';
        return '<a href="https://collections.vam.ac.uk/item/' + esc(r.systemNumber) + '/" rel="noopener" target="_blank"><img loading="lazy" alt="' + esc(t + ', ' + (r.objectType || '') + ', ' + (r._primaryDate || '')) + '" src="https://framemark.vam.ac.uk/collections/' + esc(r._primaryImageId) + '/full/!420,420/0/default.jpg"><b>' + esc(t) + '</b><span>' + esc(r.objectType || '') + ' · ' + esc(r._primaryDate || 'undated') + ' · © V&amp;A</span></a>'; }).join('');
      cabRows.push(row); }
  }).catch(function () { clearTimeout(timer); var p = document.createElement('p'); p.innerHTML = 'The V&amp;A did not answer just now. <a href="https://collections.vam.ac.uk/search/?q=fairyland%20lustre" target="_blank" rel="noopener">Open its Fairyland lustre search</a> instead.'; cabRows.push(p); });
}
var fontsReady = document.fonts && document.fonts.ready ? Promise.race([document.fonts.ready, new Promise(function (r) { setTimeout(r, 3500); })]) : Promise.resolve();
Promise.all([fontsReady, cabinet()]).then(function () { rebuildAll(false); document.body.classList.add('ready'); });
window.BOOK = { goPage: goPage, turn: turn, info: function () { return { pages: pages.length, leaves: leaves.length, single: single, pos: pos, chapters: chapters, over: pages.map(function (p, n) { return over(p) ? n : -1; }).filter(function (n) { return n >= 0; }), kiln: pages.findIndex(function (p) { return p.classList.contains('haskiln'); }), cab: cabRows.length }; } };
})();
