import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Big title over a row of the story's images, edge to edge. */
export function HeroGalleryStrip({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white text-ink">
      <div className="grid gap-6 px-6 py-14 md:grid-cols-12 md:px-14 md:py-16">
        <h1 className="font-tight text-5xl font-extrabold leading-[1] tracking-[-0.05em] md:col-span-8 md:text-7xl">{story.title}</h1>
        <p className="text-lg leading-relaxed text-ink/75 md:col-span-4 md:self-end">{story.hook}</p>
      </div>
      <div className="grid grid-cols-2 gap-1 md:grid-cols-4">
        {story.gallery.slice(0, 4).map((src, i) =>
        <img key={src + i} src={src} alt={i === 0 ? story.imageAlt : ''} className="aspect-[3/4] w-full object-cover" />
        )}
      </div>
    </section>);

}