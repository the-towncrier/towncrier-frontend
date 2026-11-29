import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Text column with a sticky "quick facts" sidebar. */
export function ProseFactSidebar({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-12">
        <div className="space-y-5 text-lg leading-[1.75] md:col-span-8">{story.body.map((p, i) => <p key={i}>{p}</p>)}</div>
        <aside className="md:col-span-4">
          <div className="sticky top-6 rounded-[22px] bg-crierlight p-6">
            <p className="font-mono text-xs text-crier">Quick facts</p>
            <dl className="mt-4 space-y-3 text-sm">
              {[['Place', story.place], ['Period', story.period], ...story.stats.slice(0, 3).map((s) => [s.label, s.value])].map(([k, v]) =>
              <div key={k} className="border-b border-criersoft/60 pb-2"><dt className="text-stone">{k}</dt><dd className="font-tight text-lg font-bold">{v}</dd></div>
              )}
            </dl>
          </div>
        </aside>
      </div>
    </section>);

}