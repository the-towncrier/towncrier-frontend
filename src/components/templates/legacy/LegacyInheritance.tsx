import React from 'react';
import { GiftIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** "What we inherited": each legacy as a gift tag. */
export function LegacyInheritance({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crierlight px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="font-anton text-5xl uppercase leading-none md:text-7xl">What we inherited</h2>
      <ul className="mt-10 grid gap-4 md:grid-cols-[repeat(auto-fit,minmax(240px,1fr))]">
        {story.legacy.map((l) =>
        <li key={l.title} className="relative flex flex-col rounded-[14px] rounded-tl-[40px] bg-white p-6 pt-10">
            <span className="absolute left-5 top-4 h-3 w-3 rounded-full border-2 border-ink" aria-hidden />
            <GiftIcon className="h-6 w-6 text-crier" />
            <p className="mt-3 font-tight text-xl font-bold">{l.title}</p>
            <p className="mt-1 text-sm text-ink/70">{l.body}</p>
          </li>
        )}
      </ul>
    </section>);

}