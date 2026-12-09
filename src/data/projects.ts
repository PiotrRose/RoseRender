// Dane realizacji. Jak dodać nową: patrz HANDOFF.md, sekcja "Jak dodać realizację".
//
// UWAGA: poniższe wpisy to PRZYKŁADOWE OBSZARY z briefu, a nie potwierdzone realizacje.
// Wszystkie obrazy to oznaczone placeholdery (src: null). Nie dopisuj klientów,
// dat ani nagród, dopóki Piotr ich nie potwierdzi.

import type { CategoryId, Localized } from './i18n';

export type MediaItem = {
  /** image | video (plik mp4/webm) | embed (np. YouTube/Vimeo URL) */
  type: 'image' | 'video' | 'embed';
  /** Ścieżka w /public (np. "/projects/slug/01.jpg") albo URL. null = placeholder. */
  src: string | null;
  /** Wymiary oryginału — potrzebne, żeby strona nie skakała przy ładowaniu. */
  width: number;
  height: number;
  alt: Localized;
  caption?: Localized;
  /** Do której sekcji galerii należy materiał. */
  section: 'overview' | 'details' | 'process';
  /** Opcjonalny obraz zastępczy dla wideo. */
  poster?: string;
};

export type Project = {
  slug: string;
  category: CategoryId;
  title: Localized;
  summary: Localized;
  description: Localized;
  role: Localized | null;
  year: number | null;
  client: string | null;
  tools: string[];
  cover: { src: string | null; width: number; height: number; alt: Localized };
  media: MediaItem[];
  credits: { name: string; role: Localized }[];
  /** draft = budowany tylko z SHOW_DRAFTS=true (podgląd), published = zawsze. */
  status: 'draft' | 'published';
  /** Kolejność na liście (rosnąco). */
  order: number;
  /** Wyróżniona praca na stronie głównej (pierwsza z featured: true). */
  featured?: boolean;
};

const tbd: Localized = { en: 'To be supplied', pl: 'Do uzupełnienia' };

/** Zestaw placeholderów galerii w różnych proporcjach. */
function placeholderGallery(name: Localized): MediaItem[] {
  const ph = (
    section: MediaItem['section'],
    w: number,
    h: number,
    en: string,
    pl: string,
  ): MediaItem => ({
    type: 'image',
    src: null,
    width: w,
    height: h,
    section,
    alt: { en: `Placeholder — ${name.en}: ${en}`, pl: `Placeholder — ${name.pl}: ${pl}` },
    caption: { en, pl },
  });
  return [
    ph('overview', 1920, 1080, 'Main render (16:9)', 'Render główny (16:9)'),
    ph('overview', 1920, 1080, 'Alternate angle (16:9)', 'Inne ujęcie (16:9)'),
    ph('details', 1600, 1600, 'Close-up (1:1)', 'Zbliżenie (1:1)'),
    ph('details', 1200, 1600, 'Detail render (3:4)', 'Detal (3:4)'),
    ph('process', 1920, 1080, 'Wireframe / breakdown', 'Siatka / breakdown'),
    ph('process', 1920, 820, 'Texture sheet (21:9)', 'Arkusz tekstur (21:9)'),
  ];
}

function demo(
  slug: string,
  category: CategoryId,
  title: Localized,
  order: number,
  featured = false,
): Project {
  return {
    slug,
    category,
    title,
    summary: {
      en: '[PLACEHOLDER] Short summary of the project — to be supplied.',
      pl: '[PLACEHOLDER] Krótki opis projektu — do uzupełnienia.',
    },
    description: {
      en: '[PLACEHOLDER] Project description: brief, approach and result. Describe exactly what Piotr was responsible for in team productions.',
      pl: '[PLACEHOLDER] Opis projektu: założenia, podejście i efekt. Przy pracach zespołowych opisz dokładnie, za co odpowiadał Piotr.',
    },
    role: null,
    year: null,
    client: null,
    tools: [],
    cover: {
      src: null,
      width: 1600,
      height: 1000,
      alt: { en: `Placeholder cover — ${title.en}`, pl: `Placeholder okładki — ${title.pl}` },
    },
    media: placeholderGallery(title),
    credits: [],
    status: 'published',
    order,
    featured,
  };
}

export const allProjects: Project[] = [
  demo('3d-environments', 'games', { en: '3D environments', pl: 'Środowiska 3D' }, 1, true),
  demo('game-ready-assets', 'games', { en: 'Game-ready assets', pl: 'Modele do gier' }, 2),
  demo(
    'architectural-projections',
    'mapping',
    { en: 'Architectural projections', pl: 'Projekcje architektoniczne' },
    3,
  ),
  demo('characters-creatures', '3d', { en: 'Characters & creatures', pl: 'Postacie i stworzenia' }, 4),
  demo('visual-identities', 'graphic', { en: 'Visual identities', pl: 'Identyfikacja wizualna' }, 5),
  demo('cgi-animation', '3d', { en: 'CGI & animation', pl: 'CGI i animacja' }, 6),
];

export const showDrafts = process.env.SHOW_DRAFTS === 'true';

/** Projekty, które trafiają do buildu (drafty tylko w trybie podglądu). */
export const projects: Project[] = allProjects
  .filter((p) => p.status === 'published' || showDrafts)
  .sort((a, b) => a.order - b.order);

export const featuredProject = projects.find((p) => p.featured) ?? projects[0];

export { tbd };
