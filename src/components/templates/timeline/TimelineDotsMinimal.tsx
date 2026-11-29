import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A single row of dots; hover or tap to read each event. */
export function TimelineDotsMinimal({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const e = story.timeline[i];
  return (
    <section className="w-full bg-crierdeep px-6 py-16 text-white md:px-14 md:py-20">
      <div className="relative flex items-center justify-between">
        <span className="absolute inset-x-0 top-1/2 h-px bg-criersoft/40" aria-hidden />
        {story.timeline.map((x, k) =>
        <button key={x.year + x.title} type="button" onMouseEnter={() => setI(k)} onFocus={() => setI(k)} onClick={() => setI(k)} aria-label={`${x.year}: ${x.title}`} className={`relative rounded-full transition-[width,height,background-color] duration-150 ${k === i ? 'h-6 w-6 bg-tc-sun' : 'h-3 w-3 bg-criersoft hover:bg-white'}`} />
        )}
      </div>
      <div className="mt-10 min-h-[140px]" aria-live="polite">
        <p className="font-mono text-sm text-tc-sun">{e.year}</p>
        <p className="mt-1 font-tight text-3xl font-bold">{e.title}</p>
        <p className="mt-2 max-w-2xl text-white/80">{e.body}</p>
      </div>
    </section>);

}