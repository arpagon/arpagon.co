import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

// Check the static fallback before any filters or charts run in a browser.
export function checkWrapped(dist) {
  const routes = { en: '/wrapped/', es: '/es/wrapped/', 'pt-BR': '/pt/wrapped/' };
  const views = ['year', 'years', 'languages', 'clients', 'months', 'mix', 'tools', 'skills'];
  const weeks = JSON.parse(readFileSync(new URL('../src/components/wrapped/git-weeks.json', import.meta.url)));
  assert.deepEqual(Object.keys(weeks), ['experiments', 'main']);
  for (const series of Object.values(weeks)) {
    assert.equal(series.length, 52);
    for (const shares of series) {
      if (shares === null) continue;
      assert.equal(shares.length, 8);
      assert.ok(shares.every((v) => Number.isInteger(v * 10) && v >= 0 && v <= 100));
      assert.ok(Math.abs(shares.reduce((a, b) => a + b) - 100) < 0.4);
    }
  }
  assert.deepEqual(weeks.main.slice(44, 47).map((r) => r[1]), [57.3, 63.8, 75.8]);
  assert.equal(weeks.experiments[0], null);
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
    assert.deepEqual(tables.map((body) => body.match(/<tr>/g)?.length), [12, 3, 8, 3, 3, 3, 3, 7, 10, 5, 2, 1, 3, 7, 3, 5]);
    // Locale differences: group thousands with a comma or period; percentages use decimal commas or dots.
    const values = tables.map((body) => [...body.matchAll(/<td>([\d,.]+)\s*(%?)<\/td>/g)].map(([, n, percent]) =>
      percent ? Number(n.replace(',', '.')) : Number(n.replace(/[,.]/g, ''))));
    assert.deepEqual(values[2], [61.6, 45.8, 2.6, 23.4, 7.1, 18.6, 0.6, 2.9, 10.2, 3.8, 7.7, 2.4, 7.1, 2.1, 3.2, 1]);
    assert.equal(tables[3].match(/<td>—<\/td>/g)?.length, 3);
    const names = [...tables[2].matchAll(/<tr>\s*<td>([^<]+)<\/td>/g)].map((m) => m[1]);
    assert.deepEqual(names.slice(0, 7), ['Python', 'Rust', 'TypeScript', 'Go', 'Shell', 'JavaScript', 'HTML']);
    assert.ok(html.includes('origin/main'));
    for (const row of values.slice(2, 7)) {
      const columns = row.length === 3 ? 1 : 2;
      for (let i = 0; i < columns; i++) {
        const sum = row.filter((_, j) => j % columns === i).reduce((a, b) => a + b, 0);
        assert.ok(Math.abs(100 - sum) < 0.2);
      }
    }
    baseline ??= values;
    assert.deepEqual(values, baseline, `${locale} Wrapped table values`);
    for (const suffix of ['.png', '-code.webp', '-agents.webp']) {
      const asset = `/media/wrapped/2026/${locale.slice(0, 2)}${suffix}`;
      assert.ok(html.includes(asset) && existsSync(join(dist, asset)), asset);
    }
  }
}
