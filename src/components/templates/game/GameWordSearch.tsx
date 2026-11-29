import React, { useMemo, useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

const SIZE = 9;

/** A small word search with the story's key words hidden in rows. */
export function GameWordSearch({ story }: TemplateProps) {
  const words = useMemo(() => [...story.words.map((w) => w.word), ...story.terms.map((t) => t.term)].map((w) => w.toUpperCase().replace(/[^A-Z]/g, '')).filter((w) => w.length >= 3 && w.length <= SIZE).slice(0, 4), [story]);
  const { grid, cells } = useMemo(() => {
    const g = Array.from({ length: SIZE }, (_, r) => Array.from({ length: SIZE }, (_, c) => String.fromCharCode(65 + (r * 7 + c * 11) % 26)));
    const map: Record<string, string[]> = {};
    words.forEach((w, k) => {
      const row = k * 2 + 1;
      const col = k * 3 % (SIZE - w.length + 1);
      map[w] = w.split('').map((ch, j) => {g[row][col + j] = ch;return `${row}-${col + j}`;});
    });
    return { grid: g, cells: map };
  }, [words]);
  const [found, setFound] = useState<string[]>([]);
  const [sel, setSel] = useState<string[]>([]);
  const tap = (id: string) => {
    const next = sel.includes(id) ? sel.filter((x) => x !== id) : [...sel, id];
    const hit = Object.entries(cells).find(([w, ids]) => !found.includes(w) && ids.length === next.length && ids.every((x) => next.includes(x)));
    if (hit) {setFound((f) => [...f, hit[0]]);setSel([]);} else setSel(next);
  };
  const isFound = (id: string) => found.some((w) => cells[w].includes(id));
  return (
    <section className="grid w-full gap-10 bg-white px-6 py-16 text-ink md:grid-cols-2 md:px-14 md:py-20">
      <div className="mx-auto grid w-full max-w-[420px] grid-cols-9 gap-1">
        {grid.flatMap((row, r) => row.map((ch, c) => {
          const id = `${r}-${c}`;
          return <button key={id} type="button" onClick={() => tap(id)} className={`aspect-square rounded-[6px] font-mono text-sm font-bold transition-colors duration-100 ${isFound(id) ? 'bg-crier text-white' : sel.includes(id) ? 'bg-tc-sun' : 'bg-crierlight hover:bg-criersoft'}`}>{ch}</button>;
        }))}
      </div>
      <div>
        <h2 className="font-anton text-5xl uppercase text-crier">Word search</h2>
        <p className="mt-1 text-stone">Tap every letter of a word to find it.</p>
        <ul className="mt-6 space-y-2">{words.map((w) => <li key={w} className={`font-tight text-xl font-bold ${found.includes(w) ? 'text-crier line-through' : ''}`}>{w}</li>)}</ul>
        {words.length > 0 && found.length === words.length && <p className="mt-4 font-tight text-xl font-bold text-crier">All found!</p>}
      </div>
    </section>);

}