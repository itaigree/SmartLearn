# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Curious Hebrew-speaking adults who want to learn a topic for its own sake, at their own pace. They are members of the public who find the app and start on their own, with nobody to set it up for them. Most use it on a phone in short sessions, and many have never created an API key before.

Their job: "I want to actually learn X properly, not just ask a chatbot one question and forget it."

## Product Purpose

SmartLearn turns a topic the learner names into a personal course. The learner sets their current level, the level they want to reach, the number of lessons and a learning style. Gemini drafts a syllabus, the learner reviews it, can ask for changes, and approves it. The lessons are then written for them one by one, in order.

Success means learners keep coming back to a course and work through it. A course that gets abandoned after the first lesson is a failure, however good that lesson was.

## Positioning

**A course with continuity, not a chat.**

- **Structured course:** an approved syllabus, lessons in order, visible progress and an optional quiz. A general chatbot gives answers with no shape. SmartLearn gives a path with a beginning and an end.
- **Resume instantly:** opening the app returns the learner to where they stopped, and the next lesson has already been written in the background.
- **The course remembers the learner:** level, learning style and the learner's course notes (הערות להמשך הקורס) feed into every lesson written after them. Later lessons build on earlier ones, so the course reads like one teacher rather than a series of separate chats.

## Operating Context

- Usually an installed PWA on a phone. Sessions are short and often happen on the go.
- Generation takes seconds to minutes. Learners leave the app while it runs, and a "ready" notification calls them back if the browser keeps the app alive.
- Failed or slow API requests are part of normal use. Requests are kept and can be retried, and the learner sees what each attempt did.
- Lessons that have already been written can be read offline.
- Study reminders go into the phone's own calendar: a recurring Google Calendar event or an .ics file for Samsung, Apple or Outlook calendars. There is one general reminder plus an optional reminder per course, and the event's link opens that course directly.
- A course or a single lesson can be exported as a file to use as a source in NotebookLM.
- Backup and restore use a JSON file. The API key is deliberately left out of it.

## Capabilities and Constraints

**Binding constraints (confirmed):**

- **Hebrew first, right-to-left.** The interface and lessons are in Hebrew. Code blocks stay left-to-right.
- **Each learner uses their own Gemini API key.** It comes from Google AI Studio, is stored only on the learner's device, and is never included in backups. No server holds keys or calls the API on the learner's behalf.
- **Data lives only on the device.** Courses are stored in the browser. Moving to another device, or clearing browser data, means using a backup file.

**Current implementation (may change):** a single-file PWA (`index.html` + `sw.js`) using Tailwind and Font Awesome icons (both compiled into `index.html` by `npm run build`) and self-hosted fonts (Assistant, Rubik, Suez One, in `fonts/`). It has no backend; a small build step (`npm run build`) fills the generated CSS, and the result is hosted as static files. CLAUDE.md requires the version to be bumped in two places on every change.

**Features today:**

- Create a course: topic, current level, target level, 1–30 lessons, learning style.
- Review the syllabus and ask for revisions in free text before the course is created.
- A finished course offers a follow-up course on the same topic, one step up. Its syllabus is written from what the finished course taught, and builds on it instead of repeating it.
- Lessons, the syllabus, the quiz and the tutor's answers show while they are written, and a quiz question can be answered while the next ones are on their way. The next lesson is written ahead of time.
- Whoever waits more than a minute gets a button, "מה קורה ברקע?", that says what was tried, why it failed and what comes next.
- A lesson left partway reopens where the learner stopped, also after the app was closed; the continue card names the section.
- All lessons are unlocked. Moving on with "לשיעור הבא" marks the lesson done (with an undo); a lesson can also be marked done, or unmarked, on its own and from the course map.
- "You are here" on the course map is the lesson after the furthest finished one: opening a lesson doesn't move it, and skipping ahead and finishing does.
- Inside a lesson, its stop in the header's route fills from right to left as the learner scrolls through the text, and the leg leading into it is already orange.
- Optional quiz per lesson that does not affect progress.
- Personal tutor chat (המורה הפרטי). The learner can select text in a lesson and ask about it ("תסביר לי" explain, "תרחיב על זה" expand, or another question).
- Course notes that steer every lesson written afterwards, written from anywhere in a lesson (a button in the bottom bar), at its end, or from the course map.
- Full screen while reading: a tap on the lesson hides everything but the lesson, and another tap brings it back. The end of the lesson has its own next-lesson button, so moving on doesn't need the bars, and the next lesson opens in full screen too.
- Listening: the device's own voice reads the lesson aloud, from the paragraph on screen, at 0.75 to 2 times the usual speed (remembered). The sentence being read is marked and stays on screen, also in full screen; paragraphs can be skipped, and the next lesson goes on being read. It is free and works offline, but needs a Hebrew voice on the device, and a phone may stop it when its screen is off (the app keeps the screen on meanwhile). Code blocks and drawings are only mentioned. In the settings the learner can choose a voice of Gemini instead: it is meant to go on with the screen off, with buttons on the lock screen, and needs a connection, tens of MB a lesson and the learner's key, whose free quota for speech is enough for a few lessons a day. The last lessons read are kept on the device and are heard again without asking Gemini. When Gemini can't read, the player says why and offers the device's voice.
- Courses can be reordered on the dashboard.
- The dashboard offers to save a backup after two finished lessons, and again after five more, because the courses live only in this browser.
- Settings hold defaults for new courses, and the look: light, dark, or the device's setting (the default).

**Terminology:** קורס (course), קורס המשך (follow-up course), סילבוס (syllabus), שיעור (lesson), בוחן (quiz), המורה הפרטי (tutor), הערות להמשך הקורס (course notes), האזנה (listening), תזכורת (reminder), גיבוי (backup).

**Known tension (open):** the app is aimed at the general public, but every learner must create a Gemini API key before anything works. For a curious, non-technical adult this is the biggest barrier to a first lesson. Future work has to treat getting the key as part of the product, not as a settings detail.

**Undecided:**

- **Public product name.** The interface and manifest say "SmartLearn", but the CLAUDE.md heading reads "LearNew (SmartLearn)". Until this is confirmed, keep using SmartLearn.

## Brand Commitments

- Hebrew-first, right-to-left interface and content (binding).
- The name is SmartLearn for now (see Undecided above).
- Existing assets: the app icons `icon-trail-192.png` and `icon-trail-512.png`.

## Evidence on Hand

- The working app itself, with real flows for creating a course, reviewing the syllabus, reading lessons, quizzes, tutor chat, notes, reminders, backup and NotebookLM export.
- No user numbers, testimonials, reviews, press or usage data exist. Future work must not invent any of these.
- Cost, as confirmed by the owner: creating a Gemini key in Google AI Studio is free, and what using it costs depends on the learner's Gemini plan. By default it is free until a credit card is added there. The app says exactly this (key step and settings) and nothing more. No price or plan has been set for SmartLearn itself, so none should be claimed.

## Product Principles

1. **A course, not a chat.** The structure is the product: an approved syllabus, lessons in order, visible progress. The tutor serves the lesson and never replaces the course.
2. **Never lose the learner's place.** Opening the app should bring the learner back into their course with the next lesson ready. Anything that breaks resuming, or loses a pending request, is a regression.
3. **The course remembers.** Level, style and notes carry into every later lesson, so the learner never has to repeat themselves.
4. **Built for a phone in a spare few minutes.** Every flow must work on a phone in a short session, including waiting for generation and recovering from failures.
5. **A stranger can start alone, and their data stays theirs.** A curious adult must get from nothing to a first lesson without help, including creating the key. Be plain and honest about what on-device storage means for them, such as backups and moving to another device.
