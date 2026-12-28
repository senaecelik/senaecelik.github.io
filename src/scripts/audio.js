let ctx = null;
let vol = 0.7;
let on = true;
export const setVolume = (v) => { vol = v; };
export const setSound = (v) => { on = v; };
export const soundOn = () => on;
export function beep(f, d, type = 'square', g = 0.05, slide = 0) {
  if (!on || vol <= 0) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const v = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, ctx.currentTime);
    if (slide) o.frequency.linearRampToValueAtTime(f + slide, ctx.currentTime + d);
    v.gain.setValueAtTime(g * vol, ctx.currentTime);
    v.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + d);
    o.connect(v).connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + d);
  } catch (e) {}
}
