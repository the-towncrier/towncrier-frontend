import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Blue top, white bottom, the image straddling the seam. */
export function HeroTwoTone({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white text-ink">
      <div className="bg-crier px-6 pb-40 pt-16 text-center text-white md:px-14 md:pb-56 md:pt-20">
        <p className="font-mono text-xs text-criersoft">{story.kicker}</p>
        <h1 className="mx-auto mt-4 max-w-4xl font-anton text-5xl uppercase leading-[0.92] md:text-8xl">{story.title}</h1>
      </div>
      <div className="px-6 md:px-14">
        <img src={story.image} alt={story.imageAlt} className="mx-auto -mt-28 h-[300px] w-full max-w-5xl rounded-[28px] object-cover shadow-[0_30px_60px_rgba(31,60,136,0.25)] md:-mt-44 md:h-[440px]" />
        <p className="mx-auto max-w-2xl py-10 text-center text-lg leading-relaxed text-ink/75">{story.hook}</p>
      </div>
    </section>);

}