import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Gangan, GanganMood } from './Gangan';
import { SpeechBubble } from './SpeechBubble';
import { useSound } from '../../contexts/SoundContext';
import { GanganStoryScript } from '../../data/ganganLines';

interface GanganGuideProps {
  script: GanganStoryScript;
  mood?: GanganMood;
}

const MUTED_LINES = ['Sound’s off. I’ll drum quietly.', 'Shh. I’m in library mode.'];

/**
 * Floating story guide. Pops up with a cheeky line whenever the reader enters a new
 * chapter, and serves a fresh line on every tap.
 */
export function GanganGuide({ script, mood = 'happy' }: GanganGuideProps) {
  const { enabled, cue } = useSound();
  const [section, setSection] = useState('hero');
  const [line, setLine] = useState(() => (script.sections.hero ?? script.general)[0]);
  const [show, setShow] = useState(false);
  const [tapMood, setTapMood] = useState<GanganMood | null>(null);
  const counters = useRef<Record<string, number>>({});
  const lastLine = useRef(line);

  const pool = (id: string) => [...(script.sections[id] ?? []), ...script.general];

  const nextFrom = (lines: string[], key: string) => {
    const n = counters.current[key] ?? 0;
    let pick = lines[n % lines.length];
    if (pick === lastLine.current && lines.length > 1) pick = lines[(n + 1) % lines.length];
    counters.current[key] = n + 1;
    lastLine.current = pick;
    return pick;
  };

  // Watch chapters as the reader scrolls
  useEffect(() => {
    const ids = Object.keys(script.sections);
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const seen = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const id = e.target.id;
          setSection(id);
          if (seen.has(id)) return;
          seen.add(id);
          setLine(nextFrom(script.sections[id], id));
          setShow(true);
        });
      },
      { rootMargin: '-40% 0px -40% 0px' }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [script]);

  // Auto-hide after a while
  useEffect(() => {
    if (!show) return;
    const close = window.setTimeout(() => setShow(false), 6500);
    return () => clearTimeout(close);
  }, [show, line]);

  const tap = () => {
    cue('pop');
    const lines = enabled ? pool(section) : MUTED_LINES;
    setLine(nextFrom(lines, enabled ? `tap-${section}` : 'muted'));
    setShow(true);
    setTapMood('excited');
    window.setTimeout(() => setTapMood(null), 700);
  };

  return (
    <div className="fixed bottom-3 left-3 z-50 flex items-end gap-1 sm:bottom-6 sm:left-6">
      <Gangan size={typeof window !== 'undefined' && window.innerWidth < 640 ? 56 : 72} mood={tapMood ?? (enabled ? mood : 'happy')} talking={show} onTap={tap} label="Gangan. Tap for a new comment" />
      <AnimatePresence mode="wait">
        {show &&
        <motion.div
          key={line}
          initial={{ opacity: 0, y: 6, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
          className="mb-8 w-[calc(100vw-145px)] max-w-[240px] origin-bottom-left sm:mb-10 sm:w-60">
          
            <SpeechBubble tail="left" onClose={() => setShow(false)}>
              {line}
            </SpeechBubble>
          </motion.div>
        }
      </AnimatePresence>
    </div>);

}