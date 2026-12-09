// SmartLearn's Tailwind config. `npm run build` compiles the classes used in index.html into the
// <style id="tailwind"> block in its <head>; nothing is compiled in the browser.
// The trail world: map ground, forest ink, trail orange (walked), trail blue (you are here).
const plugin = require('tailwindcss/plugin');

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
      colors: {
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
          sage: '#9fb3a6',
          moss: '#3c5246',
          board: '#2f4a3c',
          ink: '#1d2b24',
          orange: '#e2621b',
          ember: '#c2520f',
          rust: '#9a4612',
          'rust-deep': '#7d3810', // hover on rust
          dawn: '#f8d9c6', // text selection
          blue: '#1e5fa8',
        },
      },
    },
  },
  plugins: [
    // The trail and green-gray palettes as CSS variables (--trail-ink, --slate-200 ...), so the hand-written CSS
    // in index.html reads the same values as the utilities instead of copying hex codes
    plugin(({ addBase, theme }) => {
      const vars = {};
      for (const group of ['trail', 'slate']) {
        for (const [name, value] of Object.entries(theme(`colors.${group}`))) vars[`--${group}-${name}`] = value;
      }
      addBase({ ':root': vars });
    }),
  ],
};
