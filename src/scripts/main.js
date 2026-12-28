const d = document;
const root = d.documentElement;
const body = d.body;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// intro
(d.fonts && d.fonts.ready ? d.fonts.ready : Promise.resolve()).then(() =>
  requestAnimationFrame(() => {
    body.classList.add('go');
    setTimeout(() => body.classList.add('ready'), 2300);
  }),
);

// theme
const themeBtn = d.getElementById('theme');
function syncTheme() {
  const light = root.dataset.theme === 'light';
  themeBtn.textContent = light ? themeBtn.dataset.dark : themeBtn.dataset.light;
  themeBtn.setAttribute('aria-label', light ? themeBtn.dataset.toDark : themeBtn.dataset.toLight);
}
themeBtn.addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) {}
  syncTheme();
});
syncTheme();

// views
const order = ['profile', 'about', 'experience', 'projects', 'writing', 'contact'];
const views = Object.fromEntries([...d.querySelectorAll('.view')].map((v) => [v.dataset.view, v]));
const pv = Object.fromEntries([...d.querySelectorAll('.v')].map((v) => [v.dataset.v, v]));
const app = d.getElementById('app');
const pane = d.getElementById('pane');
const phone = d.getElementById('phone');
const ptitle = d.getElementById('ptitle');
const names = JSON.parse(phone.dataset.names || '{}');
let current = null;

function show(name, push) {
  if (!order.includes(name) || name === current) return;
  const idx = order.indexOf(name);
  current = name;
  root.dataset.view = name;
  app.dataset.view = name;
  order.forEach((v, i) => {
    views[v].classList.toggle('active', v === name);
    pv[v].classList.toggle('active', v === name);
    pv[v].classList.toggle('before', i < idx);
  });
  d.querySelectorAll('[data-go]').forEach((el) => {
    const on = el.dataset.go === name;
    el.classList.toggle('on', on && !el.classList.contains('logo'));
    if (on && el.tagName === 'A' && !el.classList.contains('logo')) el.setAttribute('aria-current', 'page');
    else el.removeAttribute('aria-current');
  });
  ptitle.textContent = names[name] || '';
  pane.scrollTop = 0;
  if (innerWidth <= 960) scrollTo({ top: 0, behavior: 'instant' });
  if (push) history.pushState({ v: name }, '', name === 'profile' ? location.pathname : `#${name}`);
}

d.addEventListener('click', (e) => {
  const el = e.target.closest('[data-go]');
  if (!el) return;
  e.preventDefault();
  show(el.dataset.go, true);
});
addEventListener('popstate', () => {
  const h = location.hash.slice(1);
  show(order.includes(h) ? h : 'profile', false);
});
d.addEventListener('keydown', (e) => {
  if (e.target.closest('input,textarea,[contenteditable]') || e.altKey || e.ctrlKey || e.metaKey) return;
  const i = order.indexOf(current);
  if (e.key === 'ArrowRight' && i < order.length - 1 && innerWidth > 960) show(order[i + 1], true);
  if (e.key === 'ArrowLeft' && i > 0 && innerWidth > 960) show(order[i - 1], true);
});
const first = location.hash.slice(1);
show(order.includes(first) ? first : 'profile', false);

// scale the phone to the viewport height
function fit() {
  const s = Math.min(1.1, Math.max(0.55, (innerHeight - 68 - 56) / 640));
  phone.style.setProperty('--s', s.toFixed(3));
}
fit();
addEventListener('resize', fit);

// wand sparks on the profile view
if (!reduce && matchMedia('(hover: hover)').matches) {
  const cv = d.getElementById('spark');
  const cx = cv.getContext('2d');
  let P = [];
  let run = false;
  let last = 0;
  const size = () => {
    cv.width = innerWidth * devicePixelRatio;
    cv.height = innerHeight * devicePixelRatio;
    cx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  };
  size();
  addEventListener('resize', size);
  const tick = (t) => {
    const dt = Math.min(0.05, (t - last) / 1000);
    last = t;
    cx.clearRect(0, 0, innerWidth, innerHeight);
    P = P.filter((p) => {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 30 * dt;
      p.l -= dt * 1.4;
      return p.l > 0;
    });
    P.forEach((p) => {
      cx.globalAlpha = Math.max(0, p.l);
      cx.fillStyle = p.w ? '#F2F2EE' : '#D6F54A';
      cx.beginPath();
      cx.arc(p.x, p.y, p.r, 0, 6.3);
      cx.fill();
    });
    if (P.length) requestAnimationFrame(tick);
    else { run = false; cx.clearRect(0, 0, innerWidth, innerHeight); }
  };
  addEventListener('mousemove', (e) => {
    if (current !== 'profile') return;
    for (let i = 0; i < 2; i++) {
      P.push({ x: e.clientX + (Math.random() - 0.5) * 8, y: e.clientY + (Math.random() - 0.5) * 8, vx: (Math.random() - 0.5) * 50, vy: -10 - Math.random() * 40, l: 1, r: 1 + Math.random() * 1.8, w: Math.random() < 0.35 });
    }
    if (P.length > 90) P.splice(0, P.length - 90);
    if (!run) { run = true; last = performance.now(); requestAnimationFrame(tick); }
  });
}
