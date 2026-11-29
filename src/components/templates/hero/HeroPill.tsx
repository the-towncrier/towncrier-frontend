import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A giant horizontal pill of image sitting inside the headline flow. */
export function HeroPill({ story }: TemplateProps) {
  return (
    <section className="w-full bg-canvas px-6 py-14 text-ink md:px-14 md:py-20">
      <p className="font-mono text-xs text-crier">{story.kicker}</p>
      <h1 className="mt-4 font-tight text-5xl font-extrabold leading-[1] tracking-[-0.055em] md:text-8xl">{story.short}</h1>
      <img src={story.image} alt={story.imageAlt} className="my-6 h-32 w-full rounded-full object-cover md:h-48" />
      <div className="grid gap-6 md:grid-cols-12">
        <p className="font-tight text-2xl font-bold leading-snug tracking-tight md:col-span-6">{story.title}</p>
        <p className="text-lg leading-relaxed text-ink/75 md:col-span-5 md:col-start-8">{story.hook}</p>
      </div>
    </section>);

}