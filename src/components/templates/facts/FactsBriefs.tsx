import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** "In brief": newspaper briefs in narrow columns with rules. */
export function FactsBriefs({ story }: TemplateProps) {
  return (
    <section className="w-full bg-paperwhite px-6 py-16 text-ink md:px-14 md:py-20">
      <p className="border-y-2 border-ink py-2 font-serif text-3xl">In brief</p>
      <div className="mt-6 gap-8 [column-rule:1px_solid_#e0e2e6] sm:columns-2 lg:columns-3">
        {story.facts.map((f) =>
        <article key={f.hook} className="mb-6 break-inside-avoid">
            <h3 className="font-tight text-lg font-extrabold leading-tight">{f.hook}</h3>
            <p className="mt-1 text-sm leading-relaxed text-ink/80">{f.reveal}</p>
          </article>
        )}
      </div>
    </section>);

}