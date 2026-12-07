// input.js — keyboard and mouse state, read once per frame by the game loop.
export function createInput() {
  const keys = new Set();
  const input = {
    get left() { return keys.has('arrowleft') || keys.has('a'); },
    get right() { return keys.has('arrowright') || keys.has('d'); },
    get thrust() { return keys.has('arrowup') || keys.has('w'); },
    get brake() { return keys.has('arrowdown') || keys.has('s'); },
    scanPressed: false, dockPressed: false,
  };
  addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
    if (k === 'e' || k === ' ') input.scanPressed = true;
    if (k === 'f') input.dockPressed = true;
    keys.add(k);
  });
  addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));
  return input;
}
