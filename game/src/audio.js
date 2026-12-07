// audio.js — tiny WebAudio blips, made in code: no sound files, no network.
let ctx = null;
function tone(freq, dur, type = 'sine', gain = 0.05) {
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(gain, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    o.connect(g).connect(ctx.destination);
    o.start(); o.stop(ctx.currentTime + dur);
  } catch { /* silence is fine */ }
}
export const sfx = {
  scan() { tone(520, 0.35, 'sine', 0.04); setTimeout(() => tone(780, 0.3), 90); },
  found() { tone(660, 0.16, 'triangle', 0.06); setTimeout(() => tone(990, 0.28, 'triangle', 0.06), 110); },
  dock() { tone(392, 0.2, 'sine', 0.05); setTimeout(() => tone(523, 0.3, 'sine', 0.05), 130); },
};
