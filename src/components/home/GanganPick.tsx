import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRightIcon, ShuffleIcon } from 'lucide-react';
import { Gangan, GanganMood } from '../mascot/Gangan';
import { SpeechBubble } from '../mascot/SpeechBubble';
import { ganganHomeLines } from '../../data/ganganLines';
import { Story } from '../../types/story';

export function GanganPick({ stories }: {stories: Story[];}) {
  const navigate = useNavigate();
  const [line, setLine] = useState(0);
  const [pick, setPick] = useState<Story | null>(null);
  const [mood, setMood] = useState<GanganMood>('curious');
  const [rolling, setRolling] = useState(false);
  const [pickMsg, setPickMsg] = useState(false);

  const roll = () => {
    setRolling(true);
    setMood('excited');
    window.setTimeout(() => {
      const options = stories.filter((s) => s.slug !== pick?.slug);
      setPick(options[Math.floor(Math.random() * options.length)]);
      setPickMsg(true);
      setMood('happy');
      setRolling(false);
    }, 500);
  };

  return (
    <section className="px-4 py-12 sm:px-6 sm:py-20 md:px-16 md:py-36">
      <div className="grid items-center gap-10 md:gap-16 lg:grid-cols-12">
        <div className="flex flex-col items-center lg:col-span-5">
          <div className="mb-4 w-full max-w-[280px]">
            <AnimatePresence mode="wait">
              <motion.div key={pick && pickMsg ? pick.slug : line} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
                <SpeechBubble tail="bottom">{pick && pickMsg ? `Ooh! “${pick.title}”. You’ll love it.` : ganganHomeLines[line]}</SpeechBubble>
              </motion.div>
            </AnimatePresence>
          </div>
          <Gangan size={typeof window !== 'undefined' && window.innerWidth < 640 ? 160 : 210} mood={mood} talking={rolling} onTap={() => {
            setPickMsg(false);
            setLine((l) => (l + 1) % ganganHomeLines.length);
          }} />
        </div>

        <div className="lg:col-span-7">
          <h2 className="font-tight text-3xl sm:text-5xl md:text-7xl font-bold leading-[0.95] tracking-[-0.04em]">
            Meet Gangan.
            <br />
            <span className="font-serif font-normal italic text-stone">Our resident storyteller.</span>
          </h2>
          <p className="mt-8 max-w-lg text-lg leading-relaxed text-stone">
            A talking drum. Centuries ago, drums like Gangan carried news from town to town. Now it rides along inside every story, dropping tips and fun facts.
          </p>

          <div className="mt-12 flex flex-wrap items-center gap-3">
            <button type="button" onClick={roll} disabled={rolling} className="inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-ink py-2 pl-6 pr-2 text-sm font-semibold text-canvas transition-transform duration-150 active:scale-[0.98]">
              {pick ? 'Pick another' : 'Let Gangan pick a story'}
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-crier text-white">
                <ShuffleIcon className={`h-4 w-4 ${rolling ? 'animate-spin' : ''}`} />
              </span>
            </button>
            {pick &&
            <button type="button" onClick={() => navigate(`/story/${pick.slug}`)} className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-ink/20 px-6 py-[15px] text-sm font-semibold transition-colors hover:bg-ink hover:text-canvas">
                Open it <ArrowUpRightIcon className="h-4 w-4" />
              </button>
            }
          </div>

          <AnimatePresence>
            {pick &&
            <motion.button
              type="button"
              onClick={() => navigate(`/story/${pick.slug}`)}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              className="group mt-10 flex w-full max-w-xl items-center gap-5 rounded-[24px] bg-paperwhite p-3 text-left">
              
                <img src={pick.image} alt={pick.imageAlt} loading="lazy" decoding="async" className="h-24 w-24 shrink-0 rounded-[18px] object-cover" />
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-[11px] uppercase tracking-widest text-stone">{pick.period}</span>
                  <span className="mt-1 block truncate font-tight text-2xl font-bold tracking-tight">{pick.title}</span>
                </span>
                <span className="mr-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-canvas transition-transform duration-200 group-hover:rotate-45">
                  <ArrowUpRightIcon className="h-4 w-4" />
                </span>
              </motion.button>
            }
          </AnimatePresence>
        </div>
      </div>
    </section>);

}