import type { Copy } from './en';

export const nl: Copy = {
  meta: {
    title: 'Jasper van Puffelen López · AI-engineer',
    description:
      'Jasper van Puffelen López is AI-engineer bij NOBRAINERS. Hij brengt AI naar productie met een vaste methode: eerst de spec, altijd menselijke review.',
  },
  role: 'AI-engineer',
  tagline: 'Ik breng AI naar productie met een vaste methode.',
  a11y: {
    skip: 'Naar de inhoud',
    home: 'JasperVPL, home',
    primaryNav: 'Hoofdmenu',
    footerNav: 'Footer',
    language: 'Taal',
    toDark: 'Overschakelen naar donker thema',
    toLight: 'Overschakelen naar licht thema',
    openMenu: 'Menu openen',
    closeMenu: 'Menu sluiten',
  },
  nav: { projects: 'Projecten', method: 'Hoe ik werk', about: 'Over mij', writing: 'Artikelen', contact: 'Contact', resources: 'Resources', reading: 'Leeslijst' },
  writeMe: 'Mail me',

  hero: {
    titleLine1: 'Ik breng AI naar productie',
    titleLine2: 'met een vaste methode.',
    lead: 'Ik ben Jasper, AI-engineer bij NOBRAINERS. Ik begin bij de gebruiker, schrijf de spec vóór de prompt en review wat de AI oplevert. Ik heb een achtergrond in marketing en werk in het Nederlands, Spaans en Engels.',
    thesis: 'AI schrijft de code. De spec vooraf en de menselijke review maken het betrouwbaar.',
    ctaPrimary: 'Bekijk projecten',
    ctaSecondary: 'Mail me',
    seal: 'AI-ENGINEER · VASTE METHODE · JASPERVPL.COM ·',
    cardLeft: { label: 'Volgorde', title: 'Eerst de gebruiker.', text: 'Dan het platform, en pas dan het model.' },
    cardRight: { label: 'Achtergrond', title: 'Achtergrond in marketing.', text: 'Daarom begin ik bij de gebruiker.' },
    ring: {
      user: { title: 'Gebruiker', sub: 'komt eerst' },
      spec: { title: 'Spec', sub: 'vóór de prompt' },
      review: { title: 'Review', sub: 'menselijk, altijd' },
      verify: { title: 'Controle', sub: 'compileren is niet genoeg' },
      nfc: { title: 'NFC-huis', sub: 'voor mijn grootouders' },
      opo: { title: 'OpoGenius', sub: 'in de App Store' },
      silbo: { title: 'Silbo', sub: 'lokale AI' },
      skills: { title: 'Skills', sub: 'open source' },
    },
    noteLeft: ['Ik woon in Nederland.', 'Ik werk in drie talen.'],
    noteRight: ['Compileren is nog geen valideren.', 'Daarom controleer ik.'],
  },

  work: {
    eyebrow: 'Projecten',
    title: 'Wat ik heb ',
    titleEm: 'gebouwd.',
    readMore: 'Bekijk het project',
    all: 'Alle projecten',
  },

  method: {
    eyebrow: 'Methode',
    title: 'Hoe ik ',
    titleEm: 'werk.',
    steps: [
      { title: 'Gebruiker', text: 'Voor wie los ik wat op? Daarna kies ik het platform en pas dan het model.' },
      { title: 'Spec', text: 'Wat het moet doen, wat het nooit mag doen en hoe ik weet dat het werkt. Dat schrijf ik vóór de eerste prompt.' },
      { title: 'Review', text: 'AI schrijft een groot deel van de code. Ik bepaal wat ik vraag en review wat eruit komt.' },
      { title: 'Controle', text: 'Compileren is nog geen valideren. In NFC-huis dekken 37 tests de logica van de app.' },
    ],
  },
  flow: {
    eyebrow: 'Hoe ik werk',
    title: 'Van probleem ',
    titleEm: 'naar product.',
    lead: 'Zeven stappen. Scroll rustig: het aura hierboven reist met je mee.',
    progress: 'Stap',
    cta: 'Vertel me je probleem',
    labels: { core: 'LLM', spec: 'spec.md', docs: 'README.md', release: 'v1.0' },
    steps: [
      { label: 'Het probleem', title: 'Alles begint ', titleEm: 'met een probleem.', text: 'Niet met een tool of een model. Ik luister naar wat er misgaat, bij wie het pijn doet en wat het kost om het te laten liggen.' },
      { label: 'De marketingblik', title: 'Eerst ', titleEm: 'de gebruiker.', text: 'Ik kom uit vier jaar marketing en SEO. Daarom denk ik eerst aan wie het gaat gebruiken en pas daarna aan hoe ik het bouw.' },
      { label: 'De strategie', title: 'Een plan ', titleEm: 'vóór de prompt.', text: 'Ik bepaal het doel, de scope en hoe we weten dat het werkt. Daarna kies ik het platform en pas als laatste het model.' },
      { label: 'AI, onder controle', title: 'AI, met de ', titleEm: 'teugels strak.', text: 'Ik integreer modellen en skills met duidelijke grenzen: wat ze mogen, wat ze nooit mogen en wie controleert wat ze opleveren.' },
      { label: 'Van spec naar productie', title: 'Van spec ', titleEm: 'naar productie.', text: 'De spec zegt wat er gebouwd wordt en hoe ik weet dat het werkt. AI schrijft een groot deel van de code; ik review en test het. Compileren is nog geen valideren.' },
      { label: 'De documentatie', title: 'Bruikbaar ', titleEm: 'zonder mij.', text: 'Elke tool krijgt een handleiding mee: hoe je hem gebruikt, wat je doet als hij faalt en hoe je hem aanpast. Documentatie hoort bij het product.' },
      { label: 'De oplevering', title: 'Probleem opgelost. ', titleEm: 'Product opgeleverd.', text: 'In productie, met echte gebruikers. Zoals OpoGenius in de App Store of NFC-huis bij mijn grootouders thuis.' },
    ],
  },

  stack: {
    eyebrow: 'Stack',
    title: 'Waar ik mee ',
    titleEm: 'werk.',
    groups: { languages: 'Talen', build: 'Waarmee ik bouw', local: 'Lokale AI', setup: 'Mijn apparatuur' },
    setup: 'MacBook Pro met M5 Pro en 24 GB geheugen. Ik kocht hem begin 2026 om met lokale modellen te kunnen werken. Hierop ontwikkelde ik Silbo, dat een model van 7,7 GB gebruikt dat op mijn eigen Mac draait.',
  },

  about: {
    eyebrow: 'Over mij',
    title: 'Wie ',
    titleEm: 'ik ben.',
    intro: 'Ik ben Jasper van Puffelen López, AI-engineer bij NOBRAINERS. Ik breng AI naar productie met een vaste methode: ik begin bij de gebruiker, schrijf de spec vóór de prompt en review wat de AI oplevert. Ik ben geboren in Nederland, opgegroeid op Gran Canaria en woon nu weer in Nederland. Ik werk in het Spaans, Nederlands en Engels.',
    originTitle: 'Waar ik vandaan kom',
    stages: [
      {
        period: '2021-2024',
        title: 'Marketing en SEO',
        text: [
          'Ik studeerde Marketing aan de Universidad Rey Juan Carlos, met een Erasmus-semester aan de University of Vaasa (Finland). Daarna deed ik twee masters: Digitale Marketing aan de Universidad Complutense en Advanced SEO bij Webpositer.',
        ],
        roles: [
          { head: '2021-2022 · Silk Marketing, Las Palmas', text: 'Assistent digitale marketing. Dat jaar begon ik jaspervpl.com.' },
          { head: '2022-2024 · Amvos Digital, nu Nifty Export', text: 'Consultant internationale marketing en SEO, op afstand.' },
        ],
        close: 'Vier jaar lang keek ik naar wat mensen zoeken, wat ze nodig hebben en hoe je dat meet. Daarom vraag ik, voordat ik een model kies, wie het gaat gebruiken.',
      },
      {
        period: '2024-2025',
        title: 'Leren en bouwen met AI',
        text: [
          'In deze periode heb ik het meest geleerd. Mijn eerste artikel over AI schreef ik in 2022, en in 2025 ging de blog er bijna alleen nog over. Ik maakte mijn eigen GPT\'s, bouwde automatiseringen in Make en tekende het eerste prototype van OpoGenius. In 2025 verhuisde ik ook naar Nederland.',
        ],
      },
      {
        period: '2025-2026',
        title: 'Growth Tribe',
        text: [
          'Content & AI marketing specialist. Ik bouwde een AI-contentagent en een spel dat meet hoe een team AI omarmt.',
          'Ondertussen maakte ik OpoGenius af, een studie-app voor Spaanse ambtenarenexamens die ik in Swift bouwde door Claude aan te sturen en in 2026 in de App Store zette. Ook haalde ik de certificaten Claude Code in Action (Anthropic) en SEO naar GEO (Beeckestijn).',
        ],
      },
      {
        period: 'Sinds augustus 2026',
        title: 'NOBRAINERS',
        text: [
          'AI-engineer in Den Haag. Ik breng AI-tools van idee naar productie, met een spec, review en documentatie voor de mensen die ermee gaan werken.',
          'Buiten mijn werk blijf ik bouwen: NFC-huis voor mijn grootouders, Silbo om lokaal te dicteren op mijn Mac en open-source skills.',
        ],
      },
    ],
    methodTitle: 'Hoe ik werk',
    methodText: 'Zeven stappen, van probleem naar product.',
    methodLink: 'Bekijk de zeven stappen',
    outsideTitle: 'Buiten het werk',
    outside: {
      before: 'Ik liep de Camino de Santiago vanaf Sarria met vier vrienden en schreef er een boek over: ',
      book: 'Estoy muerto vivo',
      after: ' (in het Spaans, op Amazon). Verder lees ik veel (Goodreads), kijk ik films (Letterboxd) en volg ik de Formule 1.',
    },
  },

  writing: {
    eyebrow: 'Artikelen',
    title: 'Laatste ',
    titleEm: 'artikelen.',
    all: 'Alle artikelen',
    readMore: 'Lees artikel',
    dateLocale: 'nl-NL',
  },

  contact: {
    label: 'Contact',
    title: 'Breng je AI naar productie? ',
    titleEm: 'Dan hoor ik graag hoe je dat aanpakt.',
    text: 'Mail me of zoek me op via LinkedIn.',
  },

  footer: {
    site: 'Site',
    elsewhere: 'Elders',
    email: 'E-mail',
    colophon: 'JasperVPL brand v2 · Gezet in Fraunces en IBM Plex · Gebouwd met Astro',
  },
};
