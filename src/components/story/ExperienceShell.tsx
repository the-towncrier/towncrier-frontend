import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowLeftIcon, Share2, Check } from 'lucide-react';
import { StoryEnding } from './StoryEnding';
import { SoundToggle } from '../brand/SoundToggle';
import { TowncrierMark } from '../brand/TowncrierLogo';
import { SiteFooter } from '../SiteFooter';
import { GanganGuide } from '../mascot/GanganGuide';
import { GanganMood } from '../mascot/Gangan';
import { useSound } from '../../contexts/SoundContext';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';
import { SoundscapeId } from '../../utils/soundscapes';
import { themeVars } from '../../utils/theme';
import { ganganStories } from '../../data/ganganLines';
import { Story } from '../../types/story';

interface ExperienceShellProps {
  story: Story;
  soundscape: SoundscapeId;
  soundLabel: string;
  displayFont: string;
  closing: {line: string;sub?: string;};
  mascotMood?: GanganMood;
  showMascot?: boolean;
  children: React.ReactNode;
}

export function ExperienceShell({ story, soundscape, displayFont, closing, mascotMood = 'happy', showMascot = true, children }: ExperienceShellProps) {
  const { playScape } = useSound();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  useSmoothScroll(story.slug);

  useEffect(() => {
    playScape(soundscape);
    return () => playScape(null);
  }, [story.slug, soundscape, playScape]);

  const style = { ...themeVars(story.theme), '--font-display': displayFont } as React.CSSProperties;

  return (
    <div style={style} className="min-h-screen w-full bg-s-bg text-s-fg">
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-s-accent" />
      <StoryBackBar story={story} />

      <main>{children}</main>
      <StoryEnding story={story} line={closing.line} sub={closing.sub} />
      <SiteFooter />

      {showMascot && <div className="hidden sm:block"><GanganGuide key={story.slug} script={ganganStories[story.slug] ?? { general: ['Keep scrolling!'], sections: {} }} mood={mascotMood} /></div>}
      <div className="fixed bottom-3 right-3 z-50 sm:bottom-6 sm:right-6">
        <SoundToggle />
      </div>
    </div>
  );
}

export function StoryBackBar({ story }: { story?: Story }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [showShareModal, setShowShareModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const canGoBack = location.key !== 'default';
  const onBack = (e: React.MouseEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(location.search);
    const fromTab = params.get('fromTab');
    if (fromTab) {
      navigate(`/studio?tab=${fromTab}#story-library`);
    } else if (canGoBack) {
      navigate(-1);
    } else {
      navigate('/studio');
    }
  };

  const handleCopyLink = () => {
    const url = window.location.href.split('?')[0];
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
      setShowShareModal(false);
    }, 1200);
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between p-3 sm:p-4 md:p-6">
        <div className="pointer-events-auto flex items-center gap-2 sm:gap-3">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-canvas/90 py-2 pl-3 pr-4 sm:py-2.5 sm:pl-3.5 sm:pr-5 text-xs sm:text-sm font-semibold text-ink shadow-[0_10px_30px_rgba(0,0,0,0.2)] backdrop-blur transition-transform active:scale-95"
            aria-label="Go back"
          >
            <ArrowLeftIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> Stories
          </button>

          {/* Author Badge if created by user */}
          {story?.authorName && (
            <div className="hidden sm:flex items-center gap-2 rounded-full bg-canvas/90 py-1.5 pl-1.5 pr-3.5 text-xs font-semibold text-ink shadow-[0_10px_30px_rgba(0,0,0,0.2)] backdrop-blur">
              <img
                src={story.authorAvatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${story.authorName}`}
                alt={story.authorName}
                className="h-6 w-6 rounded-full object-cover bg-crierlight"
              />
              <span>Curated by <strong className="text-crier">{story.authorName}</strong></span>
            </div>
          )}
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            onClick={() => setShowShareModal(true)}
            className="flex items-center gap-1.5 rounded-full bg-canvas/90 py-2 px-3 sm:py-2.5 sm:px-4 text-xs sm:text-sm font-semibold text-ink shadow-[0_10px_30px_rgba(0,0,0,0.2)] backdrop-blur transition-transform active:scale-95"
            title="Share this story"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Share</span>
          </button>

          {/* Logo mark — decorative only, no navigation */}
          <span
            aria-hidden="true"
            className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-canvas/90 text-ink backdrop-blur shadow-[0_10px_30px_rgba(0,0,0,0.2)] cursor-default select-none"
          >
            <TowncrierMark className="h-5 w-5 sm:h-6 sm:w-6" />
          </span>
        </div>
      </header>

      {/* Share Modal */}
      {showShareModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setShowShareModal(false)}
        >
          <div
            className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl border border-hair text-ink"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-crierlight">
                  <Share2 className="h-4 w-4 text-crier" />
                </div>
                <h3 className="font-tight text-base font-bold text-ink">Share Story</h3>
              </div>
              <button
                onClick={() => setShowShareModal(false)}
                className="text-stone hover:text-ink transition-colors"
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            <p className="text-xs text-stone mb-3 leading-relaxed">
              Anyone with this link can explore and read this interactive story:
            </p>
            <div className="flex items-center gap-2 rounded-xl border border-hair bg-canvas p-3 mb-4">
              <span className="flex-1 truncate font-mono text-[11px] text-stone">
                {window.location.href.split('?')[0]}
              </span>
            </div>
            <div className="flex gap-2.5">
              <button
                onClick={() => setShowShareModal(false)}
                className="flex-1 rounded-full border border-hair py-2.5 text-xs font-semibold text-ink hover:bg-canvas transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleCopyLink}
                className="flex-1 rounded-full bg-crier py-2.5 text-xs font-bold text-white hover:bg-crierdeep transition-colors"
              >
                {copied ? 'Copied!' : 'Copy Link'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}