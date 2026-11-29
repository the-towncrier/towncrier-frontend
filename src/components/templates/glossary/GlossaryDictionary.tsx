import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Set like a page torn from a dictionary. */
export function GlossaryDictionary({ story }: TemplateProps) {
  return (
    <section className="w-full bg-canvas px-6 py-16 text-ink md:px-14 md:py-20">
      <div className="flex items-baseline justify-between border-b-2 border-ink pb-3 font-serif">
        <span className="text-3xl italic">The Towncrier Dictionary</span>
        <span className="font-mono text-xs">{story.short}</span>
      </div>
      <div className="mt-8 gap-12 md:columns-2">
        {story.terms.map((t) =>
        <p key={t.term} className="mb-6 break-inside-avoid font-serif text-xl leading-snug">
            <span className="font-bold text-crier">{t.term}</span> <span className="italic text-ink/50">—</span> {t.meaning}
          </p>
        )}
      </div>
    </section>);

}