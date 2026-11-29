import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The image shows through giant letters. */
export function ImageTextWindow({ story }: TemplateProps) {
  return (
    <section className="w-full overflow-hidden bg-ink px-6 py-16 md:px-14 md:py-20">
      <p
        className="break-words bg-cover bg-center bg-clip-text font-anton text-[24vw] uppercase leading-[0.82] text-transparent md:text-[220px]"
        style={{ backgroundImage: `url(${story.image})`, WebkitBackgroundClip: 'text' }}
        aria-label={story.short}>
        
        {story.short}
      </p>
      <p className="mt-6 max-w-xl font-serif text-2xl italic text-bone/80">{story.hook}</p>
    </section>);

}