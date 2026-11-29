import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Every chapter title listed; click any chapter to expand it. */
export function ChapterBreadcrumb({ story }: TemplateProps) {
  const [i, setI] = useState(0);
  return (
    <section className="w-full bg-crierdeep px-6 py-16 md:px-14 md:py-20">
      <ol className="space-y-2">
        {story.chapters.map((c, k) =>
        <li
          key={c.title}
          onClick={() => setI(k)}
          className={`cursor-pointer transition-all duration-200 ${k === i ? 'py-3' : 'hover:opacity-90'}`}
        >
            {k === i ?
          <>
                <h2 className="font-anton text-6xl uppercase leading-[0.9] text-white md:text-8xl">{c.title}</h2>
                <p className="mt-3 max-w-2xl text-lg text-white/80">{c.body}</p>
              </> :

          <p className={`font-tight text-xl font-bold transition-colors ${k < i ? 'text-criersoft/50 hover:text-white' : 'text-criersoft/75 hover:text-white'}`}>{String(k + 1).padStart(2, '0')} {c.title}</p>
          }
          </li>
        )}
      </ol>
    </section>);

}