# Counting Nature: Nature Points for the Wadden Sea (MapLibre StoryMap)

Monzer H. Sarker and Frans J. Sijtsma, Faculty of Spatial Sciences, University of Groningen, The Netherlands.
Wadden Sea SES Portal, draft of November 2026.

Scroll-driven story of the Nature Points calculation (NP = Area x Quality x Threat weight) in 8 chapters,
with a separate slider page (`compare.html`) that compares the habitat map and the Nature Points map.

## How it is built
This folder is a copy of the free MapLibre storytelling template by opengeos
(https://github.com/opengeos/maplibre-gl-storymaps, MIT licence; its original README is in TEMPLATE_README.md).
No Mapbox, no API keys. Basemap: CARTO Positron (free; © OpenStreetMap contributors © CARTO).

| File | What it does |
| --- | --- |
| `config.js` | Title, authors, basemap and the chapters (text, map view, which layers are on) |
| `layers.js` | Adds the project layers to the map, the legend per chapter, and keeps the map clear of the text panel |
| `index.html` | The template page. Three small edits: loads `layers.js`, calls `addWaddenLayers(map)` on load, adds a legend box; Scrollama pinned to 3.2.0 |
| `data/` | The project layers |
| `helper.html` | Template tool to find a map view: open it, move the map, copy the `location` into a chapter |

## Run it locally
In this folder run `python -m http.server 8000` and open http://localhost:8000
(double-clicking index.html does not work: the browser then blocks the map data).

## Publish on GitHub Pages
1. Create a public repository and upload all files and folders of this folder (keep `data/`).
2. Settings > Pages > Build and deployment: choose "GitHub Actions" (the template's workflow in `.github/workflows` deploys it),
   or "Deploy from a branch" with branch `main` and folder `/ (root)`.
3. After a minute the story is at https://<user>.github.io/<repository>/

## Change the story
- Text, views and layers per chapter: `config.js` (each chapter has `layers: [[layer id, opacity], ...]`).
- Colours and legends: `layers.js`.
- Small overview map: set `inset: true` in `config.js`.

## Data (`data/`)
habitat.png, quality.png, threat.png (100 m grid) and np.png (Nature Points per 1 km cell): the project rasters reprojected to
Web Mercator (EPSG:3857) and coloured as on the maps; transparent outside the region. They are placed on the map by the four
corners in `layers.js` (also in `corners.json`). wsr_boundary.geojson: the Wadden Sea Region boundary.
Source rasters: the Nature Points project of 17 November 2026 (ETRS89 / UTM zone 32N).

## Slider page
`compare.html` uses the free maplibre-gl-compare plugin (0.5.0): two synchronised maps with a swipe line; readers can zoom and pan.

## This copy (ontwikkelfabriek)
A fork of [monzerses/Wadden-SES-StoryMap](https://github.com/monzerses/Wadden-SES-StoryMap) with the design feedback of 4 Dec 2026 applied
(each change is marked `Feedback <n>` in `config.js` and `layers.js`). Live: https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/ (light)
and `dark.html` (dark). Round 2 (`docs/round2-plan.md`, in its own folder so round 1 stays as it was):
https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v2/ (light) and `v2/dark.html` (dark).
Round 3, click on the map and a last "Explore the map yourself" chapter (`docs/round3-plan.md`, v2 frozen):
https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v3/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v3/dark.html (dark).
Round 4, one info card, a column on every area, swipe along the coast (`docs/round4-plan.md`, v2 and v3 frozen):
https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v4/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v4/dark.html (dark).
The v3 | v4 slider (drag the handle; both sides scroll together): https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v4/compare.html (light)
and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v4/compare-dark.html (dark). It runs two maps at once, so it may be slow on older phones.
Round 5, room for the map on phones: a tapped area opens a card at the bottom (open by default; fold it to a strip, and the next card keeps that choice) and the story steps aside; a folded legend (`docs/round5-plan.md`, v2, v3 and v4 frozen):
https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v5/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v5/dark.html (dark).
The v4 | v5 slider: https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v5/compare.html (light)
and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v5/compare-dark.html (dark).
Round 6, one small map credit line that always stays ("© OpenStreetMap contributors © CARTO"; the other sources behind the (i)), v2-v5 frozen:
https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v6/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v6/dark.html (dark).
The v5 | v6 slider: https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v6/compare.html (light)
and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v6/compare-dark.html (dark).
Round 7: the part pages announce themselves ("Part 2 of 3" and the title arrive first, the photo fades in behind them and out again), a tap on an area zooms into it, the picked area shows on the ground in its own colour, and on laptops the card sits in a fixed corner the number never covers (`docs/round7-plan.md`, v2-v6 frozen):
https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v7/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v7/dark.html (dark).
The v6 | v7 slider: https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v7/compare.html (light)
and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v7/compare-dark.html (dark).
Round 8: from the Harlingen close-up to the stacked plates the map now fades out and back in at the new view instead of a long flight that showed grey ground while the base map loaded; the narrow chapter's follow-up tags read "Narrow · At sea" and so on instead of repeating "Definition 3 of 3".
https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v8/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v8/dark.html (dark).
The v7 | v8 slider: https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v8/compare.html (light)
and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v8/compare-dark.html (dark).
Round 9: every chapter change of more than 4 zoom levels is now the same quick fade cut, also when scrolling back up (the plates back to Harlingen, Harlingen back to the people blocks); only the dive forward into a close-up stays a flight.
https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v9/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v9/dark.html (dark).
The v8 | v9 slider: https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v9/compare.html (light)
and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v9/compare-dark.html (dark).
Round 10: getting around, like ArcGIS StoryMaps' navigation: once the title page has scrolled away a slim bar shows the parts (Introduction, 1 Landscape, 2 Lines, 3 Three definitions, Explore) with the current one marked, a progress line and a Share button (on phones one "Part ▾" button with the same list); the title page lists the parts as buttons; every chapter has its own link (#broad, #harlingen…) that the address bar follows while reading. WAD_NAV = false in v10/layers.js switches it off.
https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v10/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v10/dark.html (dark).
The v9 | v10 slider: https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v10/compare.html (light)
and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v10/compare-dark.html (dark).
Round 11: the navigation looks better (on phones a card under the bar with a numbered row per part, a short line under each, the current one tinted, the page dimmed behind it; a share icon), a tap in Explore zooms into the area as in the other chapters, a clicked plate in "From broad to narrow" stays and the other two go see-through, and the light part pages lose the white band beside the title panel.
https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v11/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v11/dark.html (dark).
The v10 | v11 slider: https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v11/compare.html (light)
and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v11/compare-dark.html (dark).
Round 12: the chapter text boxes fade out as a part page's photo fades in (and back as it fades out), so the last chapter's box no longer hangs as a ghost next to the part's title; on all three part pages. No slider pages from this round on (until asked).
https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v12/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v12/dark.html (dark).
Round 13: a second tap on the picked plate in "From broad to narrow" deselects it (all three plates back), and so does a second tap on a picked area or block in the other chapters.
https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v13/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v13/dark.html (dark).
Round 14: the legend and the chapter label fade out once the credits footer comes up, instead of sliding under it.
https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v14/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v14/dark.html (dark).
Round 15: the numbers 1, 2, 3 and the i sit in the middle of their circles in the navigation and on the title page; the star is a drawn shape.
https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v15/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v15/dark.html (dark).
Round 16: a chapter's text box disappears completely once you scroll on (it used to stay at 6% as a faint ghost above or below the next one), in every chapter.
https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v16/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v16/dark.html (dark).
Round 17: the numbers and the star are centred in their circles by their ink (measured in the browser), in the top bar, the phone's list and on the title page.
https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v17/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v17/dark.html (dark).
**v17 is the last version without the reader features below** (git tag `v17-before-reader-features`).
Round 18, reader features: explanations of terms (a dotted line under SES, COROP, Kreise, NM…; hover, tab or tap), links in the text that move the map or make a line pulse, the big figures counting up and three shrinking bars in "From broad to narrow", "Find your town" in Explore (the definitions' areas, then any place via OpenStreetMap's Nominatim), and a tour of ten stops along the coast. Each has its own switch (WAD_READER in layers.js).
https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v18/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v18/dark.html (dark).
Round 19: a place in the text does what a click on that area in the map does (the same selection, card and zoom; a second click closes it); where a chapter's areas can't be clicked (the Danish municipalities, Vlieland and Terschelling), the link outlines them in the selection style and fits the map to them.
https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v19/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v19/dark.html (dark).
Round 20: a link to areas without their own click (the Danish municipalities, Vlieland and Terschelling) opens a card like a map click; a phone keyboard no longer blanks the map; a found place or tour stop fits the area it lies in into the free screen above the card; that card is dense (one row per definition, no plates); area cards show each number once; the count-up and the shrinking bars play only the first time.
https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v20/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v20/dark.html (dark).
Round 21: on phones the search list opens above the box (the keyboard covered it); a found place's camera can't get a broken number (a blank map); cards are compact (the rank on the sub line, no number twice, also on laptops); a pulsing line (12 and 24 nm, the Wadden Sea) first scrolls the text box up and frames the map below it. Add ?debug to see the map's state on a phone.
https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v21/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v21/dark.html (dark).
Round 22: a found place or tour stop zooms in less (zoom 9 on phones, 9.6 on laptops, a flatter tilt), so the town shows with its surroundings.
https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v22/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v22/dark.html (dark).
Round 23: on phones an open card has no Details/Less button (the details always show), and the map's credit line moves into the card, so the card reaches the bottom edge and the full width.
https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v23/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v23/dark.html (dark).
Round 24: on phones the map's credits are hidden completely while a card is open (the user's choice, 8 Dec 2026), also not in the card.
https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v24/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v24/dark.html (dark).
Round 25 (the review of 8 Dec 2026, part A): phones show each chapter's subject above its text and split long chapters into one card per paragraph; the legend fades under a card; two-finger zoom works again; language tag, share preview and a map description; the quality image is WebP (336 KB instead of 1 MB) and loads after the first screen.
https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v25/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v25/dark.html (dark).
Round 26 (the review of 8 Dec 2026, parts B and C): OpenFreeMap as the base map (no key; its credit folds into the (i) after 5 s), tidal flats and 3D buildings from its tiles; a source line under each chapter; an open "Sources and data" section with links, downloads (GeoJSON, CSV), further reading and how to cite; a shareable address for a found place (?place=Den%20Helder); a sortable table of all areas.
https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v26/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v26/dark.html (dark).

**Round 27, the story in four languages.** English, Nederlands, Deutsch and Dansk: a row of links on the title page and a small EN/NL/DE/DA switch in the part bar; `?lang=nl` (or de, da) opens a language directly, and the choice is remembered. The chapter texts, the glossary, the tour and the interface (legend, cards, search, table) are translated; numbers follow the language (65.304 in Dutch, German and Danish), and the place search answers in the chosen language. The translations are drafts by Claude and want a native reader before they go out.
https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v27/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v27/dark.html (dark).
**Round 28, four fixes from the phone.** In Explore the legend starts folded on phones and folds as soon as you move the map (it covered a quarter of it while showing lines outside the view). The search box has a magnifier, and the tour and the table are two tiles below it instead of a button glued under the field. The table puts country and level under the name, keeps numbers on one line, and shows a dash plus a note where the people figures don't exist (only the narrow definition's municipalities have them). A link in a paragraph card that animates the map now fades the other cards of that chapter out of the way until you scroll on.https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v28/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v28/dark.html (dark).
**Round 29, a line chart in the card.** Tap an area in the broad or default chapter (or find a place in Explore) and the card shows how many people lived in that Kreis, COROP region, province or Danish municipality on 1 January of each year since 2000 (Denmark since 2008), with the change in per cent; a finger on the chart shows any year. Data: Eurostat demo_r_pjanaggr3 and Statistics Denmark FOLK1A, in data/pop_series.json. Also: the tour and the table are two rows of the same size, and the table's head is solid so the rows no longer show through it. https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v29/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v29/dark.html (dark).

**Round 30, the ferries from Harlingen.** In the Harlingen chapter the link "Vlieland and Terschelling" draws the three routes from Harlingen (car ferry to Terschelling, car ferry to Vlieland, fast boat to Terschelling; OpenStreetMap, in data/ferries_harlingen.geojson) and sends two boats along each, out and back, one real minute in 0.1 s; the islands show the crossing times. A second tap or the next chapter takes them away. Also: a sideways swipe no longer changes the area in the phone card; only ‹ and › do. https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v30/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v30/dark.html (dark).
**Round 31, the chart's point stays.** A click or tap on the population chart pins the point to that year, and it stays there; on a phone the finger drags it along the line (sideways; up and down still scroll the card). With a mouse, hovering previews a year and leaving the chart puts the point back on the pinned year. https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v31/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v31/dark.html (dark).
**Round 32, no flash on the chart.** Tapping the chart on a phone no longer flashes the whole chart (the browser's tap highlight is off for it). https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v32/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v32/dark.html (dark).
**Round 33, the ferries without the stuck map.** After the ferry link the map could stay on Harlingen in the next chapters (grey when scrolling back). The boats are now markers the browser moves, so the map no longer redraws 30 times a second while they sail, and the ferry code can no longer stop a chapter change; with ?debug the box also shows map errors and a lost drawing context. https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v33/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v33/dark.html (dark).
**Round 34, a map that can't freeze silently.** MapLibre 4.7.1 swallows an error thrown while it draws a frame; after one the camera still moves but the picture stays (the user's ?debug: "moving true" on a frozen Harlingen). A guard now catches it, logs it (?debug, console), removes the ferry layers and lets the map draw again. The ferry routes are two plain line layers and the crossing times are HTML labels. https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v34/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v34/dark.html (dark).

**Round 35, a watchdog for a frozen map.** The freeze also happened far from the ferries. MapLibre draws only from the browser's frame callback; when that stops coming on a phone, or a frame request hangs, the picture stops while the camera moves on. Every 200 ms a watchdog now checks: a hung request is dropped and the map draws at once; if the browser's frame callback has stopped, the watchdog draws the frames itself until it comes back. ?debug shows the age of both (raf, draw) and what the watchdog did. https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v35/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v35/dark.html (dark).

**Round 36, no fade on the map canvas.** The quick fade between Harlingen and its neighbouring chapters faded the map canvas itself; on Android a WebGL canvas whose opacity was animated can stay frozen on screen (Harlingen in view, or grey, while the map moves on). The fade is now a veil over the map; the canvas is never faded. https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v36/ (light) and https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v36/dark.html (dark).

**Round 37, a keeper for the map.** The map still stopped on an old view, or went grey, while the story went on, also on a desktop after scrolling down and back up. Every half second a keeper now checks two things and repairs them: the camera moved but the map hasn't drawn it for a second (it draws again, the second time after rebuilding its drawing surface), and three seconds after a step's flight should have ended the map isn't at that chapter's view while the reader didn't move it (the flight starts again, once per step). The quick fade always lifts, even if the jump fails, and the map's "use Ctrl to zoom" hint no longer throws an error when the reader leaves explore. With `?debug` each repair shows as a "keeper:" line. Light: https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v37/ · dark: https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v37/dark.html

**Round 38, the cause of the frozen map.** When anything fails while MapLibre runs one frame of the camera's flight, MapLibre 4.7 leaves its frame queue marked as running for good: every later frame fails, the picture stays on its last frame (an old view, or grey) and the map counts as moving forever, while the story scrolls on. Making one camera step fail on purpose showed exactly that on a desktop. Now each failed frame unlocks the queue, stops the broken flight and sets the map at the chapter's own view, so the next frame draws again. A camera without a tilt no longer becomes an invalid tilt on wide screens. With `?debug` a failure shows as "render error:" plus "recover:". Light: https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v38/ · dark: https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v38/dark.html

**Round 39, an alarm in the debug box.** To find which frame fails on the reader's phone, the `?debug` box now raises an alarm the moment something goes wrong, so the reader can stop scrolling and take a screenshot: a red frame and a red ERROR bar for an error (a failed frame and its repair, a script error, a lost drawing context), an orange frame and a REPAIR bar when the keeper or the watchdog had to step in. The first three lines that raised it stay pinned in the bar, with a count. The map's and Scrollama's scripts now load with `crossorigin`, so an error inside them shows its real message instead of "Script error.". The v38 repair stays. Light: https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v39/ · dark: https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v39/dark.html

**Round 40, a trace of the camera in the debug box.** The reader's phone showed the error behind the frozen map: "this._onEaseFrame is not a function", MapLibre running a frame of a flight that had already been stopped. That only happens when two chains of flight frames run at once. With `?debug` the page now keeps the last 12 camera events (flights started, stops, chapter changes, touches, resizes) and where in the code each came from; a second chain of flight frames raises the red alarm the moment it starts, and the first red alarm freezes a copy of those 12 lines in the box, so one screenshot shows what led to the error. Only with `?debug`; the v38 repair stays. Light: https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v40/ · dark: https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v40/dark.html

**Round 41, the fix for the frozen map.** MapLibre moves the camera one frame at a time; each frame of a flight books the next one, and MapLibre remembers only the newest. When a new flight started while a frame of the old one was running, two chains of frames ran side by side; the next stop cancelled only one, and the other chain's next frame found no flight ("this._onEaseFrame is not a function", on the reader's phone) and locked the map for good. Now every flight frame first checks that it is the one MapLibre remembers; a leftover frame of an older chain does nothing, so a second chain simply ends. Tested in Chrome at phone size by forcing second chains the way that produced the error in v40. The v38 repair and the `?debug` trace stay; a second chain now shows as an orange alarm (dropped, harmless). Light: https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v41/ · dark: https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v41/dark.html

**Round 42** (9 Dec 2026): the user's phone (v41 ?debug) showed what started the two frame chains: a touch made the same chapter enter again mid-flight, the new flight stopped the old one, and the old flight's end started the slow turn inside that stop. The turn now belongs to its own move, starts only after the flight has really ended and never on top of another movement; a chapter that is still flying in doesn't start again; the debug box says CAUGHT (orange, no error) or ERROR (red). Light: https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v42/ · dark: https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v42/dark.html

**Round 43** (9 Dec 2026): the first chart inside the story text, for the user's boss. In the ecological quality chapter the table of three means (land 0.27, water 0.69, sea 0.56) becomes bars on the 0-1 scale of the map, each bar in the colour the map gives that quality, with its source beside it; built from the chapter's own table, so all four languages get it. Light: https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v43/ · dark: https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v43/dark.html

**Round 44** (9 Dec 2026): the ferries in the Harlingen chapter (the user: choppy, a beam behind them like spaceships, too many, abrupt corners). Now one boat per route seen from the side (a car ferry with a funnel, a low fast boat), bow the way it sails on screen, foam at the stern instead of the beam, a gentle rock; the three leave Harlingen together so the fast boat visibly arrives first; moved every frame (was every other); the routes rounded at the corners. Not a live timetable: one real minute in 0.1 s. Light: https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v44/ · dark: https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v44/dark.html

**Round 44, later the same day:** on laptops and tablets (wider than 750 px) every legend label stays on one line ("Waddenregio naar hoogte (−10 m tot +5 m)" wrapped); the legend box grows to fit. Made in v44 itself, no new version (the user's choice).

**v44, the navigation line** (9 Dec 2026; from now on every change goes into v44 itself, git keeps the versions): on laptops and tablets the green line runs under the row of parts only and reaches a part's circle exactly when that part starts, filling towards the next one as you read; passed parts get a green circle. Phones keep the whole-page line.


**v44, Frans's comments** (14 Dec 2026, as in Monzer's bd01945 of 9 Dec): the ecological quality chapter is gone (it does not belong in the boundary story; its image is no longer fetched, its source and credit rows are removed), and the definition titles follow the rationale: "Broad: the climate change scale", "Default: the regional scale". Each definition now says what it is most relevant for (broad: sea-level rise and climate change; default: the regional economy and governance; narrow: social-cultural identity and the direct influence of the sea), also in the comparison chapter and in Dutch, German and Danish. v44 keeps its own order, broad to narrow, because the narrow definition leads into the tidal flats, the people and Harlingen.
- Photos are compressed copies in `data/photos/` (1600 px), each credited and linked to its own licence in the footer.
- `tools/shoot.mjs` screenshots every chapter at laptop and phone size in headless Chrome (Node 22+):
  `node tools/shoot.mjs <folder> tmp/<name>`. It serves the folder itself, so two versions render under the same conditions.
- `tools/check-round4.mjs` checks round 4 without a browser (areas, coast order, column sizes, chapter layers, compare pages): `node tools/check-round4.mjs v4`.
- `tools/check-round5.mjs` checks round 5 the same way (round 4's checks on v5, the phone chapter padding, the v4 | v5 frames, the v5 pages' scripts): `node tools/check-round5.mjs v5`; `node tools/check-round5.mjs v6` for round 6 (slider v5 | v6), `v7` for round 7.
- `tools/check-round7.mjs` checks round 7 without a browser: the tap fit (incl. bearing 90) and the rebuilt column inside the free screen on a phone and a laptop, and the selection colours (ΔE2000 ≥ 25): `node tools/check-round7.mjs v7`.
- `tools/layout-check.html` checks the phone layout by reading the page, not looking at it: serve the repository with `node tools/serve.mjs 8777`
  (127.0.0.1 only), open http://127.0.0.1:8777/tools/layout-check.html in a visible tab (`?page=dark.html` for dark, `&v=v6` for round 6, which also checks the credit line; `&v=v7` for round 7, with `&size=1280x800` for a laptop) and read `#out`.
