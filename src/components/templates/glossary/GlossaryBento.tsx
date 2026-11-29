import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The key term in a large tile; the rest fill around it. */
export function GlossaryBento({ story }: TemplateProps) {
  const [lead, ...rest] = story.terms;
  const tones = ['bg-white', 'bg-crierlight', 'bg-criersoft', 'bg-canvas'];
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <div className="grid gap-3 md:grid-cols-4">
        <div className="flex min-h-[320px] flex-col rounded-[28px] bg-crier p-8 text-white md:col-span-2 md:row-span-2">
          <p className="font-mono text-xs text-criersoft">The word to know</p>
          <p className="mt-auto font-anton text-6xl uppercase leading-none">{lead.term}</p>
          <p className="mt-3 text-lg text-white/85">{lead.meaning}</p>
        </div>
        {rest.map((t, i) =>
        <div key={t.term} className={`flex min-h-[150px] flex-col rounded-[22px] p-5 text-ink ${tones[i % tones.length]}`}>
            <p className="font-tight text-xl font-bold">{t.term}</p>
            <p className="mt-auto pt-2 text-sm text-ink/75">{t.meaning}</p>
          </div>
        )}
      </div>
    </section>);

}