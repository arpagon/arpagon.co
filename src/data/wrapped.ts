// Copy and helpers for /wrapped and the home "Wrapped" section.
// Numbers come from git-history.json (regenerate: see docs/wrapped.md).
import history from './git-history.json';
import type { Locale } from './profile';

export const wrapped = history as unknown as {
  updated: string; handle: string; stars: number;
  total: { contributions: number; localCommits: number; activeDays: number; growth: number };
  years: Record<'2024' | '2025' | '2026', {
    contributions: number; private: number; publicCommits: number; pullRequests: number; reviews: number; issues: number;
    localCommits: number; repos: number; activeDays: number;
    streak: { days: number; start: string; end: string }; peakDay: { date: string; count: number };
    bestMonth: number; months: number[]; bestWeekday: string; weekdays: number[]; hours: number[];
    languages: { name: string; pct: number }[];
    publicRepos: { repo: string; commits: number; lang: string | null; stars: number }[];
    calendar: number[]; start: string;
  }>;
};
export const YEARS = ['2024', '2025', '2026'] as const;
export const wrappedPath = (l: Locale) => (l === 'en' ? '/wrapped/' : `/${l}/wrapped/`);
export const ARTICLE = { en: '/writing/three-years-in-code/', es: '/writing/tres-anos-de-codigo/', pt: '/writing/three-years-in-code/' } as const;

const W = { en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], es: ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'], pt: ['segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado', 'domingo'] };
const WEN = { Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday', Sun: 'Sunday' } as Record<string, string>;
export const weekday = (d: string, l: Locale) => (l === 'en' ? WEN[d] : W[l][W.en.indexOf(d)]);
const MONTH = {
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
  pt: ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
};
export const month = (m: number, l: Locale) => MONTH[l][m - 1];
export const shortDate = (iso: string, l: Locale) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString({ en: 'en-US', es: 'es-CO', pt: 'pt-BR' }[l], { month: 'short', day: 'numeric', timeZone: 'UTC' });

export const wrappedCopy = {
  en: {
    title: 'Three years in code',
    description: '2024–2026 on GitHub and in git: 11,532 contributions, 7.7× more in 2026 than in 2024, and a language shift from Python to Rust.',
    kicker: 'git log --since=2024 --author=arpagon',
    lede: 'Most of my work lives in private repositories, so a public profile shows a fraction of it. This page counts all of it: GitHub contributions from public and private repos, plus the local git history on my machine, deduplicated.',
    stats: { contributions: 'contributions', growth: 'more in 2026 than 2024', days: 'days with commits', commits: 'commits in local git' },
    heatmap: 'Every day, three years',
    heatmapNote: 'GitHub contribution calendar, public and private repos. Each square is a day.',
    cards: { contributions: 'contributions', private: 'in private repos', streak: 'longest streak', days: 'days', bestMonth: 'best month', bestDay: 'busiest weekday', peak: 'peak day', languages: 'languages', repos: 'repos touched (local)' },
    story: {
      2024: 'The Python year. I co-found Emilia AI and write its computer-vision pipeline in Python; most of the year’s activity comes after August.',
      2025: 'The production year. Almost everything happens in private repos: Emilia’s video platform, its infrastructure and its GUI.',
      2026: 'The agent year. I work with coding agents every day; Rust arrives with bzz, TypeScript with the Pi extensions, and November is the busiest month of the three years.',
    },
    months: 'Month by month', monthsNote: '2026 runs to the date shown below; December has just started.',
    langs: 'From Python to Rust', langsNote: 'Share of changed lines per language in my local commits. Lockfiles, Markdown and config files excluded.',
    hours: 'When I commit', hoursNote: '2026, local time in Medellín. Darker bars are 21:00–05:00.',
    publicTitle: 'Public highlights, 2026', publicNote: 'Public repositories by my commit count this year.',
    gw: 'GitHub Wrapped says', gwNote: 'For comparison, the 2026 card from git-wrapped.com, which only sees GitHub.',
    method: 'How this is counted',
    methodBody: [
      'Contributions, streaks, months and weekdays come from the GitHub contribution calendar with private contributions included (commits, pull requests, reviews and issues).',
      'Languages, hours and repos come from git log across every repository on my laptop, my commits only, deduplicated by hash, without throwaway experiment checkpoints. Only totals are published here: no private repository names or commit messages.',
    ],
    read: 'Read the story behind the numbers',
    updated: 'Data as of',
    home: { title: 'Wrapped', blurb: 'Three years of code in one page: every day since 2024, the move from Python to Rust, and the year coding agents changed my pace.', cta: 'See my wrapped' },
  },
  es: {
    title: 'Tres años de código',
    description: '2024–2026 en GitHub y en git: 11.532 contribuciones, 7,7× más en 2026 que en 2024, y un cambio de Python a Rust.',
    kicker: 'git log --since=2024 --author=arpagon',
    lede: 'Casi todo mi trabajo vive en repositorios privados, así que un perfil público muestra solo una parte. Esta página lo cuenta todo: contribuciones en GitHub de repos públicos y privados, más el historial de git local de mi máquina, sin duplicados.',
    stats: { contributions: 'contribuciones', growth: 'más en 2026 que en 2024', days: 'días con commits', commits: 'commits en git local' },
    heatmap: 'Cada día, tres años',
    heatmapNote: 'Calendario de contribuciones de GitHub, repos públicos y privados. Cada cuadro es un día.',
    cards: { contributions: 'contribuciones', private: 'en repos privados', streak: 'racha más larga', days: 'días', bestMonth: 'mejor mes', bestDay: 'día más activo', peak: 'día pico', languages: 'lenguajes', repos: 'repos tocados (local)' },
    story: {
      2024: 'El año de Python. Cofundo Emilia AI y escribo su pipeline de visión por computadora en Python; casi toda la actividad llega después de agosto.',
      2025: 'El año de producción. Casi todo pasa en repos privados: la plataforma de video de Emilia, su infraestructura y su GUI.',
      2026: 'El año de los agentes. Trabajo con agentes de código todos los días; Rust llega con bzz, TypeScript con las extensiones de Pi, y noviembre es el mes más activo de los tres años.',
    },
    months: 'Mes a mes', monthsNote: '2026 va hasta la fecha indicada abajo; diciembre apenas empieza.',
    langs: 'De Python a Rust', langsNote: 'Porcentaje de líneas cambiadas por lenguaje en mis commits locales. Sin lockfiles, Markdown ni archivos de configuración.',
    hours: 'A qué hora hago commits', hoursNote: '2026, hora de Medellín. Las barras oscuras son 21:00–05:00.',
    publicTitle: 'Lo público, 2026', publicNote: 'Repositorios públicos según mis commits de este año.',
    gw: 'Lo que dice GitHub Wrapped', gwNote: 'Para comparar, la tarjeta 2026 de git-wrapped.com, que solo ve GitHub.',
    method: 'Cómo se cuenta',
    methodBody: [
      'Las contribuciones, rachas, meses y días salen del calendario de contribuciones de GitHub con las contribuciones privadas incluidas (commits, pull requests, reviews e issues).',
      'Los lenguajes, horas y repos salen de git log en todos los repositorios de mi portátil, solo mis commits, sin duplicados por hash y sin los checkpoints de experimentos desechables. Aquí solo se publican totales: ningún nombre de repo privado ni mensaje de commit.',
    ],
    read: 'Lee la historia detrás de los números',
    updated: 'Datos al',
    home: { title: 'Wrapped', blurb: 'Tres años de código en una página: cada día desde 2024, el paso de Python a Rust, y el año en que los agentes de código cambiaron mi ritmo.', cta: 'Ver mi wrapped' },
  },
  pt: {
    title: 'Três anos de código',
    description: '2024–2026 no GitHub e no git: 11.532 contribuições, 7,7× mais em 2026 do que em 2024, e uma mudança de Python para Rust.',
    kicker: 'git log --since=2024 --author=arpagon',
    lede: 'Quase todo o meu trabalho vive em repositórios privados, então um perfil público mostra só uma parte. Esta página conta tudo: contribuições no GitHub em repos públicos e privados, mais o histórico git local da minha máquina, sem duplicatas.',
    stats: { contributions: 'contribuições', growth: 'mais em 2026 do que em 2024', days: 'dias com commits', commits: 'commits no git local' },
    heatmap: 'Cada dia, três anos',
    heatmapNote: 'Calendário de contribuições do GitHub, repos públicos e privados. Cada quadrado é um dia.',
    cards: { contributions: 'contribuições', private: 'em repos privados', streak: 'maior sequência', days: 'dias', bestMonth: 'melhor mês', bestDay: 'dia mais ativo', peak: 'dia de pico', languages: 'linguagens', repos: 'repos tocados (local)' },
    story: {
      2024: 'O ano do Python. Cofundo a Emilia AI e escrevo seu pipeline de visão computacional em Python; quase toda a atividade vem depois de agosto.',
      2025: 'O ano da produção. Quase tudo acontece em repos privados: a plataforma de vídeo da Emilia, sua infraestrutura e sua GUI.',
      2026: 'O ano dos agentes. Trabalho com agentes de código todos os dias; Rust chega com o bzz, TypeScript com as extensões do Pi, e novembro é o mês mais ativo dos três anos.',
    },
    months: 'Mês a mês', monthsNote: '2026 vai até a data indicada abaixo; dezembro mal começou.',
    langs: 'De Python para Rust', langsNote: 'Porcentagem de linhas alteradas por linguagem nos meus commits locais. Sem lockfiles, Markdown e arquivos de configuração.',
    hours: 'Quando faço commits', hoursNote: '2026, horário de Medellín. As barras escuras são 21:00–05:00.',
    publicTitle: 'O lado público, 2026', publicNote: 'Repositórios públicos pelos meus commits deste ano.',
    gw: 'O que diz o GitHub Wrapped', gwNote: 'Para comparar, o cartão 2026 do git-wrapped.com, que só vê o GitHub.',
    method: 'Como é contado',
    methodBody: [
      'Contribuições, sequências, meses e dias vêm do calendário de contribuições do GitHub com as contribuições privadas incluídas (commits, pull requests, reviews e issues).',
      'Linguagens, horários e repos vêm do git log em todos os repositórios do meu notebook, só os meus commits, sem duplicatas por hash e sem checkpoints de experimentos descartáveis. Aqui só são publicados totais: nenhum nome de repo privado nem mensagem de commit.',
    ],
    read: 'Leia a história por trás dos números (em inglês)',
    updated: 'Dados de',
    home: { title: 'Wrapped', blurb: 'Três anos de código em uma página: cada dia desde 2024, a mudança de Python para Rust e o ano em que os agentes de código mudaram meu ritmo.', cta: 'Ver meu wrapped' },
  },
} as const;
