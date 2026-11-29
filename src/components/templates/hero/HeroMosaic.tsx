import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** An uneven image mosaic with the title occupying one of the cells. */
export function HeroMosaic({ story }: TemplateProps) {
  const g = story.gallery;
  return (
    <section className="w-full bg-canvas p-4 md:p-8">
      <div className="grid auto-rows-[200px] gap-3 md:grid-cols-6 md:auto-rows-[160px]">
        <img src={g[0]} alt={story.imageAlt} className="h-full w-full rounded-[20px] object-cover md:col-span-3 md:row-span-3" />
        <div className="flex flex-col justify-end rounded-[20px] bg-crier p-6 text-white md:col-span-3 md:row-span-2 md:p-8">
          <p className="font-mono text-xs text-criersoft">{story.kicker}</p>
          <h1 className="mt-3 font-tight text-3xl font-extrabold leading-[1.04] tracking-[-0.04em] md:text-5xl">{story.title}</h1>
        </div>
        <img src={g[1 % g.length]} alt="" className="h-full w-full rounded-[20px] object-cover md:col-span-1" />
        <img src={g[2 % g.length]} alt="" className="h-full w-full rounded-[20px] object-cover md:col-span-2" />
      </div>
      <p className="mt-6 max-w-2xl px-2 text-lg leading-relaxed text-ink/75">{story.hook}</p>
    </section>);

}