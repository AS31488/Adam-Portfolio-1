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

const selectedWorks = [
  {
    title: 'Adam Nexus DB',
    image: '/adam-nexus-db.png',
    liveUrl: 'https://gdb-1.vercel.app/',
    githubUrl: 'https://github.com/AS31488/gdb-1'
  },
  {
    title: 'IMYT',
    image: '/IMYT.png',
    liveUrl: 'https://imyt.vercel.app/',
    githubUrl: 'https://github.com/AS31488/IMYT'
  },
  {
    title: 'MUI 2',
    image: '/MUI 2.png',
    liveUrl: 'https://mui-2-0.vercel.app/',
    githubUrl: 'https://github.com/AS31488/MUI-2.0'
  },
  {
    title: 'Silverline Restaurant',
    image: '/silverline-restaurant.png',
    liveUrl: 'https://silverline-kiiz-kl55c05re-enthusiast-1s-projects.vercel.app/',
    githubUrl: 'https://github.com/AS31488/Silverline'
  }
];