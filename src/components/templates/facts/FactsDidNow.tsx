import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Two columns: "Did you know…" in blue, "Now you know" in yellow. */
export function FactsDidNow({ story }: TemplateProps) {
  return (
    <section className="w-full">
      <div className="hidden md:grid md:grid-cols-2">
        <p className="bg-crier px-12 py-6 font-anton text-4xl uppercase text-white">Did you know…</p>
        <p className="bg-crierlight px-12 py-6 font-anton text-4xl uppercase text-ink">Now you know</p>
      </div>
      {story.facts.map((f) =>
      <div key={f.hook} className="grid md:grid-cols-2">
          <p className="border-b border-white/15 bg-crier px-6 py-6 font-tight text-xl font-bold text-white md:px-12">{f.hook}</p>
          <p className="border-b border-ink/10 bg-crierlight px-6 py-6 text-lg text-ink md:px-12">{f.reveal}</p>
        </div>
      )}
    </section>);

}