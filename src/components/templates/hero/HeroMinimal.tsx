import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Type only, lots of air. For stories without a strong image. */
export function HeroMinimal({ story }: TemplateProps) {
  return (
    <section className="flex w-full flex-col justify-center bg-white px-6 py-24 text-ink md:min-h-[560px] md:px-14">
      <p className="font-mono text-xs text-stone">{story.place} — {story.period}</p>
      <h1 className="mt-6 max-w-5xl font-tight text-5xl font-extrabold leading-[1] tracking-[-0.055em] md:text-8xl">{story.title}</h1>
      <p className="mt-8 max-w-2xl text-xl leading-relaxed text-ink/70">{story.hook}</p>
      <span className="mt-12 block h-1 w-24 bg-crier" aria-hidden />
    </section>);

}