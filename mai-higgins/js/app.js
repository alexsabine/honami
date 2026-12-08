// Mai Higgins — shell: hash router, lazy tab modules, shared UI helpers (window.MH).
const TABS = ['mai', 'history', 'workings', 'aesthetic', 'materials'];
const loaded = {};
let current = null;

const MH = (window.MH = {
  /** Open the lacquer side-drawer. html may be a string or a Node. */
  drawer(title, html, kicker = '') {
    const d = document.getElementById('drawer'), v = document.getElementById('veil');
    const body = d.querySelector('.drawer-body');
    body.innerHTML = '';
    if (kicker) { const k = document.createElement('p'); k.className = 'caps'; k.textContent = kicker; body.append(k); }
    const h = document.createElement('h3'); h.className = 'gilt auto'; h.textContent = title; body.append(h);
    if (typeof html === 'string') { const w = document.createElement('div'); w.innerHTML = html; body.append(w); } else if (html) body.append(html);
    d.classList.add('on'); v.classList.add('on'); d.scrollTop = 0;
    d.querySelector('.x').focus({ preventScroll: true });
  },
  closeDrawer() {
    document.getElementById('drawer').classList.remove('on');
    document.getElementById('veil').classList.remove('on');
  },
  /** Tooltip that follows the pointer. MH.tip(evt, 'Title', 'text') ; MH.tip(null) hides. */
  tip(e, title, text = '') {
    const t = document.getElementById('tip');
    if (!e) { t.classList.remove('on'); return; }
    t.innerHTML = (title ? `<b>${title}</b>` : '') + text;
    const x = Math.min(window.innerWidth - 300, e.clientX + 16), y = Math.min(window.innerHeight - 90, e.clientY + 18);
    t.style.left = Math.max(8, x) + 'px'; t.style.top = y + 'px'; t.classList.add('on');
  },
  /** Go to a tab by name. */
  go(name) { location.hash = '#' + name; },
  /** Run fn(visible:boolean) when el enters/leaves the viewport — use to pause animation loops. */
  whenVisible(el, fn) {
    const io = new IntersectionObserver((es) => es.forEach((e) => fn(e.isIntersecting)), { threshold: 0.05 });
    io.observe(el); return io;
  },
  reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
});

async function show(name) {
  if (!TABS.includes(name)) name = 'mai';
  if (current === name) return;
  if (current && loaded[current]?.hide) try { loaded[current].hide(); } catch (e) { console.error(e); }
  current = name;
  document.querySelectorAll('.tab').forEach((t) => t.classList.toggle('on', t.id === 'tab-' + name));
  document.querySelectorAll('.top nav a').forEach((a) => a.getAttribute('href') === '#' + name ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  window.scrollTo(0, 0);
  MH.closeDrawer();
  const root = document.getElementById('tab-' + name);
  if (!loaded[name]) {
    try {
      const mod = await import(`./${name}.js`);
      loaded[name] = mod;
      await mod.init(root);
    } catch (e) {
      console.error(e);
      root.insertAdjacentHTML('beforeend', `<div class="wrap"><p class="honest">This page could not load (${e.message}).</p></div>`);
      return;
    }
  }
  if (current === name && loaded[name].show) try { loaded[name].show(); } catch (e) { console.error(e); }
}

addEventListener('hashchange', () => show(location.hash.slice(1)));
document.getElementById('veil').addEventListener('click', MH.closeDrawer);
document.querySelector('#drawer .x').addEventListener('click', MH.closeDrawer);
addEventListener('keydown', (e) => { if (e.key === 'Escape') MH.closeDrawer(); });
show(location.hash.slice(1) || 'mai');
