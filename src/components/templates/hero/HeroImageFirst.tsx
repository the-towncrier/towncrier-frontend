import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The image takes most of the screen; small, precise type sits on a grid beneath. */
export function HeroImageFirst({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-4 pt-4 text-ink md:px-6 md:pt-6">
      <img src={story.image} alt={story.imageAlt} className="h-[440px] w-full rounded-[24px] object-cover md:h-[620px]" />
      <div className="grid gap-4 px-2 py-8 md:grid-cols-12 md:px-8">
        <p className="font-mono text-xs text-crier md:col-span-2">{story.kicker}</p>
        <h1 className="font-tight text-2xl font-extrabold leading-tight tracking-[-0.03em] md:col-span-5 md:text-3xl">{story.title}</h1>
        <p className="leading-relaxed text-ink/75 md:col-span-4 md:col-start-9">{story.hook}</p>
      </div>
    </section>);

}