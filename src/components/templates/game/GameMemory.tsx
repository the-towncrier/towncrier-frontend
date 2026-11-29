import React, { useEffect, useMemo, useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

interface Card {
  id: string;
  pair: number;
  text: string;
  kind: 'year' | 'event';
}

/** Match each year to its event. */
export function GameMemory({ story }: TemplateProps) {
  const cards = useMemo<Card[]>(() => {
    const rawTimeline = Array.isArray(story.timeline) && story.timeline.length >= 2
      ? story.timeline.slice(0, 4)
      : [
          { year: story.year || '1960', title: 'The Genesis', body: '' },
          { year: 'Epoch', title: 'The Turning Point', body: '' },
        ];
    const list: Card[] = rawTimeline.flatMap((e, i) => [
      { id: `y${i}`, pair: i, text: e.year || `Epoch ${i + 1}`, kind: 'year' as const },
      { id: `e${i}`, pair: i, text: e.title || `Milestone ${i + 1}`, kind: 'event' as const },
    ]);

    // Deterministic pseudo-shuffle strictly within bounds of list
    const shuffled: Card[] = [];
    const used = new Set<number>();
    for (let i = 0; i < list.length; i++) {
      const idx = (i * 3 + 1) % list.length;
      if (!used.has(idx) && list[idx]) {
        shuffled.push(list[idx]);
        used.add(idx);
      }
    }
    list.forEach((c, idx) => {
      if (!used.has(idx)) shuffled.push(c);
    });
    return shuffled.filter(Boolean);
  }, [story.timeline, story.year]);

  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    if (open.length !== 2) return;
    const [a, b] = open;
    if (!cards[a] || !cards[b]) {
      setOpen([]);
      return;
    }
    setMoves((m) => m + 1);
    if (cards[a].pair === cards[b].pair) {
      setMatched((m) => [...m, cards[a].pair]);
      setOpen([]);
      return;
    }
    const id = window.setTimeout(() => setOpen([]), 700);
    return () => window.clearTimeout(id);
  }, [open, cards]);

  const targetPairs = Math.floor(cards.length / 2);
  const done = targetPairs > 0 && matched.length >= targetPairs;
  return (
    <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-anton text-5xl uppercase leading-none md:text-7xl">{done ? 'All matched!' : 'Match the dates'}</h2>
        <p className="font-mono text-xs text-criersoft">{moves} moves</p>
      </div>
      <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
        {cards.map((c, i) => {
          if (!c) return null;
          const shown = open.includes(i) || matched.includes(c.pair);
          return (
            <li key={c.id}>
              <button type="button" disabled={shown || open.length === 2} onClick={() => setOpen((o) => [...o, i])} className={`flex h-[130px] w-full items-center justify-center rounded-[20px] p-4 text-center transition-colors duration-200 ${matched.includes(c.pair) ? 'bg-tc-sun text-ink' : shown ? 'bg-white text-ink' : 'bg-crierdeep hover:bg-[#1b3478]'}`}>
                {shown ? <span className={c.kind === 'year' ? 'font-anton text-4xl' : 'font-tight text-lg font-bold leading-tight'}>{c.text}</span> : <span className="font-tight text-2xl font-extrabold tracking-[-0.06em] text-criersoft">tc</span>}
              </button>
            </li>);

        })}
      </ul>
      {done && <button type="button" onClick={() => {setMatched([]);setMoves(0);}} className="mt-6 h-12 rounded-full bg-white px-6 font-tight font-bold text-crier">Play again</button>}
    </section>);

}