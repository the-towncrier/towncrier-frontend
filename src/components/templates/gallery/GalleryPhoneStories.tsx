import React, { useEffect, useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Tap-through phone stories with progress bars across the top. */
export function GalleryPhoneStories({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  const n = story.photos.length;
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(() => setI((v) => (v + 1) % n), 4000);
    return () => window.clearTimeout(id);
  }, [i, n, paused]);
  const p = story.photos[i];
  return (
    <section className="flex w-full justify-center bg-crierlight px-6 py-16 md:py-20">
      <div className="relative h-[600px] w-[320px] overflow-hidden rounded-[40px] border-[8px] border-ink bg-ink" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
        <img src={p.src} alt={p.caption} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-x-3 top-3 flex gap-1">{story.photos.map((_, k) => <span key={k} className={`h-1 flex-1 rounded-full ${k <= i ? 'bg-white' : 'bg-white/35'}`} />)}</div>
        <p className="absolute left-4 top-7 font-tight text-sm font-bold text-white">{story.short}</p>
        <button type="button" onClick={() => setI((i - 1 + n) % n)} aria-label="Previous" className="absolute inset-y-0 left-0 w-1/3" />
        <button type="button" onClick={() => setI((i + 1) % n)} aria-label="Next" className="absolute inset-y-0 right-0 w-2/3" />
        <p className="pointer-events-none absolute inset-x-0 bottom-0 bg-ink/70 p-4 text-sm text-white">{p.caption}</p>
      </div>
    </section>);

}