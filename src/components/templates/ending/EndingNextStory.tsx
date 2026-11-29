import React from 'react';
import { ArrowRightIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** The next story, full width, impossible to ignore. */
export function EndingNextStory({ story }: TemplateProps) {
  const next = story.related[0] || {
    title: 'FESTAC 77',
    kicker: 'Culture',
    image: '/images/festac/national-theatre-festac.jpg',
  };
  const nextSlug = (next as any).slug || next.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  return (
    <section className="w-full bg-ink px-6 py-16 text-bone md:px-14 md:py-20">
      <p className="font-mono text-xs text-criersoft">You finished “{story.title}”. Up next:</p>
      <a href={`/story/${nextSlug}`} className="group relative mt-6 block h-[440px] overflow-hidden rounded-[28px]">
        <img src={next.image} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]" />
        <div className="absolute inset-0 bg-crier/55" />
        <div className="relative flex h-full flex-col justify-end p-8 md:p-12">
          <p className="font-mono text-xs text-criersoft">{next.kicker}</p>
          <h2 className="mt-2 max-w-3xl font-anton text-6xl uppercase leading-[0.88] text-white md:text-8xl">{next.title}</h2>
          <span className="mt-6 inline-flex h-14 w-fit items-center gap-2 rounded-full bg-white px-7 font-tight font-bold text-crier">Keep reading <ArrowRightIcon className="h-5 w-5" /></span>
        </div>
      </a>
    </section>);

}