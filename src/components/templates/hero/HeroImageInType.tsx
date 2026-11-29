import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The story's short name set huge, with the photo showing through the letters. */
export function HeroImageInType({ story }: TemplateProps) {
  return (
    <section className="w-full overflow-hidden bg-white px-6 py-14 text-ink md:px-14 md:py-20">
      <p className="font-mono text-xs text-crier">{story.kicker} · {story.period}</p>
      <p
        aria-hidden
        className="mt-4 break-words bg-cover bg-center font-anton text-[22vw] uppercase leading-[0.82] text-transparent md:text-[16vw]"
        style={{ backgroundImage: `url("${story.image}")`, WebkitBackgroundClip: 'text', backgroundClip: 'text' }}>
        
        {story.short}
      </p>
      <div className="mt-8 grid gap-6 border-t border-hair pt-8 md:grid-cols-12">
        <h1 className="font-tight text-3xl font-extrabold leading-tight tracking-[-0.04em] md:col-span-6 md:text-4xl">{story.title}</h1>
        <p className="text-lg leading-relaxed text-ink/75 md:col-span-5 md:col-start-8">{story.hook}</p>
      </div>
    </section>);

}