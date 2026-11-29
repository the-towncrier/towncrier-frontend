import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { PauseIcon, PlayIcon } from 'lucide-react';
import { ClipFrame } from '../../../types/story';
import { useSound } from '../../../contexts/SoundContext';

interface CaptionItem {
  time?: number;
  text: string;
}

interface SceneClipProps {
  frames?: ClipFrame[];
  videoSrc?: string;
  poster?: string;
  label: string;
  treatment?: 'archival' | 'sepia' | 'none';
  frameMs?: number;
  captions?: CaptionItem[];
}

export function SceneClip({
  frames = [],
  videoSrc,
  poster,
  label,
  treatment = 'none',
  frameMs = 3400,
  captions = [],
}: SceneClipProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const inView = useInView(containerRef, { amount: 0.35 });
  const reduce = useReducedMotion();

  // Story background soundscape controls
  let pauseScape: (() => void) | undefined;
  let resumeScape: (() => void) | undefined;
  try {
    const sound = useSound();
    pauseScape = sound.pauseScape;
    resumeScape = sound.resumeScape;
  } catch {
    // If rendered outside SoundProvider
  }

  const [frameIdx, setFrameIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [progress, setProgress] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);

  // hasVideo is true only if a valid videoSrc was provided and it hasn't errored
  const hasVideo = Boolean(videoSrc && videoSrc.trim().length > 0) && !videoFailed;

  // -------------------------------------------------------------------------
  // VIDEO PLAYBACK: Autoplay with sound when in view & pause background story sound
  // -------------------------------------------------------------------------
  useEffect(() => {
    if (!hasVideo || !videoRef.current) return;

    if (inView && playing) {
      // Pause story ambient soundscape so video audio is clear and prominent
      pauseScape?.();

      videoRef.current.muted = false;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // If browser policy blocks unmuted autoplay without prior gesture,
          // play muted first and immediately unmute on first touch/click/scroll
          if (videoRef.current) {
            videoRef.current.muted = true;
            videoRef.current.play().catch(() => {});

            const unmuteOnInteraction = () => {
              if (videoRef.current) {
                videoRef.current.muted = false;
              }
              window.removeEventListener('click', unmuteOnInteraction);
              window.removeEventListener('touchstart', unmuteOnInteraction);
              window.removeEventListener('scroll', unmuteOnInteraction);
            };
            window.addEventListener('click', unmuteOnInteraction, { once: true, passive: true });
            window.addEventListener('touchstart', unmuteOnInteraction, { once: true, passive: true });
            window.addEventListener('scroll', unmuteOnInteraction, { once: true, passive: true });
          }
        });
      }
    } else {
      videoRef.current.pause();
      // Resume story ambient soundscape when video is out of view or paused
      resumeScape?.();
    }

    return () => {
      // Clean up and ensure story ambient sound resumes when leaving section
      resumeScape?.();
    };
  }, [inView, playing, hasVideo, pauseScape, resumeScape]);

  // ----------------------------------------------------
  // SLIDESHOW MODE: Cycle frames when there is NO video
  // ----------------------------------------------------
  useEffect(() => {
    if (hasVideo || !inView || !playing || frames.length === 0) return;

    const interval = window.setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % frames.length);
    }, frameMs);

    const timer = window.setInterval(() => {
      setElapsed((s) => s + 1);
    }, 1000);

    return () => {
      clearInterval(interval);
      clearInterval(timer);
    };
  }, [inView, playing, frames.length, frameMs, hasVideo]);

  // Video progress listeners
  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const curr = videoRef.current.currentTime;
    const dur = videoRef.current.duration || 1;
    setCurrentTime(curr);
    setProgress((curr / dur) * 100);
  };

  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;
    setDuration(videoRef.current.duration || 0);
  };

  const togglePlay = () => {
    if (hasVideo && videoRef.current) {
      if (playing) {
        videoRef.current.pause();
        setPlaying(false);
        resumeScape?.();
      } else {
        pauseScape?.();
        videoRef.current.muted = false;
        videoRef.current.play().catch(() => {});
        setPlaying(true);
      }
    } else {
      setPlaying((prev) => !prev);
    }
  };

  const handleScrub = (percent: number) => {
    if (hasVideo && videoRef.current && duration > 0) {
      videoRef.current.currentTime = (percent / 100) * duration;
    }
  };



  const cls = treatment === 'archival' ? 'archival' : treatment === 'sepia' ? 'sepia-img' : '';
  const currentFrame = frames[frameIdx] || frames[0];
  const posterImg = poster || currentFrame?.src;

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `00:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const slideTc = `00:${String(Math.floor(elapsed / 60)).padStart(2, '0')}:${String(elapsed % 60).padStart(2, '0')}`;

  return (
    <section className="bg-black px-2 py-2 sm:px-4 sm:py-4 md:px-6 md:py-6">
      <div
        ref={containerRef}
        className="grain relative aspect-[4/5] sm:aspect-video w-full overflow-hidden rounded-[20px] sm:rounded-[28px] md:rounded-[36px] bg-black text-white shadow-2xl border border-white/10"
      >
        {/* ============================================================ */}
        {/* MODE A: VIDEO STREAMING (When video is present)             */}
        {/* ============================================================ */}
        {hasVideo ? (
          <>
            <video
              ref={videoRef}
              src={videoSrc ? encodeURI(videoSrc) : undefined}
              poster={posterImg}
              playsInline
              muted={false}
              loop
              preload="metadata"
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleLoadedMetadata}
              onError={() => setVideoFailed(true)}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${cls}`}
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/60 pointer-events-none" />

            {/* Video Top Header */}
            <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3.5 sm:p-5 md:p-6 font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-white/90">
              <span className="flex items-center gap-2 rounded-full bg-black/50 backdrop-blur-md px-3 py-1 border border-white/10">
                <span
                  className={`h-2 w-2 rounded-full ${
                    playing ? 'animate-pulse bg-crier shadow-[0_0_8px_#2F68FE]' : 'bg-white/40'
                  }`}
                />
                <span className="font-semibold truncate max-w-[200px] sm:max-w-none">{label}</span>
              </span>
              <span className="rounded-full bg-black/50 backdrop-blur-md px-2.5 py-1 font-mono border border-white/10">
                {formatTime(currentTime)} {duration > 0 ? `/ ${formatTime(duration)}` : ''}
              </span>
            </div>



            {/* Video Bottom Control Bar */}
            <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 sm:gap-4 p-3.5 sm:p-5 md:p-6 z-20">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={playing ? 'Pause' : 'Play'}
                className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full bg-white text-black shadow-lg transition-transform active:scale-95 hover:bg-white/90"
              >
                {playing ? (
                  <PauseIcon className="h-4 w-4 sm:h-5 sm:w-5 fill-current" />
                ) : (
                  <PlayIcon className="ml-0.5 h-4 w-4 sm:h-5 sm:w-5 fill-current" />
                )}
              </button>

              <div className="flex-1 flex items-center">
                <div
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const pct = ((e.clientX - rect.left) / rect.width) * 100;
                    handleScrub(pct);
                  }}
                  className="relative h-2 w-full cursor-pointer rounded-full bg-white/20 overflow-hidden group hover:h-2.5 transition-all"
                >
                  <div
                    className="h-full bg-white group-hover:bg-crier transition-all rounded-full"
                    style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
                  />
                </div>
              </div>
            </div>
          </>
        ) : (
          /* ============================================================ */
          /* MODE B: ORIGINAL PHOTO SLIDESHOW (When there is NO video)   */
          /* ============================================================ */
          currentFrame && (
            <>
              <AnimatePresence initial={false}>
                <motion.img
                  key={frameIdx}
                  src={currentFrame.src}
                  alt={currentFrame.alt}
                  initial={{ opacity: 0, scale: 1.12 }}
                  animate={{ opacity: 1, scale: reduce ? 1.12 : 1 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    opacity: { duration: 0.6, ease: 'easeOut' },
                    scale: { duration: frameMs / 1000 + 0.6, ease: 'linear' },
                  }}
                  className={`absolute inset-0 h-full w-full object-cover ${cls}`}
                />
              </AnimatePresence>

              <div className="absolute inset-0 bg-black/25 pointer-events-none" />

              {/* Slideshow Top Header */}
              <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 font-mono text-[11px] uppercase tracking-widest text-white/90 md:p-6">
                <span className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${playing ? 'animate-pulse bg-crier' : 'bg-white/50'}`} />
                  {label}
                </span>
                <span>{slideTc}</span>
              </div>

              {/* Slideshow Original Caption Badge */}
              <AnimatePresence mode="wait">
                {currentFrame.caption && (
                  <motion.p
                    key={`c-${frameIdx}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                    className="absolute bottom-20 left-4 max-w-md bg-black/75 backdrop-blur-sm px-3.5 py-2 text-sm sm:text-base font-medium rounded-xl md:left-6 md:text-lg border border-white/10"
                  >
                    {currentFrame.caption}
                  </motion.p>
                )}
              </AnimatePresence>

              {/* Slideshow Bottom Bar with Segmented Indicators & No Sound Button */}
              <div className="absolute inset-x-0 bottom-0 flex items-center gap-4 p-4 md:p-6 z-20">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={playing ? 'Pause clip' : 'Play clip'}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-black transition-transform duration-150 active:scale-95"
                >
                  {playing ? <PauseIcon className="h-4 w-4" /> : <PlayIcon className="ml-0.5 h-4 w-4" />}
                </button>

                <div className="flex flex-1 gap-1.5">
                  {frames.map((fr, i) => (
                    <button
                      key={fr.src + i}
                      type="button"
                      onClick={() => setFrameIdx(i)}
                      aria-label={`Go to shot ${i + 1}`}
                      className="h-1 sm:h-1.5 flex-1 overflow-hidden rounded-full bg-white/25 hover:bg-white/40 transition-colors"
                    >
                      <span
                        className={`block h-full bg-white transition-[width] duration-300 ${
                          i < frameIdx ? 'w-full' : i === frameIdx ? 'w-1/2' : 'w-0'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </>
          )
        )}
      </div>
    </section>
  );
}