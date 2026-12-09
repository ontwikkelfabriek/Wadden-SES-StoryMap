// Wadden SES Portal – project layers for the MapLibre storytelling template.
// index.html calls addWaddenLayers(map) once the basemap has loaded.
// Every layer starts at opacity 0; the chapters in config.js fade them in and out.

var WADDEN_DARK_MAP = (typeof WADDEN_THEME !== 'undefined' && WADDEN_THEME === 'dark');
var WADDEN_COLORS = {
    units: '#fce4ac', unitsEdge: '#bea064',
    // Feedback 11: on the blue-grey light sea the blue fills need a stronger colour.
    // Feedback 14: in the dark version the 12/24 NM and 10 km zones need lighter colours to be seen.
    wsr: WADDEN_DARK_MAP ? '#5b97c4' : '#2f6d9e',
    z12: WADDEN_DARK_MAP ? '#7fb6dc' : '#23577a',
    z24: WADDEN_DARK_MAP ? '#b4d3e8' : '#4d7c99',
    baptist: WADDEN_DARK_MAP ? '#3fb3a3' : '#2f8f83',
    coast: WADDEN_DARK_MAP ? '#e8964f' : '#b5651d',
    broad: '#CC79A7', def: WADDEN_DARK_MAP ? '#56B4E9' : '#0072B2', narrow: '#D55E00'
};

// Legend entries: [label, swatch style]
var C = WADDEN_COLORS;
var UNITS_ALPHA = WADDEN_DARK_MAP ? 0.55 : 0.9;   // Feedback 14: same cap as the map (config.js, chapter())
// Ecological quality ramp, degraded -> intact. Feedback 15: in the dark version the raster is inverted and hue-rotated
// (see addWaddenLayers), so intact areas are the brightest; these are the same colours after that change.
var EQ_RAMP = WADDEN_DARK_MAP ? ['#0a030b', '#163e16', '#245e24', '#3b8b3a', '#5fbe5c', '#8ee08b', '#b4ffbf']
                              : ['#f7fcf5', '#c7e9c0', '#a1d99b', '#74c476', '#41ab5d', '#238b45', '#00441b'];
// Round 2: the tidal flats in sand (point 10); people per km² in the narrow orange, light to dark (on the dark map dark
// to bright, so the emptiest places don't shine), with height and colour stopping at the cap (point 12).
var FLATS_HI = WADDEN_DARK_MAP ? '#9a8659' : '#e3c98d';
var PEOPLE_CAP = 500, PEOPLE_M = 30;   // people per km² where blocks stop; metres of height per person per km²
var PEOPLE_RAMP = WADDEN_DARK_MAP ? ['#4a2c17', '#b9571a', '#ffa257'] : ['#fde7d3', '#ec8a3c', '#a84500'];
function fillSwatch(color, alpha, edge) { return 'background:' + rgba(color, alpha) + (edge ? ';box-shadow:inset 0 0 0 1.5px ' + edge : ''); }
function colSwatch(color) { return 'height:18px;background:linear-gradient(90deg,transparent 10px,' + color + ' 10px,' + color + ' 16px,transparent 16px)'; }   // round 4: a column
function lineSwatch(color, dash, width) { return 'height:0;border-radius:0;border-top:' + (width || 3) + 'px ' + (dash || 'solid') + ' ' + color; }
function rgba(hex, a) { var n = parseInt(hex.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')'; }

var LEGEND_ITEMS = {
    wsr: ['WSR by height (−10 m to +5 m)', fillSwatch(C.wsr, .35, C.wsr)],
    wsrLine: ['WSR by height (outline)', lineSwatch(C.wsr, 'solid', 2)],
    eq: ['Ecological quality: 0 (degraded) → 1 (intact)', 'background:linear-gradient(90deg,' + EQ_RAMP.join(',') + ');box-shadow:inset 0 0 0 1px ' + (WADDEN_DARK_MAP ? '#555' : '#bbb') + ';flex-basis:60px'],
    unitsDef: ['Default units (NUTS 3 / LAU)', fillSwatch(C.units, UNITS_ALPHA, C.unitsEdge)],
    munis: ['Municipalities (LAU)', lineSwatch(C.unitsEdge, 'solid', 1)],
    nm12: ['12 nautical miles', lineSwatch(C.z12, 'dashed', 2)],
    nm24: ['24 nautical miles', lineSwatch(C.z24, 'dotted', 2.5)],
    units: ['SES land units', fillSwatch(C.units, UNITS_ALPHA, C.unitsEdge)],
    sea24: ['Sea: up to 24 NM', fillSwatch(C.z24, .3)],
    sea12: ['Sea: up to 12 NM', fillSwatch(C.z12, .28)],
    baptist: ['Sea: Wadden Sea (Baptist et al. 2019)', fillSwatch(C.baptist, .35, C.baptist)],
    coast: ['10 km from the coastline', fillSwatch(C.coast, .18, C.coast)],
    broad: ['Broad SES (dashed)', lineSwatch(C.broad, 'dashed', 5)],
    def: ['Default SES (solid)', lineSwatch(C.def, 'solid', 4)],
    narrow: ['Narrow SES (dotted)', lineSwatch(C.narrow, 'dotted', 4)],
    // Motion and 3D (Dec 2026): ghosts of the previous definition, the stacked plates, the Harlingen close-up.
    ghostBroad: ['Broad SES, for comparison (faint)', lineSwatch(rgba(C.broad, .45), 'dashed', 4)],
    ghostDef: ['Default SES, for comparison (faint)', lineSwatch(rgba(C.def, .45), 'solid', 3)],
    plateBroad: ['Broad SES (bottom plate)', fillSwatch(C.broad, .8)],
    plateDef: ['Default SES (middle plate)', fillSwatch(C.def, .8)],
    plateNar: ['Narrow SES (top plate)', fillSwatch(C.narrow, .8)],
    aerial: ['Aerial photo © Beeldmateriaal Nederland / PDOK', 'background:linear-gradient(135deg,#6f7d55,#a9a37c 45%,#8b6f5a)'],
    flats: ['Tidal flats, beaches and wetlands', fillSwatch(FLATS_HI, .9)],
    wadSea: ['Wadden Sea (Baptist et al. 2019)', fillSwatch(C.baptist, .12, C.baptist)],
    people: ['People per km², 0 → ≥ ' + PEOPLE_CAP + ' (height and colour)', 'background:linear-gradient(90deg,' + PEOPLE_RAMP.join(',') + ');flex-basis:60px'],
    buildings: ['Buildings in 3D (OpenStreetMap heights)', fillSwatch(WADDEN_DARK_MAP ? '#8a9196' : '#c9ced2', 1, WADDEN_DARK_MAP ? '#b9c0c4' : '#9aa2a8')],
    // Round 4: a column on every area (§2a); tap one, or its area, for its card.
    colBroad: ['Column height: area (km²)', colSwatch(C.broad)],
    colDef: ['Column height: area (km²)', colSwatch(C.def)],
    colNar: ['Column height: area, square-root scale', colSwatch(C.narrow)]
};

// Which legend each chapter shows (chapter id -> legend keys).
// config.js names these as callbacks: callback: 'legend_<chapter id>'
var CHAPTER_LEGENDS = {
    why: [],   // no legend on the first map: its one blue area is named in the text (the user, 8 Dec 2026)
    height: ['wsr'],
    quality: ['eq', 'wsrLine'],
    units: ['unitsDef', 'munis', 'wsr'],
    sea: ['nm12', 'nm24'],
    broad: ['units', 'sea24', 'broad', 'colBroad'],
    'default': ['units', 'sea12', 'def', 'ghostBroad', 'colDef'],
    narrow: ['units', 'baptist', 'coast', 'narrow', 'ghostDef', 'colNar'],
    flats: ['wadSea', 'flats'],
    people: ['people'],
    harlingen: ['aerial', 'buildings'],
    compare: ['plateBroad', 'plateDef', 'plateNar'],
    explore: ['broad', 'def', 'narrow', 'people']   // round 3: each key is a toggle (setLegend)
};

// Round 2 (point 18): a badge naming the definition on the map and its area. Laptops: top right (wadSetBadge);
// phones: the legend's first row, in place of its heading (CSS shows each only at its own size).
var WAD_BADGES = { broad: ['Broad · 65,304 km²', C.broad], def: ['Default · 47,667 km²', C.def], narrow: ['Narrow · 23,614 km²', C.narrow], all: ['All three', '#9aa2a8'] };
var wadBadge = null, wadLegendKeys = [];
// Round 5 (§2): on phones the legend is folded to its first line and a row of swatches until that line is tapped; the state
// lives here, since setLegend rewrites the legend on every chapter. (§1) wadCardOpen: the phone card shows its details
// (open by default, the user, 8 Dec 2026); folding it to the strip or opening it again is kept for every next card, by ‹ › or tap.
var wadLegendOpen = false, wadCardOpen = true, wadFocusY = 0;
// Round 3 (clicks): a click glided the camera (wadFocus), the one popup, which explore toggles the card describes, the
// hovered block, the map's +/− buttons, the explore toggles. Round 4: the figures per data file (null: loading, false:
// failed), the area in focus ({set, i, ch, at, h}) and the last card shown (kept across a resize).
var wadFocus = false, wadInfoFor = [], wadHoverId = null, wadNav = null, wadToggles = {};
var wadSets = { narrow: null, broader: null, 'default': null }, wadSel = null, wadCardArgs = null;
// Round 7 (§5): the current fit's request id (only its own moveend reveals the rebuilt column); each chapter's focus-column data at its own view.
var wadReq = 0, wadColF = {};
// Round 7 (§1): the part photos load as soon as the script runs, so the first fade never shows an empty gradient.
(config.chapters || []).forEach(function (c) { if (c.photo && window.Image) new Image().src = PHOTOS[c.photo].src; });
function wadSetBadge(key) {
    var el = document.getElementById('wad-badge'), b = WAD_BADGES[key];
    wadBadge = b ? key : null;
    if (!el || el.dataset.key === (wadBadge || '')) return;
    el.dataset.key = wadBadge || ''; clearTimeout(el.wadT); el.style.opacity = 0;   // fade out, then in with the new value
    if (b) el.wadT = setTimeout(function () { el.textContent = b[0]; el.style.borderLeftColor = b[1]; el.style.opacity = 1; }, el.textContent ? 300 : 0);
}
function wadLegendFold(leg, h) { wadLegendOpen = !wadLegendOpen; leg.classList.toggle('wad-folded', !wadLegendOpen); h.setAttribute('aria-expanded', wadLegendOpen); }
function setLegend(keys) {
    var el = document.getElementById('legend'), b = WAD_BADGES[wadBadge], tog = wadActive === 'explore';
    if (!el) return;
    wadLegendKeys = keys || [];
    // Round 5 (§2): the phone's first line (the badge row, else "Legend") folds and unfolds; folded, a row of up to 6 swatches.
    // A legend of one key is never folded: folded it would be a lone swatch with no words (the user, 8 Dec 2026).
    var fold = wadLegendKeys.length > 1, h = window.innerWidth <= 750 && fold ? ' wad-leg-h" role="button" tabindex="0" aria-expanded="' + wadLegendOpen + '"' : '"';
    el.classList.toggle('wad-folded', fold && !wadLegendOpen);
    // In explore each key is a toggle (round 3). Round 4: a click's info is in the card, no longer in the legend.
    el.innerHTML = (keys && keys.length) ? (b ? '<div class="wad-badge-row' + h + ' style="border-left-color:' + b[1] + '">' + b[0] + '</div><b>Legend</b>' : '<b class="' + h + '>Legend</b>') +
        '<div class="wad-sws">' + keys.slice(0, 6).map(function (k) { return '<span class="sw" style="' + LEGEND_ITEMS[k][1] + '"></span>'; }).join('') + '</div>' +
        keys.map(function (k) {
        var e = LEGEND_ITEMS[k], row = '<span class="sw" style="' + e[1] + '"></span><span>' + e[0] + '</span>';
        return tog ? '<label class="row"><input type="checkbox" data-wad="' + k + '"' + (wadToggles[k] ? ' checked' : '') + '>' + row + '</label>' : '<div class="row">' + row + '</div>';
    }).join('') + (tog ? '<a href="#compare" class="wad-back" data-wad="back">↑ Back to the story</a>' : '') : '';
}
Object.keys(CHAPTER_LEGENDS).forEach(function (id) {
    window['legend_' + id] = function () { setLegend(CHAPTER_LEGENDS[id]); };
});
window.legend_none = function () { setLegend([]); };

// Styles for the legend and the chapter panels (kept here so index.html stays as in the template).
(function addStyles() {
    var dark = (typeof WADDEN_DARK !== 'undefined' && WADDEN_DARK);
    var css = [
        // Michael 5: serif headings, clean sans-serif text, a size up (system fonts, nothing to download)
        ':root{--serif:"Iowan Old Style","Palatino Linotype",Palatino,Georgia,"Times New Roman",serif;',
        '--sans:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif}',
        'body{font-family:var(--sans)}',
        // Michael 3: a full-screen title page over a darkened map
        '#header{min-height:100vh;display:flex;flex-direction:column;justify-content:center;align-items:center;box-sizing:border-box;padding:8vh 6vw;position:relative;',
        'background:linear-gradient(180deg,rgba(10,32,45,.45),rgba(10,32,45,.78))' + (config.heroImage ? ',url(\'' + config.heroImage + '\') center/cover' : '') + ' !important;color:#fff !important;text-align:center}',
        '#header .wad-credit{position:absolute;right:14px;bottom:10px}',
        // Michael 4, round 7 (§1): the part pages. The step holds only its words, at its very top: white, in a dark translucent
        // panel (.wad-photo-text), so they read over the map as well as over the photo. 75vh of scroll while the photo holds (no
        // 45vh tail, no template 50vh padding). The step keeps .wad-photo-step (full opacity); its box loses the text-box look.
        '.step.wad-photo-step{opacity:1 !important;min-height:75vh;padding-bottom:0 !important}',
        '.step.wad-photo-step > div{background:none !important;padding:0 !important;border:0 !important;box-shadow:none !important;backdrop-filter:none !important;-webkit-backdrop-filter:none !important}',
        '.step.wad-photo-step p{margin:0}',
        // Round 11: the light theme's text box (.step > div.light, later in this list) painted a white band beside the panel.
        '.step.wad-photo-step > div.light,.step.wad-photo-step > div.dark{background:none !important;border:0 !important;box-shadow:none !important;backdrop-filter:none !important;-webkit-backdrop-filter:none !important}',
        '.wad-photo-text{color:#fff;max-width:760px;box-sizing:border-box;margin:0 5vw;border-radius:8px;background:rgba(12,22,30,.66);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);' +
            'box-shadow:0 6px 28px rgba(0,0,0,.25);text-shadow:0 1px 8px rgba(0,0,0,.35)}',
        '.wad-photo-text h2{font-family:var(--serif);font-size:clamp(2.1rem,5vw,3.8rem);line-height:1.08;margin:.2em 0 .35em}',
        '.wad-photo-text p{font-size:clamp(1rem,1.6vw,1.3rem) !important;line-height:1.5 !important;opacity:.95}',
        '.wad-part{font-size:13px;letter-spacing:.14em;text-transform:uppercase;opacity:.85}',
        '.wad-credit{position:absolute;right:14px;bottom:10px;font-size:11px;color:rgba(255,255,255,.85);text-shadow:0 1px 4px rgba(0,0,0,.6);max-width:60vw;text-align:right;line-height:1.3}',
        // The part's photo: one fixed backdrop above the map (z-index 0, after #map) and under every step's text (z-index 1 at
        // every width; sticky boxes on laptops, relative elsewhere). Its credit sits above the credit line, beside the (i);
        // on phones lower left.
        '#wad-backdrop{position:fixed;top:0;left:0;right:0;bottom:0;z-index:0;opacity:0;pointer-events:none;background-size:cover;background-position:center}',
        '#wad-backdrop .wad-credit{right:44px;bottom:24px}', '.step > div{z-index:1}', '.step.wad-photo-step > div{position:relative}',
        '@media (max-width:750px){.step > div{position:relative}#wad-backdrop .wad-credit{left:14px;right:auto;text-align:left}}',
        '#header h1{font-family:var(--serif);font-weight:700;font-size:clamp(2.4rem,6vw,4.6rem);line-height:1.08;max-width:18ch;padding:0 0 .35em !important;letter-spacing:-.01em;text-shadow:0 2px 18px rgba(0,0,0,.35)}',
        '#header h2{font-family:var(--sans);font-weight:400;font-size:clamp(1.05rem,2vw,1.45rem);max-width:38ch;opacity:.92;padding:0 0 1.6em !important}',
        '#header p{font-size:14px;line-height:1.6;opacity:.8;white-space:pre-line;padding:0 !important}',
        '#header::after{content:"Scroll to begin  \\2193";margin-top:6vh;font-size:13px;letter-spacing:.12em;text-transform:uppercase;opacity:.75}',
        '.step h3{font-family:var(--serif);font-size:1.7rem !important;line-height:1.2;font-weight:700;margin:.25em 0 .45em !important}',
        // Feedback 1: the template's ".step div {padding: 25px 50px}" made the photo pages wider than the screen; round 7: the panel's own padding.
        '.step .wad-photo-text{padding:24px 30px 26px}',
        // Feedback 5: inactive chapters (nearly) hidden, so the next title doesn't float faded over the map.
        '.step{opacity:0;transition:opacity .25s ease}', '.step.active{opacity:1;transition-duration:.45s}',   // round 16: a chapter you left is gone, not a faint ghost beside the next one
        '.step:not(.wad-photo-step) > div{opacity:calc(1 - var(--wad-bd, 0))}',   // round 12: hidden behind a part page's photo
        // Feedback 6: the chapter label above the title, in an accent colour.
        '.step .wad-tag{font-weight:600;letter-spacing:.09em}',
        // A few touches of colour in the text boxes (the user, 7 Dec): key terms, table heads, the stats in the chapter's colour.
        '.step b{color:' + (dark ? '#a8d8f5' : '#17496b') + '}',
        '.step th{color:' + (dark ? '#7cc4ff' : '#2f6d9e') + ';border-bottom:2px solid ' + (dark ? 'rgba(124,196,255,.45)' : 'rgba(47,109,158,.4)') + ' !important}',
        '.step td[style] b{color:inherit}', '.step td:first-child{font-weight:600;color:' + (dark ? '#cfe6f7' : '#17496b') + '}',
        '.step .wad-stats{border-top-color:var(--accent,currentColor) !important}', '.step .wad-stats b{color:var(--accent) !important}',
        // Feedback 9: the footer (sources) above the legend.
        '#footer{z-index:7 !important}',
        '#legend,#wad-badge{transition:opacity .3s ease}.wad-at-footer #legend,.wad-at-footer #wad-badge{opacity:0 !important;pointer-events:none}',   // round 14
        '.step div{font-size:17px !important;line-height:1.6 !important}',
        // Round 2 (point 25): the text of the map chapters in the titles' serif; tables, figures and labels stay sans.
        '.step:not(.wad-photo-step) > div{font-family:var(--serif)}', '.step table,.step .wad-stats,.step .wad-tag{font-family:var(--sans)}',
        // Round 2 (point 22): on laptops a map chapter's text box stays put while you scroll through the chapter. The scroll
        // room moves from the step's padding (where a sticky box can't move) to a spacer after the box; wadStickyTops sets top.
        '@media (min-width:751px){.step:not(.wad-photo-step){padding-bottom:0}.step:not(.wad-photo-step) > div{position:sticky;top:12vh}',
        '.step:not(.wad-photo-step)::after{content:"";display:block;height:50vh}.step.wad-marquee::after{height:110vh}#legend .wad-badge-row{display:none}}',
        '#wad-badge{position:fixed;top:14px;right:14px;z-index:6;opacity:0;transition:opacity .3s ease;pointer-events:none;font:600 13px/1.2 var(--sans);letter-spacing:.02em;' +
            'padding:7px 11px 7px 9px;border-left:3px solid transparent;border-radius:3px;box-shadow:0 2px 10px rgba(0,0,0,.15);' +
            (dark ? 'background:rgba(16,24,32,.85);color:#e8eef2}' : 'background:rgba(255,255,255,.9);color:#14232f}'),
        '#legend .wad-badge-row{font-weight:600;padding-left:7px;border-left:3px solid;margin-bottom:3px}',
        '@media (max-width:750px){#wad-badge{display:none}#legend .wad-badge-row + b{display:none}}',
        // Round 3: a click beside a text box reaches the map; the boxes of inactive map chapters (nearly invisible) let clicks through.
        '#features{pointer-events:none}', '.step > div{pointer-events:auto}', '.step:not(.active):not(.wad-photo-step) > div{pointer-events:none}',
        // Round 3: a screen of open map after the explore chapter; no dimming screen on a plain wheel (the hint is in the text);
        // the + / − buttons only on laptops (on a phone the legend covers the bottom left, and two fingers zoom).
        '@media (min-width:751px){#explore::after{height:100vh}}', '@media (max-width:750px){#explore{padding-bottom:100vh !important}.maplibregl-ctrl-bottom-left{display:none}}',
        '.maplibregl-cooperative-gesture-screen{display:none !important}',
        // Round 4 (§1): one card, like the text boxes: a serif title, the figures large in the chapter's colour, a bar row and a ×.
        // Laptops: round 7 (§7), the fixed card at the lower left of the free map (no more popup at the point clicked); phones: a sheet at the bottom (#wad-card).
        '.wad-card{position:relative;box-sizing:border-box;width:280px;max-width:100%;padding:12px 14px;font:13px/1.45 var(--sans);border-radius:8px;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);' +
            (dark ? 'background:rgba(16,24,32,.9);color:#e8eef2;border:1px solid rgba(255,255,255,.1)}' : 'background:rgba(255,255,255,.94);color:#333;border:1px solid rgba(0,0,0,.06);box-shadow:0 6px 28px rgba(20,40,60,.2)}'),
        '.wad-card h4{font:700 1.2rem/1.2 var(--serif);margin:0 24px 2px 0;color:' + (dark ? '#fff' : '#14232f') + '}', '.wad-sub{opacity:.7;margin-bottom:3px}',
        '.wad-figs{display:flex;border-top:2px solid var(--accent);margin:6px 0 2px}',
        '.wad-figs > div{flex:1;padding:4px 8px 0 0;font-size:11.5px;line-height:1.2;color:' + (dark ? '#a9b6bf' : '#666') + '}', '.wad-figs b{font-size:16px;color:var(--accent);margin-right:4px}',
        '.wad-note{font-size:12px;opacity:.8}',
        '.wad-bars{display:grid;grid-template-columns:auto 1fr auto;gap:2px 8px;align-items:center;margin-top:6px;font-size:11.5px}', '.wad-bars span{opacity:.75}',
        '.wad-bars i{display:block;height:7px;border-radius:2px;background:rgba(127,127,127,.2)}', '.wad-bars i i{background:var(--accent)}', '.wad-bars em{font-style:normal;text-align:right;font-variant-numeric:tabular-nums}',
        '.wad-card button{border:0;background:none;color:inherit;cursor:pointer;font-family:inherit}', '.wad-card .wad-x{position:absolute;top:4px;right:4px;font-size:20px;line-height:1;padding:4px 8px}',
        '.wad-nav{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:9px;font-size:12px}', '.wad-nav span{opacity:.7;text-align:center}',
        '.wad-nav button{font-size:22px;line-height:1;padding:2px 12px 4px;border-radius:4px;background:rgba(127,127,127,.15)}', '.wad-nav button:disabled{opacity:.25;cursor:default}',
        '.wad-plate{border-left:3px solid;padding-left:7px;margin-top:3px;font-weight:600}',
        // The card in a fixed place: the compare plates on laptops (lower left of the free map), and the sheet on phones.
        '#wad-card{position:fixed;z-index:8;display:none}', '#wad-card.wad-fixed{display:block;left:40vw;bottom:24px}',
        // Round 5 (§1): on phones a strip (name, main number, ‹ ›, ×); its top row opens the details (at most 45vh; only they scroll).
        // The strip takes no page scroll; the open details scroll on their own.
        '#wad-card.wad-sheet{display:block;left:8px;right:42px;bottom:22px;touch-action:none;animation:wadUp .3s ease}',
        '#wad-card.wad-sheet .wad-card{width:auto;padding:9px 12px 8px;display:flex;flex-direction:column;max-height:45vh}', '@keyframes wadUp{from{transform:translateY(16px);opacity:0}}',
        '.wad-head{display:flex;margin-right:26px}', '.wad-card .wad-fold{flex:1;min-width:0;padding:0;text-align:left;font-size:inherit}',
        '.wad-t{display:block;font:700 1.05rem/1.3 var(--serif);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:' + (dark ? '#fff' : '#14232f') + '}',
        '.wad-main{display:flex;justify-content:space-between;align-items:baseline;gap:8px;font-size:12px}', '.wad-main b{font-size:16px;color:var(--accent)}',
        'button.wad-fold .wad-main::after{content:"Details \\25B4";opacity:.65;font-size:11.5px}', '.wad-open button.wad-fold .wad-main::after{content:"Less \\25BE"}',
        '.wad-more{display:none}', '.wad-open .wad-more{display:block;flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y}',
        '#wad-card.wad-sheet .wad-nav{margin-top:6px}',
        // Round 29: the population chart in the card.
        // Round 44: the boats seen from the side, always upright, bow in the direction they sail on screen (no more "spaceships").
        '.wad-boat{pointer-events:none;line-height:0}.wad-boat > span{display:block;transition:transform .6s ease-in-out}.wad-boat.wad-boat-l > span{transform:scaleX(-1)}' +
            '.wad-boat svg{display:block;overflow:visible;filter:drop-shadow(0 1px 1.5px rgba(0,0,0,.45))' + (WADDEN_DARK_MAP ? ' drop-shadow(0 0 1px rgba(255,255,255,.55))' : '') + ';animation:wadBob 2.6s ease-in-out infinite;transform-origin:50% 85%}' +
            '.wad-boat .wk{opacity:0;transition:opacity .6s}.wad-boat.wad-boat-go .wk{opacity:1}' +
            '@keyframes wadBob{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-.8px) rotate(-1.2deg)}}' +
            '@media (prefers-reduced-motion:reduce){.wad-boat svg{animation:none}}' +
            '.wad-ferry-lab{pointer-events:none;padding:3px 7px;border-radius:4px;background:rgba(255,255,255,.92);color:#14232f;font:600 11px/1.3 var(--sans,sans-serif);text-align:center;box-shadow:0 1px 3px rgba(0,0,0,.35)}' +
            '.wad-ferry-lab b{display:block;font-size:12px}.wad-ferry-lab span{display:block;font-weight:400;white-space:nowrap}',
        '.wad-chart{margin-top:10px;font-family:var(--sans,sans-serif)}.wad-chart svg{display:block;width:100%;height:auto;overflow:visible;touch-action:pan-y;cursor:pointer;user-select:none;-webkit-user-select:none;outline:none}.wad-chart,.wad-chart *{-webkit-tap-highlight-color:transparent}',
        '.wad-ch-h{display:flex;align-items:baseline;gap:6px;font-size:12.5px;line-height:1.3}.wad-ch-t{font-weight:700}.wad-ch-n{opacity:.7;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}',
        '.wad-ch-c{margin-left:auto;white-space:nowrap;opacity:.8;font-variant-numeric:tabular-nums}.wad-ch-c b{opacity:1}',
        '.wad-ch-l{fill:none;stroke:var(--accent);stroke-width:2;stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke}',
        '.wad-ch-a{fill:var(--accent);opacity:.12}.wad-ch-ax{stroke:currentColor;opacity:.25;stroke-width:1;vector-effect:non-scaling-stroke}',
        '.wad-ch-x,.wad-ch-v,.wad-ch-tt{font:400 10px/1 var(--sans,sans-serif);fill:currentColor;font-variant-numeric:tabular-nums}.wad-ch-x{opacity:.6}.wad-ch-v{opacity:.85}.wad-ch-tt{font-weight:700}',
        '.wad-ch-on .wad-ch-v{opacity:0}.wad-ch-d{fill:var(--accent);stroke:var(--wad-surface,#fff);stroke-width:2}.wad-ch-hl{stroke:currentColor;opacity:.35;stroke-width:1;stroke-dasharray:2 2;vector-effect:non-scaling-stroke}',
        '.wad-ch-s{font-size:10.5px;opacity:.55;margin-top:2px}', '#wad-card.wad-sheet .wad-nav button{padding:1px 12px 3px}',
        // Round 5, phones only: while a card is open (body.wad-focus) the text box fades out and the legend hides (§1); the folded legend (§2).
        '.wad-sws{display:none;gap:6px;align-items:center;margin-top:4px}',
        '@media (max-width:750px){.step:not(.wad-photo-step) > div{transition:opacity .3s ease}',
        'body.wad-focus #wad-osm,body.wad-focus .maplibregl-ctrl-bottom-right{display:none}body.wad-focus #wad-card.wad-sheet{bottom:8px;right:8px}',
        '.wad-ccredit{font-size:10px;line-height:1.2;opacity:.6;text-align:right;margin-top:5px;flex:none}.wad-ccredit a{color:inherit;text-decoration:none}',
        'body.wad-focus .step:not(.wad-photo-step) > div{opacity:0;visibility:hidden;transition:opacity .3s ease,visibility 0s linear .3s}body.wad-focus #legend{display:none}',
        '#legend .wad-leg-h{display:block;cursor:pointer;-webkit-tap-highlight-color:transparent}#legend .wad-leg-h::after{content:"\\25B4";float:right;margin-left:8px;opacity:.6}',
        '#legend.wad-folded .wad-leg-h::after{content:"\\25BE"}#legend.wad-folded .row,#legend.wad-folded .wad-back{display:none}#legend.wad-folded .wad-sws{display:flex}}',
        // §2b: the number on top of the column in focus, moved with the map on every frame.
        '.wad-label{position:absolute;left:0;top:0;z-index:2;pointer-events:none;white-space:nowrap;font:600 12px/1 var(--sans);padding:4px 7px;border-radius:4px;border-bottom:2px solid var(--accent);' +
            (dark ? 'background:rgba(16,24,32,.9);color:#fff}' : 'background:rgba(255,255,255,.95);color:#14232f;box-shadow:0 1px 6px rgba(0,0,0,.18)}'),
        '#legend label.row{cursor:pointer}', '#legend input{margin:0;flex:0 0 auto}', '#legend .wad-back{display:block;margin-top:8px;font-weight:600;text-decoration:none}',
        // Credits like ArcGIS StoryMaps' credits block: a quiet section after the story, content left, attribution right.
        '#footer{text-align:left !important;line-height:1.45 !important;padding:5vh max(5vw,16px) 5vh !important;box-sizing:border-box;font-size:13.5px;background:#f6f5f1;color:#55606a;overflow-wrap:anywhere}',
        '#footer p{margin:0}',
        '.wad-credits{display:block;max-width:880px;margin:0 auto}',
        '.wad-credits-h{font-family:var(--serif);font-size:1.25rem;font-weight:700;color:#14232f;cursor:pointer;list-style-position:inside;padding:.2em 0}',
        '.wad-credits[open] .wad-credits-h{margin-bottom:.3em}', '.wad-credits-c a{text-decoration:none}',
        '.wad-credits-g{display:block;margin:1.6em 0 .3em;font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#2f6d9e}',
        '.wad-credits-r{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,3fr);gap:28px;padding:.55em 0;border-top:1px solid rgba(0,0,0,.09)}',
        '.wad-credits-c{color:#22313b;font-weight:600}',
        '#footer a{text-underline-offset:2px}',
        '@media (max-width:750px){.wad-credits-r{grid-template-columns:minmax(0,2fr) minmax(0,3fr);gap:12px}#footer{font-size:12.5px}}',
        '#legend{position:fixed;right:12px;bottom:34px;z-index:6;background:#fff;color:#333;border-radius:6px;padding:10px 12px;',
        'font:13px/1.35 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.25);max-width:270px;max-height:45vh;overflow:auto}',
        '#legend:empty{display:none}',
        // Round 45 (the user, 9 Dec 2026): on laptops and tablets every legend label on one line; the box grows to fit it.
        '@media (min-width:751px){#legend{max-width:calc(100vw - 80px)}#legend .row > span:not(.sw){white-space:nowrap}}',
        // Map credits as a small (i) button in the bottom-right corner, opened with a click (7 Dec): the open credits line ran over the legend.
        '.maplibregl-ctrl-bottom-right{position:fixed;z-index:7}',
        '.maplibregl-ctrl-bottom-right .maplibregl-ctrl-attrib{margin:0 8px 20px 0;font-size:11px}',
        // Round 6: the one credit line that always stays (CARTO: visible, not behind a click; OpenStreetMap: shown from the start).
        '#wad-osm{position:fixed;right:8px;bottom:3px;z-index:7;font:10px/14px -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;padding:0 5px;border-radius:3px;background:rgba(255,255,255,.75);color:#333;white-space:nowrap}',
        '#wad-osm a{color:inherit !important;text-decoration:none}', '#wad-osm{transition:opacity .6s ease}#wad-osm.wad-osm-gone{opacity:0;pointer-events:none}',
        '.wad-src{display:block;margin-top:12px;font:400 11.5px/1.4 var(--sans,sans-serif);opacity:.62}.wad-src-h{font-weight:700;text-transform:uppercase;letter-spacing:.06em;margin-right:4px}',
        '.wad-areas-q{width:100%;box-sizing:border-box;font:400 15px/1.2 var(--sans,sans-serif);padding:8px 10px;margin:10px 0;border-radius:6px;border:1px solid rgba(127,127,127,.4);background:transparent;color:inherit}',
        '.wad-areas-t{max-height:60vh;overflow:auto}.wad-areas-t table{width:100%;border-collapse:collapse;font:400 13px/1.35 var(--sans,sans-serif)}',
        '.wad-areas-t th{position:sticky;top:0;z-index:2;background:inherit;text-align:left;cursor:pointer;white-space:nowrap;padding:5px 8px 5px 0;border-bottom:1.5px solid rgba(127,127,127,.5)}',
        '.wad-areas-t td{padding:5px 8px 5px 0;border-bottom:1px solid rgba(127,127,127,.2)}.wad-areas-t td.n{white-space:nowrap}.wad-areas-t td small{display:block;font-size:11.5px;opacity:.65}.wad-areas-t .wad-na{opacity:.4}.wad-areas-t td.n,.wad-areas-t th.n{text-align:right;font-variant-numeric:tabular-nums}',
        '.wad-areas-link{display:inline-block;margin-top:10px;cursor:pointer;text-decoration:underline;text-underline-offset:3px}',
        '.maplibregl-ctrl-attrib.maplibregl-compact{min-height:24px;box-shadow:0 1px 5px rgba(0,0,0,.2);opacity:.9}',
        // Folded: only the round button shows, without the credits pill around it (it read as a second outline, 7 Dec),
        // and no blue focus glow after a tap; keyboard users still get a ring.
        '.maplibregl-ctrl-attrib.maplibregl-compact:not([open]){background:none !important;box-shadow:none;padding:0;min-height:0}',
        // A quiet button (7 Dec: 'I don't want to draw focus to it'): small, grey, faint, no shadow, no focus colour.
        '.maplibregl-ctrl-attrib-button{background-color:transparent !important;background-size:18px !important;background-repeat:no-repeat !important;background-position:center !important;box-shadow:none !important;opacity:.35;-webkit-tap-highlight-color:transparent;outline:none !important;filter:grayscale(1)}',
        '@media (hover:hover){.maplibregl-ctrl-attrib-button:hover{opacity:.6}}',
        '.maplibregl-ctrl-attrib a{color:inherit !important}',
        '.maplibregl-ctrl-attrib.maplibregl-compact:not([open]) .maplibregl-ctrl-attrib-button{position:static;display:block}',
        '.maplibregl-ctrl-attrib.maplibregl-compact:not([open]) .maplibregl-ctrl-attrib-inner{display:none}',
        '#legend{bottom:26px;right:44px;transition:bottom .5s ease,opacity .3s ease}',
        '#legend .row{display:flex;align-items:center;gap:8px;margin-top:5px}',
        '#legend .sw{flex:0 0 26px;height:13px;border-radius:2px}',
        '.step .wad-stats{display:grid;grid-template-columns:repeat(3,1fr);border-top:2px solid #333;border-bottom:1px solid #ddd;margin-top:10px;padding:0}',
        '.step .wad-stats > div{padding:6px 8px 6px 0;line-height:1.2;font-size:12px;color:#666}',
        '.step .wad-stats b{display:block;font-size:19px;color:#222}',
        '.step table{border-collapse:collapse;width:100%;font-size:13px;margin:8px 0}',
        '.step th,.step td{text-align:left;padding:4px 6px 4px 0;border-bottom:1px solid #ddd;vertical-align:top}',
        '.wad-tag{display:inline-block;font-size:12px;letter-spacing:.05em;text-transform:uppercase;color:' + (dark ? '#7cc4ff' : '#2f6d9e') + '}',
        // Feedback 3 and 4: on phones the legend goes to the bottom, the text column gets wider and the table smaller.
        '@media (max-width:750px){#legend{left:8px;right:42px;top:auto;bottom:22px;font-size:11px;max-width:none;max-height:24vh;padding:7px 10px}',
        '#legend .row{margin-top:3px}#inset-map{display:none}',
        '.step > div{padding:18px 16px !important}.step div{font-size:15.5px !important}',
        '.step > div.wad-pp-off{opacity:0 !important;pointer-events:none;transition:opacity .35s}.step > div.wad-pp{margin-top:28vh}', '#legend.wad-leg-under{opacity:.1 !important;pointer-events:none}',   // round 25
        '.step.wad-photo-step{width:100% !important;margin:0 !important}.step .wad-photo-text{padding:18px 18px 20px}',
        '.step table{font-size:12px}.step th,.step td{padding:3px 5px 3px 0}.step h3{font-size:1.45rem !important}}'
    ].concat(dark ? [
        '.step > div.dark{background:rgba(16,24,32,.78) !important;color:#e8eef2 !important;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);border:1px solid rgba(255,255,255,.08);border-radius:8px}',
        '.step .wad-stats{border-bottom-color:rgba(255,255,255,.15) !important}',
        '.step .wad-stats > div{color:#a9b6bf !important}',
        '.step td{border-bottom-color:rgba(255,255,255,.15) !important}',
        '#legend{background:rgba(16,24,32,.85) !important;color:#e8eef2 !important;border:1px solid rgba(255,255,255,.1)}',
        '.maplibregl-ctrl-attrib.maplibregl-compact{background:rgba(16,24,32,.85) !important;color:#c8d2d8}', '#wad-osm{background:rgba(16,24,32,.75);color:#c8d2d8}',
        '.maplibregl-ctrl-attrib.maplibregl-compact .maplibregl-ctrl-attrib-button{filter:grayscale(1) invert(1)}',
        '#footer.dark{background:#10181f !important;color:#a9b6bf}', '#footer.dark .wad-credits-h,#footer.dark .wad-credits-c{color:#e8eef2}',
        '#footer.dark .wad-credits-g{color:#7cc4ff}', '#footer.dark .wad-credits-r{border-top-color:rgba(255,255,255,.1)}', '.step [style*="0072B2"]{color:#56B4E9 !important}', 'a,a:visited{color:#7cc4ff !important}'
    ] : [
        // Feedback 12: light text boxes like the dark ones (rounded, blur), with a soft shadow and darker headings.
        '.step > div.light{background:rgba(255,255,255,.86) !important;color:#333 !important;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);' +
            'border:1px solid rgba(0,0,0,.06);border-radius:8px;box-shadow:0 6px 28px rgba(20,40,60,.16)}',
        '.step:not(.wad-photo-step) h3{color:#14232f}', '.step .wad-stats b{color:#14232f}'
    ]).join('\n');
    var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
})();

// Michael 2: a calmer basemap. Hide small places, roads and POI names; keep and soften the bigger place names.
function calmBasemap(map) {
    function paint(id, prop, value) { if (map.getLayer(id)) map.setPaintProperty(id, prop, value); }
    if (WADDEN_DARK_MAP) {
        // Feedback 13: Dark Matter made the land almost black and the sea lighter, so the sea looked like the subject.
        // Recoloured like ArcGIS's Dark Gray Canvas: land lighter than the sea, quieter borders.
        paint('background', 'background-color', '#3b3c3c');
        ['landcover', 'landuse', 'park_national_park', 'park_nature_reserve'].forEach(function (id) { paint(id, 'fill-color', '#3b3c3c'); });
        paint('landuse_residential', 'fill-color', 'rgba(0,0,0,0.12)');
        ['landcover_wood', 'landuse_park', 'park'].forEach(function (id) { paint(id, 'fill-color', '#3b3c3c'); });   // round 26: OpenFreeMap's ids
        paint('building', 'fill-color', '#4a4c4c');
        ['boundary_state', 'boundary_country_z0-4', 'boundary_country_z5-'].forEach(function (id) { paint(id, 'line-color', '#55585a'); });
        // OpenFreeMap's dark roads are near-black lines over the lighter land: much quieter here.
        (map.getStyle().layers || []).forEach(function (l) { if (l.type === 'line' && /^(highway|tunnel|bridge|railway|road|aeroway)/.test(l.id)) paint(l.id, 'line-opacity', 0.18); });
        paint('water', 'fill-color', '#1d2224');
        paint('waterway', 'line-color', '#1d2224');
        ['boundary_country_inner', 'boundary_country_outline', 'boundary_state', 'boundary_county'].forEach(function (id) { paint(id, 'line-color', '#55585a'); });
    } else {
        // Feedback 11: a soft blue-grey sea instead of Positron's flat grey.
        paint('water', 'fill-color', '#cddde8');
        paint('waterway', 'line-color', '#cddde8');
    }
    // Feedback 13 (and 11): the tidal flats. The tiles have them, but neither CARTO style draws them.
    // A fill right above the water, so the flats, the gullies and the Dollard show.
    // Round 26: OpenFreeMap (OpenMapTiles) has them too: landcover sand, wetland and tidal flats.
    var vt = map.getSource('protomaps') ? ['protomaps', 'landuse', ['in', ['get', 'kind'], ['literal', ['wetland', 'sand', 'beach']]]]
           : map.getSource('openmaptiles') ? ['openmaptiles', 'landcover', ['any', ['==', ['get', 'subclass'], 'tidalflat'], ['in', ['get', 'class'], ['literal', ['sand', 'wetland']]]]] : null;
    if (vt && map.getLayer('water')) {
        var ids = map.getStyle().layers.map(function (l) { return l.id; }), flats = vt[2];
        map.addLayer({ id: 'wad-flats', type: 'fill', source: vt[0], 'source-layer': vt[1], filter: flats,
            paint: { 'fill-color': WADDEN_DARK_MAP ? '#4a5257' : '#e9ebe2' } }, ids[ids.indexOf('water') + 1]);
        // Round 2 (point 10): the same features in sand, directly above (so under the project layers); only the flats chapter shows it.
        map.addLayer({ id: 'flats-hi', type: 'fill', source: vt[0], 'source-layer': vt[1], filter: flats,
            paint: { 'fill-color': FLATS_HI, 'fill-opacity': 0 } }, ids[ids.indexOf('water') + 1]);
    }
    var hide = /(village|hamlet|suburb|neighbourhood|quarter|poi|road|street|housenum|transit|aeroway|rail|ferry|waterway|highway|shield|airport|label_other)/i;   // round 26: + OpenFreeMap's ids
    (map.getStyle().layers || []).forEach(function (l) {
        if (l.type !== 'symbol') return;
        if (hide.test(l.id)) { map.setLayoutProperty(l.id, 'visibility', 'none'); return; }
        try { map.setPaintProperty(l.id, 'text-opacity', 0.6); } catch (e) {}
    });
}

// Round 5 (§2), phones: a chapter view's bottom padding is the room below the legend's top edge + 8 px (credits lift included);
// a hidden or empty legend has no box (top 0): then 10 px. Never more than 40 % of the screen, so at least a tenth stays free under the top half.
function wadChapterPad(H, legendTop) {
    var bottom = legendTop > 0 ? Math.min(Math.round(H * 0.4), Math.max(10, Math.round(H - legendTop + 8))) : 10;
    // Round 25: the subject sits in the top half, under the part bar (60 px): a chapter's box enters from below, so while
    // its first lines are read the map above it shows what they are about (90 px: room for the columns above it).
    return { left: 10, right: 10, top: 90, bottom: Math.max(bottom, Math.round(H * 0.5)), legendBottom: bottom };
}
// Round 25, phones: a long chapter box becomes one card per paragraph (split at <br><br>), with map between them.
function wadSplitBoxes() {
    if (window.innerWidth > 750) return;
    document.querySelectorAll('.step:not(.wad-photo-step) > div:only-child').forEach(function (box) {
        var host = box.children.length === 1 && box.firstElementChild.tagName === 'P' ? box.firstElementChild : box;   // the template wraps the text in a <p>
        var parts = [[]], kids = Array.prototype.slice.call(host.childNodes);
        kids.forEach(function (n, i) {
            if (n.nodeName === 'BR' && kids[i + 1] && kids[i + 1].nodeName === 'BR') { parts.push([]); return; }
            if (n.nodeName === 'BR' && kids[i - 1] && kids[i - 1].nodeName === 'BR') return;
            parts[parts.length - 1].push(n);
        });
        parts = parts.filter(function (p) { return p.some(function (n) { return n.nodeType === 1 || /S/.test(n.textContent); }); });
        if (parts.length < 2) return;
        parts.slice(1).forEach(function (p) {
            var d = document.createElement('div'); d.className = box.className + ' wad-pp';
            var q = host === box ? d : d.appendChild(document.createElement('p'));
            p.forEach(function (n) { q.appendChild(n); }); box.parentNode.appendChild(d);
        });
    });
}
// Keep the map content clear of the story panel: pad every chapter view on the side of the panel.
// Round 26: read ?place= at load (the first chapter change rewrites the address without it).
var WAD_PLACE0 = typeof location !== 'undefined' ? /[?&]place=([^&#]+)/.exec(location.search) : null;
var WAD_DEBUG = typeof location !== 'undefined' && /[?&]debug\b/.test(location.search), wadDbgLog = [];
// Round 39: an alarm in the ?debug box, so the user can stop scrolling and take a screenshot the moment it goes wrong:
// a red frame and a red first line for an error (a failed frame, a script error, a lost drawing context, a repair after a
// failed frame), an orange frame for a repair by the keeper or the watchdog. The first lines that raised it stay at the top
// (the rolling log below keeps only the last 6), with a count of all alarms since the page was opened.
var wadDbgAlarm = 0, wadDbgPinned = [], wadDbgN = 0;
function wadDbg(t) {
    if (!WAD_DEBUG) return;
    var line = new Date().toTimeString().slice(3, 8) + ' ' + t;
    wadDbgLog.push(line); wadDbgLog = wadDbgLog.slice(-6);
    var lvl = /error|lost|recover|promise|too many|: bad /i.test(t) ? 2 : /keeper|watchdog/i.test(t) ? 1 : 0;
    if (!lvl) return;
    wadDbgN++; wadDbgAlarm = Math.max(wadDbgAlarm, lvl);
    if (wadDbgPinned.length < 3) wadDbgPinned.push(line);
    if ((lvl > 1 || /two flight frame chains/.test(t)) && !wadTraceKept) wadTraceKept = wadTraceLog.slice();   // round 40: what the camera did just before the first error
    var el = document.getElementById('wad-debug'); if (el) wadDbgPaint(el);
}
function wadDbgPaint(el) {
    if (!wadDbgAlarm) return;
    var red = wadDbgAlarm > 1;
    el.style.outline = '4px solid ' + (red ? '#ff2a2a' : '#ff9a1a'); el.style.outlineOffset = '0';
}
if (WAD_DEBUG) {
    window.addEventListener('unhandledrejection', function (e) { wadDbg('promise: ' + ((e.reason && e.reason.message) || e.reason)); });   // round 34
    // Round 33: also what the map itself reports (a lost drawing context, a failed layer).
    var wadDbgMap = setInterval(function () {
        if (typeof map === 'undefined' || !map.on) return; clearInterval(wadDbgMap);
        map.on('error', function (e) { wadDbg('map error: ' + (e && e.error && e.error.message || '?')); });
        map.on('webglcontextlost', function () { wadDbg('webgl context lost'); });
        map.on('webglcontextrestored', function () { wadDbg('webgl context restored'); });
    }, 300);
    window.addEventListener('error', function (e) { if (!/ResizeObserver/.test(e.message)) wadDbg('error: ' + e.message + (e.filename ? ' @' + e.filename.split('/').pop() + ':' + e.lineno : '') + (e.error && e.error.stack ? ' ' + (e.error.stack.split('\n')[1] || '').trim().slice(0, 60) : '')); });
    setInterval(function () {
        if (typeof map === 'undefined' || !map.getZoom) return;
        var el = document.getElementById('wad-debug');
        if (!el) { el = document.createElement('pre'); el.id = 'wad-debug'; el.style.cssText = 'position:fixed;left:4px;top:60px;z-index:99;margin:0;padding:4px 6px;max-width:92vw;white-space:pre-wrap;font:10px/1.3 monospace;background:rgba(0,0,0,.75);color:#fff;pointer-events:none'; document.body.appendChild(el); }
        var c = map.getCenter(), p = map.getPadding(), gl = map.painter && map.painter.context.gl, ct = map.getContainer(), vv = window.visualViewport;
        el.textContent = 'z ' + map.getZoom().toFixed(2) + ' c ' + c.lng.toFixed(3) + ',' + c.lat.toFixed(3) + ' pitch ' + map.getPitch().toFixed(0) + ' moving ' + map.isMoving() +
            '\npad ' + [p.top, p.bottom, p.left, p.right].map(Math.round).join('/') + ' map ' + ct.clientWidth + 'x' + ct.clientHeight + ' win ' + innerWidth + 'x' + innerHeight + (vv ? ' vv ' + Math.round(vv.height) : '') +
            '\nraf ' + Math.round(performance.now() - wadRafAt) + 'ms draw ' + Math.round(performance.now() - wadDrawAt) + 'ms lost ' + (gl ? gl.isContextLost() : '?') + ' tiles ' + map.areTilesLoaded() + ' active ' + wadActive + ' scroll ' + Math.round(scrollY) + '\n' + wadDbgLog.join('\n');
        if (wadDbgAlarm) {   // round 39: the alarm on top, the lines that raised it pinned
            var head = document.createElement('div');
            head.style.cssText = 'margin:-4px -6px 4px;padding:3px 6px;font-weight:bold;color:#fff;background:' + (wadDbgAlarm > 1 ? '#c00' : '#b86200');
            head.textContent = (wadDbgAlarm > 1 ? 'ERROR x' + wadDbgN + ' (stop, screenshot)' : 'CAUGHT x' + wadDbgN + ' (no error, the map went on)') + '\n' + wadDbgPinned.join('\n') +
                (wadTraceKept ? '\n-- before it:\n' + wadTraceKept.join('\n') : '');
            el.insertBefore(head, el.firstChild); wadDbgPaint(el);
        }
    }, 500);
}
function wadPadFit(p, map) {
    var H = map.getContainer().clientHeight, W = map.getContainer().clientWidth, out = p;
    [['top', 'bottom', H], ['left', 'right', W]].forEach(function (x) {
        var a = out[x[0]] || 0, b = out[x[1]] || 0, room = Math.max(0, x[2] - 80);
        if (a + b > room) { var k = room / (a + b); out = Object.assign({}, out); out[x[0]] = Math.round(a * k); out[x[1]] = Math.round(b * k); }
    });
    return out;
}
function padView(map) {
    var fly = map.flyTo.bind(map), jump = map.jumpTo.bind(map), inFly = false;
    function adjust(o) {
        var wide = window.innerWidth > 750;
        return Object.assign({}, o, {
            pitch: wide ? (isFinite(o.pitch) ? o.pitch : map.getPitch()) : Math.min(o.pitch || 0, 50),   // a phone is tall: a lower tilt keeps the subject below the text box   // round 38: never undefined
            padding: wadPadFit(wide ? { left: Math.round(window.innerWidth * 0.40), right: 30, top: 30, bottom: 30 }
                          // Feedback 2: on phones the text box covers the top and the legend the bottom (round 5: as high as it really is).
                          : wadChapterPad(window.innerHeight, document.getElementById('legend') ? document.getElementById('legend').getBoundingClientRect().top : 0), map),
            zoom: (o.zoom || 6) - (wide ? 0 : 1.2)
        });
    }
    // The template moves the map with map.flyTo(chapter.location); only that call is padded.
    map.flyTo = function (o, e) { inFly = true; try { return fly(adjust(o), e); } finally { inFly = false; } };
    // flyTo itself calls jumpTo when the reader asks for reduced motion: don't adjust twice.
    map.jumpTo = function (o, e) { return jump(inFly ? o : adjust(o), e); };
    // Round 20: a camera's padding never covers the whole map (MapLibre then draws nothing: a blank map with only a marker).
    var ease = map.easeTo.bind(map);
    map.easeTo = function (o, e) {
        if (o && o.padding) o = Object.assign({}, o, { padding: wadPadFit(o.padding, map) });
        // Round 21: a value that isn't a number (NaN) would leave the map drawing only its background: drop it, and log it (?debug).
        if (o) ['zoom', 'pitch', 'bearing'].forEach(function (k) { if (k in o && !isFinite(o[k])) { wadDbg('easeTo: bad ' + k); o = Object.assign({}, o); delete o[k]; } });
        if (o && o.center) { var cc = maplibregl.LngLat.convert(o.center); if (!isFinite(cc.lng) || !isFinite(cc.lat)) { wadDbg('easeTo: bad center'); o = Object.assign({}, o); delete o.center; } }
        return ease(o, e);
    };
    map.on('resize', function () { if (map.isMoving()) return; var p = map.getPadding(), q = wadPadFit(p, map); if (q !== p) map.setPadding(q); });
}

// Motion (Dec 2026, after US Solar and Strasbourg): every chapter flies slowly to a tilted, turned view,
// then keeps turning slowly while you read (chapter.drift degrees over chapter.driftMs). Readers who ask their
// system for reduced motion get a jump and no drift (MapLibre turns flyTo into jumpTo for them).
var WAD_REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var wadActive = null, wadCreditsShown = false, wadLastExit = null;   // round 18: wadLastExit, the last step left (index.html)
// Map credits. Round 6 (the user, 8 Dec 2026): one small line, "© OpenStreetMap contributors © CARTO", always visible in
// the lower right (CARTO's rule: visible on the map, not hidden, faded or behind a click; it also covers OpenStreetMap's
// "shown from the start"). Every other source sits behind the (i) button, folded until tapped.
function wadCredits(open) {
    document.querySelectorAll('.maplibregl-ctrl-attrib').forEach(function (e) {
        e.classList.toggle('maplibregl-compact-show', open);
        if (open) e.setAttribute('open', ''); else e.removeAttribute('open');
    });
    wadLegendRoom();
}
function wadLegendRoom() {
    var a = document.querySelector('.maplibregl-ctrl-attrib'), legend = document.getElementById('legend');
    if (!a || !legend) return;
    // Round 5 (§1): only the credits; on phones the legend hides while a card is open (round 4 also lifted it above the card).
    var up = a.hasAttribute('open') ? a.offsetHeight + 30 : 0;   // round 6: the credits sit 20 px up, above the credit line
    legend.style.bottom = up ? up + 'px' : '';
}
// The turn starts gently (the first 15 % speeds up from rest), then runs at an even pace.
function wadDriftEase(t) { var a = 0.15, k = 1 / (1 - a / 2); return t < a ? k * t * t / (2 * a) : k * (t - a / 2); }
// How long a flight takes: 2.5 s for a small change (a turn, a tilt, a step in zoom), up to 4.5 s for a long one.
// A fixed speed made short hops a jolt; a fixed 5 s made every move feel slow (7 Dec).
function wadDuration(map, o) {
    var wide = window.innerWidth > 750, el = map.getContainer();
    var a = map.project(map.getCenter()), b = map.project(o.center);
    var moved = Math.hypot(a.x - b.x, a.y - b.y) / Math.hypot(el.clientWidth, el.clientHeight);
    var zoom = Math.abs((o.zoom - (wide ? 0 : 1.2)) - map.getZoom()) / 2;
    var turn = Math.abs(((o.bearing || 0) - map.getBearing() + 540) % 360 - 180) / 90;
    var tilt = Math.abs(Math.min(o.pitch || 0, wide ? 90 : 50) - map.getPitch()) / 45;
    return Math.round(2500 + 2000 * Math.min(1, Math.max(moved, zoom, turn, tilt)));
}
function wadMove(map, chapter) {
    // Round 3: a step enter (or a fly-back) clears what a click left: wadFocus first, so removing the popup doesn't fly back.
    wadFocus = false; wadCardClose(map, false); wadHoverOff(map);   // round 4: the one close path, without the fly-back
    if (chapter.id === 'explore') wadToggles = { broad: true, def: true, narrow: true, people: true };   // the layers the chapter turns on
    if (chapter.id === 'explore' || wadActive === 'explore') wadLegendOpen = chapter.id === 'explore' && window.innerWidth > 750;   // round 28: folded on phones   // §2: explore opens the legend (its toggles), leaving folds it
    wadLock(map, chapter.id !== 'explore');
    var prev = wadActive; wadActive = chapter.id; wadNavMark(chapter.id); wadReaderEnter(chapter.id);   // round 18: counting figures, map actions reset   // round 10: the nav bar and the address bar
    wadSetBadge(chapter.badge);
    // Round 5 (§2): the chapter's legend now, before the flight, so padView measures this chapter's legend (the template runs it again after).
    if (chapter.callback && window[chapter.callback]) window[chapter.callback]();
    var o = chapter.location;
    if ((chapter.mapAnimation || 'flyTo') === 'flyTo' && !o.duration) o = Object.assign({}, o, { duration: wadDuration(map, o) });
    wadMoveN++; wadMoveAt = performance.now(); wadMoveMs = Math.max(o.duration || 0, 2000);   // round 37: for the keeper
    // Round 42: what started the two frame chains (the user's phone, 9 Dec 2026): a touch made the same chapter start again
    // mid-flight; the new flight stopped the old one, the old one's 'moveend' started the slow turn inside that stop, and
    // the new flight then took over without ending the turn's frames. Now the turn belongs to this move only, starts a
    // moment after the flight has really ended, and never while another movement runs.
    var myMove = wadMoveN;
    var drift = function () {
        if (!chapter.drift || WAD_REDUCED) return;
        setTimeout(function () {
            if (myMove !== wadMoveN || wadActive !== chapter.id || wadFocus) return;   // a newer move, the reader scrolled on, or a click stopped it to glide
            if (map.isMoving()) return;   // another movement runs: no turn on top of it
            map.rotateTo(map.getBearing() + chapter.drift, { duration: chapter.driftMs || 30000, easing: wadDriftEase });
        }, 0);
    };
    // Round 8: a zoom-out of more than 4 levels (the Harlingen close-up to the stacked plates) is a quick fade cut, not a
    // flight: during a long flight the base map's tiles for the zooms it passes aren't loaded yet, so the reader saw grey
    // ground and buildings without a map. The map fades out (0.3 s), jumps, and fades in once its tiles are in (at most 1.5 s).
    // Round 9: also a zoom-in of more than 4 levels when scrolling back up (the plates back to Harlingen); the dive forward
    // into a marquee chapter stays a flight. The target zoom is compared as padView will fly it (1.2 less on phones).
    // Round 36: the fade is a veil over the map, never the map canvas's own opacity: on Android a WebGL canvas whose opacity
    // was animated can stay frozen on screen (the user, 9 Dec 2026: Harlingen stayed in view, or grey, while the map moved on).
    var cv = wadVeil(map), cut = ++wadCutId, ids = (config.chapters || []).map(function (c) { return c.id; });
    var dz = (o.zoom || 6) - (window.innerWidth > 750 ? 0 : 1.2) - map.getZoom(), dive = dz > 0 && chapter.marquee && ids.indexOf(chapter.id) > ids.indexOf(prev);
    cv.style.opacity = 0;
    if (!WAD_REDUCED && Math.abs(dz) > 4 && !dive) {
        var bg = map.getStyle().layers[0], c = bg && bg.type === 'background' && map.getPaintProperty(bg.id, 'background-color');
        cv.style.background = typeof c === 'string' ? c : (WADDEN_DARK_MAP ? '#0e0e0e' : '#fafaf8');   // the base map's own ground colour
        cv.style.opacity = 1;
        setTimeout(function () {
            if (cut !== wadCutId) return;
            var shown = false, show = function () { if (shown || cut !== wadCutId) return; shown = true; cv.style.opacity = 0; drift(); };
            setTimeout(show, 1500);   // round 37: set first, so a failing jump can't leave the veil up
            try { map.stop(); map.jumpTo(o); } catch (e) { wadDbg('jump error: ' + ((e && e.message) || e)); }
            map.once('idle', show);
        }, 300);
        return;
    }
    map[chapter.mapAnimation || 'flyTo'](o);
    map.once('moveend', drift);
}
var wadCutId = 0, wadMoveN = 0, wadMoveAt = 0, wadMoveMs = 0, wadKeptN = -1;
// Round 42: the chapter that is already flying in enters again (a touch moved the phone's address bar and the middle line):
// let its flight go on instead of starting it again.
function wadSameFlight(map, chapter) {
    return chapter.id === wadActive && !wadFocus && !wadCardArgs && map.isMoving() && performance.now() - wadMoveAt < wadMoveMs;
}
function wadVeil(map) {
    var v = document.getElementById('wad-veil');
    if (!v) {
        v = document.createElement('div'); v.id = 'wad-veil';
        v.style.cssText = 'position:absolute;inset:0;z-index:1;pointer-events:none;opacity:0;transition:opacity .3s';
        map.getContainer().appendChild(v);
    }
    return v;
}

function markPhotoPages() {
    wadSplitBoxes();
    (config.chapters || []).forEach(function (c) {
        var el = document.getElementById(c.id);
        if (c.photo && el) { el.classList.add('wad-photo-step'); el.dataset.photo = c.photo; }
        if (c.marquee && el) el.classList.add('wad-marquee');
    });
    if (!document.getElementById('wad-badge')) { var b = document.createElement('div'); b.id = 'wad-badge'; document.body.appendChild(b); }
    if (!document.getElementById('wad-card')) { var k = document.createElement('div'); k.id = 'wad-card'; document.body.appendChild(k); }   // round 4: the sheet (phones) and the fixed card
    var m = document.getElementById('map');   // round 7 (§1): the backdrop straight after #map, before #story
    if (m && !document.getElementById('wad-backdrop')) { var bd = document.createElement('div'); bd.id = 'wad-backdrop'; bd.innerHTML = '<span class="wad-credit"></span>'; m.parentNode.insertBefore(bd, m.nextSibling); }
    wadStickyTops(); wadBackdrop();
    var h = document.getElementById('header');
    if (h && config.heroCredit && !h.querySelector('.wad-credit')) {
        var s = document.createElement('span'); s.className = 'wad-credit'; s.textContent = config.heroCredit; h.appendChild(s);
    }
}

// Round 25, phones: while a text card passes over the legend, the legend fades, so the card's last lines can be read.
function wadLegendUnder() {
    var lg = document.getElementById('legend'); if (!lg || window.innerWidth > 750) return;
    var l = lg.getBoundingClientRect(), under = false;
    lg.classList.remove('wad-leg-under');
    if (l.height) document.querySelectorAll('.step.active:not(.wad-photo-step) > div').forEach(function (b) {
        var r = b.getBoundingClientRect(); if (r.bottom > l.top + 4 && r.top < l.bottom) under = true; });
    lg.classList.toggle('wad-leg-under', under);
}
var wadLuRaf = 0;
window.addEventListener('scroll', function () { if (!wadLuRaf) wadLuRaf = requestAnimationFrame(function () { wadLuRaf = 0; wadLegendUnder(); }); }, { passive: true });
// A tall box sticks lower instead of not at all: its top may go negative, so a box taller than the screen stops with
// its bottom 16 px above the screen's bottom edge.
function wadStickyTops() {
    var wide = window.innerWidth > 750;
    document.querySelectorAll('.step:not(.wad-photo-step) > div').forEach(function (b) {
        b.style.top = wide ? Math.round(Math.min(innerHeight * 0.12, innerHeight - b.offsetHeight - 16)) + 'px' : '';
    });
}
window.addEventListener('resize', wadStickyTops);
document.addEventListener('DOMContentLoaded', markPhotoPages);
// Round 7 (§1): the backdrop's opacity follows the part step's own box, both ways: 0 while its top is in the lower 15 % of the
// screen, 1 once its top reaches the middle (where Scrollama enters it and the map empties), held while it passes, back to 0
// between its bottom reaching the middle (the next chapter enters) and 15 % from the top. The step with the highest value sets
// the photo. Reduced motion: on while the step is active (its box across the middle), no fade. Hidden, it takes no clicks.
var wadBdRaf = 0;
function wadBackdrop() {
    wadBdRaf = 0;
    var bd = document.getElementById('wad-backdrop'), H = window.innerHeight, best = 0, ph = null;
    if (!bd) return;
    document.querySelectorAll('.step.wad-photo-step').forEach(function (el) {
        var r = el.getBoundingClientRect(), v = WAD_REDUCED ? (r.top <= H / 2 && r.bottom > H / 2 ? 1 : 0)
            : Math.max(0, Math.min(1, (0.85 * H - r.top) / (0.35 * H), (r.bottom - 0.15 * H) / (0.35 * H)));
        if (v > best) { best = v; ph = el.dataset.photo; }
    });
    if (ph && bd.dataset.photo !== ph) {
        var p = PHOTOS[ph]; bd.dataset.photo = ph; bd.firstChild.textContent = p.credit;
        bd.style.backgroundImage = 'linear-gradient(180deg,rgba(0,0,0,.05) 35%,rgba(0,0,0,.62)),url(\'' + p.src + '\')';
    }
    bd.style.opacity = best; bd.style.pointerEvents = best > 0 ? 'auto' : 'none';
    // Round 12: the chapter text boxes fade out as the photo fades in (and back as it goes), so the last chapter's box
    // doesn't hang as a ghost over the photo next to the part's title.
    document.documentElement.style.setProperty('--wad-bd', best.toFixed(3));
    // Round 14: the legend and the chapter label fade out once the credits footer comes up (it scrolled under the footer).
    var ft = document.getElementById('footer');
    document.body.classList.toggle('wad-at-footer', !!ft && ft.getBoundingClientRect().top < H - 40);
}
function wadBackdropSoon() { if (!wadBdRaf) wadBdRaf = requestAnimationFrame(wadBackdrop); }
window.addEventListener('scroll', wadBackdropSoon, { passive: true });
window.addEventListener('resize', wadBackdropSoon); window.addEventListener('load', wadBackdropSoon);

// Round 38, the cause of the frozen map: when anything throws while MapLibre runs a frame's tasks (the camera's flight
// runs there), MapLibre 4.7 leaves its task queue marked "running" for good, so every later frame fails with "Attempting
// to run(), but is already running": the picture stays on its last frame (an old view, or grey) and "moving" stays true,
// while the story scrolls on. Found by making one camera step fail on a desktop: the map never drew again. Now each
// failed frame unlocks that queue, stops the broken flight and puts the map at the chapter's own view, then draws again.
var wadRenderErr = 0, wadRecoverAt = [];
function wadRecover(map) {
    wadPend = {};   // round 40: the trace's count of waiting flight frames starts again (the failed run dropped its tasks)
    var q = map._renderTaskQueue, unlock = function () { if (q) { q._currentlyRunning = false; q._cleared = false; } };
    unlock();
    var now = performance.now(); wadRecoverAt = wadRecoverAt.filter(function (t) { return now - t < 5000; }); wadRecoverAt.push(now);
    if (wadRecoverAt.length > 10) { if (wadRecoverAt.length === 11) wadDbg('recover: too many failed frames, waiting'); return; }
    var c = (config.chapters || []).find(function (x) { return x.id === wadActive; });
    try { map.stop(); } catch (e) { wadDbg('recover stop error: ' + ((e && e.message) || e)); }
    unlock();
    try {
        if (c && c.location && !wadFocus && wadActive !== 'explore') { map.jumpTo(Object.assign({}, c.location)); wadDbg('recover: map set to ' + wadActive); }
        else {
            var tr = map.transform;
            if (!isFinite(tr.pitch)) map.setPitch(0);
            if (!isFinite(tr.bearing)) map.setBearing(0);
            if (!isFinite(tr.zoom)) map.setZoom(6);
            wadDbg('recover: camera repaired');
        }
    } catch (e) { wadDbg('recover jump error: ' + ((e && e.message) || e)); }
    unlock();
    setTimeout(function () { map.triggerRepaint(); }, 30);
}
// Round 41, the fix for the frozen map. MapLibre 4.7 moves the camera one frame at a time; each frame of a flight books
// the next one and remembers it (map._easeFrameId). When a new flight starts while a frame of the old one is running, the
// old frame still books its next frame: two chains of frames run side by side, MapLibre remembers only the newest, and the
// next stop cancels only that one. The other chain's next frame then finds no flight ("this._onEaseFrame is not a function",
// the user's phone, 9 Dec 2026) and MapLibre's frame queue stays locked: the frozen map. Now each flight frame runs only if
// it is the one MapLibre remembers; a leftover frame of an older chain does nothing, so that chain simply ends.
function wadOneChain(map) {
    var rq = map._requestRenderFrame;
    if (typeof rq !== 'function' || typeof map._renderFrameCallback !== 'function') return;
    map._requestRenderFrame = function (fn) {
        if (fn !== map._renderFrameCallback && !(fn && fn.wadEase)) return rq.call(this, fn);   // other frame work (gestures) as before
        var id = rq.call(this, function (t) {
            if (map._easeFrameId !== id) {   // a leftover of an older chain: end it here
                delete wadPend[id]; wadDropped++;
                if (wadDropped <= 20) wadDbg('watchdog: dropped a leftover flight frame (' + wadDropped + ')');
                return;
            }
            return fn(t);
        });
        return id;
    };
}
var wadDropped = 0;
function wadRenderGuard(map) {
    var r0 = map._render; if (typeof r0 !== 'function') return;
    map._render = function (t) {
        try { return r0.call(this, t); } catch (e) {
            wadRenderErr++;
            var msg = (e && e.message) || String(e), at = ((e && e.stack) || '').split('\n')[1] || '';
            wadDbg('render error: ' + msg.slice(0, 90) + ' ' + at.trim().slice(0, 60)); if (window.console) console.error('[wad] render', e);
            wadRecover(map);
        }
    };
}
// Round 35: a watchdog for a frozen map (the user, 9 Dec 2026: on a phone the picture stopped while the camera kept moving,
// also far from the ferries; ?debug showed "moving true" and no error). MapLibre draws only from the browser's frame callback
// (requestAnimationFrame); when that callback stops coming, or a frame request hangs or fails, the map never draws again.
// Every 200 ms: if the camera moves but no frame was drawn for 0.7 s, the hung request is dropped and the map draws at once;
// if the browser's frame callback itself has stopped, the watchdog draws the frames (about 30 a second) until it comes back.
var wadRafAt = 0, wadDrawAt = 0, wadPumped = false, wadDogN = 0;
function wadWatchdog(map) {
    if (typeof requestAnimationFrame !== 'function') return;
    wadRafAt = wadDrawAt = performance.now();
    (function beat() { wadRafAt = performance.now(); requestAnimationFrame(beat); })();
    map.on('render', function () { if (!wadPumped) wadDrawAt = performance.now(); });
    var draw = function (why) {
        try {
            if (map._frameRequest) { map._frameRequest.abort(); map._frameRequest = null; }
            wadPumped = true; map.redraw();
        } catch (e) { wadDbg('redraw error: ' + ((e && e.message) || e)); if (window.console) console.error('[wad] redraw', e); }
        finally { wadPumped = false; }
        if (why !== 'timer frame' && wadDogN++ < 20) wadDbg('watchdog: ' + why);
    };
    var pump = null;
    setInterval(function () {
        if (document.hidden || !map.style) return;
        var now = performance.now(), rafDead = now - wadRafAt > 700, stale = now - wadDrawAt > 700 && map.isMoving();
        if (rafDead && !pump) {   // the browser stopped calling back: draw from a timer while it lasts
            wadDbg('frame callback stopped'); pump = setInterval(function () {
                if (performance.now() - wadRafAt < 300) { clearInterval(pump); pump = null; wadDbg('frame callback back'); return; }
                if (map.isMoving() || map._frameRequest) draw('timer frame');
            }, 33);
        } else if (!rafDead && stale) draw('no frame for ' + Math.round(now - wadDrawAt) + ' ms');
    }, 200);
}
// Round 37: a keeper (the user, 9 Dec 2026: the map stayed on an old view, or grey, while the story went on, on phones and on
// a desktop, after scrolling down and back up). Whatever the cause, every half second it checks two things and repairs them:
// 1. the picture: the camera changed but the map hasn't drawn that for a second: the map draws again (the second time
//    after a resize, which rebuilds the drawing surface);
// 2. the camera: three seconds after the step's flight should have ended, the map isn't at that chapter's view (and the
//    reader didn't move it: no card, no clicked place, not in explore): the chapter's flight starts again, once per step.
// With ?debug each repair shows as a "keeper:" line.
// Round 40 (?debug only): a trace of what moves the camera, to find the cause of the frozen map. The user's phone showed
// "this._onEaseFrame is not a function": MapLibre ran a frame of a flight that had already been stopped. That can only
// happen when two chains of flight frames run at once (a new flight started while a frame of the old one was running,
// and the old one booked its next frame anyway); the stop then cancels one chain and the other fails. The trace keeps the
// last 12 camera events (flights started, stops, step changes, touches, resizes) with where they came from; a second
// chain raises a red alarm the moment it starts, and the first red alarm freezes a copy of the trace in the box.
var wadTraceLog = [], wadTraceKept = null, wadPend = {}, wadInFrame = 0, wadChainAt = -1e9;
function wadTrace(map) {
    var add = function (t) {
        var n = performance.now();
        wadTraceLog.push(Math.floor(n / 1000 % 100) + '.' + ('00' + Math.floor(n % 1000)).slice(-3) + ' ' + t); if (wadTraceLog.length > 12) wadTraceLog.shift();
    };
    var where = function () {
        return ((new Error()).stack || '').split('\n').slice(3, 8).map(function (l) {
            return l.trim().replace(/^at /, '').replace(/\(?https?:\/\/\S*\/([^\/:\s?]*)(\?[^:\s]*)?:(\d+):\d+\)?/, function (x, fn, q, ln) { return (fn || 'page') + ':' + ln; }).replace(/maplibre-gl\.js/, 'ml');
        }).join(' < ').slice(0, 150);
    };
    var cb = map._renderFrameCallback, rq = map._requestRenderFrame, cq = map._cancelRenderFrame;
    if (typeof cb !== 'function' || typeof rq !== 'function') return;
    map._renderFrameCallback = function () { wadInFrame++; try { return cb.apply(this, arguments); } finally { wadInFrame--; } };
    map._requestRenderFrame = function (fn) {
        if (fn !== map._renderFrameCallback) return rq.call(this, fn);
        var g = function (t) { delete wadPend[id]; return fn(t); }; g.wadEase = true;   // round 41: still a flight frame for wadOneChain
        var id = rq.call(this, g);
        wadPend[id] = 1;
        var n = Object.keys(wadPend).length;
        if (n > 1 && performance.now() - wadChainAt > 2000) { add('2nd chain! ' + where()); wadDbg('watchdog: two flight frame chains (' + n + '), the older one is dropped; ' + where().slice(0, 90)); }
        if (n > 1) wadChainAt = performance.now();   // one alarm per run of two chains, not one per frame
        return id;
    };
    map._cancelRenderFrame = function (id) { delete wadPend[id]; return cq.call(this, id); };
    var e0 = map._ease;
    map._ease = function (fr, fin, o) { add((wadInFrame ? 'ease IN FRAME ' : 'ease ') + Math.round((o && o.duration) || 0) + 'ms ' + where()); return e0.apply(this, arguments); };
    var s0 = map.stop;
    map.stop = function () { if (this._easeFrameId || this._onEaseEnd) add((wadInFrame ? 'stop IN FRAME ' : 'stop ') + where()); return s0.apply(this, arguments); };
    var m0 = wadMove;
    wadMove = function (m, c) { add('step ' + c.id); return m0.apply(this, arguments); };
    var cv = map.getCanvasContainer();
    ['touchstart', 'touchend'].forEach(function (ev) { cv.addEventListener(ev, function (e) { add(ev + ' ' + e.touches.length + ' finger(s)'); }, { passive: true, capture: true }); });
    map.on('resize', function () { add('resize ' + map.getContainer().clientWidth + 'x' + map.getContainer().clientHeight + (map.isMoving() ? ' moving' : '')); });
}
function wadKeeper(map) {
    var sig = function () { var c = map.getCenter(); return [c.lng.toFixed(4), c.lat.toFixed(4), map.getZoom().toFixed(2), map.getBearing().toFixed(1), map.getPitch().toFixed(1)].join(); };
    var drawn = '', drawnAt = performance.now(), behind = 0;
    map.on('render', function () { drawn = sig(); drawnAt = performance.now(); });
    setInterval(function () {
        if (document.hidden || !map.style) return;
        var now = performance.now();
        try {
            if (sig() !== drawn && now - drawnAt > 1000) {
                behind++; wadDbg('keeper: picture behind the camera (' + behind + ')');
                if (map._frameRequest) { map._frameRequest.abort(); map._frameRequest = null; }
                if (behind % 3 === 2) map.resize();
                map.redraw();
            } else behind = 0;
        } catch (e) { wadDbg('keeper draw error: ' + ((e && e.message) || e)); }
        var c = wadActive && (config.chapters || []).find(function (x) { return x.id === wadActive; });
        if (!c || !c.location || wadActive === 'explore' || wadFocus || wadCardArgs || wadKeptN === wadMoveN || now - wadMoveAt < wadMoveMs + 3000) return;
        var o = c.location, z = (o.zoom || 6) - (window.innerWidth > 750 ? 0 : 1.2), p = map.project(o.center), q = map.project(map.getCenter());
        if (Math.hypot(p.x - q.x, p.y - q.y) < 0.25 * Math.min(window.innerWidth, window.innerHeight) && Math.abs(map.getZoom() - z) < 1.5) return;
        wadDbg('keeper: map not at ' + wadActive + ' (z ' + map.getZoom().toFixed(1) + '), flying again');
        try { wadMove(map, c); } catch (e) { wadDbg('keeper move error: ' + ((e && e.message) || e)); }
        wadKeptN = wadMoveN;
    }, 500);
}
// Round 43: the first chart inside the story text. The quality chapter's three means (land, water, sea) become bars on
// the 0-1 scale of the map, each bar in the colour the map gives that quality, with its source and value beside it.
// Built from the chapter's own table, so every language gets it; the table's numbers and sources are all in the chart.
function wadEqColor(v) {
    var r = EQ_RAMP, x = Math.max(0, Math.min(1, v)) * (r.length - 1), i = Math.min(r.length - 2, Math.floor(x)), f = x - i;
    var ch = function (h, k) { return parseInt(h.slice(1 + 2 * k, 3 + 2 * k), 16); };
    return '#' + [0, 1, 2].map(function (k) { return ('0' + Math.round(ch(r[i], k) + (ch(r[i + 1], k) - ch(r[i], k)) * f).toString(16)).slice(-2); }).join('');
}
function wadQualityChart() {
    var box = document.getElementById('quality'), tb = box && box.querySelector('table');
    if (!tb || box.querySelector('.wad-q')) return;
    var rows = [].slice.call(tb.querySelectorAll('tr')).filter(function (tr) { return tr.querySelectorAll('td').length === 3; });
    var ends = box.textContent.match(/0 \(([^)]+)\)\D{1,12}1 \(([^,)]+)/) || [0, 'degraded', 'intact'];   // the text's own words: degraded, aangetast, beeinträchtigt, forringet
    var fig = document.createElement('div'); fig.className = 'wad-shrink wad-q';
    fig.innerHTML = rows.map(function (tr) {
        var td = tr.querySelectorAll('td'), v = parseFloat(td[2].textContent);
        if (!isFinite(v)) return '';
        return '<div style="--c:' + wadEqColor(v) + ';--w:' + (v * 100).toFixed(1) + '%"><span><b>' + td[0].innerHTML + '</b> ' + td[1].innerHTML + '</span><s><i></i></s><em>' + wadEsc(td[2].textContent.trim()) + '</em></div>';
    }).join('') + '<div class="wad-q-axis"><span>0 · ' + wadEsc(ends[1]) + '</span><span>' + wadEsc(ends[2]) + ' · 1</span></div>';
    tb.parentNode.replaceChild(fig, tb);
}
function addWaddenLayers(map) {
    try { wadQualityChart(); } catch (e) { wadDbg('quality chart: ' + e.message); }   // round 43: before wadI18nInit, which writes its numbers in the language's form
    wadI18nInit();   // round 27
    wadRenderGuard(map);   // round 34
    wadOneChain(map);   // round 41: before wadTrace, which wraps the same calls
    wadWatchdog(map);   // round 35
    wadKeeper(map);   // round 37
    if (WAD_DEBUG) wadTrace(map);   // round 40
    // Round 28: on a phone in explore the open legend folds as soon as the reader moves the map (it covered a quarter of it).
    ['dragstart', 'zoomstart', 'rotatestart', 'pitchstart'].forEach(function (ev) { map.on(ev, function (e) {
        if (!e.originalEvent || window.innerWidth > 750 || !wadLegendOpen || wadActive !== 'explore') return;
        var lg = document.getElementById('legend'), h = lg && lg.querySelector('.wad-leg-h'); if (h) wadLegendFold(lg, h);
    }); });
    markPhotoPages();
    wadCredits(false);
    if (!document.getElementById('wad-osm')) {   // round 6: the credit line that always stays
        var osm = document.createElement('div'); osm.id = 'wad-osm';
        osm.innerHTML = '<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a> · <a href="https://openfreemap.org/" target="_blank" rel="noopener">OpenFreeMap</a>';
        // Round 26: with OpenFreeMap only OSM's guideline applies: the line shows first, then folds into the (i) after 5 s.
        setTimeout(function () { osm.classList.add('wad-osm-gone'); }, 5000);
        document.body.appendChild(osm);
    }
    // While the credits line is open, the legend moves up above it, so the two never overlap.
    var attrib = document.querySelector('.maplibregl-ctrl-attrib');
    if (attrib && window.MutationObserver) new MutationObserver(wadLegendRoom).observe(attrib, { attributes: true, childList: true, subtree: true });
    padView(map);
    // The badge hides while the credits are in view (the last chapter's exit never fires: the page ends first) and returns above them.
    // In the v3 | v4 slider this page sits in a clipped frame: observe against its own viewport, not the clipped one.
    function wadFrameRoot() {
        if (window.top === window) return {};
        try { new IntersectionObserver(function () {}, { root: document }).disconnect(); return { root: document }; } catch (e) { return {}; }
    }
    var foot = document.getElementById('footer');
    if (foot && window.IntersectionObserver) new IntersectionObserver(function (e) {
        var c = config.chapters.find(function (c) { return c.id === wadActive; });
        wadSetBadge(e[0].isIntersecting ? null : c && c.badge); setLegend(wadLegendKeys);
    }, wadFrameRoot()).observe(foot);

    // Draw project layers under the basemap's place labels, so city names stay readable.
    var labels = (map.getStyle().layers || []).find(function (l) { return l.type === 'symbol'; });
    var before = labels ? labels.id : undefined;

    function src(id) { map.addSource(id, { type: 'geojson', data: './data/' + id + '.geojson' }); }
    ['wsr_height', 'nm12', 'nm24', 'coast10km', 'baptist_wadden', 'units_broader', 'units_default',
        'ses_broader', 'ses_default', 'ses_narrow'].forEach(src);
    // Round 3: one source for the narrow municipalities (the narrow chapter and the people blocks; same shapes, same order as
    // units_narrow), with generated ids (the position in the file) for the hover highlight and the figures.
    map.addSource('units_narrow_pop', { type: 'geojson', data: './data/units_narrow_pop.geojson', generateId: true,
        attribution: '© EuroGeographics for the administrative boundaries · Population: Eurostat/GISCO, LAU 2024' });

    // Ecological quality of the WSR (100 m, Web Mercator PNG placed by its four corners).
    map.addSource('eq_quality', { type: 'image', url: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGNgYGBgAAAABQABpfZFQAAAAABJRU5ErkJggg==', coordinates: [[4.275103, 55.664135], [9.90215, 55.664135], [9.90215, 52.686091], [4.275103, 52.686091]] });
    // Round 25: the real image (WebP, lossless) follows 4 s after the map, so it doesn't hold up the first screen.
    setTimeout(function () { var src = map.getSource('eq_quality'); if (src && src.updateImage) src.updateImage({ url: './data/eq_quality.webp' }); }, 4000);
    map.addLayer({ id: 'eq-raster', type: 'raster', source: 'eq_quality',
        paint: Object.assign({ 'raster-opacity': 0, 'raster-resampling': 'nearest', 'raster-fade-duration': 0 },
            // Feedback 15: on the dark map the palest green (degraded farmland) was the brightest; invert so intact is brightest.
            WADDEN_DARK_MAP ? { 'raster-brightness-min': 1, 'raster-brightness-max': 0, 'raster-hue-rotate': 180 } : {}) }, before);

    function fill(id, source, color) {
        map.addLayer({ id: id, type: 'fill', source: source, paint: { 'fill-color': color, 'fill-opacity': 0 } }, before);
    }
    function line(id, source, color, width, dash, round) {
        var paint = { 'line-color': color, 'line-width': width, 'line-opacity': 0 };
        if (dash) paint['line-dasharray'] = dash;
        var layer = { id: id, type: 'line', source: source, paint: paint };
        if (round) layer.layout = { 'line-cap': 'round', 'line-join': 'round' };
        map.addLayer(layer, before);
    }

    fill('nm24-fill', 'nm24', C.z24);
    fill('nm12-fill', 'nm12', C.z12);
    fill('baptist-fill', 'baptist_wadden', C.baptist);
    fill('wsr-fill', 'wsr_height', C.wsr);
    fill('units-broader-fill', 'units_broader', C.units);
    fill('units-default-fill', 'units_default', C.units);
    fill('units-narrow-fill', 'units_narrow_pop', C.units);
    map.setPaintProperty('units-narrow-fill', 'fill-color', wadHoverColor(C.units));
    fill('coast10-fill', 'coast10km', C.coast);
    line('units-narrow-line', 'units_narrow_pop', C.unitsEdge, 0.5);
    line('units-default-line', 'units_default', C.unitsEdge, 1.4);
    line('units-broader-line', 'units_broader', C.unitsEdge, 1);
    line('nm24-line', 'nm24', C.z24, 1.2, [1, 2]);
    line('nm12-line', 'nm12', C.z12, 1.2, [4, 2]);
    line('baptist-line', 'baptist_wadden', C.baptist, 1);
    line('coast10-line', 'coast10km', C.coast, 1, [3, 2]);
    line('wsr-line', 'wsr_height', C.wsr, 1);
    line('ses-broader', 'ses_broader', C.broad, 6, [2.2, 1.2]);   // Feedback 8: wider, so it shows under the default line
    line('ses-default', 'ses_default', C.def, 3);
    line('ses-narrow', 'ses_narrow', C.narrow, 3.4, [0.1, 1.8], true);
    // Round 3: never shown; a click in the explore chapter asks them which definitions a spot lies in.
    fill('ses-broad-fill', 'ses_broader', C.broad); fill('ses-def-fill', 'ses_default', C.def); fill('ses-nar-fill', 'ses_narrow', C.narrow);

    calmBasemap(map);
    add3d(map, before);
    // Round 7 (§6): the picked area on the ground (tint, halo, edge), above every flat story layer, the aerial-photo copies and the
    // base roads, and before every 3D layer (the first fill-extrusion: bld, else people-3d). Fades in 0.3 s; the data stays on close.
    var ex = map.getStyle().layers.find(function (l) { return l.type === 'fill-extrusion'; });
    map.addSource('wad-sel', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
    [['wad-sel-fill', 'fill', {}], ['wad-sel-halo', 'line', { 'line-width': 6, 'line-color': WADDEN_DARK_MAP ? '#14191d' : '#ffffff' }], ['wad-sel-line', 'line', { 'line-width': 2.5 }]].forEach(function (l) {
        var p = l[1] + '-opacity', paint = Object.assign({}, l[2]); paint[p] = 0; paint[p + '-transition'] = { duration: 300, delay: 0 };
        map.addLayer({ id: l[0], type: l[1], source: 'wad-sel', paint: paint, layout: l[1] === 'line' ? { 'line-join': 'round' } : {} }, ex && ex.id);
    });
    wadClicks(map);
}

// 3D (Dec 2026): a horizon with haze, the three definitions as stacked plates, and for the Harlingen close-up
// an aerial photo and buildings in 3D. All start at opacity 0; chapters fade them in like the other layers.
function add3d(map, before) {
    map.setMaxPitch(70);
    // The base map draws roads and buildings above its first label (a waterway name), so the 3D layers go under the
    // first label after the last base-map line or fill: above the roads, under the place names.
    var ls = map.getStyle().layers, last = -1;
    ls.forEach(function (l, i) { if (l.type !== 'symbol' && !/^(wad-|eq-|nm|baptist|wsr|units|coast|ses-)/.test(l.id)) last = i; });
    var top = ls.slice(last + 1).find(function (l) { return l.type === 'symbol'; });
    before = top ? top.id : before;
    map.setSky(WADDEN_DARK_MAP
        ? { 'sky-color': '#141b20', 'horizon-color': '#2f3a42', 'fog-color': '#262d31', 'sky-horizon-blend': 0.6, 'horizon-fog-blend': 0.7, 'fog-ground-blend': 0.4, 'atmosphere-blend': 0 }
        : { 'sky-color': '#c9dce8', 'horizon-color': '#eef3f6', 'fog-color': '#eaf0f3', 'sky-horizon-blend': 0.6, 'horizon-fog-blend': 0.7, 'fog-ground-blend': 0.4, 'atmosphere-blend': 0 });
    // Aerial photo of the Netherlands (PDOK, Beeldmateriaal Nederland, CC BY 4.0), over the base map's land, roads and
    // buildings. It is white over open water, so copies of the base map's water and tidal flats go on top of it.
    // From zoom 11 only, so no tiles load for the overviews.
    map.addSource('nlfoto', { type: 'raster', tileSize: 256, maxzoom: 19, attribution: 'Aerial photo © Beeldmateriaal Nederland / PDOK',
        tiles: ['https://service.pdok.nl/hwh/luchtfotorgb/wmts/v1_0/Actueel_orthoHR/EPSG:3857/{z}/{x}/{y}.jpeg'] });
    map.addLayer({ id: 'nlfoto', type: 'raster', source: 'nlfoto', minzoom: 11,
        paint: Object.assign({ 'raster-opacity': 0, 'raster-fade-duration': 0 },
            WADDEN_DARK_MAP ? { 'raster-brightness-max': 0.72, 'raster-saturation': -0.25 } : { 'raster-saturation': -0.1 }) },
        before);
    ['water', 'wad-flats'].forEach(function (id) {
        var l = map.getLayer(id); if (!l) return;
        var copy = { id: 'nlfoto-' + id, type: 'fill', source: l.source, minzoom: 11,
            paint: { 'fill-color': map.getPaintProperty(id, 'fill-color'), 'fill-opacity': 0 } };
        if (l.sourceLayer) copy['source-layer'] = l.sourceLayer;
        var f = map.getFilter(id); if (f) copy.filter = f;
        map.addLayer(copy, before);
    });
    var omt = !map.getSource('protomaps') && map.getSource('openmaptiles');   // round 26: OpenFreeMap's buildings (render_height)
    if (map.getSource('protomaps') || omt) {
        map.addLayer({ id: 'bld', type: 'fill-extrusion', source: omt ? 'openmaptiles' : 'protomaps', 'source-layer': omt ? 'building' : 'buildings', minzoom: 13,
            paint: { 'fill-extrusion-color': WADDEN_DARK_MAP ? '#8a9196' : '#e4e7ea',
                'fill-extrusion-height': ['coalesce', ['get', omt ? 'render_height' : 'height'], 7], 'fill-extrusion-base': ['coalesce', ['get', omt ? 'render_min_height' : 'min_height'], 0],
                'fill-extrusion-vertical-gradient': true, 'fill-extrusion-opacity': 0 } }, before);
    }
    // Round 2 (point 12): the narrow municipalities as blocks by people per km² (tools/join-pop.mjs).
    var dens = ['min', ['get', 'dens'], PEOPLE_CAP];   // the source is added in addWaddenLayers (round 3)
    map.addLayer({ id: 'people-3d', type: 'fill-extrusion', source: 'units_narrow_pop',
        paint: { 'fill-extrusion-color': wadHoverColor(['interpolate', ['linear'], dens, 0, PEOPLE_RAMP[0], PEOPLE_CAP / 2, PEOPLE_RAMP[1], PEOPLE_CAP, PEOPLE_RAMP[2]]),
            'fill-extrusion-height': ['*', dens, PEOPLE_M], 'fill-extrusion-vertical-gradient': true, 'fill-extrusion-opacity': 0 } }, before);
    // Round 7 (§6): the picked block in the selection colour, opaque, its own layer (extrusion opacity is per layer), before people-3d.
    map.addLayer({ id: 'people-3d-sel', type: 'fill-extrusion', source: 'units_narrow_pop', filter: WAD_NONE,
        paint: { 'fill-extrusion-color': wadSelColor('people'), 'fill-extrusion-height': ['*', dens, PEOPLE_M], 'fill-extrusion-vertical-gradient': true, 'fill-extrusion-opacity': 1 } }, 'people-3d');
    // Broad on the ground, default 14 km above it, narrow 28 km up: the story's "from broad to narrow" as one picture.
    [['slab-broad', 'ses_broader', C.broad, 0], ['slab-def', 'ses_default', C.def, 14000], ['slab-nar', 'ses_narrow', C.narrow, 28000]].forEach(function (s) {
        map.addLayer({ id: s[0], type: 'fill-extrusion', source: s[1],
            paint: { 'fill-extrusion-color': s[2], 'fill-extrusion-base': s[3], 'fill-extrusion-height': s[3] + 2500, 'fill-extrusion-opacity': 0 } }, before);
    });
    // Round 4 (§2a): a column on every area, one source and layer per chapter (each sized at its own view), and the column in
    // focus: a second layer of wider squares filtered to one id. Added empty, so a chapter that starts before the fetch finds
    // its layers; wadColsBuild fills them with setData.
    Object.keys(WAD_COLS).forEach(function (ch) {
        ['wad-col-', 'wad-colf-'].forEach(function (p, focus) {
            var l = { id: p + ch, type: 'fill-extrusion', source: p + ch, paint: { 'fill-extrusion-color': focus ? wadSelColor(ch) : WAD_COLS[ch][1],
                'fill-extrusion-height': ['get', 'h'], 'fill-extrusion-vertical-gradient': true, 'fill-extrusion-opacity': 0 } };
            if (focus) l.filter = WAD_NONE;
            map.addSource(p + ch, { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
            map.addLayer(l, before);
        });
    });
}

// Round 3: click on the map. The map stays `interactive: false` during the story (the page scrolls), but MapLibre still
// fires map events, so clicks and hover come from map.on() and queryRenderedFeatures.
var WAD_HOVER = WADDEN_DARK_MAP ? '#ffdc8f' : '#ffc95c', WAD_HOVER_OK = !!(window.matchMedia && matchMedia('(hover:hover)').matches);
var WAD_COUNTRY = { NL: 'Netherlands', DE: 'Germany', DK: 'Denmark' };
// Round 4: a chapter asks its column and focus layers too; the click handler prefers a column over the area under it (§2a).
var WAD_CLICK = { people: ['people-3d-sel', 'people-3d'], narrow: ['wad-col-narrow', 'wad-colf-narrow', 'units-narrow-fill'], broad: ['wad-col-broad', 'wad-colf-broad', 'units-broader-fill'],
    'broad-nh': ['wad-col-broad-nh', 'wad-colf-broad-nh', 'units-broader-fill'], 'default': ['wad-col-default', 'wad-colf-default', 'units-default-fill'],
    compare: ['slab-broad', 'slab-def', 'slab-nar'] };
var WAD_PLATE = { 'slab-broad': 'broad', 'slab-def': 'def', 'slab-nar': 'narrow' };
// Explore toggles: [layer shown, its opacity, layer asked on a click].
var WAD_EXPLORE = { broad: ['ses-broader', 1, 'ses-broad-fill'], def: ['ses-default', 1, 'ses-def-fill'], narrow: ['ses-narrow', 1, 'ses-nar-fill'], people: ['people-3d', 0.92, ['people-3d-sel', 'people-3d']] };
// Round 7 (§6): one selection colour per chapter, far (ΔE2000 ≥ 25, tools/check-round7.mjs) from every colour the chapter shows and
// from the hover colour: teal-green, or violet in narrow (its Wadden Sea is teal). The area fill each column chapter dims to 60 % while picked.
var WAD_SEL = WADDEN_DARK_MAP ? { teal: '#3ddbb0', violet: '#c49bff' } : { teal: '#00875a', violet: '#7d3ac8' };
function wadSelColor(ch) { return ch === 'narrow' ? WAD_SEL.violet : WAD_SEL.teal; }
var WAD_FILL = { broad: 'units-broader-fill', 'broad-nh': 'units-broader-fill', 'default': 'units-default-fill', narrow: 'units-narrow-fill' };
// Round 4: the chapters with columns [data file, colour]; the data file behind each chapter's clicks; the files; the plates' figures
// (total, land, sea, as in the story); a filter that matches nothing.
var WAD_COLS = { broad: ['broader', C.broad], 'broad-nh': ['broader', C.broad], 'default': ['default', C.def], narrow: ['narrow', C.narrow] };
var WAD_SET = { broad: 'broader', 'broad-nh': 'broader', 'default': 'default', narrow: 'narrow', people: 'narrow', explore: 'narrow' };
var WAD_FILE = { narrow: 'units_narrow_pop', broader: 'units_broader', 'default': 'units_default' };
var WAD_PLATE_FIG = { broad: [65304, 29010, 36294, 'The bottom plate'], def: [47667, 24875, 22792, 'The middle plate, 14 km up'], narrow: [23614, 15712, 7902, 'The top plate, 28 km up'] };
var WAD_NONE = ['==', ['id'], -1];
// The hand-made line along the Wadden coast (Den Helder → Delfzijl → Cuxhaven → Husum → Esbjerg) that orders next and previous.
var WAD_COAST = [[4.76, 52.96], [5.41, 53.17], [6.2, 53.4], [6.93, 53.33], [7.2, 53.6], [8.1, 53.55], [8.7, 53.87], [8.85, 54.13], [9.05, 54.48], [8.45, 55.47]];
// Round 7 (§6): hover never applies to the picked shape (it keeps its own colour under the selection tint).
function wadHoverColor(c) { return ['case', ['boolean', ['feature-state', 'focus'], false], c, ['boolean', ['feature-state', 'hover'], false], WAD_HOVER, c]; }
function wadEsc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function wadLoc() { return typeof WAD_LOC !== 'undefined' ? WAD_LOC : 'en-GB'; }   // round 27: numbers in the chosen language
function wadNum(n) { return n.toLocaleString(wadLoc(), { maximumFractionDigits: 1 }); }
function wadFmt(n) { return wadNum(n < 10 ? Math.round(n * 10) / 10 : Math.round(n)); }   // km²: whole numbers, one decimal under 10
function wadOrd(n) { var s = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }
// Competition ranking by people per km² among the inhabited ones: a tie shares its rank, the next one skips (12, 12, 14).
function wadRanks(fs) {
    var d = fs.filter(function (f) { return f.properties.pop > 0; }).map(function (f) { return f.properties.dens; });
    return fs.map(function (f) {
        var p = f.properties; if (!(p.pop > 0)) return null;
        var above = d.filter(function (x) { return x > p.dens; }).length, same = d.filter(function (x) { return x === p.dens; }).length;
        return { rank: above + 1, tied: same > 1, of: d.length };
    });
}
// Names trimmed after the first comma ("Elmshorn, Stadt" -> "Elmshorn") when the short name is unique; a name used more than once says so.
function wadShortNames(fs) {
    var full = {}, short = {}, cut = function (n) { return n.split(',')[0]; };
    fs.forEach(function (f) { var n = f.properties.name; full[n] = (full[n] || 0) + 1; short[cut(n)] = (short[cut(n)] || 0) + 1; });
    return fs.map(function (f) {
        var n = f.properties.name;
        return full[n] > 1 ? n + ' (one of ' + full[n] + ' with this name)' : short[cut(n)] > 1 ? n : cut(n);
    });
}
// The largest part's outer ring, and the centre of its bounding box, so Hamburg's islands don't pull it into the Elbe.
function wadLargest(g) {
    var best = null, most = -1;
    (g.type === 'Polygon' ? [g.coordinates] : g.coordinates).forEach(function (p) {
        var r = p[0], a = 0;
        for (var i = 0, j = r.length - 1; i < r.length; j = i++) a += (r[j][0] - r[i][0]) * (r[j][1] + r[i][1]);
        if (Math.abs(a) > most) { most = Math.abs(a); best = r; }
    });
    return best;
}
function wadCentre(g) {
    var best = wadLargest(g), x = best.map(function (c) { return c[0]; }), y = best.map(function (c) { return c[1]; });
    return [(Math.min.apply(null, x) + Math.max.apply(null, x)) / 2, (Math.min.apply(null, y) + Math.max.apply(null, y)) / 2];
}
// Round 4, pure functions (tools/check-round4.mjs runs these very lines). An outline's area in km² on the sphere, holes subtracted.
function wadRingArea(r) {
    var R = 6371008.8, d = Math.PI / 180, a = 0;
    for (var i = 0, j = r.length - 1; i < r.length; j = i++) a += (r[i][0] - r[j][0]) * d * (2 + Math.sin(r[j][1] * d) + Math.sin(r[i][1] * d));
    return Math.abs(a * R * R / 2);
}
function wadArea(g) {
    var s = 0;
    (g.type === 'Polygon' ? [g.coordinates] : g.coordinates).forEach(function (p) { p.forEach(function (r, k) { s += (k ? -1 : 1) * wadRingArea(r); }); });
    return s / 1e6;
}
// Whether a point lies inside an outline (even-odd over every ring, so holes count).
function wadInside(pt, g) {
    var c = false;
    (g.type === 'Polygon' ? [g.coordinates] : g.coordinates).forEach(function (p) { p.forEach(function (r) {
        for (var i = 0, j = r.length - 1; i < r.length; j = i++)
            if ((r[i][1] > pt[1]) !== (r[j][1] > pt[1]) && pt[0] < (r[j][0] - r[i][0]) * (pt[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c;
    }); });
    return c;
}
// Where a column stands: the centre of the largest part, or, where that lies outside the area (Esbjerg, Langeoog,
// Nordstrand…), the middle of the widest stretch inside the area on nine lines across that part.
function wadColumnAt(g) {
    var c = wadCentre(g), rings = [], best = c, wid = 0, y0 = Infinity, y1 = -Infinity;
    if (wadInside(c, g)) return c;
    (g.type === 'Polygon' ? [g.coordinates] : g.coordinates).forEach(function (p) { rings = rings.concat(p); });
    wadLargest(g).forEach(function (q) { y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); });
    for (var k = 1; k < 10; k++) {
        var y = y0 + (y1 - y0) * k / 10, xs = [];
        rings.forEach(function (r) {
            for (var i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > y) !== (r[j][1] > y)) xs.push((r[j][0] - r[i][0]) * (y - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]);
        });
        xs.sort(function (a, b) { return a - b; });
        for (var m = 0; m + 1 < xs.length; m += 2) if (xs[m + 1] - xs[m] > wid) { wid = xs[m + 1] - xs[m]; best = [(xs[m] + xs[m + 1]) / 2, y]; }
    }
    return best;
}
// How far along the coast line (km) a point lies, taken at the line's nearest point.
function wadCoastS(pt) {
    var k = Math.cos(53.8 * Math.PI / 180), P = function (q) { return [q[0] * k * 111, q[1] * 111]; }, p = P(pt), best = Infinity, s = 0, acc = 0;
    for (var i = 0; i + 1 < WAD_COAST.length; i++) {
        var a = P(WAD_COAST[i]), b = P(WAD_COAST[i + 1]), dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
        var t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (L * L))), d = Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy);
        if (d < best) { best = d; s = acc + t * L; }
        acc += L;
    }
    return s;
}
// One data file's figures: per area its name, column point, km², size rank and place along the coast; the coast order; average and largest.
function wadSet(fs) {
    var items = fs.map(function (f) { var at = wadColumnAt(f.geometry); return { p: f.properties, name: f.properties.name, at: at, area: wadArea(f.geometry), s: wadCoastS(at), g: f.geometry }; });
    var a = items.map(function (d) { return d.area; }), big = a.slice().sort(function (x, y) { return y - x; }), byName = {}, pos = [];
    var order = items.map(function (d, i) { return i; }).sort(function (x, y) { return items[x].s - items[y].s; });
    order.forEach(function (i, k) { pos[i] = k; });
    items.forEach(function (d, i) { byName[d.name] = i; d.big = big.indexOf(d.area) + 1; });
    return { items: items, order: order, pos: pos, byName: byName, avg: a.reduce(function (x, y) { return x + y; }, 0) / a.length, max: big[0] };
}
// §2a: sizes in screen pixels at the chapter's own view (phones: zoom − 1.2, pitch at most 50), turned into metres: the tallest
// column ~20 % of the screen high and ~6 px wide (narrow on phones 3.5 px); narrow on a square-root scale with a 12 px floor.
function wadView(loc, wide) { return { zoom: loc.zoom - (wide ? 0 : 1.2), pitch: wide ? loc.pitch : Math.min(loc.pitch, 50), lat: loc.center[1] }; }
function wadMpp(v) { return 40075016.686 * Math.cos(v.lat * Math.PI / 180) / (512 * Math.pow(2, v.zoom)); }   // metres per pixel at the view's centre
function wadColPx(a, max, H, sqrt) { return sqrt ? Math.max(12, 0.2 * H * Math.sqrt(a / max)) : 0.2 * H * a / max; }
function wadColWidth(wide, sqrt) { return sqrt && !wide ? 3.5 : 6; }
function wadCols(items, loc, wide, H, sqrt) {
    var v = wadView(loc, wide), mpp = wadMpp(v), up = mpp / Math.max(0.2, Math.sin(v.pitch * Math.PI / 180)), w = wadColWidth(wide, sqrt) * mpp;
    var max = Math.max.apply(null, items.map(function (d) { return d.area; }));
    function fc(k) {   // k: 1 for the columns, 1.6 for the wider squares of the column in focus
        return { type: 'FeatureCollection', features: items.map(function (d, i) {
            var x = d.at[0], y = d.at[1], dy = k * w / 2 / 111320, dx = dy / Math.cos(y * Math.PI / 180);
            return { type: 'Feature', id: i, properties: { h: Math.round(wadColPx(d.area, max, H, sqrt) * up) },
                geometry: { type: 'Polygon', coordinates: [[[x - dx, y - dy], [x + dx, y - dy], [x + dx, y + dy], [x - dx, y + dy], [x - dx, y - dy]]] } };
        }) };
    }
    return [fc(1), fc(1.6)];
}
// Round 7 (§5): the camera that fits an area's outline into the free part of the screen (pad: what covers it, the card and the
// text box; the top gets a quarter of the free height more, for the column). Not cameraForBounds or fitBounds (they add the
// map's current padding, or go through padView): the outline's box in flat world pixels at zoom 0 (y down), turned by the
// bearing b (x' = x cos b + y sin b, y' = −x sin b + y cos b), its centre turned back to a map point. Zoom: the box × 0.9 (at
// pitch 40 the near corners come out ~8 % wider), at most 10.9, never further out than the chapter's view; no free room keeps
// the chapter's zoom. colLoc: the view wadCols sizes the focus column for (wadView takes 1.2 off on phones, so it is added here).
function wadMerc(c) { return [(c[0] + 180) / 360 * 512, (180 - 180 / Math.PI * Math.log(Math.tan(Math.PI / 4 + c[1] * Math.PI / 360))) / 360 * 512]; }
function wadFitCam(g, loc, wide, W, H, pad) {
    var b = (loc.bearing || 0) * Math.PI / 180, cs = Math.cos(b), sn = Math.sin(b), u0 = Infinity, u1 = -Infinity, v0 = Infinity, v1 = -Infinity;
    (g.type === 'Polygon' ? [g.coordinates] : g.coordinates).forEach(function (p) { p[0].forEach(function (c) {
        var m = wadMerc(c), u = m[0] * cs + m[1] * sn, v = -m[0] * sn + m[1] * cs;
        u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v);
    }); });
    var fw = W - pad.left - pad.right, q = Math.max(0, Math.round((H - pad.top - pad.bottom) / 4)), fh = H - pad.top - pad.bottom - q, z0 = loc.zoom - (wide ? 0 : 1.2);
    var u = (u0 + u1) / 2, v = (v0 + v1) / 2, x = u * cs - v * sn, y = u * sn + v * cs, pitch = Math.min(wadView(loc, wide).pitch, 40);
    var zoom = fw > 0 && fh > 0 ? Math.max(z0, Math.min(10.9, Math.log2(0.9 * Math.min(fw / Math.max(u1 - u0, 1e-9), fh / Math.max(v1 - v0, 1e-9))))) : z0;
    var center = [x / 512 * 360 - 180, 360 / Math.PI * Math.atan(Math.exp((180 - y / 512 * 360) * Math.PI / 180)) - 90];
    return { center: center, zoom: zoom, pitch: pitch, bearing: loc.bearing || 0, padding: { top: pad.top + q, bottom: pad.bottom, left: pad.left, right: pad.right },
        colLoc: { center: center, zoom: zoom + (wide ? 0 : 1.2), pitch: pitch } };
}
// Round 5 (§1), phones: the camera pads only for what is really there while a card is open: the strip or the open card
// (22 px above the screen's edge, above the credit line, round 6) + 10 px; the text box is hidden in focus and the legend too.
function wadSheetPad() { return { top: 10, bottom: document.getElementById('wad-card').offsetHeight + 32, left: 10, right: 10 }; }
// Fill (or, after a resize across the phone line or a turned phone, rebuild) each chapter's columns; keep their heights for the label.
var wadColH = {};
function wadColsBuild(map) {
    var wide = window.innerWidth > 750;
    Object.keys(WAD_COLS).forEach(function (ch) {
        var s = wadSets[WAD_COLS[ch][0]], c = config.chapters.find(function (c) { return c.id === ch; });
        if (!s || !c) return;
        var g = wadCols(s.items, c.location, wide, window.innerHeight, ch === 'narrow');
        map.getSource('wad-col-' + ch).setData(g[0]); map.getSource('wad-colf-' + ch).setData(g[1]);
        wadColH[ch] = g[0].features.map(function (f) { return f.properties.h; }); wadColF[ch] = g[1];   // round 7: restored by wadUnfocus
    });
}
function wadAccent(ch) { return WAD_COLS[ch] ? WAD_COLS[ch][1] : C.narrow; }
// §1: the card. o: title, sub, figs [[number, unit]], note, html, bars [this, average, largest, caption], nav [place, count], accent;
// round 5: main [number, unit], the strip's one number on phones.
function wadCardHtml(o) {
    var sub = o.sub ? '<div class="wad-sub">' + wadEsc(o.sub) + '</div>' : '', note = o.note ? '<div class="wad-note">' + o.note + '</div>' : '';
    // Round 20: no number twice. On phones the strip shows the main number, so the details leave it out; the "This one" bar
    // has no number of its own (the card's figures show it).
    var phone = window.innerWidth <= 750, fl = o.figs && o.figs.filter(function (f) { return !(o.main && f[0] === o.main[0]); });   // round 21: also on laptops
    if (fl && !fl.length) fl = null;
    var figs = fl ? '<div class="wad-figs">' + fl.map(function (f) { return '<div><b>' + f[0] + '</b>' + f[1] + '</div>'; }).join('') + '</div>' : '';
    var bars = o.bars ? '<div class="wad-bars"><span style="grid-column:1/-1">' + o.bars[3] + '</span>' + [['This one', o.bars[0]], ['Average', o.bars[1]], ['Largest', o.bars[2]]].map(function (b) {
            return '<span>' + b[0] + '</span><i><i style="width:' + Math.max(1, 100 * b[1] / o.bars[2]).toFixed(1) + '%"></i></i><em>' + (b[0] === 'This one' ? '' : wadFmt(b[1])) + '</em>';
        }).join('') + '</div>' : '';
    var nav = o.nav ? '<div class="wad-nav"><button type="button" data-wad="prev" aria-label="Previous along the coast"' + (o.nav[0] > 0 ? '' : ' disabled') + '>‹</button><span>' + (o.nav[0] + 1) +
            ' of ' + o.nav[1] + ' along the coast</span><button type="button" data-wad="next" aria-label="Next along the coast"' + (o.nav[0] + 1 < o.nav[1] ? '' : ' disabled') + '>›</button></div>' : '';
    var head = '<div class="wad-card" style="--accent:' + o.accent + '"><button type="button" class="wad-x" data-wad="x" aria-label="Close"' + (o.nav ? ' title="Back to the overview"' : '') + '>×</button>';
    if (window.innerWidth > 750) return head + '<h4>' + wadEsc(o.title) + '</h4>' + (o.main ? '<div class="wad-main"><span><b>' + o.main[0] + '</b> ' + o.main[1] + '</span></div>' : '') +
        sub + figs + note + (o.html || '') + bars + (o.chart || '') + nav + '</div>';
    // Round 5 (§1), phones: the strip. Its top row (the name on one line, the main number) is a button that opens the details below
    // it and folds them back; explore spots show their plate rows in the strip; a card without details has no button.
    var more = sub + figs + (o.main ? note : '') + bars + (o.chart || ''), t = '<span class="wad-t">' + wadEsc(o.title) + '</span>' +
        (o.main || o.note ? '<span class="wad-main"><span>' + (o.main ? '<b>' + o.main[0] + '</b> ' + o.main[1] : o.note) + '</span></span>' : '');
    return head + '<div class="wad-head"><div class="wad-fold">' + t + '</div>' +
        '</div>' + (o.html || '') + (more ? '<div class="wad-more">' + more + '</div>' : '') + nav + '</div>';
}
// Round 29: a line chart in the card: the people living in the area (its Kreis, COROP region, province or Danish
// municipality) on 1 January of each year, from data/pop_series.json. One series, so no legend: the heading names it.
// A finger or the mouse on the chart shows the year and the number (crosshair).
var wadPop = null;
if (typeof fetch === 'function') fetch('./data/pop_series.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { wadPop = j; }, function () {});
function wadPopChart(country, name, named) {
    var d = wadPop && wadPop[country + ':' + name]; if (!d || d.s.length < 3) return '';
    var s = d.s, n = s.length, W = 300, H = 96, L = 6, R = 6, T = 14, B = 18;
    var v = s.map(function (x) { return x[1]; }), lo = Math.min.apply(null, v), hi = Math.max.apply(null, v), span = (hi - lo) || 1;
    lo -= span * 0.12; hi += span * 0.12;   // a little air above and below the line
    var y0 = s[0][0], y1 = s[n - 1][0];
    var X = function (y) { return L + (W - L - R) * (y - y0) / ((y1 - y0) || 1); }, Y = function (p) { return T + (H - T - B) * (1 - (p - lo) / (hi - lo)); };
    var pts = s.map(function (x) { return X(x[0]).toFixed(1) + ',' + Y(x[1]).toFixed(1); });
    var ch = (v[n - 1] - v[0]) / v[0] * 100, chs = (ch > 0 ? '+' : ch < 0 ? '\u2212' : '') + Math.abs(ch).toLocaleString(wadLoc(), { maximumFractionDigits: 1 }) + '%';
    var ex = X(y1), ey = Y(v[n - 1]);
    return '<div class="wad-chart" data-pop="' + wadEsc(country + ':' + name) + '"><div class="wad-ch-h"><span class="wad-ch-t">People</span>' + (named ? ' <span class="wad-ch-n">' + wadEsc(name) + '</span>' : '') +
        '<span class="wad-ch-c">' + y0 + '\u2013' + y1 + ' <b>' + chs + '</b></span></div>' +
        '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + wadEsc(name) + ': ' + wadNum(v[0]) + ' (' + y0 + ') ' + wadNum(v[n - 1]) + ' (' + y1 + ')">' +
        '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + (H - B) + '" y2="' + (H - B) + '" class="wad-ch-ax"/>' +
        '<polygon points="' + L + ',' + (H - B) + ' ' + pts.join(' ') + ' ' + (W - R) + ',' + (H - B) + '" class="wad-ch-a"/>' +
        '<polyline points="' + pts.join(' ') + '" class="wad-ch-l"/>' +
        '<text x="' + L + '" y="' + (H - 4) + '" class="wad-ch-x">' + y0 + '</text><text x="' + (W - R) + '" y="' + (H - 4) + '" text-anchor="end" class="wad-ch-x">' + y1 + '</text>' +
        '<text x="' + L + '" y="' + (Y(v[0]) - 7).toFixed(1) + '" class="wad-ch-v">' + wadNum(v[0]) + '</text>' +
        '<text x="' + (W - R) + '" y="' + (ey - 9).toFixed(1) + '" text-anchor="end" class="wad-ch-v">' + wadNum(v[n - 1]) + '</text>' +
        '<circle cx="' + ex.toFixed(1) + '" cy="' + ey.toFixed(1) + '" r="4" class="wad-ch-d"/>' +
        '<g class="wad-ch-hv" style="display:none"><line y1="' + T + '" y2="' + (H - B) + '" class="wad-ch-hl"/><circle r="5.5" class="wad-ch-d"/><text class="wad-ch-tt" y="10"></text></g>' +
        '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="transparent" class="wad-ch-hit"/></svg>' +
        '<div class="wad-ch-s">' + d.src + '</div></div>';
}
// Round 31: the point stays where it is put (the user, 9 Dec 2026). A click or tap on the chart pins the point to that year;
// on a phone the finger drags it along the line (sideways; up and down still scroll the card); with a mouse, hovering previews a
// year and leaving the chart puts the point back on the pinned year (or on the last year, when none is pinned).
function wadPopK(svg, d, clientX) {
    var r = svg.getBoundingClientRect(), W = 300, L = 6, R = 6, s = d.s, n = s.length, y0 = s[0][0], y1 = s[n - 1][0];
    var fx = (clientX - r.left) / r.width * W, yr = y0 + (fx - L) / (W - L - R) * (y1 - y0), k = 0;
    s.forEach(function (x, i) { if (Math.abs(x[0] - yr) < Math.abs(s[k][0] - yr)) k = i; });
    return k;
}
function wadPopDraw(svg, d, k) {
    var c = svg.querySelectorAll('circle')[0], g = svg.querySelector('.wad-ch-hv'), s = d.s;
    if (k === null) { g.style.display = 'none'; svg.classList.remove('wad-ch-on'); if (c) c.style.opacity = ''; return; }
    var line = svg.querySelector('.wad-ch-l').getAttribute('points').split(' ')[k].split(',');
    g.style.display = ''; g.querySelector('line').setAttribute('x1', line[0]); g.querySelector('line').setAttribute('x2', line[0]);
    g.querySelector('circle').setAttribute('cx', line[0]); g.querySelector('circle').setAttribute('cy', line[1]);
    var tt = g.querySelector('text'), x = +line[0]; tt.textContent = s[k][0] + ': ' + wadNum(s[k][1]);
    tt.setAttribute('x', x); tt.setAttribute('text-anchor', x < 80 ? 'start' : x > 220 ? 'end' : 'middle');
    svg.classList.add('wad-ch-on'); if (c) c.style.opacity = 0;
}
function wadPopSvg(e) {
    var svg = e.target.closest && e.target.closest('.wad-chart svg'), d = svg && wadPop && wadPop[svg.parentNode.dataset.pop];
    return d ? [svg, d] : null;
}
var wadPopDrag = null;
function wadPopDown(e) {
    var h = wadPopSvg(e); if (!h) return;
    var k = wadPopK(h[0], h[1], e.clientX); h[0].dataset.k = k; wadPopDraw(h[0], h[1], k);
    if (e.pointerType !== 'mouse') { wadPopDrag = { svg: h[0], d: h[1], id: e.pointerId }; try { h[0].setPointerCapture(e.pointerId); } catch (x) {} }
}
function wadPopMove(e) {
    if (wadPopDrag && e.pointerId === wadPopDrag.id) {   // the finger drags the pinned point
        var k = wadPopK(wadPopDrag.svg, wadPopDrag.d, e.clientX); wadPopDrag.svg.dataset.k = k; wadPopDraw(wadPopDrag.svg, wadPopDrag.d, k); return;
    }
    if (e.pointerType !== 'mouse') return;
    var h = wadPopSvg(e); if (h) wadPopDraw(h[0], h[1], wadPopK(h[0], h[1], e.clientX));   // the mouse previews a year
}
function wadPopUp(e) { if (wadPopDrag && e.pointerId === wadPopDrag.id) wadPopDrag = null; }
function wadPopOut(e) {
    if (e.pointerType !== 'mouse' || !(e.target.matches && e.target.matches('.wad-chart svg'))) return;
    var svg = e.target, d = wadPop && wadPop[svg.parentNode.dataset.pop]; if (!d) return;
    wadPopDraw(svg, d, svg.dataset.k ? +svg.dataset.k : null);
}
if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('pointerdown', wadPopDown); document.addEventListener('pointermove', wadPopMove);
    document.addEventListener('pointerup', wadPopUp); document.addEventListener('pointercancel', wadPopUp);
    document.addEventListener('pointerleave', wadPopOut, true);
}
function wadAreaCard(ch, s, i) {
    var d = s.items[i], p = d.p, people = ch === 'people' || ch === 'explore', narrow = WAD_SET[ch] === 'narrow';
    var o = { title: d.name, sub: p.unit + ' · ' + (WAD_COUNTRY[p.country] || p.country), accent: wadAccent(ch),
        main: people ? [wadNum(Math.round(p.dens)), 'people per km²'] : [wadFmt(d.area), 'km²'] };   // round 5: the number on the column's label
    // Round 21: the rank goes on the sub line (it had a row of its own, half empty); the figures only add what the main number doesn't say.
    if (narrow) {
        o.figs = d.rank ? [[wadFmt(d.area), 'km²'], [wadNum(p.pop), 'people'], [wadNum(Math.round(p.dens)), 'per km²']] : null;
        o.sub += ' · ' + (d.rank ? (d.rank.tied ? 'shared ' : '') + wadOrd(d.rank.rank) + ' densest of ' + d.rank.of : 'nobody lives here');
    } else o.sub += ' · ' + wadOrd(d.big) + ' largest of ' + s.items.length;
    // §2c: the area's number next to the chapter's average and largest, on a straight scale.
    o.bars = people ? [p.dens, s.dAvg, s.dMax, 'People per km² · ' + s.items.length + ' municipalities']
                    : [d.area, s.avg, s.max, 'Area in km² · ' + s.items.length + (narrow ? ' municipalities' : ' areas')];
    if (ch !== 'explore') o.nav = [s.pos[i], s.items.length];
    if (!narrow) o.chart = wadPopChart(p.country, d.name, false);   // round 29: how many people lived here, year by year
    return wadCardHtml(o);
}
// Round 11: the picked plate stays, the other two go see-through (0.12), until the card closes.
var wadPlateSel = null;
function wadPlateFade(map, k) {
    wadPlateSel = k;
    Object.keys(WAD_PLATE).forEach(function (id) { wadFade(map, id, !k ? wadChOp('compare', id) : WAD_PLATE[id] === k ? 0.95 : 0.12); });
}
function wadPlateCard(map, k) {
    if (wadPlateSel === k) return wadCardClose(map, false);   // round 13: a second tap on the picked plate deselects it
    var f = WAD_PLATE_FIG[k];
    wadPlateFade(map, k);
    wadCardShow(map, wadCardHtml({ title: WAD_BADGES[k][0].split(' · ')[0] + ' SES', sub: f[3], accent: WAD_BADGES[k][1], main: [wadNum(f[0]), 'km² in total'],
        figs: [[wadNum(f[0]), 'km² in total'], [wadNum(f[1]), 'km² land'], [wadNum(f[2]), 'km² sea']] }), []);
}
function wadPlate(k) { return '<div class="wad-plate" style="border-left-color:' + WAD_BADGES[k][1] + '">' + WAD_BADGES[k][0] + '</div>'; }
// The gate: layers at opacity 0 still answer queries, so only the current chapter's layers (in explore: the switched-on ones) are asked.
// Round 7: while an area is picked its chapter's other columns are hidden (§5), so they aren't asked either.
function wadLayersNow() {
    if (wadActive !== 'explore') return (WAD_CLICK[wadActive] || []).filter(function (id) { return !(wadSel && /^wad-col-/.test(id)); });
    return Object.keys(WAD_EXPLORE).filter(function (k) { return wadToggles[k]; }).reduce(function (a, k) { return a.concat(WAD_EXPLORE[k][2]); }, []);
}
function wadHoverOff(map) {
    if (wadHoverId !== null) map.setFeatureState({ source: 'units_narrow_pop', id: wadHoverId }, { hover: false });
    wadHoverId = null; map.getCanvas().style.cursor = '';
}
// Round 7 (§7): the card always in a fixed place, never at the point clicked: on laptops the lower left of the free map (the
// camera's padding keeps that corner free), on phones the sheet. The scroll that closes it counts from its opening (both sizes).
function wadCardShow(map, html, keys) {
    var wide = window.innerWidth > 750, el = document.getElementById('wad-card');
    wadInfoFor = keys; wadCardArgs = [map, html, keys];
    if (!el.className) wadFocusY = window.scrollY;
    el.innerHTML = html; el.className = wide ? 'wad-fixed' : 'wad-sheet wad-open';   // round 23 (the user): no Details/Less button, the details always show
    // Round 23 (the user): on phones the map's credit line moves into the card while it is open (still on screen, as OSM and
    // CARTO ask), so the card can use the bottom edge and the full width.
    var osm = document.getElementById('wad-osm'), kc = el.querySelector('.wad-card');
    // Round 24 (the user, 8 Dec 2026): no credit line in the card either; the map's credits are hidden while a phone card is open.
    if (!wide) document.body.classList.add('wad-focus');   // round 5 (§1): a card on a phone is focus mode (its CSS is phone-only)
    wadLegendRoom();
}
// §2b: the number on top of the column in focus. MapLibre 4.7.1 can't lift a symbol off the ground, so an HTML label is moved
// to the column's top on every frame (the transform's 3D pixel matrix takes the height in metres); off screen it hides.
var wadLabelEl = null;
function wadLabel(map, text, accent) {
    if (!wadLabelEl) {
        wadLabelEl = document.createElement('div'); wadLabelEl.className = 'wad-label'; map.getContainer().appendChild(wadLabelEl);
        map.on('render', function () { wadLabelPos(map); });
    }
    wadLabelEl.style.display = text ? '' : 'none';
    if (text) { wadLabelEl.textContent = text; wadLabelEl.style.setProperty('--accent', accent); wadLabelPos(map); }
}
function wadLabelPos(map) {
    if (!wadSel || !wadLabelEl) return;
    var t = map.transform, p = t.coordinatePoint(maplibregl.MercatorCoordinate.fromLngLat(wadSel.at), wadSel.h, t.pixelMatrix3D);
    var ok = isFinite(p.x) && isFinite(p.y) && p.x >= 0 && p.y >= 0 && p.x <= t.width && p.y <= t.height, c = document.getElementById('wad-card');
    if (ok) wadLabelEl.style.transform = 'translate(' + p.x.toFixed(1) + 'px,' + p.y.toFixed(1) + 'px) translate(-50%,calc(-100% - 4px))';
    if (ok && c.className) {   // round 7 (§7): hidden while its box overlaps the card's (the card shows the same figure)
        var a = wadLabelEl.getBoundingClientRect(), k = c.getBoundingClientRect();
        ok = a.right <= k.left || a.left >= k.right || a.bottom <= k.top || a.top >= k.bottom;
    }
    wadLabelEl.style.visibility = ok ? '' : 'hidden';
}
// Round 7: a paint opacity with its own 0.3 s transition first (the template leaves 1.2-1.8 s); delay for a fly-back.
function wadFade(map, id, v, delay) {
    var p = map.getLayer(id).type + '-opacity';
    map.setPaintProperty(id, p + '-transition', { duration: 300, delay: delay || 0 }); map.setPaintProperty(id, p, v);
}
function wadChOp(ch, id) {   // a layer's opacity in a chapter (config.js)
    var c = config.chapters.find(function (c) { return c.id === ch; }), e = c && c.onChapterEnter.find(function (l) { return l.layer === id; });
    return e ? e.opacity : 0;
}
// The one cleanup (§1): every close, a chapter change and an explore spot click come here. Round 7: the request id moves on (a
// glide still running reveals nothing), the focus column gets its chapter-view data back, the other columns and the area fill
// return (after `delay`: the fly-back's length), the picked block's copy and focus go, the ground selection fades out.
function wadUnfocus(map, delay) {
    wadFindOff(map); wadActOff();   // round 20: a link's outline goes with its card   // round 18: a found place or tour stop (its marker and outline) goes with any other selection
    var s = wadSel; wadSel = null; wadReq++;
    if (!s) return;
    var ch = s.ch;
    if (WAD_COLS[ch]) {
        map.setFilter('wad-colf-' + ch, WAD_NONE); if (wadColF[ch]) map.getSource('wad-colf-' + ch).setData(wadColF[ch]);
        wadFade(map, 'wad-colf-' + ch, wadChOp(ch, 'wad-colf-' + ch)); wadFade(map, 'wad-col-' + ch, wadChOp(ch, 'wad-col-' + ch), delay);
        wadFade(map, WAD_FILL[ch], wadChOp(ch, WAD_FILL[ch]));
    }
    if (WAD_SET[ch] === 'narrow') map.setFeatureState({ source: 'units_narrow_pop', id: s.i }, { focus: false });
    if (ch === 'people' || ch === 'explore') {
        map.setFilter('people-3d-sel', WAD_NONE); map.setFilter('people-3d', null);
        wadFade(map, 'people-3d', ch === 'explore' && !wadToggles.people ? 0 : 0.92);
    }
    ['wad-sel-fill', 'wad-sel-halo', 'wad-sel-line'].forEach(function (id) { map.setPaintProperty(id, map.getLayer(id).type + '-opacity', 0); });
    wadLabel(map, null);
}
// The ×, a chapter change (fly false) and an explore toggle that hides what the card shows: one way to close; the ×, and
// scrolling on, fly back to the chapter's view.
function wadCardClose(map, fly) {
    var back = fly && wadFocus && wadActive !== 'explore', el = document.getElementById('wad-card');
    var c = config.chapters.find(function (c) { return c.id === wadActive; });
    wadUnfocus(map, back && !WAD_REDUCED ? wadDuration(map, c.location) : 0); wadInfoFor = []; wadCardArgs = null;
    if (wadPlateSel) wadPlateFade(map, null);   // round 11: all three plates back
    document.body.classList.remove('wad-focus');   // round 5: before the fly-back, so the legend is back when padView measures it
    if (el && el.className) { el.className = ''; el.innerHTML = ''; wadLegendRoom(); }
    if (back) wadMove(map, c);
}
// Area i of the chapter's data file: the card, the selection on the ground (§6), the number, and (not in explore, round 3) the
// camera: round 7 (§5) fits the area into the free part of the screen (the people chapter keeps round 3's step closer).
function wadPick(map, i) {
    var ch = wadActive, s = wadSets[WAD_SET[ch]], d = s && s.items[i], people = ch === 'people' || ch === 'explore', sc = wadSelColor(ch);
    if (!d) return;
    wadUnfocus(map);
    wadSel = { ch: ch, i: i, at: d.at, h: people ? Math.min(d.p.dens, PEOPLE_CAP) * PEOPLE_M : (wadColH[ch] || [])[i] || 0,
        label: people ? wadNum(Math.round(d.p.dens)) + ' per km²' : wadFmt(d.area) + ' km²', accent: wadAccent(ch) };
    if (WAD_SET[ch] === 'narrow') map.setFeatureState({ source: 'units_narrow_pop', id: i }, { focus: true });
    if (people) {   // §6: the picked block in the selection colour, the rest see-through
        map.setFilter('people-3d-sel', ['==', ['id'], i]); map.setFilter('people-3d', ['!=', ['id'], i]); wadFade(map, 'people-3d', 0.35);
    }
    if (WAD_COLS[ch]) { wadFade(map, 'wad-col-' + ch, 0); wadFade(map, WAD_FILL[ch], 0.6 * wadChOp(ch, WAD_FILL[ch])); }
    map.getSource('wad-sel').setData({ type: 'FeatureCollection', features: [{ type: 'Feature', properties: { name: d.name }, geometry: d.g }] });
    map.setPaintProperty('wad-sel-fill', 'fill-color', sc); map.setPaintProperty('wad-sel-line', 'line-color', sc);
    map.setPaintProperty('wad-sel-fill', 'fill-opacity', 0.35); map.setPaintProperty('wad-sel-halo', 'line-opacity', 0.9); map.setPaintProperty('wad-sel-line', 'line-opacity', 1);
    wadCardShow(map, wadAreaCard(ch, s, i), people ? ['people'] : []);
    if (ch === 'explore' || ch === 'people') wadLabel(map, wadSel.label, wadSel.accent);
    wadFocus = true;   // round 11: explore zooms in too (the reader asked for it on a phone)   // before easeTo: the flight it stops ends at once, and its moveend must not start the drift
    wadFit(map);
}
// Round 7 (§5): the camera for the picked area, for the card as it is now (wadPick, and the strip's fold). Column chapters: the
// fit, and the focus column rebuilt for the fit's view (hidden until this glide's own moveend, wadReveal). Laptops: the text box
// on the left and the fixed card's corner (its height + 24 px + 12 px) at the bottom stay free.
function wadFit(map, duration) {
    var s = wadSel, d = wadSets[WAD_SET[s.ch]].items[s.i], c = config.chapters.find(function (c) { return c.id === s.ch; });
    var wide = window.innerWidth > 750, W = window.innerWidth, H = window.innerHeight, col = !!WAD_COLS[s.ch];
    var pad = wide ? { left: Math.round(W * 0.4), right: 30, top: 30, bottom: document.getElementById('wad-card').offsetHeight + 36 } : wadSheetPad();
    // Round 11: the people blocks (people, explore) get the same fit, at most 2 levels closer than the chapter's view, so the
    // area sits in the free part above the card instead of under it.
    var o = wadFitCam(d.g, c.location, wide, W, H, pad);
    if (!col) o.zoom = Math.min(o.zoom, c.location.zoom - (wide ? 0 : 1.2) + 2);
    if (col) {
        var g = wadCols(wadSets[WAD_SET[s.ch]].items, o.colLoc, wide, H, s.ch === 'narrow');
        map.setPaintProperty('wad-colf-' + s.ch, 'fill-extrusion-opacity-transition', { duration: 0 });
        map.setPaintProperty('wad-colf-' + s.ch, 'fill-extrusion-opacity', 0);
        map.getSource('wad-colf-' + s.ch).setData(g[1]); map.setFilter('wad-colf-' + s.ch, ['==', ['id'], s.i]);
        s.h = g[0].features[s.i].properties.h; wadLabel(map, null);
    }
    var cam = { center: o.center, zoom: o.zoom, padding: o.padding, easing: WAD_SOFT, pitch: o.pitch, bearing: o.bearing };   // back to the chapter's bearing (the drift turned it), pitch at most 40
    cam.duration = duration || wadDuration(map, { center: o.center, zoom: o.zoom + (wide ? 0 : 1.2), pitch: o.pitch, bearing: o.bearing });
    map.easeTo(cam, { wadReq: ++wadReq });   // the id before easeTo: a reduced-motion ease ends inside it
}
function wadReveal(map) {   // the fit's own moveend: the rebuilt column and its number fade in
    var s = wadSel; if (!s) return;
    if (WAD_COLS[s.ch]) wadFade(map, 'wad-colf-' + s.ch, wadChOp(s.ch, 'wad-colf-' + s.ch));
    wadLabel(map, s.label, s.accent);
}
// Round 5 (§1): the strip's top row opens the details and folds them back; when the camera went to an area (wadFocus) round 7
// fits it again for the new card height (zoom, focus column, its number), so the area stays above the card.
function wadFold(map) {
    var el = document.getElementById('wad-card'), b = el.querySelector('button.wad-fold');
    wadCardOpen = !wadCardOpen; el.classList.toggle('wad-open', wadCardOpen); if (b) b.setAttribute('aria-expanded', wadCardOpen);
    if (wadFocus && wadSel) wadFit(map, 700);
}
function wadOpen(map, i, name) {
    var s = wadSets[WAD_SET[wadActive]];
    if (s === false) wadCardShow(map, wadCardHtml({ title: name || 'This area', note: 'Figures unavailable', accent: wadAccent(wadActive) }), ['people']);
    else if (s && wadSel && wadSel.ch === wadActive && wadSel.i === i) wadCardClose(map, true);   // round 13: a second tap on the picked area deselects it
    else if (s) wadPick(map, i);   // nothing to click before the figures have loaded
}
// §1: next and previous along the coast (‹ ›, the arrow keys; round 30: no swipe); they stop at the ends. Not in compare or explore.
function wadStep(map, dir) {
    if (!wadSel || wadSel.ch !== wadActive || wadActive === 'explore') return;
    var s = wadSets[WAD_SET[wadActive]], k = s.pos[wadSel.i] + dir;
    if (k >= 0 && k < s.order.length) wadPick(map, s.order[k]);
}
function wadToggle(map, k, on) {
    var l = WAD_EXPLORE[k]; wadToggles[k] = on;
    map.setPaintProperty(l[0], map.getLayer(l[0]).type + '-opacity', on ? l[1] : 0);
    if (!on && k === 'people') wadHoverOff(map);
    if (!on && wadInfoFor.indexOf(k) >= 0) wadCardClose(map, true);   // info about a layer that went
}
// Explore unlocks the map (cooperative: a plain wheel or one finger still scrolls the page); every other chapter locks it.
function wadLock(map, lock) {
    ['dragPan', 'scrollZoom', 'dragRotate', 'touchZoomRotate'].forEach(function (h) { map[h][lock ? 'disable' : 'enable'](); });
    // Round 37: cooperative gestures only act through the handlers above, so they can stay on; switching them off while their
    // hint was showing made MapLibre throw 0.1 s later (its hint box was already gone).
    if (!lock && !map.cooperativeGestures.isEnabled()) map.cooperativeGestures.enable();
    map.getCanvasContainer().classList.toggle('maplibregl-interactive', !lock);   // the grab cursor
    if (!lock && !wadNav) map.addControl(wadNav = new maplibregl.NavigationControl(), 'bottom-left');
    if (lock && wadNav) { map.removeControl(wadNav); wadNav = null; }
}
function wadClicks(map) {
    // Round 4: the three data files behind the cards and the columns (not querySourceFeatures: its tile-cut shapes give wrong areas).
    Object.keys(WAD_FILE).forEach(function (k) {
        fetch('./data/' + WAD_FILE[k] + '.geojson').then(function (r) { if (!r.ok) throw r; return r.json(); }).then(function (g) {
            var fs = g.features, s = wadSet(fs);
            if (k === 'narrow') {
                var rank = wadRanks(fs), name = wadShortNames(fs), dens = fs.map(function (f) { return f.properties.dens; });
                s.items.forEach(function (d, i) { d.rank = rank[i]; d.name = name[i]; });
                s.dAvg = dens.reduce(function (x, y) { return x + y; }, 0) / dens.length; s.dMax = Math.max.apply(null, dens);
            }
            wadSets[k] = s; wadColsBuild(map);
        }).catch(function () { wadSets[k] = false; });
    });
    // Round 7 (§5): one persistent moveend; only the current fit's own (its event data, wadReq) reveals the rebuilt column.
    map.on('moveend', function (e) { if (e.wadReq && e.wadReq === wadReq) wadReveal(map); });
    map.on('click', function (e) {
        var t = e.originalEvent && e.originalEvent.target;
        if (t && t.closest && t.closest('.wad-card')) return;   // a click on the card isn't a click on the map
        var ids = wadLayersNow(), hits = ids.length ? map.queryRenderedFeatures(e.point, { layers: ids }) : [];
        // Hits come in style and depth order, not in the order asked: a column standing over a neighbouring area wins over that area.
        var f = hits.filter(function (h) { return /^wad-colf?-/.test(h.layer.id); })[0] || hits.filter(function (h) { return h.source === 'units_narrow_pop'; })[0];
        if (f) return wadOpen(map, f.id, f.properties.name);   // opens open or folded, as the reader last left it
        if (wadActive === 'explore') {   // open ground: every definition the spot lies in
            var on = ['broad', 'def', 'narrow'].filter(function (k) { return wadToggles[k]; });
            var inside = on.filter(function (k) { return hits.some(function (h) { return h.layer.id === WAD_EXPLORE[k][2]; }); });
            if (!on.length) return;
            wadUnfocus(map);
            wadCardShow(map, wadCardHtml({ title: inside.length ? 'This spot lies in' : 'Outside the definitions shown', html: inside.map(wadPlate).join(''), accent: '#9aa2a8' }),
                inside.length ? inside : on);
        } else if (wadActive === 'compare') { if (hits[0]) { wadPlateCard(map, WAD_PLATE[hits[0].layer.id]); } }
        else if (hits[0]) {   // broad and default regions, found by name (all unique; the files have no ids)
            var s = wadSets[WAD_SET[wadActive]];
            wadOpen(map, s ? s.byName[hits[0].properties.name] : -1, hits[0].properties.name);
        }
    });
    if (WAD_HOVER_OK) map.on('mousemove', function (e) {   // phones send a mousemove with each tap: no hover there
        var ids = wadLayersNow().filter(function (id) { return !/^ses-/.test(id); });   // in explore only the blocks get a hand
        var f = ids.length ? map.queryRenderedFeatures(e.point, { layers: ids })[0] : null, id = f && f.source === 'units_narrow_pop' ? f.id : null;
        if (id !== wadHoverId) { wadHoverOff(map); if (id !== null) map.setFeatureState({ source: 'units_narrow_pop', id: wadHoverId = id }, { hover: true }); }
        map.getCanvas().style.cursor = f ? 'pointer' : '';
    });
    map.on('mouseout', function () { wadHoverOff(map); });
    var leg = document.getElementById('legend');
    if (leg) leg.addEventListener('click', function (e) {   // one listener: setLegend rewrites the legend's contents
        var t = e.target.closest && e.target.closest('[data-wad]'), k = t && t.dataset.wad, h = e.target.closest && e.target.closest('.wad-leg-h');
        if (h) wadLegendFold(leg, h);   // round 5 (§2): the phone's first line folds and unfolds the legend (the camera stays)
        else if (k === 'back') { e.preventDefault(); var s = document.getElementById('compare'); if (s) s.scrollIntoView({ behavior: 'smooth' }); }
        else if (k && WAD_EXPLORE[k]) wadToggle(map, k, t.checked);
    });
    if (leg) leg.addEventListener('keydown', function (e) {
        if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('wad-leg-h')) { e.preventDefault(); wadLegendFold(leg, e.target); }
    });
    // Round 4: the card's ×, ‹ and › (in the popup or the sheet); the arrow keys while a card is open (round 30: no swipe).
    document.addEventListener('click', function (e) {
        var b = e.target.closest && e.target.closest('.wad-card [data-wad]'), k = b && b.dataset.wad;
        if (k === 'x') wadCardClose(map, true); else if (k === 'fold') wadFold(map); else if (k === 'prev' || k === 'next') wadStep(map, k === 'next' ? 1 : -1);
    });
    // Round 30: no sideways swipe on the card any more; only ‹ and › change the area (the user, 9 Dec 2026).
    // Round 5 (§1): scrolling the page by more than 60 px while a card is open means "back to the story"; round 7: on laptops too.
    window.addEventListener('scroll', function () {
        if (wadCardArgs && Math.abs(window.scrollY - wadFocusY) > 60) wadCardClose(map, true);
    }, { passive: true });
    document.addEventListener('keydown', function (e) {
        if (!wadSel || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') || e.altKey || e.ctrlKey || e.metaKey || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
        if (wadActive === 'explore') return;   // Up and Down still scroll the page
        e.preventDefault(); wadStep(map, e.key === 'ArrowRight' ? 1 : -1);
    });
    // §2a: columns are sized for phone or laptop, so a resize across the 750 px line or a turned phone rebuilds them; an open card
    // stays with its area (its camera padding and the number's height recomputed).
    var shape = (window.innerWidth > 750) + '/' + (window.innerWidth > window.innerHeight);
    window.addEventListener('resize', function () {
        var now = (window.innerWidth > 750) + '/' + (window.innerWidth > window.innerHeight);
        if (now === shape) return;
        var crossed = now.split('/')[0] !== shape.split('/')[0];
        shape = now; wadColsBuild(map);
        // Round 5 (§1): across the 750 px line the card closes and the view flies back like the × (padView pads for the new width).
        if (crossed) { setLegend(wadLegendKeys); if (wadCardArgs) wadCardClose(map, true); }
        else if (wadSel && wadSel.ch === wadActive) wadPick(map, wadSel.i); else if (wadCardArgs) wadCardShow.apply(null, wadCardArgs);
    });
}

// Round 10: getting around, like ArcGIS StoryMaps' story navigation. A slim bar (laptops) or a "Part n ▾" button
// (phones) once the title page has scrolled away: the parts, the current one marked, a progress line, a share button.
// The title page lists the same parts. Every chapter has its own link (#broad, #harlingen…), kept in the address bar
// while reading, so a shared link opens at that chapter. WAD_NAV = false switches all of it off.
// Round 11: a better look, above all on phones: the phone's list is a card under the bar with a numbered row per part
// (a line under each), the current row tinted, a dimmed page behind it; the share button is an icon on phones.
var WAD_NAV = true;
var WAD_NAV_PARTS = [['why', 'i', 'Introduction', 'A sea shaped by people'], ['part-landscape', '1', 'Landscape', 'Height and ecological quality'],
    ['part-lines', '2', 'Lines', 'Units on land, zones at sea'], ['part-people', '3', 'Three definitions', 'Broad, default and narrow'],
    ['explore', '★', 'Explore', 'Your own map, every layer']];
var WAD_SHARE_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>';
var WAD_STAR_SVG = '<svg width="1em" height="1em" viewBox="0 -0.45 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"/></svg>';
// Round 17: centre each number's ink in its circle. A digit's box is not its ink: fonts leave more room above than
// below, and a "1" has more space on its left than its right. The canvas gives the ink's edges around the baseline
// and the start of the text; the number is moved by the difference. Again once the fonts have loaded and on a resize
// (the circles are bigger in the phone's list).
function wadNavCentre() {
    var ctx = document.createElement('canvas').getContext('2d');
    document.querySelectorAll('.n .g').forEach(function (g) {
        g.style.transform = '';
        var c = g.parentNode.getBoundingClientRect(), t = g.firstChild; if (!c.width || !t) return;
        var m = document.createElement('span'); m.style.cssText = 'display:inline-block;width:0;height:0'; g.appendChild(m);
        var base = m.getBoundingClientRect().top; g.removeChild(m);
        var r = document.createRange(); r.selectNodeContents(t); var x0 = r.getBoundingClientRect().left;
        var cs = getComputedStyle(g); ctx.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
        var k = ctx.measureText(t.textContent);
        var ix = x0 + (k.actualBoundingBoxRight - k.actualBoundingBoxLeft) / 2, iy = base + (k.actualBoundingBoxDescent - k.actualBoundingBoxAscent) / 2;
        g.style.transform = 'translate(' + (c.left + c.width / 2 - ix).toFixed(2) + 'px,' + (c.top + c.height / 2 - iy).toFixed(2) + 'px)';
    });
}
function wadNavIds() { return (config.chapters || []).map(function (c) { return c.id; }); }
function wadNavOpen(on) {
    var n = document.getElementById('wad-nav'); if (!n) return;
    n.classList.toggle('open', on); document.body.classList.toggle('wad-nav-open', on);
    var b = n.querySelector('.wad-nav-cur'); if (b) b.setAttribute('aria-expanded', on);
}
function wadNavGo(id) {
    var el = document.getElementById(id); if (!el) return;
    // The step's top at 20% of the screen: past the middle line, so it is the active step (Scrollama, offset 0.5).
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.2, behavior: 'auto' });
    wadNavOpen(false);
}
function wadNavMark(id) {
    if (!WAD_NAV) return;
    var ids = wadNavIds(), i = ids.indexOf(id), cur = 0;
    WAD_NAV_PARTS.forEach(function (p, k) { if (ids.indexOf(p[0]) <= i) cur = k; });
    document.querySelectorAll('#wad-nav [data-go]').forEach(function (a, k) { a.classList.toggle('on', k === cur); a.setAttribute('aria-current', k === cur ? 'step' : 'false'); });
    var p = WAD_NAV_PARTS[cur], b = document.querySelector('#wad-nav .wad-nav-cur .t');
    if (window.wadNavTick) requestAnimationFrame(window.wadNavTick);   // the current part's bold name moves the circles a little
    if (b) b.innerHTML = (/\d/.test(p[1]) ? '<small>Part ' + p[1] + ' of 3</small>' : '') + p[2];
    if (i >= 0 && history.replaceState) history.replaceState(null, '', location.pathname + location.search.replace(/([?&])place=[^&]*&?/, '$1').replace(/[?&]$/, '') + (i === 0 ? '' : '#' + id));   // a full path: the page's <base href="../"> would turn a bare '#id' into the root page
}
function wadNavInit() {
    if (!WAD_NAV || document.getElementById('wad-nav')) return;
    var dark = WADDEN_DARK_MAP, ids = wadNavIds();
    var parts = WAD_NAV_PARTS.filter(function (p) { return ids.indexOf(p[0]) >= 0; });
    var bg = dark ? '#121b23' : '#ffffff', ink = dark ? '#e8eef2' : '#14232f', soft = dark ? 'rgba(232,238,242,.62)' : 'rgba(20,35,47,.58)';
    var line = dark ? 'rgba(255,255,255,.1)' : 'rgba(20,35,47,.1)', tint = dark ? 'rgba(255,255,255,.07)' : 'rgba(20,35,47,.05)', acc = dark ? '#3ddbb0' : '#00875a';
    var st = document.createElement('style');
    st.textContent = [
        '#wad-nav{position:fixed;top:0;left:0;right:0;z-index:10;display:flex;align-items:center;gap:2px;height:46px;padding:0 10px 0 14px;box-sizing:border-box;',
        'font:500 13.5px/1.2 var(--sans);color:' + ink + ';background:' + (dark ? 'rgba(18,27,35,.94)' : 'rgba(255,255,255,.95)') + ';backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);',
        'border-bottom:1px solid ' + line + ';transform:translateY(-105%);transition:transform .25s ease}',
        '.wad-nav-on #wad-nav{transform:none}',
        '#wad-nav .wad-nav-list{display:flex;gap:2px;flex:1;min-width:0;align-items:center}',
        '#wad-nav a{display:flex;align-items:center;gap:7px;cursor:pointer;padding:7px 10px;border-radius:6px;white-space:nowrap;color:inherit;text-decoration:none;opacity:.72;transition:background .15s,opacity .15s}',
        '#wad-nav a:hover,#wad-nav a:focus-visible{opacity:1;background:' + tint + ';outline:none}',
        '#wad-nav a .n{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;font:700 11px/1 var(--sans);border:1.5px solid currentColor;box-sizing:border-box;flex:none}',
        '#wad-nav a .t small{display:none}',
        '#wad-nav a.on{opacity:1;font-weight:700}',
        '#wad-nav a.on .n{background:' + acc + ';border-color:' + acc + ';color:' + bg + '}',
        '#wad-nav button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;border-radius:6px}',
        '#wad-nav .wad-nav-cur{display:none}',
        '#wad-nav .wad-nav-share{margin-left:auto;display:flex;align-items:center;gap:6px;padding:7px 12px;border:1px solid ' + line + '}',
        '#wad-nav .wad-nav-share:hover{background:' + tint + '}',
        '#wad-nav .wad-nav-lang{margin-left:auto;font:600 13px/1 var(--sans);padding:7px 6px;border-radius:8px;border:1px solid ' + line + ';background:transparent;color:inherit;cursor:pointer}',
        '#wad-nav .wad-nav-lang option{color:#14232f}#wad-nav .wad-nav-lang + .wad-nav-share{margin-left:8px}',
        '#wad-nav .wad-nav-prog{position:absolute;left:0;bottom:-1px;height:2px;width:0;background:' + acc + '}',
        // 9 Dec 2026 (the user: the line should reach number 2 when part 2 starts): on laptops and tablets the line runs under
        // the row of parts only, on a faint track from the first circle to the last; passed parts get a green circle.
        '#wad-nav .wad-nav-track{position:absolute;bottom:-1px;height:2px;background:' + (dark ? 'rgba(255,255,255,.16)' : 'rgba(20,35,47,.14)') + '}',
        '#wad-nav a.done .n{border-color:' + acc + ';color:' + acc + '}',
        '#wad-nav .wad-nav-msg{position:absolute;right:10px;top:52px;padding:7px 11px;border-radius:6px;font-size:12.5px;opacity:0;transition:opacity .2s;pointer-events:none;background:' + ink + ';color:' + bg + '}',
        '#wad-nav .wad-nav-msg.show{opacity:1}',
        '#wad-nav-scrim{position:fixed;inset:0;z-index:9;background:rgba(0,0,0,.32);opacity:0;pointer-events:none;transition:opacity .2s}',
        '.wad-nav-open #wad-nav-scrim{opacity:1;pointer-events:auto}',
        '.wad-nav-on #wad-badge{top:58px}',
        '@media (max-width:750px){',
        '#wad-nav{height:52px;padding:0 8px 0 6px}#wad-nav .wad-nav-track{display:none}',
        '#wad-nav .wad-nav-cur{display:flex;align-items:center;gap:10px;padding:6px 10px;text-align:left;min-width:0;flex:1}',
        '#wad-nav .wad-nav-cur .t{display:flex;flex-direction:column;font-weight:700;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
        '#wad-nav .wad-nav-cur .t small{font:600 10.5px/1.3 var(--sans);letter-spacing:.08em;text-transform:uppercase;color:' + soft + '}',
        '#wad-nav .wad-nav-cur .chev{width:9px;height:9px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg) translateY(-3px);transition:transform .2s;flex:none;margin-left:2px}',
        '#wad-nav.open .wad-nav-cur .chev{transform:rotate(225deg) translate(-2px,-1px)}',
        '#wad-nav .wad-nav-share{width:40px;height:40px;padding:0;justify-content:center;border-radius:50%}#wad-nav .wad-nav-share span{display:none}',
        '#wad-nav .wad-nav-list{position:absolute;top:60px;left:8px;right:8px;flex-direction:column;align-items:stretch;gap:0;padding:6px;border-radius:14px;background:' + bg + ';',
        'box-shadow:0 12px 32px rgba(0,0,0,.28);opacity:0;transform:translateY(-6px);pointer-events:none;transition:opacity .18s,transform .18s}',
        '#wad-nav.open .wad-nav-list{opacity:1;transform:none;pointer-events:auto}',
        '#wad-nav .wad-nav-list a{gap:14px;padding:12px 12px;border-radius:10px;opacity:1;white-space:normal}',
        '#wad-nav .wad-nav-list a + a{box-shadow:0 -1px 0 ' + line + '}',
        '#wad-nav .wad-nav-list a.on{background:' + tint + ';box-shadow:none}#wad-nav .wad-nav-list a.on + a{box-shadow:none}',
        '#wad-nav .wad-nav-list a .n{width:32px;height:32px;font-size:13px;border-width:2px;opacity:.85}',
        '#wad-nav .wad-nav-list a .t{display:flex;flex-direction:column;font-size:16px;font-weight:600}',
        '#wad-nav .wad-nav-list a .t small{display:block;font-size:13px;font-weight:400;color:' + soft + ';margin-top:2px}',
        '}',
        '#header .wad-toc{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:2.2em;max-width:44rem}',
        '#header .wad-toc a{cursor:pointer;display:flex;align-items:center;gap:8px;font:600 13.5px/1 var(--sans);padding:9px 15px 9px 9px;border:1px solid rgba(255,255,255,.7);border-radius:999px;color:#fff;',
        'text-decoration:none;background:rgba(0,0,0,.25);backdrop-filter:blur(2px)}',
        '#header .wad-toc a .n{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:#fff;color:#14232f;font-size:11px;font-weight:700}',
        '#header .wad-toc a:hover{background:rgba(0,0,0,.45)}',
        // Round 15: the number sits in the middle of its circle. A font's line box has more room above the digits than
        // below, so the box is trimmed to the digits' own height (cap height to baseline) before it is centred; the
        // star is a drawn shape, not a letter from whatever font has one.
        '.n .g{display:block;line-height:1;font-style:normal}.n svg{display:block}'
    ].join('');
    document.head.appendChild(st);
    var item = function (p, sub) { return '<a data-go="' + p[0] + '" tabindex="0"><span class="n">' + (p[1] === '★' ? WAD_STAR_SVG : '<span class="g">' + p[1] + '</span>') + '</span><span class="t">' + p[2] + (sub ? '<small>' + p[3] + '</small>' : '') + '</span></a>'; };
    var scrim = document.createElement('div'); scrim.id = 'wad-nav-scrim'; document.body.appendChild(scrim);
    scrim.addEventListener('click', function () { wadNavOpen(false); });
    var nav = document.createElement('nav'); nav.id = 'wad-nav'; nav.setAttribute('aria-label', 'Story navigation');
    nav.innerHTML = '<button class="wad-nav-cur" aria-haspopup="true" aria-expanded="false"><span class="t"></span><span class="chev"></span></button>' +
        '<div class="wad-nav-list">' + parts.map(function (p) { return item(p, true); }).join('') + '</div>' +
        // Round 27: the language switch.
        (typeof WAD_LANGS !== 'undefined' ? '<select class="wad-nav-lang" aria-label="Language">' + WAD_LANGS.map(function (l) { return '<option value="' + l[0] + '"' + (l[0] === WAD_LANG ? ' selected' : '') + '>' + l[0].toUpperCase() + '</option>'; }).join('') + '</select>' : '') +
        '<button class="wad-nav-share" title="Copy a link to this chapter" aria-label="Share this chapter">' + WAD_SHARE_SVG + '<span>Share</span></button>' +
        '<div class="wad-nav-track"></div><div class="wad-nav-prog"></div><div class="wad-nav-msg" role="status"></div>';
    document.body.appendChild(nav);
    var head = document.getElementById('header');
    if (head) {
        var toc = document.createElement('div'); toc.className = 'wad-toc';
        toc.innerHTML = parts.slice(1).map(function (p) { return item(p, false); }).join('');
        head.appendChild(toc);
    }
    document.addEventListener('click', function (e) {
        var a = e.target.closest && e.target.closest('[data-go]');
        if (a && (a.closest('#wad-nav') || a.closest('#header'))) { e.preventDefault(); wadNavGo(a.dataset.go); }
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && e.target.dataset && e.target.dataset.go) wadNavGo(e.target.dataset.go);
        if (e.key === 'Escape') wadNavOpen(false);
    });
    nav.querySelector('.wad-nav-cur').addEventListener('click', function () { wadNavOpen(!nav.classList.contains('open')); });
    var msg = nav.querySelector('.wad-nav-msg');
    var ls = nav.querySelector('.wad-nav-lang'); if (ls) ls.addEventListener('change', function () { wadLangGo(ls.value); });
    nav.querySelector('.wad-nav-share').addEventListener('click', function () {
        var url = location.href, say = function (t) { msg.textContent = t; msg.classList.add('show'); setTimeout(function () { msg.classList.remove('show'); }, 1800); };
        if (navigator.share && window.innerWidth <= 750) { navigator.share({ title: document.title, url: url }).catch(function () {}); return; }
        if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { say('Link to this chapter copied'); }, function () { say(url); });
        else say(url);
    });
    var prog = nav.querySelector('.wad-nav-prog'), track = nav.querySelector('.wad-nav-track'), raf = 0;
    var tick = function () {
        raf = 0;
        var h = document.getElementById('header'), on = !h || h.getBoundingClientRect().bottom < 60;
        document.body.classList.toggle('wad-nav-on', on);
        if (!on) wadNavOpen(false);
        // Where each part starts: its first step's top at the middle of the screen (where Scrollama makes it the active step).
        var y = window.scrollY, ss = parts.map(function (p) { var e = document.getElementById(p[0]); return e ? e.getBoundingClientRect().top + y - window.innerHeight * 0.5 : Infinity; });
        var cur = -1; ss.forEach(function (v, k) { if (y >= v) cur = k; });
        nav.querySelectorAll('.wad-nav-list a').forEach(function (a, k) { a.classList.toggle('done', k < cur); });
        if (window.innerWidth > 750) {   // laptops and tablets: the line reaches a part's circle when that part starts
            var nr = nav.getBoundingClientRect(), xs = [].slice.call(nav.querySelectorAll('.wad-nav-list a .n')).map(function (n) { var r = n.getBoundingClientRect(); return r.left + r.width / 2 - nr.left; });
            if (xs.length === ss.length && xs.length > 1) {
                var x = xs[0];
                if (cur >= 0) x = cur + 1 < xs.length ? xs[cur] + Math.min(1, (y - ss[cur]) / Math.max(1, ss[cur + 1] - ss[cur])) * (xs[cur + 1] - xs[cur]) : xs[cur];
                track.style.left = prog.style.left = xs[0] + 'px'; track.style.width = (xs[xs.length - 1] - xs[0]) + 'px';
                prog.style.width = Math.max(0, x - xs[0]) + 'px';
                return;
            }
        }
        var max = document.documentElement.scrollHeight - window.innerHeight;   // phones: the whole page, as before
        prog.style.left = '0'; prog.style.width = (max > 0 ? Math.min(100, y / max * 100) : 0) + '%';
    };
    window.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(tick); }, { passive: true });
    window.addEventListener('resize', tick); tick(); window.wadNavTick = tick;
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(tick);   // the circles move once the fonts are in
    wadNavCentre(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(wadNavCentre);
    window.addEventListener('resize', wadNavCentre); window.addEventListener('load', wadNavCentre);
    var id = decodeURIComponent((location.hash || '').slice(1));   // read before wadNavMark rewrites the address
    wadNavMark(id && ids.indexOf(id) > 0 ? id : ids[0]);
    if (id && ids.indexOf(id) > 0) { wadNavGo(id); window.addEventListener('load', function () { wadNavGo(id); }); }
}
if (typeof document.readyState === 'string') {   // a real page (the Node checks load this file without one)
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wadNavInit); else wadNavInit();
}

// ===== Round 18: reader help. v17 is the last version without it. Each part has its own switch in WAD_READER. =====
// terms: a dotted line under words like COROP, Kreise or NM; hovering, tabbing or tapping shows a one-line explanation.
// actions: links in the text that move the map (a place) or make a line on the map pulse (12 or 24 nautical miles).
// count: the big figures count up when their chapter comes in; the stacked chapter gets three bars that shrink.
// find: "Find your town" in Explore: the areas of the three definitions first, then any place (OpenStreetMap's Nominatim);
//       the map flies there and a card says which definitions it lies in and in which municipality, region and province.
// tour: ten stops along the coast, from Den Helder to Esbjerg, with ‹ › in the card.
var WAD_READER = { terms: true, actions: true, count: true, find: true, tour: true };
var WAD_TERMS = [
    ['\\bSES\\b(?!\\))', 'Social-ecological system: nature and the people who use it, seen as one system in which each shapes the other.'],
    ['\\bLAU\\b', 'Local Administrative Units: Eurostat\u2019s name for municipalities, the smallest areas in European statistics.'],
    ['\\bNUTS 3\\b', 'The smallest level of the EU\u2019s statistical regions (NUTS), such as Dutch COROP regions and German Kreise.'],
    ['\\bNUTS 2\\b', 'The middle level of the EU\u2019s statistical regions (NUTS), such as the Dutch provinces.'],
    ['\\bCOROP\\b', 'Dutch statistical regions: groups of municipalities around a central town, the Dutch NUTS 3 level.'],
    ['\\bKreise\\b', 'German districts: rural districts (Landkreise) and cities that form a district of their own. The German NUTS 3 level.'],
    ['\\bLandsdele\\b', 'Danish statistical regions, the Danish NUTS 3 level.'],
    ['\\bRegierungsbezirke\\b', 'German regions between a state and its Kreise, the German NUTS 2 level; small states such as Hamburg and Bremen count as a whole.'],
    ['\\bRegioner\\b', 'The five regions of Denmark, the Danish NUTS 2 level.'],
    ['\\bnautical miles\\b', 'A nautical mile is 1,852 metres: 12 nautical miles is about 22 km, 24 about 44 km.'],
    ['\\bNM\\b', 'Nautical miles; one nautical mile is 1,852 metres.'],
    ['\\bterritorial sea\\b', 'The sea up to 12 nautical miles from the coast, where a country has full sovereignty.'],
    ['\\bcontiguous zone\\b', 'The belt from 12 to 24 nautical miles, where a country may still enforce its customs, tax, immigration and health laws.'],
    ['\\bEurostat\\b', 'The statistical office of the European Union.'],
    ['\\bGLOBIO\\b', 'A model that estimates how land use, roads, nitrogen and climate change reduce biodiversity, expressed as MSA.'],
    ['\\bMSA\\b', 'Mean species abundance: how much of the original wildlife is left, compared with an undisturbed state, from 0 to 1.'],
    ['\\bWFD\\b', 'The EU Water Framework Directive, which rates the ecological status of rivers, lakes and coastal waters.'],
    ['\\bOSPAR\\b', 'The convention that protects the North-East Atlantic; its assessments rate the state of the sea.'],
    ['\\bMarine Regions\\b', 'An online database of sea boundaries and marine place names, kept by the Flanders Marine Institute.'],
    ['\\btidal flats\\b', 'Mud and sand that fall dry at low tide and are flooded at high tide.'],
    ['\\bsalt marshes\\b', 'Grassy land along the coast that the sea floods only at the highest tides.'],
    ['\\bpolders\\b', 'Low land won from the sea or a lake, protected by dikes and kept dry by pumping.'],
    ['\\bgullies\\b', 'Channels through the tidal flats that stay wet at low tide.']
];
// Round 27: the glossary in the chosen language.
if (typeof WAD_T !== 'undefined' && WAD_T && WAD_T.terms) WAD_TERMS = WAD_T.terms;
var WAD_TOUR = [
    ['Den Helder', [4.76, 52.955], 'The northern tip of Noord-Holland: the home port of the Dutch navy, and the ferry to Texel.'],
    ['Harlingen', [5.415, 53.175], 'A port town in Fryslân, with the ferries to Vlieland and Terschelling.'],
    ['Lauwersoog', [6.21, 53.405], 'A fishing port on the dam of the Lauwersmeer, with the ferry to Schiermonnikoog.'],
    ['Delfzijl', [6.93, 53.33], 'A port on the Ems estuary, with Germany across the water.'],
    ['Norddeich', [7.16, 53.625], 'The harbour of Norden in East Frisia, with the ferries to Norderney and Juist.'],
    ['Wilhelmshaven', [8.12, 53.52], 'On the Jade Bight, with the JadeWeserPort, Germany\u2019s deep-water container port.'],
    ['Cuxhaven', [8.70, 53.865], 'At the mouth of the Elbe, where the ships to and from Hamburg pass, and the boats to Neuwerk leave.'],
    ['Büsum', [8.86, 54.13], 'A fishing and holiday harbour in Dithmarschen, known for its shrimp cutters.'],
    ['Sylt', [8.31, 54.905], 'The largest of the North Frisian islands; cars cross on the train over the Hindenburgdamm or by ferry from Rømø.'],
    ['Esbjerg', [8.45, 55.47], 'Denmark\u2019s large North Sea port and a centre of offshore wind, with the ferry to Fanø.']
];
if (typeof WAD_T !== 'undefined' && WAD_T && WAD_T.tour) WAD_TOUR = WAD_T.tour;   // round 27

// Round 27: the interface in the chosen language. Every text node and label is looked up in WAD_T.ui (exact text; parts
// joined by " · " one by one), then the patterns in WAD_T.uiRe; new nodes (legend, cards, lists) as they appear.
var wadUiRe = null;
function wadTrText(s) {
    var T = typeof WAD_T !== 'undefined' && WAD_T; if (!T) return null;
    if (T.ui[s] !== undefined) return T.ui[s];
    if (!wadUiRe) wadUiRe = (T.uiRe || []).map(function (r) { return [new RegExp(r[0]), r[1]]; });
    var out = s.indexOf(' \u00b7 ') >= 0 ? s.split(' \u00b7 ').map(function (p) { return T.ui[p] !== undefined ? T.ui[p] : p; }).join(' \u00b7 ') : s;
    wadUiRe.forEach(function (r) { out = out.replace(r[0], r[1]); });
    return out === s ? null : out;
}
function wadTrNode(n) {
    var v = n.nodeValue, t = v && v.trim(); if (!t || t.length > 400 || !/[A-Za-z]/.test(t)) return;
    var p = n.parentNode; if (!p || /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName)) return;
    var core = t.replace(/\s*\|$/, ''), r = wadTrText(core); if (r !== null) n.nodeValue = v.replace(core, r);   // the attribution ends its parts with " | "
}
function wadTrTree(root) {
    if (root.nodeType === 3) return wadTrNode(root);
    if (root.nodeType !== 1 || root.closest('.maplibregl-canvas-container')) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(wadTrNode);
    [root].concat(Array.prototype.slice.call(root.querySelectorAll('[placeholder],[aria-label],[title]'))).forEach(function (e) {
        ['placeholder', 'aria-label', 'title'].forEach(function (a) { var v = e.getAttribute && e.getAttribute(a), r = v && wadTrText(v.trim()); if (r !== null && r !== undefined && v) e.setAttribute(a, r); });
    });
}
function wadLangGo(l) {
    var q = location.search.replace(/([?&])lang=[^&]*&?/, '$1').replace(/[?&]$/, '');
    location.href = location.pathname + (q ? q + '&' : '?') + 'lang=' + l + location.hash;
}
function wadI18nInit() {
    if (typeof WAD_LANGS === 'undefined') return;
    // The title page gets the four languages as a row of links.
    var h = document.getElementById('header');
    if (h && !h.querySelector('.wad-langs')) {
        var row = document.createElement('div'); row.className = 'wad-langs';
        row.innerHTML = WAD_LANGS.map(function (l) { return '<a href="#" data-lang="' + l[0] + '"' + (l[0] === WAD_LANG ? ' aria-current="true"' : '') + ' lang="' + l[0] + '">' + l[1] + '</a>'; }).join('');
        row.addEventListener('click', function (e) { var a = e.target.closest('[data-lang]'); if (!a) return; e.preventDefault(); wadLangGo(a.dataset.lang); });
        h.appendChild(row);
        var st = document.createElement('style');
        st.textContent = '#header .wad-langs{display:flex;gap:14px;flex-wrap:wrap;justify-content:center;margin-top:18px;font-size:13px}' +
            '#header .wad-langs a{color:#fff !important;opacity:.7;text-decoration:none;padding:4px 2px}#header .wad-langs a[aria-current]{opacity:1;font-weight:700;border-bottom:1.5px solid #fff}' +
            (typeof WAD_T !== 'undefined' && WAD_T && WAD_T.ui['Scroll to begin'] ? '#header::after{content:"' + WAD_T.ui['Scroll to begin'].toUpperCase() + '  \\2193" !important}' : '');
        document.head.appendChild(st);
    }
    if (typeof WAD_T === 'undefined' || !WAD_T) return;
    var dt = wadTrText(document.title.replace(' (dark)', '')); if (dt) document.title = dt;
    // Table numbers in the chapters (65,304) in the language's own form (65.304).
    // The big figures too; the English form stays in data-en for the count-up.
    document.querySelectorAll('.wad-stats b, .wad-shrink em').forEach(function (b) { var t = b.textContent.trim(); if (/^\d[\d,]*(\.\d+)?$/.test(t)) { b.dataset.en = t; b.textContent = (+t.replace(/,/g, '')).toLocaleString(wadLoc(), { minimumFractionDigits: (t.split('.')[1] || '').length }); } });
    document.querySelectorAll('.step td').forEach(function (td) { var t = td.textContent.trim(); if (/^\d{1,3}(,\d{3})+$/.test(t)) td.textContent = (+t.replace(/,/g, '')).toLocaleString(wadLoc()); });
    wadTrTree(document.body);
    if (window.MutationObserver) new MutationObserver(function (ms) {
        ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 3 || n.nodeType === 1) wadTrTree(n); }); });
    }).observe(document.body, { childList: true, subtree: true });
}

// Terms: wrap the first match of each term in every chapter box (not in links, titles, the search box or the chapter label).
function wadTermsInit() {
    if (!WAD_READER.terms) return;
    document.querySelectorAll('.step:not(.wad-photo-step) > div').forEach(function (box) {
        WAD_TERMS.forEach(function (t) {
            var re = new RegExp(t[0]), w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT, { acceptNode: function (n) {
                return n.parentNode.closest('a,h3,.wad-term,.wad-tag,.wad-find,button') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; } }), n;
            while ((n = w.nextNode())) {
                var m = re.exec(n.nodeValue); if (!m) continue;
                var r = n.splitText(m.index); r.splitText(m[0].length);
                var s = document.createElement('span'); s.className = 'wad-term'; s.tabIndex = 0; s.dataset.tip = t[1];
                r.parentNode.replaceChild(s, r); s.appendChild(r); break;
            }
        });
    });
}
var wadTipEl = null;
function wadTip(el) {
    if (!wadTipEl) { wadTipEl = document.createElement('div'); wadTipEl.id = 'wad-tip'; wadTipEl.setAttribute('role', 'tooltip'); document.body.appendChild(wadTipEl); }
    wadTipEl.dataset.for = el ? '1' : '';
    if (!el) { wadTipEl.classList.remove('show'); wadTipEl._for = null; return; }
    wadTipEl._for = el; wadTipEl.innerHTML = '<b>' + wadEsc(el.textContent) + '</b> ' + wadEsc(el.dataset.tip);
    var W = window.innerWidth, w = Math.min(300, W - 24); wadTipEl.style.width = w + 'px';
    var r = el.getBoundingClientRect(), h = wadTipEl.offsetHeight, x = Math.max(12, Math.min(W - w - 12, r.left + r.width / 2 - w / 2)), y = r.bottom + 8;
    if (y + h > window.innerHeight - 8) y = r.top - h - 8;
    wadTipEl.style.left = x + 'px'; wadTipEl.style.top = y + 'px'; wadTipEl.classList.add('show');
}
// Big figures: count up from 0 when the chapter comes in (not for reduced motion); the bars grow by CSS.
function wadCount(id) {
    var box = document.getElementById(id); if (!box) return;
    box.querySelectorAll('.wad-shrink').forEach(function (x) { x.classList.add('wad-grown'); });   // round 20: the bars grow once
    if (!WAD_READER.count) return;
    box.querySelectorAll('.wad-stats b, .wad-shrink em').forEach(function (b) {
        if (b.dataset.to) return;   // round 20: count up only the first time; scrolling back shows the number as it is
        b.dataset.to = b.textContent;
        var to = b.dataset.to, v = parseFloat((b.dataset.en || to).replace(/,/g, '')), dec = ((b.dataset.en || to).split('.')[1] || '').length, t0 = performance.now(), me = b._run = (b._run || 0) + 1;
        if (isFinite(v) && wadLoc() !== 'en-GB') to = v.toLocaleString(wadLoc(), { minimumFractionDigits: dec, maximumFractionDigits: dec });   // round 27
        if (WAD_REDUCED || !isFinite(v)) { b.textContent = to; return; }
        (function step(now) {
            if (b._run !== me) return;
            var k = Math.min(1, Math.max(0, (now - t0) / 1100)), e = 1 - Math.pow(1 - k, 3);
            b.textContent = k < 1 ? (v * e).toLocaleString(wadLoc(), { minimumFractionDigits: dec, maximumFractionDigits: dec }) : to;
            if (k < 1) requestAnimationFrame(step);
        })(t0);
    });
}
// Map actions: a place flies the map there (a second click flies back); a line pulses while the others dim.
var wadActW = {};
function wadAct(a) {
    var c = config.chapters.find(function (c) { return c.id === wadActive; });
    if (!c || !a.closest('.step.active')) return;   // only in the chapter being read
    if (a.dataset.flash) return wadFlash(a, c.id);
    if (a.dataset.ferry) return wadFerry(a, c);   // round 30
    // Round 19: a place in the text does what a click on it in the map does. In a chapter whose areas can be clicked, the
    // area (by its name, else the one under the place) opens with its card, selection and zoom, and a second click closes
    // it, exactly as on the map. In a chapter without clickable areas, the named areas get the selection outline and the
    // map fits them; a second click flies back.
    var s = wadSets[WAD_SET[c.id]], names = (a.dataset.unit || '').split('|').filter(Boolean), pt = (a.dataset.fly || '').split(',').map(Number);
    var find = function (set) {
        return names.map(function (n) { for (var i = 0; i < set.items.length; i++) if (set.items[i].p.name === n || set.items[i].name === n) return i; return -1; });
    };
    if (s && WAD_SET[c.id]) {
        var i = names.length ? find(s)[0] : -1;
        if (i < 0 && pt.length > 1) for (var k = 0; k < s.items.length; k++) if (wadInside([pt[0], pt[1]], s.items[k].g)) { i = k; break; }
        if (i >= 0) { document.querySelectorAll('.wad-act.on').forEach(function (x) { x.classList.remove('on'); }); return wadOpen(map, i); }
    }
    var other = a.dataset.set && wadSets[a.dataset.set === 'default' ? 'default' : a.dataset.set];
    if (other && names.length) return wadActOutline(a, c, other, find(other).filter(function (i) { return i >= 0; }));
    var on = a.classList.contains('on');
    document.querySelectorAll('.wad-act.on').forEach(function (x) { x.classList.remove('on'); });
    if (wadCardArgs) wadCardClose(map, false);
    if (on) { wadFocus = false; map.flyTo(Object.assign({}, c.location, { duration: 2500 })); return; }
    wadFocus = true;   // the chapter's slow turn doesn't start again under the reader
    a.classList.add('on');
    var f = a.dataset.fly.split(',').map(Number);
    map.flyTo({ center: [f[0], f[1]], zoom: f[2], pitch: 45, bearing: map.getBearing(), duration: 2800, curve: 1.5, easing: WAD_SOFT });
}
// Round 30: the ferry link in the Harlingen chapter draws the three routes from Harlingen (OpenStreetMap; data/ferries_harlingen.geojson)
// and sends a boat along each, out and back, one real minute in 0.1 s (the car ferry to Terschelling 12 s, the fast boat 4.5 s).
// The camera frames the routes in the free part of the screen (on phones under the text box, whose other cards step aside).
// A second click, or another chapter, takes them away. Reduced motion: the boats stand still.
// Round 33 (the user, 9 Dec 2026: after the ferries the map stayed on Harlingen in later chapters): the boats are HTML markers
// moved by the browser, not map data rewritten 30 times a second, so the map itself only redraws when the camera moves; and
// nothing in here can throw into a chapter change (every step is guarded and logged with ?debug).
var wadFerryOn = null, wadFerryFc = null, wadFerryRoutes = [], wadFerryLabs = [];
var WAD_FERRY_T = { en: ['ferry', 'fast boat'], nl: ['veerboot', 'snelboot'], de: ['Fähre', 'Schnellboot'], da: ['færge', 'hurtigbåd'] };
function wadFerryDur(m) { var h = Math.floor(m / 60), r = m % 60; return h ? h + ' h' + (r ? ' ' + r : '') : r + ' min'; }
function wadFerryLoad() {
    if (!wadFerryFc) {
        wadFerryFc = fetch('./data/ferries_harlingen.geojson').then(function (r) { if (!r.ok) throw r; return r.json(); });
        wadFerryFc.catch(function () { wadFerryFc = null; });
    }
    return wadFerryFc;
}
var WAD_FERRY_L = ['wad-ferry-case', 'wad-ferry-line'];   // round 34: two plain lines, the times as HTML labels
function wadFerryLayers(map, fc) {
    if (map.getSource('wad-ferry')) return;
    var T = WAD_FERRY_T[window.WAD_LANG] || WAD_FERRY_T.en, labs = {};
    fc = { type: 'FeatureCollection', features: fc.features.map(function (f) { return { type: 'Feature', properties: f.properties, geometry: { type: 'LineString', coordinates: wadChaikin(f.geometry.coordinates) } }; }) };
    map.addSource('wad-ferry', { type: 'geojson', data: fc });
    // One label per island, at the end of its routes: the crossing times.
    fc.features.forEach(function (f) {
        var to = f.properties.to, e = f.geometry.coordinates[f.geometry.coordinates.length - 1];
        labs[to] = labs[to] || { at: e, t: [] };
        labs[to].t.push(T[f.properties.kind === 'fast' ? 1 : 0] + ' ' + wadFerryDur(f.properties.min));
    });
    wadFerryLabs = Object.keys(labs).map(function (k) { return { at: labs[k].at, name: k, t: labs[k].t }; });
    var vis = { visibility: 'none' };
    map.addLayer({ id: 'wad-ferry-case', type: 'line', source: 'wad-ferry', layout: Object.assign({ 'line-join': 'round', 'line-cap': 'round' }, vis), paint: { 'line-color': '#14191d', 'line-width': 5.5, 'line-opacity': 0.45 } });
    map.addLayer({ id: 'wad-ferry-line', type: 'line', source: 'wad-ferry', layout: Object.assign({ 'line-join': 'round', 'line-cap': 'round' }, vis),
        paint: { 'line-color': '#ffffff', 'line-width': ['case', ['==', ['get', 'kind'], 'fast'], 1.5, 2.5], 'line-opacity': ['case', ['==', ['get', 'kind'], 'fast'], 0.75, 1] } });
    // Each route measured once (km along it), for the boats.
    wadFerryRoutes = fc.features.map(function (f) {
        var c = f.geometry.coordinates, d = [0];
        for (var i = 1; i < c.length; i++) {
            var k = Math.cos(c[i][1] * Math.PI / 180), dx = (c[i][0] - c[i - 1][0]) * 111.32 * k, dy = (c[i][1] - c[i - 1][1]) * 110.57;
            d.push(d[i - 1] + Math.sqrt(dx * dx + dy * dy));
        }
        return { c: c, d: d, len: d[d.length - 1], ms: f.properties.min * 100, fast: f.properties.kind === 'fast' };
    });
}
function wadFerryAt(r, km) {
    km = Math.max(0, Math.min(r.len, km));
    var i = 1; while (i < r.d.length - 1 && r.d[i] < km) i++;
    var a = r.c[i - 1], b = r.c[i], t = (km - r.d[i - 1]) / Math.max(1e-9, r.d[i] - r.d[i - 1]);
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}
// Round 44: the boat seen from the side, bow to the right (mirrored when it sails left on screen): a dark hull with an
// orange band (the narrow definition's colour), white decks with a row of windows; the car ferry has a funnel, the fast
// boat is low and long. Foam at the stern while it sails.
function wadBoatEl(fast) {
    var el = document.createElement('div'), foam = function (y, x0, x1, o) { return '<path d="M' + x0 + ' ' + y + 'H' + x1 + '" stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity="' + o + '"/>'; };
    el.className = 'wad-boat';
    el.innerHTML = '<span>' + (fast
        ? '<svg viewBox="-14 0 75 20" width="52" height="14"><g class="wk">' + foam(16.6, -12, -4, 0.35) + foam(15.2, -7, 3, 0.7) + foam(17.8, -5, 6, 0.55) + '</g>' +
          '<path d="M4 13H40Q43 13 41.3 15.6L39.6 17.6H7Z" fill="#1d3557"/><path d="M4.4 13H40.8L40.4 14.2H5Z" fill="#D55E00"/>' +
          '<path d="M8 13V9.6Q10 7.4 20 7.4H29Q34.5 8 37.5 13Z" fill="#fff" stroke="#1a2329" stroke-width=".8"/>' +
          '<path d="M11 10.6H34.5" stroke="#5b7d99" stroke-width="1.4" stroke-dasharray="2.2 .9"/></svg>'
        : '<svg viewBox="-10 0 66 22" width="54" height="18"><g class="wk">' + foam(18.2, -8, 0, 0.35) + foam(16.8, -4, 6, 0.65) + '</g>' +
          '<path d="M3 14.5H43L39 20H7Z" fill="#1d3557"/><path d="M3.6 14.5H42.4L41.5 15.8H4.6Z" fill="#D55E00"/>' +
          '<path d="M7 14.5V9.6H35L38.5 14.5Z" fill="#fff" stroke="#1a2329" stroke-width=".8"/><path d="M12 9.6V6H31L33 9.6Z" fill="#fff" stroke="#1a2329" stroke-width=".8"/>' +
          '<path d="M9 12.2H35.5" stroke="#5b7d99" stroke-width="1.3" stroke-dasharray="1.6 1"/><path d="M24 7.8H31.6" stroke="#5b7d99" stroke-width="1.3"/>' +
          '<path d="M16.5 6V2.4H20.5V6Z" fill="#D55E00" stroke="#1a2329" stroke-width=".7"/></svg>') + '</span>';
    return el;
}
// Round 44: rounder routes for the boats and the lines (the OpenStreetMap lines turn in sharp corners): Chaikin's corner
// cutting, three times, ends kept.
function wadChaikin(c) {
    for (var n = 0; n < 3; n++) {
        var o = [c[0]];
        for (var i = 0; i < c.length - 1; i++) {
            var a = c[i], b = c[i + 1];
            o.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]);
        }
        o.push(c[c.length - 1]); c = o;
    }
    return c;
}
// Round 44 (the user, 9 Dec 2026: "why so many?"): one boat per route, not a timetable. All three leave Harlingen together,
// so the fast boat (45 min) is at Terschelling long before the car ferry (2 h); they wait at the islands until the slowest
// is in, then race back. One real minute in 0.1 s; speeding up and slowing down only at the harbours (8% of the trip).
function wadFerryEase(x) {
    var a = 0.08, k = 1 / (2 * a * (1 - a));
    return x <= 0 ? 0 : x >= 1 ? 1 : x < a ? x * x * k : x > 1 - a ? 1 - (1 - x) * (1 - x) * k : (x - a / 2) / (1 - a);
}
function wadFerryPos(t) {   // t: ms since the boats appeared
    var out = [], DOCK = 1500, leg = Math.max.apply(null, wadFerryRoutes.map(function (r) { return r.ms; })) + DOCK, cyc = 2 * leg;
    wadFerryRoutes.forEach(function (r) {
        var u = WAD_REDUCED ? r.ms / 2 : (t + cyc - 900) % cyc, back = u >= leg;   // starts docked at Harlingen, leaves after 0.9 s
        if (back) u -= leg;
        var x = u / r.ms, f = wadFerryEase(x), km = (back ? 1 - f : f) * r.len;
        out.push({ p: wadFerryAt(r, km), q: wadFerryAt(r, km + (back ? -0.4 : 0.4)), moving: x > 0 && x < 1, fast: r.fast });
    });
    return out;
}
function wadFerry(a, c) {
    try {
        if (wadFerryOn) { wadFerryOff(true); return; }
        document.querySelectorAll('.wad-act.on').forEach(function (x) { x.classList.remove('on'); });
        if (wadCardArgs) wadCardClose(map, false);
        wadActOff();
        a.classList.add('on'); wadFocus = true;   // the chapter's slow turn stops under the boats
        var W = window.innerWidth, H = window.innerHeight, wide = W > 750, pad;
        if (!wide) {   // like a pulsing line (round 21): the text box moves up, the map below it is free for the routes
            var box = a.closest('.step > div'), r = box.getBoundingClientRect(), dy = Math.max(0, Math.round(r.bottom - H * 0.36));
            var lg = document.getElementById('legend'), cp = wadChapterPad(H, lg ? lg.getBoundingClientRect().top : 0);
            if (dy > 4) window.scrollBy({ top: dy, behavior: WAD_REDUCED ? 'auto' : 'smooth' });
            wadSibsAside(box);
            pad = { top: Math.max(10, Math.round(r.bottom - dy + 34)), bottom: cp.legendBottom + 6, left: 16, right: 16 };
        } else pad = { left: Math.round(W * 0.4), right: 40, top: 70, bottom: 50 };
    } catch (x) { wadDbg('ferry: ' + x.message); return; }
    var on = wadFerryOn = { ch: c.id, raf: 0, boats: [], labs: [] };
    wadFerryLoad().then(function (fc) {
        if (wadFerryOn !== on || wadActive !== c.id) return;
        wadFerryLayers(map, fc);
        WAD_FERRY_L.forEach(function (id) { map.setLayoutProperty(id, 'visibility', 'visible'); });
        var all = [].concat.apply([], fc.features.map(function (f) { return f.geometry.coordinates; }));
        var o = wadFitCam({ type: 'Polygon', coordinates: [all] }, { zoom: 5, bearing: -35, pitch: 30, center: c.location.center }, wide, W, H, pad);
        map.easeTo({ center: o.center, zoom: o.zoom, padding: o.padding, pitch: o.pitch, bearing: o.bearing, easing: WAD_SOFT, duration: WAD_REDUCED ? 0 : 2600 });
        var t0 = performance.now();
        on.boats = wadFerryPos(0).map(function (b) {
            return new maplibregl.Marker({ element: wadBoatEl(b.fast), anchor: 'bottom', offset: [0, 3] }).setLngLat(b.p).addTo(map);
        });
        on.labs = wadFerryLabs.map(function (l) {   // round 34: the crossing times as HTML, above each island's harbour
            var el = document.createElement('div'); el.className = 'wad-ferry-lab';
            el.innerHTML = '<b>' + wadEsc(l.name) + '</b>' + l.t.map(function (x) { return '<span>' + wadEsc(x) + '</span>'; }).join('');
            return new maplibregl.Marker({ element: el, anchor: 'bottom', offset: [0, -14] }).setLngLat(l.at).addTo(map);
        });
        var tick = function (now) {   // round 44: every frame (every other frame looked choppy)
            if (wadFerryOn !== on) return;
            try {
                wadFerryPos(now - t0).forEach(function (b, k) {
                    var m = on.boats[k], el = m.getElement(), a = map.project(b.p), z = map.project(b.q), dx = z.x - a.x;
                    m.setLngLat(b.p);
                    if (Math.abs(dx) > 1.5) el.classList.toggle('wad-boat-l', dx < 0);   // bow the way it goes on screen; nearly vertical: keep
                    el.classList.toggle('wad-boat-go', b.moving);
                });
            } catch (x) { wadDbg('ferry tick: ' + x.message); return; }
            if (!WAD_REDUCED) on.raf = requestAnimationFrame(tick);
        };
        tick(performance.now());
    }).catch(function (x) { wadDbg('ferry: ' + (x && x.message)); if (wadFerryOn === on) wadFerryOff(false); });
}
function wadFerryDrop() {
    try {
        wadFerryOff(false);
        WAD_FERRY_L.forEach(function (id) { if (map.getLayer(id)) map.removeLayer(id); });
        if (map.getSource('wad-ferry')) map.removeSource('wad-ferry');
    } catch (x) { wadDbg('ferry drop: ' + x.message); }
}
function wadFerryOff(back) {
    var on = wadFerryOn; if (!on) return;
    wadFerryOn = null;
    try {
        if (on.raf) cancelAnimationFrame(on.raf);
        on.boats.concat(on.labs).forEach(function (m) { m.remove(); });
        WAD_FERRY_L.forEach(function (id) { if (map.getLayer(id)) map.setLayoutProperty(id, 'visibility', 'none'); });
        document.querySelectorAll('.wad-act.on').forEach(function (x) { x.classList.remove('on'); });
        if (wadSibsBack) { wadSibsBack(); wadSibsBack = null; }
    } catch (x) { wadDbg('ferry off: ' + x.message); }
    var c = config.chapters.find(function (c) { return c.id === on.ch; });
    if (back && c && wadActive === c.id) { wadFocus = false; wadMove(map, c); }
}
var wadActSel = false;
function wadActOff() {
    if (!wadActSel) return; wadActSel = false;
    document.querySelectorAll('.wad-act.on').forEach(function (x) { x.classList.remove('on'); });
    ['wad-sel-fill', 'wad-sel-halo', 'wad-sel-line'].forEach(function (id) { if (map.getLayer(id)) map.setPaintProperty(id, map.getLayer(id).type + '-opacity', 0); });
}
function wadActOutline(a, c, set, idx) {
    var on = a.classList.contains('on');
    document.querySelectorAll('.wad-act.on').forEach(function (x) { x.classList.remove('on'); });
    if (on || !idx.length) { if (wadCardArgs) wadCardClose(map, true); return; }
    if (wadCardArgs) wadCardClose(map, false);
    wadActOff();
    // Round 20: a card like a map click's: the areas with their size, the text box hidden on phones, the × flies back.
    var its = idx.map(function (i) { return set.items[i]; }), tot = its.reduce(function (t, d) { return t + d.area; }, 0), p0 = its[0].p;
    wadCardShow(map, wadCardHtml({ title: a.textContent, accent: wadSelColor(c.id), main: [wadFmt(tot), 'km²' + (its.length > 1 ? ' together' : '')],
        html: '<div class="wad-fsub">' + wadEsc((p0.unit || 'Area').replace(/y$/, its.length > 1 ? 'ie' : 'y') + (its.length > 1 ? 's' : '') + ' · ' + (WAD_COUNTRY[p0.country] || p0.country)) + '</div><div class="wad-ins">' +
            its.map(function (d) { return '<div class="wad-in" style="border-left-color:' + wadSelColor(c.id) + '"><span>' + wadEsc(d.name) + '</span>' + wadFmt(d.area) + ' km²</div>'; }).join('') + '</div>' }), []);
    a.classList.add('on'); wadFocus = true; wadActSel = true;
    var gs = its.map(function (d) { return d.g; }), sc = wadSelColor(c.id);
    var multi = { type: 'MultiPolygon', coordinates: [].concat.apply([], gs.map(function (g) { return g.type === 'Polygon' ? [g.coordinates] : g.coordinates; })) };
    map.getSource('wad-sel').setData({ type: 'FeatureCollection', features: gs.map(function (g) { return { type: 'Feature', properties: {}, geometry: g }; }) });
    map.setPaintProperty('wad-sel-fill', 'fill-color', sc); map.setPaintProperty('wad-sel-line', 'line-color', sc);
    map.setPaintProperty('wad-sel-fill', 'fill-opacity', 0.35); map.setPaintProperty('wad-sel-halo', 'line-opacity', 0.9); map.setPaintProperty('wad-sel-line', 'line-opacity', 1);
    var W = window.innerWidth, H = window.innerHeight, wide = W > 750;
    var pad = wide ? { left: Math.round(W * 0.4), right: 30, top: 30, bottom: document.getElementById('wad-card').offsetHeight + 36 } : wadSheetPad();
    var o = wadFitCam(multi, Object.assign({}, c.location, { zoom: 5 }), wide, W, H, pad);   // zoom 5: wadFitCam never goes below the given zoom (Harlingen is at 15.3)
    map.easeTo({ center: o.center, zoom: o.zoom, padding: o.padding, pitch: o.pitch, bearing: o.bearing, easing: WAD_SOFT, duration: WAD_REDUCED ? 0 : 2600 });
}
// Round 28: while a link in a paragraph card animates the map, the step's other cards fade out of the way; they come back
// when the reader scrolls on (more than 60 px) or the chapter changes.
function wadSibsAside(box) {
    var sibs = Array.prototype.filter.call(box.parentNode.children, function (x) { return x !== box && x.matches('div'); });
    if (!sibs.length) return;
    sibs.forEach(function (s) { s.classList.add('wad-pp-off'); });
    var back = function () { sibs.forEach(function (s) { s.classList.remove('wad-pp-off'); }); window.removeEventListener('scroll', on); }, y0 = null;
    var on = function () { if (y0 !== null && Math.abs(window.scrollY - y0) > 60) back(); };
    setTimeout(function () { y0 = window.scrollY; window.addEventListener('scroll', on, { passive: true }); }, WAD_REDUCED ? 50 : 1300);
    wadSibsBack = back;
}
var wadSibsBack = null;
function wadFlash(a, ch) {
    // Round 21: on phones the text box moves up (the page scrolls; the chapter stays, its step reaches 50 vh further down) and
    // the map frames the chapter's lines in the screen below it, then the lines pulse.
    if (window.innerWidth <= 750 && !a._wadMoved) {
        var box = a.closest('.step > div'), r = box.getBoundingClientRect(), H = window.innerHeight, dy = Math.max(0, Math.round(r.bottom - H * 0.36));
        var c = config.chapters.find(function (c) { return c.id === ch; }), lg = document.getElementById('legend'), pad = wadChapterPad(H, lg ? lg.getBoundingClientRect().top : 0);
        pad.top = Math.max(10, Math.round(r.bottom - dy + 12)); pad.bottom = pad.legendBottom;   // round 25: the lines go below the box
        if (dy > 4) window.scrollBy({ top: dy, behavior: WAD_REDUCED ? 'auto' : 'smooth' });
        wadSibsAside(box);   // round 28
        wadFocus = true;
        map.easeTo({ center: c.location.center, zoom: wadView(c.location, false).zoom, pitch: Math.min(c.location.pitch || 0, 50), bearing: c.location.bearing || 0, padding: pad, duration: WAD_REDUCED ? 0 : 900 });
        a._wadMoved = true; setTimeout(function () { if (wadActive === ch) wadFlash(a, ch); a._wadMoved = false; }, WAD_REDUCED ? 0 : 950);
        return;
    }
    var ids = a.dataset.flash.split(' ').filter(function (id) { return map.getLayer(id); });
    var dim = (a.dataset.dim || '').split(' ').filter(function (id) { return id && map.getLayer(id); });
    ids.forEach(function (id) {
        if (wadActW[id] === undefined) { var w = map.getPaintProperty(id, 'line-width'); wadActW[id] = typeof w === 'number' ? w : 1.2; }
        map.setPaintProperty(id, 'line-width-transition', { duration: 350 });
        [0, 700, 1400].forEach(function (t, k) {
            setTimeout(function () { if (wadActive === ch) map.setPaintProperty(id, 'line-width', wadActW[id] * 4); }, t);
            setTimeout(function () { if (wadActive === ch) map.setPaintProperty(id, 'line-width', wadActW[id] * (k === 2 ? 1 : 1.6)); }, t + 350);
        });
    });
    dim.forEach(function (id) { wadFade(map, id, 0.15 * wadChOp(ch, id)); setTimeout(function () { if (wadActive === ch) wadFade(map, id, wadChOp(ch, id)); }, 2600); });
}
// Every chapter change (wadMove): the figures count, the map actions and the pulses reset, the explanation closes.
function wadReaderEnter(id) {
    if (wadSibsBack) { wadSibsBack(); wadSibsBack = null; }   // round 28
    try { wadFerryOff(false); } catch (x) { wadDbg('ferry off: ' + x.message); }   // round 30; round 33: never stops a chapter change
    wadActOff();   // round 19: an outline from a link in the text goes with its chapter
    document.querySelectorAll('.wad-act.on').forEach(function (x) { x.classList.remove('on'); });
    Object.keys(wadActW).forEach(function (l) { if (map.getLayer(l)) map.setPaintProperty(l, 'line-width', wadActW[l]); });
    if (typeof wadTip === 'function' && wadTipEl) wadTip(null);
    wadCount(id);
}
// Find your town and the tour.
var wadSes = null, wadFindMk = null, wadTourAt = -1;
function wadSesLoad() {
    if (!wadSes) {
        wadSes = Promise.all(['broader', 'default', 'narrow'].map(function (k) { return fetch('./data/ses_' + k + '.geojson').then(function (r) { if (!r.ok) throw r; return r.json(); }); }))
            .then(function (g) { return { broad: g[0], def: g[1], narrow: g[2] }; });
        wadSes.catch(function () { wadSes = null; });
    }
    return wadSes;
}
function wadWhere(pt) {
    return wadSesLoad().then(function (S) {
        var defs = ['broad', 'def', 'narrow'].filter(function (k) { return S[k].features.some(function (f) { return wadInside(pt, f.geometry); }); }), units = {};
        [['narrow', 'narrow'], ['def', 'default'], ['broad', 'broader']].forEach(function (x) {
            var s = wadSets[x[1]]; if (!s) return;
            for (var i = 0; i < s.items.length; i++) if (wadInside(pt, s.items[i].g)) { units[x[0]] = s.items[i]; break; }
        });
        return { defs: defs, units: units };
    });
}
function wadFindOff(map) {
    if (wadFindMk) { wadFindMk.remove(); wadFindMk = null; ['wad-sel-fill', 'wad-sel-halo', 'wad-sel-line'].forEach(function (id) { if (map.getLayer(id)) map.setPaintProperty(id, map.getLayer(id).type + '-opacity', 0); }); }
    wadTourAt = -1;
}
function wadFindShow(name, sub, pt, top, nav, tour, again) {
    return wadWhere(pt).then(function (w) {
        // Round 20: when the page moved away from Explore under the search (a keyboard that resized the page), go back to it first.
        if (wadActive !== 'explore') { if (!again) { wadNavGo('explore'); setTimeout(function () { wadFindShow(name, sub, pt, top, nav, tour, true); }, 700); } return; }
        wadUnfocus(map); wadFindOff(map); wadTourAt = tour === undefined ? -1 : tour;
        // Round 26: the address names the place, so the share button (and a copied address) opens it again.
        if (tour === undefined && history.replaceState) history.replaceState(null, '', location.pathname + '?place=' + encodeURIComponent(name) + (typeof WAD_LANG !== 'undefined' && WAD_LANG !== 'en' ? '&lang=' + WAD_LANG : '') + '#explore');
        // Round 20: one row per definition (its colour, and the area the place falls in, or "outside"), no plates above it.
        var u = w.units, ins = [['broad', 'Broad'], ['def', 'Default'], ['narrow', 'Narrow']].map(function (x) {
            var on = w.defs.indexOf(x[0]) >= 0, d = u[x[0]];
            return '<div class="wad-in' + (on ? '' : ' wad-out') + '" style="border-left-color:' + WAD_BADGES[x[0]][1] + '"><span>' + x[1] + '</span>' +
                (on ? (d ? wadEsc(d.name) + (d.p.unit ? ' <small>' + wadEsc(d.p.unit) + '</small>' : '') : 'inside') : 'outside') + '</div>';
        }).join('');
        var html = (sub ? '<div class="wad-fsub">' + wadEsc(sub) + '</div>' : '') + (top || '') + '<div class="wad-ins">' + ins + '</div>' + (u.def || u.broad ? '<div style="--accent:' + WAD_BADGES[u.def ? 'def' : 'broad'][1] + '">' + wadPopChart((u.def || u.broad).p.country, (u.def || u.broad).name, true) + '</div>' : '') + (nav || '');   // round 29
        wadCardShow(map, wadCardHtml({ title: name, html: html, accent: '#9aa2a8' }), []);
        var g = (u.narrow || u.def || u.broad || {}).g, sc = WAD_SEL.teal;
        if (g) {
            map.getSource('wad-sel').setData({ type: 'FeatureCollection', features: [{ type: 'Feature', properties: {}, geometry: g }] });
            map.setPaintProperty('wad-sel-fill', 'fill-color', sc); map.setPaintProperty('wad-sel-line', 'line-color', sc);
            map.setPaintProperty('wad-sel-fill', 'fill-opacity', 0.25); map.setPaintProperty('wad-sel-halo', 'line-opacity', 0.9); map.setPaintProperty('wad-sel-line', 'line-opacity', 1);
        }
        wadFindMk = new maplibregl.Marker({ color: WADDEN_DARK_MAP ? '#3ddbb0' : '#00875a' }).setLngLat(pt).addTo(map);
        var W = window.innerWidth, H = window.innerHeight, wide = W > 750, pad = wide ? { left: Math.round(W * 0.4), right: 30, top: 30, bottom: document.getElementById('wad-card').offsetHeight + 36 } : wadSheetPad();
        // Round 20: the area the place lies in fills the free part of the screen (above the card on phones), as a click on it does.
        var cam = { center: pt, zoom: wide ? 9.6 : 9, pitch: 30, padding: pad };
        if (g) { var o = wadFitCam(g, { center: pt, zoom: 5, pitch: 45, bearing: 0 }, wide, W, H, pad); if (isFinite(o.zoom) && isFinite(o.center[0]) && isFinite(o.center[1])) cam = { center: o.center, zoom: Math.min(o.zoom, wide ? 9.6 : 9), pitch: 30, padding: o.padding }; }   // round 22: not closer than 9 (phones) or 9.6, a flatter tilt: the town with its surroundings, not a few blocks
        wadDbg('find ' + name + ' H ' + H + ' card ' + document.getElementById('wad-card').offsetHeight + ' pad ' + JSON.stringify(cam.padding) + ' z ' + (+cam.zoom).toFixed(2));
        wadFocus = true;   // round 21: the chapter's slow turn doesn't start again under the found place
        map.easeTo(Object.assign(cam, { bearing: 0, duration: WAD_REDUCED ? 0 : 2600, easing: WAD_SOFT }));
    });
}
function wadTourGo(k) {
    if (!WAD_TOUR[k]) return;
    var t = WAD_TOUR[k], n = WAD_TOUR.length;
    var nav = '<div class="wad-nav"><button type="button" data-tour="' + (k - 1) + '" aria-label="Previous stop"' + (k > 0 ? '' : ' disabled') + '>‹</button><span>Tour · ' + (k + 1) + ' of ' + n +
        '</span><button type="button" data-tour="' + (k + 1) + '" aria-label="Next stop"' + (k + 1 < n ? '' : ' disabled') + '>›</button></div>';
    wadFindShow(t[0], '', t[1], '<p class="wad-tour-p">' + wadEsc(t[2]) + '</p>', nav, k);
}
function wadNorm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss'); }
function wadFindLocal(q) {
    var n = wadNorm(q).trim(), out = [], seen = {};
    if (n.length < 2) return out;
    [['narrow', 0], ['default', 0.5], ['broader', 0.6]].forEach(function (x) {
        var s = wadSets[x[0]]; if (!s) return;
        s.items.forEach(function (d) {
            var k = Math.min.apply(null, [d.name, d.p.name].map(function (t) { var i = wadNorm(t || '').indexOf(n); return i < 0 ? 99 : i; }));
            var key = d.name + '|' + d.p.unit; if (k === 99 || seen[key]) return; seen[key] = 1;
            out.push({ name: d.name, sub: (d.p.unit || 'Area') + ' · ' + (WAD_COUNTRY[d.p.country] || d.p.country || ''), pt: d.at, score: (k === 0 ? 0 : 1) + x[1] + d.name.length / 1000 });
        });
    });
    return out.sort(function (a, b) { return a.score - b.score; }).slice(0, 6);
}
function wadGeocode(q) {
    var u = 'https://nominatim.openstreetmap.org/search?format=jsonv2&limit=6&countrycodes=nl,de,dk&viewbox=3.3,56.0,11.0,52.0&bounded=1&accept-language=' + (typeof WAD_LANG !== 'undefined' ? WAD_LANG + ',en' : 'en') + '&q=' + encodeURIComponent(q);
    return fetch(u).then(function (r) { if (!r.ok) throw r; return r.json(); }).then(function (a) {
        return a.map(function (o) { var p = o.display_name.split(', '); return { name: o.name || p[0], sub: p.slice(1, 3).join(', '), pt: [+o.lon, +o.lat] }; });
    });
}
function wadFindInit() {
    var box = document.querySelector('#explore .wad-find'); if (!box) return;
    if (!WAD_READER.find) box.querySelector('.wad-find-q').style.display = 'none';
    if (!WAD_READER.tour) box.querySelector('.wad-tour-go').style.display = 'none';
    var inp = box.querySelector('input'), list = box.querySelector('.wad-find-list'), res = [], seq = 0;
    var show = function (items, more) {
        res = items;
        list.innerHTML = items.map(function (r, i) { return '<li role="option" data-i="' + i + '">' + wadEsc(r.name) + '<small>' + wadEsc(r.sub) + '</small></li>'; }).join('') +
            (more ? '<li role="option" class="wad-find-more" data-more="1">Search all places for \u201c' + wadEsc(inp.value.trim()) + '\u201d \u203a</li>' : '');
    };
    var geo = function () {
        var q = inp.value.trim(), me = ++seq; if (q.length < 2) return;
        list.innerHTML = '<li class="wad-find-wait">Searching\u2026</li>';
        wadGeocode(q).then(function (r) { if (me !== seq) return; if (r.length) show(r, false); else list.innerHTML = '<li class="wad-find-wait">Nothing found near the Wadden Sea</li>'; },
            function () { if (me === seq) list.innerHTML = '<li class="wad-find-wait">The place search is not available right now</li>'; });
    };
    // Round 20: the keyboard closes first (its resize would move the page under the card), then the place shows.
    var pick = function (r) { list.innerHTML = ''; var kb = document.activeElement === inp; inp.blur(); setTimeout(function () { if (map.getContainer().clientHeight > 50) map.resize(); wadFindShow(r.name, r.sub, r.pt); }, kb && window.innerWidth <= 750 ? 400 : 0); };
    inp.addEventListener('input', function () { seq++; var q = inp.value.trim(); if (q.length < 2) { list.innerHTML = ''; return; } show(wadFindLocal(q), true); });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); if (res.length && list.querySelector('[data-i]')) pick(res[0]); else geo(); } if (e.key === 'Escape') list.innerHTML = ''; });
    list.addEventListener('click', function (e) {
        var li = e.target.closest('li'); if (!li) return;
        if (li.dataset.more) geo(); else if (li.dataset.i) pick(res[+li.dataset.i]);
    });
    box.querySelector('.wad-tour-go').addEventListener('click', function () { wadTourGo(0); });
    // Round 26: ?place=Den%20Helder opens that place (a shared link).
    var pm = WAD_PLACE0;
    if (pm) setTimeout(function () {
        var q = decodeURIComponent(pm[1].replace(/\+/g, ' ')), loc = wadFindLocal(q);
        inp.value = q;
        if (loc.length) wadFindShow(loc[0].name, loc[0].sub, loc[0].pt, loc[0].top);
        else wadGeocode(q).then(function (r) { if (r.length) pick(r[0]); }, function () {});
    }, 2500);
    // Round 26: a link to the table of all areas at the end.
    var al = box.querySelector('.wad-areas-link');   // round 28: a tile in the box
    var goAreas = function () { var d = document.getElementById('wad-areas'); if (!d) return; d.open = true; d.scrollIntoView({ behavior: WAD_REDUCED ? 'auto' : 'smooth' }); };
    al.addEventListener('click', goAreas); al.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goAreas(); } });
    var ad = document.getElementById('wad-areas');
    if (ad) { ad.addEventListener('toggle', function () { if (ad.open) wadAreasTable(); }); document.getElementById('wad-areas-q').addEventListener('input', wadAreasTable); }
}
// Round 26: every area of the three definitions in one sortable, filterable table.
var wadAreasSort = [5, -1];   // round 28: most people first, so the first rows have every figure
function wadAreasTable() {
    var t = document.querySelector('.wad-areas-t'); if (!t) return;
    var sets = [['broader', 'Broad'], ['default', 'Default'], ['narrow', 'Narrow']];
    if (sets.some(function (s) { return wadSets[s[0]] === null; })) { t.textContent = 'Loading\u2026'; setTimeout(wadAreasTable, 800); return; }
    var q = (document.getElementById('wad-areas-q').value || '').trim().toLowerCase(), rows = [];
    sets.forEach(function (s) { (wadSets[s[0]] ? wadSets[s[0]].items : []).forEach(function (d) {
        var p = d.p, c = WAD_COUNTRY[p.country] || p.country;
        rows.push([d.name, c, p.unit, s[1], d.area, p.pop === undefined ? null : p.pop, p.dens === undefined ? null : p.dens]); }); });
    if (q) rows = rows.filter(function (r) { return (r[0] + ' ' + r[1] + ' ' + r[3]).toLowerCase().indexOf(q) >= 0; });
    var k = wadAreasSort[0], dir = wadAreasSort[1];
    rows.sort(function (a, b) { var x = a[k], y = b[k]; if (x === null) return 1; if (y === null) return -1; return (typeof x === 'number' ? x - y : String(x).localeCompare(y)) * dir; });
    var head = ['Name', 'Country', 'Level', 'Definition', 'km²', 'People', 'Per km²'], cols = [0, 3, 4, 5, 6];   // round 28: country and level under the name
    t.innerHTML = '<table><thead><tr>' + cols.map(function (i) { var h = head[i]; return '<th' + (i > 3 ? ' class="n"' : '') + ' data-k="' + i + '" aria-sort="' + (i === k ? (dir > 0 ? 'ascending' : 'descending') : 'none') + '">' + h + (i === k ? '<span aria-hidden="true">' + (dir > 0 ? ' \u25B4' : ' \u25BE') + '</span>' : '') + '</th>'; }).join('') + '</tr></thead><tbody>' +
        rows.map(function (r) { return '<tr><td>' + wadEsc(r[0]) + '<small>' + r[1] + ' \u00b7 ' + r[2] + '</small></td><td>' + r[3] + '</td><td class="n">' + wadFmt(r[4]) + '</td><td class="n">' + (r[5] === null ? '<span class="wad-na">\u2013</span>' : wadNum(r[5])) + '</td><td class="n">' + (r[6] === null ? '<span class="wad-na">\u2013</span>' : wadNum(Math.round(r[6]))) + '</td></tr>'; }).join('') +
        '</tbody></table><p style="font-size:12px;opacity:.6;margin:6px 0 0">' + rows.length + ' rows · tap a column to sort</p><p style="font-size:12px;opacity:.6;margin:2px 0 0">People: only for the municipalities of the narrow definition (Eurostat, LAU 2024).</p>';
    var fbg = getComputedStyle(document.getElementById('footer') || document.body).backgroundColor;   // round 29: the sticky head is solid
    t.querySelectorAll('th').forEach(function (th) { th.style.background = fbg; });
    t.querySelectorAll('th').forEach(function (th) { th.addEventListener('click', function () { var i = +th.dataset.k; wadAreasSort = [i, wadAreasSort[0] === i ? -wadAreasSort[1] : (i > 3 ? -1 : 1)]; wadAreasTable(); }); });
}
function wadReaderInit() {
    if (document.getElementById('wad-reader-css')) return;
    var dark = WADDEN_DARK_MAP, acc = dark ? '#3ddbb0' : '#00875a', ink = dark ? '#e8eef2' : '#14232f', soft = dark ? 'rgba(232,238,242,.62)' : 'rgba(20,35,47,.6)';
    var line = dark ? 'rgba(255,255,255,.16)' : 'rgba(20,35,47,.18)', tint = dark ? 'rgba(255,255,255,.07)' : 'rgba(20,35,47,.05)', field = dark ? 'rgba(255,255,255,.06)' : '#fff';
    var st = document.createElement('style'); st.id = 'wad-reader-css';
    st.textContent = [
        '.wad-term{border-bottom:1.5px dotted currentColor;cursor:help;outline-offset:2px}',
        '#wad-tip{position:fixed;z-index:12;padding:9px 12px;border-radius:8px;font:400 13.5px/1.45 var(--sans);box-sizing:border-box;pointer-events:none;opacity:0;transition:opacity .15s;',
        'background:' + (dark ? '#e8eef2' : '#14232f') + ';color:' + (dark ? '#14232f' : '#f4f6f8') + ';box-shadow:0 8px 24px rgba(0,0,0,.25)}#wad-tip.show{opacity:1}#wad-tip b{font-weight:700}',
        '.wad-act{color:' + acc + ' !important;text-decoration:underline;text-decoration-thickness:1.5px;text-underline-offset:3px;cursor:pointer;font-weight:inherit}',
        '.wad-act::after{content:"";display:inline-block;width:.55em;height:.55em;margin-left:.25em;border:1.5px solid currentColor;border-radius:50%;vertical-align:.1em;box-sizing:border-box}',
        '.wad-act.on::after{background:currentColor}',
        '.step .wad-stats b{font-size:28px;line-height:1.1;font-variant-numeric:tabular-nums;letter-spacing:-.01em}',
        '@media (max-width:750px){.step .wad-stats b{font-size:23px}}',
        '.wad-shrink,.wad-shrink div,.wad-find,.wad-find div{padding:0 !important;background:none;box-shadow:none}',   // the template pads every div in a chapter box by 50 px
        '.wad-shrink{margin:14px 0 6px;font-family:var(--sans)}',
        '.wad-shrink > div{width:100% !important;box-sizing:border-box;display:grid;grid-template-columns:64px 1fr 72px;align-items:center;gap:10px;margin:7px 0}',
        '.wad-shrink span{font:700 13px/1 var(--sans);color:var(--c)}',
        '.wad-shrink i{display:block;height:16px;width:0;border-radius:3px;background:var(--c);transition:width 1.1s cubic-bezier(.2,.7,.2,1)}',
        '.wad-shrink.wad-grown i{width:var(--w)}',
        '.wad-shrink em{font:700 19px/1 var(--sans);font-style:normal;text-align:right;font-variant-numeric:tabular-nums}',
        // Round 43: the quality bars: name and source above, the bar on a 0-1 track (a faint tick at 0.5), the value at its end.
        '.wad-shrink.wad-q{margin:14px 0 12px}',
        '.wad-shrink.wad-q > div{grid-template-columns:1fr 44px;gap:5px 10px;margin:0 0 12px}',
        '.wad-q span{grid-column:1/-1;font:400 12.5px/1.35 var(--sans);color:' + soft + '}',
        '.wad-q span b{font:700 14px/1.2 var(--sans);color:' + ink + ';margin-right:4px}',
        '.wad-q s{display:block;height:14px;border-radius:2px 4px 4px 2px;text-decoration:none;background:linear-gradient(90deg,transparent calc(50% - .5px),' + line + ' calc(50% - .5px),' + line + ' calc(50% + .5px),transparent calc(50% + .5px)),' + tint + '}',
        '.wad-q i{height:14px;border-radius:2px 4px 4px 2px;box-shadow:inset 0 0 0 1px ' + (dark ? 'rgba(255,255,255,.35)' : 'rgba(20,35,47,.28)') + '}',
        '.wad-q em{font-size:17px;color:' + ink + '}',
        '.wad-shrink.wad-q > div.wad-q-axis{display:flex;justify-content:space-between;margin:-6px 54px 0 0;font:400 11.5px/1 var(--sans);color:' + soft + '}',
        '.wad-q-axis span{grid-column:auto;font:inherit}',
        '.wad-find{position:relative;margin-top:16px;font-family:var(--sans)}',
        '.wad-find-h{display:block;font:700 11.5px/1 var(--sans);letter-spacing:.08em;text-transform:uppercase;color:' + soft + ';margin-bottom:7px}',
        '.wad-find-row{display:flex;flex-wrap:wrap;gap:8px;position:relative}',
        // Round 28: a magnifier in the field; the tour and the table as two tiles below it.
        '.wad-find input{padding-left:38px !important;background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23889aa6%27 stroke-width=%272.2%27 stroke-linecap=%27round%27%3E%3Ccircle cx=%2710.5%27 cy=%2710.5%27 r=%276.5%27/%3E%3Cpath d=%27M15.5 15.5 21 21%27/%3E%3C/svg%3E") !important;background-repeat:no-repeat !important;background-position:11px 50% !important;background-size:18px !important}',
        '.wad-find-acts{display:flex;flex-direction:column;gap:8px;margin-top:14px}',   // round 29: two rows of the same size (side by side they differed)
        '.wad-find .wad-tile{position:relative;width:100%;box-sizing:border-box;margin:0 !important;min-height:58px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:2px;text-align:left;padding:10px 40px 10px 14px !important;border-radius:10px;border:1px solid ' + line + ';background:' + tint + ';color:' + ink + ';cursor:pointer;font:inherit;text-decoration:none;white-space:normal}',
        '.wad-find .wad-tile b{font:700 14.5px/1.25 var(--sans);color:' + acc + '}.wad-find .wad-tile::after{content:"\u203a";position:absolute;right:14px;top:50%;transform:translateY(-52%);font:400 24px/1 var(--sans);color:' + acc + '}',
        '.wad-find .wad-tile small{font:400 12.5px/1.3 var(--sans);color:' + soft + '}',
        '.wad-find .wad-tile:hover{border-color:' + acc + '}',
        '.wad-find input{flex:1 1 180px;min-width:0;font:400 16px/1.2 var(--sans);padding:10px 12px;border-radius:8px;border:1px solid ' + line + ';background:' + field + ';color:' + ink + ';box-sizing:border-box}',
        '.wad-find input:focus{outline:2px solid ' + acc + ';outline-offset:0}',
        '.wad-tour-go{font:600 14px/1 var(--sans);padding:10px 14px;border-radius:8px;border:1.5px solid ' + acc + ';color:' + acc + ';background:none;cursor:pointer;white-space:nowrap}',
        '.wad-tour-go:hover{background:' + tint + '}',
        '.wad-find-list{list-style:none;margin:0;padding:0;position:absolute;left:0;right:0;top:calc(100% + 6px);z-index:3;border-radius:10px;background:' + (dark ? '#1b2731' : '#fff') + '}',
        '@media (max-width:750px){.wad-find-list{top:auto;bottom:calc(100% + 4px)}}', '.wad-find-list:not(:empty){padding:5px;box-shadow:0 10px 28px rgba(0,0,0,.25);border:1px solid ' + line + '}',
        '.wad-find-list li{padding:8px 10px;border-radius:6px;cursor:pointer;font:600 14.5px/1.3 var(--sans);color:' + ink + '}',
        '.wad-find-list li:hover{background:' + tint + '}',
        '.wad-find-list li small{display:block;font-weight:400;font-size:12.5px;color:' + soft + '}',
        '.wad-find-list .wad-find-more{font-weight:500;color:' + acc + '}',
        '.wad-find-list .wad-find-wait{cursor:default;font-weight:400;color:' + soft + '}',
        '.wad-card .wad-tour-p{margin:1px 0 6px;font:400 13px/1.35 var(--sans)}', '.wad-card .wad-fsub{opacity:.7;font-size:12px;margin:0 0 4px}',
        '.wad-card .wad-ins{margin-top:4px;font:400 12.5px/1.3 var(--sans)}',
        '.wad-card .wad-in{border-left:3px solid;padding:1px 0 1px 7px;margin:3px 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}', '.wad-card .wad-out{opacity:.45}',
        '.wad-card .wad-in span{display:inline-block;min-width:58px;padding-right:8px;font-weight:700}',
        '.wad-card .wad-in small{opacity:.65}'
    ].join('');
    document.head.appendChild(st);
    wadTermsInit(); wadFindInit();
    document.addEventListener('click', function (e) {
        var a = e.target.closest && e.target.closest('.wad-act');
        if (a) { e.preventDefault(); wadAct(a); return; }
        var t = e.target.closest && e.target.closest('[data-tour]');
        if (t && t.closest('.wad-card')) { wadTourGo(+t.dataset.tour); return; }
        var term = e.target.closest && e.target.closest('.wad-term');
        if (term) wadTip(wadTipEl && wadTipEl._for === term && wadTipEl.classList.contains('show') ? null : term);
        else if (wadTipEl) wadTip(null);
    });
    if (WAD_HOVER_OK) {
        document.addEventListener('mouseover', function (e) { var t = e.target.closest && e.target.closest('.wad-term'); if (t) wadTip(t); });
        document.addEventListener('mouseout', function (e) { var t = e.target.closest && e.target.closest('.wad-term'); if (t && !t.contains(e.relatedTarget)) wadTip(null); });
    }
    document.addEventListener('focusin', function (e) { if (e.target.classList && e.target.classList.contains('wad-term')) wadTip(e.target); });
    document.addEventListener('focusout', function (e) { if (e.target.classList && e.target.classList.contains('wad-term')) wadTip(null); });
    window.addEventListener('scroll', function () { if (wadTipEl && wadTipEl.classList.contains('show')) wadTip(null); }, { passive: true });
}
if (typeof document.readyState === 'string') {   // a real page (the Node checks load this file without one)
    var wadReaderStart = function () { if (document.querySelector('.step')) wadReaderInit(); else window.addEventListener('load', wadReaderInit); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wadReaderStart); else wadReaderStart();
}
