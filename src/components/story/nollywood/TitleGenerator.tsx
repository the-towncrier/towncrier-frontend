import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ClapperboardIcon } from 'lucide-react';
import { titleWords } from '../../../data/nollywood';

const pick = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];

export function TitleGenerator() {
  const [title, setTitle] = useState({ a: 'Village', b: 'Inheritance', c: 'Part 2' });
  const [n, setN] = useState(0);

  const roll = () => {
    setTitle({ a: pick(titleWords.a), b: pick(titleWords.b), c: pick(titleWords.c) });
    setN((x) => x + 1);
  };

  return (
    <div className="rounded-[28px] border border-white/15 p-6 md:p-10">
      <p className="font-mono text-xs uppercase tracking-widest text-[#9db4f0]">The Nollywood Title Generator™</p>
      <div className="mt-6 min-h-[180px]" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.p
            key={n}
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="font-display text-5xl uppercase leading-[0.9] md:text-7xl">
            
            {title.a} {title.b}
            <span className="mt-2 block font-marker text-3xl normal-case text-[#9db4f0] md:text-4xl">{title.c}</span>
          </motion.p>
        </AnimatePresence>
      </div>
      <button
        type="button"
        onClick={roll}
        className="mt-6 inline-flex items-center gap-2.5 whitespace-nowrap rounded-full bg-[#9db4f0] px-6 py-3.5 text-sm font-semibold text-[#0f131c] transition-transform duration-150 active:scale-95">
        
        <ClapperboardIcon className="h-4 w-4" /> Action!
      </button>
    </div>);

}