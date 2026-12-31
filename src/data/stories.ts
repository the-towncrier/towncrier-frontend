import { Story, StoryStatus, StoryTheme } from '../types/story';

/* Calm palette: every story uses one background, one text colour and ONE soft accent. */
const dark: StoryTheme = { bg: '#0f131c', fg: '#f1f2f4', accent: '#9db4f0', muted: '#737c90', surface: '#161b26', onAccent: '#0f131c' };
const navy: StoryTheme = { bg: '#14224d', fg: '#f1f2f4', accent: '#9db4f0', muted: '#8c93ae', surface: '#1b2c5e', onAccent: '#14224d' };
const light: StoryTheme = { bg: '#f1f2f4', fg: '#0f131c', accent: '#1f3c88', muted: '#667085', surface: '#e3e5e9', onAccent: '#ffffff' };

// NOTE: All entries in this array are hand-crafted editorial stories (isCustom: true).
// They have bespoke React components and are NOT editable in the AI Template Studio.
// Any new story you add here must also include `isCustom: true`.
export const stories: Story[] = [
{
  slug: 'night-nigeria-became-independent',
  title: 'The Night Nigeria Became Independent',
  hook: 'Decades of colonial rule, four constitutions, one walkout and enough paperwork to tire anybody. Then the lights went out.',
  summary: 'At midnight in Lagos the floodlights dimmed, one flag came down and another went up. How Nigeria got there, who argued the loudest, and what came after.',
  period: 'October 1, 1960',
  year: 1960,
  categories: ['History', 'Events', 'People'],
  region: 'Nigeria',
  image: "/images/independence/lagos-celebrates-1960.jpg",
  imageAlt: 'Crowds celebrate on the streets of Lagos on Independence Night, October 1960',
  status: 'published',
  readMinutes: 24,
  formats: ['Archival photos', 'Narration', 'Maps', 'Timeline'],
  theme: dark,
  chapters: [],
  reads: 48210,
  published: 'Sep 2026',
  isCustom: true,
},
{
  slug: 'festac-77',
  title: "FESTAC '77",
  hook: 'Four weeks. Tens of thousands of artists. A brand-new theatre shaped like a general’s cap. Lagos threw the biggest party the Black world had ever seen.',
  summary: 'When the world came to Lagos: the festival that was postponed so many times it practically had a loyalty card, and then became legendary.',
  period: 'Jan 15 – Feb 12, 1977',
  year: 1977,
  categories: ['Culture', 'Events'],
  region: 'Nigeria',
  image: "/images/festac/festac-durbar-hero.jpg",
  imageAlt: 'Horsemen charging at the Grand Durbar during FESTAC 77',
  status: 'published',
  readMinutes: 22,
  formats: ['Colour photography', 'Music', 'Posters'],
  theme: navy,
  chapters: [],
  reads: 39122,
  isNew: true,
  published: 'Sep 2026',
  isCustom: true,
},
{
  slug: 'aba-womens-war',
  title: "The Aba Women's War",
  hook: 'It started with one question in a compound in Oloko. By December, tens of thousands of women had shut down colonial rule across the southeast.',
  summary: 'The women who organised, sang, and refused, and why British files called it a “riot” while the women called it a war.',
  period: 'November – December 1929',
  year: 1929,
  categories: ['History', 'People', 'Events'],
  region: 'Nigeria',
  image: "/images/aba/aba-women-procession.jpg",
  imageAlt: 'Archival photograph of Eastern Nigerian women protesting in 1929',
  status: 'published',
  readMinutes: 20,
  formats: ['Maps', 'Documents', 'Archival photos'],
  theme: { bg: '#141a2a', fg: '#eef0f5', accent: '#9db4f0', muted: '#7b8299', surface: '#1b2236', onAccent: '#141a2a' },
  chapters: [],
  reads: 27640,
  isNew: true,
  published: 'Aug 2026',
  isCustom: true,
},
{
  slug: 'how-nollywood-began',
  title: 'How Nollywood Began',
  hook: 'A trader, a pile of blank VHS tapes, and a film about a man who sold his soul for money. Cut to: one of the biggest film industries on Earth.',
  summary: 'From travelling theatre and empty cinemas to Idumota market, Living in Bondage, Netflix deals and one very awkward Oscars moment.',
  period: '1903 – today',
  year: 1992,
  categories: ['Culture', 'People'],
  region: 'Nigeria',
  image: "/images/nollywood/living-in-bondage-vhs.jpg",
  imageAlt: 'Living in Bondage VHS cassette tape beside glowing television',
  status: 'published',
  readMinutes: 21,
  formats: ['Film stills', 'Audio', 'Posters'],
  theme: { ...dark, bg: '#111111', surface: '#1a1a1a' },
  chapters: [],
  reads: 44875,
  isNew: true,
  published: 'Sep 2026',
  isCustom: true,
},
{
  slug: 'story-of-lagos',
  title: 'The Story of Lagos',
  hook: 'Named after a town in Portugal, run by nobody and everybody, and permanently in traffic. How a lagoon island became a megacity.',
  summary: 'Eko, annexation, the Brazilian returnees, highlife nights, oil money, the capital that left, and the city that did not notice.',
  period: '15th century – now',
  year: 1861,
  categories: ['Places', 'History', 'Culture'],
  region: 'Nigeria',
  image: "/images/lagos/lagos-danfo-bus.jpg",
  imageAlt: 'Yellow danfo bus on the bustling streets of Lagos',
  status: 'published',
  readMinutes: 26,
  formats: ['Maps', 'Before & after', 'Street photography'],
  theme: { bg: '#e8e9ec', fg: '#0f131c', accent: '#1f3c88', muted: '#5f6570', surface: '#d9dbe0', onAccent: '#ffffff' },
  chapters: [],
  reads: 51390,
  published: 'Jul 2026',
  isCustom: true,
},
{
  slug: 'great-emu-war',
  title: 'The Great Emu War',
  hook: 'In 1932, Australia sent soldiers with machine guns to fight birds. The birds won.',
  summary: 'Twenty thousand emus, two machine guns, one very frustrated major, and a military campaign nobody wants on their CV.',
  period: 'November 1932',
  year: 1932,
  categories: ['Weird', 'History'],
  region: 'Global',
  image: "/images/stories/emu-desert-flock.jpg",
  imageAlt: 'Flock of emus sprinting across the Western Australian outback',
  status: 'published',
  isNew: true,
  published: 'Sep 2026',
  readMinutes: 12,
  formats: ['Archival photos', 'Documents'],
  theme: dark,
  chapters: ['The Wheat Problem', 'Enter the Major', 'Round One', 'Round Two', 'The Emus Win'],
  reads: 36011,
  isCustom: true,
},
{
  slug: 'groundnut-pyramids',
  title: 'The Groundnut Pyramids of Kano',
  hook: 'Nigeria once had pyramids. They were made of peanuts.',
  summary: 'In the 1960s, sacks of groundnuts were stacked into towering pyramids in Kano, a symbol of an export boom that vanished within a generation.',
  period: '1950s – 1970s',
  year: 1965,
  categories: ['Weird', 'History', 'Places'],
  region: 'Nigeria',
  image: "/images/stories/kano-groundnut-pyramids.jpg",
  imageAlt: 'Giant stepped pyramids built from sacks of groundnuts in Kano',
  status: 'published',
  published: 'Sep 2026',
  readMinutes: 14,
  formats: ['Archival photos', 'Data'],
  theme: light,
  chapters: ['Groundnut Gold', 'How to Build a Peanut Pyramid', 'The Boom', 'Oil Arrives', 'Where Did They Go?'],
  reads: 21870,
  isNew: true,
  isCustom: true,
},
{
  slug: 'operation-keep-right',
  title: 'The Day Nigeria Switched Sides of the Road',
  hook: 'On 2 April 1972, an entire country stopped driving on the left. Overnight.',
  summary: 'Operation Keep Right: the logistics, the posters, the nervous drivers, and how millions of people unlearned a habit in a single morning.',
  period: 'April 2, 1972',
  year: 1972,
  categories: ['Weird', 'Events'],
  region: 'Nigeria',
  image: "/images/keepright-ghana.jpg",
  imageAlt: 'A busy 1972 road with a large Keep Right switch campaign sign',
  status: 'published',
  isNew: true,
  published: 'Sep 2026',
  readMinutes: 10,
  formats: ['Archival photos', 'Posters'],
  theme: { bg: '#e8e9ec', fg: '#0f131c', accent: '#1f3c88', muted: '#5f6570', surface: '#d9dbe0', onAccent: '#ffffff' },
  chapters: ['Why Switch?', 'The Campaign', 'Zero Hour', 'The Morning After'],
  reads: 18402,
  isCustom: true,
},
{
  slug: 'dancing-plague',
  title: 'The Dancing Plague of 1518',
  hook: 'A woman started dancing in Strasbourg. She did not stop. Then hundreds joined her.',
  summary: 'The summer a city could not stop dancing, and the theories (from stress to spiritual panic) that still divide historians.',
  period: 'July 1518',
  year: 1518,
  categories: ['Weird', 'History'],
  region: 'Global',
  image: "/images/stories/dancing-plague-1518.jpg",
  imageAlt: 'Woodcut illustration of townspeople dancing uncontrollably in Strasbourg, 1518',
  status: 'published',
  published: 'Sep 2026',
  readMinutes: 11,
  formats: ['Woodcuts', 'Documents'],
  theme: light,
  chapters: ['Frau Troffea', 'The Crowd Grows', 'Prescription: More Dancing', 'Theories'],
  reads: 29954,
  isCustom: true,
},
{
  slug: 'mansa-musa',
  title: 'Mansa Musa Goes Shopping',
  hook: 'He passed through Cairo in 1324 and gave away so much gold that prices reportedly stayed wobbly for years.',
  summary: 'The Mali emperor’s pilgrimage to Mecca, the caravan, the gold, and how one trip put West Africa on European maps.',
  period: '1324',
  year: 1324,
  categories: ['People', 'History'],
  region: 'Global',
  image: "/images/stories/mansa-caravan-dawn.jpg",
  imageAlt: 'Mansa Musa royal caravan crossing Saharan dunes at sunrise',
  status: 'published',
  isNew: true,
  published: 'Sep 2026',
  readMinutes: 15,
  formats: ['Maps', 'Manuscripts'],
  theme: navy,
  chapters: ['The Empire of Mali', 'The Caravan', 'Cairo', 'The Map'],
  reads: 33207,
  isCustom: true,
},
{
  slug: 'kalakuta-republic',
  title: 'The Kalakuta Republic',
  hook: 'A musician declared his house an independent republic. The government did not find it funny.',
  summary: 'Fela Anikulapo-Kuti, the commune he built in Lagos, the music that came out of it, and the raid of February 1977.',
  period: '1970 – 1977',
  year: 1974,
  categories: ['People', 'Culture'],
  region: 'Nigeria',
  image: "/images/nollywood/fela-kuti.jpg",
  imageAlt: 'Fela Kuti performing on stage',
  status: 'in-research',
  readMinutes: 18,
  formats: ['Music', 'Photographs'],
  theme: dark,
  chapters: ['The Shrine', 'A Republic', 'Zombie', 'February 1977', 'Legacy'],
  reads: 30510,
  isCustom: true,
},
{
  slug: 'funmilayo-ransome-kuti',
  title: 'Funmilayo Ransome-Kuti',
  hook: 'She organized thousands of market women, forced a king into exile, and drove the early fight for freedom.',
  summary: 'The life and defiance of Funmilayo Ransome-Kuti, the Abeokuta Women’s Union, and the tax strikes that shook colonial Nigeria.',
  period: '1900 – 1978',
  year: 1946,
  categories: ['People', 'History', 'Events'],
  region: 'Nigeria',
  image: "/images/independence/funmilayo-ransome-kuti.jpg",
  imageAlt: 'Portrait of activist Funmilayo Ransome-Kuti',
  status: 'in-research',
  readMinutes: 18,
  formats: ['Archival photos', 'Documents', 'Speeches'],
  theme: dark,
  chapters: ['The Abeokuta Market Women', 'Refusing the Tax', 'The King Flees', 'Votes for Women', 'The Legacy'],
  reads: 38450,
  isNew: true,
  isCustom: true,
},
{
  slug: 'herbert-macaulay',
  title: 'Herbert Macaulay, Professional Troublemaker',
  hook: 'Surveyor, engineer, journalist, violinist, and the colonial government’s least favourite person in Lagos.',
  summary: 'The man who founded Nigeria’s first political party and spent decades needling the British in print.',
  period: '1864 – 1946',
  year: 1923,
  categories: ['People', 'History'],
  region: 'Nigeria',
  image: "/images/independence/herbert-macaulay.jpg",
  imageAlt: 'Herbert Macaulay portrait, 1920s',
  status: 'in-research',
  readMinutes: 16,
  formats: ['Portraits', 'Letters'],
  theme: light,
  chapters: ['A Lagos Childhood', 'Plymouth', 'The Lagos Daily News', 'The NNDP', 'Last Tour'],
  reads: 14320,
  isCustom: true,
},
{
  slug: 'general-strike-1945',
  title: 'The Strike That Stopped a Colony',
  hook: 'In 1945, workers put down their tools for over a month. The colonial economy found out who actually ran it.',
  summary: 'Railway workers, postal clerks and dockers versus wartime prices, and the general strike that changed Nigerian politics.',
  period: 'June – August 1945',
  year: 1945,
  categories: ['Events', 'History'],
  region: 'Nigeria',
  image: "/images/independence/lagos-strike-1945.jpg",
  imageAlt: 'Workers marching down a Lagos street holding placards',
  status: 'in-research',
  readMinutes: 13,
  formats: ['Newspapers', 'Photographs'],
  theme: dark,
  chapters: ['Wartime Prices', 'The Ultimatum', 'Shutdown', 'The Settlement'],
  reads: 11209,
  isCustom: true,
},
{
  slug: 'ghost-army',
  title: 'The Ghost Army',
  hook: 'In 1944, a unit of artists fooled the German army with inflatable tanks, fake radio chatter and speakers blasting recorded noise.',
  summary: 'Painters, designers and sound engineers who went to war armed with balloons, and possibly saved thousands of lives.',
  period: '1944 – 1945',
  year: 1944,
  categories: ['Weird', 'History', 'People'],
  region: 'Global',
  image: "/images/stories/research-konga.jpg",
  imageAlt: 'Soldiers easily lifting an inflatable decoy tank',
  status: 'in-research',
  readMinutes: 14,
  formats: ['Archival photos', 'Sound'],
  theme: dark,
  chapters: ['Recruiting Artists', 'Balloon Tanks', 'The Sound Trucks', 'Fooling the Enemy', 'Secret for 50 Years'],
  reads: 27440,
  isCustom: true,
},
{
  slug: 'dream-team-96',
  title: 'Atlanta ’96: The Dream Team',
  hook: 'Nigeria beat Brazil. Then Argentina. Then brought home Africa’s first Olympic football gold.',
  summary: 'Kanu, Okocha, Amokachi and a squad nobody expected to win, in the tournament that made a whole continent scream at its TVs.',
  period: 'July – August 1996',
  year: 1996,
  categories: ['Events', 'People', 'Culture'],
  region: 'Nigeria',
  image: "/images/stories/research-oil.jpg",
  imageAlt: 'A Nigerian football team celebrating an Olympic gold medal',
  status: 'in-research',
  readMinutes: 16,
  formats: ['Photographs', 'Commentary audio'],
  theme: navy,
  chapters: ['The Squad', 'The Group Stage', 'Brazil, 4–3', 'Argentina, 3–2', 'Gold'],
  reads: 41980,
  isNew: true,
  isCustom: true,
},
{
  slug: 'eiffel-tower-con',
  title: 'The Man Who Sold the Eiffel Tower. Twice.',
  hook: 'Victor Lustig convinced scrap dealers Paris was selling its most famous landmark. Then he did it again.',
  summary: 'Forged letters, a hotel suite, a fake government official and the most audacious con in history.',
  period: '1925',
  year: 1925,
  categories: ['Weird', 'People'],
  region: 'Global',
  image: "/images/stories/research-biafra.jpg",
  imageAlt: 'A dapper con man in front of the Eiffel Tower',
  status: 'in-research',
  readMinutes: 11,
  formats: ['Documents', 'Photographs'],
  theme: light,
  chapters: ['The Count', 'The Letter', 'The Sale', 'Encore', 'Alcatraz'],
  reads: 33510,
  isCustom: true,
},
{
  slug: 'sungbos-eredo',
  title: 'Sungbo’s Eredo',
  hook: 'Hidden in a Nigerian forest: a ditch-and-wall system around 160 km long, reportedly bigger by volume than the Great Pyramid. Most people have never heard of it.',
  summary: 'A 160 km system of ditches and walls around Ijebu-Ode, a legendary queen, and one of Africa’s largest ancient monuments.',
  period: 'c. 800 – 1000 AD',
  year: 900,
  categories: ['Places', 'History'],
  region: 'Nigeria',
  image: "/images/stories/mansa-musa-gold.jpg",
  imageAlt: 'A massive ancient earthwork ditch overgrown with rainforest',
  status: 'in-research',
  readMinutes: 13,
  formats: ['Maps', 'Drone footage'],
  theme: dark,
  chapters: ['The Ditch', 'Bilikisu Sungbo', 'How Big?', 'Who Built It', 'Saving It'],
  reads: 19870,
  isNew: true,
  isCustom: true,
},
{
  slug: 'abubakari-voyage',
  title: 'The King Who Sailed Into the Atlantic',
  hook: 'Before Mansa Musa, a Mali king reportedly gave up his throne, launched a fleet westward, and never came back.',
  summary: 'Abubakari II, 2,000 boats, and a legend historians are still arguing about.',
  period: 'c. 1311',
  year: 1311,
  categories: ['People', 'History', 'Weird'],
  region: 'Global',
  image: "/images/stories/research-2000.jpg",
  imageAlt: 'A fleet of West African canoes sailing onto the Atlantic at sunrise',
  status: 'in-research',
  readMinutes: 12,
  formats: ['Manuscripts', 'Maps'],
  theme: navy,
  chapters: ['The Restless King', 'The First Fleet', 'The Second Fleet', 'The Evidence', 'The Debate'],
  reads: 22105,
  isCustom: true,
}];


export const publishedStories = stories.filter((s) => s.status === 'published');

// Dynamic Story Management & Persistence Helpers
const STATUS_OVERRIDES_KEY = 'towncrier_story_status_overrides';
const CUSTOM_STORIES_KEY = 'towncrier_custom_stories';
const LS_USER_STORIES = 'towncrier_user_stories_db';

export const DELETED_STORIES_KEY = 'towncrier_deleted_story_slugs';

export function getDeletedStorySlugs(): string[] {
  try {
    const raw = localStorage.getItem(DELETED_STORIES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function getAllStories(): Story[] {
  let overrides: Record<string, StoryStatus> = {};
  let customStories: Story[] = [];
  const deletedSlugs = new Set(getDeletedStorySlugs());

  try {
    const rawOverrides = localStorage.getItem(STATUS_OVERRIDES_KEY);
    if (rawOverrides) overrides = JSON.parse(rawOverrides);
    const rawCustom = localStorage.getItem(CUSTOM_STORIES_KEY);
    if (rawCustom) {
      // Only include true editorial stories, never community/user-generated stories!
      customStories = JSON.parse(rawCustom).filter((s: Story) => !s.isUserStory && !deletedSlugs.has(s.slug));
    }
  } catch {
    // fallback
  }

  const baseStories = stories
    .filter((s) => !deletedSlugs.has(s.slug))
    .map((s) => ({
      ...s,
      // The server can't hide a story that lives in the code, so a draft there never applies.
      status: overrides[s.slug] === 'draft' ? s.status : overrides[s.slug] || s.status,
    }));

  // Combine editorial base stories and admin custom additions
  const allMap = new Map<string, Story>();
  baseStories.forEach((s) => allMap.set(s.slug, s));

  customStories.forEach((s) => {
    const base = allMap.get(s.slug);
    if (base) {
      if (s.status === 'published') {
        // Explicitly published by admin: updates the live product
        allMap.set(s.slug, {
          ...s,
          status: 'published',
        });
      } else {
        // Unpublished draft / in-research: DO NOT mutate public landing page cards!
        // Preserve clean base story card presentation (image, hook, title, summary),
        // but preserve draft template/ai data internally for admin studio & preview.
        allMap.set(s.slug, {
          ...base,
          soundscape: s.soundscape || base.soundscape,
          aiStoryData: (s as any).aiStoryData,
          templatePlan: (s as any).templatePlan,
        } as any);
      }
    } else {
      allMap.set(s.slug, s);
    }
  });

  return Array.from(allMap.values());
}

export function getStoryBySlug(slug: string): Story | null {
  if (getDeletedStorySlugs().includes(slug)) {
    return null;
  }

  // 1. Look in editorial stories first
  const editorial = getAllStories().find((s) => s.slug === slug);
  if (editorial) return editorial;

  // 2. Look in user stories database
  try {
    const rawUserStories = localStorage.getItem(LS_USER_STORIES);
    if (rawUserStories) {
      const parsedUserStories = JSON.parse(rawUserStories);
      if (Array.isArray(parsedUserStories)) {
        const item = parsedUserStories.find((s: any) => s.slug === slug);
        if (item && item.story_data) {
          const isPub = item.status === 'published';
          return {
            ...item.story_data,
            slug: item.slug,
            status: isPub ? 'published' : 'draft',
            isUserStory: true,
            authorId: item.user_id,
            authorName: item.author_name || item.story_data.authorName || 'Towncrier Patron',
            authorAvatar: item.author_avatar || item.story_data.authorAvatar,
          };
        }
      }
    }
  } catch {}

  return null;
}

export function updateStoryStatus(slug: string, newStatus: StoryStatus): Story[] {
  try {
    const rawOverrides = localStorage.getItem(STATUS_OVERRIDES_KEY);
    const overrides: Record<string, StoryStatus> = rawOverrides ? JSON.parse(rawOverrides) : {};
    overrides[slug] = newStatus;
    localStorage.setItem(STATUS_OVERRIDES_KEY, JSON.stringify(overrides));

    const rawCustom = localStorage.getItem(CUSTOM_STORIES_KEY);
    if (rawCustom) {
      let custom: Story[] = JSON.parse(rawCustom);
      custom = custom.map((s) => (s.slug === slug ? { ...s, status: newStatus } : s));
      localStorage.setItem(CUSTOM_STORIES_KEY, JSON.stringify(custom));
    }

    // Also sync user stories db if present
    const rawUserStories = localStorage.getItem(LS_USER_STORIES);
    if (rawUserStories) {
      let ulist: any[] = JSON.parse(rawUserStories);
      ulist = ulist.map((s) => (s.slug === slug ? { ...s, status: newStatus === 'published' ? 'published' : 'draft', comingSoon: newStatus === 'in-research', updated_at: new Date().toISOString() } : s));
      localStorage.setItem(LS_USER_STORIES, JSON.stringify(ulist));
    }
  } catch (e) {
    console.error('Error updating story status:', e);
  }
  return getAllStories();
}

export function addCustomStory(newStory: Story): Story[] {
  try {
    // If this story was previously marked as deleted, remove it from tombstones
    const deleted = getDeletedStorySlugs();
    if (deleted.includes(newStory.slug)) {
      const filtered = deleted.filter((s) => s !== newStory.slug);
      localStorage.setItem(DELETED_STORIES_KEY, JSON.stringify(filtered));
    }

    const rawCustom = localStorage.getItem(CUSTOM_STORIES_KEY);
    const custom: Story[] = rawCustom ? JSON.parse(rawCustom) : [];
    const existingIdx = custom.findIndex((s) => s.slug === newStory.slug);
    if (existingIdx >= 0) {
      custom[existingIdx] = { ...custom[existingIdx], ...newStory };
    } else {
      custom.unshift(newStory);
    }
    localStorage.setItem(CUSTOM_STORIES_KEY, JSON.stringify(custom));
  } catch (e) {
    console.error('Error adding custom story:', e);
  }
  return getAllStories();
}

export function deleteCustomStory(slug: string): Story[] {
  try {
    // 1. Add to persistent tombstone list so base/hardcoded stories never resurrect
    const deleted = getDeletedStorySlugs();
    if (!deleted.includes(slug)) {
      deleted.push(slug);
      localStorage.setItem(DELETED_STORIES_KEY, JSON.stringify(deleted));
    }

    // 2. Remove from custom editorial stories
    const rawCustom = localStorage.getItem(CUSTOM_STORIES_KEY);
    if (rawCustom) {
      let custom: Story[] = JSON.parse(rawCustom);
      custom = custom.filter((s) => s.slug !== slug);
      localStorage.setItem(CUSTOM_STORIES_KEY, JSON.stringify(custom));
    }

    // 3. Remove from user stories db
    const rawUserStories = localStorage.getItem(LS_USER_STORIES);
    if (rawUserStories) {
      let ulist: any[] = JSON.parse(rawUserStories);
      ulist = ulist.filter((s) => s.slug !== slug);
      localStorage.setItem(LS_USER_STORIES, JSON.stringify(ulist));
    }
  } catch (e) {
    console.error('Error deleting custom story:', e);
  }
  return getAllStories();
}

const CUSTOM_SCRIPTS_KEY = 'towncrier_custom_scripts';

export function saveCustomScript(script: any): void {
  try {
    const raw = localStorage.getItem(CUSTOM_SCRIPTS_KEY);
    const map = raw ? JSON.parse(raw) : {};
    map[script.slug] = script;
    localStorage.setItem(CUSTOM_SCRIPTS_KEY, JSON.stringify(map));
  } catch (e) {
    console.error('Error saving custom script:', e);
  }
}

export function getCustomScript(slug: string): any | null {
  try {
    const raw = localStorage.getItem(CUSTOM_SCRIPTS_KEY);
    if (raw) {
      const map = JSON.parse(raw);
      if (map[slug]) return map[slug];
    }

    const rawUserStories = localStorage.getItem(LS_USER_STORIES);
    if (rawUserStories) {
      const list: any[] = JSON.parse(rawUserStories);
      const found = list.find((s) => s.slug === slug);
      if (found && found.script_data) return found.script_data;
    }

    return null;
  } catch {
    return null;
  }
}