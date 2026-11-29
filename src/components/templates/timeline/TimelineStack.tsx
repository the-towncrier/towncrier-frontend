import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Overlapping cards that stack as you scroll; the newest sits on top. */
export function TimelineStack({ story }: TemplateProps) {
  const tones = ['bg-crierdeep', 'bg-crier', 'bg-[#2b4fa8]', 'bg-[#3d62c0]', 'bg-[#5577d0]'];
  return (
    <section className="w-full bg-ink px-6 py-16 md:px-14 md:py-20">
      <div className="mx-auto max-w-3xl">
        {story.timeline.map((e, i) =>
        <article key={e.year + e.title} className={`sticky top-6 mb-6 rounded-[28px] p-8 text-white shadow-[0_-10px_30px_rgba(0,0,0,0.3)] ${tones[i % tones.length]}`} style={{ top: 24 + i * 16 }}>
            <p className="font-anton text-6xl leading-none text-tc-sun">{e.year}</p>
            <p className="mt-3 font-tight text-2xl font-bold">{e.title}</p>
            <p className="mt-2 text-white/80">{e.body}</p>
          </article>
        )}
      </div>
    </section>);

}