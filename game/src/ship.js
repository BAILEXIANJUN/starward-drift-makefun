// ship.js — the survey ship: thrust, drift and drag, fuel burn, and the
// gentle pull a planet gives a ship that wanders too close.
export function createShip(x, y) {
  return {
    x, y, vx: 0, vy: 0, angle: -Math.PI / 2,
    fuel: 100, maxFuel: 100, hull: 100,
    cores: 0, thrusting: false, dead: false,
  };
}

const THRUST = 340, TURN = 3.4, DRAG = 0.32;

export function stepShip(ship, input, planets, dt) {
  if (ship.dead) return;
  if (input.left) ship.angle -= TURN * dt;
  if (input.right) ship.angle += TURN * dt;
  ship.thrusting = false;
  if (input.thrust && ship.fuel > 0) {
    ship.vx += Math.cos(ship.angle) * THRUST * dt;
    ship.vy += Math.sin(ship.angle) * THRUST * dt;
    ship.fuel = Math.max(0, ship.fuel - 9 * dt);
    ship.thrusting = true;
  }
  if (input.brake) { ship.vx *= Math.pow(0.12, dt); ship.vy *= Math.pow(0.12, dt); }
  for (const p of planets) {
    const dx = p.x - ship.x, dy = p.y - ship.y;
    const d2 = dx * dx + dy * dy, d = Math.sqrt(d2) || 1;
    if (d < p.radius * 3.2) {
      const pull = 26000 / Math.max(d2, 9000);
      ship.vx += (dx / d) * pull * dt * 60 * 0.016;
      ship.vy += (dy / d) * pull * dt * 60 * 0.016;
    }
    if (d < p.radius * 0.92) { // soft landing shelf: push back out, bleed speed
      ship.x = p.x - (dx / d) * p.radius * 0.92;
      ship.y = p.y - (dy / d) * p.radius * 0.92;
      ship.vx *= 0.6; ship.vy *= 0.6;
    }
  }
  const dragK = Math.pow(1 - DRAG, dt);
  ship.vx *= dragK; ship.vy *= dragK;
  ship.x += ship.vx * dt; ship.y += ship.vy * dt;
}
