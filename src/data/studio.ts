export type ProjectCategory = 'film' | 'photography' | 'identity';

export type RoutePath =
  | { page: 'home' }
  | { page: 'work' }
  | { page: 'services' }
  | { page: 'about' }
  | { page: 'contact'; preselectedScope?: string }
  | { page: 'project'; slug: string };

export interface ProjectItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  categoryLabel: string;
  metaRight: string;
  year: string;
  summary: string;
  shortSummary: string;
  creditsLine: string;
  image: string;
  imageAlt: string;
  zoomedCrop?: boolean;
  stillImage: string;
  stillAlt: string;
  stillCaption: string;
  stillZoomedCrop?: boolean;
  format: string;
  role: string;
  location: string;
  deliverables: string;
  processTitle: string;
  processBody: string;
  preProduction: string;
  postDelivery: string;
  featuredOnHome: boolean;
  isFilm: boolean;
  reelTimestamp?: string;
}

export interface ServiceItem {
  index: string;
  discipline: string;
  title: string;
  shortDeliverables: string;
  description: string;
  deliverables: string[];
  scopeOption: string;
}

export const STUDIO_IMAGES = {
  heroShowreel: '/src/assets/images/hero_showreel_1798291087850.jpg',
  solstice: '/src/assets/images/work_solstice_1798291088315.jpg',
  vespera: '/src/assets/images/work_vespera_1798291089225.jpg',
  kinetika: '/src/assets/images/work_kinetika_1798291090138.jpg',
  nocturne: '/src/assets/images/work_nocturne_1798291090311.jpg',
  aboutTeam: '/src/assets/images/about_studio_team_1798291090285.jpg',
};

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'solstice',
    title: 'Solstice — Autumn Architectural Film',
    shortTitle: 'Solstice',
    category: 'film',
    categoryLabel: 'Concept Study · Brand Film',
    metaRight: '02:14',
    year: '2026',
    summary:
      'A 35mm visual study pairing tailored outerwear with brutalist Lisbon limestone and late-afternoon light.',
    shortSummary:
      '35mm fashion and architectural campaign shot across Lisbon limestone courtyards.',
    creditsLine: 'Direction · Cinematography · Grade',
    image: STUDIO_IMAGES.solstice,
    imageAlt: 'Editorial fashion film still in a sunlit travertine courtyard in Lisbon',
    stillImage: STUDIO_IMAGES.heroShowreel,
    stillAlt: 'On-set 35mm cinema camera framing on a dolly track inside concrete gallery',
    stillCaption: 'Unit A framing the slow dolly pass along the western concrete colonnade.',
    format: '35mm Film · 02:14',
    role: 'Direction & Grade',
    location: 'Lisbon, Portugal',
    deliverables: 'Film · Stills · Social Cutdowns',
    processTitle: 'Natural light as the sole production designer',
    processBody:
      'Rather than building artificial sets, the treatment centered on a two-hour solar window across travertine colonnades. Camera movement was restricted to slow dolly tracks and locked tripod compositions to let fabric texture and shadow geometry carry the pacing.',
    preProduction:
      'Sun-path scouting, 35mm film stock testing, and shot-by-shot storyboard framing aligned with campaign lookbooks.',
    postDelivery:
      'Custom film-emulation color grade, soundscape design, and modular 9:16 and 4:5 cutdowns for social distribution.',
    featuredOnHome: true,
    isFilm: true,
    reelTimestamp: '00:00 — 00:34',
  },
  {
    slug: 'vespera-house',
    title: 'Vespera House — Spatial Stillness',
    shortTitle: 'Vespera House',
    category: 'photography',
    categoryLabel: 'Concept Study · Hospitality',
    metaRight: '2026',
    year: '2026',
    summary:
      'Medium-format interior photography and launch art direction celebrating honed limestone, linen, and dusk candlelight.',
    shortSummary:
      'Medium-format interior photography and launch art direction for a contemporary dining room.',
    creditsLine: 'Photography · Art Direction',
    image: STUDIO_IMAGES.vespera,
    imageAlt: 'Moody candlelit architectural dining room with honed limestone tables',
    stillImage: STUDIO_IMAGES.aboutTeam,
    stillAlt: 'Creative directors reviewing printed contact sheets and swatches at a studio oak table',
    stillCaption: 'Print sequencing, stone-tone color proofs, and monograph layout review in London.',
    format: 'Medium Format · 6×7',
    role: 'Photography & Art Direction',
    location: 'Copenhagen & London',
    deliverables: 'Editorial Stills · Print Monograph · Web Assets',
    processTitle: 'Atmosphere captured strictly at twilight',
    processBody:
      'Every room was photographed during the forty-five-minute transition from overcast daylight to warm beeswax candlelight. Avoiding strobes preserved the tactile grain of limewash plaster and raw stoneware without flattening spatial depth.',
    preProduction:
      'Architectural walkthroughs, table dressing collaboration with ceramicists, and daylight calibration logs.',
    postDelivery:
      'Drum-scanned color balancing, archival print prep for the opening monograph, and responsive web crops.',
    featuredOnHome: true,
    isFilm: false,
    reelTimestamp: '00:35 — 01:08',
  },
  {
    slug: 'kinetika-audio',
    title: 'Kinetika Audio — Industrial Light',
    shortTitle: 'Kinetika Audio',
    category: 'identity',
    categoryLabel: 'Concept Study · Identity & Product',
    metaRight: '2026',
    year: '2026',
    summary:
      'Precision product film, dark-plinth still-life direction, and modular launch identity for an analog audio hardware studio.',
    shortSummary:
      'Product film, studio still-life direction, and modular launch identity for an audio hardware studio.',
    creditsLine: 'Brand Identity · Product Film',
    image: STUDIO_IMAGES.kinetika,
    imageAlt: 'Matte black aluminum audio instrument lit by sharp vermilion and silver rim light',
    stillImage: STUDIO_IMAGES.heroShowreel,
    stillAlt: 'Camera unit preparing a macro tabletop framing session in a concrete studio',
    stillCaption: 'Rim-light rig and matte black basalt surface calibration prior to macro capture.',
    format: 'Digital & 16mm · Launch Kit',
    role: 'Identity · Direction · Stills',
    location: 'London, United Kingdom',
    deliverables: 'Identity System · Product Film · Key Visuals',
    processTitle: 'Sculpting anodized metal with a single red edge',
    processBody:
      'To distinguish Kinetika from clinical consumer electronics, we paired matte black milled aluminum with honed basalt stone and a restrained vermilion edge light—echoing analog VU indicators and precision optical instrumentation.',
    preProduction:
      'Prototype light-response studies, typographic grid exploration, and packaging material mockups.',
    postDelivery:
      'Complete brand guideline book, modular launch deck, hero campaign stills, and silent looping motion assets.',
    featuredOnHome: true,
    isFilm: false,
    reelTimestamp: '01:09 — 01:40',
  },
  {
    slug: 'nocturne',
    title: 'Nocturne — Live Session Film',
    shortTitle: 'Nocturne',
    category: 'film',
    categoryLabel: 'Concept Study · Music & Live',
    metaRight: '03:48',
    year: '2026',
    summary:
      'An unbroken single-take live performance film captured on 35mm with custom tungsten stage lighting and architectural acoustics.',
    shortSummary:
      'Single-take live performance film captured on 35mm with custom tungsten stage lighting.',
    creditsLine: 'Music Video · Live Production',
    image: STUDIO_IMAGES.nocturne,
    imageAlt: 'Solo cellist silhouette framed by a warm tungsten spotlight in a concrete hall',
    zoomedCrop: true,
    stillImage: STUDIO_IMAGES.heroShowreel,
    stillAlt: 'Director and cinematographer rehearsing camera choreography on curved dolly track',
    stillCaption: 'Rehearsing the single-take curved track movement before rolling 400ft mag.',
    format: '35mm Kodak 500T · 03:48',
    role: 'Direction · Live Production',
    location: 'Porto, Portugal',
    deliverables: 'Master Film · Live Audio Mix · Stills',
    processTitle: 'One tungsten beam, zero cuts, total presence',
    processBody:
      'Captured inside a raw concrete recital hall after midnight, the entire piece unfolds in a single uninterrupted push-in. Atmospheric haze softens the overhead beam while room microphones preserve natural decay across the chamber.',
    preProduction:
      'Acoustic testing, dimmer cue choreography timed to the score, and full-speed camera rehearsals.',
    postDelivery:
      'Analog film scan with subtle halation retention, stereo and binaural live mix, and vinyl sleeve stills.',
    featuredOnHome: false,
    isFilm: true,
    reelTimestamp: '01:41 — 02:14',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    discipline: 'Moving Image',
    title: 'Film & Video Production',
    shortDeliverables: 'Commercials · Brand Films · Color Grade',
    description:
      'Narrative-led commercials, brand films, corporate documentaries, music videos, and live event captures engineered with cinema optics and disciplined sound design.',
    deliverables: [
      'Commercials & Brand Films',
      'Product Launch Films',
      'Music Videos & Documentaries',
      'Color Grade & Sound Mix',
    ],
    scopeOption: 'Brand Film',
  },
  {
    index: '02',
    discipline: 'Editorial Stills',
    title: 'Photography & Visual Content',
    shortDeliverables: 'Architecture · Editorial · Product',
    description:
      'Medium-format and digital still campaigns for hospitality spaces, architecture, fashion lookbooks, and studio product launches.',
    deliverables: [
      'Hospitality & Architecture',
      'Fashion & Lifestyle Editorials',
      'Studio Product Still Life',
      'Print & Web Retouching',
    ],
    scopeOption: 'Photography',
  },
  {
    index: '03',
    discipline: 'Brand Systems',
    title: 'Brand Identity & Guidelines',
    shortDeliverables: 'Logo Systems · Brand Books · Cred Decks',
    description:
      'Complete visual rebrands from positioning and wordmarks to typographic systems, brand books, and executive credibility decks.',
    deliverables: [
      'Logo & Monogram Systems',
      'Brand Guideline Books',
      'Credibility & Pitch Decks',
      'Art Direction Frameworks',
    ],
    scopeOption: 'Brand Identity',
  },
  {
    index: '04',
    discipline: 'Culture & Reach',
    title: 'Social & Digital Campaigns',
    shortDeliverables: 'Social Templates · Campaign Direction · Web',
    description:
      'Creator-led cultural campaigns, reusable Instagram and LinkedIn template systems, and interactive web prototypes built for lasting reach.',
    deliverables: [
      'Instagram & LinkedIn Systems',
      'Creator Campaign Direction',
      'Website UI & Prototypes',
      'Motion & Reel Toolkits',
    ],
    scopeOption: 'Social System',
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    index: '01',
    label: 'Creators',
    title: 'Long-term creative alliances',
    body: 'Creators are directors and storytellers—never disposable distribution channels. We build lasting collaborations so brand stories feel organic.',
  },
  {
    index: '02',
    label: 'Creativity',
    title: 'Catalyst for every brief',
    body: 'Creativity is the starting point of every engagement—turning commercial objectives into cinema, stills, and design systems people remember.',
  },
  {
    index: '03',
    label: 'Culture',
    title: 'Close to the shifts underneath',
    body: 'We study the movements and subcultures shaping audiences before they become visible trends, grounding every production in real context.',
  },
];

export const STUDIO_ROLES = [
  {
    role: 'Executive Creative Director',
    focus: 'Film Direction · Brand Positioning',
  },
  {
    role: 'Head of Production',
    focus: 'Budgeting · Casting · Location Units',
  },
  {
    role: 'Director of Photography',
    focus: '35mm & Digital Cinematography',
  },
  {
    role: 'Design & Identity Lead',
    focus: 'Typography · Brand Systems · Web',
  },
];

export const SHOWREEL_CHAPTERS = [
  {
    index: '01',
    slug: 'solstice',
    title: 'Solstice — Autumn Architectural Film',
    meta: '35mm · Lisbon · 00:00',
    image: STUDIO_IMAGES.heroShowreel,
  },
  {
    index: '02',
    slug: 'solstice',
    title: 'Solstice — Colonnade Study',
    meta: 'Brand Film · 00:34',
    image: STUDIO_IMAGES.solstice,
  },
  {
    index: '03',
    slug: 'vespera-house',
    title: 'Vespera House — Spatial Stillness',
    meta: 'Medium Format · 01:08',
    image: STUDIO_IMAGES.vespera,
  },
  {
    index: '04',
    slug: 'kinetika-audio',
    title: 'Kinetika Audio — Industrial Light',
    meta: 'Product Study · 01:40',
    image: STUDIO_IMAGES.kinetika,
  },
  {
    index: '05',
    slug: 'nocturne',
    title: 'Nocturne — Live Session Film',
    meta: '35mm Kodak 500T · 02:14',
    image: STUDIO_IMAGES.nocturne,
    zoomedCrop: true,
  },
];

export function formatProjectCountLabel(count: number): string {
  return `Showing ${count} conceptual ${count === 1 ? 'study' : 'studies'}`;
}
