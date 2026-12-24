// SmartLearn's Tailwind config. `npm run build` compiles the classes used in index.html into the
// <style id="tailwind"> block in its <head>; nothing is compiled in the browser.
// The trail world: map ground, forest ink, trail orange (walked), trail blue (you are here).
//
// Every colour has a day value and a night value, under the same name. The page uses the day set, and the night set
// when <html data-theme="dark"> (the choice in Settings, or the device's dark mode; see the script in index.html's head).
// Utilities read the colours through CSS variables, so `bg-paper` or `text-trail-ink` follows the theme without a
// `dark:` variant. Night is the same trail after dark: paper and ink swap, and the accents lighten to stay legible.
const plugin = require('tailwindcss/plugin');

const day = {
  // Cards, dialogs, the reading column, fields. `white` stays white in both themes: use it only on surfaces that
  // stay dark at night (trail-deep, trail-board).
  paper: '#ffffff',
  // The dimmed page behind a dialog
  scrim: '#1d2b24',
  brand: {
    50: '#eef3ef',
    100: '#dbe5dd',
    300: '#9fb3a6',
    600: '#2f4a3c',
    700: '#1d2b24',
    900: '#0b140f',
  },
  slate: {
    50: '#f6f8f5',
    100: '#eef3ef',
    200: '#dbe5dd',
    300: '#c3d0c6',
    400: '#9fb3a6',
    500: '#5a7264',
    600: '#4b6356',
    700: '#3c5246',
    800: '#2a3b32',
    900: '#1d2b24',
  },
  trail: {
    ground: '#f6f8f5',
    topo: '#d2dcd4',
    contour: '#dfe7e1', // the tiled contours under the course-map route, lighter than topo
    sage: '#9fb3a6',
    moss: '#3c5246',
    board: '#2f4a3c',
    ink: '#1d2b24',
    // Surfaces that stay dark at night too (the continue card, the tutor's own-question bubble, the app mark),
    // with white text on them. By day they match ink.
    deep: '#1d2b24',
    'deep-hover': '#0b140f',
    orange: '#e2621b',
    ember: '#c2520f',
    rust: '#9a4612',
    'rust-deep': '#7d3810', // hover on rust
    dawn: '#f8d9c6', // text selection
    blue: '#1e5fa8',
  },
  // State hues outside the trail palette (Tailwind's stock values by day)
  red: { 50: '#fef2f2', 200: '#fecaca', 400: '#f87171', 700: '#b91c1c', 800: '#991b1b' },
  amber: { 50: '#fffbeb', 100: '#fef3c7', 200: '#fde68a', 700: '#b45309' },
};

// Forest at night: green-black ground, the paper a step lighter, ink a soft green-white. Every text pair keeps 4.5:1
// (muted text 6.3:1 on paper); text on ember and rust is paper, which is dark here, as the accents turn light.
const night = {
  paper: '#16211b',
  scrim: '#000000',
  brand: {
    50: '#1f2d26',
    100: '#2c3c33',
    300: '#5e7869',
    600: '#a7c6b1',
    700: '#e4ece6',
    900: '#f7faf8',
  },
  slate: {
    50: '#0e1712',
    100: '#1f2d26',
    200: '#2c3c33',
    300: '#44584c',
    400: '#5e7869',
    500: '#8fa597',
    600: '#a3b7aa',
    700: '#b5c6ba',
    800: '#d0dcd3',
    900: '#e4ece6',
  },
  trail: {
    ground: '#0e1712',
    topo: '#26362d',
    contour: '#1a261f',
    sage: '#5e7869',
    moss: '#b5c6ba',
    board: '#2c4a3a',
    ink: '#e4ece6',
    deep: '#1f3a2d',
    'deep-hover': '#28473a',
    orange: '#ea7434',
    ember: '#f0935c',
    rust: '#f5a879',
    'rust-deep': '#f9c19f',
    dawn: '#5c3218',
    blue: '#7ab1ef',
  },
  red: { 50: '#3b1b19', 200: '#5e2b27', 400: '#d8655c', 700: '#f39a91', 800: '#f7b4ad' },
  amber: { 50: '#33270f', 100: '#42331a', 200: '#5b4621', 700: '#efb764' },
};

// { paper: '#fff', trail: { ink: '#1d2b24' } } -> [['paper', '#fff'], ['trail-ink', '#1d2b24']]
const flat = (set) => Object.entries(set).flatMap(([k, v]) =>
  typeof v === 'string' ? [[k, v]] : Object.entries(v).map(([name, hex]) => [`${k}-${name}`, hex]));
const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(' ');
// Each colour twice: --trail-ink for the hand-written CSS, --rgb-trail-ink (channels) for the utilities' opacity
const vars = (set) => Object.fromEntries(flat(set).flatMap(([name, hex]) => [[`--${name}`, hex], [`--rgb-${name}`, channels(hex)]]));
const color = (name) => `rgb(var(--rgb-${name}) / <alpha-value>)`;
const utilities = Object.fromEntries(Object.entries(day).map(([k, v]) => [k,
  typeof v === 'string' ? color(k) : Object.fromEntries(Object.keys(v).map((name) => [name, color(`${k}-${name}`)]))]));

module.exports = {
  content: {
    files: ['./index.html'],
    // Leave the generated blocks out of the scan, so a build never reads its own output
    transform: { html: (src) => src.replace(/<style id="(tailwind|icons)">[\s\S]*?<\/style>/g, '') },
  },
  theme: {
    extend: {
      fontFamily: {
        sans: ['Assistant', 'sans-serif'],
        display: ['"Suez One"', 'serif'],
        num: ['Rubik', 'sans-serif'],
      },
      colors: utilities,
      // A border with no colour class is a hairline in both themes, not Tailwind's stock cool gray
      borderColor: { DEFAULT: 'var(--slate-200)' },
    },
  },
  plugins: [
    // The palette as CSS variables (--trail-ink, --slate-200, --paper ...), so the hand-written CSS in index.html reads
    // the same values as the utilities instead of copying hex codes, and both switch with the theme
    plugin(({ addBase }) => {
      addBase({
        ':root': { ...vars(day), 'color-scheme': 'light' },
        // Screens only: a page printed at night comes out in the day colours, dark on white paper
        '@media screen': { ':root[data-theme="dark"]': { ...vars(night), 'color-scheme': 'dark' } },
      });
    }),
  ],
};

// Both sets must name the same colours, or a utility would point at a variable the night set never defines
const missing = flat(day).map(([k]) => k).filter((k) => !flat(night).some(([n]) => n === k));
if (missing.length) throw new Error(`tailwind.config.js: no night value for ${missing.join(', ')}`);
