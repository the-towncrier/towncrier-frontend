import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A stone-like inscription block. Solemn and permanent. */
export function LegacyMonument({ story }: TemplateProps) {
  return (
    <section className="flex w-full justify-center bg-crierlight px-6 py-16 md:py-20">
      <div className="w-full max-w-2xl">
        <div className="rounded-t-[120px] bg-criersoft px-8 pb-10 pt-16 text-center text-ink shadow-[inset_0_-8px_0_rgba(0,0,0,0.08)]">
          <p className="font-serif text-xl tracking-[0.3em]">IN MEMORY OF</p>
          <p className="mt-3 font-anton text-5xl uppercase leading-none md:text-6xl">{story.short}</p>
          <p className="mt-2 font-mono text-xs">{story.period}</p>
          <ul className="mt-8 space-y-2 font-serif text-lg italic">{story.legacy.map((l) => <li key={l.title}>{l.title}</li>)}</ul>
        </div>
        <div className="h-6 rounded-b-[6px] bg-stone" aria-hidden />
      </div>
    </section>);

}