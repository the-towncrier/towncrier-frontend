import React, { useMemo, useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

const SPARE = ['people', 'river', 'market', 'silence', 'thunder'];
const clean = (w: string) => w.replace(/[^A-Za-zÀ-ÿ0-9'’-]/g, '');

/** Finish the quote: pick the missing word. Works with any quote. */
export function GameFillBlank({ story }: TemplateProps) {
  const q = story.quote;
  const { before, missing, after, options } = useMemo(() => {
    const words = q.text.split(' ');
    let k = 0;
    words.forEach((w, i) => {
      if (clean(w).length > clean(words[k]).length) k = i;
    });
    const answer = clean(words[k]);
    const trail = words[k].slice(words[k].indexOf(answer) + answer.length);
    const distractors = [...story.words.map((w) => w.word.toLowerCase()), ...SPARE].filter((w) => w.toLowerCase() !== answer.toLowerCase()).slice(0, 3);
    return { before: words.slice(0, k).join(' '), missing: answer, after: `${trail} ${words.slice(k + 1).join(' ')}`.trim(), options: [answer, ...distractors].sort((a, b) => a.localeCompare(b)) };
  }, [q.text, story.words]);
  const [pick, setPick] = useState<string | null>(null);
  const right = pick === missing;
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-24">
      <p className="font-mono text-xs text-crier">Finish the quote</p>
      <blockquote className="mt-6 max-w-5xl font-serif text-3xl leading-[1.3] md:text-5xl">
        “{before}{' '}
        <span className={`inline-block min-w-[3.5em] border-b-4 px-2 text-center ${pick ? right ? 'border-crier text-crier' : 'border-tc-tomato text-[#c8331a]' : 'border-ink'}`}>{pick ?? '\u00a0'}</span>{' '}
        {after}”
      </blockquote>
      <p className="mt-4 text-sm text-stone">{q.by}, {q.note}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        {options.map((o) =>
        <button key={o} type="button" onClick={() => setPick(o)} disabled={right} className={`h-14 rounded-full px-7 font-tight text-lg font-bold transition-colors duration-150 ${pick === o ? right ? 'bg-crier text-white' : 'bg-tc-tomato text-ink' : 'bg-crierlight text-crier hover:bg-criersoft'}`}>{o}</button>
        )}
      </div>
      {pick && <p className="mt-6 font-tight text-xl font-bold">{right ? 'Exactly right.' : 'Close, but not what the source says.'}</p>}
    </section>);

}