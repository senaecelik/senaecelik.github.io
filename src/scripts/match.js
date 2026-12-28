import { beep } from './audio.js';

export function createMatch(root) {
  const $ = (s) => root.querySelector(s);
  const grid = $('#m-grid');
  const panel = $('#g-match');
  const cards = JSON.parse(panel.dataset.cards);
  let first = null;
  let lock = false;
  let moves = 0;
  let pairs = 0;
  function start() {
    moves = 0; pairs = 0; first = null; lock = false;
    $('#m-moves').textContent = '0';
    $('#m-pairs').textContent = `0/${cards.length}`;
    const f = $('#m-fact');
    f.textContent = f.dataset.pick;
    const deck = cards.flatMap((c, i) => [i, i]);
    for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
    grid.innerHTML = '';
    deck.forEach((k) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'mc';
      b.dataset.k = k;
      b.setAttribute('aria-label', '?');
      b.innerHTML = '<span>?</span>';
      b.addEventListener('click', () => flip(b));
      grid.appendChild(b);
    });
  }
  function flip(b) {
    if (lock || b.classList.contains('up') || b.classList.contains('done')) return;
    b.classList.add('up');
    b.innerHTML = `<span>${cards[b.dataset.k].label}</span>`;
    b.setAttribute('aria-label', cards[b.dataset.k].label);
    beep(520, 0.06, 'square', 0.04);
    if (!first) { first = b; return; }
    moves++;
    $('#m-moves').textContent = moves;
    const a = first;
    first = null;
    if (a.dataset.k === b.dataset.k) {
      [a, b].forEach((x) => { x.classList.remove('up'); x.classList.add('done'); });
      pairs++;
      $('#m-pairs').textContent = `${pairs}/${cards.length}`;
      $('#m-fact').textContent = cards[b.dataset.k].fact;
      beep(760, 0.16, 'square', 0.05, 240);
      if (pairs === cards.length) {
        setTimeout(() => { $('#m-fact').textContent = `${panel.dataset.done} ${panel.dataset.doneText}`; beep(980, 0.3, 'square', 0.05, 300); }, 1600);
      }
    } else {
      lock = true;
      setTimeout(() => {
        [a, b].forEach((x) => { x.classList.remove('up'); x.innerHTML = '<span>?</span>'; x.setAttribute('aria-label', '?'); });
        lock = false;
      }, 750);
    }
  }
  $('#m-restart').addEventListener('click', start);
  return { open: start, close() { first = null; lock = false; } };
}
