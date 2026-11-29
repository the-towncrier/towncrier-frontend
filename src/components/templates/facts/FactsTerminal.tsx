import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Facts printed as terminal output from Gangan's research engine. */
export function FactsTerminal({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crier px-6 py-16 md:px-14 md:py-20">
      <div className="mx-auto max-w-4xl overflow-hidden rounded-[18px] bg-[#0b0d12] shadow-[0_30px_60px_rgba(0,0,0,0.35)]">
        <div className="flex gap-2 bg-[#1a1d24] px-4 py-3" aria-hidden><span className="h-3 w-3 rounded-full bg-tc-tomato" /><span className="h-3 w-3 rounded-full bg-tc-sun" /><span className="h-3 w-3 rounded-full bg-[#5fd39b]" /></div>
        <div className="space-y-4 p-6 font-mono text-sm leading-relaxed text-bone md:text-base">
          <p className="text-criersoft">gangan@towncrier:~$ facts --story “{story.short}”</p>
          {story.facts.map((f, i) =>
          <div key={f.hook}>
              <p><span className="text-tc-sun">[{String(i + 1).padStart(2, '0')}]</span> {f.hook}</p>
              <p className="pl-8 text-bone/60">→ {f.reveal}</p>
            </div>
          )}
          <p className="text-criersoft">{story.facts.length} facts found. <span className="inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-criersoft" aria-hidden /></p>
        </div>
      </div>
    </section>);

}