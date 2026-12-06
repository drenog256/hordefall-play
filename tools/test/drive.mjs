// HORDEFALL driving benchmark: headless Chrome, scripted stick input, every chassis, every driving model.
// Usage: node tools/test/drive.mjs [--quick] [--json out.json] [--only buggy,kart] [--model v2] [--set uThr=.8,steerMax=.7]
// Needs playwright-core (npm i -g playwright-core, or PLAYWRIGHT_CORE=/path/to/node_modules/playwright-core) and Google Chrome.
import { createRequire } from 'node:module'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
let pw; try { pw = require(process.env.PLAYWRIGHT_CORE || 'playwright-core'); } catch (e) { console.error('playwright-core not found: set PLAYWRIGHT_CORE to its folder'); process.exit(2); }
const arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; }, ONLY = arg('--only'), MODEL = arg('--model'), SET = Object.fromEntries((arg('--set') || '').split(',').filter(Boolean).map(x => { const [k, v] = x.split('='); return [k, isNaN(+v) ? v : +v]; }));
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'), QUICK = process.argv.includes('--quick'), ji = process.argv.indexOf('--json'), JSON_OUT = ji > 0 ? process.argv[ji + 1] : null;
const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e){ r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': f.endsWith('.html') ? 'text/html' : f.endsWith('.js') ? 'text/javascript' : 'application/octet-stream' }); r.end(d); }); });

// runs inside the page. Returns the measurements of one chassis with one driving model.
async function bench({ ch, model, nanSec, set }){
  const C = HF.CHASSIS[ch], sp = C.sp, D = HF.DRIVE || null, G = HF.G, P = HF.PL, E = HF.E; if (D) Object.assign(D, set);
  const v = HF.genVehicle(4242, sp, 1, { ch }); v.t = { paint: 'Rust', drive: 'Stock', front: 'None', roof: 'None', decal: 'None', wear: 'Fresh' }; v.quirks = [];
  HF.newRun({ veh: v, pilot: HF.genPilot(4242, sp), kit: HF.SPECIES[sp].kit, heat: 0 });
  if (D){ D.model = model; D.test = { noObs: true, flat: true, mud: 0, slope: null, road: false }; }
  const quiet = () => { G.nextElite = G.nextHorde = G.nextSupply = 1e9; G.spawnAcc = -1e9; for (let i = 0; i < E.top; i++) E.on[i] = 0; E.free = []; E.top = 0; E.count = 0; P.hp = P.mhp; G.pendingLv = 0; };
  // a test strip between the roads, cleared of rocks and mud (the chunk cache is edited in place), so every build drives on the same open ground
  const sx = 4 * 4400 - 1900 + 800, sy = 5 * 3600 + 1500 + 1800;
  for (let cy = Math.floor((sy - 900) / 512); cy <= Math.floor((sy + 900) / 512); cy++) for (let cx = Math.floor((sx - 900) / 512); cx <= Math.floor((sx + 2600) / 512); cx++){ const d = HFT.getChunk(cx, cy); d.circ.length = 0; d.obs.length = 0; d.pools.length = 0; }
  P.x = sx + 5000; P.y = sy; quiet(); HF.step(1 / 60);
  const at = (vx = 0) => { P.x = sx; P.y = sy; P.h = 0; P.vx = vx; P.vy = 0; P.yaw = 0; P.r = 0; P.steer = 0; if (D && D.reset) D.reset(); quiet(); };
  const stick = (x, y) => { if (x === null){ HF.IN.joy = null; return; } HF.IN.joy = 0; HF.IN.jx = x; HF.IN.jy = y; };
  const spd = () => Math.hypot(P.vx, P.vy), vdir = () => Math.atan2(P.vy, P.vx);
  const run = (sec, fn) => { for (let f = 0, n = Math.round(sec * 60); f < n; f++){ quiet(); HF.step(1 / 60); if (fn && fn(f / 60)) return f / 60; } return null; };
  const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100;
  // 1. top speed and 0 -> 90 %
  at(); stick(1, 0); const tr = []; run(7, t => { tr.push([t, spd()]); }); const top = tr.slice(-30).reduce((a, x) => a + x[1], 0) / 30, t90 = (tr.find(x => x[1] >= top * .9) || [NaN])[0], t50 = (tr.find(x => x[1] >= top * .5) || [NaN])[0];
  // 2. turn: full speed east, stick to north. Radius from how far the path swings before it points north
  at(top); stick(1, 0); run(1); let x0 = P.x, y0 = P.y; stick(0, -1);
  const tTurn = run(6, () => Math.abs(vdir() + Math.PI / 2) < .09 && spd() > 20), R90 = tTurn === null ? NaN : ((P.x - x0) + (y0 - P.y)) / 2, vTurn = spd();
  // 3. reverse: full speed east, stick to west. Time until it drives west
  at(top); stick(1, 0); run(1); stick(-1, 0); const t180 = run(8, () => Math.abs(Math.abs(vdir()) - Math.PI) < .17 && P.vx < -40);
  // 4. deep mud, 5. uphill and downhill (slope .15, about the steepest hills), road
  let mud = null, up = null, down = null, road = null;
  if (D){ const settle = (cfg) => { Object.assign(D.test, cfg); at(); stick(1, 0); run(8); const s = []; run(1.5, () => { s.push(spd()); }); Object.assign(D.test, { mud: 0, slope: null, road: false }); return s.reduce((a, b) => a + b, 0) / s.length; };
    mud = settle({ mud: 1 }); up = settle({ slope: [.15, 0] }); down = settle({ slope: [-.15, 0] }); road = settle({ road: true }); }
  // 7. clip a rock with the front corner at full speed: how much it spins, how much speed it loses
  let clipYaw = null, clipTurn = null, clipV = null; {
    const C2 = HF.CHASSIS[ch], hw = C2.mask.length * 9 / 2, hl = C2.mask[0].length * 9 / 2, rc = Math.min(hw * .95, hl), rx = sx + 330, ry = sy + rc + 26 - 8, cx = Math.floor(rx / 512), cy = Math.floor(ry / 512), ob = { id: 'test', k: 'mesa', x: rx, y: ry, lc: [[0, 0, 26]], rad: 26, bb: [-26, -26, 26, 26] }, circ = [rx, ry, 26, ob];
    HFT.getChunk(cx, cy).circ.push(circ); P.x = sx + 9000; P.y = sy; quiet(); HF.step(1 / 60);
    at(top); stick(1, 0); let maxR = 0; const h0 = P.h; run(.2); P.x = sx + 100; P.y = sy; if (D) D.reset(); const v0 = spd(); run(2.2, () => { maxR = Math.max(maxR, Math.abs(P.r !== undefined ? P.r : P.yaw || 0)); });
    clipYaw = Math.round(maxR * 100) / 100; clipV = Math.round(spd() / Math.max(1, v0) * 100); const hc = HFT.getChunk(cx, cy).circ; hc.splice(hc.indexOf(circ), 1); P.x = sx + 9000; quiet(); HF.step(1 / 60); }
  // 8. plough through 30 sludges at full speed: speed kept and heading nudge
  let crowdV = null, crowdH = null; {
    at(top); stick(1, 0); run(.3); const x0 = P.x, h0 = P.h; for (let k = 0; k < 30; k++) HF.spawnEnemy(0, x0 + 90 + (k % 10) * 26, sy + (Math.floor(k / 10) - 1) * 24 + (k % 3) * 4);
    let minV = 1e9; for (let f = 0; f < 90; f++){ G.spawnAcc = -1e9; P.hp = P.mhp; HF.step(1 / 60); minV = Math.min(minV, spd()); }
    crowdV = Math.round(minV / top * 100); crowdH = Math.round(Math.abs(P.h - h0) * 573) / 10; quiet(); }
  // 9. pinned: nose against a big boulder, stick straight into it. Seconds until the machine has got round it (past its far side), max 12
  let esc = null; {
    const C2 = HF.CHASSIS[ch], hl = C2.mask[0].length * 9 / 2, R = 70, rx = sx + 200 + hl + R, ry = sy, cx = Math.floor(rx / 512), cy = Math.floor(ry / 512), ob = { id: 'test', k: 'mesa', x: rx, y: ry, lc: [[0, 0, R]], rad: R, bb: [-R, -R, R, R] }, circ = [rx, ry, R, ob];
    HFT.getChunk(cx, cy).circ.push(circ); at(); P.x = sx + 200 - 6; quiet(); HF.step(1 / 60); stick(1, 0);
    const t = run(12, () => P.x > rx + R); esc = t === null ? 12 : r2(t); const hc = HFT.getChunk(cx, cy).circ; hc.splice(hc.indexOf(circ), 1); P.x = sx + 9000; quiet(); HF.step(1 / 60); }
  // 6. ten minutes of random stick input among rocks: no NaN, yaw rate stays sane
  let nan = 0, maxYaw = 0, hits = 0, maxSp = 0;
  if (nanSec){ if (D){ D.test = null; D.stats = { hits: 0 }; }
    // a rocky canyon spot
    let cx = 0, cy = 0; for (let k = 0; k < 400; k++){ cx = -20000 + (k % 20) * 1024; cy = -20000 + Math.floor(k / 20) * 1024; if (HFT.biomeAt(Math.floor(cx / 512), Math.floor(cy / 512)) === 'canyon') break; }
    P.x = cx; P.y = cy; P.vx = P.vy = 0; let nx = 0, lastH = P.h;
    for (let f = 0, n = nanSec * 60; f < n; f++){ if (f >= nx){ nx = f + 20 + Math.floor(Math.random() * 100); const a = Math.random() * Math.PI * 2, m = Math.random() < .12 ? 0 : .4 + Math.random() * .6; if (m === 0) stick(null); else stick(Math.cos(a) * m, Math.sin(a) * m); if (D && D.hb !== undefined) D.hb = Math.random() < .1; }
      quiet(); HF.step(1 / 60); const yr = Math.abs(((P.h - lastH + Math.PI * 3) % (Math.PI * 2)) - Math.PI) * 60; lastH = P.h; maxYaw = Math.max(maxYaw, yr); maxSp = Math.max(maxSp, spd());
      if (!Number.isFinite(P.x + P.y + P.vx + P.vy + P.h)){ nan++; P.x = cx; P.y = cy; P.vx = P.vy = 0; P.h = 0; } }
    if (D){ hits = D.stats.hits; D.hb = false; } }
  stick(null); if (D) D.test = null;
  return { ch, model, wt: HF.dWt ? Math.round(HF.dWt() * 10) / 10 : null, W: HF.VEH.st.W, spec: Math.round(HF.VEH.st.speed), top: r1(top), t50: r2(t50), t90: r2(t90), R90: r1(R90), vTurn: r1(vTurn), t180: t180 === null ? null : r2(t180), mud: mud === null ? null : r1(mud), up: up === null ? null : r1(up), down: down === null ? null : r1(down), road: road === null ? null : r1(road), nan, maxYaw: r1(maxYaw), hits, maxSp: r1(maxSp), clipYaw, clipV, esc, crowdV, crowdH };
}

(async () => { await new Promise(ok => srv.listen(0, ok)); const b = await pw.chromium.launch({ channel: 'chrome', headless: true }); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(`http://localhost:${srv.address().port}/index.html?test`); await p.waitForTimeout(500);
  const info = await p.evaluate(() => ({ v: HF.G && typeof HF.DRIVE, models: HF.DRIVE ? HF.DRIVE.models : ['v0.4'], ch: Object.keys(HF.CHASSIS) }));
  const rows = []; const t0 = Date.now();
  for (const ch of info.ch) for (const model of info.models){ if (ONLY && !ONLY.split(',').includes(ch) || MODEL && model !== MODEL) continue; rows.push(await p.evaluate(bench, { ch, model, nanSec: QUICK ? 0 : 600, set: SET })); process.stderr.write('.'); }
  process.stderr.write(` ${((Date.now() - t0) / 1000).toFixed(0)} s\n`);
  const cols = [['ch', 'chassis', 9], ['model', 'model', 7], ['wt', 'wt', 5], ['spec', 'spec', 5], ['top', 'top', 6], ['t50', '0-50%', 6], ['t90', '0-90%', 6], ['R90', 'R90°', 6], ['vTurn', 'v@90°', 6], ['t180', 't180', 5], ['mud', 'mud', 6], ['up', 'uphill', 6], ['down', 'down', 6], ['road', 'road', 6], ['clipYaw', 'clipR', 6], ['clipV', 'clipV%', 6], ['esc', 'esc', 5], ['crowdV', 'crowd%', 7], ['crowdH', 'nudge°', 7], ['nan', 'NaN', 4], ['hits', 'hits', 5], ['maxYaw', 'maxYaw', 7]];
  const fmt = (v, w) => String(v === null || v === undefined || Number.isNaN(v) ? '-' : v).padStart(w);
  console.log(cols.map(c => c[1].padStart(c[2])).join(' ')); for (const r of rows) console.log(cols.map(c => fmt(r[c[0]], c[2])).join(' '));
  console.log('units: px and px/s. spec = the machine\'s listed top speed. R90 = swing radius after a 90° stick change at full speed. t180 = seconds until it drives the other way. mud/uphill/down/road = settled speed. clipR = peak yaw rate (rad/s) after clipping a rock with the front corner, clipV% = speed kept. crowd% = lowest speed while ploughing through 30 sludges, nudge° = heading change. esc = seconds to get round a boulder you are pinned against, stick held into it (12 = never).');
  if (JSON_OUT) fs.writeFileSync(JSON_OUT, JSON.stringify(rows, null, 1));
  if (errs.length) console.log('page errors', errs.slice(0, 5));
  await b.close(); srv.close(); })().catch(e => { console.error(e); process.exit(1); });
