import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** Typed onto a document, with a stamp. For quotes from records and chronicles. */
export function QuoteDocument({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const q = story.quote;
  return (
    <figure className="w-full bg-ash px-6 py-16 md:px-14 md:py-20">
      <div className="relative mx-auto max-w-3xl -rotate-1 bg-white p-8 text-ink shadow-[0_30px_60px_rgba(0,0,0,0.35)] md:p-14">
        <p className="flex justify-between font-mono text-[11px] text-ink/50">
          <span>EXTRACT</span>
          <span>{story.period}</span>
        </p>
        <blockquote className="mt-8 font-mono text-lg leading-[1.8] md:text-2xl">{q.text}</blockquote>
        <figcaption className="mt-8 font-mono text-sm text-ink/60">— {q.by}<br />{q.note}</figcaption>
        <span className={`absolute bottom-8 right-8 rotate-[-12deg] border-[3px] px-3 py-1 font-anton text-2xl uppercase md:text-3xl ${a.border} ${a.onLight}`}>On record</span>
      </div>
    </figure>);

}