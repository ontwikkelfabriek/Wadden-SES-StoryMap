// Adds population and density to the narrow municipalities (round 2, point 12: "Where the people live").
// Reads GISCO's LAU 2024 table (the same year as our units), matches each unit of data/units_narrow.geojson on
// country + name, checks the result and writes data/units_narrow_pop.geojson with `pop` and `dens` (people per km²).
//
// Usage: node tools/join-pop.mjs            (Node 22+; the CSV is downloaded once to tmp/, which git ignores)
// Source: Eurostat/GISCO, LAU 2024. Population figures: Eurostat copyright notice (reuse with the source credited);
// boundaries: GISCO download rules (© EuroGeographics for the administrative boundaries).
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const URL = 'https://gisco-services.ec.europa.eu/distribution/v2/lau/csv/LAU_RG_01M_2024_4326.csv';
const CSV = 'tmp/lau2024.csv', IN = 'data/units_narrow.geojson', OUT = 'data/units_narrow_pop.geojson';

// Names with more than one LAU row in their country, matched by hand (7 Dec 2026): the unit's bounding-box centre
// lies in the Kreis whose AGS district code is GISCO_ID.slice(3, 8). Keyed by feature index in units_narrow.geojson
// (three units are all called "Neuenkirchen"; data/ files are never edited, so the index is stable).
const BY_HAND = {
    18: 'DE_03452012',  // Ihlow, Aurich
    74: 'DE_03359033',  // Neuenkirchen, Stade
    78: 'DE_03359039',  // Steinkirchen, Stade
    84: 'DE_03352038',  // Neuenkirchen, Cuxhaven
    159: 'DE_01051012', // Buchholz, Dithmarschen
    186: 'DE_01051065', // Lehe, Dithmarschen
    196: 'DE_01056028', // Holm, Pinneberg
    206: 'DE_01051075', // Neuenkirchen, Dithmarschen
    209: 'DE_01051078', // Nindorf, Dithmarschen
    268: 'DE_01054052', // Horstedt, Nordfriesland
    281: 'DE_01054086', // Neukirchen, Nordfriesland
    291: 'DE_03455025'  // Bockhorn, Friesland
};
// GISCO writes a missing value as 0; only these two islands really have nobody living on them.
const UNINHABITED = ['Nordseeinsel Memmert, gemfr. Gebiet', 'Insel Lütje Hörn, gemfr. Gebiet'];

if (!existsSync(CSV)) {
    mkdirSync('tmp', { recursive: true });
    const r = await fetch(URL); if (!r.ok) throw new Error('download failed: ' + r.status);
    writeFileSync(CSV, Buffer.from(await r.arrayBuffer()));
}
// Names contain quoted commas but no escaped quotes, so a small quote-aware split is enough.
function split(line) { const o = []; let c = '', q = false; for (const ch of line) { if (ch === '"') q = !q; else if (ch === ',' && !q) { o.push(c); c = ''; } else c += ch; } o.push(c); return o; }
const [head, ...lines] = readFileSync(CSV, 'utf8').split(/\r?\n/).filter(Boolean);
const col = Object.fromEntries(split(head).map((h, i) => [h, i]));
const rows = lines.map(split).map(r => ({ id: r[col.GISCO_ID], cc: r[col.CNTR_CODE], name: r[col.LAU_NAME], pop: +r[col.POP_2024], dens: +r[col.POP_DENS_2024] }));
const byName = {}, byId = {};
rows.forEach(r => { (byName[r.cc + '|' + r.name] ||= []).push(r); byId[r.id] = r; });

const units = JSON.parse(readFileSync(IN, 'utf8'));
const errors = [], used = new Set();
units.features.forEach((f, i) => {
    const p = f.properties, cands = byName[p.country + '|' + p.name] || [];
    const row = BY_HAND[i] ? (cands.some(r => r.id === BY_HAND[i]) ? byId[BY_HAND[i]] : null) : (cands.length === 1 ? cands[0] : null);
    if (!row) return errors.push(`${i} ${p.name}: ${cands.length} candidates${BY_HAND[i] ? ', hand match not among them' : ''}`);
    if (cands.length > 1 && !BY_HAND[i]) return errors.push(`${i} ${p.name}: ambiguous, not in BY_HAND`);
    if (used.has(row.id)) errors.push(`${i} ${p.name}: ${row.id} used twice`);
    used.add(row.id);
    if (!Number.isFinite(row.pop) || !Number.isFinite(row.dens) || row.pop < 0 || row.dens < 0) errors.push(`${i} ${p.name}: bad figures`);
    if ((row.pop === 0 || row.dens === 0) && !UNINHABITED.includes(p.name)) errors.push(`${i} ${p.name}: 0 (missing value?)`);
    p.pop = row.pop; p.dens = Math.round(row.dens * 10) / 10;
});
if (errors.length) { console.error('FAIL\n' + errors.join('\n')); process.exit(1); }
writeFileSync(OUT, JSON.stringify(units));

// The figures the story uses.
const ps = units.features.map(f => f.properties), sum = a => a.reduce((s, p) => s + p.pop, 0);
const hamburg = ps.filter(p => /^Hamburg\b/.test(p.name)), lived = ps.filter(p => p.pop > 0).sort((a, b) => b.dens - a.dens);
const q = k => lived[Math.floor((lived.length - 1) * (1 - k))].dens;
console.log(`PASS: ${ps.length} units, ${used.size} LAU rows, each used once (${Object.keys(BY_HAND).length} by hand)`);
console.log(`people: ${sum(ps)}; Hamburg ${sum(hamburg)} (${hamburg.map(p => p.name)}); without Hamburg ${sum(ps.filter(p => !hamburg.includes(p)))}`);
console.log('densest:', lived.slice(0, 6).map(p => `${p.name} ${p.dens}`).join('; '));
console.log('emptiest inhabited:', lived.slice(-3).map(p => `${p.name} ${p.dens} (${p.pop} people)`).join('; '));
console.log(`density quantiles: median ${q(0.5)}, p75 ${q(0.75)}, p90 ${q(0.9)}, p95 ${q(0.95)}, p98 ${q(0.98)}`);
