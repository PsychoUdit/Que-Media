export type ProjectCategory =
  | 'partnerships'
  | 'amplification'
  | 'content-lab'
  | 'talent';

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
    title: 'Monsoon Loom — Creator Campaign',
    shortTitle: 'Monsoon Loom',
    category: 'partnerships',
    categoryLabel: 'Concept Study · Influencer Partnerships',
    metaRight: '02:14',
    year: '2026',
    summary:
      'A creator-led seasonal launch pairing Indian fashion storytellers with editorial lookbooks, short-form reels, and always-on UGC.',
    shortSummary:
      'Creator-led fashion launch engineered across community research, direction, and UGC.',
    creditsLine: 'Strategy · Creator Casting · Creative Direction',
    image: STUDIO_IMAGES.solstice,
    imageAlt: 'Editorial fashion campaign still framed across sunlit stone colonnades',
    stillImage: STUDIO_IMAGES.heroShowreel,
    stillAlt: 'Production unit framing a moving camera track on set during campaign shoot',
    stillCaption: 'Unit A framing the creator hero sequence in natural late-afternoon light.',
    format: 'Campaign Film · 02:14',
    role: 'Strategy & End-to-End Management',
    location: 'Jaipur & Mumbai',
    deliverables: 'Creator Reels · UGC · Dark Ads',
    processTitle: 'Replacing checklist briefs with real creative ownership',
    processBody:
      'Instead of handing twenty creators the same script, we mapped community subcultures first and paired each voice with a distinct visual prompt. Every piece stayed true to the creator’s tone while building a cohesive brand story that felt made for one viewer.',
    preProduction:
      'Community research, creator IP mapping, brief simplification, and editorial shotlists shared prior to shoot day.',
    postDelivery:
      'Modular 9:16 and 4:5 cutdowns, dark-ad whitelisting variations, and campaign reporting & insights.',
    featuredOnHome: true,
    isFilm: true,
    reelTimestamp: '00:00 — 00:34',
  },
  {
    slug: 'vespera-house',
    title: 'Vespera Tables — Culture & Launch',
    shortTitle: 'Vespera Tables',
    category: 'amplification',
    categoryLabel: 'Concept Study · Social Amplification',
    metaRight: '2026',
    year: '2026',
    summary:
      'Multi-platform launch amplification uniting Instagram reels, LinkedIn founder stories, X conversations, and publisher placements for a new dining room.',
    shortSummary:
      'Multi-platform launch amplification across Instagram, LinkedIn, X, and media placements.',
    creditsLine: 'Distribution Strategy · Media Placements',
    image: STUDIO_IMAGES.vespera,
    imageAlt: 'Warm candlelit dining room interior framed for hospitality launch storytelling',
    stillImage: STUDIO_IMAGES.aboutTeam,
    stillAlt: 'Creative strategists reviewing printed frames and launch sequences at a studio table',
    stillCaption: 'Sequencing publisher drops, founder posts, and launch-week amplification calendars.',
    format: 'Multi-Platform · Launch Sprint',
    role: 'Social & Distribution Strategy',
    location: 'Bengaluru & Mumbai',
    deliverables: 'IG · LinkedIn · X · Publisher Drops',
    processTitle: 'Sequencing momentum across every feed people trust',
    processBody:
      'Opening buzz dies fast when every channel posts the same asset at once. We staggered the launch into three waves—intimate teaser stills for design publishers, creator table stories on Instagram, and candid founder reflections on LinkedIn and X.',
    preProduction:
      'Channel-by-channel narrative arcs, meme-format guardrails, and publisher seeding calendars.',
    postDelivery:
      'Real-time launch amplification, reaction cutdowns, and post-launch sentiment synthesis.',
    featuredOnHome: true,
    isFilm: false,
    reelTimestamp: '00:35 — 01:08',
  },
  {
    slug: 'kinetika-audio',
    title: 'Kinetika Sound — The Content Lab',
    shortTitle: 'Kinetika Sound',
    category: 'content-lab',
    categoryLabel: 'Concept Study · The Content Lab',
    metaRight: '2026',
    year: '2026',
    summary:
      'Creator-style product storytelling, tabletop shoots, scriptwriting, and crisp short-form editing built natively for modern social feeds.',
    shortSummary:
      'Product shoots, scripting, and creator-style short-form video built in The Content Lab.',
    creditsLine: 'Scriptwriting · Product Shoot · Edit',
    image: STUDIO_IMAGES.kinetika,
    imageAlt: 'Matte black aluminum audio hardware styled with warm rim lighting',
    stillImage: STUDIO_IMAGES.heroShowreel,
    stillAlt: 'Production crew preparing a macro product lighting setup inside concrete studio',
    stillCaption: 'Tabletop lighting and camera choreography before shooting creator-style explainers.',
    format: 'Short-Form Suite · 12 Cuts',
    role: 'Creative Concepts & Post-Production',
    location: 'Delhi NCR & Mumbai',
    deliverables: 'Hero Stills · Short-Form Video · Scripts',
    processTitle: 'Crafted like cinema, paced for a thumb-stopping feed',
    processBody:
      'Hardware launches often swing between sterile spec sheets and forgettable unboxings. Inside The Content Lab, we scripted tactile macro vignettes alongside honest creator-style breakdowns so quality and scroll-native pacing never compete.',
    preProduction:
      'Hook testing, scriptwriting, lifestyle prop styling, and dual-format framing guides.',
    postDelivery:
      'Sound-forward editing, subtle motion captions, product stills, and micro-drama teaser arcs.',
    featuredOnHome: true,
    isFilm: false,
    reelTimestamp: '01:09 — 01:40',
  },
  {
    slug: 'nocturne',
    title: 'Nocturne Sessions — Talent IP',
    shortTitle: 'Nocturne Sessions',
    category: 'talent',
    categoryLabel: 'Concept Study · Talent Management',
    metaRight: '03:48',
    year: '2026',
    summary:
      'An original creator IP series crafted with our curated roster—built around depth, long-term brand fit, and memorable live performance.',
    shortSummary:
      'Original single-take creator IP developed for long-term roster positioning and brand fit.',
    creditsLine: 'Talent IP · Production · Representation',
    image: STUDIO_IMAGES.nocturne,
    imageAlt: 'Solo musician silhouetted in a single warm overhead spotlight inside a dark hall',
    zoomedCrop: true,
    stillImage: STUDIO_IMAGES.heroShowreel,
    stillAlt: 'Director and camera unit rehearsing a curved dolly pass inside concrete hall',
    stillCaption: 'Rehearsing the uninterrupted push-in for episode one of the creator-owned series.',
    format: 'Original IP · 03:48',
    role: 'Roster Management & Executive Production',
    location: 'Mumbai & Goa',
    deliverables: 'Series Pilot · Live Audio · Social Cutdowns',
    processTitle: 'Depth over scale for every creator we represent',
    processBody:
      'We keep our talent roster intentionally small so every creator gets genuine strategic attention. Nocturne Sessions turned a recurring live moment into signature intellectual property—attracting aligned long-term brand sponsors instead of one-off placements.',
    preProduction:
      'Long-term positioning, sponsor-fit alignment, and single-take creative direction with the artist.',
    postDelivery:
      'Full master episode, vertical performance excerpts, and archival press stills for partners.',
    featuredOnHome: false,
    isFilm: true,
    reelTimestamp: '01:41 — 02:14',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    discipline: 'Partnerships',
    title: 'Influencer Partnerships',
    shortDeliverables: 'Strategy · Campaign Management · UGC · Creator IP',
    description:
      'Intentional creator collaborations engineered from community research and creative direction through always-on content plans and campaign insights.',
    deliverables: [
      'Strategy and Community Research',
      'End-to-end Campaign Management',
      'User-generated content (UGC)',
      'Always-on Content Plans',
      'Dark Ads',
      'Creator IP Development',
      'Creative Direction',
      'Campaign Reporting & Insights',
    ],
    scopeOption: 'Influencer Partnerships',
  },
  {
    index: '02',
    discipline: 'Distribution',
    title: 'Social Amplification',
    shortDeliverables: 'LinkedIn · X · Instagram · Meme Marketing',
    description:
      'Multi-platform amplification, publisher placements, and cultural distribution strategies built to carry launches and brand moments across feeds.',
    deliverables: [
      'LinkedIn Amplification',
      'X (Twitter) Amplification',
      'Instagram Amplification',
      'Meme Marketing',
      'Media & Publisher Placements',
      'Reaction Videos',
      'Launch & Campaign Amplification',
      'Distribution Strategy',
      'Social Campaign Strategy',
    ],
    scopeOption: 'Social Amplification',
  },
  {
    index: '03',
    discipline: 'Production',
    title: 'The Content Lab',
    shortDeliverables: 'Short-form Video · Product Shoots · Micro Drama',
    description:
      'Full-stack creative development, scripting, creator-style shoots, micro drama IP, and post-production crafted natively for modern social channels.',
    deliverables: [
      'Short-form Video Production',
      'Creative Development & Content Concepts',
      'Creator-style Brand Content',
      'Product & Lifestyle Shoots',
      'Scriptwriting & Creative Direction',
      'Micro Drama & IP Development',
      'Editing & Post-production',
    ],
    scopeOption: 'The Content Lab',
  },
  {
    index: '04',
    discipline: 'Roster',
    title: 'Talent Management',
    shortDeliverables: 'Curated Roster · Long-term Partnerships',
    description:
      'We manage a small, carefully curated roster of creators. Each collaboration is intentional and focused on long-term fit. Our priority is depth over scale. The idea is to ensure that every creator we work with gets focused attention and meaningful opportunities.',
    deliverables: [
      'Curated Creator Representation',
      'Intentional Brand Matching',
      'Long-term Career Positioning',
      'Focused Roster Attention',
    ],
    scopeOption: 'Talent Management',
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    index: '01',
    label: 'Creators',
    title: 'Long-term creative alliances',
    body: 'Creators are directors and storytellers—never disposable distribution slots. We build lasting partnerships so every brand story feels authentic.',
  },
  {
    index: '02',
    label: 'Scale + Craft',
    title: 'Made for one, built for millions',
    body: 'We reject the checklist era of branded content. Attention to detail and cultural instinct guide every brief, no matter how wide the reach.',
  },
  {
    index: '03',
    label: 'Culture',
    title: 'Close to the shifts underneath',
    body: 'From emerging formats and meme fluency to legal IP rigor, we stay close to the internet movements shaping Indian audiences right now.',
  },
];

export const STUDIO_ROLES = [
  {
    role: 'Strategy & Community Research',
    focus: 'Insight · Brief Design · Pan-India Creator Mapping',
  },
  {
    role: 'Legal, IP & Brand Deals',
    focus: 'Rights · Cross-Border Advisory · Long-Term Fit',
  },
  {
    role: 'The Content Lab',
    focus: 'Scripts · Product & Lifestyle Shoots · Post',
  },
  {
    role: 'Social Amplification & Roster',
    focus: 'IG · LinkedIn · X · Curated Talent Management',
  },
];

export const SHOWREEL_CHAPTERS = [
  {
    index: '01',
    slug: 'solstice',
    title: 'Monsoon Loom — On-Set Direction',
    meta: 'Partnerships · Mumbai · 00:00',
    image: STUDIO_IMAGES.heroShowreel,
  },
  {
    index: '02',
    slug: 'solstice',
    title: 'Monsoon Loom — Creator Campaign',
    meta: 'Jaipur & Mumbai · 00:34',
    image: STUDIO_IMAGES.solstice,
  },
  {
    index: '03',
    slug: 'vespera-house',
    title: 'Vespera Tables — Culture & Launch',
    meta: 'Social Amplification · 01:08',
    image: STUDIO_IMAGES.vespera,
  },
  {
    index: '04',
    slug: 'kinetika-audio',
    title: 'Kinetika Sound — The Content Lab',
    meta: 'Short-Form Suite · 01:40',
    image: STUDIO_IMAGES.kinetika,
  },
  {
    index: '05',
    slug: 'nocturne',
    title: 'Nocturne Sessions — Talent IP',
    meta: 'Original IP · 02:14',
    image: STUDIO_IMAGES.nocturne,
    zoomedCrop: true,
  },
];

export function formatProjectCountLabel(count: number): string {
  return `Showing ${count} conceptual ${count === 1 ? 'study' : 'studies'}`;
}
