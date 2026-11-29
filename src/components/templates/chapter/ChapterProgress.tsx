import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** Segmented progress across the top: click any chapter tab to read that act. */
export function ChapterProgress({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const [current, setCurrent] = useState(0);
  const ch = story.chapters[current] || story.chapters[0];
  return (
    <section className="w-full bg-char px-6 py-16 text-bone md:px-14 md:py-20">
      <div className="flex gap-2" role="tablist">
        {story.chapters.map((c, i) =>
        <button
          key={c.title}
          type="button"
          role="tab"
          aria-selected={i === current}
          onClick={() => setCurrent(i)}
          className="flex-1 text-left cursor-pointer group focus:outline-none"
        >
            <div className={`h-1.5 rounded-full transition-colors ${i <= current ? a.bg : 'bg-line group-hover:bg-bone/30'}`} />
            <p className={`mt-2 hidden truncate text-xs transition-colors md:block ${i === current ? 'text-bone font-bold' : 'text-bone/45 group-hover:text-bone/80'}`}>{c.title}</p>
          </button>
        )}
      </div>
      <div className="mt-16 grid gap-8 md:grid-cols-12 md:items-end">
        <h2 className="font-tight text-5xl font-extrabold leading-[0.95] tracking-[-0.05em] md:col-span-7 md:text-7xl">{ch.title}</h2>
        <p className="text-lg leading-relaxed text-bone/70 md:col-span-5">{ch.body}</p>
      </div>
    </section>);

}