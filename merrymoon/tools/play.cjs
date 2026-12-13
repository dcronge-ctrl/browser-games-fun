// Headless smoke test: load a chapter, run scripted steps, take screenshots.
const { chromium } = require('playwright');
(async () => {
  const [,, chapter, out, script] = process.argv;
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage({ viewport: { width: +(process.env.VW || 1280), height: +(process.env.VH || 720) } });
  const errors = [];
  p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') { const t = m.text(); if (!/GPU stall|GL Driver/.test(t)) { errors.push(t); console.log('console:', t); } } });
  p.on('pageerror', e => { errors.push(e.message); console.log('pageerror:', e.message, e.stack); });
  const url = 'file://' + process.cwd() + '/index.html' + (chapter === 'menu' ? '' : '?chapter=' + chapter + '&god');
  await p.goto(url);
  await p.addScriptTag({ path: require('path').join(__dirname, 'bot.js') });
  if (chapter === 'menu') { await p.waitForTimeout(4000); await p.screenshot({ timeout: 180000, path: out }); await b.close(); return; }
  await p.waitForFunction('window.__game && window.__game.state === "playing"', null, { timeout: 120000 });
  await p.waitForTimeout(3500);
  const t0 = Date.now();
  if (script) {
    const steps = JSON.parse(script);
    let i = 0;
    for (const s of steps) {
      if (s.eval) { const r = await p.evaluate(s.eval); if (r !== undefined) console.log('eval:', JSON.stringify(r)); }
      if (s.wait) await p.waitForTimeout(s.wait);
      if (s.shot) await p.screenshot({ timeout: 180000, path: out.replace('.png', `_${i++}.png`) });
    }
  }
  const fps = await p.evaluate(() => new Promise(r => { let n = 0; const s = performance.now(); function f() { n++; if (performance.now() - s < 2000) requestAnimationFrame(f); else r(n / 2); } requestAnimationFrame(f); }));
  console.log('fps (swiftshader):', fps);
  await p.screenshot({ timeout: 180000, path: out });
  console.log('errors:', errors.length);
  await b.close();
})();
