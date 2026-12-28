import { createGame, drawBanners } from './game.js';
import { createMatch } from './match.js';
import { setVolume } from './audio.js';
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

const game = createGame($('app-game'));
const match = createMatch($('app-match'));
game.onEvent((k, sc) => logLine(k === 'start' ? 'game start' : `game over, score = ${sc}`));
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
const screens = { profile: 'ProfileScreen', projects: 'ProjectsScreen', writing: 'ArticlesScreen', contact: 'ContactScreen', games: 'GamesScreen', game: 'GameScreen', match: 'MatchScreen', settings: 'SettingsScreen' };
const alias = { about: 'profile', experience: 'profile', skills: 'profile', community: 'writing', medium: 'writing', github: 'projects', bulmaca: 'match', memory: 'match', arcade: 'games', oyunlar: 'games' };
const appId = (h) => (screens[h] ? h : alias[h] || null);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
function renderTree() {
  if (!$('tree')) return;
  let lines;
  if (locked) {
    lines = ['Scaffold', '├ *LockScreen', '│ ├ ClockWidget', '│ └ NotificationCard', '└ HomeIndicator'];
  } else if (!current) {
    lines = ['Scaffold', '├ HomeScreen', '│ ├ *AtAGlance', '│ ├ *NowWidget', '│ ├ AppGrid', '│ │ └ AppIcon ×8', '│ └ Dock(4)', '└ HomeIndicator'];
  } else {
    lines = ['Navigator', '├ HomeScreen', `└ *${screens[current]}`, `   ├ AppBar(title: "${names[current]}")`, '   └ ListView'];
  }
  if (typeof ccOpen === 'function' && ccOpen()) lines.push('   └ *ControlCenter');
  if (sheetOpen()) lines.push('   └ *WebSheet(host: ' + ($('shost').textContent || '') + ')');
  $('tree').innerHTML = lines.map((l) => (l[0] === '*' || l.includes('└ *') || l.includes('├ *') ? `<span class="hl">${esc(l.replace('*', ''))}</span>` : esc(l))).join('\n');
}
const logEl = $('log');
function logLine(msg) {
  const t = new Date().toTimeString().slice(0, 8);
  const row = d.createElement('div');
  row.innerHTML = `<span class="t">${t}</span> <b>flutter:</b> ${esc(msg)}`;
  logEl.appendChild(row);
  while (logEl.children.length > 8) logEl.removeChild(logEl.firstChild);
}

// context panel: shows details the phone does not
const CTX = JSON.parse(($('ctx-data') || { textContent: '{}' }).textContent);
const ctxTitle = $('ctx-title');
const ctxBody = $('ctx-body');
const fdate = (iso, opts) => (iso ? new Intl.DateTimeFormat(CTX.locale, opts).format(new Date(iso)) : '');
const kv = (rows) => `<dl class="kv">${rows.map((r) => `<dt>${esc(r[0])}</dt><dd>${r[1]}</dd>`).join('')}</dl>`;
function ctxHow() {
  ctxTitle.textContent = CTX.how.title;
  ctxBody.innerHTML = kv(CTX.how.rows.map((r) => [r[0], esc(r[1])]));
}
function ctxGh(name) {
  const g = CTX.gh;
  ctxTitle.textContent = g.title;
  const r = (CTX.repos || []).find((x) => x.name === name);
  if (r) {
    ctxBody.innerHTML = `<b class="cn">${esc(r.name)}</b><p class="cd">${esc(r.desc || '')}</p>` + kv([[g.lang, esc(r.lang || '—')], [g.stars, String(r.stars)], [g.updated, esc(fdate(r.pushed, { day: 'numeric', month: 'long', year: 'numeric' }))]]) + `<a class="pchip cmd" href="${esc(r.url)}" target="_blank" rel="noopener">${esc(g.open)}</a>`;
    return;
  }
  const by = {};
  (CTX.repos || []).forEach((x) => { const k = x.lang || '—'; by[k] = (by[k] || 0) + 1; });
  const list = Object.entries(by).sort((a, b) => b[1] - a[1]);
  const mx = list.length ? list[0][1] : 1;
  ctxBody.innerHTML = `<p class="cd">${esc(g.count.replace('{n}', (CTX.repos || []).length))}</p><h5>${esc(g.langs)}</h5>` +
    list.map(([k, n]) => `<div class="bar"><span><i class="dot l-${esc(k.toLowerCase())}"></i>${esc(k)}</span><u style="--w:${(n / mx) * 100}%"></u><em>${n}</em></div>`).join('') + `<p class="cd mute">${esc(g.pick)}</p>`;
}
function ctxMd(id) {
  const m = CTX.md;
  ctxTitle.textContent = m.title;
  const p = (CTX.posts || []).find((x) => x.id === id);
  if (p) {
    ctxBody.innerHTML = `<b class="cn">${esc(p.title)}</b>` + kv([[m.date, esc(fdate(p.date, { day: 'numeric', month: 'long', year: 'numeric' }))], [m.read, `${p.min} ${esc(m.min)}`]]) +
      (p.cats && p.cats.length ? `<h5>${esc(m.topics)}</h5><div class="pchips">${p.cats.map((c) => `<span class="pchip">${esc(c)}</span>`).join('')}</div>` : '') +
      `<a class="pchip cmd" href="${esc(p.url)}" target="_blank" rel="noopener">${esc(m.open)}</a>`;
    return;
  }
  const by = {};
  (CTX.posts || []).forEach((x) => (x.cats || []).forEach((k) => { by[k] = (by[k] || 0) + 1; }));
  const tags = Object.entries(by).sort((a, b) => b[1] - a[1]).slice(0, 14);
  ctxBody.innerHTML = `<p class="cd">${esc(m.count.replace('{n}', (CTX.posts || []).length))}</p>` +
    (tags.length ? `<h5>${esc(m.tags)}</h5><div class="pchips">${tags.map(([k, n]) => `<span class="pchip">${esc(k)} · ${n}</span>`).join('')}</div>` : '') + `<p class="cd mute">${esc(m.pick)}</p>`;
}
function ctxGame() {
  ctxTitle.textContent = CTX.game.title;
  let v = 0;
  try { v = Number(localStorage.getItem('bugbest') || 0); } catch (e) {}
  ctxBody.innerHTML = kv(CTX.game.rows.map((r) => [r[0], esc(r[1])]).concat(v > 0 ? [[CTX.game.best, String(v)]] : []));
}
function ctxFor(id) {
  if (!ctxBody) return;
  if (id === 'projects') ctxGh();
  else if (id === 'writing') ctxMd();
  else if (id === 'games' || id === 'game' || id === 'match') ctxGame();
  else ctxHow();
}
d.addEventListener('pointerover', (e) => {
  if (!ctxBody) return;
  const r = e.target.closest && e.target.closest('#app-projects [data-repo]');
  if (r) { ctxGh(r.dataset.repo); return; }
  const a = e.target.closest && e.target.closest('#app-writing [data-pid]');
  if (a) ctxMd(a.dataset.pid);
});
d.addEventListener('focusin', (e) => {
  if (!ctxBody) return;
  const r = e.target.closest && e.target.closest('#app-projects [data-repo]');
  if (r) { ctxGh(r.dataset.repo); return; }
  const a = e.target.closest && e.target.closest('#app-writing [data-pid]');
  if (a) ctxMd(a.dataset.pid);
});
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
  if (id === 'game') { game.open(); phone.classList.add('land'); }
  if (id === 'match') { match.open(); phone.classList.add('land'); }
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
  renderTree();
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
  if (was === 'game') { game.close(); phone.classList.remove('land'); gwBest(); }
  if (was === 'match') { match.close(); phone.classList.remove('land'); }
  if (was === 'games') lcBest();
  current = null;
  if (!silent) ctxFor(null);
  if (!silent) {
    logLine(`pop /${was}`);
    renderTree();
    const btn = home.querySelector(`[data-open="${was}"]`);
    if (btn) setTimeout(() => btn.focus({ preventScroll: true }), 300);
  }
  if (!popped) {
    if (history.state && history.state.app) history.back();
    else if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  }
}
function goHome() {
  fromLauncher = false;
  if (sheetOpen()) { closeSheet(); return; }
  if (current) closeApp();
}
d.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => openApp(b.dataset.open, b)));
let fromLauncher = false;
function backFromGame() {
  if (fromLauncher) {
    fromLauncher = false;
    closeApp(true, true);
    openApp('games', null, true);
    history.replaceState({ app: 'games' }, '', '#games');
  } else goHome();
}
d.querySelectorAll('.appscr .back').forEach((b) => b.addEventListener('click', b.closest('#app-game, #app-match') ? backFromGame : goHome));
drawBanners();
function lcBest() {
  let v = 0;
  try { v = Number(localStorage.getItem('bugbest') || 0); } catch (e) {}
  const el = $('lc-best'); const w = $('app-games');
  el.textContent = v > 0 ? `${w.dataset.best} ${v}` : w.dataset.none;
}
lcBest();
d.querySelectorAll('[data-launch]').forEach((b) => b.addEventListener('click', () => { openApp(b.dataset.launch, b); fromLauncher = true; }));
d.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => {
  openFromCli(b.dataset.go);
  const t = b.dataset.tab;
  if (t !== undefined) setTimeout(() => $('tab-' + t).click(), locked ? 1500 : 800);
}));
d.querySelectorAll('[data-run]').forEach((b) => b.addEventListener('click', () => { say(`<i>$</i> ${esc(b.dataset.run)}`, 'cmd'); run(b.dataset.run); }));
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
    renderTree();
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
  renderTree();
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
  if (!silent) { logLine('pop /web'); renderTree(); }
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
  lock.classList.add('gone');
  lock.inert = true;
  home.inert = false;
  try { sessionStorage.setItem('unlocked', '1'); } catch (e) {}
  d.body.classList.remove('booted');
  void d.body.offsetWidth;
  d.body.classList.add('booted');
  if (!silent) logLine('unlock');
  renderTree();
}
function doLock() {
  if (locked) return;
  if (sheetOpen()) closeSheet(true);
  closeApp(false, true);
  locked = true;
  root.classList.remove('skiplock');
  lock.classList.remove('gone');
  lock.inert = false;
  home.inert = true;
  logLine('screen = lock');
  renderTree();
}
$('unlock').addEventListener('click', () => unlock());
$('c-lock').addEventListener('click', doLock);
let ly = null;
lock.addEventListener('pointerdown', (e) => { ly = e.clientY; });
lock.addEventListener('pointerup', (e) => { if (ly !== null && ly - e.clientY > 40) unlock(); ly = null; });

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

// game widget shows the saved best score
function gwBest() {
  const el = $('gw-best');
  const w = el.closest('.gw');
  let v = 0;
  try { v = Number(localStorage.getItem('bugbest') || 0); } catch (e) {}
  el.textContent = v > 0 ? `${w.dataset.best} ${v}` : w.dataset.none;
}
gwBest();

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

// HUD telemetry (real values from the browser)
(() => {
  const st = d.querySelector('.stat');
  if (!st || !matchMedia('(min-width:1260px)').matches) return;
  const t0 = performance.now();
  const hist = [];
  let frames = 0;
  let mark = t0;
  const set = (id, v) => { const el = $(id); if (el.textContent !== v) el.textContent = v; };
  const scr = () => (current ? names[current] : st.dataset.home);
  function slow() {
    const sec = Math.floor((performance.now() - t0) / 1000);
    set('st-up', `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`);
    set('st-vp', `${innerWidth}×${innerHeight}`);
    set('st-loc', (root.lang || 'tr') === 'tr' ? 'tr_TR' : 'en_US');
    set('st-theme', root.dataset.theme === 'light' ? st.dataset.light : st.dataset.dark);
    set('st-net', online ? st.dataset.on : st.dataset.off);
    set('st-scr', scr());
  }
  function tick(now) {
    frames++;
    if (now - mark >= 500) {
      const fps = Math.round((frames * 1000) / (now - mark));
      frames = 0; mark = now;
      hist.push(fps); if (hist.length > 40) hist.shift();
      set('st-fps', String(fps));
      const mx = Math.max(60, ...hist);
      $('st-graph').setAttribute('points', hist.map((v, i) => `${(i / 39) * 120},${(24 - (v / mx) * 22).toFixed(1)}`).join(' '));
    }
    requestAnimationFrame(tick);
  }
  slow();
  setInterval(slow, 1000);
  requestAnimationFrame(tick);
})();

// code panel
const CODE = `// main.dart
class SenaApp extends StatelessWidget {
  const SenaApp({super.key});

  @override
  Widget build(BuildContext context) {
    return Portfolio(
      name: 'Sena Çelik',
      role: 'Flutter Developer',
      city: 'Ankara',
      stack: ['Flutter', 'Dart', 'BLoC'],
      theme: ThemeMode.system,
    );
  }
}`;
const codeEl = $('code');
function hl(src) {
  return src.replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/(\/\/.*)|('[^']*')|(\b(?:class|extends|const|return|super|true|false|void)\b)|(@override)|(\b[A-Z]\w*\b)/g,
      (m, c, st, k, a, t) => `<span class="${c ? 'c' : st ? 's' : k || a ? 'k' : 't'}">${m}</span>`);
}
let typeTimer = 0;
function typeCode() {
  if (!codeEl) return;
  clearInterval(typeTimer);
  if (reduce) { codeEl.innerHTML = hl(CODE); return; }
  let n = 0;
  codeEl.innerHTML = '<span class="cur"></span>';
  typeTimer = setInterval(() => {
    n += 2;
    codeEl.innerHTML = hl(CODE.slice(0, n)) + '<span class="cur"></span>';
    if (n >= CODE.length) { clearInterval(typeTimer); codeEl.innerHTML = hl(CODE) + '<span class="cur"></span>'; }
  }, 28);
}
setTimeout(typeCode, 1400);

// hot reload
function boot() {
  d.body.classList.remove('booted');
  void d.body.offsetWidth;
  d.body.classList.add('booted');
}
$('c-reload').addEventListener('click', () => {
  const toast = $('toast');
  toast.textContent = phone.dataset.toastReload;
  toast.classList.add('show');
  logLine('hot reload');
  typeCode();
  if (sheetOpen()) closeSheet(true);
  closeApp(false, true);
  renderTree();
  boot();
  setTimeout(() => { toast.textContent = phone.dataset.toastDone; logLine('ok'); }, 900);
  setTimeout(() => toast.classList.remove('show'), 2000);
});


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
  else if (cmd === 'reload') $('c-reload').click();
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
lock.inert = !locked;
home.inert = locked;
if (!locked) lock.classList.add('gone');
renderTree();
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

// wand sparks around the phone
if (!reduce && matchMedia('(hover: hover)').matches) {
  const cv = $('spark');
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
  const loop = (t) => {
    const dt = Math.min(0.05, (t - last) / 1000);
    last = t;
    cx.clearRect(0, 0, innerWidth, innerHeight);
    P = P.filter((p) => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 30 * dt; p.l -= dt * 1.4; return p.l > 0; });
    P.forEach((p) => { cx.globalAlpha = Math.max(0, p.l); cx.fillStyle = p.w ? '#F2F2EE' : '#D6F54A'; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.3); cx.fill(); });
    if (P.length) requestAnimationFrame(loop); else { run = false; cx.clearRect(0, 0, innerWidth, innerHeight); }
  };
  addEventListener('mousemove', (e) => {
    if (mobile() || e.target.closest('.phone,.panel,.ctrls,header')) return;
    for (let i = 0; i < 2; i++) P.push({ x: e.clientX + (Math.random() - 0.5) * 8, y: e.clientY + (Math.random() - 0.5) * 8, vx: (Math.random() - 0.5) * 50, vy: -10 - Math.random() * 40, l: 1, r: 1 + Math.random() * 1.8, w: Math.random() < 0.35 });
    if (P.length > 90) P.splice(0, P.length - 90);
    if (!run) { run = true; last = performance.now(); requestAnimationFrame(loop); }
  });
}
