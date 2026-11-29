import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A plain, scannable table of facts. */
export function FactsTable({ story }: TemplateProps) {
  return (
    <section className="w-full bg-paperwhite px-6 py-16 text-ink md:px-14 md:py-20">
      <table className="w-full text-left">
        <caption className="mb-4 text-left font-tight text-3xl font-extrabold tracking-[-0.04em]">Fact file</caption>
        <thead><tr className="border-b-2 border-crier font-mono text-xs text-crier"><th className="w-12 py-3 font-normal">#</th><th className="py-3 font-normal">Fact</th><th className="hidden py-3 font-normal md:table-cell">Detail</th></tr></thead>
        <tbody>{story.facts.map((f, i) =>
          <tr key={f.hook} className="border-b border-hair align-top"><td className="py-4 font-mono text-sm text-crier">{i + 1}</td><td className="py-4 pr-6 font-tight text-lg font-bold">{f.hook}<p className="mt-1 text-sm font-normal text-stone md:hidden">{f.reveal}</p></td><td className="hidden py-4 text-stone md:table-cell">{f.reveal}</td></tr>
          )}</tbody>
      </table>
    </section>);

}