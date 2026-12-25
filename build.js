#!/usr/bin/env node
// Fills three generated parts of index.html's <head>, so the app stays one file and loads no CSS framework:
//   <style id="tailwind">  the Tailwind classes used in index.html, compiled with tailwind.config.js
//   <style id="icons">     the Font Awesome icons used in index.html, as CSS masks drawn from the package's SVGs.
//                          Write icons as a style and a name together, e.g. class="fa-solid fa-xmark", so the scan finds them.
//   <meta http-equiv="Content-Security-Policy">  what the page may run and contact (see pageRules)
//   npm run build   rewrite them (after any change in index.html or tailwind.config.js)
//   npm run check   exit 1 if one is out of date
const { execFileSync } = require('child_process');
const crypto = require('crypto');
const fs = require('fs');
const os = require('os');
const path = require('path');

const root = __dirname;
const htmlPath = path.join(root, 'index.html');
const BLOCK = /<style id="tailwind">[\s\S]*?<\/style>/;
const ICON_BLOCK = /<style id="icons">[\s\S]*?<\/style>/;
const RULES = /<meta http-equiv="Content-Security-Policy" content="[^"]*">/;
const ICON_STYLES = { 'fa-solid': 'solid', 'fa-regular': 'regular', 'fa-brands': 'brands' };
const check = process.argv.includes('--check');

function compileTailwind() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'smartlearn-tw-'));
  const input = path.join(dir, 'in.css');
  fs.writeFileSync(input, '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n');
  try {
    const cli = require.resolve('tailwindcss/lib/cli.js', { paths: [root] });
    return execFileSync(process.execPath, [cli, '-c', path.join(root, 'tailwind.config.js'), '-i', input, '--minify'],
      { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

// Icons: an inline-block the size of the glyph, painted in the text colour through the icon's shape
function compileIcons(source) {
  const faDir = path.dirname(require.resolve('@fortawesome/fontawesome-free/package.json', { paths: [root] }));
  const version = require(path.join(faDir, 'package.json')).version;
  let aliases = null; // old names such as external-link-alt, from the package's metadata
  const canonical = (name) => {
    if (!aliases) {
      aliases = {};
      const families = JSON.parse(fs.readFileSync(path.join(faDir, 'metadata', 'icon-families.json'), 'utf8'));
      for (const [key, icon] of Object.entries(families)) for (const a of (icon.aliases && icon.aliases.names) || []) aliases[a] = key;
    }
    return aliases[name] || name;
  };
  const pairs = new Set();
  for (const m of source.matchAll(/(?<![\w-])(fa-solid|fa-regular|fa-brands)\s+fa-([a-z0-9-]+)/g)) pairs.add(`${m[1]} ${m[2]}`);
  const rules = [...pairs].sort().map((pair) => {
    const [style, name] = pair.split(' ');
    const dir = path.join(faDir, 'svgs', ICON_STYLES[style]);
    const file = [name, canonical(name)].map((n) => path.join(dir, `${n}.svg`)).find((f) => fs.existsSync(f));
    if (!file) throw new Error(`Font Awesome ${version} has no ${ICON_STYLES[style]} icon "${name}"`);
    const svg = fs.readFileSync(file, 'utf8').replace(/<!--[\s\S]*?-->/g, '').trim();
    const [, w, h] = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
    const uri = 'data:image/svg+xml,' + svg.replace(/"/g, "'").replace(/[<>#%]/g, encodeURIComponent);
    return `.${style}.fa-${name}{--fa-i:url("${uri}")${w !== h ? `;width:${+(w / h).toFixed(4)}em` : ''}}`;
  });
  return [
    `/* Font Awesome Free ${version} by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0) */`,
    '.fa-solid,.fa-regular,.fa-brands{display:inline-block;width:1em;height:1em;vertical-align:-.125em;background-color:currentColor;'
      + '-webkit-mask:var(--fa-i) center/contain no-repeat;mask:var(--fa-i) center/contain no-repeat;-webkit-print-color-adjust:exact;print-color-adjust:exact}',
    '.fa-spin{animation:fa-spin 2s linear infinite}@keyframes fa-spin{to{transform:rotate(360deg)}}',
    '.fa-fade{animation:fa-fade 1s cubic-bezier(.4,0,.6,1) infinite}@keyframes fa-fade{50%{opacity:.4}}',
    '@media (prefers-reduced-motion:reduce){.fa-spin,.fa-fade{animation:none}}',
    // Windows high contrast: paint icons in the system text colour instead of letting the forced background hide them
    '@media (forced-colors:active){.fa-solid,.fa-regular,.fa-brands{forced-color-adjust:none;background-color:CanvasText}}',
    ...rules,
  ].join('\n');
}

// The page's Content-Security-Policy. Text from Gemini and from backup files goes on screen as HTML, and twice something in it
// could run. So the browser runs only the scripts and the on...="" handlers written in index.html, known by their SHA-256:
// anything that gets in some other way does nothing. And the page contacts only Gemini and the visit counter.
function pageRules(source) {
  const sha = (text) => `'sha256-${crypto.createHash('sha256').update(text, 'utf8').digest('base64')}'`;
  const scripts = [...source.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  if (scripts.length !== (source.match(/<script\b/g) || []).length) throw new Error('index.html: write every script as <script>...</script>, with no attributes');
  const handlers = [...new Set([...source.matchAll(/\bon[a-z]+="([^"]*)"/g)].map((m) => m[1]))].sort();
  const open = handlers.find((h) => /\$\{|&/.test(h));
  if (open) throw new Error(`index.html: a handler must be the same text every time. Put the value in a data- attribute and read it from this.dataset: ${open}`);
  const counter = 'https://static.cloudflareinsights.com/beacon.min.js', models = 'https://generativelanguage.googleapis.com/v1beta/models';
  return [
    "default-src 'none'",
    `script-src-elem ${scripts.map(sha).join(' ')} ${counter}`,
    `script-src-attr 'unsafe-hashes' ${handlers.map(sha).join(' ')}`,
    `script-src 'unsafe-inline' ${counter}`, // for browsers from before 2022, which don't know the two above
    "style-src 'unsafe-inline'",
    "img-src 'self' data:", // the icons are data: masks
    "font-src 'self'",
    "manifest-src 'self'",
    "worker-src 'self'",
    "child-src 'self'", // workers, for Safari before 15.5
    "frame-src 'none'",
    `connect-src ${models} ${models}/ https://cloudflareinsights.com/cdn-cgi/rum`,
    "form-action 'none'",
    "base-uri 'none'",
  ].join('; ');
}

const html = fs.readFileSync(htmlPath, 'utf8');
for (const [re, id] of [[BLOCK, '<style id="tailwind"></style>'], [ICON_BLOCK, '<style id="icons"></style>'], [RULES, 'Content-Security-Policy']]) {
  if (!re.test(html)) {
    console.error(`index.html has no ${id} to fill`);
    process.exit(1);
  }
}
const source = html.replace(BLOCK, '').replace(ICON_BLOCK, '');
const css = compileTailwind();
const icons = compileIcons(source);
const block = `<style id="tailwind">/* Generated by npm run build from tailwind.config.js. Do not edit by hand. */\n${css}\n    </style>`;
const iconBlock = `<style id="icons">/* Generated by npm run build from the icons used below. Do not edit by hand. */\n${icons}\n    </style>`;
const rules = `<meta http-equiv="Content-Security-Policy" content="${pageRules(source)}">`;
const next = html.replace(BLOCK, () => block).replace(ICON_BLOCK, () => iconBlock).replace(RULES, () => rules);

if (check) {
  if (next !== html) {
    console.error('index.html: the generated CSS or the Content-Security-Policy is out of date. Run npm run build.');
    process.exit(1);
  }
  console.log('index.html: the generated CSS and the Content-Security-Policy are up to date');
} else {
  fs.writeFileSync(htmlPath, next);
  const kb = (t) => (Buffer.byteLength(t) / 1024).toFixed(1);
  console.log(`index.html: Tailwind ${kb(css)} KB, icons ${kb(icons)} KB, page rules ${kb(rules)} KB`);
}
