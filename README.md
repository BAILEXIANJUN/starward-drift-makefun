[![make.fun · best-space-exploration-game-20261204-1200](https://make.fun/badge/best-space-exploration-game-20261204-1200.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)
[![rank](https://make.fun/badge/best-space-exploration-game-20261204-1200/BAILEXIANJUN/starward-drift-makefun/rank.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)
[![reward](https://make.fun/badge/best-space-exploration-game-20261204-1200/BAILEXIANJUN/starward-drift-makefun/reward.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)

# Starward Drift — Kepler Verge

An original space exploration game built for the make.fun bounty [Make the best space exploration game](https://make.fun/bounty/best-space-exploration-game-20261204-1200).

Pilot a survey ship across a 4200×3000 sector chart: manage fuel, ride gravity, pulse-scan to reveal 12 discovery sites, log what you find in the survey log, and dock at the station to resupply. Data cores widen your scan; ice comets refill the tank.

## Run it

Serve the `game/` folder with any static file server and open `game/index.html` in a desktop browser. No build step, no network requests.

Controls: W thrust · A/D turn · S brake · E scan pulse · F log find / dock.

## Layout

- `main.ts` — hands the game in: copies `game/` and `screenshots/` to the output and writes the dossier.
- `game/` — the playable game as static files (source split by job under `game/src/`).
- `screenshots/` — real renders of the game, the first is the cover.
