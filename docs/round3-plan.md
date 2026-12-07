Review: 3 rounds · 0 blocker · 5 major · 17 minor found · 0 rejected
Sol: 3 rounds · adopted blocker/major per round 1,1,1 · 1 blocker · 9 major · 8 minor found · 1 rejected · 4 Claude checks · stopped: round 3 · 23 min
Each numeric review budget is a size target (tests not counted); a fix past twice its budget: build the smaller one, or say why in the commit or PR (a smaller fix that doesn't remove the case is a reason).

# Story map, round 3: click on the map

**Problem.** The map can only be watched: the camera follows the scroll, and the template creates the map with
`interactive: false` (v2/index.html:314). The user (7 Dec 2026) wants to click on the map itself, for example on a
high people block, and get more information or zoom in there. Round 3 goes into `v3/` with new light and dark links;
v2 and the current pages stay frozen.

**User decisions this rests on:** decide taste ourselves; every round gets a new folder and new links, earlier versions
frozen; motion smooth (no jumps); draft phase: no screenshots, headless Chrome or visual checks (7 Dec 2026), the user
looks at the links.

## 0. v3 folder
- Copy v2 to `v3/` the same way (`<base href="../">`, own config.js and layers.js); README gets the v3 links.
- Freeze check: `git diff --name-only --diff-filter=a be81f9d -- index.html dark.html config.js layers.js v2/ data/`
  must be empty.

## 1. Clicks reach the map
- The text column lies over the map. `#features` gets `pointer-events:none`, the text boxes themselves
  `pointer-events:auto`, so a click beside a box reaches the map and the text stays selectable. Inactive map-chapter
  boxes (opacity .06, nearly invisible) don't catch clicks: `.step:not(.active):not(.wad-photo-step) > div
  {pointer-events:none}`; photo pages keep catching clicks, so a click on a photo never reaches the map behind it.
  (review fix, budget ~2 lines)
- The map stays `interactive: false` during the story, so scrolling the page keeps working. MapLibre 4.7.1 still fires
  map events then (its MapEventHandler is always attached; checked in the source by the review), so clicks and hover
  use `map.on('click'|'mousemove', …)` + `queryRenderedFeatures`. The `maplibregl-interactive` class is missing, so
  the pointer cursor is set by hand over anything clickable. (review fix, budget n/a)
- **Gate:** layers at opacity 0 still answer queries, so every handler first checks the current chapter (and in the
  explore chapter the toggles) and only queries that chapter's layers. (review fix, budget ~4 lines)
- The `units_narrow_pop` source gets `generateId: true` (no feature has an id; the hover highlight needs one, and
  the generated id is the position in the file). The narrow chapter's fill and line layers point at
  `units_narrow_pop` instead of `units_narrow` (same geometry and order, checked), so both chapters use one source.
  That source is added in addWaddenLayers before those layers (layers.js:391), with its attribution, and removed from
  add3d (:447): MapLibre skips a layer whose source doesn't exist yet, and the template's step handler would then
  throw on every chapter. The now unused `units_narrow` source leaves the src() list (layers.js:364), saving a
  188 KB download. (review fix, budget ~3 lines; +3 (fresh checks))
- **Figures:** layers.js fetches `./data/units_narrow_pop.geojson` once and computes the ranks from it (a click only
  gives the clicked feature, and `querySourceFeatures` misses and repeats tiles); the clicked feature's figures are
  `pop.features[id]`. (review fix, budget ~5 lines)

## 2. What you can click
- **People blocks (people chapter) and the narrow municipalities (narrow chapter):**
  - Laptops: hover lights up the block (feature-state, a brighter colour), only where `matchMedia('(hover:hover)')`
    holds (phones send a mousemove with each tap). The dark page gets dark popup colours in its CSS branch
    (layers.js:200-209). (review fix, budget ~4 lines)
  - A click shows the name, country, people, people per km² and its rank ("12th densest of 327", "shared 12th" for a
    tie, then 14th: competition ranking; 24 densities are tied); the two uninhabited islands say "nobody lives here". Names are trimmed after the
    first comma ("Hamburg, Freie und Hansestadt" → "Hamburg", "Elmshorn, Stadt" → "Elmshorn"), as in the text, but
    only when the short name is unique ("Garding, Kirchspiel" and "Garding, Stadt" stay as they are). The three
    plain "Neuenkirchen" get "(one of 3 with this name)".
    (review fix, budget ~3 lines)
  - The camera glides to the block's centre: the bounding-box centre of its largest part (the outer ring with the
    biggest area) from the fetched data, not the click point, which on a tall block lies far behind it; the popup
    sits there too. Not the whole municipality's box: Hamburg's islands Neuwerk and Scharhörn would put it ~45 km
    off, in the Elbe (review fix, budget ~3 lines). It glides with `easeTo`, a little closer, the drift paused. Its length comes
    from wadDuration, given the current pitch and bearing so it isn't always the 4.5 s maximum. A separate flag
    `wadFocus` marks this, not wadMove (which would change `wadActive` and break the gate, the badge lookup and the
    chapter's pending drift restart). The drift restart in wadMove (`map.once('moveend', …)`, layers.js:314) also
    returns while `wadFocus` is set: a click during the chapter's flight stops that flight, its moveend fires, and
    the drift would otherwise interrupt the glide. Order: `wadFocus` is set before `easeTo` (the stopped flight's
    moveend fires at once), and cleared at the top of wadMove (so a fly-back's wadMove restarts the drift). On
    phones the glide's wadDuration gets `zoom + 1.2`, since it subtracts 1.2 for chapter zooms. (review fix, budget
    ~8 lines; +1 line (Sol); +1 (fresh check))
  - Step enter also clears the hover highlight and the pointer cursor; so does the mouse leaving the map or the
    people layer being switched off. (review fix, budget ~2 lines (Sol))
  - **Safe text:** names, kinds and countries go in as text (`textContent`, or a small escape helper for the popup
    HTML), not raw into `setHTML`/`innerHTML`. (review fix (Sol), budget ~3 lines)
  - Until the figures file has loaded, a click on a municipality does nothing; if the fetch fails, it says "Figures
    unavailable". (review fix (Sol), budget ~2 lines)
  - **Popup life:** one popup, `closeOnClick:false`, anchored `top` (below the block's foot, so it doesn't cover the
    block). A click on a second block reuses it: `setLngLat().setHTML()`, then `addTo(map)` only if
    `!popup.isOpen()` (never `addTo` an open popup: that removes it first and fires the fly-back), and glides on
    (review fix, budget +1 line). Its close handler (and the phone ×, which does the same) flies back with
    `wadMove(map, current chapter)`, which also restarts the drift, only while `wadFocus` is set and the chapter
    isn't explore. On every step enter `wadFocus` is cleared first, then the popup removed, so a chapter
    change never flies back and never leaves a popup over the next chapter. (review fix, budget ~3 lines)
- **Broad and default regions (broad, broad-nh, default chapters):** a click shows the region's name, its kind
  (province, COROP region, Kreis, municipality, as the data says) and country; no zoom (they are large).
  (review fix, budget n/a)
- **Compare chapter:** the three definitions float as plates (broad on the ground, default 14 km and narrow 28 km
  up), so a click asks `queryRenderedFeatures` which plate was hit, and names it with its area ("Narrow ·
  23,614 km²", as the badge) in the legend's info slot (§4), on laptops too: no popup, since a popup is anchored to
  the ground, ~45 km from a plate 28 km up. No ground point-in-polygon for the same reason. The camera doesn't
  pause or move. (review fix, budget ~6 lines (Sol: legend instead of popup))
- Photo pages and the why, height, quality, units, sea, flats and harlingen chapters: nothing clickable.
  (review fix, budget n/a)

## 3. A last chapter: "Explore the map yourself"
- After compare, before the credits: wadMove unlocks the map when the chapter is explore (`dragPan`, `scrollZoom`,
  `dragRotate`, `touchZoomRotate`, cooperative gestures enabled) and locks it for every other chapter, so any way
  back (scrolling up, a jump to the top) locks it; scrolling down into the credits calls no wadMove, so it stays
  unlocked there (review fix, budget ~4 lines).
- It has small toggles for the three definitions and the people blocks, and the popups from §2, but in explore a
  click only shows the info: no `wadFocus`, no glide, so the view the reader set stays. (review fix (Sol), budget ~2 lines) The view is the overview of the whole coast at pitch ~40 and
  bearing 0, so the people blocks still show their height, no drift (`drift: 0`, so the map doesn't turn while you aim), the three definition outlines and the people blocks on
  at the start. A click on open ground names every definition the spot lies in, through queryRenderedFeatures on
  three new opacity-0 fill layers `ses-broad-fill`, `ses-def-fill`, `ses-nar-fill` (the ses_* sources only have line
  and slab layers now); they go in ALL_LAYERS. A people block that is switched on and hit wins: its info shows and
  the definitions aren't asked. Switching off a layer closes info that describes it. (review fix, budget ~6 lines;
  +2 lines (Sol))
- Wheel and touch: cooperative gestures, so a plain wheel or one finger still scrolls the page; Ctrl (⌘ on a Mac) +
  wheel zooms, two fingers move the map on phones. MapLibre's own dimming screen ("Use Ctrl + scroll…", shown on
  every plain wheel tick) is hidden with CSS; the hint is in the text box instead, and explore adds MapLibre's
  +/− and compass buttons (`NavigationControl`, bottom left, clear of the badge top right), removed again when the
  map locks. (review fix, budget ~1 line; +2)
- The toggles and a "back to the story" link (it scrolls to the compare chapter) are rendered inside setLegend,
  which rewrites the legend (also when the footer comes into view); the toggle state lives in a variable that
  setLegend reads, and one delegated click listener sits on `#legend`; wadMove resets that variable on entering
  explore, before the chapter's first setLegend, to match the layers the chapter turns on. (review fix, budget ~6 lines; +1)
- The text box is short ("Drag, zoom, click a municipality"). It gets a 100vh spacer on laptops and phones, so there
  is a whole screen of map before the credits. (review fix, budget ~1 line)

## 4. Phones
- Tap = click. The info goes into the legend box at the bottom (after the hidden "Legend" heading, so the rule that
  hides it under the badge row, layers.js:157, still matches; above the keys), with a × to close it, not in a popup:
  the view is centred at about 65% of the screen height, where a bottom popup would hide the clicked block.
  Hover does nothing on phones. The shown info lives in a variable that setLegend renders (like the toggles), so the
  footer's legend redraw doesn't wipe it; the × and a chapter change clear it. (review fix, budget ~4 lines; +2 (Sol))
- Unverified until the user tries it on a phone: the template's `touch-action: unset` (v2/index.html:130-133) may
  override MapLibre's cooperative touch setting in the explore chapter; the likely effect is harmless (one finger
  scrolls). Left as is; the report asks the user to try both one finger (page scrolls) and two fingers (map moves).

## 5. Checks (no screenshots, no headless Chrome)
- `node --check` on v3/config.js and v3/layers.js; the rank and short-name functions are copied verbatim from
  v3/layers.js into a small script that prints Hamburg (1st), Büttel (327th), a tied one and the one after a tie,
  compared by hand.
- The freeze check above, plus on the commit to be pushed: `git diff --name-only --no-renames be81f9d HEAD` lists only paths
  under v3/, docs/, tools/ and README.md (so nothing under v2/ or data/ is added either). (review fix (Sol), budget ~1 line)
- Push; curl the four v2/v3 links for 200 and the marker below (both retried for up to ~3 minutes while Pages builds); a marker present in both v3 pages must be in both v3 responses and absent
  from both v2 responses. (review fix (Sol), budget n/a)
- The user clicks around in the links; what they find goes into the next round.

## Not in round 3
- Search box, URL per municipality, new data (population for provinces), popups on the photo or raster chapters.
