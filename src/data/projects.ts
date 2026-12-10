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

// Teksty do uzupełnienia przez Piotra (opis, rola, rok, klient, narzędzia).
const TBS_SUMMARY: Localized = {
  en: '[TO BE SUPPLIED] One-sentence summary of the project.',
  pl: '[DO UZUPEŁNIENIA] Jednozdaniowy opis projektu.',
};
const TBS_DESC: Localized = {
  en: '[TO BE SUPPLIED] What the project was and exactly which part of the work was Piotr’s.',
  pl: '[DO UZUPEŁNIENIA] Czym był projekt i za którą część pracy odpowiadał Piotr.',
};

function img(src: string, width: number, height: number, section: MediaItem['section'], en: string, pl: string): MediaItem {
  return { type: 'image', src, width, height, section, alt: { en, pl } };
}

/** Oznaczone miejsca na brakujące materiały. */
function placeholders(en: string, pl: string): MediaItem[] {
  return [
    { type: 'image', src: null, width: 1920, height: 1080, section: 'overview', alt: { en: `Placeholder — ${en}: more renders`, pl: `Placeholder — ${pl}: więcej renderów` }, caption: { en: 'More material to be supplied', pl: 'Więcej materiałów do uzupełnienia' } },
  ];
}

// Materiały z D:\PROJEKTY\FIRMA\Web (poprzednia strona). Tytuły z nazw plików — do potwierdzenia.
export const allProjects: Project[] = [
  {
    slug: 'vampire-clans',
    category: 'games',
    title: { en: "Vampire Clans", pl: "Vampire Clans" },
    summary: TBS_SUMMARY,
    description: TBS_DESC,
    role: null,
    year: null,
    client: null,
    tools: [],
    cover: { src: '/projects/vampire-clans/cover.jpg', width: 500, height: 500, alt: { en: "Vampire Clans — cover", pl: "Vampire Clans — miniatura" } },
    media: [
    img('/projects/vampire-clans/01.jpg', 1920, 1080, 'overview', "Vampire Clans — night street with gas lamps", "Vampire Clans — nocna ulica z latarniami"),
    img('/projects/vampire-clans/02.jpg', 1920, 1080, 'overview', "Vampire Clans — wooden crane and scaffolding", "Vampire Clans — drewniany dźwig i rusztowanie"),
    img('/projects/vampire-clans/03.jpg', 1920, 1080, 'overview', "Vampire Clans — underground cave hall", "Vampire Clans — podziemna jaskinia"),
    img('/projects/vampire-clans/04.jpg', 1920, 1080, 'overview', "Vampire Clans — old town square at night", "Vampire Clans — rynek starego miasta nocą"),
    img('/projects/vampire-clans/05.jpg', 1920, 1080, 'details', "Vampire Clans — tailor’s workshop interior", "Vampire Clans — wnętrze pracowni krawieckiej"),
    img('/projects/vampire-clans/06.jpg', 1920, 1080, 'details', "Vampire Clans — prop set: furniture and chests", "Vampire Clans — zestaw rekwizytów: meble i skrzynie"),
    img('/projects/vampire-clans/07.jpg', 1920, 1080, 'details', "Vampire Clans — laboratory props", "Vampire Clans — rekwizyty laboratorium"),
    img('/projects/vampire-clans/08.jpg', 1920, 1080, 'details', "Vampire Clans — blacksmith cellar", "Vampire Clans — piwnica kowala"),
    img('/projects/vampire-clans/09.jpg', 1920, 1080, 'details', "Vampire Clans — lumber yard props", "Vampire Clans — rekwizyty tartaku"),
    img('/projects/vampire-clans/10.jpg', 1920, 1080, 'details', "Vampire Clans — library interior", "Vampire Clans — wnętrze biblioteki"),
    img('/projects/vampire-clans/11.jpg', 1920, 1080, 'details', "Vampire Clans — dark staircase hall", "Vampire Clans — ciemny hol ze schodami"),
    img('/projects/vampire-clans/12.jpg', 1920, 1080, 'details', "Vampire Clans — forge props", "Vampire Clans — rekwizyty kuźni"),
    img('/projects/vampire-clans/13.jpg', 1920, 1080, 'process', "Vampire Clans — LOD levels breakdown", "Vampire Clans — poziomy LOD"),
    img('/projects/vampire-clans/14.jpg', 1548, 1136, 'process', "Vampire Clans — vertex colour breakdown", "Vampire Clans — breakdown vertex color"),
    { type: 'video', src: '/video/vampire-clans-room-timelapse.mp4', poster: '/video/vampire-clans-room-timelapse.jpg', width: 1920, height: 1080, section: 'process', alt: { en: 'Vampire Clans — room creation timelapse', pl: 'Vampire Clans — timelapse tworzenia pomieszczenia' }, caption: { en: 'Room creation timelapse', pl: 'Timelapse tworzenia pomieszczenia' } },
    ],
    credits: [],
    status: 'published',
    order: 1, featured: true,
  },
  {
    slug: 'time-gate',
    category: 'mapping',
    title: { en: "Time Gate", pl: "Time Gate" },
    summary: TBS_SUMMARY,
    description: TBS_DESC,
    role: null,
    year: null,
    client: null,
    tools: [],
    cover: { src: '/projects/time-gate/cover.jpg', width: 500, height: 500, alt: { en: "Time Gate — cover", pl: "Time Gate — miniatura" } },
    media: [
    img('/projects/time-gate/01.jpg', 1920, 1080, 'overview', "Time Gate — projection mapping on a medieval gate tower, photos from the show", "Time Gate — projection mapping na baszcie bramy, zdjęcia z pokazu"),
    img('/projects/time-gate/02.jpg', 1920, 1080, 'overview', "Time Gate — audience in front of the projection", "Time Gate — publiczność przed projekcją"),
    img('/projects/time-gate/03.jpg', 1920, 1080, 'process', "Time Gate — visualisation of the projection on the gate", "Time Gate — wizualizacja projekcji na bramie"),
    img('/projects/time-gate/04.jpg', 1920, 1080, 'process', "Time Gate — visualisation, alternate scene", "Time Gate — wizualizacja, inna scena"),
    ],
    credits: [],
    status: 'published',
    order: 2,
  },
  {
    slug: 'pizza-simulator',
    category: 'games',
    title: { en: "Pizza Simulator", pl: "Pizza Simulator" },
    summary: TBS_SUMMARY,
    description: TBS_DESC,
    role: null,
    year: null,
    client: null,
    tools: [],
    cover: { src: '/projects/pizza-simulator/cover.jpg', width: 500, height: 500, alt: { en: "Pizza Simulator — cover", pl: "Pizza Simulator — miniatura" } },
    media: [
    img('/projects/pizza-simulator/01.jpg', 1392, 781, 'overview', "Pizza Simulator — screenshot 1", "Pizza Simulator — zrzut 1"),
    img('/projects/pizza-simulator/02.jpg', 1392, 781, 'overview', "Pizza Simulator — screenshot 2", "Pizza Simulator — zrzut 2"),
    img('/projects/pizza-simulator/03.jpg', 1392, 781, 'details', "Pizza Simulator — screenshot 3", "Pizza Simulator — zrzut 3"),
    img('/projects/pizza-simulator/04.jpg', 1392, 781, 'details', "Pizza Simulator — screenshot 4", "Pizza Simulator — zrzut 4"),
    ],
    credits: [],
    status: 'published',
    order: 3,
  },
  {
    slug: 'personal-renders',
    category: '3d',
    title: { en: "Personal renders", pl: "Rendery autorskie" },
    summary: TBS_SUMMARY,
    description: TBS_DESC,
    role: null,
    year: null,
    client: null,
    tools: [],
    cover: { src: '/projects/personal-renders/cover.jpg', width: 500, height: 500, alt: { en: "Personal renders — cover", pl: "Rendery autorskie — miniatura" } },
    media: [
    img('/projects/personal-renders/01.jpg', 1080, 1350, 'overview', "Wrecked tank in a forest with hazmat-suited figures", "Wrak czołgu w lesie i postacie w kombinezonach"),
    img('/projects/personal-renders/02.jpg', 1600, 2000, 'overview', "Climbers on a snowy mountain slope", "Wspinacze na ośnieżonym zboczu"),
    img('/projects/personal-renders/03.jpg', 1080, 1350, 'overview', "Figure in a glowing forest opening", "Postać w świetlistym prześwicie lasu"),
    img('/projects/personal-renders/04.jpg', 1080, 1350, 'overview', "Soldiers with banners in a snowstorm", "Żołnierze ze sztandarami w zamieci"),
    img('/projects/personal-renders/05.jpg', 1600, 2000, 'overview', "Car on a forest road under a giant eye in the sky", "Samochód na leśnej drodze pod wielkim okiem na niebie"),
    img('/projects/personal-renders/06.jpg', 1600, 2000, 'overview', "Delivery cyclist in a forest by a neon sign", "Dostawca na rowerze w lesie przy neonie"),
    img('/projects/personal-renders/07.jpg', 1080, 1350, 'overview', "Astronaut playing an overgrown piano", "Astronauta grający na zarośniętym fortepianie"),
    img('/projects/personal-renders/08.jpg', 1080, 1350, 'overview', "Foggy street with a red neon sign", "Mglista ulica z czerwonym neonem"),
    img('/projects/personal-renders/09.jpg', 1080, 1350, 'overview', "Astronaut and a dinosaur in a jungle", "Astronauta i dinozaur w dżungli"),
    ],
    credits: [],
    status: 'published',
    order: 4,
  },
  {
    slug: 'characters',
    category: '3d',
    title: { en: "Characters & creatures", pl: "Postacie i stworzenia" },
    summary: TBS_SUMMARY,
    description: TBS_DESC,
    role: null,
    year: null,
    client: null,
    tools: [],
    cover: { src: '/projects/characters/cover.jpg', width: 500, height: 500, alt: { en: "Characters & creatures — cover", pl: "Postacie i stworzenia — miniatura" } },
    media: [
    img('/projects/characters/01.jpg', 1080, 1350, 'overview', "Character model 1", "Model postaci 1"),
    img('/projects/characters/02.jpg', 1080, 1350, 'overview', "Character model 2", "Model postaci 2"),
    img('/projects/characters/03.jpg', 1080, 1350, 'overview', "Character model 3", "Model postaci 3"),
    img('/projects/characters/04.jpg', 1920, 1080, 'details', "Animal models: cats, rats and bats", "Modele zwierząt: koty, szczury i nietoperze"),
    ],
    credits: [],
    status: 'published',
    order: 5,
  },
  {
    slug: 'priest-simulator',
    category: 'games',
    title: { en: "Priest Simulator — FPP animations", pl: "Priest Simulator — animacje FPP" },
    summary: TBS_SUMMARY,
    description: TBS_DESC,
    role: null,
    year: null,
    client: null,
    tools: [],
    cover: { src: '/projects/priest-simulator/cover.jpg', width: 500, height: 500, alt: { en: "Priest Simulator — FPP animations — cover", pl: "Priest Simulator — animacje FPP — miniatura" } },
    media: [
    { type: 'video', src: '/video/priest-simulator-fpp.mp4', poster: '/video/priest-simulator-fpp.jpg', width: 1280, height: 720, section: 'overview', alt: { en: 'Priest Simulator — first-person animations showcase', pl: 'Priest Simulator — pokaz animacji FPP' } },
    ],
    credits: [],
    status: 'published',
    order: 6,
  },
  {
    slug: 'celebrity-life',
    category: 'games',
    title: { en: "Celebrity Life", pl: "Celebrity Life" },
    summary: TBS_SUMMARY,
    description: TBS_DESC,
    role: null,
    year: null,
    client: null,
    tools: [],
    cover: { src: '/projects/celebrity-life/cover.jpg', width: 500, height: 500, alt: { en: "Celebrity Life — cover", pl: "Celebrity Life — miniatura" } },
    media: [
    img('/projects/celebrity-life/cover.jpg', 500, 500, 'overview', "Celebrity Life", "Celebrity Life"),
    ...placeholders("Celebrity Life", "Celebrity Life"),
    ],
    credits: [],
    status: 'published',
    order: 7,
  },
  {
    slug: 'hell-is-others',
    category: 'games',
    title: { en: "Hell Is Others", pl: "Hell Is Others" },
    summary: TBS_SUMMARY,
    description: TBS_DESC,
    role: null,
    year: null,
    client: null,
    tools: [],
    cover: { src: '/projects/hell-is-others/cover.jpg', width: 500, height: 500, alt: { en: "Hell Is Others — cover", pl: "Hell Is Others — miniatura" } },
    media: [
    img('/projects/hell-is-others/cover.jpg', 500, 500, 'overview', "Hell Is Others", "Hell Is Others"),
    ...placeholders("Hell Is Others", "Hell Is Others"),
    ],
    credits: [],
    status: 'published',
    order: 8,
  },
];

export const showDrafts = process.env.SHOW_DRAFTS === 'true';

/** Projekty, które trafiają do buildu (drafty tylko w trybie podglądu). */
export const projects: Project[] = allProjects
  .filter((p) => p.status === 'published' || showDrafts)
  .sort((a, b) => a.order - b.order);

export const featuredProject = projects.find((p) => p.featured) ?? projects[0];

export { tbd };
