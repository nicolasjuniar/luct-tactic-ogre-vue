import { assetUrl } from './assets.js';

// The archived guide HTML was written for light-background pages. Several
// legacy colours (black, brown, dark red/blue, muted purples) are almost
// unreadable on this wiki's dark theme. Normalize them once, at render time,
// so the stored source data stays untouched.

const NAMED = {
  black: '#000000',
  silver: '#c0c0c0',
  gray: '#808080',
  grey: '#808080',
  maroon: '#800000',
  red: '#ff0000',
  purple: '#800080',
  green: '#008000',
  olive: '#808000',
  navy: '#000080',
  blue: '#0000ff',
  teal: '#008080',
  lime: '#00ff00',
  aqua: '#00ffff',
  cyan: '#00ffff',
  yellow: '#ffff00',
  magenta: '#ff00ff',
  fuchsia: '#ff00ff',
  orange: '#ffa500',
  brown: '#a52a2a',
  gold: '#ffd700',
  turquoise: '#40e0d0',
  lavender: '#e6e6fa',
  beige: '#f5f5dc',
  white: '#ffffff',
  chartreuse: '#7fff00',
  sky: '#87ceeb',
  skyblue: '#87ceeb',
};

const DARK_BG = [0x0d, 0x12, 0x1c]; // #0d121c, dark article surface
const LIGHT_BG = [0xff, 0xff, 0xff];
const MIN_CONTRAST = 4.5;

function parseRgb(value) {
  const key = String(value).trim().toLowerCase().replace(/^#/, '');
  if (NAMED[key]) return NAMED[key].slice(1).match(/../g).map((h) => parseInt(h, 16));
  if (/^[0-9a-f]{3}$/.test(key)) return key.split('').map((c) => parseInt(c + c, 16));
  if (/^[0-9a-f]{6}$/.test(key)) return key.match(/../g).map((h) => parseInt(h, 16));
  return null;
}

function luminance([r, g, b]) {
  const f = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function contrast(rgb, bg) {
  const a = luminance(rgb);
  const b = luminance(bg);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

// Keep the original hue, but shift toward the opposite end until the text
// passes WCAG AA against whichever theme is active.
function accessibleColor(value, theme) {
  const rgb = parseRgb(value);
  if (!rgb) return theme === 'light' ? '#1e293b' : '#e2e8f0';
  const bg = theme === 'light' ? LIGHT_BG : DARK_BG;
  if (rgb.every((c) => c < 40)) return theme === 'light' ? '#1e293b' : '#e2e8f0';
  if (contrast(rgb, bg) >= MIN_CONTRAST) {
    return `#${rgb.map((c) => c.toString(16).padStart(2, '0')).join('')}`;
  }
  let out = rgb.slice();
  for (let i = 0; i < 16 && contrast(out, bg) < MIN_CONTRAST; i++) {
    out = theme === 'light'
      ? out.map((c) => Math.round(c * 0.86))
      : out.map((c) => Math.round(c + (255 - c) * 0.12));
  }
  return `#${out.map((c) => c.toString(16).padStart(2, '0')).join('')}`;
}

const FONT_SIZES = {
  1: '0.8em', 2: '0.9em', 3: '1em', 4: '1.2em',
  5: '1.5em', 6: '2em', 7: '2.6em',
};

function convertFontTag(attrs, theme) {
  const colorMatch = attrs.match(/color\s*=\s*["']?([^"'\s>]+)/i);
  const sizeMatch = attrs.match(/size\s*=\s*["']?([^"'\s>]+)/i);
  const styles = [];
  if (colorMatch) styles.push(`color: ${accessibleColor(colorMatch[1], theme)}`);
  if (sizeMatch && FONT_SIZES[sizeMatch[1]]) styles.push(`font-size: ${FONT_SIZES[sizeMatch[1]]}`);
  return styles.length ? `<span style="${styles.join('; ')}">` : '<span>';
}

export function normalizeWikiHtml(html, theme = 'dark') {
  if (!html) return '';
  return html
    // Legacy <font color="..."> tags -> themed spans.
    .replace(/<font\b([^>]*)>/gi, (_m, attrs) => convertFontTag(attrs, theme))
    .replace(/<\/font>/gi, '</span>')
    // Inline style colours on spans and table cells.
    .replace(/(style="[^"]*\bcolor:\s*)([^;"]+)([^"]*")/gi, (_m, before, value, after) => `${before}${accessibleColor(value, theme)}${after}`)
    // Static, relative asset paths (works offline and on GitHub Pages).
    .replace(/((?:src|href)=")\/(assets\/[^"]+")/gi, (_m, prefix, rest) => `${prefix}${assetUrl(rest)}`);
}
