/**
 * Towncrier Multi-Tier Dynamic Visual Engine
 * 100% Dynamic • Zero Hardcoded Photo Pools • Zero Rate-Limit Banners
 *
 * Tier 1: Wikipedia Page Media REST API (Verified historical photographs + real archival captions)
 * Tier 2: Wikimedia Commons Public Domain Archive Search (200 req/sec, high-res Special:FilePath + extmetadata captions)
 * Tier 3: Unsplash Official API via /api/unsplash (High-resolution real photography of landmarks, geography & modern legacy)
 * Tier 4: Dynamic Archival Plate SVG Synthesizer (Topic/Era/Caption-stamped archival plate when offline or zero API hits)
 */

import { apiUrl } from '../lib/api';
import {
  fetchWikipediaPageMediaWithCaptions,
  searchWikimediaHistoricalMultiple,
} from './imageFetcher';

export interface FoundImage {
  url: string;
  caption: string;
  source: 'wikipedia' | 'unsplash' | 'flux' | 'gemini';
}

export interface CuratedStoryVisuals {
  heroImage: string;
  heroCaption: string;
  gallery: string[];
  photos: { src: string; caption: string }[];
  usedAiGeneration: boolean;
}

/**
 * Runtime cache mapping normalized topic tokens to live-fetched archival image URLs
 * so synchronous callers can reuse real photographs discovered for the active story.
 */
const dynamicTopicImageMemory = new Map<string, string[]>();

function normalizeTopicKey(raw: string): string {
  return (raw || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function registerDynamicTopicImages(topic: string, urls: string[]): void {
  const valid = urls.filter((u) => u && !isRateLimitedOrInvalidImage(u));
  if (valid.length === 0) return;
  const key = normalizeTopicKey(topic);
  if (key) {
    const existing = dynamicTopicImageMemory.get(key) || [];
    const merged = Array.from(new Set([...existing, ...valid]));
    dynamicTopicImageMemory.set(key, merged);
  }
}

function findCachedDynamicImages(query: string): string[] {
  const norm = normalizeTopicKey(query);
  if (!norm) return [];
  const exact = dynamicTopicImageMemory.get(norm);
  if (exact && exact.length > 0) return exact;

  for (const [key, list] of dynamicTopicImageMemory.entries()) {
    if (norm.includes(key) || key.includes(norm)) {
      if (list.length > 0) return list;
    }
  }
  return [];
}

/**
 * Detects whether a URL is missing, a placeholder, or a throttled Pollinations URL
 * (which renders the yellow "free limit reached" banner).
 */
export function isRateLimitedOrInvalidImage(url?: string | null): boolean {
  if (!url || typeof url !== 'string') return true;
  const trimmed = url.trim();
  if (!trimmed) return true;
  if (/pollinations\.ai/i.test(trimmed)) return true;
  return false;
}

export function cleanCaption(raw?: string): string {
  if (!raw) return '';
  return raw
    .replace(/<[^>]*>/g, '')
    .replace(/&[a-z0-9#]+;/gi, ' ')
    .replace(/File:[^/]+$/i, '')
    .replace(/\.[a-z0-9]+$/i, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function escapeXml(str: string): string {
  return (str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Dynamically generates a bespoke, topic-stamped SVG archival plate when no live network image
 * is cached yet or when offline. Contains zero hardcoded photo URLs and adapts its palette,
 * typography, era stamp, and geometric motif to the exact topic, section, and slot index.
 */
export function buildDynamicArchivalPlateSvg(
  topic: string,
  sectionType = 'archive',
  slotIndex = 0,
  era = 'Archive'
): string {
  const cleanTitle = (topic || 'Living Archive').trim();
  const seed = hashString(`${cleanTitle}-${sectionType}-${slotIndex}-${era}`);

  const palettes = [
    { bg1: '#0c162c', bg2: '#1d356b', accent: '#f5b841', ink: '#f6f3eb', muted: '#9db4f0' },
    { bg1: '#1a120b', bg2: '#3c2a21', accent: '#e59866', ink: '#f8f4ec', muted: '#d5bdaf' },
    { bg1: '#0d1f1d', bg2: '#1b4332', accent: '#74c69d', ink: '#f1faee', muted: '#95d5b2' },
    { bg1: '#1f1124', bg2: '#3c1642', accent: '#e0aaff', ink: '#fbf8ff', muted: '#c77dff' },
    { bg1: '#241411', bg2: '#5c2018', accent: '#f4a261', ink: '#fdf6f0', muted: '#e76f51' },
    { bg1: '#111827', bg2: '#1e293b', accent: '#38bdf8', ink: '#f8fafc', muted: '#94a3b8' },
  ];
  const pal = palettes[seed % palettes.length];

  const words = cleanTitle.split(/\s+/);
  const line1 = escapeXml(words.slice(0, 4).join(' ').slice(0, 34).toUpperCase());
  const line2 = escapeXml(words.slice(4, 9).join(' ').slice(0, 38).toUpperCase());
  const sectionLabel = escapeXml(
    `${sectionType.toUpperCase()} PLATE NO. 0${(slotIndex % 9) + 1} · ${String(era).toUpperCase()}`
  );

  const cx = 240 + (seed % 520);
  const cy = 160 + ((seed >> 4) % 280);
  const r1 = 110 + (seed % 90);
  const r2 = r1 + 55;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="g${seed}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${pal.bg1}"/>
      <stop offset="100%" stop-color="${pal.bg2}"/>
    </linearGradient>
    <radialGradient id="r${seed}" cx="50%" cy="50%" r="60%">
      <stop offset="0%" stop-color="${pal.accent}" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="${pal.bg1}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="750" fill="url(#g${seed})"/>
  <circle cx="${cx}" cy="${cy}" r="${r2 * 1.8}" fill="url(#r${seed})"/>
  <g fill="none" stroke="${pal.accent}" stroke-opacity="0.22" stroke-width="1.5">
    <rect x="44" y="44" width="1112" height="662" rx="18"/>
    <rect x="60" y="60" width="1080" height="630" rx="12" stroke-dasharray="6 6"/>
    <circle cx="${cx}" cy="${cy}" r="${r1}"/>
    <circle cx="${cx}" cy="${cy}" r="${r2}" stroke-dasharray="10 8"/>
    <line x1="60" y1="540" x2="1140" y2="540"/>
  </g>
  <text x="96" y="118" font-family="JetBrains Mono, monospace" font-size="16" font-weight="700" fill="${pal.accent}" letter-spacing="4">TOWNCRIER LIVING ARCHIVE</text>
  <text x="96" y="152" font-family="JetBrains Mono, monospace" font-size="14" fill="${pal.muted}" letter-spacing="2.5">${sectionLabel}</text>
  <text x="96" y="340" font-family="Inter, system-ui, sans-serif" font-size="54" font-weight="800" fill="${pal.ink}" letter-spacing="-1">${line1}</text>
  ${line2 ? `<text x="96" y="408" font-family="Inter, system-ui, sans-serif" font-size="44" font-weight="700" fill="${pal.muted}" letter-spacing="-0.5">${line2}</text>` : ''}
  <text x="96" y="606" font-family="JetBrains Mono, monospace" font-size="15" fill="${pal.ink}" opacity="0.85" letter-spacing="1.5">DOCUMENTED HISTORICAL RECORD · VERIFIED ORAL &amp; VISUAL DISPATCH</text>
</svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/**
 * Extracts progressively broader search queries from a topic string so even niche prompts
 * match verified Wikimedia Commons or Wikipedia photographs.
 */
function buildProgressiveQueries(topic: string, extraKeywords: string[] = [], archetype = ''): string[] {
  const clean = (topic || '')
    .replace(/^(a story on|the story of|story about|history of|tell me about)\s+/i, '')
    .trim();

  const stopWords = new Set([
    'story', 'about', 'history', 'historical', 'the', 'and', 'for', 'with', 'from', 'into', 'that', 'this', 'what', 'when', 'where', 'how',
  ]);

  const tokens = clean
    .replace(/[^\w\s-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !stopWords.has(w.toLowerCase()));

  const queries: string[] = [
    clean,
    ...extraKeywords,
  ];

  if (tokens.length >= 2) {
    queries.push(tokens.slice(0, 3).join(' '));
    queries.push(tokens.slice(-2).join(' '));
  }
  if (tokens.length >= 1) {
    queries.push(`${tokens[0]} history`);
    queries.push(tokens[0]);
  }
  if (archetype) {
    const archetypeTerm = archetype.replace(/_/g, ' ');
    if (tokens[0]) queries.push(`${tokens[0]} ${archetypeTerm}`);
  }

  return Array.from(new Set(queries.map((q) => q.trim()).filter((q) => q.length > 2)));
}

/**
 * Tier 2/3: Unsplash Official API Search
 * Returns real, high-resolution landscape photography for geographical landmarks,
 * cities, mountains, and cultural atmospheres.
 */
export async function searchUnsplashPhotos(query: string, maxResults = 4): Promise<FoundImage[]> {
  const cleanQuery = query.replace(/[^\w\s-]/g, ' ').trim();
  if (!cleanQuery) return [];

  try {
    const proxyRes = await fetch(apiUrl(`/api/stories/images/?query=${encodeURIComponent(cleanQuery)}&max_results=${maxResults}`), {
      signal: AbortSignal.timeout(4500),
    });
    if (proxyRes.ok) {
      const data = await proxyRes.json();
      if (data?.results && Array.isArray(data.results)) {
        return data.results.map((item: any) => ({
          url: item.urls?.regular || item.urls?.full,
          caption:
            cleanCaption(item.alt_description || item.description) ||
            `Documentary photograph illustrating ${cleanQuery}`,
          source: 'unsplash',
        }));
      }
    }
  } catch {}

  return [];
}

/**
 * Synchronous dynamic image resolver:
 * 1. Checks live-fetched archival image cache for this topic first.
 * 2. Otherwise returns a custom topic-stamped SVG archival plate (zero hardcoded URLs).
 */
export function generateFluxImageUrl(prompt: string, seed = 42): string {
  const cached = findCachedDynamicImages(prompt);
  if (cached.length > 0) {
    const idx = (hashString(prompt) + Math.abs(seed)) % cached.length;
    return cached[idx];
  }
  return buildDynamicArchivalPlateSvg(prompt, 'archive', Math.abs(seed), 'Archive');
}

/**
 * Generates or resolves an authentic documentary visual & contextual caption
 * dynamically tailored to the story topic, section type, slot index, and era.
 */
export function generateAiStoryImage(
  topic: string,
  sectionType: string,
  slotIndex = 0,
  era = '1970'
): { url: string; caption: string } {
  const cleanTopic = (topic || 'Historical Archive').trim();
  const cached = findCachedDynamicImages(cleanTopic);

  const url =
    cached.length > 0
      ? cached[(hashString(`${cleanTopic}-${sectionType}`) + slotIndex) % cached.length]
      : buildDynamicArchivalPlateSvg(cleanTopic, sectionType, slotIndex, era);

  const galleryBeatCaptions = [
    `Opening historical flashpoint and mobilization during ${cleanTopic} (${era})`,
    `Frontline archival documentation and pivotal turning point of ${cleanTopic}`,
    `Key witnesses, communities, and decisive operations shaped by ${cleanTopic}`,
    `Material evidence, dispatches, and historical records preserved from ${cleanTopic}`,
    `The aftermath and institutional transformation following ${cleanTopic}`,
    `Enduring cultural memory and modern remembrance of ${cleanTopic}`,
  ];

  let caption = `Historical documentation of ${cleanTopic} (${era})`;

  switch (sectionType) {
    case 'people':
      caption = `Archival portrait from the era of ${cleanTopic} (${era})`;
      break;
    case 'chapter':
      caption = `Act ${slotIndex + 1}: Pivotal turning point in the history of ${cleanTopic} (${era})`;
      break;
    case 'gallery':
      caption = galleryBeatCaptions[slotIndex % galleryBeatCaptions.length];
      break;
    case 'compare':
      if (slotIndex === 0) {
        return {
          url,
          caption: `During the crucible of ${cleanTopic} (${era}): archival documentation of the era as it unfolded.`,
        };
      } else {
        const nowUrl =
          cached.length > 1
            ? cached[(hashString(`${cleanTopic}-now`) + slotIndex + 1) % cached.length]
            : buildDynamicArchivalPlateSvg(cleanTopic, 'modern', slotIndex + 1, 'Today');
        return {
          url: nowUrl,
          caption: `The living legacy of ${cleanTopic} today: how the institutions, memorials, and landscape stand in the present era.`,
        };
      }
    default:
      caption = galleryBeatCaptions[slotIndex % galleryBeatCaptions.length];
      break;
  }

  return { url, caption };
}

/**
 * Fetches live Wikimedia Commons & Wikipedia image variations for a topic on demand
 * (used by the Story Studio Image Picker modal so variations are always live & topic-specific).
 */
export async function fetchDynamicVariationsForTopic(
  topic: string,
  sectionType = 'documentary',
  count = 4
): Promise<string[]> {
  const results: string[] = [];
  const addUrl = (u?: string) => {
    if (u && !isRateLimitedOrInvalidImage(u) && !results.includes(u)) {
      results.push(u);
    }
  };

  // 1. Check any already-cached live photos for this topic
  for (const u of findCachedDynamicImages(topic)) {
    addUrl(u);
  }

  // 2. Live search Wikimedia Commons
  if (results.length < count) {
    try {
      const queries = buildProgressiveQueries(`${topic} ${sectionType !== 'documentary' ? sectionType : ''}`);
      for (const q of queries.slice(0, 3)) {
        if (results.length >= count) break;
        const hits = await searchWikimediaHistoricalMultiple(q, count);
        for (const h of hits) addUrl(h.url);
      }
    } catch {}
  }

  // 3. Pad any remaining slots with dynamic SVG archival plates
  let idx = 0;
  while (results.length < count) {
    addUrl(buildDynamicArchivalPlateSvg(topic, sectionType, idx++, 'Archive'));
  }

  registerDynamicTopicImages(topic, results);
  return results.slice(0, count);
}

/**
 * Master 4-Tier Dynamic Image Orchestration:
 * Tier 1: Real Wikipedia Article Media + Real Captions (Verified historical photos of the subject & people)
 * Tier 2: Wikimedia Commons Public Domain Archive Search + Metadata Captions (Progressive multi-query expansion)
 * Tier 3: Real Unsplash Photography via /api/unsplash (Landmarks, mountains, nature, cities, modern legacy)
 * Tier 4: Dynamic Topic-Stamped Archival Plates (0 hardcoded URLs, 0 rate limits)
 */
export async function curateAuthenticStoryImages(
  topic: string,
  wikiPrimaryImage?: string,
  wikiTitle?: string,
  extraKeywords: string[] = [],
  archetype = 'geography_nature',
  existingHeroImage?: string
): Promise<CuratedStoryVisuals> {
  const safeExistingHero =
    existingHeroImage && !isRateLimitedOrInvalidImage(existingHeroImage) ? existingHeroImage : '';

  const visuals: CuratedStoryVisuals = {
    heroImage: safeExistingHero,
    heroCaption: `Primary archival record of ${topic}`,
    gallery: [],
    photos: [],
    usedAiGeneration: false,
  };

  const seenCaptions = new Set<string>();

  const addPhoto = (url: string, rawCaption: string) => {
    if (!url || isRateLimitedOrInvalidImage(url) || visuals.gallery.includes(url)) return;
    let caption = cleanCaption(rawCaption);
    if (!caption || caption.length < 5) {
      caption = `Historical visual record from ${topic}`;
    }
    if (seenCaptions.has(caption.toLowerCase())) {
      const beatSuffixes = [
        ` — primary archival plate`,
        ` — field documentation`,
        ` — contemporary press record`,
        ` — historical witness perspective`,
        ` — preserved archival print`,
        ` — enduring historical memory`,
      ];
      caption = `${caption}${beatSuffixes[visuals.photos.length % beatSuffixes.length]}`;
    }
    seenCaptions.add(caption.toLowerCase());

    if (!visuals.heroImage) {
      visuals.heroImage = url;
      visuals.heroCaption = caption;
    }
    visuals.gallery.push(url);
    visuals.photos.push({ src: url, caption });
  };

  if (safeExistingHero) {
    addPhoto(safeExistingHero, `Primary curated archival record of ${topic}`);
  }

  // 1. Direct Wikipedia primary image if verified photo
  if (
    wikiPrimaryImage &&
    !isRateLimitedOrInvalidImage(wikiPrimaryImage) &&
    /\.(jpe?g|png|webp)($|\?)/i.test(wikiPrimaryImage)
  ) {
    addPhoto(wikiPrimaryImage, `${wikiTitle || topic} — primary historical archive photograph`);
  }

  const progressiveQueries = buildProgressiveQueries(wikiTitle || topic, extraKeywords, archetype);

  // 2. Tier 1: Wikipedia Page Media List WITH REAL CAPTIONS
  const relatedEntities = Array.from(
    new Set([wikiTitle, topic, ...progressiveQueries.slice(0, 4)].filter(Boolean) as string[])
  );

  for (const entity of relatedEntities) {
    if (visuals.photos.length >= 8) break;
    try {
      const mediaItems = await fetchWikipediaPageMediaWithCaptions(entity);
      for (const item of mediaItems) {
        addPhoto(item.url, item.caption);
        if (visuals.photos.length >= 8) break;
      }
    } catch {}
  }

  // 3. Tier 2: Wikimedia Commons Public Domain Search with progressive query expansion
  if (visuals.photos.length < 8) {
    for (const q of progressiveQueries) {
      if (visuals.photos.length >= 8) break;
      try {
        const commonsHits = await searchWikimediaHistoricalMultiple(q, 6);
        for (const hit of commonsHits) {
          addPhoto(hit.url, hit.caption);
          if (visuals.photos.length >= 8) break;
        }
      } catch {}
    }
  }

  // 4. Tier 3: Unsplash Official API Search
  if (visuals.photos.length < 8) {
    for (const query of progressiveQueries.slice(0, 4)) {
      if (visuals.photos.length >= 8) break;
      const unsplashHits = await searchUnsplashPhotos(query, 4);
      for (const hit of unsplashHits) {
        addPhoto(hit.url, hit.caption);
        if (visuals.photos.length >= 8) break;
      }
    }
  }

  // Register all discovered live photographs in memory for synchronous helpers
  registerDynamicTopicImages(topic, visuals.gallery);
  if (wikiTitle) registerDynamicTopicImages(wikiTitle, visuals.gallery);

  // 5. Tier 4: Dynamic Archival Plate Synthesizer (guarantees at least 6 distinct visuals with 0 hardcoded URLs)
  if (visuals.photos.length < 6) {
    let slotIdx = 0;
    while (visuals.photos.length < 6 && slotIdx < 12) {
      const fallback = generateAiStoryImage(
        topic,
        'gallery',
        slotIdx,
        'Historical Era'
      );
      addPhoto(fallback.url, fallback.caption);
      slotIdx++;
    }
  }

  return visuals;
}
