import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Opens on the most striking number; the title explains it. */
export function HeroStatLead({ story }: TemplateProps) {
  const s = story.stats[0];
  return (
    <section className="grid w-full items-center gap-10 bg-crierlight px-6 py-14 text-ink md:grid-cols-12 md:px-14 md:py-20">
      <div className="md:col-span-7">
        <p className="font-anton text-[96px] leading-none text-crier md:text-[180px]">{s.value}</p>
        <p className="mt-2 font-mono text-xs text-crier">{s.label}</p>
        <h1 className="mt-8 font-tight text-4xl font-extrabold leading-tight tracking-[-0.05em] md:text-5xl">{story.title}</h1>
        <p className="mt-4 max-w-lg text-lg leading-relaxed text-ink/75">{story.hook}</p>
      </div>
      <img src={story.image} alt={story.imageAlt} className="aspect-[4/5] w-full rounded-[28px] object-cover md:col-span-5" />
    </section>);

}