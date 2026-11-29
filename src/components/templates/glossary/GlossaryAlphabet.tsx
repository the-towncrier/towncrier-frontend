import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Grouped by first letter, with a big letter marking each group. */
export function GlossaryAlphabet({ story }: TemplateProps) {
  const groups = [...story.terms].sort((a, b) => a.term.localeCompare(b.term)).reduce<Record<string, typeof story.terms>>((acc, t) => {
    const k = t.term[0].toUpperCase();
    (acc[k] ||= []).push(t);
    return acc;
  }, {});
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="font-tight text-lg font-bold text-crier">A–Z of {story.short}</h2>
      <div className="mt-8 space-y-2">
        {Object.entries(groups).map(([letter, list]) =>
        <div key={letter} className="grid gap-4 border-t border-hair py-5 md:grid-cols-[120px_1fr]">
            <p className="font-anton text-6xl leading-none text-crier">{letter}</p>
            <dl className="space-y-4">
              {list.map((t) =>
            <div key={t.term}>
                  <dt className="font-tight text-xl font-bold">{t.term}</dt>
                  <dd className="text-stone">{t.meaning}</dd>
                </div>
            )}
            </dl>
          </div>
        )}
      </div>
    </section>);

}