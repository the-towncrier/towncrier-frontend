import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Three doors out: related stories as tall cards. */
export function EndingRelated({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <div className="flex items-end justify-between gap-4">
        <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em] md:text-5xl">Down the rabbit hole</h2>
        <a href="/" className="font-tight font-bold text-crier hover:underline">All stories →</a>
      </div>
      <ul className="mt-10 grid gap-5 md:grid-cols-3">
        {story.related.map((r) => {
          const rSlug = (r as any).slug || r.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
          return (
            <li key={r.title}>
              <a href={`/story/${rSlug}`} className="group flex h-full flex-col">
                <div className="overflow-hidden rounded-[24px]">
                  <img src={r.image} alt="" className="aspect-[3/4] w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]" />
                </div>
                <p className="mt-4 font-mono text-xs text-crier">{r.kicker}</p>
                <p className="mt-1 font-tight text-2xl font-bold leading-tight tracking-tight">{r.title}</p>
              </a>
            </li>
          );
        })}
      </ul>
    </section>);

}