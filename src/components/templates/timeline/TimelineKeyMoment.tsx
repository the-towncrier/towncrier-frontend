import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** One turning point gets the spotlight; the rest run small beside it. */
export function TimelineKeyMoment({ story }: TemplateProps) {
  const k = Math.floor(story.timeline.length / 2);
  const key = story.timeline[k];
  return (
    <section className="grid w-full gap-8 bg-crierlight px-6 py-16 md:grid-cols-12 md:px-14 md:py-20">
      <div className="rounded-[28px] bg-crier p-8 text-white md:col-span-7 md:p-10">
        <p className="font-mono text-xs text-tc-sun">The turning point</p>
        <p className="mt-3 font-anton text-8xl leading-none">{key.year}</p>
        <p className="mt-4 font-tight text-3xl font-bold">{key.title}</p>
        <p className="mt-2 text-white/85">{key.body}</p>
      </div>
      <ol className="space-y-3 md:col-span-5">
        {story.timeline.map((e, i) => i !== k &&
        <li key={e.year + e.title} className="flex gap-4 rounded-[18px] bg-white p-4">
            <span className="w-16 shrink-0 font-anton text-xl text-crier">{e.year}</span>
            <span className="font-tight font-semibold text-ink">{e.title}</span>
          </li>
        )}
      </ol>
    </section>);

}