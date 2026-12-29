// macOS-style desktop on the monitor (wide photo stage only): menu bar, windows, dock, Spotlight,
// desktop icons, context menu and control centre. Everything here is generated; nothing is stored.
import { beep, setVolume } from './audio.js';

const S = (p, extra = '') => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${p}</svg>`;
const ICON = {
  search: S('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>'),
  wifi: S('<path d="M3 9a13 13 0 0118 0M6 12.5a8.5 8.5 0 0112 0M9.2 16a4 4 0 015.6 0"/><circle cx="12" cy="19.2" r="1" fill="currentColor"/>'),
  batt: '<svg viewBox="0 0 28 24" width="26" height="22" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="2" y="6.5" width="20" height="11" rx="3"/><rect x="4.4" y="8.9" width="15" height="6.2" rx="1.4" fill="currentColor" stroke="none"/><path d="M24.5 10v4" stroke-width="2" stroke-linecap="round"/></svg>',
  cc: S('<rect x="3" y="5" width="18" height="5.5" rx="2.7"/><circle cx="8" cy="7.75" r="1.5" fill="currentColor"/><rect x="3" y="13.5" width="18" height="5.5" rx="2.7"/><circle cx="16" cy="16.25" r="1.5" fill="currentColor"/>'),
  folder: '<svg viewBox="0 0 64 54" width="62" height="52" aria-hidden="true"><path d="M4 10a5 5 0 015-5h15l6 7h25a5 5 0 015 5v27a5 5 0 01-5 5H9a5 5 0 01-5-5z" fill="#4DA3F7"/><path d="M4 18a5 5 0 015-5h46a5 5 0 015 5v23a5 5 0 01-5 5H9a5 5 0 01-5-5z" fill="#7CC0FF"/></svg>',
  doc: '<svg viewBox="0 0 54 64" width="50" height="60" aria-hidden="true"><path d="M6 6a4 4 0 014-4h24l14 14v42a4 4 0 01-4 4H10a4 4 0 01-4-4z" fill="#F4F4F2"/><path d="M34 2l14 14H38a4 4 0 01-4-4z" fill="#C9CBD0"/><path d="M15 28h24M15 36h24M15 44h16" stroke="#8C9096" stroke-width="3" stroke-linecap="round"/></svg>',
};
const DOCK = [[773, 'about'], [816, 'cc'], [859, 'phone'], [904, 'browser'], [946, 'proj'], [991, 'contact'], [1034, 'exp'], [1078, 'medium'], [1122, 'nb'], [1165, 'resume'], [1227, 'trash']];
const mk = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
const norm = (s, loc) => String(s || '').toLocaleLowerCase(loc).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i');

export function initMac({ ph, ide, CTX, root, relock, reduce }) {
  const d = document, M = CTX.mac, loc = CTX.locale;
  const scr = d.querySelector('.scr'), rig = d.getElementById('rig'), ml = d.getElementById('mlock'), lamp = d.getElementById('lamp');
  if (!M || !scr) return;
  const K = () => ph.getBoundingClientRect().width / 2000;
  const dark = () => root.dataset.theme !== 'light';
  const toggleTheme = () => lamp.click();
  const go = (p) => { location.href = p; };
  const add = (e) => { ph.appendChild(e); return e; };

  /* ---------- window manager (browser window) ---------- */
  let st = 'open', maxed = false, wx = 0, wy = 0, front = 'scr';
  const bar = scr.querySelector('.bw-bar'), tl = bar.querySelector('.tl3');
  [M.close, M.min, M.zoom].forEach((t, i) => { tl.children[i].title = t; tl.children[i].setAttribute('role', 'button'); tl.children[i].setAttribute('aria-label', t); });
  const setVars = () => { scr.style.setProperty('--wx', wx + 'px'); scr.style.setProperty('--wy', wy + 'px'); };
  const appName = () => { mbApp.textContent = front === 'rig' ? M.phone : (front === 'scr' && st === 'open') ? M.safari : M.finder; };
  const setFront = (w) => { front = w; ph.dataset.front = w; appName(); };
  const openWin = () => { if (st !== 'open') { scr.classList.remove('min', 'closed'); st = 'open'; } setFront('scr'); };
  const closeWin = () => { st = 'closed'; scr.classList.add('closed'); setFront(''); beep(300, 0.05, 'triangle', 0.03); };
  const minWin = () => {
    scr.style.setProperty('--mx', 904 - (scr.offsetLeft + scr.offsetWidth / 2) + 'px');
    scr.style.setProperty('--my', 933 - (scr.offsetTop + scr.offsetHeight / 2) + 'px');
    st = 'min'; scr.classList.add('min'); setFront(''); beep(260, 0.05, 'triangle', 0.03);
  };
  const zoomWin = () => { if (st !== 'open') return; maxed = !maxed; scr.classList.toggle('max', maxed); beep(440, 0.04, 'triangle', 0.03); };
  const show = (fn) => { openWin(); fn(); };
  tl.addEventListener('click', (e) => { const i = e.target.closest('i'); if (!i) return; [closeWin, minWin, zoomWin][[...tl.children].indexOf(i)](); });
  bar.addEventListener('dblclick', (e) => { if (!e.target.closest('.tl3')) zoomWin(); });
  scr.addEventListener('pointerdown', () => setFront('scr'));
  rig.addEventListener('pointerdown', () => setFront('rig'));
  bar.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.tl3') || maxed || e.button) return;
    const k = K(), sx = e.clientX, sy = e.clientY, ox = wx, oy = wy, w = scr.offsetWidth;
    scr.classList.add('drag');
    bar.setPointerCapture(e.pointerId);
    const mv = (m) => {
      wx = Math.min(Math.max(ox + (m.clientX - sx) / k, 384 + 140 - w - scr.offsetLeft), 1614 - 140 - scr.offsetLeft);
      wy = Math.min(Math.max(oy + (m.clientY - sy) / k, 296 - scr.offsetTop), 880 - scr.offsetTop);
      setVars();
    };
    const up = () => { scr.classList.remove('drag'); bar.removeEventListener('pointermove', mv); bar.removeEventListener('pointerup', up); bar.removeEventListener('pointercancel', up); };
    bar.addEventListener('pointermove', mv); bar.addEventListener('pointerup', up); bar.addEventListener('pointercancel', up);
  });

  /* ---------- menu bar ---------- */
  const mb = add(mk('div', 'mbar mx')); mb.setAttribute('role', 'menubar'); mb.setAttribute('aria-label', M.bar);
  const mbApp = mk('b', 'mb-app', M.safari);
  const menuBtn = (key, label, cls) => { const b = mk('button', cls || '', label); b.type = 'button'; b.dataset.m = key; b.setAttribute('role', 'menuitem'); b.setAttribute('aria-haspopup', 'true'); b.setAttribute('aria-expanded', 'false'); return b; };
  mb.append(menuBtn('apple', 'SÇ', 'mb-ap'), mbApp);
  ['file', 'view', 'window', 'help'].forEach((k) => mb.append(menuBtn(k, M.menus[k])));
  mb.append(mk('span', 'mb-sp'));
  mb.append(mk('span', 'mb-ic', ICON.wifi), mk('span', 'mb-ic', ICON.batt));
  const bSpot = mk('button', 'mb-ctl', ICON.search); bSpot.type = 'button'; bSpot.setAttribute('aria-label', M.spot + ' (Ctrl/⌘ K)'); bSpot.title = M.spot + ' · Ctrl/⌘ K';
  const bCc = mk('button', 'mb-ctl', ICON.cc); bCc.type = 'button'; bCc.setAttribute('aria-label', M.ccTitle); bCc.title = M.ccTitle;
  const clock = mk('time', 'mb-time'); mb.append(bSpot, bCc, clock);
  const tick = () => { const n = new Date(); clock.textContent = new Intl.DateTimeFormat(loc, { weekday: 'short', day: 'numeric', month: 'short' }).format(n) + '  ' + new Intl.DateTimeFormat(loc, { hour: '2-digit', minute: '2-digit', hour12: false }).format(n); };
  tick(); setInterval(tick, 15000);

  const menus = {
    apple: () => [{ l: M.about, f: () => show(ide.info) }, { l: dark() ? M.toLight : M.toDark, f: toggleTheme }, { s: 1 }, { l: M.lock, f: relock }, { l: M.resume, f: () => go(CTX.site.r.path) }],
    file: () => [{ l: M.newWin, k: '⌘N', f: openWin }, { l: M.closeWin, k: '⌘W', f: closeWin }, { s: 1 }, { l: M.resume, f: () => go(CTX.site.r.path) }],
    view: () => [{ l: M.vAbout, f: () => show(ide.info) }, { l: M.vExp, f: () => show(ide.exp) }, { l: M.vWrite, f: () => show(ide.medium) }, { l: M.vProj, f: () => show(ide.projects) }, { l: M.vContact, f: () => show(ide.contact) }],
    window: () => [{ l: M.minWin, k: '⌘M', f: minWin, off: st !== 'open' }, { l: M.zoomWin, f: zoomWin, off: st !== 'open' }, { s: 1 }, { l: M.frontBrowser, f: openWin }, { l: M.frontPhone, f: () => setFront('rig') }],
    help: () => [{ l: M.spot, k: '⌘K', f: openSpot }, { l: M.plain, f: () => go(CTX.site.r.path) }],
  };
  let drop = null, openKey = '', spot = null, cc = null, ctxm = null, spotSc = null;
  const listFor = (items) => items.map((it) => it.s ? '<hr>' : `<button type="button" role="menuitem"${it.off ? ' disabled' : ''}><span>${it.l}</span>${it.k ? `<em>${it.k}</em>` : ''}</button>`).join('');
  const bindList = (box, items, after) => {
    const real = items.filter((i) => !i.s);
    box.querySelectorAll('button').forEach((b, n) => b.addEventListener('click', () => { closeAll(); real[n].f(); beep(520, 0.03, 'triangle', 0.03); after && after(); }));
  };
  function closeDrop() { drop?.remove(); drop = null; openKey = ''; mb.querySelectorAll('[aria-expanded=true]').forEach((b) => b.setAttribute('aria-expanded', 'false')); }
  function closeSpot() { spot?.remove(); spotSc?.remove(); spot = spotSc = null; }
  function closeCC() { cc?.remove(); cc = null; }
  function closeCtx() { ctxm?.remove(); ctxm = null; }
  function closeAll() { closeDrop(); closeSpot(); closeCC(); closeCtx(); }
  function openDrop(btn) {
    const key = btn.dataset.m;
    if (openKey === key) { closeDrop(); return; }
    closeAll();
    const items = menus[key]();
    drop = add(mk('div', 'mdrop mx', listFor(items)));
    drop.style.left = 384 + btn.offsetLeft + 'px'; drop.style.top = '294px';
    bindList(drop, items);
    openKey = key; btn.setAttribute('aria-expanded', 'true');
    drop.querySelector('button:not([disabled])')?.focus({ preventScroll: true });
  }
  mb.querySelectorAll('[data-m]').forEach((b) => {
    b.addEventListener('click', () => openDrop(b));
    b.addEventListener('mouseenter', () => { if (openKey && openKey !== b.dataset.m) { const k = openKey; openKey = ''; closeDrop(); openDrop(b); } });
  });
  bSpot.addEventListener('click', () => (spot ? closeSpot() : openSpot()));
  bCc.addEventListener('click', toggleCC);

  /* ---------- Spotlight ---------- */
  const index = () => [
    { l: M.vAbout, k: M.kSec, f: () => show(ide.info) }, { l: M.vExp, k: M.kSec, f: () => show(ide.exp) }, { l: M.vWrite, k: M.kSec, f: () => show(ide.medium) },
    { l: M.vProj, k: M.kSec, f: () => show(ide.projects) }, { l: M.vContact, k: M.kSec, f: () => show(ide.contact) },
    { l: M.nb, k: M.kAct, f: () => d.getElementById('nb').click() }, { l: dark() ? M.toLight : M.toDark, k: M.kAct, f: toggleTheme }, { l: M.lock, k: M.kAct, f: relock },
    { l: M.resume, k: M.kLink, f: () => go(CTX.site.r.path) },
    ...(CTX.site.links || []).map((x) => ({ l: x.label, k: M.kLink, f: () => window.open(x.url, '_blank', 'noopener') })),
    ...(CTX.posts || []).map((p) => ({ l: p.title, k: M.kPost, f: () => show(() => ide.pick('post', p.id)) })),
    ...(CTX.repos || []).map((r) => ({ l: r.name, s: r.desc, k: M.kProj, f: () => show(() => ide.pick('repo', r.name)) })),
  ];
  function openSpot() {
    if (!ml.hidden) return;
    closeAll();
    spotSc = add(mk('div', 'spotsc mx')); spotSc.addEventListener('pointerdown', closeSpot);
    spot = add(mk('div', 'spot mx', `<div class="sp-in">${ICON.search}<input type="text" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="true" aria-controls="sp-r" aria-label="${M.spot}" placeholder="${M.spot}"></div><ul class="sp-r" id="sp-r" role="listbox"></ul>`));
    const inp = spot.querySelector('input'), ul = spot.querySelector('ul'), all = index();
    let res = [], sel = 0;
    const draw = () => {
      const q = norm(inp.value, loc).split(/\s+/).filter(Boolean);
      res = (q.length ? all.map((x) => ({ x, n: norm(x.l + ' ' + (x.s || ''), loc), t: norm(x.l, loc) })).filter((o) => q.every((w) => o.n.includes(w))).sort((a, b) => (+!a.t.startsWith(q[0]) - +!b.t.startsWith(q[0])) || (+!a.t.includes(q[0]) - +!b.t.includes(q[0]))).map((o) => o.x) : all.slice(0, 9)).slice(0, 8);
      sel = Math.min(sel, Math.max(res.length - 1, 0));
      ul.innerHTML = res.length ? res.map((x, i) => `<li role="option" data-i="${i}" aria-selected="${i === sel}"><span class="sp-t">${x.l.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span><em>${x.k}</em></li>`).join('') : `<li class="none">${M.none}</li>`;
    };
    const run = (i) => { const x = res[i]; if (!x) return; closeSpot(); x.f(); beep(560, 0.04, 'triangle', 0.03); };
    inp.addEventListener('input', () => { sel = 0; draw(); });
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + res.length) % Math.max(res.length, 1); draw(); }
      else if (e.key === 'Enter') { e.preventDefault(); run(sel); }
    });
    ul.addEventListener('mousemove', (e) => { const li = e.target.closest('li[data-i]'); if (li && +li.dataset.i !== sel) { sel = +li.dataset.i; ul.querySelectorAll('li').forEach((n) => n.setAttribute('aria-selected', String(+n.dataset.i === sel))); } });
    ul.addEventListener('click', (e) => { const li = e.target.closest('li[data-i]'); if (li) run(+li.dataset.i); });
    draw(); inp.focus({ preventScroll: true }); beep(700, 0.03, 'triangle', 0.025);
  }

  /* ---------- control centre ---------- */
  let bright = 100;
  const bri = add(mk('div', 'mbr mx')); const setBri = (v) => { bright = v; bri.style.opacity = String(((100 - v) / 100) * 0.9); };
  function toggleCC() {
    if (cc) { closeCC(); return; }
    closeAll();
    const sv = d.getElementById('s-vol'), vol = sv ? +sv.value : 70;
    cc = add(mk('div', 'ccp mx', `<h3>${M.ccTitle}</h3><div class="cc-t"><button type="button" class="on" aria-pressed="true">${ICON.wifi}<span>${M.wifi}</span></button><button type="button" id="cc-dark" aria-pressed="${dark()}">${ICON.cc}<span>${M.darkMode}</span></button></div><label><span>${M.bright}</span><input type="range" id="cc-b" min="35" max="100" value="${bright}"></label><label><span>${M.sound}</span><input type="range" id="cc-v" min="0" max="100" value="${vol}"></label>`));
    cc.querySelector('#cc-b').addEventListener('input', (e) => setBri(+e.target.value));
    cc.querySelector('#cc-v').addEventListener('input', (e) => { setVolume(e.target.value / 100); if (sv) sv.value = e.target.value; });
    const dk = cc.querySelector('#cc-dark'); dk.classList.toggle('on', dark());
    dk.addEventListener('click', () => { toggleTheme(); dk.classList.toggle('on', dark()); dk.setAttribute('aria-pressed', String(dark())); });
  }

  /* ---------- desktop: icons + context menu ---------- */
  const desk = add(mk('div', 'mdesk mx'));
  [['doc', M.dRes, () => go(CTX.site.r.path)], ['folder', M.dProj, () => show(ide.projects)], ['folder', M.dWrite, () => show(ide.medium)]].forEach(([ic, label, f], i) => {
    const b = mk('button', 'di', ICON[ic] + `<span>${label}</span>`); b.type = 'button'; b.style.top = 14 + i * 112 + 'px';
    b.addEventListener('click', (e) => { e.stopPropagation(); desk.querySelectorAll('.di.on').forEach((n) => n.classList.remove('on')); b.classList.add('on'); });
    b.addEventListener('dblclick', f);
    b.addEventListener('keydown', (e) => { if (e.key === 'Enter') f(); });
    desk.append(b);
  });
  desk.addEventListener('click', () => desk.querySelectorAll('.di.on').forEach((n) => n.classList.remove('on')));
  desk.addEventListener('contextmenu', (e) => {
    e.preventDefault(); closeAll();
    const r = ph.getBoundingClientRect(), k = K();
    const items = [{ l: M.wall, f: toggleTheme }, { l: M.spot, f: openSpot }, { s: 1 }, { l: M.about, f: () => show(ide.info) }, { l: M.lock, f: relock }];
    ctxm = add(mk('div', 'mdrop ctxm mx', listFor(items)));
    ctxm.style.left = Math.min((e.clientX - r.left) / k, 1614 - 280) + 'px'; ctxm.style.top = Math.min((e.clientY - r.top) / k, 900) + 'px';
    bindList(ctxm, items);
  });

  /* ---------- dock hit areas (magnify the photo's own icons) ---------- */
  const dockAct = { about: () => show(ide.info), cc: toggleCC, phone: () => setFront('rig'), browser: openWin, proj: () => show(ide.projects), contact: () => show(ide.contact), exp: () => show(ide.exp), medium: () => show(ide.medium), nb: () => d.getElementById('nb').click(), resume: () => go(CTX.site.r.path), trash: closeWin };
  DOCK.forEach(([cx, id]) => {
    const b = mk('button', 'dk mx'); b.type = 'button'; b.dataset.l = M.dock[id]; b.setAttribute('aria-label', M.dock[id]);
    b.style.left = cx - 22 + 'px'; b.style.backgroundPosition = `${-(cx - 22)}px -911px`;
    b.addEventListener('click', () => {
      closeAll(); b.classList.remove('bn'); void b.offsetWidth; if (!reduce) b.classList.add('bn');
      beep(480, 0.04, 'triangle', 0.03); dockAct[id]();
    });
    add(b);
  });

  /* ---------- the little figure + owl ---------- */
  const fig = add(mk('button', 'hs fig')); fig.type = 'button'; fig.setAttribute('aria-label', M.fig); fig.title = M.fig;
  fig.addEventListener('click', (e) => {
    [660, 784, 988, 1318].forEach((f, i) => setTimeout(() => beep(f, 0.08, 'sine', 0.03), i * 70));
    if (reduce) return;
    const r = ph.getBoundingClientRect(), k = K(), x = (e.clientX - r.left) / k, y = (e.clientY - r.top) / k;
    for (let i = 0; i < 12; i++) {
      const s = add(mk('i', 'sp-st')), a = (Math.PI * 2 * i) / 12 + Math.random() * 0.4, m = 50 + Math.random() * 60;
      s.style.left = x + 'px'; s.style.top = y + 'px'; s.style.setProperty('--dx', Math.cos(a) * m + 'px'); s.style.setProperty('--dy', Math.sin(a) * m - 30 + 'px');
      setTimeout(() => s.remove(), 950);
    }
  });

  /* ---------- keys ---------- */
  d.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k' && matchMedia('(min-width:1260px)').matches) { e.preventDefault(); spot ? closeSpot() : openSpot(); return; }
    if (e.key === 'Escape' && (drop || spot || cc || ctxm)) { e.stopPropagation(); closeAll(); }
  }, true);
  d.addEventListener('pointerdown', (e) => { if (!e.target.closest('.mdrop,.ccp,.spot,.mbar button')) { closeDrop(); closeCC(); closeCtx(); } });
  setFront('scr');
}
