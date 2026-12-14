import { AiStory, AiStoryPerson } from '../types/aiStory';
import { imageOr, portraitOr } from './placeholderImage';

/** Old AI Studio stories may point at retired generated-image hosts; treat those as missing. */
const isUsableImage = (url?: string | null): url is string =>
  typeof url === 'string' && url.trim() !== '' && !/pollinations\.ai/i.test(url);

const DEFAULT_LAYERS = ['Ambience', 'Voices', 'Music', 'Footsteps', 'Weather'];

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
 * Missing images become the brand placeholder; a list with nothing in it gets one item
 * derived from the story's own text. Short lists are never repeated or padded.
 */
export function normalizeStory(story: AiStory): AiStory {
  const topicTitle = story.title || story.prompt || 'Historical Archive';
  const hero = imageOr(isUsableImage(story.image) ? story.image : '');
  const photoPool = (story.photos || [])
    .map((p: any) => (typeof p === 'string' ? p : p?.src))
    .filter(isUsableImage);
  const photoPoolAt = (i: number) => (photoPool.length ? photoPool[i % photoPool.length] : '');
  const rawSummary = story.summary || story.hook || story.title;
  const summary = clampToSlot(rawSummary, 240);
  const hook = clampToSlot(story.hook || rawSummary, 140);
  const short = story.short || story.title.split(/\s+/).slice(0, 2).join(' ');

  const body = orDefault(story.body, () => story.chapters?.length ? story.chapters.map((c) => c.body) : [summary]);
  const chapters = orDefault(story.chapters, () => body.map((b, i) => ({ title: clampToSlot(i === 0 ? story.title : `Part ${i + 1}`, 35), body: clampToSlot(b, 160) }))).map((c, idx) => ({
    ...c,
    title: clampToSlot(c.title, 35),
    body: clampToSlot(c.body, 160),
    image: imageOr(isUsableImage((c as any).image) ? (c as any).image : photoPoolAt(idx + 1)),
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
    const s = imageOr(isUsableImage(rawSrc) ? rawSrc : '');
    const rawCap = typeof p === 'object' && p?.caption ? String(p.caption).trim() : '';
    const isGeneric =
      !rawCap ||
      rawCap.toLowerCase() === topicTitle.toLowerCase() ||
      /^(Archival documentary photograph|Documented archival record|Primary archival record|Documentary perspective|Historical visual record|Curated archival record)/i.test(
        rawCap
      ) ||
      seenPhotoCaptions.has(rawCap.toLowerCase());
    const c = isGeneric
      ? beatCaptions[i % Math.max(1, beatCaptions.length)] || topicTitle
      : rawCap;
    seenPhotoCaptions.add(c.toLowerCase());
    const credit = typeof p === 'object' && p?.credit ? { credit: p.credit } : {};
    return { src: s, caption: clampToSlot(c, 95), ...credit };
  });

  const gallery = orDefault(story.gallery, () => photos.map((p) => p.src)).map((src, i) =>
    imageOr(isUsableImage(src) ? src : photoPoolAt(i))
  );

  const people: AiStoryPerson[] = orDefault(story.people, (): AiStoryPerson[] => [{ name: short, role: story.kicker || 'Subject', line: hook, image: undefined }]).map((p) => {
    // A person without a real portrait gets the silhouette, never someone else's photo.
    return {
      ...p,
      image: isUsableImage(p.image) ? p.image : undefined,
      role: clampToSlot(p.role, 30),
      line: clampToSlot(p.line, 85),
    };
  });
  const stats = orDefault(story.stats, () => [
  { value: clampToSlot(story.year || story.period, 8), label: 'When it happened' },
  { value: `${chapters.length}`, label: chapters.length === 1 ? 'chapter' : 'chapters' }]
  ).map((s) => ({ value: clampToSlot(s.value, 8), label: clampToSlot(s.label, 32) }));
  const places = orDefault(story.places, () => [{ name: story.place || short, note: summary, x: 35, y: 55 }]);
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
  const related = orDefault(story.related, () => [{ title: 'More from the archive', kicker: 'Towncrier', image: hero }]).map((r) => ({ ...r, image: imageOr(r.image) }));
  const rawCompare = story.compare ?? {
    subject: story.title,
    then: { image: hero, year: story.year, caption: story.imageAlt },
    now: { image: hero, year: 'Today', caption: story.place },
  };
  const cleanThenImg = isUsableImage(rawCompare.then?.image) ? rawCompare.then.image : photoPoolAt(0);
  const cleanNowImg =
    isUsableImage(rawCompare.now?.image) && rawCompare.now?.image !== cleanThenImg ? rawCompare.now.image : '';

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

  const rawQuote = story.quote?.text ? story.quote : { text: hook, by: people[0]?.name || short, note: summary };
  const quote = {
    text: clampToSlot(rawQuote.text, 140),
    by: clampToSlot(rawQuote.by, 45),
    note: clampToSlot(rawQuote.note, 90),
  };

  return {
    ...story,
    body,
    chapters,
    timeline,
    people: people.map((p) => ({ ...p, image: portraitOr(p.image) })),
    takeaways,
    facts,
    stats,
    terms,
    legacy,
    claims,
    // Templates always render in the Towncrier brand blue, whatever accent the generator picked.
    accent: 'crier',
    short,
    hook,
    summary,
    image: hero,
    imageAlt: story.imageAlt || story.title,
    photos,
    gallery,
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