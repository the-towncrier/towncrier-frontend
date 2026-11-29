import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Legacy items as notes pinned to a board. */
export function LegacyPostcardsHome({ story }: TemplateProps) {
  const tilt = [-3, 2, -1.5, 3, -2];
  return (
    <section className="w-full bg-crier px-6 py-16 md:px-14 md:py-20">
      <ul className="flex flex-wrap justify-center gap-6">
        {story.legacy.map((l, i) =>
        <li key={l.title} className="relative w-[280px] bg-white p-6 shadow-[0_18px_30px_rgba(0,0,0,0.25)]" style={{ transform: `rotate(${tilt[i % tilt.length]}deg)` }}>
            <span className="absolute -top-2 left-1/2 h-5 w-5 -translate-x-1/2 rounded-full bg-tc-tomato shadow" aria-hidden />
            <p className="font-marker text-xl text-crier">{l.title}</p>
            <p className="mt-2 text-sm text-ink">{l.body}</p>
          </li>
        )}
      </ul>
    </section>);

}