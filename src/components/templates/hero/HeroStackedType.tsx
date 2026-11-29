import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The short name repeated in outline, with one solid line. */
export function HeroStackedType({ story }: TemplateProps) {
  return (
    <section className="w-full overflow-hidden bg-crierdeep px-6 py-14 md:px-14">
      <p className="font-mono text-xs text-criersoft">{story.kicker}</p>
      <div className="mt-6 select-none font-anton uppercase leading-[0.82]" aria-hidden>
        {[0, 1, 2, 3, 4].map((i) =>
        <p key={i} className={`whitespace-nowrap text-[18vw] md:text-[160px] ${i === 2 ? 'text-tc-sun' : 'text-transparent [-webkit-text-stroke:1.5px_#9db4f0]'}`}>{story.short}</p>
        )}
      </div>
      <h1 className="mt-8 max-w-3xl font-tight text-3xl font-extrabold tracking-[-0.04em] text-white md:text-4xl">{story.title}</h1>
      <p className="mt-3 max-w-xl text-white/75">{story.hook}</p>
    </section>);

}