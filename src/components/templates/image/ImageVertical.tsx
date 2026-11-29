import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A tall portrait image with a running vertical caption. */
export function ImageVertical({ story }: TemplateProps) {
  const p = story.photos[0];
  return (
    <section className="flex w-full items-stretch justify-center gap-4 bg-white px-6 py-16 md:py-20">
      <p className="hidden font-mono text-xs text-crier [writing-mode:vertical-rl] md:block">{story.place} · {story.period}</p>
      <img src={p.src} alt={p.caption} className="h-[640px] w-full max-w-[460px] object-cover" />
      <p className="hidden max-w-[200px] self-end text-sm text-stone md:block">{p.caption}</p>
      <p className="sr-only md:hidden">{p.caption}</p>
    </section>);

}