import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The image rendered in brand-blue duotone, title in yellow. */
export function HeroDuotone({ story }: TemplateProps) {
  return (
    <section className="relative min-h-[620px] w-full overflow-hidden bg-crier">
      <img src={story.image} alt={story.imageAlt} className="absolute inset-0 h-full w-full object-cover mix-blend-luminosity grayscale" />
      <div className="absolute inset-0 bg-crier mix-blend-multiply" />
      <div className="relative flex min-h-[620px] flex-col justify-end p-6 md:p-14">
        <p className="font-mono text-xs text-criersoft">{story.kicker} · {story.period}</p>
        <h1 className="mt-3 max-w-5xl font-anton text-6xl uppercase leading-[0.86] text-tc-sun md:text-9xl">{story.title}</h1>
        <p className="mt-5 max-w-xl text-lg text-white">{story.hook}</p>
      </div>
    </section>);

}