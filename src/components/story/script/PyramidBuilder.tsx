import { useState } from 'react';
import { motion } from 'framer-motion';
import { PlusIcon, RotateCcwIcon } from 'lucide-react';
import { useSound } from '../../../contexts/SoundContext';

const ROWS = 8;
const SACKS_PER_BLOCK = 250;
const TOTAL_BLOCKS = ROWS * (ROWS + 1) / 2;

export function PyramidBuilder() {
  const { cue } = useSound();
  const [blocks, setBlocks] = useState(0);
  const done = blocks >= TOTAL_BLOCKS;

  const add = () => {
    cue(done ? 'bell' : 'pop');
    setBlocks((b) => done ? 0 : Math.min(TOTAL_BLOCKS, b + 3));
  };

  const rows = Array.from({ length: ROWS }, (_, r) => ROWS - r);
  let placed = 0;

  return (
    <section className="bg-s-surface px-6 py-28 text-s-fg md:px-16 md:py-36">
      <div className="mx-auto grid max-w-[1300px] items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-display text-5xl leading-none md:text-7xl">Build one.</h2>
          <p className="mt-5 max-w-md text-lg text-s-muted">Each block is {SACKS_PER_BLOCK} sacks. Every one of them carried up by hand. Keep stacking.</p>
          <p className="mt-10 font-display text-6xl md:text-8xl" aria-live="polite">
            {(blocks * SACKS_PER_BLOCK).toLocaleString()}
            <span className="block font-mono text-xs uppercase tracking-widest text-s-muted">sacks stacked</span>
          </p>
          <button
            type="button"
            onClick={add}
            className="mt-8 inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-s-accent py-2 pl-6 pr-2 text-sm font-semibold text-s-on-accent transition-transform duration-150 active:scale-[0.98]">
            
            {done ? 'Pyramid complete. Start over?' : 'Carry more sacks'}
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
              {done ? <RotateCcwIcon className="h-4 w-4" /> : <PlusIcon className="h-4 w-4" />}
            </span>
          </button>
        </div>
        <div className="flex flex-col-reverse items-center gap-1.5 lg:col-span-7">
          {rows.map((count, r) =>
          <div key={r} className="flex gap-1.5">
              {Array.from({ length: count }).map((_, c) => {
              placed += 1;
              const on = placed <= blocks;
              return (
                <motion.span
                  key={c}
                  initial={false}
                  animate={{ opacity: on ? 1 : 0.12, y: on ? 0 : -8 }}
                  transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                  className="block h-7 w-9 rounded-[8px] bg-s-accent md:h-10 md:w-14" />);


            })}
            </div>
          )}
        </div>
      </div>
    </section>);

}