import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The story's category set as a big rounded tag above the title. For series and topics. */
export function HeroTagLead({ story }: TemplateProps) {
  return (
    <section className="w-full bg-canvas px-6 py-14 text-ink md:px-14 md:py-20">
      <p className="inline-flex h-14 items-center rounded-full bg-crier px-7 font-tight text-xl font-bold text-white">{story.kicker}</p>
      <div className="mt-8 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-7">
          <h1 className="font-tight text-5xl font-extrabold leading-[1] tracking-[-0.05em] md:text-7xl">{story.title}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75">{story.hook}</p>
        </div>
        <img src={story.image} alt={story.imageAlt} className="aspect-square w-full rounded-full object-cover md:col-span-4 md:col-start-9" />
      </div>
    </section>);

}