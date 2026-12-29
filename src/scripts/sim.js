import { createSite } from './site.js';
import { setVolume, beep } from './audio.js';
const d = document;
const root = d.documentElement;
const $ = (id) => d.getElementById(id);
const stage = $('stage');
const phone = $('phone');
const glass = $('glass');
const home = $('home');
const sheet = $('sheet');
const sbody = $('sbody');
const sprog = $('sprog');
const sdone = sheet.querySelector('.sdone');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile = () => innerWidth <= 960;
const locale = stage.dataset.locale;
const lang = stage.dataset.lang;
const names = JSON.parse(glass.dataset.names);
const mediumIndex = JSON.parse($('medium-index').textContent || '[]');

let current = null;
let stack = [];
let online = true;
let locked = false;
const lock = $('lock');
const sheetOpen = () => sheet.classList.contains('open');

// theme
function syncTheme() {
  const t = root.dataset.theme === 'light' ? 'light' : 'dark';
  d.querySelectorAll('[data-theme-set]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.themeSet === t)));
  const tt = $('t-theme');
  tt.setAttribute('aria-pressed', String(t === 'dark'));
  $('t-theme-v').textContent = t === 'dark' ? $('cc').dataset.dark : $('cc').dataset.light;
  const meta = d.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', t === 'light' ? '#F4F5F1' : '#0D0E10');
}
function setTheme(t) {
  root.dataset.theme = t;
  try { localStorage.setItem('theme', t); } catch (e) {}
  syncTheme();
  logLine(`appearance = ${t}`);
}
d.querySelectorAll('[data-theme-set]').forEach((b) => b.addEventListener('click', () => setTheme(b.dataset.themeSet)));
$('t-theme').addEventListener('click', () => setTheme(root.dataset.theme === 'light' ? 'dark' : 'light'));
syncTheme();

// clock + date
const fmt = (o) => new Intl.DateTimeFormat(locale, o);
function tick() {
  const now = new Date();
  const t = fmt({ hour: '2-digit', minute: '2-digit', hour12: false }).format(now);
  $('clock').textContent = t;
  $('clock-sb').textContent = t;
  $('clock-lock').textContent = t;
  const dt = fmt({ weekday: 'long', day: 'numeric', month: 'long' }).format(now);
  $('date').textContent = fmt({ weekday: 'short', day: 'numeric', month: 'long' }).format(now);
  $('date-lock').textContent = dt;
}
tick();
setInterval(tick, 15000);

// inspector + console
const screens = { profile: 'ProfileScreen', projects: 'ProjectsScreen', writing: 'ArticlesScreen', store: 'StoreScreen', contact: 'ContactScreen', settings: 'SettingsScreen' };
const alias = { apps: 'store', uygulamalar: 'store', play: 'store', about: 'profile', experience: 'profile', skills: 'profile', community: 'writing', medium: 'writing', github: 'projects' };
const appId = (h) => (screens[h] ? h : alias[h] || null);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const logEl = $('log');
function logLine(msg) {
  const t = new Date().toTimeString().slice(0, 8);
  const row = d.createElement('div');
  row.innerHTML = `<span class="t">${t}</span> <b>flutter:</b> ${esc(msg)}`;
  logEl.appendChild(row);
  while (logEl.children.length > 8) logEl.removeChild(logEl.firstChild);
}

// browser window on the monitor: a readable page that follows the phone
const CTX = JSON.parse(($('ctx-data') || { textContent: '{}' }).textContent);
const ide = createSite(reduce);
function ctxFor(id) { ide.show(locked && !id ? 'lock' : id || 'home'); }
const fdate = (iso, o) => (iso ? new Intl.DateTimeFormat(CTX.locale, o).format(new Date(iso)) : '');

ctxFor(null);

// apps
function openApp(id, from, popped) {
  if (current === id || !screens[id]) return;
  if (typeof setEditing === 'function' && editing) return;
  if (current) closeApp(true, true);
  const scr = $('app-' + id);
  const g = glass.getBoundingClientRect();
  const k = glass.offsetWidth / g.width || 1;
  const r = (from || glass).getBoundingClientRect();
  scr.style.setProperty('--ox', ((r.left + r.width / 2 - g.left) * k).toFixed(1) + 'px');
  scr.style.setProperty('--oy', ((r.top + r.height / 2 - g.top) * k).toFixed(1) + 'px');
  [...scr.querySelectorAll('.body>*')].forEach((el, i) => el.style.setProperty('--k', Math.min(i, 9)));
  const bd = scr.querySelector('.body');
  if (bd) bd.scrollTop = 0;
  scr.inert = false;
  scr.classList.add('open');
  home.classList.add('away');
  home.inert = true;
  glass.classList.add('in-app');
  current = id;
  if (!popped) {
    if (history.state && history.state.app) history.replaceState({ app: id }, '', '#' + id);
    else history.pushState({ app: id }, '', '#' + id);
  }
  ctxFor(id);
  logLine(`tap → ${names[id]}`);
  logLine(`push /${id}`);
  setTimeout(() => scr.querySelector('.back').focus({ preventScroll: true }), 420);
}
function closeApp(popped, silent) {
  if (!current) return;
  if (sheetOpen()) closeSheet(true);
  const scr = $('app-' + current);
  scr.classList.remove('open');
  scr.inert = true;
  home.classList.remove('away');
  home.inert = false;
  glass.classList.remove('in-app');
  const was = current;
  current = null;
  if (!silent) ctxFor(null);
  if (!silent) {
    logLine(`pop /${was}`);
    const btn = home.querySelector(`[data-open="${was}"]`);
    if (btn) setTimeout(() => btn.focus({ preventScroll: true }), 300);
  }
  if (!popped) {
    if (history.state && history.state.app) history.back();
    else if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  }
}
function goHome() {
  if (sheetOpen()) { closeSheet(); return; }
  if (current) closeApp();
}
d.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => openApp(b.dataset.open, b)));
d.querySelectorAll('.appscr .back').forEach((b) => b.addEventListener('click', goHome));
$('indicator').addEventListener('click', goHome);
let sy = null;
$('indicator').addEventListener('pointerdown', (e) => { sy = e.clientY; });
addEventListener('pointerup', (e) => { if (sy !== null && sy - e.clientY > 28) goHome(); sy = null; });
addEventListener('popstate', () => {
  const h = appId(location.hash.slice(1));
  if (sheetOpen()) closeSheet(true);
  if (h) openApp(h, null, true);
  else closeApp(true);
});
d.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (e.target && e.target.id === 'cli-in') { e.target.blur(); return; }
    if (ccOpen()) { closeCC(); return; }
    if (editing) { setEditing(false); return; }
    goHome();
  }
  if (e.key === 'ArrowUp' && locked && !(e.target && e.target.id === 'cli-in')) unlock();
});

// in-phone browser
const hostOf = (u) => new URL(u).hostname.replace(/^www\./, '');
const idOf = (u) => (u.split('?')[0].match(/-([0-9a-f]{12})\/?$/) || [])[1];
function route(url, meta) {
  const u = new URL(url);
  const host = hostOf(url);
  if (host === 'medium.com') {
    const id = idOf(u.pathname);
    if (id && mediumIndex.some((p) => p.id === id)) return { type: 'article', id, url, host };
    if (/^\/@senaecelik\/?$/.test(u.pathname)) return { type: 'mediumList', url, host };
  }
  if (host === 'linkedin.com') return { type: 'card', key: 'linkedin', url, host };
  if (host === 'github.com' && /^\/senaecelik\/?$/.test(u.pathname)) return { type: 'card', key: 'github', url, host };
  return { type: 'generic', url, host, title: meta.title || host, desc: meta.desc || '' };
}
const fmtDate = (s) => { try { return fmt({ day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(s)); } catch (e) { return ''; } };
function paint(info) {
  if (!online) {
    $('shost').textContent = info.host;
    $('sext').href = info.url;
    sdone.textContent = stack.length > 1 ? sheet.dataset.back : sheet.dataset.done;
    sbody.innerHTML = `<div class="bcard"><div class="bic off"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 8.8a15 15 0 0120 0M5 12.5a10 10 0 0114 0M8.5 16a5 5 0 017 0"/><path d="M3 3l18 18"/></svg></div><h2>${sheet.dataset.offTitle}</h2><p class="bt">${sheet.dataset.offText}</p><button class="cta big" id="retry" type="button">${sheet.dataset.retry}</button><button class="cta big ghost" id="opencc" type="button">${sheet.dataset.cc}</button></div>`;
    return;
  }
  $('shost').textContent = info.host;
  $('sext').href = info.url;
  sprog.classList.remove('run');
  void sprog.offsetWidth;
  sprog.classList.add('run');
  sdone.textContent = stack.length > 1 ? sheet.dataset.back : sheet.dataset.done;
  sbody.scrollTop = 0;
  if (info.type === 'article') {
    sbody.innerHTML = '<div class="skel" style="width:80%;height:22px"></div><div class="skel"></div><div class="skel"></div><div class="skel" style="width:60%"></div>';
    const token = info.id;
    fetch(`/medium/${info.id}.json`)
      .then((r) => r.json())
      .then((p) => {
        if (stack[stack.length - 1] !== info) return;
        sbody.innerHTML = `<article class="read" lang="tr"><h1></h1><div class="date">${fmtDate(p.date)}</div>${p.html}<a class="cta big" href="${p.url}" target="_blank" rel="noopener" data-ext>${sheet.dataset.read}<span>↗</span></a></article>`;
        sbody.querySelector('h1').textContent = p.title;
      })
      .catch(() => { sbody.innerHTML = `<div class="bcard"><p class="bn">${sheet.dataset.note}</p><a class="cta big" href="${info.url}" target="_blank" rel="noopener" data-ext>${sheet.dataset.open}</a></div>`; });
    void token;
  } else if (info.type === 'mediumList') {
    sbody.innerHTML = `<div class="bcard"><h2>${sheet.dataset.mediumTitle}</h2><p class="bh">${sheet.dataset.mediumSub}</p></div><h3 class="sec">${sheet.dataset.article}</h3>` +
      mediumIndex.map((p) => `<a class="row plain" href="${p.url}" lang="tr"><span class="rt"><b></b><small>${fmtDate(p.date)}</small></span></a>`).join('') +
      `<a class="cta big" href="${info.url}" target="_blank" rel="noopener" data-ext>${sheet.dataset.open}<span>↗</span></a>`;
    sbody.querySelectorAll('.row b').forEach((b, i) => { b.textContent = mediumIndex[i].title; });
  } else if (info.type === 'card') {
    const t = $('tpl-cards').querySelector(`[data-card="${info.key}"]`);
    sbody.innerHTML = t.innerHTML;
  } else {
    sbody.innerHTML = `<div class="bcard"><div class="bic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="fill:none"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/></svg></div><h2></h2><p class="bh"></p><p class="bt"></p><p class="bn">${sheet.dataset.note}</p><a class="cta big" href="${info.url}" target="_blank" rel="noopener" data-ext>${sheet.dataset.open}<span>↗</span></a></div>`;
    sbody.querySelector('h2').textContent = info.title;
    sbody.querySelector('.bh').textContent = info.host;
    sbody.querySelector('.bt').textContent = info.desc;
  }
}
function browse(url, meta = {}) {
  const info = route(url, meta);
  if (sheetOpen()) stack.push(info);
  else {
    stack = [info];
    sheet.inert = false;
    sheet.setAttribute('aria-hidden', 'false');
    sheet.classList.add('open');
  }
  paint(info);
  logLine(`open ${info.host}`);
}
function closeSheet(silent) {
  sheet.classList.remove('open');
  sheet.inert = true;
  sheet.setAttribute('aria-hidden', 'true');
  stack = [];
  if (!silent) { logLine('pop /web'); }
}
sbody.addEventListener('click', (e) => {
  if (e.target.closest('#retry')) { if (online) paint(stack[stack.length - 1]); else { const b = e.target.closest('#retry'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); } }
  if (e.target.closest('#opencc')) openCC();
});
sdone.addEventListener('click', () => {
  if (stack.length > 1) { stack.pop(); paint(stack[stack.length - 1]); } else closeSheet();
});
glass.addEventListener('click', (e) => {
  const a = e.target.closest('a[href]');
  if (!a || a.hasAttribute('data-ext')) return;
  const href = a.getAttribute('href');
  if (!/^https?:/.test(href)) return;
  if (new URL(href).origin === location.origin) return;
  e.preventDefault();
  browse(href, { title: a.dataset.title || a.textContent.trim(), desc: a.dataset.desc || '' });
});

// copy email
$('copy').addEventListener('click', () => {
  const btn = $('copy');
  const done = () => { const t = $('toast'); t.textContent = btn.dataset.done; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 1600); logLine('clipboard ← email'); };
  if (navigator.clipboard) navigator.clipboard.writeText(btn.dataset.email).then(done, done); else done();
});

// language suggestion on the lock screen
(() => {
  const n = $('lnotif');
  const bl = (navigator.language || '').toLowerCase();
  if (n && (n.dataset.match === 'tr' ? !bl.startsWith('tr') : bl.startsWith('tr'))) n.hidden = false;
})();

// lock screen
function unlock(silent) {
  if (!locked) return;
  locked = false;
  ide.show('home');
  lock.classList.add('gone');
  lock.inert = true;
  home.inert = false;
  try { sessionStorage.setItem('unlocked', '1'); } catch (e) {}
  d.body.classList.remove('booted');
  void d.body.offsetWidth;
  d.body.classList.add('booted');
  if (!silent) logLine('unlock');
}
function doLock() {
  if (locked) return;
  if (sheetOpen()) closeSheet(true);
  closeApp(false, true);
  locked = true;
  ide.show('lock');
  root.classList.remove('skiplock');
  lock.classList.remove('gone');
  lock.inert = false;
  home.inert = true;
  logLine('screen = lock');
}
$('unlock').addEventListener('click', () => unlock());
let ly = null;
lock.addEventListener('pointerdown', (e) => { ly = e.clientY; });
lock.addEventListener('pointerup', (e) => {
  if (ly !== null && (ly - e.clientY > 40 || (Math.abs(ly - e.clientY) < 6 && !e.target.closest('a,button,input')))) unlock();
  ly = null;
});

// profile tabs
(() => {
  const tabs = [...d.querySelectorAll('#app-profile .tab')];
  const pick = (i, focus) => {
    tabs.forEach((t, j) => {
      t.setAttribute('aria-selected', String(i === j));
      t.tabIndex = i === j ? 0 : -1;
      $('pan-' + j).hidden = i !== j;
    });
    if (focus) tabs[i].focus();
    logLine(`tab → ${tabs[i].textContent}`);
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => pick(i));
    t.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); pick((i + 1) % tabs.length, true); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); pick((i + tabs.length - 1) % tabs.length, true); }
    });
  });
})();

// home screen: long press to rearrange
const grid = d.querySelector('.grid');
const editBtn = $('edit-done');
let editing = false;
let swallow = false;
(() => {
  let saved = [];
  try { saved = JSON.parse(localStorage.getItem('order') || '[]'); } catch (e) {}
  saved.forEach((id) => { const el = grid.querySelector(`[data-open="${id}"]`); if (el) grid.appendChild(el); });
  [...grid.children].forEach((el, i) => el.style.setProperty('--i', i));
})();
const slotsOf = () => [...grid.children].map((el) => el.getBoundingClientRect());
const center = (r) => ({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
function setEditing(on) {
  if (editing === on) return;
  editing = on;
  if (on) home.classList.add('settled');
  home.classList.toggle('edit', on);
  editBtn.hidden = !on;
  if (on) logLine('long press → edit home screen'); else {
    logLine('home layout saved');
    try { localStorage.setItem('order', JSON.stringify([...grid.children].map((e) => e.dataset.open))); } catch (e) {}
  }
}
grid.addEventListener('click', (e) => {
  if (editing || swallow) { e.preventDefault(); e.stopImmediatePropagation(); swallow = false; }
}, true);
grid.addEventListener('contextmenu', (e) => e.preventDefault());
editBtn.addEventListener('click', () => setEditing(false));
home.addEventListener('pointerdown', (e) => { if (editing && !e.target.closest('.grid .app, .editdone')) setEditing(false); });
grid.addEventListener('pointerdown', (e) => {
  const el = e.target.closest('.app');
  if (!el || e.button > 0 || locked) return;
  const sx = e.clientX, sy = e.clientY;
  const k = glass.offsetWidth / glass.getBoundingClientRect().width || 1;
  let dragging = false;
  let timer = 0;
  let slots, idx, grab;
  const startDrag = () => {
    dragging = true;
    slots = slotsOf();
    idx = [...grid.children].indexOf(el);
    const c0 = center(slots[idx]);
    grab = { x: sx - c0.x, y: sy - c0.y };
    el.classList.add('drag');
    el.setPointerCapture(e.pointerId);
  };
  const move = (ev) => {
    if (!editing) {
      if (Math.hypot(ev.clientX - sx, ev.clientY - sy) > 9) cancel();
      return;
    }
    if (!dragging) { if (Math.hypot(ev.clientX - sx, ev.clientY - sy) < 4) return; startDrag(); }
    const px = ev.clientX, py = ev.clientY;
    let best = idx, bd = Infinity;
    slots.forEach((r, i) => { const c = center(r); const dd = Math.hypot(px - grab.x - c.x, py - grab.y - c.y); if (dd < bd) { bd = dd; best = i; } });
    if (best !== idx) {
      const before = [...grid.children];
      before.splice(idx, 1);
      before.splice(best, 0, el);
      const prev = new Map([...grid.children].map((n, i) => [n, i]));
      before.forEach((n) => grid.appendChild(n));
      before.forEach((n, i) => {
        if (n === el) return;
        const from = center(slots[prev.get(n)]), to = center(slots[i]);
        if (from.x === to.x && from.y === to.y) return;
        n.style.transition = 'none';
        n.style.translate = `${(from.x - to.x) * k}px ${(from.y - to.y) * k}px`;
        void n.offsetWidth;
        n.style.transition = 'translate .28s var(--ios)';
        n.style.translate = '0 0';
      });
      idx = best;
    }
    const c = center(slots[idx]);
    el.style.translate = `${(px - grab.x - c.x) * k}px ${(py - grab.y - c.y) * k}px`;
  };
  const up = () => {
    cancel();
    if (dragging) {
      el.style.transition = 'translate .25s var(--ios)';
      el.style.translate = '0 0';
      el.classList.remove('drag');
      swallow = true;
      setTimeout(() => { swallow = false; el.style.transition = ''; }, 300);
      logLine(`move ${el.dataset.open} → slot ${idx}`);
    }
  };
  function cancel() {
    clearTimeout(timer);
    removeEventListener('pointermove', move);
    removeEventListener('pointerup', up);
    removeEventListener('pointercancel', up);
  }
  if (!editing) timer = setTimeout(() => { setEditing(true); swallow = true; }, 480);
  addEventListener('pointermove', move);
  addEventListener('pointerup', up);
  addEventListener('pointercancel', up);
});

// control center
const cc = $('cc');
const pull = $('pull');
const scrim = $('ccscrim');
function ccOpen() { return cc.classList.contains('open'); }
function openCC() {
  if (ccOpen()) return;
  cc.inert = false;
  cc.classList.add('open');
  scrim.classList.add('show');
  pull.setAttribute('aria-expanded', 'true');
  logLine('open control center');
}
function closeCC() {
  if (!ccOpen()) return;
  cc.classList.remove('open');
  cc.inert = true;
  scrim.classList.remove('show');
  pull.setAttribute('aria-expanded', 'false');
}
pull.addEventListener('click', () => (ccOpen() ? closeCC() : openCC()));
let py = null;
pull.addEventListener('pointerdown', (e) => { py = e.clientY; });
scrim.addEventListener('click', closeCC);
cc.addEventListener('pointerdown', (e) => { py = e.clientY; });
addEventListener('pointerup', (e) => {
  if (py === null) return;
  const dy = e.clientY - py;
  if (dy > 28 && !ccOpen()) openCC();
  if (dy < -28 && ccOpen()) closeCC();
  py = null;
});
const flags = { air: false, wifi: true, bt: true };
function applyFlags() {
  const net = !flags.air && flags.wifi;
  online = net;
  const lbl = (on) => (on ? cc.dataset.on : cc.dataset.off);
  const set = (id, on) => { const b = $(id); b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); b.querySelector('em').textContent = lbl(on); };
  set('t-air', flags.air);
  set('t-wifi', net);
  set('t-bt', !flags.air && flags.bt);
  glass.classList.toggle('offline', !net);
  glass.classList.toggle('air', flags.air);
  glass.classList.toggle('nobt', flags.air || !flags.bt);
  if (sheetOpen() && stack.length) paint(stack[stack.length - 1]);
}
['t-air', 't-wifi', 't-bt'].forEach((id) => $(id).addEventListener('click', () => {
  const k = $(id).dataset.flag;
  if (k === 'air') { flags.air = !flags.air; if (!flags.air) { flags.wifi = true; flags.bt = true; } }
  else if (flags.air) { flags.air = false; flags[k] = true; }
  else flags[k] = !flags[k];
  applyFlags();
  logLine(`${k} = ${k === 'air' ? flags.air : (!flags.air && flags[k])}`);
}));
$('t-air').classList.remove('on'); $('t-air').setAttribute('aria-pressed', 'false');
$('s-bright').addEventListener('input', (e) => { glass.style.setProperty('--bright', (e.target.value / 100).toFixed(2)); });
$('s-vol').addEventListener('input', (e) => { setVolume(e.target.value / 100); });

// hot reload
function boot() {
  d.body.classList.remove('booted');
  void d.body.offsetWidth;
  d.body.classList.add('booted');
}
function hotReload() {
  const toast = $('toast');
  toast.textContent = phone.dataset.toastReload;
  toast.classList.add('show');
  logLine('hot reload');
  ide.reload();
  if (sheetOpen()) closeSheet(true);
  closeApp(false, true);
  boot();
  setTimeout(() => { toast.textContent = phone.dataset.toastDone; logLine('ok'); }, 900);
  setTimeout(() => toast.classList.remove('show'), 2000);
}


// interactive console
const cli = JSON.parse(stage.dataset.cli || '{}');
const cliIn = $('cli-in');
const hist = [];
let hi = 0;
function say(html, cls) {
  const row = d.createElement('div');
  if (cls) row.className = cls;
  row.innerHTML = html;
  logEl.appendChild(row);
  while (logEl.children.length > 40) logEl.removeChild(logEl.firstChild);
}
function reveal(fn) {
  if (locked) { unlock(); setTimeout(fn, 650); } else fn();
}
function openFromCli(id) {
  reveal(() => { if (sheetOpen()) closeSheet(true); openApp(id, home.querySelector(`[data-open="${id}"]`)); });
}
function run(raw) {
  const parts = raw.trim().split(/\s+/);
  const cmd = parts[0].toLowerCase();
  const arg = (parts[1] || '').toLowerCase();
  const linkList = JSON.parse($('stage').dataset.links || '[]');
  const link = (label) => ({ href: (linkList.find((l) => l.label === label) || {}).url });
  const apps = Object.keys(screens);
  if (cmd === 'help' || cmd === '?') (cli.help || []).forEach((l) => say(esc(l)));
  else if (cmd === 'open') appId(arg) ? openFromCli(appId(arg)) : say(esc(cli.openUsage));
  else if (apps.includes(cmd) || alias[cmd]) openFromCli(appId(cmd));
  else if (cmd === 'home') reveal(() => { if (sheetOpen()) closeSheet(true); closeApp(); });
  else if (cmd === 'lock') doLock();
  else if (cmd === 'reload') hotReload();
  else if (cmd === 'clear') logEl.innerHTML = '';
  else if (cmd === 'theme') (arg === 'dark' || arg === 'light') ? setTheme(arg) : say(esc(cli.themeUsage));
  else if (cmd === 'lang') (arg === 'tr' || arg === 'en') ? (arg === lang ? say('ok') : (location.href = arg === 'tr' ? '/' : '/en/')) : say(esc(cli.langUsage));
  else if (cmd === 'whoami') say(esc(cli.whoami));
  else if (cmd === 'email') say(esc(stage.dataset.hireEmail));
  else if (cmd === 'github') openFromCli('projects');
  else if (cmd === 'linkedin') reveal(() => browse(link('LinkedIn').href));
  else if (cmd === 'medium') openFromCli('writing');
  else if (cmd === 'sudo') { say(esc(cli.hire)); openFromCli('contact'); }
  else say(esc((cli.notFound || '').replace('{cmd}', cmd)));
  logEl.scrollTop = logEl.scrollHeight;
}
$('cli').addEventListener('submit', (e) => {
  e.preventDefault();
  ide.pane('con');
  const raw = cliIn.value.trim();
  cliIn.value = '';
  if (!raw) return;
  hist.push(raw);
  hi = hist.length;
  say(`<i>$</i> ${esc(raw)}`, 'cmd');
  run(raw);
});
cliIn.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowUp' && hist.length) { hi = Math.max(0, hi - 1); cliIn.value = hist[hi]; e.preventDefault(); }
  if (e.key === 'ArrowDown' && hist.length) { hi = Math.min(hist.length, hi + 1); cliIn.value = hist[hi] || ''; e.preventDefault(); }
});

// fit + tilt
function fit() {
  if (mobile()) { phone.style.removeProperty('--s'); return; }
  if (matchMedia('(min-width:1260px)').matches) { phone.style.setProperty('--s', '0.88'); return; }
  phone.style.setProperty('--s', Math.min(1.12, Math.max(0.5, (innerHeight - 68 - 96) / 760)).toFixed(3));
}
fit();
addEventListener('resize', fit);
if (!reduce && matchMedia('(hover: hover)').matches) {
  stage.addEventListener('mousemove', (e) => {
    if (mobile()) return;
    const r = stage.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    phone.style.setProperty('--ry', (x * 9).toFixed(2) + 'deg');
    phone.style.setProperty('--rx', (-y * 6).toFixed(2) + 'deg');
  });
  stage.addEventListener('mouseleave', () => { phone.style.setProperty('--ry', '0deg'); phone.style.setProperty('--rx', '0deg'); });
}

// intro
locked = !root.classList.contains('skiplock');
ide.show(locked ? 'lock' : 'home');
lock.inert = !locked;
home.inert = locked;
if (!locked) lock.classList.add('gone');
logLine(stage.dataset.hello);
logLine(`locale = ${locale.replace('-', '_')}`);
(d.fonts && d.fonts.ready ? d.fonts.ready : Promise.resolve()).then(() =>
  requestAnimationFrame(() => {
    d.body.classList.add('go');
    const h = appId(location.hash.slice(1));
    if (!locked) d.body.classList.add('booted');
    if (h) setTimeout(() => openApp(h, null, true), reduce ? 0 : 1500);
  }),
);

// desk photo: fit the 2000x1333 scene to the viewport; lamp = theme switch; phone = prop that opens
(() => {
  const ph = $('ph');
  if (!ph) return;
  const mq = matchMedia('(min-width:1260px)');
  const rig = $('rig'), scrim = $('pscrim'), phs = $('phs');
  const PX = 1563, PY = 870; // phone prop centre in scene space
  let open = false;
  let view = null, cur = 0, tgt = 0;
  function apply() {
    if (!view) return;
    const { k, visH, lo, hi, vw } = view;
    const top = visH >= 1333 ? (1333 - visH) / 2 : lo + (hi - lo) * cur;
    ph.style.setProperty('--px', `${((vw - 2000 * k) / 2).toFixed(1)}px`);
    ph.style.setProperty('--py', `${(-top * k).toFixed(1)}px`);
    const cx = 1000, cy = top + visH / 2;
    ph.style.setProperty('--rx', `${(cx - 180).toFixed(1)}px`);
    ph.style.setProperty('--ry', `${(cy - 370).toFixed(1)}px`);
    ph.style.setProperty('--cx', `${(PX - cx).toFixed(1)}px`);
    ph.style.setProperty('--cy', `${(PY - cy).toFixed(1)}px`);
  }
  function fit() {
    if (!mq.matches) { ph.style.removeProperty('--pk'); view = null; return; }
    const vw = innerWidth, vh = innerHeight;
    // always cover the window; the mouse moves the view up and down over the cropped part
    const k = Math.min(Math.max(vw / 2000, vh / 1333), vw / 1900, vh / 850);
    const visH = vh / k;
    view = { k, visH, vw, lo: Math.max(0, Math.min(100, 1333 - visH)), hi: Math.max(0, 1333 - visH) };
    ph.style.setProperty('--pk', k.toFixed(4));
    ph.style.setProperty('--sc', Math.min(1.35, (visH * 0.9) / (740 * 0.88)).toFixed(3));
    apply();
  }
  let panRaf = 0;
  const panStep = () => {
    panRaf = 0;
    if (!view) return;
    cur = reduce ? tgt : cur + (tgt - cur) * 0.09;
    if (Math.abs(tgt - cur) < 0.002) cur = tgt; else panRaf = requestAnimationFrame(panStep);
    ph.classList.add('panning');
    apply();
    if (!panRaf) requestAnimationFrame(() => ph.classList.remove('panning'));
  };
  addEventListener('pointermove', (e) => {
    if (!view || e.pointerType === 'touch' || ph.classList.contains('po') || !$('nbo').hidden) return;
    tgt = Math.min(1, Math.max(0, (e.clientY / innerHeight - 0.12) / 0.76));
    if (!panRaf) panRaf = requestAnimationFrame(panStep);
  }, { passive: true });
  fit();
  addEventListener('resize', fit);

  // phone prop
  // the phone is only a closed desk prop on the wide stage; below that it is the whole screen
  const syncInert = () => { if (!mq.matches || open) rig.removeAttribute('inert'); else rig.setAttribute('inert', ''); };
  syncInert();
  mq.addEventListener('change', () => { syncInert(); fit(); });
  const close = d.createElement('button');
  close.type = 'button'; close.className = 'pclose'; close.textContent = '×'; close.setAttribute('aria-label', CTX.site.bw.nbx || 'Close');
  rig.appendChild(close);
  const setPhone = (on) => {
    if (open === on) return;
    open = on;
    ph.classList.toggle('po', on);
    if (on) {
      rig.removeAttribute('inert');
      if (locked) unlock(true);
      beep(520, 0.05, 'triangle', 0.04);
      setTimeout(() => close.focus({ preventScroll: true }), reduce ? 0 : 500);
    } else {
      syncInert();
      doLock();
      beep(300, 0.05, 'triangle', 0.04);
      phs.focus({ preventScroll: true });
    }
  };
  phs.addEventListener('click', () => setPhone(true));
  scrim.addEventListener('click', () => setPhone(false));
  close.addEventListener('click', () => setPhone(false));

  // notebook (fixed doodles, no drawing)
  const nbo = $('nbo');
  const shut = () => {
    aim();
    if (reduce) { nbo.hidden = true; return; }
    nbo.classList.add('out');
    beep(300, 0.05, 'triangle', 0.04);
    setTimeout(() => { nbo.hidden = true; nbo.classList.remove('out'); }, 300);
  };
  const nbClose = () => { shut(); $('nb').focus({ preventScroll: true }); };
  const nbd = nbo.querySelector('.nbd');
  nbo.querySelectorAll('.nbg').forEach((b) => b.addEventListener('click', () => {
    const on = nbd.classList.toggle('c' + b.dataset.g);
    b.setAttribute('aria-pressed', String(on));
    beep(on ? 880 : 330, 0.07, 'sine', 0.04);
  }));
  $('nbh-rk').addEventListener('click', () => {
    if (nbd.classList.contains('go')) return;
    nbd.classList.add('go');
    [330, 440, 587, 784, 988].forEach((f, i) => setTimeout(() => beep(f, 0.07, 'triangle', 0.03), i * 90));
    setTimeout(() => nbd.classList.remove('go'), 2600);
  });
  const aim = () => {
    // grow out of (and shrink back into) the notebook on the desk
    const r = $('nb').getBoundingClientRect(), p = nbo.querySelector('.nbp');
    p.style.setProperty('--fx', `${(r.left + r.width / 2 - innerWidth / 2).toFixed(0)}px`);
    p.style.setProperty('--fy', `${(r.top + r.height / 2 - innerHeight / 2).toFixed(0)}px`);
  };
  $('nb').addEventListener('click', () => {
    aim();
    nbd.classList.remove('go');
    nbo.hidden = false;
    beep(520, 0.05, 'triangle', 0.04);
    $('nbx').focus({ preventScroll: true });
  });
  $('nbx').addEventListener('click', nbClose);
  nbo.addEventListener('click', (e) => { if (e.target === nbo) nbClose(); });
  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!term.hidden) { e.stopPropagation(); closeTerm(); }
    else if (!nbo.hidden) { e.stopPropagation(); nbClose(); }
    else if (open) { e.stopPropagation(); setPhone(false); }
  }, true);

  // keyboard = little terminal on the monitor
  const term = $('term'), tout = $('tm-out'), tin = $('tm-i');
  const TB = CTX.site.bw, T = TB.term;
  const tsay = (html, cls) => { const r = d.createElement('div'); if (cls) r.className = cls; r.innerHTML = html; tout.appendChild(r); tout.scrollTop = tout.scrollHeight; };
  const openTerm = () => {
    term.hidden = false;
    if (!tout.children.length) tsay(esc(T.hi), 'm');
    beep(620, 0.05, 'square', 0.03);
    setTimeout(() => tin.focus({ preventScroll: true }), 30);
  };
  const closeTerm = () => { term.hidden = true; $('kb').focus({ preventScroll: true }); beep(300, 0.05, 'triangle', 0.04); };
  const SEC = { about: 'about', hakkimda: 'about', hakkında: 'about', experience: 'experience', deneyim: 'experience', projects: 'projects', projeler: 'projects', writing: 'writing', yazilar: 'writing', yazılar: 'writing', contact: 'contact', iletisim: 'contact', iletişim: 'contact' };
  const trun = (raw) => {
    const [c0, a0] = raw.trim().split(/\s+/), cmd = (c0 || '').toLowerCase(), arg = (a0 || '').toLowerCase();
    const links = JSON.parse($('stage').dataset.links || '[]');
    const ext = (label) => { const l = links.find((x) => x.label === label); if (l) { tsay(esc(T.open.replace('{x}', label)), 'm'); window.open(l.url, '_blank', 'noopener'); } };
    if (cmd === 'help' || cmd === '?') T.help.forEach((l) => tsay(esc(l), 'm'));
    else if (SEC[cmd]) {
      const id = SEC[cmd];
      tsay(esc(T.go.replace('{x}', T.lines[id])), 'm');
      if (id === 'writing') (CTX.posts || []).slice(0, 5).forEach((x) => tsay('· ' + esc(x.title), 'm'));
      if (id === 'contact') tsay(esc($('stage').dataset.hireEmail || ''), 'm');
      ide.go(id);
      setTimeout(closeTerm, reduce ? 0 : 900);
    }
    else if (cmd === 'github') ext('GitHub');
    else if (cmd === 'linkedin') ext('LinkedIn');
    else if (cmd === 'medium') ext('Medium');
    else if (cmd === 'whoami') tsay(esc(T.whoami));
    else if (cmd === 'clear') tout.innerHTML = '';
    else if (cmd === 'theme' || cmd === 'tema') (arg === 'dark' || arg === 'light') ? setTheme(arg) : tsay(esc(T.themeU), 'e');
    else if (cmd === 'sudo') { tsay(esc(T.sudo), 'm'); ide.go('contact'); setTimeout(closeTerm, reduce ? 0 : 900); }
    else if (cmd === 'exit' || cmd === 'quit') { tsay(esc(T.bye), 'm'); setTimeout(closeTerm, reduce ? 0 : 400); }
    else tsay(esc(T.nf.replace('{cmd}', cmd)), 'e');
  };
  $('tm-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = tin.value.trim(); tin.value = '';
    if (!raw) return;
    tsay('<i>$</i>' + esc(raw), 'c');
    trun(raw);
  });
  tin.addEventListener('keydown', () => beep(780 + Math.random() * 260, 0.018, 'square', 0.012));
  $('kb').addEventListener('click', openTerm);
  $('tm-x').addEventListener('click', closeTerm);

  // mouse = guided tour of the site (a cursor clicks the next menu item)
  const vcur = $('vcur'), siteEl = $('site');
  let tour = 0, tourT = 0;
  $('ms').addEventListener('click', () => {
    const links = [...siteEl.querySelectorAll('.st-nav a[data-s]')];
    if (!links.length) return;
    const a = links[tour++ % links.length];
    const pr = ph.getBoundingClientRect(), k = pr.width / 2000, r = a.getBoundingClientRect();
    const x = (r.left + r.width * 0.55 - pr.left) / k, y = (r.top + r.height * 0.6 - pr.top) / k;
    vcur.classList.add('on');
    vcur.style.transform = `translate(${x.toFixed(0)}px,${y.toFixed(0)}px)`;
    beep(520, 0.03, 'square', 0.02);
    clearTimeout(tourT);
    setTimeout(() => {
      const rip = d.createElement('i'); rip.className = 'vrip'; rip.style.left = x.toFixed(0) + 'px'; rip.style.top = y.toFixed(0) + 'px';
      ph.appendChild(rip); setTimeout(() => rip.remove(), 700);
      beep(300, 0.04, 'square', 0.03);
      a.click();
    }, reduce ? 0 : 800);
    tourT = setTimeout(() => vcur.classList.remove('on'), reduce ? 400 : 2600);
  });

  // lamp = theme switch
  const flash = $('flash');
  $('lamp').addEventListener('click', () => {
    setTheme(root.dataset.theme === 'light' ? 'dark' : 'light');
    if (reduce) return;
    flash.className = 'flash';
    void flash.offsetWidth;
    flash.className = 'flash ' + (root.dataset.theme === 'light' ? 'off' : 'on');
    beep(root.dataset.theme === 'light' ? 380 : 620, 0.06, 'square', 0.04);
    setTimeout(() => beep(root.dataset.theme === 'light' ? 250 : 880, 0.05, 'square', 0.035), 70);
  });

  // little figure: sparkles
  $('fig').addEventListener('click', (e) => {
    [660, 784, 988, 1318].forEach((f, i) => setTimeout(() => beep(f, 0.08, 'sine', 0.03), i * 70));
    if (reduce) return;
    const r = ph.getBoundingClientRect(), k = r.width / 2000, x = (e.clientX - r.left) / k, y = (e.clientY - r.top) / k;
    for (let i = 0; i < 12; i++) {
      const s = d.createElement('i'); s.className = 'sp-st';
      const a = (Math.PI * 2 * i) / 12 + Math.random() * 0.4, m = 50 + Math.random() * 60;
      s.style.left = x + 'px'; s.style.top = y + 'px'; s.style.setProperty('--dx', Math.cos(a) * m + 'px'); s.style.setProperty('--dy', Math.sin(a) * m - 30 + 'px');
      ph.appendChild(s); setTimeout(() => s.remove(), 950);
    }
  });

  // opening sequence + gentle mouse pan
  let seen = false;
  try { seen = sessionStorage.getItem('intro') === '1'; sessionStorage.setItem('intro', '1'); } catch (e) {}
  setTimeout(() => ph.classList.remove('pre'), reduce ? 0 : seen ? 150 : 700);
  if (!reduce && matchMedia('(hover:hover) and (pointer:fine)').matches) {
    let raf = 0, tx = 0, ty = 0;
    addEventListener('pointermove', (e) => {
      tx = (e.clientX / innerWidth - 0.5) * -14; ty = 0;
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; ph.style.setProperty('--ox', tx.toFixed(1) + 'px'); ph.style.setProperty('--oy', ty.toFixed(1) + 'px'); });
    }, { passive: true });
  }
})();
