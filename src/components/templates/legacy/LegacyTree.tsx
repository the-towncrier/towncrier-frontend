import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A root (the story) feeding a row of outcomes, connected by lines. */
export function LegacyTree({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <div className="mx-auto w-fit rounded-full bg-crier px-8 py-4 font-anton text-3xl uppercase text-white">{story.short}</div>
      <div className="mx-auto h-10 w-0.5 bg-crier" aria-hidden />
      <div className="relative">
        <span className="absolute left-[12%] right-[12%] top-0 hidden h-0.5 bg-crier md:block" aria-hidden />
        <ul className="grid gap-6 md:grid-cols-[repeat(auto-fit,minmax(180px,1fr))]">
          {story.legacy.map((l) =>
          <li key={l.title} className="flex flex-col items-center text-center">
              <span className="hidden h-8 w-0.5 bg-crier md:block" aria-hidden />
              <div className="w-full rounded-[20px] bg-crierlight p-5"><p className="font-tight text-lg font-bold">{l.title}</p><p className="mt-1 text-sm text-stone">{l.body}</p></div>
            </li>
          )}
        </ul>
      </div>
    </section>);

}