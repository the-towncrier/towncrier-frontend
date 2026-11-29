import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A huge title spanning the width, a small image tucked off-centre beneath it. */
export function HeroAsymmetric({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crierlight px-6 py-14 text-ink md:px-14 md:py-20">
      <h1 className="font-anton text-6xl uppercase leading-[0.88] text-crier md:text-[9vw]">{story.title}</h1>
      <div className="mt-10 grid gap-8 md:grid-cols-12">
        <p className="font-mono text-xs text-crier md:col-span-2">{story.kicker}<br />{story.period}</p>
        <p className="text-lg leading-relaxed text-ink/80 md:col-span-4">{story.hook}</p>
        <img src={story.image} alt={story.imageAlt} className="aspect-[4/3] w-full rounded-[20px] object-cover md:col-span-4 md:col-start-9 md:-mt-24" />
      </div>
    </section>);

}