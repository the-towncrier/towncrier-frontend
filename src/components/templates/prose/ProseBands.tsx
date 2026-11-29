import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Each paragraph on its own band, alternating white, blue and yellow. */
export function ProseBands({ story }: TemplateProps) {
  const tones = ['bg-white text-ink', 'bg-crier text-white', 'bg-crierlight text-ink', 'bg-criersoft text-ink'];
  return (
    <section className="w-full">
      {story.body.map((p, i) =>
      <div key={i} className={`px-6 py-14 md:py-16 ${tones[i % tones.length]}`}>
          <p className="mx-auto max-w-3xl font-tight text-2xl font-medium leading-snug tracking-[-0.02em] md:text-[28px]">{p}</p>
        </div>
      )}
    </section>);

}