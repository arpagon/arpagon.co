// Regenerates the static images for /wrapped and the "three years in code" posts from
// src/data/git-history.json: SVG + PNG (PNG needs ImageMagick with an SVG delegate).
// Usage: node scripts/wrapped-media.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { heatmapSvg, monthsSvg, languagesSvg, hoursSvg, ogSvg } from '../src/lib/wrapped-charts.mjs';

const data = JSON.parse(readFileSync('src/data/git-history.json', 'utf8'));
const dir = 'public/media/writing/three-years-in-code';
mkdirSync(dir, { recursive: true });
const charts = {
  heatmap: heatmapSvg(data, { title: 'Contributions per day, 2024–2026' }),
  months: monthsSvg(data, { title: 'Contributions per month' }),
  languages: languagesSvg(data, { title: 'Share of changed lines by language' }),
  hours: hoursSvg(data, { title: 'Commits by hour of day, 2026 (Medellín time)' }),
};
const png = (svg, out, width) => {
  writeFileSync(out.replace(/\.png$/, '.svg'), svg);
  execFileSync('magick', ['-density', '192', '-background', '#0b0b0d', out.replace(/\.png$/, '.svg'), '-resize', `${width}x`, '-strip', '-colors', '96', out]);
};
for (const [name, svg] of Object.entries(charts)) png(svg, `${dir}/${name}.png`, 1520);
png(ogSvg(data), 'public/wrapped-og.png', 1200);
console.log('wrapped media written');
