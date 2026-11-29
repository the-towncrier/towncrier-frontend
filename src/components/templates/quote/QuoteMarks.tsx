import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** Oversized accent quote marks as graphic objects. */
export function QuoteMarks({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const q = story.quote;
  return (
    <figure className="relative w-full overflow-hidden bg-bone px-6 py-16 text-ink md:px-14 md:py-24">
      <span className={`pointer-events-none absolute -left-2 -top-16 select-none font-archivo text-[280px] leading-none md:text-[420px] ${a.onLight}`} aria-hidden>“</span>
      <blockquote className="relative ml-auto max-w-4xl pt-24 font-archivo text-3xl leading-[1.08] tracking-[-0.04em] md:pt-20 md:text-5xl">{q.text}</blockquote>
      <figcaption className="relative ml-auto mt-8 flex max-w-4xl items-center gap-4">
        <span className={`h-10 w-10 rounded-full ${a.bg}`} />
        <span>
          <span className="block font-tight text-lg font-bold">{q.by}</span>
          <span className="block text-sm text-stone">{q.note}</span>
        </span>
      </figcaption>
    </figure>);

}