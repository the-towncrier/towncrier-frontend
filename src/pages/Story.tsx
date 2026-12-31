import { Suspense, lazy, useEffect, useState } from 'react';
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom';
import { getStoryBySlug, getCustomScript } from '../data/stories';
import { Story } from '../types/story';
import { storyScripts } from '../data/scripts';
import { Gangan } from '../components/mascot/Gangan';
import { TowncrierMark } from '../components/brand/TowncrierLogo';
import { useAuth } from '../contexts/AuthContext';
import { useTokens } from '../contexts/TokenContext';
import { Sparkles, ArrowLeft, Lock, BookOpen, Globe } from 'lucide-react';
import { getLiveStoryAndScript, publishUserStoryInDb } from '../lib/data';
import { SEOHead } from '../components/SEOHead';

const LOADER_LINES = [
  'Dusting off the archive…',
  'Checking the history books…',
  'Waking up the researchers…',
  'Loading the vibes first.',
  'Almost! Don’t rush history.',
  'Blowing on the tape…',
  'Cross-referencing facts…',
  'This one is worth the wait.',
];

const IndependenceStory = lazy(() => import('../components/story/independence/IndependenceStory').then(m => ({ default: m.IndependenceStory })));
const FestacStory = lazy(() => import('../components/story/festac/FestacStory').then(m => ({ default: m.FestacStory })));
const AbaStory = lazy(() => import('../components/story/aba/AbaStory').then(m => ({ default: m.AbaStory })));
const NollywoodStory = lazy(() => import('../components/story/nollywood/NollywoodStory').then(m => ({ default: m.NollywoodStory })));
const LagosStory = lazy(() => import('../components/story/lagos/LagosStory').then(m => ({ default: m.LagosStory })));
const StoryInResearch = lazy(() => import('../components/story/StoryInResearch').then(m => ({ default: m.StoryInResearch })));
const ScriptStory = lazy(() => import('../components/story/script/ScriptStory').then(m => ({ default: m.ScriptStory })));
const TemplateStory = lazy(() => import('../components/story/TemplateStory').then(m => ({ default: m.TemplateStory })));

function StoryLoader() {
  const [lineIdx, setLineIdx] = useState(() => Math.floor(Math.random() * LOADER_LINES.length));
  const [bounce, setBounce] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setLineIdx((i) => (i + 1) % LOADER_LINES.length);
      setBounce(true);
      window.setTimeout(() => setBounce(false), 400);
    }, 1800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center gap-6 bg-[#0a0d16]">
      <div className="flex flex-col items-center gap-3">
        <div className="mb-1 min-h-[56px] flex items-end">
          <div className="rounded-2xl rounded-bl-sm bg-white px-4 py-2.5 text-sm font-medium text-[#0a0d16] shadow-lg max-w-[220px] text-center leading-snug transition-all duration-300">
            {LOADER_LINES[lineIdx]}
          </div>
        </div>
        <Gangan size={96} mood={bounce ? 'excited' : 'happy'} talking={bounce} label="Gangan loading" />
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/30 mt-2">
          Opening archive
        </p>
      </div>
    </div>
  );
}

export function StoryPage() {
  const { slug = '' } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, adminRole, openAuthModal } = useAuth();
  const { tokens, isUnlimited, ready: tokensReady, isUnlocked, unlockStory, openTokenModal } = useTokens();
  const canGoBack = location.key !== 'default';

  // Seed story + script from every fast-path cache before hitting the backend
  const [story, setStory] = useState<Story | null>(() => {
    // 1. Curated data store
    const curated = getStoryBySlug(slug);
    if (curated) return curated;
    // 2. localStorage fast-path (recently AI-generated stories)
    try {
      const localDb = JSON.parse(localStorage.getItem('towncrier_user_stories_db') || '[]');
      const found = localDb.find((s: any) => s.slug === slug);
      if (found) return found as Story;
    } catch {}
    return null;
  });
  const [activeScript, setActiveScript] = useState<any>(() => {
    const cached = storyScripts[slug] || getCustomScript(slug);
    if (cached) return cached;
    // Check localStorage script cache
    try {
      const localScripts = JSON.parse(localStorage.getItem('towncrier_user_scripts_db') || '[]');
      return localScripts.find((s: any) => s.slug === slug) || null;
    } catch {}
    return null;
  });
  // Only show full-screen loader when there is genuinely NO story yet
  const [isLoadingLive, setIsLoadingLive] = useState(() => !getStoryBySlug(slug));

  const [isPublishing, setIsPublishing] = useState(false);
  const [publishFailed, setPublishFailed] = useState(false);
  const [publishedSuccess, setPublishedSuccess] = useState(false);

  // The server sends only a teaser of a locked story, so ask again when who's reading or what they unlocked changes.
  const accessKey = `${slug}|${user?.id}|${isUnlocked(slug)}`;
  const [loadedKey, setLoadedKey] = useState('');

  // Silently sync from the backend / local archive in background
  // If we already have a cached story, don't block the UI — update quietly
  useEffect(() => {
    let isMounted = true;
    async function loadStory() {
      // Only show full blocking loader if we have nothing cached at all
      if (!story) setIsLoadingLive(true);
      try {
        const { story: liveStory, script: liveScript } = await getLiveStoryAndScript(slug);
        if (!isMounted) return;
        if (liveStory) {
          const base = getStoryBySlug(slug);
          const merged = base ? { ...base, ...liveStory } : liveStory;
          setStory(merged as Story);
          setActiveScript(liveScript || storyScripts[slug] || getCustomScript(slug) || null);
        } else if (!story) {
          // Only fallback-set if we have nothing
          const fallback = getStoryBySlug(slug);
          setStory(fallback || null);
          setActiveScript(storyScripts[slug] || getCustomScript(slug) || null);
        }
      } catch (e) {
        console.warn('Error loading live story:', e);
        if (isMounted && !story) {
          setStory(getStoryBySlug(slug) || null);
          setActiveScript(storyScripts[slug] || getCustomScript(slug) || null);
        }
      } finally {
        if (isMounted) {
          setIsLoadingLive(false);
          setLoadedKey(accessKey);
        }
      }
    }
    loadStory();
    return () => {
      isMounted = false;
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accessKey]);

  if ((isLoadingLive && !story) || (story?.isUserStory && (!tokensReady || loadedKey !== accessKey))) {
    return <StoryLoader />;
  }

  // A draft is private: only a signed-in admin using the dashboard's preview link can open it.
  const isAdminPreview = adminRole !== null && new URLSearchParams(location.search).get('preview') === 'true';
  if (!story || (!story.isUserStory && story.status === 'draft' && !isAdminPreview)) {
    return (
      <main className="flex min-h-screen w-full flex-col items-center justify-center bg-canvas px-5 text-center text-ink">
        <TowncrierMark className="h-16 w-16 text-crier" />
        <h1 className="mt-6 font-tight text-5xl font-bold tracking-tight">Story not found</h1>
        <p className="mt-3 text-stone">This one isn’t in the archive yet.</p>
        <div className="mt-8 flex gap-2">
          <Link to="/" className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-canvas">Back to stories</Link>
          <Link to="/studio" className="rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-[#0a0d16]">Make it with Gangan</Link>
        </div>
      </main>
    );
  }

  // Check if admin is viewing or navigating from admin dashboard
  const searchParams = new URLSearchParams(location.search);
  // Only a signed-in admin may preview drafts or read locked stories for free.
  const isFromAdmin = adminRole !== null;

  // Check if this is a user-created community story that requires 1 token to unlock
  const isAuthor = Boolean(user && story.authorId === user.id);
  const isLocked = story.isUserStory && !isAuthor && !isUnlimited && !isUnlocked(slug) && !isFromAdmin;

  const handleUnlockStory = async () => {
    if (!user) {
      openAuthModal('signin');
      return;
    }
    await unlockStory(slug);
  };

  const handlePublishNow = async () => {
    if (!story) return;
    setIsPublishing(true);
    try {
      if (!(await publishUserStoryInDb(story.slug))) {
        setPublishFailed(true);
        return;
      }
      setPublishFailed(false);
      setStory({ ...story, status: 'published' });
      setPublishedSuccess(true);
      setTimeout(() => setPublishedSuccess(false), 4000);
    } catch (err) {
      console.error('Failed to publish story:', err);
    } finally {
      setIsPublishing(false);
    }
  };

  if (isLocked) {
    return (
      <div className="relative min-h-screen w-full bg-[#070a12] text-white flex flex-col justify-between overflow-hidden">
        {/* Background Artwork */}
        <div className="absolute inset-0 z-0">
          <img
            src={story.image}
            alt={story.title}
            className="h-full w-full object-cover opacity-20 blur-2xl scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070a12] via-[#070a12]/85 to-transparent" />
        </div>

        {/* Top Bar */}
        <header className="relative z-10 flex items-center justify-between p-5 sm:p-7">
          <button
            onClick={() => canGoBack ? navigate(-1) : navigate('/')}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur hover:bg-white/20 transition-all"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
          <span aria-hidden="true" className="cursor-default">
            <TowncrierMark className="h-8 w-8 text-criersoft" />
          </span>
        </header>

        {/* Paywall / Unlock Card */}
        <main className="relative z-10 mx-auto max-w-lg px-5 py-6 text-center flex flex-col items-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-crier/20 text-2xl text-criersoft shadow-xl border border-criersoft/30">
            <Lock className="h-6 w-6 text-criersoft" />
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-semibold text-criersoft mb-3">
            <Sparkles className="h-3.5 w-3.5" /> Community Archive Story
          </div>

          <h1 className="font-tight text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
            {story.title}
          </h1>

          <p className="mt-3 text-sm text-white/70 leading-relaxed max-w-md font-sans">
            {story.summary || story.hook}
          </p>

          {/* Author Badge */}
          {story.authorName && (
            <div className="mt-5 flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 py-1.5 pl-1.5 pr-4 text-xs text-white">
              <img
                src={story.authorAvatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${story.authorName}`}
                alt={story.authorName}
                className="h-7 w-7 rounded-full object-cover border border-white/10 shrink-0"
              />
              <span>Curated by <strong className="text-criersoft">{story.authorName}</strong></span>
            </div>
          )}

          {/* Unlock action card */}
          <div className="mt-7 w-full rounded-3xl border border-white/15 bg-white/[0.04] p-6 shadow-2xl backdrop-blur-xl">
            <p className="text-xs text-white/60 mb-4 font-sans">
              Tokens let you make new stories or unlock stories other readers have made.
              <br />
              Your balance: <strong className="text-white font-bold">{tokens} {tokens === 1 ? 'Token' : 'Tokens'}</strong>.
            </p>

            {!user ? (
              <button
                onClick={() => openAuthModal('signin')}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-crier py-3.5 text-sm font-semibold text-white shadow-lg shadow-crier/20 hover:bg-crierdeep transition-all active:scale-[0.98]"
              >
                <BookOpen className="h-4 w-4" />
                <span>Sign in to Unlock Story (1 Token)</span>
              </button>
            ) : tokens > 0 ? (
              <button
                onClick={handleUnlockStory}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-crier py-3.5 text-sm font-semibold text-white shadow-lg shadow-crier/20 hover:bg-crierdeep transition-all active:scale-[0.98]"
              >
                <BookOpen className="h-4 w-4" />
                <span>Unlock & Read Story (1 Token)</span>
              </button>
            ) : (
              <button
                onClick={openTokenModal}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-crier py-3.5 text-sm font-semibold text-white shadow-lg shadow-crier/20 hover:bg-crierdeep transition-all active:scale-[0.98]"
              >
                <span>🪙 Get Tokens to Unlock Story</span>
              </button>
            )}
          </div>
        </main>

        <footer className="relative z-10 p-5 text-center text-xs text-white/40">
          Towncrier Archive · Independent African History & Culture
        </footer>
      </div>
    );
  }

  return (
    <>
      <SEOHead
        title={story?.title ? `${story.title}${story.year ? ` · ${story.year}` : ''}` : 'Story'}
        description={story?.summary || story?.hook || `Explore the history of ${story?.title || 'this story'} on Towncrier.`}
        image={story?.image || 'https://thetowncrier.fyi/images/festac/queen-idia-mask.jpg'}
        imageAlt={story?.title || 'Towncrier story'}
        type="article"
      />

      {/* Floating Author Controls when reading user-created unpublished draft */}
      {Boolean(story.isUserStory && isAuthor && story.status !== 'published') && (
        <aside aria-label="Draft status banner" className="fixed top-4 left-1/2 -translate-x-1/2 z-[9999] flex items-center gap-3 rounded-full bg-ink/90 backdrop-blur-md px-5 py-2.5 text-white shadow-2xl border border-white/20">
          <span className="flex h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="text-xs font-semibold text-white">Private Draft</span>
          <span className="text-xs text-white/50 hidden sm:inline">· Only visible to you</span>
          <button
            onClick={handlePublishNow}
            disabled={isPublishing}
            className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 hover:bg-emerald-600 px-3.5 py-1 text-xs font-bold text-white transition-all shadow-sm active:scale-95 disabled:opacity-50"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{isPublishing ? 'Publishing…' : publishedSuccess ? 'Published' : publishFailed ? "Couldn't publish. Try again" : 'Publish now'}</span>
          </button>
        </aside>
      )}

      <Suspense fallback={<StoryLoader />}>
        {(() => {
          const isExplicitPreview = adminRole !== null && searchParams.get('preview') === 'true';

          // 1. Only read active living preview draft from localStorage when explicitly previewing (?preview=true)
          const previewDraft = isExplicitPreview
            ? (() => {
                try {
                  const raw = localStorage.getItem(`towncrier_preview_draft_${slug}`);
                  if (raw) return JSON.parse(raw);
                } catch {}
                return null;
              })()
            : null;

          const effectiveStory = previewDraft || story;

          // 2. Isolate Admin Sessions from the Public Website:
          // If an Editorial Story is still 'in-research' ("Coming Soon") and we are NOT on an explicit
          // Admin preview URL (?preview=true), ALWAYS render the public <StoryInResearch /> screen!
          if (!effectiveStory.isUserStory && effectiveStory.status !== 'published' && !isExplicitPreview) {
            return <StoryInResearch story={effectiveStory} />;
          }

          // 3. If story has dynamic template AI data (published or explicitly previewed in Studio), render TemplateStory!
          if ((effectiveStory as any)?.aiStoryData) {
            return (
              <TemplateStory
                story={(effectiveStory as any).aiStoryData}
                plan={(effectiveStory as any).templatePlan}
              />
            );
          }

          // 4. Fallback to hardcoded historical components if no template AI data exists
          switch (effectiveStory.slug) {
            case 'night-nigeria-became-independent':
              return <IndependenceStory story={effectiveStory} />;
            case 'festac-77':
              return <FestacStory story={effectiveStory} />;
            case 'aba-womens-war':
              return <AbaStory story={effectiveStory} />;
            case 'how-nollywood-began':
              return <NollywoodStory story={effectiveStory} />;
            case 'story-of-lagos':
              return <LagosStory story={effectiveStory} />;
            default: {
              const script = activeScript || storyScripts[effectiveStory.slug] || getCustomScript(effectiveStory.slug);
              if (script && (effectiveStory.status === 'published' || isExplicitPreview || (effectiveStory.isUserStory && (isAuthor || isUnlimited)))) {
                return <ScriptStory story={effectiveStory} script={script} />;
              }
              return <StoryInResearch story={effectiveStory} />;
            }
          }
        })()}
      </Suspense>
    </>
  );
}