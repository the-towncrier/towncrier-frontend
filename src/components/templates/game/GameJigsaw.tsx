import React, { useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

const SIZE = 3;
const START = [4, 0, 7, 2, 8, 5, 1, 6, 3];

/** Swap tiles to rebuild the picture. Tap two tiles to swap them. */
export function GameJigsaw({ story }: TemplateProps) {
  const [tiles, setTiles] = useState(START);
  const [sel, setSel] = useState<number | null>(null);
  const [moves, setMoves] = useState(0);
  const solved = tiles.every((t, i) => t === i);
  const tap = (pos: number) => {
    if (solved) return;
    if (sel === null) return setSel(pos);
    if (sel !== pos) {
      setTiles((t) => {const n = [...t];[n[sel], n[pos]] = [n[pos], n[sel]];return n;});
      setMoves((m) => m + 1);
    }
    setSel(null);
  };
  const img = story.photos[0];
  return (
    <section className="grid w-full items-center gap-10 bg-ink px-6 py-16 text-bone md:grid-cols-2 md:px-14 md:py-20">
      <div className="mx-auto grid aspect-square w-full max-w-[420px] grid-cols-3 gap-1 rounded-[16px] bg-char p-1">
        {tiles.map((t, pos) =>
        <button key={pos} type="button" onClick={() => tap(pos)} aria-label={`Tile ${pos + 1}`} className={`relative overflow-hidden rounded-[6px] transition-[box-shadow] duration-150 ${sel === pos ? 'ring-4 ring-tc-sun' : ''}`} style={{ backgroundImage: `url(${img.src})`, backgroundSize: `${SIZE * 100}% ${SIZE * 100}%`, backgroundPosition: `${t % SIZE * 50}% ${Math.floor(t / SIZE) * 50}%` }} />
        )}
      </div>
      <div>
        <p className="font-mono text-xs text-criersoft">{moves} swaps</p>
        <h2 className="mt-2 font-anton text-5xl uppercase leading-[0.9] md:text-7xl">{solved ? 'Picture perfect!' : 'Fix the picture'}</h2>
        <p className="mt-4 text-bone/70">{solved ? img.caption : 'Tap one tile, then another, to swap them.'}</p>
        <button type="button" onClick={() => {setTiles(START);setMoves(0);setSel(null);}} className="mt-6 h-12 rounded-full border border-line px-6 font-tight font-bold">Shuffle again</button>
      </div>
    </section>);

}