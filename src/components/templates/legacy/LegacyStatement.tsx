import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** "Why it still matters" as a big statement, reasons beneath. */
export function LegacyStatement({ story }: TemplateProps) {
  return (
    <section className="w-full bg-ink px-6 py-20 text-bone md:px-14 md:py-28">
      <h2 className="max-w-5xl font-serif text-5xl leading-[1.02] md:text-8xl">
        Why <span className="italic text-criersoft">{story.short}</span> still matters.
      </h2>
      <div className="mt-14 grid gap-8 md:grid-cols-[repeat(auto-fit,minmax(220px,1fr))]">
        {story.legacy.map((l) =>
        <div key={l.title} className="border-t-2 border-crier pt-4">
            <p className="font-tight text-xl font-bold">{l.title}</p>
            <p className="mt-2 text-bone/65">{l.body}</p>
          </div>
        )}
      </div>
    </section>);

}