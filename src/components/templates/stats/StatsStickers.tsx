import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Numbers as round stickers slapped on a blue board. */
export function StatsStickers({ story }: TemplateProps) {
  const looks = ['bg-crierlight text-ink', 'bg-white text-crier', 'bg-crier text-white', 'bg-criersoft text-ink'];
  const tilt = [-6, 4, -3, 7];
  return (
    <section className="w-full bg-crier px-6 py-16 md:px-14 md:py-20">
      <ul className="flex flex-wrap justify-center gap-8">
        {story.stats.map((s, i) =>
        <li key={s.label} className={`flex h-[230px] w-[230px] flex-col items-center justify-center rounded-full p-6 text-center shadow-[0_16px_32px_rgba(0,0,0,0.25)] ${looks[i % looks.length]}`} style={{ transform: `rotate(${tilt[i % tilt.length]}deg)` }}>
            <span className="font-anton text-5xl leading-none">{s.value}</span>
            <span className="mt-2 text-sm leading-snug">{s.label}</span>
          </li>
        )}
      </ul>
    </section>);

}