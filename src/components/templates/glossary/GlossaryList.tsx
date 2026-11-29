import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A clean two-column word list. */
export function GlossaryList({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em] md:text-5xl">Words to know</h2>
      <dl className="mt-10 grid gap-x-12 md:grid-cols-2">
        {story.terms.map((t) =>
        <div key={t.term} className="border-t border-hair py-5">
            <dt className="font-tight text-xl font-bold text-crier">{t.term}</dt>
            <dd className="mt-1 text-ink/75">{t.meaning}</dd>
          </div>
        )}
      </dl>
    </section>);

}