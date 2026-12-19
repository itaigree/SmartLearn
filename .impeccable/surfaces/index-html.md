---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Surface brief: SmartLearn app (index.html), reading-first redesign

Scope: the whole app's visual world (dashboard, course map, lesson, dialogs). Visitor mode: Read for the lesson; Operate for the dashboard, course map and dialogs. Replaces the incumbent stock-Tailwind sky-blue look; product truth, content, functions and the accessibility/continuity work of v37-v43 stay.

Audience and job: curious Hebrew-speaking adults, phone first, short daytime sessions on the go (PRODUCT.md). Owner priorities: text comfort and always knowing where you are in the course. Light by default (daytime scene), with a night variant of the same world for evening reading (owner request, v71). Keep: the name SmartLearn; nothing else visual is binding.

Chosen direction: generic hiking trails (not the Israel National Trail; no trail-blaze symbol). Owner-approved through HTML mocks (lesson screen + course map).

Memorable moment: the course map, a winding route down the side, walked part solid, "you are here" as the current lesson's card.

Unresolved: none blocking. Mixed masculine/plural voice outside error copy is a later copy pass.

## Direction contract

THESIS: A course is a trail you walk one marked segment at a time; every screen shows the route and where you stand on it. Refuses the category default of white cards with progress bars and percent rings.

OWN-WORLD: Pale map ground (#f6f8f5) with faint topographic contour lines in frames, never behind reading text. Trail orange (#e2621b) for the walked route and done stops; trail blue (#1e5fa8) for "you are here"; deep forest ink (#1d2b24) for primary buttons (pill shaped) and display; dashed sage (#9fb3a6) for the route ahead. Suez One for course and lesson titles, Assistant for reading and UI, Rubik for numbers and small labels. Numbered round waypoints, start dot, finish flag, an "על המסלול" info board with a forest header strip.

STORY: The learner opens the app and sees their trails, the one in progress first with its next stop. On a course they read the map: what is behind them, where they stand, what comes next, with their level, style and notes on the info board. In a lesson the route strip above the title keeps their place, the text reads calmly, and the way forward is the next segment.

FIRST VIEWPORT: Lesson screen at 390px: map-ground header with contours, "→ המסלולים שלי" back link, small line "<course> · קטע N מתוך M", the lesson title in Suez One, then a winding route strip with numbered stops (walked solid orange, current ringed blue with "אתם כאן", ahead dashed). Below, a white reading column, 18px Assistant at 1.75 line height. Bottom bar: "הקטע הבא · N / <title>" and the forest pill "להמשיך במסלול ←" as the primary action.

FORM: Grounded candidate 1 of 7 (Israel National Trail maps, generalised to trails at the owner's request); presented as the pick card against the assigned notebook direction; seed:3e4a56ad44e7b36e.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
