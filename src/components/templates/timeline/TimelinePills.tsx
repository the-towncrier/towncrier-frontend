import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Year chips on top; the chosen event shows with an image. */
export function TimelinePills({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const e = story.timeline[i];
  return (
    <section className="w-full bg-paperwhite px-6 py-16 text-ink md:px-14 md:py-20">
      <div role="tablist" aria-label="Years" className="flex flex-wrap gap-2">
        {story.timeline.map((t, k) =>
        <button key={t.year + t.title} type="button" role="tab" aria-selected={k === i} onClick={() => setI(k)} className={`rounded-full px-5 py-2.5 font-mono text-sm transition-colors duration-150 ${k === i ? 'bg-crier text-white' : 'bg-white text-stone hover:text-ink'}`}>{t.year}</button>
        )}
      </div>
      <div role="tabpanel" className="mt-8 grid items-center gap-8 md:grid-cols-2">
        <img src={story.photos[i % story.photos.length].src} alt="" className="h-[320px] w-full rounded-[24px] object-cover" />
        <div>
          <p className="font-anton text-7xl leading-none text-crier">{e.year}</p>
          <p className="mt-4 font-tight text-3xl font-bold">{e.title}</p>
          <p className="mt-2 text-lg text-stone">{e.body}</p>
        </div>
      </div>
    </section>);

}