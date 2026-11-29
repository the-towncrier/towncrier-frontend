import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';
import { Gangan } from '../../mascot/Gangan';

/** Gangan reads the quote aloud. Playful framing, faithful text. */
export function QuoteGangan({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const q = story.quote;
  return (
    <figure className={`w-full px-6 py-16 md:px-14 md:py-20 ${a.bg} ${a.on}`}>
      <div className="flex flex-col items-start gap-6 md:flex-row md:items-end">
        <div className="shrink-0">
          <Gangan mood="listening" size={170} trackCursor={false} label="" />
        </div>
        <div className="relative max-w-3xl rounded-[32px] rounded-bl-[6px] bg-white p-8 text-ink shadow-[0_20px_50px_rgba(15,19,28,0.15)] md:p-10">
          <p className="font-mono text-[11px] text-stone">Gangan reads it out</p>
          <blockquote className="mt-3 font-tight text-2xl font-bold leading-[1.25] tracking-[-0.03em] md:text-4xl">“{q.text}”</blockquote>
          <figcaption className="mt-5 text-sm text-stone">{q.by} · {q.note}</figcaption>
        </div>
      </div>
    </figure>);

}