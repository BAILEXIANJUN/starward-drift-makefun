// render.js — draws the sector: starfield, planets with their own faces, the
// station, drifting asteroids, revealed sites, the scan pulse and the ship.
export function drawWorld(ctx, game, cam, w, h, t) {
  ctx.fillStyle = '#05070f';
  ctx.fillRect(0, 0, w, h);
  ctx.save();
  ctx.translate(-cam.x, -cam.y);
  for (const s of game.sector.stars) {
    const a = 0.45 + 0.4 * Math.sin(t * 1.7 + s.tw);
    ctx.fillStyle = `rgba(210,225,255,${a.toFixed(3)})`;
    ctx.fillRect(s.x, s.y, s.r, s.r);
  }
  for (const a of game.sector.asteroids) drawAsteroid(ctx, a, t);
  for (const p of game.sector.planets) drawPlanet(ctx, p, t);
  drawStation(ctx, game.sector.station, t);
  for (const site of game.sector.sites) if (site.revealed && !site.logged) drawSiteMarker(ctx, site, t);
  if (game.scanner.pulse) drawPulse(ctx, game.scanner.pulse);
  drawShip(ctx, game.ship, t);
  ctx.restore();
}

function drawPlanet(ctx, p, t) {
  const g = ctx.createRadialGradient(p.x - p.radius * 0.4, p.y - p.radius * 0.4, p.radius * 0.15, p.x, p.y, p.radius);
  g.addColorStop(0, p.colour); g.addColorStop(1, p.deep);
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2); ctx.fill();
  ctx.save();
  ctx.beginPath(); ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  for (const c of p.craters) { ctx.beginPath(); ctx.arc(p.x + c.dx * p.radius, p.y + c.dy * p.radius, c.r * p.radius, 0, Math.PI * 2); ctx.fill(); }
  if (p.style === 'volcano') {
    ctx.strokeStyle = 'rgba(255,150,60,0.75)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(p.x - p.radius * 0.7, p.y + p.radius * 0.4);
    ctx.quadraticCurveTo(p.x, p.y - p.radius * 0.2, p.x + p.radius * 0.55, p.y + p.radius * 0.55); ctx.stroke();
  }
  if (p.style === 'ice') {
    ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(p.x - p.radius * 0.6, p.y - p.radius * 0.1);
    ctx.lineTo(p.x - p.radius * 0.1, p.y + p.radius * 0.2); ctx.lineTo(p.x + p.radius * 0.5, p.y); ctx.stroke();
  }
  ctx.restore();
  if (p.style === 'ringed') {
    ctx.strokeStyle = 'rgba(230,205,140,0.8)'; ctx.lineWidth = 13;
    ctx.beginPath(); ctx.ellipse(p.x, p.y, p.radius * 1.55, p.radius * 0.42, -0.32, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(230,205,140,0.35)'; ctx.lineWidth = 26;
    ctx.beginPath(); ctx.ellipse(p.x, p.y, p.radius * 1.62, p.radius * 0.46, -0.32, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(235,242,255,0.92)';
  ctx.font = '600 21px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText(p.name, p.x, p.y + p.radius + 34 + (p.style === 'ringed' ? 22 : 0));
}

function drawAsteroid(ctx, a, t) {
  ctx.save(); ctx.translate(a.x, a.y); ctx.rotate(a.spin + t * 0.05);
  ctx.fillStyle = '#5a5148';
  ctx.beginPath();
  for (let i = 0; i < 7; i++) {
    const ang = (i / 7) * Math.PI * 2, r = a.r * (0.75 + ((i * 37) % 10) / 28);
    ctx[i ? 'lineTo' : 'moveTo'](Math.cos(ang) * r, Math.sin(ang) * r);
  }
  ctx.closePath(); ctx.fill(); ctx.restore();
}

function drawStation(ctx, st, t) {
  ctx.save(); ctx.translate(st.x, st.y);
  ctx.strokeStyle = '#9fd8e8'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(0, 0, st.radius, t * 0.25, t * 0.25 + Math.PI * 1.5); ctx.stroke();
  ctx.fillStyle = '#dfeef5'; ctx.beginPath(); ctx.arc(0, 0, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#9fd8e8'; ctx.fillRect(-4, -st.radius - 8, 8, 14);
  ctx.restore();
  ctx.fillStyle = 'rgba(235,242,255,0.92)'; ctx.font = '600 20px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('Verge Station — dock to refuel (F)', st.x, st.y + st.radius + 36);
}

function drawSiteMarker(ctx, site, t) {
  const bob = Math.sin(t * 2.4 + site.id) * 5;
  ctx.save(); ctx.translate(site.x, site.y + bob);
  ctx.strokeStyle = '#ffd75e'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(0, 0, 17 + Math.sin(t * 3 + site.id) * 3, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#ffd75e';
  ctx.beginPath(); ctx.moveTo(0, -11); ctx.lineTo(8, 6); ctx.lineTo(-8, 6); ctx.closePath(); ctx.fill();
  ctx.restore();
}

function drawPulse(ctx, pulse) {
  ctx.strokeStyle = 'rgba(120,230,255,0.85)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(pulse.x, pulse.y, pulse.r, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(120,230,255,0.25)'; ctx.lineWidth = 16;
  ctx.beginPath(); ctx.arc(pulse.x, pulse.y, pulse.r * 0.97, 0, Math.PI * 2); ctx.stroke();
}

function drawShip(ctx, ship, t) {
  ctx.save(); ctx.translate(ship.x, ship.y); ctx.rotate(ship.angle);
  if (ship.thrusting) {
    const flick = 16 + Math.sin(t * 42) * 6;
    const flame = ctx.createLinearGradient(-14, 0, -14 - flick, 0);
    flame.addColorStop(0, 'rgba(255,190,80,0.95)'); flame.addColorStop(1, 'rgba(255,90,30,0)');
    ctx.fillStyle = flame;
    ctx.beginPath(); ctx.moveTo(-13, -6); ctx.lineTo(-14 - flick, 0); ctx.lineTo(-13, 6); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#e8eef7';
  ctx.beginPath(); ctx.moveTo(20, 0); ctx.lineTo(-12, -11); ctx.lineTo(-7, 0); ctx.lineTo(-12, 11); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#57b6e0'; ctx.beginPath(); ctx.arc(6, 0, 4.6, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
