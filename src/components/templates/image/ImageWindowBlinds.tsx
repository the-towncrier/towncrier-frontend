import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** The image seen through vertical slats. Graphic and moody. */
export function ImageWindowBlinds({ story }: TemplateProps) {
  const p = story.photos[0];
  return (
    <section className="w-full bg-crier px-6 py-16 md:px-14 md:py-20">
      <div role="img" aria-label={p.caption} className="grid h-[520px] grid-cols-6 gap-2 md:grid-cols-10">
        {Array.from({ length: 10 }).map((_, i) =>
        <div key={i} className={`overflow-hidden rounded-[10px] ${i >= 6 ? 'hidden md:block' : ''}`} style={{ backgroundImage: `url(${p.src})`, backgroundSize: '1000% 100%', backgroundPosition: `${i / 9 * 100}% 50%` }} />
        )}
      </div>
      <p className="mt-4 text-white/85" aria-hidden>{p.caption}</p>
    </section>);

}