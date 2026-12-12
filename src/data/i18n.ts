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
  en: ['3D animation', 'Trailers & cinematics', 'Environment art', 'Projection mapping', 'Props & vehicles', 'Real-time 3D'],
  pl: ['Animacja 3D', 'Zwiastuny i cinematiki', 'Środowiska 3D', 'Projection mapping', 'Rekwizyty i pojazdy', 'Grafika 3D real-time'],
};

export const tools = [
  'Unreal Engine 5',
  'Blender',
  'Substance 3D Painter',
  'Substance 3D Designer',
  'Photoshop',
  'After Effects',
];

export const t = {
  en: {
    siteTitle: 'Rose Render — Piotr Różycki | 3D Artist, Animation & Trailers',
    siteDescription:
      'Rose Render — Piotr Różycki, 3D artist from Toruń, Poland. 3D animation, trailers, real-time environments and projection mapping.',
    nav: { work: 'Work', about: 'About', contact: 'Contact' },
    menu: 'Menu',
    close: 'Close',
    skip: 'Skip to content',
    langSwitch: 'Polski',
    langSwitchShort: 'PL',
    heroKicker: '3D art · Animation · Trailers · Projection mapping',
    heroLead:
      '3D artist from Toruń, Poland. I create 3D animation, trailers, real-time environments and projection mapping for games, events and original films. Working commercially since 2020 — open to freelance projects.',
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
    clientsTitle: 'Worked with',
    aboutTeaserTitle: 'About me',
    aboutTeaser:
      'I work across 3D: environments and props, animation, trailers and projection mapping. Games are a big part of it, but the same skills drive festival shows and my own animated films.',
    readMore: 'Read more',
    contactTitle: 'Let’s work together',
    contactLead: 'I’m open to freelance projects: trailers, 3D animation, environments and projection mapping. Tell me what you need and I’ll get back to you.',
    contactBriefTitle: 'What helps in a first message',
    contactBrief: [
      ['Type of project', 'e.g. game trailer, 3D animation, environment, projection mapping'],
      ['Deadline', 'when it needs to be ready — a release date, trade show or event'],
      ['Budget', 'even a rough range helps me propose the right scope'],
      ['Materials', 'links, references, a game build or a short description of the idea'],
    ],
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
    siteTitle: 'Rose Render — Piotr Różycki | Grafika 3D, animacja i zwiastuny',
    siteDescription:
      'Rose Render — Piotr Różycki, grafik 3D z Torunia. Animacje 3D, zwiastuny, środowiska real-time i projection mapping.',
    nav: { work: 'Prace', about: 'O mnie', contact: 'Kontakt' },
    menu: 'Menu',
    close: 'Zamknij',
    skip: 'Przejdź do treści',
    langSwitch: 'English',
    langSwitchShort: 'EN',
    heroKicker: 'Grafika 3D · Animacja · Zwiastuny · Projection mapping',
    heroLead:
      'Grafik 3D z Torunia. Tworzę animacje 3D, zwiastuny, środowiska real-time i projection mapping dla gier, wydarzeń i do filmów autorskich. Komercyjnie od 2020 roku, otwarty na zlecenia.',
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
    clientsTitle: 'Współpracowałem z',
    aboutTeaserTitle: 'O mnie',
    aboutTeaser:
      'Działam w całym 3D: środowiska i modele, animacja, zwiastuny i projection mapping. Gry to duża część mojej pracy, ale te same umiejętności wykorzystuję w pokazach na festiwalach i własnych filmach animowanych.',
    readMore: 'Czytaj dalej',
    contactTitle: 'Porozmawiajmy o projekcie',
    contactLead: 'Jestem otwarty na zlecenia: zwiastuny, animacje 3D, środowiska i projection mapping. Napisz, czego potrzebujesz, a odezwę się.',
    contactBriefTitle: 'Co warto napisać w pierwszej wiadomości',
    contactBrief: [
      ['Rodzaj projektu', 'np. zwiastun gry, animacja 3D, środowisko, projection mapping'],
      ['Termin', 'na kiedy materiał ma być gotowy — premiera, targi, pokaz'],
      ['Budżet', 'nawet orientacyjne widełki pomagają dobrać zakres'],
      ['Materiały', 'linki, referencje, build gry albo krótki opis pomysłu'],
    ],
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
      en: 'Real-time environments in Unreal Engine for games, animation and visualisation: modelling, materials, set dressing and lighting.',
      pl: 'Środowiska real-time w Unreal Engine do gier, animacji i wizualizacji: modelowanie, materiały, set dressing i oświetlenie.',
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
    title: { en: 'Trailers & animation', pl: 'Zwiastuny i animacja' },
    text: {
      en: 'Trailers, cinematics and 3D animation, from the first shot in the engine to the final edit.',
      pl: 'Zwiastuny, cinematiki i animacje 3D, od pierwszego ujęcia w silniku po finalny montaż.',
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
