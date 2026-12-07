// Checks a version's motion and layout in headless Chrome (round 2, docs/round2-plan.md section 3).
//  - Laptops (1400×860 and 1280×600): every map chapter's text box stays put while you scroll through the chapter;
//    the badge never overlaps the legend, the map credits or the text box.
//  - Laptop and phone: the badge shows from broad to compare only (scrolled down and back across both ends).
//  - Phone: each flight's length (2.5–4.5 s, photo pages 6 s, the long dives as set), and after a quick scroll through
//    two chapters and back, the camera, legend and badge settle on the chapter that is active at the end.
// Usage: node tools/check-motion.mjs [folder=.] [page=v2/index.html]   (Node 22+, Chrome). Exit code 1 on a failure.
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { createReadStream, existsSync, mkdtempSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const [root = '.', page = 'v2/index.html'] = process.argv.slice(2);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const base = path.resolve(root), TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.geojson': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };
const server = createServer((q, r) => {
  const f = path.join(base, decodeURIComponent(q.url.split(/[?#]/)[0]));
  if (!f.startsWith(base) || !existsSync(f) || !statSync(f).isFile()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': TYPES[path.extname(f).toLowerCase()] || 'application/octet-stream' }); createReadStream(f).pipe(r);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const profile = mkdtempSync(path.join(tmpdir(), 'check-')), port = 9800 + Math.floor(Math.random() * 150);
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find(p => existsSync(p));
const chrome = spawn(CHROME, ['--headless=new', '--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--hide-scrollbars',
  `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
let fails = 0;
const check = (ok, msg) => { if (!ok) fails++; console.log((ok ? 'ok   ' : 'FAIL ') + msg); };
try {
  let targets;
  for (let i = 0; i < 60 && !targets; i++) { try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); } catch { await sleep(250); } }
  const ws = new WebSocket(targets.find(t => t.type === 'page').webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);
  let id = 0; const pending = new Map();
  ws.onmessage = e => { const m = JSON.parse(e.data); if (pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } };
  const send = (method, params = {}) => new Promise(r => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async x => (await send('Runtime.evaluate', { expression: x, returnByValue: true, awaitPromise: true })).result?.result?.value;
  const waitFor = async (x, ms) => { for (let t = 0; t < ms; t += 200) { if (await ev(x)) return true; await sleep(200); } return false; };
  async function open(width, height, mobile) {
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
    await send('Emulation.setTouchEmulationEnabled', { enabled: mobile });
    await send('Page.navigate', { url: 'about:blank' });
    await send('Page.navigate', { url: `http://127.0.0.1:${server.address().port}/${page}` });
    if (!await waitFor('typeof map!=="undefined" && map.loaded() && !!map.getLayer("people-3d")', 60000)) throw new Error('page did not load');
    // Log every flight: the length asked for and the time until the map stopped (listening after the call, since
    // flyTo first stops the previous chapter's turn, which ends with a moveend of its own).
    await ev(`window.__fl=[];(()=>{const f=map.flyTo;map.flyTo=function(o,e){const r={id:wadActive,dur:o.duration,t0:performance.now()};__fl.push(r);
      const v=f.call(map,o,e);map.once('moveend',()=>{r.real=Math.round(performance.now()-r.t0)});return v;}})()`);
  }
  // Scroll in steps like a reader, to a chapter (its top at 15 % of the screen; photo pages at the top) or the end.
  const yOf = c => c === 'end' ? 'document.documentElement.scrollHeight' :
    `(e=>e.getBoundingClientRect().top+scrollY-(e.classList.contains('wad-photo-step')?0:innerHeight*.15))(document.getElementById('${c}'))`;
  const scroll = (c, pause = 60) => ev(`(async()=>{const to=Math.min(${yOf(c)},document.documentElement.scrollHeight-innerHeight);let y=scrollY;
    const s=Math.sign(to-y)*innerHeight*.6;while(Math.abs(to-y)>Math.abs(s)){y+=s;scrollTo(0,y);await new Promise(r=>setTimeout(r,${pause}))}scrollTo(0,to)})()`);
  const badge = `(innerWidth>750?(getComputedStyle(document.getElementById('wad-badge')).opacity>.99?document.getElementById('wad-badge').textContent:'')
    :(document.querySelector('#legend .wad-badge-row')||{}).textContent||'')`;
  async function badgeRange(label) {
    for (const [c, want] of [['broad', true], ['part-people', false], ['broad', true], ['compare', true], ['end', false], ['compare', true]]) {
      await scroll(c); await sleep(2000); const t = await ev(badge), at = await ev(`[document.querySelector('.step.active')?.id, wadBadge]`);
      check(!!t === want, `${label} badge after scrolling to ${c}: "${t}" (active ${at[0]}, badge key ${at[1]})`);
    }
  }

  for (const [w, h] of [[1400, 860], [1280, 600]]) {
    await open(w, h, false);
    const ids = await ev(`config.chapters.filter(c=>!c.photo).map(c=>c.id)`);
    for (const c of ids) {
      const r = await ev(`(s=>({top:parseFloat(s.firstElementChild.style.top),sp:parseFloat(getComputedStyle(s,'::after').height),y:s.getBoundingClientRect().top+scrollY}))(document.getElementById('${c}'))`);
      const tops = [];
      for (const stepTop of [r.top - 10, r.top - r.sp + 10]) {
        await ev(`scrollTo(0,${r.y - stepTop})`); await sleep(900);
        tops.push(await ev(`(s=>({box:s.firstElementChild.getBoundingClientRect().top,step:s.getBoundingClientRect().top,
          overlap:(()=>{const b=document.getElementById('wad-badge');if(getComputedStyle(b).opacity<.01)return'';const a=b.getBoundingClientRect();
            return [s.firstElementChild,document.getElementById('legend'),document.querySelector('.maplibregl-ctrl-attrib')].filter(e=>{const o=e.getBoundingClientRect();
            return o.width&&a.left<o.right&&o.left<a.right&&a.top<o.bottom&&o.top<a.bottom}).map(e=>e.id||e.className.split(' ')[0]).join(',')})()}))(document.getElementById('${c}'))`));
      }
      const [a, b] = tops;
      check(Math.abs(a.step - b.step) > 20 && Math.abs(a.box - r.top) <= 1 && Math.abs(b.box - r.top) <= 1 && !a.overlap && !b.overlap,
        `${w}×${h} ${c}: sticky top ${r.top}, box at ${a.box.toFixed(1)} / ${b.box.toFixed(1)} (step ${a.step.toFixed(0)} / ${b.step.toFixed(0)})${a.overlap || b.overlap ? ', badge overlaps ' + (a.overlap || b.overlap) : ''}`);
    }
    if (w === 1400) await badgeRange('laptop');
  }

  await open(390, 844, true);
  await badgeRange('phone');
  await open(390, 844, true);
  const chapters = await ev(`config.chapters.map(c=>({id:c.id,photo:!!c.photo,dur:c.location.duration||0}))`);
  for (const c of chapters) { await scroll(c.id); await waitFor(`__fl.length&&__fl.at(-1).id==='${c.id}'&&__fl.at(-1).real!==undefined`, 12000); await sleep(300); }
  for (const f of await ev('__fl')) {
    const c = chapters.find(x => x.id === f.id), want = c.photo ? [6000, 6000] : c.dur ? [c.dur, c.dur] : [2500, 4500];
    check(f.dur >= want[0] && f.dur <= want[1] && f.real >= f.dur - 50 && f.real <= f.dur + 600, `phone flight to ${f.id}: ${f.dur} ms asked, ${f.real} ms taken (want ${want.join('–')})`);
  }
  // Quickly down through two chapters and back: everything must settle on the chapter active at the end.
  await scroll('default'); await sleep(5000);
  for (const c of ['narrow', 'flats', 'narrow', 'default']) { await scroll(c, 20); await sleep(250); }
  await waitFor(`__fl.at(-1).real!==undefined`, 10000); await sleep(1500);
  const s = await ev(`(()=>{const c=config.chapters.find(c=>c.id==='default'),m=map.getCenter();return {active:document.querySelector('.step.active').id,
    last:__fl.at(-1).id,d:Math.hypot(m.lng-c.location.center[0],m.lat-c.location.center[1]),dz:Math.abs(map.getZoom()-(c.location.zoom-1.2)),
    legend:CHAPTER_LEGENDS.default.every(k=>document.getElementById('legend').textContent.includes(LEGEND_ITEMS[k][0]))&&document.querySelectorAll('#legend .row').length===CHAPTER_LEGENDS.default.length,
    badge:${badge}}})()`);
  check(s.active === 'default' && s.last === 'default' && s.d < 0.01 && s.dz < 0.01 && s.legend && s.badge.startsWith('Default'),
    `quick scroll settles on default: active ${s.active}, last flight ${s.last}, centre off by ${s.d.toFixed(4)}°, zoom off by ${s.dz.toFixed(3)}, legend ${s.legend ? 'right' : 'wrong'}, badge "${s.badge}"`);
  ws.close();
} finally {
  chrome.kill(); server.close(); await sleep(800);
  try { rmSync(profile, { recursive: true, force: true }); } catch {}
}
console.log(fails ? `${fails} failed` : 'all passed');
process.exit(fails ? 1 : 0);
