import React, { useState } from 'react';
import { MinusIcon, PlusIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

const SIZES = ['text-base', 'text-lg', 'text-xl', 'text-2xl', 'text-3xl'];

/** Readers set their own text size. Accessibility-first. */
export function ProseTextSize({ story }: TemplateProps) {
  const [s, setS] = useState(1);
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:py-20">
      <div className="mx-auto max-w-2xl">
        <div className="flex items-center justify-end gap-2 border-b border-hair pb-3">
          <span className="mr-2 font-mono text-xs text-stone">Text size</span>
          <button type="button" onClick={() => setS((v) => Math.max(0, v - 1))} disabled={s === 0} aria-label="Smaller text" className="flex h-10 w-10 items-center justify-center rounded-full bg-crierlight text-crier disabled:opacity-40"><MinusIcon className="h-4 w-4" /></button>
          <button type="button" onClick={() => setS((v) => Math.min(SIZES.length - 1, v + 1))} disabled={s === SIZES.length - 1} aria-label="Larger text" className="flex h-10 w-10 items-center justify-center rounded-full bg-crier text-white disabled:opacity-40"><PlusIcon className="h-4 w-4" /></button>
        </div>
        <div className={`mt-6 space-y-5 leading-[1.7] ${SIZES[s]}`}>{story.body.map((p, i) => <p key={i}>{p}</p>)}</div>
      </div>
    </section>);

}