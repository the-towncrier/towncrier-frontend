import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Sparkles, ArrowUpRight, Heart, X, Globe } from 'lucide-react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { AiStory, SectionId, TemplateEntry } from '../../types/aiStory';
import { templateSections } from '../templates';
import { assembleSectionPlan, AssembledSectionPlan, classifyStoryArchetype } from '../../services/sectionAssembler';
import { pickNextTemplateFromPool } from '../../services/templateRotator';
import { NarrationProvider } from '../../contexts/NarrationContext';
import { useSound } from '../../contexts/SoundContext';
import { SoundToggle } from '../brand/SoundToggle';
import { SoundscapeId, getRandomSoundscape } from '../../utils/soundscapes';
import { StoryBackBar } from './ExperienceShell';
import { Gangan } from '../mascot/Gangan';
import { GanganGuide } from '../mascot/GanganGuide';
import { SiteFooter } from '../SiteFooter';
import { AnimatedSectionWrapper } from './AnimatedSectionWrapper';
import { normalizeStory } from '../../utils/normalizeStory';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';
import { useAuth } from '../../contexts/AuthContext';
import { useTokens } from '../../contexts/TokenContext';
import { getUserStoriesFromDb, UserStoryRecord } from '../../lib/data';

interface TemplateStoryProps {
  story: AiStory;
  plan?: AssembledSectionPlan;
}

interface LoadedSection {
  sectionId: SectionId;
  entry: TemplateEntry;
}

function getSoundscapeForStory(story: AiStory): SoundscapeId {
  if (story.soundscape) return story.soundscape as SoundscapeId;
  if ((story as any).media?.soundscape) return (story as any).media.soundscape as SoundscapeId;
  const t = (story.title + ' ' + (story.kicker || '') + ' ' + (story.summary || '')).toLowerCase();
  if (/(highlife|bobby benson|olaiya|brass band|dancehall|jazz club)/i.test(t)) return 'highlife';
  if (/(ocean|coast|coastal|atlantic|island|marina|lagoon|port|beach)/i.test(t)) return 'coastal';
  if (/(music|festac|fela|dance|renaissance|culture|kalakuta|afrobeat|groove)/i.test(t)) return 'festival';
  if (/(mountain|mountains|hill|hills|rock|rocks|geology|nature|river|lake|forest|waterfall|idanre|zuma)/i.test(t)) return 'river-bend';
  if (/(war|protest|riot|strike|rebellion|revolution|resistance|uprising)/i.test(t)) return 'epic-march';
  if (/(empire|ancient|benin|kingdom|monarch|oba|kush|mali|mansa)/i.test(t)) return 'ancient-temple';
  if (/(rainforest|jungle|canopy|delta)/i.test(t)) return 'rainforest';
  if (/(monastery|cathedral|sacred|abbey)/i.test(t)) return 'monastery';
  if (/(market|trade|bazaar)/i.test(t)) return 'marketplace';
  if (/(jazz|blues|club|saxophone)/i.test(t)) return 'midnight-jazz';
  if (/(train|railway|locomotive)/i.test(t)) return 'steam-train';
  if (/(archive|book|library|manuscript)/i.test(t)) return 'library-archive';
  if (/(desert|sahara|dune)/i.test(t)) return 'desert';
  if (/(drum|djembe|rhythm|ritual)/i.test(t)) return 'drum-circle';
  if (/(calypso|caribbean|steelpan)/i.test(t)) return 'calypso';
  if (/(lagos|independence|parliament|highway|treaty|capital)/i.test(t)) return 'city';
  return getRandomSoundscape(story.title || story.id || 'towncrier').id;
}

export function TemplateStory({ story, plan }: TemplateStoryProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const sound = useSound();
  const { user, openAuthModal } = useAuth();
  const { useToken, openTokenModal } = useTokens();
  const safeStory = React.useMemo(() => normalizeStory(story), [story]);

  const [communityStories, setCommunityStories] = useState<UserStoryRecord[]>([]);
  const [previewStory, setPreviewStory] = useState<UserStoryRecord | null>(null);

  const hasGenuineJourney = Boolean(
    story.places &&
    story.places.length >= 2 &&
    story.places[0]?.name &&
    story.places[1]?.name &&
    story.places[0].name.toLowerCase().trim() !== story.places[1].name.toLowerCase().trim()
  );

  const [activePlan] = useState<AssembledSectionPlan>(() => {
    if (plan) return plan;
    const archetype = classifyStoryArchetype(story.title, story.summary);
    return assembleSectionPlan(archetype, story.title, {
      hasJourney: hasGenuineJourney,
      hasTransformation: Boolean(story.compare),
    });
  });

  const [loadedSections, setLoadedSections] = useState<LoadedSection[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const storySlug = (story as any).slug || story.id || 'story';
  useSmoothScroll(storySlug);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  const storyForBackBar = React.useMemo(() => ({
    slug: storySlug,
    title: story.title,
    authorName: (story as any).authorName || (story as any).author_name || (story as any).curator,
    authorAvatar: (story as any).authorAvatar || (story as any).author_avatar,
  } as any), [story, storySlug]);

  const ganganScript = React.useMemo(() => ({
    general: [
      `Unfolding the documented history of ${story.short || story.title}.`,
      'Keep scrolling! More archival details ahead.',
      'Notice the details in these archival photographs.',
    ],
    sections: {
      hero: [`Welcome to ${story.title}. Let's dive in.`],
      chapter: ['A new act in the story.', 'History taking shape.'],
      media: ['Watch the archival motion reel unfold.'],
      people: ['The historical figures who lived this moment.'],
      quote: ['A documented voice from the era.'],
      gallery: ['A visual window into this epoch.'],
      compare: ['Look at this: then vs now.'],
      facts: ['Did you know this about the era?'],
      ending: ['The permanent record of history.'],
    },
  }), [story.title, story.short]);

  // Play ambient soundscape tailored to the story's geographical/historical mood
  useEffect(() => {
    if (sound) {
      const sc = getSoundscapeForStory(story);
      sound.playScape(sc);
    }
    return () => {
      if (sound) sound.playScape(null);
    };
  }, [story]);

  // Load other community stories for the ending section
  useEffect(() => {
    let isMounted = true;
    getUserStoriesFromDb()
      .then((records: UserStoryRecord[]) => {
        if (!isMounted) return;
        const currentSlug = (story as any).slug || story.id;
        const published = records.filter(
          (r) => r.slug !== currentSlug && r.title && r.status === 'published'
        );
        const pool = published.length > 0 ? published : records.filter((r) => r.slug !== currentSlug && r.title);
        setCommunityStories(pool.slice(0, 3));
      })
      .catch(() => {});
    return () => {
      isMounted = false;
    };
  }, [story]);

  // Dynamically load the chosen template components for each section in sequence
  useEffect(() => {
    let isMounted = true;

    async function loadAllSections() {
      setIsLoading(true);
      const results: LoadedSection[] = [];

      for (const sectionId of activePlan.sequence) {
        const sectionMeta = templateSections.find((s) => s.id === sectionId);
        if (!sectionMeta) continue;

        try {
          const templates = await sectionMeta.load();
          const targetTemplateId = activePlan.templateChoice[sectionId];

          const matched = pickNextTemplateFromPool(sectionId, templates, {
            hasJourney: hasGenuineJourney,
            preferredId: sectionId === 'media' ? 'video-poster' : (plan ? targetTemplateId : undefined),
          });

          if (matched && isMounted) {
            results.push({ sectionId, entry: matched });
          }
        } catch (e) {
          console.warn(`Failed to load template section: ${sectionId}`, e);
        }
      }

      if (isMounted) {
        setLoadedSections(results);
        setIsLoading(false);
      }
    }

    loadAllSections();
    return () => {
      isMounted = false;
    };
  }, [activePlan]);

  const handleCardClick = (storyRecord: UserStoryRecord) => {
    const isOwner = user && user.id === storyRecord.user_id;
    const isUnlocked = typeof window !== 'undefined' && localStorage.getItem(`unlocked_${storyRecord.slug}`) === 'true';
    if (!isOwner && !isUnlocked) {
      setPreviewStory(storyRecord);
      return;
    }
    navigate(`/story/${storyRecord.slug}?fromTab=community`);
  };

  const handleUnlockAndRead = (storyRecord: UserStoryRecord) => {
    if (!user) {
      setPreviewStory(null);
      openAuthModal('signin');
      return;
    }
    const hasToken = useToken();
    if (hasToken) {
      try {
        localStorage.setItem(`unlocked_${storyRecord.slug}`, 'true');
      } catch {}
      setPreviewStory(null);
      navigate(`/story/${storyRecord.slug}?fromTab=community`);
    } else {
      openTokenModal();
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen w-full flex-col items-center justify-center bg-[#0a0d16] text-white">
        <Gangan size={80} mood="excited" talking />
        <p className="mt-4 font-mono text-xs uppercase tracking-widest text-criersoft">
          Directing layout & scene architecture…
        </p>
      </div>
    );
  }

  const narrationLines = story.media?.transcript?.length ? story.media.transcript : story.body;

  return (
    <NarrationProvider lines={narrationLines} seconds={story.media?.seconds || 120}>
      <article className="relative min-h-screen w-full bg-canvas text-ink overflow-x-hidden">
        {/* Spring Scroll Reading Progress Bar at the Top */}
        <motion.div
          style={{ scaleX: progress }}
          className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-crier"
        />

        {/* Floating Top Navigation Pill Bar matching Published Stories */}
        <StoryBackBar story={storyForBackBar} />

        {/* Dynamic Section Flow with Tailored Entrance Animations */}
        <div className="w-full">
          {loadedSections.map(({ sectionId, entry }, index) => {
            const Component = entry.Component;
            return (
              <AnimatedSectionWrapper
                key={`${sectionId}-${index}`}
                sectionId={sectionId}
                templateId={entry.id}
                className="w-full relative"
              >
                <section id={sectionId} className="tc-story-section-stage w-full relative">
                  <Component story={safeStory} />
                </section>
              </AnimatedSectionWrapper>
            );
          })}
        </div>

        {/* Floating Sound Toggle Pill at Bottom-Right */}
        <div className="fixed bottom-3 right-3 z-50 sm:bottom-6 sm:right-6">
          <SoundToggle />
        </div>

        {/* Floating Gangan Guide Mascot for Desktop */}
        <div className="hidden sm:block">
          <GanganGuide script={ganganScript} mood="excited" />
        </div>

        {/* Community Stories Ending Section */}
        <section className="bg-canvas px-0 pb-0 pt-0 text-ink md:px-4 md:pb-4 md:pt-4">
          <div className="rounded-t-[28px] sm:rounded-[28px] bg-paperwhite px-4 py-12 sm:px-8 sm:py-16 md:px-12 md:py-20">
            <div className="flex flex-col justify-between gap-4 sm:gap-6 md:flex-row md:items-end">
              <h2 className="font-tight text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight">
                Keep going.{' '}
                <span className="font-serif font-normal italic text-stone">
                  Next world: Community stories
                </span>
              </h2>
              <Link
                to="/studio?tab=community#story-library"
                className="inline-flex items-center gap-2 text-sm font-semibold hover:text-crier transition-colors"
              >
                All community stories <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            {communityStories.length > 0 && (
              <ul className="mt-8 sm:mt-10 grid gap-4 md:grid-cols-3">
                {communityStories.map((s) => (
                  <li key={s.slug}>
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => handleCardClick(s)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleCardClick(s);
                      }}
                      className="group relative block aspect-[4/5] overflow-hidden rounded-[20px] sm:rounded-[22px] bg-stone-900 cursor-pointer text-left transition-transform active:scale-[0.99]"
                    >
                      <img
                        src={s.story_data?.image || '/images/stories/research-2000.jpg'}
                        alt={s.title}
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/images/stories/research-2000.jpg';
                        }}
                        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />

                      <span className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-black/60 backdrop-blur-md px-3 py-1 text-[11px] font-mono font-semibold text-criersoft border border-white/10">
                        <Sparkles className="h-3 w-3" />
                        <span>{s.author_name ? `Curated by ${s.author_name}` : 'Community Story'}</span>
                      </span>

                      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
                        <p className="font-mono text-[11px] uppercase tracking-widest text-white/75">
                          {s.story_data?.period || 'Community Archive'}
                        </p>
                        <p className="mt-2 font-tight text-2xl sm:text-3xl font-bold leading-[1.02] tracking-tight">
                          {s.title}
                        </p>
                      </div>
                      <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink transition-transform duration-200 group-hover:rotate-45">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-6 flex flex-col items-start justify-between gap-6 rounded-[20px] sm:rounded-[22px] bg-crier p-6 sm:p-8 text-white md:flex-row md:items-center md:p-10">
              <p className="font-tight text-2xl sm:text-3xl md:text-4xl font-bold leading-tight tracking-tight">
                Learned something? <span className="font-serif font-normal italic">Help us tell the next one.</span>
              </p>
              <div className="flex flex-wrap gap-2.5">
                <Link
                  to="/support"
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-ink px-5 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-semibold text-canvas hover:bg-black transition-colors"
                >
                  <Heart className="h-4 w-4" /> Support
                </Link>
                <Link
                  to="/request"
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white/15 px-5 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-semibold text-white hover:bg-white/25 transition-colors"
                >
                  Request a story
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Global Site Footer */}
        <SiteFooter />

        {/* Community Story Unlock Preview Modal */}
        <AnimatePresence>
          {previewStory && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 sm:p-6 backdrop-blur-sm"
              onClick={() => setPreviewStory(null)}
            >
              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.96 }}
                transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl text-ink"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Controls at top */}
                <div className="absolute top-3.5 right-3.5 z-20 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewStory(null)}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur hover:bg-black/80 transition-colors"
                    aria-label="Close"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Cover Preview */}
                <div className="relative aspect-[16/9] overflow-hidden bg-ink">
                  <img
                    src={previewStory.story_data?.image || '/images/stories/research-2000.jpg'}
                    alt={previewStory.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-white backdrop-blur">
                      <Globe className="h-2.5 w-2.5" /> Community Archive Story
                    </span>
                  </div>
                </div>

                {/* Details & Token Copy */}
                <div className="p-6">
                  <h2 className="font-tight text-xl font-bold text-ink leading-tight">{previewStory.title}</h2>
                  <p className="mt-2 text-xs text-stone leading-relaxed line-clamp-3">
                    {previewStory.story_data?.hook || previewStory.story_data?.summary || 'Interactive historical story.'}
                  </p>

                  {/* Author Info */}
                  <div className="mt-4 flex items-center gap-2 pt-3">
                    <img
                      src={
                        previewStory.author_avatar ||
                        `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(previewStory.author_name || 'Author')}`
                      }
                      alt={previewStory.author_name}
                      className="h-6 w-6 rounded-full object-cover"
                    />
                    <span className="text-xs text-stone">
                      Crafted by <strong className="text-ink">{previewStory.author_name || 'Community Author'}</strong>
                    </span>
                  </div>

                  {/* Token Cost Card */}
                  <div className="mt-4 rounded-2xl bg-canvas p-3.5 text-center">
                    <p className="text-xs text-stone font-medium">
                      <span>🪙 Unlocking this story costs <strong className="text-ink">1 Story Token</strong>.</span>
                    </p>
                  </div>

                  {/* Buttons */}
                  <div className="mt-5 flex gap-2.5">
                    <button
                      type="button"
                      onClick={() => setPreviewStory(null)}
                      className="flex-1 rounded-full bg-canvas py-3 text-xs font-semibold text-ink hover:bg-hair transition-all"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => handleUnlockAndRead(previewStory)}
                      className="flex-1 rounded-full bg-crier py-3 text-xs font-bold text-white hover:bg-crierdeep transition-all active:scale-[0.99]"
                    >
                      Unlock & Read Story
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </article>
    </NarrationProvider>
  );
}
