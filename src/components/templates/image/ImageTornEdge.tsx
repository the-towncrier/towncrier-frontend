import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The image with torn-paper edges, as if cut from an old book. */
export function ImageTornEdge({ story }: TemplateProps) {
  const p = story.photos[0];
  const torn = 'polygon(0% 3%,6% 0%,12% 2%,19% 0%,27% 3%,34% 1%,42% 3%,50% 0%,58% 2%,66% 0%,74% 3%,82% 1%,90% 3%,100% 0%,100% 97%,93% 100%,86% 97%,78% 100%,70% 98%,62% 100%,54% 97%,46% 100%,38% 98%,30% 100%,22% 97%,14% 100%,7% 98%,0% 100%)';
  return (
    <section className="w-full bg-canvas px-6 py-16 md:px-14 md:py-20">
      <img src={p.src} alt={p.caption} className="mx-auto h-[480px] w-full max-w-5xl object-cover" style={{ clipPath: torn }} />
      <p className="mx-auto mt-5 max-w-5xl font-serif text-xl italic text-ink">{p.caption}</p>
    </section>);

}