import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The route unrolled into one straight line, like a train line diagram. */
export function MapDistance({ story }: TemplateProps) {
  return (
    <section className="w-full overflow-x-auto bg-bone px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em] md:text-5xl">The line, straightened</h2>
      <ol className="relative mt-16 flex min-w-[760px] justify-between">
        <span className="absolute left-0 right-0 top-[14px] h-[10px] rounded-full bg-crier" aria-hidden />
        {story.places.map((p, i) =>
        <li key={p.name} className="relative flex w-[140px] flex-col items-center text-center">
            <span className="relative z-10 h-[38px] w-[38px] rounded-full border-[8px] border-crier bg-white" />
            <p className={`mt-4 font-anton text-3xl uppercase leading-none ${i === story.places.length - 1 ? 'text-crier' : ''}`}>{p.name}</p>
            <p className="mt-2 text-xs leading-snug text-stone">{p.note}</p>
          </li>
        )}
      </ol>
      <p className="mt-10 font-mono text-[11px] text-stone">{story.routeNote}</p>
    </section>);

}