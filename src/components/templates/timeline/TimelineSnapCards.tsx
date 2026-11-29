import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Big swipeable cards, one event each, snapping into place. */
export function TimelineSnapCards({ story }: TemplateProps) {
  const tones = ['bg-crier text-white', 'bg-criersoft text-ink', 'bg-white text-ink'];
  return (
    <section className="w-full bg-crierlight py-16 md:py-20">
      <ol className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 md:px-14">
        {story.timeline.map((e, i) =>
        <li key={e.year + e.title} className={`flex h-[380px] w-[82%] max-w-[420px] shrink-0 snap-center flex-col rounded-[32px] p-8 ${tones[i % tones.length]}`}>
            <span className="font-mono text-xs opacity-70">{String(i + 1).padStart(2, '0')} / {String(story.timeline.length).padStart(2, '0')}</span>
            <p className="mt-auto font-anton text-7xl leading-none">{e.year}</p>
            <p className="mt-3 font-tight text-2xl font-bold">{e.title}</p>
            <p className="mt-1 opacity-80">{e.body}</p>
          </li>
        )}
      </ol>
    </section>);

}