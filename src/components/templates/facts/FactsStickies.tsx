import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Facts as sticky notes on a research board. */
export function FactsStickies({ story }: TemplateProps) {
  const colours = ['bg-criersoft', 'bg-white', 'bg-crierlight'];
  const tilt = [-3, 2, -1.5, 3, -2];
  return (
    <section className="w-full bg-crierdeep px-6 py-16 md:px-14 md:py-20">
      <p className="font-marker text-4xl text-white">things gangan wrote down →</p>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
        {story.facts.map((f, i) =>
        <li key={f.hook} className={`min-h-[220px] p-5 text-ink shadow-[0_14px_30px_rgba(0,0,0,0.3)] ${colours[i % colours.length]}`} style={{ transform: `rotate(${tilt[i % tilt.length]}deg)` }}>
            <p className="font-marker text-xl leading-snug">{f.hook}</p>
            <p className="mt-3 text-sm leading-snug">{f.reveal}</p>
          </li>
        )}
      </ul>
    </section>);

}