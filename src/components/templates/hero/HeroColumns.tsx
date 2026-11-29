import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Three tall image columns of rising height, the title set across the first. */
export function HeroColumns({ story }: TemplateProps) {
  const g = story.gallery;
  return (
    <section className="w-full bg-white px-6 py-14 text-ink md:px-14 md:py-20">
      <div className="grid gap-4 md:grid-cols-3 md:items-end">
        <div className="flex flex-col justify-end">
          <p className="font-mono text-xs text-crier">{story.kicker}</p>
          <h1 className="mt-4 font-tight text-4xl font-extrabold leading-[1.02] tracking-[-0.05em] md:text-5xl">{story.title}</h1>
          <p className="mt-5 leading-relaxed text-ink/75">{story.hook}</p>
          <img src={g[0]} alt={story.imageAlt} className="mt-8 h-56 w-full rounded-[20px] object-cover" />
        </div>
        <img src={g[1 % g.length]} alt="" className="h-72 w-full rounded-[20px] object-cover md:h-[420px]" />
        <img src={g[2 % g.length]} alt="" className="h-72 w-full rounded-[20px] object-cover md:h-[560px]" />
      </div>
    </section>);

}