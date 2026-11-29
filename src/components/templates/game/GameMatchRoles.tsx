import React, { useMemo, useState } from 'react';
import { TemplateProps } from '../../../types/aiStory';

/** Drag-free matching: pick a name, then the role that fits. */
export function GameMatchRoles({ story }: TemplateProps) {
  const people = story.people.slice(0, 5);
  const roles = useMemo(() => people.map((p, i) => ({ name: p.name, role: p.role, k: (i * 2 + 1) % people.length })).sort((a, b) => a.k - b.k), [people]);
  const [sel, setSel] = useState<string | null>(null);
  const [done, setDone] = useState<string[]>([]);
  const [wrong, setWrong] = useState<string | null>(null);
  const pickRole = (name: string) => {
    if (!sel) return;
    if (name === sel) {setDone((d) => [...d, name]);setWrong(null);} else setWrong(name);
    setSel(null);
  };
  return (
    <section className="w-full bg-crierdeep px-6 py-16 text-white md:px-14 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-anton text-5xl uppercase leading-none md:text-7xl">{done.length === people.length ? 'Cast complete!' : 'Who did what?'}</h2>
        <p className="font-mono text-xs text-criersoft">{done.length}/{people.length}</p>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <ul className="space-y-2">
          {people.map((p) =>
          <li key={p.name}><button type="button" disabled={done.includes(p.name)} onClick={() => setSel(p.name)} aria-pressed={sel === p.name} className={`h-14 w-full rounded-[16px] px-5 text-left font-tight text-lg font-bold transition-colors duration-150 ${done.includes(p.name) ? 'bg-tc-sun text-ink' : sel === p.name ? 'bg-white text-crier' : 'bg-crier hover:bg-[#2b4fa8]'}`}>{p.name}</button></li>
          )}
        </ul>
        <ul className="space-y-2">
          {roles.map((r) =>
          <li key={r.name}><button type="button" disabled={done.includes(r.name) || !sel} onClick={() => pickRole(r.name)} className={`h-14 w-full rounded-[16px] border-2 px-5 text-left transition-colors duration-150 ${done.includes(r.name) ? 'border-tc-sun text-tc-sun' : wrong === r.name ? 'border-tc-tomato' : 'border-white/25 hover:border-white'}`}>{r.role}</button></li>
          )}
        </ul>
      </div>
      <p className="mt-4 text-sm text-criersoft">{sel ? `What was ${sel}’s role?` : 'Pick a name first.'}</p>
    </section>);

}