// SVG charts for the 2024–2026 "wrapped". Pure functions over src/data/git-history.json,
// shared by the Astro pages (inline) and scripts/wrapped-media.mjs (article images + OG card).
export const YEARS = ['2024', '2025', '2026'];
export const GOLD = ['#1c1c21', '#4a3d1c', '#7d6428', '#b08a38', '#e2bd5e'];
const SANS = "Inter Variable, Inter, system-ui, sans-serif";
const MONO = "JetBrains Mono, ui-monospace, monospace";
export const MONTHS = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
  pt: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
};
export const fmt = (n, lang = 'en') => n.toLocaleString({ en: 'en-US', es: 'es-CO', pt: 'pt-BR' }[lang]);
export const level = (n) => (n === 0 ? 0 : n < 4 ? 1 : n < 12 ? 2 : n < 30 ? 3 : 4);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

/** One GitHub-style year grid (weeks as columns, Sunday first). */
export function yearGrid(year, { cell = 11, gap = 2, x0 = 0, y0 = 0, label = true, lang = 'en' } = {}) {
  const start = new Date(`${year.start}T00:00:00Z`);
  const offset = start.getUTCDay();
  const step = cell + gap;
  let out = '';
  year.calendar.forEach((n, i) => {
    const k = i + offset; const d = new Date(start.getTime() + i * 864e5);
    out += `<rect x="${x0 + Math.floor(k / 7) * step}" y="${y0 + (k % 7) * step}" width="${cell}" height="${cell}" rx="2" fill="${GOLD[level(n)]}"><title>${d.toISOString().slice(0, 10)}: ${n}</title></rect>`;
  });
  if (label) for (let m = 0; m < 12; m++) {
    const first = Date.UTC(start.getUTCFullYear(), m, 1);
    const i = Math.round((first - start.getTime()) / 864e5);
    out += `<text x="${x0 + Math.floor((i + offset) / 7) * step}" y="${y0 - 6}" font-family="${MONO}" font-size="9" fill="#6e6e76">${MONTHS[lang][m]}</text>`;
  }
  return out;
}

/** Three stacked years, the main visual. */
export function heatmapSvg(data, { lang = 'en', cell = 11, gap = 2, title = '' } = {}) {
  const step = cell + gap; const left = 64; const rowH = 7 * step + 34; const top = title ? 52 : 22;
  const w = left + 54 * step + 16; const h = top + YEARS.length * rowH + 22;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title || 'Contributions 2024–2026')}"><rect width="${w}" height="${h}" fill="#0b0b0d"/>`;
  if (title) s += `<text x="16" y="30" font-family="${SANS}" font-size="18" font-weight="600" fill="#f2f2f2">${esc(title)}</text>`;
  YEARS.forEach((y, r) => {
    const v = data.years[y]; const y0 = top + r * rowH + 14;
    s += `<text x="16" y="${y0 + 3 * step + 4}" font-family="${MONO}" font-size="13" fill="#c9a24a">${y}</text>`;
    s += `<text x="16" y="${y0 + 3 * step + 20}" font-family="${MONO}" font-size="10" fill="#6e6e76">${fmt(v.contributions, lang)}</text>`;
    s += yearGrid(v, { cell, gap, x0: left, y0, lang });
  });
  const lx = w - 16 - 5 * step - 60;
  s += `<text x="${lx}" y="${h - 9}" font-family="${MONO}" font-size="9" fill="#6e6e76">0</text>`;
  GOLD.forEach((c, i) => (s += `<rect x="${lx + 12 + i * step}" y="${h - 18}" width="${cell}" height="${cell}" rx="2" fill="${c}"/>`));
  s += `<text x="${lx + 16 + 5 * step}" y="${h - 9}" font-family="${MONO}" font-size="9" fill="#6e6e76">30+</text>`;
  return s + '</svg>';
}

/** Contributions per month, three years side by side. */
export function monthsSvg(data, { lang = 'en', title = '' } = {}) {
  const w = 760; const h = 300; const l = 48; const b = 40; const t = title ? 56 : 20;
  const max = Math.max(...YEARS.flatMap((y) => data.years[y].months));
  const gw = (w - l - 16) / 12; const bw = (gw - 8) / 3;
  const shade = { 2024: '#5a4a22', 2025: '#9a7a33', 2026: '#e2bd5e' };
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title || 'Contributions per month')}"><rect width="${w}" height="${h}" fill="#0b0b0d"/>`;
  if (title) s += `<text x="16" y="30" font-family="${SANS}" font-size="18" font-weight="600" fill="#f2f2f2">${esc(title)}</text>`;
  for (const g of [0, 500, 1000]) if (g <= max) {
    const y = h - b - (g / max) * (h - b - t);
    s += `<line x1="${l}" x2="${w - 16}" y1="${y}" y2="${y}" stroke="#1a1a1e"/><text x="${l - 8}" y="${y + 4}" text-anchor="end" font-family="${MONO}" font-size="10" fill="#6e6e76">${fmt(g, lang)}</text>`;
  }
  for (let m = 0; m < 12; m++) {
    YEARS.forEach((y, i) => {
      const n = data.years[y].months[m]; const bh = (n / max) * (h - b - t);
      s += `<rect x="${l + m * gw + 4 + i * bw}" y="${h - b - bh}" width="${bw - 1}" height="${bh}" fill="${shade[y]}"><title>${y}-${m + 1}: ${n}</title></rect>`;
    });
    s += `<text x="${l + m * gw + gw / 2}" y="${h - b + 16}" text-anchor="middle" font-family="${MONO}" font-size="10" fill="#6e6e76">${MONTHS[lang][m]}</text>`;
  }
  YEARS.forEach((y, i) => (s += `<rect x="${l + i * 70}" y="${h - 14}" width="10" height="10" fill="${shade[y]}"/><text x="${l + 14 + i * 70}" y="${h - 5}" font-family="${MONO}" font-size="10" fill="#a3a3a8">${y}</text>`));
  return s + '</svg>';
}

const LANG_COLOR = { Rust: '#e2bd5e', Python: '#7d8fb3', TypeScript: '#5b9bd5', HTML: '#c86b4a', Go: '#4fb3a9', JavaScript: '#b5a642', CSS: '#8a6fb3', Shell: '#6a9955', C: '#888' };
export const langColor = (n) => LANG_COLOR[n] ?? '#555';

/** Language share per year as stacked horizontal bars. */
export function languagesSvg(data, { title = '', lang = 'en' } = {}) {
  const w = 760; const t = title ? 56 : 16; const rowH = 58; const h = t + YEARS.length * rowH + 8; const l = 70; const bw = w - l - 16;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title || 'Languages per year')}"><rect width="${w}" height="${h}" fill="#0b0b0d"/>`;
  if (title) s += `<text x="16" y="30" font-family="${SANS}" font-size="18" font-weight="600" fill="#f2f2f2">${esc(title)}</text>`;
  YEARS.forEach((y, r) => {
    const langs = data.years[y].languages; const sum = langs.reduce((a, x) => a + x.pct, 0);
    const y0 = t + r * rowH; let x = l;
    s += `<text x="16" y="${y0 + 20}" font-family="${MONO}" font-size="13" fill="#c9a24a">${y}</text>`;
    for (const x1 of langs) {
      const ww = (x1.pct / sum) * bw;
      s += `<rect x="${x}" y="${y0 + 4}" width="${Math.max(ww - 2, 1)}" height="24" rx="3" fill="${langColor(x1.name)}"><title>${x1.name} ${x1.pct}%</title></rect>`;
      if (ww > 70) s += `<text x="${x + 8}" y="${y0 + 21}" font-family="${MONO}" font-size="11" fill="#0b0b0d">${x1.name} ${x1.pct}%</text>`;
      x += ww;
    }
  });
  return s + '</svg>';
}

/** Hour-of-day profile (local commits). */
export function hoursSvg(data, { title = '' } = {}) {
  const w = 760; const h = 220; const l = 16; const b = 30; const t = title ? 56 : 16;
  const max = Math.max(...YEARS.flatMap((y) => data.years[y].hours));
  const bw = (w - l - 16) / 24;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title || 'Commits by hour')}"><rect width="${w}" height="${h}" fill="#0b0b0d"/>`;
  if (title) s += `<text x="16" y="30" font-family="${SANS}" font-size="18" font-weight="600" fill="#f2f2f2">${esc(title)}</text>`;
  for (let i = 0; i < 24; i++) {
    const n = data.years['2026'].hours[i]; const bh = (n / max) * (h - b - t);
    s += `<rect x="${l + i * bw + 2}" y="${h - b - bh}" width="${bw - 4}" height="${bh}" rx="2" fill="${i >= 21 || i < 5 ? '#7d6428' : '#e2bd5e'}"><title>${i}:00 — ${n}</title></rect>`;
    if (i % 3 === 0) s += `<text x="${l + i * bw + bw / 2}" y="${h - b + 16}" text-anchor="middle" font-family="${MONO}" font-size="10" fill="#6e6e76">${String(i).padStart(2, '0')}h</text>`;
  }
  return s + '</svg>';
}

/** 1200×630 social card. */
export function ogSvg(data) {
  const w = 1200; const h = 630; const y = data.years;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="#0b0b0d"/>`;
  s += `<text x="64" y="92" font-family="${MONO}" font-size="24" fill="#c9a24a">arpagon.co/wrapped</text>`;
  const top = (k) => y[k].languages[0].name;
  s += `<text x="1136" y="380" text-anchor="end" font-family="${SANS}" font-size="120" font-weight="700" fill="#e2bd5e">${data.total.growth}×</text>`;
  s += `<text x="1136" y="424" text-anchor="end" font-family="${MONO}" font-size="20" fill="#a3a3a8">2024 → 2026</text>`;
  s += `<text x="1136" y="520" text-anchor="end" font-family="${MONO}" font-size="22" fill="#f2f2f2">${top('2024')} → ${top('2026')}</text>`;
  s += `<text x="1136" y="552" text-anchor="end" font-family="${MONO}" font-size="16" fill="#6e6e76">top language</text>`;
  s += `<text x="64" y="170" font-family="${SANS}" font-size="64" font-weight="700" fill="#f2f2f2">Three years in code</text>`;
  s += `<text x="64" y="222" font-family="${SANS}" font-size="30" fill="#a3a3a8">2024 → 2026 · ${fmt(data.total.contributions)} contributions</text>`;
  YEARS.forEach((k, r) => {
    const y0 = 290 + r * 106;
    s += `<text x="64" y="${y0 + 44}" font-family="${MONO}" font-size="26" fill="#c9a24a">${k}</text>`;
    s += `<text x="64" y="${y0 + 74}" font-family="${MONO}" font-size="18" fill="#6e6e76">${fmt(y[k].contributions)}</text>`;
    s += yearGrid(y[k], { cell: 10, gap: 2, x0: 180, y0, label: false });
  });
  return s + '</svg>';
}
