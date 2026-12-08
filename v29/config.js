// Where does the Wadden Sea end? – Wadden Sea SES Portal
// Story configuration for the MapLibre storytelling template (opengeos/maplibre-gl-storymaps).
// Layers are defined in layers.js; each chapter lists the layers it shows (layers: [[id, opacity], ...]).

// Every project layer from layers.js. Each chapter sets all of them on entry (its own layers on, the rest off),
// so a layer shared by two chapters in a row never blinks out when the previous chapter exits.
var WADDEN_DARK = (typeof WADDEN_THEME !== 'undefined' && WADDEN_THEME === 'dark');
// Round 27: a chapter's text in the chosen language (i18n/<lang>.js), and the strings round 26 added (i18n.js).
function wadTr(o) { var t = typeof WAD_T !== 'undefined' && WAD_T && WAD_T.ch && WAD_T.ch[o.id]; if (!t) return o;
    var r = Object.assign({}, o, t), F = '<div class="wad-find">';
    if (t.html && o.html && t.html.indexOf(F) >= 0 && o.html.indexOf(F) >= 0) r.html = t.html.slice(0, t.html.indexOf(F)) + o.html.slice(o.html.indexOf(F));   // round 28: the find box as built here (DOM swap translates its words)
    return r;
}
if (typeof WAD_T !== 'undefined' && WAD_T) { WAD_T.ui = Object.assign({}, WAD_T.ui, WAD_UI26[WAD_LANG]); WAD_T.uiRe = (WAD_T.uiRe || []).concat(WAD_UIRE26[WAD_LANG]); }
var ALL_LAYERS = ['eq-raster', 'nm24-fill', 'nm12-fill', 'baptist-fill', 'wsr-fill', 'units-broader-fill', 'units-default-fill', 'units-narrow-fill',
    'coast10-fill', 'units-narrow-line', 'units-default-line', 'units-broader-line', 'nm24-line', 'nm12-line', 'baptist-line',
    'coast10-line', 'wsr-line', 'ses-broader', 'ses-default', 'ses-narrow', 'nlfoto', 'nlfoto-water', 'nlfoto-wad-flats', 'bld', 'slab-broad', 'slab-def', 'slab-nar',
    'flats-hi', 'people-3d',   // round 2: the tidal flats highlight and the people blocks
    'ses-broad-fill', 'ses-def-fill', 'ses-nar-fill',   // round 3: invisible fills, so a click in the explore chapter can ask which definitions a spot lies in
    // Round 4: a column on every area, one layer per chapter (sized at its own view), and the column in focus (layers.js)
    'wad-col-broad', 'wad-colf-broad', 'wad-col-broad-nh', 'wad-colf-broad-nh', 'wad-col-default', 'wad-colf-default', 'wad-col-narrow', 'wad-colf-narrow'];
// Photos from Wikimedia Commons (free licences; credits on each page and in the footer).
// Feedback 10: compressed copies (1600 px) in data/photos, so a visit doesn't load them from Wikimedia; `file` is the Commons page.
var CC_BY_SA = { '3.0': 'https://creativecommons.org/licenses/by-sa/3.0/', '4.0': 'https://creativecommons.org/licenses/by-sa/4.0/' };
var PHOTOS = {
    hero: { src: './data/photos/hero.jpg', file: '13-09-29-nordfriesisches-wattenmeer-RalfR-15.jpg', licence: '3.0', title: 'Neuwerk in the German Wadden Sea (title page)', author: 'Ralf Roletschek', credit: 'Neuwerk in the German Wadden Sea. Photo: Ralf Roletschek, CC BY-SA 3.0, Wikimedia Commons' },
    landscape: { src: './data/photos/landscape.jpg', file: 'Uniek_door_eb_en_vloed_steeds_wisselend_kweldergebied._Locatie,_Noarderleech_Provincie_Friesland_26.jpg', licence: '4.0', title: 'Salt marsh at Noarderleech, Fryslân (part 1)', author: 'Dominicus Johannes Bergsma', credit: 'Salt marsh at Noarderleech, Fryslân. Photo: Dominicus Johannes Bergsma, CC BY-SA 4.0, Wikimedia Commons' },
    lines: { src: './data/photos/lines.jpg', file: 'Dornumersiel_aerial-2.jpg', licence: '3.0', title: 'Dornumersiel, East Frisia (part 2)', author: 'El Grafo, retouched by Saibo', credit: 'Dornumersiel, East Frisia: dike, harbour and polders. Photo: El Grafo, retouched by Saibo, CC BY-SA 3.0, Wikimedia Commons' },
    people: { src: './data/photos/people.jpg', file: 'Harlingen._Zicht_op_de_Noorderhaven._12-07-2021._(actm.)_01.jpg', licence: '4.0', title: 'The Noorderhaven in Harlingen (part 3)', author: 'Agnes Monkelbaan', credit: 'The Noorderhaven in Harlingen. Photo: Agnes Monkelbaan, CC BY-SA 4.0, Wikimedia Commons' }
};
// A part page between the parts (Michael 4), no map layers. Round 7 (§1): the step holds only the words ("Part 2 of 3", the
// title, the lead), at its top; the photo (`photo`: its key in PHOTOS) is a fixed backdrop behind the story text that fades in
// while they rise (layers.js, wadBackdrop).
function photoPage(o) {
    o = wadTr(o);
    return {
        id: o.id, alignment: 'full', hidden: false, title: '', image: '', photo: o.photo,
        description: '<div class="wad-photo-text"><span class="wad-part">' + o.part + '</span><h2>' + o.title + '</h2><p>' + o.lead + '</p></div>',
        // The map glides to the next view, now hidden under the photo, so the next part opens on its own view.
        location: Object.assign({}, o.location, { bearing: (o.location.bearing || 0) - 25, zoom: o.location.zoom - 0.35,
            duration: 6000, curve: 1.5, easing: WAD_SOFT }),
        mapAnimation: 'flyTo', rotateAnimation: false, callback: 'legend_none',
        onChapterEnter: ALL_LAYERS.map(function (id) { return { layer: id, opacity: 0, duration: 1800 }; }), onChapterExit: []
    };
}
// Round 26: one small source line under each chapter (like ArcGIS StoryMaps' media credits); the full list is at the end.
var WAD_SRC = {
    height: 'Wadden Sea Region by height: project data',
    quality: 'GLOBIO (land), WISE / EEA (water), OSPAR (sea)',
    units: 'GISCO / Eurostat (LAU 2024, NUTS), CBS',
    sea: 'Marine Regions (12 and 24 nautical miles)',
    broad: 'GISCO / Eurostat (NUTS), Marine Regions',
    'broad-nh': 'GISCO / Eurostat (NUTS)',
    'default': 'GISCO / Eurostat (NUTS 3), Marine Regions',
    narrow: 'GISCO / Eurostat (LAU 2024, coastal typology), Baptist et al. (2019)',
    flats: 'Baptist et al. (2019), Mendeley Data',
    people: 'Eurostat / GISCO population, LAU 2024',
    harlingen: 'Aerial photo: Beeldmateriaal Nederland / PDOK; buildings: OpenStreetMap',
    compare: 'The three definitions above; table as CSV at the end',
    explore: 'Place search: Nominatim, OpenStreetMap'
};
if (typeof WAD_T !== 'undefined' && WAD_T && WAD_SRC_T[WAD_LANG]) WAD_SRC = WAD_SRC_T[WAD_LANG];   // round 27
// A soft start and a soft end (sine), gentler than MapLibre's default curve.
function WAD_SOFT(t) { return 0.5 - Math.cos(Math.PI * t) / 2; }
function chapter(o) {
    o = wadTr(o);
    var on = {}; o.layers.forEach(function (l) {
        // Feedback 14: in the dark version the cream land units glare; cap their fill at 0.55.
        on[l[0]] = (WADDEN_DARK && /^units-.*-fill$/.test(l[0])) ? Math.min(l[1], 0.55) : l[1];
    });
    // Feedback 6: the chapter label sits above the title, in an accent colour.
    var accent = (WADDEN_DARK && o.tagColor === '#0072B2') ? '#56B4E9' : o.tagColor;   // the default blue is too dark on the dark map
    var tag = '<span class="wad-tag"' + (accent ? ' style="color:' + accent + '"' : '') + '>' + o.tag + '</span>';
    if (accent) o.html = o.html.replace('<div class="wad-stats">', '<div class="wad-stats" style="--accent:' + accent + '">');
    return {
        id: o.id, alignment: 'left', hidden: false, title: '', image: '', description: tag + '<h3>' + o.title + '</h3>' + o.html +
            (WAD_SRC[o.id] ? '<span class="wad-src"><span class="wad-src-h">Source</span> ' + WAD_SRC[o.id] + '</span>' : ''),
        // Motion (Dec 2026): a soft start and end; wadMove (layers.js) sets the length from how far the map moves,
        // 2.5 s for a small change up to 4.5 s for a long flight.
        location: Object.assign({ curve: 1.5, easing: WAD_SOFT }, o.location), mapAnimation: 'flyTo', rotateAnimation: false,
        drift: o.drift === undefined ? 12 : o.drift, driftMs: o.driftMs || 30000,
        badge: o.badge, marquee: o.marquee,   // round 2: the definition badge (layers.js) and a longer scroll for the big views
        callback: 'legend_' + o.legend,
        onChapterEnter: ALL_LAYERS.map(function (id) { return { layer: id, opacity: on[id] || 0, duration: 1200 }; }),
        onChapterExit: []
    };
}
// The credits at the end: groups of [content, attribution] rows.
function credits(groups) {
    // Round 27: the footer in the chosen language: the labels from WAD_T.ui, the rows as fragments (WAD_FOOT_T), the photos from WAD_T.footerGroups.
    if (typeof WAD_T !== 'undefined' && WAD_T) {
        var li = { nl: 1, de: 2, da: 3 }[WAD_LANG], ui = function (s) { return WAD_T.ui[s] !== undefined ? WAD_T.ui[s] : s; };
        var photos = WAD_T.footerGroups ? WAD_T.footerGroups(PHOTOS, CC_BY_SA)[1][1] : null;
        groups = groups.map(function (g) {
            if (g[0] === 'Photos' && photos) return [ui('Photos'), photos];
            return [ui(g[0]), g[1].map(function (r) {
                var h = r[1].replace('<i>Where does the Wadden Sea end?</i>', '<i>' + WAD_T.head.title + '</i>');
                WAD_FOOT_T.forEach(function (f) { h = h.split(f[0]).join(f[li]); });
                return [ui(r[0]), h];
            })];
        });
    }
    // Folded by default, so the end of the story stays quiet; one click opens the list.
    // Round 26: open, and called "Sources and data" (the review of 8 Dec 2026: a folded list at the very end was easy to miss).
    return '<details class="wad-credits" open><summary class="wad-credits-h">Sources and data</summary>' + groups.map(function (g) {
        return '<span class="wad-credits-g">' + g[0] + '</span>' + g[1].map(function (r) {
            return '<span class="wad-credits-r"><span class="wad-credits-c">' + r[0] + '</span><span class="wad-credits-a">' + r[1] + '</span></span>';
        }).join('');
    }).join('') + '</details>' +
        // Round 26: every area in one table (an alternative to tapping the map; layers.js fills it when opened).
        '<details id="wad-areas" class="wad-credits"><summary class="wad-credits-h">All areas in a table</summary>' +
        '<input id="wad-areas-q" class="wad-areas-q" type="search" placeholder="Filter by name or country" aria-label="Filter the areas">' +
        '<div class="wad-areas-t"></div></details>';
}
// Every view is tilted and turned (Dec 2026): flat, north-up maps made the story feel like a slide show.
var OVERVIEW = { center: [7.1, 53.72], zoom: 6.35, pitch: 45, bearing: -12 };
var CAM = {
    height: { center: [7.2, 53.72], zoom: 6.65, pitch: 52, bearing: 12 },
    quality: { center: [7.2, 53.8], zoom: 6.55, pitch: 38, bearing: -6 },
    units: { center: [6.4, 53.18], zoom: 7.95, pitch: 56, bearing: -22 },
    sea: { center: [7.0, 53.95], zoom: 6.45, pitch: 50, bearing: 18 },
    broad: { center: [7.1, 53.6], zoom: 6.3, pitch: 46, bearing: -14 },
    broadNh: { center: [5.1, 52.72], zoom: 8.05, pitch: 58, bearing: 28 },
    def: { center: [7.1, 53.75], zoom: 6.5, pitch: 48, bearing: -8 },
    narrow: { center: [7.0, 53.38], zoom: 7.85, pitch: 58, bearing: 32 },
    flats: { center: [5.56, 53.36], zoom: 10, pitch: 65, bearing: 12 },
    people: { center: [8.4, 53.66], zoom: 7.15, pitch: 55, bearing: 6 },
    harlingen: { center: [5.4155, 53.1745], zoom: 15.3, pitch: 62, bearing: -35, duration: 7000 },
    compare: { center: [7.2, 53.2], zoom: 6.6, pitch: 58, bearing: -25, duration: 6000 },
    explore: { center: [7.1, 53.62], zoom: 6.4, pitch: 40, bearing: 0 }   // round 3: the whole coast, north up, a light tilt so the blocks keep their height
};
var config = {
    // Round 26: OpenFreeMap (OpenStreetMap data, no key). Its credit may fold into the (i) after a few seconds (OSM's guideline).
    style: WADDEN_DARK ? 'https://tiles.openfreemap.org/styles/dark' : 'https://tiles.openfreemap.org/styles/positron',
    showMarkers: false,
    markerColor: '#0072B2',
    inset: false,   // set to true for a small overview map (top-right); it covers part of the title
    insetStyle: 'https://tiles.openfreemap.org/styles/positron',
    insetPosition: 'top-right',
    insetZoom: 3,
    insetOptions: { markerColor: '#D55E00' },
    theme: WADDEN_DARK ? 'dark' : 'light',
    heroImage: PHOTOS.hero.src,
    heroCredit: PHOTOS.hero.credit,
    use3dTerrain: false,
    auto: false,
    title: 'Where does the Wadden Sea end?',
    subtitle: 'Three ways to draw the boundary of the Wadden Sea as a social-ecological system',
    byline: 'Monzer H. Sarker and Frans J. Sijtsma\nFaculty of Spatial Sciences, University of Groningen, The Netherlands\nWadden Sea SES Portal · November 2026 · Draft',
    // A credits section like ArcGIS StoryMaps' credits block: content on the left, attribution on the right (stacked on phones).
    footer: credits([
        ['Data', [
            ['Administrative units', "GISCO / Eurostat (<a href=\"https://ec.europa.eu/eurostat/web/gisco/geodata/statistical-units/local-administrative-units\" target=\"_blank\" rel=\"noopener\">LAU 2024</a>, <a href=\"https://ec.europa.eu/eurostat/web/gisco/geodata/statistical-units/territorial-units-statistics\" target=\"_blank\" rel=\"noopener\">NUTS</a>) and <a href=\"https://www.cbs.nl/\" target=\"_blank\" rel=\"noopener\">Statistics Netherlands (CBS)</a>; © EuroGeographics for the administrative boundaries"],
            ['Population', "<a href=\"https://ec.europa.eu/eurostat/web/gisco/geodata/statistical-units/local-administrative-units\" target=\"_blank\" rel=\"noopener\">Eurostat / GISCO, LAU 2024</a>, accessed 7 Dec 2026"],
            ['Coastal municipalities', 'After the <a href="https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Territorial_typologies_manual_-_coastal_areas" target="_blank">Eurostat coastal typology</a>'],
            ['Maritime zones', "<a href=\"https://www.marineregions.org/\" target=\"_blank\" rel=\"noopener\">Marine Regions</a>: territorial seas (12 nautical miles) and contiguous zones (24)"],
            ['Wadden Sea area', "Baptist et al. (2019), <a href=\"https://data.mendeley.com/\" target=\"_blank\" rel=\"noopener\">Mendeley Data</a>"],
            ['Wadden Sea Region by height', 'Project data of the Wadden Sea SES Portal (University of Groningen): land and sea between 10 m below and 5 m above sea level'],
            ['Ecological quality', "<a href=\"https://www.globio.info/\" target=\"_blank\" rel=\"noopener\">GLOBIO</a> (MSA, land); Water Framework Directive (<a href=\"https://water.europa.eu/freshwater\" target=\"_blank\" rel=\"noopener\">WISE</a>, EEA; coastal and transitional water); <a href=\"https://www.ospar.org/\" target=\"_blank\" rel=\"noopener\">OSPAR</a> (sea)"],
            ['Areas', 'Measured in ETRS89 / UTM zone 32N']
        ]],
        ['Photos', [PHOTOS.hero, PHOTOS.landscape, PHOTOS.lines, PHOTOS.people].map(function (p) {
            return ['<a href="https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(p.file) + '" target="_blank">' + p.title + '</a>',
                p.author + ', <a href="' + CC_BY_SA[p.licence] + '" target="_blank">CC BY-SA ' + p.licence + '</a>, Wikimedia Commons'];
        })],
        ['Map', [
            ['Base map', "<a href=\"https://openfreemap.org/\" target=\"_blank\" rel=\"noopener\">OpenFreeMap</a> <a href=\"https://www.openmaptiles.org/\" target=\"_blank\" rel=\"noopener\">© OpenMapTiles</a>, data <a href=\"https://www.openstreetmap.org/copyright\" target=\"_blank\" rel=\"noopener\">© OpenStreetMap contributors</a>"],
            ['Aerial photo (Harlingen)', '<a href="https://www.beeldmateriaal.nl/" target="_blank">Beeldmateriaal Nederland</a> via PDOK, CC BY 4.0'],
            ['Place search (Explore)', "<a href=\"https://nominatim.org/\" target=\"_blank\" rel=\"noopener\">Nominatim</a>, © OpenStreetMap contributors"],
            ['Story template', '<a href="https://github.com/opengeos/maplibre-gl-storymaps" target="_blank">MapLibre storytelling template</a> (opengeos, MIT)']
        ]],
        // Round 26: the data behind the story, to download (the boundaries are derived from GISCO: © EuroGeographics).
        ['Download the data', [
            ['The three definitions (outlines)', '<a href="./data/ses_broader.geojson" download>broad</a> · <a href="./data/ses_default.geojson" download>default</a> · <a href="./data/ses_narrow.geojson" download>narrow</a> (GeoJSON)'],
            ['Their areas (units)', '<a href="./data/units_broader.geojson" download>broad</a> · <a href="./data/units_default.geojson" download>default</a> · <a href="./data/units_narrow_pop.geojson" download>narrow, with people</a> (GeoJSON)'],
            ['The comparison table', '<a href="./data/ses_compare.csv" download>ses_compare.csv</a>'],
            ['Licence', 'Boundaries © EuroGeographics (GISCO terms); the rest as its source above']
        ]],
        ['Further reading', [
            ['Wadden Sea Quality Status Report', "<a href=\"https://qsr.waddensea-worldheritage.org/\" target=\"_blank\" rel=\"noopener\">qsr.waddensea-worldheritage.org</a> (Common Wadden Sea Secretariat)"]
        ]],
        ['How to cite', [
            ['This story map', 'Sarker, M.H. and Sijtsma, F.J. (2026). <i>Where does the Wadden Sea end?</i> Story map, Wadden Sea SES Portal, University of Groningen. Draft, version 29 (8 Dec 2026). https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/']
        ]]
    ]),
    chapters: [
        chapter({
            id: 'why', legend: 'why', location: OVERVIEW,
            layers: [['wsr-fill', 0.3], ['wsr-line', 0.8]],
            title: 'A sea shaped by people',
            tag: '1 · The question',
            html: 'The Wadden Sea is more than tidal flats and salt marshes. Farmers, fishers, ports, tourism and nature management on the islands and the mainland all depend on it and change it. Together they form a social-ecological system (SES): nature and people that shape each other.<br><br>' +
                'To study that system, we need a line on the map. Nature does not stop at a municipal border, but statistics on people, jobs and land use are collected for administrative areas. The SES portal therefore uses three definitions, from broad to narrow, each built from official administrative units.'
        }),
        photoPage({ id: 'part-landscape', photo: 'landscape', part: 'Part 1 of 3', title: 'A landscape made by the sea',
            lead: 'Tidal flats, salt marshes and low polders: where the sea has shaped the land for thousands of years.',
            location: CAM.height }),
        chapter({
            id: 'height', legend: 'height', location: CAM.height,
            layers: [['wsr-fill', 0.4], ['wsr-line', 1]],
            title: 'The Wadden Sea Region by height',
            tag: '2 · The reference',
            html: 'Our starting point is the Wadden Sea Region defined by height: all land and sea between 10 metres below and 5 metres above sea level along the coast. It covers <b>36,753 km²</b>, with the tidal flats, the islands, the salt marshes, the low-lying coastal polders and the shallow sea in front of the islands.<br><br>' +
                'This is the <b>physical-geographical core</b> of the Wadden Sea: on land it takes in the low-lying areas where the sea or the coast used to be, shaped by the sea over a long history. The line follows the landscape, not administration. It is the reference that the three SES definitions are compared with.'
        }),
        chapter({
            id: 'quality', legend: 'quality', location: CAM.quality, drift: 8,
            layers: [['eq-raster', 0.95], ['wsr-line', 1]],
            title: 'Ecological quality of the region',
            tag: '2 · The reference',
            html: 'Inside the Wadden Sea Region we mapped <b>ecological quality</b> for every 100 m cell, from 0 (degraded) to 1 (intact, as nature without human pressure). There is no single source for land, water and sea, so each domain uses its own:' +
                '<table><tr><th>Domain</th><th>Source</th><th>Mean</th></tr>' +
                '<tr><td>Land</td><td>GLOBIO mean species abundance (MSA)</td><td>0.27</td></tr>' +
                '<tr><td>Water</td><td>WFD ecological status</td><td>0.69</td></tr>' +
                '<tr><td>Sea</td><td>OSPAR assessments</td><td>0.56</td></tr></table>' +
                'Quality is low on the farmland of the mainland and high on the islands, the salt marshes and in the Wadden Sea itself. This map is one of the three ingredients of the Nature Points of the region.'
        }),
        photoPage({ id: 'part-lines', photo: 'lines', part: 'Part 2 of 3', title: 'Lines on land and at sea',
            lead: 'Dikes, harbours and municipal borders: the building blocks people use to draw the Wadden Sea on a map.',
            location: CAM.units }),
        chapter({
            id: 'units', legend: 'units', location: CAM.units, drift: 16,
            layers: [['units-default-fill', 0.55], ['units-default-line', 1], ['units-narrow-line', 0.8], ['wsr-line', 0.6]],
            title: 'Administrative units on land',
            tag: '3 · Building blocks',
            html: 'To link the boundary to statistics, the land part is built from the units of the European statistical system (Eurostat). Each country uses its own names:' +
                '<table><tr><th>Level</th><th>Netherlands</th><th>Germany</th><th>Denmark</th></tr>' +
                '<tr><td>LAU</td><td>Municipalities (Gemeenten)</td><td>Municipalities (Gemeinden)</td><td>Municipalities (Kommuner)</td></tr>' +
                '<tr><td>NUTS 3</td><td>COROP regions</td><td>Kreise</td><td>Landsdele</td></tr>' +
                '<tr><td>NUTS 2</td><td>Provinces</td><td>Regierungsbezirke</td><td>Regioner</td></tr></table>' +
                'The map shows the larger units of the default definition (thick lines) and the municipalities inside them (thin lines). In all three definitions, Denmark is represented by the same four municipalities: <a class="wad-act" data-fly="8.60,55.30,8.3" data-set="default" data-unit="Tønder|Esbjerg|Fanø|Varde">Tønder, Esbjerg, Fanø and Varde</a>.'
        }),
        chapter({
            id: 'sea', legend: 'sea', location: CAM.sea,
            layers: [['nm24-fill', 0.18], ['nm12-fill', 0.2], ['nm24-line', 1], ['nm12-line', 1]],
            title: 'Maritime zones at sea',
            tag: '4 · Building blocks',
            html: 'At sea there are no municipalities, so the definitions use maritime zones from Marine Regions instead: the territorial sea up to <b><a class="wad-act" data-flash="nm12-line" data-dim="nm24-line nm24-fill">12 nautical miles</a></b> (22 km) from the coast, and the contiguous zone up to <b><a class="wad-act" data-flash="nm24-line" data-dim="nm12-line nm12-fill">24 nautical miles</a></b> (44 km).<br><br>' +
                'The narrow definition uses a third, ecological line at sea: the Wadden Sea itself, which comes later in the story.'
        }),
        photoPage({ id: 'part-people', photo: 'people', part: 'Part 3 of 3', title: 'Three ways to draw the line',
            lead: 'From the regional economy to the coastal communities: three definitions of the Wadden Sea as a social-ecological system.',
            location: CAM.broad }),
        chapter({
            id: 'broad', legend: 'broad', location: CAM.broad, badge: 'broad',
            layers: [['units-broader-fill', 0.85], ['units-broader-line', 1], ['nm24-fill', 0.3], ['nm12-fill', 0.15], ['ses-broader', 1], ['wad-col-broad', 1], ['wad-colf-broad', 1]],
            title: 'Broad: the regional scale',
            tag: 'Definition 1 of 3', tagColor: '#CC79A7',
            html: '<b>Land:</b> 4 Dutch provinces (Groningen, Fryslân, Noord-Holland, Flevoland), 18 German Kreise and 4 Danish municipalities. <b>Sea:</b> up to 24 nautical miles.<br><br>' +
                'The broad definition takes in the regional economies around the Wadden Sea, including <a class="wad-act" data-fly="6.57,53.22,9.6">Groningen</a>, <a class="wad-act" data-fly="8.80,53.08,9.4">Bremen</a>, <a class="wad-act" data-fly="9.99,53.55,9.4">Hamburg</a> and, through the province of Noord-Holland, <a class="wad-act" data-fly="4.90,52.37,9.6">Amsterdam</a>. Tap a region to zoom in and see its figures.' +
                '<div class="wad-stats"><div><b>65,304</b>km² in total</div><div><b>29,010</b>km² land</div><div><b>36,294</b>km² sea</div></div>'
        }),
        chapter({
            // Feedback 7: a close-up, so the map moves within a definition.
            id: 'broad-nh', legend: 'broad', location: CAM.broadNh, drift: 20, badge: 'broad',
            layers: [['units-broader-fill', 0.85], ['units-broader-line', 1], ['nm24-fill', 0.3], ['nm12-fill', 0.15], ['ses-broader', 1], ['wad-col-broad-nh', 1], ['wad-colf-broad-nh', 1]],
            tag: 'Broad · Close-up', tagColor: '#CC79A7',
            title: 'Down to Amsterdam',
            html: 'Because the broad definition takes whole provinces, it reaches far beyond the coast: all of Noord-Holland and Flevoland are in, down to Amsterdam.'
        }),
        chapter({
            id: 'default', legend: 'default', location: CAM.def, badge: 'def',
            layers: [['units-default-fill', 0.85], ['units-default-line', 1], ['nm12-fill', 0.28], ['ses-default', 1], ['ses-broader', 0.35], ['wad-col-default', 1], ['wad-colf-default', 1]],
            title: 'Default: one statistical level',
            tag: 'Definition 2 of 3', tagColor: '#0072B2',
            html: '<b>Land:</b> 6 Dutch COROP regions (<a class="wad-act" data-fly="4.85,52.85,8.9">Kop van Noord-Holland</a>, Noord-Friesland, Zuidwest-Friesland, Oost-Groningen, Delfzijl en omgeving, Overig Groningen), the same 18 German Kreise and 4 Danish municipalities. <b>Sea:</b> up to 12 nautical miles.<br><br>' +
                'COROP regions and Kreise are both NUTS 3 regions, so the Dutch and German parts are built at the same statistical level.' +
                '<div class="wad-stats"><div><b>47,667</b>km² in total</div><div><b>24,875</b>km² land</div><div><b>22,792</b>km² sea</div></div>'
        }),
        chapter({
            id: 'narrow', legend: 'narrow', location: CAM.narrow, drift: 18, badge: 'narrow',   // Feedback 7: closer, where Dutch and German municipalities meet
            layers: [['units-narrow-fill', 0.85], ['units-narrow-line', 0.9], ['baptist-fill', 0.35], ['baptist-line', 0.9], ['coast10-fill', 0.18], ['coast10-line', 0.8], ['ses-narrow', 1], ['ses-default', 0.35], ['wad-col-narrow', 1], ['wad-colf-narrow', 1]],
            title: 'Narrow: the coastal communities',
            tag: 'Definition 3 of 3', tagColor: '#D55E00',
            html: '<b>Land:</b> only coastal municipalities, following the Eurostat coastal typology: a municipality is coastal if it borders the coastline or has at least half of its area within 10 km of it. That gives 15 Dutch, 310 German and 4 Danish municipalities; German municipalities are much smaller than Dutch ones. <b>Sea:</b> <a class="wad-act" data-flash="baptist-line" data-dim="coast10-line">the Wadden Sea itself</a>, as mapped by Baptist et al. (2019).<br><br>' +
                'The narrow definition covers the communities in direct contact with the Wadden Sea. Tap a municipality to zoom in and see its figures.' +
                '<div class="wad-stats"><div><b>23,614</b>km² in total</div><div><b>15,712</b>km² land</div><div><b>7,902</b>km² sea</div></div>'
        }),
        chapter({
            // Round 2 (point 10): down to the tidal flats, the narrow definition's sea.
            id: 'flats', legend: 'flats', location: CAM.flats, drift: 10, driftMs: 40000, badge: 'narrow', marquee: true,
            layers: [['flats-hi', 0.9], ['baptist-fill', 0.12], ['baptist-line', 1]],
            tag: 'Narrow · At sea', tagColor: '#D55E00',
            title: 'The Wadden Sea itself',
            html: 'At sea the narrow definition takes neither 12 nor 24 nautical miles, only the Wadden Sea itself (<b>7,902 km²</b>): the tidal flats, gullies and salt marshes between the islands and the mainland, here between Terschelling and Ameland.<br><br>' +
                'At low tide most of the flats fall dry. Worms, shellfish, fish, birds and seals all depend on them: they are the ecological core of the whole system.'
        }),
        chapter({
            // Round 2 (point 12): the narrow municipalities raised by how many people live there (tools/join-pop.mjs).
            id: 'people', legend: 'people', location: CAM.people, drift: 14, driftMs: 40000, badge: 'narrow', marquee: true,
            layers: [['people-3d', 0.92]],
            tag: 'Narrow · People', tagColor: '#D55E00',
            title: 'Where the people live',
            html: 'Each municipality rises by how many people live there per km². The densest is <a class="wad-act" data-fly="9.99,53.55,9.6" data-unit="Hamburg, Freie und Hansestadt">Hamburg</a>, with 2,572, and the Elbe towns of <a class="wad-act" data-fly="9.65,53.754,10.4" data-unit="Elmshorn, Stadt">Elmshorn</a> and <a class="wad-act" data-fly="9.80,53.66,10.4" data-unit="Pinneberg, Stadt">Pinneberg</a> have over 2,000. Most coastal municipalities are rural; the emptiest is <a class="wad-act" data-fly="9.24,53.91,11" data-unit="Büttel">Büttel</a> on the Elbe, 29 people at 3 per km². On <a class="wad-act" data-fly="6.89,53.64,11" data-unit="Nordseeinsel Memmert, gemfr. Gebiet">Memmert</a> and <a class="wad-act" data-fly="6.80,53.62,11" data-unit="Insel Lütje Hörn, gemfr. Gebiet">Lütje Hörn</a> nobody lives.<br><br>' +
                'The blocks stop at 500 per km², so the coast still shows next to Hamburg, which alone holds nearly half of the people.' +
                '<div class="wad-stats"><div><b>4.1</b>million people</div><div><b>1.9</b>million in Hamburg</div><div><b>2.2</b>million in the other 328</div></div>'
        }),
        chapter({
            // Motion and 3D (Dec 2026): one landing, like US Solar's marquee chapters. A dive from the region to
            // one coastal town, with the aerial photo and the buildings in 3D, then a slow orbit.
            id: 'harlingen', legend: 'harlingen', location: CAM.harlingen, drift: 50, driftMs: 45000, badge: 'narrow', marquee: true,
            layers: [['nlfoto', 1], ['nlfoto-water', 1], ['nlfoto-wad-flats', 1], ['bld', 0.85]],
            tag: 'Narrow · Close-up', tagColor: '#D55E00',
            title: 'Harlingen: inside all three',
            html: 'A port town on the Wadden Sea, with the ferries to <a class="wad-act" data-fly="5.15,53.32,9.4" data-set="narrow" data-unit="Vlieland|Terschelling">Vlieland and Terschelling</a>. As a coastal municipality it is part of the narrow definition, and so also of the default one (Noord-Friesland) and the broad one (Fryslân).<br><br>' +
                'The communities that live directly with the Wadden Sea are the core that every definition shares.'
        }),
        chapter({
            id: 'compare', legend: 'compare', location: CAM.compare, drift: 24, driftMs: 36000, badge: 'all', marquee: true,
            // The signature view (Dec 2026): the three definitions stacked as plates, broad at the bottom, narrow on top.
            layers: [['slab-broad', 0.8], ['slab-def', 0.8], ['slab-nar', 0.85]],
            title: 'From broad to narrow',
            tag: '5 · Stacked',
            html: 'On the map the three are stacked: broad on the ground, default above it, narrow on top. From broad to narrow, the SES shrinks from 65,304 to 23,614 km². Most of the difference lies at sea, from 24 nautical miles to the Wadden Sea itself, and in the Dutch hinterland, from provinces to coastal municipalities.' +
                // Round 18: the three totals as bars that shrink (layers.js counts the numbers up when the chapter comes in).
                '<div class="wad-shrink"><div style="--c:#CC79A7;--w:100%"><span>Broad</span><i></i><em>65,304</em></div>' +
                '<div style="--c:' + (WADDEN_DARK ? '#56B4E9' : '#0072B2') + ';--w:73%"><span>Default</span><i></i><em>47,667</em></div>' +
                '<div style="--c:#D55E00;--w:36.2%"><span>Narrow</span><i></i><em>23,614</em></div></div>' +
                '<table><tr><th>Definition</th><th>Land units (NL / DE / DK)</th><th>Sea</th><th>km²</th></tr>' +
                '<tr><td style="color:#CC79A7"><b>Broad</b></td><td>Provinces / Kreise / Municipalities</td><td>24 NM</td><td>65,304</td></tr>' +
                '<tr><td style="color:#0072B2"><b>Default</b></td><td>COROP regions / Kreise / Municipalities</td><td>12 NM</td><td>47,667</td></tr>' +
                '<tr><td style="color:#D55E00"><b>Narrow</b></td><td>Coastal municipalities in all three</td><td>Wadden Sea</td><td>23,614</td></tr></table>' +
                'Which line to use depends on the question: the broad one for the regional economy and governance, the default one for most comparisons, the narrow one for communities that live directly on the Wadden Sea.'
        }),
        chapter({
            // Round 3: the map unlocks here (wadMove in layers.js); the legend switches the layers on and off.
            id: 'explore', legend: 'explore', location: CAM.explore, drift: 0, badge: 'all',
            layers: [['ses-broader', 1], ['ses-default', 1], ['ses-narrow', 1], ['people-3d', 0.92]],
            title: 'Explore the map yourself',
            tag: '6 · Your turn',
            html: 'Drag to move the map; hold Ctrl (⌘ on a Mac) and scroll to zoom. Click a block for the people who live there, or any other spot to see which definitions it lies in. The legend switches the layers on and off.<br><br>' +
                'On a phone, move the map with two fingers.' +
                // Round 18: find your town (layers.js, wadFindInit) and the tour along the coast.
                '<div class="wad-find"><label class="wad-find-h" for="wad-find-q">Find your town</label><div class="wad-find-row">' +
                '<input id="wad-find-q" class="wad-find-q" type="search" autocomplete="off" enterkeyhint="search" placeholder="e.g. Husum, Den Helder, Esbjerg">' +
                '<ul class="wad-find-list" role="listbox"></ul></div>' +
                // Round 28: the tour and the table as two tiles under the search field (a button glued under the field looked odd).
                '<div class="wad-find-acts"><button type="button" class="wad-tour-go wad-tile"><b>Take the tour</b><small>Along the coast in 10 stops</small></button>' +
                '<button type="button" class="wad-areas-link wad-tile"><b>All areas in a table</b><small>Sort and filter every area</small></button></div></div>'
        })
    ]
};
// Round 27: the chosen language's title page (i18n.js, i18n/<lang>.js).
if (typeof WAD_T !== 'undefined' && WAD_T) { config.title = WAD_T.head.title; config.subtitle = WAD_T.head.subtitle; config.byline = WAD_T.head.byline; }
