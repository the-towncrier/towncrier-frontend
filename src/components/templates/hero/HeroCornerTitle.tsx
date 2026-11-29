import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Title locked to the top-left corner of the image, details in the opposite corner. */
export function HeroCornerTitle({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white p-4 md:p-6">
      <div className="relative flex min-h-[560px] flex-col justify-between overflow-hidden rounded-[28px] md:min-h-[660px]">
        <img src={story.image} alt={story.imageAlt} className="absolute inset-0 h-full w-full object-cover" />
        <div className="relative w-fit max-w-2xl rounded-br-[28px] bg-white p-6 text-ink md:p-10">
          <p className="font-mono text-xs text-crier">{story.kicker}</p>
          <h1 className="mt-3 font-tight text-4xl font-extrabold leading-[1.02] tracking-[-0.05em] md:text-6xl">{story.title}</h1>
        </div>
        <div className="relative ml-auto max-w-sm rounded-tl-[28px] bg-crier p-6 text-white md:p-8">
          <p className="leading-relaxed">{story.hook}</p>
          <p className="mt-3 font-mono text-xs text-criersoft">{story.place} · {story.period}</p>
        </div>
      </div>
    </section>);

}