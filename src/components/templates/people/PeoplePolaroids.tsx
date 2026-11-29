import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { PersonAvatar } from '../kit/PersonAvatar';

/** Each person on a polaroid with a handwritten name. */
export function PeoplePolaroids({ story }: TemplateProps) {
  const tilt = [-3, 2, -1.5, 3, -2];
  return (
    <section className="w-full bg-crier px-6 py-16 md:px-14 md:py-20">
      <ul className="flex flex-wrap justify-center gap-8">
        {story.people.map((p, i) =>
        <li key={p.name} className="w-[220px] bg-white p-3 pb-5 shadow-[0_18px_30px_rgba(0,0,0,0.3)]" style={{ transform: `rotate(${tilt[i % tilt.length]}deg)` }}>
            <PersonAvatar person={p} className="aspect-square h-auto w-full !rounded-none text-5xl" />
            <p className="mt-3 font-marker text-xl text-ink">{p.name}</p>
            <p className="font-marker text-sm text-crier">{p.role}</p>
          </li>
        )}
      </ul>
    </section>);

}