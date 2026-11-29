import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A slim, tall image strip on the left and generous type on the right. */
export function HeroSlimImage({ story }: TemplateProps) {
  return (
    <section className="grid w-full bg-white text-ink md:min-h-[620px] md:grid-cols-[minmax(220px,28%)_1fr]">
      <img src={story.image} alt={story.imageAlt} className="h-[280px] w-full object-cover md:h-full" />
      <div className="flex flex-col justify-between gap-12 px-6 py-14 md:px-16 md:py-16">
        <p className="font-mono text-xs text-crier">{story.kicker} · {story.year}</p>
        <div>
          <h1 className="max-w-3xl font-tight text-5xl font-extrabold leading-[1] tracking-[-0.055em] md:text-8xl">{story.title}</h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/75">{story.hook}</p>
        </div>
      </div>
    </section>);

}