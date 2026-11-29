import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const LIVES = 6;

/** Guess the word letter by letter before the drum skin tears. */
export function GameHangman({ story }: TemplateProps) {
  const [w, setW] = useState(0);
  const word = story.words[w].word.toUpperCase();
  const [guessed, setGuessed] = useState<string[]>([]);
  const misses = guessed.filter((l) => !word.includes(l)).length;
  const won = word.split('').every((l) => !/[A-Z]/.test(l) || guessed.includes(l));
  const lost = misses >= LIVES;
  const next = () => {setGuessed([]);setW((v) => (v + 1) % story.words.length);};
  return (
    <section className="w-full bg-ink px-6 py-16 text-bone md:px-14 md:py-20">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-xs text-criersoft">Hint: {story.words[w].hint}</p>
        <div className="flex gap-1.5" aria-label={`${LIVES - misses} lives left`}>
          {Array.from({ length: LIVES }).map((_, i) => <span key={i} className={`h-4 w-4 rounded-full ${i < LIVES - misses ? 'bg-tc-sun' : 'bg-line'}`} />)}
        </div>
      </div>
      <div className="mt-8 flex flex-wrap gap-2" aria-live="polite">
        {word.split('').map((l, i) =>
        <span key={i} className={`flex h-16 w-12 items-end justify-center border-b-4 pb-1 font-anton text-4xl ${won ? 'border-crier text-criersoft' : 'border-bone/40'}`}>{guessed.includes(l) || lost || !/[A-Z]/.test(l) ? l : ''}</span>
        )}
      </div>
      {won || lost ?
      <div className="mt-8 flex items-center gap-4"><p className="font-tight text-2xl font-bold">{won ? 'You got it!' : `It was ${word}.`}</p><button type="button" onClick={next} className="h-12 rounded-full bg-crier px-6 font-tight font-bold text-white">Next word</button></div> :

      <div className="mt-8 flex flex-wrap gap-1.5">
          {LETTERS.map((l) =>
        <button key={l} type="button" disabled={guessed.includes(l)} onClick={() => setGuessed((g) => [...g, l])} className={`h-11 w-11 rounded-[10px] font-tight font-bold transition-colors duration-150 ${guessed.includes(l) ? word.includes(l) ? 'bg-crier text-white' : 'bg-char text-bone/30' : 'bg-bone text-ink hover:bg-criersoft'}`}>{l}</button>
        )}
        </div>
      }
    </section>);

}