import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Events climb like stairs: each step a little higher. For rises to power. */
export function TimelineStairs({ story }: TemplateProps) {
  const n = story.timeline.length;
  return (
    <section className="w-full overflow-x-auto bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <h2 className="font-anton text-5xl uppercase text-ink md:text-6xl">The climb</h2>
      <ol className="mt-8 flex min-w-[720px] items-end gap-2">
        {story.timeline.map((e, i) =>
        <li key={e.year + e.title} className="flex flex-1 flex-col">
            <div className="mb-3 px-1"><p className="font-anton text-2xl text-crier">{e.year}</p><p className="text-sm font-semibold leading-tight text-ink">{e.title}</p></div>
            <div className="rounded-t-[10px] bg-crier" style={{ height: 40 + i / Math.max(1, n - 1) * 200 }} />
          </li>
        )}
      </ol>
    </section>);

}