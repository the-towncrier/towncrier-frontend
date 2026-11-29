import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Legacy cards stacking as you scroll, like layers of history. */
export function LegacyStack({ story }: TemplateProps) {
  const tones = ['bg-crier text-white', 'bg-crierlight text-ink', 'bg-white text-ink', 'bg-criersoft text-ink'];
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      {story.legacy.map((l, i) =>
      <article key={l.title} className={`sticky mx-auto mb-6 max-w-3xl rounded-[28px] p-8 shadow-[0_-12px_30px_rgba(31,60,136,0.15)] ${tones[i % tones.length]}`} style={{ top: 24 + i * 14 }}>
          <p className="font-mono text-xs opacity-70">Layer {i + 1}{l.when ? ` · ${l.when}` : ''}</p>
          <p className="mt-2 font-tight text-3xl font-extrabold tracking-[-0.04em]">{l.title}</p>
          <p className="mt-2 opacity-85">{l.body}</p>
        </article>
      )}
    </section>);

}