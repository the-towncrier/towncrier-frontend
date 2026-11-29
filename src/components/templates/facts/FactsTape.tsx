import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Facts printed on crossing strips of yellow and blue tape. */
export function FactsTape({ story }: TemplateProps) {
  return (
    <section className="w-full overflow-hidden bg-ink py-20">
      <div className="space-y-5">
        {story.facts.map((f, i) =>
        <div key={f.hook} className={`mx-[-5%] px-[8%] py-4 ${i % 2 ? 'rotate-[1.5deg] bg-crier text-white' : '-rotate-[1.5deg] bg-white text-ink'}`}>
            <p className="font-anton text-2xl uppercase leading-tight md:text-4xl">{f.hook} <span className="font-tight text-lg font-medium normal-case opacity-80 md:text-xl">{f.reveal}</span></p>
          </div>
        )}
      </div>
    </section>);

}