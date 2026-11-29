import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Comic panels: the hook as a shout, the reveal as a caption box. */
export function FactsComic({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 md:px-14 md:py-20">
      <ul className="grid gap-3 md:grid-cols-[repeat(auto-fit,minmax(260px,1fr))]">
        {story.facts.map((f, i) =>
        <li key={f.hook} className={`flex min-h-[260px] flex-col border-4 border-ink p-4 ${i % 3 === 0 ? 'bg-crierlight' : i % 3 === 1 ? 'bg-criersoft' : 'bg-white'}`}>
            <p className="w-fit border-2 border-ink bg-white px-3 py-1 font-mono text-[11px] text-ink">Fact #{i + 1}</p>
            <p className="relative mt-4 rounded-[24px] border-[3px] border-ink bg-white p-4 font-bricolage text-xl font-extrabold uppercase leading-tight text-ink">{f.hook}</p>
            <p className="mt-auto border-2 border-ink bg-white p-3 text-sm text-ink">{f.reveal}</p>
          </li>
        )}
      </ul>
    </section>);

}