import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Wide image on the right; a white title card overlaps it from the left. */
export function HeroOverlapCard({ story }: TemplateProps) {
  return (
    <section className="w-full bg-canvas px-6 py-12 md:px-14 md:py-16">
      <div className="relative md:min-h-[560px]">
        <img src={story.image} alt={story.imageAlt} className="h-[340px] w-full rounded-[28px] object-cover md:absolute md:right-0 md:top-0 md:h-full md:w-[68%]" />
        <div className="relative -mt-16 mx-4 rounded-[24px] bg-white p-8 shadow-[0_24px_60px_rgba(31,60,136,0.14)] md:absolute md:left-0 md:top-1/2 md:mx-0 md:mt-0 md:w-[46%] md:-translate-y-1/2 md:p-12">
          <p className="font-mono text-xs text-crier">{story.kicker}</p>
          <h1 className="mt-3 font-tight text-4xl font-extrabold leading-[1.02] tracking-[-0.05em] text-ink md:text-6xl">{story.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-ink/75">{story.hook}</p>
        </div>
      </div>
    </section>);

}