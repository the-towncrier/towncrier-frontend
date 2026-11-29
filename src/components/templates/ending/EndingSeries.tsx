import React from 'react';
import { CheckIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** This story as episode one of a series; the next episodes queued. */
export function EndingSeries({ story }: TemplateProps) {
  const eps = [{ title: story.title, image: story.image, done: true }, ...story.related.map((r) => ({ title: r.title, image: r.image, done: false }))];
  return (
    <section className="w-full bg-crierdeep px-6 py-16 text-white md:px-14 md:py-20">
      <p className="font-mono text-xs text-tc-sun">Series · {story.kicker}</p>
      <h2 className="mt-2 font-tight text-4xl font-extrabold tracking-[-0.05em]">Keep the thread going</h2>
      <ol className="mt-8 grid gap-4 md:grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
        {eps.map((e, i) =>
        <li key={e.title} className={`flex flex-col overflow-hidden rounded-[20px] ${i === 1 ? 'bg-white text-ink' : 'bg-white/10'}`}>
            <img src={e.image} alt="" className={`h-32 w-full object-cover ${e.done ? 'opacity-50' : ''}`} />
            <div className="flex flex-1 flex-col p-4">
              <p className="font-mono text-[11px] opacity-70">Episode {i + 1}</p>
              <p className="mt-1 font-tight font-bold leading-snug">{e.title}</p>
              <p className="mt-auto pt-3 text-xs font-bold">{e.done ? <span className="inline-flex items-center gap-1"><CheckIcon className="h-3 w-3" />Read</span> : i === 1 ? 'Up next' : 'Coming up'}</p>
            </div>
          </li>
        )}
      </ol>
    </section>);

}