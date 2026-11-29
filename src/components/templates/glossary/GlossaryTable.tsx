import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A clean two-column reference table. */
export function GlossaryTable({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <table className="w-full text-left">
        <caption className="mb-4 text-left font-tight text-3xl font-extrabold tracking-[-0.04em]">Key terms</caption>
        <thead><tr className="border-b-2 border-crier font-mono text-xs text-crier"><th className="w-1/3 py-3 font-normal">Term</th><th className="py-3 font-normal">Meaning</th></tr></thead>
        <tbody>
          {story.terms.map((t) =>
          <tr key={t.term} className="border-b border-hair align-top"><th scope="row" className="py-4 pr-6 font-tight text-lg font-bold">{t.term}</th><td className="py-4 text-stone">{t.meaning}</td></tr>
          )}
        </tbody>
      </table>
    </section>);

}