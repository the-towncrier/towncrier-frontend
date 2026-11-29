import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Sources, set like a book's endnotes. Trust, made beautiful. */
export function EndingSources({ story }: TemplateProps) {
  return (
    <section className="grid w-full gap-10 bg-canvas px-6 py-16 text-ink md:grid-cols-12 md:px-14 md:py-20">
      <div className="md:col-span-4">
        <h2 className="font-serif text-5xl italic text-crier md:text-6xl">Where this came from</h2>
        <p className="mt-4 text-ink/65">Every story is built from records, chronicles and research. Spot something off? Tell us.</p>
        <a href="#" className="mt-6 inline-block font-tight font-bold text-crier underline underline-offset-4">Suggest a correction</a>
      </div>
      <ol className="md:col-span-8">
        {story.sources.map((s, i) =>
        <li key={s} className="flex gap-5 border-t border-ink/20 py-5">
            <span className="font-mono text-sm text-crier">[{i + 1}]</span>
            <span className="font-serif text-xl leading-snug">{s}</span>
          </li>
        )}
        <li className="border-t border-ink/20 pt-5 font-mono text-xs text-ink/55">Images are recreations or illustrations unless marked otherwise.</li>
      </ol>
    </section>);

}