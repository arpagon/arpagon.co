// Weekly bars use rounded shares; the other charts use the static article tables.
import gitWeeks from './git-weeks.json';
(() => {
  const lang = document.documentElement.lang.split('-')[0];
  const [pick, commits, github, pi, leader, tableLabel, omit, noData] = {
    es: [
      'Elige un mes',
      'Commits locales',
      'Contribuciones en GitHub',
      'Pi · millones de tokens',
      'Modelo con más tokens en Pi',
      'Tabla mensual',
      'Comparar sin Pi',
      'Sin desglose',
    ],
    en: [
      'Choose a month',
      'Local commits',
      'GitHub contributions',
      'Pi · million tokens',
      'Top model in Pi by tokens',
      'Monthly table',
      'Compare without Pi',
      'No breakdown',
    ],
    pt: [
      'Escolha um mês',
      'Commits locais',
      'Contribuições no GitHub',
      'Pi · milhões de tokens',
      'Modelo com mais tokens no Pi',
      'Tabela mensal',
      'Comparar sem o Pi',
      'Sem dados detalhados',
    ],
  }[lang];
  const element = (tag, className, text) => {
    const node = document.createElement(tag);
    node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  const rows = (table) => [...table.tBodies[0].rows];
  const values = (row) => [...row.cells].map((cell) => cell.textContent.trim());
  const count = (value) => Number(value.replace(/[^\d]/g, ''));
  const pct = (value) => parseFloat(value.replace(',', '.'));
  const monthName = new Intl.DateTimeFormat(lang, { month: 'long', timeZone: 'UTC' });

  function switches(box, labels, render) {
    const controls = element('div', 'ca-switch');
    const activate = (index) => {
      [...controls.children].forEach((b, i) => b.setAttribute('aria-pressed', i === index));
      render(index);
    };
    labels.forEach((label, i) => {
      const button = element('button', '', label);
      button.type = 'button';
      button.onclick = () => activate(i);
      controls.append(button);
    });
    box.prepend(controls);
    activate(0);
  }

  function year(box, table) {
    const data = rows(table).map(values);
    const leaders = new Map(
      rows(document.querySelector('[data-view="months"] table'))
        .map(values)
        .map(([m, , model, share]) => [m, `${model} · ${share}`]),
    );
    const head = element('div', 'ca-head');
    const current = element('strong', '');
    head.append(current, element('span', '', pick + ' · 2026'));
    const plot = element('div', 'ca-plot');
    const labels = element('div', 'ca-labels');
    const bars = element('div', 'ca-bars');
    const footer = element('div', 'ca-head');
    const model = element('strong', '');
    footer.append(element('span', '', leader), model);
    const maxima = [commits, github, pi].map((title, i) => {
      const label = element('div', '', title);
      label.append(element('strong', ''));
      labels.append(label);
      return Math.max(...data.map((row) => count(row[i + 1])));
    });
    const select = (index) => {
      current.textContent = monthName.format(new Date(Date.UTC(2026, index, 1)));
      [...bars.children].forEach((button, i) => button.setAttribute('aria-pressed', i === index));
      [...labels.children].forEach((label, i) => (label.lastChild.textContent = data[index][i + 1]));
      model.textContent = leaders.get(data[index][0]) || noData;
    };
    data.forEach((row, i) => {
      const button = element('button', '');
      button.type = 'button';
      button.setAttribute(
        'aria-label',
        `${row[0]}: ${commits} ${row[1]}, ${github} ${row[2]}, ${pi} ${row[3]}. ${leader}: ${leaders.get(row[0]) || noData}`,
      );
      maxima.forEach((max, j) => {
        const slot = element('span', 'ca-slot');
        if (row[j + 1] === '—') slot.textContent = '—';
        else {
          const fill = element('i', '');
          fill.style.height = `${(count(row[j + 1]) * 100) / max}%`;
          slot.append(fill);
        }
        button.append(slot);
      });
      button.append(element('span', 'ca-month', row[0]));
      button.onclick = button.onfocus = () => select(i);
      button.onpointerenter = (e) => {
        if (e.pointerType === 'mouse') select(i);
      };
      button.onkeydown = (e) => {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        e.preventDefault();
        bars.children[(i + (e.key === 'ArrowRight' ? 1 : 11)) % 12].focus();
      };
      bars.append(button);
    });
    plot.append(labels, bars);
    const fold = element('details', '');
    fold.append(element('summary', '', tableLabel), table);
    box.replaceChildren(head, plot, footer, fold);
    select(10);
  }

  function clients(box, table) {
    const raw = rows(table);
    const names = values(table.rows[0]).slice(1);
    const label = element('label', 'ca-filter');
    const toggle = element('input', '');
    toggle.type = 'checkbox';
    label.append(toggle, omit);
    box.prepend(label);
    let column;
    function sort() {
      const value = (row) => count(values(row)[column]);
      const visible = raw.filter((row) => !toggle.checked || values(row)[0] !== 'Pi');
      visible.sort((a, b) => value(b) - value(a));
      const max = value(visible[0]);
      visible.forEach((row) => {
        const cell = row.cells[0];
        cell.classList.add('ca-mark');
        cell.style.setProperty('--value', `${(100 * value(row)) / max}%`);
      });
      names.forEach((_, i) =>
        table.rows[0].cells[i + 1].setAttribute('aria-sort', i + 1 === column ? 'descending' : 'none'),
      );
      table.tBodies[0].replaceChildren(...visible);
    }
    toggle.onchange = sort;
    switches(box, names, (i) => {
      column = i + 1;
      sort();
    });
  }

  function languageWeeks(annual, colors) {
    const [week, previous, next, help] = {
      en: ['Week', 'Previous week', 'Next week', 'Choose a week. Stripes mean no classified commits.'],
      es: ['Semana', 'Semana anterior', 'Semana siguiente', 'Elige una semana. Las rayas indican que no hay commits clasificables.'],
      pt: ['Semana', 'Semana anterior', 'Próxima semana', 'Escolha uma semana. As listras indicam que não há commits classificados.'],
    }[lang];
    const locale = document.documentElement.lang;
    const month = new Intl.DateTimeFormat(locale, { month: 'short', timeZone: 'UTC' });
    const date = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', timeZone: 'UTC' });
    const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });
    const day = (n) => new Date(Date.UTC(2026, 0, 1 + n));
    const range = (i) => week + ' ' + (i + 1) + ' · ' + date.formatRange(day(i * 7), day(i * 7 + 6));
    const groups = [gitWeeks.experiments, gitWeeks.main];
    const names = values(annual.rows[0]).slice(1);
    const plot = element('div', 'ca-weeks');
    const table = annual.cloneNode(true);
    const controls = element('div', 'ca-navigate');
    const label = element('strong', 'ca-period');
    label.setAttribute('aria-live', 'polite');
    const bars = [];
    let active;
    function choose(i) {
      active = (i + 52) % 52;
      label.textContent = range(active);
      bars.forEach((button, j) => {
        const selected = j % 52 === active;
        button.setAttribute('aria-pressed', selected);
        button.tabIndex = selected ? 0 : -1;
      });
      rows(table).forEach((row, k) => {
        groups.forEach((data, g) => {
          const value = data[active]?.[k];
          row.cells[g + 1].textContent = value == null ? '—' : number.format(value) + (lang === 'es' ? ' %' : '%');
        });
      });
    }
    plot.append(element('div', 'ca-guide', help));
    groups.forEach((data, g) => {
      const panel = element('div', 'ca-week-row');
      const axis = element('div', 'ca-week-axis');
      data.forEach((shares, i) => {
        const button = element('button', 'ca-stack');
        button.type = 'button';
        const text = names[g] + ' · ' + range(i) + (shares ? '' : ' · ' + noData);
        button.setAttribute('aria-label', text);
        if (shares) {
          shares.forEach((value, k) => {
            if (!value) return;
            const segment = element('i', '');
            segment.style.flexGrow = value;
            segment.style.backgroundColor = colors[k];
            button.append(segment);
          });
        }
        button.onclick = () => choose(i);
        button.onpointerenter = (e) => {
          if (e.pointerType === 'mouse' && !panel.contains(document.activeElement)) choose(i);
        };
        button.onkeydown = (e) => {
          const move = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: 51 }[e.key];
          if (move === undefined) return;
          e.preventDefault();
          choose(move);
          panel.children[active].focus({ preventScroll: true });
        };
        panel.append(button);
        bars.push(button);
      });
      for (let i = 0; i < 12; i++) {
        axis.append(element('span', '', month.format(new Date(Date.UTC(2026, i, 1))).replace('.', '')));
      }
      plot.append(element('strong', '', names[g]), panel, axis);
    });
    for (const [delta, title] of [[-1, previous], [1, next]]) {
      const button = element('button', '', delta === -1 ? '←' : '→');
      button.type = 'button';
      button.setAttribute('aria-label', title);
      button.onclick = () => choose(active + delta);
      controls.append(button);
      if (delta === -1) controls.append(label);
    }
    plot.append(controls, table);
    choose(46); // Nov 19–25, the last of three consecutive weeks led by Rust on main.
    return plot;
  }

  function languages(box, tables) {
    const headings = [...box.querySelectorAll('h4')];
    const periods = headings.map((h) => h.textContent);
    const colors = ['#73f8bc', '#ff7956', '#bda4ff', '#78d9ff', '#ec83bc', '#ffcb53', '#dfff55', '#9398b0'];
    const key = new Map(rows(tables[0]).map((row, i) => [values(row)[0], colors[i]]));
    const columns = values(tables[0].rows[0]).slice(1);
    const plot = element('div', 'ca-votes');
    const buttons = [];
    const selected = element('strong', 'ca-period');
    selected.setAttribute('aria-live', 'polite');
    const choose = (index) => {
      selected.textContent = periods[index];
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', i % periods.length === index));
      tables.forEach((t, i) => (t.hidden = i !== index));
    };
    for (const table of tables) {
      for (const row of rows(table)) {
        const label = row.cells[0];
        label.style.setProperty('--swatch', key.get(label.textContent.trim()));
      }
    }
    headings.forEach((h) => (h.hidden = true));
    columns.forEach((label, column) => {
      const panel = element('div', 'ca-cohort');
      panel.append(element('strong', '', label));
      tables.forEach((table, i) => {
        const button = element('button', '');
        button.type = 'button';
        const bar = element('span', 'ca-stack');
        const data = rows(table).map(values);
        const labels = [];
        for (const row of data) {
          const value = row[column + 1];
          if (value === '—') continue;
          const block = element('i', '');
          block.style.backgroundColor = key.get(row[0]);
          block.style.flexGrow = pct(value);
          bar.append(block);
          labels.push(row[0] + ' ' + value);
        }
        if (!labels.length) bar.textContent = '—';
        const description = [label, periods[i], ...labels].join(' · ');
        button.title = description;
        button.setAttribute('aria-label', labels.length ? description : description + ' · ' + noData);
        button.append(bar, element('span', '', periods[i]));
        button.onclick = () => choose(i);
        buttons.push(button);
        panel.append(button);
      });
      plot.append(panel);
    });
    const hint = {
      en: 'Select a bar · Quarterly bars include Rust in Other',
      es: 'Elige una barra · Por trimestre, Rust está en «Otros»',
      pt: 'Escolha uma barra · Por trimestre, Rust entra em “Outras”',
    }[lang];
    const summary = element('div', '');
    summary.append(element('div', 'ca-guide', hint), plot, selected, ...tables);
    const weekly = languageWeeks(tables[0], colors);
    box.replaceChildren(weekly, summary);
    const tabs = {
      en: ['52 weeks', 'Year and quarters'],
      es: ['52 semanas', 'Año y trimestres'],
      pt: ['52 semanas', 'Ano e trimestres'],
    }[lang];
    switches(box, tabs, (i) => {
      weekly.hidden = i !== 0;
      summary.hidden = i === 0;
    });
    choose(0);
  }

  for (const box of document.querySelectorAll('figure.ca')) {
    const tables = [...box.querySelectorAll('table')];
    const mode = box.dataset.view;
    if (mode === 'year') year(box, tables[0]);
    if (mode === 'clients') clients(box, tables[0]);
    if (mode === 'languages') languages(box, tables);
    if (['tools', 'months', 'mix'].includes(mode)) {
      for (const table of tables) {
        for (const row of rows(table)) {
          const cell = row.lastElementChild;
          const value = pct(cell.textContent);
          if (!Number.isFinite(value)) continue;
          cell.classList.add('ca-mark');
          cell.style.setProperty('--value', value + '%');
        }
      }
    }
    if (mode === 'months' || mode === 'mix') {
      const headings = [...box.querySelectorAll('h4')];
      switches(
        box,
        headings.map((h) => h.textContent),
        (i) => {
          tables.forEach((table, j) => {
            table.hidden = i !== j;
            headings[j].hidden = true;
          });
        },
      );
    }
  }
})();
