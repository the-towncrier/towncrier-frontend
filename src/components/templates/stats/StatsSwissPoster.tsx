import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A hairline poster grid; numbers run vertically in each cell. */
export function StatsSwissPoster({ story }: TemplateProps) {
  return (
    <section className="w-full bg-paperwhite px-6 py-16 text-ink md:px-14 md:py-20">
      <div className="grid border-l border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
        {story.stats.map((s, i) =>
        <div key={s.label} className={`flex min-h-[300px] gap-4 border-b border-r border-ink p-5 ${i === 0 ? 'bg-crierlight' : ''}`}>
            <p className="font-anton text-6xl leading-none [writing-mode:vertical-rl] rotate-180">{s.value}</p>
            <div className="flex flex-col justify-between">
              <span className="font-mono text-xs">{String(i + 1).padStart(2, '0')}</span>
              <p className="font-tight text-lg font-bold leading-snug">{s.label}</p>
            </div>
          </div>
        )}
      </div>
    </section>);

}