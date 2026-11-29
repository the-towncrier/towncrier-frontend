import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A yellow banner slashes across the full image. */
export function HeroBanner({ story }: TemplateProps) {
  return (
    <section className="relative h-[620px] w-full overflow-hidden bg-ink">
      <img src={story.image} alt={story.imageAlt} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-ink/30" />
      <div className="absolute left-[-5%] right-[-5%] top-1/2 -translate-y-1/2 -rotate-3 bg-white px-[8%] py-6 text-ink shadow-[0_20px_40px_rgba(0,0,0,0.35)]">
        <h1 className="font-anton text-5xl uppercase leading-none md:text-8xl">{story.title}</h1>
      </div>
      <p className="absolute bottom-6 left-6 max-w-md rounded-[16px] bg-white p-4 text-ink">{story.hook}</p>
    </section>);

}