import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** A wall of names; hover or focus one to hear about them. */
export function PeopleNameWall({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const [i, setI] = useState(0);
  const p = story.people[i];
  return (
    <section className="w-full bg-ink px-6 py-16 text-bone md:px-14 md:py-20">
      <ul className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
        {story.people.map((x, k) =>
        <li key={x.name}>
            <button
            type="button"
            onMouseEnter={() => setI(k)}
            onFocus={() => setI(k)}
            onClick={() => setI(k)}
            className={`font-anton text-5xl uppercase leading-[1] transition-colors duration-150 md:text-8xl ${k === i ? a.onDark : 'text-bone/25 hover:text-bone/60'}`}>
            
              {x.name}
            </button>
          </li>
        )}
      </ul>
      <div className="mt-10 flex flex-wrap items-baseline gap-4 border-t border-line pt-6" aria-live="polite">
        <span className="font-mono text-xs text-bone/50">{p.role}</span>
        <span className="text-xl">{p.line}</span>
      </div>
    </section>);

}