import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Framed on a wall with a museum label. */
export function ImageMuseum({ story }: TemplateProps) {
  const p = story.photos?.[3] ?? story.photos?.[0] ?? { src: story.image, caption: story.title };
  return (
    <section className="flex w-full flex-col items-center gap-10 bg-crierlight px-6 py-16 md:flex-row md:justify-center md:px-14 md:py-24">
      <div className="bg-white p-5 shadow-[0_30px_60px_rgba(15,19,28,0.18)] md:p-8">
        <img src={p.src} alt={p.caption} className="h-[340px] w-full max-w-[520px] object-cover md:h-[440px]" />
      </div>
      <div className="max-w-[260px] bg-white p-5 text-ink shadow-sm">
        <p className="font-tight font-bold">{p.caption}</p>
        <p className="mt-1 text-sm text-stone">{story.place}, {story.period}</p>
        <p className="mt-4 text-sm leading-relaxed text-ink/75">{story.summary}</p>
        <p className="mt-4 font-mono text-[10px] text-stone">Recreation · Towncrier collection</p>
      </div>
    </section>);

}