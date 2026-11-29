import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Two images side by side, offset, with one shared caption. */
export function ImagePair({ story }: TemplateProps) {
  const fallback = { src: story.image, caption: story.title };
  const a = story.photos?.[2] ?? story.photos?.[0] ?? fallback;
  const b = story.photos?.[5] ?? story.photos?.[1] ?? story.photos?.[0] ?? fallback;
  return (
    <section className="w-full bg-paperwhite px-6 py-16 text-ink md:px-14 md:py-24">
      <div className="grid gap-4 md:grid-cols-2 md:items-start">
        <img src={a.src} alt={a.caption} className="h-[420px] w-full object-cover" />
        <img src={b.src} alt={b.caption} className="h-[420px] w-full object-cover md:mt-20" />
      </div>
      <p className="mt-6 max-w-2xl font-serif text-2xl italic">{a.caption}; {b.caption.charAt(0).toLowerCase() + b.caption.slice(1)}.</p>
    </section>);

}