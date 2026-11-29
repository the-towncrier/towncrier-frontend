import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Events grouped into eras (centuries, or decades for short spans). */
export function TimelineDecades({ story }: TemplateProps) {
  const nums = story.timeline.map((e) => parseInt(e.year.replace(/[^\d]/g, ''), 10));
  const span = Math.max(...nums) - Math.min(...nums);
  const size = span > 150 ? 100 : 10;
  const label = (n: number) => Number.isFinite(n) ? size === 100 ? `${Math.floor(n / 100) + 1}th century` : `${Math.floor(n / 10) * 10}s` : 'Undated';
  const groups = story.timeline.reduce<Record<string, typeof story.timeline>>((acc, e, i) => {
    const k = label(nums[i]);
    (acc[k] ||= []).push(e);
    return acc;
  }, {});
  return (
    <section className="w-full bg-paperwhite px-6 py-16 text-ink md:px-14 md:py-20">
      <div className="space-y-10">
        {Object.entries(groups).map(([era, events]) =>
        <div key={era} className="grid gap-4 md:grid-cols-12">
            <p className="font-anton text-4xl uppercase text-crier md:col-span-3">{era}</p>
            <ul className="space-y-3 md:col-span-9">
              {events.map((e) => <li key={e.year + e.title} className="rounded-[18px] bg-white p-5"><span className="font-mono text-xs text-crier">{e.year}</span><p className="font-tight text-xl font-bold">{e.title}</p><p className="text-stone">{e.body}</p></li>)}
            </ul>
          </div>
        )}
      </div>
    </section>);

}