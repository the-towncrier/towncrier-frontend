import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { PersonAvatar } from '../kit/PersonAvatar';

/** Edge-to-edge portraits in greyscale; hover brings colour and the name. */
export function PeoplePortraitWall({ story }: TemplateProps) {
  return (
    <section className="w-full bg-ink">
      <ul className="grid grid-cols-2 md:grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
        {story.people.map((p) =>
        <li key={p.name} tabIndex={0} className="group relative aspect-[3/4] overflow-hidden focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-tc-sun">
            <PersonAvatar person={p} className="h-full w-full !rounded-none text-6xl grayscale transition-[filter] duration-200 group-hover:grayscale-0 group-focus:grayscale-0" tone="bg-crier text-criersoft" />
            <div className="absolute inset-x-0 bottom-0 bg-crier p-4 text-white">
              <p className="font-tight font-bold">{p.name}</p>
              <p className="text-xs text-criersoft">{p.role}</p>
            </div>
          </li>
        )}
      </ul>
    </section>);

}