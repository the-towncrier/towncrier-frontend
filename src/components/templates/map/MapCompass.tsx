import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

const dir = (dx: number, dy: number) => {
  const a = Math.atan2(dx, -dy) * 180 / Math.PI;
  return ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.round((a + 360) % 360 / 45) % 8];
};

/** A compass rose and the direction of travel between each stop. */
export function MapCompass({ story }: TemplateProps) {
  const pl = story.places;
  return (
    <section className="grid w-full items-center gap-10 bg-canvas px-6 py-16 text-ink md:grid-cols-2 md:px-14 md:py-20">
      <svg viewBox="-50 -50 100 100" className="mx-auto w-full max-w-[340px]" aria-hidden>
        <circle r="46" fill="none" stroke="#1f3c88" strokeWidth="1" />
        <circle r="38" fill="none" stroke="#1f3c88" strokeWidth="0.4" strokeDasharray="1 2" />
        <path d="M0 -42 L6 0 L0 42 L-6 0 Z" fill="#1f3c88" />
        <path d="M-42 0 L0 -6 L42 0 L0 6 Z" fill="#9db4f0" />
        <path d="M0 -42 L6 0 L-6 0 Z" fill="#ffd23d" />
        {['N', 'E', 'S', 'W'].map((l, i) => <text key={l} x={[0, 47, 0, -47][i]} y={[-47, 1.5, 50, 1.5][i]} fontSize="6" textAnchor="middle" fill="#0f131c" fontWeight="700">{l}</text>)}
      </svg>
      <ol className="space-y-3">
        {pl.map((p, i) =>
        <li key={p.name} className="flex items-center gap-4 border-b border-ink/15 pb-3">
            <span className="w-10 font-mono text-sm text-crier">{i === 0 ? 'START' : dir(p.x - pl[i - 1].x, p.y - pl[i - 1].y)}</span>
            <span><span className="block font-tight text-lg font-bold">{p.name}</span><span className="text-sm text-ink/70">{p.note}</span></span>
          </li>
        )}
      </ol>
    </section>);

}