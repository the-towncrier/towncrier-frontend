import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** Events alternate either side of a centre spine. */
export function TimelineZigzag({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  return (
    <section className="relative w-full bg-canvas px-6 py-16 text-ink md:px-14 md:py-20">
      <span className="absolute bottom-16 left-6 top-16 w-[2px] bg-ink md:left-1/2" aria-hidden />
      <ol className="relative space-y-10">
        {story.timeline.map((e, i) => {
          const right = i % 2 === 1;
          return (
            <li key={e.year + e.title} className={`relative pl-8 md:w-1/2 md:pl-0 ${right ? 'md:ml-auto md:pl-12' : 'md:pr-12 md:text-right'}`}>
              <span className={`absolute left-[-7px] top-2 h-4 w-4 rotate-45 ${a.bg} ${right ? 'md:left-[-8px]' : 'md:left-auto md:right-[-8px]'}`} />
              <p className="font-anton text-4xl leading-none">{e.year}</p>
              <p className="mt-2 font-tight text-xl font-bold tracking-tight">{e.title}</p>
              <p className="mt-1 text-base leading-relaxed text-ink/65">{e.body}</p>
            </li>);

        })}
      </ol>
    </section>);

}