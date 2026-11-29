import React, { useMemo, useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

function scramble(word: string) {
  const letters = word.split('');
  const out = letters.map((_, i) => letters[(i * 3 + 1) % letters.length]);
  return out.join('') === word ? [...letters].reverse() : out;
}

/** Tap letters to rebuild the word from the story. */
export function GameScramble({ story }: TemplateProps) {
  const [w, setW] = useState(0);
  const word = story.words[w];
  const tiles = useMemo(() => scramble(word.word).map((l, i) => ({ l, i })), [word.word]);
  const [used, setUsed] = useState<number[]>([]);
  const guess = used.map((k) => tiles[k].l).join('');
  const solved = guess === word.word;
  const wrong = guess.length === word.word.length && !solved;
  const next = () => {
    setUsed([]);
    setW((v) => (v + 1) % story.words.length);
  };
  return (
    <section className="w-full bg-paperwhite px-6 py-16 text-ink md:px-14 md:py-20">
      <p className="font-mono text-xs text-crier">Word {w + 1} of {story.words.length}</p>
      <h2 className="mt-2 font-tight text-3xl font-extrabold tracking-[-0.04em] md:text-4xl">Hint: {word.hint}</h2>
      <div className="mt-8 flex flex-wrap gap-2" aria-live="polite">
        {word.word.split('').map((_, k) =>
        <span key={k} className={`flex h-16 w-14 items-center justify-center rounded-[14px] border-2 font-anton text-4xl ${solved ? 'border-crier bg-crier text-white' : wrong ? 'border-tc-tomato' : 'border-ink/20'}`}>{guess[k] ?? ''}</span>
        )}
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {tiles.map((t, k) =>
        <button key={k} type="button" disabled={used.includes(k) || solved} onClick={() => setUsed((u) => [...u, k])} className="flex h-14 w-14 items-center justify-center rounded-full bg-ink font-anton text-3xl text-bone transition-[opacity,transform] duration-150 active:scale-95 disabled:opacity-20">{t.l}</button>
        )}
      </div>
      <div className="mt-6 flex gap-3">
        {solved ?
        <button type="button" onClick={next} className="h-12 rounded-full bg-crier px-6 font-tight font-bold text-white">Next word</button> :

        <button type="button" onClick={() => setUsed([])} className="h-12 rounded-full border-2 border-ink px-6 font-tight font-bold">Clear</button>
        }
      </div>
    </section>);

}