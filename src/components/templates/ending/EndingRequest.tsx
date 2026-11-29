import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** Hand readers to the request page: "What should we tell next?" */
export function EndingRequest({ story }: TemplateProps) {
  return (
    <section className="w-full bg-ink px-6 py-20 text-bone md:px-14 md:py-24">
      <p className="font-mono text-xs text-criersoft">After {story.short}…</p>
      <h2 className="mt-3 max-w-4xl font-anton text-6xl uppercase leading-[0.88] md:text-8xl">What should the town crier tell next?</h2>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link to="/request" className="inline-flex h-14 items-center gap-2 rounded-full bg-crier px-7 font-tight font-bold text-white">Request a story <ArrowRightIcon className="h-5 w-5" /></Link>
        <Link to="/" className="inline-flex h-14 items-center rounded-full border border-line px-7 font-tight font-bold">Browse the archive</Link>
      </div>
    </section>);

}