// Screenshots every .step of any live story map (for studying other examples), in headless Chrome.
// usage: node tools/shoot-other.mjs <url> <out folder> <prefix> [laptop|phone] [mid]
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os'; import path from 'node:path';
const [url, out, prefix, dev = 'laptop', mid] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const D = { laptop: { width: 1400, height: 860, deviceScaleFactor: 1, mobile: false }, phone: { width: 390, height: 844, deviceScaleFactor: 2, mobile: true } }[dev];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const profile = mkdtempSync(path.join(tmpdir(), 'refshoot-')); const port = 9800 + Math.floor(Math.random() * 150);
const chrome = spawn(['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find(p=>existsSync(p)), ['--headless=new', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--hide-scrollbars', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
try {
  let t; for (let i = 0; i < 60 && !t; i++) { try { t = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); } catch { await sleep(250); } }
  const ws = new WebSocket(t.find(x => x.type === 'page').webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const pend = new Map(); ws.onmessage = e => { const m = JSON.parse(e.data); if (pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } };
  const send = (method, params = {}) => new Promise(r => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async x => (await send('Runtime.evaluate', { expression: x, returnByValue: true, awaitPromise: true })).result?.result?.value;
  const wait = async (x, ms) => { for (let q = 0; q < ms; q += 250) { if (await ev(x)) return true; await sleep(250); } return false; };
  await send('Emulation.setDeviceMetricsOverride', D); await send('Emulation.setTouchEmulationEnabled', { enabled: D.mobile });
  await send('Page.navigate', { url });
  if (!await wait('typeof map!=="undefined" && map.loaded()', 90000)) { console.log('TIMEOUT'); process.exit(1); }
  await sleep(3000);
  const shot = async name => { const s = await send('Page.captureScreenshot', { format: 'jpeg', quality: 82 }); writeFileSync(path.join(out, `${prefix}-${dev}-${name}.jpg`), Buffer.from(s.result.data, 'base64')); };
  await shot('00-title');
  const ys = await ev(`[...document.querySelectorAll('.step')].map(e=>({id:e.id, y:e.getBoundingClientRect().top+scrollY-Math.round(innerHeight*0.2)}))`);
  let n = 1;
  for (const s of ys) {
    await ev(`(async()=>{const to=${s.y};let y=scrollY;const st=Math.sign(to-y)*innerHeight*0.5;while(Math.abs(to-y)>Math.abs(st)){y+=st;scrollTo(0,y);await new Promise(r=>setTimeout(r,50));}scrollTo(0,to);})()`);
    if (mid) { await sleep(900); await shot(String(n).padStart(2, '0') + '-' + s.id + '-mid'); }
    await sleep(600); await wait('!map.isMoving()', 25000); await sleep(1500); await wait('map.areTilesLoaded()', 10000); await sleep(400);
    await shot(String(n++).padStart(2, '0') + '-' + s.id);
  }
  const cam = await ev('JSON.stringify({z:map.getZoom(),p:map.getPitch(),b:map.getBearing()})');
  console.log(prefix, dev, n - 1, 'steps', cam);
} finally { chrome.kill(); await sleep(800); try { rmSync(profile, { recursive: true, force: true }); } catch {} }
process.exit(0);
