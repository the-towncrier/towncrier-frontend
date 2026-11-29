import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Broadsheet columns with a rule between them. */
export function ProseColumns({ story }: TemplateProps) {
  return (
    <section className="w-full bg-paperwhite px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="border-b-2 border-ink pb-4 font-serif text-4xl md:text-5xl">{story.title}</h2>
      <div className="mt-8 gap-10 text-[17px] leading-[1.7] text-ink/85 [column-rule:1px_solid_#dfe3ea] md:columns-2 lg:columns-3">
        {story.body.map((p, i) =>
        <p key={i} className="mb-5 break-inside-avoid-column">{p}</p>
        )}
      </div>
    </section>);

}