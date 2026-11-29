import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Stadium scoreboard: amber digits on black panels. */
export function StatsScoreboard({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crierdeep px-6 py-16 md:px-14 md:py-20">
      <div className="rounded-[24px] border-[6px] border-[#0b0d12] bg-[#0b0d12] p-4">
        <p className="pb-3 text-center font-mono text-xs tracking-[0.3em] text-tc-sun">{story.short.toUpperCase()} · BY THE NUMBERS</p>
        <div className="grid gap-3 md:grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
          {story.stats.map((s) =>
          <div key={s.label} className="rounded-[12px] bg-[#16191f] p-5 text-center">
              <p className="font-mono text-5xl font-bold text-tc-sun [text-shadow:0_0_14px_rgba(255,210,61,0.45)] md:text-6xl">{s.value}</p>
              <p className="mt-3 text-sm text-bone/70">{s.label}</p>
            </div>
          )}
        </div>
      </div>
    </section>);

}