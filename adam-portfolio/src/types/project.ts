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
    id: 'adam-nexus-db',
    slug: 'adam-nexus-db',
    index: '01',
    title: 'Adam Nexus DB',
    tagline: 'Full-stack video game database and industry news aggregator.',
    year: '2026',
    role: 'Full-Stack Developer',
    stack: ['Next.js', 'TypeScript', 'IGDB API'],
    liveUrl: 'https://gdb-1.vercel.app/',
    repoUrl: 'https://https://github.com/href="https://github.com/AS31488"/href="https://github.com/AS31488"/gdb-1',
    image: '/adam-nexus-db.png',
    featured: true,
    highlights: ['Live game database search', 'Industry news aggregation'],
    linerNotes: 'Built with Next.js and the IGDB/Twitch API.'
  },
  {
    id: 'imyt',
    slug: 'imyt',
    index: '02',
    title: 'IMYT',
    tagline: 'Web application for streaming and media discovery.',
    year: '2026',
    role: 'Full-Stack Developer',
    stack: ['React', 'Next.js', 'Node.js'],
    liveUrl: 'https://imyt.vercel.app/',
    repoUrl: 'https://https://github.com/href="https://github.com/AS31488"/href="https://github.com/AS31488"/IMYT',
    image: '/IMYT.png',
    featured: true,
    highlights: ['Interactive media browsing', 'Responsive layout'],
    linerNotes: 'Custom web application showcasing modern frontend architecture.'
  },
  {
    id: 'mui-2',
    slug: 'mui-2',
    index: '03',
    title: 'MUI 2',
    tagline: 'Curated cinema database and trailer archive.',
    year: '2026',
    role: 'Full-Stack Developer',
    stack: ['React', 'Next.js', 'TMDB API'],
    liveUrl: 'https://mui-2-0.vercel.app/',
    repoUrl: 'https://https://github.com/href="https://github.com/AS31488"/href="https://github.com/AS31488"/MUI-2.0',
    image: '/MUI 2.png',
    featured: true,
    highlights: ['Curated film catalog', 'Embedded trailer previews'],
    linerNotes: 'Editorial cinema archive powered by the TMDB API.'
  },
  {
    id: 'silverline-restaurant',
    slug: 'silverline-restaurant',
    index: '04',
    title: 'Silverline Restaurant',
    tagline: 'Upscale winery and restaurant web experience.',
    year: '2026',
    role: 'Frontend Developer',
    stack: ['Next.js', 'Tailwind CSS', 'Spoonacular API'],
    liveUrl: 'https://silverline-kiiz-kl55c05re-enthusiast-1s-projects.vercel.app/',
    repoUrl: 'https://https://github.com/href="https://github.com/AS31488"/href="https://github.com/AS31488"/silverline',
    image: '/silverline-restaurant.png',
    featured: true,
    highlights: ['Monochrome editorial aesthetic', 'Interactive menu showcase'],
    linerNotes: 'Designed with a high-contrast grayscale visual system.'
  }
];