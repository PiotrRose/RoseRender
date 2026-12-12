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
  /** Krótki klip: odtwarzany automatycznie w pętli, bez dźwięku (jak GIF). */
  loop?: boolean;
  /** Opcjonalny obraz zastępczy dla wideo. */
  poster?: string;
};

export type Project = {
  slug: string;
  category: CategoryId;
  title: Localized;
  summary: Localized;
  description: Localized;
  /** W role, year i client: null = do potwierdzenia, '' = wiersz ukryty. */
  role: Localized | null | '';
  year: number | string | null;
  client: string | null;
  tools: string[];
  cover: { src: string | null; width: number; height: number; alt: Localized };
  media: MediaItem[];
  credits: { name: string; role: Localized }[];
  /** Linki zewnętrzne, np. ArtStation, Steam. */
  links?: { label: string; href: string }[];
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
    img('/projects/vampire-clans/env-01.jpg', 1920, 1080, 'overview', "Vampire Clans — environment: night street with gas lamps", "Vampire Clans — środowisko: nocna ulica z latarniami"),
    img('/projects/vampire-clans/env-02.jpg', 1920, 1080, 'overview', "Vampire Clans — environment: attic tailor's workshop", "Vampire Clans — środowisko: poddasze z pracownią krawiecką"),
    img('/projects/vampire-clans/env-03.jpg', 1920, 1080, 'overview', "Vampire Clans — environment: moonlit alchemist's study", "Vampire Clans — środowisko: gabinet alchemika w świetle księżyca"),
    img('/projects/vampire-clans/env-04.jpg', 1920, 1080, 'overview', "Vampire Clans — environment: library hall", "Vampire Clans — środowisko: sala biblioteczna"),
    img('/projects/vampire-clans/env-05.jpg', 1920, 1080, 'overview', "Vampire Clans — environment: trophy hall", "Vampire Clans — środowisko: sala trofeów"),
    img('/projects/vampire-clans/env-06.jpg', 1920, 1080, 'overview', "Vampire Clans — environment: crypt with coffins", "Vampire Clans — środowisko: krypta z trumnami"),
    img('/projects/vampire-clans/env-07.jpg', 1920, 1080, 'details', "Vampire Clans — environment: abandoned room", "Vampire Clans — środowisko: opuszczony pokój"),
    img('/projects/vampire-clans/env-08.jpg', 1920, 1080, 'details', "Vampire Clans — environment: street at night from above", "Vampire Clans — środowisko: nocna ulica z góry"),
    img('/projects/vampire-clans/env-09.jpg', 1920, 1080, 'details', "Vampire Clans — environment: dark staircase hall", "Vampire Clans — środowisko: ciemny hol ze schodami"),
    img('/projects/vampire-clans/env-10.jpg', 1920, 1080, 'details', "Vampire Clans — environment: stone workshop", "Vampire Clans — środowisko: kamienny warsztat"),
    img('/projects/vampire-clans/env-11.jpg', 1920, 1080, 'details', "Vampire Clans — environment: cellar storeroom", "Vampire Clans — środowisko: piwniczny magazyn"),
    img('/projects/vampire-clans/env-12.jpg', 1920, 1080, 'details', "Vampire Clans — environment: vault cellar with silver", "Vampire Clans — środowisko: piwnica-skarbiec ze srebrem"),
    img('/projects/vampire-clans/assets-01.jpg', 1920, 1080, 'details', "Vampire Clans — assets: old shelves, chests and books", "Vampire Clans — modele: stare regały, skrzynie i księgi"),
    img('/projects/vampire-clans/assets-02.jpg', 1920, 1080, 'details', "Vampire Clans — assets: red velvet furniture", "Vampire Clans — modele: meble z czerwonym aksamitem"),
    img('/projects/vampire-clans/assets-03.jpg', 1920, 1080, 'details', "Vampire Clans — assets: laboratory props", "Vampire Clans — modele: rekwizyty laboratorium"),
    img('/projects/vampire-clans/assets-04.jpg', 1920, 1080, 'details', "Vampire Clans — assets: forge and silver bars", "Vampire Clans — modele: kuźnia i sztabki srebra"),
    img('/projects/vampire-clans/assets-05.jpg', 1920, 1080, 'details', "Vampire Clans — assets: study furniture and bookcases", "Vampire Clans — modele: meble gabinetu i regały"),
    img('/projects/vampire-clans/assets-06.jpg', 1920, 1080, 'details', "Vampire Clans — assets: alchemy distillery", "Vampire Clans — modele: destylarnia alchemiczna"),
    img('/projects/vampire-clans/assets-07.jpg', 1920, 1080, 'details', "Vampire Clans — assets: machinery and chairs", "Vampire Clans — modele: maszyny i krzesła"),
    img('/projects/vampire-clans/assets-08.jpg', 1920, 1080, 'details', "Vampire Clans — assets: furniture and torture devices", "Vampire Clans — modele: meble i narzędzia tortur"),
    img('/projects/vampire-clans/assets-09.jpg', 1920, 1080, 'details', "Vampire Clans — assets: torture devices", "Vampire Clans — modele: narzędzia tortur"),
    img('/projects/vampire-clans/13.jpg', 1920, 1080, 'process', "Vampire Clans — LOD levels breakdown", "Vampire Clans — poziomy LOD"),
    img('/projects/vampire-clans/14.jpg', 1548, 1136, 'process', "Vampire Clans — vertex colour breakdown", "Vampire Clans — breakdown vertex color"),
    { type: 'video', src: '/video/vampire-clans-room-timelapse.mp4', poster: '/video/vampire-clans-room-timelapse.jpg', width: 1920, height: 1080, section: 'process', alt: { en: 'Vampire Clans — room creation timelapse', pl: 'Vampire Clans — timelapse tworzenia pomieszczenia' }, caption: { en: 'Room creation timelapse', pl: 'Timelapse tworzenia pomieszczenia' } },
    ],
    credits: [],
    status: 'published',
    order: 7,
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
    { type: 'video', src: '/video/time-gate.mp4', poster: '/video/time-gate.jpg', width: 1280, height: 720, section: 'overview', alt: { en: 'Time Gate — film from the show with the animation side by side', pl: 'Time Gate — film z pokazu z animacją obok' }, caption: { en: 'Film from the show', pl: 'Film z pokazu' } },
    img('/projects/time-gate/01.jpg', 1920, 1080, 'overview', "Time Gate — projection mapping on a medieval gate tower, photos from the show", "Time Gate — projection mapping na baszcie bramy, zdjęcia z pokazu"),
    img('/projects/time-gate/02.jpg', 1920, 1080, 'overview', "Time Gate — audience in front of the projection", "Time Gate — publiczność przed projekcją"),
    img('/projects/time-gate/03.jpg', 1920, 1080, 'process', "Time Gate — visualisation of the projection on the gate", "Time Gate — wizualizacja projekcji na bramie"),
    img('/projects/time-gate/04.jpg', 1920, 1080, 'process', "Time Gate — visualisation, alternate scene", "Time Gate — wizualizacja, inna scena"),
    ],
    credits: [],
    status: 'published',
    order: 3,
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
    status: 'draft',
    order: 3,
  },
  {
    slug: 'personal-renders',
    category: '3d',
    title: { en: "Personal renders", pl: "Rendery autorskie" },
    summary: {
      en: 'Daily renders: one-day personal art pieces.',
      pl: 'Daily renders: jednodniowe autorskie prace artystyczne.',
    },
    description: {
      en: 'A collection of daily renders: personal art pieces, each created in a single day. A space to try out ideas, moods and techniques outside of commercial work.',
      pl: 'Zbiór daily renders, czyli autorskich prac artystycznych, z których każda powstała w jeden dzień. Miejsce na sprawdzanie pomysłów, nastrojów i technik poza pracą komercyjną.',
    },
    role: '',
    year: '',
    client: '',
    tools: ['Blender', 'Unreal Engine', 'Substance 3D Painter'],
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
    img('/projects/personal-renders/10.jpg', 1080, 1920, 'overview', "Figure in a pastel cave", "Postać w pastelowej jaskini"),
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
    status: 'draft',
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
    { type: 'embed', src: 'https://www.youtube-nocookie.com/embed/vm8jCwaQuwY', width: 1920, height: 1080, section: 'overview', alt: { en: 'Priest Simulator — game trailer', pl: 'Priest Simulator — zwiastun gry' }, caption: { en: 'Game trailer', pl: 'Zwiastun gry' } },
    { type: 'video', src: '/video/priest-simulator-fpp.mp4', poster: '/video/priest-simulator-fpp.jpg', width: 1280, height: 720, section: 'overview', alt: { en: 'Priest Simulator — first-person animations showcase', pl: 'Priest Simulator — pokaz animacji FPP' } },
    { type: 'video', src: '/projects/priest-simulator/anim-01.mp4', poster: '/projects/priest-simulator/anim-01.jpg', width: 1280, height: 720, section: 'details', loop: true, alt: { en: 'Priest Simulator — FPP animation 1', pl: 'Priest Simulator — animacja FPP 1' } },
    { type: 'video', src: '/projects/priest-simulator/anim-02.mp4', poster: '/projects/priest-simulator/anim-02.jpg', width: 1280, height: 720, section: 'details', loop: true, alt: { en: 'Priest Simulator — FPP animation 2', pl: 'Priest Simulator — animacja FPP 2' } },
    { type: 'video', src: '/projects/priest-simulator/anim-03.mp4', poster: '/projects/priest-simulator/anim-03.jpg', width: 1280, height: 720, section: 'details', loop: true, alt: { en: 'Priest Simulator — FPP animation 3', pl: 'Priest Simulator — animacja FPP 3' } },
    { type: 'video', src: '/projects/priest-simulator/anim-04.mp4', poster: '/projects/priest-simulator/anim-04.jpg', width: 1280, height: 720, section: 'details', loop: true, alt: { en: 'Priest Simulator — FPP animation 4', pl: 'Priest Simulator — animacja FPP 4' } },
    { type: 'video', src: '/projects/priest-simulator/anim-05.mp4', poster: '/projects/priest-simulator/anim-05.jpg', width: 1280, height: 720, section: 'details', loop: true, alt: { en: 'Priest Simulator — FPP animation 5', pl: 'Priest Simulator — animacja FPP 5' } },
    { type: 'video', src: '/projects/priest-simulator/anim-06.mp4', poster: '/projects/priest-simulator/anim-06.jpg', width: 1280, height: 720, section: 'details', loop: true, alt: { en: 'Priest Simulator — FPP animation 6', pl: 'Priest Simulator — animacja FPP 6' } },
    { type: 'video', src: '/projects/priest-simulator/anim-07.mp4', poster: '/projects/priest-simulator/anim-07.jpg', width: 1280, height: 720, section: 'details', loop: true, alt: { en: 'Priest Simulator — FPP animation 7', pl: 'Priest Simulator — animacja FPP 7' } },
    { type: 'video', src: '/projects/priest-simulator/anim-08.mp4', poster: '/projects/priest-simulator/anim-08.jpg', width: 1280, height: 720, section: 'details', loop: true, alt: { en: 'Priest Simulator — FPP animation 8', pl: 'Priest Simulator — animacja FPP 8' } },
    { type: 'video', src: '/projects/priest-simulator/anim-09.mp4', poster: '/projects/priest-simulator/anim-09.jpg', width: 1280, height: 720, section: 'details', loop: true, alt: { en: 'Priest Simulator — FPP animation 9', pl: 'Priest Simulator — animacja FPP 9' } },
    ],
    credits: [],
    status: 'published',
    order: 5,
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
    status: 'draft',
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
    cover: { src: '/projects/hell-is-others/cover.jpg', width: 1080, height: 1080, alt: { en: "Hell Is Others — cover", pl: "Hell Is Others — miniatura" } },
    media: [
    { type: 'embed', src: 'https://player.vimeo.com/video/745004886?h=c94b4bf65d', width: 1920, height: 1080, section: 'overview', alt: { en: 'Hell Are Others — animated film', pl: 'Hell Are Others — film animowany' }, caption: { en: 'Film', pl: 'Film' } },
    { type: 'embed', src: 'https://player.vimeo.com/video/745017621?h=105dfe0f6f', width: 1920, height: 1080, section: 'overview', alt: { en: 'Hell Are Others — production breakdown', pl: 'Hell Are Others — breakdown realizacji' }, caption: { en: 'Breakdown', pl: 'Breakdown' } },
    img('/projects/hell-is-others/01.jpg', 1920, 1080, 'overview', "Hell Are Others — refugee camp by the lake", "Hell Are Others — obóz uchodźców nad jeziorem"),
    img('/projects/hell-is-others/02.jpg', 1920, 1080, 'overview', "Hell Are Others — shore with refugees and boats", "Hell Are Others — brzeg z uchodźcami i łodziami"),
    img('/projects/hell-is-others/03.jpg', 1920, 1080, 'overview', "Hell Are Others — boat wrecks and rubbish in the water", "Hell Are Others — wraki łodzi i śmieci w wodzie"),
    img('/projects/hell-is-others/04.jpg', 1920, 1080, 'overview', "Hell Are Others — masked refugee in the crowd", "Hell Are Others — zamaskowany uchodźca w tłumie"),
    img('/projects/hell-is-others/05.jpg', 1920, 1080, 'overview', "Hell Are Others — makeshift shacks seen through a window", "Hell Are Others — prowizoryczne baraki widziane przez okno"),
    img('/projects/hell-is-others/06.jpg', 1920, 1080, 'details', "Hell Are Others — boat on the water", "Hell Are Others — łódź na wodzie"),
    img('/projects/hell-is-others/07.jpg', 1920, 1080, 'details', "Hell Are Others — riot police character", "Hell Are Others — postać policjanta z oddziałów prewencji"),
    img('/projects/hell-is-others/08.jpg', 1920, 1080, 'details', "Hell Are Others — packed off-road car", "Hell Are Others — załadowany samochód terenowy"),
    img('/projects/hell-is-others/09.jpg', 1920, 1080, 'details', "Hell Are Others — city buses", "Hell Are Others — autobusy miejskie"),
    img('/projects/hell-is-others/10.jpg', 1920, 1080, 'details', "Hell Are Others — hooded refugee character", "Hell Are Others — postać uchodźcy w kapturze"),
    img('/projects/hell-is-others/11.jpg', 1920, 1080, 'details', "Hell Are Others — refugee character in a poncho", "Hell Are Others — postać uchodźcy w poncho"),
    img('/projects/hell-is-others/12.jpg', 1920, 1080, 'details', "Hell Are Others — tent camp props", "Hell Are Others — rekwizyty obozowiska"),
    img('/projects/hell-is-others/13.jpg', 1920, 1080, 'details', "Hell Are Others — fishing boat model", "Hell Are Others — model łodzi rybackiej"),
    ],
    credits: [],
    status: 'published',
    order: 2,
  },
];


// Opisy na podstawie opisów Piotra na ArtStation (artstation.com/piotr_rose), przetłumaczone i skrócone.
// Do zatwierdzenia przez Piotra.
const details: Record<string, Partial<Project>> = {
  'time-gate': {
    summary: {
      en: 'Animation for architectural projection mapping on a medieval gate tower, shown at Bella Skyway Festival in Toruń.',
      pl: 'Animacja do projection mappingu na średniowiecznej baszcie bramy, pokazana na Bella Skyway Festival w Toruniu.',
    },
    description: {
      en: 'Projection mapping animation created for a historic gate tower and presented at Bella Skyway Festival in Toruń. The gallery shows photos from the show and the visualisations prepared before it.',
      pl: 'Animacja do projection mappingu stworzona na zabytkową basztę bramy i pokazana na Bella Skyway Festival w Toruniu. Galeria zawiera zdjęcia z pokazu oraz wizualizacje przygotowane przed nim.',
    },
    role: { en: 'Concept, projection mapping, animation', pl: 'Projekt, mapping, animacja' },
    client: 'Bella Skyway Festival',
    year: 2023,
    tools: ['Blender', 'After Effects', 'Premiere Pro', 'Substance 3D Painter', 'Stable Diffusion (AI)'],
  },
  'vampire-clans': {
    summary: {
      en: '3D environments and game-ready assets for a dark vampire strategy game, built in Unreal Engine 5.',
      pl: 'Środowiska 3D i modele gotowe do gry dla mrocznej strategii o klanach wampirów, w Unreal Engine 5.',
    },
    description: {
      en: 'I created 3D environments and a large set of game assets for Vampire Clans, working closely with the publisher Rock Game and the developer RagnaCode. Environments were built in Blender and Unreal Engine 5; props were modelled and textured with attention to both look and gameplay function, so every object adds to a cohesive, immersive world.',
      pl: 'Tworzyłem środowiska 3D i duży zestaw modeli do gry Vampire Clans, w ścisłej współpracy z wydawcą Rock Game i studiem RagnaCode. Środowiska powstały w Blenderze i Unreal Engine 5, a rekwizyty modelowałem i teksturowałem tak, by dobrze wyglądały i miały sens w rozgrywce, budując spójny, wciągający świat.',
    },
    role: { en: '3D environment artist, game assets', pl: 'Środowiska 3D, modele do gry' },
    client: 'Rock Game (publisher), RagnaCode (developer)',
    year: '2022–2023',
    tools: ['Blender', 'Unreal Engine 5', 'Substance 3D Painter', 'Substance 3D Designer', 'Quixel Mixer'],
    links: [
      { label: 'ArtStation — Environment', href: 'https://www.artstation.com/artwork/QXVOWE' },
      { label: 'ArtStation — Assets', href: 'https://www.artstation.com/artwork/qew8JR' },
      { label: 'Steam', href: 'https://store.steampowered.com/app/1578940/Vampire_Clans/' },
    ],
  },
  'pizza-simulator': {
    summary: { en: 'Game trailer for Pizza Simulator.', pl: 'Zwiastun gry Pizza Simulator.' },
    description: {
      en: 'Trailer for Pizza Simulator, a restaurant management game in which the player runs their own pizzeria. Made in 2020.',
      pl: 'Zwiastun gry Pizza Simulator, symulatora prowadzenia własnej pizzerii. Zrealizowany w 2020 roku.',
    },
    role: { en: 'Game trailer', pl: 'Zwiastun gry' },
    year: 2020,
    tools: ['Cinema 4D', 'Blender', 'Unreal Engine', 'After Effects'],
    links: [
      { label: 'ArtStation', href: 'https://www.artstation.com/artwork/49Vgm4' },
      { label: 'Steam', href: 'https://store.steampowered.com/app/1385290/Pizza_Simulator/' },
    ],
  },
  'priest-simulator': {
    summary: { en: 'First-person animations for Priest Simulator.', pl: 'Animacje z perspektywy pierwszej osoby do gry Priest Simulator.' },
    description: {
      en: 'First-person (FPP) weapon and action animations for Priest Simulator, a comedic action game.',
      pl: 'Animacje z perspektywy pierwszej osoby (FPP) do Priest Simulator — komediowej gry akcji.',
    },
    role: { en: 'FPP animations', pl: 'Animacje FPP' },
    client: 'Asmodev',
    year: 2021,
    tools: ['Unity', 'Blender', 'Cinema 4D', 'Unreal Engine'],
    links: [{ label: 'ArtStation', href: 'https://www.artstation.com/artwork/4XKo3l' }, { label: 'YouTube', href: 'https://www.youtube.com/watch?v=vm8jCwaQuwY' }],
  },
  'hell-is-others': {
    category: '3d',
    title: { en: 'Hell Are Others', pl: 'Hell Are Others' },
    summary: {
      en: 'Original animated film about migration and refugees.',
      pl: 'Autorski film animowany o migracji i uchodźcach.',
    },
    description: {
      en: 'An original animated film about the global problem of migration and refugees, full of references to the Bible, art, literature and comics. Inspirations include the comic “Temple of Refuge” by Sartep Namiq, the exodus to the promised land and the Levitical cities of refuge, and Janusz Głowacki’s play “Antigone in New York”.',
      pl: 'Autorski film animowany o globalnym problemie migracji i uchodźców, pełen odniesień do Biblii, sztuki, literatury i komiksu. Inspiracjami były m.in. komiks „Temple of Refuge” Sartepa Namiqa, wędrówka do ziemi obiecanej i lewickie miasta schronienia oraz dramat Janusza Głowackiego „Antygona w Nowym Jorku”.',
    },
    role: { en: 'Author — 3D, animation, direction', pl: 'Autor — 3D, animacja, reżyseria' },
    year: 2022,
    client: '',
    tools: ['Blender', 'After Effects', 'Premiere Pro', 'Substance 3D Painter', 'Marvelous Designer'],
    links: [{ label: 'ArtStation', href: 'https://www.artstation.com/artwork/aG5y02' }],
  },
};

/** Realizacje opisane na ArtStation; grafiki z folderów Piotra (ARTSTATION, PobraneZArtstation). */
const artstationOnly: Project[] = [
  {
    slug: 'medic-pacific-war',
    category: 'trailers',
    title: { en: 'Medic: Pacific War — trailer', pl: 'Medic: Pacific War — zwiastun' },
    summary: {
      en: 'Game trailer: production and animation in Unreal Engine.',
      pl: 'Zwiastun gry: realizacja i animacja w Unreal Engine.',
    },
    description: {
      en: 'I produced the trailer for Medic: Pacific War: shot planning, character and camera animation, rendering in Unreal Engine and the final edit. The gallery shows the key art I prepared for the trailer thumbnail.',
      pl: 'Zrealizowałem zwiastun gry Medic: Pacific War: od planu ujęć, przez animację postaci i kamer oraz render w Unreal Engine, po montaż. Galeria pokazuje key art przygotowany na miniaturę zwiastuna.',
    },
    role: { en: 'Trailer production, animation', pl: 'Realizacja zwiastuna, animacja' },
    year: 2026,
    client: 'Hypnotic Ants',
    tools: ['Unreal Engine', 'After Effects', 'Premiere Pro', 'Blender', 'Substance 3D Painter', 'iClone'],
    cover: { src: '/projects/medic-pacific-war/cover.jpg', width: 1000, height: 1000, alt: { en: 'Medic: Pacific War — cover', pl: 'Medic: Pacific War — miniatura' } },
    media: [
    { type: 'embed', src: 'https://www.youtube-nocookie.com/embed/rVbRgfDt_xY', width: 1920, height: 1080, section: 'overview', alt: { en: 'Medic: Pacific War — trailer', pl: 'Medic: Pacific War — zwiastun' }, caption: { en: 'Trailer', pl: 'Zwiastun' } },
    img('/projects/medic-pacific-war/01.jpg', 2000, 1125, 'overview', "Medic: Pacific War — key art: medic carrying a wounded soldier", "Medic: Pacific War — key art: sanitariusz niosący rannego żołnierza"),
    img('/projects/medic-pacific-war/02.jpg', 1920, 1080, 'details', "Medic: Pacific War — trailer thumbnail with logo", "Medic: Pacific War — miniatura zwiastuna z logo"),
    ],
    credits: [],
    links: [{ label: 'Steam', href: 'https://store.steampowered.com/app/1281640/Medic_Pacific_War/' }, { label: 'YouTube', href: 'https://www.youtube.com/watch?v=rVbRgfDt_xY' }],
    status: 'published',
    order: 1.6,
  },
  {
    slug: 'ship-graveyard-3',
    category: 'trailers',
    title: { en: 'Ship Graveyard Simulator 3 — trailer', pl: 'Ship Graveyard Simulator 3 — zwiastun' },
    summary: {
      en: 'Demo trailer: direction, animation and rendering in Unreal Engine.',
      pl: 'Zwiastun dema: realizacja, animacja i render w Unreal Engine.',
    },
    description: {
      en: 'I produced the demo trailer for Ship Graveyard Simulator 3: planning the shots, animating cameras and characters, rendering sequences in Unreal Engine and editing the final cut. The gallery shows frames from the rendered shots.',
      pl: 'Zrealizowałem zwiastun dema Ship Graveyard Simulator 3: od zaplanowania ujęć, przez animację kamer i postaci oraz render sekwencji w Unreal Engine, po montaż. Galeria pokazuje klatki z wyrenderowanych ujęć.',
    },
    role: { en: 'Trailer production, animation', pl: 'Realizacja zwiastuna, animacja' },
    year: 2026,
    client: 'Hypnotic Ants, Games Incubator',
    tools: ['Unreal Engine', 'After Effects', 'Premiere Pro', 'Substance 3D Painter', 'Blender'],
    cover: { src: '/projects/ship-graveyard-3/cover.jpg', width: 1000, height: 1000, alt: { en: 'Ship Graveyard Simulator 3 — cover', pl: 'Ship Graveyard Simulator 3 — miniatura' } },
    media: [
    { type: 'embed', src: 'https://www.youtube-nocookie.com/embed/pgmIaW6k50U', width: 1920, height: 1080, section: 'overview', alt: { en: 'Ship Graveyard Simulator 3 — demo trailer', pl: 'Ship Graveyard Simulator 3 — zwiastun dema' }, caption: { en: 'Demo trailer', pl: 'Zwiastun dema' } },
    img('/projects/ship-graveyard-3/01.jpg', 2000, 1125, 'overview', "Ship Graveyard Simulator 3 — worker facing a beached ship", "Ship Graveyard Simulator 3 — robotnik przed wyrzuconym na brzeg statkiem"),
    img('/projects/ship-graveyard-3/02.jpg', 2000, 1125, 'overview', "Ship Graveyard Simulator 3 — port city panorama", "Ship Graveyard Simulator 3 — panorama portowego miasta"),
    img('/projects/ship-graveyard-3/03.jpg', 2000, 1125, 'overview', "Ship Graveyard Simulator 3 — steel mill interior", "Ship Graveyard Simulator 3 — wnętrze huty"),
    img('/projects/ship-graveyard-3/04.jpg', 2000, 1125, 'details', "Ship Graveyard Simulator 3 — truck in the steel mill", "Ship Graveyard Simulator 3 — ciężarówka w hucie"),
    img('/projects/ship-graveyard-3/05.jpg', 2000, 1125, 'details', "Ship Graveyard Simulator 3 — locomotive by the steelworks", "Ship Graveyard Simulator 3 — lokomotywa przy hucie"),
    img('/projects/ship-graveyard-3/06.jpg', 2000, 1125, 'details', "Ship Graveyard Simulator 3 — cutting steel with an angle grinder", "Ship Graveyard Simulator 3 — cięcie stali szlifierką"),
    img('/projects/ship-graveyard-3/07.jpg', 2000, 1125, 'details', "Ship Graveyard Simulator 3 — welder cutting steel", "Ship Graveyard Simulator 3 — spawacz tnący stal"),
    img('/projects/ship-graveyard-3/08.jpg', 2000, 1125, 'details', "Ship Graveyard Simulator 3 — tool shop interior", "Ship Graveyard Simulator 3 — wnętrze sklepu z narzędziami"),
    img('/projects/ship-graveyard-3/09.jpg', 2000, 1125, 'details', "Ship Graveyard Simulator 3 — warehouse with a truck", "Ship Graveyard Simulator 3 — magazyn z ciężarówką"),
    ],
    credits: [],
    links: [{ label: 'Steam', href: 'https://store.steampowered.com/app/3348370/Ship_Graveyard_Simulator_3/' }, { label: 'YouTube', href: 'https://www.youtube.com/watch?v=pgmIaW6k50U' }],
    status: 'published',
    order: 1.5,
  },
  {
    slug: 'deconstruction-simulator',
    category: 'games',
    title: { en: 'Deconstruction Simulator', pl: 'Deconstruction Simulator' },
    summary: {
      en: 'Lead 3D Artist at Hypnotic Ants: visual direction, environments, vehicles and props.',
      pl: 'Lead 3D Artist w Hypnotic Ants: kierunek wizualny, środowiska, pojazdy i rekwizyty.',
    },
    description: {
      en: 'As Lead 3D Artist on Deconstruction Simulator at Hypnotic Ants, I helped shape the game’s visual direction, from the colour palette to the look of buildings and interiors. I built the environments in Unreal Engine, mostly with my own models, and modelled vehicles and household props — including the internal components revealed when players take appliances apart. I also created NPCs, designed the UI and produced the trailers.',
      pl: 'Jako Lead 3D Artist przy Deconstruction Simulator w Hypnotic Ants współtworzyłem kierunek wizualny gry, od palety kolorów po wygląd budynków i wnętrz. Samodzielnie budowałem środowiska w Unreal Engine, głównie z własnych modeli, modelowałem pojazdy i przedmioty codziennego użytku — także elementy wewnętrzne odsłaniane przy demontażu urządzeń. Tworzyłem też postacie NPC, projektowałem UI i realizowałem zwiastuny.',
    },
    role: { en: 'Lead 3D Artist', pl: 'Lead 3D Artist' },
    year: '2023–2026',
    client: 'Hypnotic Ants',
    tools: ['Unreal Engine 5', 'Blender', 'Substance 3D Painter', 'Photoshop'],
    cover: { src: '/projects/deconstruction-simulator/cover.jpg', width: 1000, height: 1000, alt: { en: 'Deconstruction Simulator — cover', pl: 'Deconstruction Simulator — miniatura' } },
    media: [
    { type: 'embed', src: 'https://www.youtube-nocookie.com/embed/yTmxmp3T3mw', width: 1920, height: 1080, section: 'overview', alt: { en: 'Deconstruction Simulator — trailer', pl: 'Deconstruction Simulator — zwiastun' }, caption: { en: 'Trailer', pl: 'Zwiastun' } },
    img('/projects/deconstruction-simulator/01.jpg', 2000, 1125, 'overview', "Deconstruction Simulator — modern house in a suburban street", "Deconstruction Simulator — nowoczesny dom na przedmieściu"),
    img('/projects/deconstruction-simulator/02.jpg', 2000, 1125, 'overview', "Deconstruction Simulator — the same house mid-deconstruction", "Deconstruction Simulator — ten sam dom w trakcie rozbiórki"),
    img('/projects/deconstruction-simulator/03.jpg', 2000, 1121, 'overview', "Deconstruction Simulator — cut-away house during demolition", "Deconstruction Simulator — dom w przekroju podczas rozbiórki"),
    img('/projects/deconstruction-simulator/04.jpg', 2000, 1125, 'overview', "Deconstruction Simulator — crane truck with a wrecking ball", "Deconstruction Simulator — dźwig z kulą burzącą"),
    img('/projects/deconstruction-simulator/05.jpg', 2000, 1125, 'overview', "Deconstruction Simulator — crane truck on a residential street", "Deconstruction Simulator — dźwig na osiedlowej ulicy"),
    img('/projects/deconstruction-simulator/06.jpg', 2000, 1096, 'overview', "Deconstruction Simulator — crane truck in front of a house", "Deconstruction Simulator — dźwig przed domem"),
    img('/projects/deconstruction-simulator/07.jpg', 2000, 1038, 'overview', "Deconstruction Simulator — farmhouse level with props", "Deconstruction Simulator — poziom z domem na farmie i rekwizytami"),
    img('/projects/deconstruction-simulator/08.jpg', 2000, 1121, 'details', "Deconstruction Simulator — suburban house exterior", "Deconstruction Simulator — elewacja domu jednorodzinnego"),
    img('/projects/deconstruction-simulator/09.jpg', 2000, 1121, 'details', "Deconstruction Simulator — modern house with stone cladding", "Deconstruction Simulator — nowoczesny dom z kamienną okładziną"),
    img('/projects/deconstruction-simulator/10.jpg', 2000, 1125, 'details', "Deconstruction Simulator — trailer park level", "Deconstruction Simulator — poziom z osiedlem przyczep"),
    img('/projects/deconstruction-simulator/11.jpg', 2000, 1125, 'details', "Deconstruction Simulator — worker entering a cluttered living room", "Deconstruction Simulator — robotnik wchodzący do zagraconego salonu"),
    img('/projects/deconstruction-simulator/12.jpg', 2000, 1125, 'details', "Deconstruction Simulator — interior torn open during deconstruction", "Deconstruction Simulator — wnętrze rozbierane od środka"),
    img('/projects/deconstruction-simulator/13.jpg', 2000, 1125, 'details', "Deconstruction Simulator — warehouse hub with shelving", "Deconstruction Simulator — magazyn z regałami"),
    img('/projects/deconstruction-simulator/14.jpg', 2000, 1125, 'details', "Deconstruction Simulator — warehouse loading dock with a truck", "Deconstruction Simulator — rampa magazynu z ciężarówką"),
    img('/projects/deconstruction-simulator/15.jpg', 2000, 1125, 'details', "Deconstruction Simulator — company vans and truck", "Deconstruction Simulator — firmowe auta dostawcze"),
    img('/projects/deconstruction-simulator/16.jpg', 2000, 1125, 'details', "Deconstruction Simulator — warehouse yard detail", "Deconstruction Simulator — detal placu magazynowego"),
    img('/projects/deconstruction-simulator/17.jpg', 2000, 971, 'details', "Deconstruction Simulator — nPC by the loading truck", "Deconstruction Simulator — nPC przy ciężarówce"),
    img('/projects/deconstruction-simulator/18.jpg', 1386, 780, 'details', "Deconstruction Simulator — nPC close-up", "Deconstruction Simulator — nPC w zbliżeniu"),
    img('/projects/deconstruction-simulator/19.jpg', 2000, 1589, 'process', "Deconstruction Simulator — nPC model 1", "Deconstruction Simulator — model NPC 1"),
    img('/projects/deconstruction-simulator/20.jpg', 2000, 1589, 'process', "Deconstruction Simulator — nPC model 2", "Deconstruction Simulator — model NPC 2"),
    img('/projects/deconstruction-simulator/21.jpg', 2000, 1589, 'process', "Deconstruction Simulator — nPC model 3", "Deconstruction Simulator — model NPC 3"),
    img('/projects/deconstruction-simulator/22.jpg', 2000, 1589, 'process', "Deconstruction Simulator — nPC model 4", "Deconstruction Simulator — model NPC 4"),
    img('/projects/deconstruction-simulator/23.jpg', 2000, 855, 'process', "Deconstruction Simulator — household props set", "Deconstruction Simulator — zestaw przedmiotów codziennego użytku"),
    img('/projects/deconstruction-simulator/24.jpg', 2000, 1125, 'process', "Deconstruction Simulator — appliances with internal parts revealed", "Deconstruction Simulator — sprzęty AGD z odsłoniętymi elementami wewnętrznymi"),
    img('/projects/deconstruction-simulator/25.jpg', 2000, 1125, 'process', "Deconstruction Simulator — beds", "Deconstruction Simulator — łóżka"),
    img('/projects/deconstruction-simulator/26.jpg', 2000, 1125, 'process', "Deconstruction Simulator — fridges, intact and dismantled", "Deconstruction Simulator — lodówki: cała i rozebrana"),
    img('/projects/deconstruction-simulator/27.jpg', 2000, 1125, 'process', "Deconstruction Simulator — cabinets and sideboard", "Deconstruction Simulator — szafki i komoda"),
    ],
    credits: [],
    links: [{ label: 'Steam', href: 'https://store.steampowered.com/app/2487150/Deconstruction_Simulator/' }, { label: 'ArtStation', href: 'https://www.artstation.com/artwork/vz9OX6' }, { label: 'YouTube', href: 'https://www.youtube.com/watch?v=yTmxmp3T3mw' }],
    status: 'published',
    order: 1, featured: true,
  },
  {
    slug: 'gypsy-soul',
    category: '3d',
    title: { en: 'Gypsy Soul', pl: 'Gypsy Soul' },
    summary: {
      en: 'Game-ready character, environment and props: a nomad in a post-apocalyptic forest.',
      pl: 'Postać, środowisko i rekwizyty gotowe do gry: nomada w postapokaliptycznym lesie.',
    },
    description: {
      en: 'A personal real-time piece combining the story of a Romani nomad with science fiction. A weathered wagon covered in mysterious symbols stands in an overgrown post-apocalyptic forest — a bridge between tradition and an unknown, technological future.',
      pl: 'Autorska praca czasu rzeczywistego łącząca historię romskiego nomady z science fiction. Zniszczony wóz pokryty tajemniczymi symbolami stoi w zarośniętym, postapokaliptycznym lesie — jako most między tradycją a nieznaną, technologiczną przyszłością.',
    },
    role: { en: 'Author — character, environment, props', pl: 'Autor — postać, środowisko, rekwizyty' },
    year: '',
    client: '',
    tools: ['Unreal Engine', 'Blender', 'Substance 3D Painter'],
    cover: { src: '/projects/gypsy-soul/cover.jpg', width: 695, height: 695, alt: { en: 'Gypsy Soul — cover', pl: 'Gypsy Soul — miniatura' } },
    media: [
    img('/projects/gypsy-soul/01.jpg', 1236, 695, 'overview', "Gypsy Soul — night camp in the forest", "Gypsy Soul — nocny obóz w lesie"),
    img('/projects/gypsy-soul/02.jpg', 1236, 695, 'overview', "Gypsy Soul — nomad by the glowing tent", "Gypsy Soul — nomada przy świecącym namiocie"),
    img('/projects/gypsy-soul/03.jpg', 1236, 695, 'overview', "Gypsy Soul — wagon and campfire", "Gypsy Soul — wóz i ognisko"),
    img('/projects/gypsy-soul/04.jpg', 1835, 1032, 'details', "Gypsy Soul — wagon model", "Gypsy Soul — model wozu"),
    img('/projects/gypsy-soul/05.jpg', 1835, 1032, 'details', "Gypsy Soul — tent, radio and camp props", "Gypsy Soul — namiot, radio i rekwizyty obozu"),
    img('/projects/gypsy-soul/06.jpg', 1835, 1032, 'details', "Gypsy Soul — crates and canisters", "Gypsy Soul — skrzynie i kanistry"),
    img('/projects/gypsy-soul/07.jpg', 1835, 1032, 'details', "Gypsy Soul — modular bunker pieces", "Gypsy Soul — modułowe elementy bunkra"),
    img('/projects/gypsy-soul/08.jpg', 1835, 1032, 'details', "Gypsy Soul — character, front and back", "Gypsy Soul — postać z przodu i z tyłu"),
    img('/projects/gypsy-soul/09.jpg', 1835, 1032, 'details', "Gypsy Soul — rifle model", "Gypsy Soul — model karabinu"),
    img('/projects/gypsy-soul/10.jpg', 1920, 1080, 'process', "Gypsy Soul — wireframe collage", "Gypsy Soul — kolaż siatek"),
    img('/projects/gypsy-soul/11.jpg', 1920, 1080, 'process', "Gypsy Soul — trim sheet textures for modules", "Gypsy Soul — tekstury trimsheet do modułów"),
    ],
    credits: [],
    links: [{ label: 'ArtStation', href: 'https://www.artstation.com/artwork/WBVRDD' }],
    status: 'published',
    order: 6,
  },
];

for (const p of allProjects) Object.assign(p, details[p.slug] ?? {});
allProjects.push(...artstationOnly);

export const showDrafts = process.env.SHOW_DRAFTS === 'true';

/** Projekty, które trafiają do buildu (drafty tylko w trybie podglądu). */
export const projects: Project[] = allProjects
  .filter((p) => p.status === 'published' || showDrafts)
  .sort((a, b) => a.order - b.order);

export const featuredProject = projects.find((p) => p.featured) ?? projects[0];

export { tbd };
