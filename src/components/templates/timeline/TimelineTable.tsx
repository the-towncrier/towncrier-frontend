import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A plain chronology table. Best for reference and printing. */
export function TimelineTable({ story }: TemplateProps) {
  return (
    <section className="w-full bg-paperwhite px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="font-tight text-3xl font-extrabold tracking-[-0.04em]">Chronology</h2>
      <table className="mt-6 w-full text-left">
        <thead>
          <tr className="border-b-2 border-crier font-mono text-xs text-crier">
            <th className="py-3 pr-4 font-normal">When</th>
            <th className="py-3 pr-4 font-normal">What</th>
            <th className="hidden py-3 font-normal md:table-cell">Detail</th>
          </tr>
        </thead>
        <tbody>
          {story.timeline.map((e) =>
          <tr key={e.year + e.title} className="border-b border-hair align-top">
              <td className="whitespace-nowrap py-4 pr-6 font-mono text-sm">{e.year}</td>
              <td className="py-4 pr-6 font-tight text-lg font-bold">{e.title}<p className="mt-1 text-sm font-normal text-stone md:hidden">{e.body}</p></td>
              <td className="hidden py-4 text-stone md:table-cell">{e.body}</td>
            </tr>
          )}
        </tbody>
      </table>
    </section>);

}