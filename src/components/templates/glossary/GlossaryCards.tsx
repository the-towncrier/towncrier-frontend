import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Terms as tall index cards in a scroll row. */
export function GlossaryCards({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crierdeep py-16 text-white md:py-20">
      <h2 className="px-6 font-tight text-4xl font-extrabold tracking-[-0.05em] md:px-14 md:text-5xl">Your vocabulary for this story</h2>
      <ul className="mt-10 flex gap-4 overflow-x-auto px-6 pb-4 md:px-14">
        {story.terms.map((t, i) =>
        <li key={t.term} className="flex h-[300px] w-[240px] shrink-0 flex-col rounded-[24px] bg-white p-6 text-ink">
            <span className="font-mono text-xs text-crier">{String(i + 1).padStart(2, '0')}</span>
            <span className="mt-auto font-anton text-4xl uppercase leading-none text-crier">{t.term}</span>
            <span className="mt-3 text-sm leading-snug text-stone">{t.meaning}</span>
          </li>
        )}
      </ul>
    </section>);

}