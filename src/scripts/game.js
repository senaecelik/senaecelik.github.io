import { beep, setSound, soundOn } from './audio.js';
const W = 179;
const H = 84;
const GROUND = H - 13;
const STEP = 1000 / 60;
const PAL = { H: '#7B4B94', S: '#F3CBA6', D: '#14110F', L: '#D6F54A', P: '#3C5A8C', W: '#F2F2EE', R: '#FF7A66', K: '#0D0E10' };

const SENA_HEAD = [
  '...HHHHHH...',
  '..HHHHHHHH..',
  '.HHLHHHHHHH.',
  '.HHSSSSSSHH.',
  '.HHSDSSDSHH.',
  '.HHSSSSSSHH.',
  '.HH.SSSS.HH.',
  '..LLLLLLLL..',
  '.LLLLLLLLLL.',
  'SLLLLLLLLLLS',
  'SLLLLLLLLLLS',
  '.LLLLLLLLLL.',
  '..PPPPPPPP..',
];
const SENA_LEGS = {
  run0: ['..PPP..PPP..', '.WWW....WWW.'],
  run1: ['...PPPPPP...', '...WWWWWW...'],
  air: ['..PPP..PPP..', '..WWW..WWW..'],
};
const BUG = [
  '..K...K..',
  '...KKK...',
  '.RRWRWRR.',
  'RRRRRRRRR',
  '.R.RRR.R.',
  'R..R.R..R',
];

function draw(ctx, rows, x, y) {
  for (let r = 0; r < rows.length; r++) {
    for (let c = 0; c < rows[r].length; c++) {
      const ch = rows[r][c];
      if (ch === '.') continue;
      ctx.fillStyle = PAL[ch];
      ctx.fillRect(Math.round(x) + c, Math.round(y) + r, 1, 1);
    }
  }
}

export function createGame(root) {
  const $ = (s) => root.querySelector(s);
  const cv = $('#g-canvas');
  const ctx = cv.getContext('2d');
  const hero = $('#g-hero');
  const hctx = hero.getContext('2d');
  const scoreEl = $('#g-score');
  const bestEl = $('#g-best');
  const ovStart = $('#g-start');
  const ovPause = $('#g-pausemenu');
  const ovOver = $('#g-over');
  const sub = $('#g-sub');
  const rec = $('#g-rec');
  const sndBtn = $('#g-sound');

  let best = 0;
  try { best = Number(localStorage.getItem('bugbest') || 0); } catch (e) {}
  bestEl.textContent = best;
  let raf = 0;
  let last = 0;
  let acc = 0;
  let frame = 0;
  let state = 'idle';
  let isOpen = false;
  let player, obstacles, dust, speed, dist, next, score, scroll, shake, hills;
  const stars = Array.from({ length: 22 }, (_, i) => ({ x: (i * 41) % W, y: 4 + ((i * 57) % 36), s: i % 4 === 0 ? 2 : 1 }));
  hills = Array.from({ length: 60 }, (_, i) => 10 + Math.round(6 * Math.sin(i * 0.55) + 4 * Math.sin(i * 1.3 + 1)));
  let onEvent = () => {};

  function reset() {
    player = { x: 24, y: GROUND - 15, vy: 0, ground: true };
    obstacles = [];
    dust = [];
    speed = 1.6;
    dist = 0;
    next = 70;
    score = 0;
    scroll = 0;
    shake = 0;
    scoreEl.textContent = '0';
  }
  const show = (el, on) => { el.hidden = !on; };
  function begin() {
    reset();
    state = 'run';
    show(ovStart, false); show(ovPause, false); show(ovOver, false);
    onEvent('start');
  }
  function jump() {
    if (state === 'idle' || state === 'over') return;
    if (state === 'pause') return;
    if (player.ground) {
      player.vy = -6.1;
      player.ground = false;
      beep(420, 0.14, 'square', 0.05, 380);
      for (let i = 0; i < 4; i++) dust.push({ x: player.x + 5 + i, y: GROUND - 1, vx: -0.5 - Math.random() * 0.6, vy: -0.2 - Math.random() * 0.3, t: 14 });
    }
  }
  function pause(on) {
    if (on && state === 'run') { state = 'pause'; show(ovPause, true); }
    else if (!on && state === 'pause') { state = 'run'; show(ovPause, false); last = performance.now(); acc = 0; }
  }
  function die() {
    state = 'over';
    shake = 14;
    beep(180, 0.35, 'sawtooth', 0.07, -140);
    const isRec = score > best;
    if (isRec) {
      best = score;
      bestEl.textContent = best;
      try { localStorage.setItem('bugbest', String(best)); } catch (e) {}
    }
    sub.textContent = `${root.dataset.score || ''}`;
    sub.textContent = `${$('.gscore span').firstChild.textContent.trim()} ${score}`;
    rec.hidden = !isRec || score === 0;
    setTimeout(() => { if (state === 'over') show(ovOver, true); }, 550);
    onEvent('over', score);
  }
  function update() {
    frame++;
    scroll += state === 'run' ? speed : 0.4;
    if (state === 'over') { if (shake > 0) shake--; }
    for (const d of dust) { d.x += d.vx; d.y += d.vy; d.t--; }
    dust = dust.filter((d) => d.t > 0);
    if (state !== 'run') return;
    speed = Math.min(3.6, speed + 0.0009);
    dist += speed;
    const ns = Math.floor(dist / 6);
    if (ns !== score && ns % 50 === 0) beep(880, 0.08, 'square', 0.04);
    score = ns;
    if (frame % 6 === 0) scoreEl.textContent = score;
    const was = player.ground;
    player.vy += 0.5;
    player.y += player.vy;
    if (player.y >= GROUND - 15) {
      player.y = GROUND - 15; player.vy = 0; player.ground = true;
      if (!was) for (let i = 0; i < 4; i++) dust.push({ x: player.x + 4 + i * 2, y: GROUND - 1, vx: (Math.random() - 0.5), vy: -0.2, t: 12 });
    }
    next -= speed;
    if (next <= 0) {
      const dbl = Math.random() < 0.28;
      obstacles.push({ x: W + 2, n: dbl ? 2 : 1 });
      next = 62 + Math.random() * 56 + speed * 18 + (dbl ? 10 : 0);
    }
    for (const o of obstacles) o.x -= speed;
    obstacles = obstacles.filter((o) => o.x > -24);
    const px = player.x + 2, py = player.y + 1, pw = 8, ph = 14;
    for (const o of obstacles) {
      const ox = o.x + 1, oy = GROUND - 6 + 1, ow = o.n === 2 ? 17 : 8, oh = 5;
      if (px < ox + ow && px + pw > ox && py < oy + oh && py + ph > oy) { die(); break; }
    }
  }
  function senaRows() {
    const run = Math.floor(frame / 6) % 2;
    return SENA_HEAD.concat(player.ground ? SENA_LEGS['run' + run] : SENA_LEGS.air);
  }
  function render() {
    ctx.save();
    if (shake > 0) ctx.translate(Math.round((Math.random() - 0.5) * 3), Math.round((Math.random() - 0.5) * 3));
    ctx.fillStyle = '#0D0E10';
    ctx.fillRect(-4, -4, W + 8, H + 8);
    ctx.fillStyle = '#1A1D21';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#F2F2EE'; ctx.globalAlpha = 0.9;
    for (const [dx, dy, w] of [[4, 0, 6], [2, 1, 10], [1, 2, 12], [1, 3, 12], [1, 4, 12], [2, 5, 10], [4, 6, 6]]) ctx.fillRect(138 + dx, 8 + dy, w, 1);
    ctx.fillStyle = '#1A1D21'; ctx.globalAlpha = 1; ctx.fillRect(144, 8, 7, 6);
    ctx.fillStyle = '#F2F2EE'; ctx.globalAlpha = 0.35;
    for (const s of stars) ctx.fillRect(Math.round((s.x - scroll * 0.1 + W * 8) % W), s.y, s.s, 1);
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#24282D';
    const off = Math.floor(scroll * 0.3);
    for (let x = 0; x < W; x++) { const h = hills[(Math.floor((x + off) / 3)) % hills.length]; ctx.fillRect(x, GROUND - h, 1, h); }
    ctx.fillStyle = '#2E3238';
    const off2 = Math.floor(scroll * 0.6);
    for (let x = 0; x < W; x++) { const h = 4 + Math.round(3 * Math.sin((x + off2) * 0.09)); ctx.fillRect(x, GROUND - h, 1, h); }
    ctx.fillStyle = '#0D0E10'; ctx.fillRect(0, GROUND, W, H - GROUND);
    ctx.fillStyle = '#D6F54A'; ctx.fillRect(0, GROUND, W, 1);
    ctx.fillStyle = '#3A4A12';
    for (let x = -(scroll % 16); x < W; x += 16) ctx.fillRect(Math.round(x), GROUND + 3, 7, 1);
    for (let x = -((scroll * 1.5) % 23) + 8; x < W; x += 23) ctx.fillRect(Math.round(x), GROUND + 7, 3, 1);
    ctx.fillStyle = '#F2F2EE';
    for (const d of dust) { ctx.globalAlpha = d.t / 14; ctx.fillRect(Math.round(d.x), Math.round(d.y), 1, 1); }
    ctx.globalAlpha = 1;
    for (const o of obstacles) for (let i = 0; i < o.n; i++) draw(ctx, BUG, o.x + i * 9, GROUND - 6);
    if (state !== 'over' || shake > 6 || frame % 4 < 2) draw(ctx, senaRows(), player.x, player.y);
    ctx.restore();
    if (state === 'idle') {
      hctx.clearRect(0, 0, 12, 15);
      const hy = Math.floor(frame / 20) % 2;
      draw(hctx, SENA_HEAD.concat(SENA_LEGS.run1), 0, hy ? 0 : 0);
    }
  }
  function loop(ts) {
    raf = requestAnimationFrame(loop);
    acc += Math.min(100, ts - last);
    last = ts;
    if (state === 'pause') { render(); return; }
    while (acc >= STEP) { update(); acc -= STEP; }
    render();
  }
  function act() {
    if (state === 'idle') { begin(); return; }
    if (state === 'over') return;
    jump();
  }

  cv.addEventListener('pointerdown', (e) => { e.preventDefault(); act(); });
  $('#g-jump').addEventListener('pointerdown', (e) => { e.preventDefault(); act(); });
  $('#g-play').addEventListener('click', begin);
  $('#g-again').addEventListener('click', begin);
  $('#g-restart').addEventListener('click', begin);
  $('#g-resume').addEventListener('click', () => pause(false));
  $('#g-pausebtn').addEventListener('click', () => pause(state === 'run'));
  sndBtn.addEventListener('click', () => {
    const on = !soundOn();
    setSound(on);
    sndBtn.setAttribute('aria-pressed', String(on));
    sndBtn.classList.toggle('muted', !on);
  });

  const keys = (e) => {
    if (!isOpen || (e.target && /INPUT|TEXTAREA/.test(e.target.tagName) && e.target.type !== 'range')) return;
    if (e.key === ' ' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
      if (state === 'over') begin(); else act();
    } else if (e.key === 'p' || e.key === 'P') pause(state === 'run');
  };
  document.addEventListener('keydown', keys);
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(true); });

  return {
    onEvent(fn) { onEvent = fn; },
    open() {
      isOpen = true;
      reset();
      state = 'idle';
      show(ovStart, true); show(ovPause, false); show(ovOver, false);
      acc = 0; last = performance.now();
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    },
    close() { isOpen = false; cancelAnimationFrame(raf); raf = 0; state = 'idle'; },
  };
}

export function drawBanners() {
  const bug = document.getElementById('l-bug');
  if (bug) {
    const g = bug.getContext('2d');
    g.fillStyle = '#1A1D21'; g.fillRect(0, 0, 72, 30);
    g.fillStyle = '#24282D';
    for (let x = 0; x < 72; x++) g.fillRect(x, 21 - (6 + Math.round(4 * Math.sin(x * 0.2))), 1, 12);
    g.fillStyle = '#0D0E10'; g.fillRect(0, 22, 72, 8);
    g.fillStyle = '#D6F54A'; g.fillRect(0, 22, 72, 1);
    g.fillStyle = '#F2F2EE'; [[6, 4], [20, 8], [34, 3], [50, 7], [64, 4]].forEach(([x, y]) => g.fillRect(x, y, 1, 1));
    draw(g, SENA_HEAD.concat(SENA_LEGS.run1), 10, 22 - 15);
    draw(g, BUG, 46, 22 - 6);
  }
  const m = document.getElementById('l-match');
  if (m) {
    const g = m.getContext('2d');
    g.fillStyle = '#0D0E10'; g.fillRect(0, 0, 72, 30);
    const cells = [[0, 1], [1, 0], [1, 0], [0, 1]];
    for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) {
      const on = cells[c][r];
      g.fillStyle = on ? '#D6F54A' : '#1A1D21';
      g.fillRect(6 + c * 16, 3 + r * 13, 13, 11);
      if (!on) { g.fillStyle = '#F2F2EE55'; g.fillRect(11 + c * 16, 7 + r * 13, 3, 3); g.fillStyle = '#1A1D21'; g.fillRect(12 + c * 16, 8 + r * 13, 1, 1); }
    }
  }
}
