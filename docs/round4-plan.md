Review: 3 rounds · 0 blocker · 7 major · 13 minor found · 0 rejected
Sol: 3 rounds · adopted blocker/major per round 3,1,1 · 0 blocker · 10 major · 7 minor found · 0 rejected · 3 Claude checks · stopped: round 3 · 20 min
Each numeric review budget is a size target (tests not counted); a fix past twice its budget: build the smaller one, or say why in the commit or PR (a smaller fix that doesn't remove the case is a reason).

# Story map, round 4: bars on the map, a better card, swipe, and a v3|v4 slider

**Problem.** In v3 (a49e005) you can click the map, but (the user, 7 Dec 2026, on a phone):
- the info is weak: a plain MapLibre popup on laptops, and on phones text in the legend box at the bottom, "not even
  where you click";
- the numbers don't show what they mean: the user wants a bar chart standing on the areas;
- on a phone you can't move from one area to the next: the user wants to tap an area, see the map focus on it, and
  swipe the card to go to the next area;
- there is no way to compare versions: the user wants a slider, v3 on the left and v4 on the right.

Round 4 goes into `v4/` with new light and dark links; v2, v3 and the root pages stay frozen.

**User decisions this rests on (7 Dec 2026):**
- Bars: "I want bar charts, I think, on every area on the map. Or maybe when you swipe to it." So: a column on
  every area, and the one in focus (clicked or swiped to) lights up and carries its number on top (§2).
- Regions (provinces, COROP regions, Kreise): area figures only, no new population data.
- Swipe order: along the coast (Den Helder → Esbjerg).
- Standing: decide taste ourselves; every round a new folder, earlier versions frozen; smooth motion; draft phase, so no
  screenshots, headless Chrome or visual checks.

## 0. v4 folder
- Copy v3 to `v4/` the same way (`<base href="../">`, own config.js and layers.js); README gets the v4 and the slider
  links.
- Freeze check: `git diff --name-only --diff-filter=a a49e005 -- index.html dark.html config.js layers.js v2/ v3/ data/`
  is empty; on the commit, `git diff --name-only --no-renames a49e005 HEAD` lists only v4/, docs/, tools/check-round4.mjs and README.md.

## 1. One card instead of the popup and the legend info
- One card for everything clickable (municipality, region, plate, explore spot). It looks like the text boxes: serif
  title, the rule and the figures as large numbers in the chapter's accent colour (as `.wad-stats`, layers.js:149;
  orange is only narrow's), with a small grey unit (as the box's "23,614 km² in
  total" row), a small bar row (§2c), and a ×.
- **Laptops:** the card stands at the point clicked, not at the block's foot (v3 put it at the foot of the block's
  centre, which on tall blocks lay far from the click). Municipalities keep v3's glide; regions get a glide too (new:
  v3 never moved for regions, layers.js:600), to the region's centre at the chapter's zoom (no zoom in, they are
  large). The card follows the area (a MapLibre Popup with our own class and no tip, or a Marker with our HTML; the
  builder picks the one that keeps `closeOnClick:false` and the reuse rule from round 3).
- **Phones:** a card at the bottom (a sheet, ~35% of the screen high) instead of text in the legend. The camera
  glides so the area sits in the free part: easeTo with the full padding `{top, bottom: card height + lifted legend
  height + 10, left: 10, right: 10}`, since MapLibre keeps the chapter's padding (top 50% on phones,
  layers.js:284) and would otherwise squeeze the area into a thin band. The text box isn't sticky on phones (it
  scrolls up through the screen; the sticky rule is laptop-only, layers.js:157), so `top` comes from the larger free gap at that moment: above the
  box (pad to 0…box top, i.e. bottom padding grows to cover the box) or below it (top = box bottom + 10); never let
  top + bottom exceed the screen, or MapLibre centres the area between the two insets, behind the box or the card. Both gaps are measured within the space above the card and the lifted legend; if neither is at least ~80 px, the camera glides with top 10 and the same bottom (card + lifted legend), ignoring only the text box, so a swiped-to area is on screen but may sit behind the scrolling text box. (+2 (Sol))
  While the card is open the legend (fixed at the bottom on phones, layers.js:214) moves up to sit just above the
  card; wadLegendRoom (which lifts it above the open credits, layers.js:309-313) takes the larger of the credits' and
  the card's height, so the credits folding doesn't drop the legend behind the card. The badge row and the explore
  toggles stay usable. (review fix, budget ~5 lines; +5 (round 3))
- **Compare plates:** their card doesn't follow a ground point (a plate floats up to 28 km high and the compare
  drift turns the map): on laptops it stands fixed at the lower left of the free map area (left ≈ 40vw, the padView edge, layers.js:282; the text column spans 5-38vw and the legend holds the lower right), on phones it
  is the sheet, as v3 kept it off
  the map (layers.js:547).
- **Next and previous:** on phones a horizontal swipe on the card (more than ~50 px, more sideways than up or down),
  detected with touch events on a card with `touch-action: pan-y`, so a slightly slanted swipe doesn't scroll the
  page; a `touchcancel` clears the swipe and never changes the area; on laptops ‹ › buttons on the card do the same, plus the Left and Right arrow keys while it is open (Up and Down still scroll the page). Each step glides to that
  area and fills the card; on laptops the card then stands at that column's foot (there is no click point). Every
  glide (municipality or region) aims at the column's point (§2a: inside the area), not wadCentre. At the coast's ends next/previous stops (the arrow greys out; no wrap-around, which would be a ~400 km glide). A tapped region finds its column and coast index by name (all 26 and 28 names are unique; the region files have no ids). Municipality glides drop v3's zoom +1 (layers.js:566) in the narrow chapter, so the focused column and its number fit the free band above the card. In the compare and explore chapters there is no next/previous (the card there has no
  arrows). (review fix, budget ~3 lines)
- **Coast order:** the areas of the chapter's layer, sorted by where their centre falls along a hand-made line along
  the coast (about 10 points, Den Helder → Delfzijl → Cuxhaven → Husum → Esbjerg), so "next" walks along the Wadden
  coast (checked by the review: provinces run Noord-Holland … Fanø, Varde; the 329 municipalities walk 4,648 km with
  only 6 steps over 40 km). Computed once per layer at load (329 municipalities, 28 COROP/Kreis regions, 26
  provinces).
- **One close path:** the ×, a chapter change and a swipe to another area all run one cleanup that sets the focus layer's filter to match nothing, restores the base layer's filter (so the hidden column comes back), clears the people block's `focus` feature-state, and hides the number label; only the × flies back. (review fix (Sol), budget ~6 lines; +4 (Sol round 2))
- Round 3's rules stay: the chapter gate, `wadFocus`, the fly-back on ×, a chapter change closing the card without
  flying back, safe text, and nothing to click before the figures have loaded.

## 2. Bars on the map
- **2a. A column on every area.** In the broad, broad-nh, default and narrow chapters every area gets a thin 3D
  column (fill-extrusion of a small square, built at load from the fetched data files, as wadClicks fetches units_narrow_pop (layers.js:587), and now units_broader and units_default too, with the region clicks gated on them;
  not `querySourceFeatures`, whose tile-cut shapes give wrong areas):
  - broad, broad-nh, default: height = the region's area in km², computed from its outline at load (no new data);
  - narrow: height = the municipality's area in km²;
  - people chapter: unchanged (its blocks already stand for people, up to 15 km high).

  **Sizes are set in screen pixels, not km:** per chapter, the tallest column is ~20% of the screen height and a
  column is ~6 px wide (narrow on phones ~3-4 px, where a median municipality is only ~4 px across), at that chapter's laptop and phone view (zoom, pitch; phones use zoom − 1.2), converted to
  metres when the layer is built; otherwise a 30 km column would be ~16 px tall and 2-3 px wide on a phone. Each
  column stands at the centre of its area's largest part, or, where that point lies outside the area (Esbjerg and
  14 municipalities such as Langeoog and Nordstrand), at a point inside it. **Height scale:** narrow uses a
  square-root scale with a floor of ~12 px (its areas run from a median of 15 km² to 1,233 km²; with a straight scale
  281 of 329 columns would be under 5% of the tallest, about 2 px: dots, not columns); broad and default keep a
  straight scale (only 4 and 2 small areas). The card always gives the real km². In the chapter's own colour; tapping a
  column or its area opens its card: the click query (layers.js:592, which takes the first hit) includes the chapter's column and focus layers, filters the hits by layer id and uses the area only when no column was hit (queryRenderedFeatures orders hits by style and depth, not by the names given, ml.js:45234), so a tall column standing over a neighbouring area opens its own card (review fix (Sol), budget ~5 lines). There is one column layer per chapter (broad, broad-nh, default, narrow), each
  sized at its own view: broad and broad-nh share a data file but differ 1.75 zoom levels (3.4×), and a column's width
  is geometry, which paint can't rescale. The column sources and layers are added synchronously in addWaddenLayers
  with an empty FeatureCollection and filled with `setData` when the fetch arrives, so a chapter that starts before
  the fetch (a reload that restores the scroll, a slow line) doesn't throw in the template's setLayerOpacity
  (index.html:206), the failure round 3 already met. The new layers go in ALL_LAYERS (config.js:8), and each chapter's `layers` list names its column layer and its focus layer at opacity 1, since chapter() sets every ALL_LAYERS id it doesn't name to 0 on entry (config.js:57); the check script asserts that each of the four chapters names exactly its own column and focus pair at opacity 1. The sizes are rebuilt with `setData` on a resize that crosses the 750 px phone/laptop line or turns a phone (the phone view is 1.2 zoom levels further out); with a card open, the same handler recomputes its camera padding and the focused label's height and keeps the card and the selected area. (+5 (fresh check)) (review fix,
  budget ~8 lines; +5 (round 2))
- **2b. The area in focus.** The column of the area you clicked or swiped to lights up (brighter colour, a little
  wider) and carries its number on top ("1,239 km²"; in the people chapter the people, where the block itself lights up through feature-state on people-3d, as the hover
  does), so while you swipe along the
  coast the bar you are on stands out and its number moves with you. "Wider" is a second one-feature layer (filtered
  by id) with a wider square, since paint can't change an extrusion's width; the base layer filters that id out, so the two tops don't flicker in one plane. The people block's focus uses its own feature-state key `focus`, not `hover`, which the mouse clears (wadHoverOff, layers.js:543-546). MapLibre 4.7.1 can't lift a symbol off the
  ground, so the number is an HTML label moved on every `render` to the column's top:
  `map.transform.coordinatePoint(maplibregl.MercatorCoordinate.fromLngLat(at), height, map.transform.pixelMatrix3D)`
  (an internal call; signature and metre units checked in the 4.7.1 source, ml.js:50349 and :50617, by the review). If the result isn't a finite point on screen, the label hides and the number stays in the card. (review fix, budget ~12 lines)
- **2c. In the card:** (only for areas with a number: municipalities and regions; not for plates or explore spots) a small bar row puts the area's number next to the average and the largest of this chapter's areas, on a straight scale (the map's narrow columns use a square-root scale; the narrow legend says "column height: area, square-root scale"), so one column's height is readable without the map.

## 3. The slider: v3 | v4
- A page `v4/compare.html` (and `v4/compare-dark.html`) with the two versions side by side as one picture: both
  pages full screen on top of each other, the right one (v4) clipped from the handle's position, a vertical handle
  you drag (mouse or finger, with `setPointerCapture` so the drag isn't lost over the frames, and `touch-action:none`
  on the handle so a phone doesn't start a page pan and cancel the drag). The versions are fixed in the page (v3 | v4, light or dark): no query parameter, so no URL from outside ever becomes a frame (Sol's `javascript:` concern), and each later round gets its own compare page in its own folder. (review fix (Sol, then simpler by the fresh check), budget ~1 line) Both frames are on the same site, so the page can
  read and scroll them.
- Scrolling is shared by chapter: when you scroll one side, the other side scrolls to the same anchor and the same position within it, the anchors being `#header`, every `.step` and `#footer` (the title page and the credits aren't steps, index.html:249/302, so syncing by step alone would split the picture during the first half-screen of scrolling); (review fix (fresh check), budget ~1 line) when that step doesn't exist yet (a frame still loading), the other frame stays put and syncing resumes at the next shared step (v3 and v4 have the same step ids); when the late frame has loaded, one sync runs from the side last scrolled (v3 if neither was), through the same guard, so a reader who stopped scrolling doesn't keep two chapters under the slider (review fix (Sol), budget ~5 lines). The
  scroll event caused by our own `scrollTo` is ignored, so the two sides don't keep moving each other: the guard stores the target position (clamped to the page's maximum scroll), is set only when the target differs from the current one, and swallows only an event that lands within 1 px of it, so a scrollTo that doesn't move can't eat the user's next scroll. (review fix (Sol), budget +4 lines) Clicks go to
  the side you click on. (review fix, budget ~6 lines)
- The two maps both run (two WebGL maps); on older phones that may be slow. The links report says so.

## 4. Checks (no screenshots, no headless Chrome)
- With `D:/projects/claude-tv/.node/node.exe` (the system node is 12): `node --check` on v4/config.js and v4/layers.js; a small script `tools/check-round4.mjs` (committed, as the global rule wants made files in the repo) with the area, coast-order and column-size
  functions (pure: they take plain inputs such as geometry, zoom, pitch, latitude and screen height, and the coast-line constant is extracted with them) read from v4/layers.js itself (extracted by name and evaluated, not copied, so they can't drift) prints: the outline areas summed per layer next to the story's land
  figures (29,010, 24,875 and 15,712 km², config.js:192/209/218; the review's sums were within 0.3%), the first and
  last five in coast order per layer, and the tallest and the median column per chapter in pixels (labelled "target, not measured": it uses the same formula that set the sizes) at its laptop (1440×900) and phone (390×844) view, phones using the capped pitch of 50 (layers.js:281).
  (review fix, budget ~1 line)
- The freeze checks from §0.
- Before the push, the six entry files exist locally and hold their marker. Push; curl the six links for 200 and the right marker, retried for up to ~3 minutes while Pages builds: the v4 story marker in both v4 pages (and absent from both v3 pages), a compare marker in both compare pages, the v3 marker (`./v3/layers.js`) still in both v3 pages. (review fix (Sol), budget n/a)
- The user tries the links on a laptop and a phone; what they find goes into round 5.

## Not in round 4
- Population for provinces and regions; search; a URL per area; changes to the story text.
