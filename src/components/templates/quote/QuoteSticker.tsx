import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** A sticky note pinned over a photo. */
export function QuoteSticker({ story }: TemplateProps) {
  const q = story.quote;
  return (
    <section className="relative w-full overflow-hidden bg-crierdeep px-6 py-16 md:px-14 md:py-24">
      <img src={(story.gallery[3] ?? story.image)} alt="" className="absolute right-0 top-0 h-full w-full object-cover opacity-40 md:w-2/3" />
      <div className="relative max-w-md rotate-[-3deg] bg-criersoft p-8 text-ink shadow-[0_24px_48px_rgba(0,0,0,0.35)]">
        <span className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 bg-white/60" aria-hidden />
        <p className="font-marker text-2xl leading-snug">“{q.text}”</p>
        <p className="mt-4 font-mono text-xs">— {q.by}, {q.note}</p>
      </div>
    </section>);

}