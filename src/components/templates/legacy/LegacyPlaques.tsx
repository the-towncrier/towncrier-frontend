import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Each legacy item on a round blue heritage plaque. */
export function LegacyPlaques({ story }: TemplateProps) {
  return (
    <section className="w-full bg-paperwhite px-6 py-16 md:px-14 md:py-20">
      <ul className="flex flex-wrap justify-center gap-8">
        {story.legacy.map((l) =>
        <li key={l.title} className="flex h-64 w-64 flex-col items-center justify-center rounded-full border-[6px] border-white bg-crier p-8 text-center text-white shadow-[0_0_0_3px_#1f3c88,0_20px_40px_rgba(31,60,136,0.25)]">
            <p className="font-mono text-[10px] tracking-[0.2em] text-criersoft">{(l.when ?? story.place).toUpperCase()}</p>
            <p className="mt-2 font-tight text-xl font-extrabold leading-tight">{l.title}</p>
            <p className="mt-2 text-xs text-white/80">{l.body}</p>
          </li>
        )}
      </ul>
    </section>);

}