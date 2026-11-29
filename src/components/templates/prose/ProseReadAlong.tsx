import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Focus mode: the active paragraph is sharp, the rest fade. Tap to move. */
export function ProseReadAlong({ story }: TemplateProps) {
  const [active, setActive] = useState(0);
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:py-24">
      <div className="mx-auto max-w-[720px]">
        <p className="font-mono text-xs text-stone">Focus mode · tap a paragraph</p>
        <div className="mt-6 space-y-4">
          {story.body.map((p, i) =>
          <button key={i} type="button" onClick={() => setActive(i)} aria-current={i === active} className={`block w-full rounded-[16px] p-4 text-left text-[19px] leading-[1.75] transition-[color,background-color] duration-200 ${i === active ? 'bg-crierlight text-ink' : 'text-ink/30 hover:text-ink/55'}`}>
              {p}
            </button>
          )}
        </div>
        <div className="mt-6 flex gap-1.5">
          {story.body.map((_, i) => <span key={i} className={`h-1.5 flex-1 rounded-full ${i <= active ? 'bg-crier' : 'bg-hair'}`} />)}
        </div>
      </div>
    </section>);

}