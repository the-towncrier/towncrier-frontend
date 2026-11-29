import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Each word shown inside a real sentence from the story. */
export function GlossaryInContext({ story }: TemplateProps) {
  const sentences = [...story.body, ...story.chapters.map((c) => c.body)].flatMap((p) => p.split(/(?<=[.!?])\s+/));
  const find = (term: string) => sentences.find((s) => s.toLowerCase().includes(term.toLowerCase()));
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em]">Words in the wild</h2>
      <ul className="mt-8 space-y-8">
        {story.terms.map((t) => {
          const s = find(t.term);
          const idx = s ? s.toLowerCase().indexOf(t.term.toLowerCase()) : -1;
          return (
            <li key={t.term} className="grid gap-3 border-t border-hair pt-5 md:grid-cols-12">
              <p className="font-tight text-xl font-bold text-crier md:col-span-3">{t.term}</p>
              <div className="md:col-span-9">
                {s && idx >= 0 ?
                <p className="font-serif text-xl italic">“{s.slice(0, idx)}<mark className="bg-tc-sun px-0.5 not-italic">{s.slice(idx, idx + t.term.length)}</mark>{s.slice(idx + t.term.length)}”</p> :
                null}
                <p className="mt-2 text-stone">{t.meaning}</p>
              </div>
            </li>);

        })}
      </ul>
    </section>);

}