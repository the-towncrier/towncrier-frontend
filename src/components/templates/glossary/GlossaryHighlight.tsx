import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** One featured term, huge, with the others listed small beside it. */
export function GlossaryHighlight({ story }: TemplateProps) {
  const [lead, ...rest] = story.terms;
  return (
    <section className="grid w-full md:grid-cols-[1.4fr_1fr]">
      <div className="bg-crier px-6 py-16 text-white md:px-14 md:py-20">
        <p className="font-mono text-xs text-criersoft">Word of the story</p>
        <p className="mt-4 break-words font-anton text-7xl uppercase leading-[0.85] md:text-[140px]">{lead.term}</p>
        <p className="mt-6 max-w-lg text-2xl text-white/85">{lead.meaning}</p>
      </div>
      <dl className="bg-white px-6 py-12 text-ink md:px-10">
        {rest.map((t) =>
        <div key={t.term} className="border-b border-hair py-4">
            <dt className="font-tight font-bold text-crier">{t.term}</dt>
            <dd className="text-sm text-stone">{t.meaning}</dd>
          </div>
        )}
      </dl>
    </section>);

}