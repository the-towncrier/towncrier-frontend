import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** The year, enormous, with a framed photo cutting through it. */
export function HeroGiantYear({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  return (
    <section className="relative w-full overflow-hidden bg-bone px-6 py-14 text-ink md:px-14 md:py-20">
      <p className={`select-none whitespace-nowrap font-anton text-[30vw] leading-[0.8] md:text-[300px] ${a.onLight}`} aria-hidden>
        {story.year}
      </p>
      <div className="relative -mt-[12vw] grid gap-8 md:-mt-24 md:grid-cols-12 md:items-end">
        <img src={story.image} alt={story.imageAlt} className="h-[360px] w-full object-cover shadow-[0_30px_60px_rgba(15,19,28,0.25)] md:col-span-5 md:h-[440px]" />
        <div className="md:col-span-7 md:pb-4">
          <p className="font-mono text-xs text-stone">{[story.place, story.coords].filter(Boolean).join(' · ')}</p>
          <h1 className="mt-3 font-tight text-5xl font-extrabold leading-[0.95] tracking-[-0.05em] md:text-7xl">{story.title}</h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-stone">{story.hook}</p>
        </div>
      </div>
    </section>);

}