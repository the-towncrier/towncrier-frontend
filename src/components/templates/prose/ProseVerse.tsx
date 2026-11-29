import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Sentences broken into centred lines, like oral poetry. */
export function ProseVerse({ story }: TemplateProps) {
  const stanzas = story.body.map((p) => p.split(/(?<=[.!?;,])\s+/));
  return (
    <section className="w-full bg-crierdeep px-6 py-20 text-center text-white md:py-24">
      <div className="mx-auto max-w-2xl space-y-10">
        {stanzas.map((lines, i) =>
        <div key={i} className="space-y-1 font-serif text-2xl italic leading-snug md:text-3xl">
            {lines.map((l, k) => <p key={k}>{l}</p>)}
          </div>
        )}
      </div>
    </section>);

}