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
    buildings: ['Buildings in 3D (OpenStreetMap heights)', fillSwatch(WADDEN_DARK_MAP ? '#8a9196' : '#c9ced2', 1, WADDEN_DARK_MAP ? '#b9c0c4' : '#9aa2a8')]
};

// Which legend each chapter shows (chapter id -> legend keys).
// config.js names these as callbacks: callback: 'legend_<chapter id>'
var CHAPTER_LEGENDS = {
    why: ['wsr'],
    height: ['wsr'],
    quality: ['eq', 'wsrLine'],
    units: ['unitsDef', 'munis', 'wsr'],
    sea: ['nm12', 'nm24'],
    broad: ['units', 'sea24', 'broad'],
    'default': ['units', 'sea12', 'def', 'ghostBroad'],
    narrow: ['units', 'baptist', 'coast', 'narrow', 'ghostDef'],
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
// Round 3 (clicks): a click glided the camera (wadFocus), the one popup, the info shown in the legend (phones, compare) and
// which explore toggles it describes, the hovered block, the figures (null: loading, false: failed), the explore toggles.
var wadFocus = false, wadPopup = null, wadInfo = null, wadInfoFor = [], wadHoverId = null, wadPop = null, wadNav = null, wadToggles = {};
function wadSetBadge(key) {
    var el = document.getElementById('wad-badge'), b = WAD_BADGES[key];
    wadBadge = b ? key : null;
    if (!el || el.dataset.key === (wadBadge || '')) return;
    el.dataset.key = wadBadge || ''; clearTimeout(el.wadT); el.style.opacity = 0;   // fade out, then in with the new value
    if (b) el.wadT = setTimeout(function () { el.textContent = b[0]; el.style.borderLeftColor = b[1]; el.style.opacity = 1; }, el.textContent ? 300 : 0);
}
function setLegend(keys) {
    var el = document.getElementById('legend'), b = WAD_BADGES[wadBadge], tog = wadActive === 'explore';
    if (!el) return;
    wadLegendKeys = keys || [];
    // Round 3: a click's info (phones; the compare plates everywhere) after the heading, above the keys; in explore each key is a toggle.
    el.innerHTML = (keys && keys.length) ? (b ? '<div class="wad-badge-row" style="border-left-color:' + b[1] + '">' + b[0] + '</div>' : '') + '<b>Legend</b>' +
        (wadInfo ? '<div class="wad-info"><button type="button" class="wad-x" data-wad="x" aria-label="Close">×</button>' + wadInfo + '</div>' : '') + keys.map(function (k) {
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
        // Michael 4: full-screen photo pages between the parts
        // A stretch of open map after each photo page, so the next text box doesn't butt against the photo.
        '.step.wad-photo-step{opacity:1 !important;padding-bottom:45vh !important}',
        '.step.wad-photo-step > div{background:none !important;padding:0 !important}',
        '.step.wad-photo-step p{margin:0}',
        '.wad-photo{position:relative;height:100vh;width:100%;background-size:cover;background-position:center;display:flex;align-items:flex-end}',
        '.wad-photo-text{color:#fff;padding:0 6vw 12vh;max-width:820px;text-shadow:0 2px 14px rgba(0,0,0,.45)}',
        '.wad-photo-text h2{font-family:var(--serif);font-size:clamp(2.1rem,5vw,3.8rem);line-height:1.08;margin:.2em 0 .35em}',
        '.wad-photo-text p{font-size:clamp(1rem,1.6vw,1.3rem) !important;line-height:1.5 !important;opacity:.95}',
        '.wad-part{font-size:13px;letter-spacing:.14em;text-transform:uppercase;opacity:.85}',
        '.wad-credit{position:absolute;right:14px;bottom:10px;font-size:11px;color:rgba(255,255,255,.85);text-shadow:0 1px 4px rgba(0,0,0,.6);max-width:60vw;text-align:right;line-height:1.3}',
        '#header h1{font-family:var(--serif);font-weight:700;font-size:clamp(2.4rem,6vw,4.6rem);line-height:1.08;max-width:18ch;padding:0 0 .35em !important;letter-spacing:-.01em;text-shadow:0 2px 18px rgba(0,0,0,.35)}',
        '#header h2{font-family:var(--sans);font-weight:400;font-size:clamp(1.05rem,2vw,1.45rem);max-width:38ch;opacity:.92;padding:0 0 1.6em !important}',
        '#header p{font-size:14px;line-height:1.6;opacity:.8;white-space:pre-line;padding:0 !important}',
        '#header::after{content:"Scroll to begin  \\2193";margin-top:6vh;font-size:13px;letter-spacing:.12em;text-transform:uppercase;opacity:.75}',
        '.step h3{font-family:var(--serif);font-size:1.7rem !important;line-height:1.2;font-weight:700;margin:.25em 0 .45em !important}',
        // Feedback 1: the template's ".step div {padding: 25px 50px}" made the photo pages 100 px wider than the screen.
        '.step .wad-photo{padding:0}', '.step .wad-photo-text{padding:0 6vw 12vh}',
        // Feedback 5: inactive chapters (nearly) hidden, so the next title doesn't float faded over the map.
        '.step{opacity:.06;transition:opacity .45s ease}', '.step.active{opacity:1}',
        // Feedback 6: the chapter label above the title, in an accent colour.
        '.step .wad-tag{font-weight:600;letter-spacing:.09em}',
        // A few touches of colour in the text boxes (the user, 7 Dec): key terms, table heads, the stats in the chapter's colour.
        '.step b{color:' + (dark ? '#a8d8f5' : '#17496b') + '}',
        '.step th{color:' + (dark ? '#7cc4ff' : '#2f6d9e') + ';border-bottom:2px solid ' + (dark ? 'rgba(124,196,255,.45)' : 'rgba(47,109,158,.4)') + ' !important}',
        '.step td[style] b{color:inherit}', '.step td:first-child{font-weight:600;color:' + (dark ? '#cfe6f7' : '#17496b') + '}',
        '.step .wad-stats{border-top-color:var(--accent,currentColor) !important}', '.step .wad-stats b{color:var(--accent) !important}',
        // Feedback 9: the footer (sources) above the legend.
        '#footer{z-index:7 !important}',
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
        // Round 3: a click's info, in a popup (laptops) or in the legend (phones, and the compare plates).
        '.maplibregl-popup-content{font:13px/1.45 var(--sans);padding:9px 28px 10px 12px;border-radius:6px;box-shadow:0 2px 12px rgba(0,0,0,.22)}',
        '.maplibregl-popup-close-button{font-size:18px;width:26px;height:26px;color:inherit}', '.wad-sub{opacity:.7;margin-bottom:3px}',
        '.wad-plate{border-left:3px solid;padding-left:7px;margin-top:3px;font-weight:600}',
        '#legend .wad-info{position:relative;margin:5px 0 6px;padding:5px 26px 6px 8px;background:rgba(127,127,127,.12);border-radius:4px}',
        '#legend .wad-x{position:absolute;top:0;right:0;border:0;background:none;color:inherit;font-size:19px;line-height:1;padding:4px 8px;cursor:pointer}',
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
        // Map credits as a small (i) button in the bottom-right corner, opened with a click (7 Dec): the open credits line ran over the legend.
        '.maplibregl-ctrl-bottom-right{position:fixed;z-index:7}',
        '.maplibregl-ctrl-bottom-right .maplibregl-ctrl-attrib{margin:0 8px 8px 0;font-size:11px}',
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
        '#legend{bottom:12px;right:44px;transition:bottom .5s ease}',
        '#legend .row{display:flex;align-items:center;gap:8px;margin-top:5px}',
        '#legend .sw{flex:0 0 26px;height:13px;border-radius:2px}',
        '.step .wad-stats{display:grid;grid-template-columns:repeat(3,1fr);border-top:2px solid #333;border-bottom:1px solid #ddd;margin-top:10px;padding:0}',
        '.step .wad-stats > div{padding:6px 8px 6px 0;line-height:1.2;font-size:12px;color:#666}',
        '.step .wad-stats b{display:block;font-size:19px;color:#222}',
        '.step table{border-collapse:collapse;width:100%;font-size:13px;margin:8px 0}',
        '.step th,.step td{text-align:left;padding:4px 6px 4px 0;border-bottom:1px solid #ddd;vertical-align:top}',
        '.wad-tag{display:inline-block;font-size:12px;letter-spacing:.05em;text-transform:uppercase;color:' + (dark ? '#7cc4ff' : '#2f6d9e') + '}',
        // Feedback 3 and 4: on phones the legend goes to the bottom, the text column gets wider and the table smaller.
        '@media (max-width:750px){#legend{left:8px;right:42px;top:auto;bottom:8px;font-size:11px;max-width:none;max-height:24vh;padding:7px 10px}',
        '#legend .row{margin-top:3px}#inset-map{display:none}',
        '.step > div{padding:18px 16px !important}.step div{font-size:15.5px !important}',
        '.step.wad-photo-step{width:100% !important;margin:0 !important}',
        '.step table{font-size:12px}.step th,.step td{padding:3px 5px 3px 0}.step h3{font-size:1.45rem !important}}'
    ].concat(dark ? [
        '.step > div.dark{background:rgba(16,24,32,.78) !important;color:#e8eef2 !important;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);border:1px solid rgba(255,255,255,.08);border-radius:8px}',
        '.step .wad-stats{border-bottom-color:rgba(255,255,255,.15) !important}',
        '.step .wad-stats > div{color:#a9b6bf !important}',
        '.step td{border-bottom-color:rgba(255,255,255,.15) !important}',
        '#legend{background:rgba(16,24,32,.85) !important;color:#e8eef2 !important;border:1px solid rgba(255,255,255,.1)}',
        '.maplibregl-ctrl-attrib.maplibregl-compact{background:rgba(16,24,32,.85) !important;color:#c8d2d8}',
        '.maplibregl-ctrl-attrib.maplibregl-compact .maplibregl-ctrl-attrib-button{filter:grayscale(1) invert(1)}',
        '#footer.dark{background:#10181f !important;color:#a9b6bf}', '#footer.dark .wad-credits-h,#footer.dark .wad-credits-c{color:#e8eef2}',
        '#footer.dark .wad-credits-g{color:#7cc4ff}', '#footer.dark .wad-credits-r{border-top-color:rgba(255,255,255,.1)}', '.step [style*="0072B2"]{color:#56B4E9 !important}', 'a,a:visited{color:#7cc4ff !important}',
        // Round 3: dark popups.
        '.maplibregl-popup-content{background:rgba(16,24,32,.94);color:#e8eef2}', '.maplibregl-popup-anchor-top .maplibregl-popup-tip{border-bottom-color:rgba(16,24,32,.94)}'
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
    if (map.getSource('protomaps') && map.getLayer('water')) {
        var ids = map.getStyle().layers.map(function (l) { return l.id; }), flats = ['in', ['get', 'kind'], ['literal', ['wetland', 'sand', 'beach']]];
        map.addLayer({ id: 'wad-flats', type: 'fill', source: 'protomaps', 'source-layer': 'landuse', filter: flats,
            paint: { 'fill-color': WADDEN_DARK_MAP ? '#4a5257' : '#e9ebe2' } }, ids[ids.indexOf('water') + 1]);
        // Round 2 (point 10): the same features in sand, directly above (so under the project layers); only the flats chapter shows it.
        map.addLayer({ id: 'flats-hi', type: 'fill', source: 'protomaps', 'source-layer': 'landuse', filter: flats,
            paint: { 'fill-color': FLATS_HI, 'fill-opacity': 0 } }, ids[ids.indexOf('water') + 1]);
    }
    var hide = /(village|hamlet|suburb|neighbourhood|quarter|poi|road|street|housenum|transit|aeroway|rail|ferry|waterway)/i;
    (map.getStyle().layers || []).forEach(function (l) {
        if (l.type !== 'symbol') return;
        if (hide.test(l.id)) { map.setLayoutProperty(l.id, 'visibility', 'none'); return; }
        try { map.setPaintProperty(l.id, 'text-opacity', 0.6); } catch (e) {}
    });
}

// Keep the map content clear of the story panel: pad every chapter view on the side of the panel.
function padView(map) {
    var fly = map.flyTo.bind(map), jump = map.jumpTo.bind(map), inFly = false;
    function adjust(o) {
        var wide = window.innerWidth > 750;
        return Object.assign({}, o, {
            pitch: wide ? o.pitch : Math.min(o.pitch || 0, 50),   // a phone is tall: a lower tilt keeps the subject below the text box
            padding: wide ? { left: Math.round(window.innerWidth * 0.40), right: 30, top: 30, bottom: 30 }
                          // Feedback 2: on phones the text box covers the top and the legend the bottom.
                          : { left: 10, right: 10, top: Math.round(window.innerHeight * 0.5), bottom: Math.round(window.innerHeight * 0.2) },
            zoom: (o.zoom || 6) - (wide ? 0 : 1.2)
        });
    }
    // The template moves the map with map.flyTo(chapter.location); only that call is padded.
    map.flyTo = function (o, e) { inFly = true; try { return fly(adjust(o), e); } finally { inFly = false; } };
    // flyTo itself calls jumpTo when the reader asks for reduced motion: don't adjust twice.
    map.jumpTo = function (o, e) { return jump(inFly ? o : adjust(o), e); };
}

// Motion (Dec 2026, after US Solar and Strasbourg): every chapter flies slowly to a tilted, turned view,
// then keeps turning slowly while you read (chapter.drift degrees over chapter.driftMs). Readers who ask their
// system for reduced motion get a jump and no drift (MapLibre turns flyTo into jumpTo for them).
var WAD_REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var wadActive = null, wadCreditsShown = false;
// Map credits. OpenStreetMap's attribution guidelines (2021) ask for the credit to be shown when the map appears;
// it may then collapse after five seconds, if an (i) button in a corner still opens it. The title photo hides the
// map, so the credits open when the first map chapter starts, stay 6 s, then fold into the (i) button.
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
    legend.style.bottom = a.hasAttribute('open') ? (a.offsetHeight + 16) + 'px' : '';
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
    wadFocus = false; wadInfo = null; wadInfoFor = []; if (wadPopup) wadPopup.remove(); wadHoverOff(map);
    if (chapter.id === 'explore') wadToggles = { broad: true, def: true, narrow: true, people: true };   // the layers the chapter turns on
    wadLock(map, chapter.id !== 'explore');
    wadActive = chapter.id;
    wadSetBadge(chapter.badge);
    if (!wadCreditsShown && !chapter.photo) { wadCreditsShown = true; wadCredits(true); setTimeout(function () { wadCredits(false); }, 6000); }
    var o = chapter.location;
    if ((chapter.mapAnimation || 'flyTo') === 'flyTo' && !o.duration) o = Object.assign({}, o, { duration: wadDuration(map, o) });
    map[chapter.mapAnimation || 'flyTo'](o);
    if (!chapter.drift || WAD_REDUCED) return;
    map.once('moveend', function () {
        if (wadActive !== chapter.id || wadFocus) return;   // the reader scrolled on before the flight ended, or a click stopped it to glide
        map.rotateTo(map.getBearing() + chapter.drift, { duration: chapter.driftMs || 30000, easing: wadDriftEase });
    });
}

function markPhotoPages() {
    (config.chapters || []).forEach(function (c) {
        var el = document.getElementById(c.id);
        if (c.photo && el) el.classList.add('wad-photo-step');
        if (c.marquee && el) el.classList.add('wad-marquee');
    });
    if (!document.getElementById('wad-badge')) { var b = document.createElement('div'); b.id = 'wad-badge'; document.body.appendChild(b); }
    wadStickyTops();
    var h = document.getElementById('header');
    if (h && config.heroCredit && !h.querySelector('.wad-credit')) {
        var s = document.createElement('span'); s.className = 'wad-credit'; s.textContent = config.heroCredit; h.appendChild(s);
    }
}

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

function addWaddenLayers(map) {
    markPhotoPages();
    wadCredits(false);
    // While the credits line is open, the legend moves up above it, so the two never overlap.
    var attrib = document.querySelector('.maplibregl-ctrl-attrib');
    if (attrib && window.MutationObserver) new MutationObserver(wadLegendRoom).observe(attrib, { attributes: true, childList: true, subtree: true });
    padView(map);
    // The badge hides while the credits are in view (the last chapter's exit never fires: the page ends first) and returns above them.
    var foot = document.getElementById('footer');
    if (foot && window.IntersectionObserver) new IntersectionObserver(function (e) {
        var c = config.chapters.find(function (c) { return c.id === wadActive; });
        wadSetBadge(e[0].isIntersecting ? null : c && c.badge); setLegend(wadLegendKeys);
    }).observe(foot);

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
    map.addSource('eq_quality', { type: 'image', url: './data/eq_quality.png', coordinates: [[4.275103, 55.664135], [9.90215, 55.664135], [9.90215, 52.686091], [4.275103, 52.686091]] });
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
    if (map.getSource('protomaps')) {
        map.addLayer({ id: 'bld', type: 'fill-extrusion', source: 'protomaps', 'source-layer': 'buildings', minzoom: 13,
            paint: { 'fill-extrusion-color': WADDEN_DARK_MAP ? '#8a9196' : '#e4e7ea',
                'fill-extrusion-height': ['coalesce', ['get', 'height'], 7], 'fill-extrusion-base': ['coalesce', ['get', 'min_height'], 0],
                'fill-extrusion-vertical-gradient': true, 'fill-extrusion-opacity': 0 } }, before);
    }
    // Round 2 (point 12): the narrow municipalities as blocks by people per km² (tools/join-pop.mjs).
    var dens = ['min', ['get', 'dens'], PEOPLE_CAP];   // the source is added in addWaddenLayers (round 3)
    map.addLayer({ id: 'people-3d', type: 'fill-extrusion', source: 'units_narrow_pop',
        paint: { 'fill-extrusion-color': wadHoverColor(['interpolate', ['linear'], dens, 0, PEOPLE_RAMP[0], PEOPLE_CAP / 2, PEOPLE_RAMP[1], PEOPLE_CAP, PEOPLE_RAMP[2]]),
            'fill-extrusion-height': ['*', dens, PEOPLE_M], 'fill-extrusion-vertical-gradient': true, 'fill-extrusion-opacity': 0 } }, before);
    // Broad on the ground, default 14 km above it, narrow 28 km up: the story's "from broad to narrow" as one picture.
    [['slab-broad', 'ses_broader', C.broad, 0], ['slab-def', 'ses_default', C.def, 14000], ['slab-nar', 'ses_narrow', C.narrow, 28000]].forEach(function (s) {
        map.addLayer({ id: s[0], type: 'fill-extrusion', source: s[1],
            paint: { 'fill-extrusion-color': s[2], 'fill-extrusion-base': s[3], 'fill-extrusion-height': s[3] + 2500, 'fill-extrusion-opacity': 0 } }, before);
    });
}

// Round 3: click on the map. The map stays `interactive: false` during the story (the page scrolls), but MapLibre still
// fires map events, so clicks and hover come from map.on() and queryRenderedFeatures.
var WAD_HOVER = WADDEN_DARK_MAP ? '#ffdc8f' : '#ffc95c', WAD_HOVER_OK = !!(window.matchMedia && matchMedia('(hover:hover)').matches);
var WAD_COUNTRY = { NL: 'Netherlands', DE: 'Germany', DK: 'Denmark' };
var WAD_CLICK = { people: ['people-3d'], narrow: ['units-narrow-fill'], broad: ['units-broader-fill'], 'broad-nh': ['units-broader-fill'],
    'default': ['units-default-fill'], compare: ['slab-broad', 'slab-def', 'slab-nar'] };
var WAD_PLATE = { 'slab-broad': 'broad', 'slab-def': 'def', 'slab-nar': 'narrow' };
// Explore toggles: [layer shown, its opacity, layer asked on a click].
var WAD_EXPLORE = { broad: ['ses-broader', 1, 'ses-broad-fill'], def: ['ses-default', 1, 'ses-def-fill'], narrow: ['ses-narrow', 1, 'ses-nar-fill'], people: ['people-3d', 0.92, 'people-3d'] };
function wadHoverColor(c) { return ['case', ['boolean', ['feature-state', 'hover'], false], WAD_HOVER, c]; }
function wadEsc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function wadNum(n) { return n.toLocaleString('en-GB', { maximumFractionDigits: 1 }); }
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
// The bounding-box centre of the largest part (the outer ring with the biggest area), so Hamburg's islands don't pull it into the Elbe.
function wadCentre(g) {
    var best = null, most = -1;
    (g.type === 'Polygon' ? [g.coordinates] : g.coordinates).forEach(function (p) {
        var r = p[0], a = 0;
        for (var i = 0, j = r.length - 1; i < r.length; j = i++) a += (r[j][0] - r[i][0]) * (r[j][1] + r[i][1]);
        if (Math.abs(a) > most) { most = Math.abs(a); best = r; }
    });
    var x = best.map(function (c) { return c[0]; }), y = best.map(function (c) { return c[1]; });
    return [(Math.min.apply(null, x) + Math.max.apply(null, x)) / 2, (Math.min.apply(null, y) + Math.max.apply(null, y)) / 2];
}
function wadMuniHtml(d) {
    var p = d.p, s = '<b>' + wadEsc(d.name) + '</b><div class="wad-sub">' + wadEsc(p.unit) + ' · ' + wadEsc(WAD_COUNTRY[p.country] || p.country) + '</div>';
    if (!d.rank) return s + 'Nobody lives here';
    return s + wadNum(p.pop) + ' people · ' + wadNum(p.dens) + ' per km²<br>' + (d.rank.tied ? 'shared ' : '') + wadOrd(d.rank.rank) + ' densest of ' + d.rank.of;
}
function wadPlate(k) { return '<div class="wad-plate" style="border-left-color:' + WAD_BADGES[k][1] + '">' + WAD_BADGES[k][0] + '</div>'; }
// The gate: layers at opacity 0 still answer queries, so only the current chapter's layers (in explore: the switched-on ones) are asked.
function wadLayersNow() {
    if (wadActive !== 'explore') return WAD_CLICK[wadActive] || [];
    return Object.keys(WAD_EXPLORE).filter(function (k) { return wadToggles[k]; }).map(function (k) { return WAD_EXPLORE[k][2]; });
}
function wadHoverOff(map) {
    if (wadHoverId !== null) map.setFeatureState({ source: 'units_narrow_pop', id: wadHoverId }, { hover: false });
    wadHoverId = null; map.getCanvas().style.cursor = '';
}
// Laptops: one popup below the point (`at`); phones, and the compare plates (28 km up, far from any ground point): the legend box.
function wadShow(map, html, at, keys) {
    wadInfoFor = keys;
    if (at && window.innerWidth > 750) {
        if (!wadPopup) (wadPopup = new maplibregl.Popup({ closeOnClick: false, anchor: 'top', focusAfterOpen: false, maxWidth: '260px' })).on('close', function () { wadClosed(map); });
        wadPopup.setLngLat(at).setHTML(html);
        if (!wadPopup.isOpen()) wadPopup.addTo(map);   // never addTo an open popup: that removes it first, which would fly back
    } else { wadInfo = html; setLegend(wadLegendKeys); }
}
// The popup's × or the legend's ×: after a glide, fly back to the chapter's view (wadMove also restarts the drift).
function wadClosed(map) {
    wadInfoFor = [];
    if (wadInfo) { wadInfo = null; setLegend(wadLegendKeys); }
    if (wadFocus && wadActive !== 'explore') wadMove(map, config.chapters.find(function (c) { return c.id === wadActive; }));
}
function wadMuni(map, f, e) {
    if (!wadPop) { if (wadPop === false) wadShow(map, '<b>' + wadEsc(f.properties.name) + '</b><br>Figures unavailable', e.lngLat, ['people']); return; }
    var d = wadPop[f.id], wide = window.innerWidth > 750;
    if (wadActive !== 'explore') {   // glide to the block, a little closer; in explore the reader's view stays
        var c = config.chapters.find(function (c) { return c.id === wadActive; }), z = c.location.zoom - (wide ? 0 : 1.2) + 1;
        wadFocus = true;   // before easeTo: the flight it stops ends at once, and its moveend must not start the drift
        map.easeTo({ center: d.at, zoom: z, easing: WAD_SOFT,
            duration: wadDuration(map, { center: d.at, zoom: z + (wide ? 0 : 1.2), pitch: map.getPitch(), bearing: map.getBearing() }) });
    }
    wadShow(map, wadMuniHtml(d), d.at, ['people']);
}
function wadToggle(map, k, on) {
    var l = WAD_EXPLORE[k]; wadToggles[k] = on;
    map.setPaintProperty(l[0], map.getLayer(l[0]).type + '-opacity', on ? l[1] : 0);
    if (!on && k === 'people') wadHoverOff(map);
    if (!on && wadInfoFor.indexOf(k) >= 0) { if (wadPopup && wadPopup.isOpen()) wadPopup.remove(); else wadClosed(map); }   // info about a layer that went
}
// Explore unlocks the map (cooperative: a plain wheel or one finger still scrolls the page); every other chapter locks it.
function wadLock(map, lock) {
    ['cooperativeGestures', 'dragPan', 'scrollZoom', 'dragRotate', 'touchZoomRotate'].forEach(function (h) { map[h][lock ? 'disable' : 'enable'](); });
    map.getCanvasContainer().classList.toggle('maplibregl-interactive', !lock);   // the grab cursor
    if (!lock && !wadNav) map.addControl(wadNav = new maplibregl.NavigationControl(), 'bottom-left');
    if (lock && wadNav) { map.removeControl(wadNav); wadNav = null; }
}
function wadClicks(map) {
    fetch('./data/units_narrow_pop.geojson').then(function (r) { if (!r.ok) throw r; return r.json(); }).then(function (g) {
        var fs = g.features, rank = wadRanks(fs), name = wadShortNames(fs);
        wadPop = fs.map(function (f, i) { return { p: f.properties, name: name[i], rank: rank[i], at: wadCentre(f.geometry) }; });
    }).catch(function () { wadPop = false; });
    map.on('click', function (e) {
        var ids = wadLayersNow(), hits = ids.length ? map.queryRenderedFeatures(e.point, { layers: ids }) : [];
        var f = hits.filter(function (h) { return h.source === 'units_narrow_pop'; })[0];   // a block that is on and hit wins
        if (f) return wadMuni(map, f, e);
        if (wadActive === 'explore') {   // open ground: every definition the spot lies in
            var on = ['broad', 'def', 'narrow'].filter(function (k) { return wadToggles[k]; });
            var inside = on.filter(function (k) { return hits.some(function (h) { return h.layer.id === WAD_EXPLORE[k][2]; }); });
            if (on.length) wadShow(map, inside.length ? '<b>This spot lies in</b>' + inside.map(wadPlate).join('') : 'Outside the definitions shown', e.lngLat, inside.length ? inside : on);
        } else if (wadActive === 'compare') { if (hits[0]) wadShow(map, wadPlate(WAD_PLATE[hits[0].layer.id]), null, []); }
        else if (hits[0]) {   // broad and default regions: name, kind and country, no zoom (they are large)
            var p = hits[0].properties;
            wadShow(map, '<b>' + wadEsc(p.name) + '</b><div class="wad-sub">' + wadEsc(p.unit) + ' · ' + wadEsc(WAD_COUNTRY[p.country] || p.country) + '</div>', e.lngLat, []);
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
        var t = e.target.closest && e.target.closest('[data-wad]'), k = t && t.dataset.wad;
        if (k === 'x') wadClosed(map);
        else if (k === 'back') { e.preventDefault(); var s = document.getElementById('compare'); if (s) s.scrollIntoView({ behavior: 'smooth' }); }
        else if (k && WAD_EXPLORE[k]) wadToggle(map, k, t.checked);
    });
}
