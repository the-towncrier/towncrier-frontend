import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { ACCENTS } from '../../../utils/storyAccent';

/** The full contents list, with the current chapter lit up. Click any chapter to inspect. */
export function ChapterIndex({ story }: TemplateProps) {
  const a = ACCENTS[story.accent];
  const [current, setCurrent] = useState(0);
  return (
    <section className="w-full bg-paperwhite px-6 py-16 text-ink md:px-14 md:py-20">
      <p className="font-mono text-xs text-stone">Contents · {story.title}</p>
      <ol className="mt-8 border-t border-ink">
        {story.chapters.map((c, i) => {
          const on = i === current;
          return (
            <li
              key={c.title}
              onClick={() => setCurrent(i)}
              className={`cursor-pointer grid grid-cols-[60px_1fr] items-baseline gap-4 border-b border-ink/15 py-5 transition-colors duration-200 md:grid-cols-[120px_1fr_1fr] ${
                on ? '' : 'text-ink/40 hover:text-ink/75'
              }`}
            >
              <span className={`font-mono text-sm ${on ? a.onLight : ''}`}>0{i + 1}</span>
              <span className={`font-tight font-extrabold tracking-[-0.04em] transition-all duration-200 ${on ? 'text-4xl md:text-6xl' : 'text-2xl md:text-3xl'}`}>{c.title}</span>
              {on && <span className="col-start-2 max-w-md text-base leading-relaxed text-stone md:col-start-3">{c.body}</span>}
            </li>);

        })}
      </ol>
    </section>);

}