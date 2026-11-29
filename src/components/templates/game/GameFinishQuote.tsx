import React, { useMemo, useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Finish the quote: pick the missing word from four. */
export function GameFinishQuote({ story }: TemplateProps) {
  const words = story.quote.text.split(' ');
  const idx = words.reduce((a, w, i) => w.replace(/\W/g, '').length > words[a].replace(/\W/g, '').length ? i : a, 0);
  const missing = words[idx].replace(/[^\p{L}\p{N}'-]/gu, '');
  const options = useMemo(() => {
    const pool = [story.short.split(' ')[0], story.place.split(',')[0], story.terms[0]?.term, 'river', 'silence'].
    filter((d): d is string => !!d && d.toLowerCase() !== missing.toLowerCase());
    const decoys = Array.from(new Set(pool)).slice(0, 3);
    return [decoys[0], missing, ...decoys.slice(1)];
  }, [story, missing]);
  const [pick, setPick] = useState<string | null>(null);
  return (
    <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-20">
      <p className="font-mono text-xs text-criersoft">Finish the line</p>
      <p className="mt-4 max-w-4xl font-serif text-4xl italic leading-tight md:text-5xl">
        “{words.map((w, i) => i === idx ? <span key={i} className={`mx-1 inline-block min-w-[120px] border-b-4 px-2 not-italic ${pick ? pick === missing ? 'border-tc-sun text-tc-sun' : 'border-tc-tomato' : 'border-white/50'}`}>{pick ? missing : '\u00a0'}</span> : `${w} `)}”
      </p>
      <p className="mt-2 font-mono text-xs text-criersoft">— {story.quote.by}</p>
      <div className="mt-8 flex flex-wrap gap-2">
        {options.map((o) => <button key={o} type="button" disabled={!!pick} onClick={() => setPick(o)} className={`h-12 rounded-full px-6 font-tight font-bold transition-colors duration-150 ${pick && o === missing ? 'bg-tc-sun text-ink' : pick === o ? 'bg-tc-tomato text-ink' : 'bg-white text-crier hover:bg-crierlight'}`}>{o}</button>)}
      </div>
      <p className="mt-4 h-6 text-sm text-criersoft" aria-live="polite">{pick ? pick === missing ? 'Word perfect.' : 'Close — see the answer above.' : ''}{pick && <button type="button" onClick={() => setPick(null)} className="ml-3 text-white underline">Try again</button>}</p>
    </section>);

}