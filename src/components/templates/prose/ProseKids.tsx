import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Big rounded type, short chunks, lots of air. For early readers. */
export function ProseKids({ story }: TemplateProps) {
  const tones = ['bg-crierlight', 'bg-criersoft', 'bg-white'];
  return (
    <section className="w-full bg-crier px-6 py-16 md:py-20">
      <div className="mx-auto max-w-3xl space-y-5">
        {story.body.map((p, i) =>
        <p key={i} className={`rounded-[32px] p-7 font-bricolage text-2xl font-semibold leading-snug text-ink md:text-[28px] ${tones[i % tones.length]} ${i % 2 ? 'md:ml-12' : 'md:mr-12'}`}>{p}</p>
        )}
      </div>
    </section>);

}