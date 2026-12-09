# SmartLearn

A single-file PWA (`index.html` + `sw.js`) that builds personal courses with the Google Gemini API.

Tailwind and the Font Awesome icons are compiled into `index.html`. After changing classes or icons: `npm install` (once), then `npm run build`. `npm run check` fails if the compiled CSS is out of date.

The fonts (Assistant, Rubik, Suez One) are served from `fonts/` under the SIL Open Font License (`fonts/OFL.txt`).
