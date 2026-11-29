import React, { useState } from 'react';
import { PlusIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** Words as an accordion. Compact on mobile. */
export function GlossaryAccordion({ story }: TemplateProps) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-20">
      <h2 className="font-anton text-5xl uppercase md:text-6xl">Words to know</h2>
      <ul className="mt-8 border-t border-white/25">
        {story.terms.map((t, i) => {
          const on = open === i;
          return (
            <li key={t.term} className="border-b border-white/25">
              <button type="button" onClick={() => setOpen(on ? null : i)} aria-expanded={on} className="flex w-full items-center justify-between py-5 text-left">
                <span className="font-tight text-2xl font-bold">{t.term}</span>
                <PlusIcon className={`h-6 w-6 transition-transform duration-200 ${on ? 'rotate-45 text-tc-sun' : ''}`} />
              </button>
              {on && <p className="pb-5 text-lg text-white/85">{t.meaning}</p>}
            </li>);

        })}
      </ul>
    </section>);

}