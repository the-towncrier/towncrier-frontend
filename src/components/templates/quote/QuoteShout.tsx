import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** All caps condensed, edge to edge. For lines that should be shouted. */
export function QuoteShout({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const q = story.quote;
  return (
    <figure className="w-full bg-ink px-6 py-16 md:px-14 md:py-20">
      <blockquote className={`font-anton text-5xl uppercase leading-[0.95] md:text-[88px] ${a.onDark}`}>{q.text}</blockquote>
      <figcaption className="mt-8 font-mono text-xs text-bone/60">{q.by} / {q.note}</figcaption>
    </figure>);

}