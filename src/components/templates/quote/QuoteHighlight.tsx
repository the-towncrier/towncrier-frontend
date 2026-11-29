import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** The key phrase marked like a reader's highlighter. */
export function QuoteHighlight({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const q = story.quote;
  const words = q.text.split(' ');
  const start = Math.floor(words.length * 0.35);
  const end = Math.min(words.length, start + Math.max(3, Math.floor(words.length * 0.3)));
  return (
    <figure className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-24">
      <blockquote className="max-w-5xl font-tight text-3xl font-semibold leading-[1.3] tracking-[-0.03em] md:text-5xl">
        {words.slice(0, start).join(' ')}{' '}
        <mark className={`box-decoration-clone px-1 ${a.bg} ${a.on}`}>{words.slice(start, end).join(' ')}</mark>{' '}
        {words.slice(end).join(' ')}
      </blockquote>
      <figcaption className="mt-8 flex items-center gap-3 font-mono text-xs text-stone">
        <span className="h-px w-10 bg-ink" /> {q.by} · {q.note}
      </figcaption>
    </figure>);

}