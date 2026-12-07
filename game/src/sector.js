// sector.js — builds the Kepler Verge: one station, six planets, an asteroid
// belt, and twelve hidden discovery sites placed on or near the planets.
import { makeRandom, rangeRandom } from './random.js';

export const WORLD = { width: 4200, height: 3000 };

const PLANET_DEFS = [
  { name: 'Verdant Hollow', colour: '#3fae6a', deep: '#1d5c38', radius: 120, style: 'grove' },
  { name: 'Cindervault',    colour: '#c65a2e', deep: '#6e2f16', radius: 95,  style: 'volcano' },
  { name: 'The Ringed Aunt',colour: '#c9a44e', deep: '#7a5f22', radius: 140, style: 'ringed' },
  { name: 'Pale Sister',    colour: '#bcd6e8', deep: '#5d84a3', radius: 105, style: 'ice' },
  { name: 'Glasmere',       colour: '#7fd4c9', deep: '#2e7f78', radius: 88,  style: 'glass' },
  { name: 'Umbral Deep',    colour: '#6a5fb0', deep: '#352c66', radius: 110, style: 'dark' },
];

const SITE_PLAN = [
  ['Verdant Hollow', 'grove'], ['Verdant Hollow', 'ruins'],
  ['Cindervault', 'monolith'], ['Cindervault', 'eggs'],
  ['The Ringed Aunt', 'wreck'], ['The Ringed Aunt', 'signal'],
  ['Pale Sister', 'ice'], ['Pale Sister', 'ruins'],
  ['Glasmere', 'garden'], ['Glasmere', 'eggs'],
  ['Umbral Deep', 'signal'], ['Umbral Deep', 'monolith'],
];

export function buildSector(seed) {
  const rng = makeRandom(seed);
  const planets = PLANET_DEFS.map((def, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    return {
      ...def,
      x: 620 + col * 1450 + rangeRandom(rng, -160, 160),
      y: 620 + row * 1650 + rangeRandom(rng, -180, 180),
      craters: Array.from({ length: 7 }, () => ({
        dx: rangeRandom(rng, -0.6, 0.6), dy: rangeRandom(rng, -0.6, 0.6),
        r: rangeRandom(rng, 0.08, 0.22),
      })),
    };
  });
  const byName = new Map(planets.map((p) => [p.name, p]));
  const sites = SITE_PLAN.map(([planetName, kind], i) => {
    const p = byName.get(planetName);
    const angle = rng() * Math.PI * 2;
    const dist = p.radius + rangeRandom(rng, 60, 190);
    return {
      id: i, kind, planetName,
      x: p.x + Math.cos(angle) * dist, y: p.y + Math.sin(angle) * dist,
      revealed: false, logged: false,
    };
  });
  const asteroids = Array.from({ length: 90 }, () => ({
    x: rangeRandom(rng, 100, WORLD.width - 100),
    y: rangeRandom(rng, 100, WORLD.height - 100),
    r: rangeRandom(rng, 5, 18), spin: rangeRandom(rng, 0, Math.PI * 2),
  }));
  const stars = Array.from({ length: 340 }, () => ({
    x: rng() * WORLD.width, y: rng() * WORLD.height,
    r: rangeRandom(rng, 0.6, 2.1), tw: rng() * Math.PI * 2,
  }));
  return {
    planets, sites, asteroids, stars,
    station: { name: 'Verge Station', x: 300, y: WORLD.height - 320, radius: 46 },
  };
}
