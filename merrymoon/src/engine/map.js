// v1.5: a hand-drawn "explored areas" map. Tiles you have actually seen (line of sight,
// a few tiles around you) are revealed; the map screen draws them, north up.
const T = 2.5;
const REVEAL_R = 5; // tiles
const PICK_COL = { tape: '#ff6b6b', battery: '#ffd34d', note: '#f4ecd8', item: '#ffb347', toy: '#ff8fd0' };

export class ExploreMap {
  constructor(game) { this.game = game; this.seen = null; this.timer = 0; }

  reset(level) {
    this.level = level;
    this.seen = new Uint8Array(level.w * level.h);
    this.timer = 0;
    this.reveal(true);
  }

  update(dt) {
    if (!this.seen) return;
    this.timer -= dt;
    if (this.timer > 0) return;
    this.timer = 0.25;
    this.reveal(false);
  }

  reveal() {
    const L = this.level, p = this.game.player.pos;
    const ptx = Math.floor(p.x / T), ptz = Math.floor(p.z / T);
    for (let dz = -REVEAL_R; dz <= REVEAL_R; dz++) for (let dx = -REVEAL_R; dx <= REVEAL_R; dx++) {
      const x = ptx + dx, z = ptz + dz;
      if (x < 0 || z < 0 || x >= L.w || z >= L.h) continue;
      const k = z * L.w + x;
      if (this.seen[k] || L.isWall(x, z)) continue;
      const d2 = dx * dx + dz * dz;
      if (d2 > REVEAL_R * REVEAL_R) continue;
      if (d2 <= 2 || L.los(p.x, p.z, x * T + T / 2, z * T + T / 2)) this.seen[k] = 1;
    }
  }

  // fraction of walkable tiles revealed
  explored() {
    const L = this.level; if (!L || !this.seen) return 0;
    let n = 0, s = 0;
    for (let k = 0; k < L.w * L.h; k++) if (L.grid[k] !== 1) { n++; s += this.seen[k]; }
    return n ? s / n : 0;
  }

  draw(canvas) {
    const g = this.game, L = this.level;
    if (!L || !this.seen) return;
    const dpr = Math.min(2, devicePixelRatio || 1);
    const cw = canvas.clientWidth || 600, chh = canvas.clientHeight || 400;
    canvas.width = Math.round(cw * dpr); canvas.height = Math.round(chh * dpr);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cw, chh);
    const seen = this.seen, W = L.w, H = L.h;
    // bounds of what is revealed, so a small explored area is drawn big
    let x0 = W, x1 = -1, z0 = H, z1 = -1;
    for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) if (seen[z * W + x]) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (z < z0) z0 = z; if (z > z1) z1 = z; }
    if (x1 < 0) { x0 = 0; x1 = W - 1; z0 = 0; z1 = H - 1; }
    x0 = Math.max(0, x0 - 2); z0 = Math.max(0, z0 - 2); x1 = Math.min(W - 1, x1 + 2); z1 = Math.min(H - 1, z1 + 2);
    const pad = 14;
    const s = Math.min(34, (cw - pad * 2) / (x1 - x0 + 1), (chh - pad * 2) / (z1 - z0 + 1));
    const ox = (cw - (x1 - x0 + 1) * s) / 2 - x0 * s, oz = (chh - (z1 - z0 + 1) * s) / 2 - z0 * s;
    const X = (tx) => ox + tx * s, Z = (tz) => oz + tz * s;
    const isSeen = (x, z) => x >= 0 && z >= 0 && x < W && z < H && seen[z * W + x];
    // walls touching a seen tile
    ctx.fillStyle = '#5a4a3a';
    for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) {
      if (!L.isWall(x, z)) continue;
      let near = false;
      for (let dz = -1; dz <= 1 && !near; dz++) for (let dx = -1; dx <= 1; dx++) if (isSeen(x + dx, z + dz)) { near = true; break; }
      if (near) ctx.fillRect(X(x), Z(z), s + 0.5, s + 0.5);
    }
    // floor
    ctx.fillStyle = '#d9cdb4';
    for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) if (isSeen(x, z)) ctx.fillRect(X(x), Z(z), s + 0.5, s + 0.5);
    // furniture you can't walk through: slightly darker
    ctx.fillStyle = 'rgba(90,70,50,0.28)';
    for (const k of L.blocked) { const x = k % W, z = (k - x) / W; if (isSeen(x, z)) ctx.fillRect(X(x) + s * 0.15, Z(z) + s * 0.15, s * 0.7, s * 0.7); }
    // doors
    for (const d of L.doors) {
      if (!isSeen(d.x, d.z)) continue;
      const locked = d.lock && !d.unlocked;
      ctx.fillStyle = locked ? '#c0392b' : d.open ? '#7fb069' : '#8a5a2b';
      const t = Math.max(2, s * 0.22);
      if (d.alongX) ctx.fillRect(X(d.x) + s * 0.2, Z(d.z) + s / 2 - t / 2, s * 0.6, t);
      else ctx.fillRect(X(d.x) + s / 2 - t / 2, Z(d.z) + s * 0.2, t, s * 0.6);
    }
    // markers
    const dot = (x, z, col, r = 0.18) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, z, Math.max(2.5, s * r), 0, Math.PI * 2); ctx.fill(); };
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (const e of g.entities) {
      if (!isSeen(e.x, e.z)) continue;
      const cx = X(e.x) + s / 2, cz = Z(e.z) + s / 2;
      if (e.type === 'exit' && e.alive) {
        ctx.fillStyle = e.lit ? '#2ecc71' : '#3d6b4f';
        ctx.fillRect(cx - s * 0.4, cz - s * 0.3, s * 0.8, s * 0.6);
        ctx.fillStyle = '#fff'; ctx.font = `bold ${Math.max(7, s * 0.3)}px sans-serif`; ctx.fillText('EXIT', cx, cz + 0.5);
      } else if (e.type === 'locker') {
        ctx.fillStyle = '#4a7fb5'; ctx.fillRect(cx - s * 0.17, cz - s * 0.17, s * 0.34, s * 0.34);
      } else if (e.alive && PICK_COL[e.type] && e.obj && e.obj.visible) dot(cx, cz, PICK_COL[e.type]);
    }
    // player arrow (camera forward is -sin(yaw), -cos(yaw); map is north up = -z up)
    const p = g.player, px = ox + (p.pos.x / T) * s, pz = oz + (p.pos.z / T) * s;
    const fx = -Math.sin(p.yaw), fz = -Math.cos(p.yaw), r = Math.max(7, s * 0.45);
    ctx.save(); ctx.translate(px, pz); ctx.rotate(Math.atan2(fz, fx));
    ctx.fillStyle = '#ffdd44'; ctx.strokeStyle = '#3a2a00'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(r, 0); ctx.lineTo(-r * 0.7, r * 0.6); ctx.lineTo(-r * 0.35, 0); ctx.lineTo(-r * 0.7, -r * 0.6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
}
