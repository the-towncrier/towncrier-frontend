import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownIcon, ArrowUpIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** Put the events in order, then check. */
export function GameOrder({ story }: TemplateProps) {
  const start = useMemo(() => [2, 0, 4, 1, 3].filter((i) => i < story.timeline.length), [story.timeline.length]);
  const [order, setOrder] = useState(start);
  const [checked, setChecked] = useState(false);
  const move = (from: number, dir: -1 | 1) => {
    const to = from + dir;
    if (to < 0 || to >= order.length) return;
    setChecked(false);
    setOrder((o) => {
      const n = [...o];
      [n[from], n[to]] = [n[to], n[from]];
      return n;
    });
  };
  const allRight = order.every((v, i) => v === i);
  return (
    <section className="w-full bg-crierlight px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="font-anton text-5xl uppercase leading-none text-crier md:text-7xl">What came first?</h2>
      <p className="mt-2 text-stone">Arrange the events from earliest to latest.</p>
      <ol className="mt-8 max-w-3xl space-y-3">
        {order.map((idx, pos) => {
          const e = story.timeline[idx];
          const ok = checked && idx === pos;
          const bad = checked && idx !== pos;
          return (
            <motion.li layout key={idx} transition={{ duration: 0.2 }} className={`flex items-center gap-4 rounded-[20px] bg-white p-4 shadow-[0_6px_20px_rgba(31,60,136,0.08)] ${ok ? 'ring-[3px] ring-crier' : bad ? 'ring-[3px] ring-tc-tomato' : ''}`}>
              <span className="font-anton text-3xl text-crier">{pos + 1}</span>
              <span className="flex-1">
                <span className="block font-tight text-lg font-bold">{e.title}</span>
                <span className="block text-sm text-stone">{checked ? e.year : e.body}</span>
              </span>
              <span className="flex flex-col gap-1">
                <button type="button" aria-label="Move up" onClick={() => move(pos, -1)} className="rounded-full bg-crierlight p-1.5 text-crier disabled:opacity-30" disabled={pos === 0}><ArrowUpIcon className="h-4 w-4" /></button>
                <button type="button" aria-label="Move down" onClick={() => move(pos, 1)} className="rounded-full bg-crierlight p-1.5 text-crier disabled:opacity-30" disabled={pos === order.length - 1}><ArrowDownIcon className="h-4 w-4" /></button>
              </span>
            </motion.li>);

        })}
      </ol>
      <div className="mt-6 flex items-center gap-4">
        <button type="button" onClick={() => setChecked(true)} className="h-12 rounded-full bg-crier px-6 font-tight font-bold text-white">Check my order</button>
        {checked && <p className="font-tight text-lg font-bold">{allRight ? 'Perfect timeline!' : 'Not quite. Fix the red ones.'}</p>}
      </div>
    </section>);

}