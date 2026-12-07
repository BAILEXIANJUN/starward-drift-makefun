// main.js — boots Starward Drift, runs the loop, and wires the pieces together:
// fly, scan, close in on what the scan reveals, log it, mind the fuel, dock to
// refuel, and finish the chart. Also stages the ?shot= scenes the screenshots
// are taken from — fixed set-ups of the real game state, rendered by the game.
import { buildSector, WORLD } from './sector.js';
import { createShip, stepShip } from './ship.js';
import { createScanner, startScan, stepScan } from './scan.js';
import { createInput } from './input.js';
import { drawWorld } from './render.js';
import { drawHud } from './hud.js';
import { discoveryLogLine, DISCOVERY_KINDS } from './discoveries.js';
import { sfx } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed') || 7);

const game = {
  sector: buildSector(seed),
  ship: null, scanner: createScanner(),
  log: [], banner: null, bannerUntil: 0,
  mode: 'title', nearSite: null, time: 0,
};
game.ship = createShip(game.sector.station.x + 130, game.sector.station.y - 60);
game.log.push('Verge Station: the chart is blank, captain. Fill it.');

const input = createInput();
addEventListener('pointerdown', () => { if (game.mode === 'title') game.mode = 'play'; });
addEventListener('keydown', () => { if (game.mode === 'title') game.mode = 'play'; });

function logFind(site) {
  site.logged = true;
  const kind = DISCOVERY_KINDS[site.kind];
  if (kind.reward === 'fuel') game.ship.fuel = Math.min(game.ship.maxFuel, game.ship.fuel + kind.amount);
  else game.ship.cores += kind.amount;
  game.log.push(`${site.planetName}: ${discoveryLogLine(site)}`);
  game.banner = { title: `DISCOVERY LOGGED — ${kind.label.toUpperCase()}`, sub: kind.reward === 'fuel' ? `Tanks +${kind.amount} fuel` : `+${kind.amount} data cores — scan range widened` };
  game.bannerUntil = game.time + 3.4;
  sfx.found();
  if (game.sector.sites.every((s) => s.logged)) game.mode = 'complete';
}

function dock() {
  const st = game.sector.station;
  const dx = game.ship.x - st.x, dy = game.ship.y - st.y;
  if (dx * dx + dy * dy < (st.radius + 60) ** 2 && game.ship.fuel < game.ship.maxFuel) {
    game.ship.fuel = game.ship.maxFuel;
    game.log.push('Verge Station: tanks topped up. The Verge provides.');
    game.banner = { title: 'REFUELLED AT VERGE STATION', sub: 'Fuel back to full — plan the next leg' };
    game.bannerUntil = game.time + 2.6;
    sfx.dock();
  }
}

function stageShot(name) {
  // Fixed, honest set-ups: real game objects in real positions, no drawing tricks.
  const ringed = game.sector.planets.find((p) => p.style === 'ringed');
  const ice = game.sector.planets.find((p) => p.style === 'ice');
  const near = (cx, cy) => game.sector.sites
    .map((s) => ({ s, d: (s.x - cx) ** 2 + (s.y - cy) ** 2 }))
    .sort((a, b) => a.d - b.d).slice(0, 3).map(({ s }) => s);
  game.mode = 'play';
  if (name === 'cover') {
    game.ship.x = ringed.x - 330; game.ship.y = ringed.y + 150; game.ship.angle = -0.5;
    game.ship.fuel = 76; game.ship.cores = 5;
    for (const s of near(ringed.x, ringed.y)) s.revealed = true;
    const done = game.sector.sites.filter((s) => s.planetName !== ringed.name).slice(0, 3);
    for (const s of done) { s.logged = true; game.log.push(`${s.planetName}: ${discoveryLogLine(s)}`); }
    game.ship.cores = 5;
  } else if (name === 'scan') {
    game.ship.x = ice.x + 300; game.ship.y = ice.y + 330; game.ship.angle = -2.2; game.ship.fuel = 58;
    game.scanner.pulse = { x: game.ship.x, y: game.ship.y, r: 300, max: 560 };
    for (const s of near(ice.x, ice.y)) s.revealed = true;
    game.log.push('Pale Sister: Ice Comet — Clean water ice. The tanks drink deep.');
  } else if (name === 'find') {
    const site = game.sector.sites.find((s) => s.kind === 'monolith');
    site.revealed = true; site.logged = true;
    const garden = game.sector.sites.find((s) => s.kind === 'garden');
    garden.logged = true;
    game.ship.x = site.x - 120; game.ship.y = site.y + 70; game.ship.angle = -2.4;
    game.ship.fuel = 44; game.ship.cores = 8;
    game.banner = { title: 'DISCOVERY LOGGED — TIDE MONOLITH', sub: '+3 data cores — scan range widened' };
    game.bannerUntil = 1e9;
    game.log.push(`${site.planetName}: ${discoveryLogLine(site)}`);
    game.log.push('Glasmere: Glass Garden — Flowers of spun glass, blooming with no bees.');
  }
}
const shot = params.get('shot');
if (shot) stageShot(shot);

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  const w = canvas.width = innerWidth, h = canvas.height = innerHeight;
  if (game.mode === 'play') {
    game.time += dt;
    stepShip(game.ship, input, game.sector.planets, dt);
    game.ship.x = Math.max(20, Math.min(WORLD.width - 20, game.ship.x));
    game.ship.y = Math.max(20, Math.min(WORLD.height - 20, game.ship.y));
    if (input.scanPressed) { if (startScan(game.scanner, game.ship)) sfx.scan(); }
    stepScan(game.scanner, game.sector.sites, dt, () => {});
    game.nearSite = game.sector.sites.find((s) => s.revealed && !s.logged &&
      (s.x - game.ship.x) ** 2 + (s.y - game.ship.y) ** 2 < 52 ** 2) || null;
    if (input.dockPressed) { if (game.nearSite) logFind(game.nearSite); else dock(); }
    if (game.banner && game.time > game.bannerUntil) game.banner = null;
    if (game.ship.fuel <= 0 && Math.hypot(game.ship.vx, game.ship.vy) < 4) game.ship.dead = true;
  }
  input.scanPressed = false; input.dockPressed = false;
  const cam = {
    x: Math.max(0, Math.min(WORLD.width - w, game.ship.x - w / 2)),
    y: Math.max(0, Math.min(WORLD.height - h, game.ship.y - h / 2)),
  };
  drawWorld(ctx, game, cam, w, h, now / 1000);
  drawHud(ctx, game, w, h);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
