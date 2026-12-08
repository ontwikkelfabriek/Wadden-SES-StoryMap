Review: 2 rounds · 0 blocker · 3 major · 12 minor found · 0 rejected
Sol: 3 rounds · adopted blocker/major per round 0,1,0 · 0 blocker · 7 major · 8 minor found · 1 rejected · 2 Claude checks · stopped: clean · 13 min
Each numeric review budget is a size target (tests not counted); a fix past twice its budget: build the smaller one, or say why in the commit or PR (a smaller fix that doesn't remove the case is a reason).

# Story map, round 5: room for the map on phones

**Problem.** On a phone, v4 (790dd3c) puts three things over the map at once when you tap an area (the user, 8 Dec
2026: "the popups on mobile leave the map with too little space with the text on top shown too. There's a popup and
legend, it's too much on mobile, think a better way"):
- the card, a sheet up to 35% of the screen high (v4/layers.js:194);
- the legend, up to 24% high, lifted above the card (layers.js:237, wadLegendRoom);
- the story's text box, which scrolls over the map and may stand anywhere on the screen (phones have no sticky box,
  layers.js:164).

Together they can cover 60-80% of the screen, and the camera has to squeeze the area into what is left.

Round 5 goes into `v5/` with new light and dark links and its own slider (v4 | v5); v2, v3, v4 and the root pages
stay frozen. Laptops stay as in v4: this round only changes phones (≤750 px wide).

**Standing user decisions:** taste is ours; every round a new folder, earlier ones frozen; smooth motion; draft
phase, so no screenshots, headless Chrome or images.

## 0. v5 folder
- Copy v4 to `v5/` (index.html, dark.html, config.js, layers.js); in both pages point the two scripts at `./v5/config.js` and
  `./v5/layers.js` (v4/index.html:183-184, dark.html:184-185; behind `<base href="../">` a plain copy would run v4's code). The
  README gets the v5 and v4 | v5 slider links (README.md:54-61). (review fix, budget ~6 lines)
- Markers as in round 4: `./v5/layers.js` in both v5 pages and absent from both v4 pages; `./v4/layers.js` still in both v4
  pages; a compare marker in both new slider pages.

## 1. One thing at a time: a "focus" mode while a card is open (phones)
Focus is one `wad-focus` class on `<body>`, and all its CSS sits inside `@media (max-width:750px)`; a resize across 750 px
(a phone turned sideways) closes the card, drops the class and flies back like the × (through padView, so the chapter's
view gets the padding for the new width), so a laptop-width view never keeps a hidden text box or the card's padding.
Tapping an area (or a column) on a phone switches to focus: the map gets almost the whole screen and the story steps
aside until you go back to it.
- **The text box fades out** (opacity 0 over 0.3 s, then `visibility:hidden`, so its links leave the tab order too) while the card is open. Scrolling the page by more
  than ~60 px, a chapter change, or the × closes the card and the text fades back: scrolling means "back to the
  story". A scroll-close flies back like the × (wadCardClose drops `wad-focus` before its fly-back at layers.js:780, so the
  legend is back when padView measures it) (otherwise wadFocus stays on and the view stays parked on the area with no
  drift, layers.js:775-781); a chapter change still closes without flying back. A scroll-close right at a chapter edge
  starts that fly-back and the next chapter's own flight then takes over: accepted, it ends in the right view. A sideways swipe on the card doesn't scroll (v4's `touch-action: pan-y` and swipe rule stay).
- **The legend hides** while the card is open and returns when it closes. The card already carries the chapter's
  colour and the column in focus is lit, so the key isn't needed for that moment. wadLegendRoom then only has the
  credits to make room for (v4's card term goes).
- **The card becomes a compact strip** at the bottom, about 96 px high: the name, the one main number with its unit
  ("1,181 km²"; in the people chapter and on explore's population blocks people per km², layers.js:705), "324 of 329 along the coast" with ‹ ›, and the ×. Tapping the strip (a real `<button>` with
  `aria-expanded`, apart from × and ‹ ›) opens the full card (the figures, the bar row; at most 45vh: its top row with
  the title, × and fold control stays put and only the details below scroll, `overflow-y:auto`); tapping its top folds it back; opening or folding re-eases the camera with the new bottom padding when `wadFocus` is on (a municipality or region
  the camera went to; explore keeps the reader's view, layers.js:793, and plates and explore spots never moved it), so
  the area stays above the card. Opening and
  folding are taps only: a vertical drag would scroll the page and close the card. The strip gets `touch-action:none`
  (its sideways swipe already runs in JS, layers.js:878-883), the open card's scrolling details part keeps `pan-y` with
  `overscroll-behavior:contain` on that same element. (review fix, budget ~2 lines) The strip's title is one line with an ellipsis (long names such as "(one of 2 with this name)"
  would wrap). It opens as the strip on a new tap; ‹ › keep whichever
  state it is in (wadCardShow resets the class on every show, layers.js:744, so that state is kept in a variable).
  The strip's main number is the one on the column's label: km² for regions and municipalities, people per km² in the
  people chapter (as the label and bar row, layers.js:712/792); the head count is in the open card. Explore spots'
  strip shows the title and the plate rows (no number).
- **The camera** now pads only for what is really there: top 10, bottom = the card's height + 18 (the strip or the
  open card, which sits 8 px above the screen's edge, layers.js:194), left and right 10. v4's free-gap calculation around the text box (§1 of round 4, about 11 lines) goes,
  since the text box is hidden in focus. With the strip the area sits in the middle of ~85% of the screen.
- Compare plates and explore spots get the same strip (no ‹ ›). In explore the layer toggles live in the legend, so
  they are hidden while a card is open; closing the card brings them back.

## 2. A smaller legend on phones when no card is open
- On phones the legend shows, folded: its first line (the badge row, "Narrow · 23,614 km²"; "Legend" where a chapter has
  no badge, layers.js:107/170) with a ▾, and one line of colour swatches (up to 6, no text): about 50 px. Tapping that
  first line opens the full legend (as v4, up to 24%); tapping the title row again folds it (taps on the
  explore toggles or "Back to the story" don't). The folded/open state lives in a variable, since setLegend rewrites
  the legend on every chapter and at the footer (layers.js:107, 410). The explore
  chapter opens it unfolded (its toggles are the point there); leaving explore folds it again.
- The badge row stays (it is the phone's chapter marker, layers.js:170).
- padView's phone padding for the chapter views (bottom 20% of the screen, layers.js:305, sized for the 24vh legend) drops
  to the room below the legend's top edge + 8 px (`innerHeight - legend.getBoundingClientRect().top + 8`, so the credits' lift
  counts too; a hidden or empty legend, `#legend:empty{display:none}` at layers.js:213, has no box and a top of 0, so then
  the bottom is 10 px, never the whole screen; review fix (Sol), budget ~3 lines) at the moment of the flight (folded about 66 px, 8-10% of a 667-844 px screen;
  open or in explore its real height), so each chapter's subject gets the room the smaller legend frees and an open legend
  still gets its room; opening or folding the legend doesn't move the camera. The template
  runs the chapter's legend callback only after the flight has started (index.html:407 wadMove, :424 callback), so it would
  measure the previous chapter's legend (empty after a photo page, folded on the way into explore): wadMove runs the
  chapter's callback itself, after `wadActive`, the badge and the credits are set (right after layers.js:357: setLegend
  reads `wadBadge`, :103, and wadCredits lifts the legend, whose `bottom` has a 0.5 s transition, :227; run before them,
  the measure would miss the lift and show the old badge; review fix (fresh check), placement only; the lift happens once,
  on the first map chapter, whose legend was empty and `display:none` when wadCredits moves it, so no transition runs and
  the measured top is final) and before the
  flight (:360); setLegend running
  twice is harmless (the only callbacks are `legend_<id>` and `legend_none`, layers.js:114-116, which only set the legend).
  (review fix (fresh check), budget ~1 line)

## 3. The slider: v4 | v5
- `v5/compare.html` and `v5/compare-dark.html`, copied from v4's (with 790dd3c's fix: the frames observe against their
  own viewport), with v4 on the left and v5 on the right.

## 4. Checks (no screenshots, no images)
- `node --check` and a `tools/check-round5.mjs` (round 4's script with a folder of v5: without the wadPadFor name and checks that §1
  removes, check-round4.mjs:28 and :83-87, and with the v4 | v5 frames instead of v3 | v4, :100; plus a check that the new
  phone padding, a pure top-level function, stays inside the screen; README.md:61 gets its line), with `D:/projects/claude-tv/.node/node.exe`. (review fix, budget ~6 lines)
- A layout check by reading the page, not looking at it, run before the push: a small static server (node, on
  127.0.0.1, serving the repo; stopped afterwards) and a test page, both committed in `tools/` (as the global rule wants made
  files in the repo, and round 6 can reuse them),
  and a visible Claude in Chrome tab (a hidden tab stops the camera animation), closed afterwards. The test page frames v5 at 390×844 (a phone) and, through
  the same-origin frame, scrolls to the municipalities chapter, opens a card with a synthetic map click at a point that hits an area (`map.project(wadSets.narrow.items[i].at)` in the
  frame, for an `i` whose point lies inside the canvas, then `map.fire('click', {point, lngLat, originalEvent})`), checks the chapter padding's bottom against the legend's top edge
  on entry to the first map chapter after a photo page (empty legend before) and to explore (folded legend before), and reads the
  DOM: the text box's opacity is 0, the legend is hidden, the strip is ≤ ~110 px, the camera padding's bottom matches
  the strip, and the selected area's screen point lies in the free part above the strip. Then it scrolls 100 px and
  checks the card closed and the text and legend came back; then it opens a card again, taps the strip and checks the
  open card stays ≤ 45%. Each measurement waits for the camera to stop (`moveend`, listened for before an action that starts a flight; for one
  that doesn't, only the DOM state) and the 0.3 s fade to end. The two chapter-padding cases run first and apart; the card
  checks then return to municipalities and wait for its flight to end. (review fix (Sol), test only) It also
  reads both slider pages' frame URLs (v4/index.html | v5/index.html, and the dark pair).
- The freeze check: nothing in v2/, v3/, v4/, the root pages or data/ changes.
- Push; the six links give 200 with the right markers.
- The user tries it on their phone.

## Changed after the build (the user, 8 Dec 2026)
- The phone card opens with its details by default, not as the strip. Folding it or opening it again is kept for every
  next card: by swipe, ‹ ›, or a new tap. Changed in v5 itself, at the user's request.
- The first map chapter (why) has no legend: its one blue area is named in the text. A legend of one key is never
  folded on phones (folded it was a lone swatch with no words).

## Not in round 5
- Laptop changes; new data; changes to the story text.
