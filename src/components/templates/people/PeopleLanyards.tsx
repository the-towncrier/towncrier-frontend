import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { PersonAvatar } from '../kit/PersonAvatar';

/** Each person on a hanging name badge. */
export function PeopleLanyards({ story }: TemplateProps) {
  return (
    <section className="w-full overflow-x-auto bg-crierlight px-6 pb-16 md:px-14">
      <ul className="flex min-w-max gap-6">
        {story.people.map((p) =>
        <li key={p.name} className="flex w-[210px] flex-col items-center">
            <span className="h-20 w-3 bg-crier" aria-hidden />
            <span className="-mt-1 h-4 w-10 rounded-[4px] bg-stone" aria-hidden />
            <div className="w-full rounded-[18px] bg-white p-5 text-center shadow-[0_14px_28px_rgba(0,0,0,0.15)]">
              <p className="font-mono text-[10px] text-crier">{story.short.toUpperCase()}</p>
              <PersonAvatar person={p} className="mx-auto mt-3 h-20 w-20 text-2xl" />
              <p className="mt-3 font-tight text-lg font-bold text-ink">{p.name}</p>
              <p className="mt-2 rounded-full bg-crier px-3 py-1 text-xs font-semibold text-white">{p.role}</p>
            </div>
          </li>
        )}
      </ul>
    </section>);

}