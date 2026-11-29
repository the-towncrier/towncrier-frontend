import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Tap to reveal the quote a phrase at a time. */
export function QuoteWordByWord({ story }: TemplateProps) {
  const q = story.quote;
  const words = q.text.split(' ');
  const step = Math.max(2, Math.ceil(words.length / 6));
  const [n, setN] = useState(step);
  const done = n >= words.length;
  return (
    <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-24">
      <button type="button" onClick={() => setN(done ? step : n + step)} className="block w-full text-left" aria-label={done ? 'Start again' : 'Reveal more'}>
        <p className="max-w-5xl font-tight text-4xl font-extrabold leading-[1.1] tracking-[-0.03em] md:text-6xl">
          {words.map((w, i) =>
          <span key={i} className={`transition-colors duration-200 ${i < n ? 'text-white' : 'text-white/15'}`}>{w} </span>
          )}
        </p>
      </button>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-xs text-criersoft">{done ? `${q.by} · ${q.note}` : 'Tap the quote to keep reading'}</p>
        <div className="h-1 w-40 rounded-full bg-white/20"><div className="h-full rounded-full bg-tc-sun transition-[width] duration-200" style={{ width: `${Math.min(100, n / words.length * 100)}%` }} /></div>
      </div>
    </section>);

}