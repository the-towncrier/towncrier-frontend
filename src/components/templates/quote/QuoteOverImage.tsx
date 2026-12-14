import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** Quote set over a darkened photo, bottom-aligned. */
export function QuoteOverImage({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const q = story.quote;
  return (
    <figure className="relative flex min-h-[560px] w-full items-end overflow-hidden bg-ink text-bone">
      <img src={(story.gallery[1] ?? story.image)} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-ink/65" />
      <div className="relative px-6 pb-14 md:px-14 md:pb-20">
        <div className={`mb-6 h-1 w-20 ${a.bg}`} />
        <blockquote className="max-w-4xl font-tight text-3xl font-bold leading-[1.15] tracking-[-0.03em] md:text-5xl">“{q.text}”</blockquote>
        <figcaption className="mt-6 font-mono text-xs text-bone/70">— {q.by}, {q.note}</figcaption>
      </div>
    </figure>);

}