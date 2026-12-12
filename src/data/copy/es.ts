import type { Copy } from './en';

export const es: Copy = {
  meta: {
    title: 'Jasper van Puffelen López · AI engineer',
    description:
      'Jasper van Puffelen López es AI engineer en NOBRAINERS. Lleva la IA a producción con método: spec primero y revisión humana siempre.',
  },
  role: 'AI engineer',
  tagline: 'Llevo la IA a producción con método.',
  a11y: {
    skip: 'Saltar al contenido',
    home: 'JasperVPL, inicio',
    primaryNav: 'Principal',
    footerNav: 'Pie de página',
    language: 'Idioma',
    toDark: 'Cambiar a tema oscuro',
    toLight: 'Cambiar a tema claro',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
  },
  nav: { projects: 'Proyectos', method: 'Cómo trabajo', about: 'Sobre mí', writing: 'Artículos', contact: 'Contacto', resources: 'Recursos', reading: 'Lecturas' },
  writeMe: 'Escríbeme',

  hero: {
    titleLine1: 'Llevo la IA a producción',
    titleLine2: 'con método.',
    lead: 'Soy Jasper, AI engineer en NOBRAINERS. Empiezo por el usuario, escribo la spec antes que el prompt y reviso lo que la IA entrega. Tengo background en marketing y trabajo en neerlandés, español e inglés.',
    thesis: 'La IA escribe el código. Lo que lo hace fiable es la spec previa y la revisión humana.',
    ctaPrimary: 'Ver proyectos',
    ctaSecondary: 'Escríbeme',
    seal: 'AI ENGINEER · CON MÉTODO · JASPERVPL.COM ·',
    cardLeft: { label: 'Orden', title: 'Primero el usuario.', text: 'Luego la plataforma, después el modelo.' },
    cardRight: { label: 'Background', title: 'Background en marketing.', text: 'Por eso empiezo por el usuario.' },
    ring: {
      user: { title: 'Usuario', sub: 'va primero' },
      spec: { title: 'Spec', sub: 'antes que el prompt' },
      review: { title: 'Revisión', sub: 'humana, siempre' },
      verify: { title: 'Comprobar', sub: 'compilar no basta' },
      nfc: { title: 'NFC-huis', sub: 'para mis abuelos' },
      opo: { title: 'OpoGenius', sub: 'en el App Store' },
      silbo: { title: 'Silbo', sub: 'IA en local' },
      skills: { title: 'Skills', sub: 'código abierto' },
    },
    noteLeft: ['Vivo en los Países Bajos.', 'Trabajo en tres idiomas.'],
    noteRight: ['Compilar no es validar.', 'Por eso compruebo.'],
  },

  work: {
    eyebrow: 'Proyectos',
    title: 'Lo que he ',
    titleEm: 'construido.',
    readMore: 'Ver el proyecto',
    all: 'Todos los proyectos',
  },

  method: {
    eyebrow: 'Método',
    title: 'Cómo ',
    titleEm: 'trabajo.',
    steps: [
      { title: 'Usuario', text: 'A quién le resuelvo qué. Después elijo la plataforma y, por último, el modelo.' },
      { title: 'Spec', text: 'Qué debe hacer, qué no debe hacer nunca y cómo sabré que funciona. Se escribe antes del primer prompt.' },
      { title: 'Revisión', text: 'La IA escribe gran parte del código. Yo decido qué se le pide y reviso lo que entrega.' },
      { title: 'Comprobación', text: 'Compilar no es validar. En NFC-huis, 37 tests cubren la lógica de la app.' },
    ],
  },
  flow: {
    eyebrow: 'Cómo trabajo',
    title: 'Del problema ',
    titleEm: 'al producto.',
    lead: 'Siete pasos. Baja despacio: el aura de arriba hace el recorrido contigo.',
    progress: 'Paso',
    cta: 'Cuéntame tu problema',
    labels: { core: 'LLM', spec: 'spec.md', docs: 'README.md', release: 'v1.0' },
    steps: [
      { label: 'El problema', title: 'Todo empieza ', titleEm: 'con un problema.', text: 'No con una herramienta ni con un modelo. Escucho qué falla, a quién le duele y cuánto cuesta no arreglarlo.' },
      { label: 'La mirada de marketing', title: 'Primero, ', titleEm: 'el usuario.', text: 'Vengo de cuatro años de marketing y SEO. Por eso pienso en quién lo va a usar antes de pensar en cómo se construye.' },
      { label: 'La estrategia', title: 'Un plan ', titleEm: 'antes que un prompt.', text: 'Defino el objetivo, el alcance y cómo sabremos que funciona. Después elijo la plataforma y, por último, el modelo.' },
      { label: 'La IA, con control', title: 'IA, con las ', titleEm: 'riendas puestas.', text: 'Integro modelos y skills con límites claros: qué pueden hacer, qué no deben hacer nunca y quién revisa lo que entregan.' },
      { label: 'De la spec a producción', title: 'De la spec ', titleEm: 'a producción.', text: 'La spec dice qué se construye y cómo sabré que funciona. La IA escribe gran parte del código; yo lo reviso y lo compruebo. Compilar no es validar.' },
      { label: 'La documentación', title: 'Que lo sepan usar ', titleEm: 'sin mí.', text: 'Cada herramienta sale con su manual: cómo se usa, qué hacer cuando falla y cómo cambiarla. La documentación es parte del producto.' },
      { label: 'La entrega', title: 'Problema resuelto. ', titleEm: 'Producto entregado.', text: 'En producción y con usuarios reales. Como OpoGenius en el App Store o NFC-huis en casa de mis abuelos.' },
    ],
  },

  stack: {
    eyebrow: 'Stack',
    title: 'Con qué ',
    titleEm: 'trabajo.',
    groups: { languages: 'Lenguajes', build: 'Con lo que construyo', local: 'IA en local', setup: 'Mi equipo' },
    setup: 'MacBook Pro con M5 Pro y 24 GB de memoria. Lo compré a principios de 2026 pensando en poder trabajar con modelos en local. Con él desarrollé Silbo, que usa un modelo de 7,7 GB que corre en mi propio Mac.',
  },

  about: {
    eyebrow: 'Sobre mí',
    title: 'Quién ',
    titleEm: 'soy.',
    intro: 'Soy Jasper van Puffelen López, AI engineer en NOBRAINERS. Llevo la IA a producción con método: empiezo por el usuario, escribo la spec antes que el prompt y reviso lo que la IA entrega. Nací en los Países Bajos, me crié en Gran Canaria y hoy vivo otra vez en los Países Bajos. Trabajo en español, neerlandés e inglés.',
    originTitle: 'De dónde vengo',
    stages: [
      {
        period: '2021-2024',
        title: 'Marketing y SEO',
        text: [
          'Estudié Marketing en la Universidad Rey Juan Carlos, con un Erasmus en la University of Vaasa (Finlandia). Después hice dos másteres: Marketing Digital en la Complutense y SEO Avanzado en Webpositer.',
        ],
        roles: [
          { head: '2021-2022 · Silk Marketing, Las Palmas', text: 'Asistente de marketing digital. Ese año abrí jaspervpl.com.' },
          { head: '2022-2024 · Amvos Digital, hoy Nifty Export', text: 'Consultor de marketing internacional y SEO, en remoto.' },
        ],
        close: 'Cuatro años mirando qué busca la gente, qué necesita y cómo se mide. Por eso hoy, antes de elegir un modelo, pregunto quién lo va a usar.',
      },
      {
        period: '2024-2025',
        title: 'Estudiar y construir con IA',
        text: [
          'Fue mi etapa de más estudio. Escribí mi primer artículo sobre IA en 2022, y en 2025 el blog ya giraba alrededor de ella. Creé mis propios GPT, monté automatizaciones con Make y dibujé el primer prototipo de OpoGenius. En 2025 también me mudé a los Países Bajos.',
        ],
      },
      {
        period: '2025-2026',
        title: 'Growth Tribe',
        text: [
          'Content & AI marketing specialist. Construí un agente de contenido con IA y un juego para medir cómo adopta la IA un equipo.',
          'En paralelo terminé OpoGenius, una app de estudio para opositores que hice en Swift dirigiendo a Claude y publiqué en el App Store en 2026. También me certifiqué en Claude Code in Action (Anthropic) y en SEO naar GEO (Beeckestijn).',
        ],
      },
      {
        period: 'Desde agosto de 2026',
        title: 'NOBRAINERS',
        text: [
          'AI engineer en La Haya. Llevo herramientas de IA de la idea a producción, con spec, revisión y documentación para quien las va a usar.',
          'Fuera del trabajo sigo construyendo: NFC-huis para mis abuelos, Silbo para dictar en local en mi Mac y skills de código abierto.',
        ],
      },
    ],
    methodTitle: 'Cómo trabajo',
    methodText: 'Siete pasos, del problema al producto.',
    methodLink: 'Ver los siete pasos',
    outsideTitle: 'Fuera del trabajo',
    outside: {
      before: 'Hice el Camino de Santiago desde Sarria con cuatro amigos y lo conté en un libro: ',
      book: 'Estoy muerto vivo',
      after: ', en Amazon. También leo mucho (Goodreads), veo cine (Letterboxd) y sigo la Fórmula 1.',
    },
  },

  writing: {
    eyebrow: 'Artículos',
    title: 'Últimos ',
    titleEm: 'artículos.',
    all: 'Todos los artículos',
    readMore: 'Leer artículo',
    dateLocale: 'es-ES',
  },

  contact: {
    label: 'Contacto',
    title: 'Si estás llevando IA a producción, ',
    titleEm: 'me interesa saber cómo lo haces.',
    text: 'Escríbeme o búscame en LinkedIn.',
  },

  footer: {
    site: 'Sitio',
    elsewhere: 'En otros sitios',
    email: 'Email',
    colophon: 'Marca JasperVPL v2 · Tipografía Fraunces e IBM Plex · Hecho con Astro',
  },
};
