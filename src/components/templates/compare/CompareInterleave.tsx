import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Alternating vertical strips of then and now, woven together. */
export function CompareInterleave({ story }: TemplateProps) {
  const c = story.compare;
  const N = 10;
  return (
    <section className="w-full bg-white px-6 py-16 md:px-14 md:py-20">
      <div role="img" aria-label={`${c.then.caption} interleaved with ${c.now.caption}`} className="flex h-[480px] overflow-hidden rounded-[24px]">
        {Array.from({ length: N }).map((_, i) =>
        <div key={i} className="h-full flex-1" style={{ backgroundImage: `url(${i % 2 ? c.now.image : c.then.image})`, backgroundSize: `${N * 100}% 100%`, backgroundPosition: `${i / (N - 1) * 100}% 50%` }} />
        )}
      </div>
      <div className="mt-4 flex justify-between font-mono text-xs"><span className="text-stone">Odd strips: {c.then.year}</span><span className="text-crier">Even strips: {c.now.year}</span></div>
    </section>);

}