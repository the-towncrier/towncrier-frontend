import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRightIcon, RotateCcwIcon } from 'lucide-react';
import { useSound } from '../../../contexts/SoundContext';

const ROUNDS = [
{ label: 'Round 1 · 2 Nov', army: 'Fires from long range', emus: 'Scatter in every direction', winner: 'emus' },
{ label: 'Round 2 · 4 Nov', army: 'Ambush at a dam. Gun jams.', emus: 'Stroll away, unbothered', winner: 'emus' },
{ label: 'Round 3 · Truck chase', army: 'Mounts the gun on a truck', emus: 'Outrun the truck', winner: 'emus' },
{ label: 'Round 4 · December', army: 'Claims hundreds of kills', emus: 'Wheat still eaten', winner: 'emus' }] as
const;

export function EmuScoreboard() {
  const { cue } = useSound();
  const [round, setRound] = useState(-1);
  const done = round >= ROUNDS.length - 1;
  const emuScore = round + 1;

  const next = () => {
    cue(done ? 'pop' : 'tick');
    setRound((r) => done ? -1 : r + 1);
  };

  return (
    <section className="bg-s-surface px-6 py-28 text-s-fg md:px-16 md:py-36">
      <div className="mx-auto max-w-[1100px]">
        <p className="font-mono text-xs uppercase tracking-widest text-s-muted">Official scoreboard · unofficially</p>
        <div className="mt-6 grid grid-cols-2 overflow-hidden rounded-[32px] font-display">
          <div className="bg-s-bg p-8 md:p-12">
            <p className="text-2xl uppercase md:text-4xl">Army</p>
            <p className="mt-4 text-8xl leading-none md:text-[10rem]">0</p>
          </div>
          <div className="bg-s-accent p-8 text-right text-s-on-accent md:p-12">
            <p className="text-2xl uppercase md:text-4xl">Emus</p>
            <AnimatePresence mode="popLayout">
              <motion.p
                key={emuScore}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -40, opacity: 0 }}
                transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                className="mt-4 text-8xl leading-none md:text-[10rem]">
                
                {emuScore}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-6 min-h-[140px]" aria-live="polite">
          <AnimatePresence mode="wait">
            {round >= 0 ?
            <motion.div
              key={round}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="grid gap-3 md:grid-cols-[auto_1fr_1fr]">
              
                <span className="self-center font-mono text-xs uppercase tracking-widest text-s-muted">{ROUNDS[round].label}</span>
                <p className="rounded-[20px] bg-s-bg p-5 text-lg">
                  <strong className="text-s-muted">Army:</strong> {ROUNDS[round].army}
                </p>
                <p className="rounded-[20px] bg-s-bg p-5 text-lg">
                  <strong className="text-s-accent">Emus:</strong> {ROUNDS[round].emus}
                </p>
              </motion.div> :

            <motion.p key="intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-lg text-s-muted">
                Tap through the campaign. We’ll keep score.
              </motion.p>
            }
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={next}
          className="mt-4 inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-s-accent py-2 pl-6 pr-2 text-sm font-semibold text-s-on-accent transition-transform duration-150 active:scale-[0.98]">
          
          {round < 0 ? 'Start the war' : done ? 'Final score. Replay?' : 'Next round'}
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black/15">
            {done ? <RotateCcwIcon className="h-4 w-4" /> : <ArrowRightIcon className="h-4 w-4" />}
          </span>
        </button>
      </div>
    </section>);

}