const W = 150;
const H = 84;
const GROUND = H - 12;
const STEP = 1000 / 60;

const PLAYER = [
  '..XXXX...',
  '.XXXXXX..',
  '.XVVXVV..',
  '.XXXXXX..',
  '..XXXX...',
  '.XXXXXXX.',
  'X.XXXXX.X',
  '..XXXXX..',
];
const LEGS = [
  ['..X...X..', '..X...X..'],
  ['...X.X...', '..XX.XX..'],
];
const BUG = [
  '..X...X..',
  '...XXX...',
  '.XXVXVXX.',
  'XXXXXXXXX',
  '.X.XXX.X.',
  'X..X.X..X',
];

function sprite(ctx, rows, x, y, body, detail) {
  for (let r = 0; r < rows.length; r++) {
    for (let c = 0; c < rows[r].length; c++) {
      const ch = rows[r][c];
      if (ch === '.') continue;
      ctx.fillStyle = ch === 'V' ? detail : body;
      ctx.fillRect(Math.round(x) + c, Math.round(y) + r, 1, 1);
    }
  }
}
function outlined(ctx, rows, x, y, body, detail, edge) {
  for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) sprite(ctx, rows, x + dx, y + dy, edge, edge);
  sprite(ctx, rows, x, y, body, detail);
}

export function createGame(root) {
  const cv = root.querySelector('#g-canvas');
  const ctx = cv.getContext('2d');
  const $ = (id) => root.querySelector(id);
  const scoreEl = $('#g-score');
  const bestEl = $('#g-best');
  const msg = $('#g-msg');
  const title = $('#g-title');
  const sub = $('#g-sub');
  const btn = $('#g-btn');
  const t = root.dataset;

  let best = 0;
  try { best = Number(localStorage.getItem('bugbest') || 0); } catch (e) {}
  bestEl.textContent = best;

  let raf = 0;
  let last = 0;
  let acc = 0;
  let frame = 0;
  let state = 'idle';
  let col = { bg: '#0F1113', ink: '#F2F2EE' };
  let player, obstacles, speed, dist, next, score, scroll;
  const stars = Array.from({ length: 14 }, (_, i) => ({ x: (i * 37) % W, y: 6 + ((i * 53) % 34), s: i % 3 === 0 ? 2 : 1 }));
  let onEvent = () => {};

  function reset() {
    player = { x: 18, y: GROUND - 10, vy: 0, ground: true };
    obstacles = [];
    speed = 1.5;
    dist = 0;
    next = 60;
    score = 0;
    scroll = 0;
    scoreEl.textContent = '0';
  }
  function showMsg(kind) {
    msg.hidden = false;
    if (kind === 'start') {
      title.textContent = t.tTitle;
      sub.textContent = '';
      btn.textContent = t.tStart;
    } else {
      title.textContent = t.tOver;
      sub.textContent = `${t.tScore} ${score} · ${t.tBest} ${best}`;
      btn.textContent = t.tAgain;
    }
  }
  function readColors() {
    const cs = getComputedStyle(root);
    col = { bg: cs.getPropertyValue('--app-bg').trim() || col.bg, ink: cs.getPropertyValue('--app-ink').trim() || col.ink };
  }
  function begin() {
    reset();
    state = 'run';
    msg.hidden = true;
    onEvent('start');
  }
  function jump() {
    if (state !== 'run') { begin(); return; }
    if (player.ground) { player.vy = -6; player.ground = false; }
  }
  function die() {
    state = 'over';
    if (score > best) {
      best = score;
      bestEl.textContent = best;
      try { localStorage.setItem('bugbest', String(best)); } catch (e) {}
    }
    showMsg('over');
    onEvent('over', score);
  }
  function update() {
    frame++;
    scroll = (scroll + (state === 'run' ? speed : 0.5)) % 16;
    if (state !== 'run') return;
    speed = Math.min(3.4, speed + 0.0009);
    dist += speed;
    score = Math.floor(dist / 6);
    if (frame % 6 === 0) scoreEl.textContent = score;
    player.vy += 0.5;
    player.y += player.vy;
    if (player.y >= GROUND - 10) { player.y = GROUND - 10; player.vy = 0; player.ground = true; }
    next -= speed;
    if (next <= 0) {
      const dbl = Math.random() < 0.28;
      obstacles.push({ x: W + 2, n: dbl ? 2 : 1 });
      next = 58 + Math.random() * 52 + speed * 16 + (dbl ? 8 : 0);
    }
    for (const o of obstacles) o.x -= speed;
    obstacles = obstacles.filter((o) => o.x > -24);
    const px = player.x + 1, py = player.y + 1, pw = 7, ph = 9;
    for (const o of obstacles) {
      const ox = o.x + 1, oy = GROUND - 6 + 1, ow = o.n === 2 ? 17 : 8, oh = 5;
      if (px < ox + ow && px + pw > ox && py < oy + oh && py + ph > oy) { die(); break; }
    }
  }
  function draw() {
    ctx.fillStyle = col.bg;
    ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = 0.28;
    ctx.fillStyle = col.ink;
    for (const s of stars) ctx.fillRect(Math.round((s.x - scroll * 0.25 + W * 4) % W), s.y, s.s, 1);
    ctx.globalAlpha = 0.5;
    ctx.fillRect(0, GROUND, W, 1);
    for (let x = -scroll; x < W; x += 16) ctx.fillRect(Math.round(x), GROUND + 3, 6, 1);
    for (let x = -scroll * 1.5 + 8; x < W; x += 23) ctx.fillRect(Math.round(x), GROUND + 7, 3, 1);
    ctx.globalAlpha = 1;
    const run = Math.floor(frame / 6) % 2;
    const legs = player.ground ? LEGS[run] : LEGS[0];
    const rows = PLAYER.concat(legs);
    outlined(ctx, rows, player.x, player.y, '#D6F54A', '#0D0E10', '#0D0E10');
    for (const o of obstacles) for (let i = 0; i < o.n; i++) outlined(ctx, BUG, o.x + i * 9, GROUND - 6, '#FF7A66', '#0D0E10', '#0D0E10');
  }
  function loop(ts) {
    raf = requestAnimationFrame(loop);
    acc += Math.min(100, ts - last);
    last = ts;
    while (acc >= STEP) { update(); acc -= STEP; }
    if (frame % 90 === 0) readColors();
    draw();
  }

  cv.addEventListener('pointerdown', (e) => { e.preventDefault(); jump(); });
  $('#g-jump').addEventListener('click', jump);
  btn.addEventListener('click', jump);
  root.addEventListener('keydown', (e) => {
    if (e.key === ' ' || e.key === 'ArrowUp') { e.preventDefault(); jump(); }
  });

  return {
    onEvent(fn) { onEvent = fn; },
    open() {
      readColors();
      reset();
      state = 'idle';
      showMsg('start');
      acc = 0;
      last = performance.now();
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    },
    close() { cancelAnimationFrame(raf); raf = 0; state = 'idle'; },
    jump,
  };
}
