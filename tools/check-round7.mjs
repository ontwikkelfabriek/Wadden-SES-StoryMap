// Round 7 checks without a browser (docs/round7-plan.md §4-§6). Functions are taken from v7/layers.js itself (as check-round5.mjs).
//  - the tap fit (wadFitCam): the turned box and its centre at bearing 0, 32 and 90; then for every area of broad, default and narrow
//    on a 390×844 phone (card open at its tallest, and the folded strip) and a 1280×800 laptop (fixed card 280×300): the rebuilt
//    focus column (wadCols called with the fit's camera, as wadFit does) has its top inside the free part of the screen, projected
//    with MapLibre's camera (field of view 36.87°, so the camera sits 1.5 screen heights away; the padding moves the centre);
//  - the selection colours: CIE ΔE2000 ≥ 25 from the hover colour and from every fill and line colour each clickable chapter shows,
//    light and dark.
// Usage: node tools/check-round7.mjs [folder=v7]   (Node 18+). Exit code 1 on a failure.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const dir = process.argv[2] || 'v7', src = readFileSync(`${dir}/layers.js`, 'utf8');
let fails = 0;
const check = (ok, msg) => { if (!ok) fails++; console.log((ok ? 'ok   ' : 'FAIL ') + msg); };
function extract(name) {
  const fn = src.indexOf(`\nfunction ${name}(`), v = src.indexOf(`\nvar ${name} = `), at = fn >= 0 ? fn : v;
  if (at < 0) throw new Error(`${name} not found in ${dir}/layers.js`);
  const open = fn >= 0 ? '{' : '[', close = fn >= 0 ? '}' : ']';
  let i = src.indexOf(open, at), depth = 0;
  for (; i < src.length; i++) { if (src[i] === open) depth++; else if (src[i] === close && --depth === 0) break; }
  return src.slice(at + 1, i + 1) + (fn >= 0 ? '' : ';');
}
const NAMES = ['WAD_COAST', 'wadLargest', 'wadCentre', 'wadRingArea', 'wadArea', 'wadInside', 'wadColumnAt', 'wadCoastS', 'wadSet',
  'wadView', 'wadMpp', 'wadColPx', 'wadColWidth', 'wadCols', 'wadMerc', 'wadFitCam'];
const L = new Function(NAMES.map(extract).join('\n') + `\nreturn { ${NAMES.join(', ')} };`)();

// A point (and a height in metres) on screen for the camera {center, zoom, pitch, bearing, padding}.
function project(cam, W, H, pt, hm = 0) {
  const k = 2 ** cam.zoom, a = L.wadMerc(pt), c = L.wadMerc(cam.center), b = cam.bearing * Math.PI / 180, t = cam.pitch * Math.PI / 180;
  const dx = (a[0] - c[0]) * k, dy = (a[1] - c[1]) * k, u = dx * Math.cos(b) + dy * Math.sin(b), f = -(-dx * Math.sin(b) + dy * Math.cos(b));
  const h = hm / L.wadMpp({ zoom: cam.zoom, lat: cam.center[1] }), D = 1.5 * H, depth = f * Math.sin(t) + D - h * Math.cos(t), up = f * Math.cos(t) + h * Math.sin(t);
  const p = cam.padding, cx = p.left + (W - p.left - p.right) / 2, cy = p.top + (H - p.top - p.bottom) / 2;
  return { x: cx + u * D / depth, y: cy - up * D / depth };
}

console.log('\nThe fit\'s box at a bearing (a 2° × 0.2° strip at 53° N, a 1600×800 free screen)');
const strip = { type: 'Polygon', coordinates: [[[6, 53], [8, 53], [8, 53.2], [6, 53.2], [6, 53]]] }, P0 = { top: 0, bottom: 0, left: 0, right: 0 };
const a0 = L.wadMerc([6, 53]), a1 = L.wadMerc([8, 53.2]), mid = [(a0[0] + a1[0]) / 2, (a0[1] + a1[1]) / 2], fits = {};   // the box centre in Mercator
for (const b of [0, 32, 90]) {
  const f = fits[b] = L.wadFitCam(strip, { center: [7, 53.1], zoom: 3, pitch: 40, bearing: b }, true, 1600, 800, P0), m = L.wadMerc(f.center);
  check(Math.hypot(m[0] - mid[0], m[1] - mid[1]) < 1e-9, `bearing ${b}: the box centre turned back is the strip's centre (${f.center.map(x => x.toFixed(5)).join(', ')}), zoom ${f.zoom.toFixed(2)}`);
}
const east = project(fits[90], 1600, 800, [8, 53.1]), ctr = project(fits[90], 1600, 800, [7, 53.1]);
check(fits[90].zoom < fits[0].zoom - 0.5 && east.y < ctr.y - 100 && Math.abs(east.x - ctr.x) < 1, `bearing 90: the strip stands upright (zoom ${fits[90].zoom.toFixed(2)} < ${fits[0].zoom.toFixed(2)}), its east end at the top (y ${east.y.toFixed(0)} vs centre ${ctr.y.toFixed(0)})`);
check(/wadCols\([^)]*o\.colLoc/.test(extract('wadFit')), 'wadFit sizes the focus column with the fit\'s camera (wadCols(…, o.colLoc, …))');

console.log('\nThe rebuilt focus column after a tap: its top inside the free part of the screen');
const ctx = {}; vm.createContext(ctx); vm.runInContext(readFileSync(`${dir}/config.js`, 'utf8'), ctx);
const chapter = id => ctx.config.chapters.find(c => c.id === id);
const files = { broad: 'units_broader', default: 'units_default', narrow: 'units_narrow_pop' };
const views = [['phone, card open', 390, 844, false, { top: 10, left: 10, right: 10, bottom: Math.round(0.45 * 844) + 32 }],
  ['phone, strip', 390, 844, false, { top: 10, left: 10, right: 10, bottom: 70 + 32 }],
  ['laptop', 1280, 800, true, { top: 30, left: 512, right: 30, bottom: 300 + 36 }]];
for (const [ch, file] of Object.entries(files)) {
  const s = L.wadSet(JSON.parse(readFileSync(`data/${file}.geojson`, 'utf8')).features), loc = chapter(ch).location, sqrt = ch === 'narrow';
  for (const [name, W, H, wide, pad] of views) {
    let out = [], camOff = 0, zs = [], floor = 0, cap = 0;
    s.items.forEach((d, i) => {
      const f = L.wadFitCam(d.g, loc, wide, W, H, pad), h = L.wadCols(s.items, f.colLoc, wide, H, sqrt)[0].features[i].properties.h;
      const px = L.wadColPx(d.area, s.max, H, sqrt), shown = h * Math.sin(f.pitch * Math.PI / 180) / L.wadMpp({ zoom: f.zoom, lat: f.center[1] });
      if (Math.abs(shown / px - 1) > 0.02) camOff++;   // the column sized for another zoom than the fit's
      const top = project(f, W, H, d.at, h), foot = project(f, W, H, d.at);
      if (!(top.y >= pad.top && top.x >= pad.left && top.x <= W - pad.right && foot.y <= H - pad.bottom)) out.push(`${d.name} (top ${top.y.toFixed(0)}, foot ${foot.y.toFixed(0)})`);
      zs.push(f.zoom); if (f.zoom <= loc.zoom - (wide ? 0 : 1.2) + 1e-9) floor++; if (f.zoom >= 10.9 - 1e-9) cap++;
    });
    zs.sort((a, b) => a - b);
    check(camOff === 0, `${ch}, ${name}: every rebuilt column is ~${'20 % of the screen'} high at the fit's zoom (zoom ${zs[0].toFixed(1)}-${zs[zs.length - 1].toFixed(1)}, ${floor} at the chapter's zoom, ${cap} at 10.9)`);
    check(out.length === 0, `${ch}, ${name}: ${s.items.length - out.length} of ${s.items.length} column tops and feet in the free part${out.length ? ': outside ' + out.slice(0, 6).join('; ') + (out.length > 6 ? ' …' : '') : ''}`);
  }
}

console.log('\nSelection colours (CIE ΔE2000 ≥ 25 from the hover colour and every fill and line colour of the chapter)');
function lab(hex) {
  const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map(v => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  const xyz = [(0.4124 * c[0] + 0.3576 * c[1] + 0.1805 * c[2]) / 0.95047, 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2], (0.0193 * c[0] + 0.1192 * c[1] + 0.9505 * c[2]) / 1.08883];
  const f = xyz.map(t => t > 216 / 24389 ? Math.cbrt(t) : (24389 / 27 * t + 16) / 116);
  return [116 * f[1] - 16, 500 * (f[0] - f[1]), 200 * (f[1] - f[2])];
}
function dE(h1, h2) {   // CIEDE2000 (Sharma, Wu and Dalal 2005)
  const [L1, a1, b1] = lab(h1), [L2, a2, b2] = lab(h2), r = Math.PI / 180, Cb = (Math.hypot(a1, b1) + Math.hypot(a2, b2)) / 2;
  const G = 0.5 * (1 - Math.sqrt(Cb ** 7 / (Cb ** 7 + 25 ** 7))), A1 = (1 + G) * a1, A2 = (1 + G) * a2, C1 = Math.hypot(A1, b1), C2 = Math.hypot(A2, b2);
  const hh = (b, a) => { const h = Math.atan2(b, a) / r; return h < 0 ? h + 360 : h; }, H1 = hh(b1, A1), H2 = hh(b2, A2);
  let dh = H2 - H1; if (C1 * C2 === 0) dh = 0; else if (dh > 180) dh -= 360; else if (dh < -180) dh += 360;
  const dL = L2 - L1, dC = C2 - C1, dH = 2 * Math.sqrt(C1 * C2) * Math.sin(dh / 2 * r), Lb = (L1 + L2) / 2, Cp = (C1 + C2) / 2;
  let Hb = H1 + H2; if (C1 * C2 !== 0) Hb = Math.abs(H1 - H2) <= 180 ? Hb / 2 : (Hb < 360 ? (Hb + 360) / 2 : (Hb - 360) / 2);
  const T = 1 - 0.17 * Math.cos((Hb - 30) * r) + 0.24 * Math.cos(2 * Hb * r) + 0.32 * Math.cos((3 * Hb + 6) * r) - 0.2 * Math.cos((4 * Hb - 63) * r);
  const SL = 1 + 0.015 * (Lb - 50) ** 2 / Math.sqrt(20 + (Lb - 50) ** 2), SC = 1 + 0.045 * Cp, SH = 1 + 0.015 * Cp * T;
  const RT = -2 * Math.sqrt(Cp ** 7 / (Cp ** 7 + 25 ** 7)) * Math.sin(60 * Math.exp(-(((Hb - 275) / 25) ** 2)) * r);
  return Math.sqrt((dL / SL) ** 2 + (dC / SC) ** 2 + (dH / SH) ** 2 + RT * (dC / SC) * (dH / SH));
}
const hex = c => c.length === 4 ? '#' + [...c.slice(1)].map(x => x + x).join('') : c.slice(0, 7);
check(Math.abs(dE('#7d3ac8', '#0072B2') - 27.9) < 0.1 && Math.abs(dE('#3ddbb0', '#b4d3e8') - 26.7) < 0.1, `ΔE2000 matches the plan's figures (light violet vs ses-default ${dE('#7d3ac8', '#0072B2').toFixed(1)}, dark teal vs z24 ${dE('#3ddbb0', '#b4d3e8').toFixed(1)})`);
for (const theme of ['light', 'dark']) {
  // config.js and layers.js as the page runs them, with a stub document: their colours, chapters and the selection colour.
  const el = () => ({ style: {}, appendChild() {}, classList: { add() {}, toggle() {} } });
  const c = { WADDEN_THEME: theme, document: { createElement: el, head: el(), addEventListener() {}, getElementById() { return null; } }, Image: function () {} };
  c.window = c; c.addEventListener = () => {}; vm.createContext(c);
  vm.runInContext(readFileSync(`${dir}/config.js`, 'utf8'), c); vm.runInContext(src, c);
  const col = {};
  for (const m of src.matchAll(/\b(?:fill|line)\('([\w-]+)', '[\w-]+', ([^,)]+)/g)) col[m[1]] = [vm.runInContext(m[2], c)];
  for (const ch of Object.keys(c.WAD_COLS)) col['wad-col-' + ch] = [c.WAD_COLS[ch][1]];
  col['people-3d'] = c.PEOPLE_RAMP;
  for (const ch of ['broad', 'broad-nh', 'default', 'narrow', 'people', 'explore']) {
    const sel = c.wadSelColor(ch), shown = c.config.chapters.find(x => x.id === ch).onChapterEnter.filter(l => l.opacity > 0 && !/^wad-colf-/.test(l.layer)).map(l => l.layer);
    const missing = shown.filter(id => !col[id]);
    let low = { d: Infinity }; for (const [id, cs] of [['hover', [c.WAD_HOVER]], ...shown.map(id => [id, col[id] || []])]) for (const x of cs) { const d = dE(sel, hex(x)); if (d < low.d) low = { d, id, x }; }
    check(!missing.length && low.d >= 25, `${theme} ${ch}: ${sel}, lowest ΔE ${low.d.toFixed(1)} against ${low.id} ${low.x}${missing.length ? '; no colour known for ' + missing.join(', ') : ''}`);
  }
}

console.log(fails ? `\n${fails} check(s) failed` : '\nAll checks passed');
process.exit(fails ? 1 : 0);
