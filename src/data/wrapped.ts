import type { Locale } from './profile';

export const wrappedPath = (lang: Locale) => (lang === 'en' ? '/wrapped/' : `/${lang}/wrapped/`);

export const wrappedCopy = {
  en: {
    language: 'Language',
    summary: '9,050 local commits · 6,800 GitHub contributions',
    blurb: 'Code and coding agents in 2026. Compare monthly activity, tokens across seven clients and the models behind them.',
    cta: 'Explore Wrapped',
  },
  es: {
    language: 'Idioma',
    summary: '9.050 commits locales · 6.800 contribuciones en GitHub',
    blurb: 'Código y agentes en 2026. Compara la actividad mensual, los tokens de siete clientes y los modelos utilizados.',
    cta: 'Ver Wrapped',
  },
  pt: {
    language: 'Idioma',
    summary: '9.050 commits locais · 6.800 contribuições no GitHub',
    blurb: 'Código e agentes de programação em 2026. Compare a atividade mensal, os tokens de sete clientes e os modelos utilizados.',
    cta: 'Ver Wrapped',
  },
} as const;
