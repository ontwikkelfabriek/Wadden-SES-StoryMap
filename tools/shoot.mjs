// Screenshots every chapter of the story map, at laptop and phone size, in headless Chrome.
// It serves a folder itself, so two versions (for example Monzer's and ours) render under the same conditions.
//
// Usage: node tools/shoot.mjs <folder to serve> <output folder> [page ...] [--only=id,id] [--device=laptop|phone]
//   page: index.html (light) and/or dark.html; default both.
// Needs Node 22+ (fetch, WebSocket) and Chrome. Output: <out>/<page>-<device>-<NN>-<chapter id>.png
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { createReadStream, existsSync, mkdirSync, mkdtempSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const args = process.argv.slice(2);
const flags = Object.fromEntries(args.filter(a => a.startsWith('--')).map(a => a.slice(2).split('=')));
const [root, out, ...pagesArg] = args.filter(a => !a.startsWith('--'));
if (!root || !out) { console.error('usage: node tools/shoot.mjs <folder> <out> [page ...] [--only=ids] [--device=laptop|phone]'); process.exit(2); }
const pages = pagesArg.length ? pagesArg : ['index.html', 'dark.html'];
const only = flags.only ? flags.only.split(',') : null;
const DEVICES = {
  laptop: { width: 1400, height: 860, deviceScaleFactor: 1, mobile: false },
  phone: { width: 390, height: 844, deviceScaleFactor: 2, mobile: true }
};
const devices = flags.device ? [flags.device] : ['laptop', 'phone'];
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe']
  .find(p => existsSync(p));
const sleep = ms => new Promise(r => setTimeout(r, ms));
mkdirSync(out, { recursive: true });

// A small static server for the folder.
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.geojson': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.css': 'text/css', '.svg': 'image/svg+xml' };
const base = path.resolve(root);
const server = createServer((q, r) => {
  const f = path.join(base, decodeURIComponent(q.url.split(/[?#]/)[0]));
  if (!f.startsWith(base) || !existsSync(f) || !statSync(f).isFile()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': TYPES[path.extname(f).toLowerCase()] || 'application/octet-stream' });
  createReadStream(f).pipe(r);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const origin = `http://127.0.0.1:${server.address().port}`;

const profile = mkdtempSync(path.join(tmpdir(), 'shoot-'));
const port = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn(CHROME, ['--headless=new', '--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--hide-scrollbars',
  `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
let failed = 0;
try {
  let targets;
  for (let i = 0; i < 60 && !targets; i++) { try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); } catch { await sleep(250); } }
  const ws = new WebSocket(targets.find(t => t.type === 'page').webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);
  let id = 0; const pending = new Map();
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } };
  const send = (method, params = {}) => new Promise(r => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result?.result?.value;
  const waitFor = async (expression, ms) => { for (let t = 0; t < ms; t += 250) { if (await evaluate(expression)) return true; await sleep(250); } return false; };

  for (const device of devices) {
    await send('Emulation.setDeviceMetricsOverride', DEVICES[device]);
    await send('Emulation.setTouchEmulationEnabled', { enabled: DEVICES[device].mobile });
    for (const page of pages) {
      await send('Page.navigate', { url: 'about:blank' });
      await send('Page.navigate', { url: `${origin}/${page}` });
      if (!await waitFor('typeof map!=="undefined" && map.loaded() && !!map.getLayer("ses-default")', 60000)) { console.log('TIMEOUT loading', page, device); failed++; continue; }
      // Load every background photo before shooting.
      await evaluate(`Promise.race([new Promise(r=>setTimeout(r,20000)), Promise.all([...document.querySelectorAll('*')].map(e=>getComputedStyle(e).backgroundImage)
        .flatMap(b=>[...b.matchAll(/url\\("?([^")]+)"?\\)/g)].map(m=>m[1])).map(u=>new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=u;})))])`);
      const shots = [{ id: 'title', y: 0 }].concat(await evaluate(`config.chapters.map(c=>{const e=document.getElementById(c.id);
        return {id:c.id, y: e.getBoundingClientRect().top + scrollY - (c.photo ? 0 : Math.round(innerHeight*0.15))};})`));
      const total = await evaluate('document.documentElement.scrollHeight');
      shots.push({ id: 'footer', y: total });
      for (let n = 0; n < shots.length; n++) {
        const s = shots[n];
        if (only && !only.includes(s.id)) continue;
        // Scroll in steps, as a reader would, so the scroll triggers fire in order.
        await evaluate(`(async()=>{const to=${s.y};let y=scrollY;const step=Math.sign(to-y)*innerHeight*0.6;
          while(Math.abs(to-y)>Math.abs(step)){y+=step;scrollTo(0,y);await new Promise(r=>setTimeout(r,60));}scrollTo(0,to);})()`);
        await sleep(400);
        await waitFor('!map.isMoving() && map.loaded()', 15000);
        await sleep(1300);
        await waitFor('map.areTilesLoaded()', 8000);
        const shot = await send('Page.captureScreenshot', { format: 'png' });
        const file = path.join(out, `${page.replace('.html', '').replaceAll('/', '-')}-${device}-${String(n).padStart(2, '0')}-${s.id}.png`);
        writeFileSync(file, Buffer.from(shot.result.data, 'base64'));
      }
      const wide = await evaluate('document.documentElement.scrollWidth > innerWidth');
      console.log(`${page} ${device}: ${shots.length} shots${wide ? ' (page wider than the screen)' : ''}`);
    }
  }
  ws.close();
} finally {
  chrome.kill();
  server.close();
  await sleep(800);
  try { rmSync(profile, { recursive: true, force: true }); } catch {}
}
process.exit(failed ? 1 : 0);
