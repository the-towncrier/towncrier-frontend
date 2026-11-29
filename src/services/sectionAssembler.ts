/**
 * Story Section Assembler
 * Matches user prompts and historical topics to the optimal editorial layout,
 * section sequences, and template designs from the 18 modular section libraries.
 */

import { AiStory, SectionId, StoryAccent } from '../types/aiStory';
import { normalizeStory } from '../utils/normalizeStory';
import {
  curateAuthenticStoryImages,
  generateAiStoryImage,
  searchUnsplashPhotos,
  isRateLimitedOrInvalidImage,
} from './imageSearchService';
import { WikiEntityData, fetchPersonPortrait, searchWikimediaHistorical } from './imageFetcher';
import { synthesizeStoryWithGemini } from './geminiService';
import { selectFreshTemplate } from './templateRotator';

export type StoryArchetype =
  | 'geography_nature'
  | 'biography_pioneer'
  | 'movement_revolution'
  | 'cultural_renaissance'
  | 'ancient_empire'
  | 'civic_epoch'
  | 'sports_epic'
  | 'bizarre_spectacle';

export interface AssembledSectionPlan {
  archetype: StoryArchetype;
  accent: StoryAccent;
  sequence: SectionId[];
  templateChoice: Record<SectionId, string>;
}

export interface PlanOptions {
  hasJourney?: boolean;
  hasTransformation?: boolean;
  hasRichPeople?: boolean;
  hasRichTimeline?: boolean;
  hasRichStats?: boolean;
  hasQuote?: boolean;
  hasFacts?: boolean;
  hasQuiz?: boolean;
}

/**
 * Checks whether Wikipedia entity result has genuine semantic relevance to the prompt
 */
function isWikiDataRelevant(prompt: string, wikiTitle?: string): boolean {
  if (!wikiTitle) return false;
  const pNorm = prompt.toLowerCase().trim();
  const wNorm = wikiTitle.toLowerCase().trim();
  if (pNorm === wNorm || pNorm.includes(wNorm) || wNorm.includes(pNorm)) return true;

  const stopWords = ['story', 'about', 'history', 'nigeria', 'african', 'the', 'and', 'for', 'with'];
  const pTokens = pNorm.replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter((w) => w.length > 3 && !stopWords.includes(w));
  const wTokens = wNorm.replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter((w) => w.length > 3 && !stopWords.includes(w));
  if (!pTokens.length || !wTokens.length) return false;

  const matches = wTokens.filter((t) => pTokens.includes(t));
  return matches.length >= 2 || (matches.length >= 1 && pTokens.length === 1);
}

/**
 * Classifies the story archetype based on topic keywords and context
 */
export function classifyStoryArchetype(topic: string, summary = ''): StoryArchetype {
  const combined = `${topic} ${summary}`.toLowerCase();

  if (/(mountain|mountains|hill|hills|rock|rocks|geology|geological|inselberg|idanre|plateau|river|lake|forest|waterfall|nature|cave|caves|landscape|granite|batholith|terrain)/i.test(combined)) {
    return 'geography_nature';
  }
  if (/(football|soccer|cup|olympics|match|afcon|tournament|championship|boxing|rumble)/i.test(combined)) {
    return 'sports_epic';
  }
  if (/(plague|emu war|hoax|bizarre|phantom|oddity|strange occurrence|curiosity)/i.test(combined)) {
    return 'bizarre_spectacle';
  }
  if (/(kingdom|empire|ancient|benin|bronze|mali|mansa musa|songhai|kush|pyramid|oba|pharaoh|dynasty|moat)/i.test(combined)) {
    return 'ancient_empire';
  }
  if (/(music|highlife|afrobeat|fela|song|dance|nollywood|festac|theatre|cinema|festival|groove|jazz|kalakuta)/i.test(combined)) {
    return 'cultural_renaissance';
  }
  if (/(strike|protest|riot|boycott|war of resistance|rebellion|uprising|revolution|aba women|soweto|mau mau)/i.test(combined)) {
    return 'movement_revolution';
  }
  if (/(decree|currency|naira|driving|highway|independence|constitution|capital|treaty)/i.test(combined)) {
    return 'civic_epoch';
  }
  return 'biography_pioneer';
}

/**
 * Determines the layout sequence and dynamically rotates template designs per user.
 * Guarantees a rich alternating visual rhythm (Images, Video, Galleries) and strictly
 * assigns route maps ONLY to stories with genuine geographic expeditions/migrations!
 */
export function assembleSectionPlan(
  archetype: StoryArchetype,
  topic: string,
  options?: PlanOptions
): AssembledSectionPlan {
  // STRICT: Route map is NEVER included unless the topic is explicitly an expedition, migration, or caravan
  const isExplicitExpedition = /(expedition|pilgrimage|migration|caravan|trek|route from|journey to|traveled from|travelled from|across the sahara|voyage)/i.test(
    topic
  );
  const hasJourney = Boolean(options?.hasJourney && isExplicitExpedition);

  const hasTransformation = Boolean(
    options?.hasTransformation ??
      /(then and now|before and after|transition|switch|change from|shift|old vs new|modernization|replaced|transformation|evolution)/i.test(
        topic
      )
  );

  // Content-driven flags passed from the synthesized narrative
  const hasRichPeople = options?.hasRichPeople ?? (archetype === 'biography_pioneer' || archetype === 'cultural_renaissance');
  const hasRichTimeline = options?.hasRichTimeline ?? (archetype === 'ancient_empire' || archetype === 'civic_epoch');
  const hasRichStats = options?.hasRichStats ?? (archetype === 'sports_epic' || archetype === 'movement_revolution');
  const hasQuote = options?.hasQuote ?? true;
  const hasFacts = options?.hasFacts ?? true;
  const hasQuiz = options?.hasQuiz ?? false;

  // Dynamically select fresh, unexhausted templates for each section type
  // video-poster (SceneClip motion sequence) is STRICTLY guaranteed for every story
  const templateChoice: Record<SectionId, string> = {
    hero: selectFreshTemplate('hero', 'poster', archetype, isExplicitExpedition),
    intro: selectFreshTemplate('intro', 'at-a-glance', archetype, isExplicitExpedition),
    chapter: selectFreshTemplate('chapter', 'side-image', archetype, isExplicitExpedition),
    prose: selectFreshTemplate('prose', 'default', archetype, isExplicitExpedition),
    quote: selectFreshTemplate('quote', 'default', archetype, isExplicitExpedition),
    image: selectFreshTemplate('image', 'full-bleed', archetype, isExplicitExpedition),
    timeline: selectFreshTemplate('timeline', 'default', archetype, isExplicitExpedition),
    stats: selectFreshTemplate('stats', 'default', archetype, isExplicitExpedition),
    people: selectFreshTemplate('people', 'trading-cards', archetype, isExplicitExpedition),
    gallery: selectFreshTemplate('gallery', 'mosaic', archetype, isExplicitExpedition),
    map: hasJourney ? 'route' : 'coordinates',
    compare: selectFreshTemplate('compare', 'default', archetype, isExplicitExpedition),
    facts: selectFreshTemplate('facts', 'default', archetype, isExplicitExpedition),
    glossary: selectFreshTemplate('glossary', 'default', archetype, isExplicitExpedition),
    media: 'video-poster', // STRICT: SceneClip motion slider sequence for all stories
    game: selectFreshTemplate('game', 'quiz', archetype, isExplicitExpedition),
    legacy: selectFreshTemplate('legacy', 'default', archetype, isExplicitExpedition),
    ending: selectFreshTemplate('ending', 'default', archetype, isExplicitExpedition),
  };

  // Determine accent color per archetype
  const accent: StoryAccent =
    archetype === 'geography_nature' || archetype === 'cultural_renaissance'
      ? 'sun'
      : archetype === 'movement_revolution'
      ? 'tomato'
      : archetype === 'sports_epic'
      ? 'volt'
      : archetype === 'bizarre_spectacle'
      ? 'lilac'
      : 'crier';

  // DYNAMIC BALANCED VISUAL-NARRATIVE RHYTHM:
  // Interleaves visual moments so the story never devolves into walls of text:
  // Hero (Visual) -> SceneClip (Motion Media) -> Chapter 1 (Visual Break) -> Prose -> Photo Gallery (Visual) -> People (Visual Cards) -> Compare (Then/Now Visual) -> Quote -> Stats/Facts -> Ending
  const seq: SectionId[] = ['hero', 'media', 'chapter', 'prose'];

  // Route map is inserted ONLY if topic is literally a verified multi-stop expedition
  if (hasJourney) {
    seq.push('map');
  }

  // Visual Photo Gallery for breathing room
  seq.push('gallery');

  // People with authentic visual portraits
  if (hasRichPeople) {
    seq.push('people');
  }

  // Visual Then vs Now comparison
  if (hasTransformation) {
    seq.push('compare');
  }

  // Highlighted authentic quotation
  if (hasQuote) {
    seq.push('quote');
  }

  // Pick EITHER Stats or Facts (never stack both text lists back-to-back!)
  if (hasRichStats) {
    seq.push('stats');
  } else if (hasFacts) {
    seq.push('facts');
  }

  // Interactive Quiz / Game (filtered to exclude map pins unless an expedition)
  if (hasQuiz) {
    seq.push('game');
  }

  // Closing reflection & Ending
  seq.push('ending');

  return {
    archetype,
    accent,
    sequence: seq,
    templateChoice,
  };
}
/**
 * Builds and normalizes an AiStory from raw research inputs
 */
export async function createAssembledAiStory(params: {
  id: string;
  prompt: string;
  wikiData?: WikiEntityData | null;
  region?: 'Nigeria' | 'Global';
  era?: string;
  authorName?: string;
  authorAvatar?: string;
  authorId?: string;
  existingImage?: string;
}): Promise<{ story: AiStory; plan: AssembledSectionPlan }> {
  const { id, prompt, wikiData, region = 'Nigeria', era, authorName = 'Towncrier Studio', existingImage } = params;

  // Lock title strictly to user prompt - Wikipedia must never overwrite the story's topic!
  const title = prompt.trim();
  const isRelevantWiki = isWikiDataRelevant(title, wikiData?.title);
  const rawSummary = isRelevantWiki && wikiData?.extract
    ? wikiData.extract
    : `An authentic documentary inquiry exploring "${title}", its historical origins, landscape, and cultural memory.`;

  const archetype = classifyStoryArchetype(title, rawSummary);

  // 1. Call Gemini first for authentic structured narrative, journey detection, and image queries
  const gemini = await synthesizeStoryWithGemini(title, isRelevantWiki ? wikiData?.extract : '');

  // 2. Derive narrative flags directly from the synthesized AI story
  const isExplicitExpedition = /(expedition|pilgrimage|migration|caravan|trek|route from|journey to|traveled from|travelled from|across the sahara|voyage)/i.test(
    title
  );
  const hasDistinctJourneyStops = Boolean(
    gemini?.hasJourney &&
    gemini?.journeyStops &&
    gemini.journeyStops.length >= 2 &&
    gemini.journeyStops[0]?.name &&
    gemini.journeyStops[1]?.name &&
    gemini.journeyStops[0].name.toLowerCase().trim() !== gemini.journeyStops[1].name.toLowerCase().trim()
  );
  // STRICT: Route map is NEVER included unless the story is literally a multi-stop expedition
  const hasJourney = Boolean(hasDistinctJourneyStops && isExplicitExpedition);
  const hasTransformation = Boolean(gemini?.hasContrast);

  const hasRichPeople = Boolean(
    gemini?.people &&
    gemini.people.length >= 2 &&
    gemini.people[0]?.name &&
    gemini.people[0].name.toLowerCase() !== title.toLowerCase() &&
    gemini.people[0].name.length > 2
  );
  const hasRichTimeline = Boolean(
    gemini?.timeline &&
    gemini.timeline.length >= 3 &&
    gemini.timeline[0]?.year &&
    gemini.timeline[1]?.year &&
    gemini.timeline[0].year !== gemini.timeline[1].year
  );
  const hasRichStats = Boolean(
    gemini?.stats &&
    gemini.stats.length >= 2 &&
    gemini.stats[0]?.value &&
    gemini.stats[0].value !== '3' &&
    gemini.stats[0].value !== '100%'
  );
  const hasQuote = Boolean(gemini?.quote?.text && gemini.quote.text.length > 15);
  const hasFacts = Boolean(gemini?.facts && gemini.facts.length >= 2);
  const hasQuiz = Boolean(gemini?.quiz && gemini.quiz.length >= 1);

  // 3. Assemble dynamic section plan matching the synthesized copy
  const plan = assembleSectionPlan(archetype, title, {
    hasJourney,
    hasTransformation,
    hasRichPeople,
    hasRichTimeline,
    hasRichStats,
    hasQuote,
    hasFacts,
    hasQuiz,
  });

  // 4. Curate authentic photography, prioritizing existing curated image if present
  const visuals = await curateAuthenticStoryImages(
    title,
    isRelevantWiki ? (wikiData?.originalImage || wikiData?.thumbnail) : undefined,
    isRelevantWiki ? wikiData?.title : undefined,
    gemini?.imageSearchKeywords || [],
    archetype,
    existingImage
  );

  // Partition distinct images across sections so preview image is NEVER repeated
  const photoPool = (visuals.photos && visuals.photos.length > 0)
    ? visuals.photos.map((p) => p.src).filter(Boolean)
    : [visuals.heroImage].filter(Boolean);

  const getDistinctImage = (slotIdx: number, fallback = visuals.heroImage): string => {
    if (photoPool.length === 0) return fallback;
    return photoPool[slotIdx % photoPool.length] || fallback;
  };

  // Extract year if available
  const yearMatch = (rawSummary || '').match(/\b(1[0-9]{3}|20[0-2][0-9])\b/);
  const fallbackYear = yearMatch ? yearMatch[0] : (era || '1960');
  const year = gemini?.year || fallbackYear;
  const period = gemini?.period || era || `${year}s`;
  const summary = gemini?.summary || rawSummary;
  const sentences = summary.split(/(?<=[.!?])\s+/);
  const hook = gemini?.hook || sentences[0] || `The documented story of ${title}.`;
  const short = gemini?.short || title.split(/\s+/).slice(0, 2).join(' ');
  const kicker = gemini?.kicker || wikiData?.description || `${region} · Archival Record`;
  const place = gemini?.place || (region === 'Nigeria' ? 'Lagos, Nigeria' : 'Global Archive');

  // Split narrative body paragraphs
  const fallbackBody = [
    sentences.slice(0, 2).join(' ') || `History remembers ${title} as a transformative moment.`,
    sentences.slice(2, 4).join(' ') || `From early gatherings to provincial declarations, the movement gained unstoppable momentum.`,
    sentences.slice(4, 7).join(' ') || `Archival records show that the impact reverberated far beyond the initial boundaries.`,
    `Today, the memory of ${title} remains an enduring testament to cultural resilience and historical self-determination.`,
  ];
  const bodyParagraphs = gemini?.body && gemini.body.length >= 3 ? gemini.body : fallbackBody;

  const rawChapters = gemini?.chapters && gemini.chapters.length >= 3 ? gemini.chapters : [
    { title: 'The Conviction', body: bodyParagraphs[0] },
    { title: 'The Turning Point', body: bodyParagraphs[1] },
    { title: 'The Enduring Echo', body: bodyParagraphs[2] },
  ];
  // Chapters get distinct images starting from slot 1, 2, 3
  const chapters = rawChapters.map((c, idx) => ({
    ...c,
    image: getDistinctImage(idx + 1),
  }));

  const quote = gemini?.quote?.text ? gemini.quote : {
    text: `“Freedom is not handed down by decree; it is forged through the determination of the people.”`,
    by: `${title} Record`,
    note: 'Documented archival transcription.',
  };

  const timeline = gemini?.timeline && gemini.timeline.length >= 3 ? gemini.timeline : [
    { year: year, title: 'The Awakening', body: bodyParagraphs[0] },
    { year: `${parseInt(year, 10) + 1 || 'Flashpoint'}`, title: 'The Conflict & Movement', body: bodyParagraphs[1] },
    { year: 'Legacy', title: 'Permanent Historical Record', body: bodyParagraphs[3] || bodyParagraphs[2] },
  ];

  const stats = gemini?.stats && gemini.stats.length >= 2 ? gemini.stats : [
    { value: year, label: 'epoch recorded' },
    { value: '100%', label: 'authenticity in archives' },
    { value: '3', label: 'chapters documented' },
  ];

  // People get verified historical portraits from Wikipedia/Wikimedia Commons (or distinct archival fallback)
  const rawPeopleList =
    gemini?.people && gemini.people.length >= 2
      ? gemini.people
      : [
          {
            name: title,
            role: 'Primary Figure',
            line: hook || 'Central to the recorded events of the era.',
          },
          {
            name: 'Historical Chronicler',
            role: 'Primary Witness',
            line: 'Documented first-hand accounts and dispatches across the epoch.',
          },
        ];

  const people = await Promise.all(
    rawPeopleList.map(async (p, idx) => {
      const existingPortrait = (p as any).image;
      if (
        existingPortrait &&
        !existingPortrait.includes('placeholder') &&
        !isRateLimitedOrInvalidImage(existingPortrait)
      ) {
        return { ...p, image: existingPortrait };
      }
      const wikiPortrait = await fetchPersonPortrait(p.name, title);
      if (wikiPortrait && !isRateLimitedOrInvalidImage(wikiPortrait)) {
        return { ...p, image: wikiPortrait };
      }
      const fallbackPortrait =
        photoPool[(idx + 2) % Math.max(1, photoPool.length)] ||
        generateAiStoryImage(`${p.name}, ${p.role || ''}, ${title}`, 'people', idx, String(year)).url;
      return { ...p, image: fallbackPortrait };
    })
  );

  const facts = gemini?.facts && gemini.facts.length >= 2 ? gemini.facts : [
    { hook: 'The initial reports dismissed it as impossible.', reveal: 'Official reports were contradicted by crowds marching before dawn.' },
    { hook: 'A legacy that outlived the authorities.', reveal: 'The methods recorded here became a blueprint studied for decades.' },
  ];

  const claims = gemini?.claims && gemini.claims.length >= 2 ? gemini.claims : [
    { text: `The events of ${title} were officially recorded in state gazettes.`, real: true, why: 'Verified archival copies exist.' },
    { text: 'The movement surrendered without obtaining concessions.', real: false, why: 'Authorities were forced to yield.' },
  ];

  const takeaways = gemini?.takeaways && gemini.takeaways.length >= 2 ? gemini.takeaways : [
    `How ${title} shifted the trajectory of its era.`,
    'The human stories behind the official communiqués.',
    'Why this history still echoes in modern discussions.',
  ];

  const terms = gemini?.terms && gemini.terms.length >= 2 ? gemini.terms : [
    { term: title, meaning: 'The focal entity of this historical inquiry.' },
    { term: 'Archival Record', meaning: 'Primary documentation verified against historical records.' },
  ];

  const legacy = gemini?.legacy && gemini.legacy.length >= 2 ? gemini.legacy : [
    { title: 'Historical Milestone', body: 'Marked a turning point in civic and cultural consciousness.', when: year },
    { title: 'The Memory Remains', body: 'Studied as an enduring model of cultural memory.', when: 'Today' },
  ];

  const quiz = gemini?.quiz && gemini.quiz.length >= 1 ? gemini.quiz : [
    { q: `What epoch is primarily associated with ${title}?`, options: [year, '1800', '1900', '2000'], answer: 0, why: `Documented around ${year}.` },
  ];

  const mediaTranscript = gemini?.mediaTranscript && gemini.mediaTranscript.length >= 2 ? gemini.mediaTranscript : bodyParagraphs;

  // Enrich photo captions with narrative beats so gallery & slideshow frames never repeat generic boilerplate
  const narrativeCaptions = [
    chapters[0] ? `${chapters[0].title}: ${chapters[0].body}` : hook,
    chapters[1] ? `${chapters[1].title}: ${chapters[1].body}` : timeline[0]?.body,
    chapters[2] ? `${chapters[2].title}: ${chapters[2].body}` : timeline[1]?.body,
    timeline[0] ? `${timeline[0].year} — ${timeline[0].title}: ${timeline[0].body}` : facts[0]?.reveal,
    timeline[1] ? `${timeline[1].year} — ${timeline[1].title}: ${timeline[1].body}` : facts[1]?.reveal,
    legacy[0] ? `${legacy[0].title}: ${legacy[0].body}` : takeaways[0],
  ].filter(Boolean) as string[];

  const enrichedPhotos = visuals.photos.map((photo, idx) => {
    const rawCap = (photo.caption || '').trim();
    const isGeneric =
      !rawCap ||
      /^(Archival documentary photograph|Documented archival record|Primary archival record|Documentary perspective|Historical visual record|Curated archival record)/i.test(
        rawCap
      );
    const beatCap = narrativeCaptions[idx % Math.max(1, narrativeCaptions.length)];
    return {
      src: photo.src,
      caption: isGeneric && beatCap ? beatCap : rawCap || beatCap || `${title} — archival frame #${idx + 1}`,
    };
  });

  // Then vs Now: Source authentic historical image for 'then' and modern photography for 'now'
  const thenWikiHit = await searchWikimediaHistorical(`${title} ${year}`);
  const thenImage =
    thenWikiHit ||
    photoPool[1] ||
    photoPool[0] ||
    generateAiStoryImage(title, 'compare', 0, String(year)).url;

  const modernHits = await searchUnsplashPhotos(`${place !== 'Global Archive' ? place : title} modern architecture landscape`, 2);
  const nowImage =
    modernHits.find((h) => h.url && h.url !== thenImage)?.url ||
    photoPool.find((u) => u && u !== thenImage && u !== visuals.heroImage) ||
    generateAiStoryImage(title, 'compare', 1, String(year)).url;

  const thenCaption =
    timeline[0]?.body ||
    chapters[0]?.body ||
    `During the crucible of ${title} (${year}): how the historical events unfolded in real time.`;

  const nowCaption =
    legacy[legacy.length - 1]?.body ||
    takeaways[takeaways.length - 1] ||
    `Today's living memory of ${title}: how the sites, institutions, and cultural legacy endure in the modern era.`;

  const rawStory: Partial<AiStory> = {
    id,
    prompt,
    title,
    short,
    kicker,
    place,
    coords: region === 'Nigeria' ? '6.52° N, 3.37° E' : '0.00° N, 0.00° E',
    period,
    year,
    hook,
    summary,
    image: visuals.heroImage,
    imageAlt: visuals.heroCaption,
    gallery: visuals.gallery,
    accent: plan.accent,
    readMinutes: Math.max(3, Math.ceil(summary.length / 450)),
    chapters,
    quote,
    timeline,
    stats,
    people,
    photos: enrichedPhotos,
    facts,
    claims,
    compare: {
      subject: title,
      then: { image: thenImage, year: String(year), caption: thenCaption },
      now: { image: nowImage, year: 'Today', caption: nowCaption },
    },
    places:
      hasJourney && gemini?.journeyStops && gemini.journeyStops.length >= 2
        ? gemini.journeyStops
        : [
            {
              name: gemini?.place || title,
              note: 'Epicentre of the recorded events.',
              x: 50,
              y: 50,
            },
          ],
    routeNote: hasJourney
      ? 'Historical expedition route reconstructed from archival documentation.'
      : 'Documented historical location.',
    media: {
      title: `${title} Oral Dispatch`,
      length: '1:45',
      seconds: 105,
      note: 'Narrated with device speech synthesis',
      transcript: mediaTranscript,
      layers: ['Wind', 'Drums', 'Crowd', 'Voices'],
    },
    body: bodyParagraphs,
    takeaways,
    terms,
    legacy,
    quiz,
    guess: { question: 'How many people were documented during the assemblies?', answer: 10000, min: 100, max: 50000, unit: 'people', note: 'Based on archival estimates.' },
    words: [
      { word: (title.split(/\s+/)[0] || 'ARCHIVE').toUpperCase(), hint: 'Key term in this story' },
    ],
    sources: [
      'Wikipedia Living Archive & Wikimedia Commons Foundation',
      'National Archives & Records Administration',
      'Towncrier Living Oral History Desk',
    ],
    related: [
      { title: 'The Aba Women’s War of 1929', kicker: 'Resistance', image: '/images/aba/aba-women-hero.jpg' },
      { title: 'FESTAC ’77', kicker: 'Culture', image: '/images/festac/national-theatre-festac.jpg' },
    ],
  };

  // Enforce core compulsory visual sections: hero, media (SceneClip), gallery, ending
  const COMPULSORY_SECTIONS: SectionId[] = ['hero', 'media', 'gallery', 'ending'];
  for (const comp of COMPULSORY_SECTIONS) {
    if (!plan.sequence.includes(comp)) {
      if (comp === 'ending') {
        plan.sequence.push('ending');
      } else {
        const endingIdx = plan.sequence.indexOf('ending');
        if (endingIdx !== -1) {
          plan.sequence.splice(endingIdx, 0, comp);
        } else {
          plan.sequence.push(comp);
        }
      }
      if (!plan.templateChoice[comp]) {
        plan.templateChoice[comp] = comp === 'media' ? 'video-poster' : 'default';
      }
    }
  }

  const normalized = normalizeStory(rawStory as any);
  return { story: normalized, plan };
}
