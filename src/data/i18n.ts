// Teksty interfejsu w obu językach. EN jest domyślny (adresy bez prefiksu),
// PL ma prefiks /pl/. Teksty oznaczone [DRAFT] wymagają zatwierdzenia przez Piotra.

export const languages = ['en', 'pl'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'en';

export type Localized = Record<Lang, string>;

/** Zwraca ścieżkę z prefiksem języka: url('pl', '/work/') -> '/pl/work/' */
export function url(lang: Lang, path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return lang === defaultLang ? clean : `/${lang}${clean}`;
}

/** Ta sama strona w drugim języku. */
export function alternatePath(pathname: string, target: Lang): string {
  const stripped = pathname.replace(/^\/pl(?=\/|$)/, '') || '/';
  if (/^\/404(\/|\.html)?$/.test(stripped)) return url(target, '/');
  return url(target, stripped);
}

export const categories = [
  { id: 'all', label: { en: 'All work', pl: 'Wszystkie prace' } },
  { id: '3d', label: { en: '3D art', pl: 'Grafika 3D' } },
  { id: 'games', label: { en: 'Game projects', pl: 'Projekty do gier' } },
  { id: 'mapping', label: { en: 'Projection mapping', pl: 'Projection mapping' } },
  { id: 'graphic', label: { en: 'Graphic design', pl: 'Projektowanie graficzne' } },
] as const;
export type CategoryId = Exclude<(typeof categories)[number]['id'], 'all'>;

export function categoryLabel(id: string, lang: Lang): string {
  return categories.find((c) => c.id === id)?.label[lang] ?? id;
}

export const tools = [
  'Blender',
  'Unreal Engine',
  'Substance Painter',
  'Character Creator',
  'iClone',
];

export const t = {
  en: {
    siteTitle: 'Rose Render — Piotr Różycki | 3D Artist & Game Art',
    siteDescription:
      'Rose Render is the studio of Piotr Różycki, a 3D artist and designer from Toruń, Poland: 3D art, game assets and environments, projection mapping and graphic design.',
    nav: { work: 'Work', about: 'About', contact: 'Contact' },
    menu: 'Menu',
    close: 'Close',
    skip: 'Skip to content',
    langSwitch: 'Polski',
    langSwitchShort: 'PL',
    heroKicker: '3D art · Game art · Projection mapping',
    heroLead:
      '[DRAFT] Rose Render is the studio of Piotr Różycki: modelling, materials, animation, game environments, projection mapping and graphic design.',
    heroCta: 'See the work',
    heroCta2: 'Get in touch',
    showreel: 'Showreel / hero render',
    scroll: 'Scroll',
    toolsLabel: 'Tools',
    inFocus: 'In focus',
    selectedWork: 'Selected work',
    allWork: 'All work',
    viewProject: 'View project',
    viewAll: 'View all work',
    filterLabel: 'Filter by category',
    disciplines: 'What I do',
    aboutTeaserTitle: 'About Rose Render',
    aboutTeaser:
      '[DRAFT] 3D artist and designer based in Toruń, Poland, working remotely with studios and agencies. Text to be approved by Piotr.',
    readMore: 'Read more',
    contactTitle: 'Let’s work together',
    contactLead: 'Have a project in mind? Write to me — I usually reply within a few working days.',
    emailPlaceholder: 'E-mail address to be confirmed',
    footerRights: 'All rights reserved.',
    based: 'Based in Toruń, Poland',
    placeholder: 'Placeholder',
    role: 'My role',
    client: 'Client',
    year: 'Year',
    toolsUsed: 'Tools',
    category: 'Category',
    credits: 'Credits',
    tbc: 'To be confirmed',
    sections: 'On this page',
    prev: 'Previous project',
    next: 'Next project',
    backToWork: 'All work',
    workTitle: 'Work',
    workLead: 'Selected 3D, game, projection mapping and design projects.',
    aboutTitle: 'About',
    contactPageTitle: 'Contact',
    notFoundTitle: 'Page not found',
    notFoundLead: 'This page does not exist or has moved.',
    goHome: 'Back to home',
    draftBadge: 'Draft — not published',
    cursorView: 'View',
    cursorDrag: 'Drag',
  },
  pl: {
    siteTitle: 'Rose Render — Piotr Różycki | Grafika 3D i grafika do gier',
    siteDescription:
      'Rose Render to pracownia Piotra Różyckiego, artysty 3D i projektanta z Torunia: grafika 3D, modele i środowiska do gier, projection mapping i projektowanie graficzne.',
    nav: { work: 'Prace', about: 'O mnie', contact: 'Kontakt' },
    menu: 'Menu',
    close: 'Zamknij',
    skip: 'Przejdź do treści',
    langSwitch: 'English',
    langSwitchShort: 'EN',
    heroKicker: 'Grafika 3D · Grafika do gier · Projection mapping',
    heroLead:
      '[SZKIC] Rose Render to pracownia Piotra Różyckiego: modelowanie, materiały, animacja, środowiska do gier, projection mapping i projektowanie graficzne.',
    heroCta: 'Zobacz prace',
    heroCta2: 'Napisz do mnie',
    showreel: 'Showreel / render główny',
    scroll: 'Przewiń',
    toolsLabel: 'Narzędzia',
    inFocus: 'Wyróżniona realizacja',
    selectedWork: 'Wybrane prace',
    allWork: 'Wszystkie prace',
    viewProject: 'Zobacz projekt',
    viewAll: 'Wszystkie prace',
    filterLabel: 'Filtruj według kategorii',
    disciplines: 'Czym się zajmuję',
    aboutTeaserTitle: 'O Rose Render',
    aboutTeaser:
      '[SZKIC] Artysta 3D i projektant z Torunia, pracujący zdalnie ze studiami i agencjami. Tekst do zatwierdzenia przez Piotra.',
    readMore: 'Czytaj dalej',
    contactTitle: 'Porozmawiajmy o projekcie',
    contactLead: 'Masz pomysł na projekt? Napisz — zwykle odpowiadam w ciągu kilku dni roboczych.',
    emailPlaceholder: 'Adres e-mail do potwierdzenia',
    footerRights: 'Wszelkie prawa zastrzeżone.',
    based: 'Toruń, Polska',
    placeholder: 'Placeholder',
    role: 'Moja rola',
    client: 'Klient',
    year: 'Rok',
    toolsUsed: 'Narzędzia',
    category: 'Kategoria',
    credits: 'Twórcy',
    tbc: 'Do potwierdzenia',
    sections: 'Na tej stronie',
    prev: 'Poprzedni projekt',
    next: 'Następny projekt',
    backToWork: 'Wszystkie prace',
    workTitle: 'Prace',
    workLead: 'Wybrane projekty 3D, do gier, projection mapping i projektowanie graficzne.',
    aboutTitle: 'O mnie',
    contactPageTitle: 'Kontakt',
    notFoundTitle: 'Nie znaleziono strony',
    notFoundLead: 'Ta strona nie istnieje albo została przeniesiona.',
    goHome: 'Wróć na stronę główną',
    draftBadge: 'Szkic — nieopublikowany',
    cursorView: 'Zobacz',
    cursorDrag: 'Obróć',
  },
} satisfies Record<Lang, unknown>;

export const disciplines = [
  {
    id: '3d',
    title: { en: '3D art & CGI', pl: 'Grafika 3D i CGI' },
    text: {
      en: '[DRAFT] Modelling, materials, lighting, rendering and animation.',
      pl: '[SZKIC] Modelowanie, materiały, oświetlenie, rendering i animacja.',
    },
  },
  {
    id: 'games',
    title: { en: 'Game art', pl: 'Grafika do gier' },
    text: {
      en: '[DRAFT] Game-ready assets, environments and characters for real-time engines.',
      pl: '[SZKIC] Modele gotowe do gier, środowiska i postacie dla silników czasu rzeczywistego.',
    },
  },
  {
    id: 'mapping',
    title: { en: 'Projection mapping', pl: 'Projection mapping' },
    text: {
      en: '[DRAFT] Content for architectural projections and live visual shows.',
      pl: '[SZKIC] Treści do projekcji architektonicznych i pokazów wizualnych.',
    },
  },
  {
    id: 'graphic',
    title: { en: 'Graphic design', pl: 'Projektowanie graficzne' },
    text: {
      en: '[DRAFT] Visual identities, key visuals and print.',
      pl: '[SZKIC] Identyfikacje wizualne, key visuale i druk.',
    },
  },
];
