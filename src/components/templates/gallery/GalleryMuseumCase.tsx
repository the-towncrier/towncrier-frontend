import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** One image on a plinth under glass; arrows to the next exhibit. */
export function GalleryMuseumCase({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const n = story.photos.length;
  const p = story.photos[i];
  return (
    <section className="flex w-full flex-col items-center bg-crierdeep px-6 py-16 md:py-20">
      <div className="w-full max-w-xl rounded-t-[8px] border-2 border-white/30 bg-white/5 p-8">
        <img src={p.src} alt={p.caption} className="h-[320px] w-full object-cover" />
      </div>
      <div className="h-10 w-full max-w-2xl bg-crier" aria-hidden />
      <div className="h-24 w-full max-w-lg bg-crier/70" aria-hidden />
      <div className="mt-6 flex w-full max-w-xl items-center justify-between gap-4 text-white">
        <button type="button" onClick={() => setI((i - 1 + n) % n)} className="font-mono text-xs underline">← Prev</button>
        <p className="text-center text-sm">{p.caption}</p>
        <button type="button" onClick={() => setI((i + 1) % n)} className="font-mono text-xs underline">Next →</button>
      </div>
    </section>);

}