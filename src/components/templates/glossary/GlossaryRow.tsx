import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A horizontal scroller of tall word cards. */
export function GlossaryRow({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crierdeep py-16 md:py-20">
      <h2 className="px-6 font-tight text-4xl font-extrabold tracking-[-0.05em] text-white md:px-14">Glossary</h2>
      <ul className="mt-8 flex snap-x gap-4 overflow-x-auto px-6 pb-4 md:px-14">
        {story.terms.map((t, i) =>
        <li key={t.term} className={`flex h-[300px] w-[260px] shrink-0 snap-start flex-col rounded-[26px] p-6 ${i % 2 ? 'bg-criersoft text-ink' : 'bg-white text-ink'}`}>
            <span className="font-mono text-xs text-crier">{String(i + 1).padStart(2, '0')}</span>
            <p className="mt-auto font-anton text-4xl uppercase leading-none">{t.term}</p>
            <p className="mt-3 text-sm">{t.meaning}</p>
          </li>
        )}
      </ul>
    </section>);

}