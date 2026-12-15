import { useState, useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useTokens } from '../contexts/TokenContext';
import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { SEOHead } from '../components/SEOHead';
import { Gangan } from '../components/mascot/Gangan';
import { ApiError, userMessage } from '../lib/api';
import { isActiveJob, listStoryJobs, startStoryJob, StoryJob, STORY_JOB_STEPS, waitForStoryJob } from '../lib/storyJobs';
import { updateStoryStatus, deleteCustomStory } from '../data/stories';
import {
  getLiveStoryAndScript,
  getUserStoriesFromDb,
  publishUserStoryInDb,
  setUserStoryStatusInDb,
  deleteUserStoryFromDb,
  UserStoryRecord,
} from '../lib/data';
import { Story } from '../types/story';
import { useSound } from '../contexts/SoundContext';
import { SITE_URL } from '../lib/site';
import {
  ArrowRightIcon,
  BookOpenIcon,
  CheckCircle2Icon,
  FolderOpenIcon,
  GlobeIcon,
  HashIcon,
  LinkIcon,
  LockIcon,
  PlusIcon,
  Share2Icon,
  SparklesIcon,
  Trash2Icon,
  UserIcon,
  XIcon,
  FeatherIcon,
  ZapIcon,
  LandmarkIcon,
  TrophyIcon,
  MusicIcon,
  CrownIcon,
  CoinsIcon,
  MoreVerticalIcon,
} from 'lucide-react';

const INSPIRATION_PROMPTS = [
  { topic: 'Queen Amina of Zazzau', era: '16th Century', tone: 'dramatic', region: 'Nigeria', Icon: FeatherIcon },
  { topic: 'The 1973 Nigerian Oil Boom', era: '1973–1979', tone: 'cheeky', region: 'Nigeria', Icon: ZapIcon },
  { topic: 'The Great Benin Moat & Walls', era: '13th Century', tone: 'solemn', region: 'Nigeria', Icon: LandmarkIcon },
  { topic: '1980 AFCON: Nigeria’s First Trophy', era: 'March 1980', tone: 'dramatic', region: 'Nigeria', Icon: TrophyIcon },
  { topic: 'The Story of Highlife Music in Lagos', era: '1950s–1960s', tone: 'cheeky', region: 'Nigeria', Icon: MusicIcon },
  { topic: 'Mansa Musa’s Golden Pilgrimage', era: '1324', tone: 'dramatic', region: 'Global', Icon: CrownIcon },
];

type StudioTab = 'community' | 'my_stories' | 'my_drafts';

export function GanganStudio() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { user, openAuthModal } = useAuth();
  const { tokens, isUnlimited, refreshTokens, isUnlocked, unlockStory, openTokenModal } = useTokens();

  // Prompt Form State - initial restore from localStorage draft if available
  const [topic, setTopic] = useState(() => {
    try {
      const pendingRaw = localStorage.getItem('towncrier_pending_studio_prompt');
      if (pendingRaw) {
        const parsed = JSON.parse(pendingRaw);
        if (parsed?.topic) return parsed.topic;
      }
      return localStorage.getItem('towncrier_studio_draft_prompt') || '';
    } catch {
      return '';
    }
  });
  const [era, setEra] = useState(() => {
    try {
      const pendingRaw = localStorage.getItem('towncrier_pending_studio_prompt');
      if (pendingRaw) {
        const parsed = JSON.parse(pendingRaw);
        if (parsed?.era) return parsed.era;
      }
      return '';
    } catch {
      return '';
    }
  });
  const [tone, setTone] = useState<'dramatic' | 'cheeky' | 'solemn' | 'investigative'>('dramatic');
  const [region, setRegion] = useState<'Nigeria' | 'Global'>('Nigeria');
  const [showOptionsDrawer, setShowOptionsDrawer] = useState(false);

  // Sync draft topic changes to localStorage so work is never lost
  const handleTopicChange = (val: string) => {
    setTopic(val);
    try {
      localStorage.setItem('towncrier_studio_draft_prompt', val);
    } catch {}
  };

  // Tab State
  const tabParam = searchParams.get('tab') as StudioTab | null;
  const [activeTab, setActiveTab] = useState<StudioTab>(tabParam || 'community');

  useEffect(() => {
    if (tabParam && (tabParam === 'community' || tabParam === 'my_stories' || tabParam === 'my_drafts')) {
      setActiveTab(tabParam);
    }
  }, [tabParam]);

  const handleTabChange = (tab: StudioTab) => {
    setActiveTab(tab);
    setSearchParams({ tab }, { replace: true });
  };

  const [job, setJob] = useState<StoryJob | null>(null);
  const [isStarting, setIsStarting] = useState(false);
  const [overlayHidden, setOverlayHidden] = useState(false);
  const isGenerating = isStarting || isActiveJob(job);
  const progress = STORY_JOB_STEPS[Math.min(Math.max(job?.step || 1, 1), STORY_JOB_STEPS.length) - 1];
  const [generatedResult, setGeneratedResult] = useState<{ story: Story } | null>(null);
  const [showResultModal, setShowResultModal] = useState(false);
  const [previewStory, setPreviewStory] = useState<UserStoryRecord | null>(null);

  const sound = useSound();
  useEffect(() => {
    if (showResultModal && generatedResult && sound) {
      const sc = (generatedResult.story.soundscape as any) || 'night-crowd';
      sound.playScape(sc);
    } else if (previewStory && sound) {
      const sc = (previewStory.story_data?.soundscape as any) || 'night-crowd';
      sound.playScape(sc);
    }
  }, [showResultModal, generatedResult, previewStory]);
  const [isPublished, setIsPublished] = useState(false);
  const [shareSlug, setShareSlug] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(null), 4000);
    return () => clearTimeout(t);
  }, [notice]);
  const [deleteSlug, setDeleteSlug] = useState<string | null>(null);
  const [topicWarning, setTopicWarning] = useState<{ reason: string; suggestions?: string[] } | null>(null);

  // Story lists
  const [allCommunityStories, setAllCommunityStories] = useState<UserStoryRecord[]>([]);
  const [userPersonalStories, setUserPersonalStories] = useState<UserStoryRecord[]>([]);

  // Load community and user stories
  const refreshStories = async () => {
    try {
      const allStories = await getUserStoriesFromDb();
      setAllCommunityStories(allStories.filter((s) => s.status === 'published'));

      if (user?.id) {
        const myStories = await getUserStoriesFromDb(user.id);
        setUserPersonalStories(myStories);
      } else {
        setUserPersonalStories([]);
      }
    } catch (e) {
      console.warn('Error loading studio stories:', e);
    }
  };

  useEffect(() => {
    refreshStories();
  }, [user, generatedResult, isPublished]);

  // Auto-resume generation after sign-in (Google SSO or normal sign in/up)
  useEffect(() => {
    if (!user) return;
    try {
      const queuedRaw = localStorage.getItem('towncrier_pending_studio_prompt');
      if (queuedRaw) {
        localStorage.removeItem('towncrier_pending_studio_prompt');
        const parsed = JSON.parse(queuedRaw);
        if (parsed?.topic && parsed.topic.trim()) {
          setTopic(parsed.topic);
          if (parsed.era) setEra(parsed.era);
          if (parsed.tone) setTone(parsed.tone);
          if (parsed.region) setRegion(parsed.region);
          // Launch generation after state sync
          setTimeout(() => {
            startGeneration(parsed.topic);
          }, 150);
        }
      }
    } catch (err) {
      console.warn('Failed restoring pending prompt from localStorage:', err);
    }
  }, [user]);

  // Follow a job until it ends; the server keeps writing even if the reader leaves, and emails them either way.
  const followJob = async (startedJob: StoryJob, signal?: AbortSignal) => {
    setJob(startedJob);
    const finished = await waitForStoryJob(startedJob.id, setJob, signal);
    if (!finished) return;
    refreshTokens();
    setOverlayHidden(false);
    if (finished.status === 'succeeded' && finished.story_slug) {
      const { story } = await getLiveStoryAndScript(finished.story_slug);
      if (story) {
        setGeneratedResult({ story });
        setShowResultModal(true);
      }
      setTopic('');
      try {
        localStorage.removeItem('towncrier_studio_draft_prompt');
      } catch {
        // Storage can be unavailable (private mode); the prompt just isn't cleared.
      }
      await refreshStories();
    } else if (finished.status === 'rejected') {
      setTopicWarning({ reason: finished.failure_reason, suggestions: finished.suggestions });
    } else {
      setTopicWarning({ reason: `${finished.failure_reason} You haven't been charged a token. Please try again.` });
    }
    setJob(null);
  };

  // Pick up a story that is still being written, e.g. after a reload or coming back from another page.
  useEffect(() => {
    if (!user) return;
    const controller = new AbortController();
    listStoryJobs()
      .then((jobs) => {
        const active = jobs.find((j) => isActiveJob(j) && !j.editorial);
        if (active && !controller.signal.aborted) followJob(active, controller.signal);
      })
      .catch((e) => console.warn('Could not load story jobs:', e));
    return () => controller.abort();
  }, [user?.id]);

  const startGeneration = async (promptTopic: string) => {
    if (!promptTopic.trim() || isGenerating) return;
    setTopicWarning(null);

    if (!user) {
      // Store in localStorage so redirect auth (Google SSO) or normal modal auth preserves it
      try {
        localStorage.setItem(
          'towncrier_pending_studio_prompt',
          JSON.stringify({
            topic: promptTopic.trim(),
            era: era.trim(),
            tone,
            region,
          })
        );
        localStorage.setItem('towncrier_studio_draft_prompt', promptTopic.trim());
      } catch {}
      openAuthModal('signup');
      return;
    }

    if (tokens <= 0 && !isUnlimited) {
      openTokenModal();
      return;
    }

    setIsStarting(true);
    setOverlayHidden(false);
    setGeneratedResult(null);
    setIsPublished(false);
    let started: StoryJob;
    try {
      started = await startStoryJob({ topic: promptTopic.trim(), era: era.trim(), tone, region });
    } catch (e) {
      if (e instanceof ApiError && e.status === 402) {
        openTokenModal();
      } else if (e instanceof ApiError && e.status === 409) {
        setTopicWarning({ reason: 'Gangan is still writing your last story. Wait for it to finish, then try again.' });
      } else {
        setTopicWarning({ reason: userMessage(e, "We couldn't start your story. You haven't been charged a token. Please try again.") });
      }
      return;
    } finally {
      setIsStarting(false);
    }
    refreshTokens();
    try {
      localStorage.removeItem('towncrier_pending_studio_prompt');
    } catch {
      // Storage can be unavailable (private mode); nothing to clean up then.
    }
    await followJob(started);
  };

  const handlePublishToggle = async (slug: string, currentStatus: 'draft' | 'published') => {
    const nextStatus = currentStatus === 'published' ? 'draft' : 'published';
    if (!(await setUserStoryStatusInDb(slug, nextStatus))) {
      setNotice(nextStatus === 'published' ? "We couldn't publish your story. Please try again." : "We couldn't unpublish your story. Please try again.");
      return;
    }
    updateStoryStatus(slug, nextStatus === 'published' ? 'published' : 'in-research');
    if (generatedResult && generatedResult.story.slug === slug) {
      setIsPublished(nextStatus === 'published');
    }
    await refreshStories();
    // Once published take to published tab, once unpublished take to drafts tab
    if (nextStatus === 'published') {
      handleTabChange('my_stories');
    } else {
      handleTabChange('my_drafts');
    }
  };

  const handleDelete = async (slug: string) => {
    deleteCustomStory(slug);
    if (!(await deleteUserStoryFromDb(slug))) {
      setDeleteSlug(null);
      setNotice("We couldn't delete your story. Please try again.");
      return;
    }
    if (generatedResult?.story.slug === slug) setGeneratedResult(null);
    setDeleteSlug(null);
    await refreshStories();
  };

  const handleCopyShareLink = async (slug: string) => {
    const url = `${window.location.origin}/story/${slug}`;
    try {
      await navigator.clipboard.writeText(url);
      setNotice('Link copied.');
    } catch {
      setNotice("We couldn't copy the link. You can copy it from your browser's address bar after opening the story.");
    }
    setShareSlug(null);
  };

  const handleStoryCardClick = (storyRecord: UserStoryRecord) => {
    const isOwner = user && user.id === storyRecord.user_id;
    if (!isOwner && !isUnlocked(storyRecord.slug) && storyRecord.status === 'published' && activeTab === 'community') {
      setPreviewStory(storyRecord);
      return;
    }
    navigate(`/story/${storyRecord.slug}?fromTab=${activeTab}`);
  };

  const handleUnlockAndRead = async (storyRecord: UserStoryRecord) => {
    if (!user) {
      setPreviewStory(null);
      openAuthModal('signin');
      return;
    }
    if ((await unlockStory(storyRecord.slug)) === 'unlocked') {
      setPreviewStory(null);
      navigate(`/story/${storyRecord.slug}?fromTab=${activeTab}`);
    }
  };

  const publishedCommunityStories = allCommunityStories;
  const myPublishedStories = userPersonalStories.filter((s) => s.status === 'published');
  const myDraftsList = userPersonalStories.filter((s) => s.status === 'draft');

  return (
    <div className="min-h-screen w-full bg-ink flex flex-col justify-between selection:bg-crier selection:text-white">
      {notice && (
        <div role="status" aria-live="polite" className="fixed bottom-6 left-1/2 z-[9999] -translate-x-1/2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-ink shadow-2xl">
          {notice}
        </div>
      )}
      <SEOHead
        title="Gangan AI Studio · Turn History into Cinema"
        description="Name any African historical event, legend, figure, or forgotten moment. Gangan will research it and write an interactive story with chapters, pictures and sound."
      />
      {/* Universal Site Header */}
      <SiteHeader />

      {/* Main Studio Viewport */}
      <main className="px-0 pb-0 pt-20 sm:px-3 sm:pb-3 sm:pt-24 md:px-4 md:pb-4 md:pt-28 flex-1">
        <div className="rounded-t-[32px] sm:rounded-[36px] bg-canvas px-4 py-10 sm:px-8 sm:py-16 md:px-12 md:py-20 text-ink space-y-12 sm:space-y-16">
          {/* ========================================================================= */}
          {/* TOP SECTION: MINIMALIST AI PROMPT HERO                                   */}
          {/* ========================================================================= */}
          <section className="mx-auto max-w-3xl text-center flex flex-col items-center pt-2 sm:pt-4">
            {/* Central Gangan Mascot Emblem — borderless & shadowless */}
            <div className="relative mb-5 flex items-center justify-center">
              <div className="flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full bg-white">
                <Gangan size={64} mood={isGenerating ? 'excited' : 'happy'} talking={isGenerating} label="Gangan AI" />
              </div>
            </div>

            {/* Heading */}
            <h1 className="font-tight text-3xl sm:text-5xl font-bold tracking-tight text-ink leading-tight">
              How Can <span className="text-crier">Gangan</span> Help You?
            </h1>
            <p className="mt-2 text-sm sm:text-base text-stone max-w-md mx-auto leading-relaxed">
              Name any African historical event, legend, figure, or forgotten moment. Gangan will research and write an interactive story.
            </p>

            {/* Pill Prompt Bar — clean borderless & shadowless (pops on canvas) */}
            <div className="mt-8 w-full max-w-2xl">
              <div className="relative flex items-center rounded-full bg-white p-1.5 transition-all focus-within:ring-2 focus-within:ring-crier/20">
                {/* Options Toggle Button '+' */}
                <button
                  type="button"
                  onClick={() => setShowOptionsDrawer(!showOptionsDrawer)}
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-all ${
                    showOptionsDrawer
                      ? 'bg-crier text-white rotate-45'
                      : 'bg-canvas text-stone hover:bg-hair hover:text-ink'
                  }`}
                  title="Story options"
                >
                  <PlusIcon className="h-5 w-5" />
                </button>

                {/* Text Input */}
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => handleTopicChange(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !isGenerating && topic.trim()) {
                      startGeneration(topic);
                    }
                  }}
                  disabled={isGenerating}
                  placeholder="Ask Gangan... (e.g., The 1973 Oil Boom, Queen Amina, FESTAC)"
                  className="w-full bg-transparent px-4 py-2.5 text-sm sm:text-base text-ink placeholder:text-stone/40 focus:outline-none disabled:opacity-50 font-tight"
                />

                {/* Submit Button '➔' */}
                <button
                  type="button"
                  onClick={() => startGeneration(topic)}
                  disabled={isGenerating || !topic.trim()}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-crier text-white font-bold hover:bg-crierdeep transition-all active:scale-95 disabled:opacity-40 disabled:hover:scale-100"
                  title="Make story (1 token)"
                >
                  {isGenerating ? (
                    <span className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                  ) : (
                    <ArrowRightIcon className="h-5 w-5" />
                  )}
                </button>
              </div>

            {/* Token Usage Note */}
            <div className="mt-2.5 flex items-center justify-center gap-2 text-xs text-stone font-mono">
              <span className="inline-flex items-center gap-1 text-crier font-semibold">
                <CoinsIcon className="h-3.5 w-3.5" /> 1 Token per interactive story
              </span>
              <span>•</span>
              <span>Your balance: <strong className="text-ink font-bold">{tokens} {tokens === 1 ? 'Token' : 'Tokens'}</strong></span>
            </div>

            {isGenerating && overlayHidden && job && (
              <button
                type="button"
                onClick={() => setOverlayHidden(false)}
                className="mt-3 text-xs text-stone hover:text-ink"
              >
                Gangan is writing “{job.topic}” ({progress.label.replace('…', '').toLowerCase()}). We'll email you when it's ready.
              </button>
            )}

            {/* Topic Warning & Gangan Suggestions */}
            <AnimatePresence>
              {topicWarning && (
                <motion.div
                  initial={{ opacity: 0, y: -8, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: 'auto' }}
                  exit={{ opacity: 0, y: -8, height: 0 }}
                  className="mt-4 w-full max-w-2xl overflow-hidden"
                >
                  <div className="rounded-2xl border border-crier/20 bg-white p-4 sm:p-5 text-left shadow-sm">
                    <div className="flex items-start gap-3">
                      <div className="shrink-0 pt-0.5">
                        <Gangan size={36} mood="excited" label="Gangan suggestion" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs sm:text-sm font-medium text-ink leading-relaxed">
                          {topicWarning.reason}
                        </p>
                        {topicWarning.suggestions && topicWarning.suggestions.length > 0 && (
                          <div className="mt-3">
                            <p className="text-[11px] font-mono uppercase tracking-wider text-stone mb-2">
                              Or try one of these:
                            </p>
                            <div className="flex flex-wrap gap-1.5 sm:gap-2">
                              {topicWarning.suggestions.map((sug) => (
                                <button
                                  key={sug}
                                  type="button"
                                  onClick={() => {
                                    setTopic(sug);
                                    setTopicWarning(null);
                                    startGeneration(sug);
                                  }}
                                  className="rounded-full bg-canvas px-3 py-1 text-xs font-semibold text-ink hover:bg-crier hover:text-white transition-all active:scale-95 border border-hair"
                                >
                                  {sug}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                      <button
                        onClick={() => setTopicWarning(null)}
                        className="text-stone hover:text-ink transition-colors p-1"
                        aria-label="Dismiss"
                      >
                        <XIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>


            {/* Narrative Dials Drawer (Options) — clean borderless & shadowless */}
            <AnimatePresence>
              {showOptionsDrawer && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 overflow-hidden rounded-3xl bg-white p-6 text-left"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-wider text-stone mb-1.5 font-semibold">
                        Era / Year
                      </label>
                      <input
                        type="text"
                        value={era}
                        onChange={(e) => setEra(e.target.value)}
                        placeholder="e.g. 1970s, 16th Century"
                        className="w-full rounded-2xl bg-canvas px-4 py-2.5 text-xs text-ink placeholder:text-stone/40 border-0 focus:outline-none focus:ring-2 focus:ring-crier/20 font-tight"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-wider text-stone mb-1.5 font-semibold">
                        Tone
                      </label>
                      <select
                        value={tone}
                        onChange={(e) => setTone(e.target.value as any)}
                        className="w-full rounded-2xl bg-canvas px-4 py-2.5 text-xs text-ink border-0 focus:outline-none focus:ring-2 focus:ring-crier/20 font-tight"
                      >
                        <option value="dramatic">Dramatic & Epic</option>
                        <option value="cheeky">Cheeky & Snappy</option>
                        <option value="solemn">Solemn & Reverent</option>
                        <option value="investigative">Investigative Deep-Dive</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-wider text-stone mb-1.5 font-semibold">
                        Region Focus
                      </label>
                      <select
                        value={region}
                        onChange={(e) => setRegion(e.target.value as any)}
                        className="w-full rounded-2xl bg-canvas px-4 py-2.5 text-xs text-ink border-0 focus:outline-none focus:ring-2 focus:ring-crier/20 font-tight"
                      >
                        <option value="Nigeria">Nigeria & West Africa</option>
                        <option value="Global">Global / Pan-African</option>
                      </select>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Inspiration Pills — 2 short pills on mobile (the last two), all 6 on desktop */}
            <div className="mt-6">
              {/* Mobile: exactly two short pills side by side (the last two) — borderless & shadowless */}
              <div className="grid grid-cols-2 gap-2 sm:hidden w-full max-w-sm mx-auto px-1">
                {INSPIRATION_PROMPTS.slice(-2).map((p) => (
                  <button
                    key={p.topic}
                    type="button"
                    onClick={() => { handleTopicChange(p.topic); setEra(p.era); setTone(p.tone as any); setRegion(p.region as any); }}
                    className="flex items-center justify-center gap-1.5 rounded-full bg-white px-3.5 py-2.5 text-[11px] font-semibold text-stone hover:text-crier transition-all active:scale-95 w-full"
                  >
                    <p.Icon className="h-3.5 w-3.5 shrink-0 text-crier" />
                    <span className="truncate">{p.topic}</span>
                  </button>
                ))}
              </div>
              {/* Desktop: all 6 as flex-wrap — borderless & shadowless */}
              <div className="hidden sm:flex flex-wrap items-center justify-center gap-2.5">
                {INSPIRATION_PROMPTS.map((p) => (
                  <button
                    key={p.topic}
                    onClick={() => { handleTopicChange(p.topic); setEra(p.era); setTone(p.tone as any); setRegion(p.region as any); }}
                    className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-stone hover:text-crier hover:bg-white/90 transition-all active:scale-95"
                  >
                    <p.Icon className="h-3 w-3 shrink-0 text-crier" />
                    <span>{p.topic}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Result modal and generation modal are rendered at the root level outside main */}

        {/* ========================================================================= */}
        {/* BOTTOM SECTION: CLEAN COMMUNITY & USER SHOWCASE GALLERY                 */}
        {/* ========================================================================= */}
        <section id="story-library" className="space-y-6 scroll-mt-28">
          {/* Gallery Header & Tab Switcher */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
            <div>
              <h2 className="font-tight text-2xl font-bold tracking-tight text-ink">
                Story Library
              </h2>
              <p className="text-xs text-stone mt-0.5">
                Read stories from the community, or manage your own drafts and published stories.
              </p>
            </div>

            {/* Tab Switcher */}
            <div className="flex items-center gap-2 sm:gap-3 flex-wrap sm:flex-nowrap">
              <div className="grid grid-cols-3 w-full sm:w-[460px] rounded-full bg-white p-1 text-xs font-semibold">
              <button
                onClick={() => handleTabChange('community')}
                className={`flex items-center justify-center gap-1.5 rounded-full py-2 px-2 text-center transition-all ${
                  activeTab === 'community'
                    ? 'bg-crier text-white font-bold'
                    : 'text-stone hover:text-ink'
                }`}
              >
                <GlobeIcon className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">Community</span>
                <span className={`rounded-full px-1.5 text-[10px] font-mono shrink-0 ${activeTab === 'community' ? 'bg-white/20 text-white' : 'bg-canvas text-stone'}`}>
                  {publishedCommunityStories.length}
                </span>
              </button>

              <button
                onClick={() => handleTabChange('my_stories')}
                className={`flex items-center justify-center gap-1.5 rounded-full py-2 px-2 text-center transition-all ${
                  activeTab === 'my_stories'
                    ? 'bg-crier text-white font-bold'
                    : 'text-stone hover:text-ink'
                }`}
              >
                <UserIcon className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">My Published</span>
                {user && (
                  <span className={`rounded-full px-1.5 text-[10px] font-mono shrink-0 ${activeTab === 'my_stories' ? 'bg-white/20 text-white' : 'bg-canvas text-stone'}`}>
                    {myPublishedStories.length}
                  </span>
                )}
              </button>

              <button
                onClick={() => handleTabChange('my_drafts')}
                className={`flex items-center justify-center gap-1.5 rounded-full py-2 px-2 text-center transition-all ${
                  activeTab === 'my_drafts'
                    ? 'bg-crier text-white font-bold'
                    : 'text-stone hover:text-ink'
                }`}
              >
                <FolderOpenIcon className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">My Drafts</span>
                {user && (
                  <span className={`rounded-full px-1.5 text-[10px] font-mono shrink-0 ${activeTab === 'my_drafts' ? 'bg-white/20 text-white' : 'bg-canvas text-stone'}`}>
                    {myDraftsList.length}
                  </span>
                )}
              </button>
            </div>
            </div>
          </div>

          {/* TAB 1: COMMUNITY STORIES */}
          {activeTab === 'community' && (
            <div>
              {publishedCommunityStories.length === 0 ? (
                <div className="py-20 flex flex-col items-center text-center rounded-3xl bg-white p-8 sm:p-12">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-crierlight mb-5">
                    <GlobeIcon className="h-7 w-7 text-crier" />
                  </div>
                  <h3 className="font-tight text-lg font-bold text-ink">The archive is waiting</h3>
                  <p className="mt-2 text-sm text-stone max-w-xs leading-relaxed">
                    No community stories yet. Make one with Gangan and publish it for everyone to read.
                  </p>
                  <button
                    onClick={() => document.querySelector<HTMLInputElement>('input[type="text"]')?.focus()}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-crier px-5 py-2.5 text-xs font-bold text-white hover:bg-crierdeep transition-all"
                  >
                    <SparklesIcon className="h-3.5 w-3.5" /> Make the first story
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                  {publishedCommunityStories.map((storyRecord) => (
                    <StoryBrandCard
                      key={storyRecord.slug}
                      storyRecord={storyRecord}
                      isOwner={user?.id === storyRecord.user_id}
                      onRead={() => handleStoryCardClick(storyRecord)}
                      onShare={() => setShareSlug(storyRecord.slug)}
                      onToggleStatus={() => handlePublishToggle(storyRecord.slug, storyRecord.status)}
                      onDelete={() => setDeleteSlug(storyRecord.slug)}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: MY PUBLISHED STORIES */}
          {activeTab === 'my_stories' && (
            <div>
              {!user ? (
                <GuestAuthCard onSignIn={() => openAuthModal('signin')} message="Sign in to view and manage the stories you have published." />
              ) : myPublishedStories.length === 0 ? (
                <div className="py-20 flex flex-col items-center text-center rounded-3xl bg-white p-8 sm:p-12">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-canvas mb-5">
                    <GlobeIcon className="h-7 w-7 text-stone/50" />
                  </div>
                  <h3 className="font-tight text-lg font-bold text-ink">Nothing published yet</h3>
                  <p className="mt-2 text-sm text-stone max-w-xs leading-relaxed">
                    Stories you publish will appear here. Head to your Drafts to publish one, or generate something new above.
                  </p>
                  <button
                    onClick={() => handleTabChange('my_drafts')}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-canvas px-5 py-2.5 text-xs font-bold text-ink hover:bg-hair transition-all"
                  >
                    <FolderOpenIcon className="h-3.5 w-3.5" /> Go to My Drafts
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                  {myPublishedStories.map((storyRecord) => (
                    <StoryBrandCard
                      key={storyRecord.slug}
                      storyRecord={storyRecord}
                      isOwner={true}
                      onRead={() => handleStoryCardClick(storyRecord)}
                      onShare={() => setShareSlug(storyRecord.slug)}
                      onToggleStatus={() => handlePublishToggle(storyRecord.slug, storyRecord.status)}
                      onDelete={() => setDeleteSlug(storyRecord.slug)}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: MY DRAFTS */}
          {activeTab === 'my_drafts' && (
            <div>
              {!user ? (
                <GuestAuthCard onSignIn={() => openAuthModal('signin')} message="Sign in to view your private in-progress drafts." />
              ) : myDraftsList.length === 0 ? (
                <div className="py-20 flex flex-col items-center text-center rounded-3xl bg-white p-8 sm:p-12">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-canvas mb-5">
                    <FolderOpenIcon className="h-7 w-7 text-stone/50" />
                  </div>
                  <h3 className="font-tight text-lg font-bold text-ink">Your drafts folder is empty</h3>
                  <p className="mt-2 text-sm text-stone max-w-xs leading-relaxed">
                    Type any African historical topic above. Gangan will turn it into an interactive story and save it here.
                  </p>
                  <button
                    onClick={() => document.querySelector<HTMLInputElement>('input[type="text"]')?.focus()}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs font-bold text-canvas hover:bg-black transition-all"
                  >
                    <SparklesIcon className="h-3.5 w-3.5" /> Start generating
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                  {myDraftsList.map((storyRecord) => (
                    <StoryBrandCard
                      key={storyRecord.slug}
                      storyRecord={storyRecord}
                      isOwner={true}
                      onRead={() => handleStoryCardClick(storyRecord)}
                      onShare={() => setShareSlug(storyRecord.slug)}
                      onToggleStatus={() => handlePublishToggle(storyRecord.slug, storyRecord.status)}
                      onDelete={() => setDeleteSlug(storyRecord.slug)}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
        </div>
      </main>

      <SiteFooter />

      {/* ===== GENERATION IN PROGRESS MODAL (ROOT-LEVEL VIEWPORT OVERLAY) ===== */}
      <AnimatePresence>
        {isGenerating && !overlayHidden && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 top-0 left-0 right-0 bottom-0 z-[99999] w-screen h-screen flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl"
            >
              <div className="mb-4 flex justify-center">
                <Gangan size={72} mood="excited" talking={true} label="Gangan writing" />
              </div>
              <h3 className="font-tight text-xl font-bold text-ink">
                {progress.label}
              </h3>
              <p className="mt-1 text-xs text-stone font-mono">{progress.ganganLine}</p>

              {/* Progress bar */}
              <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-canvas">
                <div
                  className="h-full bg-crier transition-all duration-300"
                  style={{ width: `${((job?.step || 1) / STORY_JOB_STEPS.length) * 100}%` }}
                />
              </div>
              <p className="mt-5 text-xs text-stone leading-relaxed">
                This takes a minute or two. You can leave this page: we'll email you when your story is ready.
              </p>
              <button
                type="button"
                onClick={() => setOverlayHidden(true)}
                className="mt-3 text-xs font-semibold text-crier hover:underline"
              >
                Keep browsing
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===== POST-GENERATION RESULT MODAL ===== */}
      <AnimatePresence>
        {showResultModal && generatedResult && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 sm:p-6 backdrop-blur-sm"
            onClick={() => setShowResultModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.23,1,0.32,1] }}
              className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              {/* Cover image */}
              <div className="relative aspect-[16/8] overflow-hidden bg-ink">
                <img src={generatedResult.story.image} alt={generatedResult.story.title} className="h-full w-full object-cover opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
                {/* Controls at top */}
                <div className="absolute top-3.5 right-3.5 z-20 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowResultModal(false)}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur hover:bg-black/80 transition-colors"
                    aria-label="Close"
                  >
                    <XIcon className="h-4 w-4" />
                  </button>
                </div>
                {/* Status chip */}
                <div className="absolute bottom-3 left-3">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-white backdrop-blur">
                    <SparklesIcon className="h-2.5 w-2.5" /> New Story · Draft
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h2 className="font-tight text-xl font-bold text-ink leading-tight">{generatedResult.story.title}</h2>
                <p className="mt-1.5 text-xs text-stone leading-relaxed line-clamp-2">{generatedResult.story.hook}</p>

                <div className="mt-6 flex flex-col gap-2.5">
                  <button
                    onClick={() => { setShowResultModal(false); navigate(`/story/${generatedResult.story.slug}`); }}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-crier py-3 text-sm font-bold text-white hover:bg-crierdeep transition-all active:scale-[0.99]"
                  >
                    <BookOpenIcon className="h-4 w-4" /> Read Story
                  </button>
                  <button
                    onClick={() => { handlePublishToggle(generatedResult.story.slug, 'draft'); setShowResultModal(false); }}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-canvas py-3 text-sm font-semibold text-ink hover:bg-hair transition-all active:scale-[0.99]"
                  >
                    <GlobeIcon className="h-4 w-4" /> Publish Now
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===== SHARE MODAL ===== */}
      <AnimatePresence>
        {shareSlug && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setShareSlug(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-crierlight">
                    <Share2Icon className="h-4 w-4 text-crier" />
                  </div>
                  <h3 className="font-tight text-base font-bold text-ink">Share Story</h3>
                </div>
                <button onClick={() => setShareSlug(null)} className="text-stone hover:text-ink transition-colors">
                  <XIcon className="h-4 w-4" />
                </button>
              </div>
              <div className="flex items-center gap-2 rounded-2xl bg-canvas p-3">
                <LinkIcon className="h-3.5 w-3.5 text-stone shrink-0" />
                <span className="flex-1 truncate font-mono text-[11px] text-stone">
                  {window.location.origin}/story/{shareSlug}
                </span>
              </div>
              <div className="mt-4 flex gap-2.5">
                <button
                  onClick={() => setShareSlug(null)}
                  className="flex-1 rounded-full bg-canvas py-2.5 text-xs font-semibold text-ink hover:bg-hair transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleCopyShareLink(shareSlug)}
                  className="flex-1 rounded-full bg-crier py-2.5 text-xs font-bold text-white hover:bg-crierdeep transition-colors"
                >
                  Copy Link
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===== DELETE CONFIRMATION MODAL ===== */}
      <AnimatePresence>
        {deleteSlug && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setDeleteSlug(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 mx-auto mb-4">
                <Trash2Icon className="h-5 w-5 text-rose-600" />
              </div>
              <h3 className="font-tight text-lg font-bold text-ink text-center">Delete this story?</h3>
              <p className="mt-1.5 text-xs text-stone text-center leading-relaxed">This can't be undone. The story will be removed for good.</p>
              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => setDeleteSlug(null)}
                  className="flex-1 rounded-full bg-canvas py-2.5 text-xs font-semibold text-ink hover:bg-hair transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDelete(deleteSlug)}
                  className="flex-1 rounded-full bg-rose-600 py-2.5 text-xs font-bold text-white hover:bg-rose-700 transition-colors"
                >
                  Delete Forever
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===== COMMUNITY STORY UNLOCK PREVIEW MODAL ===== */}
      <AnimatePresence>
        {previewStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 sm:p-6 backdrop-blur-sm"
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
                  <XIcon className="h-4 w-4" />
                </button>
              </div>

              {/* Cover Preview */}
              <div className="relative aspect-[16/9] overflow-hidden bg-ink">
                <img
                  src={previewStory.story_data?.image || '/images/stories/admin-placeholder.jpg'}
                  alt={previewStory.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-3 left-3">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-white backdrop-blur">
                    <GlobeIcon className="h-2.5 w-2.5" /> Community Archive Story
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
                    src={previewStory.author_avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(previewStory.author_name || 'Author')}`}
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
    </div>
  );
}

// ---------------------------------------------------------------------------
// BRAND CARD COMPONENT
// ---------------------------------------------------------------------------
function StoryBrandCard({
  storyRecord,
  isOwner,
  onRead,
  onShare,
  onToggleStatus,
  onDelete,
}: {
  storyRecord: UserStoryRecord;
  isOwner: boolean;
  onRead: () => void;
  onShare: () => void;
  onToggleStatus: () => void;
  onDelete: () => void;
}) {
  const [showOptions, setShowOptions] = useState(false);
  const isPub = storyRecord.status === 'published';
  const coverImage = storyRecord.story_data?.image || '/images/stories/admin-placeholder.jpg';
  const authorAvatar = storyRecord.author_avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(storyRecord.author_name || 'Author')}`;

  return (
    <div
      onClick={onRead}
      className="group relative flex flex-col justify-between overflow-hidden rounded-[28px] bg-white transition-all duration-300 hover:-translate-y-1 cursor-pointer"
    >
      {/* Top Browser Frame Mockup */}
      <div className="relative aspect-[16/10] overflow-hidden bg-ink/5">
        {/* Browser Mockup Header */}
        <div className="absolute top-0 inset-x-0 z-10 flex items-center justify-between px-3 py-1.5 bg-white/90 backdrop-blur-md">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400" />
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
          </div>
          <span className="font-mono text-[9px] text-stone truncate max-w-[130px]">
            {SITE_URL.replace(/^https?:\/\//, '')}/story/{storyRecord.slug}
          </span>
          <div className="w-6" />
        </div>

        {/* Thumbnail Image */}
        <img
          src={coverImage}
          alt={storyRecord.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 pt-5"
          onError={(e) => { (e.target as HTMLImageElement).src = '/images/stories/admin-placeholder.jpg'; }}
        />

        {/* Status Tag */}
        <div className="absolute bottom-2.5 left-2.5 z-10">
          {isPub ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-crier px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-white">
              <CheckCircle2Icon className="h-2.5 w-2.5" /> Published
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-ink px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-canvas">
              <LockIcon className="h-2.5 w-2.5" /> Draft
            </span>
          )}
        </div>

        {/* Hover Open Overlay */}
        <div className="absolute inset-0 bg-ink/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4 z-20 pointer-events-none">
          <span className="flex items-center gap-1.5 rounded-full bg-crier px-4 py-2 text-xs font-semibold text-white">
            <BookOpenIcon className="h-3.5 w-3.5" /> Open Story
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-4 flex flex-col justify-between flex-1">
        <div>
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-tight text-sm font-bold text-ink group-hover:text-crier transition-colors truncate flex items-center gap-1">
              <HashIcon className="h-3.5 w-3.5 text-crier shrink-0" />
              <span className="truncate">{storyRecord.title}</span>
            </h3>
            <span className="h-2 w-2 rounded-full bg-crier shrink-0" />
          </div>
          <p className="mt-1 text-xs text-stone line-clamp-2 leading-relaxed">
            {storyRecord.story_data?.hook || storyRecord.story_data?.summary || 'Interactive historical story.'}
          </p>
        </div>

        {/* Bottom Author + Actions */}
        <div className="mt-4 pt-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <img src={authorAvatar} alt={storyRecord.author_name} className="h-5 w-5 rounded-full object-cover shrink-0" />
            <span className="text-[11px] text-stone truncate font-medium max-w-[90px]">{storyRecord.author_name || 'Reader'}</span>
          </div>

          <div className="flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
            {/* Draft: Publish Now button and delete icon beside it in its pill */}
            {isOwner && !isPub && (
              <div className="inline-flex items-center rounded-full bg-canvas p-1">
                <button
                  onClick={onToggleStatus}
                  className="flex items-center gap-1 rounded-full bg-crier px-2.5 py-1 text-[10px] font-bold text-white hover:bg-crierdeep transition-colors"
                >
                  <GlobeIcon className="h-3 w-3" /> Publish Now
                </button>
                <button
                  onClick={onDelete}
                  title="Delete Draft"
                  className="flex h-6 w-6 items-center justify-center rounded-full text-rose-500 hover:bg-rose-50 transition-colors ml-0.5"
                >
                  <Trash2Icon className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {/* Published story owned by user: Unpublish button and options button dropdown for Share & Delete */}
            {isOwner && isPub && (
              <div className="relative inline-flex items-center rounded-full bg-canvas p-1">
                <button
                  onClick={onToggleStatus}
                  title="Unpublish story"
                  className="flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold text-stone hover:bg-white hover:text-ink transition-colors"
                >
                  <LockIcon className="h-3 w-3" /> Unpublish
                </button>
                <button
                  onClick={() => setShowOptions(!showOptions)}
                  title="More options"
                  className="flex h-6 w-6 items-center justify-center rounded-full text-stone hover:bg-white hover:text-ink transition-colors ml-0.5"
                >
                  <MoreVerticalIcon className="h-3.5 w-3.5" />
                </button>

                {/* Options Dropdown */}
                {showOptions && (
                  <div
                    className="absolute right-0 bottom-full mb-1.5 w-32 rounded-2xl bg-white p-1.5 shadow-lg z-30 space-y-0.5"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      onClick={() => {
                        setShowOptions(false);
                        onShare();
                      }}
                      className="flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-[11px] font-medium text-stone hover:bg-canvas hover:text-ink transition-colors text-left"
                    >
                      <Share2Icon className="h-3.5 w-3.5 text-crier" /> Share
                    </button>
                    <button
                      onClick={() => {
                        setShowOptions(false);
                        onDelete();
                      }}
                      className="flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-[11px] font-medium text-rose-600 hover:bg-rose-50 transition-colors text-left"
                    >
                      <Trash2Icon className="h-3.5 w-3.5" /> Delete
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Community stories not owned by user: show Share button */}
            {!isOwner && isPub && (
              <button
                onClick={onShare}
                title="Share this community story"
                className="flex items-center gap-1 rounded-full bg-canvas px-3 py-1.5 text-[10px] font-semibold text-stone hover:bg-white hover:text-ink transition-colors"
              >
                <Share2Icon className="h-3 w-3 text-crier" /> Share
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function GuestAuthCard({ onSignIn, message }: { onSignIn: () => void; message: string }) {
  return (
    <div className="py-20 flex flex-col items-center text-center rounded-3xl bg-white p-8 sm:p-12 w-full">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-canvas mb-5">
        <LockIcon className="h-7 w-7 text-stone/50" />
      </div>
      <h3 className="font-tight text-lg font-bold text-ink">Sign In Required</h3>
      <p className="mt-2 text-sm text-stone max-w-xs mx-auto leading-relaxed">{message}</p>
      <button
        onClick={onSignIn}
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-crier px-6 py-2.5 text-xs font-semibold text-white hover:bg-crierdeep transition-all"
      >
        Sign In / Create Account
      </button>
    </div>
  );
}
