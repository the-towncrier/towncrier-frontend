import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Eye,
  Globe,
  Plus,
  Save,
  Trash2,
  Video,
  Image as ImageIcon,
  CheckCircle2,
  Sparkles,
  Send,
  Layers,
  Edit3,
  X,
  RotateCw,
  History,
  Check,
  Mail,
  Music,
} from 'lucide-react';
import { AiStory, AiStoryPerson, AiStoryPhoto, SectionId, TemplateEntry } from '../../types/aiStory';
import { AssembledSectionPlan, createAssembledAiStory, assembleSectionPlan, classifyStoryArchetype } from '../../services/sectionAssembler';
import { generateAiStoryImage, isRateLimitedOrInvalidImage, fetchDynamicVariationsForTopic } from '../../services/imageSearchService';
import { normalizeStory } from '../../utils/normalizeStory';
import { AnimatedSectionWrapper } from './AnimatedSectionWrapper';
import { templateSections } from '../templates';
import { Story } from '../../types/story';
import { sendStoryPublishedEmail, sendStoryLaunchNewsletterToSubscribers } from '../../lib/email';
import { getSubscribers } from '../../lib/data';
import { TowncrierMark } from '../brand/TowncrierLogo';
import { SoundToggle } from '../brand/SoundToggle';
import { useSound } from '../../contexts/SoundContext';
import { ALL_SOUNDSCAPES, SoundscapeId } from '../../utils/soundscapes';

/**
 * Resolves or generates an authentic, topic-specific documentary image for the story being worked on.
 * Uses the story's own photo pool first; if more slots are needed, dynamically generates
 * photorealistic FLUX.1 documentary photographs specifically matching the topic, era, and section context!
 */
function getStorySpecificImage(
  current: AiStory,
  sectionType: string,
  slotIndex = 0,
  used: Set<string>
): string {
  // 1. Check existing unassigned images in the story's own photo pool
  const storyPool = [
    ...(current.photos || []).map((p) => p.src),
    ...(current.gallery || []),
  ].filter((src) => src && !isRateLimitedOrInvalidImage(src) && !used.has(src));

  if (storyPool.length > 0) {
    const selected = storyPool[0];
    used.add(selected);
    return selected;
  }

  // 2. Dynamically generate an authentic AI documentary image specifically tailored to this story topic and section!
  const topic = current.title || current.prompt || 'Historical Archive';
  const year = current.year || '1970';
  const generated = generateAiStoryImage(topic, sectionType, slotIndex, year);
  used.add(generated.url);
  return generated.url;
}

function synthesizeSectionData(sectionId: SectionId, current: AiStory): AiStory {
  const updated = { ...current };
  const topic = current.title || 'Historical Archive';
  const year = current.year || '1960';

  const usedImages = new Set<string>();
  if (updated.image) usedImages.add(updated.image);
  (updated.photos || []).forEach((p) => p.src && usedImages.add(p.src));
  (updated.gallery || []).forEach((g) => g && usedImages.add(g));

  switch (sectionId) {
    case 'chapter': {
      const existingChapters = Array.isArray(updated.chapters) ? [...updated.chapters] : [];
      const chapterNum = existingChapters.length + 1;
      const chapterImg = getStorySpecificImage(current, 'chapter', existingChapters.length, usedImages);
      existingChapters.push({
        title: `Act 0${chapterNum}: The Legacy of ${topic}`,
        body: `Archival chronicles document how the pivotal turning point of ${topic} reshaped the landscape. Eye-witness accounts and historical literature testify to the profound momentum that followed.`,
        image: chapterImg,
      });
      updated.chapters = existingChapters;
      if (!updated.photos) updated.photos = [];
      updated.photos.push({ src: chapterImg, caption: `${topic} Chapter ${chapterNum} Archival Record` });
      break;
    }
    case 'image': {
      const distinctImg = getStorySpecificImage(current, 'image', 0, usedImages);
      if (!updated.photos) updated.photos = [];
      updated.photos.push({
        src: distinctImg,
        caption: `Archival plate: ${topic}, circa ${year}.`,
      });
      break;
    }
    case 'prose':
      if (!updated.body || updated.body.length < 2) {
        updated.body = [
          updated.hook || `The documented story of ${topic}.`,
          updated.summary || `Historical records reveal the enduring impact of ${topic}.`,
          `As historical analysis shows, the ripple effects of ${topic} transformed social, cultural, and political institutions across the era.`,
        ];
      }
      break;
    case 'intro':
      if (!updated.takeaways || updated.takeaways.length === 0) {
        updated.takeaways = [
          updated.hook || `The core genesis of ${topic}.`,
          `Preserved documentation from the ${year}s.`,
          'Indelible heritage studied across generations.',
        ];
      }
      break;
    case 'quote':
      if (!updated.quote || !updated.quote.text) {
        updated.quote = {
          text: `“A people without the knowledge of their past history, origin and culture is like a tree without roots.”`,
          by: `${topic} Record`,
          note: `Documented archival transcription, ${year}.`,
        };
      }
      break;
    case 'stats':
      if (!updated.stats || updated.stats.length === 0) {
        updated.stats = [
          { value: year, label: 'epoch recorded' },
          { value: '100%', label: 'historical fidelity' },
          { value: '3', label: 'chapters documented' },
        ];
      }
      break;
    case 'facts':
      if (!updated.facts || updated.facts.length === 0) {
        updated.facts = [
          {
            hook: `The original documents of ${topic} shocked observers.`,
            reveal: 'Public gatherings exceeded all official intelligence estimates before dawn.',
          },
          {
            hook: 'A lasting precedent.',
            reveal: 'The civic methods established here became a blueprint studied across West Africa.',
          },
        ];
      }
      break;
    case 'compare': {
      const thenImg = updated.image || getStorySpecificImage(current, 'compare', 0, usedImages);
      usedImages.add(thenImg);
      const distinctPhoto = getStorySpecificImage(current, 'compare', 1, usedImages);

      if (!updated.compare) {
        updated.compare = {
          subject: topic,
          then: { image: thenImg, year: year, caption: 'Historical perspective' },
          now: {
            image: distinctPhoto,
            year: 'Today',
            caption: 'Modern legacy and living memory',
          },
        };
      } else if (updated.compare.then.image === updated.compare.now.image) {
        updated.compare.now.image = distinctPhoto;
      }
      break;
    }
    case 'game':
      if (!updated.quiz || updated.quiz.length === 0) {
        updated.quiz = [
          {
            q: `What epoch is primarily associated with ${topic}?`,
            options: [year, '1890', '1945', '2010'],
            answer: 0,
            why: `Documented around ${year} in historical records.`,
          },
        ];
      }
      break;
    case 'media':
      if (!updated.media || !updated.media.title) {
        updated.media = {
          title: `${topic} Oral Dispatch`,
          length: '1:45',
          seconds: 105,
          note: 'Narrated with device speech synthesis',
          transcript: updated.body,
          layers: ['Wind', 'Drums', 'Crowd', 'Voices'],
        };
      }
      break;
    case 'timeline':
      if (!updated.timeline || updated.timeline.length === 0) {
        updated.timeline = [
          { year: year, title: 'The Awakening', body: `Early events surrounding ${topic} begin taking shape.` },
          { year: `${parseInt(year, 10) + 1 || 'Flashpoint'}`, title: 'The Flashpoint', body: 'The moment that defined public consciousness.' },
          { year: 'Legacy', title: 'Permanent Record', body: 'Historical documentation preserved for future generations.' },
        ];
      }
      break;
    case 'people':
      if (!updated.people || updated.people.length === 0) {
        const p1Img = updated.image || getStorySpecificImage(current, 'people', 0, usedImages);
        const p2Img = getStorySpecificImage(current, 'people', 1, usedImages);
        updated.people = [
          { name: topic, role: 'Primary Figure', line: 'Central to the recorded events of the era.', image: p1Img },
          { name: 'Community Witness', role: 'Archival Chronicler', line: 'Documented oral accounts across generations.', image: p2Img },
        ];
      }
      break;
    case 'gallery': {
      const defaultCaptions = [
        'Archival documentation',
        'Key milestone',
        'Historic assembly',
        'Enduring legacy',
      ];

      const safePhotos: AiStoryPhoto[] = [];
      for (let i = 0; i < 4; i++) {
        const photoImg = getStorySpecificImage(current, 'gallery', i, usedImages);
        safePhotos.push({ src: photoImg, caption: `${topic} ${defaultCaptions[i] || 'Photograph'}` });
      }
      updated.photos = safePhotos;
      updated.gallery = safePhotos.map((p) => p.src);
      break;
    }
    case 'glossary':
      if (!updated.terms || updated.terms.length === 0) {
        updated.terms = [
          { term: 'Living Archive', meaning: 'Oral records and documentary artifacts passed across generations.' },
          { term: 'Historical Epoch', meaning: 'A distinctive period in history marked by notable events or particular characteristics.' },
        ];
      }
      break;
    case 'legacy':
      if (!updated.legacy || updated.legacy.length === 0) {
        updated.legacy = [
          { title: 'The Ripple Effect', body: `The events of ${topic} set into motion enduring historical and cultural shifts.` },
          { title: 'Enduring Impact', body: updated.summary || 'Preserved in archives, memory, and heritage.' },
        ];
      }
      break;
    default:
      break;
  }
  return updated;
}

function ensureDistinctMultiImages(sectionId: SectionId, current: AiStory): AiStory {
  const updated = { ...current };
  const used = new Set<string>();
  if (updated.image) used.add(updated.image);

  if (sectionId === 'gallery') {
    const defaultCaptions = [
      'Archival documentation',
      'Key milestone',
      'Historic assembly',
      'Enduring legacy',
      'Cultural heritage',
      'Documentary detail',
    ];

    const currentPhotos = (updated.photos && updated.photos.length > 0) ? updated.photos : [];
    const targetCount = Math.max(6, currentPhotos.length);
    const newPhotos: AiStoryPhoto[] = [];

    for (let i = 0; i < targetCount; i++) {
      const existing = currentPhotos[i];
      let src = existing?.src;
      if (!src || used.has(src)) {
        src = getStorySpecificImage(current, 'gallery', i, used);
      } else {
        used.add(src);
      }
      newPhotos.push({
        src,
        caption: existing?.caption || defaultCaptions[i % defaultCaptions.length],
      });
    }

    updated.photos = newPhotos;
    updated.gallery = newPhotos.map((p) => p.src);
  } else if (sectionId === 'compare') {
    const thenImg = updated.compare?.then?.image || updated.image || getStorySpecificImage(current, 'compare', 0, used);
    used.add(thenImg);
    let nowImg = updated.compare?.now?.image;
    if (!nowImg || used.has(nowImg) || nowImg === thenImg) {
      nowImg = getStorySpecificImage(current, 'compare', 1, used);
    } else {
      used.add(nowImg);
    }
    updated.compare = {
      subject: updated.compare?.subject || updated.title || 'Historical Subject',
      then: { image: thenImg, year: updated.compare?.then?.year || updated.year || '1960', caption: 'Archival perspective' },
      now: { image: nowImg, year: updated.compare?.now?.year || 'Today', caption: 'Modern legacy' },
    };
  } else if (sectionId === 'people' && updated.people) {
    updated.people = updated.people.map((p, idx) => {
      let img = p.image;
      if (!img || used.has(img)) {
        img = getStorySpecificImage(current, 'people', idx, used);
      } else {
        used.add(img);
      }
      return { ...p, image: img };
    });
  } else if (sectionId === 'chapter' && updated.chapters) {
    updated.chapters = updated.chapters.map((c, idx) => {
      let img = c.image;
      if (!img || used.has(img)) {
        img = getStorySpecificImage(current, 'chapter', idx, used);
      } else {
        used.add(img);
      }
      return { ...c, image: img };
    });
  }

  return updated;
}

interface TemplateStoryEditorProps {
  story: Story;
  initialAiStory: AiStory;
  initialPlan: AssembledSectionPlan;
  requesterEmail?: string;
  requesterName?: string;
  requestId?: string;
  onSave: (updatedStory: Story) => void;
  onPublish: (publishedStory: Story) => void | Promise<void>;
  onClose: () => void;
}

export interface StoryVersion {
  versionNumber: number;
  timestamp: string;
  label: string;
  aiStory: AiStory;
  plan: AssembledSectionPlan;
}

interface LoadedTemplateMap {
  [sectionId: string]: TemplateEntry[];
}

export function TemplateStoryEditor({
  story,
  initialAiStory,
  initialPlan,
  requesterEmail,
  requesterName,
  requestId,
  onSave,
  onPublish,
  onClose,
}: TemplateStoryEditorProps) {
  const navigate = useNavigate();

  const safeNormalizePlan = (rawPlan: any): AssembledSectionPlan => {
    const titleStr = story?.title || initialAiStory?.title || '';
    const summaryStr = (story as any)?.summary || initialAiStory?.summary || '';
    const archetype = rawPlan?.archetype || classifyStoryArchetype(titleStr, summaryStr);

    const isExplicitExpedition = /(expedition|pilgrimage|migration|caravan|trek|route from|journey to|traveled from|travelled from|across the sahara|voyage)/i.test(
      titleStr
    );
    const hasJourney = Boolean(
      isExplicitExpedition &&
      (story as any)?.places &&
      (story as any).places.length >= 2
    );

    // Strictly follow AI studio dynamic section logic
    const dynamicPlan = assembleSectionPlan(archetype, titleStr, {
      hasJourney,
      hasTransformation: Boolean((story as any)?.compare || (rawPlan as any)?.hasTransformation),
      hasRichPeople: Boolean((initialAiStory as any)?.people && (initialAiStory as any).people.length >= 2),
      hasRichTimeline: Boolean((initialAiStory as any)?.timeline && (initialAiStory as any).timeline.length >= 3),
      hasRichStats: Boolean((initialAiStory as any)?.stats && (initialAiStory as any).stats.length >= 2),
      hasQuote: Boolean((initialAiStory as any)?.quote?.text),
      hasFacts: Boolean((initialAiStory as any)?.facts && (initialAiStory as any).facts.length >= 2),
      hasQuiz: Boolean((initialAiStory as any)?.quiz && (initialAiStory as any).quiz.length >= 1),
    });

    const sequence = Array.isArray(rawPlan?.sequence) && rawPlan.sequence.length > 0
      ? rawPlan.sequence
      : dynamicPlan.sequence;

    const rawChoice = rawPlan?.templateChoice && typeof rawPlan.templateChoice === 'object'
      ? rawPlan.templateChoice
      : {};

    const templateChoice: Record<string, string> = {
      ...dynamicPlan.templateChoice,
      ...rawChoice,
      media: rawChoice.media && rawChoice.media !== 'waveform' ? rawChoice.media : 'video-poster',
    };

    if (!isExplicitExpedition && (templateChoice.game === 'place-match' || templateChoice.game === 'map-pin')) {
      templateChoice.game = 'quiz';
    }

    const filteredSequence = isExplicitExpedition ? sequence : sequence.filter((s: SectionId) => s !== 'map');

    return {
      archetype,
      accent: rawPlan?.accent || dynamicPlan.accent || 'crier',
      sequence: filteredSequence,
      templateChoice: templateChoice as any,
    };
  };

  const safeNormalizeAiStory = (raw: any): AiStory => {
    const yearStr = String(raw?.year || story?.year || '1960');
    const titleStr = raw?.title || story?.title || 'Historical Archive Story';
    const rawImgCandidate = !isRateLimitedOrInvalidImage(raw?.image)
      ? raw?.image
      : !isRateLimitedOrInvalidImage(story?.image)
      ? story?.image
      : '';
    const fallbackImg = rawImgCandidate || generateAiStoryImage(titleStr, 'hero', 0, yearStr).url;
    const hookStr = raw?.hook || story?.hook || `The documented story of ${titleStr}.`;
    const summaryStr = raw?.summary || story?.summary || `Archival records show the enduring impact of ${titleStr}.`;

    const rawPhotosList = Array.isArray(raw?.photos) && raw.photos.length > 0
      ? raw.photos.map((p: any, idx: number) => {
          if (typeof p === 'string') {
            const cleanSrc = !isRateLimitedOrInvalidImage(p) ? p : generateAiStoryImage(titleStr, 'gallery', idx, yearStr).url;
            return { src: cleanSrc, caption: '' };
          }
          if (p && typeof p === 'object' && p.src) {
            const cleanSrc = !isRateLimitedOrInvalidImage(p.src) ? p.src : generateAiStoryImage(titleStr, 'gallery', idx, yearStr).url;
            return { src: cleanSrc, caption: p.caption || '' };
          }
          return { src: fallbackImg, caption: '' };
        })
      : [];

    const rawGalleryList = Array.isArray(raw?.gallery) && raw.gallery.length > 0
      ? raw.gallery.filter((g: any) => typeof g === 'string' && g.trim() && !isRateLimitedOrInvalidImage(g))
      : [];

    const seedImages: string[] = [
      ...rawPhotosList.map((p: any) => p.src),
      ...rawGalleryList,
      fallbackImg,
    ].filter((u) => Boolean(u) && !isRateLimitedOrInvalidImage(u));

    const safePhotos: AiStoryPhoto[] = [];
    for (let i = 0; i < Math.max(6, rawPhotosList.length); i++) {
      const existing = rawPhotosList[i];
      const genFallback = generateAiStoryImage(titleStr, 'gallery', i, yearStr);
      const src =
        (existing?.src && !isRateLimitedOrInvalidImage(existing.src) ? existing.src : '') ||
        seedImages[i] ||
        genFallback.url;
      const caption = existing?.caption || genFallback.caption;
      safePhotos.push({ src, caption });
    }

    const safeGallery: string[] = Array.from(new Set(safePhotos.map((p) => p.src)));
    while (safeGallery.length < 4) {
      safeGallery.push(generateAiStoryImage(titleStr, 'gallery', safeGallery.length, yearStr).url);
    }

    const copy: any = {
      ...raw,
      id: raw?.id || story?.slug || 'story',
      prompt: raw?.prompt || titleStr,
      title: titleStr,
      short: raw?.short || titleStr.split(/\s+/).slice(0, 2).join(' ').toUpperCase(),
      kicker: raw?.kicker || raw?.period || 'Living Archive',
      place: raw?.place || story?.region || 'Nigeria',
      coords: raw?.coords || '9.0820° N, 8.6753° E',
      period: raw?.period || story?.period || `${yearStr}s`,
      year: yearStr,
      hook: hookStr,
      summary: summaryStr,
      image: fallbackImg,
      imageAlt: raw?.imageAlt || titleStr,
      accent: raw?.accent || 'crier',
      readMinutes: raw?.readMinutes || 8,
      chapters: Array.isArray(raw?.chapters) && raw.chapters.length > 0
        ? raw.chapters.map((c: any, i: number) => typeof c === 'string'
            ? { title: c, body: summaryStr, image: fallbackImg }
            : { title: c.title || `Chapter ${i + 1}`, body: c.body || summaryStr, image: c.image || fallbackImg })
        : [
            { title: 'The Genesis', body: hookStr, image: fallbackImg },
            { title: 'The Event', body: summaryStr, image: fallbackImg },
            { title: 'The Legacy', body: `The enduring record and memory of ${titleStr}.`, image: fallbackImg },
          ],
      quote: raw?.quote?.text
        ? raw.quote
        : {
            text: `“History is not just what happened; it is how we remember who we are.”`,
            by: `${titleStr} Archival Record`,
            note: 'Documented archival record.',
          },
      timeline: Array.isArray(raw?.timeline) && raw.timeline.length > 0
        ? raw.timeline
        : [
            { year: yearStr, title: 'Defining Event', body: hookStr },
            { year: String(Number(yearStr) + 5 || '1965'), title: 'Consequences Unfold', body: summaryStr },
            { year: 'Present', title: 'Enduring Memory', body: `The legacy and historical footprint of ${titleStr} remembered today.` },
          ],
      stats: Array.isArray(raw?.stats) && raw.stats.length > 0
        ? raw.stats
        : [
            { value: yearStr, label: 'Historical Epoch' },
            { value: '8m', label: 'Reading Experience' },
            { value: '100%', label: 'Archival Documented' },
          ],
      people: Array.isArray(raw?.people) && raw.people.length > 0
        ? raw.people
        : [
            {
              name: `${titleStr} Participants`,
              role: 'Historical Figures',
              line: 'Key figures and communities of this historical epoch.',
              image: fallbackImg,
            },
          ],
      photos: safePhotos,
      gallery: safeGallery,
      facts: Array.isArray(raw?.facts) && raw.facts.length > 0
        ? raw.facts
        : [
            { hook: `What made ${titleStr} a historic milestone?`, reveal: hookStr },
            { hook: 'How does historical inquiry view these events?', reveal: summaryStr },
            { hook: 'The living heritage today', reveal: `Today, ${titleStr} remains an indelible chapter of archival heritage.` },
          ],
      claims: Array.isArray(raw?.claims) && raw.claims.length > 0
        ? raw.claims
        : [
            { text: hookStr, real: true, why: 'Documented archival records confirm this event.' },
            { text: 'The developments had lasting cultural and social impact.', real: true, why: 'Documented in historical studies and community memories.' },
          ],
      compare: raw?.compare?.then?.image
        ? raw.compare
        : {
            subject: titleStr,
            then: { image: fallbackImg, year: yearStr, caption: 'Historical archival photograph' },
            now: { image: fallbackImg, year: 'Today', caption: 'Modern perspective and heritage' },
          },
      places: Array.isArray(raw?.places) && raw.places.length > 0
        ? raw.places
        : [
            {
              name: titleStr,
              note: 'Epicentre of the documented historical events.',
              x: 50,
              y: 50,
            },
          ],
      routeNote: raw?.routeNote || 'Documented archival location and geographical context.',
      media: raw?.media?.transcript
        ? raw.media
        : {
            title: `${titleStr} Oral Dispatch`,
            length: '1:45',
            seconds: 105,
            note: 'Narrated with device speech synthesis',
            transcript: [hookStr, summaryStr],
            layers: ['Wind', 'Drums', 'Crowd', 'Voices'],
          },
      body: Array.isArray(raw?.body) && raw.body.length > 0
        ? raw.body
        : [
            hookStr,
            summaryStr,
            `Today, the legacy of ${titleStr} remains an integral part of historical memory and living tradition.`,
          ],
      takeaways: Array.isArray(raw?.takeaways) && raw.takeaways.length > 0
        ? raw.takeaways
        : [
            hookStr,
            summaryStr,
            `The historical significance of ${titleStr} continues to shape contemporary memory.`,
          ],
      terms: Array.isArray(raw?.terms) && raw.terms.length > 0
        ? raw.terms
        : [
            { term: 'Living Archive', meaning: 'Preserved documentation, oral dispatches, and memory passed across generations.' },
            { term: 'Heritage', meaning: 'The collective memory and traditions handed down through generations.' },
          ],
      legacy: Array.isArray(raw?.legacy) && raw.legacy.length > 0
        ? raw.legacy
        : [
            { title: 'The Ripple Effect', body: `The events of ${titleStr} set into motion enduring historical and cultural shifts.` },
            { title: 'Enduring Impact', body: summaryStr },
            { title: 'Living Memory', body: 'Preserved in archives, oral literature, and community remembrance.' },
          ],
      quiz: Array.isArray(raw?.quiz) && raw.quiz.length > 0
        ? raw.quiz
        : [
            {
              q: `What period is associated with ${titleStr}?`,
              options: [`${yearStr}s`, 'Pre-colonial Era', '21st Century', 'Ancient Era'],
              answer: 0,
              why: `Historical chronicles document this epoch during the ${yearStr}s.`,
            },
          ],
      guess: raw?.guess?.question
        ? raw.guess
        : {
            question: 'How many participants were documented during these historical moments?',
            answer: 10000,
            min: 100,
            max: 50000,
            unit: 'people',
            note: 'Based on archival estimates.',
          },
      words: Array.isArray(raw?.words) && raw.words.length > 0
        ? raw.words
        : [{ word: (titleStr.split(/\s+/)[0] || 'ARCHIVE').toUpperCase(), hint: 'Key term in this story' }],
      sources: Array.isArray(raw?.sources) && raw.sources.length > 0
        ? raw.sources
        : ['Towncrier Living Archive & Historical Records', 'National Archives & Records Administration'],
      related: Array.isArray(raw?.related) && raw.related.length > 0
        ? raw.related
        : [{ title: 'The Aba Women’s War of 1929', kicker: 'Resistance', image: '/images/aba/aba-women-hero.jpg' }],
    };

    if (copy.compare) {
      const thenImg = copy.compare.then?.image || fallbackImg;
      if (!copy.compare.now?.image || copy.compare.now.image === thenImg) {
        const alt =
          copy.photos?.find((p: any) => p.src && p.src !== thenImg)?.src ||
          (copy.gallery && copy.gallery.find((g: any) => g !== thenImg)) ||
          generateAiStoryImage(titleStr, 'compare', 1, yearStr).url;
        copy.compare = {
          ...copy.compare,
          then: { ...copy.compare.then, image: thenImg },
          now: { ...copy.compare.now, image: alt, year: copy.compare.now?.year || 'Today' },
        };
      }
    }

    return normalizeStory(copy as AiStory);
  };

  const normalizedInitialAiStory = React.useMemo(() => {
    return safeNormalizeAiStory(initialAiStory);
  }, [initialAiStory, story]);

  const storageVersionKey = `towncrier_versions_${story.slug}`;

  // Version History State
  const [versions, setVersions] = useState<StoryVersion[]>(() => {
    try {
      const raw = localStorage.getItem(storageVersionKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((v) => ({
            ...v,
            aiStory: safeNormalizeAiStory(v.aiStory),
            plan: safeNormalizePlan(v.plan),
          }));
        }
      }
    } catch {}
    return [
      {
        versionNumber: 1,
        timestamp: 'Initial Draft',
        label: 'Base Narrative Version',
        aiStory: normalizedInitialAiStory,
        plan: safeNormalizePlan(initialPlan),
      },
    ];
  });

  const [currentVersionIndex, setCurrentVersionIndex] = useState<number>(() => {
    return versions.length > 0 ? versions.length - 1 : 0;
  });

  const [showVersionDropdown, setShowVersionDropdown] = useState(false);

  const [aiStory, setAiStory] = useState<AiStory>(() => {
    return safeNormalizeAiStory(versions[currentVersionIndex]?.aiStory || normalizedInitialAiStory);
  });
  const [plan, setPlan] = useState<AssembledSectionPlan>(() => {
    return safeNormalizePlan(versions[currentVersionIndex]?.plan || initialPlan);
  });
  const [templateMap, setTemplateMap] = useState<LoadedTemplateMap>({});
  const [activeEditSection, setActiveEditSection] = useState<SectionId | null>(null);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [imageModalSection, setImageModalSection] = useState<SectionId | null>(null);
  const [compareSide, setCompareSide] = useState<'then' | 'now'>('then');
  const [gallerySlotIndex, setGallerySlotIndex] = useState<number>(0);
  const [personIndex, setPersonIndex] = useState<number>(0);
  const [customImageUrl, setCustomImageUrl] = useState('');
  const [videoUrlInput, setVideoUrlInput] = useState(aiStory.videoUrl || aiStory.media?.videoUrl || '');
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
  const [isPublishing, setIsPublishing] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [showRegenerateConfirm, setShowRegenerateConfirm] = useState(false);
  const [regenerateSuccess, setRegenerateSuccess] = useState(false);
  const effectiveRequesterEmail = requesterEmail || (story as any)?.requesterEmail || '';
  const effectiveRequesterName = requesterName || (story as any)?.requesterName || 'Curious Reader';
  const effectiveRequestId = requestId || (story as any)?.requestId || '';

  const [showPublishModal, setShowPublishModal] = useState(false);
  const [sendSubscriberNewsletter, setSendSubscriberNewsletter] = useState(true);
  const [sentSubscribersCount, setSentSubscribersCount] = useState<number | null>(null);
  const [publishSuccess, setPublishSuccess] = useState(false);
  const [insertModalIndex, setInsertModalIndex] = useState<number | null>(null);
  const [modalVariations, setModalVariations] = useState<string[]>([]);

  const [currentSoundscape, setCurrentSoundscape] = useState<SoundscapeId>(() => {
    return (aiStory.soundscape as SoundscapeId) || (story.soundscape as SoundscapeId) || 'night-crowd';
  });
  const [showSoundscapeMenu, setShowSoundscapeMenu] = useState<boolean>(false);

  const sound = useSound();
  useEffect(() => {
    if (sound) {
      sound.previewScape(currentSoundscape, 5000);
    }
    return () => {
      if (sound) sound.playScape(null);
    };
  }, [currentSoundscape]);

  useEffect(() => {
    if (!imageModalSection) return;
    let active = true;
    fetchDynamicVariationsForTopic(aiStory.title || story.title, imageModalSection, 4)
      .then((urls) => {
        if (active) setModalVariations(urls);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [imageModalSection, aiStory.title, story.title]);

  const handleSelectSoundscape = (newScape: SoundscapeId) => {
    setCurrentSoundscape(newScape);
    setAiStory((prev) => ({ ...prev, soundscape: newScape }));
    if (sound) {
      if (!sound.enabled) sound.setEnabled(true);
      sound.previewScape(newScape, 5000);
    }
    setShowSoundscapeMenu(false);
  };

  // Preload template entries for all sections
  useEffect(() => {
    let isMounted = true;
    async function loadTemplates() {
      const map: LoadedTemplateMap = {};
      for (const s of templateSections) {
        try {
          const list = await s.load();
          map[s.id] = list;
        } catch (e) {
          console.warn('Error loading template for section', s.id, e);
        }
      }
      if (isMounted) {
        setTemplateMap(map);
      }
    }
    loadTemplates();
    return () => {
      isMounted = false;
    };
  }, []);

  // Update story state with current aiStory & plan
  const buildCurrentStory = (newStatus?: 'published' | 'in-research'): Story => {
    const updated: Story = {
      ...story,
      title: aiStory.title,
      hook: aiStory.hook,
      summary: aiStory.summary,
      image: aiStory.image,
      status: newStatus || story.status,
      soundscape: currentSoundscape,
    };
    (updated as any).soundscape = currentSoundscape;
    (updated as any).aiStoryData = { ...aiStory, soundscape: currentSoundscape };
    (updated as any).templatePlan = plan;
    return updated;
  };

  // Switch to a specific historical version
  const handleSelectVersion = (vIdx: number) => {
    const target = versions[vIdx];
    if (!target) return;
    const normStory = safeNormalizeAiStory(target.aiStory);
    const normPlan = safeNormalizePlan(target.plan);
    setCurrentVersionIndex(vIdx);
    setAiStory(normStory);
    setPlan(normPlan);
    setShowVersionDropdown(false);

    const updated = {
      ...story,
      title: normStory.title,
      hook: normStory.hook,
      summary: normStory.summary,
      image: normStory.image,
    };
    (updated as any).aiStoryData = normStory;
    (updated as any).templatePlan = normPlan;

    try {
      localStorage.setItem(`towncrier_preview_draft_${story.slug}`, JSON.stringify(updated));
    } catch {}

    onSave(updated);
  };

  // Save draft and update active version snapshot
  const handleSaveDraft = () => {
    setSaveStatus('saving');
    const updated = buildCurrentStory();

    setVersions((prev) => {
      const copy = [...prev];
      if (copy[currentVersionIndex]) {
        copy[currentVersionIndex] = {
          ...copy[currentVersionIndex],
          aiStory,
          plan,
        };
      }
      try {
        localStorage.setItem(storageVersionKey, JSON.stringify(copy));
        localStorage.setItem(`towncrier_preview_draft_${story.slug}`, JSON.stringify(updated));
      } catch {}
      return copy;
    });

    onSave(updated);
    setTimeout(() => {
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2500);
    }, 400);
  };

  // Live preview in same window using the exact active version
  const handleLivePreview = () => {
    const updated = buildCurrentStory();
    try {
      localStorage.setItem(`towncrier_preview_draft_${story.slug}`, JSON.stringify(updated));
    } catch {}
    onSave(updated);
    navigate(`/story/${story.slug}?preview=true&fromAdmin=true`, {
      state: { from: `/admin?tab=stories&studio=${story.slug}` },
    });
  };

  // Re-order sections
  const handleMoveSection = (index: number, direction: 'up' | 'down') => {
    const newSeq = [...plan.sequence];
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= newSeq.length) return;
    const temp = newSeq[index];
    newSeq[index] = newSeq[targetIdx];
    newSeq[targetIdx] = temp;
    setPlan({ ...plan, sequence: newSeq });
  };

  // Remove section
  const handleRemoveSection = (index: number) => {
    if (plan.sequence.length <= 1) return;
    const newSeq = plan.sequence.filter((_, i) => i !== index);
    setPlan({ ...plan, sequence: newSeq });
  };

  // Add section after index with AI data synthesis
  const handleAddSection = async (afterIndex: number, sectionId: SectionId) => {
    // 1. Ensure templates for this section are loaded
    let list = templateMap[sectionId];
    if (!list || list.length === 0) {
      const secMeta = templateSections.find((s) => s.id === sectionId);
      if (secMeta) {
        try {
          list = await secMeta.load();
          setTemplateMap((prev) => ({ ...prev, [sectionId]: list }));
        } catch (e) {
          console.warn('Failed loading templates for', sectionId, e);
        }
      }
    }
    const chosenTemplateId = list?.[0]?.id || 'default';

    // 2. Synthesize rich copy & imagery for this section
    setAiStory((prev) => synthesizeSectionData(sectionId, prev));

    // 3. Insert into sequence and update templateChoice
    const newSeq = [...plan.sequence];
    newSeq.splice(afterIndex + 1, 0, sectionId);
    setPlan({
      ...plan,
      sequence: newSeq,
      templateChoice: {
        ...plan.templateChoice,
        [sectionId]: chosenTemplateId,
      },
    });
    setInsertModalIndex(null);
  };

  // Switch template style for a section & automatically populate distinct imagery
  const handleSwitchTemplate = (sectionId: SectionId, templateId: string) => {
    setAiStory((prev) => ensureDistinctMultiImages(sectionId, prev));
    setPlan({
      ...plan,
      templateChoice: {
        ...plan.templateChoice,
        [sectionId]: templateId,
      },
    });
  };

  // Rotate / cycle through available template variants for a section
  const handleRotateTemplate = (sectionId: SectionId) => {
    const list = templateMap[sectionId] || [];
    if (list.length <= 1) return;
    const currentId = plan.templateChoice[sectionId] || list[0].id;
    const currentIdx = list.findIndex((t) => t.id === currentId);
    const nextIdx = (currentIdx + 1) % list.length;
    const nextTemplate = list[nextIdx];
    handleSwitchTemplate(sectionId, nextTemplate.id);
  };

  // Open Image Customizer for a section or specific slot
  const handleOpenImageModal = (
    sectionId: SectionId,
    side?: 'then' | 'now',
    slotIdx?: number,
    pIdx?: number
  ) => {
    setImageModalSection(sectionId);
    if (sectionId === 'compare') {
      const activeSide = side || 'then';
      setCompareSide(activeSide);
      const targetImg =
        activeSide === 'then'
          ? (aiStory.compare?.then?.image || aiStory.image || '')
          : (aiStory.compare?.now?.image || generateAiStoryImage(aiStory.title, 'compare', 1, aiStory.year).url);
      setCustomImageUrl(targetImg);
    } else if (sectionId === 'gallery') {
      const targetSlot = slotIdx ?? 0;
      setGallerySlotIndex(targetSlot);
      const currentSlotImg =
        aiStory.photos?.[targetSlot]?.src ||
        aiStory.gallery?.[targetSlot] ||
        generateAiStoryImage(aiStory.title, 'gallery', targetSlot, aiStory.year).url;
      setCustomImageUrl(currentSlotImg);
    } else if (sectionId === 'people') {
      const targetPerson = pIdx ?? 0;
      setPersonIndex(targetPerson);
      const currentPersonImg =
        aiStory.people?.[targetPerson]?.image ||
        generateAiStoryImage(aiStory.title, 'people', targetPerson, aiStory.year).url;
      setCustomImageUrl(currentPersonImg);
    } else {
      setCustomImageUrl(aiStory.image || '');
    }
  };

  // Apply custom image to section or specific independent slot
  const handleApplyCustomImage = (overrideUrl?: string) => {
    const url = (overrideUrl || customImageUrl).trim();
    if (!url || !imageModalSection) return;

    if (imageModalSection === 'compare') {
      setAiStory((prev) => {
        const c = prev.compare || {
          subject: prev.title,
          then: { image: prev.image, year: prev.year || 'Historic', caption: 'Historical perspective' },
          now: { image: generateAiStoryImage(prev.title, 'compare', 1, prev.year).url, year: 'Today', caption: 'Modern legacy' },
        };
        return {
          ...prev,
          compare: {
            ...c,
            then: compareSide === 'then' ? { ...c.then, image: url } : c.then,
            now: compareSide === 'now' ? { ...c.now, image: url } : c.now,
          },
        };
      });
    } else if (imageModalSection === 'gallery') {
      setAiStory((prev) => {
        const defaultCaptions = [
          'Archival record',
          'Key milestone',
          'Historic assembly',
          'Enduring legacy',
          'Cultural heritage',
          'Documentary detail',
        ];
        const photos = prev.photos?.length ? [...prev.photos] : [
          { src: prev.image, caption: defaultCaptions[0] },
          { src: generateAiStoryImage(prev.title, 'gallery', 1, prev.year).url, caption: defaultCaptions[1] },
          { src: generateAiStoryImage(prev.title, 'gallery', 2, prev.year).url, caption: defaultCaptions[2] },
          { src: generateAiStoryImage(prev.title, 'gallery', 3, prev.year).url, caption: defaultCaptions[3] },
          { src: generateAiStoryImage(prev.title, 'gallery', 4, prev.year).url, caption: defaultCaptions[4] },
          { src: generateAiStoryImage(prev.title, 'gallery', 5, prev.year).url, caption: defaultCaptions[5] },
        ];
        while (photos.length <= gallerySlotIndex) {
          photos.push({
            src: generateAiStoryImage(prev.title, 'gallery', photos.length, prev.year).url,
            caption: defaultCaptions[photos.length % defaultCaptions.length],
          });
        }
        photos[gallerySlotIndex] = { ...photos[gallerySlotIndex], src: url };
        const gallery = prev.gallery?.length ? [...prev.gallery] : photos.map((p) => p.src);
        while (gallery.length <= gallerySlotIndex) {
          gallery.push(generateAiStoryImage(prev.title, 'gallery', gallery.length, prev.year).url);
        }
        gallery[gallerySlotIndex] = url;
        const newMain = gallerySlotIndex === 0 ? url : prev.image;
        return {
          ...prev,
          image: newMain,
          photos,
          gallery,
        };
      });
    } else if (imageModalSection === 'people') {
      setAiStory((prev) => {
        const people = prev.people?.length ? [...prev.people] : [];
        if (people[personIndex]) {
          people[personIndex] = { ...people[personIndex], image: url };
        }
        return {
          ...prev,
          people,
        };
      });
    } else if (imageModalSection === 'chapter') {
      setAiStory((prev) => {
        const chapters = prev.chapters?.length ? [...prev.chapters] : [];
        if (chapters[0]) {
          chapters[0] = { ...chapters[0], image: url };
        }
        return {
          ...prev,
          chapters,
        };
      });
    } else {
      setAiStory((prev) => ({
        ...prev,
        image: url,
        gallery: prev.gallery?.length ? [url, ...prev.gallery.slice(1)] : [url],
      }));
    }
    setImageModalSection(null);
  };

  // Full Story AI Regeneration
  const handleConfirmRegenerate = async () => {
    setIsRegenerating(true);
    try {
      const assembled = await createAssembledAiStory({
        id: story.slug,
        prompt: aiStory.title || story.title,
        era: aiStory.period || story.period,
        region: (story.region as any) || 'Nigeria',
        existingImage: aiStory.image || story.image,
      });
      setAiStory(assembled.story);
      setPlan(assembled.plan);

      // Create new version entry
      const nextVerNum = versions.length + 1;
      const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const newVersion: StoryVersion = {
        versionNumber: nextVerNum,
        timestamp: `Today, ${nowTime}`,
        label: `Regenerated Narrative (v${nextVerNum})`,
        aiStory: assembled.story,
        plan: assembled.plan,
      };

      const updatedVersions = [...versions, newVersion];
      setVersions(updatedVersions);
      setCurrentVersionIndex(updatedVersions.length - 1);

      const updated = {
        ...story,
        title: assembled.story.title,
        hook: assembled.story.hook,
        summary: assembled.story.summary,
        image: assembled.story.image || story.image,
      };
      (updated as any).aiStoryData = assembled.story;
      (updated as any).templatePlan = assembled.plan;

      try {
        localStorage.setItem(storageVersionKey, JSON.stringify(updatedVersions));
        localStorage.setItem(`towncrier_preview_draft_${story.slug}`, JSON.stringify(updated));
      } catch {}

      onSave(updated);
      setShowRegenerateConfirm(false);
      setRegenerateSuccess(true);
      setTimeout(() => setRegenerateSuccess(false), 3500);
    } catch (err) {
      console.error('Failed to regenerate story with AI:', err);
    } finally {
      setIsRegenerating(false);
    }
  };

  // Save video settings
  const handleSaveVideo = () => {
    const trimmed = videoUrlInput.trim();
    setAiStory((prev) => ({
      ...prev,
      videoUrl: trimmed || undefined,
      media: {
        ...prev.media,
        videoUrl: trimmed || undefined,
      },
    }));
    setVideoModalOpen(false);
  };

  // Approve & Publish story
  const handleConfirmPublish = async () => {
    setIsPublishing(true);
    try {
      const publishedStory = buildCurrentStory('published');

      // 1. Automatically send notification email to requester if this story was requested
      if (effectiveRequesterEmail) {
        try {
          await sendStoryPublishedEmail({
            email: effectiveRequesterEmail,
            name: effectiveRequesterName,
            storyTitle: aiStory.title,
            storyLocation: aiStory.place,
            storyEra: aiStory.period,
            storyDuration: `${aiStory.readMinutes || 3} min`,
            storyChapters: `${aiStory.chapters.length} chapters`,
            storyImageUrl: aiStory.image,
            storySlug: story.slug,
            requestId: effectiveRequestId || 'R-COMMUNITY',
          });
        } catch (mailErr) {
          console.warn('Could not dispatch publishing email notification:', mailErr);
        }
      }

      // 2. Broadcast major story drop newsletter to all active subscribers
      if (sendSubscriberNewsletter) {
        try {
          const subs = await getSubscribers();
          const activeEmails = subs
            .filter((s) => s.status === 'active' || !s.status)
            .map((s) => s.email)
            .filter(Boolean);

          if (activeEmails.length > 0) {
            const res = await sendStoryLaunchNewsletterToSubscribers({
              subscribers: activeEmails,
              storyTitle: aiStory.title,
              storySubtitle: aiStory.hook || aiStory.summary,
              storyDuration: `${aiStory.readMinutes || 3} min`,
              storyChapters: `${aiStory.chapters.length} chapters`,
              storySlug: story.slug,
              storyImageUrl: aiStory.image,
              drumQuote: aiStory.quote?.text,
            });
            if (res.success) {
              setSentSubscribersCount(res.sentCount);
            }
          }
        } catch (newsErr) {
          console.warn('Could not dispatch subscriber launch newsletter:', newsErr);
        }
      }

      // 3. Call parent onPublish
      await onPublish(publishedStory);
      setPublishSuccess(true);
    } catch (err) {
      console.error('Publishing failed:', err);
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-[#07090e] text-white overflow-hidden">
      {/* ================= TOP STICKY ADMIN DOCK ================= */}
      <header className="flex-none flex items-center justify-between border-b border-white/10 bg-[#0c101c]/90 px-4 py-3 backdrop-blur-md z-50">
        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            className="flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 px-3.5 py-1.5 text-xs font-semibold text-white transition-all active:scale-95"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Dashboard</span>
          </button>

          <span className="h-4 w-px bg-white/20" />

          <div className="flex items-center gap-2">
            <TowncrierMark className="h-6 w-6 text-criersoft" />
            <span className="font-tight text-base font-bold text-white hidden sm:inline">
              Story Studio
            </span>
          </div>

          <span className="h-4 w-px bg-white/20" />

          {/* Version History Pill Dropdown (Screenshot 1) */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowVersionDropdown((prev) => !prev)}
              className="flex items-center gap-2 rounded-full border border-white/25 bg-white/10 hover:bg-white/15 px-3 py-1.5 text-xs font-semibold text-white transition-all active:scale-95 shadow-sm"
              title="Story Version History & Rollback"
            >
              <History className="h-3.5 w-3.5 text-white/80" />
              <span className="font-mono font-bold tracking-tight text-white">
                v{versions[currentVersionIndex]?.versionNumber || currentVersionIndex + 1}
              </span>
              <ChevronDown className={`h-3 w-3 text-white/60 transition-transform ${showVersionDropdown ? 'rotate-180' : ''}`} />
            </button>

            {showVersionDropdown && (
              <div className="absolute left-0 mt-2 w-80 rounded-2xl bg-[#0c101c] p-3 text-white shadow-2xl border border-white/20 z-[120]">
                <div className="flex items-center justify-between pb-2 border-b border-white/10">
                  <div className="flex items-center gap-1.5">
                    <History className="h-3.5 w-3.5 text-criersoft" />
                    <span className="text-xs font-bold uppercase tracking-wider text-white">Version History</span>
                  </div>
                  <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] text-white/60">
                    {versions.length} {versions.length === 1 ? 'version' : 'versions'}
                  </span>
                </div>
                <p className="mt-2 text-[11px] text-white/60 leading-normal">
                  Select a version to inspect, preview, or publish. All sections on the canvas will switch immediately.
                </p>
                <div className="mt-3 max-h-60 overflow-y-auto space-y-1.5 pr-1">
                  {versions.map((ver, vIdx) => {
                    const isActive = vIdx === currentVersionIndex;
                    return (
                      <button
                        key={ver.versionNumber || vIdx}
                        type="button"
                        onClick={() => handleSelectVersion(vIdx)}
                        className={`w-full flex items-center justify-between rounded-xl p-2.5 text-left transition-all ${
                          isActive
                            ? 'bg-crier/25 border border-crier/50 text-white'
                            : 'hover:bg-white/5 border border-transparent text-white/80'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span className={`flex h-7 w-7 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                            isActive ? 'bg-crier text-white' : 'bg-white/10 text-white/70'
                          }`}>
                            v{ver.versionNumber}
                          </span>
                          <div>
                            <p className="text-xs font-semibold leading-tight">{ver.label}</p>
                            <p className="text-[10px] text-white/50 mt-0.5">{ver.timestamp}</p>
                          </div>
                        </div>
                        {isActive ? (
                          <span className="flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-400">
                            <Check className="h-3 w-3" />
                            <span>Active</span>
                          </span>
                        ) : (
                          <span className="text-[10px] font-mono text-white/40 hover:text-white">
                            Switch
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Requester Tag */}
          {requesterEmail && (
            <div className="hidden lg:flex items-center gap-1.5 rounded-full bg-amber-400/10 border border-amber-400/20 px-3 py-1 text-xs text-amber-300">
              <Sparkles className="h-3 w-3" />
              <span>
                Requested by <strong>{requesterName || requesterEmail}</strong>
              </span>
              {requestId && <span className="opacity-60">· #{requestId}</span>}
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Regenerate Story Button (Disabled / Hidden for already published stories) */}
          {story.status !== 'published' && (
            <button
              onClick={() => setShowRegenerateConfirm(true)}
              disabled={isRegenerating}
              title="Regenerate whole story narrative, chapters, and imagery with AI"
              className="flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-amber-400/20 hover:border-amber-400/40 border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-white transition-all active:scale-95 disabled:opacity-50"
            >
              <RotateCw className={`h-3.5 w-3.5 text-amber-400 ${isRegenerating ? 'animate-spin' : ''}`} />
              <span>{isRegenerating ? 'Regenerating…' : regenerateSuccess ? 'Regenerated' : 'Regenerate Story'}</span>
            </button>
          )}

          {/* Soundscape Selector Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowSoundscapeMenu((prev) => !prev)}
              className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 px-3 py-1.5 text-xs font-semibold text-white transition-all active:scale-95 shadow-sm"
              title="Select Ambient Historical Soundscape"
            >
              <Music className="h-3.5 w-3.5 text-criersoft" />
              <span className="max-w-[110px] truncate sm:max-w-none">
                {ALL_SOUNDSCAPES.find((s) => s.id === currentSoundscape)?.label || 'Soundscape'}
              </span>
              <ChevronDown className={`h-3 w-3 text-white/60 transition-transform ${showSoundscapeMenu ? 'rotate-180' : ''}`} />
            </button>

            {showSoundscapeMenu && (
              <div className="absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl bg-[#0c101c] p-3 text-white shadow-2xl border border-white/20 z-[130]">
                <div className="flex items-center justify-between pb-2 border-b border-white/10">
                  <div className="flex items-center gap-1.5">
                    <Music className="h-4 w-4 text-criersoft" />
                    <span className="text-xs font-bold uppercase tracking-wider text-white">Soundscape Preset</span>
                  </div>
                  <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] text-white/60">
                    {ALL_SOUNDSCAPES.length} available
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] text-white/60 leading-normal">
                  Select a procedural ambient mood. Changing sound immediately auditions it and saves with the story.
                </p>
                <div className="mt-2.5 max-h-64 overflow-y-auto space-y-1 pr-1 custom-scrollbar">
                  {ALL_SOUNDSCAPES.map((sc) => {
                    const isSelected = sc.id === currentSoundscape;
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => handleSelectSoundscape(sc.id)}
                        className={`w-full flex items-start justify-between rounded-xl p-2 text-left transition-all ${
                          isSelected
                            ? 'bg-crier/25 border border-crier/50 text-white'
                            : 'hover:bg-white/5 border border-transparent text-white/80'
                        }`}
                      >
                        <div className="pr-2">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold leading-tight text-white">{sc.label}</span>
                            <span className="text-[10px] font-mono rounded bg-white/10 px-1 py-0.5 text-white/50">{sc.mood}</span>
                          </div>
                          <p className="text-[10px] text-white/50 mt-0.5 line-clamp-1">{sc.description}</p>
                        </div>
                        {isSelected && (
                          <span className="shrink-0 flex items-center justify-center h-5 w-5 rounded-full bg-emerald-500/20 text-emerald-400">
                            <Check className="h-3 w-3" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Save Status */}
          <button
            onClick={handleSaveDraft}
            disabled={saveStatus === 'saving'}
            className="flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-white transition-all active:scale-95"
          >
            <Save className="h-3.5 w-3.5" />
            <span>
              {saveStatus === 'saving'
                ? 'Saving…'
                : saveStatus === 'saved'
                ? 'Saved'
                : 'Save Draft'}
            </span>
          </button>

          {/* Live Preview Button */}
          <button
            onClick={handleLivePreview}
            className="flex items-center gap-1.5 rounded-full bg-crier hover:bg-blue-600 px-4 py-1.5 text-xs font-bold text-white transition-all shadow-md active:scale-95"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Live Preview Draft</span>
          </button>

          {/* Release / Publish Button */}
          <button
            onClick={() => setShowPublishModal(true)}
            className="flex items-center gap-1.5 rounded-full bg-emerald-500 hover:bg-emerald-600 px-4 py-1.5 text-xs font-bold text-white transition-all shadow-md active:scale-95"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>Approve & Release</span>
          </button>
        </div>
      </header>

      {/* ================= CANVAS & IN-PLACE STORY FLOW ================= */}
      <main className="flex-1 overflow-y-auto bg-canvas text-ink pb-28">
        <div className="mx-auto max-w-6xl px-4 py-6">
          <div className="mb-4 flex items-center justify-between rounded-2xl bg-black/5 p-4 border border-black/10">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-crier">
                Visual Editor Canvas
              </p>
              <p className="text-xs text-stone mt-0.5">
                Switch templates instantly — all headlines, dates, and authentic photos automatically move with your changes.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-stone">
                {plan?.sequence?.length || 0} Sections
              </span>
            </div>
          </div>

          {/* Section Stack */}
          <div className="space-y-10">
            {(plan?.sequence || []).map((sectionId, idx) => {
              const meta = templateSections.find((s) => s.id === sectionId);
              const templates = templateMap[sectionId] || [];
              const activeTemplateId = plan?.templateChoice ? plan.templateChoice[sectionId] : undefined;
              const activeEntry =
                templates.find((t) => t.id === activeTemplateId) || templates[0];
              const Component = activeEntry?.Component;

              return (
                <div
                  key={`${sectionId}-${idx}`}
                  className="relative rounded-3xl border-2 border-black/10 bg-white shadow-xl overflow-hidden transition-all hover:border-crier/40"
                >
                  {/* ====== FLOATING SECTION DIRECTOR BAR ====== */}
                  <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0d121f] px-5 py-3 text-white border-b border-white/10">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-crier/30 font-mono text-xs font-bold text-criersoft">
                        {idx + 1}
                      </span>
                      <span className="font-tight text-sm font-bold tracking-wide uppercase text-white">
                        {meta?.name || sectionId} Section
                      </span>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      {/* Template Variant Picker */}
                      <div className="relative">
                        <select
                          value={activeTemplateId || ''}
                          onChange={(e) => handleSwitchTemplate(sectionId, e.target.value)}
                          className="rounded-full bg-white/15 border border-white/20 px-3.5 py-1.5 text-xs font-semibold text-white focus:outline-none focus:ring-2 focus:ring-crier cursor-pointer pr-7 appearance-none"
                        >
                          {templates.map((tpl) => (
                            <option
                              key={tpl.id}
                              value={tpl.id}
                              className="bg-[#0f1424] text-white"
                            >
                              Style: {tpl.name}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-white/60" />
                      </div>

                      {/* Rotate Style / Variant Button */}
                      <button
                        onClick={() => handleRotateTemplate(sectionId)}
                        title="Rotate to next visual layout style"
                        className="flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 text-xs font-semibold transition-all active:scale-95"
                      >
                        <RotateCw className="h-3.5 w-3.5 text-amber-400" />
                        <span>Rotate Style ({templates.findIndex((t) => t.id === activeTemplateId) + 1}/{templates.length || 1})</span>
                      </button>

                      {/* Image Customizer Button (for visual sections) */}
                      {sectionId === 'compare' ? (
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <button
                            onClick={() => handleOpenImageModal('compare', 'then')}
                            title="Change Historic Before Image"
                            className="flex items-center gap-1 rounded-full bg-white/10 hover:bg-white/20 text-white px-2.5 py-1.5 text-xs font-semibold transition-all active:scale-95"
                          >
                            <ImageIcon className="h-3.5 w-3.5 text-amber-400" />
                            <span>Before ({aiStory.compare?.then?.year || 'Then'})</span>
                          </button>
                          <button
                            onClick={() => handleOpenImageModal('compare', 'now')}
                            title="Change Modern Today Image"
                            className="flex items-center gap-1 rounded-full bg-white/10 hover:bg-white/20 text-white px-2.5 py-1.5 text-xs font-semibold transition-all active:scale-95"
                          >
                            <ImageIcon className="h-3.5 w-3.5 text-blue-400" />
                            <span>Today ({aiStory.compare?.now?.year || 'Today'})</span>
                          </button>
                        </div>
                      ) : sectionId === 'gallery' ? (
                        <div className="flex items-center gap-1 flex-wrap">
                          <span className="text-[11px] font-mono text-white/50 mr-0.5">Slots:</span>
                          {[0, 1, 2, 3, 4, 5].map((slotIdx) => (
                            <button
                              key={slotIdx}
                              onClick={() => handleOpenImageModal('gallery', undefined, slotIdx)}
                              title={`Change Photo Slot #${slotIdx + 1} independently`}
                              className="flex items-center gap-1 rounded-full bg-white/10 hover:bg-crier text-white px-2 py-1 text-xs font-semibold transition-all active:scale-95"
                            >
                              <ImageIcon className="h-3 w-3 text-criersoft" />
                              <span>Photo {slotIdx + 1}</span>
                            </button>
                          ))}
                        </div>
                      ) : sectionId === 'people' ? (
                        <div className="flex items-center gap-1 flex-wrap">
                          <span className="text-[11px] font-mono text-white/50 mr-0.5">Portraits:</span>
                          {((aiStory.people?.length ? aiStory.people : [{ name: 'Primary Figure', role: 'Leader', line: '', image: aiStory.image }]) as AiStoryPerson[]).slice(0, 4).map((person, pIdx) => (
                            <button
                              key={pIdx}
                              onClick={() => handleOpenImageModal('people', undefined, undefined, pIdx)}
                              title={`Change Portrait for ${person.name || `Person ${pIdx + 1}`}`}
                              className="flex items-center gap-1 rounded-full bg-white/10 hover:bg-crier text-white px-2 py-1 text-xs font-semibold transition-all active:scale-95"
                            >
                              <ImageIcon className="h-3 w-3 text-amber-400" />
                              <span className="truncate max-w-[65px]">{person.name?.split(' ')[0] || `P${pIdx + 1}`}</span>
                            </button>
                          ))}
                        </div>
                      ) : ['hero', 'image', 'media', 'chapter'].includes(sectionId) ? (
                        <button
                          onClick={() => handleOpenImageModal(sectionId)}
                          title="Change Image or Archival Photo"
                          className="flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 text-xs font-semibold transition-all active:scale-95"
                        >
                          <ImageIcon className="h-3.5 w-3.5 text-criersoft" />
                          <span>Change Image</span>
                        </button>
                      ) : null}

                      {/* Video / Photo Slider Toggle (For media / hero sections) */}
                      {(sectionId === 'media' || sectionId === 'hero') && (
                        <button
                          onClick={() => setVideoModalOpen(true)}
                          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
                            aiStory.videoUrl || aiStory.media?.videoUrl
                              ? 'bg-amber-400 text-[#0a0d16]'
                              : 'bg-white/10 hover:bg-white/20 text-white'
                          }`}
                        >
                          {aiStory.videoUrl || aiStory.media?.videoUrl ? (
                            <>
                              <Video className="h-3.5 w-3.5" />
                              <span>Custom Video Linked</span>
                            </>
                          ) : (
                            <>
                              <ImageIcon className="h-3.5 w-3.5" />
                              <span>Photo Slider (Default)</span>
                            </>
                          )}
                        </button>
                      )}

                      {/* Up / Down Reorder */}
                      <button
                        disabled={idx === 0}
                        onClick={() => handleMoveSection(idx, 'up')}
                        title="Move Up"
                        className="rounded-full bg-white/10 hover:bg-white/20 p-1.5 text-white disabled:opacity-30 disabled:pointer-events-none"
                      >
                        <ChevronUp className="h-3.5 w-3.5" />
                      </button>

                      <button
                        disabled={idx === plan.sequence.length - 1}
                        onClick={() => handleMoveSection(idx, 'down')}
                        title="Move Down"
                        className="rounded-full bg-white/10 hover:bg-white/20 p-1.5 text-white disabled:opacity-30 disabled:pointer-events-none"
                      >
                        <ChevronDown className="h-3.5 w-3.5" />
                      </button>

                      {/* Remove Section */}
                      <button
                        onClick={() => handleRemoveSection(idx)}
                        title="Remove Section"
                        className="rounded-full bg-rose-500/20 hover:bg-rose-500/40 p-1.5 text-rose-300"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* ====== RENDERED LIVING TEMPLATE COMPONENT (DIRECT IN-PLACE EDITABLE) ====== */}
                  <div className="relative group p-2 sm:p-4 bg-canvas">
                    <div className="absolute top-2 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 backdrop-blur-sm text-white/90 font-mono text-[11px] px-3 py-1 rounded-full pointer-events-none shadow">
                      Click any text below to edit directly
                    </div>
                    <div
                      contentEditable={true}
                      suppressContentEditableWarning={true}
                      onBlur={() => setSaveStatus('idle')}
                      className="outline-none focus:ring-2 focus:ring-crier/40 transition-all rounded-xl"
                    >
                      {Component ? (
                        <AnimatedSectionWrapper sectionId={sectionId} templateId={activeEntry?.id}>
                          <Component story={aiStory} />
                        </AnimatedSectionWrapper>
                      ) : (
                        <div className="py-12 text-center text-stone">
                          Loading {activeEntry?.name || sectionId} template…
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Add Section Insertion Button */}
                  <div className="relative py-2.5 flex justify-center bg-black/5 border-t border-black/5">
                    <button
                      onClick={() => setInsertModalIndex(idx)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-crier hover:text-white px-4 py-1.5 text-xs font-semibold text-ink shadow transition-all active:scale-95"
                    >
                      <Plus className="h-3.5 w-3.5 text-crier group-hover:text-white" />
                      <span>Insert Section Here</span>
                    </button>
                  </div>
                </div>
              );
            })}

            {/* End of Section Stack - Add Section Card */}
            <div className="pt-4 pb-10 flex flex-col items-center justify-center">
              <button
                onClick={() => setInsertModalIndex(plan.sequence.length - 1)}
                className="inline-flex items-center gap-2 rounded-full bg-[#0d121f] border border-white/20 px-6 py-3 text-xs font-bold text-white shadow-xl hover:border-crier hover:bg-crier/20 transition-all active:scale-95"
              >
                <Plus className="h-4 w-4 text-criersoft" />
                <span>Add Section to Story</span>
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* ================= MODAL: VIDEO VS IMAGE SLIDER ================= */}
      {videoModalOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl bg-[#0f1424] p-6 text-white shadow-2xl border border-white/15">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Video className="h-5 w-5 text-amber-400" />
                <h3 className="font-tight text-lg font-bold">Media Display Choice</h3>
              </div>
              <button
                onClick={() => setVideoModalOpen(false)}
                className="rounded-full p-1 text-white/50 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-3 text-xs text-white/70 leading-relaxed">
              Choose whether to use an authentic archival photo slider or link a historical documentary video:
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <label className="text-xs font-mono text-white/60">
                  Video URL (Direct MP4 or YouTube Archive Link)
                </label>
                <input
                  type="url"
                  placeholder="https://example.com/archive.mp4 or https://youtube.com/watch?v=..."
                  value={videoUrlInput}
                  onChange={(e) => setVideoUrlInput(e.target.value)}
                  className="mt-1.5 w-full rounded-xl bg-black/40 border border-white/20 px-3.5 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-crier"
                />
              </div>

              <div className="rounded-xl bg-white/5 p-3 text-xs text-white/60">
                Note: Leave blank to automatically display the curated archival photo slideshow.
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => {
                  setVideoUrlInput('');
                  setAiStory((prev) => ({
                    ...prev,
                    videoUrl: undefined,
                    media: { ...prev.media, videoUrl: undefined },
                  }));
                  setVideoModalOpen(false);
                }}
                className="rounded-full bg-white/10 hover:bg-white/20 px-4 py-2 text-xs font-semibold text-white"
              >
                Reset to Photo Slider
              </button>

              <button
                onClick={handleSaveVideo}
                className="rounded-full bg-amber-400 hover:bg-amber-500 px-5 py-2 text-xs font-bold text-[#0a0d16]"
              >
                Apply Setting
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL: IMAGE PICKER / CHANGER ================= */}
      {imageModalSection && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl bg-[#0f1424] p-6 text-white shadow-2xl border border-white/15">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <ImageIcon className="h-5 w-5 text-criersoft" />
                <h3 className="font-tight text-lg font-bold">
                  {imageModalSection === 'compare'
                    ? `Compare: ${compareSide === 'then' ? 'Before (Historic)' : 'After (Modern)'} Image`
                    : `Change Image for ${imageModalSection}`}
                </h3>
              </div>
              <button
                onClick={() => setImageModalSection(null)}
                className="rounded-full p-1 text-white/50 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {imageModalSection === 'compare' && (
              <div className="mt-4 flex rounded-full bg-black/40 p-1 border border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setCompareSide('then');
                    setCustomImageUrl(aiStory.compare?.then?.image || aiStory.image || '');
                  }}
                  className={`flex-1 rounded-full py-1.5 text-xs font-bold transition-all ${
                    compareSide === 'then'
                      ? 'bg-amber-400 text-black shadow'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  Before ("Then" — {aiStory.compare?.then?.year || aiStory.year || 'Historic'})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCompareSide('now');
                    setCustomImageUrl(aiStory.compare?.now?.image || generateAiStoryImage(aiStory.title, 'compare', 1, aiStory.year).url);
                  }}
                  className={`flex-1 rounded-full py-1.5 text-xs font-bold transition-all ${
                    compareSide === 'now'
                      ? 'bg-crier text-white shadow'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  After ("Today" — {aiStory.compare?.now?.year || 'Today'})
                </button>
              </div>
            )}

            {imageModalSection === 'gallery' && (
              <div className="mt-4">
                <label className="text-[11px] font-mono text-white/60 mb-1.5 block">
                  Select Photo Slot to Customize:
                </label>
                <div className="grid grid-cols-6 gap-1 bg-black/40 p-1 rounded-2xl border border-white/10">
                  {[0, 1, 2, 3, 4, 5].map((slotIdx) => (
                    <button
                      key={slotIdx}
                      type="button"
                      onClick={() => {
                        setGallerySlotIndex(slotIdx);
                        setCustomImageUrl(
                          aiStory.photos?.[slotIdx]?.src ||
                          aiStory.gallery?.[slotIdx] ||
                          generateAiStoryImage(aiStory.title, 'gallery', slotIdx, aiStory.year).url
                        );
                      }}
                      className={`rounded-xl py-1.5 text-xs font-bold transition-all ${
                        gallerySlotIndex === slotIdx
                          ? 'bg-crier text-white shadow'
                          : 'text-white/60 hover:text-white'
                      }`}
                    >
                      Slot #{slotIdx + 1}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {imageModalSection === 'people' && (
              <div className="mt-4">
                <label className="text-[11px] font-mono text-white/60 mb-1.5 block">
                  Select Person Portrait to Customize:
                </label>
                <div className="flex rounded-2xl bg-black/40 p-1 border border-white/10 gap-1 overflow-x-auto">
                  {((aiStory.people?.length ? aiStory.people : [{ name: 'Primary Figure', role: 'Leader', line: '', image: aiStory.image }]) as AiStoryPerson[]).slice(0, 4).map((p, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setPersonIndex(idx);
                        setCustomImageUrl(p.image || generateAiStoryImage(aiStory.title, 'people', idx, aiStory.year).url);
                      }}
                      className={`flex-1 min-w-[70px] rounded-xl py-1.5 px-2 text-xs font-bold truncate transition-all ${
                        personIndex === idx
                          ? 'bg-crier text-white shadow'
                          : 'text-white/60 hover:text-white'
                      }`}
                    >
                      {p.name?.split(' ')[0] || `Person ${idx + 1}`}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <p className="mt-3 text-xs text-white/70 leading-relaxed">
              Paste a direct image link or choose one of our AI-generated documentary variations tailored specifically for this story:
            </p>

            <div className="mt-4 space-y-4">
              <div>
                <label className="text-xs font-mono text-white/60">Direct Image URL</label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/... or https://image.pollinations.ai/..."
                  value={customImageUrl}
                  onChange={(e) => setCustomImageUrl(e.target.value)}
                  className="mt-1.5 w-full rounded-xl bg-black/40 border border-white/20 px-3.5 py-2.5 text-xs font-mono text-white placeholder-white/30 focus:outline-none focus:border-crier"
                />
              </div>

              <div>
                <label className="text-xs font-mono text-white/60 mb-2 block">
                  Archival & Documentary Variations for "{aiStory.title}":
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[0, 1, 2, 3].map((variantIdx: number) => {
                    const variantUrl =
                      modalVariations[variantIdx] ||
                      generateAiStoryImage(
                        aiStory.title,
                        imageModalSection || 'documentary',
                        variantIdx + 10,
                        aiStory.year
                      ).url;
                    return (
                      <button
                        key={variantIdx}
                        type="button"
                        onClick={() => handleApplyCustomImage(variantUrl)}
                        className="group relative aspect-video overflow-hidden rounded-xl border border-white/20 hover:border-crier transition-all"
                        title="Click to apply this scene"
                      >
                        <img src={variantUrl} alt="" className="h-full w-full object-cover group-hover:scale-105 transition-transform" />
                        <span className="absolute inset-0 bg-black/30 group-hover:bg-transparent" />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setImageModalSection(null)}
                className="rounded-full bg-white/10 hover:bg-white/20 px-4 py-2 text-xs font-semibold text-white"
              >
                Cancel
              </button>
              <button
                onClick={() => handleApplyCustomImage()}
                className="rounded-full bg-crier hover:bg-crier/90 px-5 py-2 text-xs font-bold text-white shadow"
              >
                Apply Image
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL: INSERT / ADD SECTION ================= */}
      {insertModalIndex !== null && (
        <div className="fixed inset-0 z-[125] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
          <div className="w-full max-w-2xl max-h-[85vh] flex flex-col rounded-3xl bg-[#0f1424] p-6 text-white shadow-2xl border border-white/15">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 flex-none">
              <div className="flex items-center gap-2.5">
                <Layers className="h-5 w-5 text-criersoft" />
                <div>
                  <h3 className="font-tight text-lg font-bold">Add Section to Story</h3>
                  <p className="text-xs text-white/60">
                    Insert a section after position #{insertModalIndex + 1}. Copy and visuals will be automatically tailored.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setInsertModalIndex(null)}
                className="rounded-full p-1.5 text-white/50 hover:bg-white/10 hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 flex-1 overflow-y-auto pr-1 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {templateSections.map((sec) => (
                <button
                  key={sec.id}
                  onClick={() => handleAddSection(insertModalIndex, sec.id)}
                  className="flex flex-col items-start p-3.5 rounded-2xl bg-white/5 hover:bg-crier/20 border border-white/10 hover:border-crier/60 text-left transition-all group"
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="font-tight text-sm font-bold text-white group-hover:text-criersoft">
                      {sec.name}
                    </span>
                    <span className="rounded-full bg-white/10 group-hover:bg-crier px-2.5 py-0.5 text-[10px] font-mono font-bold text-white transition-colors">
                      + Add
                    </span>
                  </div>
                  <p className="text-xs text-white/60 mt-1.5 leading-snug">
                    {sec.description}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL: APPROVE & PUBLISH CONFIRMATION ================= */}
      {showPublishModal && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
          <div className="w-full max-w-md rounded-3xl bg-[#0f1424] p-6 text-white shadow-2xl border border-white/15 text-center">
            {publishSuccess ? (
              <div className="py-6">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 mb-4">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="font-tight text-2xl font-bold">Story Released</h3>
                <p className="mt-2 text-xs text-white/70 leading-relaxed">
                  <strong>{aiStory.title}</strong> is now live in the Towncrier archive.
                  {sentSubscribersCount !== null && sentSubscribersCount > 0 && (
                    <span className="block mt-2 text-emerald-300 font-semibold">
                      Major story launch newsletter sent to {sentSubscribersCount} subscriber{sentSubscribersCount === 1 ? '' : 's'}.
                    </span>
                  )}
                  {effectiveRequesterEmail && (
                    <span className="block mt-1.5 text-emerald-300 font-semibold">
                      Automated notification sent to {effectiveRequesterEmail}.
                    </span>
                  )}
                </p>
                <div className="mt-6 flex justify-center gap-2">
                  <button
                    onClick={() => {
                      setShowPublishModal(false);
                      onClose();
                    }}
                    className="rounded-full bg-crier px-6 py-2.5 text-xs font-bold text-white shadow"
                  >
                    Return to Dashboard
                  </button>
                  <button
                    onClick={() => window.open(`/story/${story.slug}`, '_blank')}
                    className="rounded-full bg-white/10 hover:bg-white/20 px-5 py-2.5 text-xs font-semibold text-white"
                  >
                    View Live Story
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 mb-4">
                  <Globe className="h-7 w-7" />
                </div>
                <h3 className="font-tight text-2xl font-bold">Release to Archive?</h3>
                <p className="mt-2 text-xs text-white/70 leading-relaxed">
                  This will publish <strong>{aiStory.title}</strong> publicly on Towncrier and update its status to Published.
                </p>

                {/* Subscriber Newsletter Broadcast Toggle */}
                <div className="mt-4 rounded-2xl bg-white/5 border border-white/10 p-3.5 text-left">
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={sendSubscriberNewsletter}
                      onChange={(e) => setSendSubscriberNewsletter(e.target.checked)}
                      className="mt-0.5 rounded accent-emerald-500 h-4 w-4"
                    />
                    <div>
                      <span className="text-xs font-bold text-white flex items-center gap-1.5">
                        <Mail className="h-3.5 w-3.5 text-criersoft" />
                        Send newsletter to all active subscribers
                      </span>
                      <p className="text-[11px] text-white/60 mt-0.5 leading-snug">
                        Dispatches the <em>"Drum roll, please: {aiStory.title} is live"</em> email newsletter to all subscribers.
                      </p>
                    </div>
                  </label>
                </div>

                {/* Automated Requester Notification Info */}
                {effectiveRequesterEmail && (
                  <div className="mt-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 p-3.5 text-left">
                    <div className="flex items-start gap-2.5">
                      <Send className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                      <div>
                        <span className="text-xs font-bold text-emerald-300">
                          Automated requester notification enabled
                        </span>
                        <p className="text-[11px] text-white/70 mt-0.5">
                          Automatically dispatches the <em>"You asked. We drummed it up."</em> email with the live story link to <strong>{effectiveRequesterEmail}</strong>.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-6 flex justify-center gap-3">
                  <button
                    onClick={() => setShowPublishModal(false)}
                    disabled={isPublishing}
                    className="rounded-full bg-white/10 hover:bg-white/20 px-5 py-2.5 text-xs font-semibold text-white"
                  >
                    Cancel
                  </button>

                  <button
                    onClick={handleConfirmPublish}
                    disabled={isPublishing}
                    className="rounded-full bg-emerald-500 hover:bg-emerald-600 px-6 py-2.5 text-xs font-bold text-white shadow-lg disabled:opacity-50"
                  >
                    {isPublishing ? 'Publishing…' : 'Confirm & Release'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
      {/* ================= MODAL: REGENERATE STORY CONFIRMATION ================= */}
      {showRegenerateConfirm && (
        <div className="fixed inset-0 z-[125] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
          <div className="w-full max-w-md rounded-3xl bg-[#0f1424] p-6 text-white shadow-2xl border border-white/15 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-400/20 text-amber-400 mb-4">
              <RotateCw className="h-7 w-7" />
            </div>
            <h3 className="font-tight text-2xl font-bold">Regenerate Story?</h3>
            <p className="mt-2 text-xs text-white/70 leading-relaxed">
              This will re-run AI generation for <strong>{aiStory.title || story.title}</strong>, creating fresh historical copy, chapters, timeline, facts, and authentic photography presets.
            </p>

            <div className="mt-6 flex justify-center gap-3">
              <button
                onClick={() => setShowRegenerateConfirm(false)}
                disabled={isRegenerating}
                className="rounded-full bg-white/10 hover:bg-white/20 px-5 py-2.5 text-xs font-semibold text-white"
              >
                Cancel
              </button>

              <button
                onClick={handleConfirmRegenerate}
                disabled={isRegenerating}
                className="rounded-full bg-amber-400 hover:bg-amber-500 px-6 py-2.5 text-xs font-bold text-[#0a0d16] shadow-lg disabled:opacity-50"
              >
                {isRegenerating ? 'Regenerating…' : 'Confirm & Regenerate'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
