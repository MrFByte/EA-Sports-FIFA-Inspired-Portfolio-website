/**
 * ⚽ PLAYER PROFILE — the single file you edit to make this portfolio yours.
 * Every name, stat, link and label on the page is read from here.
 * Projects live in ./projects.ts and blog posts in ./blog.ts.
 */

export type SocialKey = 'github' | 'linkedin' | 'x' | 'website' | 'youtube' | 'email';

export interface Stat {
  /** Three-letter label shown on the player card, e.g. "PAC". */
  label: string;
  /** What it means on the Attributes section. */
  name: string;
  /** 1–99, just like the game. */
  value: number;
}

export const profile = {
  /** ── Identity ─────────────────────────────── */
  firstName: 'Farhan',
  lastName: 'Mahmood',
  /** Shown as the pitch position on the player card (ST, CAM, GK…). */
  position: 'FS',
  positionLong: 'Full-Stack',
  /** Two-letter badge in the bottom menu bar. */
  initials: 'FM',
  /** Rotating subtitle under the name (exactly 3 entries cycle cleanly). */
  roles: ['Full-Stack Developer', 'Team Player', 'Problem Solver'],
  tagline:
    'Playmaker of the product squad — I turn ideas into fast, reliable software, from first pass to final whistle.',
  /** Country / club flair on the card. Any short text. */
  nation: 'EARTH',
  club: 'FREELANCE FC',
  avatarAlt: 'Illustrated avatar of Farhan Mahmood',

  /** ── Player card ──────────────────────────── */
  /** Leave undefined to auto-calculate the average of `stats`. */
  overall: undefined as number | undefined,
  stats: [
    { label: 'FRN', name: 'Frontend', value: 88 },
    { label: 'BCK', name: 'Backend', value: 90 },
    { label: 'DBS', name: 'Databases', value: 82 },
    { label: 'OPS', name: 'DevOps', value: 78 },
    { label: 'DSN', name: 'Design Sense', value: 74 },
    { label: 'TMW', name: 'Teamwork', value: 92 },
  ] as Stat[],

  /** ── Availability badge ───────────────────── */
  availability: {
    /** Default text, rendered at build time. */
    message: 'Open to Transfers',
    openToWork: true,
    /**
     * Optional: URL of a JSON file like { "openToWork": true, "message": "…" }.
     * When set, the badge updates live without a redeploy (e.g. a GitHub Gist raw URL).
     * Leave '' to disable.
     */
    statusUrl: '',
  },

  /** ── Career Mode (About) ──────────────────── */
  about: [
    'Write your story here. Two short paragraphs work best: who you are, then what you are great at.',
    'Mention the stack you reach for, the kind of teams you thrive in, and what you want your next season to look like.',
  ],
  interests: [
    { icon: '⚽', title: 'Football', desc: 'Playing, watching, and arguing about the greatest XI.' },
    { icon: '🎮', title: 'Gaming', desc: 'Career mode addict. One more match, always.' },
    { icon: '📚', title: 'Continuous Training', desc: 'Always learning something new and shipping side projects.' },
  ],

  /** ── Attributes (Skills) ──────────────────── */
  skillGroups: [
    { category: 'Backend', items: ['Node.js', 'Python', 'Django', 'FastAPI', 'REST', 'GraphQL'] },
    { category: 'Frontend', items: ['React', 'Astro', 'TypeScript', 'Tailwind CSS'] },
    { category: 'Data', items: ['PostgreSQL', 'MongoDB', 'Redis'] },
    { category: 'DevOps / Cloud', items: ['Docker', 'Kubernetes', 'AWS', 'CI/CD'] },
    { category: 'Tools', items: ['Git', 'Linux', 'Postman', 'Figma'] },
  ],

  /** ── Social links (shown as icon buttons) ─── */
  socials: [
    { key: 'github', label: 'GitHub', href: 'https://github.com/your-username' },
    { key: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-username/' },
    { key: 'x', label: 'X (Twitter)', href: 'https://x.com/your-username' },
  ] as { key: SocialKey; label: string; href: string }[],

  /** ── Transfer Window (Contact) ────────────── */
  contact: {
    email: 'hello@example.com',
    /** Set to '' to hide the phone card. */
    phone: '+1 555 010 0000',
    /** Form submissions are POSTed here as JSON. Set '' to fall back to a mailto: link. */
    formEndpoint: '',
  },

  /** ── Site / SEO ───────────────────────────── */
  site: {
    url: 'https://example.com',
    title: 'Farhan Mahmood — Full-Stack Developer',
    description:
      'Full-stack developer portfolio in the style of a football game player card. Projects, skills and contact details.',
    keywords: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Python'],
  },

  /** ── Section headings (game-menu flavoured) ─ */
  sections: {
    career: { title: 'Career Mode', subtitle: 'How I got here, and what keeps me going' },
    skills: { title: 'Attributes', subtitle: 'My ratings and the stack I reach for' },
    projects: { title: 'Match Highlights', subtitle: 'Selected builds from the season' },
    blog: { title: 'News Feed', subtitle: 'Notes, write-ups and lessons from the pitch' },
    contact: { title: 'Transfer Window', subtitle: 'Want me in your squad? Make an offer.' },
  },
};

/** Template credit shown in the footer. Please keep it if you reuse the template. */
export const creator = {
  name: 'Farhan Mahmood',
  linkedin: 'https://www.linkedin.com/in/farhan-mahmood-n/',
};

export const fullName = `${profile.firstName} ${profile.lastName}`;

export const overall =
  profile.overall ??
  Math.round(profile.stats.reduce((sum, s) => sum + s.value, 0) / Math.max(profile.stats.length, 1));
