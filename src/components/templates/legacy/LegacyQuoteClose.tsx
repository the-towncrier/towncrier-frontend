import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The story's quote, re-read in light of what came after. */
export function LegacyQuoteClose({ story }: TemplateProps) {
  return (
    <section className="w-full bg-canvas px-6 py-20 text-center text-ink md:py-24">
      <p className="mx-auto max-w-4xl font-serif text-4xl italic leading-tight md:text-6xl">“{story.quote.text}”</p>
      <p className="mt-4 font-mono text-xs text-crier">{story.quote.by}</p>
      <div className="mx-auto mt-12 max-w-2xl border-t border-ink/20 pt-6">
        <p className="font-tight text-xl font-bold">{story.legacy[0]?.title}</p>
        <p className="mt-2 text-ink/70">{story.legacy[0]?.body}</p>
      </div>
    </section>);

}