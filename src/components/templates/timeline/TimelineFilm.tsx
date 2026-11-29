import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Each event on a frame of film, scrolling sideways. */
export function TimelineFilm({ story }: TemplateProps) {
  const holes = <div className="flex gap-4 px-3 py-2" aria-hidden>{Array.from({ length: 60 }).map((_, i) => <span key={i} className="h-3 w-5 shrink-0 rounded-[3px] bg-white/80" />)}</div>;
  return (
    <section className="w-full bg-crier py-16 md:py-20">
      <h2 className="px-6 font-anton text-5xl uppercase text-white md:px-14 md:text-7xl">Frame by frame</h2>
      <div className="mt-8 overflow-x-auto">
        <div className="w-max overflow-hidden bg-ink">
          {holes}
          <ol className="flex gap-3 px-3">
            {story.timeline.map((e, i) =>
            <li key={e.year + e.title} className="w-[280px] shrink-0">
                <img src={story.photos[i % story.photos.length].src} alt="" className="h-[160px] w-full object-cover" />
                <div className="bg-char p-4 text-bone"><p className="font-anton text-2xl text-tc-sun">{e.year}</p><p className="font-tight font-bold">{e.title}</p><p className="mt-1 text-sm text-bone/70">{e.body}</p></div>
              </li>
            )}
          </ol>
          {holes}
        </div>
      </div>
    </section>);

}