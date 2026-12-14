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
  { hasJourney, hasGuess = false, preferredId }: { hasJourney: boolean; hasGuess?: boolean; preferredId?: string }
): TemplateEntry | undefined {
  let candidates = pool;
  if (sectionId === 'map') {
    const fitting = pool.filter((t) => isRoute(t) === hasJourney);
    if (fitting.length) candidates = fitting;
  }
  if (sectionId === 'game' && !hasJourney) {
    const fitting = pool.filter((t) => !MAP_GAMES.includes(t.id));
    if (fitting.length) candidates = fitting;
  }
  if (sectionId === 'game' && !hasGuess) {
    const fitting = candidates.filter((t) => t.id !== 'guess-number');
    if (fitting.length) candidates = fitting;
  }
  const preferred = preferredId && candidates.find((t) => t.id === preferredId);
  if (preferred) return preferred;
  return candidates.length ? candidates[hash(`${storyKey}:${sectionId}`) % candidates.length] : undefined;
}
