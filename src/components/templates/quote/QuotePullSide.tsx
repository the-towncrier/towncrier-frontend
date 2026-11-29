import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A pull quote set into the running text. */
export function QuotePullSide({ story }: TemplateProps) {
  const q = story.quote;
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:py-24">
      <div className="mx-auto max-w-[760px] text-[19px] leading-[1.75] text-ink/85">
        <aside className="mb-6 border-y-4 border-crier py-5 md:float-right md:mb-4 md:ml-10 md:w-[300px]">
          <p className="font-tight text-2xl font-bold leading-snug text-crier">“{q.text}”</p>
          <p className="mt-3 font-mono text-xs text-stone">{q.by}</p>
        </aside>
        {story.body.slice(0, 3).map((p, i) => <p key={i} className="mb-6">{p}</p>)}
      </div>
    </section>);

}