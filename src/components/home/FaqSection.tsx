import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PlusIcon } from 'lucide-react';
import { TalkingGangan } from '../mascot/TalkingGangan';
import { faqs } from '../../data/faq';
import { ganganSiteLines } from '../../data/ganganLines';

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-20 px-4 py-12 sm:px-6 sm:py-20 md:px-16 md:py-36">
      <div className="grid gap-10 md:gap-16 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-4">
          <h2 className="font-tight text-2xl sm:text-4xl md:text-7xl font-bold leading-[0.95] tracking-[-0.04em]">
            Questions?
            <br />
            <span className="font-serif font-normal italic text-stone">Fair.</span>
          </h2>
          <p className="mt-4 sm:mt-6 max-w-sm text-base sm:text-lg text-stone">The short answers. Gangan has the long ones, if you tap him enough.</p>
          <div className="mt-12 hidden lg:block">
            <TalkingGangan lines={ganganSiteLines.faq} size={130} mood="curious" bubble="right" bubbleClassName="w-52" />
          </div>
        </div>

        <ul className="lg:col-span-8">
          {faqs.map((f, i) => {
            const on = open === i;
            return (
              <li key={f.q} className="border-t border-hair last:border-b">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(on ? null : i)}
                    aria-expanded={on}
                    aria-controls={`faq-${i}`}
                    className="group flex w-full items-center gap-3 sm:gap-6 py-5 sm:py-7 text-left">
                    
                    <span className={`flex-1 font-tight text-base sm:text-xl md:text-2xl font-semibold leading-snug tracking-tight transition-colors ${on ? 'text-ink' : 'text-ink/70 group-hover:text-ink'}`}>
                      {f.q}
                    </span>
                    <span className={`flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full transition-[background-color,color,transform] duration-200 ease-out ${on ? 'rotate-45 bg-crier text-white' : 'bg-hair/70 text-ink'}`}>
                      <PlusIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {on &&
                  <motion.div
                    id={`faq-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                    className="overflow-hidden">
                    
                      <p className="max-w-2xl pb-6 sm:pb-8 pr-12 sm:pr-16 text-sm sm:text-base md:text-lg leading-relaxed text-stone">{f.a}</p>
                    </motion.div>
                  }
                </AnimatePresence>
              </li>);

          })}
        </ul>
      </div>
    </section>);

}