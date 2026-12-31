export type Category = 'History' | 'People' | 'Culture' | 'Places' | 'Events' | 'Weird';

/** Draft is private to admins. In-research is the public "Coming soon" teaser. */
export type StoryStatus = 'draft' | 'in-research' | 'published';

export interface StoryTheme {
  bg: string;
  fg: string;
  accent: string;
  muted: string;
  surface: string;
  onAccent: string;
}

export interface Story {
  slug: string;
  title: string;
  hook: string;
  summary: string;
  period: string;
  year: number;
  categories: Category[];
  region: 'Nigeria' | 'Global';
  image: string;
  imageAlt: string;
  status: StoryStatus;
  readMinutes: number;
  formats: string[];
  theme: StoryTheme;
  chapters: string[];
  isNew?: boolean;
  reads?: number;
  published?: string;
  authorName?: string;
  authorAvatar?: string;
  authorId?: string;
  isUserStory?: boolean;
  draft?: boolean;
  soundscape?: string;
  /** True for hand-crafted editorial stories that have their own bespoke components.
   *  These are excluded from the AI Template Studio editor. */
  isCustom?: boolean;
}

export interface Chapter {
  id: string;
  number: string;
  title: string;
}

export interface FactCard {
  hook: string;
  reveal: string;
  image?: string;
  imageAlt?: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  body: string;
  image?: string;
  imageAlt?: string;
}

export interface Person {
  name: string;
  role: string;
  years: string;
  image: string;
  short: string;
  bio: string;
  in1960: string;
}

export interface Face {
  name: string;
  role: string;
  image: string;
  line: string;
}

export interface TimelineStop {
  year: string;
  title: string;
  image?: string;
  alt?: string;
}

export interface ClipFrame {
  src: string;
  alt?: string;
  caption?: string;
  time?: string;
  label?: string;
}

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  shape?: 'tall' | 'wide' | 'square';
  treatment?: 'archival' | 'sepia' | 'none';
}

export interface Stat {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
}

export interface StoryRequest {
  id: string;
  text: string;
  votes: number;
  status: 'Requested' | 'Researching' | 'In production' | 'Published' | 'Archived' | 'Refunded';
  type: string;
}