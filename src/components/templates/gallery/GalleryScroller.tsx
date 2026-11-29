import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A horizontal reel of tall frames with captions hung underneath. */
export function GalleryScroller({ story }: TemplateProps) {
  return (
    <section className="w-full bg-ink py-16 text-bone md:py-20">
      <div className="flex items-end justify-between px-6 md:px-14">
        <h2 className="font-anton text-6xl uppercase leading-none text-criersoft md:text-8xl">Scroll →</h2>
        <p className="max-w-xs text-right text-sm text-bone/60">{story.hook}</p>
      </div>
      <ul className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 md:px-14">
        {story.photos.map((p, i) =>
        <li key={p.src} className={`w-[300px] shrink-0 snap-start md:w-[360px] ${i % 2 ? 'mt-12' : ''}`}>
            <img src={p.src} alt={p.caption} className="h-[440px] w-full object-cover" />
            <p className="mt-3 border-t border-criersoft pt-3 font-mono text-xs text-bone/70">{String(i + 1).padStart(2, '0')} — {p.caption}</p>
          </li>
        )}
      </ul>
    </section>);

}