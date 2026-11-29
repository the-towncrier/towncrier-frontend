import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A fact-sheet table with numbers right-aligned for scanning. */
export function StatsTable({ story }: TemplateProps) {
  return (
    <section className="w-full bg-paperwhite px-6 py-16 text-ink md:px-14 md:py-20">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-tight text-3xl font-extrabold tracking-[-0.04em]">Fact sheet: {story.short}</h2>
        <table className="mt-6 w-full">
          <tbody>
            {story.stats.map((s) =>
            <tr key={s.label} className="border-b border-hair">
                <td className="py-4 pr-6 text-lg">{s.label}</td>
                <td className="whitespace-nowrap py-4 text-right font-anton text-4xl text-crier">{s.value}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>);

}