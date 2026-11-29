import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The image framed in a tall arch, title set beneath. */
export function HeroArch({ story }: TemplateProps) {
  return (
    <section className="flex w-full flex-col items-center bg-canvas px-6 py-16 text-center md:py-20">
      <img src={story.image} alt={story.imageAlt} className="h-[420px] w-full max-w-[380px] rounded-t-full border-[10px] border-crier object-cover" />
      <p className="mt-8 font-mono text-xs text-crier">{story.place} · {story.period}</p>
      <h1 className="mt-3 max-w-4xl font-serif text-5xl leading-[1] text-ink md:text-7xl">{story.title}</h1>
      <p className="mt-5 max-w-xl text-lg text-ink/70">{story.hook}</p>
    </section>);

}