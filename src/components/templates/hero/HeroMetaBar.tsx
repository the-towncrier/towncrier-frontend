import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Image-led opening with a crisp metadata bar: where, when, how long. */
export function HeroMetaBar({ story }: TemplateProps) {
  const meta = [
  { k: 'Where', v: story.place },
  { k: 'When', v: story.period },
  { k: 'Coordinates', v: story.coords },
  { k: 'Read', v: `${story.readMinutes} min` }].
  filter((m) => m.v);

  return (
    <section className="w-full bg-white text-ink">
      <div className="px-6 pt-14 md:px-14 md:pt-20">
        <h1 className="max-w-5xl font-tight text-5xl font-extrabold leading-[1] tracking-[-0.05em] md:text-7xl">{story.title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/75">{story.hook}</p>
      </div>
      <dl className="mt-10 grid grid-cols-2 border-y border-hair md:flex">
        {meta.map((m) =>
        <div key={m.k} className="border-r border-hair px-6 py-4 last:border-r-0 md:flex-1 md:px-14">
            <dt className="font-mono text-[11px] text-crier">{m.k}</dt>
            <dd className="mt-1 font-tight font-bold">{m.v}</dd>
          </div>
        )}
      </dl>
      <img src={story.image} alt={story.imageAlt} className="h-[360px] w-full object-cover md:h-[480px]" />
    </section>);

}