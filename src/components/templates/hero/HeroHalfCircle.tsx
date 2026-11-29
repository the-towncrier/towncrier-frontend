import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Title up top; the image rises from the bottom edge as a half-circle, like a sunrise. */
export function HeroHalfCircle({ story }: TemplateProps) {
  return (
    <section className="w-full overflow-hidden bg-crierlight px-6 pt-16 text-center text-ink md:px-14 md:pt-20">
      <p className="font-mono text-xs text-crier">{story.kicker} · {story.period}</p>
      <h1 className="mx-auto mt-4 max-w-4xl font-tight text-5xl font-extrabold leading-[1] tracking-[-0.05em] md:text-7xl">{story.title}</h1>
      <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ink/75">{story.hook}</p>
      <img src={story.image} alt={story.imageAlt} className="mx-auto mt-12 aspect-[2/1] w-full max-w-4xl rounded-t-full object-cover" />
    </section>);

}