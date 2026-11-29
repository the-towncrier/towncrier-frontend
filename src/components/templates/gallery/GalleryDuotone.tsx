import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Every frame printed in Towncrier blue; hover brings back the colour. */
export function GalleryDuotone({ story }: TemplateProps) {
  return (
    <section className="w-full bg-bone px-6 py-16 text-ink md:px-14 md:py-20">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 className="font-anton text-6xl uppercase leading-[0.88] text-crier md:text-8xl">Blue<br />print.</h2>
          <p className="mt-5 max-w-xs text-stone">Hover a frame to see it as it was imagined.</p>
        </div>
        <ul className="grid grid-cols-2 gap-3 md:col-span-8 md:grid-cols-3">
          {story.photos.map((p) =>
          <li key={p.src} className="group relative aspect-[3/4] overflow-hidden bg-crier">
              <img src={p.src} alt={p.caption} className="h-full w-full object-cover mix-blend-luminosity grayscale transition-[filter,opacity] duration-300 group-hover:mix-blend-normal group-hover:grayscale-0" />
              <span className="absolute inset-0 bg-crier mix-blend-screen transition-opacity duration-300 group-hover:opacity-0" />
              <p className="absolute bottom-2 left-2 right-2 font-mono text-[10px] text-white">{p.caption}</p>
            </li>
          )}
        </ul>
      </div>
    </section>);

}