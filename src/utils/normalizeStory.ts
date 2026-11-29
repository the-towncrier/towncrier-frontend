import { AiStory, AiStoryPerson } from '../types/aiStory';
import { imageOr, portraitOr } from './placeholderImage';
import { generateAiStoryImage, isRateLimitedOrInvalidImage } from '../services/imageSearchService';

/**
 * Minimum list lengths the AI Studio generator should return so every template
 * renders at its best. normalizeStory guarantees at least one item in every list
 * (derived from the story's own text) and pads image lists with real or placeholder images.
 */
export const STORY_MINIMUMS = {
  chapters: 3,
  timeline: 4,
  stats: 3,
  people: 2,
  facts: 4,
  claims: 3,
  places: 2,
  quiz: 1,
  words: 1,
  sources: 1,
  related: 1,
  body: 2,
  takeaways: 2,
  terms: 3,
  legacy: 2
} as const;

const DEFAULT_LAYERS = ['Ambience', 'Voices', 'Music', 'Footsteps', 'Weather'];

/** Repeat items until the list is long enough, tagging each repeat so keys stay unique. */
function pad<T>(list: T[], min: number, tag: (item: T, round: number) => T): T[] {
  if (list.length === 0 || list.length >= min) return list;
  const out = [...list];
  let i = 0;
  while (out.length < min) {
    out.push(tag(list[i % list.length], Math.floor(i / list.length) + 1));
    i += 1;
  }
  return out;
}

const orDefault = <T,>(list: T[] | undefined, fallback: () => T[]): T[] => list && list.length ? list : fallback();

/**
 * Truncates text cleanly at word or sentence boundaries within a character budget,
 * avoiding awkward mid-word cutoffs or overflowing fixed card layouts.
 */
export function clampToSlot(text?: any, maxChars = 140, fallback = ''): string {
  if (text === null || text === undefined) return fallback;
  const str = typeof text === 'string' ? text : String(text);
  const clean = str.trim().replace(/\s+/g, ' ');
  if (!clean) return fallback;
  if (clean.length <= maxChars) return clean;

  // Try to find the last sentence end within maxChars
  const sentenceSlice = clean.slice(0, maxChars);
  const lastPunctuation = Math.max(
    sentenceSlice.lastIndexOf('. '),
    sentenceSlice.lastIndexOf('! '),
    sentenceSlice.lastIndexOf('? ')
  );

  if (lastPunctuation > maxChars * 0.55) {
    return clean.slice(0, lastPunctuation + 1).trim();
  }

  // Otherwise truncate at the last whole word
  const lastSpace = sentenceSlice.lastIndexOf(' ');
  if (lastSpace > 0) {
    return clean.slice(0, lastSpace).trim() + '…';
  }

  return clean.slice(0, maxChars).trim() + '…';
}

/**
 * Makes any generated story safe for every template: no empty lists, no empty image slots.
 * Missing images become the brand placeholder; missing text lists are derived from the story itself.
 */
export function normalizeStory(story: AiStory): AiStory {
  const topicTitle = story.title || story.prompt || 'Historical Archive';
  const storyEra = story.year || story.period || '1960';
  const rawHero = !isRateLimitedOrInvalidImage(story.image)
    ? story.image
    : generateAiStoryImage(topicTitle, 'hero', 0, storyEra).url;
  const hero = imageOr(rawHero);
  const rawSummary = story.summary || story.hook || story.title;
  const summary = clampToSlot(rawSummary, 240);
  const hook = clampToSlot(story.hook || rawSummary, 140);
  const short = story.short || story.title.split(/\s+/).slice(0, 2).join(' ');

  const body = orDefault(story.body, () => story.chapters?.length ? story.chapters.map((c) => c.body) : [summary]);
  const chapters = orDefault(story.chapters, () => body.map((b, i) => ({ title: clampToSlot(i === 0 ? story.title : `Part ${i + 1}`, 35), body: clampToSlot(b, 160) }))).map((c, idx) => ({
    ...c,
    title: clampToSlot(c.title, 35),
    body: clampToSlot(c.body, 160),
    image: !isRateLimitedOrInvalidImage((c as any).image)
      ? (c as any).image
      : generateAiStoryImage(topicTitle, 'chapter', idx, storyEra).url,
  }));
  const timeline = orDefault(story.timeline, () => [{ year: story.year || story.period, title: story.title, body: summary }]).map((t) => ({ year: clampToSlot(t.year, 10), title: clampToSlot(t.title, 60), body: clampToSlot(t.body, 120) }));
  const takeaways = orDefault(story.takeaways, () => story.facts?.length ? story.facts.map((f) => f.hook) : [hook]).map((t) => clampToSlot(t, 90));
  const facts = orDefault(story.facts, () => takeaways.map((t) => ({ hook: t, reveal: summary }))).map((f) => ({ hook: clampToSlot(f.hook, 70), reveal: clampToSlot(f.reveal, 150) }));

  // Build narrative caption pool so repetitive "Archival documentary photograph documented for ..." captions are replaced with distinct story beats
  const beatCaptions = [
    chapters[0] ? `${chapters[0].title} — ${chapters[0].body}` : hook,
    chapters[1] ? `${chapters[1].title} — ${chapters[1].body}` : timeline[0]?.body,
    chapters[2] ? `${chapters[2].title} — ${chapters[2].body}` : timeline[1]?.body,
    timeline[0] ? `${timeline[0].year}: ${timeline[0].title} — ${timeline[0].body}` : facts[0]?.reveal,
    timeline[1] ? `${timeline[1].year}: ${timeline[1].title} — ${timeline[1].body}` : facts[1]?.reveal,
    takeaways[0] || summary,
  ].filter(Boolean) as string[];

  const seenPhotoCaptions = new Set<string>();
  const photos = orDefault(story.photos, () => [{ src: hero, caption: story.imageAlt || story.title }]).map((p: any, i) => {
    const rawSrc = typeof p === 'string' ? p : p?.src ? p.src : '';
    const s = !isRateLimitedOrInvalidImage(rawSrc)
      ? rawSrc
      : generateAiStoryImage(topicTitle, 'gallery', i, storyEra).url;
    const rawCap = typeof p === 'object' && p?.caption ? String(p.caption).trim() : '';
    const isGeneric =
      !rawCap ||
      rawCap.toLowerCase() === topicTitle.toLowerCase() ||
      /^(Archival documentary photograph|Documented archival record|Primary archival record|Documentary perspective|Historical visual record|Curated archival record)/i.test(
        rawCap
      ) ||
      seenPhotoCaptions.has(rawCap.toLowerCase());
    const c = isGeneric
      ? beatCaptions[i % Math.max(1, beatCaptions.length)] || generateAiStoryImage(topicTitle, 'gallery', i, storyEra).caption
      : rawCap;
    seenPhotoCaptions.add(c.toLowerCase());
    return { src: s, caption: clampToSlot(c, 95) };
  });

  const validPhotoPool = photos.map((p) => p.src).filter((u) => !isRateLimitedOrInvalidImage(u));

  const gallery = orDefault(story.gallery, () => photos.map((p) => p.src)).map((src, i) =>
    !isRateLimitedOrInvalidImage(src)
      ? src
      : validPhotoPool[i % Math.max(1, validPhotoPool.length)] ||
        generateAiStoryImage(topicTitle, 'gallery', i, storyEra).url
  );

  const people: AiStoryPerson[] = orDefault(story.people, (): AiStoryPerson[] => [{ name: short, role: story.kicker || 'Subject', line: hook, image: undefined }]).map((p, idx) => {
    const cleanImg = !isRateLimitedOrInvalidImage(p.image)
      ? p.image
      : validPhotoPool[(idx + 1) % Math.max(1, validPhotoPool.length)] ||
        generateAiStoryImage(`${p.name} ${topicTitle}`, 'people', idx, storyEra).url;
    return {
      ...p,
      image: cleanImg,
      role: clampToSlot(p.role, 30),
      line: clampToSlot(p.line, 85),
    };
  });
  const stats = orDefault(story.stats, () => [
  { value: clampToSlot(story.year || story.period, 8), label: 'When it happened' },
  { value: `${chapters.length}`, label: chapters.length === 1 ? 'chapter' : 'chapters' }]
  ).map((s) => ({ value: clampToSlot(s.value, 8), label: clampToSlot(s.label, 32) }));
  const places = pad(
    orDefault(story.places, () => [{ name: story.place || short, note: summary, x: 35, y: 55 }]),
    2,
    (p, r) => ({ ...p, name: `${p.name}${'\u200b'.repeat(r)}`, x: Math.min(85, p.x + 30 * r), y: Math.max(20, p.y - 15 * r) })
  );
  const terms = orDefault(story.terms, () => [{ term: short, meaning: summary }]).map((t) => ({
    term: clampToSlot(t.term, 35),
    meaning: clampToSlot(t.meaning, 130),
  }));
  const legacy = orDefault(story.legacy, () => takeaways.map((t) => ({ title: t, body: summary, when: 'Today' }))).map((l: { title: string; body: string; when?: string }) => ({
    title: clampToSlot(l.title, 40),
    body: clampToSlot(l.body, 140),
    when: clampToSlot(l.when || 'Today', 20),
  }));
  const claims = orDefault(story.claims, () => facts.map((f) => ({ text: f.hook, real: true, why: f.reveal }))).map((c) => ({
    ...c,
    text: clampToSlot(c.text, 85),
    why: clampToSlot(c.why, 130),
  }));
  const quiz = orDefault(story.quiz, () => [{ q: `Where does the story of ${short} take place?`, options: [story.place || 'Here', 'Somewhere else entirely', 'Nobody knows'], answer: 0, why: summary }]);
  const words = orDefault(story.words, () => [{ word: short.split(/\s+/)[0].replace(/[^\p{L}]/gu, '') || 'STORY', hint: story.kicker || 'From this story' }]);
  const sources = orDefault(story.sources, () => ['Towncrier AI Studio research notes']);
  const related = pad(orDefault(story.related, () => [{ title: 'More from the archive', kicker: 'Towncrier', image: hero }]), 3, (x, r) => ({ ...x, title: x.title + '\u200b'.repeat(r) })).map((r) => ({ ...r, image: imageOr(r.image) }));
  const rawCompare = story.compare ?? {
    subject: story.title,
    then: { image: hero, year: story.year, caption: story.imageAlt },
    now: { image: hero, year: 'Today', caption: story.place },
  };
  const cleanThenImg = !isRateLimitedOrInvalidImage(rawCompare.then?.image)
    ? rawCompare.then.image
    : validPhotoPool[1] || validPhotoPool[0] || generateAiStoryImage(topicTitle, 'compare', 0, storyEra).url;
  const cleanNowImg =
    !isRateLimitedOrInvalidImage(rawCompare.now?.image) && rawCompare.now?.image !== cleanThenImg
      ? rawCompare.now.image
      : validPhotoPool.find((u) => u !== cleanThenImg && u !== hero) ||
        generateAiStoryImage(topicTitle, 'compare', 1, storyEra).url;

  const isGenericThenCap =
    !rawCompare.then?.caption ||
    /^(Historical archival perspective|Historical perspective|Historical archival photograph)/i.test(
      rawCompare.then.caption
    );
  const isGenericNowCap =
    !rawCompare.now?.caption ||
    /^(Modern perspective|Modern legacy)/i.test(rawCompare.now.caption);

  const compare = {
    ...rawCompare,
    then: {
      ...rawCompare.then,
      image: imageOr(cleanThenImg),
      caption: isGenericThenCap
        ? clampToSlot(timeline[0]?.body || chapters[0]?.body || hook, 110)
        : clampToSlot(rawCompare.then.caption, 110),
    },
    now: {
      ...rawCompare.now,
      image: imageOr(cleanNowImg),
      caption: isGenericNowCap
        ? clampToSlot(legacy[legacy.length - 1]?.body || takeaways[takeaways.length - 1] || summary, 110)
        : clampToSlot(rawCompare.now.caption, 110),
    },
  };

  // Thin stories: pad lists that layouts index into, so nothing renders blank or crashes.
  const z = (r: number) => '\u200b'.repeat(r);
  const narrator: AiStoryPerson = { name: 'Gangan', role: 'Your Towncrier guide', line: hook, image: undefined };
  const statFill = [
  { value: story.year || story.period, label: 'When it happened' },
  { value: `${story.readMinutes || 3} min`, label: 'to read' },
  { value: `${chapters.length}`, label: chapters.length === 1 ? 'chapter' : 'chapters' }];

  const rawQuote = story.quote?.text ? story.quote : { text: hook, by: people[0]?.name || short, note: summary };
  const quote = {
    text: clampToSlot(rawQuote.text, 140),
    by: clampToSlot(rawQuote.by, 45),
    note: clampToSlot(rawQuote.note, 90),
  };

  return {
    ...story,
    body: pad(body, STORY_MINIMUMS.body, (b, r) => b + z(r)),
    chapters: pad(chapters, STORY_MINIMUMS.chapters, (c, r) => ({ ...c, title: c.title + z(r) })),
    timeline: pad(timeline, 2, (e, r) => ({ ...e, title: e.title + z(r) })),
    people: (people.length >= STORY_MINIMUMS.people || people.some((p) => p.name === 'Gangan') ? people : [...people, narrator]).map((p) => ({ ...p, image: portraitOr(p.image) })),
    takeaways: pad(takeaways, STORY_MINIMUMS.takeaways, (t, r) => t + z(r)),
    facts: pad(facts, 3, (f, r) => ({ ...f, hook: f.hook + z(r) })),
    stats: stats.length >= STORY_MINIMUMS.stats ? stats : [...stats, ...statFill.filter((s) => !stats.some((x) => x.label === s.label))].slice(0, STORY_MINIMUMS.stats),
    terms: pad(terms, 2, (t, r) => ({ ...t, term: t.term + z(r) })),
    legacy: pad(legacy, STORY_MINIMUMS.legacy, (l, r) => ({ ...l, title: l.title + z(r) })),
    claims: pad(claims, 2, (c, r) => ({ ...c, text: c.text + z(r) })),
    // Templates always render in the Towncrier brand blue, whatever accent the generator picked.
    accent: 'crier',
    short,
    hook,
    summary,
    image: hero,
    imageAlt: story.imageAlt || story.title,
    photos: pad(photos, 6, (p, r) => ({ ...p, src: `${p?.src || hero}#${r}` })),
    gallery: pad(gallery, 4, (src, r) => `${src}#${r}`),
    places,
    quiz,
    words,
    sources,
    related,
    quote,
    compare: {
      ...compare,
      then: { ...compare.then, image: imageOr(compare.then.image) },
      now: { ...compare.now, image: imageOr(compare.now.image) }
    },
    media: { ...story.media, note: 'Read aloud by your device’s voice', transcript: story.media?.transcript?.length ? story.media.transcript : body.slice(0, 4), layers: story.media?.layers?.length ? story.media.layers : DEFAULT_LAYERS }
  };
}