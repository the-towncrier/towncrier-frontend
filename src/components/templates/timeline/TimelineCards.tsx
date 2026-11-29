import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** Swipeable cards, each with a picture. Good on phones. */
export function TimelineCards({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  return (
    <section className="w-full bg-paperwhite py-16 text-ink md:py-20">
      <div className="flex items-end justify-between px-6 md:px-14">
        <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em] md:text-5xl">Swipe through time</h2>
        <p className="font-mono text-xs text-stone">{story.timeline[0].year} → {story.timeline[story.timeline.length - 1].year}</p>
      </div>
      <ol className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 md:px-14">
        {story.timeline.map((e, i) =>
        <li key={e.year + e.title} className="w-[280px] shrink-0 snap-start overflow-hidden rounded-[24px] bg-white shadow-[0_10px_30px_rgba(15,19,28,0.08)]">
            <img src={story.gallery[i % story.gallery.length]} alt="" className="h-[180px] w-full object-cover" />
            <div className="p-5">
              <span className={`inline-block rounded-full px-3 py-1 font-mono text-[11px] ${a.bg} ${a.on}`}>{e.year}</span>
              <p className="mt-3 font-tight text-xl font-bold tracking-tight">{e.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-stone">{e.body}</p>
            </div>
          </li>
        )}
      </ol>
    </section>);

}