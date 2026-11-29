import React, { useState } from 'react';
import { ArrowUpIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { Gangan } from '../../mascot/Gangan';

/** Hand off to AI Studio with follow-up prompts drawn from this story. */
export function EndingAskGangan({ story }: TemplateProps) {
  const suggestions = [`What happened after ${story.timeline[story.timeline.length - 1].year}?`, `Tell me more about ${(story.people[1] ?? story.people[0]).name}`, `Stories like ${story.short}`];
  const [text, setText] = useState('');
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = (text || suggestions[0]).trim();
    if (!query) return;
    window.location.href = `/studio?prompt=${encodeURIComponent(query)}`;
  };
  return (
    <section className="w-full bg-ink px-6 py-16 text-bone md:px-14 md:py-20">
      <div className="grid items-end gap-10 md:grid-cols-12">
        <div className="md:col-span-8">
          <h2 className="font-anton text-6xl uppercase leading-[0.88] md:text-8xl">Still curious?<br /><span className="text-criersoft">Ask Gangan.</span></h2>
          <form onSubmit={handleSubmit} className="mt-8 flex items-center gap-3 rounded-full bg-white py-2 pl-6 pr-2 text-ink">
            <label htmlFor={`ask-${story.id}`} className="sr-only">Ask a follow-up</label>
            <input id={`ask-${story.id}`} value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask a follow-up…" className="min-w-0 flex-1 bg-transparent font-tight text-lg font-medium placeholder:text-stone focus:outline-none" />
            <button type="submit" aria-label="Ask" className="flex h-12 w-12 items-center justify-center rounded-full bg-crier text-white"><ArrowUpIcon className="h-5 w-5" /></button>
          </form>
          <div className="mt-4 flex flex-wrap gap-2">
            {suggestions.map((s) =>
            <button key={s} type="button" onClick={() => setText(s)} className="rounded-full border border-line px-4 py-2 text-sm text-bone/80 transition-colors hover:border-criersoft hover:text-bone">{s}</button>
            )}
          </div>
          <p className="mt-4 font-mono text-xs text-bone/45">1 token per new story</p>
        </div>
        <div className="flex justify-center md:col-span-4">
          <Gangan mood="curious" size={240} trackCursor={false} label="" />
        </div>
      </div>
    </section>);

}