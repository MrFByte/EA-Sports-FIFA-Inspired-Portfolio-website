export interface BlogPost {
  id: number;
  title: string;
  url: string;
  category: string;
  date: string;
  readTime: string;
  summary: string;
}

/** News Feed entries. Replace with links to your own articles. */
const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: 'Sample Post: Building a Scalable API',
    url: 'https://example.com/blog/scalable-api',
    category: 'Backend',
    date: 'Jan 10, 2026',
    readTime: '6 min read',
    summary: 'A short summary of what the reader will learn. Two lines is plenty.',
  },
  {
    id: 2,
    title: 'Sample Post: Lessons From My First Open Source PR',
    url: 'https://example.com/blog/first-pr',
    category: 'Career',
    date: 'Feb 02, 2026',
    readTime: '4 min read',
    summary: 'Swap this for something you actually wrote, or delete the section in index.astro.',
  },
  {
    id: 3,
    title: 'Sample Post: Tactics for Faster Frontends',
    url: 'https://example.com/blog/fast-frontends',
    category: 'Frontend',
    date: 'Mar 18, 2026',
    readTime: '5 min read',
    summary: 'Keep titles punchy. They are rendered in uppercase like a match headline.',
  },
];

export default blogPosts;
