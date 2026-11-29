import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A bento box: the lead fact gets the big tile, the rest fit around it. */
export function FactsBento({ story }: TemplateProps) {
  const [lead, ...rest] = story.facts;
  const tones = ['bg-crier text-white', 'bg-white text-ink', 'bg-crierdeep text-white', 'bg-criersoft text-ink'];
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <div className="grid gap-3 md:grid-cols-4">
        <div className="flex flex-col rounded-[28px] bg-crier p-8 text-white md:col-span-2 md:row-span-2">
          <p className="font-mono text-xs text-criersoft">The big one</p>
          <p className="mt-auto font-tight text-4xl font-extrabold leading-tight tracking-[-0.04em]">{lead.hook}</p>
          <p className="mt-3 text-lg text-white/80">{lead.reveal}</p>
        </div>
        {rest.slice(0, 4).map((f, i) =>
        <div key={f.hook} className={`flex min-h-[200px] flex-col rounded-[24px] p-6 ${tones[i % tones.length]}`}>
            <p className="font-tight text-lg font-bold leading-snug">{f.hook}</p>
            <p className="mt-auto pt-3 text-sm opacity-80">{f.reveal}</p>
          </div>
        )}
      </div>
    </section>);

}