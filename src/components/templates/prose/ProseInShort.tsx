import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

const firstSentence = (p: string) => (p.match(/^.*?[.!?](\s|$)/)?.[0] ?? p).trim();

/** Each paragraph with its first sentence pulled into the margin as a summary. */
export function ProseInShort({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <div className="mx-auto max-w-5xl space-y-10">
        {story.body.map((p, i) =>
        <div key={i} className="grid gap-4 border-t border-hair pt-6 md:grid-cols-12">
            <p className="font-tight text-lg font-bold leading-snug text-crier md:col-span-4">{firstSentence(p)}</p>
            <p className="text-lg leading-[1.75] md:col-span-8">{p}</p>
          </div>
        )}
      </div>
    </section>);

}