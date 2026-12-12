// Keyboard + pointer-lock mouse input.
export class Input {
  constructor(canvas) {
    this.canvas = canvas;
    this.keys = new Set();
    this.pressed = new Set();
    this.mdx = 0; this.mdy = 0;
    this.mouseDown = false;
    this.sensitivity = 1;
    this.locked = false;
    this.touch = false;
    this.moveX = 0; this.moveY = 0; // analog stick (touch)
    addEventListener('keydown', (e) => {
      if (e.repeat) return;
      this.keys.add(e.code); this.pressed.add(e.code);
      if (['Space', 'Tab', 'ControlLeft'].includes(e.code)) e.preventDefault();
    });
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    addEventListener('blur', () => this.keys.clear());
    addEventListener('mousemove', (e) => {
      if (!this.locked) return;
      this.mdx += e.movementX || 0; this.mdy += e.movementY || 0;
    });
    addEventListener('mousedown', (e) => { if (e.button === 0) { this.mouseDown = true; if (this.locked) this.pressed.add('Mouse0'); } });
    addEventListener('mouseup', (e) => { if (e.button === 0) this.mouseDown = false; });
    document.addEventListener('pointerlockchange', () => {
      this.locked = document.pointerLockElement === this.canvas;
      if (this.onLockChange) this.onLockChange(this.locked);
    });
  }
  lock() {
    if (this.touch) { if (!this.locked) { this.locked = true; if (this.onLockChange) this.onLockChange(true); } return; }
    try { const p = this.canvas.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (e) {} }
  unlock() { if (this.touch) { this.locked = false; return; } if (document.pointerLockElement) document.exitPointerLock(); }
  down(code) { return this.keys.has(code); }
  hit(code) { return this.pressed.has(code); }
  consumeMouse() { const r = [this.mdx, this.mdy]; this.mdx = this.mdy = 0; return r; }
  endFrame() { this.pressed.clear(); }
}
