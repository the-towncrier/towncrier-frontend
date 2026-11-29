import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Facts printed on raffle tickets with perforated stubs. */
export function FactsRaffle({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crier px-6 py-16 md:px-14 md:py-20">
      <ul className="grid gap-4 md:grid-cols-2">
        {story.facts.map((f, i) =>
        <li key={f.hook} className="flex overflow-hidden rounded-[12px] bg-white">
            <div className="flex w-24 shrink-0 flex-col items-center justify-center border-r-2 border-dashed border-ink/30 bg-criersoft">
              <span className="font-mono text-[10px] text-ink/70">No.</span>
              <span className="font-anton text-4xl text-ink">{String(i + 1).padStart(3, '0')}</span>
            </div>
            <div className="p-5 text-ink"><p className="font-tight text-lg font-bold">{f.hook}</p><p className="mt-1 text-sm text-ink/75">{f.reveal}</p></div>
          </li>
        )}
      </ul>
    </section>);

}