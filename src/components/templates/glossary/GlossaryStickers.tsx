import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Words as die-cut stickers scattered on blue. */
export function GlossaryStickers({ story }: TemplateProps) {
  const tones = ['bg-crierlight text-ink', 'bg-white text-crier', 'bg-crier text-white', 'bg-criersoft text-ink'];
  const tilt = [-4, 3, -2, 5, -3];
  return (
    <section className="w-full bg-crier px-6 py-16 md:px-14 md:py-20">
      <ul className="flex flex-wrap justify-center gap-6">
        {story.terms.map((t, i) =>
        <li key={t.term} className={`w-[240px] rounded-[28px] border-4 border-white p-5 shadow-[0_14px_28px_rgba(0,0,0,0.25)] ${tones[i % tones.length]}`} style={{ transform: `rotate(${tilt[i % tilt.length]}deg)` }}>
            <p className="font-anton text-3xl uppercase leading-none">{t.term}</p>
            <p className="mt-2 text-sm">{t.meaning}</p>
          </li>
        )}
      </ul>
    </section>);

}