import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Each fact paired with a picture from the story. */
export function FactsImageCards({ story }: TemplateProps) {
  return (
    <section className="w-full bg-paperwhite px-6 py-16 md:px-14 md:py-20">
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {story.facts.map((f, i) =>
        <li key={f.hook} className="group relative h-[340px] overflow-hidden rounded-[24px]">
            <img src={story.photos[i % story.photos.length].src} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]" />
            <div className="absolute inset-0 bg-crierdeep/65" />
            <div className="relative flex h-full flex-col justify-end p-6 text-white">
              <p className="font-tight text-2xl font-bold leading-tight">{f.hook}</p>
              <p className="mt-2 text-sm text-white/80">{f.reveal}</p>
            </div>
          </li>
        )}
      </ul>
    </section>);

}