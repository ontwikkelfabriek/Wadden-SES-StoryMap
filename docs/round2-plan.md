Review: 3 rounds · 1 blocker · 6 major · 14 minor found · 0 rejected
Sol: 3 rounds · adopted blocker/major per round 1,1,0 · 0 blocker · 5 major · 9 minor found · 1 rejected · 3 Claude checks · stopped: round 3 · 17 min · waited 22 min
Each numeric review budget is a size target (tests not counted); a fix past twice its budget: build the smaller one, or say why in the commit or PR (a smaller fix that doesn't remove the case is a reason).

# Story map, round 2: badge, steady text boxes, tidal flats, people in 3D, serif text

**Problem.** Round 1 (live, main @36e68c1) made the map move and gave it 3D moments. Five ideas from the advice page
(`docs/motion-3d-2026-12`, points 10, 12, 18, 22, 25) were left out because they need new chapters, new data or a
layout change. The user asked (7 Dec 2026) to plan these as round 2, and to keep the current light and dark pages
unchanged at their links, with the new version at new links, so both can be compared side by side.

**User decisions this rests on** (7 Dec 2026): build without asking about taste ("make those decisions"); the original
author is not involved, so new texts are ours; motion must stay smooth (round-1 timings are fine: flights 2.5–4.5 s by distance,
photo pages glide 6 s); no satellite base map, aerial photos only as close-up moments; colour used sparingly; always
report two links (light, dark); every new round gets new links, earlier versions stay frozen.

## 0. Where round 2 lives

- A folder `v2/` with its own `index.html` and `dark.html`. Each has `<base href="../">` in its head and loads
  `v2/config.js` and `v2/layers.js` (copies of the root files). With the base, every existing `./data/…` and photo
  path keeps working unchanged, and a diff of `v2/*.js` against the root files shows only the round-2 changes.
  (review fix, budget ~4 lines)
- The current pages (`/` and `/dark.html`) and their files are not touched in round 2.
- Links after the build:
  - current: https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/ and …/dark.html
  - round 2: https://ontwikkelfabriek.github.io/Wadden-SES-StoryMap/v2/ and …/v2/dark.html
- Every later round gets its own new folder the same way (`v3/`, `v4/`, …) with new light and dark links; earlier
  versions stay frozen (the user, 7 Dec 2026: "always make new links when iterating to make a new version").
- Files under `data/` are only added, never edited, since all versions share them; a change goes in a new file
  (as `units_narrow_pop.geojson` below). (review fix, budget n/a)
- README.md lists the v2 links next to the current ones. (review fix, budget ~2 lines)
- `tools/shoot.mjs` accepts page paths with a folder (`v2/index.html`); its output file name replaces `/` with `-`,
  so it doesn't write into a folder that doesn't exist. (review fix, budget ~1 line)

## 1. Data spike first: population per municipality (for point 12)

- Get the GISCO LAU 2024 CSV, https://gisco-services.ec.europa.eu/distribution/v2/lau/csv/LAU_RG_01M_2024_4326.csv
  (the same year as our units, see the credits in config.js; columns GISCO_ID, CNTR_CODE, LAU_NAME, POP_2024,
  POP_DENS_2024, AREA_KM2, YEAR). It goes in `tmp/` (git-ignored, 5.6 MB); its URL is written in the
  join script, which goes in the repo (`tools/join-pop.mjs`). The CSV is read with a small quote-aware split (names
  contain quoted commas, no escaped quotes), not a new npm package. Scripts need Node 22+ and are run
  with `D:/projects/claude-tv/.node/node.exe` (Node 24), which is not written into the scripts; this PC's own node
  is 12 and stays as it is. (review fix, budget n/a)
- Match every unit in `data/units_narrow.geojson` (329 municipalities: 15 NL, 310 DE, 4 DK) on country + name.
  A unit whose name has more than one LAU row in its country (12 units; in our own file only "Neuenkirchen" repeats)
  is matched by hand: its location on the map
  (the unit's bounding-box centre) is compared with the Kreis part of each candidate's GISCO_ID (`slice(3,8)`, the
  AGS district code), and the confirmed GISCO_ID is written in the script as a fixed list keyed by feature index in
  units_narrow.geojson (three units are all called "Neuenkirchen" and have no other property; the index is stable
  because data/ files are never edited). A match that can't be confirmed = fail. (review fix, budget ~8 lines (Sol);
  the Kreis lookup is done by hand while checking, not as code; replaces the round-1 location match, which needed a geometry file the plan didn't name)
- Pass: every unit matched to exactly one LAU row; no LAU row used twice; every `pop` and `dens` a number of 0 or
  more, and 0 only for the two uninhabited islands Memmert and Lütje Hörn (GISCO writes a missing value as 0, so any
  other 0 = fail); all figures in the text come from this checked output. Write `data/units_narrow_pop.geojson` with
  `pop` and `dens` (people per km²) added; source and year go in the credits.
- Terms (checked by the final reviewer): the boundaries fall under the GISCO download rules (no commercial use; the
  line "© EuroGeographics for the administrative boundaries" in the legend and on the introductory page); the
  population figures fall under the Eurostat copyright notice (reuse allowed with the source credited). The current
  credits (config.js:102) lack the EuroGeographics line, so v2 adds it, plus "Population: Eurostat/GISCO, LAU 2024,
  accessed <date>", to the credits block, and an `attribution` on the units_narrow_pop source so it shows in the
  map's (i). (review fix (Sol, then final reviewer), budget ~5 lines; replaces "check the page, else fail", which
  would have failed because the download page itself gives no terms)
- Fail: point 12 drops out of round 2 (no people chapter, no source or layer for it, no ALL_LAYERS entry) and goes
  into an issue with a date in its title in ontwikkelfabriek/claude-tv, with "wadden-storymap" in the title (the
  fork has issues turned off); the rest goes on. (review fix (Sol), budget n/a)

## 2. The chapters (v2/config.js)

Order after the change (new ones marked +):
why · photo · height · quality · photo · units · sea · photo · broad · broad-nh · default · narrow ·
+flats · +people · harlingen · compare

New layers (the flats highlight and the people blocks) are added to `ALL_LAYERS`, so every other chapter fades them
out. (review fix, budget ~1 line)

- **flats (point 10): "The Wadden Sea itself".** Low, steep view over the tidal flats between Terschelling and
  Ameland (pitch ~65°, zoom ~10, slow drift). The base map's `wad-flats` layer is always on and faint, so this chapter
  adds its own layer `flats-hi`: the same base-map features in a stronger sand colour, inserted directly above
  `wad-flats` (so it stays under the Baptist fill and outline), faded in only here, together with the
  Baptist et al. Wadden Sea outline that the narrow definition uses at sea. Text (ours, 2–3 sentences): what the
  narrow definition takes at sea and why the flats are its ecological core. Legend: Wadden Sea (Baptist), "tidal flats,
  beaches and wetlands" (what the base-map filter holds).
  (review fix, budget ~6 lines)
- **people (point 12): "Where the people live".** The narrow municipalities raised as 3D blocks by population
  density (height ∝ people per km², capped so cities don't dwarf the rest), colour in one hue (the narrow orange,
  light to dark on the light map, dark to bright on the dark map, so the emptiest places don't shine, as the
  quality raster was inverted for the dark map in round 1). Camera tilted ~55°, view over the Dutch–German coast. Legend: a small height/colour key.
  - Text (ours), figures from the checked data: the total population of the narrow land part, the total without
    Hamburg (summed from the checked rows, not by subtracting rounded figures), and that Hamburg alone holds about
    1.9 of the roughly 4.1 million (no reason given for why Hamburg is in the set: nothing in the repo
    confirms one); the densest and the emptiest inhabited municipality (the two uninhabited islands left out).
    (review fix, budget ~1 sentence)
  - Hamburg (about 2,600 people per km²) and the dense Elbe towns (Elmshorn, Pinneberg, over 2,000 per km²) would set
    the top of the scale: the cap is set from the data so the coastal municipalities still differ visibly;
    height and colour both stop at the cap, and the key's top value reads "≥ <cap> people/km²". (review fix, budget
    ~3 lines)
- **Badge (point 18):** a small label naming the definition on the map and its area.
  - Values: broad and broad-nh "Broad · 65,304 km²"; default "Default · 47,667 km²"; narrow, flats, people and
    harlingen "Narrow · 23,614 km²"; compare "All three", with a neutral grey border. (review fix, budget ~2 lines)
  - Hidden before broad and after compare: it is set from each chapter's enter event (including the backward
    scroll into compare), and hidden on compare's exit when scrolling down into the footer. (review fix, budget ~3 lines)
  - Laptops: fixed top right, fading between values (300 ms), the definition's colour as a thin left border only.
  - Phones: not fixed at the top, since the text boxes scroll through the whole screen there and would pass under it;
    instead it is the first row of the legend at the bottom, built inside setLegend (which rewrites the legend after
    wadMove has run). (review fix, budget ~3 lines)
- **Steady text boxes (point 22):** on laptops (wider than 750 px) the text box of a map chapter stays at the same
  place (`position: sticky`, 12% from the top) while you scroll through the chapter.
  - Map chapters only (`.step:not(.wad-photo-step)`); photo pages keep their own 45vh padding. (review fix, budget n/a)
  - The template gives each step its scroll room as `padding-bottom: 50vh` (index.html), and a sticky element can't
    move inside padding, so it would scroll away (the reviewer tested it in headless Chrome). For map chapters on
    laptops the padding becomes 0 and a spacer after the box takes its place (`.step::after`, `display:block`,
    height 50vh); the four marquee chapters (flats, people, harlingen, compare) get 110vh, so there is time to watch
    the map. The box itself stays the sticky element. (review fix, budget ~4 lines)
  - Each box's sticky `top` is set in JS to `min(12vh, innerHeight − boxHeight − 16px)`, again on resize, so tall
    boxes stick lower instead of not at all; the top may go negative, so a box taller than the screen stops with its bottom 16 px above the screen's bottom edge
    (it has been read from the top by then). Every map chapter's box stays put. (review fix, budget ~6 lines: ~4 for the JS top, ~2 for the negative top)
  - Phones keep the current behaviour (text box scrolls over the map), since a sticky box would cover half the map.
- **Serif text (point 25):** body text in the text boxes in the serif already used for titles (Iowan/Palatino/Georgia),
  font-family on `.step:not(.wad-photo-step) > div` (no !important needed; photo pages keep their own type); the
  sizes changed in place in v2/layers.js:124 (17px) and :164 (phones 15.5px), not appended after them; line height
  1.6; tables, the legend, the figures box (`.wad-stats`) and the chapter label (`.wad-tag`) stay sans-serif.
  (review fix, budget ~3 lines) In both v2 pages; the current pages stay sans, so
  the comparison is just the two links.

## 3. Checks before reporting

- Shoot every chapter of v2 light and dark at laptop and phone size with `tools/shoot.mjs`; compare with the
  current pages; check the badge never overlaps the legend, the (i) credits or the text box, and that on laptops the
  text box of every map chapter stays put: a check script measures each box's top at two scroll positions inside
  its stuck window (step top at the sticky top − 10 px and at sticky top − spacer + 10 px; same top = pass), at
  1400×860 and at a small laptop size, 1280×600; it also checks that the two scroll positions really differ and
  that both measured tops match the computed sticky top within 1 px. The badge is checked by scrolling down and back
  across both ends of its range (broad → the photo page before it → broad, compare → footer → compare) on both layouts. (review fix, budget ~25 lines, a test tool; raised from ~17 for the Sol checks)
- Scroll the whole v2 story at phone size and log each flight's length: all between 2.5 and 4.5 s,
  photo pages 6 s, the long dives as set. This is a new script, `tools/check-motion.mjs`, which also holds the box
  check; round 1 measured with a throwaway copy that was not kept.
  It also scrolls quickly through two map chapters and back, and checks that the camera and the legend settle on the
  chapter that is active at the end. (review fix, budget ~40 lines, a test tool)
- The current pages are unchanged. They load only `index.html`/`dark.html`, `config.js`, `layers.js` and files under
  `data/` (photos included); so `git diff --name-only --diff-filter=a 36e68c1 -- index.html dark.html config.js
  layers.js data/` must be empty (any change except an added file fails, renames included). (review fix, budget ~1
  line; widened after Sol)
- Commit, push, wait until GitHub Pages serves v2, then open all four public links (current light and dark, v2 light
  and dark) and check that each shows the right version and theme before reporting them.

## Not in round 2

Points 3, 6, 13, 16, 19, 20, 21, 23, 24 of the advice page, and Noarderleech/Dornumersiel aerials (point 15).
