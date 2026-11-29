import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Three narrow columns with column rules, like a newspaper. */
export function ProseNewsprint({ story }: TemplateProps) {
  return (
    <section className="w-full bg-paperwhite px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="border-b-4 border-ink pb-3 font-serif text-4xl md:text-5xl">{story.title}</h2>
      <div className="mt-6 gap-8 text-justify text-[15px] leading-[1.65] [column-rule:1px_solid_#e0e2e6] sm:columns-2 lg:columns-3">
        {story.body.map((p, i) =>
        <p key={i} className="mb-4">{i === 0 && <span className="font-bold uppercase text-crier">{story.place} — </span>}{p}</p>
        )}
      </div>
    </section>);

}