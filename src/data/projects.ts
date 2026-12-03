export type ProjectCategory = 'web' | 'app' | 'iot' | 'other';

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  demoUrl?: string;
  codeUrl?: string;
  featured?: boolean;
  category: ProjectCategory;
  /** ISO date (YYYY-MM-DD). Newest first; entries without one keep array order at the end. */
  date?: string;
  /** Pin a core project: lower numbers show first (1 = top). Leave unset for side projects. */
  priority?: number;
}

export const categoryLabels: Record<ProjectCategory, string> = {
  web: 'Web',
  app: 'App',
  iot: 'IoT',
  other: 'Other',
};

/** Match Highlights. `image` can be a path in /public (e.g. "/projects/one.webp") or any URL. */
const projects: Project[] = [
  {
    id: 1,
    title: 'Sample Project One',
    description: 'One or two sentences on what it does, who it is for, and the result you got.',
    image: 'https://placehold.co/640x360/14171c/c8ff3d?text=Project+One',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    category: 'web',
    demoUrl: 'https://example.com',
    codeUrl: 'https://github.com/your-username/project-one',
    featured: true,
    priority: 1,
    date: '2026-03-01',
  },
  {
    id: 2,
    title: 'Sample Project Two',
    description: 'A mobile or app project. Link the store page or a demo video if you have one.',
    image: 'https://placehold.co/640x360/14171c/3b6fe0?text=Project+Two',
    tags: ['React Native', 'Firebase'],
    category: 'app',
    codeUrl: 'https://github.com/your-username/project-two',
    date: '2026-02-01',
  },
  {
    id: 3,
    title: 'Sample Project Three',
    description: 'Hardware, automation or anything that does not fit elsewhere.',
    image: 'https://placehold.co/640x360/14171c/f2f4f6?text=Project+Three',
    tags: ['ESP32', 'MQTT', 'Python'],
    category: 'iot',
    date: '2026-01-01',
  },
];

// Pinned projects (with `priority`) come first, lowest number first.
// Everything else follows, newest `date` first. Sort is stable, so ties keep array order.
projects.sort((a, b) => {
  const aPriority = a.priority ?? Infinity;
  const bPriority = b.priority ?? Infinity;
  if (aPriority !== bPriority) return aPriority < bPriority ? -1 : 1;

  const aDate = a.date ?? '';
  const bDate = b.date ?? '';
  if (aDate === bDate) return 0;
  if (!aDate) return 1;
  if (!bDate) return -1;
  return aDate < bDate ? 1 : -1;
});

export default projects;
