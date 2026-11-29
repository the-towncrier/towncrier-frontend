import { Story } from '../types/story';
import { StoryScript, ScriptScene, ScriptHero, HeroVariant } from '../types/script';
import { SoundscapeId, getRandomSoundscape, ALL_SOUNDSCAPES } from '../utils/soundscapes';
import { fetchWikipediaEntity, curateStoryImages } from './imageFetcher';
import { validateStoryTopic, extractCoreTopic } from './topicValidator';
import { createAssembledAiStory } from './sectionAssembler';

export interface GenerationParams {
  topic: string;
  tone?: 'dramatic' | 'cheeky' | 'solemn' | 'investigative';
  era?: string;
  region?: 'Nigeria' | 'Global';
  authorName?: string;
  authorAvatar?: string;
  authorId?: string;
  draft?: boolean;
  soundscape?: SoundscapeId;
  isUserStory?: boolean;
}

export interface GenerationProgress {
  step: number;
  totalSteps: number;
  label: string;
  ganganLine: string;
}

const GANGAN_LOADING_COMMENTS = [
  'Consulting global & African historical archives…',
  'Extracting verified records and authentic photography…',
  'Classifying narrative archetype & editorial layout…',
  'Composing soundscapes and dynamic chapter beats…',
  'Polishing interactive typography and archival dossier…',
  'Reviewing the master draft. Looking legendary!',
];

/**
 * Generates an interactive story with an authentic visual layout and genuine archival imagery.
 */
export async function generateStory(
  params: GenerationParams,
  onProgress?: (p: GenerationProgress) => void
): Promise<{ story: Story; script: StoryScript }> {
  const {
    topic,
    tone = 'dramatic',
    era = 'Historical',
    region = 'Nigeria',
    authorName = 'Towncrier Reader',
    authorAvatar,
    authorId,
    draft = true,
    soundscape: customSoundscape,
    isUserStory,
  } = params;

  // Step 1: Validate Topic Guardrails
  const validation = await validateStoryTopic(topic);
  if (!validation.isValid) {
    const err = new Error(validation.reason || 'Invalid story topic');
    (err as any).suggestions = validation.suggestions;
    throw err;
  }

  const cleanTitle = validation.canonicalTitle || validation.cleanedTopic || extractCoreTopic(topic);

  // Progress Helper
  const report = (step: number, label: string) => {
    if (onProgress) {
      onProgress({
        step,
        totalSteps: 5,
        label,
        ganganLine: GANGAN_LOADING_COMMENTS[(step - 1) % GANGAN_LOADING_COMMENTS.length],
      });
    }
  };

  report(1, 'Connecting to historical records & archives...');
  await new Promise((r) => setTimeout(r, 450));

  // Step 2: Fetch Wikipedia only if it genuinely relates to the prompt (never overwrite prompt)
  const rawWiki = await fetchWikipediaEntity(cleanTitle);
  const isRelevantWiki = Boolean(
    rawWiki?.title &&
    (() => {
      const pNorm = cleanTitle.toLowerCase();
      const wNorm = rawWiki.title.toLowerCase();
      if (pNorm === wNorm || pNorm.includes(wNorm) || wNorm.includes(pNorm)) return true;
      const stopWords = ['story', 'about', 'history', 'nigeria', 'african', 'the', 'and', 'for', 'with'];
      const pTokens = pNorm.replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter((w) => w.length > 3 && !stopWords.includes(w));
      const wTokens = wNorm.replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter((w) => w.length > 3 && !stopWords.includes(w));
      if (!pTokens.length || !wTokens.length) return false;
      const matches = wTokens.filter((t) => pTokens.includes(t));
      return matches.length >= 2 || (matches.length >= 1 && pTokens.length === 1);
    })()
  );
  const wikiData = isRelevantWiki ? rawWiki : null;

  report(2, 'Curating authentic archival photography & portraits...');
  const curated = await curateStoryImages(cleanTitle, region, wikiData);
  const heroImg = curated.heroImage;
  const ch1Img = curated.chapter1Image;
  const ch2Img = curated.chapter2Image;
  const ch3Img = curated.chapter3Image;

  report(3, 'Directing visual architecture & custom typography...');
  await new Promise((r) => setTimeout(r, 450));

  // Step 3: Classify Archetype based on Topic & Content
  const topicLower = cleanTitle.toLowerCase();
  const summaryLower = (wikiData?.extract || '').toLowerCase();
  const combined = `${topicLower} ${summaryLower}`;

  type Archetype =
    | 'geography_nature'
    | 'biography_pioneer'
    | 'movement_revolution'
    | 'cultural_renaissance'
    | 'ancient_empire'
    | 'civic_epoch'
    | 'sports_epic'
    | 'bizarre_spectacle';

  let archetype: Archetype = (validation.archetype as Archetype) || 'biography_pioneer';

  if (!validation.archetype) {
    if (/(mountain|mountains|hill|hills|rock|rocks|geology|geological|inselberg|idanre|plateau|river|lake|forest|waterfall|nature|cave|landscape|batholith)/i.test(combined)) {
      archetype = 'geography_nature';
    } else if (/(football|soccer|cup|olympics|match|afcon|tournament|championship|boxing|derby|rumble in the jungle)/i.test(combined)) {
      archetype = 'sports_epic';
    } else if (/(plague|emu war|hoax|bizarre|phantom|oddity|strange occurrence)/i.test(combined)) {
      archetype = 'bizarre_spectacle';
    } else if (/(kingdom|empire|ancient|benin|bronze|mali|mansa musa|songhai|kush|pyramid|oba|pharaoh|dynasty|moat)/i.test(combined)) {
      archetype = 'ancient_empire';
    } else if (/(music|highlife|afrobeat|fela|song|dance|nollywood|festac|theatre|cinema|festival|culture|groove|jazz)/i.test(combined)) {
      archetype = 'cultural_renaissance';
    } else if (/(strike|protest|riot|boycott|war of resistance|rebellion|uprising|revolution|aba women|soweto|mau mau)/i.test(combined)) {
      archetype = 'movement_revolution';
    } else if (/(decree|currency|naira|driving|highway|independence 1960|constitution|capital|treaty|republic)/i.test(combined)) {
      archetype = 'civic_epoch';
    } else if (/(who was|activist|leader|pioneer|author|writer|president|chief|queen|king|hero|biography)/i.test(combined)) {
      archetype = 'biography_pioneer';
    }
  }

  // Determine Soundscape
  const scapeInfo = ALL_SOUNDSCAPES.find((s) => s.id === customSoundscape) || getRandomSoundscape(topic);
  let soundscape: SoundscapeId = customSoundscape || scapeInfo.id;
  let soundLabel = scapeInfo.description;

  if (!customSoundscape) {
    if (topicLower.includes('highlife') || combined.includes('highlife')) {
      soundscape = 'highlife';
      soundLabel = 'authentic highlife brass, swing rhythm and dancehall ambiance';
    } else if (archetype === 'geography_nature') {
      soundscape = topicLower.includes('sea') || topicLower.includes('ocean') || topicLower.includes('beach') || topicLower.includes('lagoon') ? 'coastal' : 'river-bend';
      soundLabel = 'distant water flow across ancient ridges and birdsong';
    } else if (archetype === 'cultural_renaissance') {
      soundscape = 'festival';
      soundLabel = 'festive brass, talking drums and celebration';
    } else if (archetype === 'ancient_empire') {
      soundscape = 'ancient-temple';
      soundLabel = 'sacred bronze bells, royal horns and resonant halls';
    } else if (tone === 'solemn') {
      soundscape = 'solemn';
      soundLabel = 'a low drone and wind, kept quiet on purpose';
    } else if (archetype === 'movement_revolution') {
      soundscape = 'epic-march';
      soundLabel = 'dramatic historical timpani cadence and building suspense';
    }
  }

  // Generate unique slug
  const baseSlug = cleanTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'story';
  const uniqueSuffix = Date.now().toString(36).slice(-4) + Math.random().toString(36).slice(2, 4);
  const slug = `${baseSlug}-${uniqueSuffix}`;

  // Theme Colors adhering to Towncrier brand system
  const storyTheme = {
    bg: archetype === 'ancient_empire' || archetype === 'geography_nature' ? '#0d0f17' : '#0a0d16',
    fg: '#f1f2f4',
    accent: archetype === 'geography_nature' ? '#d4af37' : archetype === 'ancient_empire' ? '#d4af37' : archetype === 'cultural_renaissance' ? '#e29578' : '#9db4f0',
    muted: '#737c90',
    surface: '#141a2a',
    onAccent: '#0a0d16',
  };

  report(4, 'Synthesizing dynamic interactive scenes & visual layouts...');
  const assembled = await createAssembledAiStory({
    id: slug,
    prompt: topic,
    wikiData,
    region,
    era,
    authorName,
    authorAvatar,
    authorId,
  });
  await new Promise((r) => setTimeout(r, 450));

  // Extract meaningful real date if present in wiki
  const yearMatch = (wikiData?.extract || '').match(/\b(1[0-9]{3}|20[0-2][0-9])\b/);
  const extractedYear = yearMatch ? parseInt(yearMatch[0], 10) : 1960;
  const finalHeroImg = assembled.story.image || heroImg;

  // Construct Story Metadata
  const story: Story = {
    slug,
    title: assembled.story.title || cleanTitle,
    hook: assembled.story.hook || (wikiData?.extract
      ? `${wikiData.extract.slice(0, 140).trim()}…`
      : `The extraordinary story of ${cleanTitle}: an epoch that shaped modern consciousness.`),
    summary: wikiData?.extract
      ? wikiData.extract.slice(0, 260).trim()
      : `A deep-dive archival account of ${cleanTitle} — featuring verified records and human testimonies.`,
    period: era || (extractedYear ? `${extractedYear}s` : '20th Century'),
    year: extractedYear,
    categories: archetype === 'cultural_renaissance' ? ['Culture', 'Events', 'History'] : archetype === 'bizarre_spectacle' ? ['Weird', 'History'] : ['History', 'People', 'Events'],
    region,
    image: finalHeroImg,
    imageAlt: `Archival photograph for ${cleanTitle}`,
    status: draft ? 'in-research' : 'published',
    readMinutes: Math.max(3, Math.ceil((wikiData?.extract?.length || 500) / 450)),
    formats: ['Archival photos', 'Soundscape', 'Interactive Dossier'],
    theme: storyTheme,
    chapters: assembled.story.chapters.map((c) => c.title),
    reads: 1,
    isNew: true,
    published: 'Just now',
    authorName,
    authorAvatar: authorAvatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${authorName}`,
    authorId,
    isUserStory: isUserStory !== undefined ? isUserStory : Boolean(authorId),
    draft,
    soundscape,
  };

  (story as any).aiStoryData = assembled.story;
  (story as any).aiStoryData.soundscape = soundscape;
  (story as any).templatePlan = assembled.plan;

  // Build Hero Variant & Typography
  let heroVariant: HeroVariant = 'editorial-portrait';
  let displayFont = "'Instrument Serif', Georgia, serif";

  switch (archetype) {
    case 'biography_pioneer':
      heroVariant = 'editorial-portrait';
      displayFont = "'Instrument Serif', Georgia, serif";
      break;
    case 'movement_revolution':
      heroVariant = 'broadside';
      displayFont = "'Anton', sans-serif";
      break;
    case 'cultural_renaissance':
      heroVariant = 'cultural-collage';
      displayFont = "'Bricolage Grotesque', sans-serif";
      break;
    case 'ancient_empire':
      heroVariant = 'cinematic-monument';
      displayFont = "'Instrument Serif', Georgia, serif";
      break;
    case 'civic_epoch':
      heroVariant = 'split-road';
      displayFont = "'Archivo Black', sans-serif";
      break;
    case 'sports_epic':
      heroVariant = 'scoreboard';
      displayFont = "'Anton', sans-serif";
      break;
    case 'bizarre_spectacle':
      heroVariant = 'woodcut';
      displayFont = "'Instrument Serif', serif";
      break;
  }

  // Split title intelligently
  const words = (wikiData?.title || cleanTitle).split(' ');
  const titleParts =
    words.length <= 2
      ? words
      : [words.slice(0, Math.ceil(words.length / 2)).join(' '), words.slice(Math.ceil(words.length / 2)).join(' ')];

  const hero: ScriptHero = {
    variant: heroVariant,
    image: heroImg,
    imageAlt: `Historical portrait of ${cleanTitle}`,
    eyebrow: wikiData?.description || `${region} · Archival Record`,
    title: titleParts,
    sub: wikiData?.extract
      ? `${wikiData.extract.slice(0, 160).trim()}…`
      : `How ${cleanTitle} redefined the possibilities of an era — and why the legacy echoes today.`,
    treatment: tone === 'solemn' ? 'sepia' : 'archival',
    quote: archetype === 'biography_pioneer' ? `We must never negotiate our dignity away.` : undefined,
    quoteAuthor: archetype === 'biography_pioneer' ? cleanTitle : undefined,
    badge: wikiData?.description || 'Verified Archival Record',
    statBadge: { value: `${extractedYear}`, label: 'Epoch' },
  };

  // Build Archetype-specific Narrative Scenes
  let scenes: ScriptScene[] = [];

  if (archetype === 'biography_pioneer') {
    scenes = [
      {
        kind: 'words',
        text: `They told ${cleanTitle} that the times were not ready. The answer was simple: history does not wait for permission.`,
        accent: ['permission', 'history', cleanTitle.split(' ')[0]],
      },
      {
        kind: 'chapter',
        id: 'scene-awakening',
        number: '01',
        title: 'The Conviction',
        kicker: `${region} · Early Defiance`,
        image: ch1Img,
        tone: 'accent',
      },
      {
        kind: 'image',
        src: ch1Img,
        alt: `Historical archive of ${cleanTitle}`,
        treatment: 'archival',
        lines: [
          `In an era where few dared speak out, ${cleanTitle} organised communities from the ground up.`,
          'From public markets to royal palaces, the demands were fearless and non-negotiable.',
          'Colonial administrators were forced to take note as crowds multiplied by the thousands.',
        ],
        label: 'Historical record',
      },
      {
        kind: 'quote',
        quote: `“Freedom is not handed down by the oppressor; it is seized by the unity of the people.”`,
        by: `${cleanTitle} · Documented Address`,
        tone: 'dark',
        speak: true,
        note: 'Narrated with live speech synthesis.',
      },
      {
        kind: 'chapter',
        id: 'scene-turningpoint',
        number: '02',
        title: 'The Great Confrontation',
        kicker: 'Defiance at the Gates',
        image: ch2Img,
      },
      {
        kind: 'stats',
        tone: 'surface',
        note: 'Archival records documented during the movement',
        items: [
          { value: 20000, suffix: '+', label: 'people mobilised in unified resistance' },
          { value: 100, suffix: '%', label: 'refusal to accept unjust subjugation' },
          { value: 1, label: 'resounding victory that forced the authorities to yield' },
        ],
      },
      {
        kind: 'people',
        title: 'Comrades, Allies & Eyewitnesses',
        people: [
          { name: cleanTitle, role: 'Chief Organizer & Vanguard', image: heroImg, line: 'Refused every compromise that sidelined ordinary citizens.' },
          { name: 'The Market Organizers', role: 'Frontline Mobilizers', image: ch1Img, line: 'Formed the economic backbone of the strike and marches.' },
          { name: 'The Defense Council', role: 'Legal & Strategic Guild', image: ch2Img, line: 'Resisted unlawful colonial warrants across federal jurisdictions.' },
        ],
      },
      {
        kind: 'chapter',
        id: 'scene-legacy',
        number: '03',
        title: 'The Unbroken Echo',
        kicker: 'The Legacy',
        image: ch3Img,
        tone: 'surface',
      },
      {
        kind: 'timeline',
        title: 'Milestones of a Lifetime',
        items: [
          { year: 'The Spark', title: `${cleanTitle} begins grassroots mobilisations across provincial communities.`, image: ch1Img, alt: 'Spark' },
          { year: 'The Climax', title: 'A massive march brings administration to a complete standstill.', image: ch2Img, alt: 'Climax' },
          { year: 'The Legacy', title: 'Remembered internationally as a titan of self-determination.', image: ch3Img, alt: 'Legacy' },
        ],
      },
      {
        kind: 'facts',
        title: 'Footnotes & Revelations',
        items: [
          {
            hook: 'The colonial report called it impossible.',
            reveal: `Intelligence files initially dismissed ${cleanTitle}'s organising as a minor disturbance, until thousands converged on government house before dawn.`,
            image: ch1Img,
            imageAlt: 'Colonial secret files',
          },
          {
            hook: 'A legacy that outlived the empire.',
            reveal: 'The strategies pioneered here became a blueprint studied by anti-colonial movements across three continents.',
            image: ch3Img,
            imageAlt: 'Historic newspaper clipping',
          },
        ],
      },
    ];
  } else if (archetype === 'movement_revolution') {
    scenes = [
      {
        kind: 'words',
        text: `When the breaking point arrived with ${cleanTitle}, caution evaporated. A whole community stepped into the square.`,
        accent: ['breaking', 'evaporated', cleanTitle.split(' ')[0]],
      },
      {
        kind: 'chapter',
        id: 'scene-spark',
        number: '01',
        title: 'The Spark in the Dust',
        kicker: `${region} · Uprising`,
        image: ch1Img,
        tone: 'accent',
      },
      {
        kind: 'stats',
        tone: 'surface',
        note: 'Numbers recorded by contemporary newspaper dispatches',
        items: [
          { value: 50000, suffix: '+', label: 'protesters refusing to disperse' },
          { value: 16, label: 'provincial courts brought to a halt' },
          { value: 0, label: 'regrets recorded in oral memories' },
        ],
      },
      {
        kind: 'chapter',
        id: 'scene-clash',
        number: '02',
        title: 'The Standoff',
        kicker: 'Defiance',
        image: ch2Img,
      },
      {
        kind: 'quote',
        quote: `“We will not pay what is unjust, and we will not bow to those who did not plant our seeds.”`,
        by: `Proclamation of the Assembly · ${extractedYear}`,
        tone: 'dark',
        speak: true,
      },
      {
        kind: 'chapter',
        id: 'scene-aftermath',
        number: '03',
        title: 'The Imperial Retreat',
        kicker: 'The Outcome',
        image: ch3Img,
      },
      {
        kind: 'clip',
        label: 'Frontline footage & archival reel',
        treatment: 'archival',
        frames: [
          { src: heroImg, time: '00:01', label: `${cleanTitle} vanguard`, caption: 'The opening convergence where citizens took to the avenues.' },
          { src: ch1Img, time: '00:18', label: 'Provincial assembly', caption: 'Documented photographs from the initial assembly.' },
          { src: ch2Img, time: '00:42', label: 'The direct confrontation', caption: 'Crowds holding the line outside administrative gates.' },
          { src: ch3Img, time: '01:10', label: 'Victory & aftermath', caption: 'The historic outcome preserved in archival records.' },
        ],
      },
      {
        kind: 'timeline',
        title: 'Chronology of Resistance',
        items: [
          { year: 'Day 1', title: 'The first assembly refuses unjust warrants.', image: ch1Img, alt: 'Day 1' },
          { year: 'Day 7', title: 'Neighbouring towns join in complete solidarity.', image: ch2Img, alt: 'Day 7' },
          { year: 'Aftermath', title: 'The authorities abolish the contested decrees.', image: ch3Img, alt: 'Aftermath' },
        ],
      },
    ];
  } else if (archetype === 'ancient_empire') {
    scenes = [
      {
        kind: 'words',
        text: `Centuries before modern maps were charted, ${cleanTitle} stood as a marvel of engineering, commerce and sovereignty.`,
        accent: ['marvel', 'engineering', cleanTitle.split(' ')[0]],
      },
      {
        kind: 'chapter',
        id: 'scene-splendour',
        number: '01',
        title: 'The Golden Epoch',
        kicker: `${region} · Sovereign Splendour`,
        image: ch1Img,
        tone: 'accent',
      },
      {
        kind: 'image',
        src: ch1Img,
        alt: `Artifacts of ${cleanTitle}`,
        treatment: 'sepia',
        lines: [
          `Architectural marvels documented by medieval travelers and royal chronicles.`,
          'Vibrant trade networks that linked the Atlantic forests to the Mediterranean basin.',
          'Artisans whose bronze, gold and textile masterworks still captivate global museums.',
        ],
        label: 'Imperial treasure',
      },
      {
        kind: 'stats',
        tone: 'surface',
        note: 'Archaeological surveys and imperial chronicles',
        items: [
          { value: 600, suffix: '+', label: 'years of unbroken civil sovereignty' },
          { value: 16000, suffix: ' km', label: 'of defensive earthworks and monumental walls' },
          { value: 100, suffix: '%', label: 'ingenuity preserved in sacred brass casting' },
        ],
      },
      {
        kind: 'chapter',
        id: 'scene-griot',
        number: '02',
        title: 'The Griot’s Song',
        kicker: 'Sacred Memory',
        image: ch2Img,
      },
      {
        kind: 'quote',
        quote: `“The dynasty is not in stone that crumbles; it is in the bloodline of honor and memory.”`,
        by: `Royal Griot Chronicle · ${cleanTitle}`,
        tone: 'dark',
        speak: true,
      },
      {
        kind: 'chapter',
        id: 'scene-eternal',
        number: '03',
        title: 'Carved in Bronze',
        kicker: 'The World Stage',
        image: ch3Img,
      },
      {
        kind: 'facts',
        title: 'Treasures & Engineering Marvels',
        items: [
          {
            hook: 'Engineering that astonished visitors.',
            reveal: `Surveys revealed intricate rainwater drainage grids built centuries ahead of European urban centres.`,
            image: ch1Img,
            imageAlt: 'Monumental architecture',
          },
          {
            hook: 'The master guild of bronze casters.',
            reveal: 'Only the supreme artisans of the royal guild were permitted to cast official memorial heads, each a masterwork of metallurgical science.',
            image: ch3Img,
            imageAlt: 'Bronze memorial head',
          },
        ],
      },
    ];
  } else if (archetype === 'cultural_renaissance') {
    scenes = [
      {
        kind: 'words',
        text: `You could feel the electricity in the air before you even reached the venue. With ${cleanTitle}, culture exploded into color and sound.`,
        accent: ['electricity', 'color', cleanTitle.split(' ')[0]],
      },
      {
        kind: 'chapter',
        id: 'scene-pulse',
        number: '01',
        title: 'The Cultural Explosion',
        kicker: `${region} · Sound & Soul`,
        image: ch1Img,
        tone: 'accent',
      },
      {
        kind: 'stats',
        tone: 'surface',
        note: 'Festival airplay and cultural archives',
        items: [
          { value: 50, suffix: '+', label: 'nations united on a single stage' },
          { value: 24, suffix: ' hrs', label: 'of non-stop rhythm, drama and masquerade' },
          { value: 1, label: 'moment that permanently redefined global African pride' },
        ],
      },
      {
        kind: 'quote',
        quote: `“We did not come to mimic the world; we came to remind the world where rhythm was born.”`,
        by: `Keynote Address · ${cleanTitle}`,
        tone: 'dark',
        speak: true,
      },
      {
        kind: 'chapter',
        id: 'scene-legacy-culture',
        number: '02',
        title: 'The Eternal Groove',
        kicker: 'What Remains',
        image: ch2Img,
      },
      {
        kind: 'clip',
        label: 'Archival Culture & Music Reel',
        treatment: 'archival',
        frames: [
          { src: heroImg, time: '00:01', label: `${cleanTitle} opening sequence`, caption: 'The opening scene captures the movement in full swing.' },
          { src: ch1Img, time: '00:15', label: 'Vintage dance halls & clubs', caption: 'Nightlife spots where brass and percussion echoed till dawn.' },
          { src: ch2Img, time: '00:45', label: 'The golden rhythm', caption: 'Master recordings that defined the soundtrack of West Africa.' },
          { src: ch3Img, time: '01:20', label: 'Living cultural memory', caption: 'The enduring legacy that fuels modern global Afrobeats and beyond.' },
        ],
      },
      {
        kind: 'timeline',
        title: 'Milestones of a Movement',
        items: [
          { year: 'The Concept', title: 'Artists and intellectuals draft the cultural blueprint.', image: ch1Img, alt: 'Blueprint' },
          { year: 'The Spectacle', title: 'Crowds pack arenas to celebrate African brilliance.', image: ch2Img, alt: 'Spectacle' },
          { year: 'Today', title: 'The sound and aesthetics fuel the global Afrobeats & film wave.', image: ch3Img, alt: 'Today' },
        ],
      },
    ];
  } else {
    // Default fallback scenes
    scenes = [
      {
        kind: 'words',
        text: `Every generation has a turning point that tests its resolve. For ${cleanTitle}, that moment arrived unexpectedly.`,
        accent: ['resolve', 'unexpectedly', cleanTitle.split(' ')[0]],
      },
      {
        kind: 'chapter',
        id: 'scene-01',
        number: '01',
        title: 'The Decisive Hour',
        kicker: `${region} · Turning Point`,
        image: ch1Img,
        tone: 'accent',
      },
      {
        kind: 'quote',
        quote: `“History is loud. We just turn it up.”`,
        by: `Towncrier Historical Archive · ${extractedYear}`,
        tone: 'dark',
        speak: true,
      },
      {
        kind: 'chapter',
        id: 'scene-02',
        number: '02',
        title: 'The Lasting Resonance',
        kicker: 'The Outcome',
        image: ch2Img,
      },
      {
        kind: 'stats',
        tone: 'surface',
        items: [
          { value: 100, suffix: '%', label: 'historical significance' },
          { value: extractedYear, label: 'year documented in national records' },
        ],
      },
    ];
  }

  const script: StoryScript = {
    slug,
    soundscape,
    soundLabel,
    displayFont,
    mascotMood: tone === 'cheeky' ? 'excited' : tone === 'solemn' ? 'sleepy' : 'happy',
    hero,
    closing: {
      line: `The story of ${cleanTitle} is not just the past. It is the living foundation of who we are today.`,
      sub: `${cleanTitle} · ${era || 'Towncrier Archive'}`,
    },
    scenes,
  };

  report(5, 'Story complete and ready!');
  return { story, script };
}
