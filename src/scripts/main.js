const d = document;
const root = d.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const body = d.body;

// intro
const start = () => {
  body.classList.add('go');
  setTimeout(() => body.classList.add('ready'), 2300);
};
(d.fonts && d.fonts.ready ? d.fonts.ready : Promise.resolve()).then(() => requestAnimationFrame(start));

// reveal on scroll
const reveal = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        reveal.unobserve(e.target);
      }
    });
  },
  { rootMargin: '0px 0px -8% 0px' },
);
d.querySelectorAll('.rv').forEach((el) => reveal.observe(el));

// theme
const themeBtn = d.getElementById('theme');
function syncTheme() {
  const light = root.dataset.theme === 'light';
  themeBtn.textContent = light ? themeBtn.dataset.dark : themeBtn.dataset.light;
  themeBtn.setAttribute('aria-label', light ? themeBtn.dataset.toDark : themeBtn.dataset.toLight);
  const meta = d.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', light ? '#F4F5F1' : '#0D0E10');
}
themeBtn.addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) {}
  syncTheme();
});
syncTheme();

// mobile menu
const header = d.getElementById('site-header');
const menuBtn = d.getElementById('menu-btn');
function setMenu(open) {
  header.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.textContent = open ? menuBtn.dataset.close : menuBtn.dataset.open;
}
menuBtn.addEventListener('click', () => setMenu(!header.classList.contains('open')));
d.querySelectorAll('#panel nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
d.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// phone sync + nav highlight
const phone = d.getElementById('phone');
const title = d.getElementById('ptitle');
const dots = d.querySelectorAll('.dots i');
const names = JSON.parse(phone.dataset.names);
const order = JSON.parse(phone.dataset.order);
const links = d.querySelectorAll('#panel nav a');
const sections = d.querySelectorAll('.col section');
const sectionObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const v = e.target.dataset.view;
      phone.dataset.view = v;
      title.textContent = names[v];
      dots.forEach((x, i) => x.classList.toggle('on', order[i] === v));
      links.forEach((a) => a.classList.toggle('on', e.target.id && a.getAttribute('href') === `#${e.target.id}`));
    });
  },
  { rootMargin: '-45% 0px -45% 0px' },
);
sections.forEach((s) => sectionObs.observe(s));

// phone tilt
if (!reduce) {
  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const h = root.scrollHeight - innerHeight;
      const p = Math.min(1, scrollY / Math.max(1, h));
      phone.style.setProperty('--tilt', `${3 - 8 * p}deg`);
      ticking = false;
    });
  }, { passive: true });
}

// wand sparks in the hero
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
    if (scrollY > innerHeight * 0.9) return;
    for (let i = 0; i < 2; i++) {
      P.push({ x: e.clientX + (Math.random() - 0.5) * 8, y: e.clientY + (Math.random() - 0.5) * 8, vx: (Math.random() - 0.5) * 50, vy: -10 - Math.random() * 40, l: 1, r: 1 + Math.random() * 1.8, w: Math.random() < 0.35 });
    }
    if (P.length > 90) P.splice(0, P.length - 90);
    if (!run) { run = true; last = performance.now(); requestAnimationFrame(tick); }
  });
}
