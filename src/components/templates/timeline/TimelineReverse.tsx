import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** "How we got here": starts at the end and walks backwards. */
export function TimelineReverse({ story }: TemplateProps) {
  const list = [...story.timeline].reverse();
  return (
    <section className="w-full bg-ink px-6 py-16 text-bone md:px-14 md:py-20">
      <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em]">How we got here</h2>
      <ol className="mt-8 space-y-2">
        {list.map((e, i) =>
        <li key={e.year + e.title} className="grid items-baseline gap-4 rounded-[18px] p-5 md:grid-cols-[140px_1fr]" style={{ backgroundColor: i === 0 ? '#1f3c88' : '#161b26', opacity: 1 - i * 0.08 }}>
            <span className={`font-anton text-4xl ${i === 0 ? 'text-tc-sun' : 'text-criersoft'}`}>{e.year}</span>
            <span><span className="block font-tight text-xl font-bold">{e.title}</span><span className="text-bone/70">{e.body}</span></span>
          </li>
        )}
      </ol>
    </section>);

}