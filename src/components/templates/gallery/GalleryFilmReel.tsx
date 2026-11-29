import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

const Holes = () =>
<div className="flex gap-4 px-2 py-2" aria-hidden>
    {Array.from({ length: 40 }).map((_, i) => <span key={i} className="h-3 w-5 shrink-0 rounded-sm bg-bone/80" />)}
  </div>;


/** A strip of film with sprocket holes, scrolled sideways. */
export function GalleryFilmReel({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crier py-16 md:py-20">
      <h2 className="px-6 font-anton text-6xl uppercase text-white md:px-14 md:text-8xl">Roll the film</h2>
      <div className="mt-10 overflow-x-auto">
        <div className="w-max bg-[#0b0d12]">
          <Holes />
          <div className="flex gap-3 px-3">
            {story.photos.map((p) =>
            <figure key={p.src} className="w-[320px] shrink-0">
                <img src={p.src} alt={p.caption} className="h-[220px] w-full object-cover" />
                <figcaption className="py-1 font-mono text-[10px] text-tc-sun">{p.caption}</figcaption>
              </figure>
            )}
          </div>
          <Holes />
        </div>
      </div>
    </section>);

}