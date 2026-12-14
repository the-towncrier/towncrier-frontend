import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** One number turned into a headline over the image; the rest as footnotes. */
export function StatsHeadline({ story }: TemplateProps) {
  const [lead, ...rest] = story.stats;
  return (
    <section className="relative w-full overflow-hidden bg-crierdeep text-white">
      <img src={(story.gallery[2] ?? story.image)} alt="" className="absolute inset-0 h-full w-full object-cover opacity-35 mix-blend-luminosity" />
      <div className="relative px-6 py-20 md:px-14">
        <p className="font-anton text-[28vw] leading-[0.8] md:text-[220px]">{lead.value}</p>
        <p className="mt-4 max-w-2xl font-serif text-3xl italic">{lead.label}</p>
        <div className="mt-12 flex flex-wrap gap-x-10 gap-y-3 border-t border-white/25 pt-5 font-mono text-xs text-criersoft">
          {rest.map((s) => <span key={s.label}>{s.value} · {s.label}</span>)}
        </div>
      </div>
    </section>);

}