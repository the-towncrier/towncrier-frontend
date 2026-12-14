import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** Asymmetric bento: one big accent tile, three smaller ones, one photo. */
export function StatsBento({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const [s0, s1, s2, s3] = story.stats;
  return (
    <section className="w-full bg-paperwhite px-6 py-16 md:px-14 md:py-20">
      <div className="grid gap-3 md:h-[520px] md:grid-cols-4 md:grid-rows-2">
        <div className={`flex flex-col justify-end rounded-[28px] p-8 md:col-span-2 md:row-span-2 ${a.bg} ${a.on}`}>
          <p className="font-anton text-8xl leading-none md:text-[150px]">{s0.value}</p>
          <p className="mt-4 max-w-sm text-lg font-medium">{s0.label}</p>
        </div>
        {[s1, s2].filter(Boolean).map((s) =>
        <div key={s.label} className="flex flex-col justify-end rounded-[28px] bg-white p-6 text-ink">
            <p className="font-tight text-5xl font-extrabold tracking-[-0.05em]">{s.value}</p>
            <p className="mt-2 text-sm text-stone">{s.label}</p>
          </div>
        )}
        <img src={(story.gallery[1] ?? story.image)} alt="" className="h-[220px] w-full rounded-[28px] object-cover md:h-full" />
        {s3 && <div className="flex flex-col justify-end rounded-[28px] bg-ink p-6 text-bone">
          <p className="font-tight text-5xl font-extrabold tracking-[-0.05em]">{s3.value}</p>
          <p className="mt-2 text-sm text-bone/60">{s3.label}</p>
        </div>}
      </div>
    </section>);

}