import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Centred serif title on the page colour, a wide image beneath. */
export function HeroSerifCenter({ story }: TemplateProps) {
  return (
    <section className="w-full bg-canvas px-6 pt-16 text-center text-ink md:px-14 md:pt-24">
      <p className="font-mono text-xs text-crier">{story.kicker} · {story.year}</p>
      <h1 className="mx-auto mt-5 max-w-4xl font-serif text-5xl leading-[1.04] md:text-7xl">{story.title}</h1>
      <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink/70">{story.hook}</p>
      <img src={story.image} alt={story.imageAlt} className="mx-auto mt-12 h-[320px] w-full max-w-6xl rounded-t-[28px] object-cover md:h-[440px]" />
    </section>);

}