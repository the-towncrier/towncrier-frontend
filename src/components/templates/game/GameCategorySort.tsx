import React, { useMemo, useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

type Bucket = 'Person' | 'Place' | 'Word';
const BUCKETS: Bucket[] = ['Person', 'Place', 'Word'];

/** Sort each item into Person, Place or Word. */
export function GameCategorySort({ story }: TemplateProps) {
  const items = useMemo(() => {
    const list: {label: string;bucket: Bucket;}[] = [
    ...story.people.slice(0, 2).map((p) => ({ label: p.name, bucket: 'Person' as Bucket })),
    ...story.places.slice(0, 2).map((p) => ({ label: p.name, bucket: 'Place' as Bucket })),
    ...story.terms.slice(0, 2).map((t) => ({ label: t.term, bucket: 'Word' as Bucket }))];

    return list.filter((x, i, a) => a.findIndex((y) => y.label === x.label) === i).sort((a, b) => a.label.localeCompare(b.label));
  }, [story]);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [msg, setMsg] = useState('');
  const done = i >= items.length;
  const sort = (b: Bucket) => {
    const ok = items[i].bucket === b;
    if (ok) setScore((s) => s + 1);
    setMsg(ok ? 'Right.' : `${items[i].label} is a ${items[i].bucket.toLowerCase()}.`);
    setI((x) => x + 1);
  };
  return (
    <section className="w-full bg-white px-6 py-16 text-center text-ink md:py-20">
      <p className="font-mono text-xs text-crier">Sort it · {score}/{items.length}</p>
      <div className="mx-auto mt-6 flex h-36 max-w-xl items-center justify-center rounded-[28px] bg-crier px-6">
        <p className="font-anton text-5xl uppercase leading-none text-white">{done ? `${score}/${items.length}` : items[i].label}</p>
      </div>
      {done ?
      <button type="button" onClick={() => {setI(0);setScore(0);setMsg('');}} className="mt-6 h-12 rounded-full bg-crier px-6 font-tight font-bold text-white">Again</button> :

      <div className="mx-auto mt-6 grid max-w-xl grid-cols-3 gap-3">
          {BUCKETS.map((b) => <button key={b} type="button" onClick={() => sort(b)} className="h-16 rounded-[18px] bg-crierlight font-tight text-lg font-bold text-crier transition-colors duration-150 hover:bg-criersoft">{b}</button>)}
        </div>
      }
      <p className="mt-4 h-6 text-stone" aria-live="polite">{msg}</p>
    </section>);

}