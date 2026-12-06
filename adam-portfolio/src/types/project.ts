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
    liveUrl: 'https://your-live-demo-url.com',
    githubUrl: 'https://github.com/AS31488/your-repo-name'
  },
  {
    title: 'IMYT',
    image: '/IMYT.png',
    liveUrl: 'https://your-live-demo-url.com',
    githubUrl: 'https://github.com/AS31488/your-repo-name'
  },
  {
    title: 'MUI 2',
    image: '/MUI 2.png',
    liveUrl: 'https://your-live-demo-url.com',
    githubUrl: 'https://github.com/AS31488/your-repo-name'
  },
  {
    title: 'Silverline Restaurant',
    image: '/silverline-restaurant.png',
    liveUrl: 'https://your-live-demo-url.com',
    githubUrl: 'https://github.com/AS31488/your-repo-name'
  }
];