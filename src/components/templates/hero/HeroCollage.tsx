import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Tilted prints scattered behind a bold title. */
export function HeroCollage({ story }: TemplateProps) {
  const spots = [
  { l: '4%', t: '10%', r: -6, w: 260 },
  { l: '62%', t: '6%', r: 5, w: 300 },
  { l: '70%', t: '52%', r: -4, w: 240 },
  { l: '8%', t: '56%', r: 4, w: 220 }];

  return (
    <section className="relative min-h-[640px] w-full overflow-hidden bg-crierlight">
      {story.gallery.slice(0, 4).map((src, i) =>
      <img key={src} src={src} alt="" className="absolute hidden border-[10px] border-white object-cover shadow-[0_20px_40px_rgba(31,60,136,0.25)] md:block" style={{ left: spots[i].l, top: spots[i].t, width: spots[i].w, height: spots[i].w * 0.75, transform: `rotate(${spots[i].r}deg)` }} />
      )}
      <div className="relative flex min-h-[640px] flex-col items-center justify-center px-6 text-center">
        <p className="rounded-full bg-white px-4 py-1.5 font-mono text-xs text-crier">{story.period}</p>
        <h1 className="mt-5 max-w-3xl bg-crier px-5 py-3 font-anton text-5xl uppercase leading-[0.92] text-white md:text-8xl">{story.title}</h1>
        <p className="mt-6 max-w-lg bg-white px-4 py-2 text-lg text-ink">{story.hook}</p>
      </div>
    </section>);

}