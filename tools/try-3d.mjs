// Tries 3D views (tilt, sky, stacked definitions, terrain, buildings, aerial photo) on a scratch load of our story; changes nothing in the repo.
// usage: node tools/try-3d.mjs <folder to serve, e.g. .> <out folder>
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { createReadStream, existsSync, mkdirSync, mkdtempSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os'; import path from 'node:path';
const [root, out] = process.argv.slice(2); mkdirSync(out, { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const T = { '.html': 'text/html', '.js': 'text/javascript', '.geojson': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };
const base = path.resolve(root);
const server = createServer((q, r) => { const f = path.join(base, decodeURIComponent(q.url.split(/[?#]/)[0])); if (!existsSync(f) || !statSync(f).isFile()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); createReadStream(f).pipe(r); });
await new Promise(r => server.listen(0, '127.0.0.1', r)); const origin = `http://127.0.0.1:${server.address().port}`;
const profile = mkdtempSync(path.join(tmpdir(), 'proto-')); const port = 9700 + Math.floor(Math.random() * 90);
const chrome = spawn(['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find(p => existsSync(p)), ['--headless=new', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--hide-scrollbars', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
// Shared setup injected into the page: hide the story, add terrain/sky/buildings helpers.
const SETUP = `(function(){
  document.getElementById('story').style.display='none';
  ['legend','footer'].forEach(function(i){var e=document.getElementById(i);if(e)e.style.display='none';});
  var all=map.getStyle().layers.filter(function(l){return /fill|line|raster/.test(l.type)&&map.getSource(l.source)&&map.getSource(l.source).type!=='vector';});
  all.forEach(function(l){['fill-opacity','line-opacity','raster-opacity'].forEach(function(p){try{map.setPaintProperty(l.id,p,0)}catch(e){}})});
  map.addSource('dem',{type:'raster-dem',tiles:['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],encoding:'terrarium',tileSize:256,maxzoom:13});
  var labels=map.getStyle().layers.find(function(l){return l.type==='symbol'});
  map.addLayer({id:'hs',type:'hillshade',source:'dem',layout:{visibility:'none'},paint:{'hillshade-exaggeration':0.6,'hillshade-shadow-color':WADDEN_DARK?'#000':'#6b7a80','hillshade-highlight-color':WADDEN_DARK?'#6a6f72':'#fff'}},labels.id);
  map.addSource('nlfoto',{type:'raster',tiles:['https://service.pdok.nl/hwh/luchtfotorgb/wmts/v1_0/Actueel_orthoHR/EPSG:3857/{z}/{x}/{y}.jpeg'],tileSize:256,maxzoom:19});
  map.addLayer({id:'nlfoto',type:'raster',source:'nlfoto',layout:{visibility:'none'},paint:{'raster-opacity':1}},labels.id);
  map.addLayer({id:'bld',type:'fill-extrusion',source:'protomaps','source-layer':'buildings',minzoom:13,layout:{visibility:'none'},
    paint:{'fill-extrusion-color':WADDEN_DARK?'#6c7276':'#dfe3e6','fill-extrusion-height':['coalesce',['get','height'],6],'fill-extrusion-base':['coalesce',['get','min_height'],0],'fill-extrusion-opacity':0.9}});
  [['slab-broad','ses_broader','#cc79a7',0],['slab-def','ses_default','#56b4e9',9000],['slab-nar','ses_narrow','#e69f00',18000]].forEach(function(s){
    map.addLayer({id:s[0],type:'fill-extrusion',source:s[1],layout:{visibility:'none'},paint:{'fill-extrusion-color':s[2],'fill-extrusion-base':s[3],'fill-extrusion-height':s[3]+1500,'fill-extrusion-opacity':0.75}});});
  map.addLayer({id:'wsr-3d',type:'fill-extrusion',source:'wsr_height',layout:{visibility:'none'},paint:{'fill-extrusion-color':'#5b97c4','fill-extrusion-height':3000,'fill-extrusion-opacity':0.6}});
  window.sky=function(){map.setSky({'sky-color':WADDEN_DARK?'#1b2329':'#cfe0ea','horizon-color':WADDEN_DARK?'#3a4650':'#eef3f6','fog-color':WADDEN_DARK?'#2a3238':'#e8eef2','sky-horizon-blend':0.6,'horizon-fog-blend':0.6,'fog-ground-blend':0.35,'atmosphere-blend':0})};
  window.vis=function(ids,on){ids.forEach(function(i){map.setLayoutProperty(i,'visibility',on?'visible':'none')})};
  window.op=function(id,o){var t=map.getLayer(id).type;map.setPaintProperty(id,t==='line'?'line-opacity':'fill-opacity',o)};
  map.setMaxPitch&&map.setMaxPitch(85); sky(); return 'ok';})()`;
const VIEWS = [
  ['a-tilted-overview', `op('ses-default',1);op('wsr-fill',0.55);op('ses-broader',0.9);op('ses-narrow',1);map.jumpTo({center:[7.0,53.0],zoom:6.9,pitch:62,bearing:-18});`],
  ['b-three-slabs', `vis(['slab-broad','slab-def','slab-nar'],1);map.jumpTo({center:[7.2,53.25],zoom:6.6,pitch:58,bearing:-25});`],
  ['c-terrain-islands', `vis(['slab-broad','slab-def','slab-nar'],0);map.setTerrain({source:'dem',exaggeration:12});vis(['hs'],1);op('wsr-fill',0.35);op('ses-narrow',1);map.jumpTo({center:[5.3,53.33],zoom:10.6,pitch:65,bearing:20});`],
  ['d-harlingen-buildings', `map.setTerrain(null);vis(['hs'],0);vis(['bld'],1);map.jumpTo({center:[5.418,53.175],zoom:15.4,pitch:62,bearing:-35});`],
  ['e-aerial-noarderleech', `vis(['bld'],0);vis(['nlfoto'],1);op('coast10-fill',0);map.jumpTo({center:[5.73,53.345],zoom:12.6,pitch:55,bearing:15});`],
];
try {
  let t; for (let i = 0; i < 60 && !t; i++) { try { t = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); } catch { await sleep(250); } }
  const ws = new WebSocket(t.find(x => x.type === 'page').webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const pend = new Map(); ws.onmessage = e => { const m = JSON.parse(e.data); if (pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } };
  const send = (method, params = {}) => new Promise(r => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async x => { const m = await send('Runtime.evaluate', { expression: x, returnByValue: true, awaitPromise: true }); if (m.result?.exceptionDetails) console.log('ERR', JSON.stringify(m.result.exceptionDetails).slice(0, 400)); return m.result?.result?.value; };
  const wait = async (x, ms) => { for (let q = 0; q < ms; q += 250) { if (await ev(x)) return true; await sleep(250); } return false; };
  await send('Emulation.setDeviceMetricsOverride', { width: 1400, height: 860, deviceScaleFactor: 1, mobile: false });
  for (const page of ['dark.html', 'index.html']) {
    await send('Page.navigate', { url: `${origin}/${page}` });
    if (!await wait('typeof map!=="undefined" && map.loaded() && !!map.getLayer("ses-default")', 60000)) { console.log('TIMEOUT', page); continue; }
    console.log(page, await ev(SETUP));
    for (const [name, js] of VIEWS) {
      await ev(js); await sleep(1500); await wait('map.areTilesLoaded()', 20000); await sleep(2500);
      const s = await send('Page.captureScreenshot', { format: 'jpeg', quality: 82 });
      writeFileSync(path.join(out, `proto-${page.replace('.html', '')}-${name}.jpg`), Buffer.from(s.result.data, 'base64'));
    }
  }
} finally { chrome.kill(); server.close(); await sleep(800); try { rmSync(profile, { recursive: true, force: true }); } catch {} }
process.exit(0);
