// Round 5 checks without a browser (docs/round5-plan.md §4): round 4's checks on v5, without the text-box padding round 5
// removed, plus the new phone chapter padding and the v5 pages' scripts. The area, coast-order and column-size functions are taken from
// v5/layers.js itself (extracted by name and evaluated, not copied, so they can't drift) and run on the data files:
//  - the outline areas summed per data file, next to the story's land figures (config.js);
//  - the first and last five areas in coast order, the walk length and its long steps;
//  - every column point inside its area;
//  - the tallest and the median column per chapter in screen pixels at a laptop (1440×900) and a phone (390×844) view: a
//    target, not measured (it is the formula that set the sizes);
//  - the phone chapter padding (wadChapterPad) keeps top + bottom inside the screen for a hidden, folded, open or lifted legend;
//  - each column chapter names exactly its own column and focus layer at opacity 1 (config.js), the compare pages (v4 | v5) and
//    the v5 pages' own scripts.
// Usage: node tools/check-round5.mjs [folder=v5]   (also v6, round 6: the same checks, slider v5 | v6)
//   (Node 18+). Exit code 1 on a failure.
import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';

const dir = process.argv[2] || 'v5', prev = 'v' + (Number(dir.slice(1)) - 1);   // v6: the slider is v5 | v6
const src = readFileSync(`${dir}/layers.js`, 'utf8');
let fails = 0;
const check = (ok, msg) => { if (!ok) fails++; console.log((ok ? 'ok   ' : 'FAIL ') + msg); };

// The text of `function name(` … its closing brace, or `var NAME = [` … its closing bracket.
function extract(name) {
  const fn = src.indexOf(`\nfunction ${name}(`), v = src.indexOf(`\nvar ${name} = `), at = fn >= 0 ? fn : v;
  if (at < 0) throw new Error(`${name} not found in ${dir}/layers.js`);
  const open = fn >= 0 ? '{' : '[', close = fn >= 0 ? '}' : ']';
  let i = src.indexOf(open, at), depth = 0;
  for (; i < src.length; i++) { if (src[i] === open) depth++; else if (src[i] === close && --depth === 0) break; }
  return src.slice(at + 1, i + 1) + (fn >= 0 ? '' : ';');
}
const NAMES = ['WAD_COAST', 'wadLargest', 'wadCentre', 'wadRingArea', 'wadArea', 'wadInside', 'wadColumnAt', 'wadCoastS', 'wadSet',
  'wadView', 'wadMpp', 'wadColPx', 'wadColWidth', 'wadCols', 'wadChapterPad'];
const L = new Function(NAMES.map(extract).join('\n') + `\nreturn { ${NAMES.join(', ')} };`)();

// config.js, evaluated as the page does (light theme): the chapters' views and layers.
const ctx = {}; vm.createContext(ctx); vm.runInContext(readFileSync(`${dir}/config.js`, 'utf8'), ctx);
const chapter = id => ctx.config.chapters.find(c => c.id === id);

const fmt = n => Math.round(n).toLocaleString('en-GB');
const files = { broader: ['units_broader', 29010, 'broad'], default: ['units_default', 24875, 'default'], narrow: ['units_narrow_pop', 15712, 'narrow'] };
const sets = {};
console.log('\nAreas from the outlines, summed, next to the story\'s land figures (config.js)');
for (const [k, [file, story]] of Object.entries(files)) {
  const fs = JSON.parse(readFileSync(`data/${file}.geojson`, 'utf8')).features;
  const s = sets[k] = L.wadSet(fs);
  const sum = s.items.reduce((a, d) => a + d.area, 0), off = 100 * (sum - story) / story;
  check(Math.abs(off) < 1, `${file}: ${fs.length} areas, ${fmt(sum)} km² vs ${fmt(story)} km² in the story (${off >= 0 ? '+' : ''}${off.toFixed(2)} %); largest ${fmt(s.max)}, average ${fmt(s.avg)} km²`);
}

console.log('\nCoast order (Den Helder → Esbjerg)');
const km = (a, b) => Math.hypot((a[0] - b[0]) * 111 * Math.cos(53.8 * Math.PI / 180), (a[1] - b[1]) * 111);
for (const [k, s] of Object.entries(sets)) {
  const names = s.order.map(i => s.items[i].name), at = s.order.map(i => s.items[i].at);
  let walk = 0, long = [];
  for (let i = 1; i < at.length; i++) { const d = km(at[i - 1], at[i]); walk += d; if (d > 40) long.push(`${names[i - 1]} → ${names[i]} ${Math.round(d)} km`); }
  console.log(`  ${k}: first ${names.slice(0, 5).join(', ')}`);
  console.log(`  ${' '.repeat(k.length)}  last  ${names.slice(-5).join(', ')}`);
  console.log(`  ${' '.repeat(k.length)}  walk ${fmt(walk)} km, ${long.length} steps over 40 km${long.length ? ': ' + long.join('; ') : ''}`);
  const first = s.items[s.order[0]].p.country, lastC = s.items[s.order[s.order.length - 1]].p.country;
  check(first === 'NL' && lastC === 'DK', `${k}: starts in the Netherlands (${first}) and ends in Denmark (${lastC})`);
  check(new Set(s.order).size === s.items.length && s.order.every((i, p) => s.pos[i] === p), `${k}: order and position agree, every area once`);
}

console.log('\nColumn points');
for (const [k, [file]] of Object.entries(files)) {
  const fs = JSON.parse(readFileSync(`data/${file}.geojson`, 'utf8')).features;
  const moved = fs.filter(f => !L.wadInside(L.wadCentre(f.geometry), f.geometry)).map(f => f.properties.name);
  const outside = fs.filter((f, i) => !L.wadInside(sets[k].items[i].at, f.geometry)).map(f => f.properties.name);
  console.log(`  ${k}: ${moved.length} moved inside (centre of the largest part lies outside): ${moved.join('; ') || 'none'}`);
  check(outside.length === 0, `${k}: every column stands inside its area${outside.length ? ' (outside: ' + outside.join(', ') + ')' : ''}`);
}

console.log('\nColumn sizes in screen pixels (target, not measured: the same formula that set the sizes)');
const COLS = { broad: 'broader', 'broad-nh': 'broader', default: 'default', narrow: 'narrow' };
for (const [view, W, H, wide] of [['laptop', 1440, 900, true], ['phone', 390, 844, false]]) {
  for (const [ch, k] of Object.entries(COLS)) {
    const s = sets[k], loc = chapter(ch).location, sqrt = ch === 'narrow', v = L.wadView(loc, wide);
    const px = s.items.map(d => L.wadColPx(d.area, s.max, H, sqrt)).sort((a, b) => a - b);
    const g = L.wadCols(s.items, loc, wide, H, sqrt), hm = g[0].features.map(f => f.properties.h).sort((a, b) => a - b);
    const tiny = px.filter(p => p < 5).length;
    console.log(`  ${view} ${W}×${H}, ${ch} (zoom ${v.zoom.toFixed(2)}, pitch ${v.pitch}): tallest ${px[px.length - 1].toFixed(0)} px (${(hm[hm.length - 1] / 1000).toFixed(1)} km), ` +
      `median ${px[px.length >> 1].toFixed(1)} px, width ${L.wadColWidth(wide, sqrt)} px (${Math.round(L.wadColWidth(wide, sqrt) * L.wadMpp(v))} m), ${tiny} under 5 px`);
    check(Math.abs(px[px.length - 1] - 0.2 * H) < 0.5 && (!sqrt || px[0] >= 12), `${view} ${ch}: tallest is 20 % of the screen${sqrt ? ', none under the 12 px floor' : ''}`);
  }
}

console.log('\nPhone chapter padding (wadChapterPad): the room below the legend\'s top edge + 8 px, inside the screen');
for (const H of [667, 844]) {
  // legend top: hidden or empty (0), folded (54 px high, 12 px up), open (24 %), folded and lifted by the open credits, taller than allowed, below the screen
  for (const [what, top, want] of [['hidden', 0, 10], ['folded', H - 12 - 54, 74], ['open 24 %', Math.round(H * 0.76) - 12, null], ['lifted', H - 70 - 54, 132],
    ['too tall', 40, Math.round(H * 0.4)], ['below the screen', H + 20, 10]]) {
    const p = L.wadChapterPad(H, top), w0 = want ?? Math.round(H - top + 8);
    // v25+: the subject sits in the top half (bottom at least half the screen); the legend room stays in legendBottom.
    const r25 = Number(dir.slice(1)) >= 25, w = r25 ? Math.max(w0, Math.round(H * 0.5)) : w0;
    check(p.top + p.bottom < H - 50 && p.bottom >= 10 && p.bottom === w && (!r25 || p.legendBottom === w0) && p.left === 10 && p.right === 10,
      `H ${H}, legend ${what} (top ${top}): top ${p.top}, bottom ${p.bottom} (want ${w})`);
  }
}

console.log('\nChapters and layers (config.js)');
const ids = ['broad', 'broad-nh', 'default', 'narrow'].flatMap(c => [`wad-col-${c}`, `wad-colf-${c}`]);
check(ids.every(id => ctx.ALL_LAYERS.includes(id)), 'ALL_LAYERS holds the 8 column and focus layers');
for (const c of ctx.config.chapters) {
  const on = c.onChapterEnter.filter(l => /^wad-colf?-/.test(l.layer) && l.opacity > 0).map(l => `${l.layer}@${l.opacity}`).sort();
  const want = COLS[c.id] ? [`wad-col-${c.id}@1`, `wad-colf-${c.id}@1`] : [];
  if (COLS[c.id] || on.length) check(JSON.stringify(on) === JSON.stringify(want), `${c.id}: columns on = ${on.join(', ') || 'none'}`);
}
check(ctx.config.chapters.filter(c => !COLS[c.id]).every(c => !c.onChapterEnter.some(l => /^wad-colf?-/.test(l.layer) && l.opacity > 0)), 'no other chapter shows a column layer');

console.log('\nCompare pages');
for (const [page, left, right] of [['compare.html', `../${prev}/index.html`, 'index.html'], ['compare-dark.html', `../${prev}/dark.html`, 'dark.html']]) {
  if (!existsSync(`${dir}/${page}`)) { console.log(`skip ${page}: none in this round (no slider pages since round 12)`); continue; }
  const h = readFileSync(`${dir}/${page}`, 'utf8'), frames = [...h.matchAll(/<iframe[^>]* src="([^"]+)"/g)].map(m => m[1]);
  check(JSON.stringify(frames) === JSON.stringify([left, right]), `${page}: frames fixed to ${frames.join(' | ')}`);
  check(!/location\.(search|hash)|URLSearchParams/.test(h), `${page}: no URL from outside becomes a frame`);
  let ok = true; try { new Function(h.match(/<script>([\s\S]*?)<\/script>/)[1]); } catch (e) { ok = e.message; }
  check(ok === true, `${page}: its script parses${ok === true ? '' : ' (' + ok + ')'}`);
}

console.log(`\n${dir} pages load their own scripts (behind <base href="../">)`);
for (const page of ['index.html', 'dark.html']) {
  const h = readFileSync(`${dir}/${page}`, 'utf8'), srcs = [...h.matchAll(/<script src="(\.\/v\d+\/[^"]+)"/g)].map(m => m[1]);
  const want = (+dir.slice(1) >= 27 ? [`./${dir}/i18n.js`] : []).concat([`./${dir}/config.js`, `./${dir}/layers.js`]);   // v27: the language loader first
  check(JSON.stringify(srcs) === JSON.stringify(want), `${page}: ${srcs.join(', ')}`);
}

console.log(fails ? `\n${fails} check(s) failed` : '\nAll checks passed');
process.exit(fails ? 1 : 0);
