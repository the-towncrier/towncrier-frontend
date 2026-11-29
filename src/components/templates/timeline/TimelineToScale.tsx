import React from 'react';
import { TemplateProps } from '../../../types/aiStory';

const num = (y: string) => {
  const n = parseInt(y.replace(/[^\d-]/g, ''), 10);
  return /BC|BCE/i.test(y) ? -Math.abs(n) : n;
};

/** Events spaced by real time, so long gaps look long. */
export function TimelineToScale({ story }: TemplateProps) {
  const ys = story.timeline.map((e) => num(e.year));
  const valid = ys.every((y) => Number.isFinite(y));
  const min = Math.min(...ys);
  const span = Math.max(1, Math.max(...ys) - min);
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em]">To scale</h2>
      <p className="mt-1 text-stone">Spacing shows the real gaps between events.</p>
      <div className="relative mt-16 h-1 rounded-full bg-crier">
        {story.timeline.map((e, i) => {
          const left = valid ? (ys[i] - min) / span * 100 : i / Math.max(1, story.timeline.length - 1) * 100;
          return (
            <div key={e.year + e.title} className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: `${left}%` }}>
              <span className="block h-4 w-4 rounded-full border-4 border-white bg-crier" />
              <p className={`absolute left-1/2 w-32 -translate-x-1/2 text-center ${i % 2 ? 'top-6' : 'bottom-6'}`}>
                <span className="block font-anton text-xl text-crier">{e.year}</span>
                <span className="block text-xs leading-tight">{e.title}</span>
              </p>
            </div>);

        })}
      </div>
      <div className="h-24" />
    </section>);

}