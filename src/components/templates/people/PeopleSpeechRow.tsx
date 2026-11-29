import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { PersonAvatar } from '../kit/PersonAvatar';

/** A row of people, each with a speech bubble above. Comic-strip tone. */
export function PeopleSpeechRow({ story }: TemplateProps) {
  return (
    <section className="w-full overflow-x-auto bg-crier px-6 py-16 md:px-14 md:py-20">
      <ul className="flex min-w-max items-end gap-6">
        {story.people.map((p) =>
        <li key={p.name} className="flex w-[220px] flex-col items-center">
            <p className="relative rounded-[20px] bg-white p-4 text-sm text-ink after:absolute after:-bottom-2 after:left-1/2 after:h-4 after:w-4 after:-translate-x-1/2 after:rotate-45 after:bg-white">{p.line}</p>
            <PersonAvatar person={p} className="mt-5 h-24 w-24 border-4 border-white text-2xl" tone="bg-tc-sun text-ink" />
            <p className="mt-3 font-tight font-bold text-white">{p.name}</p>
            <p className="text-xs text-criersoft">{p.role}</p>
          </li>
        )}
      </ul>
    </section>);

}