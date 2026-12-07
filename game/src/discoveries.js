// discoveries.js — the catalogue of things worth finding in the Kepler Verge.
// Each site belongs to a planet (or to open space), is hidden until a scan reveals it,
// and logging it changes what the ship can do next: cores buy scan range, ice buys fuel.

export const DISCOVERY_KINDS = {
  ruins:   { label: 'Sunken Ruins',      reward: 'data',  amount: 2 },
  grove:   { label: 'Singing Grove',     reward: 'data',  amount: 1 },
  wreck:   { label: 'Old Wreck',         reward: 'data',  amount: 2 },
  ice:     { label: 'Ice Comet',         reward: 'fuel',  amount: 30 },
  signal:  { label: 'Ghost Signal',      reward: 'data',  amount: 3 },
  eggs:    { label: 'Crystal Eggs',      reward: 'data',  amount: 2 },
  garden:  { label: 'Glass Garden',      reward: 'data',  amount: 1 },
  monolith:{ label: 'Tide Monolith',     reward: 'data',  amount: 3 },
};

// name, kind, one-line log text the player reads when the find is logged.
export const DISCOVERY_TEXT = {
  ruins:    'A drowned city under green water. Its bells still ring at low tide.',
  grove:    'Trees that hum in chord when the wind crosses the valley.',
  wreck:    'A mail ship from the first crossing. Every letter still sealed.',
  ice:      'Clean water ice. The tanks drink deep and the gauge climbs.',
  signal:   'A voice counting backwards in a language no one taught it.',
  eggs:     'Warm crystal shells, something inside tapping back.',
  garden:   'Flowers of spun glass, blooming on a world with no bees.',
  monolith: 'A black stone that points at a star not on any chart.',
};

export function discoveryLogLine(site) {
  const kind = DISCOVERY_KINDS[site.kind];
  return `${kind.label} — ${DISCOVERY_TEXT[site.kind]}`;
}
