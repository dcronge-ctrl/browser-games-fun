// Test helpers injected into the page.
setTimeout(()=>{ const g = window.__game; g.input.lock = () => {}; g.input.unlock = () => {}; g.instantUI = true; }, 0);
window.bot = {
  g: () => window.__game,
  tp(x, z, yaw = 0) { const g = this.g(); const c = g.level.center(x, z); g.player.place(c.x, c.z, yaw); },
  ent(ch) { const g = this.g(); return g.entities.find(e => e.char === ch && e.alive); },
  use(ch) { const g = this.g(); const e = this.ent(ch); if (!e) return 'missing ' + ch; this.tp(e.x, e.z); const d = g.describe({ ent: e }); if (d && d.disabled) return 'disabled: ' + d.text; g.activate({ ent: e }); if (g.ui.modal === 'note') g.ui.closeNote(); return 'ok ' + ch + ' -> ' + g.objIdx; },
  useAll(ch) { const out = []; let e; let n = 0; while ((e = this.ent(ch)) && n++ < 10) { out.push(this.use(ch)); if (this.ent(ch) === e && !e.def.repeat) break; } return out; },
  trig(ch) { const g = this.g(); const e = g.entities.find(e => e.char === ch); if (!e) return 'no trig ' + ch; this.tp(e.x, e.z); g.update(0.016); return 'trig ' + ch + ' -> ' + g.objIdx; },
  door(id) { const g = this.g(); const d = g.door(id); g.activate({ door: d }); return id + ' unlocked=' + !!d.unlocked + ' open=' + d.open; },
  code(ch, code) { const g = this.g(); const e = this.ent(ch); this.tp(e.x, e.z); g.activate({ ent: e }); const ok = g.ui.kpSubmit(code); g.ui.closeKeypad(); return 'code ' + ok; },
  state() { const g = this.g(); return { obj: g.objIdx, text: g.objText, state: g.state, flags: g.flags, inv: [...g.inventory] }; },
};
// Generic solver: repeatedly pick up everything, use every device, try every keyed door.
window.bot.auto = function (rounds = 6, skip = '') {
  const g = this.g(); const log = [];
  for (let r = 0; r < rounds; r++) {
    for (const e of [...g.entities]) {
      if (!e.alive || skip.includes(e.char)) continue;
      const t = e.def.type;
      if (['note', 'tape', 'item', 'battery'].includes(t)) { this.tp(e.x, e.z); g.activate({ ent: e }); if (g.ui.modal === 'note') g.ui.closeNote(); }
      else if (t === 'keypad' && !e.def.done) { this.tp(e.x, e.z); g.activate({ ent: e }); g.ui.kpSubmit(String(e.def.code)); g.ui.closeKeypad && g.ui.closeKeypad(); }
      else if (t === 'decal' && e.def.read) { this.tp(e.x, e.z); g.activate({ ent: e }); if (g.ui.modal === 'note') g.ui.closeNote(); }
      else if (t === 'use') { this.tp(e.x, e.z); for (let k = 0; k < 6; k++) { const d = g.describe({ ent: e }); if (!d || d.disabled || !e.alive) break; g.activate({ ent: e }); if (g.ui.modal === 'note') g.ui.closeNote(); if (!e.def.repeat) break; } }
      else if (t === 'trigger' && e.alive) { this.tp(e.x, e.z); g.update(0.016); }
    }
    for (const d of g.level.doors) if (d.lock && !d.lock.startsWith('__') && !d.unlocked && g.has(d.lock)) g.activate({ door: d });
    for (let k = 0; k < 30; k++) g.update(0.1);
    log.push(g.objIdx);
  }
  return log.join(',') + ' | ' + g.objText;
};
window.bot.exit = function () { const g = this.g(); const e = g.entities.find((e) => e.def.type === 'exit'); if (!e) return 'no exit'; this.tp(e.x, e.z); for (let k = 0; k < 5; k++) g.update(0.05); return 'exit alive=' + e.alive + ' state=' + g.state; };
