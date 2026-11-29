import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { PersonAvatar } from '../kit/PersonAvatar';

/** A closing cast list: everyone the reader met, one line each. */
export function EndingWhoYouMet({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-20">
      <h2 className="font-anton text-5xl uppercase leading-none md:text-6xl">Who you met</h2>
      <ul className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {story.people.map((p) =>
        <li key={p.name} className="flex items-start gap-4">
            <PersonAvatar person={p} className="h-16 w-16 border-2 border-white" />
            <div>
              <p className="font-tight text-lg font-bold leading-tight">{p.name}</p>
              <p className="text-sm text-criersoft">{p.role}</p>
              <p className="mt-2 text-sm leading-relaxed text-white/80">{p.line}</p>
            </div>
          </li>
        )}
      </ul>
    </section>);

}