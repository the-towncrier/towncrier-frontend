import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { PersonAvatar } from '../kit/PersonAvatar';

/** People introduced in the order they enter the story, beside the timeline. */
export function PeopleEntrances({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em]">In order of appearance</h2>
      <ol className="mt-8 border-l-2 border-crier">
        {story.people.map((p, i) =>
        <li key={p.name} className="relative flex items-center gap-4 pb-8 pl-8 last:pb-0">
            <span className="absolute -left-[7px] top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-crier" />
            <span className="w-16 font-mono text-xs text-crier">{story.timeline[i]?.year ?? ''}</span>
            <PersonAvatar person={p} className="h-14 w-14 text-base" />
            <span><span className="block font-tight text-lg font-bold">{p.name}</span><span className="text-sm text-stone">{p.role}</span></span>
          </li>
        )}
      </ol>
    </section>);

}