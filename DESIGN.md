---
name: SmartLearn
description: Personal Hebrew courses drawn as hiking trails; every screen shows the route and where the learner stands on it.
colors:
  map-ground: "#f6f8f5"
  paper: "#ffffff"
  mist: "#eef3ef"
  hairline: "#dbe5dd"
  field-line: "#c3d0c6"
  trail-topo: "#d2dcd4"
  trail-sage: "#9fb3a6"
  muted-green-gray: "#5a7264"
  secondary-green-gray: "#4b6356"
  trail-moss: "#3c5246"
  trail-board: "#2f4a3c"
  forest-ink: "#1d2b24"
  forest-night: "#0b140f"
  trail-orange: "#e2621b"
  trail-ember: "#c2520f"
  trail-rust: "#9a4612"
  trail-rust-deep: "#7d3810"
  trail-dawn: "#f8d9c6"
  trail-blue: "#1e5fa8"
typography:
  display:
    fontFamily: "Suez One, serif"
    fontSize: "2.25rem"
    fontWeight: 400
    lineHeight: 1.25
  display-phone:
    fontFamily: "Suez One, serif"
    fontSize: "1.75rem"
    fontWeight: 400
    lineHeight: 1.25
  headline:
    fontFamily: "Suez One, serif"
    fontSize: "1.625rem"
    fontWeight: 400
    lineHeight: 1.375
  title:
    fontFamily: "Suez One, serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.375
  body-lesson:
    fontFamily: "Assistant, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.75
  lesson-heading:
    fontFamily: "Assistant, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.3
  body-ui:
    fontFamily: "Assistant, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.375
  body-field:
    fontFamily: "Assistant, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Rubik, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.33
  stop-number:
    fontFamily: "Rubik, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1
    fontFeature: "tnum"
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  xl: "12px"
  2xl: "16px"
  full: "9999px"
spacing:
  gutter-phone: "20px"
  gutter-tablet: "32px"
  gutter-desktop: "40px"
  card: "20px"
  board: "12px"
  measure: "40rem"
  target: "44px"
components:
  button-primary:
    backgroundColor: "{colors.forest-ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.full}"
    padding: "0 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.forest-night}"
    textColor: "{colors.paper}"
  button-outline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.forest-ink}"
    rounded: "{rounded.full}"
    padding: "0 20px"
    height: "44px"
  button-outline-hover:
    backgroundColor: "{colors.mist}"
  button-done:
    backgroundColor: "{colors.trail-rust}"
    textColor: "{colors.paper}"
    rounded: "{rounded.full}"
    padding: "0 20px"
    height: "44px"
  tutor-disc:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.forest-ink}"
    rounded: "{rounded.full}"
    size: "44px"
  topic-chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.trail-moss}"
    rounded: "{rounded.full}"
    padding: "0 16px"
    height: "44px"
  field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.forest-ink}"
    rounded: "{rounded.lg}"
    padding: "0 12px"
    height: "44px"
  course-card:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.2xl}"
    padding: "{spacing.card}"
  continue-card:
    backgroundColor: "{colors.forest-ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.2xl}"
    padding: "{spacing.card}"
  info-board:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.xl}"
  info-board-header:
    backgroundColor: "{colors.trail-board}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    padding: "6px 12px"
  here-card:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.xl}"
    padding: "{spacing.board}"
  stop-done:
    backgroundColor: "{colors.trail-ember}"
    textColor: "{colors.paper}"
    typography: "{typography.stop-number}"
    rounded: "{rounded.full}"
    size: "28px"
  stop-here:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.trail-blue}"
    typography: "{typography.stop-number}"
    rounded: "{rounded.full}"
    size: "36px"
  stop-ahead:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.trail-moss}"
    typography: "{typography.stop-number}"
    rounded: "{rounded.full}"
    size: "28px"
  dialog:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.2xl}"
---

# Design System: SmartLearn

## Overview

**Creative North Star: "The Marked Trail"**

A course is a trail walked one marked stop at a time. The system is drawn from hiking-map material: a pale green-white map ground, faint contour lines, a forest-green information board, and a route line that turns from dashed sage to solid orange leg by leg as the learner finishes lessons. Its one job on every screen is to show the route and where the learner stands on it, replacing the category's progress bars and percent rings with a picture of a path. These are generic hiking trails, not any specific national trail, and the system carries no trail-blaze symbol.

The world is a daytime map by default, with a night variant of the same trail (see Night below). It is Hebrew-first and right-to-left: routes run right to left like the text, starting at the right edge. Reading is protected from the map. The lesson body sits in a plain white column at a calm 18px with generous leading, and contours, colour and route graphics stay in frames: the course-map header, the lesson header, the course-map route area and the first-run trailhead drawing. They never sit under the lesson's paragraphs or under intro text.

Density is phone-first and unhurried: one column at 390px, wide gutters, 44px targets everywhere, and a bottom bar that always names the next stop. Depth is quiet: white cards with a hairline ring and a small shadow on the map ground, with forest-ink as the one heavy surface.

**Key Characteristics:**
- Pale map ground (#f6f8f5) with faint topographic contours in four frames only: course-map header, lesson header, course-map route area, first-run trailhead.
- Route language everywhere progress appears: start dot, numbered round stops, finish flag, finished legs solid orange, the rest dashed sage.
- Trail blue is reserved for "you are here" and focus.
- Forest ink pill buttons; Suez One titles; Assistant for reading; Rubik for numbers and small labels.
- The gray scale is retinted green-gray, so no neutral in the app is a cold blue-gray.

## Colors

A muted forest palette on pale map paper, lit by two trail-marking accents: orange for the walked route and blue for the walker.

### Primary
- **Trail Orange** (trail-orange): the walked route. Solid route lines on the course map, the lesson route strip and the mini routes; done dots in mini routes; the flag on the finish marker and the dot in the app mark. A line and fill colour only: at 3.5:1 against white it never carries text.
- **Ember** (trail-ember): the text-bearing orange. Numbered done stops (white numerals on ember, 4.66:1) and the "Learn" half of the wordmark on the white header.
- **Rust** (trail-rust): the deep orange for small text and solid controls. The "נעשה" status on done stops and the filled "הושלם" button.
- **Rust Deep** (trail-rust-deep): hover on rust surfaces only.
- **Dawn** (trail-dawn): the text-selection tint, with forest-ink text. Never a surface or a state.

### Secondary
- **Trail Blue** (trail-blue): "you are here". The ringed current stop, the "אתם כאן" label, its 12% blue halo, and every focus ring. It appears nowhere else as meaning.

### Neutral
- **Map Ground** (map-ground): the page ground under the dashboard, the course map and the lesson header. Also the body background.
- **Paper** (paper): cards, dialogs, the lesson reading column, the bottom bar, fields.
- **Mist** (mist): hover fills, the tutor avatar disc, blockquote and table-head fills in lessons, chip fills on the dark card.
- **Hairline** (hairline): card rings, header and bar borders, table and blockquote rules.
- **Field Line** (field-line): field and chip borders.
- **Contour** (trail-topo): contour strokes drawn into the course-map header, the lesson header and the first-run trailhead. The tiled pattern under the course-map route uses the lighter trail-contour so it stays texture behind the stop rows.
- **Sage** (trail-sage): the route ahead (dashed), rings of stops not yet reached, scrollbar thumb, underline decoration on the questions link. Graphic only (2.2:1), never text.
- **Muted Green-Gray** (muted-green-gray): the lightest text colour allowed, used for placeholders, version tag and secondary meta (5.2:1 on white, 4.9:1 on map ground).
- **Secondary Green-Gray** (secondary-green-gray): supporting copy and quiet text buttons.
- **Moss** (trail-moss): labels and summaries on the map: course meta line, info-board terms, stop summaries, ahead-stop numerals.
- **Board Green** (trail-board): the header strip of the "על המסלול" info board.
- **Forest Ink** (forest-ink): all body and title text, primary buttons, the code block ground, the start dot and the flag pole.
- **Deep** (trail-deep): the surfaces that stay dark at night too: the continue card, the learner's own question in the tutor, the app mark tile. Equal to forest ink by day; hover is trail-deep-hover (forest night by day).
- **Forest Night** (forest-night): hover state of forest-ink surfaces.

Two functional state hues outside the world remain from the incumbent build: amber-700 for "waiting for retry" status and red-700 for destructive actions and errors. They are legible and consistent but are stock Tailwind hues, not part of the trail palette. Use only the -700 steps: the waiting clock icons, waiting status text, error icons, the blocked-notifications hint and destructive text buttons. Loading spinners are moss, and the full-screen loader is a moss arc on a mist ring; neither is ever orange or blue.

### Named Rules
**The Walked-Is-Orange Rule.** Orange means ground already covered: done stops and the leg leading into each finished lesson, wherever it is on the route (lessons can be finished in any order, so the orange can come in pieces). On the course map and the mini routes the leg to "you are here" stays sage until that lesson is done. Inside a lesson the learner has walked that far, so in the lesson route strip the leg into the open lesson is orange too, and its stop fills with ember as far as the lesson was read. Nothing else unfinished is ever orange, and orange is never used for decoration or calls to action.

**The One Walker Rule.** Trail blue marks exactly one thing per route, the current stop, plus focus rings. A second blue element on a route screen breaks the map.

**The One Source Rule.** Every colour is defined once, in `tailwind.config.js`. Markup uses the utilities (`text-trail-moss`, and `fill-*` / `stroke-*` on SVG shapes, including SVG built in JS); the hand-written CSS uses the generated variables (`var(--trail-ink)`, `var(--slate-200)`). Only white is written as a literal. A hex code anywhere else is a bug.

**The Night Trail Rule.** Night is the same map after dark, not a second design. Every token keeps its name and role and takes a night value: paper and ink swap, the green-gray scale inverts, and the accents lighten until text on them and in them holds 4.5:1. The route language is unchanged: orange walked, dashed sage ahead, one blue walker.

**The Retinted Gray Rule.** Every neutral comes from the green-gray scale. Tailwind's stock slate is overridden in the config, so `slate-*` utilities already render green-gray; never paste a cool gray hex.

### Night
A forest at night, for reading in the evening or in the dark. Settings > מראה offers "לפי המכשיר" (the default: follows the device's dark mode, live), "בהיר" and "כהה"; the choice is kept on the device (`smartlearn_theme`) and applied by a script in the head before the first paint, so a dark phone never flashes white. The values live beside the day ones in `tailwind.config.js`; the main ones:
- **Ground** #0e1712 and **paper** #16211b: green-black, the paper a step lighter so cards still sit on the map. Mist #1f2d26, hairline #2c3c33, field line #44584c.
- **Ink** #e4ece6, a soft green-white (13.8:1 on paper, not pure white). Moss #b5c6ba, secondary #a3b7aa, muted #8fa597 (6.3:1 on paper, still the lightest text).
- **Inverted surfaces:** primary pills, the selection bar, the toast and status chips turn light with paper (dark) text. Ember #f0935c and rust #f5a879 turn light the same way, with paper numerals and labels on them.
- **Kept dark:** the continue card and the learner's tutor bubble (trail-deep #1f3a2d), the info-board strip (#2c4a3a), each with white text, and the app mark.
- **Accents:** trail orange #ea7434, trail blue #7ab1ef (7.4:1 on paper; the halo follows it), selection dawn #5c3218. Red-700 #f39a91 and amber-700 #efb764 for errors and waiting.
- **Code** sits in a well darker than the page (ground with a hairline), not a light slab. The scrim behind dialogs is black.
- Native controls follow `color-scheme`, and the browser bar takes the paper colour.

## Typography

**Display Font:** Suez One (with serif)
**Body Font:** Assistant (with sans-serif)
**Label/Mono Font:** Rubik (with sans-serif) for numbers and small labels; ui-monospace for code
**Loading:** all three are self-hosted in `fonts/` (Hebrew, Latin and Latin Extended subsets) with `font-display: swap`, and the service worker caches the Hebrew and Latin files on install, so the trail type holds offline from the first launch.

**Character:** Suez One is a sturdy Hebrew slab that reads like a painted trail sign; Assistant is soft, open and comfortable at length; Rubik's rounded, even numerals suit stop numbers and counters.

### Hierarchy
- **Display** (Suez One 400, 1.75rem on phones rising to 2.25rem at 640px+, 1.25): course title on the course map; first-run question "מה בא לך ללמוד?" (to 2.25rem).
- **Headline** (Suez One 400, 1.625rem rising to 1.75rem, 1.375): the lesson title in the lesson header, clamped to two lines; folds away while reading.
- **Title** (Suez One 400, 1.25rem, 1.375): course-card titles, the continue card's lesson title, dialog titles, the wordmark.
- **Lesson body** (Assistant 400, 1.125rem, 1.75, measure 40rem): paragraphs and lists in the lesson (lists at 1.7). Lesson h2 is Assistant 700 at 1.25rem/1.3, h3 Assistant 700 at 1.125rem.
- **UI body** (Assistant 400-600, 0.875-1rem): forms, dialogs, summaries, settings. Fields are 16px on phones so iOS does not zoom, 14px from 640px.
- **Label** (Rubik 500-600, 0.75-0.8125rem): the course line in the lesson header, "השיעור הבא · N", stop status lines, "התחלה" / "סוף המסלול" / "אתם כאן", the info-board header, card progress lines. Nothing in the interface is set below 12px.
- **Stop numerals** (Rubik 600, 0.75-0.8125rem, tabular): numbers inside route stops.

### Named Rules
**The Sign, Path, Number Rule.** Suez One names things (courses, lessons, dialogs), Assistant carries reading and controls, Rubik carries counts and route labels. Suez One is never used for running text or buttons; Rubik is never used for paragraphs.

**The Calm Column Rule.** Lesson text is 18px at 1.75 line height inside a 40rem measure on white. Do not shrink it to fit more on screen.

## Layout

Phone first at 390px, one column. Side gutters are 20px on phones, 32px from 640px and 40px from 768px in the lesson; the dashboard uses 16 / 24 / 32px. The lesson column and its header and bottom bar share one centred width (about 45rem) so the title, route strip, text and next-stop bar line up. The course map is a single column capped at 48rem.

The dashboard leads with the continue card (max 48rem), then "הקורסים שלי", then a course grid of 1 / 2 / 3 columns at 768px / 1024px with 24px gaps, on plain map ground with no contours. With no courses, the first-run section (max 36rem) asks for a topic, offers example chips, and ends with the trailhead drawing below the chips.

The course map is a vertical route: a 44px marker lane on the right holds the start dot, alternately offset stops (±6px so the line winds) and the finish flag; titles and summaries run beside it. The current stop expands into a white "you are here" card with the primary action inside it.

The lesson screen stacks a map-ground header (course line, title, route strip), a scrolling white reading column and a fixed bottom bar. From 768px the tutor becomes a 320px (384px at 1024px) side panel; below it the tutor is a 70dvh bottom sheet opened from the disc in the bar.

Every interactive target is at least 44px; small visual stops sit inside 44px hit areas.

## Elevation & Depth

Mostly flat with tonal layering: white paper sits on pale map ground, separated by a 1px hairline ring and a small soft shadow. Shadows grow only for surfaces that float above the page (dialogs, the mobile tutor sheet, the selection bar). The forest-ink continue card gets its weight from tone, not lift.

### Shadow Vocabulary
- **Resting card** (`box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05)`): course cards, the info board, the "you are here" card, primary buttons in dialogs.
- **Card hover** (`box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)`): course cards on hover.
- **Floating** (`box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)`): dialogs and the phone selection bar.
- **Sheet** (`box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.25)`): the tutor bottom sheet on phones only.
- **Here halo** (`box-shadow: 0 0 0 8px rgba(30,95,168,0.12)`, 7px in the route strip): a soft blue ring around the current stop; a halo, not a lift.

### Named Rules
**The Paper-On-Map Rule.** Depth comes from white paper on map ground with a hairline ring. Reach for a bigger shadow only when a surface truly floats over the page.

## Shapes

Round and soft, like waypoints and painted signs. Everything a learner presses to move along the trail is a full pill or a circle: primary and outline buttons (including "קורס חדש"), topic chips, status chips, the tutor disc, the tutor quick-action buttons, every route stop. Containers have generous corners: 16px for course cards, the continue card and dialogs; 12px for the info board, the "you are here" card, blockquotes and the selection bar; 8px for fields, code blocks and small icon buttons; 4px only for scrollbar thumbs and the technical-details box in a tutor error.

Route geometry is curved, never straight: cubic segments between stops, a gentle two-height wave in the lesson strip, a fixed five-knot winding curve in mini routes, round caps on every line. The ahead route is dashed (5 / 7 on the map and strip, 3 / 4 on mini routes); the walked route is solid and heavier (4.5px against 3px). The finish is a small flag on a pole; the start is a 12px forest dot.

## Components

### Buttons
Confident forest pills, one per view as the way forward.
- **Shape:** full pill, 44px tall (48px beside the first-run field), 20px side padding.
- **Primary:** forest ink with white Assistant semibold text; hover deepens to forest night. Labels say where they go, with a leading-arrow icon: "לשיעור הבא - <title>" in the lesson bar, "לשיעור" on the map's "you are here" card.
- **Outline:** white with a 1px forest-ink border and ink text; hover fills mist. Used for "סימון כהושלם" and for "קורס חדש" on the dashboard.
- **Done:** filled rust with white text ("הושלם"); hover darkens to rust deep.
- **Secondary outline:** white with a field-line border and ink or forest text; hover fills mist. A full pill, 44px. Used for utilities inside dialogs (calendar, backup, "סגירה", paste key, open AI Studio).
- **Ghost:** no border, secondary text, hover fills mist; still a full pill so the hover fill has the same shape ("ביטול", "חזרה", "סיום" in reorder).
- **Text buttons:** moss or secondary green-gray Assistant 500 at 14px with a small icon, 44px minimum height (reminder, NotebookLM export, back links). Destructive text buttons use red-700 ("מחיקת הקורס", "ביטול הבקשה").
- **Focus:** 2px trail-blue outline at 2px offset.

### Chips
- **Topic chip:** white pill, 1px field-line border, moss text at 14px, 44px tall; hover turns border and text forest ink; 2px trail-blue focus outline.
- **Lesson status chip:** on the course map, "מוכן לקריאה" / "באמצע הקריאה" sit in a forest-ink pill with white bold 12px text; other states are plain coloured text.
- **Status chip on the continue card:** white at 15% on forest ink, white text, pill.

### Cards / Containers
- **Reorder mode:** cards turn to dashed sage outlines and the corner holds two 44px mist buttons, "להקדים" and "לדחות" (named with the course). Arrows point up / down in the phone column and right / left along the RTL grid from 768px. Focus stays on the moved course and its new place is announced ("מקום 2 מתוך 3").
- **Course card:** white, 16px corners, hairline ring, resting shadow, 20px padding. Suez One title, a mini route, then a Rubik line "N מתוך M הושלמו" and the target level. The whole card is one stretched button; hover lifts to the hover shadow; keyboard focus draws a 2px trail-blue ring.
- **Continue card:** trail-deep, 16px corners, white text. Rubik line "<course> · שיעור N מתוך M", Suez One lesson title, a 44px translucent arrow disc, a dark-mode mini route (white ring for the current stop, the same one as on the course map, also when the card reopens another lesson; translucent white for ahead) and a status chip.
- **Backup card:** on the dashboard, under the continue card and as wide: white, 16px corners, hairline ring, no shadow. "הקורסים שמורים רק במכשיר הזה" in Assistant semibold 16px, one sentence at 14px, an outline pill "שמירת גיבוי" and a text button "לא עכשיו". It comes up after two finished lessons with no backup, and again after five more; not in reorder mode.
- **Course continue button:** the same card at the top of every course page, between the title and the info board and as wide as the board (max 28rem), for that course only. The action is the headline, in Assistant bold 18px: "המשך מאיפה שהגעתם", or "התחלת הקורס" before any lesson was opened. Under it "שיעור N: <title>" at 14px and the status chip. No mini route, since the whole route is drawn below. Gone once every lesson is done, and in print.
- **Course notes button:** under the continue button and as wide: white, 1px forest-ink border, 16px corners, so it reads as the second action. A pen icon (the one in the lesson bar), "הערות להמשך הקורס" in Assistant semibold, and under it the latest note in quotes, up to two lines, or "מה לשנות בשיעורים הבאים? כותבים כאן." The number of notes sits in a mist pill at the left end.
- **Lesson blockquote and tables:** mist fill, hairline rules, 12px corners on blockquotes.
- **Code:** forest-ink ground with mist text, 8px corners, left-to-right inside the right-to-left page.

### Inputs / Fields
- **Style:** white, 1px field-line border, 8px corners, 44px tall (48px on first run), forest-ink text, muted green-gray placeholders.
- **Focus:** border and a 1px ring in trail blue.

### Navigation
- **App header:** white, hairline bottom border, 64px tall. The browser and installed-app chrome match it: theme colour paper (white by day, set from the theme at night), app background map ground. App mark is the S-trail: a forest-ink 8px-rounded tile holding a white S-shaped trail (the S of SmartLearn) from an orange start dot to a small orange flag. The same mark, full-bleed on forest ink at 72% scale, is the home-screen and favicon icon (icon-trail-192.png, icon-trail-512.png; manifest lists each for both "any" and "maskable"), and a white silhouette of it on transparent (icon-trail-badge.png) is the notification badge; the wordmark is Suez One "Smart" in ink and "Learn" in ember, with a small muted version tag. Back link and settings sit on the other side as 44px text and icon buttons.

- **Header row under large text:** the mark and name are one home link (`aria-label` "SmartLearn - לדף הבית", 44px minimum); the build number sits beside the name, outside the h1. The row never wraps and never pushes a control off-screen: when it overflows (Android font size, a 320px phone with the back button showing) the name and build number give way first (hidden from sight, still read aloud), then the back button's words, leaving its arrow. Back and settings are always on screen at 44px.
- **Lesson tools on phones:** the selection bar's three actions, the tutor's focus actions and the send disc are 44px tall, 14px text; small × buttons (clear selection, delete note) are 44px squares pulled into their box's padding so the box doesn't grow. The tutor field is 16px so iOS doesn't zoom on focus.

### Course-Map Route (signature)
The course page drawn as a trail. The route is measured, not drawn by hand: after layout, every marker (start dot, each stop, finish flag) reports its centre and a single SVG path is threaded through them with alternating sideways bulges, so it follows the real text heights and redraws on resize and after fonts load. A dashed sage line (3px) runs the whole length; a solid orange leg (4.5px) overlays it into every finished lesson's stop.
- **Start:** 12px forest-ink dot labelled "התחלה" in Rubik.
- **Done stop:** 28px ember circle with a white Rubik numeral; status "נעשה" in rust.
- **Current stop** (the one after the furthest finished lesson; opening a lesson doesn't move it): 36px white circle, 3.5px trail-blue ring, blue numeral, blue halo; its row becomes the "you are here" card (white, 12px corners, hairline ring, resting shadow) with "אתם כאן · <status>" in blue and the primary pill.
- **Ahead stop:** 28px white circle with a 2px sage ring and a moss numeral; status in moss (amber-700 while waiting for a retry).
- **Finish:** an orange pennant on an ink pole, labelled "סוף המסלול".
- **Each row:** title in Assistant bold as a stretched button, summary in moss, and an inline "סימון כהושלם" / "ביטול הסימון" text button.

### Info Board "על המסלול"
A trailhead sign: white card, 12px corners, hairline ring, resting shadow, max 28rem, with a forest board-green header strip in Rubik white. Inside, a two-column term list (moss terms, ink semibold values): level, style, progress, and once something was asked in the course, its questions as a 44px button with a sage underline. Each fact is said once: the Rubik line under the course title gives the size ("6 שיעורים"), the board gives progress ("2 הושלמו, 4 שיעורים לפניכם", "עוד לא הושלם אף שיעור" once a lesson was opened, "עוד לא התחלתם" before that).

### Lesson Route Strip
The route in the lesson header, 74px tall. Up to 7 stops are shown; in longer courses a window of 7 centred on the current lesson, with short dotted sage stubs at either end showing the trail continues. Stops sit on a two-height wave from right to left, with a solid orange leg into each finished lesson's stop and into the current one (the leg into the first shown stop is not drawn): done stops 26px ember, current 32px white with blue ring and halo and "אתם כאן" beneath. A 28px ember fill, 2px of paper between it and the ring, covers the current stop from right to left as the lesson is scrolled: empty at the top, full when the last line of the text comes into view (the quiz doesn't count), back when scrolling back, empty while the lesson is still being written. The numeral is blue on the paper and white on the fill, split where the edge passes. A finished lesson's stop is always full, ahead 26px white with sage ring. Each stop is a 44px button that opens that lesson; the current one is `aria-current="step"`. The strip is 58px plus one line of label text tall, so "אתם כאן" keeps its room under the stops as the text grows.

### Mini Route
A small non-interactive route on course cards and the continue card, spanning the card width (320 x 32 viewBox). The trail keeps one gentle winding shape whatever the number of lessons: a smooth curve through five fixed knots, starting on the right. A wave per lesson turned long courses into a zigzag chain. Lessons sit at equal distances along the curve. The curve is dashed sage; the leg into each finished lesson is solid orange, cut from the same path with a dash (the first lesson has no leg into it, only its done dot). The next lesson is ringed in blue (white on the dark card). Courses of up to 12 lessons get a dot per lesson. Longer courses show only the first and last lessons, a small marker every 5 lessons, and the ringed current one, so a 30-lesson course still reads as a trail. It replaces progress bars.

### Route Walk
When a lesson is finished, the orange leg into its stop draws in from the previous stop instead of appearing at once. That happens wherever the route next shows it: in the lesson route strip on arriving in a lesson that isn't done (its leg is walked by arriving, also with "לשיעור הבא"), on the course map after "סימון כהושלם" there or on returning from a lesson, and on the dashboard's course card and continue card. Several legs finished since a route was last seen draw in one after another, in route order. 200ms delay, then 600ms for one leg up to 1200ms in all (linear between legs, the last on cubic-bezier(0.25, 1, 0.5, 1)). Stops and the "you are here" ring take their new state at once; only the line moves. What each route last showed is remembered for the visit only, so opening the app, resizing, redrawing and undoing never play it. Reduced motion shows the new leg at once.

### Arrival (a finished course)
Finishing the last lesson is the one celebrated moment, and it is told in the route's own language, not with confetti. The leg from the last stop into the finish flag turns orange like any finished leg; when it is new, or the map opens from the lesson that ended the course, the course map scrolls smoothly down to the flag, and a new leg draws through the last stop into it. The finish label becomes "הגעתם לסוף המסלול" in ember, the header reads "N שיעורים · המסלול הושלם" and the info board "כל השיעורים הושלמו". The toast says "הגעתם לסוף המסלול. כל הכבוד!" with undo. On the dashboard a finished course's mini route is orange end to end with a small flag planted at its end (in place of the last dot), and its status line is "המסלול הושלם" in ember with a checkered-flag icon. The map keeps 7rem of ground at its end so the toast never covers the arrival. Under reduced motion nothing draws or scrolls: the map opened from the last lesson is at the flag from the start, and a lesson marked on the map itself leaves it where it is.

### Follow-up Card "קורס המשך"
Right under the finish flag, only while every lesson is done: paper, 12px corners, hairline ring, resting shadow, max 28rem, lined up with the stops' text and out of the marker lane. One line in Assistant semibold, "רוצים להעמיק עוד בנושא הזה?", and the primary pill "קורס המשך" with a forward arrow, beside each other where there is room. It has no marker, no blue and no line leading to it: the route ends at the flag. It leaves with the first lesson that is un-marked, so it is never on the map together with "אתם כאן", and it isn't printed. Its padding is in px, so with large text the room goes to the words.

The pill opens the new-course form as "קורס המשך": the same topic, learning style and number of lessons, the target one step up, and the starting level one step above what the finished course aimed at (never below where it started). A quiet line above the fields says which course it continues and that the syllabus builds on it instead of repeating it. Over a syllabus that waits for approval a second line names that one and says it stays until the new one arrives, and the way out is "חזרה לסילבוס". When a request is on its way, or this course's follow-up already waits for approval, the pill opens that instead, and a toast says so when it is about another course. A request made in another window has its own neutral state in the dialog and on the dashboard card, with a window icon in place of the amber clock: it was asked for there, it will appear here when it is ready, and "לבקש מכאן" sends it from here, for when that window is gone. While another window works on a syllabus that isn't the one waiting here, nothing opens and a toast says so. "קורס חדש" never opens with a follow-up's values: it brings back what was typed there before.

### Folding Lesson Header
The map-ground lesson header with contour lines. A quiet 44px expand icon (trail-moss, 8px corners) sits at the left end of the course line, pulled into the header's top padding and layered above the route strip so the stops never take its taps; it opens Full Screen. Once the reader scrolls past 48px the title folds away (grid rows to 0 and fade, 220ms on cubic-bezier(0.16, 1, 0.3, 1)) and returns above 12px; the course line and the route strip stay. Reduced motion turns the fold into an instant switch.

### Bottom Bar with Tutor Disc
A white bar with a hairline top border under the reading column, its controls at the left end. One primary pill names where it goes: "לשיעור הבא - <next lesson's title>" with a leading arrow. It also marks the current lesson done when it was written and shown (never while it is being written or failed), with an undo toast. On the last lesson it becomes "סיום המסלול" with a checkered flag (marks it done, then the course map), or "למפת הקורס" once done. A long title wraps inside the pill, up to three lines, never cut mid-word; the pill's padding and gaps are in px so that with large text the room goes to the words. On phones, a 44px white disc with a 2px forest-ink ring opens the tutor sheet; it never shrinks. On the pill's other side from the tutor disc (to its right, so the pill sits between them), a 44px white disc with a 1px hairline ring and a moss pen icon ("הערה להמשך הקורס") opens the course-notes dialog from anywhere in the lesson, on phones and wide screens; its lighter ring keeps it apart from the tutor. The notes card at the end of the lesson stays. The end of the lesson also has its own way forward, right beside "סימון כהושלם" / "הושלם": a 44px ink pill "לשיעור הבא" (or "סיום המסלול") that does the same as the bar's, for full screen, where the bar is hidden. It leaves out the title for lack of room (its accessible name has it), and is gone once the last lesson is done. With large text on the narrowest phones the pill's label can reach its three-line clamp sooner.

### Full Screen "מסך מלא"
Only the lesson: the app header, the lesson header, the bottom bar and the tutor's sidebar are removed (`body.is-reading`), and the reading column fills the screen. A tap or click on the lesson toggles it, as do the header's expand icon, Esc (out) and the tutor (out). The lesson's name, which the hidden header carried, stands at the top of the column instead: the Rubik moss line "שיעור N מתוך M" and the title in Headline, unclamped. Taps on links, buttons, code blocks, tables, the quiz and the end-of-lesson area don't count (on the loading screen a tap only leaves full screen, never enters it), nor does the tap that clears a selection; a finger toggles at once (so Chrome's Touch to Search doesn't take the word), a mouse waits 250ms so a double click can select a word. The block under the tap stays exactly where it was while the bars come and go; back at the very top the lesson simply starts under its header again. It is not a history entry and not a setting: leaving the lesson ends it, except for the next lesson opened from the end of this one, which stays in full screen from its first line, also while it is being written. If it can't be written the bars come back with the explanation. Until the learner has once brought the bars back with a tap, entering says how in a toast ("מסך מלא. לחיצה על השיעור מחזירה את הסרגלים."). On wide screens the phones' selection bar, capped at the reading column's width, stands in for the hidden sidebar's actions. The lesson takes focus when the expand icon is used from the keyboard, so the scroll keys go on working; Esc leaves, and a visually hidden "יציאה ממסך מלא" button just before the lesson appears on focus.

### Listening Player "האזנה לשיעור"
A headphones icon beside the header's expand icon, the same quiet 44px button; while the player is open it is filled mist. The player is a white bar with a hairline top border, right above the bottom bar (in full screen, alone at the bottom). From the right: the speed, a 44px field-line pill with a native list ("0.75×" to "2×", Rubik); in the middle the previous-paragraph, play / pause and next-paragraph discs, 44px, the middle one filled forest ink; at the left end a close ×. The three discs run left to right, as players do in Hebrew too. Sizes are in px, so with large text they still fit one row on a 320px phone. The sentence being read gets a trail-blue tint (20%): it is a you-are-here. It is kept in the upper part of the screen, unless the learner has scrolled away from it; a press in the player brings it back. When the device has no Hebrew voice, one sentence in the bar says so and how to add one, in place of the controls. With Gemini's voice, while the sound is on its way the bar says "ההקראה בהכנה..." and the middle disc turns a circle (it still pauses); when Gemini can't read, one sentence says why, beside a field-line pill "לקול המכשיר" and above a closed "פרטים טכניים". The voice is chosen in the settings with the same two-part pill as the look, and one line under it says what the chosen voice needs. No progress bar and no time left.

### Background Work "מה קורה ברקע?"
A white 44px pill with a slate hairline and a chevron, under whatever says that Gemini is working: the loading screen of a lesson, the end of one being written, the syllabus dialog, the quiz, the tutor's bubble and the player. It appears only after a minute of waiting, and in the tutor at once when an answer failed. It opens a slate-50 box (12px corners, hairline) with one sentence about this moment, the tries so far with the reason each one failed, newest first, how long the wait has been, and "פרטים טכניים" with a log to copy. Models are called by their names, and a try that failed is stated, not apologized for. The text changes once a second without being read aloud; only the button's arrival is announced.

### A Syllabus Being Written
The same route as in the review that follows, on map ground inside the dialog, growing stop by stop; the stop being written has a pen instead of its number. The list follows the newest stop unless the learner scrolled up, and the buttons under it stay in reach.

### Tutor Sheet / Sidebar
From 768px up the tutor is a sidebar beside the lesson (`role="complementary"`). On phones it is a bottom sheet (70dvh, 16px top corners, Sheet shadow) that slides up over the bottom bar. While closed it is `inert`: no Tab stops off-screen and nothing read aloud. While open it is a modal dialog: it takes focus on itself (not its field, so the keyboard doesn't cover the answer), Tab stays inside, Esc and the phone's back button close it, and focus returns to what opened it or to the tutor disc. The lesson above stays scrollable and selectable. The writing dots bounce only when motion is allowed and are named "המורה כותב תשובה"; a finished answer, or what went wrong, is read aloud once, whole.

### Quiz
Numbered option rows (white, hairline border, 8px corners) inside a mist card. An answered option is never marked by color alone: the right one gets a moss border, mist fill and a trailing "✓ התשובה הנכונה" (icon plus words, moss 12px semibold); a wrong pick gets a red-700 tint and "✕ הבחירה שלך". The result line ("צדקת!" in moss, or "לא מדויק - התשובה הנכונה מסומנת." in red-700) takes focus so keyboard and screen-reader users stay on the question they answered.

### Resume Mark "המשכתם מכאן"
A reopened lesson that was left partway (and not finished) scrolls back to the block being read, with a mark just above it: a blue bookmark icon and "המשכתם מכאן" in Rubik 12px semibold trail-blue, followed by a 1.5px dashed blue line across the column. Blue because it is a you-are-here. The mark takes focus without scrolling so screen readers continue from there, and fades out (keeping its space, so nothing jumps) once the reader is 1.5 screens past it. The continue card then reads "המשך לקרוא · <section heading>". Positions are kept per lesson on the device, by block rather than pixels, so a different screen width lands on the same paragraph; a finished lesson, or one written again, reopens at its start.

### Syllabus Review "הסילבוס מוכן לאישור"
The planned course before it exists, drawn as the route it will become: the topic in Suez One, a Rubik moss line with what it was planned from ("6 שיעורים · מתחיל לגמרי ← שליטה טובה · מעשי עם דוגמאות") and an underlined "שינוי ההגדרות" that opens the form filled with those settings. The syllabus stays as it is until a new one arrives: the form says so in one line, its text button reads "חזרה לסילבוס" and its pill "לבנות סילבוס חדש". On a map-ground panel, one dashed sage line runs top to bottom on the right through a forest-ink start dot ("התחלה"), white ahead-stops with a sage ring and moss numeral, each with its bold title and one-line summary, and the finish flag ("סוף המסלול"). Changes are asked for in words under it ("רוצים לשנות משהו?" + an outlined "לעדכן את הסילבוס"). Across from that button a quiet red "מחיקת הסילבוס" drops the syllabus and closes the dialog, with an undo toast. The one way on is a full-width forest-ink pill pinned under the scroll: "יוצאים לדרך" with a forward arrow. From the first-run screen a topic goes straight to writing the syllabus with the default settings; they are shown, and changeable, here. While it is written, the dialog and the dashboard card say the same thing: usually under a minute, the app can be used meanwhile, and leaving keeps the request.

### Toast
A small slate-800 note with paper text (it turns light at night), 8px corners and a lifted shadow, centred at the bottom; on the lesson screen it sits 12px above the bottom bar so it never covers the primary pill. Plain notes last 3s and ignore the pointer. A note with an action ("שיעור 3 הושלם" + "ביטול") lasts 6s, holds while pointed at or focused, and its action is a 44px bold underlined text button. Once faded it is hidden from Tab and screen readers.

### Dialogs
White, 16px corners, floating shadow, a mist header band with a Suez One title and a 44px close button. They open with a scale from 95% (300ms), carry `role="dialog"` and `aria-modal`, take focus on open, trap Tab, close on Esc, and return focus to the opener.

### Topo Ground
A tiled 420x340 SVG of faint contour curves and ellipses (1px, trail-contour), drawn as a mask over a pseudo-element so the colour follows the theme, used only behind the course-map route area. The course-map header and the lesson header draw their own stretched contour lines in trail-topo.

### First-Run Trailhead
A decorative, aria-hidden drawing (full width, 112px tall) closing the first-run section below the topic chips, with no text over it. Nested contour ellipses and two contour lines in trail-topo, and a dashed sage route (3px, 5 / 7 dash) winding from a forest-ink start dot on the right to an orange flag on an ink pole on the left: the trail the learner is about to start. From 1024px the section becomes two columns: the question, field and chips in a 36rem column on the right, and the drawing beside them at its natural ratio, so the start dot sits next to the field and the route runs off into what would otherwise be empty ground.

## Do's and Don'ts

### Do:
- **Do** show progress as a route: start dot, numbered stops, finish flag, solid orange behind, dashed sage ahead.
- **Do** keep trail blue (#1e5fa8) for the single current stop, its "אתם כאן" label, and focus rings; every focus-visible outline is 2px trail blue. Hover states use forest ink or mist, never blue.
- **Do** put text that sits on orange in ember (#c2520f) or rust (#9a4612), never on trail orange (#e2621b) itself.
- **Do** keep the lesson body at 18px / 1.75 in a 40rem white column.
- **Do** keep the product nouns קורס and שיעור; trail words belong to frame labels only (התחלה, סוף המסלול, על המסלול, אתם כאן, יוצאים לדרך). Buttons say where they go in product words ("לשיעור הבא - <title>", "לשיעור", "למפת הקורס"), never a trail metaphor.
- **Do** keep every target at least 44px and all text at 4.5:1 or better; muted green-gray (#5a7264) is the lightest text colour.
- **Do** give every dialog `role="dialog"`, a focus trap, Esc to close and focus return.
- **Do** say changes nobody is looking at out loud: the lesson being written, ready or failed, and the tutor's answer go through one polite, visually hidden status region.
- **Do** give a code block that scrolls sideways a Tab stop and a name ("קוד").
- **Do** draw routes right to left, starting at the right edge, like the text.
- **Do** address the learner in the plural or impersonally ("כותבים כאן", "אפשר למחוק"), never in the masculine singular; name buttons with a verbal noun or infinitive ("שמירה", "לנסות שוב", "סימון כהושלם").
- **Do** keep what was typed in Settings when the dialog closes any way (×, Esc, back): changes are saved and confirmed with "ההגדרות נשמרו". Only the Save button with an emptied key removes the stored key.

- **Do** keep English and code reading left to right inside Hebrew: a stretch such as `order()`, `df$Age` or "Python 3.12" is isolated as one piece, a text with no Hebrew (a quiz option that is a line of R, a question asked in English) reads left to right as a whole, and code in quiz and tutor text is set in the code font. The tutor shows ``` blocks as left-to-right code blocks like the lesson's, and its question field follows the direction of what is typed.

### Don't:
- **Don't** put contour lines or route graphics behind the lesson's reading column or intro text; contours live only in the course-map header, lesson header, course-map route area and first-run trailhead.
- **Don't** use progress bars or percent rings for course progress.
- **Don't** set text in trail orange or sage; both fail 4.5:1 on white.
- **Don't** use blue for anything that is not "you are here" or focus.
- **Don't** rename lessons and courses as segments, stages or hikes in content or controls.
- **Don't** add a trail-blaze symbol or the marks of any real named trail.
- **Don't** use cool stock grays; use the retinted green-gray scale.
- **Don't** add `dark:` variants or a second set of classes for night; give the token a night value in `tailwind.config.js` instead.
- **Don't** use `bg-white` or `text-white` for paper: white stays white at night and is only for text on trail-deep and trail-board.
