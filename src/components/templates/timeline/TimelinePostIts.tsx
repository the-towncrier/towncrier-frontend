import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Sticky notes strung along a piece of yarn. */
export function TimelinePostIts({ story }: TemplateProps) {
  const tones = ['bg-crierlight', 'bg-criersoft', 'bg-white'];
  return (
    <section className="w-full overflow-x-auto bg-crier px-6 py-16 md:px-14 md:py-20">
      <div className="relative min-w-max">
        <span className="absolute left-0 right-0 top-3 h-0.5 bg-white/70" aria-hidden />
        <ol className="flex gap-5">
          {story.timeline.map((e, i) =>
          <li key={e.year + e.title} className="relative w-[200px] pt-6">
              <span className="absolute left-1/2 top-1 h-4 w-4 -translate-x-1/2 rounded-full bg-tc-tomato" aria-hidden />
              <div className={`p-5 text-ink shadow-[0_12px_20px_rgba(0,0,0,0.25)] ${tones[i % tones.length]}`} style={{ transform: `rotate(${[-3, 2, -1, 3][i % 4]}deg)` }}>
                <p className="font-marker text-2xl">{e.year}</p>
                <p className="mt-1 font-marker text-base leading-tight">{e.title}</p>
              </div>
            </li>
          )}
        </ol>
      </div>
    </section>);

}