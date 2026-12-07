// random.js — a tiny seeded random generator so every sector is the same on every run.
export function makeRandom(seed) {
  let state = (seed >>> 0) || 1;
  return function next() {
    state ^= state << 13; state >>>= 0;
    state ^= state >> 17;
    state ^= state << 5; state >>>= 0;
    return state / 4294967296;
  };
}
export function pickRandom(rng, list) { return list[Math.floor(rng() * list.length)]; }
export function rangeRandom(rng, lo, hi) { return lo + rng() * (hi - lo); }
