import React, { useState } from 'react';
import { ChevronDownIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** Paragraphs grouped under chapter titles; open the ones you want. */
export function ProseByChapter({ story }: TemplateProps) {
  const [open, setOpen] = useState(0);
  const per = Math.max(1, Math.ceil(story.body.length / story.chapters.length));
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:py-20">
      <div className="mx-auto max-w-3xl space-y-3">
        {story.chapters.map((c, i) => {
          const paras = story.body.slice(i * per, i * per + per);
          const on = open === i;
          return (
            <div key={c.title} className="overflow-hidden rounded-[22px] bg-white">
              <button type="button" onClick={() => setOpen(on ? -1 : i)} aria-expanded={on} className="flex w-full items-center justify-between gap-4 p-5 text-left">
                <span className="flex items-baseline gap-3"><span className="font-mono text-xs text-crier">{String(i + 1).padStart(2, '0')}</span><span className="font-tight text-xl font-bold text-ink">{c.title}</span></span>
                <ChevronDownIcon className={`h-5 w-5 shrink-0 text-crier transition-transform duration-200 ${on ? 'rotate-180' : ''}`} />
              </button>
              {on && <div className="space-y-4 px-5 pb-6 text-lg leading-[1.7] text-ink">{(paras.length ? paras : [c.body]).map((p, k) => <p key={k}>{p}</p>)}</div>}
            </div>);

        })}
      </div>
    </section>);

}