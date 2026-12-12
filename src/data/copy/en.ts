// English copy. es.ts and nl.ts must have the same shape (the Copy type enforces it).
export const en = {
  meta: {
    title: 'Jasper van Puffelen López · AI engineer',
    description:
      'Jasper van Puffelen López is an AI engineer at NOBRAINERS. He takes AI to production with a method: spec first, human review always.',
  },
  role: 'AI engineer',
  tagline: 'Taking AI to production, with a method.',
  a11y: {
    skip: 'Skip to content',
    home: 'JasperVPL, home',
    primaryNav: 'Primary',
    footerNav: 'Footer',
    language: 'Language',
    toDark: 'Switch to dark theme',
    toLight: 'Switch to light theme',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  nav: { projects: 'Projects', method: 'How I work', about: 'About', writing: 'Writing', contact: 'Contact', resources: 'Resources', reading: 'Reading' },
  writeMe: 'Email me',

  hero: {
    titleLine1: 'I take AI to production',
    titleLine2: 'with a method.',
    lead: "I'm Jasper, AI engineer at NOBRAINERS. I start with the user, write the spec before the prompt and review what the AI delivers. I have a background in marketing and work in Dutch, Spanish and English.",
    thesis: 'AI writes the code. A spec up front and human review make it reliable.',
    ctaPrimary: 'See projects',
    ctaSecondary: 'Email me',
    seal: 'AI ENGINEER · WITH A METHOD · JASPERVPL.COM ·',
    cardLeft: { label: 'Order', title: 'User first.', text: 'Then the platform, and the model last.' },
    cardRight: { label: 'Background', title: 'Background in marketing.', text: 'That is why I start with the user.' },
    ring: {
      user: { title: 'User', sub: 'comes first' },
      spec: { title: 'Spec', sub: 'before the prompt' },
      review: { title: 'Review', sub: 'human, always' },
      verify: { title: 'Verify', sub: 'compiling is not enough' },
      nfc: { title: 'NFC-huis', sub: 'for my grandparents' },
      opo: { title: 'OpoGenius', sub: 'on the App Store' },
      silbo: { title: 'Silbo', sub: 'local AI' },
      skills: { title: 'Skills', sub: 'open source' },
    },
    noteLeft: ['I live in the Netherlands.', 'I work in three languages.'],
    noteRight: ['Compiling isn’t validating.', 'So I verify.'],
  },

  work: {
    eyebrow: 'Projects',
    title: 'What I have ',
    titleEm: 'built.',
    readMore: 'See the project',
    all: 'All projects',
  },

  method: {
    eyebrow: 'Method',
    title: 'How I ',
    titleEm: 'work.',
    steps: [
      { title: 'User', text: "Who I'm solving what for. Then I choose the platform, and the model last." },
      { title: 'Spec', text: "What it must do, what it must never do and how I'll know it works. I write it before the first prompt." },
      { title: 'Review', text: 'AI writes much of the code. I decide what to ask for and review what comes back.' },
      { title: 'Verification', text: "Compiling isn't validating. In NFC-huis, 37 tests cover the app's logic." },
    ],
  },
  flow: {
    eyebrow: 'How I work',
    title: 'From problem ',
    titleEm: 'to product.',
    lead: 'Seven steps. Scroll slowly: the aura above makes the journey with you.',
    progress: 'Step',
    cta: 'Tell me your problem',
    labels: { core: 'LLM', spec: 'spec.md', docs: 'README.md', release: 'v1.0' },
    steps: [
      { label: 'The problem', title: 'It all starts ', titleEm: 'with a problem.', text: 'Not with a tool or a model. I listen to what is broken, who it hurts and what it costs to leave it.' },
      { label: 'The marketing lens', title: 'First, ', titleEm: 'the user.', text: 'I spent four years in marketing and SEO. So I think about who will use it before I think about how to build it.' },
      { label: 'The strategy', title: 'A plan ', titleEm: 'before a prompt.', text: 'I set the goal, the scope and how we will know it works. Then I pick the platform and, last of all, the model.' },
      { label: 'AI, under control', title: 'AI, with the ', titleEm: 'reins on.', text: 'I integrate models and skills with clear limits: what they can do, what they must never do and who reviews what they deliver.' },
      { label: 'From spec to production', title: 'From spec ', titleEm: 'to production.', text: 'The spec says what gets built and how I will know it works. AI writes much of the code; I review it and test it. Compiling is not validating.' },
      { label: 'The documentation', title: 'Usable ', titleEm: 'without me.', text: 'Every tool ships with its manual: how to use it, what to do when it fails and how to change it. Documentation is part of the product.' },
      { label: 'The delivery', title: 'Problem solved. ', titleEm: 'Product delivered.', text: 'In production, with real users. Like OpoGenius on the App Store or NFC-huis in my grandparents\' home.' },
    ],
  },

  stack: {
    eyebrow: 'Stack',
    title: 'What I work ',
    titleEm: 'with.',
    groups: { languages: 'Languages', build: 'What I build with', local: 'Local AI', setup: 'My setup' },
    setup: 'MacBook Pro with M5 Pro and 24 GB of memory. I bought it in early 2026 to work with local models. I built Silbo on it, which uses a 7.7 GB model running on my own Mac.',
  },

  about: {
    eyebrow: 'About',
    title: 'Who ',
    titleEm: 'I am.',
    intro: "I'm Jasper van Puffelen López, AI engineer at NOBRAINERS. I take AI to production with a method: I start with the user, write the spec before the prompt and review what the AI delivers. I was born in the Netherlands, grew up in Gran Canaria and live in the Netherlands again. I work in Spanish, Dutch and English.",
    originTitle: 'Where I come from',
    stages: [
      {
        period: '2021-2024',
        title: 'Marketing and SEO',
        text: [
          'I studied Marketing at Universidad Rey Juan Carlos, with an Erasmus semester at the University of Vaasa (Finland). Then I did two master\'s degrees: Digital Marketing at Universidad Complutense and Advanced SEO at Webpositer.',
        ],
        roles: [
          { head: '2021-2022 · Silk Marketing, Las Palmas', text: 'Digital marketing assistant. That year I started jaspervpl.com.' },
          { head: '2022-2024 · Amvos Digital, now Nifty Export', text: 'International marketing and SEO consultant, remote.' },
        ],
        close: 'Four years of looking at what people search for, what they need and how to measure it. That is why, before I pick a model, I ask who is going to use it.',
      },
      {
        period: '2024-2025',
        title: 'Studying and building with AI',
        text: [
          'This was the period I studied the most. I wrote my first article about AI in 2022, and by 2025 the blog was all about it. I built my own GPTs, set up automations in Make and sketched the first prototype of OpoGenius. In 2025 I also moved to the Netherlands.',
        ],
      },
      {
        period: '2025-2026',
        title: 'Growth Tribe',
        text: [
          'Content & AI marketing specialist. I built an AI content agent and a game that measures how a team adopts AI.',
          'Alongside that I finished OpoGenius, a study app for Spanish civil service candidates that I built in Swift by directing Claude and released on the App Store in 2026. I also earned the Claude Code in Action (Anthropic) and SEO naar GEO (Beeckestijn) certificates.',
        ],
      },
      {
        period: 'Since August 2026',
        title: 'NOBRAINERS',
        text: [
          'AI engineer in The Hague. I take AI tools from idea to production, with a spec, review and documentation for the people who will use them.',
          'Outside work I keep building: NFC-huis for my grandparents, Silbo for local dictation on my Mac and open-source skills.',
        ],
      },
    ],
    methodTitle: 'How I work',
    methodText: 'Seven steps, from problem to product.',
    methodLink: 'See the seven steps',
    outsideTitle: 'Outside work',
    outside: {
      before: 'I walked the Camino de Santiago from Sarria with four friends and wrote a book about it: ',
      book: 'Estoy muerto vivo',
      after: ' (in Spanish, on Amazon). I also read a lot (Goodreads), watch films (Letterboxd) and follow Formula 1.',
    },
  },

  writing: {
    eyebrow: 'Writing',
    title: 'Latest ',
    titleEm: 'articles.',
    all: 'All articles',
    readMore: 'Read article',
    dateLocale: 'en-GB',
  },

  contact: {
    label: 'Contact',
    title: "If you're taking AI to production, ",
    titleEm: "I'd like to hear how you do it.",
    text: 'Email me or find me on LinkedIn.',
  },

  footer: {
    site: 'Site',
    elsewhere: 'Elsewhere',
    email: 'Email',
    colophon: 'JasperVPL brand v2 · Set in Fraunces and IBM Plex · Built with Astro',
  },
};

export type Copy = typeof en;
