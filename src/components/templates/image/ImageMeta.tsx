import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Image with a museum-style data panel: what, where, when, how we know. */
export function ImageMeta({ story }: TemplateProps) {
  const p = story.photos[0];
  return (
    <section className="grid w-full bg-white text-ink md:grid-cols-[1fr_340px]">
      <img src={p.src} alt={p.caption} className="h-[520px] w-full object-cover" />
      <dl className="space-y-4 bg-crierlight p-8 text-sm">
        {[['What', p.caption], ['Where', story.place], ['When', story.period], ['Source', story.sources[0] ?? 'Recreation for illustration']].map(([k, v]) =>
        <div key={k} className="border-b border-criersoft/60 pb-3">
            <dt className="font-mono text-xs text-crier">{k}</dt>
            <dd className="mt-1 font-tight text-base font-semibold">{v}</dd>
          </div>
        )}
      </dl>
    </section>);

}