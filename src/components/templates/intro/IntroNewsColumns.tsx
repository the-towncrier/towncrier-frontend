import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A broadsheet opening: byline, rule, two justified columns. */
export function IntroNewsColumns({ story }: TemplateProps) {
  const text = [story.summary, ...story.body.slice(0, 1)];
  return (
    <section className="w-full bg-paperwhite px-6 py-16 text-ink md:px-14 md:py-20">
      <div className="flex flex-wrap justify-between gap-2 border-y-2 border-ink py-2 font-mono text-xs">
        <span>By Gangan, Towncrier AI Studio</span><span>{story.place} · {story.period}</span>
      </div>
      <div className="mt-6 gap-10 text-justify font-serif text-xl leading-relaxed md:columns-2">
        {text.map((t, i) => <p key={i} className="mb-4">{t}</p>)}
      </div>
    </section>);

}