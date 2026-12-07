// scan.js — the survey pulse. A scan costs fuel, expands from the ship, and
// reveals every discovery site it washes over. Data cores widen the pulse.
export function createScanner() {
  return { pulse: null, cooldown: 0 };
}

export function scanRange(ship) { return 430 + ship.cores * 45; }
export const SCAN_FUEL_COST = 6;

export function startScan(scanner, ship) {
  if (scanner.cooldown > 0 || scanner.pulse || ship.fuel < SCAN_FUEL_COST || ship.dead) return false;
  ship.fuel -= SCAN_FUEL_COST;
  scanner.pulse = { x: ship.x, y: ship.y, r: 12, max: scanRange(ship) };
  scanner.cooldown = 1.6;
  return true;
}

export function stepScan(scanner, sites, dt, onReveal) {
  scanner.cooldown = Math.max(0, scanner.cooldown - dt);
  const pulse = scanner.pulse;
  if (!pulse) return;
  pulse.r += 620 * dt;
  for (const site of sites) {
    if (site.revealed) continue;
    const dx = site.x - pulse.x, dy = site.y - pulse.y;
    if (dx * dx + dy * dy <= pulse.r * pulse.r) { site.revealed = true; onReveal(site); }
  }
  if (pulse.r >= pulse.max) scanner.pulse = null;
}
