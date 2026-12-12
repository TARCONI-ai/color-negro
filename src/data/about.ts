import type { Lang } from './i18n';

// The about page. For now it holds what left the home page (who I am and the stack);
// the long version of my career will go here too.
export const aboutPath: Record<Lang, string> = {
  en: '/about/',
  es: '/es/sobre-mi/',
  nl: '/nl/over-mij/',
};

export const aboutMeta: Record<Lang, { title: string; description: string }> = {
  en: {
    title: 'About Jasper van Puffelen López · AI engineer',
    description: 'Who I am, where I come from and the stack I use to take AI to production.',
  },
  es: {
    title: 'Sobre Jasper van Puffelen López · AI engineer',
    description: 'Quién soy, de dónde vengo y el stack con el que llevo la IA a producción.',
  },
  nl: {
    title: 'Over Jasper van Puffelen López · AI-engineer',
    description: 'Wie ik ben, waar ik vandaan kom en de stack waarmee ik AI naar productie breng.',
  },
};
