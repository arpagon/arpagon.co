import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

// Check the static fallback before any filters or charts run in a browser.
export function checkWrapped(dist) {
  const routes = { en: '/wrapped/', es: '/es/wrapped/', 'pt-BR': '/pt/wrapped/' };
  const views = ['year', 'years', 'languages', 'clients', 'months', 'mix', 'tools', 'skills'];
  let baseline;
  for (const [locale, path] of Object.entries(routes)) {
    const html = readFileSync(join(dist, path, 'index.html'), 'utf8');
    assert.ok(html.includes(`<html lang="${locale}">`));
    assert.ok(html.includes(`rel="canonical" href="https://arpagon.co${path}"`));
    for (const [lang, href] of Object.entries(routes)) {
      assert.ok(html.includes(`hreflang="${lang}" href="https://arpagon.co${href}"`));
    }
    const home = readFileSync(join(dist, path.replace('wrapped/', ''), 'index.html'), 'utf8');
    assert.ok(home.includes(`href="${path}"`));
    const figures = [...html.matchAll(/<figure class="ca" data-view="(\w+)">([\s\S]*?)<\/figure>/g)];
    assert.deepEqual(figures.map((m) => m[1]), views);
    const tables = figures.flatMap((m) => [...m[2].matchAll(/<tbody>([\s\S]*?)<\/tbody>/g)].map((t) => t[1]));
    assert.deepEqual(tables.map((body) => body.match(/<tr>/g)?.length), [12, 3, 5, 7, 10, 5, 2, 1, 3, 7, 3, 5]);
    // Locale differences: group thousands with a comma or period; percentages use decimal commas or dots.
    const values = tables.map((body) => [...body.matchAll(/<td>([\d,.]+)\s*(%?)<\/td>/g)].map(([, n, percent]) =>
      percent ? Number(n.replace(',', '.')) : Number(n.replace(/[,.]/g, ''))));
    baseline ??= values;
    assert.deepEqual(values, baseline, `${locale} Wrapped table values`);
    for (const suffix of ['.png', '-code.webp', '-agents.webp']) {
      const asset = `/media/wrapped/2026/${locale.slice(0, 2)}${suffix}`;
      assert.ok(html.includes(asset) && existsSync(join(dist, asset)), asset);
    }
  }
}
