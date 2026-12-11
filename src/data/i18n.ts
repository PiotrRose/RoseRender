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
  { id: 'trailers', label: { en: 'Trailers', pl: 'Zwiastuny' } },
  { id: 'mapping', label: { en: 'Projection mapping', pl: 'Projection mapping' } },
  { id: 'graphic', label: { en: 'Graphic design', pl: 'Projektowanie graficzne' } },
] as const;
export type CategoryId = Exclude<(typeof categories)[number]['id'], 'all'>;

export function categoryLabel(id: string, lang: Lang): string {
  return categories.find((c) => c.id === id)?.label[lang] ?? id;
}

/** Pasek przewijany na stronie głównej. */
export const marquee = {
  en: ['Environment art', 'Game trailers', 'Cinematics', 'Props & vehicles', 'Projection mapping', 'Real-time 3D'],
  pl: ['Środowiska 3D', 'Zwiastuny gier', 'Cinematiki', 'Rekwizyty i pojazdy', 'Projection mapping', 'Grafika 3D real-time'],
};

export const tools = [
  'Unreal Engine 5',
  'Blender',
  'Substance 3D Painter',
  'Substance 3D Designer',
  'Photoshop',
  'After Effects',
  'Cinema 4D',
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
      '3D generalist from Toruń, Poland. Environment art in Unreal Engine, game trailers and animation for projection mapping. In commercial game development since 2020.',
    heroCta: 'See the work',
    heroCta2: 'Get in touch',
    showreel: 'Showreel / hero render',
    scroll: 'Scroll',
    toolsLabel: 'What I do',
    inFocus: 'In focus',
    selectedWork: 'Selected work',
    allWork: 'All work',
    viewProject: 'View project',
    viewAll: 'View all work',
    filterLabel: 'Filter by category',
    disciplines: 'What I do',
    aboutTeaserTitle: 'About Rose Render',
    aboutTeaser:
      'As a Lead 3D Artist I have defined the look of games and carried those decisions into the playable world — from material palettes and props to fully lit environments.',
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
    workLead: 'Selected 3D, game, trailer and projection mapping projects.',
    aboutTitle: 'About',
    contactPageTitle: 'Contact',
    notFoundTitle: 'Page not found',
    notFoundLead: 'This page does not exist or has moved.',
    goHome: 'Back to home',
    draftBadge: 'Draft — not published',
    cursorView: 'View',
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
      'Grafik 3D z Torunia. Środowiska w Unreal Engine, trailery gier i animacje do projection mappingu. W komercyjnym gamedevie od 2020 roku.',
    heroCta: 'Zobacz prace',
    heroCta2: 'Napisz do mnie',
    showreel: 'Showreel / render główny',
    scroll: 'Przewiń',
    toolsLabel: 'Czym się zajmuję',
    inFocus: 'Wyróżniona realizacja',
    selectedWork: 'Wybrane prace',
    allWork: 'Wszystkie prace',
    viewProject: 'Zobacz projekt',
    viewAll: 'Wszystkie prace',
    filterLabel: 'Filtruj według kategorii',
    disciplines: 'Czym się zajmuję',
    aboutTeaserTitle: 'O Rose Render',
    aboutTeaser:
      'Jako Lead 3D Artist określałem wygląd gier i przenosiłem te decyzje do grywalnego świata — od palety materiałów i rekwizytów po w pełni oświetlone środowiska.',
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
    workLead: 'Wybrane projekty 3D, do gier, zwiastuny i projection mapping.',
    aboutTitle: 'O mnie',
    contactPageTitle: 'Kontakt',
    notFoundTitle: 'Nie znaleziono strony',
    notFoundLead: 'Ta strona nie istnieje albo została przeniesiona.',
    goHome: 'Wróć na stronę główną',
    draftBadge: 'Szkic — nieopublikowany',
    cursorView: 'Zobacz',
  },
} satisfies Record<Lang, unknown>;

export const disciplines = [
  {
    id: 'env',
    title: { en: 'Environment art', pl: 'Środowiska 3D' },
    text: {
      en: 'Game environments in Unreal Engine: modelling, materials, set dressing and lighting.',
      pl: 'Środowiska do gier w Unreal Engine: modelowanie, materiały, set dressing i oświetlenie.',
    },
  },
  {
    id: 'assets',
    title: { en: 'Props, vehicles & characters', pl: 'Rekwizyty, pojazdy i postacie' },
    text: {
      en: 'Game-ready assets, from household props to vehicles and NPCs.',
      pl: 'Modele gotowe do gier — od przedmiotów codziennego użytku po pojazdy i postacie NPC.',
    },
  },
  {
    id: 'trailers',
    title: { en: 'Game trailers & UI', pl: 'Trailery gier i UI' },
    text: {
      en: 'Trailers captured in-engine and edited to the final cut, plus in-game interfaces.',
      pl: 'Trailery nagrywane w silniku i montowane do wersji finalnej, a także interfejsy w grach.',
    },
  },
  {
    id: 'mapping',
    title: { en: 'Projection mapping', pl: 'Projection mapping' },
    text: {
      en: 'Animations for architectural projection mapping, e.g. for Bella Skyway Festival in Toruń.',
      pl: 'Animacje do architektonicznego projection mappingu, m.in. na Bella Skyway Festival w Toruniu.',
    },
  },
];
