import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The summary anchored by the story's biggest number. */
export function IntroPullStat({ story }: TemplateProps) {
  const s = story.stats[0];
  return (
    <section className="grid w-full items-center gap-10 bg-crierlight px-6 py-16 md:grid-cols-12 md:px-14 md:py-20">
      <div className="rounded-[28px] bg-crier p-8 text-white md:col-span-5">
        <p className="font-anton text-7xl leading-none md:text-8xl">{s?.value}</p>
        <p className="mt-3 text-criersoft">{s?.label}</p>
      </div>
      <div className="md:col-span-7">
        <p className="font-tight text-3xl font-bold leading-snug tracking-[-0.03em] text-ink md:text-4xl">{story.summary}</p>
      </div>
    </section>);

}