// hud.js — everything the player reads: the top bar (fuel, cores, finds), the
// discovery log down the right side, the sector minimap, and the big banners.
import { WORLD } from './sector.js';

export function drawHud(ctx, game, w, h) {
  const { ship } = game;
  ctx.fillStyle = 'rgba(6,10,22,0.82)';
  ctx.fillRect(0, 0, w, 58);
  ctx.fillStyle = '#eaf2ff'; ctx.font = '700 21px Georgia, serif'; ctx.textAlign = 'left';
  ctx.fillText('STARWARD DRIFT', 18, 37);
  ctx.font = '13px system-ui, sans-serif'; ctx.fillStyle = '#9fb6d8';
  ctx.fillText('Kepler Verge survey', 238, 37);
  // Fuel bar — the resource figure the whole route is planned around.
  ctx.fillStyle = '#23314d'; ctx.fillRect(378, 18, 222, 20);
  const fuelFrac = ship.fuel / ship.maxFuel;
  ctx.fillStyle = fuelFrac > 0.3 ? '#57c98a' : '#e05a4e';
  ctx.fillRect(378, 18, 222 * fuelFrac, 20);
  ctx.fillStyle = '#eaf2ff'; ctx.font = '600 14px system-ui, sans-serif';
  ctx.fillText(`FUEL ${Math.round(ship.fuel)}`, 386, 33);
  ctx.fillStyle = '#ffd75e';
  ctx.fillText(`◆ DATA CORES ${ship.cores}`, 630, 37);
  ctx.fillStyle = '#eaf2ff';
  const found = game.sector.sites.filter((s) => s.logged).length;
  ctx.fillText(`DISCOVERIES ${found} / ${game.sector.sites.length}`, 800, 37);
  ctx.fillStyle = '#9fb6d8'; ctx.font = '13px system-ui, sans-serif'; ctx.textAlign = 'right';
  ctx.fillText('W thrust · A/D turn · S brake · E scan · F log find / dock', w - 16, 37);
  ctx.textAlign = 'left';
  drawLog(ctx, game, w, h);
  drawMinimap(ctx, game, w, h);
  if (game.banner) drawBanner(ctx, game, w, h);
  if (game.mode === 'title') drawTitle(ctx, w, h);
  if (game.mode === 'complete') drawComplete(ctx, game, w, h);
  if (game.nearSite) {
    ctx.fillStyle = 'rgba(6,10,22,0.85)'; ctx.fillRect(w / 2 - 190, h - 64, 380, 40);
    ctx.fillStyle = '#ffd75e'; ctx.font = '600 17px system-ui, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('Press F — log this discovery', w / 2, h - 38); ctx.textAlign = 'left';
  }
}

function drawLog(ctx, game, w, h) {
  const lines = game.log.slice(-7);
  const boxW = 348, boxH = 44 + lines.length * 34;
  const x = w - boxW - 14, y = 70;
  ctx.fillStyle = 'rgba(6,10,22,0.78)'; ctx.fillRect(x, y, boxW, boxH);
  ctx.strokeStyle = 'rgba(120,180,230,0.4)'; ctx.lineWidth = 1; ctx.strokeRect(x, y, boxW, boxH);
  ctx.fillStyle = '#8fd0ff'; ctx.font = '700 14px system-ui, sans-serif';
  ctx.fillText('SURVEY LOG', x + 12, y + 24);
  ctx.font = '13px system-ui, sans-serif';
  lines.forEach((line, i) => {
    ctx.fillStyle = i === lines.length - 1 ? '#ffe9a8' : '#c7d6ee';
    wrapText(ctx, line, x + 12, y + 48 + i * 34, boxW - 24, 15);
  });
}

function drawMinimap(ctx, game, w, h) {
  const mw = 188, mh = 134, x = 14, y = h - mh - 14;
  ctx.fillStyle = 'rgba(6,10,22,0.78)'; ctx.fillRect(x, y, mw, mh);
  ctx.strokeStyle = 'rgba(120,180,230,0.4)'; ctx.strokeRect(x, y, mw, mh);
  const sx = mw / WORLD.width, sy = mh / WORLD.height;
  for (const p of game.sector.planets) {
    ctx.fillStyle = p.colour; ctx.beginPath();
    ctx.arc(x + p.x * sx, y + p.y * sy, 4.5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#9fd8e8'; ctx.fillRect(x + game.sector.station.x * sx - 3, y + game.sector.station.y * sy - 3, 6, 6);
  for (const s of game.sector.sites) if (s.revealed && !s.logged) {
    ctx.fillStyle = '#ffd75e'; ctx.fillRect(x + s.x * sx - 2, y + s.y * sy - 2, 4, 4);
  }
  ctx.fillStyle = '#ffffff'; ctx.beginPath();
  ctx.arc(x + game.ship.x * sx, y + game.ship.y * sy, 3.4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#9fb6d8'; ctx.font = '11px system-ui, sans-serif';
  ctx.fillText('SECTOR MAP', x + 8, y + 14);
}

function drawBanner(ctx, game, w, h) {
  const bx = w / 2 - 430, bw = 600;
  ctx.fillStyle = 'rgba(6,10,22,0.88)'; ctx.fillRect(bx, 84, bw, 74);
  ctx.strokeStyle = '#ffd75e'; ctx.lineWidth = 2; ctx.strokeRect(bx, 84, bw, 74);
  ctx.fillStyle = '#ffd75e'; ctx.font = '700 23px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText(game.banner.title, bx + bw / 2, 118);
  ctx.fillStyle = '#eaf2ff'; ctx.font = '15px system-ui, sans-serif';
  ctx.fillText(game.banner.sub, bx + bw / 2, 144); ctx.textAlign = 'left';
}

function drawTitle(ctx, w, h) {
  ctx.fillStyle = 'rgba(4,6,16,0.55)'; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#eaf2ff'; ctx.font = '700 54px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('STARWARD DRIFT', w / 2, h / 2 - 60);
  ctx.font = '19px system-ui, sans-serif'; ctx.fillStyle = '#b9cdea';
  ctx.fillText('Chart the Kepler Verge: scan six strange worlds, log twelve discoveries,', w / 2, h / 2 - 18);
  ctx.fillText('and never let the fuel gauge write your route for you.', w / 2, h / 2 + 10);
  ctx.fillStyle = '#ffd75e'; ctx.font = '600 17px system-ui, sans-serif';
  ctx.fillText('Click or press any key to launch', w / 2, h / 2 + 58);
  ctx.textAlign = 'left';
}

function drawComplete(ctx, game, w, h) {
  ctx.fillStyle = 'rgba(4,6,16,0.62)'; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#ffd75e'; ctx.font = '700 42px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('THE VERGE IS CHARTED', w / 2, h / 2 - 20);
  ctx.fillStyle = '#eaf2ff'; ctx.font = '18px system-ui, sans-serif';
  ctx.fillText(`All ${game.sector.sites.length} discoveries logged · ${game.ship.cores} data cores banked`, w / 2, h / 2 + 22);
  ctx.textAlign = 'left';
}

function wrapText(ctx, text, x, y, maxW, lineH) {
  const words = text.split(' '); let line = '', yy = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxW && line) { ctx.fillText(line, x, yy); line = word; yy += lineH; }
    else line = test;
  }
  ctx.fillText(line, x, yy);
}
