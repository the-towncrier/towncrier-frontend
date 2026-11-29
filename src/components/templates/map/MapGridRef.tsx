import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

const ref = (x: number, y: number) => `${'ABCDEFGH'[Math.min(7, Math.floor(x / 12.5))]}${Math.min(8, Math.floor(y / 12.5) + 1)}`;

/** An atlas page with a lettered grid and grid references in the index. */
export function MapGridRef({ story }: TemplateProps) {
  return (
    <section className="grid w-full gap-8 bg-white px-6 py-16 text-ink md:grid-cols-12 md:px-14 md:py-20">
      <div className="relative aspect-square rounded-[8px] border-2 border-ink md:col-span-7">
        <div className="absolute inset-0 grid grid-cols-8 grid-rows-8" aria-hidden>{Array.from({ length: 64 }).map((_, i) => <span key={i} className="border-[0.5px] border-hair" />)}</div>
        <div className="absolute -top-6 inset-x-0 grid grid-cols-8 text-center font-mono text-xs text-stone" aria-hidden>{'ABCDEFGH'.split('').map((l) => <span key={l}>{l}</span>)}</div>
        {story.places.map((p, i) =>
        <span key={p.name} className="absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-crier font-mono text-xs text-white" style={{ left: `${p.x}%`, top: `${p.y}%` }}>{i + 1}</span>
        )}
      </div>
      <div className="md:col-span-5">
        <h2 className="font-tight text-3xl font-extrabold tracking-[-0.04em]">Gazetteer</h2>
        <ol className="mt-4 divide-y divide-hair">
          {story.places.map((p, i) =>
          <li key={p.name} className="flex items-baseline gap-3 py-3">
              <span className="font-mono text-sm text-crier">{i + 1}</span>
              <span className="flex-1 font-tight font-bold">{p.name}</span>
              <span className="rounded-[6px] bg-crierlight px-2 py-0.5 font-mono text-xs text-crier">{ref(p.x, p.y)}</span>
            </li>
          )}
        </ol>
        <p className="mt-3 font-mono text-[10px] text-stone">{story.routeNote}</p>
      </div>
    </section>);

}