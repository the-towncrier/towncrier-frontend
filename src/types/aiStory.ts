import type React from 'react';

export type StoryAccent = 'crier' | 'sun' | 'volt' | 'tomato' | 'lilac' | 'leaf';

export interface AiStoryChapter {
  title: string;
  body: string;
  image?: string;
}

export interface AiStoryEvent {
  year: string;
  title: string;
  body: string;
}

export interface AiStoryStat {
  value: string;
  label: string;
}

export interface AiStoryPerson {
  name: string;
  role: string;
  line: string;
  image?: string;
}

/** Who made a photo and under which licence. Every photo AI Studio finds carries one. */
export interface AiStoryPhotoCredit {
  creator: string;
  license: string;
  licenseUrl: string;
  source: string;
  sourceUrl: string;
}

export interface AiStoryPhoto {
  src: string;
  caption: string;
  credit?: AiStoryPhotoCredit;
}

export interface AiStoryPlace {
  name: string;
  note: string;
  /** Position on the stylised, not-to-scale map, in percent. */
  x: number;
  y: number;
}

export interface AiStoryClaim {
  text: string;
  real: boolean;
  why: string;
}

export interface AiStoryQuestion {
  q: string;
  options: string[];
  answer: number;
  why: string;
}

/** The shape AI Studio returns for one generated story. Every section template reads from it. */
export interface AiStory {
  id: string;
  /** What the reader typed into AI Studio. */
  prompt: string;
  title: string;
  /** One or two words for oversized type. */
  short: string;
  kicker: string;
  place: string;
  coords: string;
  period: string;
  year: string;
  hook: string;
  summary: string;
  image: string;
  imageAlt: string;
  gallery: string[];
  accent: StoryAccent;
  readMinutes: number;
  chapters: AiStoryChapter[];
  quote: {text: string;by: string;note: string;};
  timeline: AiStoryEvent[];
  stats: AiStoryStat[];
  people: AiStoryPerson[];
  photos: AiStoryPhoto[];
  facts: {hook: string;reveal: string;}[];
  claims: AiStoryClaim[];
  compare: {
    subject: string;
    then: {image: string;year: string;caption: string;};
    now: {image: string;year: string;caption: string;};
  };
  places: AiStoryPlace[];
  routeNote: string;
  media: {title: string;length: string;seconds: number;note: string;transcript: string[];layers?: string[]; videoUrl?: string;};
  /** Narrative paragraphs for long-form prose sections. */
  body: string[];
  /** Two to four one-line takeaways for intro / summary sections. */
  takeaways: string[];
  /** Key terms a reader may not know. */
  terms: {term: string;meaning: string;}[];
  /** What changed because of this story: impact, ripples, what remains. */
  legacy: {title: string;body: string;when?: string;}[];
  quiz: AiStoryQuestion[];
  guess: {question: string;answer: number;min: number;max: number;unit: string;note: string;};
  words: {word: string;hint: string;}[];
  sources: string[];
  /** Every photo used in the story, with its credit; shown at the end of the story. */
  credits?: (AiStoryPhotoCredit & {src: string;caption: string;})[];
  related: {title: string;kicker: string;image: string;}[];
  videoUrl?: string;
  requesterEmail?: string;
  requesterName?: string;
  requestId?: string;
  soundscape?: string;
}

export type SectionId =
'hero' |
'intro' |
'prose' |
'image' |
'glossary' |
'legacy' |
'chapter' |
'quote' |
'timeline' |
'stats' |
'people' |
'gallery' |
'map' |
'compare' |
'facts' |
'media' |
'game' |
'ending';

export interface TemplateProps {
  story: AiStory;
}

export interface TemplateEntry {
  id: string;
  name: string;
  /** When to reach for this template. */
  use: string;
  file: string;
  Component: React.ComponentType<TemplateProps>;
}