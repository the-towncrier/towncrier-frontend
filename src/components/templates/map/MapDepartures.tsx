import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** An airport departures board of every stop. */
export function MapDepartures({ story }: TemplateProps) {
  return (
    <section className="w-full bg-ink px-6 py-16 md:px-14 md:py-20">
      <div className="overflow-x-auto rounded-[14px] bg-char p-4 md:p-6">
        <table className="w-full min-w-[560px] text-left font-mono text-sm text-tc-sun">
          <thead><tr className="text-xs text-bone/50"><th className="pb-3 font-normal">TIME</th><th className="pb-3 font-normal">DESTINATION</th><th className="pb-3 font-normal">REMARKS</th><th className="pb-3 font-normal">GATE</th></tr></thead>
          <tbody>
            {story.places.map((p, i) =>
            <tr key={p.name} className="border-t border-line">
                <td className="py-3">{story.timeline[i]?.year ?? '—'}</td>
                <td className="py-3 text-lg font-bold uppercase">{p.name}</td>
                <td className="py-3 text-bone/70">{p.note}</td>
                <td className="py-3">{String.fromCharCode(65 + i)}{i + 1}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>);

}