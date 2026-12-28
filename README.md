# SmartLearn

A single-file PWA (`index.html` + `sw.js`) that builds personal courses with the Google Gemini API.

Tailwind and the Font Awesome icons are compiled into `index.html`. After changing classes or icons: `npm install` (once), then `npm run build`. `npm run check` fails if the compiled CSS is out of date.

The fonts (Assistant, Rubik, Suez One) are served from `fonts/` under the SIL Open Font License (`fonts/OFL.txt`).

## Visit count

The published site counts visits with [Cloudflare Web Analytics](https://www.cloudflare.com/web-analytics/): free, no
cookies, nothing stored on the device. It uses the Cloudflare site registered for `itaigree.github.io`, which all the
apps on that address share; Cloudflare tells them apart by path (`/SmartLearn/`). Each visit sends the page address, the
referrer, the browser and device and the load timings. Nothing about courses, chats or the Gemini key is sent.

The token is at the bottom of `index.html` (it isn't a secret). To turn the count off, set it to `''`. Local runs and
copies on other sites aren't counted, and ad blockers block the counter, so real visits are somewhat higher.

Browsers run by a program (`navigator.webdriver`), like the ones that check the app during development, aren't counted
either. To leave out your own phone or computer, open
[this link](https://itaigree.github.io/Animalstoothbrush/?count=off) on it once. The mark it saves in the browser
(`noVisitCount`) covers all the apps on `itaigree.github.io`; the same link with `count=on` removes it.

## Pull requests

`main` changes only through pull requests. Each description starts with four Hebrew lines that say where the project stands (`.github/pull_request_template.md`), and GitHub refuses the merge until they are filled in.
