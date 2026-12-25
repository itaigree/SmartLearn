# SmartLearn

A single-file PWA (`index.html` + `sw.js`) that builds personal courses with the Google Gemini API.

Tailwind and the Font Awesome icons are compiled into `index.html`. The build also lists the scripts the browser may run. After any change in `index.html`: `npm install` (once), then `npm run build`, or the changed script won't run. `npm run check` fails if the compiled CSS is out of date.

The fonts (Assistant, Rubik, Suez One) are served from `fonts/` under the SIL Open Font License (`fonts/OFL.txt`).

## Visit count

The published site counts visits with [Cloudflare Web Analytics](https://www.cloudflare.com/web-analytics/): free, no
cookies, nothing stored on the device. It uses the Cloudflare site registered for `itaigree.github.io`, which all the
apps on that address share; Cloudflare tells them apart by path (`/SmartLearn/`). Each visit sends the page address, the
referrer, the browser and device and the load timings. Nothing about courses, chats or the Gemini key is sent.

The token is at the bottom of `index.html` (it isn't a secret). To turn the count off, set it to `''` and run `npm run build`. Local runs and
copies on other sites aren't counted, and ad blockers block the counter, so real visits are somewhat higher.

## Pull requests

`main` changes only through pull requests. Each description starts with four Hebrew lines that say where the project stands (`.github/pull_request_template.md`), and GitHub refuses the merge until they are filled in.
