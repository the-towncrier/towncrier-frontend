import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A book-style index: each term with the chapters it appears in. */
export function GlossaryBookIndex({ story }: TemplateProps) {
  const where = (term: string) => story.chapters.map((c, i) => `${c.title} ${c.body}`.toLowerCase().includes(term.toLowerCase()) ? i + 1 : 0).filter(Boolean);
  const sorted = [...story.terms].sort((a, b) => a.term.localeCompare(b.term));
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="font-serif text-4xl">Index</h2>
      <ul className="mt-6 gap-10 md:columns-2">
        {sorted.map((t) => {
          const ch = where(t.term);
          return (
            <li key={t.term} className="mb-3 flex break-inside-avoid items-baseline gap-2">
              <span className="font-tight font-bold">{t.term}</span>
              <span className="flex-1 border-b border-dotted border-stone" aria-hidden />
              <span className="font-mono text-sm text-crier">{ch.length ? `ch. ${ch.join(', ')}` : 'throughout'}</span>
            </li>);

        })}
      </ul>
    </section>);

}