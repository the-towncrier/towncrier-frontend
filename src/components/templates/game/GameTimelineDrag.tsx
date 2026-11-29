import React, { useMemo, useState } from 'react';
import { Reorder } from 'framer-motion';
import { GripVerticalIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** Drag events into the right order, then check. */
export function GameTimelineDrag({ story }: TemplateProps) {
  const start = useMemo(() => story.timeline.map((e, i) => ({ ...e, k: i })).sort((a, b) => (a.k * 5 + 3) % 7 - (b.k * 5 + 3) % 7), [story.timeline]);
  const [items, setItems] = useState(start);
  const [checked, setChecked] = useState(false);
  const right = items.filter((e, i) => e.k === i).length;
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:py-20">
      <div className="mx-auto max-w-2xl">
        <h2 className="font-anton text-5xl uppercase text-crier">Put it in order</h2>
        <p className="mt-1 text-stone">Drag from earliest to latest.</p>
        <Reorder.Group axis="y" values={items} onReorder={(v) => {setItems(v);setChecked(false);}} className="mt-6 space-y-2">
          {items.map((e, i) =>
          <Reorder.Item key={e.k} value={e} className={`flex cursor-grab items-center gap-3 rounded-[16px] p-4 active:cursor-grabbing ${checked ? e.k === i ? 'bg-crier text-white' : 'bg-tc-tomato text-ink' : 'bg-white text-ink'}`}>
              <GripVerticalIcon className="h-5 w-5 shrink-0 opacity-50" />
              <span className="flex-1 font-tight font-bold">{e.title}</span>
              {checked && <span className="font-mono text-sm">{e.year}</span>}
            </Reorder.Item>
          )}
        </Reorder.Group>
        <div className="mt-6 flex items-center gap-4">
          <button type="button" onClick={() => setChecked(true)} className="h-12 rounded-full bg-crier px-6 font-tight font-bold text-white">Check</button>
          {checked && <p className="font-tight text-lg font-bold text-ink">{right}/{items.length} in place</p>}
        </div>
      </div>
    </section>);

}