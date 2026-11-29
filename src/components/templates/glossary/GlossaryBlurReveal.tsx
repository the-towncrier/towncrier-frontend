import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Guess first: meanings are blurred until tapped. */
export function GlossaryBlurReveal({ story }: TemplateProps) {
  const [shown, setShown] = useState<string[]>([]);
  return (
    <section className="w-full bg-crierlight px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="font-anton text-5xl uppercase leading-none md:text-6xl">Guess, then tap</h2>
      <ul className="mt-8 grid gap-3 md:grid-cols-2">
        {story.terms.map((t) => {
          const on = shown.includes(t.term);
          return (
            <li key={t.term}>
              <button type="button" onClick={() => setShown((s) => on ? s : [...s, t.term])} aria-expanded={on} className="w-full rounded-[20px] bg-white p-5 text-left">
                <span className="block font-tight text-xl font-bold text-crier">{t.term}</span>
                <span className={`mt-1 block transition-[filter] duration-200 ${on ? '' : 'select-none blur-[6px]'}`}>{t.meaning}</span>
              </button>
            </li>);

        })}
      </ul>
    </section>);

}