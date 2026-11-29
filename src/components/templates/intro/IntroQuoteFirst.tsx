import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A line from the story sets the tone, then the summary. */
export function IntroQuoteFirst({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crierdeep px-6 py-16 text-white md:px-14 md:py-20">
      <div className="mx-auto max-w-4xl">
        <p className="font-serif text-4xl italic leading-tight md:text-5xl">“{story.quote.text}”</p>
        <p className="mt-3 font-mono text-xs text-criersoft">{story.quote.by}</p>
        <div className="mt-10 border-t border-white/20 pt-6">
          <p className="max-w-2xl text-lg leading-relaxed text-white/85">{story.summary}</p>
        </div>
      </div>
    </section>);

}