import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Small type, huge whitespace, hairline rules. Restraint as emphasis. */
export function QuoteMinimal({ story }: TemplateProps) {
  const q = story.quote;
  return (
    <figure className="w-full bg-paperwhite px-6 py-24 text-ink md:px-14 md:py-36">
      <div className="mx-auto max-w-xl border-y border-ink py-10">
        <blockquote className="text-xl leading-[1.6] md:text-2xl">{q.text}</blockquote>
        <figcaption className="mt-6 flex justify-between font-mono text-[11px] text-stone">
          <span>{q.by}</span>
          <span>{q.note}</span>
        </figcaption>
      </div>
    </figure>);

}