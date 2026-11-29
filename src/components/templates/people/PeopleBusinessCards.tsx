import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Each person on a crisp business card, scattered on a desk. */
export function PeopleBusinessCards({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crier px-6 py-16 md:px-14 md:py-20">
      <ul className="flex flex-wrap justify-center gap-6">
        {story.people.map((p, i) =>
        <li key={p.name} className={`flex h-[180px] w-[320px] flex-col justify-between rounded-[10px] p-6 shadow-[0_18px_30px_rgba(0,0,0,0.25)] ${i % 2 ? 'bg-crierlight text-ink' : 'bg-white text-ink'}`} style={{ transform: `rotate(${[-2, 1.5, -1, 2][i % 4]}deg)` }}>
            <div>
              <p className="font-tight text-xl font-extrabold tracking-[-0.03em]">{p.name}</p>
              <p className="text-sm text-crier">{p.role}</p>
            </div>
            <p className="border-t border-ink/15 pt-2 text-xs text-ink/70">{p.line}</p>
          </li>
        )}
      </ul>
    </section>);

}