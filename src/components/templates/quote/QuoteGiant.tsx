import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** Centred serif, nothing else. Let the words breathe. */
export function QuoteGiant({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const q = story.quote;
  return (
    <figure className="w-full bg-crierdeep px-6 py-20 text-center text-bone md:px-14 md:py-28">
      <blockquote className="mx-auto max-w-5xl font-serif text-4xl italic leading-[1.12] md:text-6xl">“{q.text}”</blockquote>
      <figcaption className="mt-10 text-sm text-bone/55">
        <span className={`font-semibold ${a.onDark}`}>{q.by}</span> · {q.note}
      </figcaption>
    </figure>);

}