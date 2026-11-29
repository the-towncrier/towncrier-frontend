import React, { useMemo, useState } from 'react';
import { SearchIcon as ShovelIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** Dig up tiles to reveal a picture. Guess it in as few digs as you can. */
export function GameDig({ story }: TemplateProps) {
  const answer = 3;
  const photosList = story.photos?.length ? story.photos : [{ src: story.image, caption: story.title }];
  const choices = useMemo(() => [1, 3, 4, 5].map((k) => photosList[k % photosList.length] || photosList[0]), [photosList]);
  const [dug, setDug] = useState<number[]>([]);
  const [guess, setGuess] = useState<number | null>(null);
  const target = photosList[answer % photosList.length] || photosList[0];
  const won = guess !== null && choices[guess]?.src === target.src;
  return (
    <section className="grid w-full gap-10 bg-canvas px-6 py-16 text-ink md:grid-cols-2 md:px-14 md:py-20">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[24px]">
        <img src={target.src} alt={guess !== null ? target.caption : 'Hidden picture'} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 grid grid-cols-5 grid-rows-4">
          {Array.from({ length: 20 }).map((_, i) =>
          <button key={i} type="button" aria-label={`Dig tile ${i + 1}`} disabled={dug.includes(i) || guess !== null} onClick={() => setDug((d) => [...d, i])} className={`border border-crierdeep/40 transition-opacity duration-200 ${dug.includes(i) || guess !== null ? 'pointer-events-none opacity-0' : 'bg-crier hover:bg-crierdeep'}`} />
          )}
        </div>
      </div>
      <div>
        <p className="flex items-center gap-2 font-mono text-xs text-crier"><ShovelIcon className="h-4 w-4" /> Archive dig · {dug.length} digs</p>
        <h2 className="mt-2 font-anton text-5xl uppercase leading-[0.9] md:text-7xl">What’s under the sand?</h2>
        <div className="mt-8 grid gap-2">
          {choices.map((c, k) =>
          <button key={c.src} type="button" disabled={guess !== null} onClick={() => setGuess(k)} className={`rounded-[16px] px-5 py-4 text-left font-tight font-bold transition-colors duration-150 ${guess === null ? 'bg-white hover:bg-crierlight' : c.src === target.src ? 'bg-crier text-white' : guess === k ? 'bg-tc-tomato' : 'bg-white opacity-50'}`}>
              {c.caption}
            </button>
          )}
        </div>
        {guess !== null &&
        <div className="mt-6 flex items-center gap-4">
            <p className="font-tight text-xl font-bold">{won ? `Found it in ${dug.length} digs!` : 'Not that one.'}</p>
            <button type="button" onClick={() => {setDug([]);setGuess(null);}} className="h-11 rounded-full border-2 border-ink px-5 font-tight text-sm font-bold">Dig again</button>
          </div>
        }
      </div>
    </section>);

}