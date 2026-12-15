import { AiStory, SectionId, TemplateEntry } from '../types/aiStory';

/** The saved layout of an AI Studio story. The server decides the sections; `templateChoice` pins a look. */
export interface StoryPlan {
  archetype?: string;
  accent?: string;
  sequence: SectionId[];
  templateChoice?: Partial<Record<SectionId, string>>;
}

const isRoute = (t: TemplateEntry) =>
  t.id.includes('route') || t.name.toLowerCase().includes('route') || ['journey', 'transit', 'directions'].includes(t.id);
const MAP_GAMES = ['place-match', 'map-pin'];

// Game layouts that read story fields the server writes only when it has them; without the field they crash.
const GAME_NEEDS: Record<string, 'guess' | 'words'> = {
  'guess-number': 'guess',
  hangman: 'words',
  scramble: 'words',
  decoder: 'words',
  'fill-blank': 'words',
  'word-search': 'words',
};

/** The layouts this story has the material to fill. The picker, the editor's menu and its rotate button all use it. */
export function usableTemplates(story: AiStory, sectionId: SectionId, pool: TemplateEntry[]): TemplateEntry[] {
  if (sectionId !== 'game') return pool;
  const fitting = pool.filter((t) => {
    const needs = GAME_NEEDS[t.id];
    return !needs || (needs === 'guess' ? Boolean(story.guess) : Boolean(story.words?.length));
  });
  return fitting.length ? fitting : pool;
}

export function hasGenuineJourney(story: AiStory): boolean {
  const [first, second] = story.places || [];
  return Boolean(first?.name && second?.name && first.name.toLowerCase().trim() !== second.name.toLowerCase().trim());
}

/** For stories saved without a plan: only the sections the story has real material for, as the server does. */
export function fallbackSequence(story: AiStory): SectionId[] {
  const enough = (list: unknown[] | undefined, min: number) => (list?.length || 0) >= min;
  const sequence: SectionId[] = ['hero'];
  if (enough(story.takeaways, 2)) sequence.push('intro');
  sequence.push('media', 'chapter', 'prose');
  if (hasGenuineJourney(story)) sequence.push('map');
  if (enough(story.photos, 2)) sequence.push('gallery');
  if (enough(story.people, 2)) sequence.push('people');
  if (story.compare?.now?.image) sequence.push('compare');
  if (story.quote?.text) sequence.push('quote');
  if (enough(story.timeline, 3)) sequence.push('timeline');
  if (enough(story.stats, 2)) sequence.push('stats');
  else if (enough(story.facts, 2)) sequence.push('facts');
  if (enough(story.terms, 2)) sequence.push('glossary');
  if (enough(story.legacy, 2)) sequence.push('legacy');
  if (enough(story.quiz, 1)) sequence.push('game');
  sequence.push('ending');
  return sequence;
}

function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * The look for one section. The same story always gets the same look, on every visit and device;
 * different stories get different looks.
 */
export function pickTemplate(
  sectionId: SectionId,
  pool: TemplateEntry[],
  storyKey: string,
  { hasJourney, story, preferredId }: { hasJourney: boolean; story: AiStory; preferredId?: string }
): TemplateEntry | undefined {
  let candidates = usableTemplates(story, sectionId, pool);
  if (sectionId === 'map') {
    const fitting = pool.filter((t) => isRoute(t) === hasJourney);
    if (fitting.length) candidates = fitting;
  }
  if (sectionId === 'game' && !hasJourney) {
    const fitting = candidates.filter((t) => !MAP_GAMES.includes(t.id));
    if (fitting.length) candidates = fitting;
  }
  const preferred = preferredId && candidates.find((t) => t.id === preferredId);
  if (preferred) return preferred;
  return candidates.length ? candidates[hash(`${storyKey}:${sectionId}`) % candidates.length] : undefined;
}
