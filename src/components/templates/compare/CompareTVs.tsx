import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Two screens: an old set for then, a flat panel for now. */
export function CompareTVs({ story }: TemplateProps) {
  const c = story.compare;
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <div className="grid items-end gap-10 md:grid-cols-2">
        <figure>
          <div className="rounded-[36px] bg-crierdeep p-5">
            <div className="overflow-hidden rounded-[40px] border-[6px] border-ink"><img src={c.then.image} alt={c.then.caption} className="h-[260px] w-full object-cover sepia-[.4]" /></div>
          </div>
          <figcaption className="mt-3 font-mono text-xs text-ink"><span className="text-crier">{c.then.year}</span> · {c.then.caption}</figcaption>
        </figure>
        <figure>
          <div className="rounded-[10px] bg-ink p-2"><img src={c.now.image} alt={c.now.caption} className="h-[300px] w-full rounded-[4px] object-cover" /></div>
          <div className="mx-auto h-6 w-24 bg-ink/80" />
          <figcaption className="mt-3 font-mono text-xs text-ink"><span className="text-crier">{c.now.year}</span> · {c.now.caption}</figcaption>
        </figure>
      </div>
    </section>);

}