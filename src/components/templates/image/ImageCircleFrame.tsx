import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A round crop on a yellow field with a caption arc of type beside it. */
export function ImageCircleFrame({ story }: TemplateProps) {
  const p = story.photos[0];
  return (
    <section className="grid w-full items-center gap-10 bg-crierlight px-6 py-16 md:grid-cols-2 md:px-14 md:py-20">
      <img src={p.src} alt={p.caption} className="mx-auto aspect-square w-full max-w-[440px] rounded-full border-[12px] border-crier object-cover" />
      <div>
        <p className="font-mono text-xs text-ink/70">{story.place}</p>
        <p className="mt-3 font-tight text-4xl font-extrabold leading-tight tracking-[-0.04em] text-ink">{p.caption}</p>
      </div>
    </section>);

}