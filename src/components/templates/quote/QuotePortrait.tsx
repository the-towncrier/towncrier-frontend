import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** Portrait crop left, quote right. Puts a face to the words. */
export function QuotePortrait({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const q = story.quote;
  return (
    <figure className="grid w-full items-center gap-10 bg-paperwhite px-6 py-16 text-ink md:grid-cols-12 md:px-14 md:py-20">
      <div className={`relative md:col-span-4 ${a.bg}`}>
        <img src={story.image} alt="" className="h-[380px] w-full translate-x-3 -translate-y-3 object-cover md:h-[440px]" />
      </div>
      <div className="md:col-span-8 md:pl-6">
        <blockquote className="font-serif text-3xl leading-[1.2] md:text-5xl">“{q.text}”</blockquote>
        <figcaption className="mt-8 border-t border-hair pt-5 text-sm text-stone">
          <span className="font-semibold text-ink">{q.by}</span> — {q.note}
        </figcaption>
      </div>
    </figure>);

}