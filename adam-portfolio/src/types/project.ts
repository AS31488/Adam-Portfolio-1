export interface Project {
  id: string;
  slug: string;
  index: string;
  title: string;
  tagline: string;
  year: string;
  role: string;
  stack: string[];
  liveUrl: string;
  repoUrl: string;
  image: string;
  featured: boolean;
  highlights: string[];
  linerNotes: string;
}

export const projects: Project[] = [
  {
    id: 'mubi-film-db',
    slug: 'curated-cinema-database',
    index: '01',
    title: 'Curated Cinema & Trailer Database',
    tagline:
      'A MUBI-inspired film archive and trailer discovery platform spanning the 1888 silent era through 2026+ releases.',
    year: '2026',
    role: 'Full-Stack Developer & UI Designer',
    stack: ['Next.js', 'React', 'TMDB API', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://your-film-db-url.vercel.app',
    repoUrl: 'https://github.com/your-username/film-database',
    image: '/images/projects/cinema-db.webp',
    featured: true,
    highlights: [
      'Server-side auteur metadata enrichment powered by the TMDB API',
      'Editorial hero spotlight paired with an alternating light/dark Notebook essay layout',
      'Embedded trailer playback with strict Referrer-Policy header handling',
    ],
    linerNotes:
      'Built to replace cluttered streaming grids with a quiet, editorial browsing experience. Solved cross-origin YouTube iframe playback restrictions by configuring custom Referrer-Policy headers on the server and isolating environment variables cleanly for Vercel deployment.',
  },
  {
    id: 'streamwave',
    slug: 'streamwave-audio',
    index: '02',
    title: 'StreamWave',
    tagline:
      'A full-stack audio streaming web application with a real-time Web Audio API visualizer and persistent playback queues.',
    year: '2026',
    role: 'Full-Stack Developer',
    stack: ['React', 'Node.js', 'Express.js', 'YouTube Data API', 'Web Audio API', 'Bootstrap 5'],
    liveUrl: 'https://your-streamwave-url.vercel.app',
    repoUrl: 'https://github.com/your-username/streamwave',
    image: '/images/projects/streamwave.webp',
    featured: true,
    highlights: [
      'Real-time frequency visualization driven by the browser Web Audio API',
      'Express.js backend proxying YouTube Data API queries for mainstream discographies',
      'Auto-play queue, skip controls, and client-side favorites persisted via localStorage',
    ],
    linerNotes:
      'Originally prototyped against open-catalog audio APIs before migrating the backend to the YouTube Data API to unlock full artist discographies. Focused on keeping queue state predictable across track transitions and browser reloads.',
  },
  {
    id: 'oscars-99-tracker',
    slug: '99th-academy-awards-tracker',
    index: '03',
    title: '99th Academy Awards Consensus Tracker',
    tagline:
      'An interactive awards-season dashboard and Best Picture preferential ballot simulator for the 2026–2027 film cycle.',
    year: '2026',
    role: 'Front-End Developer & Data Architect',
    stack: ['React', 'JavaScript', 'CSS3', 'State Management'],
    liveUrl: 'https://your-oscars-tracker-url.vercel.app',
    repoUrl: 'https://github.com/your-username/99th-oscars-tracker',
    image: '/images/projects/oscars-tracker.webp',
    featured: true,
    highlights: [
      'Instant-runoff preferential ballot simulator modeling Academy Best Picture redistribution rounds',
      'Multi-axis filtering across festival premieres (Cannes, Venice, Telluride, TIFF, NYFF) and Q1–Q4 release windows',
      'Precursor tracking matrix covering guilds (DGA, PGA, SAG), BAFTA, and major critics groups',
    ],
    linerNotes:
      'Designed to make ranked-choice ballot dynamics tangible. The core challenge was modeling multi-round vote elimination and redistribution without mutating base slate data, while keeping the filter controls fast across dozens of contenders.',
  },
  {
    id: 'adam-nexusdb',
    slug: 'adam-nexusdb',
    index: '04',
    title: 'ADAM NEXUSDB',
    tagline:
      'A high-speed video game database, trailer gallery, and industry news engine powered by IGDB and Twitch OAuth.',
    year: '2026',
    role: 'Full-Stack Developer',
    stack: ['Next.js', 'React', 'IGDB API', 'Twitch OAuth', 'Vercel'],
    liveUrl: 'https://your-nexusdb-url.vercel.app',
    repoUrl: 'https://github.com/your-username/adam-nexusdb',
    image: '/images/projects/nexusdb.webp',
    featured: true,
    highlights: [
      'Automated Twitch OAuth token management for authenticated IGDB API queries',
      'Interactive trailer gallery and clickable related-game nodes with auto-scroll search',
      'Custom loading skeleton UI to eliminate layout shift during asynchronous fetches',
    ],
    linerNotes:
      'Built to handle the quirks of the IGDB/Twitch authentication flow cleanly. Resolved 404/500 edge cases and search-hang bugs by hardening error boundaries, debouncing search input, and rendering skeleton states while payloads resolve.',
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}