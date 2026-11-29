import { useState } from 'react';
import { motion } from 'framer-motion';

const DAYS = [
{ date: '14 July', dancers: 1, note: 'Frau Troffea steps outside.' },
{ date: '20 July', dancers: 34, note: 'A week in. Neighbours join.' },
{ date: 'Late July', dancers: 100, note: 'The council gets worried.' },
{ date: 'August', dancers: 400, note: 'Some accounts claim 400. The band plays on.' },
{ date: 'September', dancers: 0, note: 'Shrine visits. It finally stops.' }];


export function DanceMeter() {
  const [i, setI] = useState(0);
  const d = DAYS[i];
  const dots = Math.min(d.dancers, 400);

  return (
    <section className="bg-s-surface px-6 py-28 text-s-fg md:px-16 md:py-36">
      <div className="mx-auto max-w-[1200px]">
        <h2 className="font-serif text-5xl leading-none md:text-7xl">Drag the summer.</h2>
        <div className="mt-12 grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-widest text-s-muted">{d.date}</p>
            <p className="mt-2 font-serif text-8xl leading-none md:text-9xl" aria-live="polite">{d.dancers}</p>
            <p className="mt-2 text-s-muted">people dancing</p>
            <p className="mt-6 text-lg">{d.note}</p>
          </div>
          <div className="flex min-h-[220px] flex-wrap content-end gap-1.5 lg:col-span-8" aria-hidden>
            {Array.from({ length: 400 }).map((_, k) =>
            <motion.span
              key={k}
              animate={{ opacity: k < dots ? 1 : 0.08, scale: k < dots ? 1 : 0.8 }}
              transition={{ duration: 0.2, delay: k < dots ? Math.min(k * 0.001, 0.25) : 0 }}
              className="h-2.5 w-2.5 rounded-full bg-s-accent" />

            )}
          </div>
        </div>
        <label htmlFor="dance-range" className="sr-only">Move through the summer of 1518</label>
        <input
          id="dance-range"
          type="range"
          min={0}
          max={DAYS.length - 1}
          step={1}
          value={i}
          onChange={(e) => setI(Number(e.target.value))}
          className="mt-12 w-full accent-[var(--accent)]" />
        
        <div className="mt-2 flex justify-between font-mono text-[10px] uppercase tracking-widest text-s-muted">
          {DAYS.map((x) =>
          <span key={x.date}>{x.date}</span>
          )}
        </div>
      </div>
    </section>);

}