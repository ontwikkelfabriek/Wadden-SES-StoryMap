Review: 3 rounds · 0 blocker · 7 major · 12 minor found · 0 rejected (re-review after the user's second photo; the first review, 2 rounds, found 2 blocker · 4 major · 9 minor, 0 rejected)
Sol: 2 rounds · adopted blocker/major per round 3,0 · 0 blocker · 6 major · 10 minor found · 10 rejected · 2 Claude checks · stopped: clean · 40 min · waited 8 min (the first attempt timed out; the second ran in the same Perplexity conversation with short answers)
Each numeric review budget is a size target (tests not counted); a fix past twice its budget: build the smaller one, or say why in the commit or PR (a smaller fix that doesn't remove the case is a reason).

# Story map, round 7: part pages that announce themselves, a tap that zooms in, a visible selection, a card in its own place

**Problem.** Between the parts, the story has three full-screen photo pages ("Part 1 · A landscape made by the sea",
"Part 2 · Lines on land and at sea", "Part 3 · Three ways to draw the line"; v6/config.js:25-41, :138, :161, :184). The user,
8 Dec 2026, on phones and laptops: you scroll from a map with text, and a big photo scrolls in with no text, "what the hell
is this image doing here?"; it isn't clear that a new part starts; put the title higher, make the transition between
chapters better. Why it happens, in the code:
- the photo page is a 100vh image that scrolls in from the bottom like a picture in an article (v6/layers.js:145);
- its words sit at the photo's bottom edge with 12vh below them (`align-items:flex-end`, :145-146), so they only come into
  view after nearly a full screen of scrolling: for most of that scroll the reader sees only an unexplained photo;
- the page has 45vh of empty scroll after it (:142), and nothing on screen says how many parts there are.

Round 7 goes into `v7/` with new light and dark links and a v6 | v7 slider; v2-v6 and the root pages stay frozen.

**Standing user decisions:** taste is ours; a new folder per round, earlier ones frozen; smooth motion; draft phase, so no
screenshots, headless Chrome or images (reading the DOM in a visible browser through code is fine). The photo part pages
themselves were the user's earlier wish ("Michael 4", config.js:24): keep the photos, change how they arrive.

## 0. v7 folder
- Copy v6 to `v7/` (index.html, dark.html, config.js, layers.js; compare.html and compare-dark.html with v6 | v7); both
  pages load `./v7/config.js` and `./v7/layers.js`. README gets the v7 and slider links. Markers as in rounds 5 and 6.

## 1. The words arrive first, the photo fades in behind them
- The photo no longer scrolls in as a page. One fixed backdrop (`#wad-backdrop`, full screen, behind the story text and
  above the map) shows the part's photo, with the same dark gradient and the photo's credit in its lower right corner.
- The part page in the scroll becomes only its words: a title block ("PART 2 OF 3", the title, the lead), white, in a
  dark translucent panel (so it reads over the map as well as over the photo), at the very top of its step, so it is the
  first thing that scrolls into view; there is no wordless stretch. The step keeps its `.wad-photo-step` class (else it
  sits at 6% opacity until active, layers.js:159); the panel is styled on `.wad-photo-text`, since the class's
  `background:none;padding:0` (:143) stays on the step's box. The backdrop (`z-index:0`, so a map step still fading in, which is its own stacking context at level 0,
  layers.js:159, is drawn above it by page order) is inserted straight after `#map` and before `#story` (not
  appended to the body as the badge and card are, layers.js:409-410), and every step's text (`.step > div`) gets a
  z-index above it at every width, with `position:relative` only where the box isn't already sticky (phones, and the
  part step; on laptops map-chapter boxes are sticky, :174). (review fix, budget ~5 lines, was ~4: the laptop case)
- The backdrop's opacity follows the scroll, in both directions, from the part step's own box (the step gets `min-height:75vh;
  padding-bottom:0`, overriding both the 45vh tail, layers.js:142, and the template's `.step{padding-bottom:50vh}`,
  index.html:99, so the hold doesn't depend on the title block's height): 0 while the step's top is in the lower 15% of the screen, rising to 1 when its top
  reaches the middle, which is exactly where Scrollama enters the step (offset 0.5, index.html:398) and wadMove empties
  the map and starts the flight, so that never shows; held while the step passes; falling back to 0 between the step's
  bottom reaching the middle (where the next chapter enters) and 15% from the top. Scrolling back up mirrors it: the
  part step re-enters when its bottom crosses the middle, with the photo already at 1. (review fix, budget n/a, the
  geometry of the fade) So the map dissolves into the photo as the title rises and the
  photo dissolves back into the map; it reads as a scene change, not a picture in the way. It also runs on load and on resize (a reload that restores the scroll position inside a part step would otherwise
  show an emptied map). One rAF-throttled scroll
  handler computes it from the part steps' `getBoundingClientRect()`; the step with the highest value sets the photo.
- Readers who ask for reduced motion get no fade: the backdrop is on while the part step is active and off otherwise.
- The three photos are preloaded as soon as the script runs (an `Image()` each), not on `load`, so the first fade, also
  after a reload that lands inside a part step, doesn't show an empty gradient. (Sol fix, budget ~1 line)
- The photo's credit moves to the backdrop's lower left on phones and stays lower right on laptops, lifted above the
  always-visible credit line (#wad-osm, layers.js:242). (review fix, budget ~2 lines)
- The map's 6 s glide to the next view (config.js:36-37) stays, now hidden under the backdrop, so the next part opens on
  its own view.
- Clicks: the backdrop takes no pointer events while hidden; while shown, it catches clicks so none reach the map
  (as the photo pages did, round 3).

## 2. Saying where you are
- The label becomes "Part 2 of 3" (3 parts).
- The title block rides up from the middle while the photo holds at full strength for about three quarters of a screen of scrolling (the 75vh step);
  the next chapter's text arrives right after.
- Each map chapter's tag (e.g. "1 · The question") is unchanged.

## 3. The slider: v6 | v7
- `v7/compare.html` and `v7/compare-dark.html`, v6 on the left and v7 on the right.

## 4. Checks (no screenshots, no images)
- `node --check`; `tools/check-round5.mjs v7` (the slider frames follow the version); the freeze check (v2-v6, root pages,
  data/ unchanged).
- The layout check (`tools/layout-check.html?v=v7`, phone and a laptop size, light and dark) gains a part-page case,
  read from the DOM: with the title block's top at 90% of the screen, the block is in view and the backdrop's opacity is
  below 0.2; with the block in the middle, the backdrop is at 1 and the map's canvas takes no clicks; after scrolling to
  the next chapter, the backdrop is at 0 and the chapter's own text is in view; scrolling back up brings the photo back.
  It runs only when the Chrome extension is connected; otherwise the report says it didn't run.
- A check without a browser (in `tools/check-round5.mjs` or a small `tools/check-round7.mjs`) that, for every area of
  broad, default and narrow, works out the fit zoom on a 390×844 phone (card open at its tallest, 45% + 32 px) and a 1280×800 laptop (fixed card
  280×300 px, to be read from the built card) and checks that the rebuilt
  focus column's top stays inside the free part of the screen, so §5 is checked even when the Chrome extension isn't
  connected. (review fix, budget n/a, test only)
- Push; the links give 200 with their markers.
- The user tries it on their phone and laptop.

## 5. A tap zooms into the area
The user, 8 Dec 2026: "When I click on an area, what I expect is that it zooms into that area."
- Today a tap on a region or municipality (broad, broad-nh, default, narrow) glides the area's column to the middle
  but keeps the chapter's zoom (layers.js:837-844). That was a round 4 choice, so the tall column and its number fit above the
  card; for a reader it looks like nothing zooms. The people chapter keeps its +1 zoom and is left out of the fit (its
  blocks are real metres, up to 15 km, and would grow about 14 times at zoom 11).
- New: the tap fits the area's outline into the free part of the screen. Phones: above the card (which now opens with its
  details, up to 45%); laptops: the map beside the text box, minus the fixed card's corner (§7). The camera turns back to the
  chapter's bearing (`easeTo` with `bearing:` the chapter's, since the drift has turned the map 12-20° by then,
  layers.js:399), and the box is measured at that same bearing; its pitch is capped at 40 (cameraForBounds ignores pitch, so at 40 the near corners come out about
  8% wider: the fitted size is shrunk by 10% to keep them inside). Each area keeps its outline geometry
  when the data file loads (wadSet's items keep `at`, `area`, `p`, `name` and `s` today, layers.js:682); the box is
  worked out at pick time, since it depends on the bearing.
  (review fix, budget ~3 lines)
- How: the zoom is computed directly from the outline's box in flat world pixels at zoom 0 (MercatorCoordinate × 512,
  rotated by the bearing; not `map.project`, whose perspective at a pitch of 58 makes a box near the top of the screen
  about 2.2 times smaller and changes as the pitch drops to 40): zoom = log2(min(free width / box width, free height /
  box height) × 0.9), the 0.9 for the pitch (review fix, part of the ~6-line budget below), where the free area is the screen minus the wanted
  padding (card, text box, column room). Not `map.cameraForBounds`: it adds the map's current padding (`tr.padding`,
  left by the chapter's flight or the last pick) to the padding passed in, which on a phone leaves less than nothing and
  returns undefined. Not `map.fitBounds` either: it goes through padView's patched flyTo (:343) and gets the chapter
  padding and the phone's −1.2 zoom on top. The box is the axis-aligned box of every outline point after rotating it by the bearing (not the rotated lat/lon
  box), and its centre is rotated back to a map point for the camera. In world pixels (y down), b = bearing clockwise:
  x' = x·cos b + y·sin b, y' = −x·sin b + y·cos b, and the inverse for the centre (at bearing 90 a point east of the
  centre ends up at the top of the screen; the Node check has a case at bearing 90). (Sol fix, budget ~4 lines) Then
  `map.easeTo({ center: that centre, zoom, pitch, padding })` as wadPick
  already does (:844). A box with no free area (zero or negative) keeps the chapter's zoom. (review fix, budget ~6 lines,
  was ~3: the direct zoom replaces cameraForBounds)
- Limits: at most zoom 10.9 (a small island or town doesn't zoom to street level, and the aerial photo layer, minzoom
  11, layers.js:529, doesn't start loading tiles nobody sees) and never further out than the chapter's
  own view (a huge region never zooms out). The top padding gets an extra quarter of the free height for the column.
- The columns are sized in metres for the chapter's own view (wadCols, layers.js:695-705; round 4 made one column layer
  per chapter for this reason): one zoom level in doubles a column on screen, so after the fit most columns would leave
  the top of the screen (an estimate on v6's data: on a phone 21 of 28 default, 17 of 26 broad and 192 of 329 narrow
  columns; Cuxhaven about 797 px on an 844 px screen) and wadLabelPos would hide the number (:804). So while an area is
  picked, its focus column (`wad-colf-<ch>`) is rebuilt for the fit zoom (passed to wadCols as the fit's camera, `{ center: fit centre, zoom: fit
  zoom (+1.2 on phones, since wadView takes 1.2 off there, :691), pitch: the fit's capped pitch }`, since wadCols takes its
  pitch and latitude from that location, :696; the Node check calls it the same way; review fix, budget ~1 line) (setData with the height for that view, and
  `wadSel.h` updated so the number sits on its top), and the other columns (`wad-col-<ch>`) fade to 0; they and the
  chapter's own focus layer come back on close, with the focus layer's chapter-view data restored
  (wadColsBuild keeps `g[1]` per chapter next to wadColH, :717-719, and wadUnfocus sets it back), not only its
  opacity. (review fix, budget ~12 lines; Sol: the
  restore, ~3 lines more)
- Each fit gets a request id, bumped before `easeTo` and passed as the ease's event data (`map.easeTo(o, { wadReq: id })`);
  the reveal runs only on a `moveend` whose `e.wadReq` is the current id, in one persistent `map.on('moveend')`
  registered once (in wadClicks), never `map.once` (a `once` set before `easeTo` is used up by the stopped drift's
  `moveend`; one set after it misses a reduced-motion ease). An `easeTo` first stops the running ease (the
  drift's `rotateTo`, layers.js:399, or an earlier fit), which fires that ease's own `moveend` at once with its own
  event data, so neither a stopped glide nor a fast ‹ ›, swipe or new tap reveals early; a reduced-motion ease, done at
  once, still reveals. wadUnfocus bumps the id too, so a close or chapter change mid-glide reveals nothing. (Sol fix,
  budget ~2 lines; the review after it: event data and the bump in wadUnfocus, ~3 lines)
- No jumps while the camera glides: a column's height is in metres, so the rebuilt focus column, set while the camera
  is still at the chapter's zoom, would first show 8-19 times too short and grow during the glide; the other columns,
  brought back while the camera is still zoomed in, would show as many times too tall. So the rebuilt column and its
  number stay hidden until the glide's `moveend` and then fade in (0.3 s); on a fly-back the other columns' fade-in gets
  a `-transition` delay equal to the flight's duration. (review fix, budget ~4 lines)
- The strip's fold and open (wadFold, :851) call the same fit-and-rebuild function as wadPick for the new card height
  (zoom, focus column, `wadSel.h`), not only the padding; the Node check also runs with the folded strip. (review fix,
  budget ~2 lines)
- Laptops: the fixed card's corner is kept free as bottom padding (card height + 24 px + a 12 px margin), on top of the
  chapter's left padding for the text box.
- ‹ ›, a swipe and a new tap each fit their own area, with the same soft glide (neighbours differ in size, so the zoom
  changes from area to area: accepted, it is what "zoom into the area" means).
- Back to the overview: the ×, scrolling on (phones, round 5) and a chapter change fly back to the chapter's view; the
  × gets the title "Back to the overview". On laptops scrolling on also closes the card and flies back, with the same
  60 px rule as phones (today it is phone-only, layers.js:940-942), so a zoomed view never stays under the next text.
  (review fix, budget ~1 line)
- Explore stays as it is: there the reader moves the map, and a tap that also moved the camera would fight them (round 3).
- A hint where tapping starts: the broad chapter's text (config.js:192-194) ends with "Tap a region to zoom in and see
  its figures." (the narrow chapter: "Tap a municipality …").
- Checks: the layout check taps an area in broad and in narrow and reads the camera: the zoom is above the chapter's
  (and at most 10.9), and the outline's corners, read with map.project after the move, lie in the free part above the card (phone) or beside the text box
  (laptop); × brings back the chapter's zoom. A tap made during the chapter's drift then shows the focus column
  (its opacity read above 0 after `moveend`).

## 6. The selected area shows on the ground
The user, 8 Dec 2026: a selected area looks the same as the others underneath ("for definition 2 or 3 it stays yellow");
give it a visible sign that it is selected.
- Today only the column changes (the focus column, `wad-colf-*`, layers.js:833); the ground fill and edges stay as they
  are, except the people blocks' focus state (:832).
- New: one small GeoJSON source `wad-sel` holding the selected area's outline (taken from the data file the cards
  already load, WAD_FILE, layers.js:586; set on every pick; on unfocus, which every close and an explore spot click go
  through (:901), its layers fade to 0 and the data stays until the next pick, so it fades out instead of vanishing;
  review fix, budget ~1 line), with three layers inserted after every flat fill and line layer of the story (so no unit edge, coast
  or Wadden Sea line is drawn over the selection's edge): added in code after the `add3d` call (so the 3D layers exist), with `map.addLayer(layer, before)` where `before` is the
  first `fill-extrusion` layer
  of the style (`bld` when the building layer is there, else `people-3d`), so they also sit above the aerial-photo copies
  and the base roads (:529-539), not at the story's `before` (:455) (Sol fix, budget ~1 line) and before every 3D layer (a flat layer added after a 3D one is drawn over it: the columns, people-3d, the
  plates and the buildings, :549-555; review fix, budget ~1 line):
  - a tint in the chapter's colour (`wadAccent`), fill opacity 0.35;
  - a halo line, 6 px, white on the light map and near-black on the dark one, opacity 0.9, so the edge stands out on
    any fill;
  - the edge itself, 2.5 px, in the chapter's colour.
- The other areas step back: while an area is selected, the chapter's area fill (`units-*-fill`) drops to 60% of its
  chapter opacity, and returns on close.
- It fades in and out in 0.3 s (paint transitions), in all clickable chapters including explore (where the camera
  doesn't move, the ground still shows the pick), and follows ‹ › and swipes.
- The user's second photo, 8 Dec 2026 (dark page, laptop, people chapter, Het Hogeland): the picked block turns the
  hover colour (pale yellow, `WAD_HOVER`, layers.js:573, through wadHoverColor :591), which also looks like the ramp's own
  pale colours: "Make it more stand out, the selected style … Make it transparent, do something." So a selection gets
  its own colour, never the hover colour, and everything else steps back:
  - **One selection colour per chapter, far from every colour that chapter shows:** the area fills in broad, default
    and narrow are all sand yellow (`C.units`, layers.js:7, :487-489); pink, blue and orange are only outlines, columns
    and the people ramp; narrow also shows the teal Wadden Sea zone (`baptist-fill`/`-line`, config.js:215). So: a strong
    teal-green (light `#00875a`, dark `#3ddbb0`) in broad, broad-nh (follows broad), default, people and explore
    (sand, pink, blue and orange there); violet (light `#7d3ac8`, dark `#c49bff`) in narrow, where teal is taken. Each is at least ΔE2000 26.7 from every
    colour its chapter shows (lowest: light violet 27.9 against ses-default, dark teal 26.7 against z24).
    The ground tint and edge above use it too, instead of `wadAccent`. (review fix, budget ~3 lines; the colours were
    corrected in the next round, same budget)
  - **The picked 3D shape in that colour, the rest see-through:** the people chapter gets a second extrusion layer
    `people-3d-sel` (same source and height, filtered to the picked id, the selection colour, opacity 1), inserted
    before `people-3d`; while an area is picked, `people-3d` drops to 35% opacity and is filtered to every other id
    (`['!=', ['id'], i]`, as `wad-col-*` already is, layers.js:833), so its see-through copy neither covers the picked
    block nor cuts it out of the shared depth pass (extrusion opacity is per layer in MapLibre 4.7.1, hence the second
    layer). On close the filter goes and the opacity returns to the chapter's 0.92, or in explore to
    `wadToggles.people ? 0.92 : 0` (wadToggle sets 0 before it closes the card, :866-868), and `people-3d-sel` is set to
    match nothing (`WAD_NONE`) in wadUnfocus. (review fix, budget ~3 lines) The focus column (`wad-colf-*`, today the chapter colour
    mixed with white, :562) takes the selection colour; the other columns are already hidden while picked (§5).
  - **Hover stays the pale hover colour** (`WAD_HOVER`) and no longer applies to the picked shape, so hover and
    selection never look alike: `focus` is set on narrow picks too (today only on people picks, :832), and
    wadHoverColor becomes `['case', focus, c, hover, WAD_HOVER, c]` (the picked shape keeps its own colour under the
    tint; in people its copy is filtered out anyway). wadUnfocus clears `focus` for narrow picks too (today only for
    chapters without columns, :812-813), or the area would never show hover again. (review fix, budget ~3 lines, was ~2:
    the clear)
  - `people-3d-sel` joins the click layers (WAD_CLICK.people :576 and explore's people entry :581), since a tap on the
    picked block would otherwise hit the filtered `people-3d` behind it and open the block behind. (review fix, budget
    ~2 lines; WAD_EXPLORE's third element becomes a list, so wadLayersNow, :765, flattens it)
  - The dims and restores set their own 0.3 s `*-opacity-transition` first, since the template leaves 1.2-1.8 s
    (index.html:214-219). (review fix, budget ~1 line)
- Checks: the layout check reads `wad-sel`'s data after a tap (one feature, the tapped area's name), its three layers'
  opacities, and that they are at 0 again after ×; in the people chapter, that `people-3d-sel` shows the picked id and
  `people-3d`'s opacity is 0.35, both back after ×; and, in Node (no browser), that each chapter's selection colour is at least ΔE 25
  (CIE ΔE2000) from `WAD_HOVER` and from every fill and line colour that chapter shows (its `layers` list in config.js,
  both pages), so a clash is measured, not a string compare. (review fix, budget n/a, test only)

## 7. The column's number never covers the card (laptops)
The user, 8 Dec 2026, with a photo of the dark page on a laptop (narrow chapter, Súdwest-Fryslân): a "591 km²" tag sits on
top of the card's figures; "I don't think it's supposed to be there."
- What it is: the number that floats on top of the selected column (wadLabel, layers.js:793-807; round 4 §2b). It is an
  HTML tag in the map's container with `z-index:2` (:221), while the laptop card is a MapLibre popup at the point
  clicked (:776-780) with no z-index; the tag comes later in the page, so it is drawn over the card whenever the column's
  top falls behind the card.
- Fix: on laptops the area card no longer opens at the point clicked. It opens in the fixed place the compare plates
  already use (`#wad-card.wad-fixed`, the lower left of the free map beside the text box, :203), and the camera's padding
  leaves that corner free (§5's fit uses it), so the card never covers the area, its column or the number. The popup
  code goes (it was only used for area cards and explore spots; explore spots use the fixed card too).
- And, as a safeguard, the number hides while its box overlaps the card's (the card shows the same figure). The fixed
  card already stacks above the number (`#wad-card` z-index 8 in the body, :203; the number sits inside #map's own
  stacking context), so no z-index change is needed.
- The user's second photo shows the same thing in the people chapter ("the pop-up covers part of the area. This is very
  confusing", and the "97 per km²" tag over the card): the fixed card applies there too, and the people chapter's pick
  (which keeps its +1 zoom, §5) gets the same padding for the card's corner, so the picked block lands beside it, not
  under it.
- Checks: the layout check gets a size parameter (today it frames 390×844 only, layout-check.html:22; review fix,
  budget n/a, test only), and at a laptop size (1280×800) taps an area and reads that the card is `wad-fixed`, that the
  number's box and the card's box don't overlap, and that the area's outline lies outside the card.

## Not in round 7
- New photos or new texts (beyond "of 3"); the opening header photo; the map chapters.
