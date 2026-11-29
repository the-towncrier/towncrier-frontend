import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A tight bento: title tile leads, image beside it, two small fact tiles. */
export function HeroBento({ story }: TemplateProps) {
  const stat = story.stats[0];
  return (
    <section className="w-full bg-canvas p-4 md:p-8">
      <div className="grid gap-3 md:grid-cols-4 md:grid-rows-[280px_220px]">
        <div className="flex flex-col justify-between rounded-[24px] bg-crier p-8 text-white md:col-span-2 md:row-span-2">
          <p className="font-mono text-xs text-criersoft">{story.kicker}</p>
          <div>
            <h1 className="font-tight text-4xl font-extrabold leading-[1.02] tracking-[-0.05em] md:text-6xl">{story.title}</h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-white/85">{story.hook}</p>
          </div>
        </div>
        <img src={story.image} alt={story.imageAlt} className="h-64 w-full rounded-[24px] object-cover md:col-span-2 md:h-full" />
        <div className="flex flex-col justify-end rounded-[24px] bg-white p-6 text-ink">
          <p className="font-anton text-5xl text-crier">{stat.value}</p>
          <p className="mt-1 text-sm text-stone">{stat.label}</p>
        </div>
        <div className="flex flex-col justify-end rounded-[24px] bg-crierlight p-6 text-ink">
          <p className="font-tight text-2xl font-bold">{story.place}</p>
          <p className="mt-1 font-mono text-xs text-crier">{story.period}</p>
        </div>
      </div>
    </section>);

}