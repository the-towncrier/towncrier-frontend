import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Then/now images framing the list of what remains. */
export function LegacyThenNowList({ story }: TemplateProps) {
  const c = story.compare;
  return (
    <section className="grid w-full gap-8 bg-white px-6 py-16 text-ink md:grid-cols-12 md:px-14 md:py-20">
      <div className="grid grid-cols-2 gap-2 md:col-span-5">
        <figure><img src={c.then.image} alt={c.then.caption} className="h-[300px] w-full object-cover" /><figcaption className="mt-1 font-mono text-xs text-stone">{c.then.year}</figcaption></figure>
        <figure><img src={c.now.image} alt={c.now.caption} className="h-[300px] w-full object-cover" /><figcaption className="mt-1 font-mono text-xs text-crier">{c.now.year}</figcaption></figure>
      </div>
      <div className="md:col-span-7">
        <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em]">What remains</h2>
        <ul className="mt-6 space-y-4">{story.legacy.map((l) => <li key={l.title} className="border-l-4 border-crier pl-4"><p className="font-tight text-lg font-bold">{l.title}</p><p className="text-stone">{l.body}</p></li>)}</ul>
      </div>
    </section>);

}