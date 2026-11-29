import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Legacy as a clean table: when, what, why it matters. */
export function LegacyTable({ story }: TemplateProps) {
  return (
    <section className="w-full bg-paperwhite px-6 py-16 text-ink md:px-14 md:py-20">
      <table className="w-full text-left">
        <caption className="mb-4 text-left font-tight text-3xl font-extrabold tracking-[-0.04em]">Legacy at a glance</caption>
        <thead><tr className="border-b-2 border-crier font-mono text-xs text-crier"><th className="py-3 font-normal">When</th><th className="py-3 font-normal">What</th><th className="hidden py-3 font-normal md:table-cell">Why it matters</th></tr></thead>
        <tbody>{story.legacy.map((l) =>
          <tr key={l.title} className="border-b border-hair align-top"><td className="py-4 pr-4 font-mono text-sm text-stone">{l.when ?? '—'}</td><td className="py-4 pr-4 font-tight text-lg font-bold">{l.title}<p className="mt-1 text-sm font-normal text-stone md:hidden">{l.body}</p></td><td className="hidden py-4 text-stone md:table-cell">{l.body}</td></tr>
          )}</tbody>
      </table>
    </section>);

}