import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Typed dictionary entries with headword, label and gloss. */
export function GlossaryEntry({ story }: TemplateProps) {
  return (
    <section className="w-full bg-canvas px-6 py-16 text-ink md:py-20">
      <div className="mx-auto max-w-3xl space-y-8 font-mono">
        {story.terms.map((t, i) =>
        <article key={t.term}>
            <p className="text-2xl font-bold">{t.term} <span className="text-sm font-normal italic text-crier">n.</span> <sup className="text-xs text-stone">{i + 1}</sup></p>
            <p className="mt-1 border-l-2 border-crier pl-4 text-base leading-relaxed">{t.meaning}</p>
            <p className="mt-1 pl-4 text-xs text-stone">As used in: {story.short}</p>
          </article>
        )}
      </div>
    </section>);

}